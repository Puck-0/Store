"use client";

import { useTransition } from "react";
import { useT } from "@/i18n/client";
import { setDisplayCurrency } from "@/lib/display-actions";

/** Lets visitors override the currency detected from their country (VPN, travel, wrong guess). */
export function CurrencySwitcher({ mode, options }: { mode: string; options: string[] }) {
  const t = useT();
  const [pending, start] = useTransition();
  return (
    <label className="block">
      <span className="sr-only">{t.displayCurrency}</span>
      <select
        value={mode}
        disabled={pending}
        onChange={(e) => start(() => setDisplayCurrency(e.target.value))}
        className="min-h-11 w-full rounded-card border border-white/25 bg-frame px-3 font-heading text-sm font-extrabold text-frame-fg hover:border-lime disabled:opacity-60"
      >
        <option value="auto">{t.currencyAuto}</option>
        {options.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </label>
  );
}
