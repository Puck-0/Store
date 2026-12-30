"use client";

import { useState } from "react";
import { useT } from "@/i18n/client";
import type { Spec } from "@/lib/types";

const MAX = 12;

/** Label/value rows for "Details & materials". Only filled rows are saved and shown to shoppers. */
export function SpecsEditor({ initial }: { initial: Spec[] }) {
  const { a } = useT();
  const [rows, setRows] = useState<Spec[]>(initial.length ? initial : [{ label: "", value: "" }]);
  const set = (i: number, key: keyof Spec, value: string) => setRows((r) => r.map((row, n) => (n === i ? { ...row, [key]: value } : row)));

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="font-heading text-sm font-extrabold uppercase tracking-wide">{a.specsTitle}</legend>
      <p className="text-sm text-muted">{a.specsHelp}</p>
      {rows.map((row, i) => (
        <div key={i} className="grid grid-cols-[1fr_1.5fr_auto] items-end gap-2">
          <label className="text-sm">
            <span className="sr-only">{a.specLabel}</span>
            <input name={`spec_label_${i}`} value={row.label} onChange={(e) => set(i, "label", e.target.value)} maxLength={40} placeholder={a.specLabel} dir="auto" className="field mt-0" />
          </label>
          <label className="text-sm">
            <span className="sr-only">{a.specValue}</span>
            <input name={`spec_value_${i}`} value={row.value} onChange={(e) => set(i, "value", e.target.value)} maxLength={120} placeholder={a.specValue} dir="auto" className="field mt-0" />
          </label>
          <button type="button" aria-label={a.remove} onClick={() => setRows((r) => (r.length > 1 ? r.filter((_, n) => n !== i) : [{ label: "", value: "" }]))} className="btn-danger min-h-11">
            ×
          </button>
        </div>
      ))}
      {rows.length < MAX && (
        <button type="button" onClick={() => setRows((r) => [...r, { label: "", value: "" }])} className="btn-outline min-h-11! self-start px-4!">
          + {a.addSpec}
        </button>
      )}
    </fieldset>
  );
}
