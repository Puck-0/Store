"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { applyCoupon, getMemberDiscount, startCheckout } from "@/app/(store)/cart/actions";
import { GoogleSignIn } from "@/components/google-sign-in";
import { EmptyState } from "@/components/store/empty-state";
import { accountCopy } from "@/i18n/account-copy";
import { useLocale, useT } from "@/i18n/client";
import { MAX_PER_ITEM, shippingFor } from "@/lib/cart";
import { useMoney, useSettings } from "@/components/settings-provider";
import { finalPrice } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/client";
import { useCart } from "./cart-provider";

type Detail = {
  id: string;
  size: string;
  stock: number;
  product_colors: {
    name: string;
    images: string[];
    products: { name: string; slug: string; price_cents: number; discount_percent: number; is_published: boolean };
  };
};

export function CartView() {
  const t = useT();
  const locale = useLocale();
  const money = useMoney();
  const settings = useSettings();
  const { ready, userId, lines, error, setQuantity } = useCart();
  const [details, setDetails] = useState<Record<string, Detail>>();
  const [failed, setFailed] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; percent: number | null; amountCents: number | null } | null>(null);
  const [member, setMember] = useState<{ percent: number; level: number } | null>(null);
  const [message, setMessage] = useState<string>();
  const [busy, setBusy] = useState(false);
  const ids = lines.map((l) => l.variantId).sort().join(",");

  // Prices and stock are always read fresh, never from the browser's storage.
  useEffect(() => {
    if (!ready) return;
    let current = true;
    const query = ids
      ? createClient()
          .from("variants")
          .select("id, size, stock, product_colors(name, images, products(name, slug, price_cents, discount_percent, is_published))")
          .in("id", ids.split(","))
      : Promise.resolve({ data: [], error: null });
    query.then(({ data, error }) => {
      if (!current) return;
      setFailed(Boolean(error));
      setDetails(Object.fromEntries(((data ?? []) as unknown as Detail[]).map((d) => [d.id, d])));
    });
    return () => {
      current = false;
    };
  }, [ready, ids]);

  // The level discount (phase 13) is decided by the database; this only shows it. Nothing happens without a signed-in user.
  useEffect(() => {
    if (!userId) return;
    let current = true;
    getMemberDiscount().then((m) => current && setMember(m));
    return () => {
      current = false;
    };
  }, [userId]);

  if (!ready || !details) {
    return (
      <div role="status" aria-busy="true" className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <span className="sr-only">{t.loading}</span>
        <div className="flex flex-col gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="skeleton h-32" />
          ))}
        </div>
        <div className="skeleton h-72" />
      </div>
    );
  }
  if (failed) return <p role="alert" className="text-danger">{t.loadFailed}</p>;
  if (!lines.length) {
    return (
      <EmptyState title={t.cartEmpty} text={t.emptyCartSub} glyph="0">
        <Link href="/products" className="btn-primary">
          {t.shopNow}
        </Link>
        <Link href="/products?sale=1" className="btn-light">
          {t.onSale}
        </Link>
      </EmptyState>
    );
  }

  const rows = lines.map((line) => {
    const detail = details[line.variantId];
    const product = detail?.product_colors.products;
    const available = Boolean(product?.is_published) && detail.stock > 0;
    const price = product ? finalPrice(product.price_cents, product.discount_percent) : 0;
    return { ...line, detail, product, available, price, tooMany: available && line.quantity > detail.stock };
  });
  const subtotal = rows.reduce((sum, r) => sum + (r.available ? r.price * Math.min(r.quantity, r.detail.stock) : 0), 0);
  // Same rule as the database; the order itself is always priced by the database.
  const couponDiscount = !coupon
    ? 0
    : coupon.percent != null
      ? Math.round((subtotal * coupon.percent) / 100)
      : Math.min(subtotal, coupon.amountCents ?? 0);
  // The better of the level discount and the coupon, never both (a tie goes to the level discount).
  const memberDiscount = member ? Math.round((subtotal * member.percent) / 100) : 0;
  const useMember = memberDiscount > 0 && memberDiscount >= couponDiscount;
  const discount = useMember ? memberDiscount : couponDiscount;
  const tierName = member ? (accountCopy[locale].tiers[member.level] ?? "") : "";
  const shipping = shippingFor(subtotal - discount, settings);
  const canCheckout = Boolean(userId) && rows.every((r) => r.available && !r.tooMany);
  const errorText: Record<string, string> = {
    coupon_invalid: t.couponInvalid,
    coupon_expired: t.couponExpired,
    coupon_used_up: t.couponUsedUp,
    coupon_own_code: t.couponOwn,
    coupon_new_only: t.couponNewOnly,
    rate_limited: t.tooManyAttempts,
    unavailable: t.cartChanged,
    total_too_small: t.totalTooSmall,
    payments_unavailable: t.paymentsUnavailable,
  };

  async function submitCoupon(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(undefined);
    const result = await applyCoupon(couponInput);
    if (result.ok) {
      setCoupon({ code: result.code, percent: result.percent, amountCents: result.amountCents });
      setCouponInput("");
    } else {
      setMessage(errorText[result.error] ?? t.checkoutFailed);
    }
    setBusy(false);
  }

  async function pay() {
    setBusy(true);
    setMessage(undefined);
    const result = await startCheckout(coupon?.code ?? null);
    if ("url" in result) {
      window.location.assign(result.url);
      return;
    }
    setMessage(errorText[result.error] ?? t.checkoutFailed);
    setBusy(false);
  }

  const total = subtotal - discount + shipping;
  const freeFrom = settings.freeShippingFromCents;
  const toFree = freeFrom - (subtotal - discount);
  const checkoutButton = (
    <button type="button" disabled={!canCheckout || busy} onClick={pay} className="btn-primary min-h-14 w-full text-base">
      {busy ? t.redirecting : t.checkout}
    </button>
  );

  return (
    <div className="grid gap-10 pb-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pb-0">
      <div className="flex flex-col gap-4">
        {error && <p role="alert" className="text-danger">{t.cartFailed}</p>}
        <ul className="divide-y divide-foreground border-y border-foreground">
          {rows.map((r) => {
            const max = r.detail ? Math.min(r.detail.stock, MAX_PER_ITEM) : 0;
            const quantity = r.available ? Math.min(r.quantity, max) : 0;
            return (
              <li key={r.variantId} aria-label={r.product?.name ?? t.unavailable} className={`flex gap-4 py-5 ${r.product && !r.available ? "opacity-60" : ""}`}>
                <span className="relative block size-24 shrink-0 overflow-hidden bg-surface sm:size-32">
                  {r.detail?.product_colors.images[0] && <Image src={r.detail.product_colors.images[0]} alt="" fill sizes="128px" className="object-contain p-2" />}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  {r.product ? (
                    <>
                      <Link href={`/products/${r.product.slug}`} className="font-heading text-sm font-extrabold uppercase tracking-wide hover:text-accent">
                        {r.product.name}
                      </Link>
                      <span className="text-sm text-muted">
                        {r.detail.product_colors.name} · {t.size} <span className="tech">{r.detail.size}</span>
                      </span>
                    </>
                  ) : (
                    <span>{t.unavailable}</span>
                  )}
                  {r.product && !r.available && <span className="font-semibold text-danger">{t.soldOut}</span>}
                  {r.tooMany && <span className="font-semibold text-sale">⚠ {t.onlyLeft(r.detail.stock)}</span>}
                  {r.available && <span className="font-heading font-extrabold tabular-nums sm:hidden">{money(r.price * quantity)}</span>}
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                    {r.available && (
                      <div className="inline-flex items-center border border-foreground" role="group" aria-label={t.quantity}>
                        <button type="button" aria-label="−" disabled={quantity <= 1} onClick={() => setQuantity(r.variantId, quantity - 1)} className="grid size-11 place-items-center text-xl hover:bg-foreground hover:text-background disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground">
                          −
                        </button>
                        <span className="tech w-8 text-center" aria-live="polite">{quantity}</span>
                        <button type="button" aria-label="+" disabled={quantity >= max} onClick={() => setQuantity(r.variantId, quantity + 1)} className="grid size-11 place-items-center text-xl hover:bg-foreground hover:text-background disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground">
                          +
                        </button>
                      </div>
                    )}
                    <button type="button" onClick={() => setQuantity(r.variantId, 0)} className="inline-flex min-h-11 items-center px-1 text-sm underline underline-offset-4 hover:text-danger">
                      {t.remove}
                    </button>
                  </div>
                </div>
                {r.available && <span className="hidden font-heading font-extrabold tabular-nums sm:block">{money(r.price * quantity)}</span>}
              </li>
            );
          })}
        </ul>
      </div>

      <aside aria-label={t.orderSummary} className="flex flex-col gap-5 self-start bg-surface p-5 sm:p-7 lg:sticky lg:top-24">
        <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.18em]">{t.orderSummary}</h2>

        {freeFrom > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">{toFree > 0 ? t.freeShipAdd(money(toFree)) : t.freeShipUnlocked}</p>
            <div className="h-1.5 bg-foreground/15" aria-hidden>
              <div className="h-full bg-accent transition-all" style={{ width: `${Math.min(100, Math.max(0, ((subtotal - discount) / freeFrom) * 100))}%` }} />
            </div>
          </div>
        )}

        <dl className="flex flex-col gap-2">
          <div className="flex justify-between">
            <dt>{t.subtotal}</dt>
            <dd className="tabular-nums">{money(subtotal)}</dd>
          </div>
          {useMember && member && (
            <div className="flex justify-between text-success">
              <dt>
                {t.memberDiscount.replace("{tier}", tierName)} · {member.percent}%
              </dt>
              <dd className="tabular-nums">-{money(discount)}</dd>
            </div>
          )}
          {coupon && (
            <div className={`flex justify-between ${useMember ? "text-muted" : "text-success"}`}>
              <dt>
                {t.discount} ({coupon.code}){" "}
                <button type="button" onClick={() => setCoupon(null)} className="text-sm underline">
                  {t.remove}
                </button>
              </dt>
              <dd className="tabular-nums">{useMember ? "—" : `-${money(discount)}`}</dd>
            </div>
          )}
          {coupon && useMember && <p className="text-sm text-muted">{t.memberBetter}</p>}
          <div className="flex justify-between">
            <dt>{t.shipping}</dt>
            <dd className="tabular-nums">{shipping ? money(shipping) : t.free}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-foreground pt-3 font-heading text-xl font-extrabold">
            <dt>{t.total}</dt>
            <dd className="tabular-nums">{money(total)}</dd>
          </div>
        </dl>

        {userId ? (
          <>
            {!coupon && (
              <details className="group">
                <summary className="cursor-pointer list-none text-sm font-semibold underline underline-offset-4 [&::-webkit-details-marker]:hidden">{t.haveCode}</summary>
                <form onSubmit={submitCoupon} className="mt-3 flex gap-2">
                  <label className="sr-only" htmlFor="coupon">
                    {t.couponLabel}
                  </label>
                  <input id="coupon" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder={t.couponLabel} maxLength={40} className="field mt-0" />
                  <button type="submit" disabled={busy || !couponInput.trim()} className="btn-outline min-h-11! px-4!">
                    {t.apply}
                  </button>
                </form>
              </details>
            )}
            {message && (
              <p role="alert" className="text-danger">
                {message}
              </p>
            )}
            <div className="hidden lg:block">{checkoutButton}</div>
          </>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <p>{t.signInToCheckout}</p>
            <GoogleSignIn next="/cart" className="btn-primary w-full" />
          </div>
        )}
        {settings.display && <p className="text-xs text-muted">{t.convertedNote(settings.display.currency, settings.currency)}</p>}
        <p className="text-xs text-muted">{t.securePay}</p>
      </aside>

      {userId && (
        <div data-bar="lg" className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-line bg-surface px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
          <span className="font-heading text-lg font-extrabold tabular-nums">{money(total)}</span>
          <div className="flex-1">{checkoutButton}</div>
        </div>
      )}
    </div>
  );
}
