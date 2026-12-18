/**
 * Converts raw design assets into optimized, watermark-free WebP files in public/images/.
 *
 *   npm run images
 */
import sharp from 'sharp'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'layout design'
const OUT = 'public/images'
const INTRO_SRC = 'C:/Users/ASUS/.gemini/antigravity/brain/b182a566-c4ec-44c5-be69-54a5446e6d55/.user_uploaded/media_1797436288198_8efd7410.jpg'
const CURTAINS_SRC = 'C:/Users/ASUS/.gemini/antigravity/brain/b182a566-c4ec-44c5-be69-54a5446e6d55/.user_uploaded/media_1797436334313_5f41c59d.jpg'

// ── Couple photographs with watermark-clearing crops ──────────────────
// crop: [left, top, width, height] in source pixels
const PHOTOS = [
  { file: 'f28ca54c1054f0bb36dabeed8507eb50.jpg', name: 'couple-angkor-embrace', crop: [0, 0, 800, 1120] },
  { file: '4ec76ebe8a16a120c62f52d9054fec91.jpg', name: 'couple-angkor-lake', crop: [0, 0, 800, 1120] },
  { file: '651dd0581bf85bfbd9f6eb5d0b459252.jpg', name: 'couple-golden-closeup', crop: [0, 0, 736, 1104], patchBand: { top: 615, height: 68 } },
  { file: 'a53d193596d7e59e209cc25fe018eae3.jpg', name: 'couple-angkor-portraits', crop: [0, 62, 900, 1138] },
  { file: 'd6cc096b08419fa2bcadbcb88b7f8e01.jpg', name: 'couple-lotus-garland', crop: [0, 0, 736, 1020] },
  { file: 'fdfcf7995cd7c0ee0dcaf1ac68cbc9b8.jpg', name: 'couple-ceremony-burgundy', crop: [0, 0, 736, 1020] },
  { file: 'a8d90b9c78e3983de406e76af50e4334.jpg', name: 'couple-emerald-walk', crop: [0, 0, 736, 995] },
  { file: '9e6606781bc436d2cfe27f72b08871f5.jpg', name: 'couple-sage-portrait', crop: [0, 36, 736, 988] },
]
const PHOTO_WIDTHS = [480, 800]

// ── Decorative textures ───────────────────────────────────────────────
const DECOR = [
  { src: path.join(SRC, '41552b464cf4e00fbc8c63a1b9c819f1.jpg'), out: 'bg-lace-linen', width: 736 },
  { src: INTRO_SRC, out: 'intro-purple-envelope', width: 900 },
  // Crop bottom 56px to completely remove "INVITES BY AYLA" watermark
  { src: CURTAINS_SRC, out: 'transition-curtains', crop: [0, 0, 720, 1222], width: 720 },
]

/** Smoothly replaces a thin horizontal watermark strip by blending pixels from above/below. */
async function patchHorizontalBand(buffer, { top, height }) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  const out = Buffer.from(data)
  const y0 = Math.max(2, top)
  const y1 = Math.min(h - 3, top + height)

  for (let y = y0; y <= y1; y++) {
    const t = (y - y0) / Math.max(1, y1 - y0)
    // Sample symmetrically from clean embroidery just above and below the watermark
    const srcAbove = Math.max(0, y0 - 1 - ((y - y0) % 28))
    const srcBelow = Math.min(h - 1, y1 + 1 + ((y1 - y) % 28))
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * c
      const ia = (srcAbove * w + x) * c
      const ib = (srcBelow * w + x) * c
      for (let k = 0; k < 3; k++) {
        out[idx + k] = Math.round(data[ia + k] * (1 - t) + data[ib + k] * t)
      }
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: c } }).png().toBuffer()
}

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

for (const p of PHOTOS) {
  let buf = await sharp(path.join(SRC, p.file))
    .extract({ left: p.crop[0], top: p.crop[1], width: p.crop[2], height: p.crop[3] })
    .toBuffer()
  if (p.patchBand) {
    buf = await patchHorizontalBand(buf, p.patchBand)
  }
  for (const width of PHOTO_WIDTHS) {
    await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .blur(12)
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `${p.name}-${width}.webp`))
  }
  console.log('photo', p.name)
}

for (const d of DECOR) {
  let img = sharp(d.src)
  if (d.crop) {
    img = sharp(await img.extract({ left: d.crop[0], top: d.crop[1], width: d.crop[2], height: d.crop[3] }).toBuffer())
  }
  await img
    .resize({ width: d.width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(OUT, `${d.out}.webp`))
  console.log('decor', d.out)
}

// Also generate clean left & right halves of the curtains for the parting animation
const curtainsBuf = await sharp(path.join(OUT, 'transition-curtains.webp')).toBuffer()
const meta = await sharp(curtainsBuf).metadata()
const halfW = Math.floor(meta.width / 2)
await sharp(curtainsBuf)
  .extract({ left: 0, top: 0, width: halfW, height: meta.height })
  .webp({ quality: 80 })
  .toFile(path.join(OUT, 'transition-curtain-left.webp'))
await sharp(curtainsBuf)
  .extract({ left: halfW, top: 0, width: meta.width - halfW, height: meta.height })
  .webp({ quality: 80 })
  .toFile(path.join(OUT, 'transition-curtain-right.webp'))
console.log('decor transition-curtain-left/right')