"use client";

import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { useLocale } from "@/i18n/client";

const names = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "ar", name: "العربية" },
] as const;

/** Language as three big chips (saved in the account, like the header menu does). */
export function LanguageChips({ label }: { label: string }) {
  const locale = useLocale();
  const [pending, start] = useTransition();
  return (
    <div className="flex flex-col gap-3">
      <p className="font-heading text-sm font-extrabold uppercase tracking-wider">{label}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {names.map((l) => (
          <button
            key={l.code}
            type="button"
            disabled={pending}
            className="chip disabled:opacity-60"
            aria-current={locale === l.code ? "true" : undefined}
            onClick={() => locale !== l.code && start(() => setLocale(l.code))}
          >
            {l.name}
          </button>
        ))}
      </div>
    </div>
  );
}
