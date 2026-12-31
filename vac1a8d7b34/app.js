// Akio : décors peints à caméra fixe, personnages en 3D par-dessus
import * as T from 'three';
import * as W from './world.js';
import {makeChar} from './hero3d.js';
import {HERO} from './hero.js';
import {LIN} from './lin.js';
import {LIEUX} from './cartes.js';
import {Peuple} from './peuple.js';
import {makeBoutiques} from './boutiques.js';
const {U,TEX,V,C,ss,mix,FU,SOL}=W,$=i=>document.getElementById(i),Q=new URLSearchParams(location.search),essai=Q.has('test');
const avance=p=>{$('b').style.width=p+'%'};
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,1);R.autoClear=false;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,16/9,1,60);
const sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{near:.5,far:60});sun.shadow.normalBias=.014;sun.shadow.bias=-.0006;const hemi=new T.HemisphereLight('#fff','#888',1.4);scene.add(sun,sun.target,hemi);
// ---------- textures
const IL=new T.ImageBitmapLoader();IL.setOptions({imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});
const image=async f=>{for(let k=0;;k++)try{return await IL.loadAsync(f)}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,400*(k+1)))}};
async function tex(f,o){const t=new T.Texture(await image(f));t.flipY=false;Object.assign(t,o);t.needsUpdate=true;return t}
const CLP={wrapS:T.ClampToEdgeWrapping,wrapT:T.ClampToEdgeWrapping},b64=(s,K)=>new K(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
const L={},VU=[];
function charger(n){return L[n]?Promise.resolve(L[n]):(charger[n]||=lieu(n).finally(()=>{charger[n]=null}))}
function menage(){for(const n of Object.keys(L))if(n!==ici.n&&!ici.portes.some(p=>p.vers==n)&&VU.indexOf(n)<VU.length-3){for(const t of[L[n].pl,L[n].dp]){t.source.data?.close?.();t.dispose()}delete L[n]}}
async function lieu(n){
  const [m,pl,dp]=await Promise.all([fetch(n+'.json').then(r=>{if(!r.ok)throw Error(n);return r.json()}),tex(n+'.webp',{...CLP,colorSpace:T.NoColorSpace,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,anisotropy:4}),tex(n+'_d.webp',{...CLP,colorSpace:T.NoColorSpace,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})]);
  const g=m.g,Z=b64(m.Z,Uint16Array),D=b64(m.D,Uint8Array),E=b64(m.L,Uint8Array),nx=g.nx,ny=g.ny;
  const lit=(A,k,o)=>(x,y)=>{const a=Math.max(0,Math.min(nx-1.001,(x-g.x0)/g.pas-.5)),b=Math.max(0,Math.min(ny-1.001,(y-g.y0)/g.pas-.5)),i=a|0,j=b|0,u=a-i,v=b-j,q=j*nx+i;return((A[q]*(1-u)+A[q+1]*u)*(1-v)+(A[q+nx]*(1-u)+A[q+nx+1]*u)*v)*k+o};
  const c=m.cam,p=new T.Vector3(c.pos[0],c.pos[2],-c.pos[1]),l=new T.Vector3(c.look[0],c.look[2],-c.look[1]);
  const Q0=LIEUX[n],h0=lit(Z,.001,-5),d0=lit(D,.005,0),NV=Q0.niveaux||[],seg=(q,x,y)=>{const dx=q[2]-q[0],dy=q[3]-q[1],t=Math.max(0,Math.min(1,((x-q[0])*dx+(y-q[1])*dy)/(dx*dx+dy*dy)));return[t,Math.hypot(x-q[0]-t*dx,y-q[1]-t*dy)]};
  return L[n]={n,...Q0,c,p,l,pl,dp,haut:(x,y,k=0)=>{if(!k)return h0(x,y);const N=NV[k-1];let z=N.z;for(const q of N.pont||[]){const[t]=seg(q,x,y);z+=q[5]*t-q[6]*Math.sin(Math.PI*t)}return z},dist:(x,y,k=0)=>{if(!k)return d0(x,y);const N=NV[k-1];let m=-1;for(const[a,b,c,d]of N.sol)m=Math.max(m,Math.min(x-a,b-x,y-c,d-y));for(const q of N.pont||[])m=Math.max(m,q[4]-seg(q,x,y)[1]);return Math.max(0,m)},clair:lit(E,.01,0)}}
// ---------- composition : plaque + profondeur + personnages + ombres
let RT;const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const PROF=`uniform highp sampler2D dep;uniform vec2 dT,zz;
float zP(vec2 p){vec4 d=texelFetch(dep,ivec2(clamp(p,vec2(0.),vec2(.9999))*dT),0);float q=(floor(d.r*255.+.5)*16.+floor(d.g*255./17.+.5))/4095.;return q<.0003?1e4:1./(q*(1./zz.x-1./zz.y)+1./zz.y);}`;
const cu={pl:{value:null},dep:{value:null},ch:{value:null},cd:{value:null},sm:{value:null},nz:{value:null},dT:{value:new T.Vector2()},zz:{value:new T.Vector2()},off:{value:new T.Vector2()},sc:{value:new T.Vector2(1,1)},px:{value:new T.Vector2()},cp:{value:V()},cf:{value:V()},cr:{value:V()},cu_:{value:V()},f:{value:1},as:{value:1},nf:{value:new T.Vector2(1,60)},SM:{value:new T.Matrix4()},pA:{value:V()},pL:{value:V()},uT:U.time,vent:{value:0},feu:{value:new T.Vector4(0,0,0,0)},omb:{value:1},ex:{value:1},noir:{value:1},ec:{value:1},brC:{value:V()},bk:{value:V(99,1,0)},sR:{value:new T.Vector2(.0068,.0035)},par:{value:V()}};
const comp=new T.ShaderMaterial({uniforms:cu,vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:`#include <packing>
varying vec2 u;uniform sampler2D pl,ch,cd,sm,nz;uniform vec2 off,sc,px,nf;uniform vec3 cp,cf,cr,cu_,pA,pL;uniform float f,as,uT,vent,omb,ex,noir,ec;uniform mat4 SM;uniform vec4 feu;uniform vec3 brC,bk;uniform vec2 sR;uniform vec3 par;`+PROF+`
float zC(vec2 q){return -perspectiveDepthToViewZ(texture2D(cd,q).r,nf.x,nf.y);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 ton(vec3 c){c*=1.12*ex*ec;float l=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(l),c,.80),0.)*vec3(.93,.90,.87);vec3 x=c*(1.+c*.10)/(1.+c*.62);c=mix(1.-exp(-c*1.45),x*1.18,.5);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.18);}
float pied(vec3 w,vec3 p){vec3 d=w-p;return exp(-dot(d.xz,d.xz)/.030)*smoothstep(.34,.0,abs(d.y));}
void main(){vec2 P=off+u*sc,P0=P;float z=zP(P);if(par.z>0.){z=1./(par.z+.9);float k=1./max(z,.05);float zz1=1./zz.x;for(int i=0;i<14;i++){float q=mix(zz1,0.,float(i)/13.);P=P0+par.xy*(q-par.z);z=zP(P);if(1./z>=q-zz1/26.)break;}for(int i=0;i<3;i++){P=P0+par.xy*(1./z-par.z);z=zP(P);}}vec3 ray=cf+(P.x*2.-1.)*f*as*cr+(P.y*2.-1.)*f*cu_,w=cp+ray*min(z,300.);
 float id=floor(texelFetch(dep,ivec2(clamp(P,vec2(0.),vec2(.9999))*dT),0).b*255./60.+.5);vec2 o=vec2(0.);float br=1.;
 float mt=.5/(min(z,300.)*f);
 if(vent>0.){float g=.55+.45*sin(uT*.55+w.x*.32-w.z*.2);
  if(id==1.)o=vec2(sin(uT*1.9+w.x*2.1+w.y*1.6)+.6*sin(uT*3.7+w.x*6.3+w.z*5.),.35*sin(uT*2.6+w.x*4.7+w.y*5.))*.011*g*mt;
  else if(id==3.)o=vec2(sin(uT*1.5+w.y*3.4+w.x*1.2)*.016*g,0.)*mt;
  else if(id==2.){vec2 n=texture2D(nz,w.xz*.35+vec2(.02,.05)*uT).rg+texture2D(nz,w.xz*.8-vec2(.03,.02)*uT).gr-1.;o=n*vec2(.10,.05)*mt;br=1.+smoothstep(.16,.36,n.x)*.9;}
  o.x/=as;}
 if(id==4.)br=1.+.07*sin(uT*7.1+w.x*3.)*sin(uT*3.3)+.04*sin(uT*13.7);
 vec3 c=lin((par.z>0.?textureLod(pl,P+o,0.):texture2D(pl,P+o)).rgb)*br;
 if(feu.w>0.){vec3 d=w-feu.xyz;float k=1./(1.+dot(d,d)*.9);c*=1.+vec3(1.,.62,.30)*k*feu.w*(.5*sin(uT*6.3)+.35*sin(uT*10.9+1.)+.3*sin(uT*17.3+2.));}
 // ombre portée des personnages sur le décor
 vec4 s=SM*vec4(w,1.);vec3 q=s.xyz/s.w;float sh=0.;if(all(greaterThan(q,vec3(0.)))&&all(lessThan(q,vec3(1.)))){float a0=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.283;for(int i=0;i<12;i++){float a=a0+float(i)*2.39996,r=sqrt((float(i)+.5)/12.)*sR.x;sh+=step(unpackRGBAToDepth(texture2D(sm,q.xy+vec2(cos(a),sin(a))*r))+sR.y,q.z);}sh/=12.;}
 float lm=dot(c,vec3(.3,.6,.1));sh*=omb*mix(.55,.85,smoothstep(.03,.22,lm));float ct=max(pied(w,pA),pied(w,pL))*.72;
 c*=mix(vec3(1.),vec3(.30,.30,.40),sh)*(1.-ct*(1.-.45*sh));
 vec3 col=pow(max(c,0.),vec3(1./2.2));
 vec4 h=texture2D(ch,u);float cv=1.-h.a;if(cv>.004){float zc=min(zC(u),min(min(zC(u+vec2(px.x,0.)),zC(u-vec2(px.x,0.))),min(zC(u+vec2(0.,px.y)),zC(u-vec2(0.,px.y)))))-.045;vec2 e=px*sc*.5;float v=step(zc,z)*.2+(step(zc,zP(P+e))+step(zc,zP(P-e))+step(zc,zP(P+vec2(e.x,-e.y)))+step(zc,zP(P+vec2(-e.x,e.y))))*.2;float bf=bk.z*(1.-exp(-max(zc-bk.x,0.)/bk.y));col=mix(col,mix(ton(h.rgb/cv),brC,bf),cv*v);}
 if(h.a>.93)col+=pow(max(h.rgb,0.),vec3(1./2.2))*smoothstep(.93,1.,h.a)*step(.004,h.r+h.g+h.b)*.55;
 vec2 g=(u-.5)*vec2(min(as*sc.x/sc.y,1.7)/1.7,1.);col*=1.-dot(g,g)*.30;col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.54)-.5)/255.;gl_FragColor=vec4(col*(1.-noir),1.);}`});
const plein=new T.Mesh(new T.PlaneGeometry(2,2),comp),sP=new T.Scene(),oc=new T.Camera();plein.frustumCulled=false;sP.add(plein);
// ---------- petites vies : pétales, poussière dans la lumière, fumée, papillons
const sV=new T.Scene();let vies=[];
const pm=()=>new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{uT:U.time,dep:cu.dep,dT:cu.dT,zz:cu.zz,off:cu.off,sc:cu.sc,noir:cu.noir,cd:cu.cd,ch:cu.ch,nf:cu.nf,A:{value:V()},B:{value:V()},ty:{value:0},hp:{value:1},rs:{value:new T.Vector2()}},
 vertexShader:`attribute vec4 gi;uniform float uT,ty,hp;uniform vec3 A,B;varying float z_,al,k;varying vec3 co;varying float an;void main(){vec3 S=B-A,p;k=gi.w;an=uT*(1.+gi.x*2.)+gi.w*40.;float sz;
 if(ty<.5){vec3 o=gi.xyz;o.y-=uT*(.05+.05*gi.x);o.x+=uT*.022+sin(uT*.7+gi.w*30.)*.03;o.z+=sin(uT*.5+gi.y*30.)*.03;o=fract(o);p=A+o*S;al=smoothstep(0.,.08,o.y)*smoothstep(1.,.9,o.y)*smoothstep(0.,.05,o.x)*smoothstep(1.,.95,o.x);sz=.045+.030*gi.z;co=k<.4?vec3(.50,.17,.07):k<.75?vec3(.44,.28,.11):vec3(.30,.25,.12);}
 else if(ty<1.5){vec3 o=fract(gi.xyz+vec3(sin(uT*.13+gi.w*20.)*.03,uT*.008*(gi.x-.4),cos(uT*.11+gi.w*9.)*.03));p=A+o*S;al=pow(max(sin(uT*(.4+gi.x*.6)+gi.w*70.),0.),1.5)*.62*smoothstep(0.,.1,o.y)*smoothstep(1.,.85,o.y);sz=.012+.014*gi.z;co=vec3(1.,.86,.60);}
 else{float a=fract(gi.w+uT*.055);float S_=B.x;p=A+vec3(a*.9+sin(a*7.+gi.x*6.)*.13*a,a*2.3,-a*.3)*S_;al=smoothstep(0.,.12,a)*pow(1.-a,1.6)*.20;sz=(.22+a*.85)*S_;co=vec3(.90,.88,.90);an=gi.x*6.;}
 vec4 m=viewMatrix*vec4(p,1.);z_=-m.z;gl_Position=projectionMatrix*m;gl_PointSize=max(1.5,sz*hp/z_);}`,
 fragmentShader:'uniform float ty,noir;uniform vec2 rs,off,sc,nf;uniform sampler2D cd,ch;varying float z_,al,k,an;varying vec3 co;'+PROF+`void main(){if(zP(off+gl_FragCoord.xy/rs*sc)<z_)discard;vec2 k_=gl_FragCoord.xy/rs;if(texture2D(ch,k_).a<.6){float d_=texture2D(cd,k_).r;if(nf.x*nf.y/(nf.y-d_*(nf.y-nf.x))<z_)discard;}vec2 q=gl_PointCoord*2.-1.;float a;if(ty<.5){float c=cos(an),s=sin(an);q=mat2(c,-s,s,c)*q;q.y/=max(.25,abs(cos(an*.7)));a=smoothstep(.95,.75,length(q*vec2(1.,1.7)));}else a=pow(max(1.-length(q),0.),ty<1.5?1.4:1.1);gl_FragColor=vec4(co*(ty<.5?.80+.2*q.x:1.),a*al*(1.-noir));}`});
