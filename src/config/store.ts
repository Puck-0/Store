// Everything that changes from one client to another starts here.
export const store = {
  name: "Sneaker Store",
  description: "Demo sneaker store",
  currency: "USD",
  locales: ["en", "fr", "ar"] as const,
  defaultLocale: "en" as const,
  shippingCents: 1000,
  freeShippingFromCents: 15000,
  contactEmail: "soliabdo96@gmail.com", // shown on the Contact and About pages
  whatsapp: "213783099260", // WhatsApp number, international format without + (Algeria 0783 09 92 60)
  whatsappDisplay: "+213 783 09 92 60",
  portfolioUrl: "https://puck-0.github.io/AS/", // designer portfolio, shown on the Contact page of the demo
  shippingCountries: ["US", "CA", "GB", "FR", "DE", "ES", "IT", "NL", "BE", "CH", "AU"], // where we ship
  sizes: ["40", "41", "42", "43", "44", "45"],
  demoMode: true, // demo admin and test payments
};

export type Locale = (typeof store.locales)[number];
