// Saving and loading onboarding with Supabase.
// If Supabase isn't configured or can't be reached (for example, in the Claude preview),
// the flow still works in "practice mode" and simply doesn't save.
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { supabaseBrowser } from "@/lib/supabase/client";
import { emptyOnboarding, type Onboarding } from "@/lib/onboarding";
import type { Account } from "@/lib/accounts";

export type Sb = SupabaseClient;

export function getClient(): Sb | null {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  try { return supabaseBrowser(); } catch { return null; }
}

// Network problems (vs. real answers like "wrong password").
export function isOffline(e: unknown) {
  const msg = String((e as { message?: string })?.message ?? e).toLowerCase();
  const name = String((e as { name?: string })?.name ?? "");
  return name === "AuthRetryableFetchError" || msg.includes("fetch") || msg.includes("network") || msg.includes("load failed");
}

// Never store the password.
const toSaved = (o: Onboarding) => { const { password: _pw, ...rest } = o; void _pw; return rest; };

export async function loadMine(sb: Sb, user: User): Promise<{ o: Onboarding; step: number } | null> {
  const { data, error } = await sb.from("onboarding").select("step, data").eq("user_id", user.id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { o: { ...emptyOnboarding(), ...(data.data as Partial<Onboarding>), password: "" }, step: data.step ?? 0 };
}

export async function saveMine(sb: Sb, user: User, o: Onboarding, step: number) {
  const { error } = await sb.from("onboarding").upsert({
    user_id: user.id, step, data: toSaved(o), updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

export async function logEvent(sb: Sb, event: string, extra: { doc_id?: string; doc_version?: string; detail?: Record<string, unknown> } = {}) {
  const { error } = await sb.from("consent_log").insert({
    event, ...extra, user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
  });
  if (error) throw error;
}

// Plain-English versions of common sign-in errors.
export function friendlyAuthError(e: unknown): string {
  const msg = String((e as { message?: string })?.message ?? e);
  if (/already registered|already been registered|exists/i.test(msg)) return "An account with this email already exists. Log in instead.";
  if (/invalid login credentials/i.test(msg)) return "That email and password don't match.";
  if (/email not confirmed/i.test(msg)) return "Please confirm your email first. Check your inbox for the link.";
  if (/rate limit|too many/i.test(msg)) return "Too many tries. Please wait a few minutes and try again.";
  if (/password/i.test(msg)) return msg;
  return "Something went wrong. Please try again.";
}

// ---- Accounts (balance sheet) ----
export async function loadAccounts(sb: Sb): Promise<Account[]> {
  const { data, error } = await sb.from("accounts").select("id, section, type, details").order("created_at");
  if (error) throw error;
  return (data ?? []).map((r) => ({ id: r.id, section: r.section, type: r.type, d: r.details ?? {} }));
}
export async function saveAccount(sb: Sb, a: Account) {
  const { error } = await sb.from("accounts").upsert({ id: a.id, section: a.section, type: a.type, details: a.d, updated_at: new Date().toISOString() });
  if (error) throw error;
}
export async function deleteAccount(sb: Sb, id: string) {
  const { error } = await sb.from("accounts").delete().eq("id", id);
  if (error) throw error;
}
