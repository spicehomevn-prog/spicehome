// Shrinks the photos in public/images so the site loads fast on phones.
//
//   node scripts/optimize-images.mjs            (run from spicehome/)
//   node scripts/optimize-images.mjs rooms/room-101   (only that folder or file prefix)
//
// - The untouched original of every photo is kept in spicehome/originals/ (git-ignored).
//   The script always reads from that copy, so it is safe to run again: drop a new photo
//   into public/images and re-run.
// - Each photo is rewritten in place (same file name): long edge <= 2000px, JPEG q80.
// - Photos under rooms/ and common/ also get a 900px "<name>-sm.jpg" used by cards,
//   grids and thumbnails (see src/lib/img.ts).
//
// sharp lives in scripts/node_modules (installed with corepack pnpm; npm is broken here):
//   cd scripts && node /e/node_modules/corepack/dist/corepack.js pnpm@9.15.0 add -D sharp --config.node-linker=hoisted --ignore-workspace

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'public', 'images')
const BACKUP = path.join(root, 'originals')

const only = process.argv[2] // optional prefix inside public/images, e.g. rooms/room-101
const FULL_EDGE = 2000
const SMALL_EDGE = 900
const mb = n => (n / 1024 / 1024).toFixed(1) + ' MB'

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else yield full
  }
}

const exists = p => fs.access(p).then(() => true, () => false)

let before = 0
let after = 0
let count = 0
let smallCount = 0

for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file)
  const ext = path.extname(file).toLowerCase()
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue
  if (only && !rel.split(path.sep).join('/').startsWith(only)) continue
  if (/-sm\.jpg$/i.test(file)) continue

  // 1. Back up the original once, then always work from the backup.
  const backup = path.join(BACKUP, rel)
  if (!(await exists(backup))) {
    await fs.mkdir(path.dirname(backup), { recursive: true })
    await fs.copyFile(file, backup)
  }
  const input = await fs.readFile(backup)
  before += input.length

  // 2. Full-size version, same name and format.
  const base = sharp(input, { failOn: 'none' }).rotate() // bake in EXIF rotation
  const resized = base.clone().resize({ width: FULL_EDGE, height: FULL_EDGE, fit: 'inside', withoutEnlargement: true })
  const out = ext === '.png'
    ? await resized.png({ compressionLevel: 9, palette: false }).toBuffer()
    : await resized.jpeg({ quality: 80, mozjpeg: true }).toBuffer()
  // Never make a file bigger than its original.
  const final = out.length < input.length ? out : input
  await fs.writeFile(file, final)
  after += final.length
  count++

  // 3. Small variant for cards / grids / thumbnails.
  const top = rel.split(path.sep)[0]
  const isOg = path.basename(file).toLowerCase() === 'og.jpg'
  if ((top === 'rooms' || top === 'common') && ext !== '.png' && !isOg) {
    const small = await base.clone()
      .resize({ width: SMALL_EDGE, height: SMALL_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 74, mozjpeg: true })
      .toBuffer()
    const smallPath = file.replace(/\.(jpe?g)$/i, '-sm.jpg')
    await fs.writeFile(smallPath, small)
    after += small.length
    smallCount++
  }
}

console.log(`${count} photos: ${mb(before)} -> ${mb(after)} (including ${smallCount} small variants)`)
console.log(`Originals kept in ${BACKUP}`)
