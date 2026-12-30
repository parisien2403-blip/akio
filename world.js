// Le monde : relief, sentier, rivière, végétation, constructions
import * as T from 'three';
import {decor} from './decor.js';
export const SIZE=380, N=380, WATER=-1.0;
export const SUN=new T.Vector3(.74,.66,.30).normalize();
export const FU={uF1:{value:new T.Vector3()},uF2:{value:new T.Vector3()},uF3:{value:new T.Vector3()},uFd:{value:1},uKey:{value:1},uKeyC:{value:new T.Vector3(1,1,1)},uSunC:{value:new T.Vector3(1,.86,.6)},uSunI:{value:1},uAmb:{value:1},uLi:{value:0},uTL:{value:null},uTk:{value:0},uNu:{value:0},uL:{value:Array.from({length:5},()=>new T.Vector4(0,-99,0,0))}};export const lamps=[];
export const U={time:{value:0},hero:{value:new T.Vector3()},sun:{value:SUN},cam:{value:new T.Vector3()},wind:{value:1},shR:{value:30}};
// ---------- outils
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R0=rng(4),P=new Float32Array(65536);for(let i=0;i<65536;i++)P[i]=R0();
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export{ss,mix};
export function vn(x,y){const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const g=(i,j)=>P[((i&255)<<8)|(j&255)];return mix(mix(g(X,Y),g(X+1,Y),u),mix(g(X,Y+1),g(X+1,Y+1),u),v)*2-1}
export const fbm=(x,y,o=4)=>{let a=0,w=.5;for(let i=0;i<o;i++){a+=w*vn(x,y);x=x*2.03+17.1;y=y*2.03+9.2;w*=.5}return a};
const spline=(p,n)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],0,q[1]))).getSpacedPoints(n).map(v=>[v.x,v.z]);
export const PATH=spline([[8,168],[6,142],[7,122],[3,104],[-4,88],[-1,72],[8,56],[13,40],[7,22],[-4,6],[-8,-10],[-1,-28],[9,-44],[11,-62],[2,-80],[-7,-98],[-5,-116],[-3,-134]],220);
export const TREE=[-27,-3];
export const PT=spline([[-7,-8],[-12,-6.5],[-17,-7],[-20.5,-5.5]],24);
export const CAB=[-14.5,108],HUT=[-15.5,-22],DIEU=[34,10],CHEF=[-112,59],info={};
const SITES=[[...CAB,7.5],[...HUT,6],[...DIEU,11]],PC=[[[4,106],[-3,108],[-9.5,107.5]],[[-4.5,-18.5],[-8.5,-20],[-11,-20.6]],[[12.5,37],[18,27],[24,17],[26.5,12.5]]].map(p=>spline(p,14));
export const LANES=[[[-49,82],[-58,80],[-72,74],[-88,66],[-104,60.5]],[[-64,78],[-69,90],[-80,100],[-94,105]],[[-74,73],[-76,60],[-84,48],[-97,41]],[[-88,66],[-92,79],[-87,92],[-80,100]],[[-72,74],[-65,62],[-60,50]],[[-97,41],[-104,33],[-112,30]],[[-92,79],[-101,76],[-110,76],[-119,82]],[[-80,100],[-69,105],[-58,100]],[[-94,105],[-104,112],[-114,110]]].map((p,i)=>spline(p,[26,16,18,14,14,10,14,13,12][i]));
// ---- la ville maudite : vallée cachée derrière une crête
export const VV={x:124,z:14,a:31,b:73,y:12},VP=spline([[13,40],[22,45],[36,47.5],[52,49],[68,54],[84,58],[99,58],[111,53],[119,46],[121,38]],70),VS=spline([[121,42],[121,32],[121.5,20],[123,6],[122,-8],[123,-22],[127,-35],[128,-44]],80);
export const inV=(x,z)=>{if(x<58)return 9;const a=Math.atan2((z-VV.z)/VV.b,(x-VV.x)/VV.a);return Math.hypot((x-VV.x)/VV.a,(z-VV.z)/VV.b)*(1+.05*Math.sin(a*5+1)+.03*Math.sin(a*11))};
export const vsX=z=>{let b=VS[0],d=1e9;for(let i=0;i<VS.length-1;i++){const[p,q]=VS[i],[u,v]=VS[i+1];if((z-q)*(z-v)<=0)return p+(u-p)*(z-q)/((v-q)||1)}return z>VS[0][1]?VS[0][0]:VS[VS.length-1][0]};
export const vF=z=>VV.y+.035*Math.max(0,Math.min(85,40-z));// niveau de la rue
export const RIZ={x0:127,w:3.1,h:.78,n:8,z0:49,z1:80};export const rizX=(k,z)=>RIZ.x0+k*RIZ.w+1.0*Math.sin(z*.13+k*.5)+.5*Math.sin(z*.31+k*1.7);
export const inRiz=(x,z)=>z>RIZ.z0-1&&z<RIZ.z1+1&&x>rizX(0,z)-.6&&inV(x,z)<1.0;
function villeY(x,z){let h=vF(z);const o=x-vsX(z);if(z<44){const a=Math.abs(o);h+=ss(12.0,13.2,a)*3.4+ss(20.5,22,a)*4.2;h=mix(h,vF(z),ss(40,44,z)*(o<0?1:0))}
  if(z>42&&x>RIZ.x0-6){let k=0;for(;k<RIZ.n;k++)if(x<rizX(k,z)-.05)break;k=Math.max(0,k-1);const y=VV.y+k*RIZ.h;h=mix(h,y-(inRiz(x,z)?.16:0),ss(43,47,z))}
  return h}
// ---- le hameau des animaux : clairière cachée au fond de la forêt, ruisseau, cascade
export const HA={x:-86,z:-100,y:9},PV=spline([[1,-81],[-11,-86.5],[-25,-92],[-38,-91.5],[-50,-95.5],[-61,-97],[-71,-98],[-81,-99.5],[-90,-97.5],[-98,-92]],64),HL=[[[-84,-99.7],[-84.2,-104.5],[-87,-108.3],[-93,-108.2]],[[-90,-98],[-97,-103.8],[-99.5,-108]],[[-90.5,-97],[-90,-88],[-92,-79],[-95,-72]],[[-98,-92],[-105,-94],[-112,-99]],[[-81,-99.5],[-77,-91],[-76,-83]]].map(p=>spline(p,14)),ETANG=[-106,-116.5,6.6];
const SRP=[[-123,-134,15.8],[-117.5,-129,15.6],[-112.9,-124.9,15.4],[-111.2,-122.9,8.25],[-106,-116.5,8.25],[-100,-112.2,8.22],[-93,-111.5,8.15],[-86.5,-111.8,8.1],[-79,-107.5,8.0],[-73.8,-100,7.92],[-70.5,-91,7.8],[-67,-81,7.6],[-65.5,-75.5,7.4],[-65.6,-73,6.1],[-67,-66,5.9],[-68.6,-63.6,4.6],[-72,-56,4.4],[-74.2,-53.2,3.0],[-78,-44,2.7],[-79.6,-41.4,1.5],[-82.5,-31,1.2],[-83.4,-28.4,.0],[-86,-18,-.4],[-88.5,-9,-1.02]];
export const SR=(()=>{const c=new T.CatmullRomCurve3(SRP.map(q=>new T.Vector3(q[0],0,q[1])),false,'centripetal'),o=[],n=SRP.length-1;for(let i=0;i<n;i++)for(let k=0;k<8;k++){const v=c.getPoint((i+k/8)/n),t=k/8,st=Math.abs(SRP[i+1][2]-SRP[i][2])>1;o.push([v.x,v.z,mix(SRP[i][2],SRP[i+1][2],st?ss(.25,.85,t):t)])}o.push(SRP[n]);return o})();
export const ruis=(x,z)=>{let b=1e9,y=0;for(let i=0;i<SR.length-1;i++){const[a,c,p]=SR[i],[d,e,q]=SR[i+1],u=d-a,v=e-c;let t=((x-a)*u+(z-c)*v)/(u*u+v*v);t=t<0?0:t>1?1:t;const k=(x-a-t*u)**2+(z-c-t*v)**2;if(k<b){b=k;y=p+(q-p)*t}}b=Math.sqrt(b);const e=Math.hypot(x-ETANG[0],z-ETANG[1])-ETANG[2]+1.7+.7*Math.sin(Math.atan2(z-ETANG[1],x-ETANG[0])*3+1);if(e<b){b=e;y=8.25}return[b,y]};
info.geants=[[-82.5,-91,1.0,.6],[-97.6,-98.6,.95,2.2],[-107,-103.8,1.05,4],[-72.4,-107.2,1.0,1.1],[-64,-90,1.12,5],[-65.5,-104.2,1.05,3.1],[-97.5,-79.5,1.08,.2],[-75.5,-75.5,.95,2.7],[-93,-118.6,1.0,4.6],[-113.5,-91.5,1.0,1.9],[-44,-86,1.1,3.6],[-32.5,-98,1.0,.9],[-19,-83,1.05,5.4],[-53,-102.5,1.0,2.4],[-7.5,-93.5,.95,4.2]];
export const inHA=(x,z)=>Math.hypot(x-HA.x,z-HA.z);
export const haD=(x,z)=>{let b=dl(PV,x,z);for(const l of HL)b=Math.min(b,dl(l,x,z));return b};
// ---- les grandes rizières au bord du chemin
export const RZ={x0:19,w:10,n:4,rows:[[64.5,72.2],[73.2,80.6],[88.2,95.6],[96.6,104.4]],y:2.5},RL=spline([[-2,76],[6,79.5],[16,83.6],[38,84.6],[58,83.6],[65,76],[64,64],[60,51]],60);
export const inRZ=(x,z,m=0)=>x>RZ.x0-m&&x<RZ.x0+RZ.w*RZ.n+m&&z>RZ.rows[0][0]-m&&z<RZ.rows[3][1]+m;export const rzY=x=>RZ.y+.34*Math.max(0,Math.min(RZ.n-1,Math.floor((x-RZ.x0)/RZ.w)));
export const PP={z:-98.2,x0:-69.0,x1:-78.6,w:1.55,h:1.55,y0:0,y1:0};// pont de pierre
export const laneD=(x,z)=>{let b=1e9;for(const l of LANES)b=Math.min(b,dl(l,x,z));return b};
export const BR=spline([[-4,88],[-12,83.5],[-20,82],[-46,82],[-58,80],[-72,74],[-88,66]],70);
export const RIV=spline([[-24,230],[-28,170],[-31,125],[-33,82],[-38,48],[-56,20],[-92,-4],[-140,-22],[-230,-40]],160);
function dl(pts,x,z){let b=1e9;for(let i=0;i<pts.length-1;i++){const[a,c]=pts[i],[d,e]=pts[i+1],u=d-a,v=e-c;let t=((x-a)*u+(z-c)*v)/(u*u+v*v);t=t<0?0:t>1?1:t;const p=x-a-t*u,q=z-c-t*v,k=p*p+q*q;if(k<b)b=k}return Math.sqrt(b)}
export const pathD=(x,z)=>{let b=Math.min(dl(PATH,x,z),dl(BR,x,z),dl(PT,x,z));if(x>8)b=Math.min(b,dl(VP,x,z));if(x>90&&inV(x,z)<1)b=Math.min(b,Math.max(0,dl(VS,x,z)-3.4));for(const l of PC)b=Math.min(b,dl(l,x,z));if(x<-45&&z>0)b=Math.min(b,laneD(x,z));if(x<6&&z<-66)b=Math.min(b,haD(x,z));if(x>-8&&z>44)b=Math.min(b,dl(RL,x,z));return b};
export const river=(x,z)=>dl(RIV,x,z);
export const BRIDGE={x0:-20.5,x1:-45.5,z:82,w:1.75};
const VIL=[-78,70];
function base(x,z){ // grandes formes
  let h=2.2+2.2*fbm(x*.013+3,z*.013,3)+ss(60,-140,z)*8+ss(95,150,z)*2.5;
  const wall=Math.max(ss(78,185,x)*46*(.75+.5*vn(x*.02,z*.02)),ss(-132,-190,x)*44*(.75+.5*vn(x*.02+9,z*.02)),ss(-140,-190,z)*34*(.8+.4*vn(x*.03,4)),ss(158,190,z)*24);
  return h+wall}
