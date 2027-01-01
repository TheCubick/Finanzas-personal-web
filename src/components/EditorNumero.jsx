import { useState } from 'react'
import Boton from './Boton'
import Campo from './Campo'
import { IconoPalomita } from './Iconos'
import { usarIdioma } from '../i18n/ContextoIdioma'
import { describirError } from '../utils/errores'
import { interpretarMonto } from '../utils/formato'

/**
 * Campo de monto con botón "Guardar" que aparece solo cuando hay cambios.
 * Valida al salir del campo (no mientras se escribe). alGuardar recibe el número.
 */
export default function EditorNumero({ etiqueta, valor, alGuardar, alError, ayuda }) {
  const { t } = usarIdioma()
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
      alError?.(describirError(error, t('comun.error_guardar_cambio')))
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
        error={tocado && !valido ? t('comun.monto_invalido') : null}
        ayuda={ayuda}
      />
      {/* mt-6 = alto de la etiqueta (20 px + 4 px): alinea el botón con el campo */}
      {modificado && (
        <Boton variante="tonal" className="mt-6" cargando={guardando} onClick={guardar}>
          {guardando ? t('comun.guardando') : t('comun.guardar')}
        </Boton>
      )}
      {guardadoReciente && !modificado && (
        <span
          role="status"
          className="mt-6 flex min-h-12 items-center gap-1 text-sm font-medium text-primario"
        >
          <IconoPalomita width={20} height={20} /> {t('comun.guardado')}
        </span>
      )}
    </div>
  )
}
