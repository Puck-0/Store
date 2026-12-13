# ASport redesign (Phase 8): what changed and how to deploy

## 1. Run the SQL first
Open Supabase, SQL Editor, paste and run `supabase/phase8.sql`. It only ADDS columns (safe to run twice):
`products.category`, `products.is_featured`, `products.specs`, `product_colors.model_url`,
and lets the product-images bucket accept `.glb` files (up to 15 MB).
The code still works if you forget (admin saves skip the new fields), but categories, featured products,
specs and 3D will not appear until the SQL is run.

## 2. New dependencies
`@fontsource/anton`, `@fontsource-variable/montserrat`, `@fontsource-variable/tourney`, `three` (+ `@types/three`).
Space Grotesk was removed. Run `npm install`.

## 3. Design system (one place: `src/app/globals.css`)
Colors: Ink #101114, Chalk #EAE9E2, Electric Blue #405CE8 (signature), Acid Lime #C5D94B, Signal Orange #F07835.
Roles: Anton = `.display` headlines only, Montserrat = headings/buttons/prices, Tourney = `.tech` numbers, Inter = body.
Text on blue buttons is white (Chalk on blue is only about 4.4:1).

## 4. What is new
- Storefront routes live in `src/app/(store)/` (URLs unchanged); the admin has its own shell (no shop header).
- Home: cinematic hero (macro pull-back built from a real product photo, plays once per session, skips for
  reduced motion), Featured, Categories, Performance Lab (only when a product has specs), Latest Drop (events).
- Shop: filters in the URL (also a full-screen sheet on mobile), active-filter chips, sort pills, 24 per page
  with "Load more", loading/empty/error states, accent-insensitive multi-word search, category filter.
- Product page: contain gallery with zoom, optional 3D tab (only when the color has a `.glb`), sticky mobile
  buy bar, size required inline message, details/specs accordion, related products.
- Cart: stepper, free-shipping progress from real settings, collapsed coupon field, mobile checkout bar.
- `/favorites` page, restyled account, richer order confirmation, "Test mode" banner while payments are test/mock.
- Admin: dark sidebar, overview with 14-day sales chart, inventory page, orders filters + "Mark as shipped",
  products list with filters, category / featured / specs fields, per-color `.glb` upload, payments mode card.

## 5. Not done / not verified
- The logo is a provisional wordmark in `src/components/logo.tsx` (the AS monogram was not approved yet).
- The 3D viewer (`src/components/store/model-viewer.tsx`) was written but NEVER run in a browser with a real
  `.glb`; test it with one model before relying on it. No 3D model exists in the project.
- No browser was available here: layouts were not looked at on screen. Only `tsc`, `eslint`, `next build` and
  HTTP smoke tests (status codes) were run, against a fake Supabase URL, so no real data was rendered.
- Arabic stays left-to-right (project decision). Arabic font for Anton/Montserrat parts falls back to IBM Plex.
- Coupons and Events admin pages only got the new colors/typography, not a new layout.
