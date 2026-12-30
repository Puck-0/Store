-- Phase 13: member levels (an automatic discount at checkout) and the Champion's friend code.
-- Run in the Supabase SQL Editor BEFORE deploying the matching code. Safe to run more than once.
-- Everything here is callable ONLY by the server (service_role), like the checkout functions of phase 5.
--
-- How it works
--   * The more finished orders a customer has, the higher their level: Rookie, Runner, Sprinter, Champion.
--     Each level has a small automatic discount (table member_tiers: edit the numbers there).
--   * At checkout the customer gets the BETTER of the level discount and a coupon. They never stack.
--   * A Champion gets a personal "friend code". A friend's FIRST order with it gets friend_percent off.
--     Every reward_every friends who buy earn the Champion a one-use reward code worth reward_percent
--     (the numbers are constants at the top of claim_member_rewards()).

begin;

-- 1. Levels ---------------------------------------------------------------------------------------------------------
create table if not exists member_tiers (
  level int primary key check (level >= 0),
  name text not null,                                    -- rookie | runner | sprinter | champion (words live in the app)
  min_orders int not null check (min_orders >= 0),       -- finished orders needed to reach this level
  percent int not null check (percent between 0 and 50)  -- automatic discount at checkout
);
insert into member_tiers (level, name, min_orders, percent) values
  (0, 'rookie', 0, 0),
  (1, 'runner', 1, 3),
  (2, 'sprinter', 3, 5),
  (3, 'champion', 5, 8)
on conflict (level) do nothing;                          -- a value you changed is kept
alter table member_tiers enable row level security;      -- no policies: nobody but the server
revoke all on member_tiers from anon, authenticated;
grant all on member_tiers to service_role;

-- 2. Personal coupons: a friend code (kind share) and its rewards (kind reward) belong to one customer ---------------
alter table coupons add column if not exists owner_id uuid references profiles (id) on delete cascade;
alter table coupons add column if not exists kind text;
alter table coupons add column if not exists milestone int;
do $$ begin
  alter table public.coupons add constraint coupons_owner_kind
    check ((owner_id is null) = (kind is null) and (kind is null or kind in ('share', 'reward')));
exception when duplicate_object then null; end $$;
create unique index if not exists coupons_one_share on coupons (owner_id) where kind = 'share';
create unique index if not exists coupons_one_reward on coupons (owner_id, milestone) where kind = 'reward';

-- 3. The level of a customer: finished orders (paid or shipped) decide ------------------------------------------------
create or replace function member_discount(p_user uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  with n as (select count(*)::int as c from public.orders where user_id = p_user and status in ('paid', 'shipped'))
  select jsonb_build_object('orders', n.c, 'level', t.level, 'name', t.name, 'percent', t.percent)
  from n, lateral (select * from public.member_tiers where min_orders <= n.c order by level desc limit 1) t
$$;

-- 4. Coupons: personal ones work only for the right person ------------------------------------------------------------
create or replace function coupon_discount(
  p_code text, p_amount int, p_user uuid,
  out o_code text, out o_discount int, out o_percent int, out o_amount int, out o_error text
) language plpgsql security definer set search_path = '' as $$
declare c public.coupons%rowtype;
begin
  if p_code is null or btrim(p_code) = '' then return; end if;
  select * into c from public.coupons where code = upper(btrim(p_code));
  if not found or not c.is_active then o_error := 'invalid'; return; end if;
  if c.kind = 'reward' and c.owner_id <> p_user then o_error := 'invalid'; return; end if;
  if c.kind = 'share' then
    if c.owner_id = p_user then o_error := 'own_code'; return; end if;
    if exists (select 1 from public.orders where user_id = p_user and status in ('paid', 'shipped')) then
      o_error := 'new_only'; return;                     -- a friend code is for a first order only
    end if;
  end if;
  if c.expires_at is not null and c.expires_at <= now() then o_error := 'expired'; return; end if;
  if c.max_uses is not null and c.used_count >= c.max_uses then o_error := 'used_up'; return; end if;
  o_code := c.code;
  o_percent := c.percent_off;
  o_amount := c.amount_off_cents;
  o_discount := least(p_amount, case when c.percent_off is not null
    then round(p_amount * c.percent_off / 100.0)::int else c.amount_off_cents end);
end $$;

-- 5. The quote: the better of the level discount and the coupon -------------------------------------------------------
create or replace function quote_cart(p_user uuid, p_code text, p_ship_cents int, p_free_from_cents int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  lines jsonb; sub int; cnt int; bad int; d record; ship int;
  m jsonb; m_percent int; m_disc int; c_disc int; disc int; applied text;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
           'variant_id', v.id, 'product_name', p.name, 'color_name', c.name, 'size', v.size,
           'unit_price_cents', round(p.price_cents * (100 - p.discount_percent) / 100.0)::int,
           'quantity', ci.quantity) order by p.name, c.name, v.size), '[]'::jsonb),
         coalesce(sum(round(p.price_cents * (100 - p.discount_percent) / 100.0)::int * ci.quantity), 0)::int,
         count(*),
         count(*) filter (where not p.is_published or v.stock < ci.quantity)
    into lines, sub, cnt, bad
  from public.cart_items ci
  join public.variants v on v.id = ci.variant_id
  join public.product_colors c on c.id = v.color_id
  join public.products p on p.id = c.product_id
  where ci.user_id = p_user;

  if cnt = 0 then return jsonb_build_object('ok', false, 'error', 'empty'); end if;
  if bad > 0 then return jsonb_build_object('ok', false, 'error', 'unavailable'); end if;

  select * into d from public.coupon_discount(p_code, sub, p_user);
  if d.o_error is not null then return jsonb_build_object('ok', false, 'error', 'coupon_' || d.o_error); end if;

  m := public.member_discount(p_user);
  m_percent := coalesce((m ->> 'percent')::int, 0);
  m_disc := round(sub * m_percent / 100.0)::int;
  c_disc := coalesce(d.o_discount, 0);
  -- never both: a tie goes to the level discount so the coupon is not used up for nothing
  applied := case when m_disc = 0 and c_disc = 0 then 'none' when m_disc >= c_disc then 'member' else 'coupon' end;
  disc := greatest(m_disc, c_disc);

  ship := case when sub - disc >= p_free_from_cents then 0 else p_ship_cents end;
  return jsonb_build_object('ok', true, 'lines', lines,
    'subtotal_cents', sub, 'discount_cents', disc, 'shipping_cents', ship,
    'total_cents', sub - disc + ship,
    'coupon_code', d.o_code, 'coupon_percent', d.o_percent, 'coupon_amount_cents', d.o_amount,
    'applied', applied, 'member_percent', m_percent, 'member_name', m ->> 'name');
