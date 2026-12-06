import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// ── PNG-Encoding ────────────────────────────────────────────────────────────
const CRC_TABLE = new Uint32Array(256)
for (let n = 0; n < 256; n++) {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  CRC_TABLE[n] = c >>> 0
}

function crc32(buf: Buffer): number {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type: string, data: Buffer): Buffer {
  const t = Buffer.from(type, 'ascii')
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])))
  return Buffer.concat([len, t, data, crc])
}

type PixelFn = (x: number, y: number, size: number) => [number, number, number, number]

function makePng(size: number, pixel: PixelFn): Buffer {
  const stride = size * 4 + 1
  const raw = Buffer.alloc(size * stride)
  for (let y = 0; y < size; y++) {
    const rowStart = y * stride
    raw[rowStart] = 0 // Filter: None
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = pixel(x, y, size)
      const o = rowStart + 1 + x * 4
      raw[o] = r
      raw[o + 1] = g
      raw[o + 2] = b
      raw[o + 3] = a
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // Bittiefe
  ihdr[9] = 6 // Farbtyp RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ── Icon-Design: Charcoal-Quadrat mit ruhiger Welle („Rhythmus“) ───────────
const BG: [number, number, number] = [28, 27, 26] // #1c1b1a
const WAVE: [number, number, number] = [158, 199, 168] // #9ec7a8

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function iconPixel(opts: { rounded: boolean; extent: number; amplitude: number }): PixelFn {
  return (x, y, size) => {
    const cx = size / 2
    const cy = size / 2

    // Hintergrund (Optional: abgerundetes Quadrat)
    let aBg = 1
    if (opts.rounded) {
      const r = size * 0.22
      const qx = Math.abs(x - cx) - (cx - r)
      const qy = Math.abs(y - cy) - (cy - r)
      const dist =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
      aBg = clamp01(0.5 - dist)
    }

    // Welle: dicke Sinus-Linie mit runden Enden
    const thick = size * 0.048
    const half = size * opts.extent
    const dx = Math.abs(x - cx)
    const waveY = cy + Math.sin((x / size) * Math.PI * 3 - 0.6) * size * opts.amplitude
    let aWave = 0
    if (dx <= half - thick) {
      aWave = clamp01(thick + 0.5 - Math.abs(y - waveY))
    } else if (dx <= half) {
      const d = Math.hypot(dx - (half - thick), y - waveY)
      aWave = clamp01(thick + 0.5 - d)
    }

    const alpha = aBg
    const t = aWave
    const r = Math.round(BG[0] + (WAVE[0] - BG[0]) * t)
    const g = Math.round(BG[1] + (WAVE[1] - BG[1]) * t)
    const b = Math.round(BG[2] + (WAVE[2] - BG[2]) * t)
    return [r, g, b, Math.round(alpha * 255)]
  }
}

const outDir = join(root, 'public', 'icons')
mkdirSync(outDir, { recursive: true })

writeFileSync(join(outDir, 'icon-192.png'), makePng(192, iconPixel({ rounded: true, extent: 0.3, amplitude: 0.13 })))
writeFileSync(join(outDir, 'icon-512.png'), makePng(512, iconPixel({ rounded: true, extent: 0.3, amplitude: 0.13 })))
writeFileSync(join(outDir, 'icon-maskable-512.png'), makePng(512, iconPixel({ rounded: false, extent: 0.24, amplitude: 0.11 })))

console.log('Icons geschrieben nach', outDir)
