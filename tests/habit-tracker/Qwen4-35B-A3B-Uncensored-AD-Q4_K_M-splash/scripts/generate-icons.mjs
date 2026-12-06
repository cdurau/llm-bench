// Erzeugt die PWA-Icons (PNG) ohne Zusatzabhängigkeiten:
// Puls-Linie auf warmem Bone-Grund, 3×3-Supersampling für weiche Kanten.
import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

const BG = [247, 246, 243] // #F7F6F3
const FG = [47, 109, 90] // #2F6D5A
const POINTS = [
  [0.14, 0.55],
  [0.3, 0.55],
  [0.4, 0.34],
  [0.52, 0.74],
  [0.62, 0.44],
  [0.7, 0.55],
  [0.86, 0.55],
]

const SEGS = []
for (let i = 0; i < POINTS.length - 1; i++) {
  SEGS.push([
    POINTS[i][0],
    POINTS[i][1],
    POINTS[i + 1][0],
    POINTS[i + 1][1],
  ])
}

function distToSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax
  const dy = by - ay
  const l2 = dx * dx + dy * dy
  let t = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0
  t = Math.max(0, Math.min(1, t))
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

/** Deckungswert 0–1 für die Pixelmitte (3×3-Subsamples). */
function coverage(x, y, halfWidth) {
  let hit = 0
  for (let sy = -1; sy <= 1; sy++) {
    for (let sx = -1; sx <= 1; sx++) {
      const px = x + (sx + 0.5) / 3
      const py = y + (sy + 0.5) / 3
      for (const [ax, ay, bx, by] of SEGS) {
        if (distToSeg(px, py, ax, ay, bx, by) <= halfWidth) {
          hit++
          break
        }
      }
    }
  }
  return hit / 9
}

let table
function crc32(buf) {
  if (!table) {
    table = new Int32Array(256)
    for (let n = 0; n < 256; n++) {
      let c = n
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      table[n] = c
    }
  }
  let c = 0xffffffff
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const t = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])))
  return Buffer.concat([len, t, data, crc])
}

function png(size) {
  const half = size * 0.036
  const raw = Buffer.alloc(size * (1 + size * 4))
  let o = 0
  for (let y = 0; y < size; y++) {
    raw[o++] = 0
    for (let x = 0; x < size; x++) {
      const a = coverage(x + 0.5, y + 0.5, half)
      raw[o++] = Math.round(BG[0] + (FG[0] - BG[0]) * a)
      raw[o++] = Math.round(BG[1] + (FG[1] - BG[1]) * a)
      raw[o++] = Math.round(BG[2] + (FG[2] - BG[2]) * a)
      raw[o++] = 255
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // Bittiefe
  ihdr[9] = 6 // Farbtyp RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync(outDir, { recursive: true })
for (const [name, size] of [
  ['pwa-192x192.png', 192],
  ['pwa-512x512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  writeFileSync(join(outDir, name), png(size))
  console.log(`${name} (${size}×${size})`)
}