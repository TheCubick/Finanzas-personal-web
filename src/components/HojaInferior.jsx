import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { usarIdioma } from '../i18n/ContextoIdioma'
import { IconoCerrar } from './Iconos'

const SELECTOR_ENFOCABLES =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], summary, [tabindex]:not([tabindex="-1"])'

/**
 * Hoja modal que sube desde abajo.
 * - Se dibuja fuera de #raiz y deja el resto de la app inerte (foco y lector de pantalla).
 * - Atrapa el foco con Tab / Shift+Tab, cierra con Esc y devuelve el foco a quien la abrió.
 */
export default function HojaInferior({ titulo, alCerrar, children }) {
  const refHoja = useRef(null)
  const refAlCerrar = useRef(alCerrar)
  const idTitulo = useId()
  const { t } = usarIdioma()

  useEffect(() => {
    refAlCerrar.current = alCerrar
  }, [alCerrar])

  useEffect(() => {
    const raiz = document.getElementById('raiz')
    const elementoPrevio = document.activeElement
    const desbordeAnterior = document.body.style.overflow
    raiz?.setAttribute('inert', '')
    document.body.style.overflow = 'hidden'
    refHoja.current?.focus()

    const alPulsarTecla = (evento) => {
      if (evento.key === 'Escape') {
        refAlCerrar.current()
        return
      }
      if (evento.key !== 'Tab') return
      const enfocables = [...refHoja.current.querySelectorAll(SELECTOR_ENFOCABLES)]
      if (enfocables.length === 0) return
      const primero = enfocables[0]
      const ultimo = enfocables[enfocables.length - 1]
      if (evento.shiftKey && (document.activeElement === primero || document.activeElement === refHoja.current)) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }
    document.addEventListener('keydown', alPulsarTecla)

    return () => {
      document.removeEventListener('keydown', alPulsarTecla)
      raiz?.removeAttribute('inert')
      document.body.style.overflow = desbordeAnterior
      elementoPrevio?.focus?.()
    }
  }, [])

  return createPortal(
    <div
      className="fixed inset-0 z-40 flex animate-aparecer items-end bg-velo pt-12"
      onClick={(evento) => evento.target === evento.currentTarget && alCerrar()}
    >
      <div
        ref={refHoja}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        tabIndex={-1}
        className="mx-auto max-h-full w-full max-w-md animate-subir overflow-y-auto rounded-t-hoja bg-fondo px-5 pt-4 shadow-nivel-2 area-segura-inferior focus:outline-none"
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 id={idTitulo} className="text-lg font-bold">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={alCerrar}
            aria-label={t('comun.cerrar')}
            className="flex size-12 items-center justify-center rounded-full text-tinta-suave transition-colors hover:bg-superficie-variante active:bg-superficie-variante"
          >
            <IconoCerrar width={24} height={24} />
          </button>
        </div>
        <div className="pb-5">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
