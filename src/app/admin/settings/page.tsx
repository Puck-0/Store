import { ActionForm } from "@/components/admin/action-form";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { COMMON_CURRENCIES } from "@/lib/currencies";
import { getPaymentMode } from "@/lib/payments";
import { getSettings } from "@/lib/settings";
import { saveSettings } from "./actions";

const amount = (cents: number) => (cents / 100).toFixed(2);

export default async function SettingsPage() {
  await requireAdminPage();
  const { a } = await getT();
  const s = await getSettings();
  const mode = getPaymentMode();
  const modeText = { test: a.payTest, mock: a.payMock, live: a.payLive, off: a.payOff }[mode];
  const common = (COMMON_CURRENCIES as readonly string[]).includes(s.currency);

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-3xl font-extrabold">{a.settingsTitle}</h1>
      <section aria-label={a.paymentsCard} className={`flex flex-wrap items-center gap-3 border-s-4 bg-surface p-4 ${mode === "live" ? "border-success" : "border-orange"}`}>
        <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.15em]">{a.paymentsCard}</h2>
        <p className="text-sm">{modeText}</p>
      </section>
      <ActionForm action={saveSettings} submit={a.save} className="flex flex-col gap-4">
        <label>
          {a.fStoreName}
          <input name="name" required maxLength={60} defaultValue={s.name} className="field" />
        </label>

        <fieldset className="flex flex-col gap-3 rounded border p-4">
          <legend className="px-1 text-sm">{a.fCurrency}</legend>
          <label>
            {a.fCurrency}
            <select name="currency" defaultValue={common ? s.currency : "custom"} className="field">
              {COMMON_CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
              <option value="custom">{a.currencyOther}</option>
            </select>
          </label>
          <label>
            {a.fCustomCode}
            <input name="custom_code" maxLength={3} defaultValue={common ? "" : s.currency} className="field uppercase" />
          </label>
          <label>
            {a.fSymbol}
            <input name="symbol" maxLength={6} defaultValue={s.currencySymbol ?? ""} className="field" />
          </label>
          <p className="text-sm opacity-70">{a.currencyNote}</p>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <label>
            {a.fShipping}
            <input name="shipping" required inputMode="decimal" defaultValue={amount(s.shippingCents)} className="field" />
          </label>
          <label>
            {a.fFreeFrom}
            <input name="free_from" required inputMode="decimal" defaultValue={amount(s.freeShippingFromCents)} className="field" />
          </label>
        </div>

        <label>
          {a.fCountries}
          <input name="countries" required defaultValue={s.shippingCountries.join(", ")} className="field uppercase" />
        </label>

        <label>
          {a.fSizes}
          <input name="sizes" required defaultValue={s.sizes.join(", ")} className="field" />
        </label>
      </ActionForm>
    </main>
  );
}
