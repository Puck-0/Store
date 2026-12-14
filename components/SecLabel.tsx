"use client";
import {motion} from "motion/react";import {T} from "@/lib/i18n";import {EASE,DUR} from "@/lib/motion";
// Editorial section label: "01 / SELECTED WORK". The number appears first, then the title, then a hairline draws out beside it.
const v={viewport:{once:true,margin:"-8%"}};
export default function SecLabel({n,k}:{n:number;k:string}){
return <div className="eyebrow mb-8 flex items-center gap-3">
<motion.span className="text-ti/70" initial={{opacity:0}} whileInView={{opacity:1}} {...v} transition={{duration:DUR.base,ease:EASE}}>{String(n).padStart(2,"0")}</motion.span>
<motion.span aria-hidden className="text-ti/30" initial={{opacity:0}} whileInView={{opacity:1}} {...v} transition={{duration:DUR.base,delay:.08,ease:EASE}}>/</motion.span>
<motion.span initial={{opacity:0,y:6}} whileInView={{opacity:1,y:0}} {...v} transition={{duration:DUR.base,delay:.14,ease:EASE}}><T k={k}/></motion.span>
<motion.span aria-hidden className="h-px w-16 origin-left bg-ti/30" initial={{scaleX:0}} whileInView={{scaleX:1}} {...v} transition={{duration:DUR.slow,delay:.3,ease:EASE}}/></div>}
