"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** A price tag that follows what is typed in the surrounding form. */
export function PriceTag({ currency, label, name, category, price, discount }: { currency: string; label: string; name: string; category: string; price: string; discount: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState({ name, category, price, discount });
  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    const read = () => {
      const d = new FormData(form);
      const s = (k: string) => String(d.get(k) ?? "");
      setV({ name: s("name"), category: s("category"), price: s("price"), discount: s("discount") });
    };
    form.addEventListener("input", read);
    return () => form.removeEventListener("input", read);
  }, []);
  const base = Number(v.price.replace(",", ".")) || 0;
  const off = Math.min(90, Math.max(0, Number(v.discount) || 0));
  return (
    <div ref={ref} aria-live="polite" className="on-frame texture-grid relative rounded-3xl bg-frame p-5 ps-12 text-frame-fg">
      <span aria-hidden className="absolute start-4 top-1/2 size-4 -translate-y-1/2 rounded-full bg-background" />
      <p className="text-xs text-frame-muted">{v.category || label}</p>
      <p className="truncate font-heading text-xl font-extrabold">{v.name || "—"}</p>
      <p className="flex flex-wrap items-baseline gap-3 pt-2">
        <span className="tech text-4xl text-lime">{(base * (1 - off / 100)).toFixed(2)}</span>
        <span className="text-sm">{currency}</span>
        {off > 0 && <><s className="text-sm text-frame-muted">{base.toFixed(2)}</s><span className="rounded-full bg-orange px-2 text-xs font-extrabold text-ink">-{off}%</span></>}
      </p>
    </div>
  );
}

/** One description at a time. All stay in the form; an invalid hidden one opens itself. */
export function LangTabs({ tabs }: { tabs: { code: string; label: string; value: string; required?: boolean }[] }) {
  const [on, setOn] = useState(tabs[0].code);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.code} type="button" aria-pressed={on === t.code} onClick={() => setOn(t.code)} className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold aria-pressed:bg-ink aria-pressed:text-chalk">
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <textarea key={t.code} name={`description_${t.code}`} aria-label={t.label} required={t.required} rows={5} dir="auto" defaultValue={t.value} onInvalid={() => flushSync(() => setOn(t.code))} className={`field ${on === t.code ? "" : "hidden"}`} />
      ))}
    </div>
  );
}
