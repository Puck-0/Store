import Link from "next/link";
import { store } from "@/config/store";
import { getT } from "@/i18n/server";
import { getProfile } from "@/lib/auth";
import { getMoney, getSettings } from "@/lib/settings";
import { CartLink } from "./cart/cart-link";
import { GoogleSignIn } from "./google-sign-in";
import { HeaderShell } from "./header-shell";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { SearchOverlay } from "./search-overlay";

const menuLink = "rounded px-2 py-2 hover:bg-foreground/5";
const iconBtn = "grid size-11 place-items-center rounded-card hover:text-lime";

export async function Header() {
  const profile = await getProfile();
  const t = await getT();
  const settings = await getSettings();
  const money = await getMoney();

  return (
    <>
      {settings.freeShippingFromCents > 0 && (
        <p className="on-frame bg-frame px-4 py-2 text-center font-heading text-[0.65rem] font-extrabold uppercase tracking-[0.08em] text-frame-fg sm:text-xs sm:tracking-[0.18em]">
          <span className="text-lime">▸</span> {t.announce(money(settings.freeShippingFromCents))}
        </p>
      )}
      <HeaderShell>
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <Link href="/" aria-label={settings.name} className="whitespace-nowrap">
            <Logo name={settings.name} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 font-heading text-sm font-extrabold uppercase tracking-wider md:flex">
            <Link href="/products" className="hover:text-lime">
              {t.shop}
            </Link>
            <Link href="/products?sale=1" className="hover:text-lime">
              {t.saleNav}
            </Link>
            <Link href="/about" className="hover:text-lime">
              {t.about}
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <SearchOverlay />
            <Link href="/favorites" aria-label={t.favorites} className={iconBtn}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
              </svg>
            </Link>
            <CartLink />
            {profile ? (
              <Link
                href="/account"
                aria-label={profile.full_name ?? profile.email ?? "Account"}
                className="grid size-10 place-items-center rounded-full border border-frame-muted/60 font-heading text-sm font-extrabold uppercase hover:border-lime hover:text-lime"
              >
                {(profile.full_name ?? profile.email ?? "?").trim().charAt(0)}
              </Link>
            ) : (
              <GoogleSignIn
                compact
                className="inline-flex min-h-10 items-center justify-center rounded-card border border-frame-fg px-3 font-heading text-xs font-extrabold uppercase tracking-wider hover:bg-frame-fg hover:text-frame sm:px-4"
              />
            )}

            <details className="group relative">
              <summary aria-label={t.menu} className="grid size-11 cursor-pointer list-none place-items-center rounded-card hover:text-lime [&::-webkit-details-marker]:hidden">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <div className="absolute end-0 top-full mt-2 flex w-64 flex-col gap-1 rounded-card border border-line bg-surface p-3 text-foreground shadow-xl">
                <Link href="/products" className={menuLink}>
                  {t.products}
                </Link>
                <Link href="/products?sale=1" className={menuLink}>
                  {t.onSale}
                </Link>
                <Link href="/favorites" className={menuLink}>
                  {t.favorites}
                </Link>
                {profile && (
                  <Link href="/account" className={menuLink}>
                    {t.myOrders}
                  </Link>
                )}
                {profile?.role === "admin" && (
                  <Link href="/admin" className={menuLink}>
                    {t.admin}
                  </Link>
                )}
                {profile?.role !== "admin" && store.demoMode && (
                  <Link href="/admin" className={menuLink}>
                    {t.adminDemo}
                  </Link>
                )}
                <div className="my-1 border-t border-line" />
                <LanguageSwitcher />
                {profile && (
                  <form action="/auth/signout" method="post" className="mt-1">
                    <button type="submit" className="btn-outline w-full">
                      {t.signOut}
                    </button>
                  </form>
                )}
              </div>
            </details>
          </div>
        </div>
      </HeaderShell>
    </>
  );
}