function pts(n,ty,A,B){if(!n)return;const g=new T.BufferGeometry(),a=new Float32Array(n*4);for(let i=0;i<a.length;i++)a[i]=Math.random();if(ty==2)for(let i=0;i<n;i++)a[i*4+3]=i/n;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('gi',new T.BufferAttribute(a,4));const m=pm();m.uniforms.ty.value=ty;m.uniforms.A.value.set(...A);m.uniforms.B.value.set(...B);if(ty==1)m.blending=T.AdditiveBlending;const p=new T.Points(g,m);p.frustumCulled=false;sV.add(p);vies.push(p)}
const boite=b=>[[b[0],b[4],-b[3]],[b[1],b[5],-b[2]]];
let paps=[];
function peupler(l){for(const p of vies){sV.remove(p);p.geometry.dispose();p.material.dispose()}vies=[];for(const p of paps)scene.remove(p.g);paps=[];
  if(l.petales)pts(l.feuilles?Math.round(30*l.feuilles):0,0,...boite(l.petales));if(l.poussiere)pts(150,1,...boite(l.poussiere));for(const v of l.vapeurs||[])pts(14,2,[v[0],v[2],-v[1]],[v[3],0,0])}
// ---------- commandes
const inp={x:0,y:0,k:{},id:null,ox:0,oy:0};
{const c=$('c'),st=$('st'),r=56;const bouge=e=>{let dx=e.clientX-inp.ox,dy=e.clientY-inp.oy;const l=Math.hypot(dx,dy);if(l>r){inp.ox+=dx*(1-r/l)*.35;inp.oy+=dy*(1-r/l)*.35;dx*=r/l;dy*=r/l}st.style.setProperty('--x',dx+'px');st.style.setProperty('--y',dy+'px');inp.x=dx/r;inp.y=dy/r};
 c.addEventListener('pointerdown',e=>{if(inp.id!==null)return;inp.id=e.pointerId;try{c.setPointerCapture(e.pointerId)}catch(x){}inp.ox=e.clientX;inp.oy=e.clientY;st.style.left=e.clientX+'px';st.style.top=e.clientY+'px';st.classList.add('on');bouge(e)});c.addEventListener('pointermove',e=>{if(e.pointerId===inp.id)bouge(e)});
 const fin=e=>{if(e.pointerId!==inp.id)return;inp.id=null;inp.x=inp.y=0;st.classList.remove('on')};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);c.addEventListener('lostpointercapture',fin);c.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('keydown',e=>{inp.k[e.code]=1;if(/^Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>{inp.k[e.code]=0});addEventListener('blur',()=>{inp.k={}})}
function lire(){let x=inp.x,y=inp.y,run=Math.hypot(x,y)>.82;const k=inp.k,kx=(k.ArrowRight||k.KeyD?1:0)-(k.ArrowLeft||k.KeyA?1:0),ky=(k.ArrowDown||k.KeyS?1:0)-(k.ArrowUp||k.KeyW?1:0);if(kx||ky){const l=Math.hypot(kx,ky);x=kx/l;y=ky/l;run=!!(k.ShiftLeft||k.ShiftRight)}
 for(const g of(navigator.getGamepads?navigator.getGamepads():[])||[]){if(!g||!g.connected)continue;let a=g.axes[0]||0,b=g.axes[1]||0;const B=i=>g.buttons[i]&&g.buttons[i].pressed;if(B(14))a=-1;if(B(15))a=1;if(B(12))b=-1;if(B(13))b=1;const l=Math.hypot(a,b);if(l>.2){const m=Math.min(1,l);x=a/l*m;y=b/l*m;run=m>.88||B(0)||B(1)||B(7)}}
 return{x,y,l:Math.min(1,Math.hypot(x,y)),run}}
// ---------- Akio et Lin
let hero,lin,ici,loup=false,bout=null;const ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),RA=.21;
const me={x:0,y:0,vx:0,vy:0,v:0,yaw:0,turn:0,auto:null},li={x:0,y:0,vx:0,vy:0,v:0,yaw:0,turn:0,lk:0};let trace=[],bloque=null,monte=null,arme=true,fondu=null,noir=1,vue={x:.5,y:.5};
function glisse(o,nx,ny,r){const D=(x,y)=>ici.dist(x,y,o.n||0);for(let k=0;k<4;k++){const d=D(nx,ny);if(d>=r)break;const e=.05,gx=D(nx+e,ny)-D(nx-e,ny),gy=D(nx,ny+e)-D(nx,ny-e),l=Math.hypot(gx,gy);if(l<1e-4)break;const m=(r-d)*1.02;nx+=gx/l*m;ny+=gy/l*m}if(D(nx,ny)<r*.45)return;o.x=nx;o.y=ny}
function pas(o,dt,tx,ty,r){const k=1-Math.exp(-dt*(Math.hypot(tx,ty)>.05?11:13));o.vx+=(tx-o.vx)*k;o.vy+=(ty-o.vy)*k;const x=o.x,y=o.y;glisse(o,x+o.vx*dt,y+o.vy*dt,r);const rv=Math.hypot(o.x-x,o.y-y)/dt;o.v+=(Math.min(rv,7)-o.v)*(1-Math.exp(-dt*16));if(o.v<.03)o.v=0;
  if(Math.hypot(tx,ty)>.05){const a=ang(Math.atan2(tx,-ty)-o.yaw),m=Math.sign(a)*Math.min(Math.abs(a),dt*(7+Math.abs(a)*7));o.yaw=ang(o.yaw+m);o.turn+=(Math.max(-1,Math.min(1,m/dt*.12))-o.turn)*(1-Math.exp(-dt*9))}else o.turn*=Math.exp(-dt*9)}
