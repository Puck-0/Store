import Link from "next/link";
import { OrderStatusRefresh } from "@/components/store/order-status-refresh";
import { TestBanner } from "@/components/test-banner";
import { getT } from "@/i18n/server";
import { getProfile } from "@/lib/auth";
import { isTestPayments } from "@/lib/payments";
import { getMoney } from "@/lib/settings";
import { addressLines } from "@/lib/shipping";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/lib/types";

export default async function CheckoutSuccess({ searchParams }: PageProps<"/checkout/success">) {
  const { order: orderId } = await searchParams;
  const t = await getT();
  const money = await getMoney();
  const profile = await getProfile();
  const valid = typeof orderId === "string" && /^[0-9a-f-]{36}$/.test(orderId);

  const { data } =
    profile && valid
      ? await (await createClient())
          .from("orders")
          .select("id, status, total_cents, ship_name, ship_address, order_items(*)")
          .eq("id", orderId)
          .eq("user_id", profile.id)
          .maybeSingle()
      : { data: null };
  const order = data as unknown as Pick<Order, "id" | "status" | "total_cents" | "ship_name" | "ship_address" | "order_items"> | null;

  const paid = order?.status === "paid" || order?.status === "shipped";
  const test = isTestPayments();

  return (
    <main className="container-page flex max-w-3xl flex-col gap-6 py-10 sm:py-16">
      <TestBanner />
      {!order && <p className="display text-5xl">{t.orderNotFound}</p>}
      {order && paid && (
        <>
          <p className="eyebrow text-success">✓ {test ? t.testOrder : t.orderConfirmedTitle}</p>
          <h1 className="display text-5xl italic sm:text-7xl">{test ? t.orderConfirmedTitle : t.orderConfirmed}</h1>
        </>
      )}
      {order?.status === "pending" && (
        <div role="status" className="flex items-center gap-4 bg-surface p-6">
          <span aria-hidden className="size-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          <p className="font-semibold">{t.orderConfirming}</p>
        </div>
      )}
      {order?.status === "cancelled" && (
        <p role="alert" className="border-s-4 border-orange bg-orange/15 p-5 font-semibold">
          {t.orderCancelled}
        </p>
      )}

      {order && order.status !== "pending" && (
        <section className="flex flex-col gap-4 bg-surface p-5 sm:p-8">
          <p className="tech text-sm uppercase tracking-wider text-muted">
            {t.orderNo} #{order.id.slice(0, 8).toUpperCase()}
          </p>
          <ul className="flex flex-col gap-2">
            {order.order_items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span>
                  <span className="tech">{item.quantity}</span> × {item.product_name} <span className="text-muted">({item.color_name}, {item.size})</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-foreground pt-3 font-heading text-xl font-extrabold">
            <span>{t.total}</span>
            <span className="tabular-nums">{money(order.total_cents)}</span>
          </p>
          {order.ship_address && (
            <p className="text-sm text-muted">
              {t.shipTo}: {addressLines(order.ship_name ?? null, order.ship_address).join(", ")}
            </p>
          )}
        </section>
      )}

      {order && <OrderStatusRefresh done={order.status !== "pending"} />}
      <div className="flex flex-wrap gap-3">
        <Link href="/account" className="btn-primary">
          {t.myOrders}
        </Link>
        <Link href="/products" className="btn-outline">
          {t.keepShopping}
        </Link>
      </div>
    </main>
  );
}
