-- Arc Planning database setup. Paste into Supabase → SQL Editor → Run.
-- Safe to run more than once.
-- Privacy: row-level security means each signed-in client can only ever see their own rows.

-- 1) Onboarding answers: one row per client, saved as they go.
create table if not exists public.onboarding (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  step       int not null default 0,
  data       jsonb not null default '{}'::jsonb,   -- never contains passwords or SSNs
  updated_at timestamptz not null default now()
);
alter table public.onboarding enable row level security;

drop policy if exists "read own onboarding"   on public.onboarding;
drop policy if exists "create own onboarding" on public.onboarding;
drop policy if exists "update own onboarding" on public.onboarding;
create policy "read own onboarding"   on public.onboarding for select to authenticated using (auth.uid() = user_id);
create policy "create own onboarding" on public.onboarding for insert to authenticated with check (auth.uid() = user_id);
create policy "update own onboarding" on public.onboarding for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.onboarding to authenticated;

-- 2) Consent and document record: append-only (clients can add entries, never change or delete them).
create table if not exists public.consent_log (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  event       text not null,          -- e.g. e_delivery_consent, document_opened, disclosures_acknowledged, agreement_signed
  doc_id      text,
  doc_version text,
  detail      jsonb,
  user_agent  text,
  created_at  timestamptz not null default now()
);
alter table public.consent_log enable row level security;

drop policy if exists "read own consent log" on public.consent_log;
drop policy if exists "add own consent log"  on public.consent_log;
create policy "read own consent log" on public.consent_log for select to authenticated using (auth.uid() = user_id);
create policy "add own consent log"  on public.consent_log for insert to authenticated with check (auth.uid() = user_id);
grant select, insert on public.consent_log to authenticated;

-- 3) Accounts (the balance sheet): one row per account. Clients manage their own; the planner view comes later.
create table if not exists public.accounts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  section    text not null,     -- bank, ret, inv, ann, life, re, debt
  type       text not null,
  details    jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.accounts enable row level security;
drop policy if exists "manage own accounts" on public.accounts;
create policy "manage own accounts" on public.accounts for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.accounts to authenticated;
