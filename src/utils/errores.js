/** Error cuyo mensaje ya está redactado para la persona usuaria y se muestra tal cual. */
export class ErrorDeUsuario extends Error {}

/**
 * Convierte cualquier error técnico en un mensaje claro y accionable:
 * qué ocurrió + cómo resolverlo, sin culpar a la persona.
 */
export function describirError(error, alternativa = 'Algo salió mal. Inténtalo de nuevo.') {
  if (error instanceof ErrorDeUsuario) return error.message
  const mensaje = String(error?.message ?? '')

  if (/failed to fetch|networkerror|load failed|network request failed/i.test(mensaje)) {
    return 'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.'
  }
  if (/could not find the table|schema cache|does not exist/i.test(mensaje)) {
    return 'Faltan las tablas en Supabase. Ejecuta supabase/schema.sql en el SQL Editor y vuelve a intentar.'
  }
  if (/jwt|api key|apikey/i.test(mensaje)) {
    return 'La llave de Supabase no es válida. Revisa VITE_SUPABASE_ANON_KEY en Vercel y vuelve a desplegar.'
  }
  if (/duplicate key|already exists/i.test(mensaje)) {
    return 'Ese registro ya existe.'
  }
  console.error(error)
  return alternativa
}
