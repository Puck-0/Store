"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Logo } from "@/components/logo";

export type NavGroup = { title?: string; items: { href: string; label: string }[] };

function Items({ groups, onNavigate }: { groups: NavGroup[]; onNavigate?: () => void }) {
  const path = usePathname();
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  return (
    <nav aria-label="Admin" className="flex flex-col gap-6">
      {groups.map((g, i) => (
        <div key={i} className="flex flex-col gap-1">
          {g.title && <p className="px-3 pb-1 font-heading text-[0.65rem] font-extrabold uppercase tracking-[0.25em] text-frame-muted">{g.title}</p>}
          {g.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active(item.href) ? "page" : undefined}
              className="flex min-h-11 items-center px-3 font-heading text-sm font-bold text-frame-fg transition-colors hover:bg-white/10 aria-[current=page]:bg-accent aria-[current=page]:text-accent-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

/** Dark sidebar on desktop; a top bar with a slide-in menu (native dialog) on small screens. */
export function AdminSidebar({ groups, brand, storeLabel, menuLabel }: { groups: NavGroup[]; brand: string; storeLabel: string; menuLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const footer = (
    <Link href="/" className="mt-auto flex min-h-11 items-center px-3 text-sm text-frame-muted hover:text-lime">
      ← {storeLabel}
    </Link>
  );
  return (
    <>
      <aside className="on-frame sticky top-0 hidden h-screen w-60 shrink-0 flex-col gap-8 bg-frame p-4 text-frame-fg lg:flex">
        <Link href="/admin" aria-label={brand} className="px-3 pt-2">
          <Logo name={brand} />
        </Link>
        <Items groups={groups} />
        {footer}
      </aside>

      <div className="on-frame sticky top-0 z-30 flex h-14 items-center justify-between bg-frame px-4 text-frame-fg lg:hidden">
        <Link href="/admin" aria-label={brand}>
          <Logo name={brand} />
        </Link>
        <button type="button" aria-label={menuLabel} onClick={() => dialog.current?.showModal()} className="grid size-11 place-items-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <dialog
          ref={dialog}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="on-frame fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-frame p-4 text-frame-fg backdrop:bg-black/60"
        >
          <div className="flex h-full flex-col gap-8">
            <div className="flex items-center justify-between px-3 pt-1">
              <Logo name={brand} />
              <button type="button" aria-label="×" onClick={() => dialog.current?.close()} className="grid size-10 place-items-center text-2xl">
                ×
              </button>
            </div>
            <Items groups={groups} onNavigate={() => dialog.current?.close()} />
            {footer}
          </div>
        </dialog>
      </div>
    </>
  );
}
