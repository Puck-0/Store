"use client";
import {useId} from "react";import {motion} from "motion/react";import {EASE} from "@/lib/motion";
// Tlemcen-inspired zellij in near-black tones. Tiles differ by a few percent of luminance; the darker grout shows between pieces.
const C={a:"#242A33",b:"#1A1E25",k:"#0E1115",s:"#1D2128",g:"#040405",c:"#1F252D"};
type Pt=[number,number];type Shape={c:string;p:string};
const f=(n:number)=>Math.round(n*10)/10;
const pt=(cx:number,cy:number,r:number,d:number):Pt=>[cx+r*Math.cos(d*Math.PI/180),cy+r*Math.sin(d*Math.PI/180)];
const shrink=(p:Pt[],k:number):Pt[]=>{const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;return p.map(([x,y])=>[cx+(x-cx)*k,cy+(y-cy)*k] as Pt)};
const str=(p:Pt[])=>p.map(([x,y])=>f(x)+","+f(y)).join(" ");
const sh=(c:string,p:Pt[],k:number):Shape=>({c,p:str(shrink(p,k))});
const COS=Math.cos(22.5*Math.PI/180);
// One 4.8.8 cell: an octagon holding an eight-pointed star (khatam) + 8 kites. P = distance between octagon centres.
function octagon(cx:number,cy:number,P:number,col:string):Shape[]{
 const ap=P/2,R=ap/COS,r=ap*0.7071/COS,out:Shape[]=[],star:Pt[]=[];
 for(let k=0;k<8;k++){star.push(pt(cx,cy,ap,45*k));star.push(pt(cx,cy,r,45*k+22.5))}
 out.push(sh(col,star,.975));
 for(let k=0;k<8;k++)out.push(sh(C.k,[pt(cx,cy,ap,45*k),pt(cx,cy,R,45*k+22.5),pt(cx,cy,ap,45*(k+1)),pt(cx,cy,r,45*k+22.5)],.94));
 return out}
function tile(a:number){
 const P=a*(1+Math.SQRT2),h=a/Math.SQRT2,out:Shape[]=[];
 for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)out.push(...octagon(i*P,j*P,P,(i+j)%2?C.b:C.a));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=i*P+P/2,y=j*P+P/2;out.push(sh(C.s,[[x+h,y],[x,y+h],[x-h,y],[x,y-h]],.94))}
 return {P,out}}
const cache:Record<number,ReturnType<typeof tile>>={};
function Tiling({a,offsetY=0,hover=false}:{a:number;offsetY?:number;hover?:boolean}){
 const id="z"+useId().replace(/[^a-zA-Z0-9]/g,""),t=cache[a]??(cache[a]=tile(a));
 return <svg aria-hidden focusable="false" width="100%" height="100%" data-a={a} data-oy={f(offsetY)} data-hover={hover?"":undefined}><defs><pattern id={id} patternUnits="userSpaceOnUse" width={t.P*2} height={t.P*2} patternTransform={`translate(0 ${f(offsetY)})`}>{t.out.map((s,i)=><polygon key={i} points={s.p} fill={s.c}/>)}</pattern></defs><rect width="100%" height="100%" fill={C.g}/><rect width="100%" height="100%" fill={`url(#${id})`}/><g className="zl-hl"/></svg>}
