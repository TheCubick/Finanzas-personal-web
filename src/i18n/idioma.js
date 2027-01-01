import { datosVisibles, diccionarios } from './diccionarios'

export const IDIOMAS = ['es', 'en']

const LLAVE_IDIOMA = 'ahorrita-idioma'
const LOCALES = { es: 'es-MX', en: 'en-US' }

/** El idioma guardado; si no hay, el del dispositivo (español si empieza por "es", si no inglés). */
export function detectarIdiomaInicial() {
  try {
    const guardado = localStorage.getItem(LLAVE_IDIOMA)
    if (IDIOMAS.includes(guardado)) return guardado
  } catch {
    /* sin almacenamiento: se usa el idioma del dispositivo */
  }
  const preferido = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase()
  return preferido.startsWith('es') ? 'es' : 'en'
}

export function guardarIdioma(idioma) {
  try {
    localStorage.setItem(LLAVE_IDIOMA, idioma)
  } catch {
    /* si no se puede guardar, el cambio vale solo para esta sesión */
  }
}

// Idioma en uso para código que no es un componente (formatos, errores, avisos).
// Lo fija ProveedorIdioma antes de pintar, así todo coincide con lo que se ve.
let idiomaActivo = detectarIdiomaInicial()

export const obtenerIdiomaActivo = () => idiomaActivo
export const fijarIdiomaActivo = (idioma) => {
  idiomaActivo = idioma
}
export const obtenerLocale = () => LOCALES[idiomaActivo]

/** Texto de la interfaz. Si el valor es una función, recibe `dato`. */
export function traducir(clave, dato) {
  const valor = diccionarios[idiomaActivo]?.[clave] ?? diccionarios.es[clave]
  if (valor === undefined) return clave
  return typeof valor === 'function' ? valor(dato) : valor
}

/** Cómo se muestra un nombre guardado en los datos ("Egresos", "Junio", "Comida"…) en el idioma activo. */
export const etiquetaDato = (valor) => datosVisibles[idiomaActivo]?.[valor] ?? valor
