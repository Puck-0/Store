// Real projects only. Add a project: append an entry here and its text keys (`<slug>_tag|badge|ov|ch|so|status|f1..fN`) in lib/extra.ts (en, fr, ar).
// `image` (a real screenshot in /public/projects) replaces the icon tile when provided.
export type Cat="websites"|"webapps"|"mobile"|"desktop"|"tools"|"experiments";
export type Project={slug:string;name:string;cat:Cat;tech:string[];stack:string[];features:number;wide?:boolean;icon?:string;image?:string;mark?:string;link?:string;shots?:string[];download?:string;ratio?:string;caps:string[];landscape?:boolean};
export const P:Project[]=[
{slug:"margins",name:"Margins",cat:"mobile",wide:true,features:6,caps:["read","notes","theme","lang","offline","phone"],icon:"/projects/margins-icon.png",download:"https://github.com/iagamere/MMargins/releases/download/latest/Margins.apk",shots:["/projects/margins-1.webp","/projects/margins-2.webp","/projects/margins-3.webp","/projects/margins-4.webp","/projects/margins-5.webp","/projects/margins-6.webp","/projects/margins-7.webp","/projects/margins-8.webp"],
 tech:["React","TypeScript","Capacitor"],
 stack:["React 18","TypeScript","Vite","Capacitor 8","epub.js","PDF.js","IndexedDB","Zustand","Supabase","GitHub Actions"]},
{slug:"req-calculator",name:"REQ Calculator",cat:"webapps",features:7,caps:["import","search","reports","export","undo","sync","lang"],shots:["/projects/req-1.webp","/projects/req-2.webp"],ratio:"600/1277",mark:"REQ",link:"https://abdelsalameselimane-cloud.github.io/A/",
 tech:["JavaScript","Firebase"],
 stack:["HTML","CSS","JavaScript","Firebase","XLSX / CSV export"]},
{slug:"asport-store",name:"ASport Store",cat:"webapps",wide:true,features:9,caps:["search","login","cart","coupons","pay","orders","admin","lang","devices"],image:"/projects/asport-1.webp",landscape:true,shots:["/projects/asport-1.webp","/projects/asport-2.webp","/projects/asport-3.webp","/projects/asport-4.webp","/projects/asport-5.webp"],link:"https://store-gules-three.vercel.app/",
 tech:["Next.js","Supabase","Stripe"],
 stack:["Next.js 16","React 19","TypeScript","Tailwind CSS 4","Supabase (Postgres, RLS, Auth, Storage)","Google OAuth","Stripe Checkout","Vercel"]}];

// Text keys use underscores (req_calculator_name) while URLs use hyphens (req-calculator).
export const K=(p:Project)=>p.slug.replace(/-/g,"_");
