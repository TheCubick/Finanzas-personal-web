import { IconoAlerta } from '../components/Iconos'
import { usarFinanzas } from '../context/ContextoFinanzas'
import SeccionConceptos from './settings/SeccionConceptos'
import SeccionDeudas from './settings/SeccionDeudas'
import SeccionGastosFijos from './settings/SeccionGastosFijos'
import SeccionSaldoYMeta from './settings/SeccionSaldoYMeta'

/** Ajustes: cuatro secciones plegables (revelación progresiva); solo la primera abre al entrar. */
export default function Configuracion() {
  const { modo } = usarFinanzas()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Ajustes</h1>
      {modo === 'local' && <AvisoModoLocal />}
      <SeccionGastosFijos abierto />
      <SeccionConceptos />
      <SeccionSaldoYMeta />
      <SeccionDeudas />
    </div>
  )
}

function AvisoModoLocal() {
  return (
    <div className="flex gap-3 rounded-tarjeta bg-aviso-suave p-4 text-sm text-sobre-aviso">
      <IconoAlerta width={20} height={20} className="mt-0.5 shrink-0" />
      <div>
        <p className="font-medium">Modo local</p>
        <p className="mt-1">
          Aún no hay llaves de Supabase: tus datos se guardan solo en este dispositivo. Agrega{' '}
          <code className="rounded-chip bg-superficie px-1">VITE_SUPABASE_URL</code> y{' '}
          <code className="rounded-chip bg-superficie px-1">VITE_SUPABASE_ANON_KEY</code> para sincronizar.
        </p>
      </div>
    </div>
  )
}
