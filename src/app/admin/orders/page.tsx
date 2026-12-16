import Link from "next/link";
import { ActionForm } from "@/components/admin/action-form";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getAdminOrders } from "@/lib/orders";
import { getMoney } from "@/lib/settings";
import { addressLines } from "@/lib/shipping";
import { setOrderStatus } from "./actions";

const STATUSES = ["pending", "paid", "shipped", "cancelled"] as const;
const badge: Record<string, string> = {
  pending: "bg-foreground/10",
  paid: "bg-success text-white",
  shipped: "bg-accent text-accent-ink",
  cancelled: "bg-foreground/15 text-muted line-through",
};

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const access = await requireAdminPage();
  const t = await getT();
  const { a } = t;
  const money = await getMoney();
  const params = await searchParams;
  const one = (k: string) => String((Array.isArray(params[k]) ? params[k][0] : params[k]) ?? "");
  const status = STATUSES.find((s) => s === one("status")) ?? "";
  const q = one("q").trim().toLowerCase().slice(0, 80);

  const { orders: all, failed } = await getAdminOrders(access);
  const orders = all.filter(
    (o) => (!status || o.status === status) && (!q || `${o.profiles?.email ?? ""} ${o.profiles?.full_name ?? ""} ${o.ship_name ?? ""}`.toLowerCase().includes(q)),
  );
  const tab = (value: string, label: string) => (
    <Link key={value} href={value ? `/admin/orders?status=${value}` : "/admin/orders"} aria-current={status === value} className="chip">
      {label}
    </Link>
  );

  return (
    <main className="flex flex-col gap-5">
      <h1 className="text-3xl font-extrabold">{a.ordersTitle}</h1>
      <div className="flex flex-wrap items-center gap-2">
        {tab("", a.filterAll)}
        {STATUSES.map((s) => tab(s, t.status[s]))}
        <form action="/admin/orders" className="ms-auto flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" type="search" defaultValue={q} placeholder={a.searchOrders} aria-label={a.searchOrders} className="field mt-0 w-56" />
        </form>
      </div>

      {failed && <p role="alert" className="text-danger">{a.ordersLoadFailed}</p>}
      {!failed && !orders.length && <p className="text-muted">{a.noOrdersYet}</p>}

      <ul className="flex flex-col gap-2">
        {orders.map((o) => (
          <li key={o.id} className="border border-line bg-surface">
            <details className="group">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-1 p-4 [&::-webkit-details-marker]:hidden">
                <strong className="min-w-40 flex-1">{o.profiles?.full_name ?? o.profiles?.email}</strong>
                <span className="tech text-sm text-muted">{o.created_at.slice(0, 10)}</span>
                <span className="font-heading font-extrabold tabular-nums">{money(o.total_cents)}</span>
                <span className={`px-2 py-1 font-heading text-[0.7rem] font-extrabold uppercase tracking-wider ${badge[o.status] ?? ""}`}>{t.status[o.status as keyof typeof t.status] ?? o.status}</span>
              </summary>
              <div className="grid gap-5 border-t border-line p-4 md:grid-cols-2">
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
                  <ul className="text-sm">
                    {o.order_items.map((item) => (
                      <li key={item.id}>
                        <span className="tech">{item.quantity}</span> × {item.product_name} ({item.color_name}, {item.size}) · {money(item.unit_price_cents)}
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
