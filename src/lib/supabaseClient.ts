import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let browserClient: SupabaseClient | null = null;

if (isSupabaseConfigured) {
  browserClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      // The callback page performs exactly one exchange and passes the
      // provider-specific PKCE flow id explicitly. Automatic URL detection
      // would run a second, unsynchronised exchange with whichever verifier
      // happened to be latest, which breaks concurrent attempts.
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  });
}

export const supabase = browserClient;
