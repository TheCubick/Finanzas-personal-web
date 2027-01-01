import { datosIniciales } from './datosIniciales'

const LLAVE_ALMACENAMIENTO = 'ahorrita-v1'
// Nombre anterior de la llave (la app se llamaba «Finanzas Personal»): se copia una sola vez.
const LLAVE_ANTERIOR = 'finanzas-personal-v1'
const TABLAS = ['movimientos', 'gastos_fijos', 'deudas', 'metas_ahorro', 'catalogos']

function crearBaseInicial() {
  const base = { configuracion: structuredClone(datosIniciales.configuracion) }
  for (const tabla of TABLAS) {
    base[tabla] = structuredClone(datosIniciales[tabla]).map((fila, indice) => ({
      id: indice + 1,
      ...fila,
      ...(tabla === 'movimientos' ? { creado_en: new Date().toISOString() } : {}),
    }))
  }
  return base
}

function leerBase() {
  try {
    const guardado = localStorage.getItem(LLAVE_ALMACENAMIENTO)
    if (guardado) return JSON.parse(guardado)
    // Migración: conserva los datos guardados con el nombre anterior (la llave vieja no se borra).
    const anterior = localStorage.getItem(LLAVE_ANTERIOR)
    if (anterior) {
      const base = JSON.parse(anterior)
      escribirBase(base)
      return base
    }
  } catch {
    /* si el contenido está dañado se reinicia con los datos iniciales */
  }
  const base = crearBaseInicial()
  escribirBase(base)
  return base
}

function escribirBase(base) {
  localStorage.setItem(LLAVE_ALMACENAMIENTO, JSON.stringify(base))
}

const ordenarMovimientos = (filas) =>
  [...filas].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)

export const almacenLocal = {
  modo: 'local',

  async cargarTodo() {
    const base = leerBase()
    return {
      movimientos: ordenarMovimientos(base.movimientos),
      gastosFijos: base.gastos_fijos,
      deudas: base.deudas,
      metas: base.metas_ahorro,
      configuracion: base.configuracion,
      catalogos: base.catalogos,
    }
  },

  async insertar(tabla, fila) {
    const base = leerBase()
    const siguienteId = base[tabla].reduce((mayor, f) => Math.max(mayor, f.id), 0) + 1
    const nueva = {
      ...fila,
      id: siguienteId,
      ...(tabla === 'movimientos' ? { creado_en: new Date().toISOString() } : {}),
    }
    base[tabla].push(nueva)
    escribirBase(base)
    return nueva
  },

  async actualizar(tabla, id, cambios) {
    const base = leerBase()
    const indice = base[tabla].findIndex((f) => f.id === id)
    if (indice < 0) throw new Error('No se encontró el registro')
    base[tabla][indice] = { ...base[tabla][indice], ...cambios }
    escribirBase(base)
    return base[tabla][indice]
  },

  async eliminar(tabla, id) {
    const base = leerBase()
    base[tabla] = base[tabla].filter((f) => f.id !== id)
    if (tabla === 'deudas') {
      base.movimientos = base.movimientos.map((m) =>
        m.deuda_id === id ? { ...m, deuda_id: null } : m,
      )
    }
    escribirBase(base)
  },

  async guardarConfiguracion(clave, valor) {
    const base = leerBase()
    const existente = base.configuracion.find((c) => c.clave === clave)
    if (existente) existente.valor = valor
    else base.configuracion.push({ clave, valor })
    escribirBase(base)
  },
}
