import { formatearFechaExcel } from './formato'

const ENCABEZADOS = ['Fecha', 'Mes', 'Tipo', 'Categoria', 'Conceptos', 'Monto', 'Año']

const escaparCelda = (valor) => {
  const texto = String(valor ?? '')
  return /[",\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto
}

/** CSV con las mismas columnas que el Excel: Fecha, Mes, Tipo, Categoria, Conceptos, Monto, Año. */
export function crearContenidoCsv(movimientos) {
  const filas = movimientos.map((m) => [
    formatearFechaExcel(m.fecha),
    m.mes,
    m.tipo,
    m.categoria,
    m.concepto,
    Number(m.monto),
    m.anio,
  ])
  return [ENCABEZADOS, ...filas].map((fila) => fila.map(escaparCelda).join(',')).join('\r\n') + '\r\n'
}

/** Descarga (o comparte, en iPhone) un CSV UTF-8 con BOM para que Excel respete los acentos. */
export async function exportarCsv(movimientos, nombreArchivo = 'movimientos.csv') {
  const contenido = '\uFEFF' + crearContenidoCsv(movimientos)
  const archivo = new File([contenido], nombreArchivo, { type: 'text/csv;charset=utf-8' })

  // iPhone (incluida la app en pantalla de inicio): la hoja de compartir permite "Guardar en Archivos".
  if (navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: nombreArchivo })
      return
    } catch (error) {
      if (error?.name === 'AbortError') return
    }
  }

  const direccion = URL.createObjectURL(archivo)
  const enlace = document.createElement('a')
  enlace.href = direccion
  enlace.download = nombreArchivo
  document.body.appendChild(enlace)
  enlace.click()
  enlace.remove()
  setTimeout(() => URL.revokeObjectURL(direccion), 1000)
}
