import type {MetadataRoute} from "next";import {SITE_URL,SITE} from "@/lib/config";import {P} from "@/lib/data";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return ["","projects","services","about","contact","privacy",...P.map(p=>"projects/"+p.slug),...(SITE.showTestimonials?["testimonials"]:[])].map(p=>({url:`${SITE_URL}/${p?p+"/":""}`}))}
