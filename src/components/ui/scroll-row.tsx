"use client";

import { type ReactNode, useRef } from "react";
import { useT } from "@/i18n/client";

/**
 * Adds previous / next arrows (desktop only; phones swipe) to a horizontally scrolling list inside it.
 * It scrolls the first <ul> it contains by about 80% of its width.
 */
export function ScrollRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const list = box.current?.querySelector("ul");
    if (!list) return;
    const rtl = getComputedStyle(list).direction === "rtl";
    list.scrollBy({ left: dir * (rtl ? -1 : 1) * list.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "hidden size-12 place-items-center border border-ink bg-surface text-xl font-bold transition-colors hover:bg-ink hover:text-chalk focus-visible:bg-ink focus-visible:text-chalk lg:grid";
  return (
    <div ref={box} className={className}>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" aria-label={t.scrollPrev} onClick={() => go(-1)} className={arrow}>
          <span aria-hidden className="rtl:rotate-180">←</span>
        </button>
        <button type="button" aria-label={t.scrollNext} onClick={() => go(1)} className={arrow}>
          <span aria-hidden className="rtl:rotate-180">→</span>
        </button>
      </div>
      {children}
    </div>
  );
}
