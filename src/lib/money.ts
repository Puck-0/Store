export type CurrencyFormat = { currency: string; currencySymbol: string | null };

/** "$35.00", "€35.00", or a symbol the admin typed ("DA 35.00"). Numbers always use Latin digits. */
export function formatCurrency(cents: number, { currency, currencySymbol }: CurrencyFormat) {
  const amount = cents / 100;
  if (currencySymbol) {
    const digits = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
    return currencySymbol + (/\p{L}$/u.test(currencySymbol) ? " " : "") + digits;
  }
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export type DisplayMoney = { currency: string; rate: number };

/** A store-currency amount converted at `rate`, e.g. "≈ DZD 4,680". Big amounts drop decimals and round to 10. */
export function formatConverted(cents: number, { currency, rate }: DisplayMoney) {
  let amount = (cents / 100) * rate;
  const big = amount >= 1000;
  if (big) amount = Math.round(amount / 10) * 10;
  try {
    return "≈ " + new Intl.NumberFormat("en-US", { style: "currency", currency, ...(big ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}) }).format(amount);
  } catch {
    return `≈ ${currency} ${amount.toFixed(2)}`;
  }
}

/** What visitors see: converted when a display currency applies, otherwise the store currency. */
export function formatMoney(cents: number, settings: CurrencyFormat & { display?: DisplayMoney | null }) {
  return settings.display ? formatConverted(cents, settings.display) : formatCurrency(cents, settings);
}