function placer(n,p,yaw,a){ici=L[n];Object.assign(me,{x:p[0],y:p[1],vx:0,vy:0,v:0,yaw,turn:0,n:0,h:undefined,auto:a?{x:a[0],y:a[1],t:0}:null});monte=null;li.h=undefined;li.n=0;VU.splice(0,VU.length,...VU.filter(q=>q!=n),n);const s=Math.sin(yaw),c=Math.cos(yaw);Object.assign(li,{x:p[0]-.02,y:p[1]+.01,vx:0,vy:0,v:0,yaw,turn:0,at:a?.55:0});if(!a){let b=[p[0]+.8,p[1]+.35];if(ici.dist(...b)<.2)b=[p[0]-.8,p[1]+.35];li.x=b[0];li.y=b[1]}trace=[[li.x,li.y],[p[0],p[1]]];arme=false;poser(ici);cu.ec.value=ici.clair(me.x,me.y)*.5+.5;peupler(ici);gens(ici);menage();for(const p of ici.portes)charger(p.vers).catch(()=>{});cadre(1)}
function poser(l){cam.fov=l.c.fov;cam.position.copy(l.p);cam.up.set(0,1,0);cam.lookAt(l.l);cam.updateMatrixWorld();U.cam.value.copy(l.p);const S=V(l.soleil[0],l.soleil[2],-l.soleil[1]).normalize();W.SUN.copy(S);sun.color.set(l.coul);sun.intensity=l.i;hemi.color.set(l.ciel);hemi.groundColor.set(l.sol);hemi.intensity=l.hi;
  FU.uFd.value=0;FU.uAmb.value=1;FU.uSunC.value.set(sun.color.r,sun.color.g,sun.color.b);FU.uSunI.value=.8;FU.uKeyC.value.copy(FU.uSunC.value).multiplyScalar(l.i/Math.PI);FU.uKey.value=l.i*(sun.color.r+sun.color.g+sun.color.b)/3/Math.PI;FU.uLi.value=l.li;FU.uL.value.forEach((v,i)=>{const q=(l.lampes||[])[i];q?v.set(q[0],q[2],-q[1],q[3]):v.set(0,-99,0,0)});
  {const e=l.om||4.6,c=sun.shadow.camera;c.left=c.bottom=-e;c.right=c.top=e;c.updateProjectionMatrix();sun.shadow.normalBias=e>6?.03:.014;sun.shadow.bias=-.0005;cu.sR.value.set(.018/e,.0016)}{const b=l.brume;if(b){const t=x=>{const c=x*1.35*.72,q=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return Math.pow(Math.max(0,Math.min(1,q)),1/2.2)};cu.brC.value.set(t(b[0]),t(b[1]),t(b[2]));cu.bk.value.set(b[3],b[4],b[5])}else cu.bk.value.set(99,1,0)}
  cu.pl.value=l.pl;cu.dep.value=l.dp;cu.dT.value.set(l.c.W,l.c.H);cu.zz.value.set(l.c.zn,l.c.zf);cu.cp.value.copy(l.p);cu.cf.value.copy(l.l).sub(l.p).normalize();cu.cr.value.crossVectors(cu.cf.value,cam.up).normalize();cu.cu_.value.crossVectors(cu.cr.value,cu.cf.value);cu.f.value=Math.tan(l.c.fov*Math.PI/360);cu.as.value=l.c.W/l.c.H;cu.vent.value=l.vent;cu.omb.value=l.ombre;cu.ex.value=l.ex;l.feu?cu.feu.value.set(l.feu[0],l.feu[2],-l.feu[1],l.feu[3]):cu.feu.value.set(0,0,0,0);cu.par.value.set(0,0,0);FU.uNu.value=l.nuit?1:0}
