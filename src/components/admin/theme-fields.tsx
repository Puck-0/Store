"use client";

import { useState } from "react";
import { textOn, themeKeys, type Theme } from "@/lib/theme-shared";

type Props = { saved: Theme; labels: Record<keyof Theme, string>; presets: { name: string; theme: Theme }[]; sample: string };

export function ThemeFields({ saved, labels, presets, sample }: Props) {
  const [theme, setTheme] = useState(saved);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p.name} type="button" onClick={() => setTheme(p.theme)} aria-pressed={themeKeys.every((k) => theme[k] === p.theme[k])} className="flex min-h-11 items-center gap-2 rounded-full border border-line px-3 text-sm font-semibold aria-pressed:border-2 aria-pressed:border-foreground">
            <span aria-hidden className="flex">
              {themeKeys.map((k) => <span key={k} className="-me-1 size-4 rounded-full border border-black/20" style={{ background: p.theme[k] }} />)}
            </span>
            <span className="ms-1">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {themeKeys.map((k) => (
          <label key={k} className="flex flex-col gap-1 text-sm">
            {labels[k]}
            <input type="color" name={k} value={theme[k]} onChange={(e) => setTheme({ ...theme, [k]: e.target.value })} className="h-12 w-full cursor-pointer rounded-lg border border-line bg-surface p-1" />
          </label>
        ))}
      </div>

      <div aria-hidden className="overflow-hidden rounded-2xl border border-line" style={{ background: theme.light, color: theme.dark }}>
        <p className="flex justify-between p-3 font-heading font-extrabold" style={{ background: theme.dark, color: theme.light }}>
          {sample}
          <span className="flex gap-2"><span style={{ color: theme.signal }}>-20%</span><span style={{ color: theme.highlight }}>42</span></span>
        </p>
        <p className="flex items-center justify-between p-3 text-sm">
          {labels.light}
          <span className="rounded-full px-4 py-2 font-bold" style={{ background: theme.accent, color: textOn(theme.accent) }}>{labels.accent}</span>
        </p>
      </div>
    </>
  );
}
