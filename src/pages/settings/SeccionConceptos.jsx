import { useMemo, useState } from 'react'
import Acordeon from '../../components/Acordeon'
import Boton from '../../components/Boton'
import Campo from '../../components/Campo'
import CampoSeleccion from '../../components/CampoSeleccion'
import { IconoCerrar, IconoMas } from '../../components/Iconos'
import SelectorSegmentado from '../../components/SelectorSegmentado'
import { usarFinanzas } from '../../context/ContextoFinanzas'
import { CATEGORIA_FIJOS, ORDEN_CATEGORIAS_EGRESO, TIPO_EGRESO, TIPO_INGRESO } from '../../constantes'
import { describirError } from '../../utils/errores'
import { interpretarMonto } from '../../utils/formato'

const OPCIONES_TIPO = [
  { valor: TIPO_EGRESO, etiqueta: 'Egresos', color: 'peligro' },
  { valor: TIPO_INGRESO, etiqueta: 'Ingresos' },
]

export default function SeccionConceptos() {
  const { catalogos, agregarConcepto, quitarConcepto, mostrarAviso } = usarFinanzas()
  const [tipo, setTipo] = useState(TIPO_EGRESO)
  const [categoria, setCategoria] = useState('Variables')
  const [concepto, setConcepto] = useState('')
  const [monto, setMonto] = useState('')
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  const categorias = useMemo(() => {
    const unicas = [...new Set(catalogos.filter((c) => c.tipo === tipo).map((c) => c.categoria))]
    if (tipo === TIPO_EGRESO) {
      const posicion = (c) => {
        const i = ORDEN_CATEGORIAS_EGRESO.indexOf(c)
        return i < 0 ? 99 : i
      }
      unicas.sort((a, b) => posicion(a) - posicion(b))
    }
    return unicas
  }, [catalogos, tipo])

  const categoriaEfectiva = categorias.includes(categoria) ? categoria : (categorias[0] ?? '')
  const existentes = catalogos.filter(
    (c) => c.tipo === tipo && c.categoria === categoriaEfectiva && c.concepto !== '',
  )
  const pideMonto = tipo === TIPO_EGRESO && categoriaEfectiva === CATEGORIA_FIJOS

  function validar() {
    const nuevos = {}
    if (concepto.trim() === '') nuevos.concepto = 'Escribe el nombre del concepto.'
    if (pideMonto && monto.trim() !== '') {
      const numero = interpretarMonto(monto)
      if (!Number.isFinite(numero) || numero < 0) nuevos.monto = 'Escribe un monto válido, por ejemplo 150.50.'
    }
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  async function agregar(evento) {
    evento.preventDefault()
    if (guardando || !validar()) return
    const nombre = concepto.trim()
    const numero = interpretarMonto(monto)
    setGuardando(true)
    try {
      await agregarConcepto({
        tipo,
        categoria: categoriaEfectiva,
        concepto: nombre,
        monto: pideMonto && Number.isFinite(numero) ? numero : 0,
      })
      mostrarAviso(`"${nombre}" agregado`)
      setConcepto('')
      setMonto('')
    } catch (error) {
      mostrarAviso(describirError(error, 'No se pudo agregar el concepto.'), 'error')
    } finally {
      setGuardando(false)
    }
  }

  async function quitar(elemento) {
    try {
      const { fijo } = await quitarConcepto(elemento.id)
      mostrarAviso(`"${elemento.concepto}" quitado`, 'exito', {
        etiqueta: 'Deshacer',
        alHacer: () =>
          agregarConcepto({
            tipo: elemento.tipo,
            categoria: elemento.categoria,
            concepto: elemento.concepto,
            monto: fijo?.monto,
            activo: fijo?.activo,
          }).catch((error) =>
            mostrarAviso(describirError(error, 'No se pudo deshacer.'), 'error'),
          ),
      })
    } catch (error) {
      mostrarAviso(describirError(error, 'No se pudo quitar el concepto.'), 'error')
    }
  }

  return (
    <Acordeon titulo="Conceptos">
      <form onSubmit={agregar} noValidate className="space-y-3">
        <SelectorSegmentado
          opciones={OPCIONES_TIPO}
          valor={tipo}
          alCambiar={setTipo}
          etiquetaAccesible="Tipo de movimiento"
        />
        <CampoSeleccion
          etiqueta="Categoría"
          valor={categoriaEfectiva}
          alCambiar={setCategoria}
          opciones={categorias}
        />
        <div className="grid grid-cols-3 items-start gap-3">
          <Campo
            className={pideMonto ? 'col-span-2' : 'col-span-3'}
            etiqueta="Nuevo concepto"
            placeholder="Ej. Gimnasio"
            autoComplete="off"
            valor={concepto}
            alCambiar={setConcepto}
            error={errores.concepto}
          />
          {pideMonto && (
            <Campo
              etiqueta="Monto/mes"
              prefijo="$"
              inputMode="decimal"
              autoComplete="off"
              valor={monto}
              alCambiar={setMonto}
              error={errores.monto}
            />
          )}
        </div>
        <Boton tipo="submit" variante="tonal" icono={IconoMas} anchoCompleto cargando={guardando}>
          Agregar concepto
        </Boton>
      </form>

      {existentes.length > 0 && (
        <ul
          aria-label={`Conceptos de ${categoriaEfectiva}`}
          className="divide-y divide-borde rounded-campo border border-borde"
        >
          {existentes.map((c) => (
            <li key={c.id} className="flex min-h-12 items-center justify-between gap-2 pl-3 text-sm">
              <span className="min-w-0 truncate">{c.concepto}</span>
              <button
                type="button"
                aria-label={`Quitar ${c.concepto}`}
                onClick={() => quitar(c)}
                className="flex size-12 shrink-0 items-center justify-center rounded-full text-tinta-suave hover:bg-peligro-suave hover:text-peligro-texto active:bg-peligro-suave"
              >
                <IconoCerrar width={20} height={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Acordeon>
  )
}
