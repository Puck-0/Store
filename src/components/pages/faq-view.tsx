"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { FaqCopy } from "@/i18n/page-copy";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Search box, category filter and the answers. Answers are native <details>, so they work without scripts and by keyboard. */
export function FaqView({ copy, title, banner }: { copy: FaqCopy; title: string; banner?: React.ReactNode }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const words = norm(q).split(/\s+/).filter(Boolean);

  const shown = useMemo(
    () => copy.items.filter((i) => (cat === "all" || i.c === cat) && words.every((w) => norm(i.q + " " + i.a).includes(w))),
    [copy.items, cat, q], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const counts = (id: string) => copy.items.filter((i) => id === "all" || i.c === id).length;
  const tabs = [{ id: "all", label: copy.all }, ...copy.cats];

  return (
    <>
      {/* The search box is the hero */}
      <div className="bg-lime text-ink">
        <div className="container-page flex min-w-0 flex-col gap-6 py-12 sm:py-16">
          <p className="font-heading text-sm font-extrabold">{copy.eyebrow}</p>
          <h1 className="display break-words text-[clamp(2.5rem,8vw,6.5rem)] italic">{title}</h1>
          <label className="relative block w-full max-w-3xl">
            <span className="sr-only">{copy.search}</span>
            <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute start-5 top-1/2 size-6 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={copy.search} className="min-h-16 w-full border-2 border-ink bg-surface ps-14 pe-4 font-heading text-lg font-bold shadow-[0.35rem_0.35rem_0_0_var(--ink)] placeholder:font-semibold placeholder:text-muted sm:text-xl" />
          </label>
        </div>
      </div>

      {banner}

      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-8 py-10 sm:py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label={copy.eyebrow} className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0">
            {tabs.map((t) => (
              <li key={t.id} className="shrink-0">
                <button type="button" aria-current={cat === t.id} onClick={() => setCat(t.id)} className="chip w-full justify-between lg:min-h-12 lg:rounded-none lg:border-0 lg:border-s-4 lg:border-line lg:bg-transparent lg:px-4 lg:aria-[current=true]:border-blue lg:aria-[current=true]:bg-surface lg:aria-[current=true]:text-ink">
                  {t.label}
                  <span className="tech text-xs opacity-70">{counts(t.id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col">
          <p aria-live="polite" className="tech mb-4 text-sm text-muted">{copy.count.replace("{n}", String(shown.length))}</p>
          {shown.length > 0 ? (
            <ul className="border-b-2 border-ink">
              {shown.map((i) => (
                <li key={i.q} className="border-t-2 border-ink">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                      <h2 className="font-heading text-lg font-extrabold group-hover:text-blue sm:text-2xl">{i.q}</h2>
                      <span aria-hidden className="relative size-9 shrink-0 border-2 border-ink transition-colors duration-200 group-open:bg-ink">
                        <span className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-ink group-open:bg-lime" />
                        <span className="absolute inset-y-2 left-1/2 w-0.5 -translate-x-1/2 bg-ink transition-transform duration-200 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{i.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-4 border-2 border-dashed border-ink p-8">
              <p className="font-heading text-2xl font-extrabold">{copy.emptyTitle}</p>
              <p className="text-muted">{copy.emptyText}</p>
              <Link href="/contact" className="btn-primary">{copy.contact}</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
