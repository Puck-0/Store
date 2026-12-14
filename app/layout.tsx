import type {Metadata} from "next";
import {Instrument_Serif,Geist,Geist_Mono,IBM_Plex_Sans_Arabic,Amiri} from "next/font/google";
import "./globals.css";
import {SITE_URL,SITE} from "@/lib/config";import Skip from "@/components/Skip";import WhatsApp from "@/components/WhatsApp";import Fx from "@/components/Fx";import ScrollUi from "@/components/ScrollUi";
import {Providers} from "@/lib/i18n";import Nav from "@/components/Nav";import Footer from "@/components/Footer";import {ZTop} from "@/components/Zellij";
const serif=Instrument_Serif({subsets:["latin"],weight:"400",style:["normal","italic"],variable:"--f-serif"});
const sans=Geist({subsets:["latin"],variable:"--f-sans"});
const mono=Geist_Mono({subsets:["latin"],variable:"--f-mono"});
const ar=IBM_Plex_Sans_Arabic({subsets:["arabic"],weight:["300","400","500"],variable:"--f-ar"});
const arD=Amiri({subsets:["arabic"],weight:["400","700"],variable:"--f-ar-d"});
const name="AbdElSalame Selimane",desc="Independent digital studio designing and building websites, web and mobile applications, and AI integrations.";
export const metadata:Metadata={metadataBase:new URL(SITE_URL+"/"),alternates:{canonical:"./"},title:{default:name+" · Independent Digital Studio",template:"%s · "+name},description:desc,
openGraph:{type:"website",siteName:name,title:name+" · Independent Digital Studio",description:desc,url:SITE_URL+"/",images:[{url:SITE_URL+"/og.jpg",width:1200,height:630}]},
twitter:{card:"summary_large_image",images:[SITE_URL+"/og.jpg"]}};
const ld={"@context":"https://schema.org","@type":"ProfessionalService",name,description:desc,url:SITE_URL+"/",image:SITE_URL+"/og.jpg",email:SITE.email,availableLanguage:["Arabic","French","English"],knowsAbout:["Web design","Web development","Mobile apps","AI integration"],founder:{"@type":"Person",name}};
export default function Root({children}:{children:React.ReactNode}){
return <html lang="en" className={`${serif.variable} ${sans.variable} ${ar.variable} ${arD.variable} ${mono.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/><Providers><Skip/><Nav/><main id="content" className="relative"><ZTop/>{children}</main><Footer/><WhatsApp/><Fx/><ScrollUi/></Providers></body></html>}
