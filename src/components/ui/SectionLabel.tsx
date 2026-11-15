'use client'

import { useInView } from '@/lib/useInView'

interface Props {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className = '' }: Props) {
  const { ref, inView } = useInView<HTMLParagraphElement>()

  return (
    <p
      ref={ref}
      className={`section-label ${inView ? 'in-view' : ''} text-sm font-medium uppercase tracking-widest text-accent font-inter mb-3 ${className}`}
    >
      {children}
    </p>
  )
}