function rawH(x,z){
  const pd=pathD(x,z),rd=river(x,z),b=base(x,z);
  const b0_=b>6?3.2:b;let h=b+(fbm(x*.055,z*.055,4)*2.6+fbm(x*.2,z*.2,3)*.55)*ss(1.6,9,pd);
  {const q=Math.hypot(x-TREE[0],z-TREE[1]);h=mix(h,mix(b,h,.25)+1.5*ss(9,1,q),ss(20,9,q))}
  const v=Math.hypot(x-VIL[0],z-VIL[1]);h=mix(h,mix(1.7,h,.14),ss(74,58,v));for(const[a,b_,R]of SITES)h=mix(h,mix(base(a,b_),h,.12)+(a>0?.6:0),ss(R+8,R,Math.hypot(x-a,z-b_)));
  h-=.13*ss(1.9,.9,pd);
  if(x>46){const e=inV(x,z),vp=dl(VP,x,z),py=mix(b0_,VV.y,ss(54,97,x));if(e<2.2){h=Math.max(h,mix(h,VV.y+17+5*fbm(x*.05,z*.05,3)+3*fbm(x*.17,z*.17,2),ss(1.10,1.34,e)*ss(2.1,1.5,e)*ss(66,88,x)));h=mix(h,villeY(x,z)+.25*fbm(x*.2,z*.2,2)*ss(3,8,Math.abs(x-vsX(z)))*(inRiz(x,z)?0:1),ss(1.14,1.0,e))}
    if(e>.95||x<98)h=mix(h,mix(b0_,py,1),ss(6.8,3.2,vp+1.2*vn(x*.2,z*.2))*(x<100?1:0))}
  const w=8.6+1.6*vn(x*.06,z*.06);h=mix(h,Math.min(h,1.1+(rd-w)*.13+.35*vn(x*.12,z*.12)),ss(w+17,w+3,rd));h=mix(h,-2.5-.5*vn(x*.15,z*.15),ss(w+2.2,w-3.6,rd));
  if(x<-38&&z<4){const e=inHA(x,z),pv=haD(x,z),[rs,yw]=ruis(x,z);if(e<64){const a=Math.atan2(z-HA.z,x-HA.x),k=ss(3.6,12,pv)*ss(4,13,rs),rg=ss(35,45,e+2.5*Math.sin(a*5)+2*vn(x*.09,z*.09))*(6.5+2.4*fbm(x*.07,z*.07,3));const v=HA.y+.55*fbm(x*.07+3,z*.07,3)*ss(2,7,pv)+rg*(e>34?Math.max(k,ss(26,20,Math.hypot(x+112,z+124))*ss(35,40,e)):1);h=mix(v,h,ss(48,62,e))}
    if(rs<15){const w_=1.95;h=mix(h,mix(yw+.42+Math.max(0,rs-w_)*.10,h,ss(w_+.5,w_+6.5,rs)),x<-109&&z<-121?ss(6,2.5,rs):1);h=mix(h,yw-.75,ss(w_+.35,w_-1.0,rs))}}
  if(x>4&&x<76&&z>50&&z<118){const m=Math.max(RZ.x0-x,x-RZ.x0-RZ.w*RZ.n,RZ.rows[0][0]-z,z-RZ.rows[3][1]);h=mix(h,rzY(x)+(m<0?((z>RZ.rows[1][1]+.5&&z<RZ.rows[2][0]-.5)?.12:-.30):.15),ss(9,.6,m))}
  if(rd>w+3&&h<-.35)h=-.35+(h+.35)*.1;
  return h}
export const H=new Float32Array((N+1)*(N+1));
const step=SIZE/N;
export function buildHeights(){for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)H[j*(N+1)+i]=rawH(i*step-SIZE/2,j*step-SIZE/2)}
export function ground(x,z){let u=(x+SIZE/2)/step,v=(z+SIZE/2)/step;u=Math.min(N-1e-3,Math.max(0,u));v=Math.min(N-1e-3,Math.max(0,v));const i=u|0,j=v|0,a=u-i,b=v-j,k=j*(N+1)+i,A=H[k],B=H[k+1],C=H[k+N+1],D=H[k+N+2];return a+b<1?A+(B-A)*a+(C-A)*b:D+(C-D)*(1-a)+(B-D)*(1-b)}
export const deckY=x=>{const t=(x-BRIDGE.x1)/(BRIDGE.x0-BRIDGE.x1);return t<0||t>1?-99:mix(DECK[1],DECK[0],t)+Math.sin(t*Math.PI)*2.35};
export const DECK=[0,0];
export const SOL={y:null}; // sol imposé pendant la cinématique
export function walkY(x,z){if(SOL.y!==null)return SOL.y;let g=ground(x,z);if(Math.abs(z-BRIDGE.z)<BRIDGE.w){const d=deckY(x);if(d>g-.6)g=Math.max(g,d)}if(x<-68&&x>-80&&z<-90&&z>-106){const d=ppY(x,z);if(d>g-.6)g=Math.max(g,d)}return g}
export const ppY=(x,z)=>{const t=(x-PP.x0)/(PP.x1-PP.x0),c=PP.z-(t-.5)*1.5;return t<0||t>1||Math.abs(z-c)>PP.w?-99:mix(PP.y0,PP.y1,t)+Math.sin(t*Math.PI)*PP.h};
export const slope=(x,z)=>{const e=.7;return Math.hypot(ground(x+e,z)-ground(x-e,z),ground(x,z+e)-ground(x,z-e))/(2*e)};
// ---------- matériaux : Lambert + brume aérienne, vent, translucidité
export const TEX={};
export const FOG=`
uniform vec3 uSun,uCam,uF1,uF2,uF3,uSunC,uKeyC;uniform float uFd,uSunI,uAmb,uLi,uKey;uniform vec4 uL[5];uniform sampler2D uTL;uniform float uTk;varying vec3 vW;
vec3 lampes(vec3 w){vec3 c=vec3(0.);if(uLi>.001)for(int i=0;i<5;i++){vec3 d=uL[i].xyz-w;float q=dot(d,d);c+=uL[i].w/(1.+q*.42)*exp(-q*.012);}c*=vec3(1.,.50,.17);if(uTk>.001){vec2 q=(w.xz-vec2(90.,-62.))/vec2(68.,152.);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float y=w.y-12.-.035*clamp(40.-w.z,0.,85.);vec3 a=texture2D(uTL,vec2(q.x*.5,q.y)).rgb,b=texture2D(uTL,vec2(q.x*.5+.5,q.y)).rgb;c+=mix(a,b,smoothstep(1.5,7.5,y))*smoothstep(26.,12.,y)*uTk;}}return c*uLi;}
vec3 aerial(vec3 c,vec3 w){vec3 d=w-uCam;float L=length(d);d/=L;float s=pow(max(dot(d,uSun),0.),3.);
 float hf=exp(-max(w.y-4.,0.)*.010);float f=1.-exp(-uFd*pow(L*.0047,1.18)*(.55+.6*hf));
 vec3 fc=mix(uF1,uF2,smoothstep(40.,420.,L));fc=mix(fc,uF3,s*.45);
 return mix(c,fc,clamp(f,0.,mix(.96,.56,smoothstep(90.,230.,w.y))));}`;
