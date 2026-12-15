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

const accordion = "group border-t border-foreground py-4 [&_summary::-webkit-details-marker]:hidden";
const summary = "flex cursor-pointer list-none items-center justify-between font-heading text-sm font-extrabold uppercase tracking-[0.15em]";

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

  return (
    <main className="container-page flex flex-col gap-16 py-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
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

      <ProductView
        name={product.name}
        colors={colors}
        priceBar={price}
        shipNote={settings.freeShippingFromCents > 0 ? t.freeShipOver(money(settings.freeShippingFromCents)) : undefined}
        extra={<FavoriteButton key={product.id} productId={product.id} slug={product.slug} userId={profile?.id ?? null} initial={favorite} />}
      >
        <div className="flex flex-col gap-3">
          {product.category &&
            (brand && hasLogo(brand) ? (
              <Link href={`/products?category=${encodeURIComponent(product.category)}`} aria-label={product.category} className="relative block h-7 w-28 text-ink transition-colors hover:text-accent">
                <BrandMark brand={brand} sizes="112px" className="h-full w-full object-contain object-left" />
              </Link>
            ) : (
              <p className="eyebrow text-accent">{product.category}</p>
            ))}
          <h1 className="display text-5xl italic sm:text-6xl">{product.name}</h1>
          {price}
        </div>
        <DemoNote />
      </ProductView>

      <section aria-label={t.details} className="max-w-3xl">
        <details open className={accordion}>
          <summary className={summary}>
            {t.descriptionLabel} <span aria-hidden className="group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-muted">{describe(product, locale)}</p>
        </details>
        {specs.length > 0 && (
          <details className={accordion}>
            <summary className={summary}>
              {t.details} <span aria-hidden className="group-open:rotate-45">+</span>
            </summary>
            <dl className="mt-4 divide-y divide-line">
              {specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-2">
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="text-end font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
        <details className={`${accordion} border-b`}>
          <summary className={summary}>
            {t.shippingReturns} <span aria-hidden className="group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 flex flex-col items-start gap-2">
            {settings.freeShippingFromCents > 0 && <span>{t.freeShipOver(money(settings.freeShippingFromCents))}</span>}
            <Link href="/shipping-returns" className="underline underline-offset-4">{t.shippingReturns}</Link>
            <Link href="/size-guide" className="underline underline-offset-4">{t.sizeGuide}</Link>
          </p>
        </details>
      </section>

      {related.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="section-title">{t.related}</h2>
          <ProductGrid products={related} layout="scroll" />
        </section>
      )}
    </main>
  );
}
