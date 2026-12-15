import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { getFavoriteIds } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { brandInfo } from "@/lib/brand-info";
import { logoData } from "@/lib/brand-logos";
import { brandOf, getBrands } from "@/lib/brands";
import { inStock } from "@/lib/catalog-filter";
import type { CatalogProduct } from "@/lib/types";
import { BrandCorner } from "./brand-corner";
import { FavoriteButton } from "./favorite-button";
import { Price } from "./price";

const FRESH_DAYS = 14;

/**
 * `shop` = 2/3/4 columns (beside the filters); `wide` = 2/4 columns for home sections;
 * `duo` = always 2 columns (4 products make a 2x2 block); `scroll` = one swipeable row (snaps card by card, bleeds to the screen edge) for "you may also like".
 */
export async function ProductGrid({ products, layout = "wide", priorityCount = 0 }: { products: CatalogProduct[]; layout?: "shop" | "wide" | "scroll" | "duo"; priorityCount?: number }) {
  const t = await getT();
  const profile = await getProfile();
  const brands = await getBrands();
  const favorites = profile ? await getFavoriteIds(profile.id) : new Set<string>();
  const now = new Date().getTime();
  const scroll = layout === "scroll";
  const listClass = scroll
    ? "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:gap-5 sm:scroll-px-6 sm:px-6 lg:-mx-10 lg:scroll-px-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
    : layout === "duo"
      ? "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6"
      : layout === "shop"
      ? "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 2xl:grid-cols-4"
      : "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4";

  return (
    <ul className={listClass}>
      {products.map((p, index) => {
        const first = p.product_colors[0];
        const image = p.product_colors.flatMap((c) => c.images)[0];
        const hover = first?.images[1];
        const colors = p.product_colors.slice(0, 5);
        const left = p.product_colors.flatMap((c) => c.variants).reduce((sum, v) => sum + Math.max(0, v.stock), 0);
        const brand = brandOf(brands, p.category);
        const logo = brand ? logoData(brand) : null;
        const fresh = p.created_at ? now - new Date(p.created_at).getTime() < FRESH_DAYS * 86_400_000 : false;
        return (
          <li key={p.id} className={`group relative ${scroll ? "w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[23%]" : ""}`}>
            <Link href={`/products/${p.slug}`} className="flex flex-col gap-3">
              <span className="relative block aspect-square overflow-hidden rounded-card bg-surface">
                {image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    priority={index < priorityCount}
                    sizes={scroll ? "(max-width: 768px) 44vw, 25vw" : "(max-width: 768px) 50vw, (max-width: 1536px) 33vw, 25vw"}
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="grid size-full place-items-center bg-chalk/60 font-display text-6xl text-ink/10">AS</span>
                )}
                {hover && (
                  <Image
                    src={hover}
                    alt=""
                    fill
                    sizes="(max-width: 1536px) 33vw, 25vw"
                    className="hidden bg-surface object-contain p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
                  />
                )}
                <span className="absolute start-2 top-2 flex flex-col items-start gap-1 font-heading text-[0.7rem] font-extrabold uppercase tracking-wider">
                  {p.discount_percent > 0 && (
                    <span className="badge-wrap">
                      <span className="badge-sale flex items-start bg-orange py-0.5 ps-1.5 pe-3 font-display text-sm italic leading-none tracking-wide text-ink sm:py-1 sm:ps-2.5 sm:pe-4 sm:text-xl" dir="ltr">
                        -{p.discount_percent}
                        <span className="ms-0.5 text-[0.6em] leading-[1.5]">%</span>
                      </span>
                    </span>
                  )}
                  {fresh && inStock(p) && (
                    <span className="badge-wrap">
                      <span className="badge-new flex items-center gap-1 bg-ink py-1 ps-1.5 pe-3 font-heading text-[0.58rem] font-black italic tracking-[0.12em] text-lime sm:gap-1.5 sm:py-1.5 sm:ps-2.5 sm:pe-4 sm:text-[0.7rem] sm:tracking-[0.14em]">
                        <span aria-hidden className="badge-dot size-1 rounded-full bg-lime sm:size-1.5" />
                        {t.newBadge}
                      </span>
                    </span>
                  )}
                  {inStock(p) && left > 0 && left <= 3 && <span className="border border-ink bg-surface px-2 py-1 text-ink">{t.lastPieces(left)}</span>}
                  {!inStock(p) && <span className="bg-ink px-2 py-1 text-chalk">{t.soldOut}</span>}
                </span>
                {colors.length > 0 && (
                  <span className="absolute bottom-2 start-2 z-[5] flex items-center gap-1.5 rounded-full bg-surface/90 px-2 py-1.5 shadow-sm ring-1 ring-black/10 backdrop-blur-sm sm:bottom-2.5 sm:start-2.5" aria-hidden>
                    {colors.map((c, i) => {
                      const soldOut = !c.variants.some((v) => v.stock > 0);
                      return (
                        <span
                          key={c.id}
                          title={c.name}
                          className={`size-3.5 rounded-full border border-black/25 transition-transform duration-200 group-hover:scale-125 sm:size-4 ${soldOut ? "opacity-30" : ""}`}
                          style={{ background: c.hex, transitionDelay: `${i * 40}ms` }}
                        />
                      );
                    })}
                    {p.product_colors.length > colors.length && <span className="tech text-[0.65rem] font-bold text-ink">+{p.product_colors.length - colors.length}</span>}
                  </span>
                )}
                {brand && <BrandCorner name={brand.name} logo={logo} accent={brandInfo(brand.name)?.accent} />}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-heading text-sm font-extrabold uppercase leading-snug tracking-wide">{p.name}</span>
                <Price cents={p.price_cents} discount={p.discount_percent} />
              </span>
            </Link>
            <FavoriteButton variant="icon" productId={p.id} slug={p.slug} userId={profile?.id ?? null} initial={favorites.has(p.id)} />
          </li>
        );
      })}
    </ul>
  );
}
