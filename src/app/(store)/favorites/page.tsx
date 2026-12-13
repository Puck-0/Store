import Link from "next/link";
import { SignInPanel } from "@/components/sign-in-panel";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getFavorites } from "@/lib/account";
import { getProfile } from "@/lib/auth";

export default async function FavoritesPage() {
  const t = await getT();
  const profile = await getProfile();

  if (!profile) {
    return (
      <main className="container-page py-10 sm:py-16">
        <SignInPanel next="/favorites" title={t.favorites} text={t.signInToSave} />
      </main>
    );
  }

  const favorites = await getFavorites(profile.id);
  return (
    <main className="container-page flex flex-col gap-8 py-8 sm:py-12">
      <h1 className="display text-6xl italic sm:text-8xl">{t.favorites}</h1>
      {favorites.length ? (
        <ProductGrid products={favorites} />
      ) : (
        <div className="flex flex-col items-start gap-5 py-6">
          <p className="display text-4xl sm:text-5xl">{t.noFavorites}</p>
          <Link href="/products" className="btn-primary">
            {t.shopNow}
          </Link>
        </div>
      )}
    </main>
  );
}
