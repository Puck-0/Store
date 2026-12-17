import { PageHeader } from "@/components/admin/page-header";
import Link from "next/link";
import { ActionForm } from "@/components/admin/action-form";
import { CopyButton } from "@/components/admin/copy-button";
import { adminUi, ordUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getAdminOrders } from "@/lib/orders";
import { getMoney } from "@/lib/settings";
import { addressLines } from "@/lib/shipping";
import { setOrderStatus } from "./actions";

const STATUSES = ["pending", "paid", "shipped", "cancelled"] as const;
const badge: Record<string, string> = {
  pending: "bg-orange text-ink",
  paid: "bg-success text-white",
  shipped: "bg-accent text-accent-ink",
  cancelled: "bg-foreground/15 text-muted",
};
const edge: Record<string, string> = { pending: "border-s-orange", paid: "border-s-success", shipped: "border-s-blue", cancelled: "border-s-line" };
const STEPS = ["pending", "paid", "shipped"] as const;

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const access = await requireAdminPage();
  const t = await getT();
  const { a } = t;
  const money = await getMoney();
  const locale = await getLocale();
  const ui = adminUi[locale];
  const text = ordUi[locale];
  const date = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { day: "numeric", month: "short", year: "numeric" });
  const params = await searchParams;
  const one = (k: string) => String((Array.isArray(params[k]) ? params[k][0] : params[k]) ?? "");
  const status = STATUSES.find((s) => s === one("status")) ?? "";
  const q = one("q").trim().toLowerCase().slice(0, 80);

  const { orders: all, failed } = await getAdminOrders(access);
  const orders = all.filter(
    (o) => (!status || o.status === status) && (!q || `${o.profiles?.email ?? ""} ${o.profiles?.full_name ?? ""} ${o.ship_name ?? ""}`.toLowerCase().includes(q)),
  );
  const count = (s: string) => all.filter((o) => o.status === s).length;
  const revenue = all.filter((o) => o.status === "paid" || o.status === "shipped").reduce((sum, o) => sum + o.total_cents, 0);
  const href = (value: string) => (value ? `/admin/orders?status=${value}` : "/admin/orders");
  const tiles = [
    { s: "pending", label: ui.waiting, color: "text-orange" },
    { s: "paid", label: ui.ship, color: "text-lime" },
    { s: "shipped", label: ui.sent, color: "text-frame-fg" },
  ];

  return (
    <main className="flex flex-col gap-5">
      <PageHeader icon="orders" title={a.ordersTitle} />

      {!failed && (
        <section className="on-frame texture-grid flex flex-col gap-4 rounded-3xl bg-frame p-4 text-frame-fg sm:p-6">
          <p>
            <span className="block text-sm text-frame-muted">{text.revenue}</span>
            <span className="font-heading text-3xl font-extrabold tabular-nums">{money(revenue)}</span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            {tiles.map((x) => (
              <Link key={x.s} href={href(x.s)} aria-current={status === x.s} className="flex flex-col rounded-2xl border border-white/15 p-3 hover:bg-white/10 aria-[current=true]:border-lime aria-[current=true]:bg-white/10">
                <span className={`tech text-4xl leading-none ${x.color}`}>{count(x.s)}</span>
                <span className="mt-1 text-xs text-frame-muted">{x.label}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {["", ...STATUSES].map((value) => (
          <Link key={value} href={href(value)} aria-current={status === value} className="chip">
            {value ? t.status[value as (typeof STATUSES)[number]] : a.filterAll}
            <span className="tech ms-1.5">{value ? count(value) : all.length}</span>
          </Link>
        ))}
        <form action="/admin/orders" className="w-full sm:ms-auto sm:w-64">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" type="search" defaultValue={q} placeholder={a.searchOrders} aria-label={a.searchOrders} className="field mt-0!" />
        </form>
      </div>

      {failed && <p role="alert" className="text-danger">{a.ordersLoadFailed}</p>}
      {!failed && !orders.length && <p className="py-8 text-center text-muted">{all.length ? text.none : a.noOrdersYet}</p>}

      <ul className="flex flex-col gap-3">
        {orders.map((o) => (
          <li key={o.id} className={`overflow-hidden rounded-2xl border border-s-4 border-line bg-surface ${edge[o.status] ?? ""}`}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 hover:bg-foreground/5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-heading text-lg font-extrabold uppercase text-chalk">
                  {(o.profiles?.full_name || o.profiles?.email || "?").slice(0, 1)}
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block truncate">{o.profiles?.full_name ?? o.profiles?.email}</strong>
                  <span className="block text-xs text-muted">
                    {date.format(new Date(o.created_at))}
                    <span className="ms-3">{text.pieces}: {o.order_items.reduce((n, i) => n + i.quantity, 0)}</span>
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="font-heading font-extrabold tabular-nums">{money(o.total_cents)}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badge[o.status] ?? ""}`}>{t.status[o.status as keyof typeof t.status] ?? o.status}</span>
                </span>
                <span aria-hidden className="text-muted transition-transform group-open:rotate-180">▾</span>
              </summary>
              {o.status !== "cancelled" && (
                <ol className="grid grid-cols-3 gap-1 border-t border-line px-4 pt-4">
                  {STEPS.map((step, i) => {
                    const done = i <= STEPS.indexOf(o.status as (typeof STEPS)[number]);
                    return (
                      <li key={step} aria-current={o.status === step ? "step" : undefined} className={`border-t-4 pt-1 text-xs ${done ? "border-blue font-bold" : "border-line text-muted"}`}>
                        {t.status[step]}
                      </li>
                    );
                  })}
                </ol>
              )}
              <div className="grid gap-5 p-4 md:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-muted">{o.profiles?.email}</p>
                  {o.ship_address && (
                    <p className="text-sm">
                      <strong>{t.shipTo}</strong>
                      {addressLines(o.ship_name ?? null, o.ship_address).map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                      {o.ship_phone && <span className="block">{o.ship_phone}</span>}
                    </p>
                  )}
                  {o.ship_address && (
                    <CopyButton
                      label={text.copy}
                      done={text.copied}
                      text={[...addressLines(o.ship_name ?? null, o.ship_address), o.ship_phone].filter(Boolean).join("\n")}
                    />
                  )}
                  {o.coupon_code && (
                    <p className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-muted">{text.code}</span>
                      <span className="tech rounded-full bg-ink px-3 py-0.5 text-lime" dir="ltr">{o.coupon_code}</span>
                    </p>
                  )}
                  <ul className="divide-y divide-line rounded-xl bg-background px-3 text-sm">
                    {o.order_items.map((item) => (
                      <li key={item.id} className="flex items-center gap-3 py-2">
                        <span className="tech shrink-0 text-lg">{item.quantity}×</span>
                        <span className="min-w-0 flex-1">
                          <strong className="block">{item.product_name}</strong>
                          <span className="text-xs text-muted">{item.color_name} / {item.size}</span>
                        </span>
                        <span className="shrink-0 tabular-nums">{money(item.unit_price_cents)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  {o.status === "paid" && (
                    <ActionForm action={setOrderStatus.bind(null, o.id)} submit={a.markShipped} className="flex flex-col gap-2">
                      <input type="hidden" name="status" value="shipped" />
                    </ActionForm>
                  )}
                  <ActionForm action={setOrderStatus.bind(null, o.id)} submit={a.updateStatus} className="flex flex-col gap-2">
                    <label>
                      {a.statusLabel}
                      <select name="status" defaultValue={o.status} className="field">
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{t.status[s]}</option>
                        ))}
                      </select>
                    </label>
                    {(o.status === "paid" || o.status === "shipped") && <p className="border-s-4 border-orange pl-3 text-xs text-muted">{a.cancelWarn}</p>}
                  </ActionForm>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}