export const WIND=`uniform float uT;
vec3 wind(vec3 w,float k){float g=sin(w.x*.11+w.z*.07+uT*.9)*.5+.5;float a=sin(uT*1.7+w.x*.35+w.z*.23)+.5*sin(uT*3.9+w.x*1.3+w.y*.7);return vec3(a*(.35+g),.25*sin(uT*2.6+w.z*.9+w.x*.6),a*.5*(.3+g))*k;}`;
export function patch(m,o={}){
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{uT:U.time,uSun:U.sun,uCam:U.cam,uHero:U.hero,uShR:U.shR,...FU,...(o.uniforms||{})});
    s.vertexShader=(o.vpre||'')+'\nvarying vec3 vW;'+WIND+'\n'+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vert||''))
      .replace('#include <project_vertex>',`vec4 wp_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp_=instanceMatrix*wp_;
#endif
wp_=modelMatrix*wp_;${o.world||''} vW=wp_.xyz;vec4 mvPosition=viewMatrix*wp_;gl_Position=projectionMatrix*mvPosition;`)
      .replace('#include <worldpos_vertex>',`#if defined(USE_SHADOWMAP)||defined(USE_ENVMAP)
vec4 worldPosition=vec4(vW,1.);
#endif`);
    s.fragmentShader=FOG+(o.fpre||'')+'\n'+s.fragmentShader;
    if(o.color)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',o.color);
    if(o.alpha)s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',o.alpha);
    if(o.normal)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',o.normal);
    if(o.light)s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+o.light);
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',(o.out||'')+'\n#include <opaque_fragment>\ngl_FragColor.rgb+=diffuseColor.rgb*lampes(vW);gl_FragColor.rgb=aerial(gl_FragColor.rgb,vW);'+(o.tail||''));
  };
  m.customProgramCacheKey=()=>o.key||Math.random()+'';return m}
export function depthFor(tex,o){ // ombre portée découpée
  const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tex,alphaTest:.42,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.uniforms.uT=U.time;s.vertexShader=(o.vpre||'')+WIND+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vert||'')).replace('#include <project_vertex>',`vec4 wp_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp_=instanceMatrix*wp_;
#endif
wp_=modelMatrix*wp_;${o.world||''} vec4 mvPosition=viewMatrix*wp_;gl_Position=projectionMatrix*mvPosition;`)};
  m.customProgramCacheKey=()=>'d'+o.key;return m}
const TRI=`vec3 tri(sampler2D t,vec3 p,vec3 n,float s){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;return texture2D(t,p.zy*s).rgb*w.x+texture2D(t,p.xz*s).rgb*w.y+texture2D(t,p.xy*s).rgb*w.z;}
vec3 nmap(vec3 n,vec2 uv,vec2 t){vec3 a=dFdx(vW),b=dFdy(vW);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,n),q=cross(n,a);vec3 T=p*c.x+q*d.x,B=p*c.y+q*d.y;float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));return normalize(n+(T*t.x+B*t.y)*m);}
vec3 bump(vec3 n,float h,float k){vec3 dx=dFdx(vW),dy=dFdy(vW);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);vec3 g=sign(d)*(hx*r1+hy*r2)*k;return normalize(max(abs(d),1e-7)*n-g);}
float lum(vec3 c){return dot(c,vec3(.33));}`;
export const wrapLight=(k,t)=>`{float nl=dot(normal,directLight.direction);}`;
// ---------- géométrie
export class Geo{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.x=[];this.i=[];}
  add(g,col,M,x=0){g=g.index?g:g;const o=this.p.length/3,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,gc=g.attributes.color,v=new T.Vector3(),nm=M&&new T.Matrix3().getNormalMatrix(M);
    for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k);if(M)v.applyMatrix4(M);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(n,k);if(M)v.applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.u.push(u?u.getX(k):0,u?u.getY(k):0);if(gc)this.c.push(gc.getX(k)*col.r,gc.getY(k)*col.g,gc.getZ(k)*col.b);else this.c.push(col.r,col.g,col.b);this.x.push(typeof x=='function'?x(k):x)}
    if(g.index)for(let k=0;k<g.index.count;k++)this.i.push(o+g.index.getX(k));else for(let k=0;k<p.count;k++)this.i.push(o+k);return this}
  build(){const g=new T.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),s));f('position',this.p,3);f('normal',this.n,3);f('color',this.c,3);f('uv',this.u,2);f('aw',this.x,1);g.setIndex(this.i);return g}}
export const C=h=>new T.Color(h);
export const M4=(x,y,z,rx=0,ry=0,rz=0,s=1,sy,sz)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(s,sy??s,sz??s));
function limb(pts,rad,seg,uvs=1,flare){ // tronc / branche
  const c=new T.CatmullRomCurve3(pts),n=pts.length*4,fr=c.computeFrenetFrames(n),L=c.getLength(),p=[],nn=[],u=[],ix=[];
  for(let i=0;i<=n;i++){const t=i/n,q=c.getPointAt(t),r=rad(t);for(let j=0;j<=seg;j++){const a=j/seg*6.28318,f=1+(flare?flare(t,a):0),d=fr.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i],Math.sin(a));nn.push(d.x,d.y,d.z);d.multiplyScalar(r*f).add(q);p.push(d.x,d.y,d.z);u.push(j/seg*uvs,t*L*.22)}}
  for(let i=0;i<n;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);
  if(flare)g.computeVertexNormals();const a=g.attributes.position,b=g.attributes.normal;let s=0;for(let k=0;k<a.count;k+=7){const t=c.getPointAt(Math.floor(k/(seg+1))/n);s+=(a.getX(k)-t.x)*b.getX(k)+(a.getZ(k)-t.z)*b.getZ(k)}
  if(s<0&&flare){for(let k=0;k<ix.length;k+=3){const t=ix[k];ix[k]=ix[k+1];ix[k+1]=t}g.setIndex(ix);g.computeVertexNormals()}
  return g}
const V=(x,y,z)=>new T.Vector3(x,y,z);
class Cards{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.a=[];this.i=[]}
  // carte : centre, axe droit, axe haut, normale d'éclairage par sommet
  card(o,r,u,w,h,nf,ao,sway,piv=.5){const k=this.p.length/3;for(const[a,b]of[[-.5,0],[.5,0],[-.5,1],[.5,1]]){const v=o.clone().addScaledVector(r,a*w).addScaledVector(u,(b-piv)*h),n=nf(v);this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);this.u.push(a+.5,b);const s=typeof ao=='function'?ao(v):ao;this.c.push(s,s,s);this.a.push(sway*(typeof piv=='number'&&piv>.9?1-b:piv<.1?b:1))}this.i.push(k,k+1,k+2,k+2,k+1,k+3)}
  build(){const g=new T.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new T.Float32BufferAttribute(a,s));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);f('aw',this.a,1);g.setIndex(this.i);return g}}
function broadTree(seed,h,spread,lod,flat=1){
  const r=rng(seed),t=new Geo(),f=new Cards(),W=C('#ffffff'),lean=(r()-.5)*1.2,top=h*.52;
  t.add(limb([V(0,-.6,0),V(lean*.1,top*.3,.1),V(lean*.5,top*.7,-.1),V(lean,top,0)],q=>h*.036*(1-.5*q)*(1+(lod?.12:.55)*Math.exp(-q*14)),lod?6:11,2,(q,a)=>lod?0:.28*Math.exp(-q*10)*Math.sin(a*5+seed)),W);
  const bl=[],nb=lod==2?5:9;
  for(let i=0;i<nb;i++){const a=i*2.4+r()*.6,e=i/nb,R=spread*(i==0?0:(.62-.30*e)*(0.85+r()*.35)),y=h*(.50+.36*e*flat+r()*.05)+(i==0?h*.1:0),c=V(lean+Math.cos(a)*R,y,Math.sin(a)*R),s=spread*(.40+.12*r())*(1-.15*e);bl.push([c,s]);
    if(i&&lod<2)t.add(limb([V(lean*.75,top*(.62+.3*r()),0),V(lean+Math.cos(a)*R*.45,mix(top,y,.45),Math.sin(a)*R*.45),c],q=>h*.014*(1-.7*q),lod?3:6,1),W)}
  const cc=V(lean,h*.60,0),per=lod==2?9:lod?22:52,sz=lod==2?1.75:lod?1.18:.80;
  for(const[c,s]of bl)for(let k=0;k<per;k++){const y=1-2*(k+.5)/per,q=Math.sqrt(1-y*y),a=k*2.39996+r(),d=V(Math.cos(a)*q,y*.82,Math.sin(a)*q),o=c.clone().addScaledVector(d,s*(.74+.28*r()));if(d.y<-.55&&r()<.5)continue;
    const nn=d.clone().add(V((r()-.5)*1.3,(r()-.5)*1.3,(r()-.5)*1.3)).normalize(),rt=V(r()-.5,(r()-.5)*.6,r()-.5).cross(nn).normalize(),up=nn.clone().cross(rt),S=s*sz*(.85+.4*r());
    f.card(o,rt,up,S,S,v=>v.clone().sub(c).normalize().multiplyScalar(.65).add(v.clone().sub(cc).normalize().multiplyScalar(.5)).add(V(0,.18,0)).normalize(),v=>{const e=v.distanceTo(cc)/spread;return Math.min(1,.42+.40*ss(.2,1.05,e)+.30*ss(-s,s,v.y-c.y))},.5)}
  return[t.build(),f.build()]}
