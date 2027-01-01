import { createPortal } from 'react-dom'
import { IconoAlerta, IconoPalomitaCirculo } from './Iconos'

/**
 * Snackbar: confirma el resultado de una acción (éxito) o explica el problema (error).
 * Puede llevar una acción, por ejemplo "Deshacer". Se dibuja fuera de #raiz para que
 * siga anunciándose aunque una hoja modal tenga el resto de la app inerte.
 */
export default function Aviso({ aviso, alCerrar }) {
  const esError = aviso?.tipo === 'error'
  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 area-segura-superior"
    >
      {aviso && (
        <div
          key={aviso.id}
          role={esError ? 'alert' : undefined}
          className={`pointer-events-auto flex max-w-sm animate-entrar-aviso items-center gap-3 rounded-campo py-2 pl-4 shadow-nivel-2 ${
            esError
              ? 'bg-peligro-suave text-peligro-texto'
              : 'bg-snackbar text-sobre-snackbar'
          } ${aviso.accion ? 'pr-1' : 'pr-4'}`}
        >
          {esError ? (
            <IconoAlerta width={20} height={20} className="shrink-0" />
          ) : (
            <IconoPalomitaCirculo width={20} height={20} className="shrink-0 text-menta" />
          )}
          <p className="py-1 text-sm">{aviso.texto}</p>
          {aviso.accion && (
            <button
              type="button"
              onClick={() => {
                aviso.accion.alHacer()
                alCerrar()
              }}
              className={`min-h-12 shrink-0 rounded-full px-4 text-sm font-medium ${
                esError ? 'text-peligro-texto' : 'text-menta'
              }`}
            >
              {aviso.accion.etiqueta}
            </button>
          )}
        </div>
      )}
    </div>,
    document.body,
  )
}
