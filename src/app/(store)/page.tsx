import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { LabGallery } from "@/components/home/lab-gallery";
import { LatestDrop } from "@/components/home/latest-drop";
import { BrandStrip } from "@/components/store/brand-strip";
import { ProductGrid } from "@/components/store/product-grid";
import { Reveal } from "@/components/ui/reveal";
import { getT } from "@/i18n/server";
import { getBrands } from "@/lib/brands";
import { hasLogo } from "@/lib/brand-logos";
import { getCatalog, getLiveEvents } from "@/lib/catalog";
import { listCategories } from "@/lib/catalog-filter";
import type { CatalogProduct } from "@/lib/types";

const imagesOf = (p: CatalogProduct) => p.product_colors.flatMap((c) => c.images);
const isNumeric = (value: string) => /^[\d.,\s/x×-]+\s?[a-zA-Z%]{0,4}$/.test(value.trim());

export default async function Home({ searchParams }: PageProps<"/">) {
  const t = await getT();
  const [{ error }, events, { products, failed }, brands] = await Promise.all([searchParams, getLiveEvents(), getCatalog(), getBrands()]);

  // Featured: what the admin starred, else the newest products.
  const starred = products.filter((p) => p.is_featured);
  const featured = (starred.length ? starred : products).slice(0, 4);
  const heroProduct = featured.find((p) => imagesOf(p).length) ?? products.find((p) => imagesOf(p).length) ?? null;

  // Categories only when products really carry one.
  const categories = listCategories(products).map((c) => ({
    ...c,
    cover: products.find((p) => p.category === c.name && imagesOf(p).length) ?? null,
  }));

  // Performance Lab only when a product has admin-entered specs and photos.
  const labProduct = [...featured, ...products].find((p) => (p.specs?.length ?? 0) > 0 && imagesOf(p).length) ?? null;

  return (
    <main className="flex flex-col">
      <Hero product={heroProduct} />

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

      {brands.some(hasLogo) && (
        <section className="container-page flex flex-col gap-8 pb-16 sm:pb-24">
          <Reveal>
            <h2 className="section-title">{t.brands}</h2>
          </Reveal>
          <Reveal>
            <BrandStrip brands={brands} />
          </Reveal>
        </section>
      )}

      {categories.length > 0 && (
        <section className="on-frame texture-grid bg-frame text-frame-fg">
          <div className="container-page flex flex-col gap-8 py-16 sm:py-24">
            <Reveal>
              <h2 className="section-title">{t.categories}</h2>
            </Reveal>
            <Reveal>
              <ul className="grid gap-4 sm:grid-cols-2">
                {categories.slice(0, 4).map((c) => {
                  const cover = c.cover ? imagesOf(c.cover)[0] : null;
                  return (
                    <li key={c.name}>
                      <Link
                        href={`/products?category=${encodeURIComponent(c.name)}`}
                        className="group relative block aspect-[16/10] overflow-hidden bg-surface text-ink"
                      >
                        {cover && (
                          <Image src={cover} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain object-right-bottom p-4 transition-transform duration-500 group-hover:-translate-x-2 group-hover:scale-105" />
                        )}
                        <span className="absolute start-5 top-5 flex flex-col gap-2 sm:start-8 sm:top-8">
                          <span className="display text-5xl italic group-hover:text-accent sm:text-7xl">{c.name}</span>
                          <span className="tech text-sm text-accent">{t.itemsN(c.count)}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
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

      <LatestDrop events={events} />
    </main>
  );
}
