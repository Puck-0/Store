"use client";

import { useState } from "react";
import type { ContactCopy } from "@/i18n/page-copy";
import { ChatIcon, MailIcon, SiteIcon } from "@/components/contact-icons";

type Props = { copy: ContactCopy["b"]; email: string; whatsapp: string; whatsappDisplay: string; portfolio: string; name: string; bars: number[] };

/** The contact form as a shipping label stuck on a shoe box. Choices draft the message; it is sent by WhatsApp or e-mail (no backend). */
export function ContactBuilder({ copy, email, whatsapp, whatsappDisplay, portfolio, name: toName, bars }: Props) {
  const [kind, setKind] = useState(copy.kinds[0].id);
  const [extras, setExtras] = useState<string[]>([]);
  const [from, setFrom] = useState("");
  const [edited, setEdited] = useState<string | null>(null);

  const base = copy.kinds.find((k) => k.id === kind)?.msg ?? "";
  const draft = [copy.greet, base, extras.length ? `${copy.extrasIntro} ${extras.join(", ")}.` : "", from.trim() ? `${copy.signoff} ${from.trim()}` : ""].filter(Boolean).join(" ");
  const message = edited ?? draft;
  const change = (fn: () => void) => {
    fn();
    setEdited(null);
  };
  const label = "font-heading text-xs font-extrabold text-muted";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <div className="relative mt-10 sm:mt-14 lg:-rotate-1">
      {/* Stamp */}
      <span aria-hidden className="display absolute bottom-full end-3 z-10 mb-1 rotate-3 border-4 border-orange bg-surface px-3 py-1 text-xl text-orange sm:end-8 sm:text-3xl">
        {copy.stamp}
      </span>

      <div className="border-2 border-ink bg-surface text-ink shadow-[0.6rem_0.6rem_0_0_var(--lime)]">
        <div className="flex items-center justify-between gap-4 bg-ink px-5 py-3 text-chalk sm:px-8">
          <span className="font-heading text-sm font-extrabold">{copy.title}</span>
          <span className="tech text-sm text-lime">{copy.route}</span>
        </div>

        <div className="grid divide-y-2 divide-ink sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0 sm:rtl:divide-x-reverse">
          <label className="flex flex-col gap-2 p-5 sm:p-8">
            <span className={label}>{copy.from}</span>
            <input value={from} onChange={(e) => change(() => setFrom(e.target.value))} placeholder={`${copy.nameLabel} (${copy.namePh})`} autoComplete="name" className="min-h-12 border-0 border-b-2 border-dashed border-ink bg-transparent font-heading text-xl font-extrabold placeholder:text-base placeholder:font-semibold placeholder:text-muted focus-visible:border-blue" />
          </label>
          <div className="flex flex-col gap-2 p-5 sm:p-8">
            <span className={label}>{copy.to}</span>
            <p className="font-heading text-xl font-extrabold">{toName}</p>
            <ul className="mt-1 flex flex-col gap-2 text-sm font-semibold">
              {[
                { href: `mailto:${email}`, text: email, icon: <MailIcon />, ext: false },
                { href: `https://wa.me/${whatsapp}`, text: `WhatsApp ${whatsappDisplay}`, icon: <ChatIcon />, ext: true },
                { href: portfolio, text: `${portfolio.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗`, icon: <SiteIcon />, ext: true },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...(l.ext ? ext : {})} dir="ltr" className="group flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center border-2 border-ink bg-ink text-lime transition-colors group-hover:bg-lime group-hover:text-ink">{l.icon}</span>
                    <span className="min-w-0 break-all border-b-2 border-ink/25 py-0.5 transition-colors group-hover:border-ink">{l.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <fieldset className="flex flex-col gap-3 border-t-2 border-ink p-5 sm:p-8">
          <legend className={`${label} mb-3`}>{copy.service}: {copy.kindsLabel}</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {copy.kinds.map((k) => {
              const on = kind === k.id;
              return (
                <button key={k.id} type="button" aria-pressed={on} onClick={() => change(() => setKind(k.id))} className={`min-h-14 border-2 border-ink px-3 py-2 text-start font-heading text-sm font-extrabold transition-colors ${on ? "bg-ink text-lime" : "hover:bg-lime"}`}>
                  {on && <span aria-hidden>■ </span>}
                  {k.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t-2 border-ink p-5 sm:p-8">
          <legend className={`${label} mb-3`}>{copy.extrasLabel}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {copy.extras.map((x) => {
              const on = extras.includes(x);
              return (
                <button key={x} type="button" aria-pressed={on} onClick={() => change(() => setExtras(on ? extras.filter((e) => e !== x) : [...extras, x]))} className="flex min-h-11 items-center gap-3 text-start text-sm font-semibold">
                  <span aria-hidden className={`grid size-6 shrink-0 place-items-center border-2 border-ink text-sm font-extrabold ${on ? "bg-lime" : "bg-surface"}`}>{on ? "✕" : ""}</span>
                  {x}
                </button>
              );
            })}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2 border-t-2 border-ink p-5 sm:p-8">
          <span className={label}>{copy.msgLabel}</span>
          <textarea value={message} onChange={(e) => setEdited(e.target.value)} rows={4} className="resize-y border-2 border-dashed border-ink bg-chalk/60 p-3 leading-relaxed focus-visible:border-blue" />
        </label>

        {/* Perforation, then the tear-off part: barcode and send buttons */}
        <div aria-hidden className="relative border-t-2 border-dashed border-ink">
          <span className="absolute -start-3 -top-3 size-6 rounded-full bg-chalk ring-2 ring-ink" />
          <span className="absolute -end-3 -top-3 size-6 rounded-full bg-chalk ring-2 ring-ink" />
        </div>
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div aria-hidden dir="ltr" className="flex h-14 items-stretch opacity-90">
            {bars.map((w, i) => (
              <span key={i} className={i % 2 === 0 ? "bg-ink" : "bg-transparent"} style={{ width: w * 2 }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} {...ext} className="btn-primary">{copy.wa}</a>
            <a href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(message)}`} className="btn-outline">{copy.mail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
