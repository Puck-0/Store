"use client";
import Link from "next/link";import {usePathname} from "next/navigation";import {useEffect,useState} from "react";
import {motion} from "motion/react";import {T,useL,L} from "@/lib/i18n";import {SITE} from "@/lib/config";import Signature from "./Signature";import {EASE} from "@/lib/motion";
const links=["home","projects","services","about","testimonials","contact"].filter(k=>k!=="testimonials"||SITE.showTestimonials);const href=(k:string)=>k==="home"?"/":"/"+k;
export default function Nav(){const p=usePathname(),{l,set}=useL();const[o,setO]=useState(false),[s,setS]=useState(false);
useEffect(()=>{const f=()=>setS(scrollY>20);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
useEffect(()=>setO(false),[p]);useEffect(()=>{const h=document.documentElement;h.style.overflow=o?"hidden":"";return()=>{h.style.overflow=""}},[o]);
return <><header className={`sticky top-0 z-40 border-b transition duration-500 ease-lux ${s?"border-steel bg-void/85 backdrop-blur-md":"border-transparent"}`}>
<nav aria-label="Main" className="mx-auto flex h-[68px] max-w-[1280px] items-center gap-3 px-5 sm:gap-8 md:px-10">
<Link href="/" aria-label="AbdElSalame Selimane" className="me-auto flex items-center gap-3">
<svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#B9C3CF" strokeWidth="2"><path d="M3 29 14 3l4 9M8 20h8"/><path d="M29 8c-3-4-12-3-12 3 0 7 12 3 12 10 0 6-9 7-13 2"/></svg>
<span dir="ltr" className="display whitespace-nowrap text-[17px] sm:text-[21px]"><Signature/></span></Link>
<div className="hidden gap-7 text-sm text-muted lg:flex">{links.map(k=><Link key={k} href={href(k)} className={`relative py-1 transition duration-300 hover:text-warm ${(href(k)==="/"?p==="/":p.startsWith(href(k)))?"text-warm":""}`}><T k={k}/>{(href(k)==="/"?p==="/":p.startsWith(href(k)))&&<motion.span layoutId="nav-ul" transition={{duration:.4,ease:EASE}} className="absolute inset-x-0 -bottom-0.5 h-px bg-ti"/>}</Link>)}</div>
<div role="group" aria-label="Language" className="flex text-xs">{(["en","fr","ar"] as L[]).map(x=><button key={x} aria-pressed={l===x} onClick={()=>set(x)} className={`min-h-11 min-w-9 px-2 uppercase transition ${l===x?"text-ti":"text-muted hover:text-warm"}`}>{x}</button>)}</div>
<Link href="/contact" className="btn hidden lg:inline-flex"><T k="start"/></Link>
<button aria-label="Menu" className="h-11 w-11 border border-steel text-base lg:hidden" aria-expanded={o} onClick={()=>setO(!o)}>{o?"×":"≡"}</button></nav></header>
{o&&<div className="fixed inset-0 top-[68px] z-30 flex flex-col justify-center gap-4 overflow-y-auto bg-void px-8 lg:hidden">{links.map(k=><Link key={k} href={href(k)} className="display text-5xl"><T k={k}/></Link>)}<Link href="/contact" className="btn mt-6 self-start"><T k="start"/></Link></div>}</>}
