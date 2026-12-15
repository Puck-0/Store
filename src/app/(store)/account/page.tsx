import Link from "next/link";
import { SignInPanel } from "@/components/sign-in-panel";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getFavorites, getOrders } from "@/lib/account";
import { getProfile } from "@/lib/auth";
import { getMoney } from "@/lib/settings";
import { addressLines } from "@/lib/shipping";
import type { OrderStatus } from "@/lib/types";

const badge: Record<OrderStatus, string> = {
  pending: "bg-foreground/10 text-foreground",
  paid: "bg-success text-white",
  shipped: "bg-accent text-accent-ink",
  cancelled: "bg-foreground/15 text-muted line-through",
};

export default async function AccountPage() {
  const t = await getT();
  const money = await getMoney();
  const profile = await getProfile();

  if (!profile) {
    return (
      <main className="container-page py-10 sm:py-16">
        <SignInPanel next="/account" title={t.myAccount} text={t.signInToCheckout} />
      </main>
    );
  }

  const [favorites, orders] = await Promise.all([getFavorites(profile.id), getOrders(profile.id)]);

  return (
    <main className="container-page flex flex-col gap-10 py-8 sm:py-12">
      <header className="flex flex-col gap-1">
        <h1 className="display text-6xl italic sm:text-8xl">{t.myAccount}</h1>
        <p className="font-heading font-extrabold">{profile.full_name}</p>
        <p className="text-muted">{profile.email}</p>
        <nav aria-label={t.myAccount} className="mt-4 flex gap-2">
          <a href="#orders" className="chip">{t.myOrders}</a>
          <a href="#favorites" className="chip">{t.favorites}</a>
        </nav>
      </header>

      <section id="orders" className="flex scroll-mt-24 flex-col gap-4">
        <h2 className="section-title text-3xl! sm:text-5xl!">{t.myOrders}</h2>
        {!orders.length && <p className="text-muted">{t.noOrders}</p>}
        <ul className="flex flex-col gap-3">
          {orders.map((o) => (
            <li key={o.id} className="flex flex-col gap-3 bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="tech text-sm uppercase text-muted">
                  #{o.id.slice(0, 8).toUpperCase()} · {new Date(o.created_at).toISOString().slice(0, 10)}
                </p>
                <span className={`px-2 py-1 font-heading text-[0.7rem] font-extrabold uppercase tracking-wider ${badge[o.status]}`}>{t.status[o.status]}</span>
              </div>
              <ul className="text-sm">
                {o.order_items.map((item) => (
                  <li key={item.id}>
                    <span className="tech">{item.quantity}</span> × {item.product_name} <span className="text-muted">({item.color_name}, {item.size})</span>
                  </li>
                ))}
              </ul>
              {o.ship_address && (
                <p className="text-sm text-muted">
                  {t.shipTo}: {addressLines(o.ship_name ?? null, o.ship_address).join(", ")}
                </p>
              )}
              <p className="border-t border-line pt-3 font-heading text-lg font-extrabold tabular-nums">{money(o.total_cents)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="favorites" className="flex scroll-mt-24 flex-col gap-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="section-title text-3xl! sm:text-5xl!">{t.favorites}</h2>
          <Link href="/favorites" className="text-sm font-semibold underline underline-offset-4">
            {t.viewAll}
          </Link>
        </div>
        {favorites.length ? <ProductGrid products={favorites.slice(0, 4)} /> : <p className="text-muted">{t.noFavorites}</p>}
      </section>
    </main>
  );
}
