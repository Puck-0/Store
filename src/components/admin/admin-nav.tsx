"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./icons";
import { Logo } from "@/components/logo";

export type NavBadge = { n: number; tone: "orange" | "danger" };
export type NavGroup = { title?: string; items: { href: string; label: string; badge?: NavBadge }[] };

const tone = { orange: "bg-orange text-ink", danger: "bg-danger text-white" };

function Badge({ badge, className = "" }: { badge?: NavBadge; className?: string }) {
  if (!badge || badge.n < 1) return null;
  return <span className={`tech grid min-w-6 place-items-center rounded-full px-1.5 text-xs leading-6 ${tone[badge.tone]} ${className}`}>{badge.n > 99 ? "99+" : badge.n}</span>;
}

const iconOf = (href: string) => (href.split("/")[2] ?? "overview") as IconName;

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
              className="flex min-h-11 items-center gap-3 rounded-full px-4 font-heading text-sm font-bold text-frame-fg transition-colors hover:bg-white/10 aria-[current=page]:bg-accent aria-[current=page]:text-accent-ink"
            >
              <Icon name={iconOf(item.href)} />
              {item.label}
              <Badge badge={item.badge} className="ms-auto" />
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

/** Ctrl/⌘ + K: type a page name, press Enter. */
function QuickJump({ groups, label, hint }: { groups: NavGroup[]; label: string; hint: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const found = groups.flatMap((g) => g.items).filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()));
  const open = () => { setQ(""); ref.current?.showModal(); };
  const go = (href: string) => { ref.current?.close(); router.push(href); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!ref.current?.open) open(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button type="button" onClick={open} className="flex min-h-11 items-center gap-3 rounded-full border border-white/20 px-4 text-sm hover:border-lime">
        <Icon name="search" /> {label}
      </button>
      <dialog ref={ref} onClick={(e) => e.target === e.currentTarget && ref.current?.close()} className="m-auto mt-24 w-[min(28rem,92vw)] rounded-2xl bg-surface p-3 text-foreground backdrop:bg-black/60">
        <form onSubmit={(e) => { e.preventDefault(); if (found[0]) go(found[0].href); }}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={hint} aria-label={label} className="min-h-12 w-full border-b border-line bg-transparent px-3 outline-none focus:border-accent" />
        </form>
        <ul className="pt-2">
          {found.map((i) => (
            <li key={i.href}>
              <button type="button" onClick={() => go(i.href)} className="flex min-h-11 w-full items-center gap-3 rounded-full px-3 hover:bg-accent hover:text-accent-ink">
                <Icon name={iconOf(i.href)} /> {i.label}
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}

/** Desktop: dark sidebar. Phones: thumb-reach bottom bar, "menu" opens every page. */
export function AdminSidebar({ groups, brand, storeLabel, menuLabel, jumpLabel, jumpHint }: { groups: NavGroup[]; brand: string; storeLabel: string; menuLabel: string; jumpLabel: string; jumpHint: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const main = groups.flatMap((g) => g.items).filter((i) => ["/admin", "/admin/products", "/admin/orders", "/admin/inventory"].includes(i.href));
  const home = <Link href="/admin" aria-label={brand} className="px-3"><Logo name={brand} /></Link>;
  const back = <Link href="/" className="mt-auto flex min-h-11 items-center px-3 text-sm text-frame-muted hover:text-lime">← {storeLabel}</Link>;
  const tab = "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[0.65rem] font-bold aria-[current=page]:text-lime";
  return (
    <>
      <aside className="on-frame sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 overflow-y-auto bg-frame p-4 text-frame-fg lg:flex">
        {home}
        <QuickJump groups={groups} label={jumpLabel} hint={jumpHint} />
        <Items groups={groups} />
        {back}
      </aside>
      <nav aria-label="Admin" className="on-frame fixed inset-x-0 bottom-0 z-30 flex bg-frame pb-[env(safe-area-inset-bottom)] text-frame-fg lg:hidden">
        {main.map((i) => (
          <Link key={i.href} href={i.href} aria-current={(i.href === "/admin" ? path === i.href : path.startsWith(i.href)) ? "page" : undefined} className={tab}>
            <span className="relative">
              <Icon name={iconOf(i.href)} />
              <Badge badge={i.badge} className="absolute -top-2 start-3 min-w-5 px-1 text-[0.6rem] leading-5 ring-2 ring-[var(--frame)]" />
            </span>
            {i.label}
          </Link>
        ))}
        <button type="button" onClick={() => dialog.current?.showModal()} className={tab}>
          <Icon name="menu" /> {menuLabel}
        </button>
      </nav>
      <dialog ref={dialog} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="on-frame fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] overflow-y-auto bg-frame p-4 text-frame-fg backdrop:bg-black/60">
        <div className="flex min-h-full flex-col gap-6">
          {home}
          <Items groups={groups} onNavigate={() => dialog.current?.close()} />
          {back}
        </div>
      </dialog>
    </>
  );
}
