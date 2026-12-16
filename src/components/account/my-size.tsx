"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { AccountCopy } from "@/i18n/account-copy";

const KEY = "asport.size";
const listeners = new Set<() => void>();
let memory: string | null = null; // used when the browser blocks storage

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function write(value: string | null) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // storage blocked: the pick lives in memory until the page closes
  }
  listeners.forEach((f) => f());
}

/** The shopper's EU size, kept in this browser only (a convenience, not account data), with a ruler that shows the foot length. */
export function MySize({ sizes, copy }: { sizes: { eu: string; cm: number }[]; copy: AccountCopy }) {
  const stored = useSyncExternalStore(subscribe, read, () => null);
  const picked = sizes.find((s) => s.eu === stored) ?? null;

  const lo = Math.floor(sizes[0].cm) - 0.5;
  const hi = Math.ceil(sizes[sizes.length - 1].cm) + 0.5;
  const ticks = Array.from({ length: Math.round((hi - lo) * 2) + 1 }, (_, i) => lo + i / 2);
  const at = (cm: number) => `${(((cm - lo) / (hi - lo)) * 100).toFixed(2)}%`;

  return (
    <div className="grid gap-8 border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div className="flex flex-col gap-4">
        <p className="max-w-md text-muted">{copy.sizeText}</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6" role="group" aria-label={copy.sizeTitle}>
          {sizes.map((s) => {
            const on = picked?.eu === s.eu;
            return (
              <button
                key={s.eu}
                type="button"
                aria-pressed={on}
                onClick={() => write(on ? null : s.eu)}
                className={`display min-h-14 border-2 border-ink text-2xl tabular-nums transition-all ${
                  on ? "-translate-y-0.5 bg-lime shadow-[0.25rem_0.25rem_0_0_var(--ink)]" : "bg-surface hover:bg-lime/30"
                }`}
              >
                {s.eu}
              </button>
            );
          })}
        </div>
        <Link href="/size-guide" className="w-fit text-sm font-semibold underline underline-offset-4 hover:text-blue">
          {copy.sizeGuide}
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-6 bg-frame p-5 text-frame-fg sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="tech text-xs uppercase tracking-widest text-frame-muted">EU</p>
            <p className={`display text-7xl italic leading-none tabular-nums sm:text-8xl ${picked ? "text-lime" : "text-frame-fg/20"}`}>{picked ? picked.eu : "42"}</p>
          </div>
          {picked && (
            <p className="tech pb-2 text-end text-xs uppercase tracking-wide text-frame-muted">
              {copy.sizeFoot.replace("{cm}", picked.cm.toFixed(1))}
            </p>
          )}
        </div>

        <div aria-hidden className="relative h-12">
          <div className="absolute inset-x-0 top-5 h-px bg-frame-fg/40" />
          {ticks.map((cm) => {
            const whole = Number.isInteger(cm);
            return (
              <span key={cm} className="absolute top-5 -translate-x-1/2" style={{ left: at(cm) }}>
                <span className={`block w-px bg-frame-fg/70 ${whole ? "h-3" : "h-1.5"}`} />
                {whole && <span className="tech absolute start-1/2 top-4 -translate-x-1/2 text-[0.6rem] text-frame-muted">{cm}</span>}
              </span>
            );
          })}
          {picked && (
            <span className="absolute top-0 -translate-x-1/2 transition-[left] duration-500 motion-reduce:transition-none" style={{ left: at(picked.cm) }}>
              <span className="block h-5 w-3 bg-lime [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </span>
          )}
        </div>

        {picked ? (
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/products?size=${picked.eu}`} className="inline-flex min-h-12 items-center gap-2 bg-lime px-5 font-heading text-sm font-extrabold uppercase tracking-wider text-ink transition-colors hover:bg-white">
              {copy.sizeShop.replace("{size}", picked.eu)} <span aria-hidden>→</span>
            </Link>
            <button type="button" onClick={() => write(null)} className="font-heading text-xs font-extrabold uppercase tracking-wider text-frame-muted underline underline-offset-4 hover:text-lime">
              {copy.sizeClear}
            </button>
            <span className="tech basis-full text-[0.65rem] uppercase tracking-wide text-frame-muted">{copy.sizeSaved}</span>
          </div>
        ) : (
          <p className="text-sm text-frame-muted">{copy.sizeText}</p>
        )}
      </div>
    </div>
  );
}
