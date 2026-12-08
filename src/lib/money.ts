import { store } from "@/config/store";

export function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: store.currency }).format(cents / 100);
}
