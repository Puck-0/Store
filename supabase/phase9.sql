-- Phase 9: brands (logo registry). A brand's name must equal the "category" written on its products.
-- Run this once in the Supabase SQL editor. Safe to run twice.
create table if not exists brands (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  logo_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create unique index if not exists brands_name_key on brands (lower(name));

alter table brands enable row level security;
drop policy if exists "public read" on brands;
drop policy if exists "admin write" on brands;
create policy "public read" on brands for select using (true);
create policy "admin write" on brands for all using (is_admin()) with check (is_admin());

-- Well-known sneaker brands, without logos: upload each logo from Admin > Brands.
insert into brands (name, sort_order) values
  ('Nike', 1), ('Adidas', 2), ('Puma', 3), ('New Balance', 4), ('Reebok', 5), ('Asics', 6)
on conflict do nothing;
