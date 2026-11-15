'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  fade?: boolean
  /** Where the block comes from. Default: slides up. */
  direction?: 'up' | 'left' | 'right' | 'scale'
}

export function AnimateOnScroll({ children, className = '', delay = 0, fade = false, direction = 'up' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let timer: ReturnType<typeof setTimeout> | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => el.classList.add('in-view'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timer) clearTimeout(timer)
    }
  }, [delay])

  return (
    <div
      ref={ref}
      data-dir={direction}
      className={`${fade ? 'animate-fade' : 'animate-on-scroll'} ${className}`}
    >
      {children}
    </div>
  )
}
