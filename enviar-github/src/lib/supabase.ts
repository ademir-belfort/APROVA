import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** null quando as variáveis não estão configuradas: o app roda em modo local */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null

export const modoLocal = supabase === null
