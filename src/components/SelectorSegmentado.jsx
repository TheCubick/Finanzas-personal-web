/** Interruptor de 2-3 opciones (ej. Ingreso / Egreso). opciones: [{ valor, etiqueta, color? }] */
export default function SelectorSegmentado({ opciones, valor, alCambiar, etiquetaAccesible }) {
  return (
    <div
      role="radiogroup"
      aria-label={etiquetaAccesible}
      className="grid gap-1 rounded-full bg-superficie-variante p-1"
      style={{ gridTemplateColumns: `repeat(${opciones.length}, minmax(0, 1fr))` }}
    >
      {opciones.map((opcion) => {
        const activa = opcion.valor === valor
        const colorActivo =
          opcion.color === 'peligro' ? 'text-peligro-texto' : 'text-primario-oscuro'
        return (
          <button
            key={opcion.valor}
            type="button"
            role="radio"
            aria-checked={activa}
            onClick={() => alCambiar(opcion.valor)}
            className={`min-h-12 rounded-full text-sm font-medium transition-colors duration-150 ease-estandar ${
              activa ? `bg-superficie shadow-nivel-1 ${colorActivo}` : 'text-tinta hover:bg-fondo'
            }`}
          >
            {opcion.etiqueta}
          </button>
        )
      })}
    </div>
  )
}
