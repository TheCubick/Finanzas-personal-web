import { useMemo, useState } from 'react'
import Boton from '../components/Boton'
import CampoSeleccion from '../components/CampoSeleccion'
import EstadoVacio from '../components/EstadoVacio'
import FormularioMovimiento from '../components/FormularioMovimiento'
import HojaInferior from '../components/HojaInferior'
import { IconoBandeja, IconoDescarga, IconoMas } from '../components/Iconos'
import { usarFinanzas } from '../context/ContextoFinanzas'
import { MESES, TIPO_EGRESO, TIPO_INGRESO } from '../constantes'
import { sumarMontos } from '../utils/calculos'
import { describirError } from '../utils/errores'
import { exportarCsv } from '../utils/exportarCsv'
import { formatearFechaCorta, formatearMoneda } from '../utils/formato'
import { usarParametroUrl } from '../utils/usarParametroUrl'

const TODOS = 'Todos'
const TAMANO_PAGINA = 50

export default function Movimientos({ alNavegar }) {
  const { movimientos, editarMovimiento, eliminarMovimiento, mostrarAviso } = usarFinanzas()

  // Abre en el mes actual; si aún no tiene movimientos, en el mes del movimiento más reciente.
  const [periodoInicial] = useState(() => {
    const hoy = new Date()
    const mesActual = MESES[hoy.getMonth()]
    const anioActual = hoy.getFullYear()
    const hayMovimientosEsteMes = movimientos.some((m) => m.mes === mesActual && m.anio === anioActual)
    const reciente = hayMovimientosEsteMes ? null : movimientos[0]
    return { mes: reciente?.mes ?? mesActual, anio: String(reciente?.anio ?? anioActual) }
  })

  // Filtros y paginación viven en la URL: sobreviven a recargas.
  const [mes, cambiarMes] = usarParametroUrl('mes', periodoInicial.mes)
  const [anio, cambiarAnio] = usarParametroUrl('anio', periodoInicial.anio)
  const [paginaTexto, cambiarPagina] = usarParametroUrl('pag', '1')
  const pagina = Math.max(1, Number.parseInt(paginaTexto, 10) || 1)

  const [movimientoEnEdicion, setMovimientoEnEdicion] = useState(null)
  const [exportando, setExportando] = useState(false)

  const anios = useMemo(() => {
    const presentes = new Set(movimientos.map((m) => m.anio))
    presentes.add(new Date().getFullYear())
    return [...presentes].sort((a, b) => b - a)
  }, [movimientos])

  const filtrados = useMemo(
    () =>
      movimientos.filter(
        (m) => (mes === TODOS || m.mes === mes) && (anio === TODOS || String(m.anio) === anio),
      ),
    [movimientos, mes, anio],
  )
  const visibles = filtrados.slice(0, pagina * TAMANO_PAGINA)

  const alCambiarFiltro = (cambiar) => (valor) => {
    cambiar(valor)
    cambiarPagina('1')
  }

  async function exportar() {
    if (filtrados.length === 0) {
      mostrarAviso('No hay movimientos para exportar en este periodo.', 'error')
      return
    }
    const sufijo = [anio === TODOS ? 'todos' : anio, mes === TODOS ? null : mes.toLowerCase()]
      .filter(Boolean)
      .join('-')
    setExportando(true)
    try {
      await exportarCsv(filtrados, `movimientos-${sufijo}.csv`)
    } catch (error) {
      mostrarAviso(describirError(error, 'No se pudo exportar el archivo.'), 'error')
    } finally {
      setExportando(false)
    }
  }

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Movimientos</h1>
        <Boton variante="contorno" icono={IconoDescarga} cargando={exportando} onClick={exportar}>
          Exportar CSV
        </Boton>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <CampoSeleccion
          etiqueta="Mes"
          valor={mes}
          alCambiar={alCambiarFiltro(cambiarMes)}
          opciones={[TODOS, ...MESES]}
        />
        <CampoSeleccion
          etiqueta="Año"
          valor={anio}
          alCambiar={alCambiarFiltro(cambiarAnio)}
          opciones={[TODOS, ...anios.map(String)]}
        />
      </div>

      <p className="numero flex justify-between px-1 text-sm" aria-live="polite">
        <span className="font-semibold text-primario">
          + {formatearMoneda(sumarMontos(filtrados, TIPO_INGRESO))}
        </span>
        <span className="text-tinta-suave">{filtrados.length} mov.</span>
        <span className="font-semibold text-peligro-texto">
          − {formatearMoneda(sumarMontos(filtrados, TIPO_EGRESO))}
        </span>
      </p>

      {filtrados.length === 0 ? (
        <div className="rounded-tarjeta border border-dashed border-contorno">
          <EstadoVacio
            icono={IconoBandeja}
            titulo="Sin movimientos en este periodo"
            texto="Cambia el mes o el año, o registra un movimiento nuevo."
          >
            <Boton variante="tonal" icono={IconoMas} onClick={() => alNavegar('registrar')}>
              Registrar movimiento
            </Boton>
          </EstadoVacio>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-borde overflow-hidden rounded-tarjeta border border-borde bg-superficie">
            {visibles.map((movimiento) => (
              <FilaMovimiento
                key={movimiento.id}
                movimiento={movimiento}
                alTocar={() => setMovimientoEnEdicion(movimiento)}
              />
            ))}
          </ul>
          {visibles.length < filtrados.length && (
            <Boton
              variante="tonal"
              anchoCompleto
              onClick={() => cambiarPagina(String(pagina + 1))}
            >
              Ver más ({filtrados.length - visibles.length} restantes)
            </Boton>
          )}
        </>
      )}

      {movimientoEnEdicion && (
        <HojaInferior titulo="Editar movimiento" alCerrar={() => setMovimientoEnEdicion(null)}>
          <FormularioMovimiento
            valorInicial={movimientoEnEdicion}
            textoBoton="Guardar cambios"
            alEnviar={async (campos) => {
              await editarMovimiento(movimientoEnEdicion, campos)
              setMovimientoEnEdicion(null)
            }}
            alEliminar={async () => {
              await eliminarMovimiento(movimientoEnEdicion)
              setMovimientoEnEdicion(null)
            }}
          />
        </HojaInferior>
      )}
    </div>
  )
}

function FilaMovimiento({ movimiento, alTocar }) {
  const esIngreso = movimiento.tipo === TIPO_INGRESO
  return (
    <li>
      <button
        type="button"
        onClick={alTocar}
        className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150 ease-estandar hover:bg-fondo active:bg-fondo"
      >
        <span className="sr-only">Editar </span>
        <span
          className={`size-2.5 shrink-0 rounded-full ${esIngreso ? 'bg-primario' : 'bg-peligro'}`}
          aria-hidden
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{movimiento.concepto || movimiento.categoria}</span>
          <span className="block truncate text-xs text-tinta-suave">
            {movimiento.concepto ? `${movimiento.categoria} · ` : ''}
            {formatearFechaCorta(movimiento.fecha)}
          </span>
        </span>
        <span className={`numero shrink-0 font-bold ${esIngreso ? 'text-primario' : 'text-peligro-texto'}`}>
          {esIngreso ? '+' : '−'}
          {formatearMoneda(movimiento.monto)}
        </span>
      </button>
    </li>
  )
}
