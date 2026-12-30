// Les habitants : sculptures d'après les dessins, trois niveaux de détail, marche, regard, clignements
import * as T from 'three';
import * as W from './world.js';
const {U,FU,patch,V}=W,CACHE={},TL=new T.TextureLoader();
const lit=(d,far)=>{const b=Uint8Array.from(atob(d.d),c=>c.charCodeAt(0)).buffer,n=d.nv,P=new Uint16Array(b,0,n*6),g=new T.BufferGeometry(),t=far?4:0,F=new Uint16Array(b,n*(20+t),d.nf*3),p=new Float32Array(n*3),u=new Float32Array(n*2);for(let i=0;i<n;i++){for(let j=0;j<3;j++)p[i*3+j]=P[i*6+j]/65535*3.4-1.6;u[i*2]=P[i*6+3]/65535;u[i*2+1]=P[i*6+4]/65535}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));const q=new Int8Array(b,n*12,n*4),w=new Int8Array(b,n*16,n*4);g.setAttribute('normal',new T.BufferAttribute(q.slice().filter((_,i)=>i%4<3),3,true));g.setAttribute('wt',new T.BufferAttribute(w.slice(),4,true));if(far)g.setAttribute('vc',new T.BufferAttribute(new Uint8Array(b,n*20,n*4).slice(),4,true));g.setIndex(new T.BufferAttribute(F.slice(),1));return g};
export const charge=k=>CACHE[k]||=(async()=>{const D=(await import('./pe_'+k+'.js')).default,tx=async s=>{const t=await TL.loadAsync('pe_'+k+s+'.webp');t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.premultiplyAlpha=false;return t},[a,b]=await Promise.all([tx('0'),tx('1')]);const o={g:[lit(D[0]),lit(D[1]),lit(D[2],1)],t:[a,b],b:D.b};D[0].d=D[1].d=D[2].d='';return o})();
const ART=`{float s_=sin(st.x),c_=cos(st.x),mv=st.y;vec3 p=transformed;float L=wt.x,aL=abs(L);
 if(aL>.004){float q=sign(L),k=max(0.,-c_*q)*.95*mv*smoothstep(.75,.98,aL)*smoothstep(bq.y+.06,bq.y-.06,p.y);float y=p.y-bq.y,z=p.z;p.y=bq.y+y*cos(k)+z*sin(k);p.z=z*cos(k)-y*sin(k)*-1.;float a=-s_*.56*mv*L;y=p.y-bq.x;z=p.z;p.y=bq.x+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);}
 if(abs(wt.y)>.004){float a=(s_*.46*mv+st2.x)*wt.y-.05*abs(wt.y)*mv,y=p.y-bq.z,z=p.z;p.y=bq.z+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);}
 if(wt.z>.004){float a=st2.y*wt.z,y=p.y-bq.w,z=p.z;p.y=bq.w+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);a=st.w*wt.z;float x=p.x;z=p.z;p.x=x*cos(a)+z*sin(a);p.z=z*cos(a)-x*sin(a);
  objN=vec3(objN.x*cos(a)+objN.z*sin(a),objN.y,objN.z*cos(a)-objN.x*sin(a));}
 if(wt.w>.004){float e=wt.w*(.6+.8*mv);p.x+=e*.055*sin(uT*1.9+st.z*19.+p.y*2.5);p.z+=e*(.030*sin(uT*1.4+st.z*31.)+.03*s_*mv);p.y+=e*.02*sin(uT*2.3+st.z*11.);}
 transformed=p;}`;
