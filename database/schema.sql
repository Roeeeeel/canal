-- C.A.N.A.L. database (Supabase / Postgres). Run once in the Supabase SQL Editor.
create table if not exists public.readings (
  id        bigint generated always as identity primary key,
  device_id text not null default 'CANAL-001',
  ts        timestamptz not null default now(),
  water_cm  numeric(6,1),
  weight_kg numeric(6,3),
  upper     boolean,
  lower     boolean,
  source    text default 'mqtt'
);
create index if not exists readings_device_ts on public.readings (device_id, ts desc);

-- Row Level Security: the website (publishable/anon key) may only READ. Inserts come from the bridge using the secret key.
alter table public.readings enable row level security;
drop policy if exists "public read readings" on public.readings;
create policy "public read readings" on public.readings for select to anon using (true);

-- Averages per time bucket, so long ranges stay small and fast.
create or replace function public.readings_bucketed(p_device text, p_from timestamptz, p_bucket interval)
returns table (bucket timestamptz, water_cm numeric, weight_kg numeric, upper_any boolean, lower_any boolean, n bigint)
language sql stable as $$
  select date_bin(p_bucket, ts, timestamptz '2000-01-01'),
         round(avg(water_cm), 1), round(avg(weight_kg), 3), bool_or(upper), bool_or(lower), count(*)
  from public.readings
  where device_id = p_device and ts >= p_from
  group by 1 order by 1
$$;

-- Optional cleanup of old rows (run manually when needed):
-- delete from public.readings where ts < now() - interval '90 days';