// ---- arbre géant : tronc cannelé, racines qui courent, branches maîtresses, houppier en nuages
export const GEB=[];
function giantTree(seed,lod){const r=rng(seed),t=new Geo(),f=new Cards(),W=C('#ffffff'),sg=lod==2?8:lod?14:34,kn=(q,a)=>lod==2?0:(.10*Math.sin(a*7+Math.sin(q*6)*1.2)+.055*Math.sin(a*13+q*7)+.035*Math.sin(a*23-q*11))*(1+1.5*Math.exp(-q*7))+.26*Math.exp(-q*12)*Math.sin(a*5+.6);
  t.add(limb([V(0,-.9,0),V(.12,2.2,.1),V(-.30,5.2,.22),V(.22,8.6,-.15),V(.05,12.0,.15),V(-.35,16.2,.1)],q=>1.62*(1-.60*q)*(1+.62*Math.exp(-q*17))*(1+.05*Math.sin(q*21)),sg,5,kn),W);
  const nr=lod==2?5:9;for(let i=0;i<nr;i++){const a=i*6.283/nr+.3*r(),c=Math.cos(a),s=Math.sin(a),l=3.0+r()*2.8,b=(r()-.5)*1.6,P=[V(c*.9,1.5+.5*r(),s*.9),V(c*1.75,.78,s*1.75),V(c*l*.68-s*b*.4,.30+.16*r(),s*l*.68+c*b*.4),V(c*l-s*b,.16,s*l+c*b),V(c*l*1.32-s*b*1.7,-.42,s*l*1.32+c*b*1.7)];t.add(limb(P,q=>.52*(1-.80*q)*(1+.08*Math.sin(q*23+i)),lod==2?5:lod?7:12,2,(q,k)=>lod?0:.13*Math.sin(k*3+q*9)+.05*Math.sin(k*7+q*17)),W);
    if(!lod&&i%2==0){const m=V(c*l*.68-s*b*.4,.26,s*l*.68+c*b*.4);t.add(limb([m,m.clone().add(V(-s*.8+c*.5,.05,c*.8+s*.5)),m.clone().add(V(-s*1.7+c*1.1,-.30,c*1.7+s*1.1))],q=>.17*(1-.75*q),7,1),W)}}
  const bl=[],B=[[1.0,8.6,7.6,13.2],[2.7,9.6,7.2,15.4],[4.3,8.0,8.0,12.4],[5.6,10.6,6.8,16.2],[.1,12.2,5.2,18.8],[3.4,13.0,4.8,19.6]];
  B.forEach(([a,y0,R,y1],i)=>{const c=Math.cos(a),s=Math.sin(a),k=(r()-.5)*2.2,P=[V(c*.5,y0,s*.5),V(c*R*.30-s*k*.3,mix(y0,y1,.22)+.3,s*R*.30+c*k*.3),V(c*R*.62-s*k,mix(y0,y1,.52),s*R*.62+c*k),V(c*R-s*k*.6,y1,s*R+c*k*.6)];if(lod==0&&seed==21&&!GEB[i])GEB[i]=P;const cv=new T.CatmullRomCurve3(P);t.add(limb(P,q=>(i>3?.40:.56)*(1-.72*q)*(1+.05*Math.sin(q*19)),lod==2?4:lod?7:12,2,(q,e)=>lod?0:.09*Math.sin(e*4+q*12)),W);bl.push([P[3],2.6+r()*.7]);
    for(let j=0;j<3;j++){const q=.42+.22*j,o=cv.getPoint(q),b=a+(j%2?1:-1)*(.8+.5*r()),L=2.6+1.8*r(),e=o.clone().add(V(Math.cos(b)*L,1.0+1.5*r(),Math.sin(b)*L));if(lod<2)t.add(limb([o,o.clone().lerp(e,.5).add(V(0,-.12,0)),e],u=>.20*(1-.72*u),lod?4:7,1),W);bl.push([e,1.9+r()*.8])}});
  bl.push([V(0,18.8,0),3.0]);const cc=V(0,14.6,0),per=lod==2?9:lod?26:72,sz=lod==2?1.5:lod?1.02:.60;
  bl.forEach(([c,s],n)=>{for(let k=0;k<per;k++){const y=1-2*(k+.5)/per,q=Math.sqrt(1-y*y),a=k*2.39996+n,d=V(Math.cos(a)*q,y*.62,Math.sin(a)*q),o=c.clone().addScaledVector(d,s*(.70+.34*r()));if(d.y<-.40&&r()<.55)continue;const nn=d.clone().add(V((r()-.5)*1.2,.25+(r()-.5)*1.0,(r()-.5)*1.2)).normalize(),rt=V(r()-.5,(r()-.5)*.5,r()-.5).cross(nn).normalize(),up=nn.clone().cross(rt),S=s*sz*(.80+.45*r());f.card(o,rt,up,S,S,v=>v.clone().sub(c).normalize().multiplyScalar(.75).add(v.clone().sub(cc).normalize().multiplyScalar(.35)).add(V(0,.25,0)).normalize(),v=>Math.min(1,.38+.36*ss(3,9,v.distanceTo(cc))+.36*ss(-s*.6,s*.6,v.y-c.y)),.55)}});
  return[t.build(),f.build()]}
function oldTree(seed,h,spread,lod){ // vieil arbre noueux : tronc tordu, racines, creux
  const[,fol]=broadTree(seed,h,spread,lod,.7),t=new Geo(),r=rng(seed+5),W=C('#ffffff'),sg=lod==2?6:lod?9:18,kn=(q,a)=>lod==2?0:.17*Math.sin(a*4+q*9)+.10*Math.sin(a*7-q*15)+.42*Math.exp(-q*11)*Math.sin(a*5+1);
  t.add(limb([V(0,-.7,0),V(.35,h*.10,.10),V(-.45,h*.24,.25),V(.25,h*.40,-.15),V(1.1,h*.58,.1)],q=>h*.085*(1-.62*q)*(1+.55*Math.exp(-q*13))*(1+.14*Math.sin(q*19)),sg,2,kn),W);
  const L=[[V(-.35,h*.25,.2),V(-1.7,h*.34,.7),V(-3.1,h*.38,.4),V(-4.5,h*.52,.9)],[V(.2,h*.38,-.1),V(1.8,h*.42,-1.0),V(3.2,h*.40,-1.7),V(4.6,h*.54,-1.9)],[V(.2,h*.34,.1),V(.9,h*.44,1.7),V(.6,h*.50,3.0),V(1.3,h*.62,3.9)],[V(0,h*.36,0),V(-1.0,h*.48,-1.6),V(-1.4,h*.60,-3.0)]];for(const p of L)t.add(limb(p,q=>h*.034*(1-.74*q)*(1+.12*Math.sin(q*16)),lod==2?4:lod?6:9,1,(q,a)=>lod?0:.12*Math.sin(a*3+q*12)),W);
  if(lod<2){for(let i=0;i<6;i++){const a=i*1.05+.4,c=Math.cos(a),s=Math.sin(a),l=1.7+r()*1.2;t.add(limb([V(c*.5,h*.075,s*.5),V(c*l*.62,.28,s*l*.62),V(c*l+s*.3,-.05,s*l-c*.3),V(c*l*1.35+s*.5,-.45,s*l*1.35-c*.5)],q=>h*.030*(1-.7*q),lod?5:8,1,(q,b)=>.12*Math.sin(b*3+q*7)),W)}
    for(const[y,a,k]of[[h*.21,.9,1],[h*.33,3.6,.7]]){const px=y<h*.25?-.25:.05,R=h*.071,c=Math.cos(a),s=Math.sin(a);t.add(new T.TorusGeometry(.30*k,.11*k,7,14),W,M4(px+c*R,y,.2+s*R,0,1.5708-a,0,1,1.25,1));t.add(new T.CircleGeometry(.30*k,14),C('#120c08'),M4(px+c*(R+.02),y,.2+s*(R+.02),0,1.5708-a,0,1,1.25,1))}}
  return[t.build(),fol]}
