import { clienteSupabase } from './clienteSupabase'

function verificar({ data, error }) {
  if (error) throw new Error(error.message)
  return data
}

const convertirNumeros = (fila, columnas) => {
  const copia = { ...fila }
  for (const columna of columnas) if (columna in copia) copia[columna] = Number(copia[columna])
  return copia
}

const COLUMNAS_NUMERICAS = {
  movimientos: ['monto'],
  gastos_fijos: ['monto'],
  deudas: ['saldo_pendiente'],
  metas_ahorro: ['monto_objetivo', 'monto_actual'],
  configuracion: ['valor'],
  catalogos: [],
}

const normalizar = (tabla, filas) =>
  filas.map((fila) => convertirNumeros(fila, COLUMNAS_NUMERICAS[tabla]))

export const almacenSupabase = {
  modo: 'supabase',

  async cargarTodo() {
    const pedir = (tabla, orden) => {
      let consulta = clienteSupabase.from(tabla).select('*')
      for (const [columna, ascendente] of orden) {
        consulta = consulta.order(columna, { ascending: ascendente })
      }
      return consulta.then(verificar).then((filas) => normalizar(tabla, filas))
    }
    const [movimientos, gastosFijos, deudas, metas, configuracion, catalogos] = await Promise.all([
      pedir('movimientos', [['fecha', false], ['id', false]]),
      pedir('gastos_fijos', [['id', true]]),
      pedir('deudas', [['id', true]]),
      pedir('metas_ahorro', [['id', true]]),
      pedir('configuracion', [['clave', true]]),
      pedir('catalogos', [['id', true]]),
    ])
    return { movimientos, gastosFijos, deudas, metas, configuracion, catalogos }
  },

  async insertar(tabla, fila) {
    const datos = await clienteSupabase.from(tabla).insert(fila).select().single().then(verificar)
    return convertirNumeros(datos, COLUMNAS_NUMERICAS[tabla])
  },

  async actualizar(tabla, id, cambios) {
    const datos = await clienteSupabase
      .from(tabla)
      .update(cambios)
      .eq('id', id)
      .select()
      .single()
      .then(verificar)
    return convertirNumeros(datos, COLUMNAS_NUMERICAS[tabla])
  },

  async eliminar(tabla, id) {
    await clienteSupabase.from(tabla).delete().eq('id', id).then(verificar)
  },

  async guardarConfiguracion(clave, valor) {
    await clienteSupabase.from('configuracion').upsert({ clave, valor }).then(verificar)
  },
}
