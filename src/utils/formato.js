import { MESES } from '../constantes'
import { obtenerIdiomaActivo, obtenerLocale } from '../i18n/idioma'

// La moneda sigue siendo el peso mexicano hasta que cada persona pueda elegir la suya (hoja de ruta).
// `narrowSymbol` muestra "$" en vez de "MX$" también en inglés.
const formateadoresMoneda = new Map()
function formateadorMoneda() {
  const locale = obtenerLocale()
  if (!formateadoresMoneda.has(locale)) {
    formateadoresMoneda.set(
      locale,
      new Intl.NumberFormat(locale, { style: 'currency', currency: 'MXN', currencyDisplay: 'narrowSymbol' }),
    )
  }
  return formateadoresMoneda.get(locale)
}

export const formatearMoneda = (monto) => formateadorMoneda().format(Number(monto) || 0)

export const redondear = (numero) => Math.round((Number(numero) || 0) * 100) / 100

export const formatearPorcentaje = (fraccion) =>
  `${(Math.max(0, fraccion) * 100).toLocaleString(obtenerLocale(), { maximumFractionDigits: 1 })}%`

/** Fecha de hoy en formato AAAA-MM-DD según la zona horaria del dispositivo. */
export function obtenerFechaHoy() {
  const hoy = new Date()
  const mes = String(hoy.getMonth() + 1).padStart(2, '0')
  const dia = String(hoy.getDate()).padStart(2, '0')
  return `${hoy.getFullYear()}-${mes}-${dia}`
}

/** "2026-12-31" -> { mes: 'Diciembre', anio: 2026 } (el mes se guarda siempre en español) */
export function desglosarFecha(fechaIso) {
  const [anio, mes] = fechaIso.split('-').map(Number)
  return { mes: MESES[mes - 1], anio }
}

/** Fecha para el CSV: "31/12/2026" en español y "2026-12-31" en inglés (sin ambigüedad). */
export function formatearFechaCsv(fechaIso) {
  if (obtenerIdiomaActivo() !== 'es') return fechaIso
  const [anio, mes, dia] = fechaIso.split('-')
  return `${dia}/${mes}/${anio}`
}

/** "2026-12-31" -> "31 dic" (español) o "Dec 31" (inglés) */
export function formatearFechaCorta(fechaIso) {
  const [anio, mes, dia] = fechaIso.split('-').map(Number)
  return new Intl.DateTimeFormat(obtenerLocale(), {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(anio, mes - 1, dia)))
}

/**
 * Convierte lo que escribe la persona a número; NaN si no es válido.
 * Acepta "1250.5", "1250,5", "1,250.50" y "1.250,50": el último separador es el decimal.
 */
export function interpretarMonto(texto) {
  const limpio = String(texto ?? '').trim().replace(/\s/g, '')
  if (limpio === '') return NaN
  const ultimaComa = limpio.lastIndexOf(',')
  const ultimoPunto = limpio.lastIndexOf('.')
  if (ultimaComa >= 0 && ultimoPunto >= 0) {
    const decimal = ultimaComa > ultimoPunto ? ',' : '.'
    const miles = decimal === ',' ? /\./g : /,/g
    return Number(limpio.replace(miles, '').replace(decimal, '.'))
  }
  return Number(limpio.replace(',', '.'))
}
