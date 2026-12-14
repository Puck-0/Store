-- Phase 11: Reebok photos + sample discounts. Run in the Supabase SQL Editor. Safe to run twice.
-- Photos are served from this site (/products/...), like phase10.sql.

-- 1) Club C 85: the second colour is cream (Chalk), not white.
update product_colors set name = 'Chalk', hex = '#e4dfd3'
  where name = 'White' and product_id = (select id from products where slug = 'reebok-club-c-85');

-- 2) Attach the photos.
update product_colors set images = array['/products/reebok-club-c-85-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'reebok-club-c-85');
update product_colors set images = array['/products/reebok-club-c-85-chalk.webp'] where name = 'Chalk' and product_id = (select id from products where slug = 'reebok-club-c-85');
update product_colors set images = array['/products/reebok-classic-leather-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'reebok-classic-leather');
update product_colors set images = array['/products/reebok-classic-leather-white.webp'] where name = 'White' and product_id = (select id from products where slug = 'reebok-classic-leather');

-- 3) Sample discounts (Air Force 1 10%, Suede Classic 15% and Classic Leather 20% already exist).
update products set discount_percent = 25 where slug = 'adidas-ultraboost';
update products set discount_percent = 15 where slug = 'adidas-stan-smith';
update products set discount_percent = 30 where slug = 'puma-rs-x';
update products set discount_percent = 20 where slug = 'nike-air-max-90';
update products set discount_percent = 10 where slug = 'new-balance-574';
update products set discount_percent = 15 where slug = 'reebok-club-c-85';

-- Optional: hide the 3 first demo shoes that still have no photos. Remove the leading -- to run.
-- update products set is_published = false where slug in ('aero-run','court-classic','trail-peak');
