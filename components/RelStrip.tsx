"use client";
import {useEffect,useRef,type ReactNode} from "react";
// Endless strip of related projects. Swipe or drag it either way (native touch momentum, mouse drag on desktop).
// On its own it drifts very slowly to the left, and stops while you touch, hover or focus it.
const SPEED=10;      // px per second, set to 0 for no automatic movement
const IDLE=2200;     // ms to wait after the last touch before drifting again
export default function RelStrip({children,cls="",label="Related projects"}:{children:ReactNode;cls?:string;label?:string}){
const el=useRef<HTMLDivElement>(null);
useEffect(()=>{const e=el.current;if(!e)return;
 const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const W=()=>e.scrollWidth/3;
 let raf=0,last=0,pos:number|null=null,act=0,hold=false,drag=false,sx=0,sl=0,moved=0;
 const wrap=()=>{const w=W();if(!w)return;if(e.scrollLeft<w*.5)e.scrollLeft+=w;else if(e.scrollLeft>w*1.5)e.scrollLeft-=w};
 const touch=()=>{act=performance.now();pos=null};
 const start=()=>{e.scrollLeft=W()};
 const tick=(t:number)=>{raf=requestAnimationFrame(tick);const dt=Math.min(.05,(t-(last||t))/1000);last=t;
  if(reduce||!SPEED||hold||drag||t-act<IDLE||document.hidden)return;
  if(pos===null)pos=e.scrollLeft;pos+=SPEED*dt;const w=W();if(pos>w*1.5)pos-=w;e.scrollLeft=pos};
 const down=(ev:PointerEvent)=>{touch();if(ev.pointerType!=="mouse")return;drag=true;moved=0;sx=ev.clientX;sl=e.scrollLeft;e.setPointerCapture(ev.pointerId);e.classList.add("grab")};
 const move=(ev:PointerEvent)=>{if(!drag)return;const d=ev.clientX-sx;moved=Math.max(moved,Math.abs(d));e.scrollLeft=sl-d};
 const up=()=>{if(!drag)return;drag=false;e.classList.remove("grab");touch()};
 const click=(ev:MouseEvent)=>{if(moved>6){ev.preventDefault();ev.stopPropagation();moved=0}};
 const enter=()=>{hold=true;touch()},leave=()=>{hold=false;touch()};
 const ds=(ev:Event)=>ev.preventDefault();
 start();
 const opts={passive:true} as const;
 e.addEventListener("touchstart",touch,opts);e.addEventListener("touchmove",touch,opts);e.addEventListener("touchend",touch,opts);e.addEventListener("wheel",touch,opts);
 e.addEventListener("scroll",wrap,opts);e.addEventListener("pointerdown",down);e.addEventListener("pointermove",move);e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);
 e.addEventListener("click",click,true);e.addEventListener("dragstart",ds);e.addEventListener("mouseenter",enter);e.addEventListener("mouseleave",leave);e.addEventListener("focusin",enter);e.addEventListener("focusout",leave);
 raf=requestAnimationFrame(tick);const rs=()=>start();addEventListener("resize",rs);
 return()=>{cancelAnimationFrame(raf);removeEventListener("resize",rs);
  e.removeEventListener("touchstart",touch);e.removeEventListener("touchmove",touch);e.removeEventListener("touchend",touch);e.removeEventListener("wheel",touch);
  e.removeEventListener("scroll",wrap);e.removeEventListener("pointerdown",down);e.removeEventListener("pointermove",move);e.removeEventListener("pointerup",up);e.removeEventListener("pointercancel",up);
  e.removeEventListener("click",click,true);e.removeEventListener("dragstart",ds);e.removeEventListener("mouseenter",enter);e.removeEventListener("mouseleave",leave);e.removeEventListener("focusin",enter);e.removeEventListener("focusout",leave)}},[]);
return <div ref={el} dir="ltr" className={"rel-wrap "+cls} role="region" aria-label={label}>{children}</div>}
