import { useId } from 'react'
import { IconoAlerta } from './Iconos'

/**
 * Campo de formulario con etiqueta visible (nunca el placeholder como etiqueta),
 * texto de ayuda y mensaje de error asociados para lectores de pantalla.
 * El error se pasa ya decidido: quien lo usa valida al salir del campo o al enviar.
 */
export default function Campo({
  etiqueta,
  valor,
  alCambiar,
  alSalir,
  error,
  ayuda,
  prefijo,
  tamano = 'normal',
  claseEntrada = '',
  className = '',
  refCampo,
  ...resto
}) {
  const id = useId()
  const idAyuda = `${id}-ayuda`
  const idError = `${id}-error`
  const descripcion = [error && idError, ayuda && idAyuda].filter(Boolean).join(' ') || undefined
  const grande = tamano === 'grande'

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-tinta-suave">
        {etiqueta}
      </label>
      <div className="relative">
        {prefijo && (
          <span
            aria-hidden
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 font-semibold text-tinta-suave ${
              grande ? 'left-4 text-2xl' : 'left-3 text-base'
            }`}
          >
            {prefijo}
          </span>
        )}
        <input
          id={id}
          ref={refCampo}
          value={valor}
          onChange={(evento) => alCambiar(evento.target.value)}
          onBlur={alSalir}
          aria-invalid={Boolean(error)}
          aria-describedby={descripcion}
          className={[
            'w-full rounded-campo border bg-superficie text-tinta placeholder:text-tinta-suave',
            grande ? 'h-16 text-titular-medio font-bold' : 'h-12 text-base',
            prefijo ? (grande ? 'pl-10 pr-4' : 'pl-7 pr-3') : 'px-3',
            error ? 'border-2 border-peligro' : 'border-contorno',
            claseEntrada,
          ].join(' ')}
          {...resto}
        />
      </div>
      {error && (
        <p id={idError} className="mt-1 flex items-start gap-1 text-sm text-peligro-texto">
          <IconoAlerta width={16} height={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
      {ayuda && (
        <p id={idAyuda} className="mt-1 text-xs text-tinta-suave">
          {ayuda}
        </p>
      )}
    </div>
  )
}
