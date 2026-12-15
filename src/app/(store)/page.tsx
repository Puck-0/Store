import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { SaleSection } from "@/components/home/sale-section";
import { ShowcaseBand } from "@/components/home/showcase-band";
import { ScrollRow } from "@/components/ui/scroll-row";
import { pick } from "@/i18n";
import { getLocale } from "@/i18n/server";
import { inStock } from "@/lib/catalog-filter";
import { LabGallery } from "@/components/home/lab-gallery";
import { BrandStrip } from "@/components/store/brand-strip";
import { ProductGrid } from "@/components/store/product-grid";
import { Reveal } from "@/components/ui/reveal";
import { getT } from "@/i18n/server";
import { getBrands } from "@/lib/brands";
import { getCatalog, getLiveEvents } from "@/lib/catalog";
import type { CatalogProduct } from "@/lib/types";

const imagesOf = (p: CatalogProduct) => p.product_colors.flatMap((c) => c.images);
const isNumeric = (value: string) => /^[\d.,\s/x×-]+\s?[a-zA-Z%]{0,4}$/.test(value.trim());

export default async function Home({ searchParams }: PageProps<"/">) {
  const t = await getT();
  const locale = await getLocale();
  const [{ error }, events, { products, failed }, brands] = await Promise.all([searchParams, getLiveEvents(), getCatalog(), getBrands()]);

  // Featured: what the admin starred, else the newest products.
  const starred = products.filter((p) => p.is_featured);
  const featured = (starred.length ? starred : products).slice(0, 4);
  // Hero rotation: up to 4 shoes with photos, featured ones first.
  const heroProducts = [...featured, ...products.filter((p) => !featured.includes(p))].filter((p) => imagesOf(p).length).slice(0, 4);

  // New arrivals: the newest in-stock pairs that are not already in the featured row.
  const featuredIds = new Set(featured.map((p) => p.id));
  const byNewest = (a: CatalogProduct, b: CatalogProduct) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
  const arrivals = [...products].filter((p) => inStock(p) && !featuredIds.has(p.id)).sort(byNewest).slice(0, 8);

  // Sale: in-stock pairs with a discount, biggest first. The countdown only exists for a live event that really has an end date.
  const onSale = products.filter((p) => p.discount_percent > 0 && inStock(p)).sort((a, b) => b.discount_percent - a.discount_percent).slice(0, 4);
  const now = Date.now();
  const ending = events.filter((e) => e.ends_at && new Date(e.ends_at).getTime() > now).sort((a, b) => new Date(a.ends_at!).getTime() - new Date(b.ends_at!).getTime())[0];

  // Performance Lab only when a product has admin-entered specs and photos.
  const labProduct = [...featured, ...products].find((p) => (p.specs?.length ?? 0) > 0 && imagesOf(p).length) ?? null;

  return (
    <main className="flex flex-col">
      <Hero products={heroProducts} events={events} />
      <BrandStrip brands={brands} label={t.brands} />

      <section className="container-page flex flex-col gap-8 py-16 sm:py-24">
        {error === "auth" && (
          <p role="alert" className="text-danger">
            {t.signInFailed}
          </p>
        )}
        {failed && (
          <p role="alert" className="text-danger">
            {t.loadFailed}
          </p>
        )}
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">{t.featured}</h2>
          <Link href="/products" className="font-heading text-sm font-extrabold uppercase tracking-wider underline underline-offset-4 hover:text-accent">
            {t.shopAll} →
          </Link>
        </Reveal>
        {featured.length > 0 ? (
          <Reveal>
            <ProductGrid products={featured} priorityCount={0} />
          </Reveal>
        ) : (
          !failed && <p className="text-muted">{t.collectionSoon}</p>
        )}
      </section>

      <SaleSection
        products={onSale}
        endsAt={ending?.ends_at ?? null}
        eventTitle={ending ? pick(locale, { en: ending.title_en, fr: ending.title_fr, ar: ending.title_ar }) : null}
      />

      {arrivals.length > 0 && (
        <section className="container-page flex flex-col gap-8 py-16 sm:py-24">
          <Reveal className="flex flex-col gap-3">
            <h2 className="section-title">{t.newArrivals}</h2>
            <p className="text-muted">{t.arrivalsSub}</p>
          </Reveal>
          <Reveal>
            <ScrollRow>
              <ProductGrid products={arrivals} layout="scroll" />
            </ScrollRow>
          </Reveal>
        </section>
      )}

      {labProduct && (
        <section id="lab" className="on-frame bg-blue text-white">
          <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <LabGallery images={imagesOf(labProduct).slice(0, 6)} name={labProduct.name} />
            </Reveal>
            <Reveal className="flex flex-col gap-6">
              <p className="eyebrow">{t.perfLab}</p>
              <h2 className="display text-5xl italic sm:text-7xl">{labProduct.name}</h2>
              <p className="max-w-md">{t.perfLabSub}</p>
              <dl className="divide-y divide-white/30 border-y border-white/30">
                {labProduct.specs?.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-6 py-3">
                    <dt className="font-heading text-xs font-extrabold uppercase tracking-[0.18em]">{s.label}</dt>
                    <dd className={isNumeric(s.value) ? "tech text-xl" : "text-end font-heading font-extrabold"}>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/products/${labProduct.slug}`} className="btn-light self-start">
                {t.viewProduct}
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <ShowcaseBand />
    </main>
  );
}
