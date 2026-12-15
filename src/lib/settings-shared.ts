import { store } from "@/config/store";
import type { DisplayMoney } from "./money";

/** Values the admin can change in Settings. The defaults come from src/config/store.ts. */
export type Settings = {
  name: string;
  currency: string;
  currencySymbol: string | null;
  shippingCents: number;
  freeShippingFromCents: number;
  shippingCountries: string[];
  sizes: string[];
  /** Set by the root layout for the current visitor; absent in the database settings. */
  display?: DisplayMoney | null;
};

export const defaultSettings: Settings = {
  name: store.name,
  currency: store.currency,
  currencySymbol: null,
  shippingCents: store.shippingCents,
  freeShippingFromCents: store.freeShippingFromCents,
  shippingCountries: [...store.shippingCountries],
  sizes: [...store.sizes],
};
