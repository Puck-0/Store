"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/admin/action-form";
import { adminDb, DEMO_RESULT } from "@/lib/admin-access";
import { readCoupon } from "@/lib/marketing-input";

const failed: FormState = { error: "Could not save. Please try again." };

/** id is null for a new coupon. */
export async function saveCoupon(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;
  const input = readCoupon(form);
  if ("error" in input) return { error: input.error };

  const query = id ? db.from("coupons").update(input.data).eq("id", id) : db.from("coupons").insert(input.data);
  const { data, error } = await query.select("id");
  if (error?.code === "23505") return { error: "This code already exists." };
  if (error || !data.length) return failed;

  revalidatePath("/admin/coupons");
  return { ok: id ? "Saved." : "Coupon created." };
}

export async function deleteCoupon(id: string): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;
  const { error } = await db.from("coupons").delete().eq("id", id);
  if (error) return failed;
  revalidatePath("/admin/coupons");
  return {};
}
