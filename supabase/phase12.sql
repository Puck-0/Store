-- Phase 12: Nike Air Force 1 gets a White colour, and it becomes the colour shown first.
-- Run in the Supabase SQL Editor. Safe to run twice.
-- The photo is served from this site: /products/nike-air-force-1-white.webp

-- 1) Colours can now be ordered: the lowest position is shown first everywhere (default 0 = no change).
alter table product_colors add column if not exists position int not null default 0;

-- 2) Add the White colour to Air Force 1 (skipped if it already exists), with the same sizes and stock as its Black colour.
insert into product_colors (product_id, name, hex, images)
select id, 'White', '#f5f5f3', array['/products/nike-air-force-1-white.webp'] from products where slug = 'nike-air-force-1'
on conflict (product_id, name) do update set images = excluded.images;

insert into variants (color_id, size, stock)
select w.id, v.size, v.stock
from product_colors w
join product_colors b on b.product_id = w.product_id and b.name = 'Black'
join variants v on v.color_id = b.id
where w.name = 'White' and w.product_id = (select id from products where slug = 'nike-air-force-1')
on conflict (color_id, size) do nothing;

-- 3) White first, Black second.
update product_colors set position = 0 where name = 'White' and product_id = (select id from products where slug = 'nike-air-force-1');
update product_colors set position = 1 where name = 'Black' and product_id = (select id from products where slug = 'nike-air-force-1');
