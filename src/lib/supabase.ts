// Central re-export file
// Client components: import from './supabase-browser'
// Server code: import from './supabase-server'

export { supabase, getSupabaseBrowser } from './supabase-browser'
export { getSupabaseServer, getSupabaseServer as getSupabase } from './supabase-server'
