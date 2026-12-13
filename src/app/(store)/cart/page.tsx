import { CartView } from "@/components/cart/cart-view";
import { DemoNote } from "@/components/demo-note";
import { TestBanner } from "@/components/test-banner";
import { getT } from "@/i18n/server";

export default async function CartPage() {
  const t = await getT();
  return (
    <main className="container-page flex flex-col gap-6 py-8 sm:py-12">
      <h1 className="display text-6xl italic sm:text-8xl">{t.cart}</h1>
      <DemoNote />
      <TestBanner showCard />
      <CartView />
    </main>
  );
}
