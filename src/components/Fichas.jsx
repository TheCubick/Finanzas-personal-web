import { useState } from 'react'
import { usarIdioma } from '../i18n/ContextoIdioma'
import { IconoPalomita } from './Iconos'

/**
 * Fichas (chips) de selección única, más rápidas de tocar que un menú desplegable.
 * Si hay más de `limite` opciones, muestra solo las primeras y oculta el resto tras
 * "Ver más" (revelación progresiva). La opción elegida siempre permanece visible.
 */
export default function Fichas({
  opciones,
  valor,
  alCambiar,
  etiquetaAccesible,
  tono = 'primario',
  limite = Infinity,
  etiquetar = (opcion) => opcion,
}) {
  const { t } = usarIdioma()
  const [expandido, setExpandido] = useState(false)
  const hayOcultas = opciones.length > limite
  const visibles =
    expandido || !hayOcultas
      ? opciones
      : opciones.filter((opcion, indice) => indice < limite || opcion === valor)
  const cantidadOcultas = opciones.length - visibles.length

  const estiloElegida =
    tono === 'peligro'
      ? 'border-peligro bg-peligro-suave text-peligro-texto'
      : 'border-primario bg-menta-suave text-primario-oscuro'

  return (
    <div role="radiogroup" aria-label={etiquetaAccesible} className="flex flex-wrap gap-2">
      {visibles.map((opcion) => {
        const elegida = opcion === valor
        return (
          <button
            key={opcion}
            type="button"
            role="radio"
            aria-checked={elegida}
            onClick={() => alCambiar(opcion)}
            className={`flex min-h-12 max-w-full items-center gap-1.5 rounded-chip border px-4 text-sm font-medium transition-colors duration-150 ease-estandar ${
              elegida
                ? estiloElegida
                : 'border-contorno bg-superficie text-tinta hover:bg-superficie-variante active:bg-superficie-variante'
            }`}
          >
            {elegida && <IconoPalomita width={18} height={18} className="shrink-0" />}
            <span className="truncate">{etiquetar(opcion)}</span>
          </button>
        )
      })}
      {hayOcultas && (
        <button
          type="button"
          aria-expanded={expandido}
          onClick={() => setExpandido(!expandido)}
          className="min-h-12 rounded-chip px-4 text-sm font-medium text-primario transition-colors hover:bg-menta-suave active:bg-menta-suave"
        >
          {expandido ? t('comun.ver_menos') : t('comun.ver_mas_n', cantidadOcultas)}
        </button>
      )}
    </div>
  )
}
