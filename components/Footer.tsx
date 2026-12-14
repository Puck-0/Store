"use client";
import Link from "next/link";import {T} from "@/lib/i18n";import {SITE} from "@/lib/config";import Contacts from "./Contacts";import {Frieze,Khatam,Orn} from "./Zellij";
const nav=["projects","services","about","testimonials","contact","privacy"].filter(k=>k!=="testimonials"||SITE.showTestimonials);
// Closing footer: a quiet titanium glow instead of a dense tile field, the name set once at a calm size, a clear call to action,
// then description / navigation / contact in three even columns, and the zellij frieze as the single decorative edge at the very bottom.
export default function Footer(){return <footer className="relative isolate mt-8 overflow-hidden text-sm text-muted">
<div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(141,170,198,.10),transparent_70%)]"/>
<Orn/>
<div className="mx-auto max-w-[1280px] px-5 pb-14 pt-16 md:pt-[clamp(48px,7vw,96px)] md:px-10">
<div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
<div className="min-w-0">
<p className="eyebrow mb-6 flex items-center gap-3"><Khatam className="h-4 w-4 text-ti"/><T k="meta1"/></p>
<p dir="ltr" className="display text-[clamp(44px,7.4vw,112px)] text-warm">AbdElSalame <i className="text-ti">Selimane</i></p></div>
<Link href="/contact" className="btn shrink-0 self-start md:self-end"><T k="start"/></Link></div>
<div className="mt-14 grid gap-14 border-t border-ti/10 pt-12 md:mt-[clamp(40px,6vw,72px)] md:gap-10 md:pt-10 md:grid-cols-[5fr_3fr_4fr] md:gap-10">
<p className="max-w-[34ch] text-[15px] leading-relaxed"><T k="fdesc"/></p>
<div><p className="eyebrow mb-5"><T k="fn"/></p>
<ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">{nav.map(k=><li key={k}><Link href={"/"+k} className="inline-block transition duration-300 hover:translate-x-1 hover:text-ti"><T k={k}/></Link></li>)}</ul></div>
<div><p className="eyebrow mb-3"><T k="fc"/></p>
<ul className="border-t border-ti/10"><Contacts row="flex min-h-12 items-center justify-between gap-4 border-b border-ti/10"/></ul></div></div>
<div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-xs"><p>© 2026 AbdElSalame Selimane</p><p className="eyebrow !text-[10px]"><T k="sig"/></p></div></div>
<Frieze full/></footer>}
