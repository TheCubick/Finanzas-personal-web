import FormularioMovimiento from '../components/FormularioMovimiento'
import { usarFinanzas } from '../context/ContextoFinanzas'
import { formatearMoneda } from '../utils/formato'

export default function Registrar() {
  const { registrarMovimiento, saldoCuenta } = usarFinanzas()

  return (
    <div className="space-y-5">
      <header className="flex items-end justify-between">
        <h1 className="text-2xl font-bold">Registrar</h1>
        <p className="text-right text-xs text-tinta-suave">
          Saldo
          <span
            className={`numero block text-base font-bold ${saldoCuenta < 0 ? 'text-peligro-texto' : 'text-primario'}`}
          >
            {formatearMoneda(saldoCuenta)}
          </span>
        </p>
      </header>
      <FormularioMovimiento alEnviar={registrarMovimiento} textoBoton="Guardar" reiniciarAlGuardar />
    </div>
  )
}
