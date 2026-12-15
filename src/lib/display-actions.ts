"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { DISPLAY_COOKIE } from "./display-currency";

/** Saves the visitor's own pick ("auto" goes back to detecting their country). Unknown codes are ignored by getDisplay. */
export async function setDisplayCurrency(code: string) {
  const jar = await cookies();
  if (code === "auto") jar.delete(DISPLAY_COOKIE);
  else if (/^[A-Z]{3}$/.test(code)) jar.set(DISPLAY_COOKIE, code, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}
