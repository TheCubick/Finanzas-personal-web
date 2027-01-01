const propiedadesBase = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

// Todos los íconos comparten tamaño base (24), grosor (2) y estilo de trazo.
const crearIcono = (contenido) =>
  function Icono(props) {
    return (
      <svg {...propiedadesBase} {...props}>
        {contenido}
      </svg>
    )
  }

export const IconoInicio = crearIcono(
  <>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V20h14V9.5" />
    <path d="M10 20v-6h4v6" />
  </>,
)

export const IconoMas = crearIcono(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8M8 12h8" />
  </>,
)

export const IconoLista = crearIcono(
  <>
    <path d="M8 6h13M8 12h13M8 18h13" />
    <circle cx="3.5" cy="6" r="1" />
    <circle cx="3.5" cy="12" r="1" />
    <circle cx="3.5" cy="18" r="1" />
  </>,
)

export const IconoAjustes = crearIcono(
  <>
    <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="10" cy="12" r="2" />
    <circle cx="18" cy="18" r="2" />
  </>,
)

export const IconoDescarga = crearIcono(
  <>
    <path d="M12 3v12m0 0-4-4m4 4 4-4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </>,
)

export const IconoCerrar = crearIcono(<path d="M6 6l12 12M18 6 6 18" />)

export const IconoPalomita = crearIcono(<path d="m5 12.5 4.5 4.5L19 7.5" />)

export const IconoPalomitaCirculo = crearIcono(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 3 3 5-6" />
  </>,
)

export const IconoAlerta = crearIcono(
  <>
    <path d="M12 3.5 2.5 20h19L12 3.5Z" />
    <path d="M12 10v4.5M12 17.5h0" />
  </>,
)

export const IconoBandeja = crearIcono(
  <>
    <path d="M3 13h5l1.5 3h5L16 13h5" />
    <path d="M5.5 5h13L21 13v6H3v-6l2.5-8Z" />
  </>,
)

export const IconoGrafica = crearIcono(
  <>
    <path d="M4 20V4" />
    <path d="M4 20h16" />
    <path d="M8 16v-4M12 16V8M16 16v-6" />
  </>,
)

export const IconoReintentar = crearIcono(
  <>
    <path d="M20 12a8 8 0 1 1-2.6-5.9" />
    <path d="M20 4v5h-5" />
  </>,
)

export const IconoChevron = crearIcono(<path d="m6 9 6 6 6-6" />)
