import Link from "next/link";
import { FilterPanel } from "@/components/store/filter-panel";
import { FilterSheet } from "@/components/store/filter-sheet";
import { ProductGrid } from "@/components/store/product-grid";
import { getLocale, getT } from "@/i18n/server";
import { EmptyState } from "@/components/store/empty-state";
import { BrandHeroLogo } from "@/components/store/brand-hero-logo";
import { CHIP_ICONS } from "@/lib/chip-icons";
import { BrandPeekLink } from "@/components/store/brand-peek";
import { hasLogo, logoData } from "@/lib/brand-logos";
import { brandInfo } from "@/lib/brand-info";
import { brandOf, getBrands } from "@/lib/brands";
import { getCatalog } from "@/lib/catalog";
import { type CatalogQuery, filterCatalog, listCategories, readQuery } from "@/lib/catalog-filter";
import { getSettings } from "@/lib/settings";

const PAGE = 24;

/** URL for the shop with some parameters of the current query changed. */
function href(query: CatalogQuery, patch: Partial<Record<keyof CatalogQuery | "n", string | null>> = {}) {
  const current: Record<string, string | null> = {
    q: query.q || null,
    size: query.size || null,
    color: query.color || null,
    category: query.category || null,
    max: query.max !== null ? String(query.max) : null,
    sale: query.sale ? "1" : null,
    instock: query.instock ? "1" : null,
    sort: query.sort === "newest" ? null : query.sort,
    ...patch,
  };
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(current)) if (v) params.set(k, v);
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const t = await getT();
  const locale = await getLocale();
  const settings = await getSettings();
  const params = await searchParams;
  const query = readQuery(params);
  const limit = Math.min(480, Math.max(PAGE, Math.round(Number(Array.isArray(params.n) ? params.n[0] : params.n) / PAGE) * PAGE || PAGE));

  const { products, failed } = await getCatalog();
  const brands = await getBrands();
  const brand = brandOf(brands, query.category);
  const found = filterCatalog(products, query);
  // No brand picked: All / On sale / In stock only get their own big mark in the header too.
  const chipKey = brand ? null : query.sale ? "sale" : query.instock ? "stock" : !query.q ? "all" : null;
  const chipIcon = chipKey ? CHIP_ICONS[chipKey] : null;
  const withLogo = Boolean(brand && hasLogo(brand)) || Boolean(chipIcon);
  const shown = found.slice(0, limit);

  const categories = listCategories(products);
  const colors = [...new Map(products.flatMap((p) => p.product_colors).map((c) => [c.name, { name: c.name, hex: c.hex }])).values()].sort((a, b) => a.name.localeCompare(b.name));
  const sizes = [...new Set([...settings.sizes, ...products.flatMap((p) => p.product_colors.flatMap((c) => c.variants.map((v) => v.size)))])];

  const active: { label: string; remove: string }[] = [
    ...(query.q ? [{ label: `“${query.q}”`, remove: href(query, { q: null }) }] : []),
    ...(query.category ? [{ label: query.category, remove: href(query, { category: null }) }] : []),
    ...(query.size ? [{ label: `${t.size} ${query.size}`, remove: href(query, { size: null }) }] : []),
    ...(query.color ? [{ label: query.color, remove: href(query, { color: null }) }] : []),
    ...(query.max !== null ? [{ label: `≤ ${query.max}`, remove: href(query, { max: null }) }] : []),
    ...(query.sale ? [{ label: t.onSale, remove: href(query, { sale: null }) }] : []),
    ...(query.instock ? [{ label: t.inStockOnly, remove: href(query, { instock: null }) }] : []),
  ];

  // For the empty state: what removing one filter would give.
  const hints = active
    .map((a, i) => {
      const patches: Partial<CatalogQuery>[] = [
        ...(query.q ? [{ q: "" }] : []),
        ...(query.category ? [{ category: "" }] : []),
        ...(query.size ? [{ size: "" }] : []),
        ...(query.color ? [{ color: "" }] : []),
        ...(query.max !== null ? [{ max: null }] : []),
        ...(query.sale ? [{ sale: false }] : []),
        ...(query.instock ? [{ instock: false }] : []),
      ];
      return { ...a, count: filterCatalog(products, { ...query, ...patches[i] }).length };
    })
    .filter((h) => h.count > 0)
    .slice(0, 3);

  const panel = <FilterPanel query={query} sizes={sizes} colors={colors} categories={categories.map((c) => c.name)} brands={brands} />;
  const quick = [
    { label: t.quickAll, to: href({ ...query, category: "", sale: false, instock: false, q: "" }), on: !query.category && !query.sale && !query.instock && !query.q, peek: { name: t.quickAll, logo: CHIP_ICONS.all } },
    { label: t.onSale, to: "/products?sale=1", on: query.sale && !query.category, peek: { name: t.onSale, logo: CHIP_ICONS.sale } },
    { label: t.inStockOnly, to: "/products?instock=1", on: query.instock && !query.category, peek: { name: t.inStockOnly, logo: CHIP_ICONS.stock } },
    ...categories.map((c) => {
      const b = brandOf(brands, c.name);
      return { label: c.name, to: `/products?category=${encodeURIComponent(c.name)}`, on: query.category === c.name, peek: b ? { name: b.name, logo: logoData(b) } : null };
    }),
  ];

  const sorts = [
    { key: "newest", label: t.sortNewest },
    { key: "price-up", label: t.sortPriceUp },
    { key: "price-down", label: t.sortPriceDown },
  ] as const;

  return (
    <main>
      <div className="on-frame texture-grid bg-frame text-frame-fg">
        <div className="container-page flex flex-col gap-6 pb-8 pt-10 sm:pt-14">
          {/* Phone: logo on its own row, right-aligned, above the title and count. Desktop: title on the left, logo with the count under it on the right. */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-5 md:gap-y-6">
            {withLogo && brand && (
              <BrandHeroLogo brand={brand} key={brand.name} className="pointer-events-none col-span-2 col-start-1 row-start-1 me-4 justify-self-end md:col-span-1 md:col-start-2 md:me-0" />
            )}
            {chipIcon && chipKey && (
              <BrandHeroLogo brand={{ name: chipKey }} svg={chipIcon} idKey={`chip-${chipKey}`} key={chipKey} className="pointer-events-none col-span-2 col-start-1 row-start-1 me-4 justify-self-end md:col-span-1 md:col-start-2 md:me-0" />
            )}
            <h1 className={`display relative z-10 col-start-1 min-w-0 text-[clamp(4rem,13vw,10rem)] italic ${withLogo ? "row-start-2 md:row-span-2 md:row-start-1 md:self-center" : ""}`}>{brand ? brand.name : t.shop}</h1>
            {!failed && (
              <p className={`tech col-start-2 justify-self-end pb-2 text-lg text-lime sm:pb-0 sm:text-2xl ${withLogo ? "row-start-2" : ""}`} aria-live="polite">
                {String(found.length).padStart(3, "0")} <span className="sr-only">{t.itemsN(found.length)}</span>
              </p>
            )}
          </div>
          {brand && brandInfo(brand.name) && (
            <p className="flex max-w-2xl flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="tech text-sm uppercase text-lime">
                {t.brandSince(brandInfo(brand.name)!.year)} · {brandInfo(brand.name)!.country[locale]}
              </span>
              <span className="text-frame-muted">{brandInfo(brand.name)!.tagline[locale]}</span>
            </p>
          )}
          <ul className="-mx-4 -my-2 flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
            {quick.map((q) => (
              <li key={q.label} className="shrink-0">
                {(() => {
                  const cls = "chip border-frame-muted/50 bg-transparent hover:border-frame-fg aria-[current=true]:border-frame-fg aria-[current=true]:bg-frame-fg aria-[current=true]:text-frame";
                  return q.peek ? (
                    <BrandPeekLink brand={q.peek} href={q.to} aria-current={q.on} className={cls}>
                      {q.label}
                    </BrandPeekLink>
                  ) : (
                    <Link href={q.to} aria-current={q.on} className={cls}>
                      {q.label}
                    </Link>
                  );
                })()}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[17rem_1fr] lg:gap-12 lg:py-12">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pe-2">{panel}</div>
        </aside>

        <section aria-label={t.products} className="flex min-w-0 flex-col gap-6">
          <div className="sticky top-16 z-20 -mx-4 flex gap-3 bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0 lg:static lg:bg-transparent lg:py-0">
            <div className="flex flex-1 lg:hidden">
              <FilterSheet activeCount={active.length}>{panel}</FilterSheet>
            </div>
            <nav aria-label={t.sortBy} className="flex items-center gap-2 overflow-x-auto lg:ms-auto">
              <span className="hidden font-heading text-xs font-extrabold uppercase tracking-[0.18em] lg:inline">{t.sortBy}</span>
              {sorts.map((s) => (
                <Link key={s.key} href={href(query, { sort: s.key === "newest" ? null : s.key })} aria-current={query.sort === s.key} className="chip shrink-0 whitespace-nowrap">
                  {s.label}
                </Link>
              ))}
            </nav>
          </div>

          {active.length > 0 && (
            <ul className="flex flex-wrap items-center gap-2" aria-label={t.filters}>
              {active.map((a) => (
                <li key={a.label}>
                  <Link href={a.remove} className="chip border-accent text-accent" aria-label={`${t.remove}: ${a.label}`}>
                    {a.label} <span aria-hidden>×</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="px-2 text-sm font-semibold underline underline-offset-4">
                  {t.clearAll}
                </Link>
              </li>
            </ul>
          )}

          {failed ? (
            <div role="alert" className="flex flex-col items-start gap-4 py-10">
              <p className="text-danger">{t.loadFailed}</p>
              <Link href={href(query)} className="btn-primary">
                {t.tryAgain}
              </Link>
            </div>
          ) : products.length === 0 ? (
            <p className="py-16 font-heading text-xl font-extrabold uppercase">{t.collectionSoon}</p>
          ) : found.length === 0 ? (
            <EmptyState title={t.noMatch} text={`${t.noResults} ${t.emptySearchSub}`} glyph="?">
              {hints.length > 0 && (
                <ul className="flex w-full flex-col gap-2">
                  {hints.map((h) => (
                    <li key={h.label}>
                      <Link href={h.remove} className="underline underline-offset-4 hover:text-lime">
                        {t.withoutFilter(h.label, h.count)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/products" className="btn-light">
                {t.clearAll}
              </Link>
            </EmptyState>
          ) : (
            <>
              <ProductGrid products={shown} layout="shop" priorityCount={4} />
              <div className="flex flex-col items-center gap-4 pt-6">
                <p className="tech text-sm" aria-live="polite">
                  {t.showing(shown.length, found.length)}
                </p>
                <div className="h-1 w-48 bg-foreground/15" aria-hidden>
                  <div className="h-full bg-accent" style={{ width: `${(shown.length / found.length) * 100}%` }} />
                </div>
                {found.length > shown.length && (
                  <Link href={href(query, { n: String(limit + PAGE) })} scroll={false} className="btn-outline">
                    {t.loadMore(Math.min(PAGE, found.length - shown.length))}
                  </Link>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
