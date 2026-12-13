// Pure parsing and validation of the admin product forms.

/** "120" or "120.5" -> cents. Null when not a positive amount. */
export function parsePrice(value: string): number | null {
  const match = /^(\d{1,6})(?:[.,](\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return cents > 0 ? cents : null;
}

/** Whole number inside [min, max], or null. */
export function parseWhole(value: string, min: number, max: number): number | null {
  if (!/^\d{1,6}$/.test(value.trim())) return null;
  const n = Number(value.trim());
  return n >= min && n <= max ? n : null;
}

export function slugify(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

/** Up to 12 label/value pairs; a row needs both parts. Never filled in automatically. */
export const MAX_SPECS = 12;
export function readSpecs(form: FormData) {
  const specs: { label: string; value: string }[] = [];
  for (let i = 0; i < MAX_SPECS; i++) {
    const label = text(form, `spec_label_${i}`).slice(0, 40);
    const value = text(form, `spec_value_${i}`).slice(0, 120);
    if (label && value) specs.push({ label, value });
  }
  return specs;
}

/** Columns added by supabase/phase8.sql. A database that has not run it yet still saves the rest. */
export const NEW_PRODUCT_FIELDS = ["category", "is_featured", "specs"] as const;
export const isMissingColumn = (error: { code?: string } | null) => error?.code === "PGRST204" || error?.code === "42703";
export function withoutNewFields<T extends Record<string, unknown>>(data: T) {
  const copy: Record<string, unknown> = { ...data };
  for (const key of NEW_PRODUCT_FIELDS) delete copy[key];
  return copy;
}

export function readProduct(form: FormData) {
  const name = text(form, "name");
  const price_cents = parsePrice(text(form, "price"));
  const discount_percent = parseWhole(text(form, "discount") || "0", 0, 90);
  const description_en = text(form, "description_en");

  if (!name || name.length > 120) return { error: "name" } as const;
  if (price_cents === null) return { error: "price" } as const;
  if (discount_percent === null) return { error: "discount" } as const;
  if (!description_en) return { error: "descEn" } as const;

  return {
    data: {
      name,
      price_cents,
      discount_percent,
      description_en,
      description_fr: text(form, "description_fr") || null,
      description_ar: text(form, "description_ar") || null,
      is_published: form.get("is_published") === "on",
      category: text(form, "category").slice(0, 40) || null,
      is_featured: form.get("is_featured") === "on",
      specs: readSpecs(form),
    },
  } as const;
}
