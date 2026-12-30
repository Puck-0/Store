import { cookies, headers } from "next/headers";
import { cache } from "react";
import { currencyForCountry, DISPLAY_COOKIE, DISPLAY_CURRENCIES } from "./display-currency";
import { getRates } from "./rates";
import type { DisplayMoney } from "./money";

/**
 * The currency this visitor sees prices in: their manual choice (cookie), else the one for their country
 * (Vercel's x-vercel-ip-country header), else the store currency. `display` is null when no conversion applies.
 */
export const getDisplay = cache(async (baseCurrency: string) => {
  const choice = (await cookies()).get(DISPLAY_COOKIE)?.value;
  const manual = choice && (choice === baseCurrency || DISPLAY_CURRENCIES.includes(choice)) ? choice : null;
  const auto = currencyForCountry((await headers()).get("x-vercel-ip-country"));
  const wanted = manual ?? auto;

  let display: DisplayMoney | null = null;
  if (wanted && wanted !== baseCurrency) {
    const rate = (await getRates(baseCurrency))?.[wanted];
    if (typeof rate === "number" && rate > 0) display = { currency: wanted, rate };
  }
  const options = [baseCurrency, ...DISPLAY_CURRENCIES.filter((c) => c !== baseCurrency)];
  return { mode: manual ?? "auto", display, options };
});
