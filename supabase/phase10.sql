-- Phase 10: product photos (files live in public/products) and colour names that match them.
-- Run in the Supabase SQL Editor. Safe to run twice. Products or colours that do not exist are skipped.
-- The photos are served from this site (/products/...), not from Supabase Storage.

-- 1) Air Force 1 has only a black photo: drop its White colour (its sizes and stock go with it).
delete from product_colors where name = 'White' and product_id = (select id from products where slug = 'nike-air-force-1');

-- 2) Rename colours to match the photos.
update product_colors set name = 'Green', hex = '#1e9e4a' where name = 'Black' and product_id = (select id from products where slug = 'adidas-stan-smith');
update product_colors set name = 'Navy', hex = '#1b2a5c' where name = 'White' and product_id = (select id from products where slug = 'adidas-stan-smith');
update product_colors set name = 'Green', hex = '#0f7a4d' where name = 'White' and product_id = (select id from products where slug = 'puma-suede-classic');
update product_colors set name = 'Grey', hex = '#9a948d' where name = 'White' and product_id = (select id from products where slug = 'new-balance-574');
update product_colors set name = 'Grey', hex = '#b8b6b0' where name = 'White' and product_id = (select id from products where slug = 'new-balance-990v6');

-- 3) Attach the photos.
update product_colors set images = array['/products/nike-air-max-90-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'nike-air-max-90');
update product_colors set images = array['/products/nike-air-max-90-white.webp'] where name = 'White' and product_id = (select id from products where slug = 'nike-air-max-90');
update product_colors set images = array['/products/nike-air-force-1-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'nike-air-force-1');
update product_colors set images = array['/products/adidas-ultraboost-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'adidas-ultraboost');
update product_colors set images = array['/products/adidas-ultraboost-white.webp'] where name = 'White' and product_id = (select id from products where slug = 'adidas-ultraboost');
update product_colors set images = array['/products/adidas-stan-smith-green.webp'] where name = 'Green' and product_id = (select id from products where slug = 'adidas-stan-smith');
update product_colors set images = array['/products/adidas-stan-smith-navy.webp'] where name = 'Navy' and product_id = (select id from products where slug = 'adidas-stan-smith');
update product_colors set images = array['/products/puma-suede-classic-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'puma-suede-classic');
update product_colors set images = array['/products/puma-suede-classic-green.webp'] where name = 'Green' and product_id = (select id from products where slug = 'puma-suede-classic');
update product_colors set images = array['/products/puma-rs-x-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'puma-rs-x');
update product_colors set images = array['/products/puma-rs-x-white.webp'] where name = 'White' and product_id = (select id from products where slug = 'puma-rs-x');
update product_colors set images = array['/products/new-balance-574-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'new-balance-574');
update product_colors set images = array['/products/new-balance-574-grey.webp'] where name = 'Grey' and product_id = (select id from products where slug = 'new-balance-574');
update product_colors set images = array['/products/new-balance-990v6-black.webp'] where name = 'Black' and product_id = (select id from products where slug = 'new-balance-990v6');
update product_colors set images = array['/products/new-balance-990v6-grey.webp'] where name = 'Grey' and product_id = (select id from products where slug = 'new-balance-990v6');

-- Optional: hide products that still have no photos (Reebok and the three first demo shoes). Remove the leading -- to run.
-- update products set is_published = false where slug in ('reebok-club-c-85','reebok-classic-leather','aero-run','court-classic','trail-peak');
