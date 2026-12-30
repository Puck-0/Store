// Storefront reads. Filters are explicit because RLS lets admins see hidden rows.
import { createClient } from "./supabase/server";
import type { CatalogProduct, StoreEvent } from "./types";

const FIELDS = "*, product_colors(*, variants(id, size, stock))";

/** Lowest `position` first, so the colour shown in lists and chosen by default is the one the admin ranks first. Stable: without the column nothing moves. */
export function sortColors<T extends CatalogProduct>(products: T[]): T[] {
  for (const p of products) p.product_colors?.sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  return products;
}

export async function getCatalog() {
  const db = await createClient();
  const { data, error } = await db
    .from("products")
    .select(FIELDS)
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(500);
  return { products: sortColors((data ?? []) as CatalogProduct[]), failed: Boolean(error) };
}

export async function getProduct(slug: string) {
  const db = await createClient();
  const { data } = await db.from("products").select(FIELDS).eq("slug", slug).eq("is_published", true).maybeSingle();
  return data ? sortColors([data as CatalogProduct])[0] : null;
}

export async function getLiveEvents() {
  const db = await createClient();
  const now = new Date().toISOString();
  const { data } = await db
    .from("events")
    .select("*")
    .eq("is_active", true)
    .lte("starts_at", now)
    .or(`ends_at.is.null,ends_at.gt.${now}`)
    .order("starts_at", { ascending: false })
    .limit(5);
  return (data ?? []) as StoreEvent[];
}
