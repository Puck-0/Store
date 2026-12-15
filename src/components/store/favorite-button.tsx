"use client";

import { useState } from "react";
import { GoogleSignIn } from "@/components/google-sign-in";
import { useT } from "@/i18n/client";
import { createClient } from "@/lib/supabase/client";

const heart = "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z";

/** Heart toggle. `icon` is the round overlay for product cards; the default is the labelled button. */
export function FavoriteButton({
  productId,
  slug,
  userId,
  initial,
  variant = "button",
}: {
  productId: string;
  slug: string;
  userId: string | null;
  initial: boolean;
  variant?: "button" | "icon";
}) {
  const t = useT();
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(false);

  async function toggle() {
    if (!userId) return setAsked((v) => !v);
    setBusy(true);
    const table = createClient().from("favorites");
    const { error } = on
      ? await table.delete().eq("user_id", userId).eq("product_id", productId)
      : await table.insert({ user_id: userId, product_id: productId });
    if (!error) setOn(!on);
    setBusy(false);
  }

  const icon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={heart} />
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className="absolute end-2 top-2 z-10">
        <button
          type="button"
          aria-pressed={on}
          aria-label={on ? t.saved : t.save}
          disabled={busy}
          onClick={toggle}
          className={`grid size-10 place-items-center rounded-full bg-surface shadow-sm transition-colors hover:bg-ink hover:text-chalk ${on ? "text-accent" : "text-foreground"}`}
        >
          {icon}
        </button>
        {asked && (
          <div className="absolute end-0 top-12 flex w-56 flex-col items-start gap-2 rounded-card border border-line bg-surface p-3 text-sm shadow-xl">
            <p>{t.signInToSave}</p>
            <GoogleSignIn next={`/products/${slug}`} className="btn-primary min-h-10! px-3! text-xs!" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-pressed={on}
        aria-label={on ? t.saved : t.save}
        disabled={busy}
        onClick={toggle}
        className={`grid size-12 place-items-center rounded-card border-2 border-foreground transition-colors hover:bg-foreground hover:text-background ${on ? "text-accent" : ""}`}
      >
        {icon}
      </button>
      {asked && (
        <div className="absolute end-0 top-14 z-20 flex w-60 flex-col items-start gap-2 rounded-card border border-line bg-surface p-3 text-sm shadow-xl">
          <p>{t.signInToSave}</p>
          <GoogleSignIn next={`/products/${slug}`} className="btn-primary min-h-10! px-3! text-xs!" />
        </div>
      )}
    </div>
  );
}
