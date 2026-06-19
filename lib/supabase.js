import { createClient } from "@supabase/supabase-js";

// Server-seitiger Supabase-Client mit Service-Role-Key.
// Gibt null zurück, wenn keine Zugangsdaten gesetzt sind -> Fallback auf In-Memory-Store.
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

export const supabaseConfigured = () =>
  Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
