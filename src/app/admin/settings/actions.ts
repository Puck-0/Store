"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/components/admin/action-form";
import { themeUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { adminDb, demoResult } from "@/lib/admin-access";
import { readSettings } from "@/lib/settings-input";
import { isTheme, readable, themeKeys } from "@/lib/theme-shared";

export async function saveSettings(_: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return demoResult();
  const { a } = await getT();
  const input = readSettings(form);
  if (input.error !== undefined) return { error: a.errors[input.error] };

  const { data, error } = await db.from("settings").update(input.data).eq("id", true).select("id");
  if (error || !data.length) return { error: a.errors.failed };

  revalidatePath("/", "layout");
  return { ok: a.msgSaved };
}

/** Separate from saveSettings, so the other settings still save before phase14.sql has run. */
export async function saveTheme(_: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  if (!db) return demoResult();
  const { a } = await getT();
  const ui = themeUi[await getLocale()];
  const theme = Object.fromEntries(themeKeys.map((k) => [k, String(form.get(k) ?? "")]));
  if (!isTheme(theme)) return { error: a.errors.failed };
  if (!readable(theme)) return { error: ui.low };

  const { data, error } = await db.from("settings").update({ theme }).eq("id", true).select("id");
  if (error || !data.length) return { error: ui.failed };

  revalidatePath("/", "layout");
  return { ok: a.msgSaved };
}
