import type {ReactNode,CSSProperties} from "react";
// What a visitor can see and use, in plain words. Each ability has one colour and one line icon (24×24, stroke).
// Labels live in lib/extra.ts as `cap_<id>` (name) and `capd_<id>` (one simple sentence).
// One rich colour per ability. Cards and chips light up in it on touch or hover; everything else stays in the site's titanium look.
export const COL:Record<string,string>={
 login:"#3B82F6",pay:"#22C55E",cart:"#EC4899",coupons:"#F97316",search:"#EAB308",admin:"#8B5CF6",
 orders:"#14B8A6",lang:"#06B6D4",phone:"#84CC16",devices:"#38BDF8",offline:"#F43F5E",read:"#D4A017",notes:"#FACC15",
 theme:"#6366F1",reports:"#D946EF",export:"#10B981",sync:"#0EA5E9",import:"#A855F7",undo:"#FB923C"};
export const CAP_ORDER=Object.keys(COL);
const I:Record<string,ReactNode>={
 login:<><circle cx="10" cy="8" r="3.4"/><path d="M3.5 20c0-3.8 3-6.2 6.5-6.2s6.5 2.4 6.5 6.2"/><path d="m15.8 5.6 1.9 1.9 3.6-3.8"/></>,
 devices:<><rect x="3" y="5" width="14" height="10" rx="1.4"/><path d="M1.5 18.5h14"/><rect x="17.5" y="9" width="5" height="9.5" rx="1.2"/></>,
 pay:<><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 10h18M7 15h4"/></>,
 cart:<><path d="M3 4h2.2l2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19 8H6"/><circle cx="9.5" cy="19.3" r="1.3"/><circle cx="16.5" cy="19.3" r="1.3"/></>,
 coupons:<><path d="M3 8.5V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.5a2.5 2.5 0 0 0 0 5V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2.5a2.5 2.5 0 0 0 0-5Z"/><path d="m14.8 8.2-5.6 5.6"/><circle cx="9.6" cy="8.8" r=".8"/><circle cx="14.4" cy="13.2" r=".8"/></>,
 search:<><circle cx="11" cy="11" r="6.2"/><path d="m20 20-4.4-4.4"/></>,
 admin:<><rect x="3" y="3" width="7.5" height="9.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="5.5" rx="1"/><rect x="13.5" y="11.5" width="7.5" height="9.5" rx="1"/><rect x="3" y="15.5" width="7.5" height="5.5" rx="1"/></>,
 orders:<><path d="m12 3 8 4.4v9.2L12 21l-8-4.4V7.4Z"/><path d="m4 7.4 8 4.4 8-4.4M12 11.8V21"/></>,
 lang:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></>,
 phone:<><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/></>,
 offline:<><path d="M2.5 9a15 15 0 0 1 19 0M5.8 12.5a10 10 0 0 1 12.4 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.2" r=".7"/><path d="m3.5 3.5 17 17"/></>,
 read:<><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5ZM12 6.5v13"/></>,
 notes:<><path d="M4 20.5 8 19.5 19.5 8a2.1 2.1 0 0 0-3-3L5 16.5Z"/><path d="m14.5 7 3 3M4 22h6"/></>,
 theme:<><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" fillOpacity=".4"/></>,
 reports:<><rect x="4" y="11" width="3.6" height="9" rx=".6"/><rect x="10.2" y="4" width="3.6" height="16" rx=".6"/><rect x="16.4" y="14" width="3.6" height="6" rx=".6"/></>,
 export:<><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 19.5h16"/></>,
 sync:<><path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5L20 15M20 20v-5h-5"/></>,
 import:<><path d="M6 3h8l5 5v13H6Z"/><path d="M14 3v5h5M9.5 13h6M9.5 17h4"/></>,
 undo:<><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></>,
 // not abilities: used as section icons
 what:<><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/></>,
 who:<><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-5.6 6-5.6s6 2.1 6 5.6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18.5 14.6c1.6.7 2.8 2.3 2.8 5.4"/></>,
};
export function Ico({id,size=22,className}:{id:string;size?:number;className?:string}){
return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>{I[id]}</svg>}
export const capStyle=(id:string)=>({"--c":COL[id]??"#B9C3CF"}) as CSSProperties;
