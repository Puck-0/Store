"use client";
import {useEffect,useState} from "react";import {T,useTx} from "@/lib/i18n";import Link from "next/link";import Contacts from "@/components/Contacts";import {SITE} from "@/lib/config";
export default function Contact(){const t=useTx(),[e,setE]=useState<Record<string,boolean>>({}),[st,setSt]=useState<"idle"|"sending"|"sent"|"failed"|"preview">("idle");
const live=!!SITE.web3formsKey;
// Digital Bloom hands over the chosen service once; apply it to the existing project-type select.
useEffect(()=>{try{const v=sessionStorage.getItem("bloom:svc"),el=document.getElementById("pt") as HTMLSelectElement|null;if(v&&el){el.selectedIndex=Math.max(0,Math.min(el.options.length-1,Number(v)-1));sessionStorage.removeItem("bloom:svc")}}catch{}},[]);
async function send(form:HTMLFormElement,d:FormData){if(!live){setSt("preview");return}
setSt("sending");d.append("access_key",SITE.web3formsKey);d.append("subject","New project enquiry");
try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{Accept:"application/json"},body:d});const j=await r.json();if(!r.ok||!j.success)throw new Error();form.reset();setSt("sent")}catch{setSt("failed")}}
const c=(x:string)=>"w-full border bg-graphite/80 px-4 py-3 outline-none transition duration-300 focus:border-ti focus:bg-elev "+(e[x]?"border-red-300/60":"border-steel");
const L=(k:string,id:string)=><label htmlFor={id} className="mb-1.5 block text-sm text-muted">{t(k)}</label>;
const Er=(k:string)=>e[k]&&<p className="mt-1 text-sm text-red-300" role="alert">{t("need")}</p>;
return <div className="mx-auto grid max-w-[1280px] gap-16 px-5 pb-32 pt-20 md:px-10 lg:grid-cols-[5fr_6fr]"><div><h1 className="display text-[clamp(48px,8vw,124px)]"><T k="ct"/></h1>
<ul className="mt-14 space-y-1 text-muted"><Contacts row="flex min-h-12 items-center justify-between gap-4 border-t border-ti/10"/></ul></div>
<form noValidate className="surface grid gap-5 self-start p-6 md:p-10" onSubmit={ev=>{ev.preventDefault();if(st==="sending")return;const form=ev.currentTarget,d=new FormData(form),r:Record<string,boolean>={};["name","email","msg"].forEach(k=>{r[k]=!String(d.get(k)||"").trim()});if(!r.email&&!/^\S+@\S+\.\S+$/.test(String(d.get("email"))))r.email=true;setE(r);if(Object.values(r).some(Boolean)){setSt("idle");return}send(form,d)}}>
<input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
{!live&&<p className="border border-dashed border-steel p-3 text-sm text-arctic"><T k="prev"/></p>}{Object.values(e).some(Boolean)&&<p role="alert" className="border border-red-300/40 p-3 text-sm text-red-300"><T k="errt"/></p>}
<div>{L("name","name")}<input id="name" name="name" dir="auto" autoComplete="name" aria-invalid={!!e.name} className={c("name")}/>{Er("name")}</div>
<div>{L("email","email")}<input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!e.email} className={c("email")}/>{Er("email")}</div>
<div>{L("phone","phone")}<input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" className={c("phone")}/></div>
<div className="grid gap-5 sm:grid-cols-2"><div>{L("pc","pc")}<select id="pc" name="pc" className={c("pc")}><option>Email</option><option>WhatsApp</option><option>Phone</option></select></div>
<div>{L("pt","pt")}<select id="pt" name="pt" className={c("pt")}>{[1,2,3,4,5,6,7].map(i=><option key={i}>{t("s"+i)}</option>)}</select></div>
<div className="sm:col-span-2">{L("tl","tl")}<select id="tl" name="tl" className={c("tl")}><option>{t("t1")}</option><option>{t("t2")}</option><option>{t("t3")}</option></select></div></div>
<div>{L("msg","msg")}<textarea id="msg" name="msg" dir="auto" rows={5} aria-invalid={!!e.msg} className={c("msg")}/>{Er("msg")}</div>
<div>{L("ex","ex")}<textarea id="ex" name="ex" dir="auto" rows={3} className={c("ex")}/></div>
<p className="text-xs text-muted"><T k="privnote"/> <Link href="/privacy" className="text-ti underline"><T k="privacy"/></Link></p>
<button type="submit" disabled={st==="sending"} className="btn self-start">{t(st==="sending"?"sending":live?"sendlive":"send")}</button>
<div role="status" aria-live="polite">{(st==="sent"||st==="preview"||st==="failed")&&<p className={`border p-3 text-sm ${st==="failed"?"border-red-300/40 text-red-300":"border-arctic/40 text-arctic"}`}>{t(st==="sent"?"sent":st==="failed"?"failed":"okt")}</p>}</div></form></div>}
