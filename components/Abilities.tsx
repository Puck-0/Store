"use client";
import Link from "next/link";import {useEffect,useState} from "react";
import {T} from "@/lib/i18n";import {P,K} from "@/lib/data";import {Ico,capStyle,CAP_ORDER} from "./Caps";import RelStrip from "./RelStrip";
// "What I can do". Default view: an endless strip of icons you can swipe, drifting slowly to the left. Tap one to read a plain explanation under the strip.
// The arrow in the corner switches to a tidy grid with every ability at once; there a tap opens the explanation in place.
function Body({id}:{id:string}){const seen=P.filter(p=>p.caps.includes(id));
return <><p className="text-warm/90"><T k={"capx_"+id}/></p>
{seen.length>0&&<p className="ab-in"><span className="eyebrow !text-[10px]"><T k="abin"/></span>{seen.map(p=><Link key={p.slug} href={`/projects/${p.slug}`}><T k={K(p)+"_name"}/> <span aria-hidden>→</span></Link>)}</p>}</>}
export default function Abilities(){const[open,setOpen]=useState<string|null>(null),[all,setAll]=useState(false);
useEffect(()=>{if(!all||!open)return;const id=setTimeout(()=>document.getElementById("ab-"+open)?.scrollIntoView({block:"nearest",behavior:"smooth"}),60);return()=>clearTimeout(id)},[open,all]);
const toggle=(id:string)=>setOpen(o=>o===id?null:id);
const more=<button type="button" aria-expanded={all} onClick={()=>setAll(!all)} className="ab-more"><T k={all?"abless":"abshow"}/><svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={all?"rot":""}><path d="M7 17 17 7M8 7h9v9"/></svg></button>;
return <>
<div className="mb-8 flex justify-end">{more}</div>
{!all?<>
<RelStrip cls="ab-wrap" label="What I can do"><div className="rel-strip">{[0,1,2].map(h=><div key={h} className="ab-set" aria-hidden={h!==1?true:undefined}>{CAP_ORDER.map(id=>{const sel=open===id;
return <div key={id} style={capStyle(id)} className={"ab ab-s"+(sel?" sel":"")}><button type="button" aria-pressed={sel} onClick={()=>toggle(id)}><span className="ab-ico"><Ico id={id} size={26}/></span><span className="ab-name"><T k={"cap_"+id}/></span></button></div>})}</div>)}</div></RelStrip>
{open?<div key={open} style={capStyle(open)} className="ab open ab-panel" role="region" aria-live="polite"><div className="ab-head"><span className="ab-ico"><Ico id={open} size={30}/></span><span className="ab-name display text-2xl"><T k={"cap_"+open}/></span><button type="button" aria-label="Close" onClick={()=>setOpen(null)} className="ab-close">×</button></div><div className="ab-body"><Body id={open}/></div></div>
:<p className="mt-6 text-sm text-muted"><T k="abt"/></p>}</>
:<><ul className="ab-grid">{CAP_ORDER.map(id=>{const on=open===id;
return <li key={id} id={"ab-"+id} style={capStyle(id)} className={"ab"+(on?" open":"")}>
<button type="button" aria-expanded={on} aria-controls={"abp-"+id} onClick={()=>toggle(id)}>
<span className="ab-ico"><Ico id={id} size={on?30:26}/></span>
<span className={on?"ab-name display text-2xl":"ab-name"}><T k={"cap_"+id}/></span>
<span aria-hidden className="ab-x">{on?"×":"+"}</span></button>
{on&&<div id={"abp-"+id} className="ab-body"><Body id={id}/></div>}
</li>})}</ul><p className="mt-6 text-sm text-muted"><T k="abt"/></p></>}</>}
