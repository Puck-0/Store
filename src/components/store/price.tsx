"use client";

import { useMoney } from "@/components/settings-provider";
import { finalPrice } from "@/lib/pricing";

export function Price({ cents, discount, large = false, xl = false }: { cents: number; discount: number; large?: boolean; xl?: boolean }) {
  const money = useMoney();
  return (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-heading font-extrabold tabular-nums ${xl ? "text-4xl sm:text-5xl" : large ? "text-2xl" : ""}`}>{money(finalPrice(cents, discount))}</span>
      {discount > 0 && (
        <>
          <s className={`text-muted ${xl ? "text-base" : "text-sm"}`}>{money(cents)}</s>
          {xl ? (
            <span className="pv-off display" dir="ltr">
              -{discount}%
            </span>
          ) : (
            <span className="tech text-sm text-sale">-{discount}%</span>
          )}
        </>
      )}
    </span>
  );
}
