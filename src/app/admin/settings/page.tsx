import { PageHeader } from "@/components/admin/page-header";
import { ActionForm } from "@/components/admin/action-form";
import { ThemeFields } from "@/components/admin/theme-fields";
import { setUi, themeUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { COMMON_CURRENCIES } from "@/lib/currencies";
import { getPaymentMode } from "@/lib/payments";
import { getSettings } from "@/lib/settings";
import { getTheme } from "@/lib/theme";
import { defaultTheme } from "@/lib/theme-shared";
import { saveSettings, saveTheme } from "./actions";

const amount = (cents: number) => (cents / 100).toFixed(2);

export default async function SettingsPage() {
  await requireAdminPage();
  const { a } = await getT();
  const s = await getSettings();
  const ui = setUi[await getLocale()];
  const colors = themeUi[await getLocale()];
  const theme = await getTheme();
  const presets = [
    defaultTheme,
    { accent: "#0f7a5a", highlight: "#8ee6b8", dark: "#0c1a16", light: "#eef3ee", signal: "#f2a03d" },
    { accent: "#d32f2f", highlight: "#ffd54a", dark: "#141112", light: "#f3f1ef", signal: "#ff7a45" },
    { accent: "#6d3fd1", highlight: "#f0a6ff", dark: "#15111f", light: "#efedf5", signal: "#ff8a5c" },
    { accent: "#9a4f1c", highlight: "#f2c879", dark: "#1d1712", light: "#efe8dc", signal: "#e8663a" },
  ].map((preset, i) => ({ name: colors.presets[i], theme: preset }));
  const card = "flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface p-5";
  const heading = "font-heading text-lg font-extrabold";
  const mode = getPaymentMode();
  const modeText = { test: a.payTest, mock: a.payMock, live: a.payLive, off: a.payOff }[mode];
  const common = (COMMON_CURRENCIES as readonly string[]).includes(s.currency);

  return (
    <main className="flex flex-col gap-4">
      <PageHeader icon="settings" title={a.settingsTitle} />
      <section aria-label={a.paymentsCard} className="on-frame texture-grid flex flex-col gap-3 rounded-3xl bg-frame p-5 text-frame-fg">
        <p dir="auto" className="truncate font-heading text-2xl font-extrabold">{s.name}</p>
        <div className="flex flex-wrap items-center gap-3">
          <span className={`size-3 rounded-full ${mode === "live" ? "bg-lime" : "bg-orange"}`} aria-hidden />
          <h2 className="text-sm font-bold">{a.paymentsCard}</h2>
          <p className="text-sm text-frame-muted">{modeText}</p>
        </div>
      </section>
      <section className={card}>
        <h2 className={heading}>{colors.title}</h2>
        <ActionForm action={saveTheme} submit={a.save} className="flex flex-col gap-4">
          <ThemeFields saved={theme} labels={colors.labels} presets={presets} sample={s.name} />
        </ActionForm>
      </section>
      <ActionForm action={saveSettings} submit={a.save} className="grid items-start gap-4 lg:grid-cols-2 [&>div:last-child]:sticky [&>div:last-child]:bottom-20 [&>div:last-child]:z-10 [&>div:last-child]:rounded-2xl [&>div:last-child]:border [&>div:last-child]:border-line [&>div:last-child]:bg-surface [&>div:last-child]:p-3 [&>div:last-child]:shadow-lg lg:[&>div:last-child]:bottom-4 lg:[&>div:last-child]:col-span-2">
        <section className={card}>
          <h2 className={heading}>{ui.identity}</h2>
          <label>
            {a.fStoreName}
            <input name="name" required maxLength={60} defaultValue={s.name} className="field" />
          </label>
        </section>

        <section className={card}>
          <h2 className={heading}>{a.fCurrency}</h2>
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
          <p className="text-sm text-muted">{a.currencyNote}</p>
        </section>

        <section className={card}>
          <h2 className={heading}>{ui.shipping}</h2>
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
        </section>

        <section className={card}>
          <h2 className={heading}>{ui.sizes}</h2>
          <ul dir="ltr" className="flex flex-wrap gap-1.5">
            {s.sizes.map((size) => (
              <li key={size} className="tech min-w-10 rounded-lg border border-line bg-background px-2 py-1 text-center">{size}</li>
            ))}
          </ul>
        <label>
          {a.fSizes}
          <input name="sizes" required defaultValue={s.sizes.join(", ")} className="field" />
        </label>
        </section>
      </ActionForm>
    </main>
  );
}
