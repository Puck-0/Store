import { CartView } from "@/components/cart/cart-view";
import { en as t } from "@/i18n/en";

export default function CartPage() {
  return (
    <main className="mx-auto max-w-2xl p-4 sm:p-8">
      <h1 className="mb-4 text-2xl font-bold">{t.cart}</h1>
      <CartView />
    </main>
  );
}
