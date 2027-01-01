import Boton from './Boton'
import Campo from './Campo'
import Fichas from './Fichas'
import SelectorSegmentado from './SelectorSegmentado'
import { usarFormularioMovimiento } from '../context/usarFormularioMovimiento'
import { TIPO_EGRESO, TIPO_INGRESO } from '../constantes'
import { usarIdioma } from '../i18n/ContextoIdioma'
import { formatearMoneda } from '../utils/formato'

const NINGUNA_DEUDA = 'Ninguna'
const CONCEPTOS_VISIBLES = 5

function Grupo({ id, titulo, children }) {
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-2 text-sm font-medium text-tinta-suave">
        {titulo}
      </p>
      {children}
    </div>
  )
}

/**
 * Formulario único para registrar y para editar.
 *  - valorInicial: movimiento existente (modo edición) o undefined (modo registro)
 *  - alEnviar(campos): guarda; si lanza error, se muestra en un aviso
 *  - alEliminar(): solo en edición
 * Un solo botón primario ("Guardar"); eliminar pide confirmación y ocupa su lugar.
 */
export default function FormularioMovimiento({
  valorInicial,
  alEnviar,
  textoBoton,
  alEliminar,
  reiniciarAlGuardar = false,
  accionFija = false,
}) {
  const { t, etiquetaDato } = usarIdioma()
  const opcionesTipo = [
    { valor: TIPO_INGRESO, etiqueta: t('registrar.ingreso') },
    { valor: TIPO_EGRESO, etiqueta: t('registrar.egreso'), color: 'peligro' },
  ]
  const f = usarFormularioMovimiento({ valorInicial, alEnviar, alEliminar, reiniciarAlGuardar })
  const tonoTipo = f.tipo === TIPO_EGRESO ? 'peligro' : 'primario'

  return (
    <form onSubmit={f.enviar} noValidate className="space-y-5">
      <SelectorSegmentado
        opciones={opcionesTipo}
        valor={f.tipo}
        alCambiar={f.cambiarTipo}
        etiquetaAccesible={t('registrar.tipo')}
      />

      <Grupo id="titulo-categoria" titulo={f.tipo === TIPO_INGRESO ? t('registrar.origen') : t('registrar.categoria')}>
        <Fichas
          opciones={f.categorias}
          valor={f.categoria}
          alCambiar={(c) => f.cambiarCategoria(c)}
          etiquetaAccesible={t('registrar.categoria')}
          tono={tonoTipo}
          etiquetar={etiquetaDato}
        />
      </Grupo>

      {f.conceptos.length > 0 && (
        <div
          role="group"
          aria-labelledby="titulo-concepto"
          ref={f.refConcepto}
          tabIndex={-1}
          className="scroll-mt-4 outline-none"
        >
          <p id="titulo-concepto" className="mb-2 text-sm font-medium text-tinta-suave">
            {t('registrar.concepto')}
          </p>
          <Fichas
            opciones={f.conceptos}
            valor={f.concepto}
            alCambiar={f.cambiarConcepto}
            etiquetaAccesible={t('registrar.concepto')}
            tono={tonoTipo}
            etiquetar={etiquetaDato}
            limite={CONCEPTOS_VISIBLES}
          />
          {f.errores.concepto && (
            <p role="alert" className="mt-1 text-sm text-peligro-texto">
              {f.errores.concepto}
            </p>
          )}
        </div>
      )}

      {f.esDeuda && f.deudas.length > 0 && (
        <Grupo id="titulo-deuda" titulo={t('registrar.abonar_a')}>
          <Fichas
            opciones={[...f.deudas.map((d) => d.nombre), NINGUNA_DEUDA]}
            valor={f.deudaElegida?.nombre ?? NINGUNA_DEUDA}
            alCambiar={(nombre) => f.setDeudaId(f.deudas.find((d) => d.nombre === nombre)?.id ?? null)}
            etiquetaAccesible={t('registrar.deuda_aria')}
            tono="peligro"
            etiquetar={etiquetaDato}
          />
          {f.deudaElegida && (
            <p className="mt-1 text-xs text-tinta-suave">
              {t('registrar.pendiente', formatearMoneda(f.deudaElegida.saldo_pendiente))}
            </p>
          )}
        </Grupo>
      )}

      {/* La fecha va antes del monto: así "Guardar" queda justo debajo del campo que abre el teclado. */}
      <Campo
        etiqueta={t('registrar.fecha')}
        type="date"
        valor={f.fecha}
        alCambiar={f.setFecha}
        alSalir={() => f.marcarTocado('fecha')}
        error={f.errores.fecha}
        refCampo={f.refFecha}
        claseEntrada="appearance-none"
      />

      <Campo
        etiqueta={t('registrar.monto')}
        prefijo="$"
        tamano="grande"
        inputMode="decimal"
        enterKeyHint="done"
        autoComplete="off"
        placeholder="0.00"
        valor={f.monto}
        alCambiar={f.setMonto}
        alSalir={() => f.marcarTocado('monto')}
        error={f.errores.monto}
        refCampo={f.refMonto}
        claseEntrada={`numero ${f.tipo === TIPO_EGRESO ? 'text-peligro-texto' : 'text-primario'}`}
      />

      {f.confirmandoEliminar ? (
        <div role="alertdialog" aria-labelledby="titulo-confirmar" className="space-y-3 rounded-tarjeta bg-peligro-suave p-4">
          <p id="titulo-confirmar" className="text-sm font-medium text-peligro-texto">
            {t('registrar.confirmar_eliminar')}
          </p>
          <div className="flex gap-2">
            <Boton
              variante="contorno"
              className="flex-1 bg-superficie"
              onClick={() => f.setConfirmandoEliminar(false)}
              autoFocus
            >
              {t('comun.cancelar')}
            </Boton>
            <Boton
              variante="destructivo-solido"
              className="flex-1"
              cargando={f.guardando}
              onClick={f.eliminar}
            >
              {t('registrar.si_eliminar')}
            </Boton>
          </div>
        </div>
      ) : (
        <>
          {/* Con accionFija, "Guardar" se queda visible encima de la barra inferior mientras se llena el formulario. */}
          <div className={accionFija ? 'sticky z-10 -mx-4 bg-fondo px-4 py-3 sobre-navegacion' : ''}>
            <Boton tipo="submit" anchoCompleto cargando={f.guardando}>
              {f.guardando ? t('comun.guardando') : textoBoton}
            </Boton>
          </div>
          {alEliminar && (
            <Boton variante="destructivo" anchoCompleto onClick={() => f.setConfirmandoEliminar(true)}>
              {t('registrar.eliminar')}
            </Boton>
          )}
        </>
      )}
    </form>
  )
}
