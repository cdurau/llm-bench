import { createWriteStream } from 'node:fs'
import { deflateSync } from 'node:zlib'

// Build CRC table
function makeCrcTable() {
  const t = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
    t[i] = c >>> 0
  }
  return t
}
function crc32(buf) {
  let c = 0xFFFFFFFF
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xFF]
  return (c ^ 0xFFFFFFFF) >>> 0
}
const CRC_TABLE = makeCrcTable()

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data]), CRC_TABLE))
  return Buffer.concat([len, typeBuf, data, crc])
}

function solidPNG(size, r, g, b) {
  // Raw data: each row has 1 filter byte + width*4 RGBA bytes
  const raw = Buffer.alloc(size * (size * 4 + 1))
  for (let y = 0; y < size; y++) {
    const off = y * (size * 4 + 1)
    raw[off] = 0 // filter None
    for (let x = 0; x < size; x++) {
      const p = off + 1 + x * 4
      raw[p] = r; raw[p+1] = g; raw[p+2] = b; raw[p+3] = 255
    }
  }
  // IHDR
  const ihdr = Buffer.alloc(16)
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4)
  ihdr[8]=8; ihdr[9]=2; ihdr[10]=0; ihdr[11]=0; ihdr[12]=0
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', deflateSync(raw)),
    makeChunk('IEND', Buffer.alloc(0))
  ])
}

const base = '/data/OpenBot/Agents/agent-9b97e5b9-4a3f-446d-9803-31a2f54bf52f/qwen-3.6/public/icons/'
const c = [124, 58, 237] // #7C3AED
createWriteStream(base + 'icon-192x192.png').write(solidPNG(192, ...c))
createWriteStream(base + 'icon-512x512.png').write(solidPNG(512, ...c))
console.log('Icons written')
