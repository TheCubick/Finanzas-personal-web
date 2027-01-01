import { MESES } from '../constantes'

const formateadorMoneda = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
})

export const formatearMoneda = (monto) => formateadorMoneda.format(Number(monto) || 0)

export const redondear = (numero) => Math.round((Number(numero) || 0) * 100) / 100

export const formatearPorcentaje = (fraccion) =>
  `${(Math.max(0, fraccion) * 100).toLocaleString('es-MX', { maximumFractionDigits: 1 })}%`

/** Fecha de hoy en formato AAAA-MM-DD según la zona horaria del dispositivo. */
export function obtenerFechaHoy() {
  const hoy = new Date()
  const mes = String(hoy.getMonth() + 1).padStart(2, '0')
  const dia = String(hoy.getDate()).padStart(2, '0')
  return `${hoy.getFullYear()}-${mes}-${dia}`
}

/** "2026-12-31" -> { mes: 'Diciembre', anio: 2026 } */
export function desglosarFecha(fechaIso) {
  const [anio, mes] = fechaIso.split('-').map(Number)
  return { mes: MESES[mes - 1], anio }
}

/** "2026-12-31" -> "31/12/2026" (formato del Excel) */
export function formatearFechaExcel(fechaIso) {
  const [anio, mes, dia] = fechaIso.split('-')
  return `${dia}/${mes}/${anio}`
}

/** "2026-12-31" -> "31 dic" */
export function formatearFechaCorta(fechaIso) {
  const [, mes, dia] = fechaIso.split('-').map(Number)
  return `${dia} ${MESES[mes - 1].slice(0, 3).toLowerCase()}`
}

/** Convierte lo que escribe la persona ("1,250.5" o "1250,5") a número; NaN si no es válido. */
export function interpretarMonto(texto) {
  const limpio = String(texto ?? '').trim().replace(/\s/g, '').replace(',', '.')
  if (limpio === '') return NaN
  return Number(limpio)
}
