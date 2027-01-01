import { useCallback, useMemo } from 'react'
import { almacen } from '../services/almacen'
import { CLAVE_SALDO_CUENTA, TIPO_INGRESO } from '../constantes'
import { calcularEfecto, EFECTO_NULO, restarEfectos } from '../utils/calculos'
import { desglosarFecha, redondear } from '../utils/formato'
import { traducir } from '../i18n/idioma'

const ordenarMovimientos = (lista) =>
  [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)

const prepararFila = (campos) => ({
  fecha: campos.fecha,
  ...desglosarFecha(campos.fecha),
  tipo: campos.tipo,
  categoria: campos.categoria,
  concepto: campos.concepto || '',
  monto: redondear(campos.monto),
  deuda_id: campos.deuda_id || null,
})

/**
 * Operaciones de movimientos y saldo: guardan en el almacén y actualizan el estado local.
 * Un movimiento altera saldo, ahorro y deudas a través de `aplicarEfecto`.
 */
export function usarOperaciones({ refDatos, cambiarDatos, recargarSilenciosamente, mostrarAviso }) {
  const guardarConfiguracion = useCallback(
    async (clave, valor) => {
      const numero = redondear(valor)
      await almacen.guardarConfiguracion(clave, numero)
      cambiarDatos((d) => {
        const existe = d.configuracion.some((c) => c.clave === clave)
        return {
          ...d,
          configuracion: existe
            ? d.configuracion.map((c) => (c.clave === clave ? { ...c, valor: numero } : c))
            : [...d.configuracion, { clave, valor: numero }],
        }
      })
    },
    [cambiarDatos],
  )

  const aplicarEfecto = useCallback(
    async (efecto) => {
      if (efecto.saldo !== 0) {
        const actual = Number(
          refDatos.current.configuracion.find((c) => c.clave === CLAVE_SALDO_CUENTA)?.valor ?? 0,
        )
        await guardarConfiguracion(CLAVE_SALDO_CUENTA, actual + efecto.saldo)
      }
      if (efecto.ahorro !== 0) {
        const meta = refDatos.current.metas[0]
        if (meta) {
          const nuevoMonto = Math.max(0, redondear(meta.monto_actual + efecto.ahorro))
          const actualizada = await almacen.actualizar('metas_ahorro', meta.id, { monto_actual: nuevoMonto })
          cambiarDatos((d) => ({
            ...d,
            metas: d.metas.map((m) => (m.id === meta.id ? { ...m, ...actualizada } : m)),
          }))
        }
      }
      for (const [idTexto, cambio] of Object.entries(efecto.deudas)) {
        const id = Number(idTexto)
        const deuda = refDatos.current.deudas.find((x) => x.id === id)
        if (!deuda) continue
        const nuevoSaldo = Math.max(0, redondear(deuda.saldo_pendiente + cambio))
        const actualizada = await almacen.actualizar('deudas', id, { saldo_pendiente: nuevoSaldo })
        cambiarDatos((d) => ({
          ...d,
          deudas: d.deudas.map((x) => (x.id === id ? { ...x, ...actualizada } : x)),
        }))
      }
    },
    [cambiarDatos, guardarConfiguracion, refDatos],
  )

  // El movimiento ya quedó guardado; si falla la actualización de saldo/ahorro/deudas se avisa
  // con claridad (y se recargan los datos reales) en lugar de dejar creer que nada se guardó.
  const terminarConEfecto = useCallback(
    async (efecto, textoExito) => {
      try {
        await aplicarEfecto(efecto)
        mostrarAviso(textoExito)
      } catch {
        await recargarSilenciosamente()
        mostrarAviso(
          traducir('registrar.efecto_fallido'),
          'error',
        )
      }
    },
    [aplicarEfecto, mostrarAviso, recargarSilenciosamente],
  )

  const registrarMovimiento = useCallback(
    async (campos) => {
      const guardado = await almacen.insertar('movimientos', prepararFila(campos))
      cambiarDatos((d) => ({
        ...d,
        movimientos: ordenarMovimientos([guardado, ...d.movimientos.filter((m) => m.id !== guardado.id)]),
      }))
      await terminarConEfecto(
        calcularEfecto(guardado),
        traducir(guardado.tipo === TIPO_INGRESO ? 'registrar.ingreso_guardado' : 'registrar.egreso_guardado'),
      )
      return guardado
    },
    [cambiarDatos, terminarConEfecto],
  )

  const editarMovimiento = useCallback(
    async (anterior, campos) => {
      const actualizado = await almacen.actualizar('movimientos', anterior.id, prepararFila(campos))
      cambiarDatos((d) => ({
        ...d,
        movimientos: ordenarMovimientos(d.movimientos.map((m) => (m.id === anterior.id ? actualizado : m))),
      }))
      await terminarConEfecto(
        restarEfectos(calcularEfecto(actualizado), calcularEfecto(anterior)),
        traducir('registrar.cambios_guardados'),
      )
      return actualizado
    },
    [cambiarDatos, terminarConEfecto],
  )

  const eliminarMovimiento = useCallback(
    async (movimiento) => {
      await almacen.eliminar('movimientos', movimiento.id)
      cambiarDatos((d) => ({ ...d, movimientos: d.movimientos.filter((m) => m.id !== movimiento.id) }))
      await terminarConEfecto(
        restarEfectos(EFECTO_NULO, calcularEfecto(movimiento)),
        traducir('registrar.eliminado'),
      )
    },
    [cambiarDatos, terminarConEfecto],
  )

  return useMemo(
    () => ({ guardarConfiguracion, registrarMovimiento, editarMovimiento, eliminarMovimiento }),
    [guardarConfiguracion, registrarMovimiento, editarMovimiento, eliminarMovimiento],
  )
}
