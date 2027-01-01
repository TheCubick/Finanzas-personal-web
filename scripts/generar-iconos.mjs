// Genera los iconos PNG de la PWA sin dependencias externas (solo zlib).
// Uso: npm run iconos
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const carpetaPublica = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
mkdirSync(carpetaPublica, { recursive: true })

const COLOR_FONDO = [0x11, 0x5e, 0x38]
const COLOR_MENTA = [0xa7, 0xf3, 0xd0]
const COLOR_MENTA_SUAVE = [0xd1, 0xfa, 0xe5]

// Tabla CRC32 para los fragmentos PNG.
const tablaCrc = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
function calcularCrc(bytes) {
  let c = 0xffffffff
  for (const b of bytes) c = tablaCrc[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function crearFragmento(tipo, datos) {
  const largo = Buffer.alloc(4)
  largo.writeUInt32BE(datos.length)
  const cuerpo = Buffer.concat([Buffer.from(tipo, 'ascii'), datos])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(calcularCrc(cuerpo))
  return Buffer.concat([largo, cuerpo, crc])
}

// Dibuja fondo verde + tres barras ascendentes dentro de la zona segura (60% central),
// con 4x4 supermuestreo para bordes suaves en las esquinas redondeadas.
function dibujarIcono(tamano) {
  const barras = [
    { x: 0.27, ancho: 0.14, alto: 0.2, color: COLOR_MENTA },
    { x: 0.43, ancho: 0.14, alto: 0.32, color: COLOR_MENTA },
    { x: 0.59, ancho: 0.14, alto: 0.46, color: COLOR_MENTA_SUAVE },
  ]
  const base = 0.73
  const radio = 0.035
  const pixeles = Buffer.alloc(tamano * tamano * 3)
  const sub = 4

  function colorEn(px, py) {
    for (const b of barras) {
      const izq = b.x, der = b.x + b.ancho, arr = base - b.alto, aba = base
      if (px >= izq && px <= der && py >= arr && py <= aba) {
        const cx = Math.min(Math.max(px, izq + radio), der - radio)
        const cy = Math.min(Math.max(py, arr + radio), aba - radio)
        if (Math.hypot(px - cx, py - cy) <= radio) return b.color
      }
    }
    return COLOR_FONDO
  }

  for (let y = 0; y < tamano; y++) {
    for (let x = 0; x < tamano; x++) {
      let r = 0, g = 0, b = 0
      for (let sy = 0; sy < sub; sy++) {
        for (let sx = 0; sx < sub; sx++) {
          const c = colorEn((x + (sx + 0.5) / sub) / tamano, (y + (sy + 0.5) / sub) / tamano)
          r += c[0]; g += c[1]; b += c[2]
        }
      }
      const i = (y * tamano + x) * 3
      pixeles[i] = Math.round(r / (sub * sub))
      pixeles[i + 1] = Math.round(g / (sub * sub))
      pixeles[i + 2] = Math.round(b / (sub * sub))
    }
  }

  const filas = Buffer.alloc((tamano * 3 + 1) * tamano)
  for (let y = 0; y < tamano; y++) {
    filas[y * (tamano * 3 + 1)] = 0
    pixeles.copy(filas, y * (tamano * 3 + 1) + 1, y * tamano * 3, (y + 1) * tamano * 3)
  }
  const cabecera = Buffer.alloc(13)
  cabecera.writeUInt32BE(tamano, 0)
  cabecera.writeUInt32BE(tamano, 4)
  cabecera[8] = 8 // profundidad
  cabecera[9] = 2 // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    crearFragmento('IHDR', cabecera),
    crearFragmento('IDAT', deflateSync(filas, { level: 9 })),
    crearFragmento('IEND', Buffer.alloc(0)),
  ])
}

for (const [nombre, tamano] of [
  ['icono-192.png', 192],
  ['icono-512.png', 512],
  ['icono-apple-180.png', 180], // iOS redondea las esquinas por su cuenta
]) {
  writeFileSync(join(carpetaPublica, nombre), dibujarIcono(tamano))
  console.log('Generado', nombre)
}
