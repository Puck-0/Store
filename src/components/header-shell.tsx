"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Sticky header. On the home page it starts transparent over the hero and becomes
 * compact and opaque once the page is scrolled; everywhere else it is always opaque.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const overHero = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overHero && !scrolled;
  return (
    <header
      data-transparent={transparent}
      className={`on-frame sticky top-0 z-40 text-frame-fg transition-colors duration-300 ${
        transparent ? "bg-transparent" : "bg-frame/95 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur"
      }`}
    >
      {children}
    </header>
  );
}
