"use client";

import { useId, useState } from "react";
import type { SizeGuideCopy, SizeRow } from "@/i18n/info-pages";

const MIN_CM = 15;
const MAX_CM = 40;

/** "26,5" and "26.5" both work (French and Arabic keyboards use a comma). */
function parseLength(text: string): number | null {
  const n = Number(text.trim().replace(",", "."));
  return text.trim() !== "" && Number.isFinite(n) ? n : null;
}

type Result =
  | { kind: "empty" }
  | { kind: "invalid" }
  | { kind: "below" }
  | { kind: "above" }
  | { kind: "match"; row: SizeRow; rounded: boolean };

/** The smallest size whose foot length is at least yours: between two sizes you get the larger one. */
function findSize(rows: SizeRow[], text: string): Result {
  if (text.trim() === "") return { kind: "empty" };
  const cm = parseLength(text);
  if (cm === null || cm < MIN_CM || cm > MAX_CM) return { kind: "invalid" };
  const first = rows[0];
  const last = rows[rows.length - 1];
  if (cm < first.cm - 1) return { kind: "below" };
  if (cm > last.cm) return { kind: "above" };
  const i = rows.findIndex((r) => r.cm >= cm);
  const rounded = i > 0 && cm > rows[i - 1].cm && cm < rows[i].cm;
  return { kind: "match", row: rows[i], rounded };
}

/** Size finder (type your foot length) next to the size table, which highlights the size that was found. */
export function SizeChart({ rows, copy }: { rows: SizeRow[]; copy: SizeGuideCopy }) {
  const inputId = useId();
  const resultId = useId();
  const [text, setText] = useState("");
  const result = findSize(rows, text);
  const f = copy.finder;
  const matchEu = result.kind === "match" ? result.row.eu : null;

  const message =
    result.kind === "invalid"
      ? f.invalid
      : result.kind === "below"
        ? f.below.replace("{size}", rows[0].eu)
        : result.kind === "above"
          ? f.above.replace("{size}", rows[rows.length - 1].eu)
          : null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
      {/* Finder */}
      <div className="flex min-w-0 flex-col gap-5 border-2 border-ink bg-surface p-5 sm:p-8">
        <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">{f.title}</h3>
        <div>
          <label htmlFor={inputId} className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
            {f.label}
          </label>
          <div className="relative">
            <input
              id={inputId}
              type="text"
              inputMode="decimal"
              dir="ltr"
              autoComplete="off"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={f.placeholder}
              aria-describedby={resultId}
              aria-invalid={result.kind === "invalid"}
              className="field tech mt-2 min-h-14 pe-14 text-2xl"
            />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 end-4 flex items-center font-heading text-sm font-extrabold uppercase text-muted">
              {f.unit}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">{f.hint}</p>
        </div>

        <div id={resultId} aria-live="polite" className="min-h-24 border-t border-line pt-5">
          {result.kind === "match" && (
            <div className="flex flex-col gap-2">
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-muted">{f.yourSize}</span>
              <span className="tech flex items-baseline gap-3 text-ink" dir="ltr">
                <span className="text-lg text-blue">EU</span>
                <span className="text-7xl leading-none">{result.row.eu}</span>
              </span>
              {result.rounded && <p className="text-sm text-muted">{f.rounded}</p>}
            </div>
          )}
          {message && <p className={result.kind === "invalid" ? "font-semibold text-danger" : "font-semibold"}>{message}</p>}
        </div>
      </div>

      {/* Table */}
      <div className="flex min-w-0 flex-col gap-3">
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full border-collapse sm:min-w-[28rem] text-start">
            <caption className="sr-only">{copy.chartTitle}</caption>
            <thead>
              <tr className="bg-ink text-chalk">
                {([copy.cols.eu, copy.cols.cm, copy.cols.inch, copy.cols.us, copy.cols.uk] as const).map((h) => (
                  <th key={h} scope="col" className="px-2 py-3 text-start font-heading text-[0.65rem] font-extrabold uppercase tracking-[0.06em] sm:px-4 sm:text-xs sm:tracking-[0.12em]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const on = r.eu === matchEu;
                return (
                  <tr key={r.eu} aria-current={on || undefined} className={`border-t border-line transition-colors ${on ? "bg-lime font-bold text-ink" : "odd:bg-chalk/50"}`}>
                    <th scope="row" className="tech px-2 py-2.5 text-start text-lg sm:px-4 sm:py-3 sm:text-xl">
                      {r.eu}
                    </th>
                    <td className="tech px-2 py-2.5 text-base sm:px-4 sm:py-3 sm:text-lg">{r.cm.toFixed(1)}</td>
                    <td className="tech px-2 py-2.5 text-base sm:px-4 sm:py-3 sm:text-lg">{(r.cm / 2.54).toFixed(1)}</td>
                    <td className="tech px-2 py-2.5 text-base sm:px-4 sm:py-3 sm:text-lg">{r.us}</td>
                    <td className="tech px-2 py-2.5 text-base sm:px-4 sm:py-3 sm:text-lg">{r.uk}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">{copy.chartNote}</p>
      </div>
    </div>
  );
}
