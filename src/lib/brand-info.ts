// A short, factual line about each brand shown under the shop title when that brand is selected,
// and the accent colour its products get in the home hero. Keys are the brand name in lowercase letters only (see brandKey).
import type { Locale } from "@/config/store";
import { brandKey } from "./brand-logos";

type L10n = Record<Locale, string>;
export type BrandInfo = { year: number; country: L10n; tagline: L10n; accent: string };

const BRAND_INFO: Record<string, BrandInfo> = {
  nike: {
    year: 1964,
    country: { en: "USA", fr: "États-Unis", ar: "الولايات المتحدة" },
    tagline: {
      en: "Performance footwear built around air, speed and the swoosh.",
      fr: "Chaussures de performance bâties sur l'air, la vitesse et le swoosh.",
      ar: "أحذية أداء قائمة على الهواء والسرعة والشعار الشهير.",
    },
    accent: "#f07835",
  },
  adidas: {
    year: 1949,
    country: { en: "Germany", fr: "Allemagne", ar: "ألمانيا" },
    tagline: {
      en: "Three stripes of sport heritage, from the track to the street.",
      fr: "Trois bandes d'héritage sportif, de la piste à la rue.",
      ar: "ثلاثة خطوط من إرث الرياضة، من الملعب إلى الشارع.",
    },
    accent: "#405ce8",
  },
  puma: {
    year: 1948,
    country: { en: "Germany", fr: "Allemagne", ar: "ألمانيا" },
    tagline: {
      en: "Sport and street style, led by the leaping cat.",
      fr: "Sport et style urbain, menés par le félin bondissant.",
      ar: "رياضة وأسلوب شارع، يقودهما الفهد القافز.",
    },
    accent: "#c5d94b",
  },
  newbalance: {
    year: 1906,
    country: { en: "USA", fr: "États-Unis", ar: "الولايات المتحدة" },
    tagline: {
      en: "Comfort-first running and lifestyle shoes with a cult following.",
      fr: "Running et lifestyle axés sur le confort, avec des fans fidèles.",
      ar: "أحذية جري وحياة يومية تضع الراحة أولاً ولها جمهور مخلص.",
    },
    accent: "#d8453c",
  },
  reebok: {
    year: 1958,
    country: { en: "United Kingdom", fr: "Royaume-Uni", ar: "المملكة المتحدة" },
    tagline: {
      en: "Classic leather court and fitness heritage.",
      fr: "L'héritage des classiques en cuir, du court à la salle de sport.",
      ar: "إرث الأحذية الجلدية الكلاسيكية، من الملاعب إلى صالات اللياقة.",
    },
    accent: "#33c4b0",
  },
};

export const brandInfo = (name: string | null | undefined): BrandInfo | null => (name ? BRAND_INFO[brandKey(name)] ?? null : null);
