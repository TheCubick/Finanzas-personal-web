/**
 * Genera las ilustraciones SVG que usan los README (banner, títulos, tarjetas, etc.),
 * una carpeta por idioma: readme-assets/en/ y readme-assets/es/.
 * Se ejecuta con: node scripts/generar-recursos-readme.mjs
 *
 * Usa la paleta del proyecto: verde primario, menta para lo positivo y rojo suave para egresos.
 * Para cambiar un texto, edita `textos`; para agregar un idioma, agrega otra entrada.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const carpetaDestino = join(dirname(fileURLToPath(import.meta.url)), '..', 'readme-assets')

const colores = {
  verdeProfundo: '#064E3B',
  verde: '#115E38',
  verdeBorde: '#1C7A55',
  menta: '#A7F3D0',
  mentaClaro: '#D1FAE5',
  textoClaro: '#ECFDF5',
  rojo: '#DC2626',
  rojoGrafica: '#F87171',
  ambar: '#F59E42',
  fondo: '#F8FAFC',
  superficie: '#FFFFFF',
  bordeClaro: '#E2E8F0',
  grisSuave: '#CBD5E1',
}

const tipografia = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ─────────────────────────── Textos por idioma ─────────────────────────── */

const textos = {
  en: {
    nombre: 'Ahorrita',
    etiquetaBanner: '// PERSONAL FINANCE APP',
    frase: 'Save a little, grow a lot.',
    tituloBanner: 'Ahorrita, a personal finance app: save a little, grow a lot',
    ingresos: 'Income',
    egresos: 'Expenses',
    secciones: ['What it is', 'What it does', 'Tools', 'Roadmap'],
    tituloPanorama: 'Status: in development. Built for one-handed use. Mission: know your money.',
    tarjetasPanorama: [
      { etiqueta: 'STATUS', grande: 'In development', lineas: ['Updated with every', 'version of the project.'] },
      {
        etiqueta: 'BUILT FOR',
        grande: 'One-handed use',
        lineas: ['Phone first, installable and', 'usable with or without internet.'],
      },
      {
        etiqueta: 'MISSION',
        grande: 'Know your money',
        lineas: ['Log a spend in seconds and', 'see the whole picture.'],
      },
    ],
    pantallas: {
      inicio: {
        nombre: 'Home',
        lineas: ['Balance, monthly income and expenses,', 'savings goals and biweekly plan.'],
        etiquetas: ['Balance', 'Chart', 'Goals', 'Debts'],
      },
      registrar: {
        nombre: 'Log',
        lineas: ['An income or expense in a few taps,', 'with your most used items first.'],
        etiquetas: ['Income', 'Expense', 'Payments'],
      },
      movimientos: {
        nombre: 'Movements',
        lineas: ['Your history filtered by month and year,', 'to edit, delete or export.'],
        etiquetas: ['Filters', 'Edit', 'CSV'],
      },
      ajustes: {
        nombre: 'Settings',
        lineas: ['Fixed costs, categories, balance,', 'savings goal and debts, your way.'],
        etiquetas: ['Fixed costs', 'Categories', 'Debts'],
      },
    },
    vistaPrevia: {
      pantalla: 'Home',
      saldo: 'BALANCE',
      titulo: 'Home screen illustration: balance, income and expenses chart, savings goal and bottom navigation',
    },
    pie: {
      grande: 'Work in progress',
      linea: 'This document is updated together with the app.',
      titulo: 'Work in progress. This document is updated together with the app.',
    },
  },
  es: {
    nombre: 'Ahorrita',
    etiquetaBanner: '// APP DE FINANZAS PERSONALES',
    frase: 'Ahorra poquito, crece mucho.',
    tituloBanner: 'Ahorrita, una app de finanzas personales: ahorra poquito, crece mucho',
    ingresos: 'Ingresos',
    egresos: 'Egresos',
    secciones: ['Qué es', 'Qué hace', 'Herramientas', 'Hoja de ruta'],
    tituloPanorama: 'Estado: en desarrollo. Pensada para usarse con una sola mano. Misión: conocer tu dinero.',
    tarjetasPanorama: [
      { etiqueta: 'ESTADO', grande: 'En desarrollo', lineas: ['Se actualiza con cada', 'versión del proyecto.'] },
      {
        etiqueta: 'PENSADA PARA',
        grande: 'Una sola mano',
        lineas: ['Primero el celular, instalable y', 'con o sin conexión a internet.'],
      },
      {
        etiqueta: 'MISIÓN',
        grande: 'Conocer tu dinero',
        lineas: ['Registrar un gasto en segundos', 'y ver el panorama completo.'],
      },
    ],
    pantallas: {
      inicio: {
        nombre: 'Inicio',
        lineas: ['Saldo, ingresos y egresos del mes,', 'metas de ahorro y plan quincenal.'],
        etiquetas: ['Saldo', 'Gráfica', 'Metas', 'Deudas'],
      },
      registrar: {
        nombre: 'Registrar',
        lineas: ['Un ingreso o egreso en pocos toques,', 'con lo que más usas primero.'],
        etiquetas: ['Ingreso', 'Egreso', 'Abonos'],
      },
      movimientos: {
        nombre: 'Movimientos',
        lineas: ['El historial filtrado por mes y año,', 'para editar, eliminar o exportar.'],
        etiquetas: ['Filtros', 'Editar', 'CSV'],
      },
      ajustes: {
        nombre: 'Ajustes',
        lineas: ['Gastos fijos, categorías, saldo, meta', 'de ahorro y deudas a tu medida.'],
        etiquetas: ['Gastos fijos', 'Categorías', 'Deudas'],
      },
    },
    vistaPrevia: {
      pantalla: 'Inicio',
      saldo: 'SALDO',
      titulo: 'Ilustración de la pantalla de inicio: saldo, gráfica de ingresos y egresos, meta de ahorro y navegación inferior',
    },
    pie: {
      grande: 'Proyecto en construcción',
      linea: 'Este documento se actualiza junto con la aplicación.',
      titulo: 'Proyecto en construcción. Este documento se actualiza junto con la aplicación.',
    },
  },
}

