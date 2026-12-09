import Link from "next/link";
import { store } from "@/config/store";
import { getProfile } from "@/lib/auth";
import { CartLink } from "./cart/cart-link";
import { GoogleSignIn } from "./google-sign-in";

export async function Header() {
  const profile = await getProfile();

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
      <Link href="/" className="font-bold">
        {store.name}
      </Link>
      <nav className="flex flex-wrap items-center gap-4">
        <Link href="/products">Products</Link>
        <CartLink />
        {profile?.role !== "admin" && store.demoMode && <Link href="/admin">Admin demo</Link>}
        {profile ? (
          <>
            {profile.role === "admin" && <Link href="/admin">Admin</Link>}
            <Link href="/account">{profile.full_name ?? profile.email}</Link>
            <form action="/auth/signout" method="post">
              <button type="submit" className="rounded border px-3 py-1">
                Sign out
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
