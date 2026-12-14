"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { LogoData } from "@/lib/brand-logos";
import { Glyph } from "./brand-peek";

/**
 * The brand logo on its own in the bottom corner of a product photo, drawn in the brand accent. It slides in while the mouse rests on the card,
 * or while a finger is held on it (a tap still opens the product). The card itself is the `li` that contains this tag.
 */
export function BrandCorner({ name, logo, accent }: { name: string; logo: LogoData; accent?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [touchOn, setTouchOn] = useState(false);

  useEffect(() => {
    const card = ref.current?.closest("li");
    if (!card) return;
    let show: number | undefined;
    let hide: number | undefined;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      window.clearTimeout(hide);
      show = window.setTimeout(() => setTouchOn(true), 120); // a quick swipe through a row must not flash the tag
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      window.clearTimeout(show);
      hide = window.setTimeout(() => setTouchOn(false), 1100);
    };
    const cancel = () => {
      window.clearTimeout(show);
      setTouchOn(false);
    };
    card.addEventListener("pointerdown", down);
    card.addEventListener("pointerup", up);
    card.addEventListener("pointercancel", cancel);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
      card.removeEventListener("pointerdown", down);
      card.removeEventListener("pointerup", up);
      card.removeEventListener("pointercancel", cancel);
    };
  }, []);

  return (
    <span ref={ref} aria-hidden data-on={touchOn || undefined} className="pb-card" style={accent ? ({ "--pb-accent": accent } as CSSProperties) : undefined}>
      <span className="pb-logo">
        <Glyph brand={{ name, logo }} />
      </span>
    </span>
  );
}
