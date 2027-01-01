import { useState } from 'react'
import Boton from './Boton'
import Campo from './Campo'
import { IconoPalomita } from './Iconos'
import { describirError } from '../utils/errores'
import { interpretarMonto } from '../utils/formato'

const MENSAJE_MONTO_INVALIDO = 'Escribe un monto válido, por ejemplo 150.50.'

/**
 * Campo de monto con botón "Guardar" que aparece solo cuando hay cambios.
 * Valida al salir del campo (no mientras se escribe). alGuardar recibe el número.
 */
export default function EditorNumero({ etiqueta, valor, alGuardar, alError, ayuda }) {
  const [texto, setTexto] = useState(String(valor))
  const [tocado, setTocado] = useState(false)
  const [guardando, setGuardando] = useState(false)
  const [guardadoReciente, setGuardadoReciente] = useState(false)

  const numero = interpretarMonto(texto)
  const valido = Number.isFinite(numero) && numero >= 0
  const modificado = valido && numero !== Number(valor)

  async function guardar() {
    if (guardando) return
    setGuardando(true)
    try {
      await alGuardar(numero)
      setGuardadoReciente(true)
      setTimeout(() => setGuardadoReciente(false), 2000)
    } catch (error) {
      alError?.(describirError(error, 'No se pudo guardar el cambio.'))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="flex items-start gap-2">
      <Campo
        className="min-w-0 flex-1"
        etiqueta={etiqueta}
        prefijo="$"
        inputMode="decimal"
        valor={texto}
        alCambiar={setTexto}
        alSalir={() => setTocado(true)}
        onKeyDown={(evento) => evento.key === 'Enter' && modificado && guardar()}
        error={tocado && !valido ? MENSAJE_MONTO_INVALIDO : null}
        ayuda={ayuda}
      />
      {/* mt-6 = alto de la etiqueta (20 px + 4 px): alinea el botón con el campo */}
      {modificado && (
        <Boton variante="tonal" className="mt-6" cargando={guardando} onClick={guardar}>
          {guardando ? 'Guardando…' : 'Guardar'}
        </Boton>
      )}
      {guardadoReciente && !modificado && (
        <span
          role="status"
          className="mt-6 flex min-h-12 items-center gap-1 text-sm font-medium text-primario"
        >
          <IconoPalomita width={20} height={20} /> Guardado
        </span>
      )}
    </div>
  )
}
