// Erzeugt public/icons/icon-192.png und icon-512.png ohne externe Abhängigkeiten.
import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const crcTable = (() => {
  const t = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = -1
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ -1) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function encodePNG(w, h, rgba) {
  const stride = w * 4
  const raw = Buffer.alloc((stride + 1) * h)
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8 // Bittiefe
  ihdr[9] = 6 // Farbtyp RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const gauss = (x, mu, sig) => Math.exp(-((x - mu) ** 2) / (2 * sig * sig))

/** Rendert das Rhythm-Zeichen (Puls-Linie + Akzentpunkt) in einer RGBA-Puffergröße S. */
function render(S) {
  const buf = Buffer.alloc(S * S * 4)
  const set = (x, y, [r, g, b, a]) => {
    const i = (y * S + x) * 4
    buf[i] = r
    buf[i + 1] = g
    buf[i + 2] = b
    buf[i + 3] = a
  }
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) set(x, y, [0xfb, 0xfb, 0xfa, 255])

  const ink = [0x2f, 0x34, 0x37, 255]
  const accent = [0x3e, 0x7a, 0x55, 255]

  const y0 = 0.6 * S
  const A = 0.21 * S
  const tOf = (x) => x / S
  const yAt = (t) =>
    y0 - A * (1.05 * gauss(t, 0.4, 0.045) - 0.42 * gauss(t, 0.475, 0.035) + 0.72 * gauss(t, 0.545, 0.05))

  // Pulse-Linie als Stempel entlang der Kurve
  const lineR = 0.026 * S
  const pts = []
  for (let t = 0.14; t <= 0.86; t += 0.002) pts.push([t * S, yAt(t)])
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const t = tOf(x)
      if (t < 0.1 || t > 0.9) continue
      const dy = y - yAt(t)
      // horizontale Abstände nur in der Nähe der Kurve prüfen
      if (Math.abs(dy) > lineR * 2.2) continue
      for (const [px, py] of pts) {
        if ((x - px) ** 2 + (y - py) ** 2 <= lineR * lineR) {
          set(x, y, ink)
          break
        }
      }
    }
  }

  // Akzentpunkt am First der pulsenden Welle
  const cx = 0.4 * S
  const cy = yAt(0.4) - lineR * 2.6
  const dotR = 0.05 * S
  for (let y = Math.floor(cy - dotR); y <= Math.ceil(cy + dotR); y++)
    for (let x = Math.floor(cx - dotR); x <= Math.ceil(cx + dotR); x++) {
      if (x < 0 || y < 0 || x >= S || y >= S) continue
      if ((x - cx) ** 2 + (y - cy) ** 2 <= dotR * dotR) set(x, y, accent)
    }

  return buf
}

/** Box-Filter-Downsampling auf Zielgröße. */
function downsample(src, S, target) {
  const out = Buffer.alloc(target * target * 4)
  const scale = S / target
  for (let y = 0; y < target; y++) {
    for (let x = 0; x < target; x++) {
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      const x0 = Math.floor(x * scale)
      const x1 = Math.min(S, Math.ceil((x + 1) * scale))
      const y0 = Math.floor(y * scale)
      const y1 = Math.min(S, Math.ceil((y + 1) * scale))
      let n = 0
      for (let sy = y0; sy < y1; sy++)
        for (let sx = x0; sx < x1; sx++) {
          const i = (sy * S + sx) * 4
          r += src[i]
          g += src[i + 1]
          b += src[i + 2]
          a += src[i + 3]
          n++
        }
      const i = (y * target + x) * 4
      out[i] = Math.round(r / n)
      out[i + 1] = Math.round(g / n)
      out[i + 2] = Math.round(b / n)
      out[i + 3] = Math.round(a / n)
    }
  }
  return out
}

const dir = join(root, 'public', 'icons')
mkdirSync(dir, { recursive: true })
const big = render(512)
writeFileSync(join(dir, 'icon-512.png'), encodePNG(512, 512, big))
writeFileSync(join(dir, 'icon-192.png'), encodePNG(192, 192, downsample(big, 512, 192)))
console.log('Icons geschrieben:', dir)