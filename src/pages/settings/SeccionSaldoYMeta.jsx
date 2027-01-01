import { useState } from 'react'
import Acordeon from '../../components/Acordeon'
import Boton from '../../components/Boton'
import Campo from '../../components/Campo'
import EditorNumero from '../../components/EditorNumero'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { CLAVE_INGRESO_QUINCENAL, CLAVE_SALDO_CUENTA } from '../../constantes'
import { describirError } from '../../utils/errores'
import { redondear } from '../../utils/formato'

export default function SeccionSaldoYMeta({ abierto }) {
  const { saldoCuenta, ingresoQuincenal, metaPrincipal, guardarConfiguracion, actualizarMeta, mostrarAviso } =
    usarFinanzas()
  const avisarError = (texto) => mostrarAviso(texto, 'error')
  const [nombreMeta, setNombreMeta] = useState(metaPrincipal?.nombre ?? '')
  const [nombreTocado, setNombreTocado] = useState(false)
  const [guardandoNombre, setGuardandoNombre] = useState(false)

  const nombreLimpio = nombreMeta.trim()
  const nombreVacio = nombreLimpio === ''
  const nombreModificado = metaPrincipal && !nombreVacio && nombreLimpio !== metaPrincipal.nombre

  async function guardarNombre() {
    setGuardandoNombre(true)
    try {
      await actualizarMeta(metaPrincipal.id, { nombre: nombreLimpio })
      mostrarAviso('Meta actualizada')
    } catch (error) {
      avisarError(describirError(error, 'No se pudo guardar el nombre de la meta.'))
    } finally {
      setGuardandoNombre(false)
    }
  }

  return (
    <Acordeon titulo="Saldo y meta" abierto={abierto}>
      <EditorNumero
        etiqueta="Saldo en cuenta"
        valor={saldoCuenta}
        alError={avisarError}
        alGuardar={async (valor) => {
          await guardarConfiguracion(CLAVE_SALDO_CUENTA, valor)
          mostrarAviso('Saldo actualizado')
        }}
        ayuda="Úsalo para corregir el saldo si no coincide con tu banco."
      />
      <EditorNumero
        etiqueta="Ingreso quincenal"
        valor={ingresoQuincenal}
        alError={avisarError}
        alGuardar={async (valor) => {
          await guardarConfiguracion(CLAVE_INGRESO_QUINCENAL, valor)
          mostrarAviso('Ingreso quincenal actualizado')
        }}
      />
      {metaPrincipal && (
        <div className="space-y-4 border-t border-borde pt-4">
          <div className="flex items-start gap-2">
            <Campo
              className="min-w-0 flex-1"
              etiqueta="Nombre de la meta"
              valor={nombreMeta}
              alCambiar={setNombreMeta}
              alSalir={() => setNombreTocado(true)}
              error={nombreTocado && nombreVacio ? 'La meta necesita un nombre.' : null}
            />
            {nombreModificado && (
              <Boton variante="tonal" className="mt-6" cargando={guardandoNombre} onClick={guardarNombre}>
                Guardar
              </Boton>
            )}
          </div>
          <EditorNumero
            etiqueta="Monto objetivo"
            valor={metaPrincipal.monto_objetivo}
            alError={avisarError}
            alGuardar={async (valor) => {
              await actualizarMeta(metaPrincipal.id, { monto_objetivo: redondear(valor) })
              mostrarAviso('Meta actualizada')
            }}
          />
          <EditorNumero
            etiqueta="Ahorrado actual"
            valor={metaPrincipal.monto_actual}
            alError={avisarError}
            alGuardar={async (valor) => {
              await actualizarMeta(metaPrincipal.id, { monto_actual: redondear(valor) })
              mostrarAviso('Ahorro actualizado')
            }}
          />
        </div>
      )}
    </Acordeon>
  )
}
