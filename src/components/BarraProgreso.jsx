/** Barra de progreso animada con transform (no recalcula el layout). */
const ESCALA_MINIMA_VISIBLE = 0.02

export default function BarraProgreso({ fraccion, etiquetaAccesible }) {
  const limitada = Math.min(1, Math.max(0, fraccion))
  // Un avance pequeño (1.9 %) debe seguir viéndose.
  const escala = limitada > 0 ? Math.max(limitada, ESCALA_MINIMA_VISIBLE) : 0
  return (
    <div
      role="progressbar"
      aria-label={etiquetaAccesible}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(limitada * 100)}
      className="h-3 overflow-hidden rounded-full bg-menta-suave"
    >
      <div
        className="h-full origin-left rounded-full bg-primario transition-transform duration-500 ease-estandar"
        style={{ transform: `scaleX(${escala})` }}
      />
    </div>
  )
}
