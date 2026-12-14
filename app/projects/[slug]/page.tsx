import type {Metadata} from "next";import {P} from "@/lib/data";import Case from "./Case";
export const dynamicParams=false;
export function generateStaticParams(){return P.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:P.find(p=>p.slug===slug)?.name??"Project"}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <Case slug={slug}/>}
