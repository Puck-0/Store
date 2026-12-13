"use client";

import { useRef } from "react";
import { useT } from "@/i18n/client";

/** Search icon in the header: opens a full-width search over the page and goes to /products?q=. */
export function SearchOverlay() {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label={t.search}
        onClick={() => {
          dialog.current?.showModal();
          dialog.current?.querySelector("input")?.focus();
        }}
        className="grid size-10 place-items-center rounded-card hover:text-lime sm:size-11"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 w-full max-w-none bg-transparent p-0 backdrop:bg-black/70"
      >
        <form action="/products" className="on-frame bg-frame px-4 py-5 text-frame-fg sm:px-10 sm:py-10">
          <div className="mx-auto flex max-w-3xl items-center gap-2 border-b-2 border-frame-fg pb-2 focus-within:border-lime sm:gap-3 sm:pb-3">
            <input
              name="q"
              type="search"
              autoComplete="off"
              placeholder={t.searchPlaceholder}
              aria-label={t.search}
              className="display min-w-0 flex-1 bg-transparent text-2xl outline-none placeholder:text-frame-muted sm:text-5xl"
            />
            <button type="submit" aria-label={t.search} className="grid size-11 shrink-0 place-items-center bg-frame-fg text-frame hover:bg-lime">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center text-3xl hover:text-lime">
              ×
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
