"use client";

import { useRef } from "react";
import type { AccountCopy } from "@/i18n/account-copy";

type Props = {
  copy: AccountCopy;
  storeName: string;
  name: string;
  sinceLabel: string | null;
  tierIndex: number;
  progressText: string;
  note: string;
};

/** The level as a membership card: it tilts toward the pointer and a holographic sheen follows it. */
export function MemberCard({ copy, storeName, name, sinceLabel, tierIndex, progressText, note }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    el.style.setProperty("--rx", `${((0.5 - y) * 12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  }
  function leave() {
    const el = ref.current;
    if (!el) return;
    for (const k of ["--rx", "--ry", "--gx", "--gy"]) el.style.removeProperty(k);
  }

  return (
    <div ref={ref} className="mc" data-tier={tierIndex} onPointerMove={move} onPointerLeave={leave}>
      <div className="relative z-10 flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <p className="font-display text-2xl uppercase leading-none tracking-wide">{storeName}</p>
            <p className="tech text-[0.6rem] uppercase tracking-[0.25em] opacity-80">{copy.levelLabel}</p>
          </div>
          <svg width="46" height="36" viewBox="0 0 46 36" aria-hidden className="shrink-0">
            <rect x="1" y="1" width="44" height="34" rx="6" fill="rgb(255 255 255 / 0.14)" stroke="rgb(255 255 255 / 0.75)" strokeWidth="1.5" />
            <path d="M1 12h44M1 24h44M16 1v34M30 1v34" stroke="rgb(255 255 255 / 0.55)" strokeWidth="1.2" />
          </svg>
        </div>

        <p className="display text-6xl italic leading-none text-lime sm:text-7xl">{copy.tiers[tierIndex]}</p>

        <ol className="flex gap-1.5" aria-hidden>
          {copy.tiers.map((tier, i) => (
            <li key={tier} className="flex flex-1 flex-col gap-1.5">
              <span className={`h-1.5 rounded-full ${i <= tierIndex ? "bg-lime" : "bg-white/20"}`} />
              <span className={`tech truncate text-[0.58rem] uppercase ${i === tierIndex ? "text-lime" : "text-white/55"}`}>{tier}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-1">
          <p className="font-heading text-sm font-extrabold">{progressText}</p>
          <p className="text-xs text-white/70">{note}</p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/20 pt-3">
          <p className="tech min-w-0 truncate text-xs uppercase tracking-[0.18em]">{name}</p>
          {sinceLabel && <p className="tech shrink-0 text-[0.62rem] uppercase tracking-wider text-white/70">{sinceLabel}</p>}
        </div>
      </div>
    </div>
  );
}
