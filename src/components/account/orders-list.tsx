"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { AccountCopy } from "@/i18n/account-copy";
import type { OrderStatus } from "@/lib/types";

/** Everything a receipt shows, worked out on the server (money, dates and links need server data). */
export type OrderView = {
  id: string;
  shortId: string;
  dateLabel: string;
  status: OrderStatus;
  statusLabel: string;
  totalLabel: string;
  subtotalLabel: string;
  /** Signed shipping / discount difference ("+$6.00", "−$10.00"); null when the order total equals the items. */
  adjustLabel: string | null;
  couponCode: string | null;
  /** 0 placed, 1 paid, 2 shipped; null when cancelled. */
  step: number | null;
  etaLabel: string | null;
  address: string | null;
  items: { id: string; name: string; detail: string; quantity: number; priceLabel: string; href: string | null }[];
};

type Filter = "all" | "success" | "paid" | "cancelled";

const PAGE = 3;
const matches = (o: OrderView, f: Filter) => f === "all" || (f === "success" ? o.status === "shipped" : o.status === f);

/** A barcode that is always the same for the same order: bar widths come from the characters of the id. */
function Barcode({ code }: { code: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 4;
  const seed = `${code}${code}`.replace(/[^0-9a-f]/gi, "0");
  for (let i = 0; i < seed.length && x < 236; i++) {
    const n = parseInt(seed[i], 16);
    const w = (n % 3) + 1;
    bars.push({ x, w });
    x += w + ((n >> 2) % 2) + 2;
  }
  return (
    <svg viewBox="0 0 240 44" preserveAspectRatio="none" aria-hidden className="h-11 w-full">
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.w} height="44" fill="currentColor" />
      ))}
    </svg>
  );
}

function Coin() {
  return (
    <span aria-hidden className="rc-coin">
      <svg viewBox="0 0 40 40" width="34" height="34">
        <circle cx="20" cy="20" r="18" fill="var(--lime)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="20" cy="20" r="13" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="2.5 2.5" />
        <path d="M13 27L20 11l7 16M16 22.500h8" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Scissors() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M8.500 8.500L20 20M8.500 15.500L20 4" />
    </svg>
  );
}

function Track({ step, copy, etaLabel }: { step: number; copy: AccountCopy; etaLabel: string | null }) {
  const labels = [copy.track.placed, copy.track.paid, copy.track.shipped, copy.track.arrived];
  return (
    <div className="flex flex-col gap-2">
      <ol className="grid grid-cols-4">
        {labels.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className="relative flex flex-col items-center gap-1.5 text-center">
              {i < labels.length - 1 && <span aria-hidden className={`absolute start-1/2 top-2.5 w-full border-t-2 ${done ? "border-ink" : "border-dashed border-ink/30"}`} />}
              <span
                className={`relative z-10 grid size-5 place-items-center rounded-full border-2 ${
                  done ? "border-ink bg-ink text-lime" : current ? "border-ink bg-blue" : "border-dashed border-ink/40 bg-[var(--rc-paper)]"
                }`}
              >
                {done && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                )}
                {current && <span aria-hidden className="absolute inset-0 rounded-full bg-blue/60 motion-safe:animate-ping" />}
              </span>
              <span className={`text-[0.6rem] font-bold uppercase leading-tight ${i <= step ? "text-ink" : "text-ink/45"}`}>{label}</span>
            </li>
          );
        })}
      </ol>
      {etaLabel && <p className="rc-mono text-[0.68rem] uppercase text-ink/65">{etaLabel}</p>}
    </div>
  );
}