function cadre(dt){const l=ici,W_=innerWidth,H_=innerHeight,ap=l.c.W/l.c.H,a=W_/H_;let sy=1/l.zoom,sx=sy*a/ap;if(sx>1){sx=1;sy=ap/a}const d=V(me.x,(me.h??l.haut(me.x,me.y,me.n||0))+.8,-me.y).sub(l.p),z=d.dot(cu.cf.value),px=.5+.5*d.dot(cu.cr.value)/(z*cu.f.value*ap),py=.5+.5*d.dot(cu.cu_.value)/(z*cu.f.value);
  const tx=Math.max(sx/2,Math.min(1-sx/2,px+Math.max(-.04,Math.min(.04,me.vx*.012)))),ty=Math.max(sy/2,Math.min(1-sy/2,py+.10*sy)),k=dt>=1?1:1-Math.exp(-dt*3.6);vue.x+=(tx-vue.x)*k;vue.y+=(ty-vue.y)*k;vue.x=Math.max(sx/2,Math.min(1-sx/2,vue.x));vue.y=Math.max(sy/2,Math.min(1-sy/2,vue.y));
  cu.off.value.set(vue.x-sx/2,vue.y-sy/2);cu.sc.value.set(sx,sy);cam.aspect=ap;cam.setViewOffset(ap*1000,1000,(vue.x-sx/2)*ap*1000,(1-vue.y-sy/2)*1000,sx*ap*1000,sy*1000)}
function maj(dt){U.time.value+=dt;const l=ici;let i=lire();
  if(fondu){fondu.t+=dt;if(!fondu.ok){noir=Math.min(1,fondu.t/.34);if(noir>=1&&!L[fondu.p.vers]){charger(fondu.p.vers).catch(()=>{});fondu.t=.34;cu.noir.value=1;return}if(noir>=1){fondu.ok=1;fondu.t=0;const p=fondu.p;placer(p.vers,p.p,p.yaw,p.a);bloque=i.l>.1?Math.atan2(i.x,i.y):null;maj2(dt,{x:0,y:0,l:0});return}}else{noir=1-Math.min(1,fondu.t/.5);if(noir<=0)fondu=null}}
  if(dit2||bout.ouverte)i={x:0,y:0,l:0};bout.maj();
  if(bloque!==null){if(i.l<.15||Math.abs(ang(Math.atan2(i.x,i.y)-bloque))>.9)bloque=null;else i={x:0,y:0,l:0}}maj2(dt,i)}
// à l'échelle : chaque main et chaque pied tient un barreau, puis passe au suivant
const v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),qa=new T.Quaternion(),qb=new T.Quaternion();
function membre(par,ha,ba,bo,cible,pole,w){if(w<=0)return;hero.root.updateMatrixWorld(true);v3.copy(cible);par.worldToLocal(v3);v3.sub(ha.position);v1.copy(ba.position);v2.copy(bo.position);const l1=v1.length(),l2=v2.length(),d=Math.max(.03,Math.min((l1+l2)*.985,v3.length()));v3.normalize();v5.copy(pole).addScaledVector(v3,-pole.dot(v3)).normalize();const c=(l1*l1+d*d-l2*l2)/(2*l1*d),h=Math.sqrt(Math.max(0,1-c*c));v4.copy(v3).multiplyScalar(l1*c).addScaledVector(v5,l1*h);v3.multiplyScalar(d).sub(v4).normalize();qa.setFromUnitVectors(v1.normalize(),v4.normalize());qb.setFromUnitVectors(v2.normalize(),v3);qb.premultiply(qa.clone().invert());ha.quaternion.slerp(qa,w);ba.quaternion.slerp(qb,w)}
const PB=[V(.55,-1,.15),V(-.55,-1,.15)],PJ=[V(.28,0,1),V(-.28,0,1)],cib=V();
function prise(w){const e=monte.e,B=hero.B,z0=e.pied[2]??ici.haut(e.bas[0],e.bas[1],e.de),z1=e.tete[2]??ici.haut(e.haut[0],e.haut[1],e.a),P=.30,h=me.h-z0,sx=Math.cos(me.yaw),sz=-Math.sin(me.yaw);hero.st.idl=null;hero.st.it=9;
  const mx=(a,b)=>a+(b-a)*w,cr=(o,dec,haut,lat,ret)=>{const u=h/(2*P)+dec,b=Math.floor(u),f=u-b,q=(b+ss(.52,1,f)-dec)*2*P,z=z0+q+haut,l=Math.sin(Math.PI*ss(.52,1,f)),t=(z-z0)/(z1-z0),x=e.pied[0]+(e.tete[0]-e.pied[0])*t-e.dir[0]*(ret+.07*l),y=e.pied[1]+(e.tete[1]-e.pied[1])*t-e.dir[1]*(ret+.07*l);return o.set(x+sx*lat,z,-y+sz*lat)};
  for(const k of['hips','spine','chest'])B[k].rotation.set(mx(B[k].rotation.x,k=='hips'?.04:.05),mx(B[k].rotation.y,0),mx(B[k].rotation.z,(k=='hips'?.05:-.03)*Math.sin(h/(2*P)*6.283)));B.neck.rotation.x=mx(B.neck.rotation.x,-.12);B.head.rotation.x=mx(B.head.rotation.x,-.22);
  membre(B.chest,B.uaL,B.faL,B.haL,cr(cib,0,1.17,.115,.02),PB[0],w);membre(B.chest,B.uaR,B.faR,B.haR,cr(cib,.5,1.17,-.115,.02),PB[1],w);
  membre(B.hips,B.thL,B.shL,B.ftL,cr(cib,.5,.30,.085,.075),PJ[0],w);membre(B.hips,B.thR,B.shR,B.ftR,cr(cib,0,.30,-.085,.075),PJ[1],w);
  for(const q of['L','R']){B['ha'+q].rotation.set(mx(B['ha'+q].rotation.x,-.35),0,0);B['ft'+q].rotation.x=mx(B['ft'+q].rotation.x,-(B['th'+q].rotation.x+B['sh'+q].rotation.x)-.05)}B.skFL.rotation.x=mx(B.skFL.rotation.x,-.45);B.skFR.rotation.x=mx(B.skFR.rotation.x,-.45)}
