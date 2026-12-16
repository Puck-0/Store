"use client";

import { useRef, useState } from "react";
import type { AccountCopy } from "@/i18n/account-copy";

export type PerksView = {
  level: number;
  orders: number;
  tiers: { level: number; minOrders: number; percent: number }[];
  /** Words for each level, in order. */
  names: string[];
  friend: { code: string; percent: number; uses: number; every: number } | null;
  rewards: { code: string; percent: number; used: boolean; untilLabel: string | null }[];
  rewardPercent: number | null;
  storeName: string;
};

function CopyButton({ value, copy, className }: { value: string; copy: AccountCopy["perks"]; className: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  async function onClick() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 2000);
    } catch {
      // clipboard blocked: the code stays on screen to copy by hand
    }
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {done ? `✓ ${copy.copied}` : copy.copy}
    </button>
  );
}

function share(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/** The level ladder with the discount of each level, and for a Champion the friend code with its rewards. */
export function MemberPerks({ view, copy }: { view: PerksView; copy: AccountCopy }) {
  const p = copy.perks;
  const { friend } = view;
  const top = view.tiers[view.tiers.length - 1];

  const message = friend ? p.shareMessage.replace("{code}", friend.code).replace("{p}", String(friend.percent)).replace("{store}", view.storeName) : "";
  const progress = friend ? friend.uses % friend.every : 0;
  const missing = friend ? friend.every - progress : 0;

  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-2xl text-muted">{p.intro}</p>

      <ol className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
        {view.tiers.map((t) => {
          const state = t.level < view.level ? "reached" : t.level === view.level ? "here" : "locked";
          const needed = t.minOrders === 1 ? p.ordersOne : p.orders.replace("{n}", String(t.minOrders));
          return (
            <li key={t.level} className={`flex flex-col gap-3 p-5 sm:p-6 ${state === "here" ? "bg-lime" : "bg-surface"} ${state === "locked" ? "text-muted" : ""}`}>
              <span className="tech flex items-center gap-2 text-[0.7rem] uppercase tracking-wider">
                {state === "reached" && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                )}
                {state === "here" ? p.here : state === "reached" ? p.unlocked : needed}
              </span>
              <p className="display text-3xl italic">{view.names[t.level] ?? ""}</p>
              <p className="display text-6xl tabular-nums leading-none sm:text-7xl">
                {t.percent}
                <span className="text-3xl">%</span>
              </p>
            </li>
          );
        })}
      </ol>
      <p className="tech text-xs uppercase tracking-wide text-muted">{p.noStack}</p>

      {friend ? (
        <div className="on-frame texture-grid grid gap-8 bg-frame p-6 text-frame-fg sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-5">
            <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest text-lime">
              <span aria-hidden className="size-2 bg-lime" />
              {p.friendTitle}
            </p>
            <p className="display break-all border-2 border-dashed border-lime px-4 py-5 text-4xl italic leading-none text-lime sm:text-5xl" dir="ltr">
              {friend.code}
            </p>
            <p className="max-w-md text-frame-muted">{p.friendText.replace("{p}", String(friend.percent))}</p>
            <div className="flex flex-wrap gap-2">
              <CopyButton value={friend.code} copy={p} className="inline-flex min-h-11 items-center bg-lime px-5 font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition-colors hover:bg-white" />
              <button type="button" className="btn-outline min-h-11! px-4! text-xs!" onClick={() => share(`https://wa.me/?text=${encodeURIComponent(`${message} ${window.location.origin}`)}`)}>
                WhatsApp
              </button>
              <button type="button" className="btn-outline min-h-11! px-4! text-xs!" onClick={() => share(`https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent(message)}`)}>
                Telegram
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <p className="tech text-xs uppercase tracking-widest text-frame-muted">{p.progressTitle}</p>
              <ol className="flex gap-1.5" aria-hidden>
                {Array.from({ length: friend.every }, (_, i) => (
                  <li key={i} className={`h-3 flex-1 ${i < progress ? "bg-lime" : "bg-white/15"}`} />
                ))}
              </ol>
              <p className="font-heading text-sm font-extrabold">{missing === 1 ? p.progressTextOne : p.progressText.replace("{n}", String(missing))}</p>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
              <p className="tech text-xs uppercase tracking-widest text-frame-muted">{p.rewardsTitle}</p>
              {view.rewards.length ? (
                <ul className="flex flex-col gap-2">
                  {view.rewards.map((r) => (
                    <li key={r.code} className={`flex flex-wrap items-center justify-between gap-2 border px-3 py-2 ${r.used ? "border-white/10 text-frame-muted" : "border-lime/60"}`}>
                      <div className="flex flex-col">
                        <span className={`display text-xl italic ${r.used ? "line-through" : "text-lime"}`} dir="ltr">{r.code}</span>
                        <span className="tech text-[0.65rem] uppercase text-frame-muted">
                          {r.used ? p.rewardUsed : r.untilLabel ? p.rewardUntil.replace("{date}", r.untilLabel) : p.rewardReady}
                        </span>
                      </div>
                      {!r.used && <CopyButton value={r.code} copy={p} className="tech text-xs uppercase underline underline-offset-4 hover:text-lime" />}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-frame-muted">{p.noRewards.replace("{n}", String(friend.every))}</p>
              )}
              {view.rewardPercent !== null && view.rewards.length > 0 && <p className="text-xs text-frame-muted">{p.rewardsText.replace("{p}", String(view.rewardPercent))}</p>}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 border-2 border-dashed border-line p-6 sm:flex-row sm:items-center sm:p-8">
          <span aria-hidden className="grid size-12 shrink-0 place-items-center bg-frame text-lime">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="11" width="14" height="10" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-heading text-lg font-extrabold">{p.lockedTitle}</p>
            <p className="max-w-xl text-muted">{p.lockedText}</p>
          </div>
          {top && (
            <div className="flex min-w-40 flex-col gap-1 sm:ms-auto">
              <span className="h-2 bg-line">
                <span className="block h-full bg-lime" style={{ width: `${Math.min(100, (view.orders / Math.max(1, top.minOrders)) * 100)}%` }} />
              </span>
              <span className="tech text-xs uppercase text-muted">
                {view.orders} / {top.minOrders}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
