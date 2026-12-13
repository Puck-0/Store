import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/lib/types";

/** Logo tiles, one per brand; each opens the shop filtered to that brand. Brands without a logo are left out. */
export function BrandStrip({ brands }: { brands: Brand[] }) {
  const shown = brands.filter((b) => b.logo_url);
  if (!shown.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {shown.map((b) => (
        <li key={b.id}>
          <Link
            href={`/products?category=${encodeURIComponent(b.name)}`}
            aria-label={b.name}
            className="relative block aspect-[3/2] border border-line bg-surface transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Image src={b.logo_url!} alt={b.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-contain p-5 sm:p-6" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
