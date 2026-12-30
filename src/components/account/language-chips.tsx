"use client";

import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { useLocale } from "@/i18n/client";

const names = [
  { code: "en", short: "EN", name: "English" },
  { code: "fr", short: "FR", name: "Français" },
  { code: "ar", short: "AR", name: "العربية" },
] as const;

/** Language as three big tiles (saved in the account, like the header menu does). */
export function LanguageChips({ label }: { label: string }) {
  const locale = useLocale();
  const [pending, start] = useTransition();
  return (
    <div className="grid grid-cols-3 gap-3" role="group" aria-label={label}>
      {names.map((l) => {
        const on = locale === l.code;
        return (
          <button
            key={l.code}
            type="button"
            disabled={pending}
            aria-pressed={on}
            className={`flex min-h-24 flex-col items-center justify-center gap-1 border-2 border-ink transition-all disabled:opacity-60 ${
              on ? "-translate-y-0.5 bg-lime shadow-[0.3rem_0.3rem_0_0_var(--ink)]" : "bg-surface hover:-translate-y-0.5 hover:shadow-[0.3rem_0.3rem_0_0_var(--blue)]"
            }`}
            onClick={() => !on && start(() => setLocale(l.code))}
          >
            <span className="display text-3xl">{l.short}</span>
            <span className="text-xs font-semibold">{l.name}</span>
          </button>
        );
      })}
    </div>
  );
}
