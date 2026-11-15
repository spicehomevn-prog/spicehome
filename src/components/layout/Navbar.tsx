'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'

const navLinks = [
  { href: '/',             vi: 'Trang Chủ',    en: 'Home' },
  { href: '/rooms',        vi: 'Phòng',         en: 'Rooms' },
  { href: '/local-guide',  vi: 'Khám Phá',      en: 'Local Guide' },
  { href: '/house-manual', vi: 'Hướng Dẫn',     en: 'House Manual' },
  { href: '/about',        vi: 'Về Chúng Tôi',  en: 'About' },
]

export function Navbar() {
  const { lang, setLang } = useLang()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  // Solid background once the page is scrolled + reading-progress bar
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 40)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  // Close the mobile menu when the page changes
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const solid = scrolled || menuOpen
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow] duration-300
        ${solid ? 'bg-dark shadow-[0_6px_24px_rgba(0,0,0,0.25)]' : 'bg-transparent'}`}
    >
      {/* Soft shade behind the bar while it floats over a photo, so the links stay readable */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-24 -z-10 pointer-events-none bg-gradient-to-b from-black/70 to-transparent
          transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`}
      />

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-playfair text-white text-xl tracking-wide">
          Spice<span className="text-accent">Home</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-link text-xs font-medium uppercase tracking-widest transition-colors duration-200
                  ${active ? 'text-accent' : 'text-white/85 hover:text-white'}`}
              >
                {lang === 'vi' ? link.vi : link.en}
              </Link>
            )
          })}
        </div>

        {/* Right side: language toggle + book CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="text-xs font-medium uppercase tracking-widest text-white/70 hover:text-white transition-colors px-2 py-2"
            aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
          >
            {lang === 'vi' ? 'EN' : 'VI'}
          </button>

          <a
            href="https://beacons.ai/spicehomesaigon"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light px-4 py-2 min-h-0 [--btn-fill:#C4773B] [--btn-hover-text:#fff] [--btn-hover-border:#C4773B]"
          >
            {lang === 'vi' ? 'Đặt Phòng' : 'Book Now'}
          </a>
        </div>

        {/* Mobile: language + menu button (44px touch targets) */}
        <div className="md:hidden flex items-center -mr-2">
          <button
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="w-11 h-11 flex items-center justify-center text-xs font-medium uppercase tracking-widest text-white/80 active:text-accent"
            aria-label={lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
          >
            {lang === 'vi' ? 'EN' : 'VI'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-11 h-11 flex items-center justify-center text-white active:text-accent"
            aria-label={lang === 'vi' ? 'Mở / đóng menu' : 'Toggle menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown — slides open */}
      <div
        className={`md:hidden grid bg-dark transition-[grid-template-rows,visibility] duration-300 ease-out
          ${menuOpen ? 'grid-rows-[1fr] visible' : 'grid-rows-[0fr] invisible'}`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${60 + i * 40}ms` : '0ms' }}
                className={`block px-6 py-3.5 text-sm font-medium uppercase tracking-widest border-b border-white/5
                  transition-[opacity,transform,color] duration-300
                  ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}
                  ${isActive(link.href) ? 'text-accent' : 'text-white/85 active:text-accent'}`}
              >
                {lang === 'vi' ? link.vi : link.en}
              </Link>
            ))}
            <div className="p-5">
              <a
                href="https://beacons.ai/spicehomesaigon"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full text-sm"
              >
                {lang === 'vi' ? 'Đặt Phòng' : 'Book Now'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute left-0 bottom-0 h-0.5 w-full bg-accent origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </nav>
  )
}
