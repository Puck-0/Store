"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { store } from "@/config/store";
import { setLocale } from "@/i18n/actions";
import { useLocale, useT } from "@/i18n/client";

const names = { en: "English", fr: "Français", ar: "العربية" } as const;

const globe = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
  </svg>
);

/**
 * Custom dropdown (the native <select> popup cannot be styled). `compact` is the header button: it shows the
 * language code (EN / FR / AR) and opens a menu below it. The default is the footer version: full language
 * name, menu opens upward. Both menus use the same dark "frame" look as the account menu.
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const t = useT();
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  function choose(l: string) {
    setOpen(false);
    if (l !== locale) start(() => setLocale(l));
  }

  const trigger = compact
    ? `inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-card border px-2 font-heading text-xs font-extrabold uppercase transition-colors hover:border-lime hover:text-lime ${open ? "border-lime text-lime" : "border-frame-muted/60"}`
    : `inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-card border px-3 font-heading text-sm font-extrabold transition-colors hover:border-lime hover:text-lime ${open ? "border-lime text-lime" : "border-white/25"}`;

  return (
    <div ref={root} className={`on-frame relative ${compact ? "" : "text-frame-fg"}`}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.language}
        disabled={pending}
        onClick={() => setOpen((v) => !v)}
        className={`${trigger} disabled:opacity-60`}
      >
        <span className="flex items-center gap-1.5">
          <span className={compact ? "hidden sm:block" : ""}>{globe}</span>
          {compact ? locale.toUpperCase() : names[locale]}
        </span>
        {!compact && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t.language}
          className={`absolute z-50 w-44 border border-white/15 bg-frame py-1 text-frame-fg shadow-2xl ${compact ? "end-0 top-full mt-3" : "bottom-full start-0 mb-2"}`}
        >
          {store.locales.map((l) => {
            const active = l === locale;
            return (
              <button
                key={l}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                lang={l}
                onClick={() => choose(l)}
                className={`flex min-h-11 w-full items-center justify-between gap-3 px-4 text-start font-heading text-sm font-extrabold transition-colors hover:bg-white/10 hover:text-lime ${active ? "text-lime" : ""}`}
              >
                {names[l]}
                <span className="tech text-[0.65rem] text-frame-muted">{l.toUpperCase()}</span>
                {active && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="order-first">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
