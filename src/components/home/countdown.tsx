"use client";

import { useEffect, useState } from "react";

type Labels = { days: string; hours: string; min: string; sec: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Live countdown to a real end date (an event's `ends_at`). It renders dashes until the browser has mounted,
 * so the server and the first client render match, and it disappears once the time is up.
 */
export function Countdown({ endsAt, labels }: { endsAt: string; labels: Labels }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(endsAt).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  if (left === 0) return null;
  const s = left === null ? null : Math.floor(left / 1000);
  const parts = [
    { key: "d", label: labels.days, value: s === null ? "--" : pad(Math.floor(s / 86400)) },
    { key: "h", label: labels.hours, value: s === null ? "--" : pad(Math.floor((s % 86400) / 3600)) },
    { key: "m", label: labels.min, value: s === null ? "--" : pad(Math.floor((s % 3600) / 60)) },
    { key: "s", label: labels.sec, value: s === null ? "--" : pad(s % 60) },
  ];

  return (
    <div role="timer" aria-live="off" className="flex gap-2 sm:gap-3" dir="ltr">
      {parts.map((p) => (
        <div key={p.key} className="flex min-w-16 flex-col items-center border border-white/25 bg-black/30 px-3 py-2 sm:min-w-20 sm:py-3">
          <span className="tech text-3xl leading-none text-orange sm:text-4xl">{p.value}</span>
          <span className="mt-1 font-heading text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-frame-muted">{p.label}</span>
        </div>
      ))}
    </div>
  );
}
