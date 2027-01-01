import { useEffect } from 'react'
import { IconoAlerta } from './components/Iconos'
import NavegacionInferior, { PESTANAS } from './components/NavegacionInferior'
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
  // La vista activa vive en la URL (?vista=): recargar la app no te devuelve al Inicio.
  const [vistaUrl, cambiarVista] = usarParametroUrl('vista', VISTA_PREDETERMINADA)
  const vista = vistaUrl in PAGINAS ? vistaUrl : VISTA_PREDETERMINADA
  const Pagina = PAGINAS[vista]
  const etiquetaVista = PESTANAS.find((p) => p.id === vista)?.etiqueta

  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.title = `${etiquetaVista} · Finanzas`
  }, [vista, etiquetaVista])

  return (
    <>
      <a
        href="#contenido"
        className="fixed left-4 top-2 z-50 -translate-y-20 rounded-full bg-primario px-4 py-3 text-sm font-medium text-sobre-primario focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <main
        id="contenido"
        tabIndex={-1}
        className="mx-auto min-h-dvh max-w-md px-4 outline-none area-segura-superior contenido-inferior"
      >
        {modo === 'local' && vista !== 'configuracion' && (
          <p className="mb-3 flex items-center justify-center gap-2 rounded-full bg-aviso-suave px-3 py-2 text-center text-xs font-medium text-sobre-aviso">
            <IconoAlerta width={16} height={16} className="shrink-0" />
            Modo local · datos solo en este dispositivo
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
    <ProveedorFinanzas>
      <Contenido />
    </ProveedorFinanzas>
  )
}
