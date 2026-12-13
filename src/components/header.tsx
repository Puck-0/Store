import Link from "next/link";
import { store } from "@/config/store";
import { getT } from "@/i18n/server";
import { getProfile } from "@/lib/auth";
import { getMoney, getSettings } from "@/lib/settings";
import { CartLink } from "./cart/cart-link";
import { GoogleSignIn } from "./google-sign-in";
import { HeaderShell } from "./header-shell";
import { LanguageSwitcher } from "./language-switcher";
import { MenuDrawer } from "./menu-drawer";
import { Logo } from "./logo";
import { SearchOverlay } from "./search-overlay";

const iconBtn = "grid size-11 place-items-center rounded-card hover:text-lime";

export async function Header() {
  const profile = await getProfile();
  const t = await getT();
  const settings = await getSettings();
  const money = await getMoney();

  const primary = [
    { href: "/products", label: t.shop },
    { href: "/products?sale=1", label: t.onSale },
    { href: "/favorites", label: t.favorites },
    { href: "/account", label: profile ? t.myOrders : t.myAccount },
    ...(profile?.role === "admin" ? [{ href: "/admin", label: t.admin }] : store.demoMode ? [{ href: "/admin", label: t.adminDemo }] : []),
  ];
  const secondary = [
    { href: "/about", label: t.about },
    { href: "/shipping-returns", label: t.shippingReturns },
    { href: "/size-guide", label: t.sizeGuide },
    { href: "/faq", label: t.faq },
    { href: "/contact", label: t.contact },
  ];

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

          <div className="flex items-center gap-0.5 sm:gap-1">
            <SearchOverlay />
            <Link href="/favorites" aria-label={t.favorites} className={`${iconBtn} hidden sm:grid`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
              </svg>
            </Link>
            <CartLink />
            <LanguageSwitcher compact />
            <span className="ms-1 hidden sm:block">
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
                  className="inline-flex min-h-10 items-center justify-center rounded-card border border-frame-fg px-4 font-heading text-xs font-extrabold uppercase tracking-wider hover:bg-frame-fg hover:text-frame"
                />
              )}
            </span>
            <MenuDrawer
              brand={settings.name}
              primary={primary}
              secondary={secondary}
              signedIn={Boolean(profile)}
              labels={{ menu: t.menu, close: t.close, signOut: t.signOut }}
            />
          </div>
        </div>
      </HeaderShell>
    </>
  );
}
