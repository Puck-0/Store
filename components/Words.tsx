"use client";
import {motion} from "motion/react";import {useL,useTx} from "@/lib/i18n";import {EASE} from "@/lib/motion";
// Headline that arrives one word at a time. Screen readers get the whole sentence once; reduced-motion users get no movement (MotionConfig).
export default function Words({k,delay=.15}:{k:string;delay?:number}){
const t=useTx(),{l}=useL(),ar=l==="ar",s=t(k),w=s.split(" ");
return <span className={ar?"ar-t":undefined} dir={ar?"rtl":undefined} style={ar?{unicodeBidi:"isolate"}:undefined}><span className="sr-only">{s}</span>
<span aria-hidden>{w.map((x,i)=><span key={l+i}><motion.span className="inline-block" initial={{opacity:0,y:"0.35em",filter:"blur(8px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} transition={{duration:.85,delay:delay+i*.09,ease:EASE}}>{x}</motion.span>{i<w.length-1&&" "}</span>)}</span></span>}
