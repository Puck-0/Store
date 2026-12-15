// Shared (server + client) helpers for showing prices in the visitor's own currency.
// Display only: orders and Stripe payments always use the store currency (settings.currency).

export const DISPLAY_COOKIE = "display-currency";

const EURO_COUNTRIES = ["AT", "BE", "BG", "CY", "EE", "FI", "FR", "DE", "GR", "HR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES"];

/** Visitor country (ISO 3166-1 alpha-2, from the host's geo header) → currency shown to them. */
export const COUNTRY_CURRENCY: Record<string, string> = {
  ...Object.fromEntries(EURO_COUNTRIES.map((c) => [c, "EUR"])),
  US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK",
  PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", TR: "TRY", JP: "JPY", CN: "CNY", IN: "INR", BR: "BRL", MX: "MXN",
  ZA: "ZAR", NG: "NGN",
  DZ: "DZD", MA: "MAD", TN: "TND", EG: "EGP", SA: "SAR", AE: "AED", QA: "QAR", KW: "KWD", JO: "JOD",
};

/** What the manual currency menu offers (besides the store's own currency). */
export const DISPLAY_CURRENCIES = [...new Set(Object.values(COUNTRY_CURRENCY))].sort();

export function currencyForCountry(country: string | null | undefined) {
  return country ? (COUNTRY_CURRENCY[country.toUpperCase()] ?? null) : null;
}
