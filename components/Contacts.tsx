"use client";
import {useEffect,useState} from "react";
import {CONTACTS,SITE} from "@/lib/config";import {T,useTx} from "@/lib/i18n";
// Email: phones open their mail app (mailto). On a computer mailto often does nothing (no mail app set up),
// so there it opens Gmail's compose page in a new tab, addressed to SITE.email, with a ready subject and first line.
const q=encodeURIComponent;
export default function Contacts({row="flex min-h-11 items-center justify-between gap-4"}:{row?:string}){
const t=useTx(),[desk,setDesk]=useState(false);
useEffect(()=>{setDesk(matchMedia("(hover:hover) and (pointer:fine)").matches&&!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))},[]);
const mail=(u:string)=>{const s=q(t("mailsub")),b=q(t("mailbody"));
 return desk?`https://mail.google.com/mail/?view=cm&fs=1&to=${q(SITE.email)}&su=${s}&body=${b}`:`${u}?subject=${s}&body=${b}`};
return <>{CONTACTS.map(([n,raw])=>{const u=raw&&raw.startsWith("mailto:")?mail(raw):raw;
return <li key={n} className={row}>{u?<a href={u} target={u.startsWith("http")?"_blank":undefined} rel="noopener noreferrer" className="flex w-full items-center justify-between gap-4 text-warm transition hover:text-ti"><span>{n}</span><span className="arrow" aria-hidden>→</span></a>:<><span>{n}</span><span className="text-xs opacity-60"><T k="soon"/></span></>}</li>})}</>}
