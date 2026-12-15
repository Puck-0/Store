"use client";

import { useEffect, useRef } from "react";

/** Sets `data-in` on its wrapper once it scrolls into view, so CSS can play entrance animations (see .flow / .pop-in in globals.css). */
export function InView({ children, className = "", as: Tag = "div", threshold = 0.25 }: { children: React.ReactNode; className?: string; as?: "div" | "ol" | "ul" | "section"; threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  const Component = Tag as "div";
  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
