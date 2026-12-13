import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { getFavoriteIds } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { inStock } from "@/lib/catalog-filter";
import type { CatalogProduct } from "@/lib/types";
import { FavoriteButton } from "./favorite-button";
import { Price } from "./price";

const FRESH_DAYS = 14;

/** `shop` = 2/3/4 columns (beside the filters); `wide` = 2/4 columns for home sections. */
export async function ProductGrid({ products, layout = "wide", priorityCount = 0 }: { products: CatalogProduct[]; layout?: "shop" | "wide"; priorityCount?: number }) {
  const t = await getT();
  const profile = await getProfile();
  const favorites = profile ? await getFavoriteIds(profile.id) : new Set<string>();
  const now = new Date().getTime();
  const cols = layout === "shop" ? "grid-cols-2 md:grid-cols-3 2xl:grid-cols-4" : "grid-cols-2 lg:grid-cols-4";

  return (
    <ul className={`grid gap-x-3 gap-y-8 sm:gap-x-5 ${cols}`}>
      {products.map((p, index) => {
        const first = p.product_colors[0];
        const image = p.product_colors.flatMap((c) => c.images)[0];
        const hover = first?.images[1];
        const colors = p.product_colors.slice(0, 5);
        const fresh = p.created_at ? now - new Date(p.created_at).getTime() < FRESH_DAYS * 86_400_000 : false;
        return (
          <li key={p.id} className="group relative">
            <Link href={`/products/${p.slug}`} className="flex flex-col gap-3">
              <span className="relative block aspect-square overflow-hidden rounded-card bg-surface">
                {image ? (
                  <Image
                    src={image}
                    alt=""
                    fill
                    priority={index < priorityCount}
                    sizes="(max-width: 768px) 50vw, (max-width: 1536px) 33vw, 25vw"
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
                  {p.discount_percent > 0 && <span className="tech bg-orange px-2 py-1 text-ink">-{p.discount_percent}%</span>}
                  {fresh && inStock(p) && <span className="bg-lime px-2 py-1 text-ink">{t.newBadge}</span>}
                  {!inStock(p) && <span className="bg-ink px-2 py-1 text-chalk">{t.soldOut}</span>}
                </span>
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-heading text-sm font-extrabold uppercase leading-snug tracking-wide">{p.name}</span>
                {colors.length > 1 && (
                  <span className="flex items-center gap-1" aria-hidden>
                    {colors.map((c) => (
                      <span key={c.id} className="size-3 rounded-full border border-black/20" style={{ background: c.hex }} />
                    ))}
                    {p.product_colors.length > colors.length && <span className="tech text-xs text-muted">+{p.product_colors.length - colors.length}</span>}
                  </span>
                )}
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
