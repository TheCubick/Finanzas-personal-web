import { useState } from 'react'
import Acordeon from '../../components/Acordeon'
import Boton from '../../components/Boton'
import Campo from '../../components/Campo'
import EditorNumero from '../../components/EditorNumero'
import { IconoMas } from '../../components/Iconos'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { describirError } from '../../utils/errores'
import { formatearMoneda, interpretarMonto, redondear } from '../../utils/formato'

export default function SeccionDeudas({ abierto }) {
  const { deudas, totalDeudas, actualizarDeuda, agregarDeuda, mostrarAviso } = usarFinanzas()
  const avisarError = (texto) => mostrarAviso(texto, 'error')
  const [nombre, setNombre] = useState('')
  const [saldo, setSaldo] = useState('')
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  function validar() {
    const nuevos = {}
    if (nombre.trim() === '') nuevos.nombre = 'Escribe el nombre de la deuda.'
    const numero = interpretarMonto(saldo)
    if (!Number.isFinite(numero) || numero < 0) nuevos.saldo = 'Escribe un saldo válido, por ejemplo 1500.'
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
      mostrarAviso(`${nombreLimpio} agregada`)
      setNombre('')
      setSaldo('')
    } catch (error) {
      avisarError(describirError(error, 'No se pudo agregar la deuda.'))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Acordeon titulo="Deudas" resumen={formatearMoneda(totalDeudas)} abierto={abierto}>
      <ul className="space-y-4">
        {deudas.map((deuda) => (
          <li key={deuda.id}>
            <EditorNumero
              etiqueta={deuda.nombre}
              valor={deuda.saldo_pendiente}
              ayuda={deuda.notas ?? undefined}
              alError={avisarError}
              alGuardar={async (valor) => {
                await actualizarDeuda(deuda.id, { saldo_pendiente: redondear(valor) })
                mostrarAviso(`${deuda.nombre} actualizada`)
              }}
            />
          </li>
        ))}
      </ul>
      <form onSubmit={agregar} noValidate className="space-y-3 border-t border-borde pt-4">
        <div className="grid grid-cols-3 items-start gap-3">
          <Campo
            className="col-span-2"
            etiqueta="Nueva deuda"
            placeholder="Ej. Tarjeta"
            autoComplete="off"
            valor={nombre}
            alCambiar={setNombre}
            error={errores.nombre}
          />
          <Campo
            etiqueta="Saldo"
            prefijo="$"
            inputMode="decimal"
            autoComplete="off"
            valor={saldo}
            alCambiar={setSaldo}
            error={errores.saldo}
          />
        </div>
        <Boton tipo="submit" variante="tonal" icono={IconoMas} anchoCompleto cargando={guardando}>
          Agregar deuda
        </Boton>
      </form>
    </Acordeon>
  )
}
