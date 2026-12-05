/**
 * Erzeugt die PWA-Icons (192/512 PNG) ohne externe Abhängigkeiten:
 * grüne, abgerundete Fläche + weiße Puls-Linie, gerendert per
 * Points-in-Shapes-Test mit 3×3-Supersampling, PNG per zlib.
 *
 * Aufruf: node scripts/make-icons.mjs
 */
import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// ---------- PNG-Encoder ----------

const CRC_TABLE = new Int32Array(256).map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c
})

function crc32(buf) {
  let c = 0xffffffff
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const out = Buffer.alloc(8 + data.length + 4)
  out.writeUInt32BE(data.length, 0)
  out.write(type, 4, 'ascii')
  data.copy(out, 8)
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length)
  return out
}

function encodePNG(width, height, rgba) {
  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0 // Filter: None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // Bittiefe
  ihdr[9] = 6 // Farbtyp RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ---------- Zeichnen ----------

const BG = [47, 122, 79] // #2f7a4f
const FG = [255, 255, 255]

// Puls-Linie (Anteil-Koordinaten), innerhalb der maskable-Safe-Zone.
const PULSE = [
  [0.2, 0.56],
  [0.35, 0.56],
  [0.43, 0.38],
  [0.53, 0.68],
  [0.61, 0.5],
  [0.8, 0.5],
]

function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax
  const dy = by - ay
  const len2 = dx * dx + dy * dy
  let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2
  t = Math.max(0, Math.min(1, t))
  const cx = ax + t * dx
  const cy = ay + t * dy
  return Math.hypot(px - cx, py - cy)
}

function onPulse(x, y, size) {
  const w = size * 0.072 // Strichbreite
  for (let i = 0; i < PULSE.length - 1; i++) {
    const [ax, ay] = PULSE[i]
    const [bx, by] = PULSE[i + 1]
    if (distToSegment(x * size, y * size, ax * size, ay * size, bx * size, by * size) <= w) {
      return true
    }
  }
  return false
}

function insideRoundedRect(x, y, size, radius) {
  const rx = Math.max(radius - x, x - (size - 1 - radius), 0)
  const ry = Math.max(radius - y, y - (size - 1 - radius), 0)
  return rx * rx + ry * ry <= radius * radius
}

function makeIcon(size) {
  const radius = size * 0.22
  const SS = 3 // Supersampling
  const rgba = Buffer.alloc(size * size * 4)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let bgHits = 0
      let fgHits = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = (px + (sx + 0.5) / SS) / size
          const y = (py + (sy + 0.5) / SS) / size
          if (insideRoundedRect(x * size, y * size, size, radius)) {
            bgHits++
            if (onPulse(x, y, size)) fgHits++
          }
        }
      }
      const total = SS * SS
      const i = (py * size + px) * 4
      if (bgHits === 0) {
        rgba[i + 3] = 0
      } else {
        const cover = bgHits / total
        const fg = fgHits / bgHits
        rgba[i] = Math.round(FG[0] * fg + BG[0] * (1 - fg))
        rgba[i + 1] = Math.round(FG[1] * fg + BG[1] * (1 - fg))
        rgba[i + 2] = Math.round(FG[2] * fg + BG[2] * (1 - fg))
        rgba[i + 3] = Math.round(255 * cover)
      }
    }
  }
  return encodePNG(size, size, rgba)
}

mkdirSync(join(root, 'public', 'icons'), { recursive: true })
writeFileSync(join(root, 'public', 'icons', 'icon-192.png'), makeIcon(192))
writeFileSync(join(root, 'public', 'icons', 'icon-512.png'), makeIcon(512))
console.log('Icons geschrieben: public/icons/icon-192.png, icon-512.png')