// monter et descendre une échelle, main après main
function grimper(dt,i){const e=monte.e,z0=ici.haut(e.bas[0],e.bas[1],e.de),z1=ici.haut(e.haut[0],e.haut[1],e.a),H=z1-z0,u=Math.max(-1,Math.min(1,Math.abs(i.y)>.25?-i.y:i.x*e.dir[0]));monte.v=(monte.v||0)+((Math.abs(u)>.2?u*(i.run?1.55:1.05):0)-(monte.v||0))*(1-Math.exp(-dt*12));monte.t+=monte.v*dt/H;monte.h+=monte.v*dt;const t=Math.max(0,Math.min(1,monte.t)),a=.07,b=.90,mx=(p,q,f)=>p+(q-p)*f,k=t<a?0:t>b?1:(t-a)/(b-a),f=t<a?ss(0,1,t/a):1,g=t>b?ss(0,1,(t-b)/(1-b)):0,rc=.26;
  let x=mx(e.pied[0],e.tete[0],k)-e.dir[0]*rc,y=mx(e.pied[1],e.tete[1],k)-e.dir[1]*rc,z=mx(z0,z1-.12,k);x=mx(mx(e.bas[0],x,f),e.haut[0],g);y=mx(mx(e.bas[1],y,f),e.haut[1],g);z=mx(z,z1,g);me.x=x;me.y=y;me.h=z;me.vx=me.vy=0;me.v=0;me.turn=0;const w=Math.atan2(e.dir[0],-e.dir[1]);me.yaw=ang(me.yaw+ang(w-me.yaw)*Math.min(1,dt*12));monte.k=f*(1-g);
  if(monte.t<=0&&monte.v<=0){me.n=e.de;me.x=e.bas[0];me.y=e.bas[1];monte=null}else if(monte.t>=1&&monte.v>=0){me.n=e.a;me.x=e.haut[0];me.y=e.haut[1];monte=null}}
function maj2(dt,i){const l=ici;let tx=0,ty=0;
  if(me.auto){const a=me.auto,dx=a.x-me.x,dy=a.y-me.y,d=Math.hypot(dx,dy);a.t+=dt;if(d<.12||a.t>2.2||(i.l>.2&&a.t>.5))me.auto=null;else{tx=dx/d*1.45;ty=dy/d*1.45}}
  if(!me.auto&&i.l>.1&&!(fondu&&!fondu.ok)){const v=i.run?l.course*(loup?1.22:1):mix(.75,l.marche,Math.min(1,i.l/.8)),n=Math.hypot(i.x,i.y);tx=i.x/n*v;ty=-i.y/n*v;aide(0)}
  if(fondu&&!fondu.ok){tx=me.vx;ty=me.vy}
  if(monte)grimper(dt,i);else{pas(me,dt,tx,ty,RA);if(!fondu&&i.l>.3&&!me.auto)for(const e of l.echelles||[]){const u=i.x*e.dir[0]-i.y*e.dir[1],w=Math.max(u,-i.y*.9);if(me.n==e.de&&Math.hypot(me.x-e.bas[0],me.y-e.bas[1])<.36&&w>.45){monte={e,t:0,h:0};break}if(me.n==e.a&&Math.hypot(me.x-e.haut[0],me.y-e.haut[1])<.40&&(u<-.5||(!e.dir[1]&&i.y>.6))){monte={e,t:1,h:0};break}}}
  // Lin suit les pas de son frère
  {const seule=me.n||monte;const q=trace[trace.length-1];if(!seule&&Math.hypot(me.x-q[0],me.y-q[1])>.12){trace.push([me.x,me.y]);if(trace.length>80)trace.shift()}
   let s=0,c=trace[trace.length-1];const suivi=1.25;for(let k=trace.length-1;k>0;k--){s+=Math.hypot(trace[k][0]-trace[k-1][0],trace[k][1]-trace[k-1][1]);c=trace[k-1];if(s>suivi)break}
   const D=Math.hypot(me.x-li.x,me.y-li.y);let lx=0,ly=0;if(li.at>0)li.at-=dt;else if(seule){}else if(D>(li.v>.1?1.15:1.75)){const dx=c[0]-li.x,dy=c[1]-li.y,d=Math.hypot(dx,dy);if(d>.05){const v=Math.min(l.course*1.05,Math.max(1.1,(D-.9)*2.6));lx=dx/d*v;ly=dy/d*v;if(d<.25&&s<suivi){lx=(me.x-li.x)/D*v;ly=(me.y-li.y)/D*v}}}
   else if(D<.55){const e=D>.01?1/D:0,sx=e?(li.x-me.x)*e:1,sy=e?(li.y-me.y)*e:0;lx=sx*1.3;ly=sy*1.3}
   pas(li,dt,lx,ly,.17);const lk=li.v<.2&&D>.3?ang(Math.atan2(me.x-li.x,-(me.y-li.y))-li.yaw):0;if(li.v<.2&&Math.abs(lk)>1.1&&D>.5)li.yaw=ang(li.yaw+Math.sign(lk)*Math.min(Math.abs(lk)-1.05,dt*2.6));li.lk+=(Math.max(-.9,Math.min(.9,lk))-li.lk)*(1-Math.exp(-dt*4));lin.root.visible=!(li.at>0)}
  const pA=V(me.x,monte?me.h:l.haut(me.x,me.y,me.n),-me.y),pL=V(li.x,l.haut(li.x,li.y),-li.y);me.h=monte||me.h===undefined||Math.abs(me.h-pA.y)>.8?pA.y:me.h+(pA.y-me.h)*(1-Math.exp(-dt*14));li.h=li.h===undefined||Math.abs(li.h-pL.y)>.8?pL.y:li.h+(pL.y-li.h)*(1-Math.exp(-dt*14));pA.y=me.h;pL.y=li.h;
  SOL.f=monte?()=>pA.y:(x,z)=>l.haut(x,-z,me.n);hero.update(dt,pA,me.yaw,me.v,me.turn,0);
  if(monte)prise(monte.k);
  SOL.f=(x,z)=>l.haut(x,-z,0);lin.update(dt,pL,li.yaw,li.v,li.turn,0,li.v<.2?li.lk:null);U.hero.value.copy(pA);cu.pA.value.copy(pA);cu.pL.value.copy(lin.root.visible?pL:pA);
  sun.target.position.copy(pA);sun.target.position.y+=.6;{const q=2*(l.om||4.6)/2048*8;sun.target.position.x=Math.round(sun.target.position.x/q)*q;sun.target.position.z=Math.round(sun.target.position.z/q)*q}sun.position.copy(sun.target.position).addScaledVector(W.SUN,30);
  cu.ec.value+=(l.clair(me.x,me.y)*.5+.5-cu.ec.value)*(1-Math.exp(-dt*3));gensMaj(dt);cadre(dt);
  // portes
  if(!fondu){const p=!monte&&!me.n&&l.portes.find(p=>me.x>p.r[0]&&me.x<p.r[1]&&me.y>p.r[2]&&me.y<p.r[3]);if(!p)arme=true;else if(arme&&!me.auto&&me.vx*p.d[0]+me.vy*p.d[1]>.1)fondu={t:0,p}}
  cu.noir.value=noir}
