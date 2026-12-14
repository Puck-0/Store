"use client";
import {useState} from "react";import {motion} from "motion/react";import {EASE} from "@/lib/motion";
// Page transition. A template remounts on every navigation, so each new page enters with: a dark veil that clears, a thin titanium line drawing across,
// and the content easing in (fade + very slight scale). The veil sits under the nav and never blocks clicks, so navigation is not delayed.
// The very first load is skipped (the hero has its own entrance), and so is reduced-motion.
let seen=false;
export default function Template({children}:{children:React.ReactNode}){
const [veil]=useState(()=>{if(typeof window==="undefined")return false;const v=seen&&!matchMedia("(prefers-reduced-motion:reduce)").matches;seen=true;return v});
return <>{veil&&<motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[35] bg-void" initial={{opacity:.92}} animate={{opacity:0}} transition={{duration:.5,delay:.1,ease:EASE}}>
<motion.span className="absolute left-0 top-1/2 h-px w-full origin-left bg-gradient-to-r from-transparent via-ti/70 to-transparent" initial={{scaleX:0,opacity:1}} animate={{scaleX:1,opacity:0}} transition={{duration:.55,ease:EASE}}/></motion.div>}
<motion.div initial={{opacity:0,scale:.994,y:10}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.5,ease:EASE}}>{children}</motion.div></>}
