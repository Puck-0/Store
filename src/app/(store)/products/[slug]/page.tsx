import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/store/favorite-button";
import { Price } from "@/components/store/price";
import { DemoNote } from "@/components/demo-note";
import { BrandMark } from "@/components/store/brand-mark";
import { ProductGrid } from "@/components/store/product-grid";
import { ProductView } from "@/components/store/product-view";
import type { Locale } from "@/config/store";
import { pick } from "@/i18n";
import { getLocale, getT } from "@/i18n/server";
import { isFavorite } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { hasLogo } from "@/lib/brand-logos";
import { brandOf, getBrands } from "@/lib/brands";
import { getCatalog, getProduct } from "@/lib/catalog";
import { getDisplayMoney, getSettings } from "@/lib/settings";

const describe = (p: { description_en: string; description_fr: string | null; description_ar: string | null }, locale: Locale) =>
  pick(locale, { en: p.description_en, fr: p.description_fr, ar: p.description_ar });

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: `${product.name} · ${(await getSettings()).name}`, description: describe(product, await getLocale()) } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const t = await getT();
  const locale = await getLocale();
  const settings = await getSettings();
  const money = await getDisplayMoney();
  const profile = await getProfile();
  const favorite = profile ? await isFavorite(profile.id, product.id) : false;
  const colors = [...product.product_colors].sort((a, b) => a.name.localeCompare(b.name));
  const brand = brandOf(await getBrands(), product.category);
  const specs = (product.specs ?? []).filter((s) => s.label && s.value);

  // Related: same category first, then the newest others.
  const { products } = await getCatalog();
  const others = products.filter((p) => p.id !== product.id);
  const related = [...others.filter((p) => product.category && p.category === product.category), ...others.filter((p) => !product.category || p.category !== product.category)].slice(0, 4);

  const price = <Price cents={product.price_cents} discount={product.discount_percent} large />;
  const ghost = product.category || product.name.split(" ")[0];
  const reps = Math.max(4, Math.ceil(2600 / (product.name.length * 17 + 60)));

  return (
    <main className="flex flex-col gap-14 py-6 sm:gap-20 sm:py-10">
      <nav aria-label="Breadcrumb" className="container-page flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/products" className="hover:text-foreground">{t.shop}</Link>
        {product.category && (
          <>
            <span aria-hidden>/</span>
            <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-foreground">{product.category}</Link>
          </>
        )}
        <span aria-hidden>/</span>
        <span className="text-foreground" aria-current="page">{product.name}</span>
      </nav>

      <div className="container-page">
        <ProductView
          name={product.name}
          colors={colors}
          priceBar={price}
          ghost={ghost}
          discount={product.discount_percent}
          shipNote={settings.freeShippingFromCents > 0 ? t.freeShipOver(money(settings.freeShippingFromCents)) : undefined}
          extra={<FavoriteButton key={product.id} productId={product.id} slug={product.slug} userId={profile?.id ?? null} initial={favorite} />}
        >
          <div className="flex flex-col gap-4">
            {product.category &&
              (brand && hasLogo(brand) ? (
                <Link href={`/products?category=${encodeURIComponent(product.category)}`} aria-label={product.category} className="relative block h-8 w-32 text-ink transition-colors hover:text-accent">
                  <BrandMark brand={brand} sizes="128px" className="h-full w-full object-contain object-left" />
                </Link>
              ) : (
                <p className="eyebrow text-accent">{product.category}</p>
              ))}
            <h1 className="display text-[clamp(2.75rem,6.5vw,5rem)] italic">{product.name}</h1>
            <Price cents={product.price_cents} discount={product.discount_percent} xl />
          </div>
          <DemoNote />
        </ProductView>
      </div>

      <div aria-hidden className="pv-ticker display">
        <div className="pv-ticker-track">
          {[0, 1].map((g) => (
            <div key={g} className="pv-ticker-group">
              {Array.from({ length: reps * 2 }, (_, i) =>
                i % 2 === 0 ? (
                  <span key={i} className={i % 4 === 2 ? "pv-outline" : undefined}>
                    {product.name}
                  </span>
                ) : (
                  <b key={i}>✦</b>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <section aria-label={t.details} className="container-page pv-sheet">
        <div>
          <h2 className="pv-h display">
            <span className="pv-num tech">01</span>
            {t.descriptionLabel}
          </h2>
          <p className="pv-desc">{describe(product, locale)}</p>
        </div>
        {specs.length > 0 && (
          <div>
            <h2 className="pv-h display">
              <span className="pv-num tech">02</span>
              {t.details}
            </h2>
            <dl className="pv-specs">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt className="font-heading">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="container-page flex flex-col gap-6">
          <h2 className="section-title">{t.related}</h2>
          <ProductGrid products={related} layout="scroll" />
        </section>
      )}
    </main>
  );
}