function dessine(){R.setRenderTarget(RT);R.clear();R.render(scene,cam);cu.sm.value=sun.shadow.map&&sun.shadow.map.texture;const SC=sun.shadow.camera;cu.SM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(SC.projectionMatrix).multiply(SC.matrixWorldInverse);cu.nf.value.set(cam.near,cam.far);R.setRenderTarget(null);R.render(sP,oc);const hp=RT.height/(2*Math.tan(cam.fov*Math.PI/360)*cu.sc.value.y);for(const p of vies){p.material.uniforms.hp.value=hp;p.material.uniforms.rs.value.set(RT.width,RT.height)}R.render(sV,cam)}
// ---------- habitants
let PE=null,GE=[],PEc={},erm=null,hab=null,ours=null,HG=null,paroles=null;const MP={p:V()};
async function gens(l){GE=[];if(PE){PE.g.visible=false;PE=null}if(erm)erm.root.visible=false;if(HG)HG.visible=false;paroles=null;bulle();
  if(l.gens){let P=PEc[l.n];if(!P){const n={};for(const g of l.gens)n[g.k]=(n[g.k]||0)+1;const gr=new T.Group();scene.add(gr);P=PEc[l.n]=new Peuple(gr,n);P.pret=P.charge()}P.g.visible=true;await P.pret;if(ici!==l)return;GE=l.gens.map((g,i)=>{const o={ph:i*1.7,b:(i*.37+.13)%1,mv:0,lk:0,s:1,...g};if(o.m=='va'){o.i=0;o.t=0;o.x=o.l[0][0];o.y=o.l[0][1];o.a=0}o.a0=o.a;return o});PE=P}
  if(l.ermite){if(!erm){const[{ERMITE},a,b]=await Promise.all([import('./ermite.js'),tex('clothe.webp',{...CLP,colorSpace:T.SRGBColorSpace,anisotropy:4}),tex('facee.webp',{...CLP,colorSpace:T.SRGBColorSpace,anisotropy:4})]);TEX.clothe=a;TEX.facee=b;const fc=(t,x,s,y0,y1,e)=>({t,m:[1/(.24*s*x),1/(.24*s),-1.17/.24+y1],e:[e[0]/.24,e[1]/.24,(e[2]-1.17)/.24,(e[3]-1.17)/.24]});erm=makeChar(ERMITE,{ermite:true,cloth:'clothe',cm:[1.2,1.6],fur:['#b8663a','#4b3a32'],face:{body:fc('facee',1,.87,0,(1.229-1.455/.87)/.24,[.0255,.0640,1.3425,1.3585])}});erm.setForm(0);scene.add(erm.root)}if(ici!==l){erm.root.visible=false;return}erm.root.visible=true;erm.o=l.ermite;erm.a=l.ermite.a;paroles={x:l.ermite.x,y:l.ermite.y,nom:'Maître Kogen, l’ermite',img:'p_ermite.webp',t:DIA,t2:DI2}}
  if(l.spectres){if(!hab){const[{makeHabitants},{makeMaitre,PAROLES,PAR2}]=await Promise.all([import('./habitants.js'),import('./lumieres.js'),tex('clothe.webp',{...CLP,colorSpace:T.SRGBColorSpace,anisotropy:4}).then(t=>{TEX.clothe=t})]);HG=new T.Group();scene.add(HG);hab=makeHabitants(HG,MP,[]);ours=makeMaitre(HG,MP,hab);ours.P=[PAROLES,PAR2]}HG.visible=ici===l;if(ici!==l)return;paroles={x:3.15,y:.35,nom:'Le maître des lumières',img:'p_maitre.webp',t:ours.P[0],t2:ours.P[1]}}}
function gensMaj(dt){const l=ici,t=U.time.value;MP.p.set(me.x,me.h||0,-me.y);
  if(PE){PE.begin();for(const o of GE){let x=o.x,y=o.y,z=o.z,tilt=0,br=0,nod=0;const D=Math.hypot(me.x-x,me.y-y),memo=(o.n||0)==(me.n||0)&&!monte;
    if(o.m=='va'){const q=o.l,b=q[(o.i+1)%q.length],bc=o.b===1||q.length>3&&Math.hypot(q[0][0]-q[q.length-1][0],q[0][1]-q[q.length-1][1])<3.2;let n=o.i+(o.sg||1);if(bc)n=(o.i+1)%q.length;else if(n<0||n>=q.length){o.sg=-(o.sg||1);n=o.i+o.sg}const c=q[n],dx=c[0]-x,dy=c[1]-y,d=Math.hypot(dx,dy);const fa=dx*(me.x-x)+dy*(me.y-y)>0,stop=D<.85&&fa||o.pa>0;if(o.pa>0)o.pa-=dt;const v=stop?0:o.v;o.w=(o.w||0)+(v-(o.w||0))*Math.min(1,dt*6);if(d<.12){o.i=n;if(!bc&&(n==0||n==q.length-1)&&o.v<1.6)o.pa=2+3*o.b}else{o.x+=dx/d*o.w*dt;o.y+=dy/d*o.w*dt;const w=Math.atan2(dx,-dy);if(o.w>.1)o.a=ang(o.a+ang(w-o.a)*Math.min(1,dt*5))}o.ph+=dt*o.w*5.2/(o.s||1);o.mv=Math.min(1,o.w/.8);tilt=.035*o.mv+(o.v>1.8?.10*o.mv:0);x=o.x;y=o.y}
    else if(o.m=='riz'){const c=(t*.33+o.b*7)%1,pl=ss(0,.35,c)*(1-ss(.55,.95,c)),rep=Math.sin(t*.11+o.b*40)>.86;o.ph+=dt;tilt=rep?.03:.30+.34*pl;br=rep?0:.12*pl*Math.sin(t*9+o.b*9);nod=rep?-.2:-.12}
    else{nod=.07*Math.max(0,Math.sin(t*1.4+o.b*40));br=.05*Math.sin(t*1.1+o.b*30)}
    if(z===undefined||o.m=='va')z=l.haut(x,y,o.n||0);if(o.as)z=-o.as;const a=ang(Math.atan2(me.x-x,-(me.y-y))-o.a),lk=o.m!='riz'&&D<3.6&&Math.abs(a)<1.7&&memo?Math.max(-.95,Math.min(.95,a)):(o.mv<.1?.38*Math.sin(t*.33+o.b*40)*Math.sin(t*.12+o.b*9):0);o.lk+=(lk-o.lk)*Math.min(1,dt*3);
    if(memo&&D<.44&&D>.01&&o.m!='riz'&&!o.as){const k=.44/D;glisse(me,x+(me.x-x)*k,y+(me.y-y)*k,RA*.8)}
    PE.put(o.k,D<4?3:9,x,z+Math.abs(Math.cos(o.ph))*.024*o.mv,-y,o.a+(o.mv<.1&&o.m!='riz'?.06*Math.sin(t*.37+o.b*30):0),o.s,{ph:o.ph,mv:o.mv,b:o.b,look:o.lk,nod,br,tilt,roll:o.mv>.1?.018*Math.sin(o.ph)*o.mv:.008*Math.sin(t*1.1+o.b*12),sy:1+(o.mv<.1?.006*Math.sin(t*1.8+o.b*20):0)})}PE.end()}
  if(erm&&erm.root.visible){const o=erm.o,D=Math.hypot(me.x-o.x,me.y-o.y),a=ang(Math.atan2(me.x-o.x,-(me.y-o.y))-erm.a);if(D<4)erm.a=ang(erm.a+a*Math.min(1,dt*1.4));SOL.f=(x,z)=>l.haut(x,-z,0);erm.update(dt,V(o.x,l.haut(o.x,o.y),-o.y),erm.a,0,0,0,D<6?Math.max(-.8,Math.min(.8,a)):0);if(D<.6&&D>.01)glisse(me,o.x+(me.x-o.x)/D*.6,o.y+(me.y-o.y)/D*.6,RA*.8)}
  if(HG&&HG.visible&&ours){const x0=MP.p.x,z0=MP.p.z;SOL.f=()=>0;hab.update(dt,cam.position);ours.update(dt,cam.position);if(MP.p.x!=x0||MP.p.z!=z0)glisse(me,MP.p.x,-MP.p.z,RA*.8)}
  const p=paroles,pr=p&&!dit2&&!bout.ouverte&&Math.hypot(me.x-p.x,me.y-p.y)<1.75;$('pa').classList.toggle('on',!!pr)}
