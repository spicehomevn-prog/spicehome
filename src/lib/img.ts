/**
 * Path of the small (900px) variant of a photo, written next to the original by
 * `scripts/optimize-images.mjs` for everything under `/images/rooms` and `/images/common`.
 * Used for cards, grids and thumbnails so phones do not download the full-size file.
 */
export function smallSrc(src: string): string {
  if (!/^\/images\/(rooms|common)\//.test(src)) return src
  if (/-sm\.jpg$/i.test(src) || /\/og\.jpg$/i.test(src)) return src
  return src.replace(/\.(jpe?g)$/i, '-sm.jpg')
}
