import Link from "next/link";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getAdminOrders } from "@/lib/orders";
import { getMoney } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";

const LOW_STOCK = 3;
const DAYS = 14;

type LowRow = { id: string; size: string; stock: number; product_colors: { name: string; products: { id: string; name: string } } };

export default async function AdminPage() {
  const access = await requireAdminPage();
  const t = await getT();
  const { a } = t;
  const money = await getMoney();
  const db = await createClient();
  const [{ data: products }, { data: low }, { orders }] = await Promise.all([
    db.from("products").select("id, is_published"),
    db.from("variants").select("id, size, stock, product_colors(name, products(id, name))").lte("stock", LOW_STOCK).order("stock").limit(10),
    getAdminOrders(access),
  ]);
  const sales = orders.filter((o) => o.status === "paid" || o.status === "shipped");
  const lowStock = (low ?? []) as unknown as LowRow[];

  // Sales per day for the last two weeks, from the real paid orders only.
  const today = new Date();
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - (DAYS - 1 - i)));
    return d.toISOString().slice(0, 10);
  });
  const perDay = days.map((day) => sales.filter((o) => o.created_at.slice(0, 10) === day).reduce((sum, o) => sum + o.total_cents, 0));
  const peak = Math.max(...perDay, 1);
  const hasSales = perDay.some((v) => v > 0);

  const cards = [
    { label: a.statProducts, value: String(products?.length ?? 0), href: "/admin/products" },
    { label: a.statPublished, value: String(products?.filter((p) => p.is_published).length ?? 0), href: "/admin/products" },
    { label: a.statOrders, value: String(orders.length), href: "/admin/orders" },
    { label: a.statSales, value: money(sales.reduce((sum, o) => sum + o.total_cents, 0)), href: "/admin/orders" },
    { label: a.statPending, value: String(orders.filter((o) => o.status === "pending").length), href: "/admin/orders?status=pending" },
    { label: a.statLow, value: String(lowStock.length), href: "/admin/inventory", warn: lowStock.length > 0 },
  ];

  return (
    <main className="flex flex-col gap-8">
      <h1 className="text-3xl font-extrabold">{a.overview}</h1>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => (
          <li key={card.label}>
            <Link href={card.href} className={`flex h-full flex-col justify-between gap-3 border bg-surface p-4 transition-colors hover:border-accent ${card.warn ? "border-orange" : "border-line"}`}>
              <span className="font-heading text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-muted">{card.label}</span>
              <span className="tech text-3xl leading-none">{card.value}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <section className="flex flex-col gap-4 border border-line bg-surface p-5">
          <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.15em]">{a.salesChart}</h2>
          {hasSales ? (
            <>
              <div role="img" aria-label={`${a.salesChart}: ${perDay.map((v, i) => `${days[i]} ${money(v)}`).join(", ")}`} className="flex h-40 items-end gap-1.5">
                {perDay.map((v, i) => (
                  <div key={days[i]} title={`${days[i]}: ${money(v)}`} className="flex h-full flex-1 items-end">
                    <div className={`w-full ${v ? "bg-accent" : "bg-foreground/10"}`} style={{ height: `${v ? Math.max(6, (v / peak) * 100) : 3}%` }} />
                  </div>
                ))}
              </div>
              <p className="tech flex justify-between text-xs text-muted">
                <span>{days[0].slice(5)}</span>
                <span>{days[DAYS - 1].slice(5)}</span>
              </p>
            </>
          ) : (
            <p className="py-10 text-center text-muted">{a.noSales}</p>
          )}
        </section>

        <section className="flex flex-col gap-3 border border-line bg-surface p-5">
          <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.15em]">{a.lowStock}</h2>
          {!lowStock.length && <p className="text-sm text-muted">{a.nothingLow}</p>}
          <ul className="divide-y divide-line">
            {lowStock.map((v) => (
              <li key={v.id}>
                <Link href={`/admin/products/${v.product_colors.products.id}`} className="flex items-center justify-between gap-3 py-2 text-sm hover:text-accent">
                  <span>
                    {v.product_colors.products.name} · {v.product_colors.name} · <span className="tech">{v.size}</span>
                  </span>
                  <span className={`shrink-0 px-2 py-0.5 font-heading text-xs font-extrabold ${v.stock === 0 ? "bg-danger text-white" : "bg-orange text-ink"}`}>{v.stock === 0 ? t.soldOut : a.left(v.stock)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="flex flex-col gap-3 border border-line bg-surface p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.15em]">{a.recentOrders}</h2>
          <Link href="/admin/orders" className="text-sm font-semibold underline underline-offset-4">{t.viewAll}</Link>
        </div>
        {!orders.length && <p className="text-sm text-muted">{a.noOrdersYet}</p>}
        <ul className="divide-y divide-line">
          {orders.slice(0, 5).map((o) => (
            <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm">
              <span className="font-semibold">{o.profiles?.full_name ?? o.profiles?.email}</span>
              <span className="tech text-muted">{o.created_at.slice(0, 10)}</span>
              <span className="tabular-nums">{money(o.total_cents)}</span>
              <span className="font-heading text-xs font-extrabold uppercase">{t.status[o.status as keyof typeof t.status] ?? o.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
