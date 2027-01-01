import { etiquetaDato, traducir } from '../i18n/idioma'
import { formatearFechaCsv } from './formato'

const escaparCelda = (valor) => {
  const texto = String(valor ?? '')
  return /[",\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto
}

/** CSV con las columnas Fecha, Mes, Tipo, Categoría, Concepto, Monto y Año, en el idioma activo. */
export function crearContenidoCsv(movimientos) {
  const filas = movimientos.map((m) => [
    formatearFechaCsv(m.fecha),
    etiquetaDato(m.mes),
    etiquetaDato(m.tipo),
    etiquetaDato(m.categoria),
    etiquetaDato(m.concepto),
    Number(m.monto),
    m.anio,
  ])
  return [traducir('csv.encabezados'), ...filas].map((fila) => fila.map(escaparCelda).join(',')).join('\r\n') + '\r\n'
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
