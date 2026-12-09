import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { requireAdminPage } from "@/lib/admin-access";
import { toDay } from "@/lib/marketing-input";
import { demoCoupons } from "@/lib/demo-data";
import { formatMoney } from "@/lib/money";
import { createClient } from "@/lib/supabase/server";
import type { Coupon } from "@/lib/types";
import { deleteCoupon, saveCoupon } from "./actions";

function status(c: Coupon, now: string) {
  if (!c.is_active) return "Off";
  if (c.expires_at && new Date(c.expires_at).toISOString() < now) return "Expired";
  if (c.max_uses !== null && c.used_count >= c.max_uses) return "Used up";
  return "Active";
}

function CouponFields({ coupon }: { coupon?: Coupon }) {
  return (
    <>
      <label>
        Code
        <input name="code" required maxLength={30} defaultValue={coupon?.code} className="field uppercase" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Type
          <select name="type" defaultValue={coupon?.amount_off_cents ? "amount" : "percent"} className="field">
            <option value="percent">Percent (%)</option>
            <option value="amount">Fixed amount (USD)</option>
          </select>
        </label>
        <label>
          Value
          <input
            name="value"
            required
            inputMode="decimal"
            defaultValue={coupon?.percent_off ?? (coupon?.amount_off_cents ? coupon.amount_off_cents / 100 : "")}
            className="field"
          />
        </label>
        <label>
          Expires (optional, UTC)
          <input name="expires" type="date" defaultValue={toDay(coupon?.expires_at)} className="field" />
        </label>
        <label>
          Max uses (optional)
          <input name="max_uses" type="number" min={1} defaultValue={coupon?.max_uses ?? ""} className="field" />
        </label>
      </div>
      <label className="flex items-center gap-2">
        <input name="is_active" type="checkbox" defaultChecked={coupon?.is_active ?? true} />
        Active
      </label>
    </>
  );
}

export default async function CouponsPage() {
  const access = await requireAdminPage();

  // Real coupon codes stay private: demo visitors see samples.
  const { data, error } =
    access === "demo"
      ? { data: demoCoupons, error: null }
      : await (await createClient()).from("coupons").select("*").order("code");
  const coupons = (data ?? []) as Coupon[];
  const now = new Date().toISOString();

  return (
    <main className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Coupons</h1>
      {error && <p role="alert" className="text-red-500">Could not load coupons.</p>}

      <ul className="flex flex-col gap-3">
        {coupons.map((c) => (
          <li key={c.id} aria-label={c.code} className="rounded border p-4">
            <details>
              <summary className="cursor-pointer">
                <strong>{c.code}</strong> · -{c.percent_off ? `${c.percent_off}%` : formatMoney(c.amount_off_cents!)} ·{" "}
                {status(c, now)} · used {c.used_count}
                {c.max_uses !== null && `/${c.max_uses}`}
              </summary>
              <div className="mt-4 flex flex-col gap-3">
                <ActionForm action={saveCoupon.bind(null, c.id)} submit="Save" className="flex flex-col gap-3">
                  <CouponFields coupon={c} />
                </ActionForm>
                <div>
                  <DeleteButton action={deleteCoupon.bind(null, c.id)} confirmText={`Delete coupon ${c.code}?`}>
                    Delete
                  </DeleteButton>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>

      <section className="rounded border border-dashed p-4">
        <h2 className="mb-3 font-bold">New coupon</h2>
        <ActionForm
          action={saveCoupon.bind(null, null)}
          submit="Create coupon"
          resetOnSuccess
          className="flex flex-col gap-3"
        >
          <CouponFields />
        </ActionForm>
      </section>
    </main>
  );
}
