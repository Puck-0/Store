import Link from "next/link";
import { Icon, type IconName } from "@/components/admin/icons";
import { adminUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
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
  const ui = adminUi[await getLocale()];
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
  const total14 = perDay.reduce((s, v) => s + v, 0);
  const last7 = perDay.slice(7).reduce((s, v) => s + v, 0);
  const prev7 = perDay.slice(0, 7).reduce((s, v) => s + v, 0);
  const delta = prev7 > 0 ? Math.round(((last7 - prev7) / prev7) * 100) : null;
  // Best sellers: pairs sold per product across the loaded paid orders.
  const sold = new Map<string, number>();
  for (const o of sales) for (const i of o.order_items) sold.set(i.product_name, (sold.get(i.product_name) ?? 0) + i.quantity);
  const best = [...sold.entries()].sort((x, y) => y[1] - x[1]).slice(0, 4);
  const bestMax = Math.max(...best.map(([, n]) => n), 1);

  const count = (status: string) => orders.filter((o) => o.status === status).length;
  const lane: { label: string; status: string; icon: IconName }[] = [
    { label: ui.waiting, status: "pending", icon: "clock" },
    { label: ui.ship, status: "paid", icon: "truck" },
    { label: ui.sent, status: "shipped", icon: "check" },
  ];
  const actions: { label: string; hint: string; href: string; icon: IconName }[] = [
    { label: ui.addProduct, hint: ui.addHint, href: "/admin/products/new", icon: "plus" },
    { label: a.navInventory, hint: ui.stockHint, href: "/admin/inventory", icon: "inventory" },
    { label: a.navCoupons, hint: ui.couponHint, href: "/admin/coupons", icon: "coupons" },
    { label: a.navEvents, hint: ui.eventHint, href: "/admin/events", icon: "events" },
  ];
  const stats: [string, string | number][] = [
    [a.statSales, money(sales.reduce((sum, o) => sum + o.total_cents, 0))],
    [a.statOrders, orders.length],
    [a.statProducts, products?.length ?? 0],
    [a.statPublished, products?.filter((p) => p.is_published).length ?? 0],
  ];
  const card = "rounded-2xl border border-line bg-surface p-5";
  const h2 = "font-heading text-base font-extrabold";

  return (
    <main className="flex flex-col gap-5">
      <section className="on-frame texture-grid flex flex-col gap-5 rounded-3xl bg-frame p-5 text-frame-fg sm:p-8">
        <div>
          <h1 className="display text-4xl sm:text-5xl">{ui.today}</h1>
          {!count("paid") && !lowStock.length && <p className="pt-2 text-lime">{ui.calm}</p>}
        </div>
        {/* The order's journey: each stop opens that filtered list. */}
        <ol className="grid grid-cols-3 gap-2">
          {lane.map((l) => {
            const hot = l.status === "paid" && count("paid") > 0;
            return (
              <li key={l.status}>
                <Link href={`/admin/orders?status=${l.status}`} className={`flex h-full flex-col gap-2 rounded-2xl p-3 transition-transform hover:-translate-y-1 sm:p-4 ${hot ? "bg-lime text-ink" : "bg-white/10"}`}>
                  <Icon name={l.icon} className="size-6" />
                  <span className="tech text-4xl leading-none sm:text-6xl">{count(l.status)}</span>
                  <span className="text-xs font-semibold sm:text-sm">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {actions.map((x) => (
          <li key={x.href}>
            <Link href={x.href} className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent">
              <span className="grid size-12 place-items-center rounded-full bg-accent text-accent-ink group-hover:bg-ink group-hover:text-lime"><Icon name={x.icon} className="size-6" /></span>
              <span className="font-heading text-sm font-extrabold">{x.label}<span className="block font-sans text-xs font-normal text-muted">{x.hint}</span></span>
            </Link>
          </li>
        ))}
      </ul>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="tech text-2xl">{value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${card} flex flex-col gap-4`}>
        <h2 className={h2}>{ui.days}</h2>
        {hasSales ? (
          <div role="img" aria-label={`${ui.days}: ${perDay.map((v, i) => `${days[i]} ${money(v)}`).join(", ")}`} className="flex h-44 items-end gap-1.5">
            {perDay.map((v, i) => (
              <div key={days[i]} title={`${days[i]}: ${money(v)}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div className={`w-full rounded-t-full ${v === peak ? "bg-orange" : v ? "bg-accent" : "bg-foreground/10"}`} style={{ height: `${v ? Math.max(6, (v / peak) * 85) : 3}%` }} />
                <span className="tech text-[0.6rem] text-muted">{days[i].slice(8)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-muted">{a.noSales}</p>
        )}
        {hasSales && (
          <dl className="grid grid-cols-3 gap-3 border-t border-line pt-4">
            <div>
              <dt className="text-xs text-muted">{ui.total}</dt>
              <dd className="tech text-lg sm:text-2xl">{money(total14)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{ui.avg}</dt>
              <dd className="tech text-lg sm:text-2xl">{money(Math.round(total14 / DAYS))}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{ui.week}</dt>
              <dd className="tech text-lg sm:text-2xl">{money(last7)}</dd>
              <dd className={`text-xs font-bold ${delta === null ? "text-muted" : delta >= 0 ? "text-success" : "text-danger"}`} dir="ltr">
                {delta === null ? ui.noPrev : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta)}% ${ui.vsPrev}`}
              </dd>
            </div>
          </dl>
        )}
      </section>

      <section className={`${card} flex flex-col gap-3`}>
        <h2 className={`${h2} flex items-center gap-2`}><Icon name="star" className="size-5 text-orange" />{ui.best}</h2>
        {!best.length && <p className="text-sm text-muted">{ui.noBest}</p>}
        <ol className="flex flex-col gap-3">
          {best.map(([name, n], i) => (
            <li key={name} className="flex items-center gap-3">
              <span className="tech grid size-9 shrink-0 place-items-center rounded-full bg-ink text-chalk">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3 text-sm">
                  <strong className="truncate">{name}</strong>
                  <span className="tech shrink-0 text-muted">{n} {ui.pairs}</span>
                </span>
                <span aria-hidden className="mt-1 block h-2 rounded-full bg-foreground/10">
                  <span className={`block h-full rounded-full ${i === 0 ? "bg-orange" : "bg-accent"}`} style={{ width: `${Math.max(8, (n / bestMax) * 100)}%` }} />
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${card} flex flex-col gap-3`}>
        <h2 className={h2}>{a.lowStock}</h2>
        {!lowStock.length && <p className="text-sm text-muted">{a.nothingLow}</p>}
        {/* Shoebox end labels: the size is what you read first. */}
        <ul className="grid gap-2 sm:grid-cols-2">
          {lowStock.map((v) => (
            <li key={v.id}>
              <Link href={`/admin/products/${v.product_colors.products.id}`} className="flex h-full items-stretch overflow-hidden rounded-lg border-2 border-ink text-sm hover:border-accent">
                <span className="tech grid w-14 shrink-0 place-items-center bg-ink text-2xl text-chalk">{v.size}</span>
                <span className="min-w-0 flex-1 px-3 py-2 font-semibold">{v.product_colors.products.name}<span className="block text-xs font-normal text-muted">{v.product_colors.name}</span></span>
                <span className={`grid place-items-center px-3 text-xs font-extrabold ${v.stock === 0 ? "bg-danger text-white" : "bg-orange text-ink"}`}>{v.stock === 0 ? t.soldOut : a.left(v.stock)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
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
