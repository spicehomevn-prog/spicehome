'use client'

import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import { smallSrc } from '@/lib/img'

interface GalleryData {
  images: string[]
  roomLabel: string
  initialIndex?: number
}

interface GalleryContextType {
  openGallery: (data: GalleryData) => void
}

const GalleryContext = createContext<GalleryContextType | null>(null)

const ZOOM = 2.5
const SWIPE_X = 50      // px sideways to change photo
const SWIPE_DOWN = 90   // px downwards to close
const TAP_MOVE = 8      // px — below this a press counts as a tap
const DOUBLE_TAP_MS = 280

export function GalleryProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang()
  const [gallery, setGallery] = useState<GalleryData | null>(null)
  const [current, setCurrent] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [drag, setDrag] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [chrome, setChrome] = useState(true)

  const stageRef = useRef<HTMLDivElement>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const natural = useRef({ w: 0, h: 0 })
  const press = useRef<{ x: number; y: number; panX: number; panY: number; axis: '' | 'x' | 'y' } | null>(null)
  const lastTap = useRef(0)
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetView = useCallback(() => {
    setZoomed(false)
    setPan({ x: 0, y: 0 })
    setDrag({ x: 0, y: 0 })
  }, [])

  const openGallery = useCallback((data: GalleryData) => {
    setCurrent(data.initialIndex ?? 0)
    setChrome(true)
    resetView()
    setGallery(data)
  }, [resetView])

  const closeGallery = useCallback(() => {
    if (tapTimer.current) clearTimeout(tapTimer.current)
    setGallery(null)
    resetView()
  }, [resetView])

  const count = gallery?.images.length ?? 0

  const go = useCallback((step: number) => {
    if (count < 2) return
    resetView()
    setCurrent(i => (i + step + count) % count)
  }, [count, resetView])

  // Keyboard + scroll lock
  useEffect(() => {
    if (!gallery) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeGallery()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [gallery, closeGallery, go])

  // Keep the active thumbnail in view
  useEffect(() => {
    if (!thumbsRef.current || !gallery) return
    const el = thumbsRef.current.children[current] as HTMLElement | undefined
    el?.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' })
  }, [current, gallery])

  // Preload the neighbouring photos so swiping feels instant
  useEffect(() => {
    if (!gallery || count < 2) return
    for (const step of [1, -1]) {
      const img = new window.Image()
      img.src = gallery.images[(current + step + count) % count]
    }
  }, [current, gallery, count])

  /** Rectangle the photo actually covers inside the stage (object-contain). */
  const photoRect = () => {
    const stage = stageRef.current
    if (!stage) return null
    const { width: sw, height: sh } = stage.getBoundingClientRect()
    const { w, h } = natural.current
    if (!w || !h) return { left: 0, top: 0, width: sw, height: sh, sw, sh }
    const scale = Math.min(sw / w, sh / h)
    const width = w * scale
    const height = h * scale
    return { left: (sw - width) / 2, top: (sh - height) / 2, width, height, sw, sh }
  }

  const clampPan = (x: number, y: number) => {
    const r = photoRect()
    if (!r) return { x, y }
    const maxX = Math.max(0, (r.width * ZOOM - r.sw) / 2)
    const maxY = Math.max(0, (r.height * ZOOM - r.sh) / 2)
    return { x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y)) }
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    press.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y, axis: '' }
    setDragging(true)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const p = press.current
    if (!p) return
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    if (zoomed) {
      setPan(clampPan(p.panX + dx, p.panY + dy))
      return
    }
    if (!p.axis && Math.max(Math.abs(dx), Math.abs(dy)) > TAP_MOVE) {
      p.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }
    if (p.axis === 'x' && count > 1) setDrag({ x: dx, y: 0 })
    if (p.axis === 'y') setDrag({ x: 0, y: Math.max(0, dy) })
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const p = press.current
    press.current = null
    setDragging(false)
    if (!p) return
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    const moved = Math.max(Math.abs(dx), Math.abs(dy))

    if (moved < TAP_MOVE) {
      handleTap(e.clientX, e.clientY)
      return
    }
    if (zoomed) return
    setDrag({ x: 0, y: 0 })
    if (p.axis === 'x' && Math.abs(dx) > SWIPE_X) go(dx < 0 ? 1 : -1)
    else if (p.axis === 'y' && dy > SWIPE_DOWN) closeGallery()
  }

  const onPointerCancel = () => {
    press.current = null
    setDragging(false)
    setDrag({ x: 0, y: 0 })
  }

  const handleTap = (clientX: number, clientY: number) => {
    const stage = stageRef.current
    const r = photoRect()
    if (!stage || !r) return
    const box = stage.getBoundingClientRect()
    const x = clientX - box.left
    const y = clientY - box.top
    const onPhoto = zoomed ||
      (x >= r.left && x <= r.left + r.width && y >= r.top && y <= r.top + r.height)

    const now = Date.now()
    if (now - lastTap.current < DOUBLE_TAP_MS) {
      // Double tap / double click → toggle zoom, centred on the tapped point
      lastTap.current = 0
      if (tapTimer.current) clearTimeout(tapTimer.current)
      if (zoomed) {
        resetView()
      } else if (onPhoto) {
        setZoomed(true)
        setPan(clampPan((r.sw / 2 - x) * (ZOOM - 1), (r.sh / 2 - y) * (ZOOM - 1)))
      }
      return
    }
    lastTap.current = now
    if (tapTimer.current) clearTimeout(tapTimer.current)
    tapTimer.current = setTimeout(() => {
      // Single tap: on the photo → show/hide controls; on the dark area → close
      if (onPhoto) setChrome(c => !c)
      else closeGallery()
    }, DOUBLE_TAP_MS)
  }

  const t = (vi: string, en: string) => (lang === 'vi' ? vi : en)
  const dragFade = drag.y > 0 ? Math.max(0.35, 1 - drag.y / 400) : 1
  const chromeCls = `transition-opacity duration-200 ${chrome ? 'opacity-100' : 'opacity-0 pointer-events-none'}`

  return (
    <GalleryContext.Provider value={{ openGallery }}>
      {children}

      {gallery && (
        <div
          className="lightbox fixed inset-0 z-[200] bg-black select-none"
          role="dialog"
          aria-modal="true"
          aria-label={`${gallery.roomLabel} — ${t('thư viện ảnh', 'photo gallery')}`}
          style={{ height: '100dvh', backgroundColor: `rgba(0,0,0,${dragFade})` }}
        >
          {/* Stage — the photo fills the whole screen */}
          <div
            ref={stageRef}
            className={`absolute inset-0 overflow-hidden touch-none ${zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            <div
              className="absolute inset-0 will-change-transform"
              style={{
                transform: zoomed
                  ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${ZOOM})`
                  : `translate3d(${drag.x}px, ${drag.y}px, 0) scale(${drag.y > 0 ? Math.max(0.85, 1 - drag.y / 1200) : 1})`,
                transition: dragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <Image
                key={gallery.images[current]}
                src={gallery.images[current]}
                alt={`${gallery.roomLabel} — ${t('ảnh', 'photo')} ${current + 1}`}
                fill
                sizes="100vw"
                priority
                draggable={false}
                className="lightbox-photo object-contain pointer-events-none"
                onLoad={e => {
                  natural.current = { w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight }
                }}
              />
            </div>
          </div>

          {/* Top bar: counter + close */}
          <div
            className={`absolute top-0 inset-x-0 flex items-center justify-between gap-3
                        bg-gradient-to-b from-black/70 to-transparent pointer-events-none ${chromeCls}`}
            style={{
              paddingTop: 'calc(env(safe-area-inset-top) + 12px)',
              paddingLeft: 'calc(env(safe-area-inset-left) + 16px)',
              paddingRight: 'calc(env(safe-area-inset-right) + 12px)',
              paddingBottom: 28,
            }}
          >
            <span className="text-white/85 text-xs font-medium uppercase tracking-widest">
              {gallery.roomLabel} &nbsp;·&nbsp; {current + 1} / {count}
            </span>
          </div>

          {/* Close button — always visible, even when the other controls are hidden */}
          <button
            onClick={closeGallery}
            className="absolute z-10 w-11 h-11 flex items-center justify-center rounded-full
                       bg-black/55 text-white border border-white/25
                       hover:bg-accent hover:border-accent active:scale-95 transition-all duration-200"
            style={{
              top: 'calc(env(safe-area-inset-top) + 8px)',
              right: 'calc(env(safe-area-inset-right) + 10px)',
            }}
            aria-label={t('Đóng ảnh', 'Close gallery')}
          >
            <X size={22} />
          </button>

          {/* Prev / Next — desktop and tablets; phones swipe */}
          {count > 1 && (
            <>
              <button
                onClick={() => go(-1)}
                className={`hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center
                            rounded-full bg-black/45 text-white border border-white/20
                            hover:bg-accent hover:border-accent ${chromeCls}`}
                aria-label={t('Ảnh trước', 'Previous photo')}
              >
                <ChevronLeft size={26} />
              </button>
              <button
                onClick={() => go(1)}
                className={`hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center
                            rounded-full bg-black/45 text-white border border-white/20
                            hover:bg-accent hover:border-accent ${chromeCls}`}
                aria-label={t('Ảnh sau', 'Next photo')}
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          {/* Bottom: hint + thumbnails */}
          {count > 1 && (
            <div
              className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent pt-8 ${chromeCls}`}
              style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 10px)' }}
            >
              <p className="sm:hidden text-center text-white/55 text-[11px] mb-2">
                {t('Vuốt để xem ảnh khác · Chạm 2 lần để phóng to', 'Swipe for more · Double-tap to zoom')}
              </p>
              <div
                ref={thumbsRef}
                className="flex items-center gap-2 px-4 overflow-x-auto scrollbar-none"
              >
                {gallery.images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => { resetView(); setCurrent(i) }}
                    className={`relative shrink-0 w-16 h-12 overflow-hidden rounded-sm transition-opacity duration-200
                                first:ml-auto last:mr-auto
                                ${i === current ? 'ring-2 ring-accent opacity-100' : 'opacity-45 hover:opacity-80'}`}
                    aria-label={`${t('Ảnh', 'Photo')} ${i + 1}`}
                    aria-current={i === current}
                  >
                    <Image src={smallSrc(src)} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </GalleryContext.Provider>
  )
}

export function useGallery() {
  const ctx = useContext(GalleryContext)
  if (!ctx) throw new Error('useGallery must be used within GalleryProvider')
  return ctx
}
