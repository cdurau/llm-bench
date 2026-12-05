// Erzeugt die App-Icons (PNG) ohne externe Abhängigkeiten.
// Design: tiefgrüner Grund, drei aufsteigende Bone-farbene Balken (Rhythmus).
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// --- Minimaler PNG-Encoder ----------------------------------------------
const CRC_TABLE = (() => {
  const table = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c
  }
  return table
})()

function crc32(bytes) {
  let c = 0xffffffff
  for (const byte of bytes) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(typeAndData))
  return Buffer.concat([length, typeAndData, crc])
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // Bit-Tiefe
  ihdr[9] = 6 // Farbtyp RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0 // Filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4)
  }
  const idat = deflateSync(raw, { level: 9 })
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// --- Zeichnen -------------------------------------------------------------
const BG = [0x2f, 0x5d, 0x46, 255] // tiefgrün
const FILL = [0xf7, 0xf6, 0xf3, 255] // bone

/** Distance to rounded rectangle boundary (negative = inside). */
function sdRoundRect(x, y, cx, cy, hw, hh, r) {
  const dx = Math.abs(x - cx) - (hw - r)
  const dy = Math.abs(y - cy) - (hh - r)
  const ax = Math.max(dx, 0)
  const ay = Math.max(dy, 0)
  return Math.hypot(ax, ay) + Math.min(Math.max(dx, dy), 0) - r
}

function drawIcon(size, { fullBleed }) {
  const rgba = Buffer.alloc(size * size * 4)
  const corner = fullBleed ? 0 : size * 0.22

  // Balken: (mittleres x, halbe Breite, Oberkante y)
  const bw = size * 0.085
  const bars = [
    { cx: size * 0.3, top: size * 0.5, bottom: size * 0.76 },
    { cx: size * 0.5, top: size * 0.38, bottom: size * 0.76 },
    { cx: size * 0.7, top: size * 0.26, bottom: size * 0.76 },
  ]

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = px + 0.5
      const y = py + 0.5
      let alpha = 255

      if (corner > 0) {
        // Abgerundete Außenecke als Maske
        const d = sdRoundRect(
          x,
          y,
          size / 2,
          size / 2,
          size / 2,
          size / 2,
          corner,
        )
        if (d > 0) alpha = 0
        else if (d > -1.5) alpha = Math.round(255 * Math.max(0, 1 + d / 1.5))
      }

      let inside = false
      for (const bar of bars) {
        const d = sdRoundRect(
          x,
          y,
          bar.cx,
          (bar.top + bar.bottom) / 2,
          bw,
          (bar.bottom - bar.top) / 2,
          bw,
        )
        if (d <= 0) {
          inside = true
          break
        }
      }

      const offset = (py * size + px) * 4
      if (inside) {
        rgba[offset] = FILL[0]
        rgba[offset + 1] = FILL[1]
        rgba[offset + 2] = FILL[2]
        rgba[offset + 3] = alpha
      } else {
        rgba[offset] = BG[0]
        rgba[offset + 1] = BG[1]
        rgba[offset + 2] = BG[2]
        rgba[offset + 3] = alpha
      }
    }
  }
  return encodePng(size, size, rgba)
}

const targets = [
  ['public/icons/icon-192.png', 192, false],
  ['public/icons/icon-512.png', 512, false],
  ['public/icons/maskable-192.png', 192, true],
  ['public/icons/maskable-512.png', 512, true],
  ['public/apple-touch-icon.png', 180, true],
]

for (const [relPath, size, fullBleed] of targets) {
  const path = join(ROOT, relPath)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, drawIcon(size, { fullBleed }))
  console.log(`${relPath} (${size}x${size}) geschrieben`)
}