"use client";

import { useEffect, useRef, useState } from "react";

type Labels = { number: string; expiry: string; cvc: string; copy: string; copied: string };

// Stripe's test card. Expiry is written MM/YY (what card fields expect) and is a future date.
const FIELDS = [
  { key: "number", value: "4242 4242 4242 4242" },
  { key: "expiry", value: "03/30" },
  { key: "cvc", value: "123" },
] as const;

type Key = (typeof FIELDS)[number]["key"];

/** Clipboard API first; falls back to a hidden textarea where it is unavailable (plain http, older browsers). */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {done ? (
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      ) : (
        <>
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15" />
        </>
      )}
    </svg>
  );
}

/** Test card shown as separate fields, each with its own copy button, like a payment form. */
export function TestCard({ labels }: { labels: Labels }) {
  const [copied, setCopied] = useState<Key | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(key: Key, value: string) {
    if (!(await copyText(value))) return;
    setCopied(key);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1800);
  }

  return (
    <div className="grid gap-4 border border-line border-t-4 border-t-accent bg-surface p-4 sm:grid-cols-2 sm:p-5">
      {FIELDS.map(({ key, value }) => {
        const done = copied === key;
        return (
          <div key={key} className={key === "number" ? "sm:col-span-2" : ""}>
            <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-muted">{labels[key]}</p>
            <div className="mt-1.5 flex items-stretch overflow-hidden rounded-card border border-line bg-background">
              {/* the value is always left-to-right, also in Arabic */}
              <span dir="ltr" className="tech flex min-h-12 min-w-0 flex-1 select-all items-center whitespace-nowrap px-3 text-base tracking-wider sm:px-4 sm:text-xl sm:tracking-widest">
                {value}
              </span>
              <button
                type="button"
                onClick={() => copy(key, value)}
                aria-label={`${labels.copy}: ${labels[key]}`}
                className={`flex min-w-24 shrink-0 items-center justify-center gap-2 px-3 font-heading sm:min-w-28 sm:px-4 text-xs font-extrabold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${
                  done ? "bg-lime text-ink" : "bg-accent text-accent-ink hover:bg-accent-hover"
                }`}
              >
                <CopyIcon done={done} />
                <span aria-live="polite">{done ? labels.copied : labels.copy}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
