"use client";

import { useEffect, useState } from "react";

/** The sticky section chips of My account: the chip of the section you are reading lights up. */
export function AccountNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best = "";
        let top = 0;
        for (const [id, ratio] of seen) {
          if (ratio > top) {
            top = ratio;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.5, 1] },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="ac-nav sticky top-16 z-30 border-b border-line bg-background/90 backdrop-blur">
      <div className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} className="chip shrink-0" aria-current={active === n.id ? "true" : undefined}>
            <span className="tech text-[0.65rem] opacity-60">{String(i + 1).padStart(2, "0")}</span>
            {n.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