// ---------- paroles
const DIA=['Approche, jeune loup. Avec moi, tu n’as rien à cacher.','Regarde mes pattes. En vieillissant, un hybride ne choisit plus sa forme. L’homme et l’animal se mêlent, et rien ne les sépare plus.','Les hommes m’ont chassé. Les animaux me craignent. Alors je vis ici, sous l’Arbre-Mère.','Ton temps viendra aussi. D’ici là, apprends à écouter le Souffle de la forêt.'],DI2=['Écoute la forêt, petit. Elle te répond déjà.'];
let dit2=null;function bulle(){dit2=null;$('di').classList.remove('on')}
function parler(){const p=paroles;if(dit2){dit2.i++;if(dit2.i>=dit2.t.length){p&&(p.vu=(p.vu||0)+1);bulle();return}}else{if(!p||Math.hypot(me.x-p.x,me.y-p.y)>1.75)return;dit2={t:p.vu?[p.t2[(p.vu-1)%p.t2.length]]:p.t,i:0};me.yaw=Math.atan2(p.x-me.x,-(p.y-me.y));$('dn').textContent=p.nom;$('dp').style.backgroundImage=`url(${p.img})`}$('dt').textContent=dit2.t[dit2.i];$('di').classList.add('on');$('pa').classList.remove('on')}
function mue(f=!loup){if(hero.st.tr||monte)return;loup=f;hero.st.want=loup?2:0;$('w').setAttribute('aria-pressed',loup);$('w').setAttribute('aria-label',loup?'Redevenir un garçon':'Se transformer en loup')}
$('w').onclick=()=>mue();
// ---------- partie enregistrée sur l'appareil
function partie(){try{const p=JSON.parse(localStorage.getItem('akio-partie')||'null');return p&&p.v==2&&LIEUX[p.lieu]&&isFinite(p.x+p.y)?p:null}catch(e){return null}}
function sauver(){if(essai||!ici||fondu||monte)return;try{localStorage.setItem('akio-partie',JSON.stringify({v:2,lieu:ici.n,x:me.x,y:me.y,n:me.n||0,yaw:me.yaw,loup,pieces:bout.pieces,sac:bout.sac,t:Date.now()}))}catch(e){}}
async function reprendre(p){await charger(p.lieu);placer(p.lieu,[p.x,p.y],p.yaw||0);if(p.n&&ici.niveaux&&ici.niveaux[p.n-1])me.n=p.n;if(ici.dist(me.x,me.y,me.n||0)<.05){const d=ici.portes[0];placer(p.lieu,entree(p.lieu),0)}bout.reprise(p.pieces,p.sac);if(p.loup){loup=true;hero.st.want=2;hero.setForm(2);$('w').setAttribute('aria-pressed',true)}}
const entree=n=>{for(const k in LIEUX)for(const p of LIEUX[k].portes)if(p.vers==n)return p.a;return[0,0]};
$('pa').onclick=parler;$('di').onclick=parler;addEventListener('keydown',e=>{if(e.repeat||!document.body.classList.contains('go')||e.target.closest?.('button'))return;if(/^(Enter|Space|KeyE)$/.test(e.code)){if(!bout.ouverte&&!bout.acheter())parler()}else if(e.code=='KeyF')mue();else if(e.code=='KeyI')bout.ouverte?bout.ferme():bout.voirSac()});
// ---------- écran
let dpr=+Q.get('q')||Math.min(devicePixelRatio||1,2),W0=0,H0=0;
function taille(){W0=innerWidth;H0=innerHeight;R.setPixelRatio(dpr);R.setSize(W0,H0,false);const w=Math.floor(W0*dpr),h=Math.floor(H0*dpr);if(RT){RT.dispose();RT.depthTexture.dispose()}RT=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:4});RT.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);cu.ch.value=RT.texture;cu.cd.value=RT.depthTexture;cu.px.value.set(1/w,1/h);if(ici)cadre(1)}
let dit=null;function aide(t){const a=$('ai');if(t){a.textContent=t;a.classList.add('on')}else if(a.classList.contains('on')&&!dit)dit=setTimeout(()=>a.classList.remove('on'),900)}
let der=0,som=0,nb=0;function boucle(t){requestAnimationFrame(boucle);const b=(t-der)/1000;der=t;if(document.hidden)return;if(innerWidth!=W0||innerHeight!=H0)taille();const d=Math.max(.001,Math.min(.05,b||.016));maj(d);dessine();if(b>0&&b<.25){som+=b;if(++nb>=60){const ms=som/nb*1000;som=nb=0;if(!fixe&&ms>24&&dpr>1.1){dpr=Math.max(1.1,dpr*.85);taille()}}}}
// ---------- accueil et options
const opt={q:'auto'};let fixe=false;function appOpt(){const m=devicePixelRatio||1;fixe=opt.q!='auto';dpr=+Q.get('q')||(opt.q=='fluide'?Math.min(m,1):Math.min(m,2));if(R&&hero)taille()}
{const g=k=>document.getElementById(k),o=g('o');try{Object.assign(opt,JSON.parse(localStorage.getItem('akio-options')||'{}'))}catch(e){}
 g('oq').value=opt.q;g('oq').addEventListener('input',()=>{opt.q=g('oq').value;appOpt();try{localStorage.setItem('akio-options',JSON.stringify(opt))}catch(e){}});o.firstElementChild.onsubmit=e=>e.preventDefault();
 const fin=()=>{o.classList.remove('on');g('opt').focus({preventScroll:true})};g('opt').onclick=()=>{o.classList.add('on');g('oq').focus({preventScroll:true})};g('ofin').onclick=fin;o.addEventListener('click',e=>{if(e.target===o)fin()});const cr=g('cr'),cfin=()=>{cr.classList.remove('on');g('cred').focus({preventScroll:true})};g('cred').onclick=()=>{cr.classList.add('on');g('cfin').focus({preventScroll:true})};g('cfin').onclick=cfin;cr.addEventListener('click',e=>{if(e.target===cr)cfin()});
 const MI=[...document.querySelectorAll('.mi')],vise=b=>{if(b.getAttribute('aria-disabled')=='true')return;MI.forEach(x=>x.classList.toggle('on',x===b))};for(const b of MI){b.addEventListener('pointerenter',()=>vise(b));b.addEventListener('focus',()=>vise(b));b.addEventListener('pointerdown',()=>vise(b))}
 const bouge=d=>{const L=MI.filter(b=>!b.disabled&&b.getAttribute('aria-disabled')!='true'),i=L.findIndex(b=>b.classList.contains('on'));if(L.length)L[(i+d+L.length)%L.length].focus({preventScroll:true})};
 addEventListener('keydown',e=>{if(document.body.classList.contains('go')||o.classList.contains('on')||cr.classList.contains('on'))return;if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();bouge(e.key=='ArrowDown'?1:-1)}});
 {let pv=[];const tour=()=>{if(document.body.classList.contains('go'))return;const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const k=[p.buttons[13]?.pressed||p.axes[1]>.6,p.buttons[12]?.pressed||p.axes[1]<-.6,p.buttons[0]?.pressed,p.buttons[1]?.pressed];if(k[3]&&!pv[3]){fin();cfin()}else if(!o.classList.contains('on')&&!cr.classList.contains('on')){if(k[0]&&!pv[0])bouge(1);if(k[1]&&!pv[1])bouge(-1);if(k[2]&&!pv[2])MI.find(b=>b.classList.contains('on'))?.click()}pv=k}requestAnimationFrame(tour)};tour()}
 g('l').addEventListener('keydown',e=>{if(!/^Arrow(Up|Down)$/.test(e.key))e.stopPropagation();if(e.key=='Escape'){if(cr.classList.contains('on'))cfin();else if(o.classList.contains('on'))fin()}});}
