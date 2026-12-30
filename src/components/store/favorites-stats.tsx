"use client";

import { useMoney } from "@/components/settings-provider";

type Labels = { saved: string; total: string; discount: string };

/** The numbers of the saved pairs: how many, what they cost together at today's prices, and how much the discounts take off. */
export function FavoritesStats({ count, totalCents, savedCents, labels }: { count: number; totalCents: number; savedCents: number; labels: Labels }) {
  const money = useMoney();
  const cells = [
    { label: labels.saved, value: String(count).padStart(2, "0") },
    { label: labels.total, value: money(totalCents) },
    ...(savedCents > 0 ? [{ label: labels.discount, value: `-${money(savedCents)}`, hot: true }] : []),
  ];
  return (
    <dl className="container-page grid grid-cols-2 gap-px sm:flex sm:gap-0">
      {cells.map((c, i) => (
        <div key={c.label} className={`flex flex-col gap-1 py-5 sm:px-8 sm:py-6 ${i > 0 ? "sm:border-s sm:border-line" : "sm:ps-0"}`}>
          <dt className="font-heading text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted">{c.label}</dt>
          <dd className={`tech text-3xl font-bold leading-none sm:text-4xl ${"hot" in c ? "text-sale" : "text-ink"}`} dir="ltr">
            {c.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
