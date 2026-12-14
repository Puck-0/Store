"use client";
import {T} from "@/lib/i18n";import {Reveal} from "@/components/Reveal";
export default function Testimonials(){return <div className="mx-auto max-w-[1280px] px-5 pb-32 pt-20 md:px-10"><h1 className="display text-[clamp(52px,9vw,140px)]"><T k="testimonials"/></h1>
<div className="mt-20 grid gap-8 md:grid-cols-12">{[1,2].map(i=><Reveal key={i} className={i===1?"md:col-span-8":"md:col-span-7 md:col-start-5"}><figure className="surface p-8 md:p-12"><span className="border border-ti/20 px-2 py-0.5 text-[11px] text-ti"><T k="demo"/></span><blockquote className="display mt-8 text-[clamp(26px,3.2vw,48px)]"><T k="tn"/></blockquote><figcaption className="mt-8 text-sm text-muted"><T k="cm"/></figcaption></figure></Reveal>)}</div></div>}
