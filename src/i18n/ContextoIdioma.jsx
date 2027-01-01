import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  detectarIdiomaInicial,
  etiquetaDato,
  fijarIdiomaActivo,
  guardarIdioma,
  traducir,
} from './idioma'

const Contexto = createContext(null)

/**
 * Idioma de la interfaz. Los componentes lo leen con `usarIdioma()`: al cambiar de idioma
 * se vuelven a dibujar solos. `t` traduce textos y `etiquetaDato` los nombres guardados en los datos.
 */
export const usarIdioma = () => useContext(Contexto)

export function ProveedorIdioma({ children }) {
  const [idioma, setIdioma] = useState(detectarIdiomaInicial)

  // Se fija antes de dibujar a los hijos para que las utilidades sin React usen el mismo idioma.
  fijarIdiomaActivo(idioma)

  useEffect(() => {
    document.documentElement.lang = idioma
  }, [idioma])

  const cambiarIdioma = useCallback((nuevo) => {
    guardarIdioma(nuevo)
    setIdioma(nuevo)
  }, [])

  const valor = useMemo(
    () => ({ idioma, cambiarIdioma, t: traducir, etiquetaDato }),
    [idioma, cambiarIdioma],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}
