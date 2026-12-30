"use client";

import Link from "next/link";
import { useState } from "react";

export type StockRow = { id: string; size: string; stock: number; product_colors: { name: string; hex: string; products: { id: string; name: string } } };
type Status = "out" | "low" | "ok";
type Labels = { search: string; all: string; low: string; out: string; units: string; health: string; ok: string; none: string; size: string };

const statusOf = (n: number): Status => (n === 0 ? "out" : n <= 3 ? "low" : "ok");
const tile: Record<Status, string> = {
  out: "border-danger bg-danger text-white",
  low: "border-orange bg-orange text-ink",
  ok: "border-line bg-background text-foreground",
};
const bar: Record<Status, string> = { ok: "bg-blue", low: "bg-orange", out: "bg-danger" };

export function InventoryBoard({ rows, t }: { rows: StockRow[]; t: Labels }) {
  const [filter, setFilter] = useState<Status | "all">("all");
  const [query, setQuery] = useState("");

  const count: Record<Status, number> = { ok: 0, low: 0, out: 0 };
  for (const r of rows) count[statusOf(r.stock)]++;
  const units = rows.reduce((sum, r) => sum + r.stock, 0);

  // Rows arrive lowest first, so the most urgent products lead.
  const q = query.trim().toLowerCase();
  const products = new Map<string, { name: string; total: number; colors: Map<string, { hex: string; sizes: StockRow[] }> }>();
  for (const r of rows) {
    const { name: color, hex, products: p } = r.product_colors;
    const product = products.get(p.id) ?? { name: p.name, total: 0, colors: new Map() };
    products.set(p.id, product);
    product.total += r.stock;
    if (filter !== "all" && statusOf(r.stock) !== filter) continue;
    if (q && !`${p.name} ${color}`.toLowerCase().includes(q)) continue;
    const entry = product.colors.get(color) ?? { hex, sizes: [] };
    product.colors.set(color, entry);
    entry.sizes.push(r);
  }
  const visible = [...products].filter(([, p]) => p.colors.size > 0);

  return (
    <div className="flex flex-col gap-5">
      <section className="on-frame texture-grid grid gap-5 rounded-3xl bg-frame p-5 text-frame-fg sm:grid-cols-[auto_1fr] sm:items-end sm:gap-10 sm:p-7">
        <p>
          <span className="tech block text-6xl leading-none text-lime">{units}</span>
          <span className="text-sm text-frame-muted">{t.units}</span>
        </p>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm text-frame-muted">{t.health}</p>
          <div aria-hidden className="flex h-3 gap-1 overflow-hidden rounded-full">
            {(["ok", "low", "out"] as const).map((s) => count[s] > 0 && <span key={s} className={bar[s]} style={{ flexGrow: count[s] }} />)}
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {(["ok", "low", "out"] as const).map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden className={`size-2.5 rounded-full ${bar[s]}`} />
                {t[s]} <b className="tech">{count[s]}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} className="field mt-0! sm:max-w-xs" />
        <div className="flex flex-wrap gap-2 sm:ms-auto">
          {(["all", "low", "out"] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="min-h-11 rounded-full border border-line bg-surface px-4 text-sm font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-chalk">
              {t[f]} <span className="tech ms-1">{f === "all" ? rows.length : count[f]}</span>
            </button>
          ))}
        </div>
      </div>

      {!visible.length && <p className="py-8 text-center text-muted">{t.none}</p>}

      <ul className="grid items-start gap-4 xl:grid-cols-2">
        {visible.map(([id, p]) => (
          <li key={id} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <Link href={`/admin/products/${id}`} className="min-w-0 truncate font-heading text-lg font-extrabold hover:text-accent">
                {p.name}
              </Link>
              <span className="tech shrink-0 text-2xl" title={t.units}>{p.total}</span>
            </div>
            <div className="divide-y divide-line">
              {[...p.colors].map(([color, c]) => (
                <div key={color} className="flex flex-col gap-2 px-4 py-3">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <span aria-hidden className="size-5 rounded-full border border-black/20" style={{ background: c.hex }} />
                    {color}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {c.sizes
                      .sort((x, y) => x.size.localeCompare(y.size, "en", { numeric: true }))
                      .map((r) => (
                        <li key={r.id} className={`flex min-w-14 flex-col items-center rounded-lg border px-2 py-1.5 ${tile[statusOf(r.stock)]}`}>
                          <span className="text-xs"><span className="sr-only">{t.size} </span>{r.size}</span>
                          <span className="tech text-xl leading-tight">{r.stock}<span className="sr-only"> {t[statusOf(r.stock)]}</span></span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
