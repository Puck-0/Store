import Link from "next/link";
import { AccountGuest } from "@/components/account/account-guest";
import { AccountHero } from "@/components/account/account-hero";
import { LanguageChips } from "@/components/account/language-chips";
import { MySize } from "@/components/account/my-size";
import { OrdersList, type OrderView } from "@/components/account/orders-list";
import { ProductGrid } from "@/components/store/product-grid";
import { accountCopy } from "@/i18n/account-copy";
import { sizeChart } from "@/i18n/info-pages";
import { getLocale, getT } from "@/i18n/server";
import { getFavorites, getOrders, getProductSlugs } from "@/lib/account";
import { accountStats, deliveryWindow, shortDate, tierFor, trackStep } from "@/lib/account-stats";
import { getProfile } from "@/lib/auth";
import { getMoney } from "@/lib/settings";
import { addressLines } from "@/lib/shipping";

export default async function AccountPage() {
  const t = await getT();
  const locale = await getLocale();
  const copy = accountCopy[locale];
  const profile = await getProfile();

  if (!profile) {
    return (
      <main>
        <AccountGuest copy={copy} />
      </main>
    );
  }

  const money = await getMoney();
  const [favorites, orders] = await Promise.all([getFavorites(profile.id), getOrders(profile.id)]);
  const variantIds = [...new Set(orders.flatMap((o) => o.order_items.map((i) => i.variant_id).filter((id): id is string => Boolean(id))))];
  const slugs = await getProductSlugs(variantIds);

  const stats = accountStats(orders);
  const tier = tierFor(stats.orders);
  const progressText = tier.next
    ? (tier.next.remaining === 1 ? copy.toNextOne : copy.toNext).replace("{n}", String(tier.next.remaining)).replace("{tier}", copy.tiers[tier.next.index])
    : copy.topLevel;

  const views: OrderView[] = orders.map((o) => {
    const step = trackStep(o.status);
    const window = deliveryWindow(o.created_at);
    return {
      id: o.id,
      shortId: o.id.slice(0, 8).toUpperCase(),
      dateLabel: shortDate(new Date(o.created_at), copy.months, true),
      status: o.status,
      statusLabel: t.status[o.status],
      totalLabel: money(o.total_cents),
      step,
      etaLabel:
        step !== null && step >= 1
          ? copy.eta.replace("{from}", shortDate(window.from, copy.months)).replace("{to}", shortDate(window.to, copy.months))
          : null,
      address: o.ship_address ? `${t.shipTo}: ${addressLines(o.ship_name ?? null, o.ship_address).join(", ")}` : null,
      items: o.order_items.map((i) => ({
        id: i.id,
        name: i.product_name,
        detail: `${i.color_name}, ${i.size}`,
        quantity: i.quantity,
        href: i.variant_id && slugs[i.variant_id] ? `/products/${slugs[i.variant_id]}` : null,
      })),
    };
  });

  const nav = [
    { id: "orders", label: copy.nav.orders },
    { id: "size", label: copy.nav.size },
    { id: "favorites", label: copy.nav.favorites },
    { id: "settings", label: copy.nav.settings },
  ];
  const help = [
    { href: "/shipping-returns", label: copy.helpLinks.shipping },
    { href: "/size-guide", label: copy.helpLinks.sizeGuide },
    { href: "/faq", label: copy.helpLinks.faq },
    { href: "/contact", label: copy.helpLinks.contact },
  ];

  return (
    <main className="flex flex-col">
      <AccountHero
        copy={copy}
        name={profile.full_name || profile.email || "—"}
        email={profile.full_name ? profile.email : null}
        avatarUrl={profile.avatar_url}
        sinceLabel={profile.created_at ? shortDate(new Date(profile.created_at), copy.months, true) : null}
        tierIndex={tier.index}
        progressText={progressText}
        stats={{ orders: stats.orders, items: stats.items, spent: money(stats.spentCents), favorites: favorites.length }}
      />

      <nav aria-label={t.myAccount} className="sticky top-16 z-30 border-b border-line bg-background/90 backdrop-blur">
        <div className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="chip shrink-0">
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-page flex flex-col gap-16 py-10 sm:py-14">
        <section id="orders" aria-labelledby="orders-h" className="flex scroll-mt-32 flex-col gap-6">
          <h2 id="orders-h" className="section-title text-3xl! sm:text-5xl!">{copy.ordersTitle}</h2>
          <OrdersList orders={views} copy={copy} />
        </section>

        <section id="size" aria-labelledby="size-h" className="flex scroll-mt-32 flex-col gap-6">
          <h2 id="size-h" className="section-title text-3xl! sm:text-5xl!">{copy.sizeTitle}</h2>
          <MySize sizes={sizeChart.map((s) => ({ eu: s.eu, cm: s.cm }))} copy={copy} />
        </section>

        <section id="favorites" aria-labelledby="fav-h" className="flex scroll-mt-32 flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 id="fav-h" className="section-title text-3xl! sm:text-5xl!">{t.favorites}</h2>
              <p className="text-muted">{copy.favoritesText}</p>
            </div>
            <Link href="/favorites" className="text-sm font-semibold underline underline-offset-4">
              {t.viewAll}
            </Link>
          </div>
          {favorites.length ? <ProductGrid products={favorites.slice(0, 4)} /> : <p className="text-muted">{t.noFavorites}</p>}
        </section>

        <section id="settings" aria-labelledby="set-h" className="flex scroll-mt-32 flex-col gap-6">
          <h2 id="set-h" className="section-title text-3xl! sm:text-5xl!">{copy.settingsTitle}</h2>
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-surface p-5 sm:p-8">
              <LanguageChips label={copy.language} />
            </div>
            <div className="flex flex-col gap-3 bg-surface p-5 sm:p-8">
              <p className="font-heading text-sm font-extrabold uppercase tracking-wider">{copy.help}</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {help.map((h) => (
                  <li key={h.href}>
                    <Link href={h.href} className="flex min-h-11 items-center justify-between gap-2 border border-line px-4 text-sm font-semibold transition-colors hover:border-ink hover:bg-lime/30">
                      {h.label} <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
