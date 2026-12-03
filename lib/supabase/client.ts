// Supabase connection for the browser (client components).
// Uses the publishable key, which is safe in browser code. Access to data is controlled
// by row-level security rules in the database, never by hiding this key.
import { createBrowserClient } from "@supabase/ssr";

export function supabaseBrowser() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
