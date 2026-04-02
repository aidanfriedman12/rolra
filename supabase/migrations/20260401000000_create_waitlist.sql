create table if not exists public.waitlist (
  id              uuid        primary key default gen_random_uuid(),
  email           text        not null unique,
  referral_source text,
  referral_token  text        not null unique,
  created_at      timestamptz not null default now()
);

-- Row Level Security
alter table public.waitlist enable row level security;

-- The app uses the anon key, so we need an explicit INSERT policy.
-- No SELECT/UPDATE/DELETE is needed from the client.
create policy "allow_public_insert" on public.waitlist
  for insert to anon with check (true);
