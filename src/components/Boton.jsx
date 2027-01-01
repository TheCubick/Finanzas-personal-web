import { IconoGirando } from './IndicadorCarga'

/**
 * Botón único de la app (Material Design 3). Mínimo 48x48, con estados:
 * default, hover (solo puntero fino), pressed, focus (global), disabled y loading.
 *
 * Variantes: primario (relleno, máx. uno por vista) · tonal · contorno · texto
 *            · destructivo (tonal) · destructivo-solido (confirmación).
 */
const VARIANTES = {
  primario: 'bg-primario text-sobre-primario hover:bg-primario-oscuro active:bg-primario-oscuro',
  tonal: 'bg-menta-suave text-primario-oscuro hover:bg-menta active:bg-menta',
  contorno:
    'border border-contorno bg-transparent text-primario hover:bg-menta-suave active:bg-menta-suave',
  texto: 'bg-transparent text-primario hover:bg-menta-suave active:bg-menta-suave',
  destructivo:
    'bg-peligro-suave text-peligro-texto hover:bg-peligro-suave/70 active:bg-peligro-suave/70',
  'destructivo-solido':
    'bg-peligro text-sobre-peligro hover:bg-peligro-texto active:bg-peligro-texto',
}

export default function Boton({
  variante = 'primario',
  cargando = false,
  icono: Icono,
  anchoCompleto = false,
  tipo = 'button',
  className = '',
  children,
  onClick,
  disabled,
  ...resto
}) {
  const inactivo = disabled && !cargando
  return (
    <button
      type={tipo}
      disabled={inactivo}
      aria-busy={cargando || undefined}
      aria-disabled={cargando || undefined}
      onClick={(evento) => {
        // Mientras carga se ignoran toques (evita doble envío) sin perder el color de la variante.
        if (cargando) evento.preventDefault()
        else onClick?.(evento)
      }}
      className={[
        'inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium',
        'transition-colors duration-150 ease-estandar',
        inactivo
          ? 'cursor-not-allowed bg-deshabilitado text-sobre-deshabilitado'
          : VARIANTES[variante],
        cargando ? 'cursor-progress' : '',
        anchoCompleto ? 'w-full' : '',
        className,
      ].join(' ')}
      {...resto}
    >
      {cargando ? <IconoGirando /> : Icono && <Icono width={20} height={20} />}
      {children}
    </button>
  )
}
