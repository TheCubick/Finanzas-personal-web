import { IconoChevron } from './Iconos'

/**
 * Sección plegable (revelación progresiva) con los elementos nativos <details>/<summary>:
 * teclado (Enter/Espacio) y lector de pantalla funcionan sin código extra.
 */
export default function Acordeon({ titulo, resumen, abierto = false, children }) {
  return (
    <details
      open={abierto}
      className="group rounded-tarjeta border border-borde bg-superficie"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-tarjeta px-4 [&::-webkit-details-marker]:hidden">
        <h2 className="flex-1 text-base font-bold">{titulo}</h2>
        {resumen && <span className="numero text-sm font-medium text-tinta-suave">{resumen}</span>}
        <IconoChevron
          width={24}
          height={24}
          className="shrink-0 text-tinta-suave transition-transform duration-200 ease-estandar group-open:rotate-180"
        />
      </summary>
      <div className="space-y-4 px-4 pb-4">{children}</div>
    </details>
  )
}
