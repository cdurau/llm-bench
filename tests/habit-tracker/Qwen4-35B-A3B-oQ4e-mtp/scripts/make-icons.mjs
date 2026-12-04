// Erzeugt public/pwa-192.png und public/pwa-512.png ohne externe Abhängigkeiten.
// Motiv: vier aufsteigende Balken (Rhythmus/Fortschritt) auf warmem Bone-Ground.
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// --- minimaler PNG-Writer (RGBA, Filter 0) ---
const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function writePNG(path, size, pixelAt) {
  const raw = Buffer.alloc(size * (size * 4 + 1))
  let o = 0
  for (let y = 0; y < size; y++) {
    raw[o++] = 0 // Filter: None
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixelAt(x, y)
      raw[o++] = r
      raw[o++] = g
      raw[o++] = b
      raw[o++] = 255
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // Bittiefe
  ihdr[9] = 6 // Farbtyp RGBA
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
  writeFileSync(path, png)
  console.log(`${path} (${png.length} Bytes)`)
}

// --- Motiv ---
const BG = [247, 246, 243] // #f7f6f3
const INK = [47, 52, 55] // #2f3437
const ACCENT = [91, 138, 94] // #5b8a5e

function makePixel(size) {
  const w = size * 0.11
  const gap = size * 0.06
  const total = 4 * w + 3 * gap
  const x0 = (size - total) / 2
  const baseline = size * 0.72
  const heights = [0.2, 0.3, 0.4, 0.5].map((h) => size * h)
  const bars = heights.map((h, i) => ({
    left: x0 + i * (w + gap),
    top: baseline - h,
    w,
    bottom: baseline,
  }))
  // Akzentpunkt über dem höchsten Balken
  const last = bars[3]
  const dotC = { x: last.left + w / 2, y: last.top - size * 0.075, r: size * 0.038 }

  const inStadium = (px, py, b) => {
    if (px < b.left || px > b.left + b.w) return false
    const r = b.w / 2
    if (py >= b.top + r && py <= b.bottom - r) return true
    const cx = b.left + r
    if (py < b.top + r) return (px - cx) ** 2 + (py - (b.top + r)) ** 2 <= r * r
    return (px - cx) ** 2 + (py - (b.bottom - r)) ** 2 <= r * r
  }

  return (x, y) => {
    for (const b of bars) if (inStadium(x + 0.5, y + 0.5, b)) return INK
    if ((x + 0.5 - dotC.x) ** 2 + (y + 0.5 - dotC.y) ** 2 <= dotC.r ** 2) return ACCENT
    return BG
  }
}

mkdirSync(join(root, 'public'), { recursive: true })
writePNG(join(root, 'public', 'pwa-192.png'), 192, makePixel(192))
writePNG(join(root, 'public', 'pwa-512.png'), 512, makePixel(512))
