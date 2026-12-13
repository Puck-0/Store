import "server-only";
import { store } from "@/config/store";
import { mockProvider } from "./mock";
import { stripeProvider } from "./stripe";
import type { PaymentProvider } from "./types";

/** Stripe when its key is set; the fake demo page only while demoMode is on; otherwise no payments. */
export function getProvider(): PaymentProvider | null {
  const forceMock = process.env.PAYMENT_PROVIDER === "mock";
  if (process.env.STRIPE_SECRET_KEY && !(forceMock && store.demoMode)) return stripeProvider;
  return store.demoMode ? mockProvider : null;
}

export type PaymentMode = "test" | "live" | "mock" | "off";

/** What the store is really charging with; never exposes the key itself. */
export function getPaymentMode(): PaymentMode {
  const provider = getProvider();
  if (!provider) return "off";
  if (provider.name === "mock") return "mock";
  return /^(sk|rk)_test_/.test(process.env.STRIPE_SECRET_KEY ?? "") ? "test" : "live";
}

/** True while no real money can move (Stripe test keys or the demo payment page). */
export const isTestPayments = () => ["test", "mock"].includes(getPaymentMode());
