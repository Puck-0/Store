"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/admin/action-form";
import { adminDb, DEMO_RESULT } from "@/lib/admin-access";
import { readEvent } from "@/lib/marketing-input";
import { removeFiles } from "@/lib/remove-files";
import { storagePath } from "@/lib/storage";

const failed: FormState = { error: "Could not save. Please try again." };
const refresh = () => revalidatePath("/", "layout");

/** id is null for a new event. */
export async function saveEvent(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;
  const input = readEvent(form);
  if ("error" in input) return { error: input.error };

  const query = id ? db.from("events").update(input.data).eq("id", id) : db.from("events").insert(input.data);
  const { data, error } = await query.select("id");
  if (error || !data.length) return failed;

  refresh();
  return { ok: id ? "Saved." : "Event created. You can now add its image." };
}

export async function setEventImage(id: string, urls: string[]): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;
  const url = urls[0];
  if (!url || storagePath(url) === null) return failed;

  const { data: old } = await db.from("events").select("image_url").eq("id", id).single();
  if (!old) return failed;
  const { error } = await db.from("events").update({ image_url: url }).eq("id", id);
  if (error) return failed;

  await removeFiles(db, [old.image_url]);
  refresh();
  return {};
}

export async function deleteEvent(id: string): Promise<FormState> {
  const db = await adminDb();
  if (!db) return DEMO_RESULT;
  const { data, error } = await db.from("events").delete().eq("id", id).select("image_url");
  if (error) return failed;

  await removeFiles(db, (data ?? []).map((e) => e.image_url as string | null));
  refresh();
  return {};
}
