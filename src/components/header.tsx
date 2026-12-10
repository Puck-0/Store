import Link from "next/link";
import { store } from "@/config/store";
import { getT } from "@/i18n/server";
import { getProfile } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { CartLink } from "./cart/cart-link";
import { GoogleSignIn } from "./google-sign-in";
import { LanguageSwitcher } from "./language-switcher";

export async function Header() {
  const profile = await getProfile();
  const t = await getT();
  const settings = await getSettings();

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
      <Link href="/" className="font-bold">
        {settings.name}
      </Link>
      <nav className="flex flex-wrap items-center gap-4">
        <Link href="/products">{t.products}</Link>
        <CartLink />
        <LanguageSwitcher />
        {profile?.role !== "admin" && store.demoMode && <Link href="/admin">{t.adminDemo}</Link>}
        {profile ? (
          <>
            {profile.role === "admin" && <Link href="/admin">{t.admin}</Link>}
            <Link href="/account">{profile.full_name ?? profile.email}</Link>
            <form action="/auth/signout" method="post">
              <button type="submit" className="rounded border px-3 py-1">
                {t.signOut}
              </button>
            </form>
          </>
        ) : (
          <GoogleSignIn />
        )}
      </nav>
    </header>
  );
}
