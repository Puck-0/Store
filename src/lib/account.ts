// The signed-in user's own data. Explicit user filters: RLS lets admins see more.
import { sortColors } from "./catalog";
import { createClient } from "./supabase/server";
import type { CatalogProduct, Order } from "./types";

export async function isFavorite(userId: string, productId: string) {
  const db = await createClient();
  const { data } = await db.from("favorites").select("product_id").eq("user_id", userId).eq("product_id", productId);
  return Boolean(data?.length);
}

/** Ids of the user's favorite products (for the hearts on cards). */
export async function getFavoriteIds(userId: string) {
  const db = await createClient();
  const { data } = await db.from("favorites").select("product_id").eq("user_id", userId);
  return new Set((data ?? []).map((r) => r.product_id as string));
}

export async function getFavorites(userId: string) {
  const db = await createClient();
  const { data } = await db
    .from("favorites")
    .select("products(*, product_colors(*, variants(id, size, stock)))")
    .eq("user_id", userId);
  return sortColors(
    ((data ?? []) as unknown as { products: CatalogProduct }[])
      .map((row) => row.products)
      .filter((p) => p?.is_published),
  );
}

export async function getOrders(userId: string) {
  const db = await createClient();
  const { data } = await db
    .from("orders")
    .select("id, status, total_cents, coupon_code, created_at, ship_name, ship_address, order_items(*)")
    .eq("user_id", userId)
    .neq("status", "pending") // unfinished checkouts are not orders yet
    .order("created_at", { ascending: false });
  return (data ?? []) as unknown as Order[];
}
