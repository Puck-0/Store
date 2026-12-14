# AbdElSalame Selimane — Phase 1
Local: npm install && npm run dev (http://localhost:3000). Node 18.18+.
Deploy (GitHub Pages): push to `main`, then Settings > Pages > Source: "GitHub Actions". The workflow builds the static HTML into `out/` and publishes it.
Licenses: Next.js, React, Tailwind, motion = MIT. Fonts = SIL OFL.

Contact details, form key and testimonials switch: edit `lib/config.ts`. With a custom domain, set `SITE_URL` (and an empty `BASE_PATH`) in the workflow.
