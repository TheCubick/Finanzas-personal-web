import Acordeon from '../../components/Acordeon'
import SelectorSegmentado from '../../components/SelectorSegmentado'
import { usarIdioma } from '../../i18n/ContextoIdioma'

// Cada idioma se nombra en su propio idioma, para poder reconocerlo aunque la interfaz esté en otro.
const OPCIONES_IDIOMA = [
  { valor: 'es', etiqueta: 'Español' },
  { valor: 'en', etiqueta: 'English' },
]

export default function SeccionIdioma({ abierto }) {
  const { idioma, cambiarIdioma, t } = usarIdioma()

  return (
    <Acordeon titulo={t('ajustes.idioma_titulo')} abierto={abierto}>
      <SelectorSegmentado
        opciones={OPCIONES_IDIOMA}
        valor={idioma}
        alCambiar={cambiarIdioma}
        etiquetaAccesible={t('ajustes.idioma_aria')}
      />
    </Acordeon>
  )
}
