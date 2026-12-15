"use client";

import { useState } from "react";
import { useMoney } from "@/components/settings-provider";

type CalcCopy = { title: string; label: string; ship: string; left: string; done: string; free: string };

/** "Try it" slider: drag an order total and see the shipping fee and how far away free shipping is. */
export function FeeCalculator({ shippingCents, freeFromCents, copy }: { shippingCents: number; freeFromCents: number; copy: CalcCopy }) {
  const money = useMoney();
  const max = Math.max(freeFromCents * 1.5, 100);
  const step = Math.max(Math.round(max / 150), 1);
  const [total, setTotal] = useState(Math.round((freeFromCents * 0.6) / step) * step);
  const isFree = total >= freeFromCents;
  const fee = isFree ? 0 : shippingCents;
  const pct = Math.min(100, (total / max) * 100);
  const flag = (freeFromCents / max) * 100;
  const message = isFree ? copy.done : copy.left.replace("{amount}", money(freeFromCents - total));

  return (
    <div className="flex flex-col gap-5 border-2 border-ink bg-chalk p-5 sm:p-6">
      <h3 className="font-heading text-sm font-extrabold text-blue">{copy.title}</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-muted">{copy.label}</span>
          <span className="tech text-3xl tabular-nums sm:text-4xl">{money(total)}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-muted">{copy.ship}</span>
          <span key={isFree ? "free" : "fee"} className={`pick-check origin-left tech inline-block text-3xl tabular-nums sm:text-4xl ${isFree ? "text-success" : ""}`}>{isFree ? copy.free : money(fee)}</span>
        </div>
      </div>

      <div className="relative pt-1">
        <div className="relative h-4 border-2 border-ink bg-surface">
          <div className={`h-full transition-[width,background-color] duration-200 ${isFree ? "bg-lime" : "bg-blue"}`} style={{ width: `${pct}%` }} />
          <span aria-hidden className="absolute -top-2 h-7 w-0.5 bg-ink" style={{ insetInlineStart: `${flag}%` }} />
        </div>
        <input
          type="range"
          min={0}
          max={max}
          step={step}
          value={total}
          onChange={(e) => setTotal(Number(e.target.value))}
          aria-label={copy.label}
          className="ship-range absolute inset-x-0 top-1 h-4 w-full"
        />
      </div>

      <p key={isFree ? "ok" : "no"} role="status" className={`pick-on flex items-center gap-2 text-sm font-bold ${isFree ? "text-success" : ""}`}>
        <span aria-hidden className={`grid size-5 shrink-0 place-items-center border-2 border-ink text-xs ${isFree ? "bg-lime" : "bg-surface"}`}>{isFree ? "✓" : "→"}</span>
        {message}
      </p>
    </div>
  );
}
