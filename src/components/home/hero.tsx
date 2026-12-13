import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import type { CatalogProduct } from "@/lib/types";
import { Price } from "../store/price";
import { HeroStage } from "./hero-stage";

/**
 * Cinematic opening: macro close-up of the product that pulls back to the full shoe.
 * Built from the product's real photo (no invented 3D model); without a photo it is a typographic poster.
 */
export async function Hero({ product }: { product: CatalogProduct | null }) {
  const t = await getT();
  const image = product?.product_colors.flatMap((c) => c.images)[0] ?? null;
  return (
    <section className="on-frame texture-grid relative -mt-16 flex min-h-svh flex-col overflow-hidden bg-frame text-frame-fg lg:flex-row">
      <div className="hero-copy relative z-10 flex flex-1 flex-col justify-center gap-6 px-4 pb-10 pt-28 sm:px-10 lg:max-w-[52%] lg:pb-0 lg:ps-[max(2.5rem,calc((100vw-90rem)/2+2.5rem))] lg:pt-20">
        <p className="eyebrow text-lime">{t.heroFeel}</p>
        <h1 className="display text-[clamp(3rem,13vw,9.5rem)] italic [html:lang(ar)_&]:text-[clamp(2.75rem,10.5vw,7.5rem)] [html:lang(ar)_&]:pb-0!">
          {t.heroKicker.split(" ").map((word, i, all) => (
            <span key={i} className={`block ${i === all.length - 1 ? "text-blue" : ""}`}>
              {word}
            </span>
          ))}
        </h1>
        <p className="max-w-md text-frame-muted">{t.heroSub}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/products" className="btn-primary">
            {t.shopNow}
          </Link>
          <Link href="#lab" className="btn-outline">
            {t.exploreLab}
          </Link>
        </div>
      </div>

      {/* On large screens the plate starts below the header bar so the header icons stay on the dark background. */}
      <HeroStage className="relative min-h-[22rem] flex-1 lg:mt-16 lg:min-h-0">
        {/* Electric Blue edge: a copy of the plate shifted a little, seen along the diagonal side. */}
        <div aria-hidden className="hero-plate absolute inset-0 -translate-x-3 bg-blue lg:-translate-x-5" />
        <div className="hero-plate absolute inset-0 bg-surface text-ink">
          {image ? (
            <Image src={image} alt={product?.name ?? ""} fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="hero-macro object-cover object-[50%_62%] [transform-origin:30%_62%]" />
          ) : (
            <span aria-hidden className="grid size-full place-items-center font-display text-[min(40vw,22rem)] italic leading-none text-ink/10">
              AS
            </span>
          )}
        </div>
        {product && (
          <Link
            href={`/products/${product.slug}`}
            className="absolute bottom-4 end-4 z-10 flex items-center gap-3 bg-frame px-4 py-3 text-frame-fg shadow-xl hover:bg-ink sm:bottom-8 sm:end-8"
          >
            <span className="flex flex-col">
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider">{product.name}</span>
              <Price cents={product.price_cents} discount={product.discount_percent} />
            </span>
            <span aria-hidden className="text-lime">→</span>
          </Link>
        )}
      </HeroStage>
    </section>
  );
}
