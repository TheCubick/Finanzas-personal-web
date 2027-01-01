import { traducir } from '../i18n/idioma'

/** Error cuyo mensaje ya está redactado para la persona usuaria y se muestra tal cual. */
export class ErrorDeUsuario extends Error {}

/**
 * Convierte cualquier error técnico en un mensaje claro y accionable:
 * qué ocurrió + cómo resolverlo, sin culpar a la persona.
 */
export function describirError(error, alternativa = traducir('error.generico')) {
  if (error instanceof ErrorDeUsuario) return error.message
  const mensaje = String(error?.message ?? '')

  if (/failed to fetch|networkerror|load failed|network request failed/i.test(mensaje)) {
    return traducir('error.sin_conexion')
  }
  if (/could not find the table|schema cache|does not exist/i.test(mensaje)) {
    return traducir('error.sin_tablas')
  }
  if (/jwt|api key|apikey/i.test(mensaje)) {
    return traducir('error.llave')
  }
  if (/duplicate key|already exists/i.test(mensaje)) {
    return traducir('error.duplicado')
  }
  console.error(error)
  return alternativa
}
