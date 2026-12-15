import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { pick } from "@/i18n";
import { getLocale, getT } from "@/i18n/server";
import { brandInfo } from "@/lib/brand-info";
import type { CatalogProduct, StoreEvent } from "@/lib/types";
import { Price } from "../store/price";
import { HeroRotator } from "./hero-rotator";
import { HeroStage } from "./hero-stage";

/**
 * Cinematic opening: macro close-up of the product that pulls back to the full shoe.
 * Built from the product's real photo (no invented 3D model); without a photo it is a typographic poster.
 */
export async function Hero({ products = [], events = [] }: { products?: CatalogProduct[]; events?: StoreEvent[] }) {
  const t = await getT();
  const locale = await getLocale();
  const product = products[0] ?? null;
  // The accent (last headline word, plate edge, slide dots) follows the shoe's brand; Electric Blue by default.
  const accent = brandInfo(product?.category)?.accent ?? "var(--blue)";
  return (
    <section style={{ "--hero-accent": accent } as CSSProperties} className="on-frame texture-grid relative -mt-16 flex min-h-svh flex-col overflow-hidden bg-frame text-frame-fg lg:flex-row">
      <div className="hero-copy relative z-10 flex flex-1 flex-col justify-center gap-4 px-4 pb-6 pt-24 sm:gap-6 sm:px-10 lg:max-w-[52%] lg:pb-0 lg:ps-[max(2.5rem,calc((100vw-90rem)/2+2.5rem))] lg:pt-20">
        <p className="eyebrow text-lime">{t.heroFeel}</p>
        <h1 className="display text-[clamp(3rem,13vw,9.5rem)] italic [html:lang(ar)_&]:text-[clamp(2.75rem,10.5vw,7.5rem)] [html:lang(ar)_&]:pb-0!">
          {t.heroKicker.split(" ").map((word, i, all) => (
            <span key={i} className={`block ${i === all.length - 1 ? "text-(--hero-accent)" : ""}`}>
              {word}
            </span>
          ))}
        </h1>
        <p className="max-w-md text-frame-muted">{t.heroSub}</p>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Link href="/products" className="btn-primary px-4! text-xs! sm:px-6! sm:text-sm!">
            {t.shopNow}
          </Link>
          <Link href="#lab" className="btn-outline px-4! text-xs! sm:px-6! sm:text-sm!">
            {t.exploreLab}
          </Link>
        </div>
      </div>

      {/* On large screens the plate starts below the header bar so the header icons stay on the dark background. */}
      <HeroStage className="relative h-[min(92vw,26rem)] flex-none lg:mt-16 lg:h-auto lg:min-h-0 lg:flex-1">
        {/* Electric Blue edge: a copy of the plate shifted a little, seen along the diagonal side. */}
        <div aria-hidden className="hero-plate absolute inset-0 -translate-y-2.5 bg-(--hero-accent) lg:translate-y-0 lg:-translate-x-5" />
        <div className="hero-plate absolute inset-0 overflow-hidden bg-surface text-ink">
          <HeroRotator
            slides={[
              // Every shoe in `products` is a slide; the first one is also the brand accent and gets the intro zoom.
              ...(products.length ? products : [null]).map((p, i) => {
                const image = p?.product_colors.flatMap((c) => c.images)[0] ?? null;
                return {
                  key: p ? `product-${p.id}` : "product",
                  node: (
                    <>
                      {image ? (
                        <Image
                          src={image}
                          alt={p?.name ?? ""}
                          fill
                          preload={i === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className={`${i === 0 ? "hero-macro " : ""}object-contain p-3 pb-4 pt-12 sm:p-6 sm:pt-16 lg:object-cover lg:p-0 object-[50%_62%] [transform-origin:30%_62%]`}
                        />
                      ) : (
                        <span aria-hidden className="grid size-full place-items-center font-display text-[min(40vw,22rem)] italic leading-none text-ink/10">
                          AS
                        </span>
                      )}
                      {p && (
                        <Link
                          href={`/products/${p.slug}`}
                          className="absolute bottom-3 end-3 z-10 flex items-center gap-3 bg-frame px-3 py-2 text-frame-fg shadow-xl hover:bg-ink sm:bottom-6 sm:end-8 sm:px-4 sm:py-3 lg:bottom-8"
                        >
                          <span className="flex flex-col">
                            <span className="font-heading text-xs font-extrabold uppercase tracking-wider">{p.name}</span>
                            <Price cents={p.price_cents} discount={p.discount_percent} />
                          </span>
                          <span aria-hidden className="text-lime">→</span>
                        </Link>
                      )}
                    </>
                  ),
                };
              }),
              // Live events with a poster join the rotation after the shoes.
              ...events
                .filter((e) => e.image_url)
                .map((e) => {
                  const title = pick(locale, { en: e.title_en, fr: e.title_fr, ar: e.title_ar });
                  const external = Boolean(e.link && /^https?:\/\//.test(e.link));
                  const body = (
                    <>
                      <Image src={e.image_url!} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-4 text-white sm:gap-4 sm:p-8 lg:ps-20">
                        <span className="display max-w-[85%] text-3xl italic sm:text-5xl">{title}</span>
                        {e.link && <span className="btn-primary min-h-10! px-4! text-xs! sm:min-h-12! sm:px-6! sm:text-sm!">{t.eventCta}</span>}
                      </span>
                    </>
                  );
                  return {
                    key: e.id,
                    // The whole poster is the link; an outside address (such as the portfolio) opens in a new tab.
                    node: e.link ? (
                      <Link href={e.link} aria-label={title} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="absolute inset-0 block">
                        {body}
                      </Link>
                    ) : (
                      <div className="absolute inset-0">{body}</div>
                    ),
                  };
                }),
            ]}
          />
        </div>
      </HeroStage>
    </section>
  );
}
