"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/admin/action-form";
import { adminDb, DEMO_RESULT } from "@/lib/admin-access";

const STATUSES = ["pending", "paid", "shipped", "cancelled"];

export async function setOrderStatus(id: string, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;

  const status = String(form.get("status"));
  if (!STATUSES.includes(status)) return { error: "Unknown status." };
  const { data, error } = await db.from("orders").update({ status }).eq("id", id).select("id");
  if (error || !data.length) return { error: "Could not save. Please try again." };

  revalidatePath("/admin", "layout");
  return { ok: "Saved." };
}
