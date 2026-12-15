"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { useT } from "@/i18n/client";
import { MAX_PER_ITEM } from "@/lib/cart";
import type { ProductColor } from "@/lib/types";

// three.js is only fetched when a shopper opens the 3D tab.
const ModelViewer = dynamic(() => import("./model-viewer"), { ssr: false });

const bySize = (a: { size: string }, b: { size: string }) => a.size.localeCompare(b.size, "en", { numeric: true });
const label = "font-heading text-xs font-extrabold uppercase tracking-[0.18em]";

/** Gallery (photos by default, optional 3D), color and size selection and the purchase controls. */
export function ProductView({
  name,
  colors,
  children,
  extra,
  priceBar,
  shipNote,
}: {
  name: string;
  colors: ProductColor[];
  /** Title, price and so on. */
  children: React.ReactNode;
  /** The favorite button, shown next to Add to cart. */
  extra?: React.ReactNode;
  /** Price shown in the sticky mobile bar. */
  priceBar: React.ReactNode;
  shipNote?: string;
}) {
  const t = useT();
  const [colorId, setColorId] = useState(() => (colors.find((c) => c.variants.some((v) => v.stock > 0)) ?? colors[0])?.id);
  const [size, setSize] = useState<string>();
  const [imageIndex, setImageIndex] = useState(0);
  const [mode, setMode] = useState<"photos" | "3d">("photos");
  const [needSize, setNeedSize] = useState(false);
  const [addedId, setAddedId] = useState<string>();
  const zoom = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const inlineBuy = useRef<HTMLDivElement>(null);
  // Phone buy bar: shown only while the in-page button is out of view, so the button never appears twice.
  const [barOn, setBarOn] = useState(true);
  const sizeGroup = useRef<HTMLFieldSetElement>(null);
  const cart = useCart();
  const swipeX = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const el = inlineBuy.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setBarOn(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const color = colors.find((c) => c.id === colorId);
  const image = color?.images[imageIndex] ?? color?.images[0];
  const sizes = [...(color?.variants ?? [])].sort(bySize);
  const variant = sizes.find((v) => v.size === size && v.stock > 0);
  const inCart = cart.lines.find((l) => l.variantId === variant?.id)?.quantity ?? 0;
  const atMax = Boolean(variant) && inCart >= Math.min(variant!.stock, MAX_PER_ITEM);
  const soldOut = !colors.some((c) => c.variants.some((v) => v.stock > 0));
  const model = color?.model_url ?? null;
  const show3d = mode === "3d" && Boolean(model);

  const photoCount = color?.images.length ?? 0;
  const go = (delta: number) => {
    if (photoCount < 2) return;
    setMode("photos");
    setImageIndex((i) => (i + delta + photoCount) % photoCount);
  };
  // Desktop: the photo magnifies under the mouse. Phones: swipe sideways to change photo.
  const track = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.parentElement;
    if (!box) return;
    const r = box.getBoundingClientRect();
    box.style.setProperty("--zo", `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const swipeEnd = (e: PointerEvent<HTMLElement>) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (e.pointerType === "touch" && Math.abs(dx) > 40) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  async function add() {
    if (!variant) {
      setNeedSize(true);
      sizeGroup.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    await cart.setQuantity(variant.id, inCart + 1);
    setAddedId(variant.id);
  }

  const addLabel = soldOut ? t.soldOut : variant ? t.addToCart : t.selectSize;
  const addButton = (extraClass = "") => (
    <button type="button" disabled={soldOut || !cart.ready || atMax} onClick={add} className={`btn-primary min-h-14 text-base ${extraClass}`}>
      {addLabel}
    </button>
  );

  return (
    <div className="grid gap-8 pb-24 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:pb-0">
      <div className="flex flex-col gap-3 md:flex-row-reverse md:items-start">
        <div className="group/zoom relative aspect-square w-full overflow-hidden bg-surface md:flex-1">
          {show3d && model ? (
            <ModelViewer key={model} url={model} label={`${name} ${t.preview3d}`} />
          ) : image ? (
            <>
              <Image src={image} alt={`${name} ${color?.name}`} fill preload sizes="(max-width: 768px) 100vw, 58vw" className="object-contain p-6 transition-transform duration-300 ease-out [transform-origin:var(--zo,50%_50%)] sm:p-10 md:group-hover/zoom:scale-[1.8]" />
              <button
                type="button"
                aria-label={t.zoom}
                onPointerMove={track}
                onPointerDown={(e) => {
                  swipeX.current = e.clientX;
                  swiped.current = false;
                }}
                onPointerUp={swipeEnd}
                onPointerCancel={() => (swipeX.current = null)}
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  zoom.current?.showModal();
                }}
                className="absolute inset-0 cursor-zoom-in touch-pan-y"
              />
              {photoCount > 1 && (
                <>
                  <span className="tech pointer-events-none absolute bottom-3 start-3 bg-ink px-2 py-1 text-xs text-chalk">
                    {imageIndex + 1} / {photoCount}
                  </span>
                  {[-1, 1].map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-label={d < 0 ? t.prevPhoto : t.nextPhoto}
                      onClick={() => go(d)}
                      className={`absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center border border-ink bg-surface text-lg opacity-0 transition-opacity hover:bg-ink hover:text-chalk focus-visible:opacity-100 group-hover/zoom:opacity-100 md:grid ${d < 0 ? "start-3" : "end-3"}`}
                    >
                      <span aria-hidden className="rtl:rotate-180">{d < 0 ? "←" : "→"}</span>
                    </button>
                  ))}
                </>
              )}
            </>
          ) : (
            <span className="grid size-full place-items-center font-display text-[10rem] italic text-ink/10" aria-label={t.noPhoto}>
              AS
            </span>
          )}
        </div>

        {color && (color.images.length > 1 || model) && (
          <ul className="flex gap-2 overflow-x-auto md:w-20 md:flex-col md:overflow-visible">
            {color.images.map((url, i) => (
              <li key={url} className="shrink-0">
                <button
                  type="button"
                  aria-label={`${t.photos} ${i + 1}`}
                  aria-pressed={!show3d && url === image}
                  onClick={() => {
                    setMode("photos");
                    setImageIndex(i);
                  }}
                  className="relative block size-16 overflow-hidden bg-surface outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-accent md:size-20"
                >
                  <Image src={url} alt="" fill sizes="80px" className="object-contain p-1" />
                </button>
              </li>
            ))}
            {model && (
              <li className="shrink-0">
                <button
                  type="button"
                  aria-pressed={show3d}
                  onClick={() => setMode("3d")}
                  className="tech grid size-16 place-items-center bg-ink text-lg text-chalk outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-accent md:size-20"
                >
                  {t.threeD}
                </button>
              </li>
            )}
          </ul>
        )}

        {/* Tap the photo to magnify it (about 2.5x), then drag to look around; the cross or Esc closes. */}
        <dialog ref={zoom} onClose={() => setZoomed(false)} className="m-0 size-full max-h-none max-w-none overflow-hidden bg-black/90 p-0 backdrop:bg-black/90">
          {image && (
            <div className="size-full overflow-auto overscroll-contain">
              <button
                type="button"
                aria-label={t.zoom}
                onClick={() => setZoomed((z) => !z)}
                className={`relative block ${zoomed ? "size-[250%] cursor-zoom-out" : "size-full cursor-zoom-in"}`}
              >
                <Image src={image} alt={`${name} ${color?.name}`} fill sizes="250vw" className="object-contain p-4" />
              </button>
            </div>
          )}
          <button type="button" aria-label={t.close} onClick={() => zoom.current?.close()} className="absolute end-3 top-3 z-10 grid size-12 place-items-center bg-surface text-3xl">
            ×
          </button>
        </dialog>
      </div>

      <div className="flex flex-col gap-7 md:sticky md:top-24 md:self-start">
        {children}

        {colors.length > 0 && (
          <fieldset>
            <legend className={`${label} mb-3`}>
              {t.color}: <span className="font-sans text-sm font-normal normal-case tracking-normal">{color?.name}</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={c.id === colorId}
                  onClick={() => {
                    setColorId(c.id);
                    setSize(undefined);
                    setImageIndex(0);
                    setMode("photos");
                  }}
                  className={
                    c.images[0]
                      ? "relative size-16 overflow-hidden rounded-card border border-line bg-surface outline-offset-2 aria-pressed:border-accent aria-pressed:outline-2 aria-pressed:outline-accent"
                      : "size-11 rounded-full border border-black/20 outline-offset-4 aria-pressed:outline-2 aria-pressed:outline-accent"
                  }
                  style={c.images[0] ? undefined : { background: c.hex }}
                >
                  {/* the swatch is the coloured shoe itself; colours without photos keep the plain dot */}
                  {c.images[0] && <Image src={c.images[0]} alt="" fill sizes="64px" className="object-contain p-1" />}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {sizes.length > 0 && (
          <fieldset ref={sizeGroup} aria-describedby={needSize ? "size-error" : undefined}>
            <legend className={`${label} mb-3 flex w-full items-baseline justify-between`}>
              {t.size}
              <Link href="/size-guide" className="font-sans text-xs font-normal normal-case tracking-normal underline underline-offset-4">
                {t.sizeGuide}
              </Link>
            </legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={v.stock === 0}
                  aria-pressed={v.size === size}
                  onClick={() => {
                    setSize(v.size);
                    setNeedSize(false);
                  }}
                  className="tech min-h-12 min-w-14 border border-line bg-surface px-3 py-2 text-base hover:border-foreground aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-chalk disabled:line-through disabled:opacity-40 disabled:hover:border-line"
                >
                  {v.size}
                </button>
              ))}
            </div>
            {needSize && !variant && (
              <p id="size-error" role="alert" className="mt-3 font-semibold text-sale">
                {t.chooseSize}
              </p>
            )}
          </fieldset>
        )}

        <p role="status" className={`text-sm font-semibold ${variant && variant.stock <= 3 ? "text-sale" : "text-muted"}`}>
          {soldOut ? t.soldOut : variant ? (variant.stock <= 3 ? t.onlyLeft(variant.stock) : t.inStock) : "\u00a0"}
        </p>

        <div ref={inlineBuy} className="flex gap-3">
          {addButton("flex-1")}
          {extra}
        </div>
        {cart.error && (
          <p role="alert" className="text-danger">
            {t.cartFailed}
          </p>
        )}
        {atMax && <p className="text-sm">{t.maxReached}</p>}
        {!cart.error && addedId && addedId === variant?.id && (
          <p role="status" className="font-semibold text-success">
            ✓ {t.added}{" "}
            <Link href="/cart" className="underline underline-offset-4">
              {t.viewBag}
            </Link>
          </p>
        )}
        {shipNote && <p className="border-t border-line pt-4 text-sm font-semibold">{shipNote}</p>}
        <Link href="/shipping-returns" className="text-sm underline underline-offset-4">
          {t.shippingReturns}
        </Link>
      </div>

      <div
        data-bar="md"
        aria-hidden={!barOn}
        inert={!barOn}
        className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-surface px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-200 md:hidden ${barOn ? "" : "translate-y-full"}`}
      >
        {/* The price may wrap (old price and discount drop under it); the button never gets squeezed. */}
        <div className="min-w-0 flex-1 [&>span>span:first-child]:text-xl">{priceBar}</div>
        {addButton("min-h-12! shrink-0 basis-auto px-4! text-sm! leading-tight")}
      </div>
    </div>
  );
}
