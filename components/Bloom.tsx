"use client";
import {useCallback,useEffect,useRef,useState,type CSSProperties,type KeyboardEvent} from "react";
import Link from "next/link";import {motion} from "motion/react";
import {T,useTx} from "@/lib/i18n";import {P,K} from "@/lib/data";import {BLOOM,NEUTRAL,KEY} from "@/lib/bloom";import {PLATE,PET,BASE} from "@/lib/bloomGeo";import {EASE,DUR} from "@/lib/motion";import BloomFx from "@/components/BloomFx";
const hx=(h:string)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a:string,b:string,t:number)=>{const x=hx(a),y=hx(b);return"#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join("")};
const WT:Record<string,number>={main:1,off:.6,out:.8};
export default function Bloom(){
const t=useTx();
const [sel,setSel]=useState<number|null>(null),[hov,setHov]=useState<number|null>(null),[off,setOff]=useState(false);
const root=useRef<HTMLDivElement>(null),svg=useRef<SVGSVGElement>(null),gs=useRef<(SVGGElement|null)[]>([]);
const anim=useRef<Animation|null>(null),raf=useRef(0),reduce=useRef(false),leave=useRef(0);
const st=useRef({over:false,pt:null as number[]|null,selPt:null as number[]|null,sel:null as number|null,hov:null as number|null,off:false});
const hold=useCallback(()=>{const a=anim.current,s=st.current;if(!a||reduce.current)return;(s.over||s.sel!==null||s.off)?a.pause():a.play()},[]);
const paint=useCallback(()=>{raf.current=0;const s=st.current,sv=svg.current;if(!sv)return;
 const at=s.over&&s.pt?s.pt:s.selPt,sg=sv.getBoundingClientRect().width*.155;let near=-1,nd=1e9;
 gs.current.forEach((g,k)=>{if(!g)return;const m=g.querySelector(".main");if(!m)return;const r=m.getBoundingClientRect();let l=0;
  if(at){const d=Math.hypot(r.x+r.width/2-at[0],r.y+r.height/2-at[1]);l=Math.exp(-(d/sg)*(d/sg));if(d<nd){nd=d;near=k}}
  if(s.hov===k||s.sel===k)l=1;const c=BLOOM[k%8].c;
  g.querySelectorAll("polygon").forEach(p=>{const b=p.getAttribute("data-b")||BASE.a,w=WT[p.getAttribute("class")||"main"];p.setAttribute("fill",l<.02?b:mix(b,c,Math.min(.92,.92*l*w)))})});
 hold()},[hold]);
const go=useCallback(()=>{if(!raf.current)raf.current=requestAnimationFrame(paint)},[paint]);
useEffect(()=>{const sv=svg.current;if(!sv)return;reduce.current=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const a=sv.animate([{rotate:"0deg"},{rotate:"360deg"}],{duration:90000,iterations:Infinity,easing:"linear"});anim.current=a;if(reduce.current)a.pause();
 const io=new IntersectionObserver(([x])=>{st.current.off=!x.isIntersecting;setOff(!x.isIntersecting);hold()});if(root.current)io.observe(root.current);
 return()=>{a.cancel();io.disconnect();cancelAnimationFrame(raf.current);clearTimeout(leave.current)}},[hold]);
function pick(k:number|null,at:number[]|null){st.current.sel=k;st.current.selPt=k===null?null:at;setSel(k);go()}
function key(e:KeyboardEvent,k:number){
 const ctr=()=>{const r=gs.current[k]?.querySelector(".main")?.getBoundingClientRect();return r?[r.x+r.width/2,r.y+r.height/2]:null};
 if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(sel===k?null:k,ctr());return}
 const step=e.key==="ArrowRight"||e.key==="ArrowDown"?1:e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0;if(!step)return;
 e.preventDefault();const j=(k+step+16)%16;gs.current[j]?.focus();
 const r=gs.current[j]?.querySelector(".main")?.getBoundingClientRect();pick(j,r?[r.x+r.width/2,r.y+r.height/2]:null)}
// Hovering a petal with the mouse previews its title and text; leaving returns to the selected petal (or the default text).
const shown=hov??sel,V=shown!==null?BLOOM[shown%8]:null;
const S=sel!==null?BLOOM[sel%8]:null,tint=S?S.c:null,rel=S?.cat?P.find(p=>p.cat===S.cat):undefined;
function start(){try{if(S&&S.n>0)sessionStorage.setItem(KEY,String(S.n));else sessionStorage.removeItem(KEY)}catch{}}
return <div ref={root} className={`bloom relative ${off?"off":""}`}>
<BloomFx tint={tint} rose={svg}/>
<svg ref={svg} viewBox="-340 -340 680 680" role="radiogroup" aria-label={t("pt")} className="rose">
<polygon className="plate" points={PLATE} fill={BASE.c} style={tint?{fill:tint}:undefined} aria-hidden/>
{PET.map((p,k)=><g key={k} ref={el=>{gs.current[k]=el}} role="radio" aria-checked={sel===k} aria-label={BLOOM[k%8].n?t("s"+BLOOM[k%8].n):t("projects")} tabIndex={(sel??0)===k?0:-1}
 className={`rp ${hov===k?"on":""} ${sel===k?"sel":""}`} style={{"--dx":p.dx,"--dy":p.dy} as CSSProperties}
 onPointerEnter={e=>{if(e.pointerType==="mouse"){clearTimeout(leave.current);st.current.hov=k;setHov(k);go()}}}
 onPointerLeave={e=>{if(e.pointerType==="mouse"){st.current.hov=null;go();clearTimeout(leave.current);leave.current=window.setTimeout(()=>setHov(null),140)}}}
 onClick={e=>pick(sel===k?null:k,[e.clientX,e.clientY])} onKeyDown={e=>key(e,k)}>
 <polygon className="main" points={p.main} fill={p.fm} data-b={p.fm}/><polygon className="off" points={p.off} fill={BASE.k} data-b={BASE.k}/><polygon className="out" points={p.out} fill={BASE.s} data-b={BASE.s}/>
 <path d={p.hit} fill="transparent"/></g>)}
</svg>
<div className="pointer-events-none relative z-[3] mx-auto flex max-w-[1280px] flex-col justify-center px-5 py-4 md:px-10" style={{minHeight:"calc(var(--D)*.8)"}}>
<div className="lg:max-w-[52%]">
<p className="eyebrow mb-8"><T k="cta2"/></p>
<h2 className="display min-h-[2.1em] text-[clamp(40px,6.6vw,108px)] lg:min-h-[2.2em]"><motion.span key={V?shown!%8:"d"} className="block" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:DUR.fast,ease:EASE}}>{V?(V.n?<T k={"s"+V.n}/>:<T k="projects"/>):<T k="ct"/>}</motion.span></h2>
<p className="lead mt-6 min-h-[5.2em] text-muted">{V?(V.n?<T k={"d"+V.n}/>:<T k="bd8"/>):<T k="bh"/>}</p>
<p className="sr-only" aria-live="polite">{S?(S.n?t("s"+S.n):t("projects")):""}</p>
{rel&&<Link href={`/projects/${rel.slug}`} className="pointer-events-auto mt-4 inline-flex items-baseline gap-3 text-sm text-ti"><span className="eyebrow !text-[10px]"><T k="projects"/></span><T k={K(rel)+"_name"}/><span className="arrow" aria-hidden>→</span></Link>}
{S&&!S.n&&<Link href="/projects" className="pointer-events-auto mt-4 inline-flex items-baseline gap-3 text-sm text-ti"><T k="projects"/><span className="arrow" aria-hidden>→</span></Link>}
<div><Link href="/contact" onClick={start} className="btn pointer-events-auto mt-8"><T k="start"/></Link></div></div></div>
</div>}
