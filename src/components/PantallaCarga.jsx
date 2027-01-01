import { usarIdioma } from '../i18n/ContextoIdioma'
import Boton from './Boton'
import EstadoVacio from './EstadoVacio'
import { IconoAlerta, IconoReintentar } from './Iconos'
import { Esqueleto } from './IndicadorCarga'

/**
 * Carga inicial: esqueleto con las mismas dimensiones que el Inicio real
 * (sin saltos de layout). Si falla, muestra el error con un botón para reintentar.
 */
export default function PantallaCarga({ error, alReintentar }) {
  const { t } = usarIdioma()
  if (error) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md items-center px-4">
        <EstadoVacio
          icono={IconoAlerta}
          tono="error"
          titulo={t('carga.error_titulo')}
          texto={error}
        >
          <Boton icono={IconoReintentar} onClick={alReintentar}>
            {t('comun.reintentar')}
          </Boton>
        </EstadoVacio>
      </main>
    )
  }

  return (
    <main
      role="status"
      aria-busy="true"
      className="mx-auto min-h-dvh max-w-md space-y-4 px-4 area-segura-superior"
    >
      <span className="sr-only">{t('carga.cargando')}</span>
      <div className="space-y-2">
        <Esqueleto className="h-8 w-32" />
        <Esqueleto className="h-5 w-40" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Esqueleto className="h-20" />
        <Esqueleto className="h-20" />
        <Esqueleto className="h-20" />
        <Esqueleto className="h-20" />
      </div>
      <Esqueleto className="h-28" />
      <Esqueleto className="h-36" />
      <Esqueleto className="h-52" />
    </main>
  )
}
