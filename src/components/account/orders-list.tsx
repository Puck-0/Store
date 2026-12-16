"use client";

import Link from "next/link";
import { useState } from "react";
import type { AccountCopy } from "@/i18n/account-copy";
import type { OrderStatus } from "@/lib/types";

/** Everything an order card shows, worked out on the server (money, dates and links need server data). */
export type OrderView = {
  id: string;
  shortId: string;
  dateLabel: string;
  status: OrderStatus;
  statusLabel: string;
  totalLabel: string;
  /** 0 placed, 1 paid, 2 shipped; null when cancelled. */
  step: number | null;
  etaLabel: string | null;
  address: string | null;
  items: { id: string; name: string; detail: string; quantity: number; href: string | null }[];
};

const badge: Record<OrderStatus, string> = {
  pending: "bg-foreground/10 text-foreground",
  paid: "bg-success text-white",
  shipped: "bg-accent text-accent-ink",
  cancelled: "bg-foreground/15 text-muted line-through",
};
const stripe: Record<OrderStatus, string> = {
  pending: "border-s-line",
  paid: "border-s-blue",
  shipped: "border-s-lime",
  cancelled: "border-s-line",
};

type Filter = "all" | "paid" | "shipped" | "cancelled";

function Tracker({ step, copy, etaLabel }: { step: number; copy: AccountCopy; etaLabel: string | null }) {
  const labels = [copy.track.placed, copy.track.paid, copy.track.shipped, copy.track.arrived];
  return (
    <div className="flex flex-col gap-3">
      <ol className="grid grid-cols-4">
        {labels.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className="relative flex flex-col items-center gap-2 text-center">
              {i < labels.length - 1 && <span aria-hidden className={`absolute start-1/2 top-3 h-0.5 w-full ${done ? "bg-ink" : "bg-line"}`} />}
              <span
                className={`relative z-10 grid size-6 place-items-center rounded-full border-2 ${
                  done ? "border-ink bg-lime" : current ? "border-ink bg-blue" : "border-line bg-surface"
                }`}
              >
                {done && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                )}
                {current && <span aria-hidden className="absolute inset-0 rounded-full bg-blue/60 motion-safe:animate-ping" />}
              </span>
              <span className={`font-heading text-[0.65rem] font-extrabold uppercase tracking-wide sm:text-xs ${i <= step ? "text-foreground" : "text-muted"}`}>{label}</span>
            </li>
          );
        })}
      </ol>
      {etaLabel && <p className="tech text-xs uppercase tracking-wide text-muted">{etaLabel}</p>}
    </div>
  );
}

function Card({ o, copy }: { o: OrderView; copy: AccountCopy }) {
  const firstHref = o.items.find((i) => i.href)?.href ?? "/products";
  const more = o.items.length - 1;
  return (
    <li className={`flex flex-col gap-5 border border-s-4 border-line bg-surface p-5 sm:p-6 ${stripe[o.status]}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="tech text-sm uppercase text-muted">
            #{o.shortId} · {o.dateLabel}
          </p>
          <p className="truncate font-heading text-base font-extrabold sm:text-lg">
            {o.items[0]?.name}
            {more > 0 && <span className="text-muted"> +{more}</span>}
          </p>
        </div>
        <span className={`px-2 py-1 font-heading text-[0.7rem] font-extrabold uppercase tracking-wider ${badge[o.status]}`}>{o.statusLabel}</span>
      </div>

      {o.step === null ? <p className="text-sm text-muted">{copy.cancelledNote}</p> : <Tracker step={o.step} copy={copy} etaLabel={o.etaLabel} />}

      <details className="group border-t border-line pt-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-xs font-extrabold uppercase tracking-wider marker:hidden [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">{copy.showDetails}</span>
          <span className="hidden group-open:inline">{copy.hideDetails}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform group-open:rotate-180">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <div className="mt-4 flex flex-col gap-4 text-sm">
          <ul className="flex flex-col gap-2">
            {o.items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-baseline gap-x-2">
                <span className="tech">{item.quantity}</span>×
                {item.href ? (
                  <Link href={item.href} className="font-semibold underline underline-offset-4 hover:text-blue">
                    {item.name}
                  </Link>
                ) : (
                  <span className="font-semibold">{item.name}</span>
                )}
                <span className="text-muted">({item.detail})</span>
              </li>
            ))}
          </ul>
          {o.address && <p className="text-muted">{o.address}</p>}
        </div>
      </details>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="font-heading text-xl font-extrabold tabular-nums">{o.totalLabel}</p>
        <Link href={firstHref} className="btn-outline min-h-10! px-4! text-xs!">
          {copy.buyAgain} <span aria-hidden>→</span>
        </Link>
      </div>
    </li>
  );
}

/** The orders, filterable by status, each with a visual tracker and expandable details. */
export function OrdersList({ orders, copy }: { orders: OrderView[]; copy: AccountCopy }) {
  const [filter, setFilter] = useState<Filter>("all");

  if (!orders.length) {
    return (
      <div className="flex flex-col items-start gap-5 border-2 border-dashed border-line bg-surface/60 p-6 sm:flex-row sm:items-center sm:p-10">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden className="shrink-0">
          <rect x="14" y="22" width="44" height="40" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" />
          <path d="M14 36h44M33 22v14" stroke="var(--ink)" strokeWidth="3" />
          <path d="M10 22h52l-6-12H16z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <div className="flex flex-col gap-2">
          <p className="display text-3xl italic sm:text-4xl">{copy.emptyTitle}</p>
          <p className="max-w-md text-muted">{copy.emptyText}</p>
        </div>
        <Link href="/products" className="btn-primary sm:ms-auto">
          {copy.startShopping}
        </Link>
      </div>
    );
  }

  const count = (f: Filter) => (f === "all" ? orders.length : orders.filter((o) => o.status === f).length);
  const filters = (["all", "paid", "shipped", "cancelled"] as const).filter((f) => f === "all" || count(f) > 0);
  const shown = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="flex flex-col gap-5">
      {filters.length > 2 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label={copy.ordersTitle}>
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-current={filter === f ? "true" : undefined} onClick={() => setFilter(f)}>
              {copy.filters[f]} <span className="tech text-xs opacity-70">{count(f)}</span>
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <ul className="flex flex-col gap-4">
          {shown.map((o) => (
            <Card key={o.id} o={o} copy={copy} />
          ))}
        </ul>
      ) : (
        <p className="text-muted">{copy.noMatch}</p>
      )}
    </div>
  );
}
