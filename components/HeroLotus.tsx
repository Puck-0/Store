"use client";
import {useEffect,useRef} from "react";
// Wrapper carries the scroll variables and must not create a stacking context, or the flower could no longer blend with the page.
// Pre-rendered "breathing bloom" loop behind the headline. Every frame is rendered from the model, so petals and light really move.
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
export default function HeroLotus(){const box=useRef<HTMLDivElement>(null),vid=useRef<HTMLVideoElement>(null);
useEffect(()=>{const v=vid.current,e=box.current;if(!v||!e)return;
const rm=matchMedia("(prefers-reduced-motion:reduce)");if(rm.matches)return; // poster only
let seen=true;v.muted=true;
const play=()=>{if(seen)v.play().catch(()=>{})};
const io=new IntersectionObserver(([x])=>{seen=x.isIntersecting;if(seen)play();else v.pause()});io.observe(e);
const scroll=()=>{const k=Math.min(scrollY/(innerHeight*.9),1);e.style.setProperty("--fade",String(1-k*.75));e.style.setProperty("--drift",`${k*60}px`)};
addEventListener("scroll",scroll,{passive:true});addEventListener("touchstart",play,{passive:true,once:true});scroll();play();
return()=>{io.disconnect();removeEventListener("scroll",scroll);removeEventListener("touchstart",play)}},[]);
return <div ref={box} className="lotus-wrap" aria-hidden><div className="lotus"><video ref={vid} className="lotus-video" muted loop playsInline preload="auto" poster={`${b}/lotus-poster-v2.webp`} disablePictureInPicture tabIndex={-1}>
<source src={`${b}/lotus-v2.mp4`} type="video/mp4"/></video></div></div>}
