"use client";

import { useRef } from "react";
import { useT } from "@/i18n/client";

/** Mobile/tablet: the filters open as a full-screen sheet (native dialog) instead of a sidebar. */
export function FilterSheet({ children, activeCount }: { children: React.ReactNode; activeCount: number }) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="btn-outline min-h-11! flex-1 px-4!">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
        {t.filters}
        {activeCount > 0 && <span className="tech rounded-full bg-accent px-2 text-xs text-accent-ink">{activeCount}</span>}
      </button>
      <dialog
        ref={dialog}
        onSubmit={() => dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-surface p-0 text-foreground backdrop:bg-black/60"
      >
        <div className="flex min-h-full flex-col px-4 pt-4">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="display text-3xl">{t.filters}</h2>
            <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className="grid size-11 place-items-center text-3xl">
              ×
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
