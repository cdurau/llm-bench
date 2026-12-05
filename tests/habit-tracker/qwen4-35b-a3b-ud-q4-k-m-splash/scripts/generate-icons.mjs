// Erzeugt die PWA-Icons (PNG) ohne externe Abhängigkeiten.
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons')

function crc32(buf) {
  let c, crc = 0xffffffff
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    crc = (crc >>> 8) ^ c
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  const raw = Buffer.alloc(size * (1 + size * 4))
  for (let y = 0; y < size; y++) {
    rgba.copy(raw, y * (1 + size * 4) + 1, y * size * 4, (y + 1) * size * 4)
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const BG = [31, 30, 28] // #1F1E1C
const BONE = [247, 246, 243] // #F7F6F3
const SAGE = [122, 168, 138] // #7AA88A

// Rhythmus-Motiv: drei Balken unterschiedlicher Höhe plus Akzent-Punkt,
// gezeichnet auf einem 512er-Raster und auf Zielgröße skaliert.
function insideBar(x, y, bx, by, bw, bh, r) {
  const lx = x - bx
  const ly = y - by
  const cx = Math.max(r, Math.min(bw - r, lx))
  const cy = Math.max(r, Math.min(bh - r, ly))
  const dx = lx - cx
  const dy = ly - cy
  return dx * dx + dy * dy <= r * r
}

function render(size, contentScale) {
  const ss = 3
  const n = size * ss
  const px = Buffer.alloc(n * n * 3)
  const k = contentScale * (size / 512) * (512 / size) // Motive auf 512 definiert
  const scale = contentScale

  const barW = 92 * scale
  const gap = 44 * scale
  const heights = [200, 300, 240].map((v) => v * scale)
  const totalW = barW * 3 + gap * 2
  const x0 = (512 - totalW) / 2
  const baseY = 256 + (340 * scale) / 2 - 20 * scale
  const rad = 30 * scale
  const dotRad = 34 * scale
  const dotCx = x0 + 2 * (barW + gap) + barW / 2
  const dotCy = baseY - heights[2] - 70 * scale

  for (let py = 0; py < n; py++) {
    for (let pxx = 0; pxx < n; pxx++) {
      const x = (pxx + 0.5) / ss
      const y = (py + 0.5) / ss
      let color = BG
      let inside = false
      for (let i = 0; i < 3 && !inside; i++) {
        const bx = x0 + i * (barW + gap)
        if (insideBar(x, y, bx, baseY - heights[i], barW, heights[i], rad)) inside = true
      }
      const ddx = x - dotCx
      const ddy = y - dotCy
      if (ddx * ddx + ddy * ddy <= dotRad * dotRad) color = SAGE
      else if (inside) color = BONE
      const o = (py * n + pxx) * 3
      px[o] = color[0]
      px[o + 1] = color[1]
      px[o + 2] = color[2]
    }
  }

  const out = Buffer.alloc(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const o = ((y * ss + sy) * n + (x * ss + sx)) * 3
          r += px[o]
          g += px[o + 1]
          b += px[o + 2]
        }
      }
      const cnt = ss * ss
      const o = (y * size + x) * 4
      out[o] = r / cnt
      out[o + 1] = g / cnt
      out[o + 2] = b / cnt
      out[o + 3] = 255
    }
  }
  return out
}

for (const [name, size, scale] of [
  ['icon-192.png', 192, 0.62],
  ['icon-512.png', 512, 0.62],
  ['icon-512-maskable.png', 512, 0.46],
]) {
  writeFileSync(join(outDir, name), encodePng(size, render(size, scale)))
  console.log('geschreiben:', name)
}