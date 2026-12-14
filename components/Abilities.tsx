"use client";
import Link from "next/link";import {useEffect,useState} from "react";
import {T} from "@/lib/i18n";import {P,K} from "@/lib/data";import {Ico,capStyle,CAP_ORDER} from "./Caps";
// "What I can do": every ability as a simple icon. Touch or hover makes it grow; a tap opens a plain-words explanation and shows which projects have it.
export default function Abilities(){const[open,setOpen]=useState<string|null>(null);
useEffect(()=>{if(!open)return;const id=setTimeout(()=>document.getElementById("ab-"+open)?.scrollIntoView({block:"nearest",behavior:"smooth"}),60);return()=>clearTimeout(id)},[open]);
return <><ul className="ab-grid">{CAP_ORDER.map(id=>{const on=open===id,seen=P.filter(p=>p.caps.includes(id));
return <li key={id} id={"ab-"+id} style={capStyle(id)} className={"ab"+(on?" open":"")}>
<button type="button" aria-expanded={on} aria-controls={"abp-"+id} onClick={()=>setOpen(on?null:id)}>
<span className="ab-ico"><Ico id={id} size={on?30:26}/></span>
<span className={on?"ab-name display text-2xl":"ab-name"}><T k={"cap_"+id}/></span>
<span aria-hidden className="ab-x">{on?"×":"+"}</span></button>
{on&&<div id={"abp-"+id} className="ab-body"><p className="text-warm/90"><T k={"capx_"+id}/></p>
{seen.length>0&&<p className="ab-in"><span className="eyebrow !text-[10px]"><T k="abin"/></span>{seen.map(p=><Link key={p.slug} href={`/projects/${p.slug}`}><T k={K(p)+"_name"}/> <span aria-hidden>→</span></Link>)}</p>}</div>}
</li>})}</ul><p className="mt-6 text-sm text-muted"><T k="abt"/></p></>}
