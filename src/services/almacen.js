import { supabaseConfigurado } from './clienteSupabase'
import { almacenSupabase } from './almacenSupabase'
import { almacenLocal } from './almacenLocal'

/**
 * Con llaves de Supabase -> base de datos real.
 * Sin llaves -> modo local seguro (localStorage con datos de ejemplo).
 */
export const almacen = supabaseConfigurado ? almacenSupabase : almacenLocal
