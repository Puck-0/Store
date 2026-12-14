"use client";

import { useEffect, useState, type ReactNode } from "react";

const INTERVAL_MS = 6000;

/**
 * The hero's big image area. Slide 0 is the shoe; the others are the admin's event posters.
 * Cross-fades every few seconds, pauses while hovered / focused / touched, and stays still for reduced motion.
 */
export function HeroRotator({ slides }: { slides: { key: string; node: ReactNode }[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 4000)}
    >
      {slides.map((s, n) => (
        <div
          key={s.key}
          inert={n !== index}
          aria-hidden={n !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${n === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {s.node}
        </div>
      ))}
      {count > 1 && (
        <div className="absolute end-3 top-3 z-20 flex sm:end-6 sm:top-6">
          {slides.map((s, n) => (
            <button key={s.key} type="button" aria-label={`${n + 1} / ${count}`} aria-current={n === index} onClick={() => setIndex(n)} className="group grid size-7 place-items-center">
              <span className="block h-1.5 w-1.5 rounded-full bg-ink/40 transition-all group-aria-[current=true]:w-6 group-aria-[current=true]:bg-(--hero-accent,var(--blue))" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
