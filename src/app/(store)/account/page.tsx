import Link from "next/link";
import { AccountNav } from "@/components/account/account-nav";
import { AccountSettings } from "@/components/account/account-settings";
import { SectionHead } from "@/components/account/section-head";
import { AccountGuest } from "@/components/account/account-guest";
import { AccountHero } from "@/components/account/account-hero";
import { MemberPerks, type PerksView } from "@/components/account/member-perks";
import { MySize } from "@/components/account/my-size";
import { OrdersList, type OrderView } from "@/components/account/orders-list";
import { ProductGrid } from "@/components/store/product-grid";
import { accountCopy } from "@/i18n/account-copy";
import { sizeChart } from "@/i18n/info-pages";
import { getLocale, getT } from "@/i18n/server";
import { getFavorites, getOrders, getProductSlugs } from "@/lib/account";
import { accountStats, deliveryWindow, shortDate, tierFor, trackStep } from "@/lib/account-stats";
import { getProfile } from "@/lib/auth";
import { getMemberPerks } from "@/lib/member";
import { getMoney, getSettings } from "@/lib/settings";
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
  // The database decides the level and its discount once phase 13 is installed; until then the level is only a badge.
  const [perks, settings] = await Promise.all([getMemberPerks(profile.id), getSettings()]);
  const local = tierFor(stats.orders);
  const level = perks ? perks.member.level : local.index;
  const nextTier = perks ? perks.tiers.find((x) => x.level > level) : null;
  const next = perks ? (nextTier ? { index: nextTier.level, remaining: Math.max(1, nextTier.min_orders - perks.member.orders) } : null) : local.next;
  const progressText = next
    ? (next.remaining === 1 ? copy.toNextOne : copy.toNext).replace("{n}", String(next.remaining)).replace("{tier}", copy.tiers[next.index] ?? "")
    : copy.topLevel;
  const note = perks ? (perks.member.percent > 0 ? copy.perks.heroNote.replace("{p}", String(perks.member.percent)) : copy.perks.heroNoteStart) : copy.levelNote;

  const perksView: PerksView | null = perks
    ? {
        level,
        orders: perks.member.orders,
        tiers: perks.tiers.map((x) => ({ level: x.level, minOrders: x.min_orders, percent: x.percent })),
        names: [...copy.tiers],
        friend: perks.friend,
        rewards: perks.rewards.map((r) => ({
          code: r.code,
          percent: r.percent,
          used: r.used,
          untilLabel: r.expires_at ? shortDate(new Date(r.expires_at), copy.months, true) : null,
        })),
        rewardPercent: perks.friend?.reward_percent ?? null,
        storeName: settings.name,
      }
    : null;

  const views: OrderView[] = orders.map((o) => {
    const step = trackStep(o.status);
    const window = deliveryWindow(o.created_at);
    const subtotal = o.order_items.reduce((n, i) => n + i.unit_price_cents * i.quantity, 0);
    const diff = o.total_cents - subtotal;
    return {
      id: o.id,
      shortId: o.id.slice(0, 8).toUpperCase(),
      dateLabel: shortDate(new Date(o.created_at), copy.months, true),
      status: o.status,
      statusLabel: t.status[o.status],
      totalLabel: money(o.total_cents),
      subtotalLabel: money(subtotal),
      adjustLabel: diff === 0 ? null : diff > 0 ? `+${money(diff)}` : `−${money(-diff)}`,
      couponCode: o.coupon_code,
      step,
      etaLabel:
        step !== null && step >= 1
          ? copy.eta.replace("{from}", shortDate(window.from, copy.months)).replace("{to}", shortDate(window.to, copy.months))
          : null,
      address: o.ship_address ? addressLines(o.ship_name ?? null, o.ship_address).join(", ") : null,
      items: o.order_items.map((i) => ({
        id: i.id,
        name: i.product_name,
        detail: `${i.color_name}, ${i.size}`,
        quantity: i.quantity,
        priceLabel: money(i.unit_price_cents * i.quantity),
        href: i.variant_id && slugs[i.variant_id] ? `/products/${slugs[i.variant_id]}` : null,
      })),
    };
  });

  const nav = [
    { id: "orders", label: copy.nav.orders },
    ...(perksView ? [{ id: "perks", label: copy.perks.nav }] : []),
    { id: "size", label: copy.nav.size },
    { id: "favorites", label: copy.nav.favorites },
    { id: "settings", label: copy.nav.settings },
  ];
  const help = [
    { id: "shipping", href: "/shipping-returns", label: copy.helpLinks.shipping },
    { id: "sizeGuide", href: "/size-guide", label: copy.helpLinks.sizeGuide },
    { id: "faq", href: "/faq", label: copy.helpLinks.faq },
    { id: "contact", href: "/contact", label: copy.helpLinks.contact },
  ];
  const displayName = profile.full_name || profile.email || "—";

  return (
    <main className="flex flex-col">
      <AccountHero
        copy={copy}
        storeName={settings.name}
        name={displayName}
        email={profile.full_name ? profile.email : null}
        avatarUrl={profile.avatar_url}
        sinceLabel={profile.created_at ? shortDate(new Date(profile.created_at), copy.months, true) : null}
        tierIndex={level}
        progressText={progressText}
        note={note}
        stats={{ orders: stats.orders, items: stats.items, spent: money(stats.spentCents), favorites: favorites.length }}
      />

      <AccountNav items={nav} label={t.myAccount} />

      <section id="orders" aria-labelledby="orders-h" className="rc-desk on-frame scroll-mt-28">
        <div className="container-page flex flex-col gap-8 py-12 sm:py-16">
          <SectionHead n="01" id="orders-h" title={copy.ordersTitle} dark />
          <OrdersList orders={views} copy={copy} storeName={settings.name} />
        </div>
      </section>

      <div className="container-page flex flex-col gap-16 py-10 sm:py-14">
        {perksView && (
          <section id="perks" aria-labelledby="perks-h" className="flex scroll-mt-32 flex-col gap-6">
            <SectionHead n="02" id="perks-h" title={copy.perks.title} />
            <MemberPerks view={perksView} copy={copy} />
          </section>
        )}

        <section id="size" aria-labelledby="size-h" className="flex scroll-mt-32 flex-col gap-6">
          <SectionHead n={perksView ? "03" : "02"} id="size-h" title={copy.sizeTitle} />
          <MySize sizes={sizeChart.map((s) => ({ eu: s.eu, cm: s.cm }))} copy={copy} />
        </section>

        <section id="favorites" aria-labelledby="fav-h" className="flex scroll-mt-32 flex-col gap-6">
          <SectionHead n={perksView ? "04" : "03"} id="fav-h" title={t.favorites}>
            <Link href="/favorites" className="text-sm font-semibold underline underline-offset-4">
              {t.viewAll}
            </Link>
          </SectionHead>
          <p className="-mt-2 text-muted">{copy.favoritesText}</p>
          {favorites.length ? <ProductGrid products={favorites.slice(0, 4)} /> : <p className="text-muted">{t.noFavorites}</p>}
        </section>

        <section id="settings" aria-labelledby="set-h" className="flex scroll-mt-32 flex-col gap-6">
          <SectionHead n={perksView ? "05" : "04"} id="set-h" title={copy.settingsTitle} />
          <AccountSettings copy={copy} name={displayName} email={profile.full_name ? profile.email : null} avatarUrl={profile.avatar_url} help={help} />
        </section>
      </div>
    </main>
  );
}
