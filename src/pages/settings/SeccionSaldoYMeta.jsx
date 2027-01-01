import { useState } from 'react'
import Acordeon from '../../components/Acordeon'
import Boton from '../../components/Boton'
import Campo from '../../components/Campo'
import EditorNumero from '../../components/EditorNumero'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { usarIdioma } from '../../i18n/ContextoIdioma'
import { CLAVE_INGRESO_QUINCENAL, CLAVE_SALDO_CUENTA } from '../../constantes'
import { describirError } from '../../utils/errores'
import { redondear } from '../../utils/formato'

export default function SeccionSaldoYMeta({ abierto }) {
  const { saldoCuenta, ingresoQuincenal, metaPrincipal, guardarConfiguracion, actualizarMeta, mostrarAviso } =
    usarFinanzas()
  const { t, etiquetaDato } = usarIdioma()
  const avisarError = (texto) => mostrarAviso(texto, 'error')
  const [nombreMeta, setNombreMeta] = useState(metaPrincipal ? etiquetaDato(metaPrincipal.nombre) : '')
  const [nombreTocado, setNombreTocado] = useState(false)
  const [guardandoNombre, setGuardandoNombre] = useState(false)

  const nombreLimpio = nombreMeta.trim()
  const nombreVacio = nombreLimpio === ''
  const nombreModificado = metaPrincipal && !nombreVacio && nombreLimpio !== etiquetaDato(metaPrincipal.nombre)

  async function guardarNombre() {
    setGuardandoNombre(true)
    try {
      await actualizarMeta(metaPrincipal.id, { nombre: nombreLimpio })
      mostrarAviso(t('saldo.meta_actualizada'))
    } catch (error) {
      avisarError(describirError(error, t('saldo.error_guardar_nombre')))
    } finally {
      setGuardandoNombre(false)
    }
  }

  return (
    <Acordeon titulo={t('saldo.titulo')} abierto={abierto}>
      <EditorNumero
        etiqueta={t('saldo.saldo')}
        valor={saldoCuenta}
        alError={avisarError}
        alGuardar={async (valor) => {
          await guardarConfiguracion(CLAVE_SALDO_CUENTA, valor)
          mostrarAviso(t('saldo.actualizado'))
        }}
        ayuda={t('saldo.ayuda')}
      />
      <EditorNumero
        etiqueta={t('saldo.ingreso')}
        valor={ingresoQuincenal}
        alError={avisarError}
        alGuardar={async (valor) => {
          await guardarConfiguracion(CLAVE_INGRESO_QUINCENAL, valor)
          mostrarAviso(t('saldo.ingreso_actualizado'))
        }}
      />
      {metaPrincipal && (
        <div className="space-y-4 border-t border-borde pt-4">
          <div className="flex items-start gap-2">
            <Campo
              className="min-w-0 flex-1"
              etiqueta={t('saldo.nombre_meta')}
              valor={nombreMeta}
              alCambiar={setNombreMeta}
              alSalir={() => setNombreTocado(true)}
              error={nombreTocado && nombreVacio ? t('saldo.error_nombre') : null}
            />
            {nombreModificado && (
              <Boton variante="tonal" className="mt-6" cargando={guardandoNombre} onClick={guardarNombre}>
                {t('comun.guardar')}
              </Boton>
            )}
          </div>
          <EditorNumero
            etiqueta={t('saldo.objetivo')}
            valor={metaPrincipal.monto_objetivo}
            alError={avisarError}
            alGuardar={async (valor) => {
              await actualizarMeta(metaPrincipal.id, { monto_objetivo: redondear(valor) })
              mostrarAviso(t('saldo.meta_actualizada'))
            }}
          />
          <EditorNumero
            etiqueta={t('saldo.ahorrado')}
            valor={metaPrincipal.monto_actual}
            alError={avisarError}
            alGuardar={async (valor) => {
              await actualizarMeta(metaPrincipal.id, { monto_actual: redondear(valor) })
              mostrarAviso(t('saldo.ahorro_actualizado'))
            }}
          />
        </div>
      )}
    </Acordeon>
  )
}
