// Numbers for the My account page, worked out from the user's own orders. Pure functions: no database, no clock.
import type { Order, OrderStatus } from "./types";

/** Orders that count towards the numbers: cancelled ones do not. */
export const countable = (o: Pick<Order, "status">) => o.status !== "cancelled";

export function accountStats(orders: Pick<Order, "status" | "total_cents" | "order_items">[]) {
  const real = orders.filter(countable);
  return {
    orders: real.length,
    items: real.reduce((sum, o) => sum + o.order_items.reduce((n, i) => n + i.quantity, 0), 0),
    spentCents: real.reduce((sum, o) => sum + o.total_cents, 0),
  };
}

/** Number of orders needed for each level: Rookie, Runner, Sprinter, Champion. */
export const TIER_AT = [0, 1, 3, 5] as const;

/** The level for a number of orders, and how many more orders reach the next level (null at the top). */
export function tierFor(orders: number) {
  let index = 0;
  TIER_AT.forEach((from, i) => {
    if (orders >= from) index = i;
  });
  const next = index < TIER_AT.length - 1 ? TIER_AT[index + 1] : null;
  return { index, next: next === null ? null : { index: index + 1, remaining: next - orders } };
}

/** How far along the delivery an order is: 0 placed, 1 paid, 2 shipped. Cancelled orders have no progress (null). */
export function trackStep(status: OrderStatus): number | null {
  if (status === "cancelled") return null;
  if (status === "shipped") return 2;
  if (status === "paid") return 1;
  return 0;
}

const DAY = 86_400_000;
/** The delivery window promised on the Shipping & returns page: 3 to 7 days after the order. */
export function deliveryWindow(createdAt: string) {
  const t = new Date(createdAt).getTime();
  return { from: new Date(t + 3 * DAY), to: new Date(t + 7 * DAY) };
}

/** "18 Dec" or "18 Dec 2026", always in UTC so the server and the browser agree. */
export function shortDate(d: Date, months: string[], withYear = false) {
  const base = `${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
  return withYear ? `${base} ${d.getUTCFullYear()}` : base;
}
