"use client";
import {useEffect,useRef,type RefObject} from "react";
// Fog, falling crystals and the light that leaves the rose: ported from the standalone "الوردة والبلورات" page,
// scoped to the Bloom section instead of the whole screen.
// Layers (back to front): fog (WebGL) > blurred crystals > veil > sharp crystals > rose (in Bloom) > sharp crystals in front.
const KITE=[[.44,.193],[.51,.158],[.38,.224]];
const BASE=["#ffffff","#e8edf5","#cfd8e6","#aebbd0","#9fb0cc"];
const DEF_LIGHT=[.55,.68,.95];
const CFG={rMin:1,rRange:7,power:2.6,blurFrac:.22,fall:[14,38],wind:[12,36]};
const SIZE_K=.4;
const FS=`precision highp float;
uniform vec2 u_res,u_off,u_lp;uniform float u_time,u_k,u_sp,u_rr;uniform vec3 u_col;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/u_res;float asp=u_res.x/u_res.y;vec2 p=vec2(uv.x*asp,uv.y);
 vec2 s=p+u_off;
 vec2 q=vec2(fbm(s*1.3+vec2(0.,u_time*.01)),fbm(s*1.3+vec2(5.2,1.3)));
 float f=fbm(s*1.7+q*1.7);
 float d=smoothstep(.3,.9,f)*mix(1.1,.6,uv.y);
 vec3 col=vec3(.03,.035,.047)*d;
 vec2 lp=vec2(u_lp.x*asp,u_lp.y);
 vec2 dv=p-lp;float dist=max(length(dv)-u_rr*.55,0.);float r=.2+.4*u_sp;
 float beam=.75+.5*noise(vec2(atan(dv.y,dv.x)*6.,u_time*.04));
 float near=exp(-dist*dist/(r*r*.6)),far=exp(-dist/(r*1.7));
 float scat=(.1+1.15*d)*(near*.95+far*.6)*beam;
 vec3 soft=u_col*.55+vec3(.42,.46,.56)*.22;
 vec3 tint=mix(u_col,soft,smoothstep(0.,1.,dist/(r*3.2)));
 col+=tint*scat*u_k*.75;
 col=1.-exp(-col*1.55);
 col+=(hash(gl_FragCoord.xy+fract(u_time))-.5)/200.;
 gl_FragColor=vec4(col,1.);
}`;
type Particle={blur:boolean;layer:number;r:number;al:number;vy:number;vx:number;amp:number;fr:number;ph:number;rot:number;rs:number;fs:number;fp:number;tw:number;tp:number;ta:number;x:number;y:number;ci:number;si:number};
type Api={setTint:(c:string|null)=>void};
export default function BloomFx({tint,rose}:{tint:string|null;rose:RefObject<SVGSVGElement|null>}){
const box=useRef<HTMLDivElement>(null),fg=useRef<HTMLCanvasElement>(null),c0=useRef<HTMLCanvasElement>(null),c1=useRef<HTMLCanvasElement>(null),c2=useRef<HTMLCanvasElement>(null);
const api=useRef<Api|null>(null);
useEffect(()=>{
 const bx=box.current,fgc=fg.current,a=c0.current,b=c1.current,c=c2.current;if(!bx||!fgc||!a||!b||!c)return;
 const fogCv:HTMLCanvasElement=fgc,cvs=[a,b,c],ctxs=cvs.map(v=>v.getContext("2d")),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(ctxs.some(x=>!x))return;const CX=ctxs as CanvasRenderingContext2D[];
 const rnd=(lo:number,hi:number)=>lo+Math.random()*(hi-lo);
 const hx=(h:string)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const lift=(v:number[])=>{const m=Math.max(...v)||1;return v.map(x=>Math.round(x*215/m))};
 const cl01=(x:number)=>Math.min(1,Math.max(0,x)),ease=(x:number)=>x*x*(3-2*x);
 let W=0,H=0,DPR=1,PS:Particle[]=[],sprites:Record<string,HTMLCanvasElement>={},tint:string|null=null,last=0,raf=0,visible=true;
 const N=()=>Math.round(Math.min(650,Math.max(220,W*H/1000)));
 function makeSprite(rgb:number[],k:number[],blur:boolean){
  const S=blur?128:96,cv=document.createElement("canvas");cv.width=cv.height=S;const g=cv.getContext("2d")!;
  const L=S*(blur?.5:.92),[f,w]=k,hw=w*L,h=S/2,col=`rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  g.fillStyle=col;
  if(blur){g.shadowColor=col;g.shadowBlur=S*.1;g.shadowOffsetX=S*2;g.translate(h-S*2,h)}else g.translate(h,h);
  for(let i=0;i<(blur?2:1);i++){g.beginPath();g.moveTo(0,-L/2);g.lineTo(hw,L/2-f*L);g.lineTo(0,L/2);g.lineTo(-hw,L/2-f*L);g.closePath();g.fill()}
  return cv}
 const assign=(p:Particle,nc:number)=>{p.ci=(Math.random()*nc)|0;p.si=((Math.random()*3)|0)+(p.blur?3:0)};
 function buildSprites(){
  sprites={};const cols=BASE.map(hx);if(tint){const t=lift(hx(tint));cols.push(t,t)}
  cols.forEach((rgb,ci)=>KITE.forEach((k,si)=>{sprites[ci+"_"+si]=makeSprite(rgb,k,false);sprites[ci+"_"+(si+3)]=makeSprite(rgb,k,true)}));
  PS.forEach(p=>assign(p,cols.length))}
 function spawn(p:Particle,init:boolean){
  const m=p.r*2+20;
  if(init){p.x=rnd(-m,W*1.4);p.y=rnd(-m,H)}
  else if(Math.random()<.7){p.y=-m;p.x=rnd(0,W+H*.6)}
  else{p.x=W+m;p.y=rnd(-m,H*.7)}}
 function mk(init:boolean):Particle{
  const blur=Math.random()<CFG.blurFrac,u=Math.pow(Math.random(),CFG.power);
  const r=blur?rnd(5,16):CFG.rMin+u*CFG.rRange,mult=blur?1.5:.7+(1-u)*.6;
  const p:Particle={blur,layer:blur?0:(Math.random()<.128?2:1),r,al:blur?rnd(.1,.3):rnd(.4,.95)*(1-u*.35),
   vy:rnd(CFG.fall[0],CFG.fall[1])*mult,vx:-rnd(CFG.wind[0],CFG.wind[1])*mult,
   amp:rnd(3,12)*(blur?1.5:.4+u),fr:rnd(.08,.25),ph:rnd(0,6.28),
   rot:rnd(0,6.28),rs:rnd(-.8,.8),fs:rnd(.4,1.4),fp:rnd(0,6.28),
   tw:rnd(.3,1.1),tp:rnd(0,6.28),ta:rnd(.1,.3),x:0,y:0,ci:0,si:0};
  spawn(p,init);assign(p,BASE.length+(tint?2:0));return p}
 const build=(n:number)=>{PS=Array.from({length:n},()=>mk(true));PS.sort((x,y)=>x.r-y.r)};
 // Fog lit from the rose (WebGL; skipped silently if unavailable)
 let fgl:WebGLRenderingContext|null=null,FU:Record<string,WebGLUniformLocation|null>={};
 let lightAmt=.4,lightAmtTgt=.4,fogOff=[0,0],lightCol=[...DEF_LIGHT],lightTgt=[...DEF_LIGHT];
 try{
  fgl=fgc.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});
  if(fgl){
   const sh=(t:number,src:string)=>{const o=fgl!.createShader(t)!;fgl!.shaderSource(o,src);fgl!.compileShader(o);return o};
   const pr=fgl.createProgram()!;
   fgl.attachShader(pr,sh(fgl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
   fgl.attachShader(pr,sh(fgl.FRAGMENT_SHADER,FS));fgl.linkProgram(pr);
   if(!fgl.getProgramParameter(pr,fgl.LINK_STATUS))fgl=null;
   else{fgl.useProgram(pr);
    const bf=fgl.createBuffer();fgl.bindBuffer(fgl.ARRAY_BUFFER,bf);fgl.bufferData(fgl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),fgl.STATIC_DRAW);
    const la=fgl.getAttribLocation(pr,"a");fgl.enableVertexAttribArray(la);fgl.vertexAttribPointer(la,2,fgl.FLOAT,false,0,0);
    for(const n of ["u_res","u_off","u_time","u_k","u_sp","u_col","u_lp","u_rr"])FU[n]=fgl.getUniformLocation(pr,n)}}
 }catch{fgl=null}
 function fogResize(){ // half resolution: fog is soft, so it stays cheap on phones
  if(!fgl)return;const sc=Math.min(devicePixelRatio||1,2)*.5;
  fogCv.width=Math.max(2,Math.round(W*sc));fogCv.height=Math.max(2,Math.round(H*sc));fgl.viewport(0,0,fogCv.width,fogCv.height);fgl.uniform2f(FU.u_res,fogCv.width,fogCv.height)}
 function setLight(){
  lightAmtTgt=tint?1:.4;if(reduce)lightAmt=lightAmtTgt;
  lightTgt=tint?lift(hx(tint)).map(v=>v/255):[...DEF_LIGHT];if(reduce)lightCol=[...lightTgt]}
 function renderFog(dt:number,gust:number,T:number){
  if(!fgl)return;
  if(dt){fogOff[0]+=dt*.09*gust;fogOff[1]+=dt*.015;for(let i=0;i<3;i++)lightCol[i]+=(lightTgt[i]-lightCol[i])*Math.min(1,dt*1.1);lightAmt+=(lightAmtTgt-lightAmt)*Math.min(1,dt*1.5)}
  const k=(reduce?1:ease(cl01(T/3.5))*(.95+.05*Math.sin(T*.9)))*lightAmt,sp=reduce?1:ease(cl01(T/8));
  const sv=rose.current,br=bx!.getBoundingClientRect();
  if(sv){const rb=sv.getBoundingClientRect(),D=sv.clientWidth||sv.getBoundingClientRect().width;
   fgl.uniform2f(FU.u_lp,(rb.left+rb.width/2-br.left)/W,1-(rb.top+rb.height/2-br.top)/H);fgl.uniform1f(FU.u_rr,.485*D/H)}
  fgl.uniform2f(FU.u_off,fogOff[0],fogOff[1]);fgl.uniform1f(FU.u_time,T);fgl.uniform1f(FU.u_k,k);fgl.uniform1f(FU.u_sp,sp);
  fgl.uniform3f(FU.u_col,lightCol[0],lightCol[1],lightCol[2]);fgl.drawArrays(fgl.TRIANGLES,0,3)}
 function draw(dt:number,T:number){
  for(const x of CX){x.clearRect(0,0,W,H);x.globalCompositeOperation="lighter"}
  const gust=1+.35*Math.sin(T*.2)+.15*Math.sin(T*.53+1);
  renderFog(dt,gust,T);
  for(const p of PS){
   if(dt){p.x+=p.vx*gust*dt;p.y+=p.vy*dt;p.rot+=p.rs*dt*gust;if(p.y>H+p.r*2+20||p.x<-p.r*2-20)spawn(p,false)}
   const sw=Math.sin(T*p.fr+p.ph)*p.amp,tw=1+Math.sin(T*p.tw+p.tp)*p.ta;
   const sx=p.blur?1:Math.max(.12,Math.abs(Math.cos(T*p.fs+p.fp)));
   const R=p.r*SIZE_K*(p.blur?1.84:1),e=Math.min(1,Math.max(0,p.y/70),Math.max(0,(H-p.y)/70)),cx=CX[p.layer];
   cx.globalAlpha=Math.min(1,p.al*tw*(p.blur?1:.5+.5*sx))*e;
   cx.setTransform(DPR,0,0,DPR,0,0);cx.translate(p.x+sw,p.y+sw*.4);cx.rotate(p.rot);cx.scale(sx,1);
   const s=sprites[p.ci+"_"+p.si];if(s)cx.drawImage(s,-R,-R,R*2,R*2)}
  for(const x of CX){x.setTransform(DPR,0,0,DPR,0,0);x.globalAlpha=1;x.globalCompositeOperation="source-over"}}
 function frame(t:number){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||.016);last=t;draw(dt,t/1000)}
 function start(){cancelAnimationFrame(raf);raf=0;if(!visible||document.hidden)return;if(reduce)draw(0,0);else{last=performance.now();raf=requestAnimationFrame(frame)}}
 function stop(){cancelAnimationFrame(raf);raf=0}
 function resize(){
  const w=bx!.clientWidth,h=bx!.clientHeight;if(!w||!h)return;
  DPR=Math.min(2,devicePixelRatio||1);W=w;H=h;
  for(const v of cvs){v.width=Math.round(W*DPR);v.height=Math.round(H*DPR)}
  fogResize();build(N());buildSprites();if(reduce)draw(0,0)}
 api.current={setTint:(col:string|null)=>{tint=col;setLight();buildSprites();if(reduce)draw(0,0)}};
 const ro=new ResizeObserver(()=>resize());ro.observe(bx);
 const io=new IntersectionObserver(([x])=>{visible=x.isIntersecting;visible?start():stop()});io.observe(bx);
 const vc=()=>{document.hidden?stop():start()};document.addEventListener("visibilitychange",vc);
 resize();start();
 return()=>{stop();ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",vc);api.current=null}
},[rose]);
useEffect(()=>{api.current?.setTint(tint)},[tint]);
return <>
<div ref={box} aria-hidden className="bfx pointer-events-none absolute inset-0 overflow-hidden">
<canvas ref={fg} className="bfx-c"/><canvas ref={c0} className="bfx-c"/><div className="bfx-veil"/><canvas ref={c1} className="bfx-c"/></div>
<canvas ref={c2} aria-hidden className="bfx-c bfx-top"/>
</>}
