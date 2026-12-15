"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GoogleSignIn } from "@/components/google-sign-in";

type Labels = { account: string; accountSettings: string; adminPanel: string; signOut: string };

const item =
  "flex min-h-11 items-center justify-between gap-3 px-4 font-heading text-sm font-extrabold uppercase tracking-wide hover:bg-white/10 hover:text-lime";

/** The profile circle in the header: opens account settings (and the admin panel for admins). */
export function AccountMenu({
  signedIn,
  initial,
  name,
  email,
  adminLabel,
  labels,
}: {
  signedIn: boolean;
  initial: string;
  name: string | null;
  email: string | null;
  /** Set for admins (and for demo visitors on the portfolio demo): the label of the admin link. */
  adminLabel: string | null;
  labels: Labels;
}) {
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

  return (
    <div ref={root} className="relative ms-1">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={labels.account}
        onClick={() => setOpen((v) => !v)}
        className={`grid size-9 place-items-center rounded-full sm:size-10 border font-heading text-sm font-extrabold uppercase transition-colors hover:border-lime hover:text-lime ${open ? "border-lime text-lime" : "border-frame-muted/60"}`}
      >
        {signedIn ? (
          initial
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
        )}
      </button>

      {open && (
        <div role="menu" className="on-frame absolute end-0 top-full z-50 mt-3 w-64 border border-white/15 bg-frame py-2 text-frame-fg shadow-2xl">
          {signedIn ? (
            <>
              <div className="border-b border-white/10 px-4 pb-3 pt-1">
                <p className="truncate font-heading text-sm font-extrabold">{name ?? email}</p>
                {name && email && <p className="truncate text-xs text-frame-muted">{email}</p>}
              </div>
              <Link href="/account" role="menuitem" onClick={() => setOpen(false)} className={item}>
                {labels.accountSettings} <span aria-hidden>→</span>
              </Link>
              {adminLabel && (
                <Link href="/admin" role="menuitem" onClick={() => setOpen(false)} className={item}>
                  {adminLabel} <span aria-hidden className="tech bg-lime px-1.5 text-[0.65rem] text-ink">ADMIN</span>
                </Link>
              )}
              <form action="/auth/signout" method="post" className="mt-1 border-t border-white/10 pt-1">
                <button type="submit" role="menuitem" className={`${item} w-full text-frame-muted`}>
                  {labels.signOut}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col gap-2 px-4 py-2">
              {adminLabel && (
                <Link href="/admin" role="menuitem" onClick={() => setOpen(false)} className="font-heading text-sm font-extrabold uppercase tracking-wide hover:text-lime">
                  {adminLabel} →
                </Link>
              )}
              <GoogleSignIn next="/" className="btn-primary w-full" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
