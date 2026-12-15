"use client";

import { useMoney } from "@/components/settings-provider";
import { finalPrice } from "@/lib/pricing";

export function Price({ cents, discount, large = false }: { cents: number; discount: number; large?: boolean }) {
  const money = useMoney();
  return (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-heading font-extrabold tabular-nums ${large ? "text-2xl" : ""}`}>{money(finalPrice(cents, discount))}</span>
      {discount > 0 && (
        <>
          <s className="text-sm text-muted">{money(cents)}</s>
          <span className="tech text-sm text-sale">-{discount}%</span>
        </>
      )}
    </span>
  );
}
