import { IconoAjustes, IconoInicio, IconoLista, IconoMas } from './Iconos'

export const PESTANAS = [
  { id: 'inicio', etiqueta: 'Inicio', Icono: IconoInicio },
  { id: 'registrar', etiqueta: 'Registrar', Icono: IconoMas },
  { id: 'movimientos', etiqueta: 'Movimientos', Icono: IconoLista },
  { id: 'configuracion', etiqueta: 'Ajustes', Icono: IconoAjustes },
]

/** Barra de navegación inferior (patrón nativo de iOS y Material): 4 destinos, ícono + texto. */
export default function NavegacionInferior({ pestanaActiva, alCambiar }) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-borde bg-superficie area-segura-inferior"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {PESTANAS.map(({ id, etiqueta, Icono }) => {
          const activa = id === pestanaActiva
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => alCambiar(id)}
                aria-current={activa ? 'page' : undefined}
                className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium transition-colors duration-150 ease-estandar ${
                  activa ? 'text-primario-oscuro' : 'text-tinta-suave hover:text-tinta'
                }`}
              >
                <span
                  className={`flex h-8 w-16 items-center justify-center rounded-full transition-colors duration-150 ease-estandar ${
                    activa ? 'bg-menta-suave' : ''
                  }`}
                >
                  <Icono width={24} height={24} />
                </span>
                {etiqueta}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