function cedarTree(seed,h,lod){
  const r=rng(seed),t=new Geo(),f=new Cards(),W=C('#ffffff'),rb=h*.030;
  t.add(limb([V(0,-.8,0),V(0,h*.12,0),V((r()-.5)*.5,h*.5,(r()-.5)*.5),V(0,h*.97,0)],q=>rb*(1-.93*q)*(1+(lod?.12:.55)*Math.exp(-q*26)),lod?7:14,3,(q,a)=>lod?0:(.34*Math.exp(-q*16)+.03)*Math.sin(a*6+seed+q*5)),W);
  const n=lod==2?38:lod?100:270,y0=.30;
  for(let i=0;i<n;i++){const e=(i+.5)/n,y=h*(y0+(1-y0)*Math.pow(e,.86)),a=i*2.39996+r()*.8,env=h*.155*Math.pow(1-e,.72)*(1+.25*Math.sin(e*31))*(.8+.4*r())+.35,dir=V(Math.cos(a),0,Math.sin(a));
    const o=dir.clone().multiplyScalar(env*(.15+.25*r())).add(V(0,y,0)),up=dir.clone().multiplyScalar(-1).add(V(0,.30+.5*e+r()*.25,0)).normalize(),rt=V(0,1,0).cross(dir).normalize().applyAxisAngle(up,(r()-.5)*1.5),S=(env*1.02+.55)*(lod==2?1.55:lod?1.10:.80);
    f.card(o,rt,up,S*1.06,S,v=>{const q=V(v.x,0,v.z).normalize();return q.multiplyScalar(.9).add(V(0,.42,0)).normalize()},v=>Math.min(1,.40+.62*ss(.1,1,Math.hypot(v.x,v.z)/(env+.3))),.5,.97);
    if(!lod&&i%9==0&&e<.55)t.add(limb([V(0,y,0),dir.clone().multiplyScalar(env*.35).add(V(0,y+.05,0)),dir.clone().multiplyScalar(env*.8).add(V(0,y-.4,0))],q=>.085*(1-.8*q),5,1),W)}
  if(!lod)for(let i=0;i<9;i++){const y=h*(.10+.022*i),a=i*2.4;t.add(limb([V(0,y,0),V(Math.cos(a)*(.7+r()*.8),y+.12,Math.sin(a)*(.7+r()*.8))],q=>.05*(1-.75*q),4,1),W)}
  return[t.build(),f.build()]}
function pineTree(seed,h,lod){const r=rng(seed),t=new Geo(),f=new Cards(),W=C('#ffffff'),L=h*.16,pt=[V(0,-.8,0),V(L*.35,h*.16,0),V(L*1.1,h*.38,L*.2),V(L*.5,h*.62,L*.35),V(L*.9,h*.90,0)],cv=new T.CatmullRomCurve3(pt);
  t.add(limb(pt,q=>h*.034*(1-.80*q)*(1+(lod?.12:.6)*Math.exp(-q*20)),lod?7:13,2,(q,a)=>lod?0:.10*Math.sin(a*5+q*8)+.16*Math.exp(-q*14)*Math.sin(a*5)),W);
  const n=lod==2?7:11;for(let i=0;i<n;i++){const e=(i+.5)/n,q=.40+.58*e,p=cv.getPoint(q),a=i*2.4+.7,R=h*(.30-.20*e)*(.75+.45*r()),c=p.clone().add(V(Math.cos(a)*R,h*.02+r()*h*.03,Math.sin(a)*R)),s=h*(.165-.055*e)*(.85+.3*r());if(lod<2)t.add(limb([p,p.clone().lerp(c,.5).add(V(0,-h*.012,0)),c],k=>h*.011*(1-.65*k),lod?4:7,1),W);
    const m=lod==2?12:lod?26:58,sz=lod==2?1.15:lod?.82:.56;for(let k=0;k<m;k++){const y=1-2*(k+.5)/m;if(y<-.55)continue;const u=Math.sqrt(1-y*y),b=k*2.39996+r(),d=V(Math.cos(b)*u,y*.34,Math.sin(b)*u),o=c.clone().addScaledVector(d,s*(.78+.25*r())),nn=V(d.x*.5+(r()-.5)*.5,.95,d.z*.5+(r()-.5)*.5).normalize(),rt=V(r()-.5,0,r()-.5).cross(nn).normalize(),up=nn.clone().cross(rt),S=s*sz*(.85+.4*r());f.card(o,rt,up,S,S,v=>V((v.x-c.x)/s*.55,.55+(v.y-c.y)/s*2.4,(v.z-c.z)/s*.55).normalize(),v=>Math.min(1,.42+.62*ss(-.30,.28,(v.y-c.y)/s)),.5)}}
  return[t.build(),f.build()]}
function bambooClump(seed,lod){const r=rng(seed),t=new Geo(),f=new Cards(),n=lod?5:7;
  for(let i=0;i<n;i++){const x=(r()-.5)*2.6,z=(r()-.5)*2.6,h=9+r()*5,a=r()*6.28,l=1.2+r()*1.6,c=C('#8fae4e').lerp(C('#c3b765'),r()*.5),top=q=>V(x+Math.cos(a)*l*q*q*q,h*q,z+Math.sin(a)*l*q*q*q);
    t.add(limb([top(0),top(.35),top(.7),top(1)],q=>{const k=(q*h*2.4)%1;return(.058*(1-.75*q))*(1+(k<.10?.22:0))},lod?4:7,1),c);
    const m=lod?6:15;for(let k=0;k<m;k++){const q=.36+.64*k/m,o=top(q),b=r()*6.28,rt=V(Math.cos(b),0,Math.sin(b)),S=(lod?2.7:1.75)*(1.1-.45*q)*(.8+.4*r());f.card(o,rt,V(-rt.z*.35,1,rt.x*.35).normalize(),S,S,v=>V(v.x-x,1.6,v.z-z).normalize(),.62+.4*q,.55,.70)}}
  return[t.build(),f.build()]}
function bush(seed,n=46,sz=.62,R_=.56,jt_=1.2){const r=rng(seed),f=new Cards();for(let k=0;k<n;k++){const y=(k+.5)/n,q=Math.sqrt(1-y*y),a=k*2.39996,b=1+.28*Math.sin(a*2+seed),d=V(Math.cos(a)*q*b,y*.78,Math.sin(a)*q*b),o=d.clone().multiplyScalar(R_*(.86+.2*r())),nn=d.clone().add(V((r()-.5)*jt_,(r()-.5)*jt_*.8,(r()-.5)*jt_)).normalize(),rt=V(r()-.5,(r()-.5)*.5,r()-.5).cross(nn).normalize();f.card(o,rt,nn.clone().cross(rt),sz,sz,v=>v.clone().add(V(0,.25,0)).normalize(),v=>.40+.62*ss(0,.7,v.y),.35)}return f.build()}
function fern(seed){const r=rng(seed),p=[],n=[],c=[],a=[],ix=[],K=11;for(let k=0;k<9;k++){const A=k/9*6.283+r()*.4,d=V(Math.cos(A),0,Math.sin(A)),rt=V(-d.z,0,d.x),L=.78+r()*.38;let o=V(d.x*.02,0,d.z*.02),e=1.22-r()*.18;
  for(let s=0;s<K;s++){const u=V(d.x*Math.cos(e),Math.sin(e),d.z*Math.cos(e)),t=(s+.5)/K,W=.20*L*Math.pow(Math.sin(Math.PI*Math.min(1,t*.84+.13)),.8),nv=V(-d.x*Math.sin(e)*.6,1,-d.z*Math.sin(e)*.6).normalize(),g=.42+.62*t;
    for(const q of[-1,1]){const i=p.length/3,b=o.clone().addScaledVector(u,L/K*(q>0?.1:.0)),w=L/K*.60,tip=b.clone().addScaledVector(rt,q*W).addScaledVector(u,W*.42).add(V(0,-W*.16,0)),m1=b.clone().addScaledVector(rt,q*W*.42).addScaledVector(u,W*.10-w*.55).add(V(0,W*.05,0)),m2=b.clone().addScaledVector(rt,q*W*.42).addScaledVector(u,W*.18+w*.62).add(V(0,W*.05,0));
      for(const[v,h]of[[b,.72],[m1,.92],[m2,1.12],[tip,1.18]]){p.push(v.x,v.y,v.z);n.push(nv.x+rt.x*q*.25,nv.y,nv.z+rt.z*q*.25);c.push(g*h,g*h,g*h);a.push(t*.32)}ix.push(i,i+1,i+2,i+2,i+1,i+3)}
    o.addScaledVector(u,L/K);e-=.165}}
  const g=new T.BufferGeometry(),f=(k,q,s)=>g.setAttribute(k,new T.Float32BufferAttribute(q,s));f('position',p,3);f('normal',n,3);f('color',c,3);f('aw',a,1);f('uv',p.map(()=>0).slice(0,p.length/3*2),2);g.setIndex(ix);return g}
export function rockGeo(seed,det=3){const g=new T.IcosahedronGeometry(1,det*4),p=g.attributes.position,v=new T.Vector3(),r=rng(seed),pl=[];for(let i=0;i<9;i++)pl.push([V(r()-.5,r()*.9-.3,r()-.5).normalize(),.60+r()*.28]);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let k=1;for(const[n,d]of pl){const c=v.dot(n);if(c>0)k=Math.min(k,d/c)}k+=.06*fbm(v.x*2.3+seed,v.y*2.3+v.z*2,3)+.02*vn(v.x*9+v.y*5,v.z*9);v.multiplyScalar(k);v.y*=.78;p.setXYZ(i,v.x,v.y,v.z)}
  const key=new Map(),ix=[],pp=[];for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],s=q.map(a=>a.toFixed(4)).join();if(!key.has(s)){key.set(s,pp.length/3);pp.push(...q)}ix.push(key.get(s))}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pp,3));o.setIndex(ix);o.computeVertexNormals();return o}
