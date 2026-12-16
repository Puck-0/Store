import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { getT } from "@/i18n/server";
import type { Dict } from "@/i18n/en";
import { requireAdminPage } from "@/lib/admin-access";
import { toDay } from "@/lib/marketing-input";
import { demoCoupons } from "@/lib/demo-data";
import { getMoney, getSettings } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";
import type { Coupon } from "@/lib/types";
import { deleteCoupon, saveCoupon } from "./actions";

function status(c: Coupon, now: string) {
  if (!c.is_active) return "couponOff" as const;
  if (c.expires_at && new Date(c.expires_at).toISOString() < now) return "couponExpired" as const;
  if (c.max_uses !== null && c.used_count >= c.max_uses) return "couponUsedUp" as const;
  return "couponActive" as const;
}

function CouponFields({ a, currency, coupon }: { a: Dict["a"]; currency: string; coupon?: Coupon }) {
  return (
    <>
      <label>
        {a.fCode}
        <input name="code" required maxLength={30} defaultValue={coupon?.code} className="field uppercase" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          {a.fType}
          <select name="type" defaultValue={coupon?.amount_off_cents ? "amount" : "percent"} className="field">
            <option value="percent">{a.typePercent}</option>
            <option value="amount">{a.typeAmount(currency)}</option>
          </select>
        </label>
        <label>
          {a.fValue}
          <input
            name="value"
            required
            inputMode="decimal"
            defaultValue={coupon?.percent_off ?? (coupon?.amount_off_cents ? coupon.amount_off_cents / 100 : "")}
            className="field"
          />
        </label>
        <label>
          {a.fExpires}
          <input name="expires" type="date" defaultValue={toDay(coupon?.expires_at)} className="field" />
        </label>
        <label>
          {a.fMaxUses}
          <input name="max_uses" type="number" min={1} defaultValue={coupon?.max_uses ?? ""} className="field" />
        </label>
      </div>
      <label className="flex items-center gap-2">
        <input name="is_active" type="checkbox" defaultChecked={coupon?.is_active ?? true} />
        {a.fActive}
      </label>
    </>
  );
}

export default async function CouponsPage() {
  const access = await requireAdminPage();
  const { a } = await getT();
  const money = await getMoney();
  const { currency } = await getSettings();

  // Real coupon codes stay private: demo visitors see samples.
  const { data, error } =
    access === "demo"
      ? { data: demoCoupons, error: null }
      : await (await createClient()).from("coupons").select("*").order("code");
  const coupons = ((data ?? []) as Coupon[]).filter((c) => !c.owner_id);
  const now = new Date().toISOString();

  const active = coupons.filter((c) => status(c, now) === "couponActive").length;

  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">{a.couponsTitle}</h1>
        <p className="flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm text-chalk">
          <span className="tech text-lg text-lime">{active}/{coupons.length}</span>
          {a.couponActive}
        </p>
      </div>
      {error && <p role="alert" className="text-danger">{a.couponsLoadFailed}</p>}

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <ul className="flex flex-col gap-4">
          {coupons.map((c) => {
            const state = status(c, now);
            const live = state === "couponActive";
            return (
              <li key={c.id} aria-label={c.code} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-stretch [&::-webkit-details-marker]:hidden">
                    <span className={`grid w-28 shrink-0 place-items-center border-e-2 border-dashed border-background p-3 text-center ${live ? "bg-ink text-lime" : "bg-foreground/10 text-muted"}`}>
                      <span className="tech text-2xl" dir="ltr">-{c.percent_off ? `${c.percent_off}%` : money(c.amount_off_cents!)}</span>
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-2 p-4">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="truncate font-heading text-lg font-extrabold tracking-widest" dir="ltr">{c.code}</strong>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${live ? "bg-success text-white" : state === "couponOff" ? "bg-foreground/10" : "bg-orange text-ink"}`}>{a[state]}</span>
                      </span>
                      <span className="flex justify-between gap-2 text-xs text-muted">
                        <span>{a.couponUsed(c.used_count, c.max_uses)}</span>
                        {c.expires_at && <span dir="ltr">{toDay(c.expires_at)}</span>}
                      </span>
                      {c.max_uses !== null && (
                        <span aria-hidden className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                          <span className="block h-full bg-blue" style={{ width: `${Math.min(100, (c.used_count / c.max_uses) * 100)}%` }} />
                        </span>
                      )}
                    </span>
                    <span aria-hidden className="self-center pe-3 text-muted transition-transform group-open:rotate-180">▾</span>
                  </summary>
                  <div className="flex flex-col gap-3 border-t border-line p-4">
                    <ActionForm action={saveCoupon.bind(null, c.id)} submit={a.save} className="flex flex-col gap-3">
                      <CouponFields a={a} currency={currency} coupon={c} />
                    </ActionForm>
                    <div>
                      <DeleteButton action={deleteCoupon.bind(null, c.id)} confirmText={a.deleteCouponConfirm(c.code)}>
                        {a.delete}
                      </DeleteButton>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>

        <section className="rounded-2xl border-2 border-dashed border-blue bg-surface p-5">
          <h2 className="mb-4 text-xl font-extrabold">{a.newCoupon}</h2>
          <ActionForm action={saveCoupon.bind(null, null)} submit={a.createCoupon} resetOnSuccess className="flex flex-col gap-3">
            <CouponFields a={a} currency={currency} />
          </ActionForm>
        </section>
      </div>
    </main>
  );
}
