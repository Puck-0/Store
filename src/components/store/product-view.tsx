"use client";

import Image from "next/image";
import { useState } from "react";
import { en as t } from "@/i18n/en";
import type { ProductColor } from "@/lib/types";

const bySize = (a: { size: string }, b: { size: string }) => a.size.localeCompare(b.size, "en", { numeric: true });

/** Color, image and size selection. `children` is the title and price. */
export function ProductView({ name, colors, children }: { name: string; colors: ProductColor[]; children: React.ReactNode }) {
  const [colorId, setColorId] = useState(
    () => (colors.find((c) => c.variants.some((v) => v.stock > 0)) ?? colors[0])?.id,
  );
  const [size, setSize] = useState<string>();
  const [imageIndex, setImageIndex] = useState(0);

  const color = colors.find((c) => c.id === colorId);
  const image = color?.images[imageIndex] ?? color?.images[0];
  const sizes = [...(color?.variants ?? [])].sort(bySize);
  const variant = sizes.find((v) => v.size === size && v.stock > 0);
  const soldOut = !colors.some((c) => c.variants.some((v) => v.stock > 0));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <div className="relative aspect-square overflow-hidden rounded-card border">
          {image && (
            <Image src={image} alt={`${name} ${color?.name}`} fill preload sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          )}
        </div>
        {color && color.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {color.images.map((url, i) => (
              <button
                key={url}
                type="button"
                aria-label={`${i + 1}`}
                aria-pressed={url === image}
                onClick={() => setImageIndex(i)}
                className="relative size-16 shrink-0 overflow-hidden rounded border aria-pressed:border-2"
              >
                <Image src={url} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {children}

        {colors.length > 0 && (
          <fieldset>
            <legend className="mb-2">
              {t.color}: {color?.name}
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
                  }}
                  className="size-10 rounded-full border outline-offset-2 aria-pressed:outline-2"
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </fieldset>
        )}

        {sizes.length > 0 && (
          <fieldset>
            <legend className="mb-2">{t.size}</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={v.stock === 0}
                  aria-pressed={v.size === size}
                  onClick={() => setSize(v.size)}
                  className="min-w-12 rounded border px-3 py-2 aria-pressed:bg-foreground aria-pressed:text-background disabled:line-through disabled:opacity-40"
                >
                  {v.size}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <p role="status">
          {soldOut ? t.soldOut : variant ? (variant.stock <= 3 ? t.onlyLeft(variant.stock) : t.inStock) : t.chooseSize}
        </p>

        {/* The cart is wired in phase 4b. */}
        <button type="button" disabled className="btn-primary">
          {t.addToCart}
        </button>
        <p className="text-sm opacity-70">{t.cartSoon}</p>
      </div>
    </div>
  );
}