// Geometry for the hover colours (see ZHover): the tile cell of a given size, with each polygon parsed to numbers.
// The first 81 polygons are the 9 octagons (3x3, column by column), 9 polygons each: the eight-pointed star first, then its 8 kites.
export function zTile(a:number){const t=cache[a]??(cache[a]=tile(a));return {P:t.P,oct:81,per:9,polys:t.out.map(s=>({pts:s.p,xy:s.p.split(" ").map(q=>q.split(",").map(Number) as Pt)}))}}
// The studio signature motif: the eight-pointed khatam, two squares turned 45 degrees. Used as a numbering marker and signature.
export function Khatam({className=""}:{className?:string}){return <svg aria-hidden focusable="false" viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className={className}><rect x="-7" y="-7" width="14" height="14"/><rect x="-7" y="-7" width="14" height="14" transform="rotate(45)"/></svg>}
// Tiles hanging from the top edge of every page; they fade out downward so they never sit behind the hero flower or the headings.
export function ZTop(){return <div aria-hidden className="zl zl-top"><Tiling a={38}/></div>}
// A soft corner of tiles bleeding in from a section edge (side = "end" | "start").
export function ZCorner({side="end",top=true,hover=false}:{side?:"end"|"start";top?:boolean;hover?:boolean}){return <div aria-hidden className={`zl zl-corner zl-${side} ${top?"zl-t":"zl-b"}`}><Tiling a={34} hover={hover}/></div>}
// A one-row band of tiles used as a section divider.
export function Frieze({full=false}:{full?:boolean}){const a=20,P=a*(1+Math.SQRT2);return <div aria-hidden className={"zl-frieze"+(full?" full":"")} style={{height:Math.round(P)}}><Tiling a={a} offsetY={P/2}/></div>}
// Small tile corner inside a card (parent needs position:relative + isolation:isolate, as .surface has).
export function ZCard(){return <div aria-hidden className="zl zl-card"><Tiling a={22}/></div>}
// A tall strip of tiles along one edge of a block, fading toward the text (parent needs relative + isolate).
export function ZEdge({side="end"}:{side?:"end"|"start"}){return <div aria-hidden className={`zl zl-edge zl-e-${side}`}><Tiling a={36}/></div>}
// The closing field of tiles behind the footer: dense at the very bottom, thinning upward.
export function ZFoot(){return <div aria-hidden className="zl zl-foot"><Tiling a={30}/></div>}
// A sixteen-pointed rosette (as in Tlemcen and Fez panels) used once, behind the closing call to action.
const RO:Shape[]=(()=>{const R=330,o:Shape[]=[],s:Pt[]=[];
 for(let k=0;k<16;k++){s.push(pt(0,0,.30*R,22.5*k));s.push(pt(0,0,.16*R,22.5*k+11.25))}
 o.push(sh(C.c,s,.97));
 for(let k=0;k<16;k++){const t=22.5*k,ph=t+11.25;
  o.push(sh(k%2?C.b:C.a,[pt(0,0,.32*R,t),pt(0,0,.47*R,t-8),pt(0,0,.66*R,t),pt(0,0,.47*R,t+8)],.95));
  o.push(sh(C.k,[pt(0,0,.45*R,ph),pt(0,0,.68*R,ph-6),pt(0,0,.9*R,ph),pt(0,0,.68*R,ph+6)],.92));
  o.push(sh(C.s,[pt(0,0,.69*R,t),pt(0,0,.8*R,t-4.5),pt(0,0,.97*R,t),pt(0,0,.8*R,t+4.5)],.9))}
 return o})();
export function Rosette(){return <div aria-hidden className="zl zl-rosette"><svg viewBox="-340 -340 680 680" focusable="false" width="100%" height="100%">{RO.map((s,i)=><polygon key={i} points={s.p} fill={s.c}/>)}</svg></div>}

// Section divider: two hairlines draw outward from a khatam that turns into place as the divider scrolls into view.
export function Orn(){const base="relative h-px flex-1 overflow-hidden",G=(dir:1|-1)=><motion.span className={"absolute inset-y-0 w-1/3 "+(dir>0?"left-0 bg-gradient-to-r":"right-0 bg-gradient-to-l")+" from-transparent via-ti/90 to-transparent"} initial={{x:dir>0?"-100%":"100%"}} whileInView={{x:dir>0?"380%":"-380%"}} viewport={{once:true,margin:"-10%"}} transition={{duration:2.1,delay:1,ease:EASE}}/>;
// Both lines run toward the centre star: the start-side line's glint travels left to right, the end-side line's glint travels right to left (no CSS rotation, which motion's inline transform would override).
return <div aria-hidden dir="ltr" className="mx-auto flex max-w-[1280px] items-center gap-5 px-5 md:px-10">
<motion.span className={base+" origin-right bg-gradient-to-r from-transparent to-ti/35"} initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,margin:"-10%"}} transition={{duration:1.1,ease:EASE}}>{G(1)}</motion.span>
<motion.span initial={{opacity:0,rotate:-45,scale:.5}} whileInView={{opacity:1,rotate:0,scale:1}} viewport={{once:true,margin:"-10%"}} transition={{duration:.9,ease:EASE}}><Khatam className="h-5 w-5 text-ti/70"/></motion.span>
<motion.span className={base+" origin-left bg-gradient-to-l from-transparent to-ti/35"} initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,margin:"-10%"}} transition={{duration:1.1,ease:EASE}}>{G(-1)}</motion.span></div>}
