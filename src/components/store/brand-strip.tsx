import Link from "next/link";
import { hasLogo } from "@/lib/brand-logos";
import type { Brand } from "@/lib/types";
import { BrandMark } from "./brand-mark";

/** Logo tiles, one per brand; each opens the shop filtered to that brand. Brands without a logo are left out. */
export function BrandStrip({ brands }: { brands: Brand[] }) {
  const shown = brands.filter(hasLogo);
  if (!shown.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {shown.map((b) => (
        <li key={b.id}>
          <Link
            href={`/products?category=${encodeURIComponent(b.name)}`}
            aria-label={b.name}
            className="relative flex aspect-[3/2] items-center justify-center border border-line bg-surface p-6 text-ink transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="relative block h-full w-full">
              <BrandMark brand={b} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw" className="h-full w-full object-contain" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
