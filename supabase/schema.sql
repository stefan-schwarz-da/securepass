-- SecurePass — Datenbankschema für Supabase
-- Im Supabase SQL-Editor ausführen (oder via CLI-Migration).

create table if not exists public.secrets (
  id          uuid primary key,
  content     text,                 -- TODO: später clientseitiges Chiffrat (E2E)
  expires_at  timestamptz,
  viewed_at   timestamptz,
  created_at  timestamptz not null default now()
);

create table if not exists public.audit_log (
  id          bigint generated always as identity primary key,
  secret_id   uuid not null,
  event       text not null,        -- created | viewed | expired
  at          timestamptz not null default now()
);

create index if not exists audit_log_at_idx on public.audit_log (at desc);

-- Zugriff erfolgt ausschließlich serverseitig über den Service-Role-Key,
-- daher RLS aktivieren und keine öffentlichen Policies anlegen.
alter table public.secrets enable row level security;
alter table public.audit_log enable row level security;
