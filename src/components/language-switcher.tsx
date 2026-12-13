"use client";

import { useTransition } from "react";
import { store } from "@/config/store";
import { setLocale } from "@/i18n/actions";
import { useLocale, useT } from "@/i18n/client";

const names = { en: "English", fr: "Français", ar: "العربية" } as const;

/**
 * `compact` is the header button: it shows the language code (EN / FR / AR) and a native picker with the
 * full names opens on tap. The default is a plain labelled select (used in the footer).
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const t = useT();
  const [pending, start] = useTransition();
  const select = (
    <select
      aria-label={t.language}
      value={locale}
      disabled={pending}
      onChange={(e) => start(() => setLocale(e.target.value))}
      className={compact ? "absolute inset-0 size-full cursor-pointer opacity-0" : "field mt-0"}
    >
      {store.locales.map((l) => (
        <option key={l} value={l} className="text-ink">
          {names[l]}
        </option>
      ))}
    </select>
  );
  if (!compact) return select;
  return (
    <span className="relative inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-card border border-frame-muted/60 px-2 font-heading text-xs font-extrabold uppercase hover:border-lime hover:text-lime focus-within:border-lime">
      <svg width="14" height="14" className="hidden sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </svg>
      {locale.toUpperCase()}
      {select}
    </span>
  );
}
