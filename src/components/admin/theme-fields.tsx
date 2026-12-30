"use client";

import { useState } from "react";
import { textOn, themeKeys, type Theme } from "@/lib/theme-shared";

type Props = { saved: Theme; labels: Record<keyof Theme, string>; presets: { name: string; theme: Theme }[]; sample: string };

type Hsl = [number, number, number];

function toHsl(hex: string): Hsl {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b), l = max - d / 2;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round(h * 60), d ? Math.round((d / (1 - Math.abs(2 * l - 1))) * 100) : 0, Math.round(l * 100)];
}

function toHex([h, s, l]: Hsl) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  return "#" + [0, 8, 4].map((n) => {
    const k = (n + h / 30) % 12;
    return Math.round((l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, "0");
  }).join("");
}

const SWATCHES = ["#1f5efb", "#7cc4f0", "#0f7a5a", "#b5e206", "#f5d23a", "#fc6f1f", "#c81e1e", "#f2a6c0", "#6c3fb5", "#080a0d", "#eae9e2", "#ffffff"];

const RANGE_CSS = `.tc-range{appearance:none;width:100%;height:1.25rem;border-radius:999px;border:1px solid var(--line);touch-action:pan-y}
.tc-range::-webkit-slider-thumb{appearance:none;width:1.75rem;height:1.75rem;border-radius:999px;background:transparent;border:4px solid #fff;box-shadow:0 0 0 2px var(--ink)}
.tc-range::-moz-range-thumb{width:1.25rem;height:1.25rem;border-radius:999px;background:transparent;border:4px solid #fff;box-shadow:0 0 0 2px var(--ink)}`;

/** Editor in the store's own style, instead of the phone's colour dialog. */
function ColorEditor({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  const [own, setOwn] = useState({ hex: value, hsl: toHsl(value) });
  const [typed, setTyped] = useState<string | null>(null);
  // Keep the sliders' own hue while dragging; re-read it when the colour changes elsewhere (presets).
  const [h, s, l] = own.hex === value ? own.hsl : toHsl(value);
  const set = (hex: string, hsl = toHsl(hex)) => {
    setOwn({ hex, hsl });
    onChange(hex);
  };
  const sliders = [
    { name: "H", v: h, max: 360, bg: "#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00" },
    { name: "S", v: s, max: 100, bg: `${toHex([h, 0, l])},${toHex([h, 100, l])}` },
    { name: "L", v: l, max: 100, bg: `#000,${toHex([h, s, 50])},#fff` },
  ];
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-4 rounded-2xl border-2 border-foreground bg-surface p-4">
      <style>{RANGE_CSS}</style>
      <div className="flex items-center justify-between gap-3">
        <p className="font-heading font-extrabold">{label}</p>
        <input dir="ltr" aria-label="HEX" autoCapitalize="off" autoComplete="off" spellCheck={false} maxLength={7}
          value={typed ?? value.toUpperCase()}
          onChange={(e) => {
            setTyped(e.target.value);
            const v = e.target.value.trim().replace(/^#?/, "#").toLowerCase();
            if (/^#[0-9a-f]{6}$/.test(v)) set(v);
          }}
          onBlur={() => setTyped(null)}
          className="field tech mt-0! w-32 uppercase tracking-widest" />
      </div>
      <div dir="ltr" className="flex flex-col gap-4">
        {sliders.map((x, i) => (
          <input key={x.name} type="range" min={0} max={x.max} value={x.v} aria-label={`${label} ${x.name}`} className="tc-range"
            style={{ background: `linear-gradient(to right,${x.bg})` }}
            onChange={(e) => {
              const next: Hsl = [h, s, l];
              next[i] = Number(e.target.value);
              setTyped(null);
              set(toHex(next), next);
            }} />
        ))}
      </div>
      <div className="grid grid-cols-6 gap-2">
        {SWATCHES.map((c) => (
          <button key={c} type="button" aria-label={c} aria-pressed={c === value} onClick={() => { setTyped(null); set(c); }}
            style={{ background: c }}
            className="size-10 justify-self-center rounded-full border border-black/20 aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2" />
        ))}
      </div>
    </div>
  );
}

export function ThemeFields({ saved, labels, presets, sample }: Props) {
  const [theme, setTheme] = useState(saved);
  const [open, setOpen] = useState<keyof Theme | null>(null);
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
          <button key={k} type="button" aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)}
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface text-start aria-expanded:border-2 aria-expanded:border-foreground">
            <input type="hidden" name={k} value={theme[k]} />
            <span aria-hidden className="h-14 w-full border-b border-line" style={{ background: theme[k] }} />
            <span className="flex flex-col p-2">
              <span className="text-sm font-semibold">{labels[k]}</span>
              <span dir="ltr" className="tech text-xs uppercase text-muted">{theme[k]}</span>
            </span>
          </button>
        ))}
      </div>

      {open && <ColorEditor key={open} label={labels[open]} value={theme[open]} onChange={(hex) => setTheme((t) => ({ ...t, [open]: hex }))} />}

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
