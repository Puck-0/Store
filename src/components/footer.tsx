import Link from "next/link";
import { store } from "@/config/store";
import { getLocale, getT } from "@/i18n/server";
import { aboutCopy } from "@/i18n/info-pages";
import { whatsappUrl } from "./contact-links";
import { getDisplay } from "@/lib/display";
import { getSettings } from "@/lib/settings";
import { CurrencySwitcher } from "./currency-switcher";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

export async function Footer() {
  const t = await getT();
  const locale = await getLocale();
  const settings = await getSettings();
  const { mode, options } = await getDisplay(settings.currency);
  const col = "flex flex-col gap-2";
  const a = "text-frame-muted hover:text-lime";
  const h = "mb-1 font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-frame-fg";
  return (
    <footer className="on-frame texture-grid mt-auto bg-frame text-frame-fg">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <Logo name={settings.name} className="text-frame-fg" />
          <p className="display text-3xl text-lime">{t.heroFeel}</p>
          {store.demoMode && <p className="max-w-xs text-sm text-frame-muted">{t.footDemo}</p>}
        </div>
        <nav aria-label={t.footShop} className={col}>
          <h2 className={h}>{t.footShop}</h2>
          <Link href="/products" className={a}>{t.products}</Link>
          <Link href="/products?sale=1" className={a}>{t.onSale}</Link>
          <Link href="/favorites" className={a}>{t.favorites}</Link>
          <Link href="/account" className={a}>{t.myOrders}</Link>
        </nav>
        <nav aria-label={t.footHelp} className={col}>
          <h2 className={h}>{t.footHelp}</h2>
          <Link href="/shipping-returns" className={a}>{t.shippingReturns}</Link>
          <Link href="/size-guide" className={a}>{t.sizeGuide}</Link>
          <Link href="/faq" className={a}>{t.faq}</Link>
          <Link href="/contact" className={a}>{t.contact}</Link>
          <Link href="/about" className={a}>{t.about}</Link>
        </nav>
        <div className={col}>
          <h2 className={h}>{t.footLegal}</h2>
          <Link href="/privacy" className={a}>{t.privacy}</Link>
          <Link href="/terms" className={a}>{t.terms}</Link>
          <div className="mt-3 max-w-44">
            <LanguageSwitcher />
          </div>
          <div className="mt-2 max-w-44">
            <CurrencySwitcher mode={mode} options={options} />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-frame-muted">
        <p>{t.rights(settings.name, new Date().getFullYear())}</p>
        {store.demoMode && (
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>{aboutCopy[locale].builtBy.title}</span>
            <a href={store.portfolioUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-lime hover:underline">
              {t.viewPortfolio} ↗
            </a>
            <a href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
              WhatsApp
            </a>
            <a href={`mailto:${store.contactEmail}`} className="hover:text-lime">
              {store.contactEmail}
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
