import Image from "next/image";
import { logoFor } from "@/lib/brand-logos";
import type { Brand } from "@/lib/types";

/** The brand's logo. Built-in SVGs follow the surrounding text colour (so hover can recolour them); otherwise the uploaded picture. */
export function BrandMark({ brand, className = "", sizes = "160px" }: { brand: Brand; className?: string; sizes?: string }) {
  const svg = logoFor(brand.name);
  if (svg) {
    return (
      <svg viewBox={svg.viewBox} role="img" aria-label={brand.name} fill="currentColor" fillRule={svg.evenodd ? "evenodd" : "nonzero"} className={className}>
        {svg.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
    );
  }
  if (!brand.logo_url) return null;
  return <Image src={brand.logo_url} alt={brand.name} fill sizes={sizes} className="object-contain" />;
}
