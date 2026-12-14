"use client";
import {motion} from "motion/react";import {EASE} from "@/lib/motion";
// The name, entering once per page load: first part, then the italic surname, then a single soft titanium reflection passes over it.
export default function Signature(){
return <span className="relative -mx-[.1em] -my-[.14em] inline-block overflow-hidden px-[.1em] py-[.14em] align-bottom">
<motion.span className="inline-block" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1,ease:EASE}}>AbdElSalame</motion.span>{" "}
<motion.i className="inline-block" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.28,ease:EASE}}>Selimane</motion.i>
<motion.span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-ti/30 to-transparent" initial={{x:"-120%"}} animate={{x:"380%"}} transition={{duration:1.8,delay:.7,ease:EASE}}/></span>}
