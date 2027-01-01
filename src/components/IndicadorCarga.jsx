/** Anillo que gira (con movimiento reducido queda estático; siempre va acompañado de texto). */
export function IconoGirando({ tamano = 20 }) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="animate-girar"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Bloque gris pulsante para reservar el espacio real del contenido mientras carga. */
export function Esqueleto({ className = '' }) {
  return (
    <div
      aria-hidden
      className={`animate-pulso rounded-tarjeta bg-superficie-variante ${className}`}
    />
  )
}
