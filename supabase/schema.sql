-- Sneaker Store schema. Run once in the Supabase SQL Editor. Money is in US cents.

create type user_role as enum ('customer', 'admin');
create type order_status as enum ('pending', 'paid', 'shipped', 'cancelled');

create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  role user_role not null default 'customer',
  locale text not null default 'en' check (locale in ('en', 'fr', 'ar')),
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description_en text not null default '',
  description_fr text,
  description_ar text,
  price_cents int not null check (price_cents > 0),
  discount_percent int not null default 0 check (discount_percent between 0 and 90),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table product_colors (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  name text not null,
  hex text not null check (hex ~ '^#[0-9a-fA-F]{6}$'),
  images text[] not null default '{}',
  unique (product_id, name)
);

create table variants (
  id uuid primary key default gen_random_uuid(),
  color_id uuid not null references product_colors (id) on delete cascade,
  size text not null check (size <> ''),  -- '42', 'M', 'One size'
  stock int not null default 0 check (stock >= 0),
  unique (color_id, size)
);

create table cart_items (
  user_id uuid not null default auth.uid() references profiles (id) on delete cascade,
  variant_id uuid not null references variants (id) on delete cascade,
  quantity int not null default 1 check (quantity between 1 and 10),
  primary key (user_id, variant_id)
);

create table favorites (
  user_id uuid not null default auth.uid() references profiles (id) on delete cascade,
  product_id uuid not null references products (id) on delete cascade,
  primary key (user_id, product_id)
);

create table coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code = upper(code)),
  percent_off int check (percent_off between 1 and 90),
  amount_off_cents int check (amount_off_cents > 0),
  expires_at timestamptz,
  max_uses int check (max_uses > 0),
  used_count int not null default 0,
  is_active boolean not null default true,
  check (num_nonnulls(percent_off, amount_off_cents) = 1)
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles (id) on delete cascade,
  status order_status not null default 'pending',
  subtotal_cents int not null,
  discount_cents int not null default 0,
  shipping_cents int not null default 0,
  total_cents int not null,
  coupon_code text,
  stripe_session_id text unique,
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders (id) on delete cascade,
  variant_id uuid references variants (id) on delete set null,
  product_name text not null,
  color_name text not null,
  size text not null,
  unit_price_cents int not null,
  quantity int not null check (quantity > 0)
);

create table events (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_fr text,
  title_ar text,
  image_url text,
  link text,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  is_active boolean not null default true
);

-- Helpers ---------------------------------------------------------------
create function is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create function handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'avatar_url');
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function handle_new_user();

-- Only the trigger runs this; nobody can call it through the API.
revoke execute on function handle_new_user() from public, anon, authenticated;

-- Privileges: start from nothing, then grant only what is needed ----------
revoke all on profiles, products, product_colors, variants, cart_items, favorites,
  coupons, orders, order_items, events from anon, authenticated;

grant usage on schema public to anon, authenticated, service_role;
grant select on products, product_colors, variants, events to anon, authenticated;
grant insert, update, delete on products, product_colors, variants, events to authenticated;
grant select, insert, update, delete on cart_items, favorites, coupons to authenticated;
grant select on profiles, orders, order_items to authenticated;
grant update (locale) on profiles to authenticated;   -- nobody can change their own role
grant update (status) on orders to authenticated;     -- admin only, enforced below
grant all on profiles, products, product_colors, variants, cart_items, favorites,
  coupons, orders, order_items, events to service_role;

-- Row Level Security ------------------------------------------------------
alter table profiles enable row level security;
alter table products enable row level security;
alter table product_colors enable row level security;
alter table variants enable row level security;
alter table cart_items enable row level security;
alter table favorites enable row level security;
alter table coupons enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table events enable row level security;

create policy "read own or admin" on profiles for select using (id = auth.uid() or is_admin());
create policy "update own" on profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "public read" on products for select using (is_published or is_admin());
create policy "admin write" on products for all using (is_admin()) with check (is_admin());

create policy "public read" on product_colors for select
  using (exists (select 1 from products p where p.id = product_id));
create policy "admin write" on product_colors for all using (is_admin()) with check (is_admin());

create policy "public read" on variants for select
  using (exists (select 1 from product_colors c where c.id = color_id));
create policy "admin write" on variants for all using (is_admin()) with check (is_admin());

create policy "public read" on events for select
  using ((is_active and starts_at <= now() and (ends_at is null or ends_at > now())) or is_admin());
create policy "admin write" on events for all using (is_admin()) with check (is_admin());

create policy "own cart" on cart_items for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own favorites" on favorites for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Coupons are hidden from customers; checkout validates them on the server.
create policy "admin only" on coupons for all using (is_admin()) with check (is_admin());

-- Orders are created only by the server (service role).
create policy "read own or admin" on orders for select using (user_id = auth.uid() or is_admin());
create policy "admin update" on orders for update using (is_admin()) with check (is_admin());
create policy "read own or admin" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id));

-- Product images -----------------------------------------------------------
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
create policy "admin manages product images" on storage.objects for all to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());
