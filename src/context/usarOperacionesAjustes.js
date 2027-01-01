import { useCallback, useMemo } from 'react'
import { almacen } from '../services/almacen'
import { CATEGORIA_FIJOS, TIPO_EGRESO } from '../constantes'
import { redondear } from '../utils/formato'
import { ErrorDeUsuario } from '../utils/errores'
import { traducir } from '../i18n/idioma'

/**
 * Operaciones de Configuración: gastos fijos, conceptos del catálogo, deudas y meta de ahorro.
 */
export function usarOperacionesAjustes({ refDatos, cambiarDatos }) {
  const actualizarGastoFijo = useCallback(
    async (id, cambios) => {
      const actualizado = await almacen.actualizar('gastos_fijos', id, cambios)
      cambiarDatos((d) => ({
        ...d,
        gastosFijos: d.gastosFijos.map((g) => (g.id === id ? { ...g, ...actualizado } : g)),
      }))
    },
    [cambiarDatos],
  )

  const agregarConcepto = useCallback(
    async ({ tipo, categoria, concepto, monto, activo = true }) => {
      const existente = refDatos.current.catalogos.some(
        (c) => c.tipo === tipo && c.categoria === categoria && c.concepto === concepto,
      )
      if (existente) throw new ErrorDeUsuario(traducir('conceptos.existe'))
      const nuevo = await almacen.insertar('catalogos', { tipo, categoria, concepto })
      cambiarDatos((d) => ({ ...d, catalogos: [...d.catalogos, nuevo] }))
      // Un concepto nuevo de "Fijos" también necesita su precio para autocompletar.
      if (categoria === CATEGORIA_FIJOS && !refDatos.current.gastosFijos.some((g) => g.concepto === concepto)) {
        const fijo = await almacen.insertar('gastos_fijos', {
          concepto,
          monto: redondear(monto || 0),
          activo,
        })
        cambiarDatos((d) => ({ ...d, gastosFijos: [...d.gastosFijos, fijo] }))
      }
    },
    [cambiarDatos, refDatos],
  )

  // Devuelve lo que se quitó ({ concepto, fijo }) para poder ofrecer "Deshacer".
  const quitarConcepto = useCallback(
    async (idCatalogo) => {
      const concepto = refDatos.current.catalogos.find((c) => c.id === idCatalogo)
      await almacen.eliminar('catalogos', idCatalogo)
      cambiarDatos((d) => ({ ...d, catalogos: d.catalogos.filter((c) => c.id !== idCatalogo) }))
      let fijo = null
      // Un fijo quitado del catálogo también deja de estar en la lista de precios fijos.
      if (concepto?.tipo === TIPO_EGRESO && concepto.categoria === CATEGORIA_FIJOS) {
        fijo = refDatos.current.gastosFijos.find((g) => g.concepto === concepto.concepto) ?? null
        if (fijo) {
          await almacen.eliminar('gastos_fijos', fijo.id)
          cambiarDatos((d) => ({
            ...d,
            gastosFijos: d.gastosFijos.filter((g) => g.id !== fijo.id),
          }))
        }
      }
      return { concepto, fijo }
    },
    [cambiarDatos, refDatos],
  )

  const actualizarDeuda = useCallback(
    async (id, cambios) => {
      const actualizada = await almacen.actualizar('deudas', id, cambios)
      cambiarDatos((d) => ({
        ...d,
        deudas: d.deudas.map((x) => (x.id === id ? { ...x, ...actualizada } : x)),
      }))
    },
    [cambiarDatos],
  )

  const agregarDeuda = useCallback(
    async ({ nombre, saldo_pendiente }) => {
      const nueva = await almacen.insertar('deudas', {
        nombre,
        saldo_pendiente: redondear(saldo_pendiente),
        notas: null,
      })
      cambiarDatos((d) => ({ ...d, deudas: [...d.deudas, nueva] }))
    },
    [cambiarDatos],
  )

  const actualizarMeta = useCallback(
    async (id, cambios) => {
      const actualizada = await almacen.actualizar('metas_ahorro', id, cambios)
      cambiarDatos((d) => ({
        ...d,
        metas: d.metas.map((m) => (m.id === id ? { ...m, ...actualizada } : m)),
      }))
    },
    [cambiarDatos],
  )

  return useMemo(
    () => ({ actualizarGastoFijo, agregarConcepto, quitarConcepto, actualizarDeuda, agregarDeuda, actualizarMeta }),
    [actualizarGastoFijo, agregarConcepto, quitarConcepto, actualizarDeuda, agregarDeuda, actualizarMeta],
  )
}
