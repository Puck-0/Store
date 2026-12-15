"use client";

import { useEffect, useRef, useState } from "react";

// Colours that sneakers actually come in. Tap one, or type an exact #hex for anything else.
const PALETTE = [
  "#111111", "#ffffff", "#8a8d93", "#d9d4c7", "#c2a27a", "#7a4a2b",
  "#1c2b4a", "#405ce8", "#7cc4f0", "#1f7a43", "#6b7a3a", "#c5d94b",
  "#f5d23a", "#f07835", "#c81e1e", "#7b1e2b", "#f2a6c0", "#6c3fb5",
];
const DEFAULT = PALETTE[0];

/** Expands #abc to #aabbcc and checks the result. Null when it is not a colour. */
function normalize(input: string): string | null {
  const v = input.trim().replace(/^#?/, "#").toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(v)) return "#" + [...v.slice(1)].map((c) => c + c).join("");
  return /^#[0-9a-f]{6}$/.test(v) ? v : null;
}

/** Black or white, whichever stays readable on top of this colour. */
function inkFor(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#101114" : "#ffffff";
}

/** Our own colour picker (the browser's built-in one looks different on every phone). Submits as a normal `hex` field. */
export function ColorPicker({ name = "hex", label }: { name?: string; label: string }) {
  const [hex, setHex] = useState(DEFAULT);
  const [typed, setTyped] = useState(DEFAULT);
  const root = useRef<HTMLDivElement>(null);

  // The surrounding form resets after a successful save: go back to the default colour too.
  useEffect(() => {
    const form = root.current?.closest("form");
    const reset = () => {
      setHex(DEFAULT);
      setTyped(DEFAULT);
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);

  function pick(next: string) {
    setHex(next);
    setTyped(next);
  }

  return (
    <div ref={root} className="mt-1">
      <input type="hidden" name={name} value={hex} />
      <span className="block">{label}</span>
      <div className="mt-1 rounded-card border border-line bg-surface p-3">
        <div role="radiogroup" aria-label={label} className="grid grid-cols-6 gap-2 sm:grid-cols-9">
          {PALETTE.map((c) => {
            const on = c === hex;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={c}
                title={c}
                onClick={() => pick(c)}
                style={{ background: c, color: inkFor(c) }}
                className={`flex size-10 items-center justify-center justify-self-center rounded-full border border-black/20 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  on ? "ring-2 ring-accent ring-offset-2 ring-offset-surface" : "hover:ring-2 hover:ring-line hover:ring-offset-2 hover:ring-offset-surface"
                }`}
              >
                {on && (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-3 border-t border-line pt-3">
          <span aria-hidden className="size-11 shrink-0 rounded-card border border-black/20" style={{ background: hex }} />
          <input
            dir="ltr"
            inputMode="text"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            maxLength={7}
            value={typed}
            aria-label="HEX"
            onChange={(e) => {
              setTyped(e.target.value);
              const ok = normalize(e.target.value);
              if (ok) setHex(ok);
            }}
            onBlur={() => setTyped(hex)}
            className="field tech mt-0! w-32 uppercase tracking-widest"
          />
        </div>
      </div>
    </div>
  );
}
