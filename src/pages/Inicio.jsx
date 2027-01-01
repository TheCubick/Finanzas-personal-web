import { useMemo } from 'react'
import { usarFinanzas } from '../context/ContextoFinanzas'
import { usarIdioma } from '../i18n/ContextoIdioma'
import BarraProgreso from '../components/BarraProgreso'
import Boton from '../components/Boton'
import EstadoVacio from '../components/EstadoVacio'
import GraficaIngresosEgresos from '../components/GraficaIngresosEgresos'
import { IconoGrafica, IconoMas } from '../components/Iconos'
import { MESES, PORCENTAJES_PLAN_AHORRO, TIPO_EGRESO, TIPO_INGRESO } from '../constantes'
import { agruparPorMes, sumarMontos } from '../utils/calculos'
import { formatearMoneda, formatearPorcentaje } from '../utils/formato'

const MAXIMO_MESES_GRAFICA = 6
const sinCentavosRedondos = (texto) => texto.replace(/\.00$/, '')

export default function Inicio({ alNavegar }) {
  const { movimientos, saldoCuenta, totalDeudas, metaPrincipal, ingresoQuincenal } = usarFinanzas()
  const { t, etiquetaDato } = usarIdioma()

  const hoy = new Date()
  const mesActual = MESES[hoy.getMonth()]
  const anioActual = hoy.getFullYear()

  const movimientosDelMes = useMemo(
    () => movimientos.filter((m) => m.mes === mesActual && m.anio === anioActual),
    [movimientos, mesActual, anioActual],
  )
  const ingresosDelMes = sumarMontos(movimientosDelMes, TIPO_INGRESO)
  const egresosDelMes = sumarMontos(movimientosDelMes, TIPO_EGRESO)
  const mesesGrafica = useMemo(
    () => agruparPorMes(movimientos).slice(-MAXIMO_MESES_GRAFICA),
    [movimientos],
  )

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">{t('nav.inicio')}</h1>
        <p className="text-sm text-tinta-suave">
          {etiquetaDato(mesActual)} {anioActual}
        </p>
      </header>

      <section aria-label={t('inicio.resumen')} className="grid grid-cols-2 gap-3">
        <TarjetaResumen
          titulo={t('inicio.saldo')}
          valor={formatearMoneda(saldoCuenta)}
          estilo="bg-primario text-sobre-primario"
          estiloTitulo="text-menta-suave"
        />
        <TarjetaResumen
          titulo={t('inicio.ingresos_mes')}
          valor={formatearMoneda(ingresosDelMes)}
          estilo="bg-menta-suave text-primario-oscuro"
          estiloTitulo="text-primario"
        />
        <TarjetaResumen
          titulo={t('inicio.egresos_mes')}
          valor={formatearMoneda(egresosDelMes)}
          estilo="bg-peligro-suave text-peligro-texto"
          estiloTitulo="text-peligro-texto"
        />
        <TarjetaResumen
          titulo={t('inicio.deudas')}
          valor={formatearMoneda(totalDeudas)}
          estilo="border border-borde bg-superficie text-peligro-texto"
          estiloTitulo="text-tinta-suave"
        />
      </section>

      {metaPrincipal && <TarjetaMeta meta={metaPrincipal} />}

      <PlanQuincenal ingresoQuincenal={ingresoQuincenal} meta={metaPrincipal} />

      <section className="rounded-tarjeta border border-borde bg-superficie p-4">
        <h2 className="mb-2 text-sm font-medium text-tinta-suave">{t('inicio.grafica')}</h2>
        {mesesGrafica.length > 0 ? (
          <GraficaIngresosEgresos meses={mesesGrafica} />
        ) : (
          <EstadoVacio
            compacto
            icono={IconoGrafica}
            titulo={t('inicio.vacio_titulo')}
            texto={t('inicio.vacio_texto')}
          >
            <Boton variante="tonal" icono={IconoMas} onClick={() => alNavegar('registrar')}>
              {t('inicio.registrar')}
            </Boton>
          </EstadoVacio>
        )}
      </section>
    </div>
  )
}

function TarjetaResumen({ titulo, valor, estilo, estiloTitulo }) {
  return (
    <div className={`rounded-tarjeta px-4 py-4 ${estilo}`}>
      <p className={`text-xs font-medium ${estiloTitulo}`}>{titulo}</p>
      <p className="numero mt-1 truncate text-xl font-bold">{valor}</p>
    </div>
  )
}

function TarjetaMeta({ meta }) {
  const { t, etiquetaDato } = usarIdioma()
  const nombre = etiquetaDato(meta.nombre)
  const fraccion = meta.monto_objetivo > 0 ? meta.monto_actual / meta.monto_objetivo : 0
  return (
    <section className="rounded-tarjeta border border-borde bg-superficie p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-medium text-tinta-suave">{t('inicio.meta', nombre)}</h2>
        <span className="numero rounded-full bg-menta-suave px-3 py-1 text-sm font-bold text-primario-oscuro">
          {formatearPorcentaje(fraccion)}
        </span>
      </div>
      <div className="my-3">
        <BarraProgreso fraccion={fraccion} etiquetaAccesible={t('inicio.meta_avance', nombre)} />
      </div>
      <p className="numero text-sm">
        <span className="font-bold text-primario">{formatearMoneda(meta.monto_actual)}</span>
        <span className="text-tinta-suave"> / {formatearMoneda(meta.monto_objetivo)}</span>
      </p>
    </section>
  )
}

function PlanQuincenal({ ingresoQuincenal, meta }) {
  const { t } = usarIdioma()
  const faltante = meta ? Math.max(0, meta.monto_objetivo - meta.monto_actual) : 0
  return (
    <section className="rounded-tarjeta border border-borde bg-superficie p-4">
      <h2 className="mb-3 text-sm font-medium text-tinta-suave">
        {t('inicio.plan', sinCentavosRedondos(formatearMoneda(ingresoQuincenal)))}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {PORCENTAJES_PLAN_AHORRO.map((porcentaje) => {
          const ahorro = (ingresoQuincenal * porcentaje) / 100
          const libre = ingresoQuincenal - ahorro
          const quincenas = ahorro > 0 ? Math.ceil(faltante / ahorro) : 0
          return (
            <div key={porcentaje} className="rounded-campo bg-menta-suave px-3 py-3">
              <p className="text-xs font-medium text-primario">{t('inicio.ahorrar', porcentaje)}</p>
              <p className="numero mt-1 text-lg font-bold text-primario-oscuro">
                {sinCentavosRedondos(formatearMoneda(ahorro))}
              </p>
              <p className="numero text-xs text-tinta-suave">
                {t('inicio.libre', sinCentavosRedondos(formatearMoneda(libre)))}
              </p>
              {meta && faltante > 0 && (
                <p className="mt-1 text-xs font-medium text-primario-oscuro">
                  {t('inicio.meta_en', quincenas)}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
