// Brand logos. Tolerant on purpose: a database without supabase/phase9.sql simply has no brands.
import { createClient } from "./supabase/server";
import type { Brand } from "./types";

export async function getBrands(): Promise<Brand[]> {
  const db = await createClient();
  const { data, error } = await db.from("brands").select("*").order("sort_order").order("name");
  return error ? [] : ((data ?? []) as Brand[]);
}

/** The brand whose name is this category, ignoring case. */
export const brandOf = (brands: Brand[], category: string | null | undefined) =>
  category ? brands.find((b) => b.name.toLowerCase() === category.toLowerCase()) ?? null : null;
