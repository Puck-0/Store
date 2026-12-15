import Link from "next/link";
import { SignInPanel } from "@/components/sign-in-panel";
import { EmptyState } from "@/components/store/empty-state";
import { FavoritesStats } from "@/components/store/favorites-stats";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getFavorites } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { finalPrice } from "@/lib/pricing";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Favorites has its own look inside the shop's language: an electric-blue header with the title and a giant outlined counter,
 * a slanted lime tape drifting across it, the totals of the saved pairs on a white strip, then the grid and a row of ideas.
 */
export default async function FavoritesPage() {
  const t = await getT();
  const profile = await getProfile();
  const favorites = profile ? await getFavorites(profile.id) : [];

  const totalCents = favorites.reduce((sum, p) => sum + finalPrice(p.price_cents, p.discount_percent), 0);
  const savedCents = favorites.reduce((sum, p) => sum + (p.price_cents - finalPrice(p.price_cents, p.discount_percent)), 0);

  // "You may also like": newest pairs that are not saved yet (featured first).
  const ideas = profile
    ? await getCatalog().then(({ products }) => {
        const saved = new Set(favorites.map((p) => p.id));
        const rest = products.filter((p) => !saved.has(p.id));
        return [...rest.filter((p) => p.is_featured), ...rest.filter((p) => !p.is_featured)].slice(0, 4);
      })
    : [];

  const phrases = [t.favorites, t.saved];
  const half = Array.from({ length: 8 }, (_, i) => phrases[i % phrases.length]);
  const tape = (hidden: boolean) =>
    half.map((p, i) => (
      <li key={`${p}-${i}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pe-6">
        <span className="display text-2xl italic sm:text-4xl">{p}</span>
        <span aria-hidden className="text-xl sm:text-3xl">♥</span>
      </li>
    ));

  return (
    <main className="overflow-x-clip">
      <div className="relative isolate bg-blue text-white">
        {/* giant outlined counter: the page's own picture */}
        <span
          aria-hidden
          className="display pointer-events-none absolute -end-2 -top-6 -z-10 select-none text-[13rem] italic leading-none text-transparent [-webkit-text-stroke:2px_rgb(255_255_255/0.3)] sm:-top-10 sm:text-[24rem]"
        >
          {profile ? pad(favorites.length) : "♡"}
        </span>
        <div className="container-page flex flex-col gap-3 pb-20 pt-10 sm:pb-28 sm:pt-16">
          <p className="eyebrow text-lime">{t.saved}</p>
          <h1 className="display text-[clamp(3.25rem,12vw,9rem)] italic">{t.favorites}</h1>
          {profile && favorites.length > 0 && (
            <Link href="/products?sale=1" className="mt-2 w-fit font-heading text-xs font-extrabold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-lime">
              {t.onSale} →
            </Link>
          )}
        </div>

        {/* lime tape across the bottom edge of the header */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2 -rotate-[2deg] overflow-hidden bg-lime py-2 text-ink shadow-[0_6px_0_0_var(--ink)] sm:py-3">
          <div className="brand-marquee">
            <ul className="brand-track" style={{ animationDuration: "40s" }}>
              {tape(false)}
              {tape(true)}
            </ul>
          </div>
        </div>
      </div>

      {profile && favorites.length > 0 && (
        <div className="bg-surface pt-10 sm:pt-12">
          <FavoritesStats count={favorites.length} totalCents={totalCents} savedCents={savedCents} labels={{ saved: t.saved, total: t.total, discount: t.discount }} />
        </div>
      )}

      <div className="container-page flex flex-col gap-14 pb-10 pt-14 sm:gap-20 sm:pb-14 sm:pt-20">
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
