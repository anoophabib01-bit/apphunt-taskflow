// Client-side Supabase client — use in 'use client' components
// Import this file directly, NOT through @/lib/supabase
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let browserClient: SupabaseClient | null = null

function getClient(): SupabaseClient {
  if (!browserClient) {
    browserClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      }
    )
  }
  return browserClient
}

export function getSupabaseBrowser(): SupabaseClient {
  return getClient()
}

// Singleton export for backward compatibility
export const supabase = getClient()
