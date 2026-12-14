import type {Project} from "@/lib/data";
const b=process.env.NEXT_PUBLIC_BASE_PATH||"";
// Real assets only. Mobile apps: three controlled phone frames from the app's own screenshots.
// Web apps: a quiet software window around the real interface. Otherwise: the icon on a lit graphite panel.
const SHADOW="shadow-[0_30px_60px_-18px_rgba(0,0,0,.9),0_0_0_1px_rgba(185,195,207,.16)]";
function Phone({src,className,style}:{src:string;className:string;style?:React.CSSProperties}){
return <div className={`absolute aspect-[600/1067] overflow-hidden rounded-[9%/5%] border-[3px] border-[#15171c] bg-void ${SHADOW} ${className}`} style={style}><img src={b+src} alt="" loading="lazy" className="h-full w-full object-cover object-top"/></div>}
function Phones({s}:{s:string[]}){const c=s[0],l=s[1]??s[0],r=s[5]??s[2]??s[0];
return <>
<Phone src={l} className="left-1/2 top-[15%] z-[1] h-[70%] brightness-[.72] transition duration-[900ms] ease-lux group-hover:brightness-90" style={{translate:"-122% 0"}}/>
<Phone src={r} className="left-1/2 top-[15%] z-[1] h-[70%] brightness-[.72] transition duration-[900ms] ease-lux group-hover:brightness-90" style={{translate:"22% 0"}}/>
<Phone src={c} className="left-1/2 top-[8%] z-[2] h-[84%] -translate-x-1/2"/></>}
function Win({src,host,className}:{src:string;host?:string;className:string}){
return <div className={`absolute flex aspect-[600/1000] flex-col overflow-hidden rounded-[6px] border border-ti/20 bg-[#0d0f13] ${SHADOW} ${className}`}>
<div className="flex h-[22px] shrink-0 items-center gap-1.5 border-b border-ti/10 bg-[#14171c] px-2.5" aria-hidden><i className="h-1.5 w-1.5 rounded-full bg-ti/25"/><i className="h-1.5 w-1.5 rounded-full bg-ti/25"/><i className="h-1.5 w-1.5 rounded-full bg-ti/25"/>{host&&<span dir="ltr" className="ms-3 truncate font-mono text-[9px] tracking-wide text-muted">{host}</span>}</div>
<div className="min-h-0 flex-1"><img src={b+src} alt="" loading="lazy" className="h-full w-full object-cover object-top"/></div></div>}
function Windows({p,s}:{p:Project;s:string[]}){const host=p.link?new URL(p.link).host:undefined;
return <>
{s[1]&&<Win src={s[1]} className="left-1/2 top-[15%] z-[1] h-[72%] -translate-x-1/2 ms-[22%] brightness-[.7] transition duration-[900ms] ease-lux group-hover:brightness-90"/>}
<Win src={s[0]} host={host} className="left-1/2 top-[8%] z-[2] h-[84%] -translate-x-1/2 -ms-[4%]"/></>}
export default function ProjectVisual({p}:{p:Project}){const s=(p.shots??[]).map(x=>x);
const rich=s.length>0&&(p.cat==="mobile"||p.cat==="webapps");
return <div className="absolute inset-0 overflow-hidden bg-graphite">
<div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(141,170,198,.22),transparent_66%)]"/>
{p.image?<img src={b+p.image} alt="" className="absolute inset-0 h-full w-full object-cover"/>
:rich?(p.cat==="mobile"?<Phones s={s}/>:<Windows p={p} s={s}/>)
:p.icon?<div className="absolute inset-0 grid place-items-center"><img src={b+p.icon} alt="" width={512} height={512} className="w-[34%] max-w-[220px] rounded-[22%] shadow-[0_40px_80px_-20px_rgba(0,0,0,.95),0_0_0_1px_rgba(185,195,207,.18)]"/></div>
:<div className="display absolute inset-0 grid place-items-center text-6xl text-ti/80">{p.mark??p.name}</div>}
<div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-1/4 bg-gradient-to-t from-void/80 to-transparent"/></div>}
