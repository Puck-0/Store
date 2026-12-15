import Link from "next/link";
import { store } from "@/config/store";
import { getT } from "@/i18n/server";
import { getProfile } from "@/lib/auth";
import { getDisplayMoney, getSettings } from "@/lib/settings";
import { AccountMenu } from "./account-menu";
import { CartLink } from "./cart/cart-link";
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
  const money = await getDisplayMoney();

  const primary = [
    { href: "/products", label: t.shop },
    { href: "/products?sale=1", label: t.onSale },
    { href: "/favorites", label: t.favorites },
  ];
  const secondary = [
    { href: "/about", label: t.about },
    { href: "/shipping-returns", label: t.shippingReturns },
    { href: "/size-guide", label: t.sizeGuide },
    { href: "/faq", label: t.faq },
    { href: "/contact", label: t.contact },
  ];

  const adminLabel = profile?.role === "admin" ? t.adminPanel : store.demoMode ? t.adminDemo : null;
  // On phones the account and language controls live inside the menu drawer (the header keeps search, cart, menu).
  const accountLinks = [...(profile ? [{ href: "/account", label: t.accountSettings }] : []), ...(adminLabel ? [{ href: "/admin", label: adminLabel }] : [])];

  return (
    <>
      {(store.demoMode || settings.freeShippingFromCents > 0) && (
        <div className="on-frame flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-frame px-4 py-2 text-center font-heading text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-frame-fg sm:text-xs sm:tracking-[0.18em]">
          <p>
            <span className="text-lime">▸</span> {store.demoMode ? t.demoAnnounce : t.announce(money(settings.freeShippingFromCents))}
          </p>
          {store.demoMode && (
            <Link href="/about" className="inline-flex min-h-8 items-center gap-1.5 bg-lime px-3 py-1 tracking-[0.1em] text-ink transition-colors hover:bg-white">
              {t.about} <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      )}
      <HeaderShell>
        <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-3">
          <Link href="/" aria-label={settings.name} className="min-w-0 shrink whitespace-nowrap">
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

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <SearchOverlay />
            <Link href="/favorites" aria-label={t.favorites} className={`${iconBtn} hidden sm:grid`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
              </svg>
            </Link>
            <CartLink />
            <div className="hidden items-center gap-0.5 sm:flex sm:gap-1">
            <LanguageSwitcher compact />
            <AccountMenu
              signedIn={Boolean(profile)}
              initial={(profile?.full_name ?? profile?.email ?? "?").trim().charAt(0)}
              name={profile?.full_name ?? null}
              email={profile?.email ?? null}
              adminLabel={profile?.role === "admin" ? t.adminPanel : store.demoMode ? t.adminDemo : null}
              labels={{ account: t.myAccount, accountSettings: t.accountSettings, adminPanel: t.adminPanel, signOut: t.signOut }}
            />
            </div>
            <MenuDrawer
              brand={settings.name}
              primary={primary}
              secondary={secondary}
              signedIn={Boolean(profile)}
              accountLinks={accountLinks}
              labels={{ menu: t.menu, close: t.close, signOut: t.signOut }}
            />
          </div>
        </div>
      </HeaderShell>
    </>
  );
}
