// Pure search, filtering and sorting of the catalog.
import { finalPrice } from "./pricing";
import type { CatalogProduct } from "./types";

export type CatalogQuery = {
  q: string;
  size: string;
  sale: boolean;
  color: string;
  instock: boolean;
  max: number | null;
  category: string;
  sort: "newest" | "price-up" | "price-down";
};

export function readQuery(params: Record<string, string | string[] | undefined>): CatalogQuery {
  const one = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  const sort = one("sort");
  return {
    q: one("q").trim().slice(0, 80),
    size: one("size"),
    sale: one("sale") === "1",
    color: one("color").slice(0, 40),
    instock: one("instock") === "1",
    max: Number(one("max")) > 0 && Number(one("max")) < 1e7 ? Number(one("max")) : null,
    category: one("category").slice(0, 40),
    sort: sort === "price-up" || sort === "price-down" ? sort : "newest",
  };
}

export const inStock = (p: CatalogProduct) => p.product_colors.some((c) => c.variants.some((v) => v.stock > 0));

/** Lowercase, accent-free text so "Élan" matches "elan". */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Expects products ordered newest first. Every word of the search must appear in the name or description. */
export function filterCatalog(products: CatalogProduct[], query: CatalogQuery) {
  const words = plain(query.q).split(/\s+/).filter(Boolean);
  const found = products.filter((p) => {
    const text = plain(`${p.name} ${p.description_en} ${p.category ?? ""}`);
    return (
      words.every((w) => text.includes(w)) &&
      (!query.category || p.category === query.category) &&
      (!query.sale || p.discount_percent > 0) &&
      (!query.color || p.product_colors.some((c) => c.name === query.color)) &&
      (!query.instock || inStock(p)) &&
      (query.max === null || finalPrice(p.price_cents, p.discount_percent) <= Math.round(query.max * 100)) &&
      (!query.size || p.product_colors.some((c) => c.variants.some((v) => v.size === query.size && v.stock > 0)))
    );
  });
  if (query.sort === "newest") return found;
  const price = (p: CatalogProduct) => finalPrice(p.price_cents, p.discount_percent);
  const direction = query.sort === "price-up" ? 1 : -1;
  return [...found].sort((a, b) => (price(a) - price(b)) * direction);
}

/** Distinct categories of the published products, with how many products each has. */
export function listCategories(products: CatalogProduct[]) {
  const counts = new Map<string, number>();
  for (const p of products) if (p.category) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
}
