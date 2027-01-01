import { IconoAlerta } from '../components/Iconos'
import { usarFinanzas } from '../context/ContextoFinanzas'
import { usarIdioma } from '../i18n/ContextoIdioma'
import SeccionConceptos from './settings/SeccionConceptos'
import SeccionDeudas from './settings/SeccionDeudas'
import SeccionGastosFijos from './settings/SeccionGastosFijos'
import SeccionIdioma from './settings/SeccionIdioma'
import SeccionSaldoYMeta from './settings/SeccionSaldoYMeta'

/** Ajustes: cinco secciones plegables (revelación progresiva); solo la primera abre al entrar. */
export default function Configuracion() {
  const { modo } = usarFinanzas()
  const { t } = usarIdioma()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('ajustes.titulo')}</h1>
      {modo === 'local' && <AvisoModoLocal />}
      <SeccionGastosFijos abierto />
      <SeccionConceptos />
      <SeccionSaldoYMeta />
      <SeccionDeudas />
      <SeccionIdioma />
    </div>
  )
}

function AvisoModoLocal() {
  const { t } = usarIdioma()
  return (
    <div className="flex gap-3 rounded-tarjeta bg-aviso-suave p-4 text-sm text-sobre-aviso">
      <IconoAlerta width={20} height={20} className="mt-0.5 shrink-0" />
      <div>
        <p className="font-medium">{t('ajustes.local_titulo')}</p>
        <p className="mt-1">
          {t('ajustes.local_a')}{' '}
          <code className="rounded-chip bg-superficie px-1">VITE_SUPABASE_URL</code> {t('ajustes.local_y')}{' '}
          <code className="rounded-chip bg-superficie px-1">VITE_SUPABASE_ANON_KEY</code> {t('ajustes.local_c')}
        </p>
      </div>
    </div>
  )
}
