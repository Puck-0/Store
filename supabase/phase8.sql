-- Phase 8 (ASport redesign): product category, featured flag, specs and 3D model URL.
-- Idempotent: safe to run more than once. Run it BEFORE deploying the new code.

alter table products add column if not exists category text check (category is null or char_length(category) between 1 and 40);
alter table products add column if not exists is_featured boolean not null default false;
-- [{"label": "Upper", "value": "Engineered mesh"}, ...] entered by the admin; never invented.
alter table products add column if not exists specs jsonb not null default '[]'::jsonb;
alter table product_colors add column if not exists model_url text;

-- Allow admins to upload .glb 3D models next to the images (still 5 MB cap per file for images;
-- raise file_size_limit if your models are larger, e.g. 15728640 for 15 MB).
update storage.buckets
set file_size_limit = 15728640,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'model/gltf-binary', 'application/octet-stream']
where id = 'product-images';
