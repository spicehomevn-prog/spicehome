'use client'

import { createElement, type CSSProperties } from 'react'
import { useInView } from '@/lib/useInView'

interface Props {
  /** Heading text. Use `lines` instead when the heading has fixed line breaks. */
  text?: string
  lines?: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  /** Delay before the first word starts, in ms */
  delay?: number
  style?: CSSProperties
}

/**
 * Heading whose words slide up one after another when it scrolls into view.
 * Splits by word (never by letter) so Vietnamese accents stay intact; screen
 * readers get the full sentence through aria-label.
 */
export function AnimatedHeading({ text, lines, as = 'h2', className = '', delay = 0, style }: Props) {
  const { ref, inView } = useInView<HTMLHeadingElement>()
  const rows = lines ?? [text ?? '']
  const label = rows.join(' ')
  let index = 0

  const content = rows.map((row, r) => {
    const words = row.split(/\s+/).filter(Boolean)
    const nodes = words.flatMap((word, w) => {
      const i = index++
      const el = (
        <span key={`${r}-${w}`} className="rh-word">
          <span style={{ '--i': i } as CSSProperties}>{word}</span>
        </span>
      )
      return w < words.length - 1 ? [el, ' '] : [el]
    })
    return rows.length > 1
      ? <span key={r} className="rh-line">{nodes}</span>
      : nodes
  })

  return createElement(
    as,
    {
      ref,
      className: `reveal-heading ${inView ? 'in-view' : ''} ${className}`,
      'aria-label': label,
      style: { ...style, '--d': `${delay}ms` } as CSSProperties,
    },
    <span aria-hidden="true">{content}</span>
  )
}
