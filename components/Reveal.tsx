"use client";
import {motion} from "motion/react";import {EASE,DUR} from "@/lib/motion";
export function Reveal({children,d=0,className}:{children:React.ReactNode;d?:number;className?:string}){
return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-8%"}} transition={{duration:DUR.slow,delay:d,ease:EASE}}>{children}</motion.div>}
