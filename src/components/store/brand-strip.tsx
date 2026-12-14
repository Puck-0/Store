import Link from "next/link";
import { hasLogo } from "@/lib/brand-logos";
import type { Brand } from "@/lib/types";
import { BrandMark } from "./brand-mark";

/**
 * The brands, which are also the shop's categories: a band of logos drifting to the right.
 * Hovering a logo (not the empty space around it) pauses it and enlarges the logo in the accent colour; clicking opens that brand's products.
 * Brands without a logo are left out. Pure CSS (see .brand-track in globals.css).
 */
export function BrandStrip({ brands, label }: { brands: Brand[]; label: string }) {
  const shown = brands.filter(hasLogo);
  if (!shown.length) return null;

  // Enough copies per half that the band always covers a wide screen; the second half is the seamless loop.
  const half = Array.from({ length: Math.ceil(10 / shown.length) * shown.length }, (_, i) => shown[i % shown.length]);

  const items = (hidden: boolean) =>
    half.map((b, i) => (
      <li key={`${b.id}-${i}`} aria-hidden={hidden || undefined} className="shrink-0">
        <Link
          href={`/products?category=${encodeURIComponent(b.name)}`}
          aria-label={b.name}
          tabIndex={hidden ? -1 : undefined}
          className="relative mx-4 flex h-16 w-32 items-center justify-center text-ink transition duration-200 hover:z-10 hover:scale-125 hover:text-accent focus-visible:z-10 focus-visible:scale-125 focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:mx-6 sm:h-20 sm:w-44"
        >
          <span className="relative block h-full w-full">
            <BrandMark brand={b} sizes="176px" className="h-full w-full object-contain" />
          </span>
        </Link>
      </li>
    ));

  return (
    <section aria-label={label} className="brand-marquee mt-10 border-y border-line bg-surface py-8 sm:py-10">
      <ul className="brand-track" style={{ animationDuration: `${half.length * 5}s` }}>
        {items(false)}
        {items(true)}
      </ul>
    </section>
  );
}
