import Image from "next/image";
import type { CSSProperties } from "react";
import { type BrandLogo, brandKey, logoFor } from "@/lib/brand-logos";
import type { Brand } from "@/lib/types";

/**
 * The brand's logo as a big white graphic on the dark shop header: no box behind it, a lime outline echo
 * offset behind it for depth, a slow lime light sweep across it and a gentle float. Pure CSS (.bhl in globals.css).
 * Built-in SVG logos are redrawn in white; an uploaded picture is turned white with a filter.
 */
export function BrandHeroLogo({ brand, svg: own, idKey, className = "" }: { brand: Pick<Brand, "name"> & { logo_url?: string | null }; svg?: BrandLogo; idKey?: string; className?: string }) {
  const svg = own ?? logoFor(brand.name);
  if (!svg && !brand.logo_url) return null;

  if (!svg) {
    return (
      <div aria-hidden className={`bhl ${className}`} style={{ aspectRatio: "2 / 1" }}>
        <Image src={brand.logo_url!} alt="" fill sizes="(max-width: 768px) 60vw, 24rem" className="bhl-main bhl-raster object-contain object-right" />
      </div>
    );
  }

  const [x, y, w, h] = svg.viewBox.split(/\s+/).map(Number);
  const id = `bhl-${idKey ?? brandKey(brand.name)}`;
  const rule = svg.evenodd ? "evenodd" : "nonzero";
  // Wide, flat logos (the Nike swoosh) get more width so they carry the same visual weight as the tall ones.
  const ratio = w / h;
  // Square marks (the shop chip icons) would be as tall as they are wide, so they get less width.
  const scale = ratio > 2.4 ? 1.3 : ratio > 1.9 ? 1.1 : ratio < 1.3 ? 0.62 : 1;

  return (
    <div aria-hidden className={`bhl ${className}`} style={{ aspectRatio: `${w} / ${h}`, "--s": scale } as CSSProperties}>
      <svg viewBox={svg.viewBox} className="bhl-echo" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round">
        {svg.paths.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" fillRule={rule} />
        ))}
      </svg>
      <svg viewBox={svg.viewBox} className="bhl-main" fill="currentColor" fillRule={rule}>
        <defs>
          <clipPath id={id}>
            {svg.paths.map((d, i) => (
              <path key={i} d={d} clipRule={rule} />
            ))}
          </clipPath>
          <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c5d94b" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c5d94b" stopOpacity="1" />
            <stop offset="1" stopColor="#c5d94b" stopOpacity="0" />
          </linearGradient>
        </defs>
        {svg.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
        <g clipPath={`url(#${id})`}>
          <rect className="bhl-sheen" x={x} y={y - h * 0.1} width={w * 0.38} height={h * 1.2} fill={`url(#${id}-g)`} />
        </g>
      </svg>
    </div>
  );
}