const escapar = (texto) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function envolver({ ancho, alto, titulo, defs = '', cuerpo }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" width="${ancho}" height="${alto}" role="img" aria-labelledby="titulo">
  <title id="titulo">${escapar(titulo)}</title>
  ${defs ? `<defs>${defs}</defs>` : ''}
  ${cuerpo}
</svg>
`
}

/* ─────────────────────────── Banner ─────────────────────────── */

function crearBanner(t) {
  const ancho = 1280
  const alto = 340
  const ingresos = [70, 100, 85, 125, 105, 140, 118]
  const egresos = [48, 62, 70, 58, 80, 66, 74]
  const base = 268

  const barras = ingresos
    .map((altura, i) => {
      const x = 831 + i * 50
      return `<rect x="${x}" y="${base - altura}" width="16" height="${altura}" rx="5" fill="${colores.menta}"/>
    <rect x="${x + 22}" y="${base - egresos[i]}" width="16" height="${egresos[i]}" rx="5" fill="${colores.rojoGrafica}"/>`
    })
    .join('\n    ')

  const defs = `
    <linearGradient id="fondo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colores.verdeProfundo}"/>
      <stop offset="1" stop-color="${colores.verde}"/>
    </linearGradient>
    <radialGradient id="brillo" cx="0.85" cy="0.1" r="0.7">
      <stop offset="0" stop-color="${colores.menta}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${colores.menta}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="puntos" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="${colores.menta}" fill-opacity="0.16"/>
    </pattern>
    <clipPath id="recorte"><rect width="${ancho}" height="${alto}" rx="28"/></clipPath>`

  const cuerpo = `
  <g clip-path="url(#recorte)">
    <rect width="${ancho}" height="${alto}" fill="url(#fondo)"/>
    <rect width="${ancho}" height="${alto}" fill="url(#puntos)"/>
    <rect width="${ancho}" height="${alto}" fill="url(#brillo)"/>
    <circle cx="1180" cy="300" r="150" fill="${colores.menta}" fill-opacity="0.05"/>
    <circle cx="90" cy="330" r="110" fill="${colores.menta}" fill-opacity="0.05"/>
  </g>
  <rect x="2" y="2" width="${ancho - 4}" height="${alto - 4}" rx="26" fill="none" stroke="${colores.verdeBorde}" stroke-width="2"/>

  <g font-family="${tipografia}">
    <text x="72" y="104" font-size="18" font-weight="700" letter-spacing="5" fill="${colores.menta}">${escapar(t.etiquetaBanner)}</text>
    <rect x="72" y="124" width="56" height="5" rx="2.5" fill="${colores.menta}"/>
    <text x="72" y="204" font-size="84" font-weight="800" fill="${colores.textoClaro}">${escapar(t.nombre)}</text>
    <text x="72" y="252" font-size="26" fill="${colores.menta}">${escapar(t.frase)}</text>
  </g>

  <rect x="800" y="48" width="400" height="244" rx="24" fill="${colores.menta}" fill-opacity="0.08" stroke="${colores.menta}" stroke-opacity="0.25" stroke-width="1.5"/>
  <g font-family="${tipografia}" font-size="15" fill="${colores.mentaClaro}">
    <circle cx="832" cy="84" r="6" fill="${colores.menta}"/>
    <text x="846" y="89">${escapar(t.ingresos)}</text>
    <circle cx="936" cy="84" r="6" fill="${colores.rojoGrafica}"/>
    <text x="950" y="89">${escapar(t.egresos)}</text>
  </g>
  <line x1="824" y1="${base + 5}" x2="1176" y2="${base + 5}" stroke="${colores.menta}" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round"/>
  <g>
    ${barras}
  </g>`

  return envolver({ ancho, alto, titulo: t.tituloBanner, defs, cuerpo })
}

/* ─────────────────────────── Títulos de sección ─────────────────────────── */

function crearTitulo(texto, numero) {
  const ancho = 1280
  const alto = 64
  const anchoEstimado = texto.length * 20.5 + 72
  const inicioLinea = Math.min(anchoEstimado + 24, 1100)

  const cuerpo = `
  <rect x="1" y="1" width="${ancho - 2}" height="${alto - 2}" rx="16" fill="${colores.verdeProfundo}" stroke="${colores.verdeBorde}" stroke-width="2"/>
  <rect x="24" y="17" width="6" height="30" rx="3" fill="${colores.menta}"/>
  <text x="48" y="42" font-family="${tipografia}" font-size="24" font-weight="800" letter-spacing="4" fill="${colores.textoClaro}">${escapar(texto.toUpperCase())}</text>
  <line x1="${inicioLinea}" y1="32" x2="1190" y2="32" stroke="${colores.menta}" stroke-opacity="0.25" stroke-width="2" stroke-linecap="round"/>
  <text x="1244" y="40" text-anchor="end" font-family="${tipografia}" font-size="22" font-weight="800" letter-spacing="2" fill="${colores.menta}" fill-opacity="0.55">${numero}</text>`

  return envolver({ ancho, alto, titulo: texto, cuerpo })
}

/* ─────────────────────────── Panorama (estado, uso y misión) ─────────────────────────── */

function crearPanorama(t) {
  const ancho = 1280
  const alto = 250

  const geometria = [
    { x: 0, ancho: 380, colorPunto: colores.ambar },
    { x: 400, ancho: 430, colorPunto: colores.menta },
    { x: 850, ancho: 430, colorPunto: colores.menta },
  ]

  const cuerpo = t.tarjetasPanorama
    .map((tarjeta, i) => {
      const g = geometria[i]
      const izquierda = g.x + 30
      return `
  <g font-family="${tipografia}">
    <rect x="${g.x + 1}" y="1" width="${g.ancho - 2}" height="${alto - 2}" rx="24" fill="${colores.verdeProfundo}" stroke="${colores.verdeBorde}" stroke-width="2"/>
    <circle cx="${g.x + g.ancho - 50}" cy="60" r="70" fill="${colores.menta}" fill-opacity="0.05"/>
    <circle cx="${izquierda + 6}" cy="56" r="13" fill="${g.colorPunto}" fill-opacity="0.25"/>
    <circle cx="${izquierda + 6}" cy="56" r="6" fill="${g.colorPunto}"/>
    <text x="${izquierda + 28}" y="61" font-size="14" font-weight="700" letter-spacing="3.5" fill="${colores.menta}" fill-opacity="0.85">${escapar(tarjeta.etiqueta)}</text>
    <text x="${izquierda}" y="128" font-size="32" font-weight="800" fill="${colores.textoClaro}">${escapar(tarjeta.grande)}</text>
    <text x="${izquierda}" y="170" font-size="19" fill="${colores.menta}">${escapar(tarjeta.lineas[0])}</text>
    <text x="${izquierda}" y="198" font-size="19" fill="${colores.menta}">${escapar(tarjeta.lineas[1])}</text>
  </g>`
    })
    .join('')

  return envolver({ ancho, alto, titulo: t.tituloPanorama, cuerpo })
}

/* ─────────────────────────── Tarjetas de pantallas ─────────────────────────── */

const glifos = {
  inicio: '<path d="M12 3 3 10.5V21h6.5v-6h5v6H21V10.5z"/>',
  registrar: '<path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/>',
  movimientos:
    '<path d="M3 5h3v3H3zm5 .5h13v2H8zM3 10.5h3v3H3zm5 .5h13v2H8zM3 16h3v3H3zm5 .5h13v2H8z"/>',
  ajustes:
    '<path d="M4 6h9v2H4zm13 0h3v2h-3zM4 16h3v2H4zm7 0h9v2h-9z"/><circle cx="15" cy="7" r="2.6"/><circle cx="9" cy="17" r="2.6"/>',
}

const anchoPastilla = (texto) => Math.round(texto.length * 9 + 32)

function crearTarjetaPantalla({ nombre, lineas, etiquetas, glifo }) {
  const ancho = 630
  const alto = 200

  let cursor = 32
  const pastillas = etiquetas
    .map((etiqueta) => {
      const w = anchoPastilla(etiqueta)
      const svg = `<rect x="${cursor}" y="148" width="${w}" height="32" rx="16" fill="${colores.menta}" fill-opacity="0.14" stroke="${colores.menta}" stroke-opacity="0.4"/>
    <text x="${cursor + w / 2}" y="169" text-anchor="middle" font-size="15" font-weight="600" fill="${colores.mentaClaro}">${escapar(etiqueta)}</text>`
      cursor += w + 10
      return svg
    })
    .join('\n    ')

  const cuerpo = `
  <g font-family="${tipografia}">
    <rect x="1" y="1" width="${ancho - 2}" height="${alto - 2}" rx="24" fill="${colores.verdeProfundo}" stroke="${colores.verdeBorde}" stroke-width="2"/>
    <circle cx="570" cy="20" r="90" fill="${colores.menta}" fill-opacity="0.05"/>
    <circle cx="64" cy="64" r="34" fill="${colores.menta}"/>
    <g transform="translate(45 45) scale(1.58)" fill="${colores.verdeProfundo}">${glifo}</g>
    <text x="120" y="62" font-size="30" font-weight="800" fill="${colores.textoClaro}">${escapar(nombre)}</text>
    <text x="120" y="94" font-size="19" fill="${colores.menta}">${escapar(lineas[0])}</text>
    <text x="120" y="120" font-size="19" fill="${colores.menta}">${escapar(lineas[1])}</text>
    ${pastillas}
  </g>`

  return envolver({ ancho, alto, titulo: `${nombre}: ${lineas.join(' ')}`, cuerpo })
}

/* ─────────────────────────── Ilustración del teléfono ─────────────────────────── */

function crearVistaPrevia(t) {
  const ancho = 230
  const alto = 268
  const ingresos = [22, 30, 26, 36, 30]
  const egresos = [14, 18, 20, 16, 22]
  const base = 176

  const barras = ingresos
    .map((altura, i) => {
      const x = 70 + i * 20
      return `<rect x="${x}" y="${base - altura}" width="7" height="${altura}" rx="2.5" fill="${colores.verde}"/>
    <rect x="${x + 9}" y="${base - egresos[i]}" width="7" height="${egresos[i]}" rx="2.5" fill="${colores.rojo}"/>`
    })
    .join('\n    ')

  const puntosNavegacion = [76, 100, 124, 148]
    .map(
      (cx, i) =>
        `<circle cx="${cx}" cy="236" r="3.5" fill="${i === 0 ? colores.verde : colores.grisSuave}"/>`,
    )
    .join('\n    ')

  const cuerpo = `
  <ellipse cx="115" cy="262" rx="62" ry="5" fill="${colores.verdeProfundo}" fill-opacity="0.2"/>
  <rect x="40" y="4" width="150" height="252" rx="28" fill="${colores.verdeProfundo}" stroke="${colores.verdeBorde}" stroke-width="2"/>
  <rect x="48" y="12" width="134" height="236" rx="21" fill="${colores.fondo}"/>
  <rect x="93" y="17" width="44" height="9" rx="4.5" fill="${colores.verdeProfundo}"/>

  <g font-family="${tipografia}">
    <text x="60" y="48" font-size="11" font-weight="800" fill="${colores.verdeProfundo}">${escapar(t.vistaPrevia.pantalla)}</text>
  </g>

  <rect x="58" y="58" width="114" height="52" rx="12" fill="${colores.verde}"/>
  <text x="68" y="74" font-family="${tipografia}" font-size="7.5" font-weight="700" letter-spacing="1.5" fill="${colores.menta}">${escapar(t.vistaPrevia.saldo)}</text>
  <rect x="68" y="82" width="62" height="10" rx="5" fill="${colores.mentaClaro}"/>
  <rect x="68" y="98" width="40" height="5" rx="2.5" fill="${colores.menta}" fill-opacity="0.5"/>

  <rect x="58" y="118" width="114" height="66" rx="12" fill="${colores.superficie}" stroke="${colores.bordeClaro}"/>
  <rect x="66" y="126" width="40" height="5" rx="2.5" fill="${colores.grisSuave}"/>
  <g>
    ${barras}
  </g>

  <rect x="58" y="192" width="114" height="28" rx="10" fill="${colores.superficie}" stroke="${colores.bordeClaro}"/>
  <rect x="66" y="199" width="44" height="5" rx="2.5" fill="${colores.grisSuave}"/>
  <rect x="66" y="210" width="98" height="6" rx="3" fill="${colores.mentaClaro}"/>
  <rect x="66" y="210" width="58" height="6" rx="3" fill="${colores.verde}"/>

  <rect x="58" y="228" width="114" height="16" rx="8" fill="${colores.superficie}" stroke="${colores.bordeClaro}"/>
  ${puntosNavegacion}`

  return envolver({ ancho, alto, titulo: t.vistaPrevia.titulo, cuerpo })
}

/* ─────────────────────────── Pie ─────────────────────────── */

function crearPie(t) {
  const ancho = 1280
  const alto = 120

  const defs = `
    <linearGradient id="fondo" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${colores.verdeProfundo}"/>
      <stop offset="1" stop-color="${colores.verde}"/>
    </linearGradient>`

  const cuerpo = `
  <rect x="1" y="1" width="${ancho - 2}" height="${alto - 2}" rx="24" fill="url(#fondo)" stroke="${colores.verdeBorde}" stroke-width="2"/>
  <g font-family="${tipografia}" text-anchor="middle">
    <text x="${ancho / 2}" y="54" font-size="28" font-weight="800" fill="${colores.textoClaro}">${escapar(t.pie.grande)}</text>
    <text x="${ancho / 2}" y="86" font-size="19" fill="${colores.menta}">${escapar(t.pie.linea)}</text>
  </g>
  <rect x="40" y="52" width="120" height="6" rx="3" fill="${colores.menta}" fill-opacity="0.35"/>
  <rect x="${ancho - 160}" y="52" width="120" height="6" rx="3" fill="${colores.menta}" fill-opacity="0.35"/>`

  return envolver({ ancho, alto, titulo: t.pie.titulo, defs, cuerpo })
}

/* ─────────────────────────── Escritura de archivos ─────────────────────────── */

function crearArchivos(t) {
  const [queEs, queHace, herramientas, hojaDeRuta] = t.secciones
  const { inicio, registrar, movimientos, ajustes } = t.pantallas
  return {
    'banner.svg': crearBanner(t),
    'vista-previa.svg': crearVistaPrevia(t),
    'panorama.svg': crearPanorama(t),
    'titulo-que-es.svg': crearTitulo(queEs, '01'),
    'titulo-que-hace.svg': crearTitulo(queHace, '02'),
    'titulo-herramientas.svg': crearTitulo(herramientas, '03'),
    'titulo-hoja-de-ruta.svg': crearTitulo(hojaDeRuta, '04'),
    'pantalla-inicio.svg': crearTarjetaPantalla({ ...inicio, glifo: glifos.inicio }),
    'pantalla-registrar.svg': crearTarjetaPantalla({ ...registrar, glifo: glifos.registrar }),
    'pantalla-movimientos.svg': crearTarjetaPantalla({ ...movimientos, glifo: glifos.movimientos }),
    'pantalla-ajustes.svg': crearTarjetaPantalla({ ...ajustes, glifo: glifos.ajustes }),
    'pie.svg': crearPie(t),
  }
}

for (const [idioma, t] of Object.entries(textos)) {
  const carpeta = join(carpetaDestino, idioma)
  mkdirSync(carpeta, { recursive: true })
  const archivos = crearArchivos(t)
  for (const [nombre, contenido] of Object.entries(archivos)) {
    writeFileSync(join(carpeta, nombre), contenido, 'utf8')
  }
  console.log(`${idioma}: ${Object.keys(archivos).length} archivos en ${carpeta}`)
}
