"use client";
import {useEffect,useRef,useState} from "react";import {useTx} from "@/lib/i18n";
// Reading progress (thin vertical line on desktop, hairline under the nav on phones) and a back-to-top button.
// One passive scroll listener, throttled with requestAnimationFrame; progress is written to a CSS variable, so React does not re-render while scrolling.
export default function ScrollUi(){
const t=useTx(),bar=useRef<HTMLDivElement>(null),[show,setShow]=useState(false);
useEffect(()=>{let raf=0,last=-1;
 const calc=()=>{raf=0;const max=document.documentElement.scrollHeight-innerHeight,p=max>8?Math.min(1,Math.max(0,scrollY/max)):0;
  if(Math.abs(p-last)>.0004){last=p;bar.current?.style.setProperty("--p",String(p))}
  setShow(scrollY>700)};
 const on=()=>{if(!raf)raf=requestAnimationFrame(calc)};
 on();addEventListener("scroll",on,{passive:true});addEventListener("resize",on);
 const ro=new ResizeObserver(on);ro.observe(document.body);
 return()=>{removeEventListener("scroll",on);removeEventListener("resize",on);ro.disconnect();cancelAnimationFrame(raf)}},[]);
return <><div ref={bar} aria-hidden className="sp"><span className="sp-fill"/><span className="sp-dot"/></div>
<button type="button" aria-label={t("totop")} title={t("totop")} className={"totop"+(show?" on":"")} onClick={()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}>
<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg></button></>}