const mats=(k,o,lv)=>{const B=o.b,u={bq:{value:new T.Vector4(B.hip||0,B.kn||0,B.sh||0,B.nk||0)},hd:{value:new T.Vector4(B.yh||0,B.hs||1,B.cl?1:0,0)},pk:{value:new T.Color().setRGB(...(B.pc||[.8,.6,.5]),T.SRGBColorSpace)},mp:{value:lv<2?o.t[lv]:null}},far=lv==2;
  const vpre='attribute vec4 wt,st,st2;uniform vec4 bq;varying vec3 vP;varying float vb;varying vec2 vU;'+(far?'attribute vec4 vc;varying vec4 vC;':''),pre='vec3 objN=normal;';
  const m=patch(new T.MeshLambertMaterial(),{key:'pe'+(far?2:1)+(B.cl?'h':'b'),uniforms:u,vpre,vert:pre+'vP=position;vb=st.z;vU=uv;'+(far?'vC=vc;':'')+ART+'\n#ifndef FLAT_SHADED\nvNormal=normalize(normalMatrix*mat3(instanceMatrix)*objN);\n#endif\n',
    fpre:'varying vec3 vP;varying float vb;varying vec2 vU;uniform vec4 hd;uniform vec3 pk;uniform float uT;'+(far?'varying vec4 vC;':'uniform sampler2D mp;'),tail:'gl_FragColor.a=0.;',
    color:`{vec4 t=${far?'vec4(pow(vC.rgb,vec3(2.2)),vC.a)':'texture2D(mp,vU)'};vec3 c=t.rgb;float s1=fract(vb*13.7),k=smoothstep(.93,.60,t.a)*step(.30,s1);
     if(k>0.){float i=floor(fract(vb*91.3)*8.);vec3 d=i<1.?vec3(.13,.21,.36):i<2.?vec3(.42,.12,.09):i<3.?vec3(.56,.36,.12):i<4.?vec3(.22,.29,.13):i<5.?vec3(.31,.25,.20):i<6.?vec3(.29,.15,.27):i<7.?vec3(.12,.30,.31):vec3(.60,.50,.35);float l=dot(c,vec3(.30,.55,.15));c=mix(c,mix(d,vec3(dot(d,vec3(.3,.55,.15))),.12)*clamp(l/dot(d,vec3(.3,.55,.15))*mix(1.,.0,.35)+.35,.25,2.1),k*.88);}
     ${B.cl&&!far?`if(vP.z>.03){vec2 e=vec2(abs(vP.x)/hd.y,(vP.y-hd.x)/hd.y+.0525);float bl=step(.968,fract(uT*.21+vb*7.));if(bl>.5&&e.x<.085&&abs(e.y)<.03){vec2 q=(e-vec2(.0445,0.))/vec2(.0265,.0215);float a=smoothstep(1.,.86,length(q));c=mix(c,pk*pk*.0+pow(pk,vec3(1.))*.96,a);float y=e.y+.0085-7.*(e.x-.0445)*(e.x-.0445);c=mix(c,vec3(.025,.012,.010),smoothstep(.0026,.0010,abs(y))*step(abs(e.x-.0445),.0225));}}`:''}
     diffuseColor.rgb=c*(.95+.10*fract(vb*7.3));}`,
    light:'{float ky=max(dot(diffuseColor.rgb,vec3(.333))*uKey,1e-4),r2=smoothstep(.13,.19,dot(reflectedLight.directDiffuse,vec3(.333))/ky);reflectedLight.directDiffuse=diffuseColor.rgb*uKeyC*mix(vec3(.31,.32,.37),vec3(.67,.645,.59),r2);reflectedLight.indirectDiffuse*=1.12*(1.+.9*uLi);vec3 Vv=normalize(vViewPosition);float rm=pow(1.-clamp(dot(Vv,normal),0.,1.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*rm*.45*uSunI*r2;}'});
  if(far)return[m];
  const e=patch(new T.MeshBasicMaterial({side:T.BackSide}),{key:'pek',uniforms:u,vpre,vert:pre+'vN_=vec3(0.);'.replace('vN_=vec3(0.);','')+ART,world:'{vec3 on_=normalize(mat3(instanceMatrix)*normal);float ds_=length(wp_.xyz-cameraPosition);wp_.xyz+=on_*clamp(ds_*.00135,.0011,.016);}',color:'diffuseColor.rgb=vec3(.050,.028,.023)*(.30+.70*uAmb);',tail:'gl_FragColor.a=0.;'});return[m,e]};
// un groupe d'habitants : L = [{k,...}], dessinés par put()
export class Peuple{
  constructor(gr,n){this.g=gr;this.M={};this.n=n;this.mx=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler();this.a=V();this.b=V()}
  async charge(maj){for(const k in this.n)charge(k).catch(()=>{});for(const k in this.n){const o=await charge(k),n=this.n[k];this.M[k]=[Math.min(n,8),Math.min(n,30),n].map((c,l)=>{const g=o.g[l].clone(),A=['st','st2'].map(a=>{const q=new T.InstancedBufferAttribute(new Float32Array(c*4),4);q.setUsage(T.DynamicDrawUsage);g.setAttribute(a,q);return q}),mt=mats(k,o,l),R=mt.map(m=>new T.InstancedMesh(g,m,c));R[0].castShadow=l<2;R[0].receiveShadow=true;R[0].instanceMatrix.setUsage(T.DynamicDrawUsage);if(R[1])R[1].instanceMatrix=R[0].instanceMatrix;for(const m of R){m.frustumCulled=false;m.count=0;this.g.add(m)}
      if(l<2)R[0].customDepthMaterial=ombre(o.b);return{R,A,c,n:0}});maj&&await maj()}}
  begin(){for(const k in this.M)for(const l of this.M[k])l.n=0}
  // D distance caméra ; ph,mv marche ; b graine ; look tête ; br bras ; nod
  put(k,D,x,y,z,yaw,s,o={}){const M=this.M[k];if(!M)return;let l=D<5.5?0:D<17?1:2;while(l<2&&M[l].n>=M[l].c)l++;const q=M[l];if(q.n>=q.c)return;this.e.set(o.tilt||0,yaw,o.roll||0,'YXZ');this.mx.compose(this.a.set(x,y,z),this.q.setFromEuler(this.e),this.b.set(s,s*(o.sy||1),s));const i=q.n++;q.R[0].setMatrixAt(i,this.mx);q.A[0].setXYZW(i,o.ph||0,o.mv||0,o.b||0,o.look||0);q.A[1].setXYZW(i,o.br||0,o.nod||0,0,0)}
  end(){for(const k in this.M)for(const l of this.M[k]){for(const m of l.R){m.count=l.n;m.visible=l.n>0}if(l.n){l.R[0].instanceMatrix.needsUpdate=true;l.A[0].needsUpdate=l.A[1].needsUpdate=true}}}}
const ombre=B=>{const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),u={value:new T.Vector4(B.hip||0,B.kn||0,B.sh||0,B.nk||0)};m.onBeforeCompile=s=>{s.uniforms.bq=u;s.uniforms.uT=U.time;s.vertexShader='uniform float uT;attribute vec4 wt,st,st2;uniform vec4 bq;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 objN=vec3(0.);'+ART)};m.customProgramCacheKey=()=>'peo';return m};
// objets fixes (nourriture, charrettes) : même rendu, sans animation
export async function objet(k){const o=await charge(k);return{g:o.g,m:[mats(k,o,0),mats(k,o,1),mats(k,o,2)]}}
