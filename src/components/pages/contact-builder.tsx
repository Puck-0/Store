"use client";

import { useState } from "react";
import type { ContactCopy } from "@/i18n/page-copy";
import { BriefcaseIcon, CardIcon, ChatIcon, GlobeIcon, MailIcon, PanelIcon, PhoneIcon, RedoIcon, SiteIcon, StoreIcon } from "@/components/contact-icons";

/** Phones open the native mail app (mailto:); on a computer a mailto: usually does nothing, so open Gmail's compose window instead. */
const isTouchDevice = () => typeof window !== "undefined" && (window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
const gmailUrl = (to: string, subject: string, body: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(message)}`;
  /** On a computer: compose in Gmail (new tab) with the message already written. On a phone: let mailto: open the mail app. */
  const openMail = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice()) return;
    e.preventDefault();
    window.open(gmailUrl(email, copy.subject, message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative lg:-rotate-1">
      {/* Stamp */}
      <span aria-hidden className="display absolute -top-5 end-3 z-10 rotate-6 border-4 border-orange bg-surface px-3 py-1 text-xl text-orange sm:end-8 sm:text-3xl">
        {copy.stamp}
      </span>

      <div className="border-2 border-ink bg-surface text-ink shadow-[0.6rem_0.6rem_0_0_var(--lime)]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-ink py-3 ps-5 pe-36 text-chalk sm:ps-8 sm:pe-60">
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
            
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t-2 border-ink p-4 sm:gap-4 sm:p-6">
          {[
            { href: mailtoHref, label: "Email", text: email, icon: <MailIcon size={22} />, ext: false, tone: "bg-blue text-white" },
            { href: `https://wa.me/${whatsapp}`, label: "WhatsApp", text: whatsappDisplay, icon: <ChatIcon size={22} />, ext: true, tone: "bg-lime text-ink" },
            { href: portfolio, label: "Portfolio", text: portfolio.replace(/^https?:\/\//, "").replace(/\/$/, ""), icon: <SiteIcon size={22} />, ext: true, tone: "bg-orange text-ink" },
          ].map((l) => (
            <a key={l.label} href={l.href} {...(l.ext ? ext : {})} {...(l.label === "Email" ? { onClick: openMail } : {})} dir="ltr" aria-label={`${l.label}: ${l.text}`} className={`group flex min-h-16 items-center justify-center gap-2.5 border-2 border-ink p-2.5 shadow-[0.2rem_0.2rem_0_0_var(--ink)] sm:justify-start sm:shadow-[0.25rem_0.25rem_0_0_var(--ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[0.4rem_0.4rem_0_0_var(--ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${l.tone}`}>
              <span className="grid size-10 shrink-0 place-items-center bg-ink text-lime transition-colors group-hover:bg-white group-hover:text-ink">{l.icon}</span>
              <span className="hidden min-w-0 flex-col gap-0.5 sm:flex">
                <span className="font-heading text-[0.65rem] font-extrabold uppercase tracking-widest opacity-80">{l.label}</span>
                <span className={`font-heading text-[0.78rem] font-extrabold leading-tight${l.text.includes("@") ? "" : " whitespace-nowrap"}`}>{l.text.split(/(?=@)/).map((t, i) => <span key={i} className="inline-block">{t}</span>)}</span>
              </span>
            </a>
          ))}
        </div>


        <fieldset className="flex flex-col gap-3 border-t-2 border-ink p-5 sm:p-8">
          <legend className={`${label} mb-3`}>{copy.service}: {copy.kindsLabel}</legend>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {copy.kinds.map((k) => {
              const on = kind === k.id;
              const Icon = k.id === "store" ? StoreIcon : k.id === "site" ? BriefcaseIcon : RedoIcon;
              const tone = k.id === "store" ? "bg-blue text-white" : k.id === "site" ? "bg-lime text-ink" : "bg-orange text-ink";
              return (
                <button key={k.id} type="button" aria-pressed={on} onClick={() => change(() => setKind(k.id))} className={`group relative flex min-h-28 min-w-0 flex-col items-start justify-between gap-2 border-2 border-ink p-2 text-start sm:gap-3 sm:p-3 transition-[transform,box-shadow,background-color,color] duration-200 active:scale-95 ${on ? `pick-on -translate-y-0.5 shadow-[0.3rem_0.3rem_0_0_var(--ink)] ${tone}` : "bg-surface shadow-[0.25rem_0.25rem_0_0_var(--ink)] hover:-translate-y-0.5 hover:bg-chalk"}`}>
                  <span className="flex w-full items-start justify-between">
                    <span className={`grid size-9 place-items-center border-2 border-ink bg-ink text-lime sm:size-11 ${on ? "pick-icon" : ""}`}>
                      <Icon size={20} />
                    </span>
                    <span aria-hidden className={`grid size-5 place-items-center border-2 text-[0.65rem] font-extrabold transition-colors sm:size-6 sm:text-xs ${on ? "pick-check border-ink bg-ink text-white" : "border-ink/30 text-transparent"}`}>✓</span>
                  </span>
                  <span className="font-heading text-[0.8rem] font-extrabold leading-tight sm:text-base">{k.label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t-2 border-ink p-5 sm:p-8">
          <legend className={`${label} mb-3`}>{copy.extrasLabel}</legend>
          <div className="grid grid-cols-2 gap-x-2 gap-y-2">
            {copy.extras.map((x, i) => {
              const XIcon = [GlobeIcon, CardIcon, PanelIcon, PhoneIcon][i] ?? GlobeIcon;
              const on = extras.includes(x);
              return (
                <button key={x} type="button" aria-pressed={on} onClick={() => change(() => setExtras(on ? extras.filter((e) => e !== x) : [...extras, x]))} className={`group flex min-h-11 min-w-0 items-center gap-2 border-2 px-2 text-start text-[0.8rem] font-semibold leading-tight sm:gap-3 sm:text-sm transition-[background-color,border-color,transform] duration-200 active:scale-[0.97] ${on ? "pick-on border-ink bg-lime/30" : "border-transparent hover:bg-chalk"}`}>
                  <span aria-hidden className={`grid size-6 shrink-0 place-items-center border-2 border-ink text-sm font-extrabold transition-colors ${on ? "pick-check bg-blue text-white" : "bg-surface text-transparent"}`}>✓</span>
                  <span aria-hidden className={`shrink-0 transition-colors ${on ? "pick-icon text-blue" : "text-muted"}`}><XIcon size={18} /></span>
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
            <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} {...ext} className="inline-flex min-h-14 items-center gap-3 border-2 border-ink bg-lime px-6 font-heading text-sm font-extrabold uppercase tracking-wider text-ink shadow-[0.3rem_0.3rem_0_0_var(--ink)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0.45rem_0.45rem_0_0_var(--ink)] active:translate-y-0.5 active:shadow-none"><ChatIcon size={22} />{copy.wa}</a>
            <a href={mailtoHref} onClick={openMail} className="inline-flex min-h-14 items-center gap-3 border-2 border-ink bg-blue px-6 font-heading text-sm font-extrabold uppercase tracking-wider text-white shadow-[0.3rem_0.3rem_0_0_var(--ink)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0.45rem_0.45rem_0_0_var(--ink)] active:translate-y-0.5 active:shadow-none"><MailIcon size={22} />{copy.mail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
