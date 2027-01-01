import { useEffect } from 'react'
import { IconoAlerta } from './components/Iconos'
import NavegacionInferior, { PESTANAS } from './components/NavegacionInferior'
import { ProveedorIdioma, usarIdioma } from './i18n/ContextoIdioma'
import { ProveedorFinanzas, usarFinanzas } from './context/ContextoFinanzas'
import Inicio from './pages/Inicio'
import Registrar from './pages/Registrar'
import Movimientos from './pages/Movimientos'
import Configuracion from './pages/Configuracion'
import { usarParametroUrl } from './utils/usarParametroUrl'

const PAGINAS = {
  inicio: Inicio,
  registrar: Registrar,
  movimientos: Movimientos,
  configuracion: Configuracion,
}

const VISTA_PREDETERMINADA = 'inicio'

function Contenido() {
  const { modo } = usarFinanzas()
  const { idioma, t } = usarIdioma()
  // La vista activa vive en la URL (?vista=): recargar la app no te devuelve al Inicio.
  const [vistaUrl, cambiarVista] = usarParametroUrl('vista', VISTA_PREDETERMINADA)
  const vista = vistaUrl in PAGINAS ? vistaUrl : VISTA_PREDETERMINADA
  const Pagina = PAGINAS[vista]
  const claveVista = PESTANAS.find((p) => p.id === vista)?.clave

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [vista])

  useEffect(() => {
    document.title = `${t(claveVista)} · ${t('app.nombre')}`
  }, [claveVista, idioma, t])

  return (
    <>
      <a
        href="#contenido"
        className="fixed left-4 top-2 z-50 -translate-y-20 flex min-h-12 items-center rounded-full bg-primario px-4 text-sm font-medium text-sobre-primario focus:translate-y-0"
      >
        {t('app.saltar')}
      </a>
      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto min-h-dvh max-w-md px-4 outline-none area-segura-superior contenido-inferior"
      >
        {modo === 'local' && vista !== 'configuracion' && (
          <p className="mb-3 flex items-center justify-center gap-2 rounded-full bg-aviso-suave px-3 py-2 text-center text-xs font-medium text-sobre-aviso">
            <IconoAlerta width={16} height={16} className="shrink-0" />
            {t('app.modo_local')}
          </p>
        )}
        <Pagina alNavegar={cambiarVista} />
      </main>
      <NavegacionInferior pestanaActiva={vista} alCambiar={cambiarVista} />
    </>
  )
}

export default function Aplicacion() {
  return (
    <ProveedorIdioma>
      <ProveedorFinanzas>
        <Contenido />
      </ProveedorFinanzas>
    </ProveedorIdioma>
  )
}
