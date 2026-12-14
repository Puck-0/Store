"use client";
import {T} from "@/lib/i18n";
export default function Body(){return <div className="mx-auto max-w-[760px] px-5 pb-32 pt-20 md:px-10"><h1 className="display text-[clamp(44px,8vw,96px)]"><T k="privacy"/></h1>
<div className="mt-12 space-y-6">{[1,2,3,4].map(i=><p key={i} className="text-warm/80"><T k={"pv"+i}/></p>)}</div></div>}
