-- Sneh Manav Seva Charitable Trust — database tables
-- Supabase Dashboard > SQL Editor > New query > paste this full file > Run

create table if not exists public.site_state (
  id int primary key,
  data jsonb not null default '{}'::jsonb
);

create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  name text not null,
  mobile text not null,
  email text default '',
  city text default '',
  interest text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.otp_requests (
  id bigint generated always as identity primary key,
  mobile text not null,
  code text not null,
  created_at timestamptz not null default now()
);

insert into public.site_state (id, data) values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- The website server uses the Supabase service key, so keep RLS on
-- and do not create public policies. Data stays private.
alter table public.site_state enable row level security;
alter table public.submissions enable row level security;
alter table public.otp_requests enable row level security;
