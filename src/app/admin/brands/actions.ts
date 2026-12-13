"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/admin/action-form";
import { getT } from "@/i18n/server";
import { adminDb, demoResult } from "@/lib/admin-access";
import { removeFiles } from "@/lib/remove-files";
import { storagePath } from "@/lib/storage";

const failed = async (): Promise<FormState> => ({ error: (await getT()).a.errors.failed });
const refresh = () => revalidatePath("/", "layout");

/** id is null for a new brand. The name must equal the category written on the brand's products. */
export async function saveBrand(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return demoResult();
  const { a } = await getT();
  const name = String(form.get("name") ?? "").trim();
  if (!name || name.length > 40) return { error: a.errors.name };

  const query = id ? db.from("brands").update({ name }).eq("id", id) : db.from("brands").insert({ name });
  const { data, error } = await query.select("id");
  if (error?.code === "23505") return { error: a.errors.brandExists };
  if (error || !data.length) return failed();

  refresh();
  return { ok: id ? a.msgSaved : a.msgBrandCreated };
}

export async function setBrandLogo(id: string, urls: string[]): Promise<FormState> {
  const db = await adminDb();
  if (!db) return demoResult();
  const url = urls[0];
  if (!url || storagePath(url) === null) return failed();

  const { data: old } = await db.from("brands").select("logo_url").eq("id", id).single();
  if (!old) return failed();
  const { error } = await db.from("brands").update({ logo_url: url }).eq("id", id);
  if (error) return failed();

  await removeFiles(db, [old.logo_url]);
  refresh();
  return {};
}

export async function deleteBrand(id: string): Promise<FormState> {
  const db = await adminDb();
  if (!db) return demoResult();
  const { data, error } = await db.from("brands").delete().eq("id", id).select("logo_url");
  if (error) return failed();

  await removeFiles(db, (data ?? []).map((b) => b.logo_url as string | null));
  refresh();
  return {};
}
