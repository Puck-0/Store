// The site's 16-fold Tlemcen-inspired rosette (same proportions and shrink factors as <Rosette/>), as plain data.
// Each petal k = three kites: main (the large shard), offset (between neighbours) and outer (small tip).
export const R=330;
type Pt=[number,number];
const rd=(n:number)=>Math.round(n*10)/10;
const pt=(r:number,d:number):Pt=>{const a=d*Math.PI/180;return[r*Math.cos(a),r*Math.sin(a)]};
const shr=(p:Pt[],k:number):Pt[]=>{const cx=p.reduce((a,b)=>a+b[0],0)/p.length,cy=p.reduce((a,b)=>a+b[1],0)/p.length;return p.map(([x,y])=>[cx+(x-cx)*k,cy+(y-cy)*k] as Pt)};
const str=(p:Pt[],k:number)=>shr(p,k).map(([x,y])=>rd(x)+","+rd(y)).join(" ");
export const BASE={a:"#242A33",b:"#1A1E25",k:"#0E1115",s:"#1D2128",c:"#1F252D"};
export const PLATE=str(Array.from({length:32},(_,i)=>i%2?pt(.16*R,22.5*(i>>1)+11.25):pt(.30*R,22.5*(i>>1))),.97);
export type Petal={main:string;off:string;out:string;fm:string;hit:string;dx:string;dy:string};
export const PET:Petal[]=Array.from({length:16},(_,k)=>{const t=22.5*k,ph=t+11.25;
 const [x1,y1]=pt(.28*R,t-11),[x2,y2]=pt(R,t-11),[x3,y3]=pt(R,t+11),[x4,y4]=pt(.28*R,t+11),[dx,dy]=pt(7,t);
 return{
  main:str([pt(.32*R,t),pt(.47*R,t-8),pt(.66*R,t),pt(.47*R,t+8)],.95),
  off:str([pt(.45*R,ph),pt(.68*R,ph-6),pt(.9*R,ph),pt(.68*R,ph+6)],.92),
  out:str([pt(.69*R,t),pt(.8*R,t-4.5),pt(.97*R,t),pt(.8*R,t+4.5)],.9),
  fm:k%2?BASE.b:BASE.a,
  hit:`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}A${R} ${R} 0 0 1 ${rd(x3)} ${rd(y3)}L${rd(x4)} ${rd(y4)}A${rd(.28*R)} ${rd(.28*R)} 0 0 0 ${rd(x1)} ${rd(y1)}Z`,
  dx:rd(dx)+"px",dy:rd(dy)+"px"}});
