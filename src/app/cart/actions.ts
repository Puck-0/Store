"use server";

import { headers } from "next/headers";
import { store } from "@/config/store";
import { getProfile } from "@/lib/auth";
import { getProvider } from "@/lib/payments";
import { serviceClient } from "@/lib/supabase/service";

export type CouponResult =
  | { ok: true; code: string; percent: number | null; amountCents: number | null }
  | { ok: false; error: string };

const quoteArgs = (userId: string, code: string | null) => ({
  p_user: userId,
  p_code: code,
  p_ship_cents: store.shippingCents,
  p_free_from_cents: store.freeShippingFromCents,
});

/** Checks a discount code against the signed-in user's cart. Limited to 10 tries per 10 minutes. */
export async function applyCoupon(code: string): Promise<CouponResult> {
  const profile = await getProfile();
  const db = serviceClient();
  if (!profile || !db) return { ok: false, error: "unavailable" };
  const clean = code.trim().slice(0, 40);
  if (!clean) return { ok: false, error: "coupon_invalid" };

  const { data: allowed } = await db.rpc("hit_rate", { p_user: profile.id, p_action: "coupon", p_max: 10, p_seconds: 600 });
  if (!allowed) return { ok: false, error: "rate_limited" };

  const { data: q } = await db.rpc("quote_cart", quoteArgs(profile.id, clean));
  if (!q?.ok) return { ok: false, error: q?.error ?? "unavailable" };
  return { ok: true, code: q.coupon_code, percent: q.coupon_percent, amountCents: q.coupon_amount_cents };
}

/** Creates the order from the cart as stored in the database, then opens the payment page. */
export async function startCheckout(code: string | null): Promise<{ url: string } | { error: string }> {
  const profile = await getProfile();
  const db = serviceClient();
  const provider = getProvider();
  if (!profile) return { error: "signin" };
  if (!db || !provider) return { error: "payments_unavailable" };

  const { data: order, error } = await db.rpc("create_order", quoteArgs(profile.id, code?.trim().slice(0, 40) || null));
  if (error || !order?.ok) return { error: order?.error ?? "failed" };

  const h = await headers();
  const origin = h.get("origin") ?? `https://${h.get("host")}`;
  try {
    const session = await provider.createCheckout({
      orderId: order.order_id,
      totalCents: order.total_cents,
      currency: store.currency.toLowerCase(),
      email: profile.email,
      description: store.name,
      successUrl: `${origin}/checkout/success?order=${order.order_id}`,
      cancelUrl: `${origin}/cart`,
    });
    await db.from("orders").update({ stripe_session_id: session.sessionId }).eq("id", order.order_id);
    return { url: session.url };
  } catch (e) {
    console.error("Could not open payment page", e);
    await db.from("orders").update({ status: "cancelled" }).eq("id", order.order_id);
    return { error: "failed" };
  }
}