// ---------- toits à bords relevés
export function roof(w,d,h,o,lift,thick,hip=.55,curve=1.7){ // w,d demi-dimensions ; o débord
  const g=new T.BufferGeometry(),p=[],u=[],ix=[],A=w+o,B=d+o,R=w*hip,nu=14,nv=10;let uu=0;
  const sides=[[[-A,B],[A,B],[-R,0],[R,0]],[[A,B],[A,-B],[R,0],[R,0]],[[A,-B],[-A,-B],[R,0],[-R,0]],[[-A,-B],[-A,B],[-R,0],[-R,0]]];
  for(const[a,b,c,e]of sides){for(const lay of[0,1]){const k=p.length/3,L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,x=mix(mix(a[0],b[0],s),mix(c[0],e[0],s),t),z=mix(mix(a[1],b[1],s),mix(c[1],e[1],s),t),cr=Math.pow(Math.abs(s*2-1),3)*(1-t)*(1-t)*lift;p.push(x*(1+cr*.02),h*Math.pow(t,1/curve*curve*(1.25))*(.55+.45*t)+cr-lay*thick*(1-t*.6),z);u.push((s-.5)*mix(L,2*R+.3,t)*.5,t*Math.hypot(B,h)*.5)}
      for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=k+j*(nu+1)+i,r=q+nu+1;lay?ix.push(q,r,q+1,r,r+1,q+1):ix.push(q,q+1,r,r,q+1,r+1)}
      if(lay){const m=k-(nv+1)*(nu+1);for(let i=0;i<nu;i++){const n0=p.length/3;for(const z of[m+i,m+i+1,k+i,k+i+1]){p.push(p[z*3],p[z*3+1],p[z*3+2]);u.push(u[z*2],u[z*2+1]+.1)}ix.push(n0+2,n0+3,n0,n0,n0+3,n0+1)}}}}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g}
let bk=0;export const uvm=(g,a,b)=>{const u=g.attributes.uv,o=bk++*.377;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a/1.3+o,u.getY(i)*b/1.3+o*1.7);return g};
const box=(x,y,z)=>{const g=new T.BoxGeometry(x,y,z),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,s=[x,y,z],o=bk++*.377;for(let i=0;i<p.count;i++){const N=[Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i))],k=N.indexOf(Math.max(...N)),ax=[0,1,2].filter(q=>q!=k),P=[p.getX(i),p.getY(i),p.getZ(i)];const[l,c]=s[ax[0]]>s[ax[1]]*1.02?ax:[ax[1],ax[0]];u.setXY(i,P[c]/1.3+o+k*.31,P[l]/1.3+o*1.7)}return g},cyl=(a,b,h,s=12)=>uvm(new T.CylinderGeometry(a,b,h,s),6.283*Math.max(a,b),h);
export const solids=[]; // collisions : {x,z,r} ou {x,z,w,d,a}
export function house(G,x,z,ry,w,d,hh,rh,kind){
  const y=Math.min(...[[w,d],[-w,d],[w,-d],[-w,-d]].map(([a,b])=>ground(x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry)))),y1=ground(x,z)+.45,B=M4(x,y1,z,0,ry),m=(...a)=>B.clone().multiply(M4(...a)),CB=kind=='cabane'||kind=='hutte',dk=C(kind=='sanct'||kind=='chef'?'#c86e55':'#86664a'),dk2=C('#6a513c'),pl=C('#e6dac0');
  G.stone.add(box(w*2+.7,y1-y+.6,d*2+.7),C('#b9b3a6'),m(0,-(y1-y+.6)/2+.02,0));
  G.wood.add(box(w*2+1.3,.12,d*2+1.3),C('#8a6c4c'),m(0,.06,0));
  G.plaster.add(box(w*2-.1,hh,d*2-.1),pl,m(0,hh/2+.1,0));
  const nx=Math.max(2,Math.round(w*2/1.6)),nz=Math.max(2,Math.round(d*2/1.6));
  for(const s of[-1,1]){for(let i=0;i<=nx;i++)G.wood.add(box(.15,hh,.15),dk,m(-w+i*2*w/nx,hh/2+.1,s*d));for(let i=1;i<nz;i++)G.wood.add(box(.15,hh,.15),dk,m(s*w,hh/2+.1,-d+i*2*d/nz));
    for(const yy of[.2,.85,hh*.80,hh+.05]){G.wood.add(box(w*2+.1,.10,.10),dk,m(0,yy,s*(d+.02)));G.wood.add(box(.10,.10,d*2+.1),dk,m(s*(w+.02),yy,0))}
    for(let i=0;i<nx;i++){const cx=-w+(i+.5)*2*w/nx,pw=2*w/nx-.15;if(CB?(i==0&&s>0||i==nx-1&&s<0):(i+(s>0?0:1))%2==0){G.paper.add(box(pw,hh*.80-.95,.05),C('#fff1d4'),m(cx,(hh*.80+.85)/2,s*(d-.02)));for(let k=1;k<4;k++)G.wood.add(box(.03,hh*.80-.9,.03),dk2,m(cx-pw/2+pw*k/4,(hh*.80+.85)/2,s*(d+.015)));for(let k=1;k<4;k++)G.wood.add(box(pw,.03,.03),dk2,m(cx,mix(.9,hh*.8,k/4),s*(d+.015)));G.wood.add(box(pw,.6,.05),C('#94714f'),m(cx,.53,s*(d+.01)))}else G.wood.add(box(pw,hh*.72,.05),C('#94714f'),m(cx,.2+hh*.36,s*(d+.01)),1)}}
  if(CB)for(const s of[-1,1]){G.wood.add(box(.05,hh-.1,d*2-.1),C('#94714f'),m(s*(w+.01),hh/2+.1,0),1);G.wood.add(box(w*2-.1,hh*.22,.05),C('#94714f'),m(0,hh*.93,s*(d+.005)),1)}
  if(kind=='chaume'||CB||kind=='temple'){G.thatch.add(roof(w,d,rh,1.0,.10,.42,.58,1.7),C(kind=='hutte'?'#c9cf9a':G.mousse||'#ffffff'),m(0,hh+.08,0));G.thatch.add(cyl(.24,.24,w*1.3,10),C('#e0cfa0'),m(0,hh+rh+.05,0,0,0,1.5708));for(let i=-2;i<=2;i++)for(const s of[-1,1])G.wood.add(cyl(.05,.05,1.5,6),C('#6b5238'),m(i*w*.26,hh+rh+.05,s*.28,s*-.75))}
  else{G.tile.add(roof(w,d,rh,1.15,.42,.16,.52,1.7),C(kind=='sanct'?'#a9c4b4':'#ffffff'),m(0,hh+.08,0));G.tile.add(box(w*1.12,.26,.30),C('#c9d0d4'),m(0,hh+rh+.10,0));for(const s of[-1,1])G.tile.add(box(.18,.42,.38),C('#c9d0d4'),m(s*w*.56,hh+rh+.18,0));G.wood.add(box(w*2+1.6,.12,.14),dk2,m(0,hh-.02,d+.75));G.wood.add(box(w*2+1.6,.12,.14),dk2,m(0,hh-.02,-d-.75));if(kind=='chef'){const h2=hh+rh*.62;G.plaster.add(box(w*1.1,1.5,d*1.0),pl,m(0,h2+.5,0));for(const s of[-1,1])for(let i=0;i<=5;i++)G.wood.add(box(.14,1.5,.14),dk,m(-w*.55+i*w*.22,h2+.5,s*d*.5));for(const s of[-1,1])for(let i=0;i<5;i++)G.paper.add(box(w*.17,.8,.04),C('#fff1d4'),m(-w*.44+i*w*.22,h2+.55,s*(d*.5+.02)));G.tile.add(roof(w*.55,d*.5,1.9,1.2,.5,.16,.5,1.7),C('#ffffff'),m(0,h2+1.2,0));G.tile.add(box(w*.62,.26,.3),C('#c9d0d4'),m(0,h2+3.2,0));for(let i=0;i<4;i++)G.stone.add(box(3.2,.22,.5),C('#b9b3a6'),m(0,-.12-i*.2,d+1.0+i*.42));for(const s of[-1,1])G.wood.add(cyl(.17,.19,hh+.2,14),C('#d07860'),m(s*2.2,hh/2,d+1.25))}}
  solids.push({x,z,w:w+.75,d:d+.75,a:ry});for(const q of[-1,1])lamps.push([x+Math.sin(ry)*(d+1.3)*q,y1+1.3,z+Math.cos(ry)*(d+1.3)*q,1.7])}
function pagoda(G,x,z){const y=ground(x,z),red=C('#c86e55');let h=y;G.stone.add(box(7.4,1.6,7.4),C('#b9b3a6'),M4(x,h,z));h+=.8;for(let k=0;k<4;k++){const w=2.5-.36*k,hh=2.5-.22*k;G.plaster.add(box(w*2,hh,w*2),C('#e9dcc2'),M4(x,h+hh/2,z));for(const s of[-1,1])for(let i=0;i<=3;i++){G.wood.add(box(.17,hh,.17),red,M4(x-w+i*2*w/3,h+hh/2,z+s*w));G.wood.add(box(.17,hh,.17),red,M4(x+s*w,h+hh/2,z-w+i*2*w/3))}for(const yy of[.15,hh*.55,hh-.1])for(const s of[-1,1]){G.wood.add(box(w*2+.3,.16,.12),red,M4(x,h+yy,z+s*(w+.03)));G.wood.add(box(.12,.16,w*2+.3),red,M4(x+s*(w+.03),h+yy,z))}h+=hh;G.tile.add(roof(w,w,1.35,1.35,.55,.16,.02,1.7),C('#ffffff'),M4(x,h-.1,z));h+=.62}
  G.wood.add(cyl(.05,.12,4,8),C('#7a6a4a'),M4(x,h+2.2,z));for(let i=0;i<7;i++)G.wood.add(new T.TorusGeometry(.42-.035*i,.045,6,14),C('#9b8350'),M4(x,h+1.4+i*.33,z,1.5708));solids.push({x,z,w:3.9,d:3.9,a:0})}
