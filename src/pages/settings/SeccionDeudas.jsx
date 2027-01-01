import { useState } from 'react'
import Acordeon from '../../components/Acordeon'
import Boton from '../../components/Boton'
import Campo from '../../components/Campo'
import EditorNumero from '../../components/EditorNumero'
import { IconoMas } from '../../components/Iconos'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { usarIdioma } from '../../i18n/ContextoIdioma'
import { describirError } from '../../utils/errores'
import { formatearMoneda, interpretarMonto, redondear } from '../../utils/formato'

export default function SeccionDeudas({ abierto }) {
  const { deudas, totalDeudas, actualizarDeuda, agregarDeuda, mostrarAviso } = usarFinanzas()
  const { t, etiquetaDato } = usarIdioma()
  const avisarError = (texto) => mostrarAviso(texto, 'error')
  const [nombre, setNombre] = useState('')
  const [saldo, setSaldo] = useState('')
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  function validar() {
    const nuevos = {}
    if (nombre.trim() === '') nuevos.nombre = t('deudas.error_nombre')
    const numero = interpretarMonto(saldo)
    if (!Number.isFinite(numero) || numero < 0) nuevos.saldo = t('deudas.error_saldo')
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  async function agregar(evento) {
    evento.preventDefault()
    if (guardando || !validar()) return
    const nombreLimpio = nombre.trim()
    setGuardando(true)
    try {
      await agregarDeuda({ nombre: nombreLimpio, saldo_pendiente: interpretarMonto(saldo) })
      mostrarAviso(t('deudas.agregada', nombreLimpio))
      setNombre('')
      setSaldo('')
    } catch (error) {
      avisarError(describirError(error, t('deudas.error_agregar')))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Acordeon titulo={t('deudas.titulo')} resumen={formatearMoneda(totalDeudas)} abierto={abierto}>
      <ul className="space-y-4">
        {deudas.map((deuda) => (
          <li key={deuda.id}>
            <EditorNumero
              etiqueta={etiquetaDato(deuda.nombre)}
              valor={deuda.saldo_pendiente}
              ayuda={deuda.notas ? etiquetaDato(deuda.notas) : undefined}
              alError={avisarError}
              alGuardar={async (valor) => {
                await actualizarDeuda(deuda.id, { saldo_pendiente: redondear(valor) })
                mostrarAviso(t('deudas.actualizada', etiquetaDato(deuda.nombre)))
              }}
            />
          </li>
        ))}
      </ul>
      <form onSubmit={agregar} noValidate className="space-y-3 border-t border-borde pt-4">
        <div className="grid grid-cols-3 items-start gap-3">
          <Campo
            className="col-span-2"
            etiqueta={t('deudas.nueva')}
            placeholder={t('deudas.ejemplo')}
            autoComplete="off"
            valor={nombre}
            alCambiar={setNombre}
            error={errores.nombre}
          />
          <Campo
            etiqueta={t('deudas.saldo')}
            prefijo="$"
            inputMode="decimal"
            autoComplete="off"
            valor={saldo}
            alCambiar={setSaldo}
            error={errores.saldo}
          />
        </div>
        <Boton tipo="submit" variante="tonal" icono={IconoMas} anchoCompleto cargando={guardando}>
          {t('deudas.agregar')}
        </Boton>
      </form>
    </Acordeon>
  )
}
