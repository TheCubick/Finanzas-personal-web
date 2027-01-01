import { createClient } from '@supabase/supabase-js'

const direccionSupabase = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const llaveSupabase = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()

/** true solo si las dos variables existen y no son el texto de ejemplo de .env.example */
export const supabaseConfigurado =
  /^https?:\/\/.+/.test(direccionSupabase) &&
  !direccionSupabase.includes('TU-PROYECTO') &&
  llaveSupabase.length > 20 &&
  llaveSupabase !== 'tu-llave-anon-publica'

export const clienteSupabase = supabaseConfigurado
  ? createClient(direccionSupabase, llaveSupabase, { auth: { persistSession: false } })
  : null
