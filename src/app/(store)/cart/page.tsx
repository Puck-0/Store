import { CartHeader, CartView } from "@/components/cart/cart-view";
import { DemoNote } from "@/components/demo-note";
import { TestBanner } from "@/components/test-banner";
import { getT } from "@/i18n/server";

export default async function CartPage() {
  const t = await getT();
  return (
    <main className="flex flex-col gap-8 pb-8 sm:gap-12 sm:pb-12">
      <CartHeader title={t.cart} />
      <div className="container-page flex flex-col gap-6">
        <DemoNote />
        <TestBanner showCard />
        <CartView />
      </div>
    </main>
  );
}
