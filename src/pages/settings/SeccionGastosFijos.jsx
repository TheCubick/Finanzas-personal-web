import Acordeon from '../../components/Acordeon'
import EditorNumero from '../../components/EditorNumero'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { describirError } from '../../utils/errores'
import { formatearMoneda, redondear } from '../../utils/formato'

export default function SeccionGastosFijos({ abierto }) {
  const { gastosFijos, actualizarGastoFijo, mostrarAviso } = usarFinanzas()
  const avisarError = (texto) => mostrarAviso(texto, 'error')
  const totalMensual = redondear(gastosFijos.filter((g) => g.activo).reduce((total, g) => total + g.monto, 0))

  return (
    <Acordeon titulo="Gastos fijos" resumen={`${formatearMoneda(totalMensual)}/mes`} abierto={abierto}>
      <ul className="space-y-4">
        {gastosFijos.map((gasto) => (
          <li key={gasto.id} className="flex items-start gap-3">
            <div className={`min-w-0 flex-1 ${gasto.activo ? '' : 'opacity-60'}`}>
              <EditorNumero
                etiqueta={gasto.concepto}
                valor={gasto.monto}
                alError={avisarError}
                alGuardar={async (monto) => {
                  await actualizarGastoFijo(gasto.id, { monto: redondear(monto) })
                  mostrarAviso(`${gasto.concepto} actualizado`)
                }}
              />
            </div>
            {/* mt-6 = alto de la etiqueta: alinea el interruptor con el campo (48 px de alto) */}
            <button
              type="button"
              role="switch"
              aria-checked={gasto.activo}
              aria-label={`${gasto.concepto}: incluir en gastos fijos`}
              onClick={() =>
                actualizarGastoFijo(gasto.id, { activo: !gasto.activo }).catch((error) =>
                  avisarError(describirError(error, 'No se pudo cambiar el estado.')),
                )
              }
              className="mt-6 flex min-h-12 min-w-14 shrink-0 flex-col items-center justify-center gap-0.5"
            >
              <span
                aria-hidden
                className={`block h-7 w-12 rounded-full p-1 transition-colors duration-150 ease-estandar ${
                  gasto.activo ? 'bg-primario' : 'bg-contorno'
                }`}
              >
                <span
                  className={`block size-5 rounded-full bg-superficie shadow-nivel-1 transition-transform duration-150 ease-estandar ${
                    gasto.activo ? 'translate-x-5' : ''
                  }`}
                />
              </span>
              <span className="text-xs font-medium text-tinta-suave">
                {gasto.activo ? 'Activo' : 'Pausado'}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-tinta-suave">
        Al registrar un gasto fijo, el monto se autocompleta con este precio. Los pausados no se autocompletan.
      </p>
    </Acordeon>
  )
}
