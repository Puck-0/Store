import type {Cat} from "./data";
// Digital Bloom categories. The rosette has 16 petals and each category owns every 8th petal (k mod 8), so all categories are always on screen.
// n = service number (keys s{n}/d{n}, already translated); n = 0 is the eighth slot: it points to the Projects page.
// c = enamel colour, t = lighter tint for gems and text. cat = project category used for the "related project" link.
export type Svc={n:number;c:string;t:string;cat?:Cat};
export const BLOOM:Svc[]=[
{n:1,c:"#304B91",t:"#7FA2EE",cat:"websites"},  // cobalt
{n:2,c:"#4D9588",t:"#7EC8B8",cat:"webapps"},   // turquoise
{n:3,c:"#B88C38",t:"#E0C070",cat:"mobile"},    // Tlemcen ochre
{n:4,c:"#6B4F86",t:"#A98BC6"},                 // manganese
{n:5,c:"#D6CFB8",t:"#EFE9D6"},                 // porcelain ivory
{n:6,c:"#547A55",t:"#8DBE8D"},                 // jade
{n:7,c:"#A5573A",t:"#E08A63"},                 // terracotta
{n:0,c:"#8A3B4A",t:"#D68896"}];                // wine: Projects
export const NEUTRAL="#B9C3CF";
export const KEY="bloom:svc";