export function lantern(G,x,z,s=1,ry=0){const y=ground(x,z)-.05,c=C('#aaa595'),m=(g,yy,r=0)=>G.stone.add(g,c,M4(x,y+yy*s,z,0,ry+r,0,s));m(cyl(.36,.42,.22,6),.11);m(cyl(.14,.19,.95,10),.68);m(cyl(.34,.18,.18,6),1.22);for(let i=0;i<4;i++){const a=i*1.5708+.785;G.stone.add(box(.09,.34,.09),c,M4(x+Math.cos(a+ry)*.21*s,y+1.48*s,z-Math.sin(a+ry)*.21*s,0,ry,0,s))}G.paper.add(box(.24,.32,.24),C('#ffcf82'),M4(x,y+1.48*s,z,0,ry,0,s));m(cyl(.10,.50,.26,6),1.77);m(cyl(.02,.10,.20,8),1.98);solids.push({x,z,r:.42*s});lamps.push([x,y+1.48*s,z,1.8])}
function torii(G,x,z,ry,s=1){const y=ground(x,z)-.2,B=M4(x,y,z,0,ry,0,s),m=(...a)=>B.clone().multiply(M4(...a)),r=C('#d07860'),k=C('#57504a');for(const q of[-1,1]){G.wood.add(cyl(.17,.21,4.4,14),r,m(q*1.75,2.2,0,0,0,q*.035));G.stone.add(cyl(.33,.38,.55,14),C('#9d988b'),m(q*1.83,.15,0));solids.push({x:x+Math.cos(ry)*q*1.8*s,z:z-Math.sin(ry)*q*1.8*s,r:.35*s})}G.wood.add(box(4.5,.26,.17),r,m(0,3.45,0));G.wood.add(box(.26,.62,.14),r,m(0,3.86,0));
  const bar=(w,h,d,yy,c,l)=>{const g=new T.BoxGeometry(w,h,d,20,1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=Math.abs(p.getX(i)*2/w);p.setY(i,p.getY(i)+l*t*t*t)}g.computeVertexNormals();G.wood.add(g,c,m(0,yy,0))};bar(5.2,.26,.26,4.28,r,.20);bar(5.7,.18,.42,4.50,k,.26);
  G.rope.add(new T.TubeGeometry(new T.CatmullRomCurve3([V(-1.7,3.3,.14),V(-.9,3.0,.16),V(0,2.9,.17),V(.9,3.0,.16),V(1.7,3.3,.14)]),24,.075,8),C('#cdb27a'),m(0,0,0));for(const q of[-1,-.35,.35,1])for(let j=0;j<3;j++)G.paper.add(box(.15,.15,.012),C('#ffffff'),m(q+j*.055,2.86-.13*j,.19,0,0,.25))}
function bridge(G){const{x0,x1,z,w}=BRIDGE;DECK[0]=ground(x0,z)-.02;DECK[1]=ground(x1,z)-.02;const n=62,red=C('#d07860'),red2=C('#bd6650'),k=C('#57504a'),L=x0-x1,an=x=>Math.atan2(deckY(x+.05)-deckY(x-.05),.1);
  for(let i=0;i<n;i++){const x=x1+(i+.5)*L/n;G.wood.add(box(L/n*1.0-.035,.10,w*2),C('#c99a6c').multiplyScalar(.85+.3*P[i]),M4(x,deckY(x)-.05,z,0,0,an(x)));for(const s of[-1,1]){G.wood.add(box(L/n*1.12,.42,.20),red2,M4(x,deckY(x)-.27,z+s*(w-.05),0,0,an(x)));for(const[h,t]of[[1.02,.13],[.60,.085],[.26,.085]])G.wood.add(box(L/n*1.12,t,t*1.15),red,M4(x,deckY(x)+h,z+s*(w-.06),0,0,an(x)))}}
  const np=12;for(let i=0;i<=np;i++){const x=x1+.12+(L-.24)*i/np,big=i%3==0;for(const s of[-1,1]){const r=big?.125:.075,h=big?1.42:1.02;G.wood.add(cyl(r,r,h+.3,12),red,M4(x,deckY(x)+h/2-.15,z+s*(w-.06)));if(big){G.wood.add(cyl(r*1.18,r*1.18,.10,12),k,M4(x,deckY(x)+h+.02,z+s*(w-.06)));G.wood.add(new T.LatheGeometry([[0,.30],[.03,.24],[.10,.16],[.115,.09],[.08,.03],[.11,0]].map(q=>new T.Vector2(q[0]*1.15,q[1]*1.15)).reverse(),12),k,M4(x,deckY(x)+h+.06,z+s*(w-.06)))}}}
  for(const t of[.2,.4,.6,.8]){const x=x1+L*t;for(const s of[-1,1])G.wood.add(cyl(.17,.19,8,12),red2,M4(x,deckY(x)-4.3,z+s*(w-.35),s*-.04));G.wood.add(box(.22,.26,w*2.1),red2,M4(x,deckY(x)-.60,z));G.wood.add(box(.14,.18,w*1.8),red2,M4(x,WATER+1.0,z))}}
