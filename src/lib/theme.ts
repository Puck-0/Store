import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { defaultTheme, isTheme, type Theme } from "./theme-shared";

/** The saved store colors. Falls back to the built-in ones, also before phase14.sql has run. */
export const getTheme = cache(async (): Promise<Theme> => {
  const db = await createClient();
  const { data } = await db.from("settings").select("theme").eq("id", true).maybeSingle();
  return isTheme(data?.theme) ? data.theme : defaultTheme;
});
