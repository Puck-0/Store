import Link from "next/link";
import { SignInPanel } from "@/components/sign-in-panel";
import { BrandHeroLogo } from "@/components/store/brand-hero-logo";
import { EmptyState } from "@/components/store/empty-state";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getFavorites } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { CHIP_ICONS } from "@/lib/chip-icons";

const pad = (n: number) => String(n).padStart(2, "0");

/** Favorites: the same dark header as the shop (big heart mark, count), then the saved pairs, then a row of ideas. */
export default async function FavoritesPage() {
  const t = await getT();
  const profile = await getProfile();
  const favorites = profile ? await getFavorites(profile.id) : [];
  const onSale = favorites.filter((p) => p.discount_percent > 0).length;

  // "You may also like": newest pairs that are not saved yet (featured first).
  const ideas = profile
    ? await getCatalog().then(({ products }) => {
        const saved = new Set(favorites.map((p) => p.id));
        const rest = products.filter((p) => !saved.has(p.id));
        return [...rest.filter((p) => p.is_featured), ...rest.filter((p) => !p.is_featured)].slice(0, 4);
      })
    : [];

  return (
    <main>
      <div className="on-frame texture-grid relative overflow-hidden bg-frame text-frame-fg">
        <div className="container-page flex flex-col gap-6 pb-8 pt-10 sm:pt-14">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-5 md:gap-y-6">
            <BrandHeroLogo brand={{ name: "heart" }} svg={CHIP_ICONS.heart} idKey="chip-heart" className="pointer-events-none col-span-2 col-start-1 row-start-1 me-4 justify-self-end md:col-span-1 md:col-start-2 md:me-0" />
            <h1 className="display relative z-10 col-start-1 row-start-2 min-w-0 text-[clamp(3.5rem,12vw,9rem)] italic md:row-span-2 md:row-start-1 md:self-center">{t.favorites}</h1>
            {profile && (
              <p className="tech col-start-2 row-start-2 justify-self-end pb-2 text-lg text-lime sm:pb-0 sm:text-2xl" aria-live="polite">
                {pad(favorites.length)} <span className="sr-only">{t.itemsN(favorites.length)}</span>
              </p>
            )}
          </div>
          {profile && favorites.length > 0 && (
            <ul className="flex flex-wrap gap-2 font-heading text-xs font-extrabold uppercase tracking-wider">
              <li className="rounded-full border border-white/25 px-3 py-1.5">
                <span className="tech text-lime">{pad(favorites.length)}</span> {t.saved}
              </li>
              {onSale > 0 && (
                <li>
                  <Link href="/products?sale=1" className="inline-block rounded-full bg-orange px-3 py-1.5 text-ink hover:bg-white">
                    <span className="tech">{pad(onSale)}</span> {t.onSale}
                  </Link>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <div className="container-page flex flex-col gap-14 py-8 sm:gap-20 sm:py-12">
        {!profile ? (
          <SignInPanel next="/favorites" as="h2" title={t.signInToSave} />
        ) : favorites.length ? (
          <ProductGrid products={favorites} />
        ) : (
          <EmptyState title={t.noFavorites} text={t.emptyFavSub} glyph="♡">
            <Link href="/products" className="btn-primary">
              {t.shopNow}
            </Link>
            <Link href="/products?sale=1" className="btn-light">
              {t.onSale}
            </Link>
          </EmptyState>
        )}

        {ideas.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="section-title">{t.related}</h2>
            <ProductGrid products={ideas} />
          </section>
        )}
      </div>
    </main>
  );
}
