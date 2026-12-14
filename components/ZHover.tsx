"use client";
import {useEffect} from "react";import {zTile} from "./Zellij";
// Mouse-only decoration for ONE tile field (the svg that carries data-hover). The whole eight-pointed STAR under the pointer takes a glaze
// colour of its own (cobalt, turquoise, emerald, saffron, terracotta, crimson, ivory, sky) and fades back when the pointer moves on.
// The small kites, diamonds and grout never take colour. Each star always has the same colour. The colour is also published as --zc on the
// enclosing <section> (words with class zc-word follow it); it stays on the last star until the pointer reaches another one, and is
// cleared when the pointer leaves the tile field. The pattern is one SVG pattern, so the star is found by geometry and a coloured copy
// of it is drawn on top.
const COL=["#3A82D6","#27B5AE","#35A874","#EDB93A","#D9653A","#C23D5A","#EFE6CC","#6DB2E6"];
type P2=SVGPolygonElement&{_t?:number};type St={cur:string|null;els:Map<string,P2>};
const NS="http://www.w3.org/2000/svg";
const inside=(x:number,y:number,p:number[][])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const hash=(s:string)=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
export default function ZHover(){
useEffect(()=>{
 if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,FADE=rm?300:1400;
 const state=new WeakMap<SVGSVGElement,St>();let px=-1,py=-1,raf=0,mouse=false;
 const fade=(st:St,key:string|null)=>{if(!key)return;const el=st.els.get(key);if(!el)return;
  el.style.transition=`opacity ${FADE}ms ease-out`;el.style.opacity="0";window.clearTimeout(el._t);
  el._t=window.setTimeout(()=>{el.remove();if(st.els.get(key)===el)st.els.delete(key)},FADE+80)};
 const run=()=>{raf=0;
  document.querySelectorAll<SVGSVGElement>(".zl svg[data-hover]").forEach(svg=>{
   let st=state.get(svg);if(!st){st={cur:null,els:new Map()};state.set(svg,st)}
   const sec=svg.closest("section") as HTMLElement|null,r=svg.getBoundingClientRect(),x=px-r.left,y=py-r.top;
   if(!mouse||x<0||y<0||x>r.width||y>r.height){if(st.cur){fade(st,st.cur);st.cur=null}sec?.style.removeProperty("--zc");return}
   const a=+(svg.dataset.a||0),oy=+(svg.dataset.oy||0),{P,polys}=zTile(a),star=polys[0].xy;
   // the star whose centre is nearest; stars sit on a lattice of spacing P, one at every multiple of P
   const m0=Math.round(x/P),n0=Math.round((y-oy)/P);let key:string|null=null;
   for(let dm=-1;dm<=1&&!key;dm++)for(let dn=-1;dn<=1;dn++){const m=m0+dm,n=n0+dn;if(inside(x-m*P,y-oy-n*P,star)){key=m+":"+n;break}}
   if(!key){if(st.cur){fade(st,st.cur);st.cur=null}return}
   if(st.cur===key)return;
   fade(st,st.cur);st.cur=key;
   const [m,n]=key.split(":").map(Number),col=COL[hash(key)%COL.length];
   sec?.style.setProperty("--zc",col);
   let el=st.els.get(key);
   if(!el){el=document.createElementNS(NS,"polygon") as P2;el.setAttribute("points",polys[0].pts);el.setAttribute("transform",`translate(${m*P} ${oy+n*P})`);
    el.setAttribute("fill",col);el.style.opacity="0";(svg.querySelector("g.zl-hl")||svg).appendChild(el);st.els.set(key,el);void el.getBoundingClientRect()}
   window.clearTimeout(el._t);el.style.transition="opacity .18s ease-out";el.style.opacity=".92"});
 };
 const move=(e:PointerEvent)=>{mouse=e.pointerType==="mouse";px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(run)};
 const leave=()=>{mouse=false;if(!raf)raf=requestAnimationFrame(run)};
 addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",leave);
 return()=>{removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",leave);if(raf)cancelAnimationFrame(raf)}},[]);
return null}
