import { useCallback, useEffect, useState } from 'react'

/**
 * Estado guardado en la URL (?nombre=valor): filtros, pestaña y paginación sobreviven a
 * recargas y pueden compartirse. Si el valor coincide con el predeterminado se quita
 * de la URL para mantenerla limpia. Usa replaceState: no llena el historial.
 */
export function usarParametroUrl(nombre, valorPorDefecto) {
  const leer = useCallback(
    () => new URLSearchParams(window.location.search).get(nombre) ?? valorPorDefecto,
    [nombre, valorPorDefecto],
  )
  const [valor, setValor] = useState(leer)

  useEffect(() => {
    const alNavegar = () => setValor(leer())
    window.addEventListener('popstate', alNavegar)
    return () => window.removeEventListener('popstate', alNavegar)
  }, [leer])

  const cambiar = useCallback(
    (nuevoValor) => {
      const parametros = new URLSearchParams(window.location.search)
      if (nuevoValor === valorPorDefecto) parametros.delete(nombre)
      else parametros.set(nombre, nuevoValor)
      const consulta = parametros.toString()
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${consulta ? `?${consulta}` : ''}${window.location.hash}`,
      )
      setValor(nuevoValor)
    },
    [nombre, valorPorDefecto],
  )

  return [valor, cambiar]
}
