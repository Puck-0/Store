"use client";

import Link from "next/link";
import { useRef } from "react";
import { GoogleSignIn } from "@/components/google-sign-in";
import { Logo } from "@/components/logo";

type NavLink = { href: string; label: string };

/** The hamburger menu: a full-height dark side panel with large numbered links. */
export function MenuDrawer({
  brand,
  primary,
  secondary,
  signedIn,
  labels,
}: {
  brand: string;
  primary: NavLink[];
  secondary: NavLink[];
  signedIn: boolean;
  labels: { menu: string; close: string; signOut: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button type="button" aria-label={labels.menu} onClick={() => dialog.current?.showModal()} className="grid size-10 place-items-center rounded-card hover:text-lime sm:size-11">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={labels.menu}
        className="drawer on-frame texture-grid fixed inset-y-0 start-auto end-0 m-0 h-dvh max-h-none w-full max-w-none bg-frame p-0 text-frame-fg sm:max-w-md"
      >
        <div className="flex min-h-full flex-col gap-8 px-6 py-5">
          <div className="flex items-center justify-between">
            <Logo name={brand} />
            <button type="button" aria-label={labels.close} onClick={close} className="grid size-11 place-items-center text-3xl hover:text-lime">
              ×
            </button>
          </div>

          <nav aria-label={labels.menu}>
            <ul>
              {primary.map((l, i) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="group flex items-baseline gap-4 border-b border-white/10 py-3">
                    <span className="tech text-sm text-lime">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-5xl italic transition-colors group-hover:text-lime sm:text-6xl">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {secondary.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className="block py-2 text-frame-muted hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            {signedIn ? (
              <form action="/auth/signout" method="post">
                <button type="submit" className="btn-outline w-full">
                  {labels.signOut}
                </button>
              </form>
            ) : (
              <GoogleSignIn next="/" className="btn-primary w-full" />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
