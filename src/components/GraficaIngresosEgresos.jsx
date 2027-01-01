import { usarIdioma } from '../i18n/ContextoIdioma'
import { formatearMoneda } from '../utils/formato'

const ANCHO = 320
const ALTO = 150
const MARGEN_SUPERIOR = 14
const MARGEN_INFERIOR = 22
const ANCHO_MAXIMO_BARRA = 22
const SEPARACION_BARRAS = 3

/**
 * Barras agrupadas por mes: verde = ingresos, rojo = egresos.
 * Colores, trazos y tipografía salen de los tokens (clases fill-/stroke-/text-).
 * El estado vacío lo resuelve quien la usa.
 */
export default function GraficaIngresosEgresos({ meses }) {
  const { t, etiquetaDato } = usarIdioma()
  const maximo = Math.max(...meses.flatMap((m) => [m.ingresos, m.egresos]), 1)
  const altoUtil = ALTO - MARGEN_SUPERIOR - MARGEN_INFERIOR
  const base = ALTO - MARGEN_INFERIOR
  const anchoGrupo = ANCHO / meses.length
  const anchoBarra = Math.min(ANCHO_MAXIMO_BARRA, anchoGrupo * 0.3)
  const altura = (valor) => (valor / maximo) * altoUtil
  const descripcion = meses
    .map((m) =>
      t('grafica.mes', {
        mes: etiquetaDato(m.mes),
        ingresos: formatearMoneda(m.ingresos),
        egresos: formatearMoneda(m.egresos),
      }),
    )
    .join('. ')

  return (
    <div>
      <svg
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        className="w-full"
        role="img"
        aria-label={t('grafica.aria', descripcion)}
      >
        <line x1="0" x2={ANCHO} y1={base} y2={base} className="stroke-borde" />
        <text x="0" y="9" className="fill-tinta-suave text-xs">
          {formatearMoneda(maximo).replace(/\.00$/, '')}
        </text>
        {meses.map((m, indice) => {
          const centro = anchoGrupo * indice + anchoGrupo / 2
          return (
            <g key={m.clave}>
              <rect
                x={centro - anchoBarra - SEPARACION_BARRAS / 2}
                y={base - altura(m.ingresos)}
                width={anchoBarra}
                height={altura(m.ingresos)}
                rx="3"
                className="fill-primario"
              />
              <rect
                x={centro + SEPARACION_BARRAS / 2}
                y={base - altura(m.egresos)}
                width={anchoBarra}
                height={altura(m.egresos)}
                rx="3"
                className="fill-peligro"
              />
              <text
                x={centro}
                y={ALTO - 6}
                textAnchor="middle"
                className="fill-tinta-suave text-xs"
              >
                {etiquetaDato(m.mes).slice(0, 3)}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="mt-1 flex justify-center gap-6 text-xs font-medium text-tinta-suave">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-primario" /> {t('grafica.ingresos')}
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-peligro" /> {t('grafica.egresos')}
        </span>
      </div>
    </div>
  )
}