function Receipt({ o, copy, storeName, index, peek }: { o: OrderView; copy: AccountCopy; storeName: string; index: number; peek: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const void_ = o.status === "cancelled";
  const firstHref = o.items.find((i) => i.href)?.href ?? "/products";
  const r = copy.receipt;
  const stampText = void_ ? r.voidStamp : o.status === "shipped" ? r.shippedStamp : o.status === "paid" ? r.paidStamp : o.statusLabel;

  return (
    <li ref={ref} className={`rc rc--${o.status}${peek ? " rc--peek" : ""}`} inert={peek} style={{ "--i": index % 6, "--tilt": `${index % 2 ? 0.5 : -0.5}deg` } as React.CSSProperties}>
      <article className="rc-paper rc-mono" aria-label={`${r.title} #${o.shortId}`}>
        {void_ && (
          <div aria-hidden className="rc-tape">
            {Array.from({ length: 8 }, (_, k) => (
              <span key={k}>{r.voidStamp} ✕ </span>
            ))}
          </div>
        )}

        <header className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <p className="font-display text-2xl uppercase leading-none tracking-wide">{storeName}</p>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink/60">{r.title}</p>
          </div>
          {(o.status === "paid" || o.status === "shipped") && <Coin />}
        </header>

        <div className="rc-rule" />

        <dl className="grid grid-cols-2 gap-y-1 text-[0.72rem]">
          <dt className="uppercase text-ink/55">№</dt>
          <dd className="text-end font-bold tabular-nums">#{o.shortId}</dd>
          <dt aria-hidden className="uppercase text-ink/55">◷</dt>
          <dd className="text-end font-bold tabular-nums">{o.dateLabel}</dd>
          {o.status !== "cancelled" && (
            <>
              <dt className="uppercase text-ink/55">{r.method}</dt>
              <dd className="text-end font-bold uppercase">{r.methodValue}</dd>
            </>
          )}
        </dl>

        <div className="rc-rule" />

        <div className="grid grid-cols-[2.2rem_1fr_auto] gap-x-2 text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">
          <span>{r.qty}</span>
          <span>{r.item}</span>
          <span />
        </div>
        <ul className="flex flex-col gap-2.5 text-[0.78rem]">
          {o.items.map((item) => (
            <li key={item.id} className="grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-2">
              <span className="font-bold tabular-nums">{item.quantity}×</span>
              <span className="min-w-0">
                {item.href ? (
                  <Link href={item.href} className="font-bold underline decoration-dotted underline-offset-4 hover:text-blue">
                    {item.name}
                  </Link>
                ) : (
                  <span className="font-bold">{item.name}</span>
                )}
                <span className="block text-[0.68rem] text-ink/60">{item.detail}</span>
              </span>
              <span className={`font-bold tabular-nums ${void_ ? "line-through decoration-2 decoration-danger" : ""}`}>{item.priceLabel}</span>
            </li>
          ))}
        </ul>

        <div className="rc-rule" />

        <dl className="grid grid-cols-[1fr_auto] gap-y-1 text-[0.75rem]">
          <dt className="text-ink/65">{r.subtotal}</dt>
          <dd className={`text-end tabular-nums ${void_ ? "line-through" : ""}`}>{o.subtotalLabel}</dd>
          {o.adjustLabel && (
            <>
              <dt className="text-ink/65">{r.adjust}</dt>
              <dd className={`text-end tabular-nums ${void_ ? "line-through" : ""}`}>{o.adjustLabel}</dd>
            </>
          )}
          {o.couponCode && (
            <>
              <dt className="text-ink/65">{r.coupon}</dt>
              <dd className="text-end font-bold uppercase">{o.couponCode}</dd>
            </>
          )}
        </dl>

        <div className="rc-rule rc-rule--double" />

        <div className="rc-total">
          <div className={`rc-stamp rc-stamp--${o.status}`} aria-label={stampText}>
            <span className="rc-stamp-top">{storeName}</span>
            <span className="rc-stamp-main">{stampText}</span>
            <span className="rc-stamp-date">{o.dateLabel}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ink/60">{r.total}</span>
            <span className={`font-display text-4xl leading-none tabular-nums ${void_ ? "text-ink/45 line-through decoration-4 decoration-danger" : ""}`}>{o.totalLabel}</span>
          </div>
        </div>

        <div className="rc-rule" />

        {o.step === null ? (
          <p className="text-[0.72rem] font-bold uppercase text-danger">{r.voidNote}</p>
        ) : (
          <Track step={o.step} copy={copy} etaLabel={o.etaLabel} />
        )}

        {o.address && (
          <p className="text-[0.7rem] leading-relaxed text-ink/70">
            <span className="font-bold uppercase text-ink">{r.shipTo}</span> {o.address}
          </p>
        )}

        <div className="flex flex-col items-center gap-1 pt-1 text-ink">
          <Barcode code={o.id} />
          <p className="text-[0.6rem] tracking-[0.35em] text-ink/70">{o.id.replace(/-/g, "").slice(0, 16).toUpperCase()}</p>
        </div>
        <p className="text-center text-[0.68rem] font-bold uppercase text-ink/70">{void_ ? copy.cancelledNote : r.thanks}</p>

        <div className="rc-tear" aria-hidden>
          <Scissors />
          <span>{r.tear}</span>
        </div>

        <Link href={firstHref} className="rc-stub">
          {copy.buyAgain} <span aria-hidden>→</span>
        </Link>
      </article>
    </li>
  );
}

/** The orders as paper receipts on a dark desk, filterable by status. Paid ones get an ink stamp, cancelled ones are voided. */
export function OrdersList({ orders, copy, storeName }: { orders: OrderView[]; copy: AccountCopy; storeName: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [limit, setLimit] = useState(PAGE);

  if (!orders.length) {
    return (
      <div className="flex flex-col items-start gap-5 border-2 border-dashed border-frame-fg/30 p-6 text-frame-fg sm:flex-row sm:items-center sm:p-10">
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden className="shrink-0">
          <path d="M16 8h40v56l-6.670-5-6.660 5-6.670-5-6.660 5-6.670-5L16 64z" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 22h24M24 32h24M24 42h14" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col gap-2">
          <p className="display text-3xl italic sm:text-4xl">{copy.emptyTitle}</p>
          <p className="max-w-md text-frame-muted">{copy.emptyText}</p>
        </div>
        <Link href="/products" className="btn-light sm:ms-auto">
          {copy.startShopping}
        </Link>
      </div>
    );
  }

  const count = (f: Filter) => orders.filter((o) => matches(o, f)).length;
  const filters = ["all", "success", "paid", "cancelled"] as const;
  const shown = orders.filter((o) => matches(o, filter));

  return (
    <div className="flex flex-col gap-8">
      {/* the ink filter that roughens the stamps (hidden, shared by every receipt) */}
      <svg width="0" height="0" aria-hidden className="absolute">
        <filter id="rc-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.65" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" result="speck" />
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="1" seed="3" result="w" />
          <feDisplacementMap in="speck" in2="w" scale="2.500" />
        </filter>
      </svg>

      {orders.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label={copy.ordersTitle}>
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-current={filter === f ? "true" : undefined} onClick={() => {
              setFilter(f);
              setLimit(PAGE);
            }}>
              {copy.filters[f]} <span className="tech text-xs opacity-70">{count(f)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="rc-slot" aria-hidden>
        <span className="rc-led" />
        <span className="rc-slit" />
      </div>

      {shown.length ? (
        <ul className="rc-grid">
          {shown.slice(0, limit + PAGE).map((o, i) => (
            <Receipt key={o.id} o={o} copy={copy} storeName={storeName} index={i} peek={i >= limit} />
          ))}
        </ul>
      ) : (
        <p className="text-frame-muted">{copy.noMatch}</p>
      )}

      {shown.length > limit && (
        <button type="button" className="btn-light self-center" onClick={() => setLimit(limit + PAGE)}>
          {copy.showMore}
        </button>
      )}
    </div>
  );
}
