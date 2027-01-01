import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { almacen } from '../services/almacen'
import { CLAVE_INGRESO_QUINCENAL, CLAVE_SALDO_CUENTA } from '../constantes'
import { redondear } from '../utils/formato'
import { describirError } from '../utils/errores'
import { traducir } from '../i18n/idioma'
import Aviso from '../components/Aviso'
import PantallaCarga from '../components/PantallaCarga'
import { usarOperaciones } from './usarOperaciones'
import { usarOperacionesAjustes } from './usarOperacionesAjustes'

const Contexto = createContext(null)

export const usarFinanzas = () => useContext(Contexto)

const DURACION_AVISO = 4000
const DURACION_AVISO_CON_ACCION = 7000

export function ProveedorFinanzas({ children }) {
  const [datos, setDatos] = useState(null)
  const [errorCarga, setErrorCarga] = useState(null)
  const [aviso, setAviso] = useState(null)
  const refDatos = useRef(null)
  const refVersionDatos = useRef(0)
  const refTemporizadorAviso = useRef(null)

  const cambiarDatos = useCallback((transformar) => {
    refVersionDatos.current += 1
    refDatos.current = transformar(refDatos.current)
    setDatos(refDatos.current)
  }, [])

  const cargar = useCallback(async () => {
    setErrorCarga(null)
    try {
      const cargados = await almacen.cargarTodo()
      refDatos.current = cargados
      setDatos(cargados)
    } catch (error) {
      setErrorCarga(describirError(error, traducir('carga.error_generico')))
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  // Vuelve a leer los datos sin avisar (p. ej. al regresar a la app o tras un fallo parcial).
  // Si mientras se descargaba hubo cambios locales, descarta la lectura para no pisarlos.
  const recargarSilenciosamente = useCallback(async () => {
    const versionInicial = refVersionDatos.current
    try {
      const cargados = await almacen.cargarTodo()
      if (refVersionDatos.current !== versionInicial) return
      refDatos.current = cargados
      setDatos(cargados)
    } catch {
      /* sin conexión: se conservan los datos que ya están en pantalla */
    }
  }, [])

  // La app de iPhone puede quedar horas en segundo plano: al volver se actualizan los datos
  // (por si se usó desde otro dispositivo).
  useEffect(() => {
    const alCambiarVisibilidad = () => {
      if (document.visibilityState === 'visible' && refDatos.current) recargarSilenciosamente()
    }
    document.addEventListener('visibilitychange', alCambiarVisibilidad)
    return () => document.removeEventListener('visibilitychange', alCambiarVisibilidad)
  }, [recargarSilenciosamente])

  const cerrarAviso = useCallback(() => {
    clearTimeout(refTemporizadorAviso.current)
    setAviso(null)
  }, [])

  // `accion` ({ etiqueta, alHacer }) añade un botón al aviso, por ejemplo "Deshacer".
  const mostrarAviso = useCallback((texto, tipo = 'exito', accion = null) => {
    clearTimeout(refTemporizadorAviso.current)
    setAviso({ texto, tipo, accion, id: Date.now() })
    refTemporizadorAviso.current = setTimeout(
      () => setAviso(null),
      accion ? DURACION_AVISO_CON_ACCION : DURACION_AVISO,
    )
  }, [])

  const operaciones = usarOperaciones({ refDatos, cambiarDatos, recargarSilenciosamente, mostrarAviso })
  const operacionesAjustes = usarOperacionesAjustes({ refDatos, cambiarDatos })

  const valor = useMemo(() => {
    if (!datos) return null
    const obtener = (clave) => Number(datos.configuracion.find((c) => c.clave === clave)?.valor ?? 0)
    return {
      ...datos,
      modo: almacen.modo,
      saldoCuenta: obtener(CLAVE_SALDO_CUENTA),
      ingresoQuincenal: obtener(CLAVE_INGRESO_QUINCENAL),
      metaPrincipal: datos.metas[0] ?? null,
      totalDeudas: redondear(datos.deudas.reduce((t, d) => t + d.saldo_pendiente, 0)),
      ...operaciones,
      ...operacionesAjustes,
      mostrarAviso,
    }
  }, [datos, operaciones, operacionesAjustes, mostrarAviso])

  return (
    <Contexto.Provider value={valor}>
      {datos ? children : <PantallaCarga error={errorCarga} alReintentar={cargar} />}
      <Aviso aviso={aviso} alCerrar={cerrarAviso} />
    </Contexto.Provider>
  )
}