// ---------- placement
export const autumn=(x,z)=>ss(50,30,Math.hypot(x-3,(z-20)*.85)+vn(x*.06,z*.06)*9);
export const GIANT=[];export const VIEUX=[];
export function plant(){
  const G={metal:new Geo,lierre:new Geo,nuit:new Geo,stone:new Geo,wood:new Geo,plaster:new Geo,thatch:new Geo,tile:new Geo,paper:new Geo,rope:new Geo,cloth:new Geo};
  bridge(G);pagoda(G,-103,86);
  house(G,-3,-141,0,3.4,2.7,2.8,2.6,'sanct');torii(G,...PATH[Math.round(220*.655)],Math.atan2(PATH[145][0]-PATH[143][0],PATH[145][1]-PATH[143][1]),1.0);torii(G,-4.5,-124,-.1,.92);
  for(const[x,z]of[[-1.2,-127],[-8,-127],[-.6,-133],[-7.6,-133],[-17.6,85],[-17.6,79],[-49,85.2],[-49,78.8]])lantern(G,x,z,1,.3);
  for(const t of[.30,.47,.60,.74]){const i=Math.round(t*220),[x,z]=PATH[i],[a,b]=PATH[i+1],l=Math.hypot(a-x,b-z);const s=t>.5?1:-1;lantern(G,x+(b-z)/l*2.3*s,z-(a-x)/l*2.3*s,.95,t*9)}
  const r=rng(77),I={broad:[],broad2:[],maple:[],cedar:[],cedar2:[],bamboo:[],bush:[],fern:[],rock:[],bill:[]},grid=new Map(),K=5,key=(x,z)=>((x/K|0)+500)*2000+((z/K|0)+500);
  const free=(x,z,d)=>{if(x>75&&inV(x,z)<1.04)return false;if(x>8&&inRZ(x,z,2.5))return false;if(x<-40&&z<0&&(inHA(x,z)<39||ruis(x,z)[0]<3.6))return false;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const o of grid.get(key(x+i*K,z+j*K))||[])if((o[0]-x)**2+(o[1]-z)**2<(d+o[2])**2)return false;return true},put=(x,z,d)=>{const k=key(x,z);grid.has(k)||grid.set(k,[]);grid.get(k).push([x,z,d])};
  PP.y0=ground(PP.x0,PP.z+.75)-.03;PP.y1=ground(PP.x1,PP.z-.75)-.03;
  decor(G,(...a)=>house(G,...a),(...a)=>lantern(G,...a),put);
  for(const s of solids)put(s.x,s.z,s.r?1.2:Math.max(s.w,s.d)+1.6);
  const T_=(k,x,z,s,col,rad)=>{const au=autumn(x,z);if(au>.05&&/broad|maple|bush/.test(k)&&r()<au*(k=='bush'?.45:.92))col=C(['#e08a2c','#d8641f','#e6a83a','#c4481f','#d9b04a'][r()*5|0]).lerp(C('#e09a34'),r()*.4);I[k].push({x,y:rad?(q=>Math.min(ground(x,z),ground(x+q,z),ground(x-q,z),ground(x,z+q),ground(x,z-q))-.05)(k[0]=='c'?2*s:1*s):ground(x,z),z,s,a:r()*6.283,c:col});if(rad)solids.push({x,z,r:rad})};
  solids.push({x:TREE[0],z:TREE[1],r:3.4});put(TREE[0],TREE[1],7);
  const shade=(x,z)=>{for(const d of[4,9,14,19,24,29]){const X=x-SUN.x*d*1.25,Z=z-SUN.z*d*1.25;if((Z>62||fbm(X*.03+2,Z*.03,2)>-.02)&&pathD(X,Z)<2.6)return true}return false};
  const gr=()=>{const c=C('#6f9a38').lerp(C('#9dbb45'),r()*.75);return c.lerp(C('#4f8a3c'),r()*.3)},cd=()=>C('#5c8a40').lerp(C('#8fa84e'),r()*.8);
  // arbres placés à la main autour du départ
  const hand=[['cedar',13.0,129.5,1.12],['cedar',17.5,117,.95],['broad',22,107,1.0],['broad2',-8,119,.74],['maple',11.5,103,.95],['cedar',12,84,1.1],['cedar',-5.5,146.5,.9]];
  for(const[k,x,z,s]of hand){T_(k,x,z,s,k=='maple'?C('#d0562c'):k=='cedar'?cd():gr(),k=='cedar'?.95*s:.5);put(x,z,3)}
  I.geant=[];for(const[x,z,s,a]of info.geants||[]){I.geant.push({x,y:ground(x,z)-.15,z,s,a,c:C('#6f9f3c').lerp(C('#8fb84a'),r()*.7)});solids.push({x,z,r:2.0*s});put(x,z,5.5*s)}
  I.vieux=[];for(let t=0;t<4000&&I.vieux.length<17;t++){const i=60+(r()*75|0),[px,pz]=PATH[i],a=r()*6.283,d=5+r()*11,x=px+Math.cos(a)*d,z=pz+Math.sin(a)*d;if(autumn(x,z)<.4||pathD(x,z)<4.6||river(x,z)<13||slope(x,z)>.4||Math.hypot(x-TREE[0],z-TREE[1])<20||!free(x,z,5))continue;const s=.85+r()*.45;T_('vieux',x,z,s,C(['#e08a2c','#dc6d22','#e8b040','#cf5522'][r()*4|0]),1.15*s);put(x,z,5)}
  VIEUX.push(...I.vieux);
  for(let t=0;t<6000&&GIANT.length<44;t++){const i=52+(r()*92|0),[px,pz]=PATH[i],a=r()*6.283,d=3+r()*9,x=px+Math.cos(a)*d,z=pz+Math.sin(a)*d;if(autumn(x,z)<.25||pathD(x,z)<2.9||river(x,z)<13||slope(x,z)>.5||!free(x,z,1.4))continue;const s=.9+Math.pow(r(),1.6)*2.5;if(pathD(x,z)<1.9+.95*s)continue;GIANT.push([x,ground(x,z)-.08,z,s,r()*6.28,r()<.62?0:1]);put(x,z,.7*s);solids.push({x,z,r:.24*s});const n=1+(r()*3|0);for(let j=0;j<n;j++){const b=r()*6.283,e=(.7+r()*.5)*s,X=x+Math.cos(b)*e,Z=z+Math.sin(b)*e;if(pathD(X,Z)>1.9)GIANT.push([X,ground(X,Z)-.05,Z,s*(.22+.3*r()),r()*6.28,GIANT[GIANT.length-1][5]])}}
  // grands arbres du bourg
  for(const[x,z,k,s]of info.arbres||[]){if(k=='broad')T_('broad',x,z,s,C('#8fc43c'),.5*s);else T_(k,x,z,s,cd(),.6*s);put(x,z,2.5)}
  for(let t=0;t<30000&&I.cedar.length+I.broad.length+I.broad2.length+I.cedar2.length<1250;t++){const x=(r()-.5)*330,z=(r()-.5)*350,pd=pathD(x,z),rd=river(x,z),v=Math.hypot(x+78,z-72);if(pd<3.0||rd<12.5||v<61&&x<-46||Math.hypot(x-TREE[0],z-TREE[1])<19||Math.hypot(x+4,z+131)<11)continue;
    const dens=.38+.62*ss(75,35,z)-.33*ss(0,1,ss(35,8,Math.abs(x+18))*ss(60,95,z));if(r()>dens+.25*vn(x*.03,z*.03))continue;if(slope(x,z)>.52)continue;const bam=fbm(x*.018+40,z*.018,2)>.17&&z<45;
    if(bam){if(r()<.75&&free(x,z,1.5)){T_('bamboo',x,z,.85+r()*.35,C('#8fb145').lerp(C('#c2c766'),r()),1.1);put(x,z,1.5)}continue}
    if(shade(x,z))continue;const c=vn(x*.025+7,z*.025+3)+ss(20,-60,z)*.5>.15;const d=c?2.3:3.5;if(!free(x,z,d))continue;put(x,z,d);const s=.72+r()*.5;
    if(c)T_(r()<.5?'cedar':'cedar2',x,z,s,cd(),.8*s);else if(r()<.10)T_('maple',x,z,s,C('#c94f2a').lerp(C('#e39a35'),r()),.32);else T_(r()<.5?'broad':'broad2',x,z,s,gr(),.45*s)}
  for(let t=0;t<9000&&I.bush.length<900;t++){const x=(r()-.5)*230,z=(r()-.5)*320,pd=pathD(x,z);if(pd<2.5||x>8&&inRZ(x,z,1.5)||river(x,z)<10.6||r()>.25+.75*ss(16,2.5,pd)||!free(x,z,.2)||Math.hypot(x+78,z-72)<56&&x<-48&&laneD(x,z)<9||Math.hypot(x-TREE[0],z-TREE[1])<11)continue;const s=.7+r()*1.1;T_('bush',x,z,s,gr().lerp(C('#4c7a35'),.3))}
  for(let t=0;t<9000&&I.fern.length<1500;t++){const x=(r()-.5)*200,z=130-r()*280,pd=pathD(x,z);if(inV(x,z)<1.02||pd<1.9||river(x,z)<11||r()>.12+.88*ss(14,2,pd)||r()>.35+.65*ss(95,40,z))continue;T_('fern',x,z,.7+r()*.8,C('#a3c455').lerp(C('#76a849'),r()))}
  for(let t=0;t<5000&&I.rock.length<420;t++){const x=(r()-.5)*230,z=(r()-.5)*330,pd=pathD(x,z),rd=river(x,z),bank=rd>7&&rd<13;if(pd<2.4||rd<5.5||(!bank&&r()>.10+.5*ss(12,3,pd))||Math.abs(z-82)<3&&rd<15)continue;if(!free(x,z,.3))continue;const s=(bank?.3:.35)+Math.pow(r(),3)*1.5;I.rock.push({x,y:ground(x,z)-.22*s,z,s,a:r()*6.28,c:C('#ffffff').multiplyScalar(.85+.25*r()),k:r()*3|0});if(s>.45)solids.push({x,z,r:s*.85})}
  for(const[x,z,s]of[[10.6,128.6,1.5],[12.2,126.4,1.0],[-1.6,128,.55],[-3.4,116,.8],[10.4,97,1.1]]){I.rock.push({x,y:ground(x,z)-.2*s,z,s,a:x*3,c:C('#fff'),k:0});solids.push({x,z,r:s*.9})}
  I.peb=[];for(let t=0;t<9000&&I.peb.length<2600;t++){const i=r()*220|0,[px,pz]=t%3?PATH[i]:BR[r()*70|0],a=r()*6.283,d=Math.pow(r(),.7)*3.4,x=px+Math.cos(a)*d,z=pz+Math.sin(a)*d;if(river(x,z)<9||Math.abs(z-82)<2.6&&x<-19&&x>-47)continue;const s=.018+Math.pow(r(),4)*.085;I.peb.push({x,y:ground(x,z)-.12*s,z,s,a:r()*6.28,c:C('#ffffff').multiplyScalar(.75+.35*r())})}
  for(let t=0;t<60000&&I.bill.length<6500;t++){const a=r()*6.283,R=120+r()*r()*330,x=Math.cos(a)*R,z=Math.sin(a)*R;if(Math.abs(x)<168&&Math.abs(z)<178&&R<170)continue;if(river(x,z)<14)continue;const y=Math.abs(x)<SIZE/2-1&&Math.abs(z)<SIZE/2-1?ground(x,z):farH(x,z);I.bill.push({x,y,z,s:.9+r()*.7,c:r()<.5?cd():gr(),k:r()<.55?0:1})}
  return{G,I}}
export function farH(x,z){const R=Math.hypot(x,z),m=ss(150,420,R),pk=ss(560,1150,R)*(60+215*Math.pow(Math.max(0,1-Math.abs(fbm(x*.0021+11,z*.0021+3,4))*3.1),1.6));const rid=1-Math.abs(fbm(x*.0034+5,z*.0034+2,4))*2.6;const e=ground(Math.max(-189,Math.min(189,x)),Math.max(-189,Math.min(189,z)));const gap=ss(12,60,river(x,z));return mix(e-3*ss(175,200,R),14+rid*62*ss(200,700,R)+ss(500,1300,R)*150*(.5+.8*fbm(x*.0016,z*.0016+4,4)+.4)+pk,m)*mix(.25,1,Math.max(gap,m*.5))}
export const species={geant:l=>giantTree(21,l),vieux:l=>oldTree(12,12.5,7.2,l),broad:l=>broadTree(3,15,6.6,l),broad2:l=>broadTree(9,18.5,6.4,l,1.25),maple:l=>broadTree(15,8.6,4.0,l,.8),cedar:l=>cedarTree(4,28,l),cedar2:l=>pineTree(8,17,l),bamboo:l=>bambooClump(5,l)};
export{bush,fern,TRI,limb,V,box,cyl};