(async()=>{let n=0;const N=9,q=async p=>{const r=await p;avance(++n/N*92);return r},ch=(k)=>tex(k+'.webp',{...(k=='noise'?{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}:CLP),colorSpace:k=='noise'?T.NoColorSpace:T.SRGBColorSpace,anisotropy:4}).then(t=>{TEX[k]=t});
  await Promise.all([...['cloth','clothl','face','facew','facel','facelw','noise'].map(k=>q(ch(k))),q(charger('maison_ext')),q(charger(partie()?.lieu||'maison_int').catch(()=>{}))]);cu.nz.value=TEX.noise;
  const fc=(t,x,s,y0,y1,e)=>({t,m:[1/(.24*s*x),1/(.24*s),-1.17/.24+y1],e:[e[0]/.24,e[1]/.24,(e[2]-1.17)/.24,(e[3]-1.17)/.24]}),LH=(1.229-.763/.97)/.24;
  hero=makeChar(HERO,{cloth:'cloth',cm:[1,1.25],fur:['#978573','#e6d8c2'],hat:[.012,1.035,-.142],hs:1,col:{a:[.085,.86,.4667,.038],b:[.052,1.0,.6375,.036],d:[.915,1.150,.112,.015],k:['#74899b','#b3a184','#e6dfcf','#dcaf8b']},face:{human:{...fc('face',1,1,0,0,[.0215,.0720,1.2985,1.3385]),bo:[.300,.068]},wolf:fc('facew',1,1,0,0,[.0205,.0720,1.3000,1.3385])}});
  lin=makeChar(LIN,{lin:true,cloth:'clothl',cm:[.70,.875],fur:['#efeae2','#faf6ee'],hat:[.008,.675,-.115],hs:.74,col:{a:[.066,.525,.5209,.028],b:[.036,.625,.6727,.027],d:[.556,.722,.080,.011],k:['#d3989a','#dcb3ac','#f2ead8','#ecc29f']},face:{human:{...fc('facel',1,.97,0,LH,[.0245,.0700,1.3200,1.3725]),bo:[.452,.095]},wolf:fc('facelw',1.03,.97*.86,0,(1.25-(.763+.021*.97-.004)/(.97*.86))/.24,[.0245,.0710,1.3215,1.3730])}});
  bout=makeBoutiques({me,lieu:()=>ici.n,occupe:()=>!!(dit2||fondu||monte),sauver});hero.setForm(0);lin.setForm(0);hero.st.want=lin.st.want=0;scene.add(hero.root,lin.root);taille();placer('maison_ext',[1.3,-4.0],.35);maj(.016);R.compile(scene,cam);dessine();avance(100);
  window.J={taille,bout,mue,partie,sauver,charger,parler,get loup(){return loup},get GE(){return GE},get monte(){return monte},get PE(){return PE},get HG(){return HG},me,li,maj,dessine,placer,inp,L,cu,cam,hero,lin,R,get ici(){return ici},set noir(v){noir=v;cu.noir.value=v},get noir(){return noir},set vue(v){Object.assign(vue,v)}};
  if(essai){window.READY=1;$('l').remove();document.body.classList.add('go');return}
  // ---------- page de garde
  appOpt();avance(100);const b=$('start'),ld=$('load');b.disabled=false;b.querySelector('span').textContent='Nouvelle partie';
  let parti=false;const jouer=async neuf=>{if(parti)return;parti=true;document.activeElement?.blur();if(neuf){bout.reprise(15,{});placer('maison_int',[.25,.35],0);noir=1;fondu={t:0,ok:1};aideDebut()}else{const p=partie();b.disabled=true;try{await reprendre(p)}catch(e){placer('maison_ext',[1.3,-4],.35)}noir=1;fondu={t:0,ok:1}}document.body.classList.add('go');der=performance.now();requestAnimationFrame(boucle);setInterval(sauver,8000);addEventListener('visibilitychange',()=>{if(document.hidden)sauver()});addEventListener('pagehide',sauver)};
  const aideDebut=()=>aide(matchMedia('(pointer:coarse)').matches?'Glisse le doigt pour marcher. Pousse plus loin pour courir.':'Flèches pour marcher, Maj pour courir, F pour se transformer.');
  b.onclick=()=>jouer(true);if(partie()){ld.removeAttribute('aria-disabled');ld.onclick=()=>jouer(false)}window.READY=1;
})().catch(e=>{console.error(e);window.FAIL=1;$('m').textContent='Le chargement n’a pas abouti. Vérifie la connexion, puis recharge la page.'});
