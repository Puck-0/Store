"use client";

import Image from "next/image";
import Link from "next/link";
import { type ComponentProps, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { LogoData } from "@/lib/brand-logos";

type Brand = { name: string; logo: LogoData };
type Pos = { x: number; y: number; below: boolean; tip: number };

const CARD_W = 184; // keep in sync with .bp-card in globals.css

/**
 * Peek at a brand: while the pointer rests on a brand chip (mouse hover, or a finger held on it without lifting)
 * a small lime card pops out with the brand's logo drawn in. Tapping still follows the link as usual.
 * The card is a portal, so the scrolling chip rows never clip it.
 */
function usePeek(brand: Brand) {
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);
  const [shown, setShown] = useState(false);
  const shownRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const wipe = useRef<number | undefined>(undefined);
  const touched = useRef(false);
  const intent = useRef<number | undefined>(undefined);
  const hold = useRef<number | undefined>(undefined);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    shownRef.current = shown;
  }, [shown]);

  const open = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    window.clearTimeout(timer.current);
    window.clearTimeout(wipe.current);
    const r = el.getBoundingClientRect();
    const half = CARD_W / 2 + 8;
    const cx = r.left + r.width / 2;
    const x = Math.min(Math.max(cx, half), window.innerWidth - half);
    const below = r.top < 150;
    setPos({ x, y: below ? r.bottom : r.top, below, tip: cx - x });
    setShown(true);
  }, []);

  const close = useCallback((delay = 0) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setShown(false);
      wipe.current = window.setTimeout(() => setPos(null), 220);
    }, delay);
  }, []);

  useEffect(() => {
    if (!shown) return;
    const hide = () => close();
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [shown, close]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(wipe.current);
      window.clearTimeout(intent.current);
      window.clearTimeout(hold.current);
    },
    [],
  );

  const handlers = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      window.clearTimeout(intent.current);
      intent.current = window.setTimeout(open, 90); // hover intent: skip cards while the mouse is just passing
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      window.clearTimeout(intent.current);
      close();
    },
    // Touch: the card opens only after a short hold, so swiping the chip row sideways never flashes it.
    onPointerDown: (e: PointerEvent) => {
      touched.current = e.pointerType === "touch";
      if (!touched.current) return;
      start.current = { x: e.clientX, y: e.clientY };
      window.clearTimeout(hold.current);
      hold.current = window.setTimeout(open, 280);
    },
    onPointerMove: (e: PointerEvent) => {
      if (e.pointerType !== "touch" || !start.current) return;
      if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8) window.clearTimeout(hold.current);
    },
    onPointerUp: (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      window.clearTimeout(hold.current);
      start.current = null;
      if (shownRef.current) close(1100);
    },
    onPointerCancel: () => {
      window.clearTimeout(hold.current);
      start.current = null;
      close();
    },
    onFocus: (e: FocusEvent) => {
      if (e.target.matches(":focus-visible")) open();
    },
    onBlur: () => close(),
    // A long press on a phone must show the card, not the browser's link menu.
    onContextMenu: (e: MouseEvent) => {
      if (touched.current) e.preventDefault();
    },
  };

  const card =
    pos && typeof document !== "undefined"
      ? createPortal(
          <div aria-hidden className="bp-card" data-state={shown ? "open" : "closed"} data-below={pos.below || undefined} style={{ left: pos.x, top: pos.y, "--tip": `${pos.tip}px` } as CSSProperties}>
            <div className="bp-body">
              <span className="bp-ring" />
              <span className="bp-stripes" />
              <div className="bp-logo">
                <Glyph brand={brand} />
              </div>
              <span className="bp-name">{brand.name}</span>
              <span className="bp-shine" />
            </div>
            <span className="bp-tip" />
          </div>,
          document.body,
        )
      : null;

  return { ref, handlers, card, on: shown ? ("on" as const) : undefined };
}

export function Glyph({ brand }: { brand: Brand }) {
  const l = brand.logo;
  if (l?.kind === "svg") {
    return (
      <svg viewBox={l.viewBox} fill="currentColor" fillRule={l.evenodd ? "evenodd" : "nonzero"} className="size-full">
        {l.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    );
  }
  if (l?.kind === "img") return <Image src={l.url} alt="" fill sizes="160px" className="bp-raster object-contain" />;
  // No logo on file: the name itself, set like a logo.
  return <span className="bp-word">{brand.name}</span>;
}

type SpanProps = Omit<ComponentProps<"span">, "ref"> & { brand: Brand; children: ReactNode };
/** A chip that is not a link (the radio chips of the filter form). */
export function BrandPeekChip({ brand, className = "", children, ...rest }: SpanProps) {
  const { ref, handlers, card, on } = usePeek(brand);
  return (
    <>
      <span {...rest} ref={ref as RefObject<HTMLSpanElement>} {...handlers} data-peek={on} className={`peek-chip ${className}`}>
        {children}
      </span>
      {card}
    </>
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "ref"> & { brand: Brand };
/** A chip that links to the brand's products. */
export function BrandPeekLink({ brand, className = "", children, ...rest }: LinkProps) {
  const { ref, handlers, card, on } = usePeek(brand);
  return (
    <>
      <Link {...rest} ref={ref as RefObject<HTMLAnchorElement>} {...handlers} data-peek={on} className={`peek-chip ${className}`}>
        {children}
      </Link>
      {card}
    </>
  );
}
