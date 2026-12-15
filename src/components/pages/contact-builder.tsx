"use client";

import { useState } from "react";
import type { ContactCopy } from "@/i18n/page-copy";

/** Drafts the message from a few choices; the visitor can edit it, then sends it by WhatsApp or e-mail (no backend). */
export function ContactBuilder({ copy, email, whatsapp }: { copy: ContactCopy["b"]; email: string; whatsapp: string }) {
  const [kind, setKind] = useState(copy.kinds[0].id);
  const [extras, setExtras] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [edited, setEdited] = useState<string | null>(null);

  const base = copy.kinds.find((k) => k.id === kind)?.msg ?? "";
  const draft = [copy.greet, base, extras.length ? `${copy.extrasIntro} ${extras.join(", ")}.` : "", name.trim() ? `${copy.signoff} ${name.trim()}` : ""].filter(Boolean).join(" ");
  const message = edited ?? draft;
  const pick = (fn: () => void) => {
    fn();
    setEdited(null);
  };
  const chip = "chip cursor-pointer select-none";

  return (
    <div className="flex flex-col gap-6 border-2 border-ink bg-surface p-5 shadow-[0.5rem_0.5rem_0_0_var(--blue)] sm:p-8">
      <h2 className="font-heading text-2xl font-extrabold">{copy.title}</h2>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-heading text-sm font-extrabold">{copy.kindsLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {copy.kinds.map((k) => (
            <button key={k.id} type="button" aria-pressed={kind === k.id} aria-current={kind === k.id} onClick={() => pick(() => setKind(k.id))} className={chip}>
              {k.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-heading text-sm font-extrabold">{copy.extrasLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {copy.extras.map((x) => {
            const on = extras.includes(x);
            return (
              <button key={x} type="button" aria-pressed={on} aria-current={on} onClick={() => pick(() => setExtras(on ? extras.filter((e) => e !== x) : [...extras, x]))} className={chip}>
                {on && <span aria-hidden>✓</span>}
                {x}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="block font-heading text-sm font-extrabold">
        {copy.nameLabel}
        <input value={name} onChange={(e) => pick(() => setName(e.target.value))} placeholder={copy.namePh} autoComplete="name" className="field font-sans font-normal" />
      </label>

      <label className="block font-heading text-sm font-extrabold">
        {copy.msgLabel}
        <textarea value={message} onChange={(e) => setEdited(e.target.value)} rows={5} className="field resize-y font-sans font-normal leading-relaxed" />
      </label>

      <div className="flex flex-wrap gap-3">
        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn-primary">
          {copy.wa}
        </a>
        <a href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(message)}`} className="btn-outline">
          {copy.mail}
        </a>
      </div>
    </div>
  );
}
