import {
  CATEGORIA_AHORROS,
  CATEGORIA_DEUDAS,
  CONCEPTO_AHORRO_GENERAL,
  MESES,
  TIPO_EGRESO,
  TIPO_INGRESO,
} from '../constantes'
import { redondear } from './formato'

/**
 * Efecto de un movimiento sobre saldo, ahorro y deudas:
 *   ingreso                       -> saldo  +monto
 *   egreso                        -> saldo  -monto
 *   egreso · Ahorros/Ahorro general -> ahorro +monto
 *   egreso · Deudas (con deuda)   -> deuda  -monto
 */
export function calcularEfecto(movimiento) {
  const monto = Number(movimiento.monto) || 0
  const efecto = { saldo: 0, ahorro: 0, deudas: {} }
  if (movimiento.tipo === TIPO_INGRESO) {
    efecto.saldo = monto
  } else if (movimiento.tipo === TIPO_EGRESO) {
    efecto.saldo = -monto
    if (
      movimiento.categoria === CATEGORIA_AHORROS &&
      movimiento.concepto === CONCEPTO_AHORRO_GENERAL
    ) {
      efecto.ahorro = monto
    }
    if (movimiento.categoria === CATEGORIA_DEUDAS && movimiento.deuda_id) {
      efecto.deudas[movimiento.deuda_id] = -monto
    }
  }
  return efecto
}

/** Diferencia entre aplicar `nuevo` y deshacer `anterior` (para editar/eliminar). */
export function restarEfectos(nuevo, anterior) {
  const resultado = {
    saldo: redondear(nuevo.saldo - anterior.saldo),
    ahorro: redondear(nuevo.ahorro - anterior.ahorro),
    deudas: {},
  }
  const identificadores = new Set([...Object.keys(nuevo.deudas), ...Object.keys(anterior.deudas)])
  for (const id of identificadores) {
    const diferencia = redondear((nuevo.deudas[id] || 0) - (anterior.deudas[id] || 0))
    if (diferencia !== 0) resultado.deudas[id] = diferencia
  }
  return resultado
}

export const EFECTO_NULO = { saldo: 0, ahorro: 0, deudas: {} }

export function sumarMontos(movimientos, tipo) {
  return redondear(
    movimientos.filter((m) => m.tipo === tipo).reduce((total, m) => total + Number(m.monto), 0),
  )
}

/** Totales por mes (solo meses con movimientos), ordenados cronológicamente. */
export function agruparPorMes(movimientos) {
  const grupos = new Map()
  for (const movimiento of movimientos) {
    const clave = `${movimiento.anio}-${String(MESES.indexOf(movimiento.mes)).padStart(2, '0')}`
    if (!grupos.has(clave)) {
      grupos.set(clave, {
        clave,
        mes: movimiento.mes,
        anio: movimiento.anio,
        ingresos: 0,
        egresos: 0,
      })
    }
    const grupo = grupos.get(clave)
    if (movimiento.tipo === TIPO_INGRESO) grupo.ingresos += Number(movimiento.monto)
    else grupo.egresos += Number(movimiento.monto)
  }
  return [...grupos.values()].sort((a, b) => a.clave.localeCompare(b.clave))
}
