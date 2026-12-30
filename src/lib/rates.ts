import { cache } from "react";

/**
 * Exchange rates from the store currency to every other currency, refreshed twice a day.
 * Returns null if the provider is unreachable: the store then simply shows its own currency.
 */
export const getRates = cache(async (base: string): Promise<Record<string, number> | null> => {
  if (!/^[A-Z]{3}$/.test(base)) return null;
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${base}`, { next: { revalidate: 60 * 60 * 12 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.result === "success" && json.rates && typeof json.rates === "object" ? json.rates : null;
  } catch {
    return null;
  }
});
