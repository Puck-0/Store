"use client";
import {useEffect} from "react";
// Mouse-only: a soft light that follows the pointer inside .surface cards (the CSS is in globals.css).
export default function Fx(){
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const move=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;
  const s=(e.target as Element|null)?.closest?.(".surface") as HTMLElement|null;
  if(s){const r=s.getBoundingClientRect();s.style.setProperty("--sx",e.clientX-r.left+"px");s.style.setProperty("--sy",e.clientY-r.top+"px")}};
 addEventListener("pointermove",move,{passive:true});
 return()=>removeEventListener("pointermove",move)},[]);
return null}
