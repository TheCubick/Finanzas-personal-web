import { useMemo, useRef, useState } from 'react'
import { usarFinanzas } from './ContextoFinanzas'
import {
  CATEGORIA_DEUDAS,
  CATEGORIA_FIJOS,
  CATEGORIA_INGRESO_QUINCENAL,
  ORDEN_CATEGORIAS_EGRESO,
  TIPO_EGRESO,
  TIPO_INGRESO,
} from '../constantes'
import { usarIdioma } from '../i18n/ContextoIdioma'
import { interpretarMonto, obtenerFechaHoy } from '../utils/formato'
import { describirError } from '../utils/errores'

export const CATEGORIA_PREDETERMINADA_EGRESO = 'Variables'

/**
 * Lógica del formulario de movimientos (registrar y editar), separada de su presentación.
 * Las validaciones se muestran al salir de un campo o al enviar, nunca mientras se escribe.
 */
export function usarFormularioMovimiento({ valorInicial, alEnviar, alEliminar, reiniciarAlGuardar }) {
  const { catalogos, gastosFijos, deudas, movimientos, ingresoQuincenal, mostrarAviso } = usarFinanzas()
  const { t } = usarIdioma()
  const esEdicion = Boolean(valorInicial)

  const [tipo, setTipo] = useState(valorInicial?.tipo ?? TIPO_EGRESO)
  const [categoria, setCategoria] = useState(valorInicial?.categoria ?? CATEGORIA_PREDETERMINADA_EGRESO)
  const [concepto, setConcepto] = useState(valorInicial?.concepto ?? '')
  const [monto, setMonto] = useState(valorInicial ? String(valorInicial.monto) : '')
  const [fecha, setFecha] = useState(valorInicial?.fecha ?? obtenerFechaHoy())
  const [deudaId, setDeudaId] = useState(valorInicial?.deuda_id ?? null)
  const [guardando, setGuardando] = useState(false)
  const [confirmandoEliminar, setConfirmandoEliminar] = useState(false)
  const [tocados, setTocados] = useState({})
  const [intentoEnvio, setIntentoEnvio] = useState(false)

  const refConcepto = useRef(null)
  const refFecha = useRef(null)
  const refMonto = useRef(null)

  // ---- Opciones dependientes (categoría -> concepto) ---------------------------
  const categorias = useMemo(() => {
    const unicas = [...new Set(catalogos.filter((c) => c.tipo === tipo).map((c) => c.categoria))]
    if (valorInicial && valorInicial.tipo === tipo && !unicas.includes(valorInicial.categoria)) {
      unicas.push(valorInicial.categoria)
    }
    if (tipo === TIPO_EGRESO) {
      const posicion = (c) => {
        const indice = ORDEN_CATEGORIAS_EGRESO.indexOf(c)
        return indice < 0 ? 99 : indice
      }
      unicas.sort((a, b) => posicion(a) - posicion(b))
    }
    return unicas
  }, [catalogos, tipo, valorInicial])

  // Los conceptos más usados van primero: los menos frecuentes quedan tras "Ver más".
  const conceptos = useMemo(() => {
    const lista = catalogos
      .filter((c) => c.tipo === tipo && c.categoria === categoria && c.concepto !== '')
      .map((c) => c.concepto)
    if (
      valorInicial?.concepto &&
      valorInicial.tipo === tipo &&
      valorInicial.categoria === categoria &&
      !lista.includes(valorInicial.concepto)
    ) {
      lista.push(valorInicial.concepto)
    }
    const usos = new Map()
    for (const m of movimientos) {
      if (m.tipo === tipo && m.categoria === categoria) usos.set(m.concepto, (usos.get(m.concepto) ?? 0) + 1)
    }
    return lista
      .map((texto, indice) => ({ texto, indice, veces: usos.get(texto) ?? 0 }))
      .sort((a, b) => b.veces - a.veces || a.indice - b.indice)
      .map((x) => x.texto)
  }, [catalogos, movimientos, tipo, categoria, valorInicial])

  const requiereConcepto = !esEdicion && conceptos.length > 0
  const esDeuda = tipo === TIPO_EGRESO && categoria === CATEGORIA_DEUDAS
  const deudaElegida = deudas.find((d) => d.id === deudaId) ?? null

  // ---- Autocompletado del monto (gastos fijos / ingreso quincenal) -----------------
  function montoSugerido(tipoElegido, categoriaElegida, conceptoElegido) {
    if (tipoElegido === TIPO_EGRESO && categoriaElegida === CATEGORIA_FIJOS) {
      const fijo = gastosFijos.find((g) => g.concepto === conceptoElegido && g.activo)
      if (fijo) return String(fijo.monto)
    }
    if (tipoElegido === TIPO_INGRESO && categoriaElegida === CATEGORIA_INGRESO_QUINCENAL) {
      return String(ingresoQuincenal)
    }
    return null
  }

  function elegirDeudaPara(conceptoElegido) {
    const coincidencia = deudas.find((d) => d.nombre === conceptoElegido)
    if (coincidencia) return coincidencia.id
    if (deudaId && deudas.some((d) => d.id === deudaId)) return deudaId
    return deudas.find((d) => d.saldo_pendiente > 0)?.id ?? null
  }

  function cambiarTipo(nuevoTipo) {
    if (nuevoTipo === tipo) return
    setTipo(nuevoTipo)
    setConcepto('')
    setMonto('')
    setTocados({})
    setIntentoEnvio(false)
    const primera = catalogos.find((c) => c.tipo === nuevoTipo)?.categoria ?? ''
    const nuevaCategoria =
      nuevoTipo === TIPO_EGRESO &&
      catalogos.some((c) => c.tipo === nuevoTipo && c.categoria === CATEGORIA_PREDETERMINADA_EGRESO)
        ? CATEGORIA_PREDETERMINADA_EGRESO
        : primera
    cambiarCategoria(nuevaCategoria, nuevoTipo)
  }

  function cambiarCategoria(nuevaCategoria, tipoActual = tipo) {
    // Volver a tocar la categoría ya elegida no debe borrar el monto escrito.
    if (tipoActual === tipo && nuevaCategoria === categoria) return
    setCategoria(nuevaCategoria)
    const opciones = catalogos
      .filter((c) => c.tipo === tipoActual && c.categoria === nuevaCategoria && c.concepto !== '')
      .map((c) => c.concepto)
    // Si la categoría solo tiene un concepto (ej. Ahorro general) se elige solo.
    const conceptoAutomatico = opciones.length === 1 ? opciones[0] : ''
    setConcepto(conceptoAutomatico)
    setMonto(montoSugerido(tipoActual, nuevaCategoria, conceptoAutomatico) ?? '')
    if (tipoActual === TIPO_EGRESO && nuevaCategoria === CATEGORIA_DEUDAS) {
      setDeudaId(elegirDeudaPara(conceptoAutomatico))
    }
  }

  function cambiarConcepto(nuevoConcepto) {
    if (nuevoConcepto === concepto) return
    setConcepto(nuevoConcepto)
    const sugerido = montoSugerido(tipo, categoria, nuevoConcepto)
    if (sugerido !== null) setMonto(sugerido)
    if (esDeuda) setDeudaId(elegirDeudaPara(nuevoConcepto))
  }

  // ---- Validación ------------------------------------------------------------
  const montoNumerico = interpretarMonto(monto)
  const montoValido = Number.isFinite(montoNumerico) && montoNumerico > 0

  const erroresReales = {
    concepto: requiereConcepto && concepto === '' ? t('registrar.error_concepto') : null,
    fecha: fecha === '' ? t('registrar.error_fecha') : null,
    monto:
      monto.trim() === ''
        ? t('registrar.error_monto_vacio')
        : montoValido
          ? null
          : t('registrar.error_monto_mayor'),
  }
  const errores = {}
  for (const campo of Object.keys(erroresReales)) {
    errores[campo] = tocados[campo] || intentoEnvio ? erroresReales[campo] : null
  }

  const marcarTocado = (campo) => setTocados((previos) => ({ ...previos, [campo]: true }))

  function enfocarPrimerError() {
    if (erroresReales.concepto) refConcepto.current?.focus()
    else if (erroresReales.fecha) refFecha.current?.focus()
    else if (erroresReales.monto) refMonto.current?.focus()
  }

  // ---- Envío -----------------------------------------------------------------
  async function enviar(evento) {
    evento.preventDefault()
    if (guardando) return
    setIntentoEnvio(true)
    if (Object.values(erroresReales).some(Boolean)) {
      enfocarPrimerError()
      return
    }
    setGuardando(true)
    try {
      await alEnviar({
        fecha,
        tipo,
        categoria,
        concepto,
        monto: montoNumerico,
        deuda_id: esDeuda ? deudaId : null,
      })
      if (reiniciarAlGuardar) {
        setMonto(conceptos.length === 1 ? (montoSugerido(tipo, categoria, conceptos[0]) ?? '') : '')
        setConcepto(conceptos.length === 1 ? conceptos[0] : '')
        setFecha(obtenerFechaHoy())
        setTocados({})
        setIntentoEnvio(false)
      }
    } catch (error) {
      mostrarAviso(describirError(error, t('registrar.error_guardar')), 'error')
    } finally {
      setGuardando(false)
    }
  }

  async function eliminar() {
    setGuardando(true)
    try {
      await alEliminar()
    } catch (error) {
      mostrarAviso(describirError(error, t('registrar.error_eliminar')), 'error')
      setGuardando(false)
    }
  }

  return {
    // estado
    tipo, categoria, concepto, monto, fecha, deudaId, guardando, confirmandoEliminar,
    // derivados
    categorias, conceptos, requiereConcepto, esDeuda, deudaElegida, deudas, errores,
    // refs para enfocar el primer error
    refConcepto, refFecha, refMonto,
    // acciones
    cambiarTipo, cambiarCategoria, cambiarConcepto, setMonto, setFecha, setDeudaId,
    setConfirmandoEliminar, marcarTocado, enviar, eliminar,
  }
}
