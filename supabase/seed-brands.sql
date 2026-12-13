-- Sample shoes for the brands (no photos yet: add them from Admin > Products). Run after schema.sql and phase9.sql.
-- Safe to run twice: products that already exist are skipped.
insert into products (slug, name, category, description_en, description_fr, description_ar, price_cents, discount_percent, is_published) values
 ('nike-air-max-90', 'Nike Air Max 90', 'Nike', 'Classic cushioned runner with a visible Air unit.', 'Running classique avec unité Air visible.', 'حذاء جري كلاسيكي بوسادة هوائية ظاهرة.', 13500, 0, true),
 ('nike-air-force-1', 'Nike Air Force 1', 'Nike', 'Iconic low-top basketball-born sneaker.', 'Basket basse iconique née sur les terrains.', 'حذاء منخفض أيقوني وُلد في ملاعب كرة السلة.', 11500, 10, true),
 ('adidas-ultraboost', 'Adidas Ultraboost', 'Adidas', 'Responsive running shoe with a soft Boost midsole.', 'Chaussure de course réactive à semelle Boost.', 'حذاء جري مرن بنعل Boost ناعم.', 18000, 0, true),
 ('adidas-stan-smith', 'Adidas Stan Smith', 'Adidas', 'Clean leather tennis classic.', 'Classique du tennis en cuir épuré.', 'كلاسيكي التنس الجلدي بخطوط نظيفة.', 10000, 0, true),
 ('puma-suede-classic', 'Puma Suede Classic', 'Puma', 'Soft suede street icon since 1968.', 'Icône urbaine en daim depuis 1968.', 'أيقونة الشارع من الجلد المقلوب منذ 1968.', 9000, 15, true),
 ('puma-rs-x', 'Puma RS-X', 'Puma', 'Chunky retro runner with bold colour blocking.', 'Running rétro massif aux couleurs franches.', 'حذاء ريترو ضخم بألوان جريئة.', 12500, 0, true),
 ('new-balance-574', 'New Balance 574', 'New Balance', 'Everyday classic with ENCAP cushioning.', 'Classique du quotidien avec amorti ENCAP.', 'كلاسيكي للاستعمال اليومي بوسادة ENCAP.', 11000, 0, true),
 ('new-balance-990v6', 'New Balance 990v6', 'New Balance', 'Premium made-for-comfort runner.', 'Running premium pensé pour le confort.', 'حذاء جري فاخر مصمم للراحة.', 21000, 0, true),
 ('reebok-club-c-85', 'Reebok Club C 85', 'Reebok', 'Minimal leather court shoe.', 'Chaussure de court en cuir minimaliste.', 'حذاء ملاعب جلدي بتصميم بسيط.', 9500, 0, true),
 ('reebok-classic-leather', 'Reebok Classic Leather', 'Reebok', 'Soft leather sneaker with a retro feel.', 'Basket en cuir souple au style rétro.', 'حذاء جلدي ناعم بطابع ريترو.', 9000, 20, true),
 ('asics-gel-kayano-14', 'Asics Gel-Kayano 14', 'Asics', 'Early-2000s stability runner, back in style.', 'Running stable des années 2000 de retour.', 'حذاء جري ثابت من مطلع الألفية يعود بقوة.', 16500, 0, true),
 ('asics-gel-1130', 'Asics Gel-1130', 'Asics', 'Retro trainer with Gel cushioning.', 'Trainer rétro avec amorti Gel.', 'حذاء تدريب ريترو بوسادة Gel.', 12000, 0, true)
on conflict (slug) do nothing;

-- Two colours and sizes 40-45 for every sample product that has no colour yet.
insert into product_colors (product_id, name, hex)
select p.id, c.name, c.hex
from products p
cross join (values ('Black', '#111111'), ('White', '#f5f5f5')) as c(name, hex)
where p.slug in ('nike-air-max-90', 'nike-air-force-1', 'adidas-ultraboost', 'adidas-stan-smith', 'puma-suede-classic', 'puma-rs-x', 'new-balance-574', 'new-balance-990v6', 'reebok-club-c-85', 'reebok-classic-leather', 'asics-gel-kayano-14', 'asics-gel-1130')
  and not exists (select 1 from product_colors pc where pc.product_id = p.id);

insert into variants (color_id, size, stock)
select pc.id, s::text, 8
from product_colors pc
cross join generate_series(40, 45) as s
where not exists (select 1 from variants v where v.color_id = pc.id);