end $$;

-- 6. The order remembers what was applied: the coupon, or MEMBER-<LEVEL> for the level discount ------------------------
create or replace function create_order(p_user uuid, p_code text, p_ship_cents int, p_free_from_cents int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare q jsonb; oid uuid;
begin
  if not public.hit_rate(p_user, 'order', 10, 3600) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited');
  end if;
  q := public.quote_cart(p_user, p_code, p_ship_cents, p_free_from_cents);
  if not (q ->> 'ok')::boolean then return q; end if;
  if (q ->> 'total_cents')::int < 50 then return jsonb_build_object('ok', false, 'error', 'total_too_small'); end if;

  insert into public.orders (user_id, subtotal_cents, discount_cents, shipping_cents, total_cents, coupon_code)
  values (p_user, (q ->> 'subtotal_cents')::int, (q ->> 'discount_cents')::int,
          (q ->> 'shipping_cents')::int, (q ->> 'total_cents')::int,
          case q ->> 'applied'
            when 'coupon' then q ->> 'coupon_code'
            when 'member' then 'MEMBER-' || upper(q ->> 'member_name')
          end)
  returning id into oid;

  insert into public.order_items (order_id, variant_id, product_name, color_name, size, unit_price_cents, quantity)
  select oid, (l ->> 'variant_id')::uuid, l ->> 'product_name', l ->> 'color_name', l ->> 'size',
         (l ->> 'unit_price_cents')::int, (l ->> 'quantity')::int
  from jsonb_array_elements(q -> 'lines') l;

  return q || jsonb_build_object('order_id', oid);
end $$;

-- 7. Rewards: makes the Champion's friend code and the reward codes earned by friends. Safe to call again and again ----
create or replace function claim_member_rewards(p_user uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  -- The friend programme: change the numbers here.
  friend_percent constant int := 10;   -- off a friend's first order
  reward_every   constant int := 3;    -- friends who buy for each reward
  reward_percent constant int := 15;   -- the reward code, one use
  reward_days    constant int := 90;   -- how long a reward code lasts
  max_rewards    constant int := 10;
  m jsonb; tiers jsonb; top_level int; share public.coupons%rowtype; k int; tries int := 0; rewards jsonb;
begin
  m := public.member_discount(p_user);
  select coalesce(jsonb_agg(jsonb_build_object('level', level, 'name', name, 'min_orders', min_orders, 'percent', percent)
                            order by level), '[]'::jsonb), max(level)
    into tiers, top_level from public.member_tiers;
  if m is null then return null; end if;
  if (m ->> 'level')::int < top_level then
    return jsonb_build_object('member', m, 'tiers', tiers, 'friend', null, 'rewards', '[]'::jsonb);
  end if;

  select * into share from public.coupons where owner_id = p_user and kind = 'share';
  if not found then
    loop
      begin
        insert into public.coupons (code, percent_off, owner_id, kind)
        values ('FRIEND-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)), friend_percent, p_user, 'share')
        returning * into share;
        exit;
      exception when unique_violation then
        select * into share from public.coupons where owner_id = p_user and kind = 'share';  -- made by a parallel request
        if found then exit; end if;
        tries := tries + 1;
        if tries > 5 then raise; end if;                -- the random code clashed several times: give up loudly
      end;
    end loop;
  end if;

  for k in 1 .. least(share.used_count / reward_every, max_rewards) loop
    insert into public.coupons (code, percent_off, owner_id, kind, milestone, max_uses, expires_at)
    values ('THANKS-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)), reward_percent, p_user,
            'reward', k, 1, now() + make_interval(days => reward_days))
    on conflict do nothing;                              -- already issued (or a code clash: the next visit retries)
  end loop;

  select coalesce(jsonb_agg(jsonb_build_object('code', code, 'percent', percent_off, 'milestone', milestone,
                                               'used', used_count >= 1, 'expires_at', expires_at) order by milestone), '[]'::jsonb)
    into rewards from public.coupons where owner_id = p_user and kind = 'reward';

  return jsonb_build_object('member', m, 'tiers', tiers, 'rewards', rewards,
    'friend', jsonb_build_object('code', share.code, 'percent', share.percent_off, 'uses', share.used_count,
                                 'every', reward_every, 'reward_percent', reward_percent));
end $$;

-- 8. Only the server may call these ---------------------------------------------------------------------------------
drop function if exists public.coupon_discount(text, int);
revoke execute on function member_discount(uuid), coupon_discount(text, int, uuid), claim_member_rewards(uuid)
  from public, anon, authenticated;
grant execute on function member_discount(uuid), coupon_discount(text, int, uuid), claim_member_rewards(uuid)
  to service_role;

commit;
