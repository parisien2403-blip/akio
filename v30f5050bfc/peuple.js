// Les habitants : sculptures d'après les dessins, trois niveaux de détail, marche, regard, clignements
import * as T from 'three';
import * as W from './world.js';
const {U,FU,patch,V}=W,CACHE={},TL=new T.TextureLoader();
// de loin : on efface les traits d'encre et on fond les couleurs en grands aplats, sinon la foule scintille de points noirs
const lisse=(p,c,F,n)=>{const id=new Int32Array(n),K=new Map();let m=0;for(let i=0;i<n;i++){const k=(p[i*3]*400|0)+','+(p[i*3+1]*400|0)+','+(p[i*3+2]*400|0);let j=K.get(k);if(j===undefined)K.set(k,j=m++);id[i]=j}
 const A=new Float32Array(m*4),N=new Float32Array(m);for(let i=0;i<n;i++){const j=id[i];for(let k=0;k<4;k++)A[j*4+k]+=c[i*4+k];N[j]++}for(let j=0;j<m;j++)for(let k=0;k<4;k++)A[j*4+k]/=N[j];
 const lu=j=>A[j*4]*.3+A[j*4+1]*.55+A[j*4+2]*.15;let B=new Float32Array(m*4),G=new Float32Array(m);
 for(let t=0;t<5;t++){B.fill(0);G.fill(0);const put=(a,b)=>{const la=lu(a),lb=lu(b),w=(.12+Math.min(1,lb/90))*(1/(1+Math.abs(la-lb)*(la<lb?.0:.035)));for(let k=0;k<4;k++)B[a*4+k]+=A[b*4+k]*w;G[a]+=w};for(let i=0;i<F.length;i+=3){const x=id[F[i]],y=id[F[i+1]],z=id[F[i+2]];put(x,y);put(y,z);put(z,x);put(x,z);put(y,x);put(z,y)}
  for(let j=0;j<m;j++)if(G[j]){const o=lu(j)<48?.85:.45;for(let k=0;k<4;k++)A[j*4+k]=A[j*4+k]*(1-o)+B[j*4+k]/G[j]*o}}
 for(let i=0;i<n;i++)for(let k=0;k<4;k++)c[i*4+k]=Math.round(A[id[i]*4+k]);return c};
const lit=(d,far)=>{const b=Uint8Array.from(atob(d.d),c=>c.charCodeAt(0)).buffer,n=d.nv,P=new Uint16Array(b,0,n*6),g=new T.BufferGeometry(),t=far?4:0,F=new Uint16Array(b,n*(20+t),d.nf*3),p=new Float32Array(n*3),u=new Float32Array(n*2);for(let i=0;i<n;i++){for(let j=0;j<3;j++)p[i*3+j]=P[i*6+j]/65535*3.4-1.6;u[i*2]=P[i*6+3]/65535;u[i*2+1]=P[i*6+4]/65535}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));const q=new Int8Array(b,n*12,n*4),w=new Int8Array(b,n*16,n*4);g.setAttribute('normal',new T.BufferAttribute(q.slice().filter((_,i)=>i%4<3),3,true));g.setAttribute('wt',new T.BufferAttribute(w.slice(),4,true));if(far)g.setAttribute('vc',new T.BufferAttribute(lisse(p,new Uint8Array(b,n*20,n*4).slice(),F,n),4,true));g.setIndex(new T.BufferAttribute(F.slice(),1));return g};
// la panique : les deux bras se lèvent, ce qu'on tenait suit la main (calculé par tools/peur.py) ; le visage s'ouvre
const PEURS=new Set(['ancien','bucheron','moissonneur','fillette','marchande','gamin','potier','servante','fermiere','aieule','porteur','charretier','riziere']);
const effraye=(g,L)=>{const n=g.attributes.position.count,N=g.attributes.normal,p=new Float32Array(n*3),q=new Int8Array(n*3);for(let i=0;i<n*3;i++)q[i]=N.array[i];if(L){const m=L[0],b=Uint8Array.from(atob(L[1]),c=>c.charCodeAt(0)).buffer,I=new Uint16Array(b,0,m),D=new Int16Array(b,m*2,m*3),M=new Int8Array(b,m*8,m*3);for(let i=0;i<m;i++)for(let j=0;j<3;j++){p[I[i]*3+j]=D[i*3+j]/32767*2;q[I[i]*3+j]=M[i*3+j]}}g.setAttribute('pp',new T.BufferAttribute(p,3));g.setAttribute('pn',new T.BufferAttribute(q,3,true))};
// les gardes se battent : l'arme tourne autour de la main, le bras suit ; on retrouve les pièces de la sculpture par leurs contours
const ARMES={lancier:[-.22,.90,.255],cornu:[-.22,.90,.255],rempart:[-.235,.73,.19],corbeau_hache:[-.225,.90,.27],corbeau_lame:[-.22,.71,.18]};
const armer=(g,k)=>{const H=ARMES[k],P=g.attributes.position,n=P.count,F=g.index.array,K=new Map(),id=new Int32Array(n);let m=0;for(let i=0;i<n;i++){const c=Math.round(P.getX(i)*2e4)+','+Math.round(P.getY(i)*2e4)+','+Math.round(P.getZ(i)*2e4);let j=K.get(c);if(j===undefined)K.set(c,j=m++);id[i]=j}
 const U_=Int32Array.from({length:m},(_,i)=>i),f=i=>{while(U_[i]!=i)i=U_[i]=U_[U_[i]];return i};for(let i=0;i<F.length;i+=3){const a=f(id[F[i]]),b=f(id[F[i+1]]),c=f(id[F[i+2]]);U_[b]=a;U_[f(c)]=a}
 const B=new Map();for(let i=0;i<n;i++){const r=f(id[i]);let b=B.get(r);if(!b)B.set(r,b=[9,9,9,-9,-9,-9]);[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,j)=>{b[j]=Math.min(b[j],v);b[j+3]=Math.max(b[j+3],v)})}
 const w=new Float32Array(n*2),S=[-.20,1.10,0],d=H.map((v,j)=>v-S[j]),dd=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];for(let i=0;i<n;i++){const b=B.get(f(id[i])),x=P.getX(i),y=P.getY(i),z=P.getZ(i);let ar,br;if(k=='rempart'){ar=b[5]>.35&&b[3]<.16||Math.hypot((b[0]+b[3])/2-H[0],(b[1]+b[4])/2-H[1],(b[2]+b[5])/2-H[2])<.07}else if(k=='corbeau_lame')ar=b[5]>.35&&b[0]<-.2||Math.hypot((b[0]+b[3])/2-H[0],(b[1]+b[4])/2-H[1],(b[2]+b[5])/2-H[2])<.07;else ar=b[2]>.20&&b[3]<-.05&&Math.abs((b[0]+b[3])/2-H[0])<.12;br=b[0]<-.24&&b[3]<-.04&&b[1]>.60;
  if(ar){w[i*2]=1;w[i*2+1]=1}else if(br)w[i*2]=Math.max(0,Math.min(1,((x-S[0])*d[0]+(y-S[1])*d[1]+(z-S[2])*d[2])/dd))}g.setAttribute('wa',new T.BufferAttribute(w,2));return g};
// un téléchargement raté se retente, et n'est jamais retenu comme perdu
const tente=async f=>{for(let n=0;;n++)try{return await f(n)}catch(e){if(n>3)throw e;await new Promise(r=>setTimeout(r,500*(n+1)))}};
const vus=new Set();export const avance=async L=>{for(const k of L){if(CACHE[k]||vus.has(k))continue;vus.add(k);try{await Promise.all(['.js','0.webp','1.webp'].map(x=>fetch('pe_'+k+x,{priority:'low'}).then(r=>r.arrayBuffer())))}catch(e){vus.delete(k)}}};
export const charge=k=>CACHE[k]||=lisK(k).catch(e=>{delete CACHE[k];throw e});
const lisK=k=>(async()=>{const pr=PEURS.has(k)?import('./peur_'+k+'.js').then(m=>m.default,()=>null):null,D=(await tente(n=>import('./pe_'+k+'.js'+(n?'?r='+n:'')))).default,tx=async s=>{const t=await tente(()=>TL.loadAsync('pe_'+k+s+'.webp'));t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.premultiplyAlpha=false;return t},[a,b]=await Promise.all([tx('0'),tx('1')]);const o={g:[lit(D[0]),lit(D[1]),lit(D[2],1)],t:[a,b],b:D.b};if(pr){const L=await pr;D.b.pr=1;o.g.forEach((g,i)=>effraye(g,L&&L[i]))}if(ARMES[k]){D.b.ar=ARMES[k];for(const g of o.g)armer(g,k)}D[0].d=D[1].d=D[2].d='';return o})();
const ART=`{float s_=sin(st.x),c_=cos(st.x),mv=st.y;vec3 p=transformed;float L=wt.x,aL=abs(L);
#ifdef GESTE
 float wy=wt.y;if(abs(wy)>.2){float e_=clamp((abs(wy)-.25)/.75,0.,1.),h_=gA.w*.5*st2.z,f_=gB.w*.5*st2.z;vec4 qa=vec4(gA.xyz*sin(h_),cos(h_)),qb=vec4(gB.xyz*sin(f_),cos(f_));qb=normalize(mix(qa,dot(qa,qb)<0.?-qb:qb,e_));
  vec3 v_=p-gE,w_=gE-gS;p=gS+w_+2.*cross(qa.xyz,cross(qa.xyz,w_)+qa.w*w_)+v_+2.*cross(qb.xyz,cross(qb.xyz,v_)+qb.w*v_);objN+=2.*cross(qb.xyz,cross(qb.xyz,objN)+qb.w*objN);wy=sign(wy)*(1.-st2.z);}
#else
 float wy=wt.y;
#endif

#ifdef PEUR
 {float f_=st2.w,l_=length(pp);if(f_>.001&&l_>.001){float a_=uT*13.+st.z*40.+(p.x>0.?1.7:0.);p+=pp*f_;p.x+=f_*l_*.055*sin(a_);p.y+=f_*l_*.045*cos(a_*1.13);objN=normalize(mix(objN,pn,f_)+vec3(1e-5));}wy*=1.-f_;}
#endif
#ifdef ARME
 {float b_=st2.z,cb=cos(b_),sb=sin(b_);if(wa.y>.5){float y=p.y-aH.y,z=p.z-aH.z;p.y=aH.y+y*cb-z*sb;p.z=aH.z+y*sb+z*cb;objN=vec3(objN.x,objN.y*cb-objN.z*sb,objN.y*sb+objN.z*cb);}
  p.z+=wa.x*st2.w;p.y+=wa.x*(b_<0.?-b_*.20:b_*.07);}
#endif
 if(aL>.004){float q=sign(L),k=max(0.,-c_*q)*.95*mv*smoothstep(.75,.98,aL)*smoothstep(bq.y+.06,bq.y-.06,p.y);float y=p.y-bq.y,z=p.z;p.y=bq.y+y*cos(k)+z*sin(k);p.z=z*cos(k)-y*sin(k)*-1.;float a=-s_*.56*mv*L;y=p.y-bq.x;z=p.z;p.y=bq.x+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);}
 if(abs(wy)>.004){float a=(s_*.46*mv+st2.x)*wy-.05*abs(wy)*mv,y=p.y-bq.z,z=p.z;p.y=bq.z+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);}
 if(wt.z>.004){float a=st2.y*wt.z,y=p.y-bq.w,z=p.z;p.y=bq.w+y*cos(a)-z*sin(a);p.z=y*sin(a)+z*cos(a);a=st.w*wt.z;float x=p.x;z=p.z;p.x=x*cos(a)+z*sin(a);p.z=z*cos(a)-x*sin(a);
  objN=vec3(objN.x*cos(a)+objN.z*sin(a),objN.y,objN.z*cos(a)-objN.x*sin(a));}
 if(wt.w>.004){float e=wt.w*(.6+.8*mv);p.x+=e*.055*sin(uT*1.9+st.z*19.+p.y*2.5);p.z+=e*(.030*sin(uT*1.4+st.z*31.)+.03*s_*mv);p.y+=e*.02*sin(uT*2.3+st.z*11.);}
 transformed=p;}`;
// geste du bras (main à la tête, au front) : épaule et coude tournent ensemble
const GV=B=>(B.pr?'\n#define PEUR\nattribute vec3 pp,pn;\n':'')+GV_(B),GV_=B=>B.ar?'\n#define ARME\nattribute vec2 wa;uniform vec3 aH;\n':B.ge?'\n#define GESTE\nuniform vec3 gS,gE;uniform vec4 gA,gB;\n':'',GU=B=>B.ar?{aH:{value:V(...B.ar)}}:B.ge?{gS:{value:V(...B.ge.S)},gE:{value:V(...B.ge.E)},gA:{value:new T.Vector4(...B.ge.a)},gB:{value:new T.Vector4(...B.ge.b)}}:{};
// de temps en temps seulement : le bras monte, reste un instant, redescend
const MG=(t,b)=>{const c=(t+b*37)%(12+b*5),s=(a,z)=>{const x=Math.max(0,Math.min(1,(c-a)/(z-a)));return x*x*(3-2*x)};return s(6,6.9)*(1-s(9.4,10.5))*(1-.035*(1+Math.sin(t*7.5))*s(6.7,7.1))};
const mats=(k,o,lv)=>{const B=o.b,u={...GU(B),bq:{value:new T.Vector4(B.hip||0,B.kn||0,B.sh||0,B.nk||0)},hd:{value:new T.Vector4(B.yh||0,B.hs||1,B.cl?1:0,0)},pk:{value:new T.Color().setRGB(...(B.pc||[.8,.6,.5]),T.SRGBColorSpace)},mp:{value:lv<2?o.t[lv]:null}},far=lv==2;
  const vpre=GV(B)+'attribute vec4 wt,st,st2;uniform vec4 bq;varying vec3 vP;varying float vb,vPe;varying vec2 vU;'+(far?'attribute vec4 vc;varying vec4 vC;':''),pre='vec3 objN=normal;';
  const m=patch(new T.MeshLambertMaterial(),{key:'pe'+(k=='riziere'?'r':'')+(far?2:1)+(B.cl?'h':'b')+(B.uni?'u':'')+(B.ge?'g':'')+(B.ar?'a':'')+(B.pr?'p':''),uniforms:u,vpre,vert:pre+'vP=position;vb=st.z;vU=uv;'+(B.pr?'vPe=st2.w;':'vPe=0.;')+(far?'vC=vc;':'')+ART+'\n#ifndef FLAT_SHADED\nvNormal=normalize(normalMatrix*mat3(instanceMatrix)*objN);\n#endif\n',
    fpre:'varying vec3 vP;varying float vb,vPe;varying vec2 vU;uniform vec4 hd;uniform vec3 pk;uniform float uT;'+(far?'varying vec4 vC;':'uniform sampler2D mp;'),tail:far?'gl_FragColor.a=smoothstep(20.,42.,length(vW-uCam));':'gl_FragColor.a=0.;',
    color:`{vec4 t=${far?'vec4(pow(vC.rgb,vec3(2.2)),vC.a)':'texture2D(mp,vU)'};vec3 c=t.rgb;float s1=fract(vb*13.7),k=${B.uni?'0.':'smoothstep(.93,.60,t.a)*step(.30,s1)'},pel=smoothstep(.60,.93,t.a);
     if(k>0.){float i=floor(fract(vb*91.3)*8.);vec3 d=i<1.?vec3(.13,.21,.36):i<2.?vec3(.42,.12,.09):i<3.?vec3(.56,.36,.12):i<4.?vec3(.22,.29,.13):i<5.?vec3(.31,.25,.20):i<6.?vec3(.29,.15,.27):i<7.?vec3(.12,.30,.31):vec3(.60,.50,.35);float l=dot(c,vec3(.30,.55,.15));c=mix(c,mix(d,vec3(dot(d,vec3(.3,.55,.15))),.12)*clamp(l/dot(d,vec3(.3,.55,.15))*mix(1.,.0,.35)+.35,.25,2.1),k*.88);}
     ${!B.cl&&!B.uni?'{float f_=fract(vb*47.3+.11),l_=dot(c,vec3(.3,.55,.15));vec3 p_=f_<.30?vec3(1.):f_<.48?vec3(.66,.60,.58):f_<.64?vec3(1.10,.86,.66):f_<.80?vec3(1.06,1.10,1.14):vec3(.86,.78,.84);c=mix(c,mix(c,vec3(l_),f_<.64?.0:.38)*p_,pel*.85*smoothstep(.015,.06,l_));}':''}
     ${B.cl&&!far?`if(vP.z>.03){vec2 e=vec2(abs(vP.x)/hd.y,(vP.y-hd.x)/hd.y+.0525);float bl=step(.968,fract(uT*.21+vb*7.));if(bl>.5&&e.x<.085&&abs(e.y)<.03){vec2 q=(e-vec2(.0445,0.))/vec2(.0265,.0215);float a=smoothstep(1.,.86,length(q));c=mix(c,pk*pk*.0+pow(pk,vec3(1.))*.96,a);float y=e.y+.0085-7.*(e.x-.0445)*(e.x-.0445);c=mix(c,vec3(.025,.012,.010),smoothstep(.0026,.0010,abs(y))*step(abs(e.x-.0445),.0225));}
      ${B.pr&&k!='riziere'?`if(vPe>.01){vec2 m=(e-vec2(0.,-.0735))/vec2(.0165,.0215),q=(e-vec2(.0445,.002))/vec2(.0275,.0300),r=(e-vec2(.0445,.001))/vec2(.0110,.0135);float d=length(q),l=length(m),i=length(r);
       c=mix(c,vec3(.90,.87,.80),(1.-smoothstep(.90,1.,d))*vPe);c=mix(c,vec3(.030,.014,.010),(1.-smoothstep(.84,1.,i))*vPe);c=mix(c,vec3(1.),(1.-smoothstep(.6,1.,length((e-vec2(.0480,.0055))/vec2(.0034,.0036))))*vPe);c=mix(c,vec3(.030,.014,.010),smoothstep(.84,.95,d)*(1.-smoothstep(1.03,1.16,d))*vPe);
       c=mix(c,vec3(.17,.025,.022),(1.-smoothstep(.88,1.,l))*vPe);c=mix(c,vec3(.55,.16,.15),(1.-smoothstep(.7,1.,length((e-vec2(0.,-.0850))/vec2(.0105,.0075))))*vPe);c=mix(c,vec3(.05,.018,.014),smoothstep(.86,.97,l)*(1.-smoothstep(1.03,1.15,l))*vPe);}`:''}}`:''}
     ${far?'{float q=smoothstep(16.,60.,length(vW-uCam)),l=dot(c,vec3(.3,.55,.15));c=mix(c,max(c,c/max(l,.02)*.085),.85);c=mix(c,mix(vec3(l),vec3(.16,.24,.20),.55),q*.42);}':''}diffuseColor.rgb=c*(.95+.10*fract(vb*7.3));}`,
    light:'{float ky=max(dot(diffuseColor.rgb,vec3(.333))*uKey,1e-4),r2=smoothstep('+(far?'.02,.42':'.02,.92')+',dot(reflectedLight.directDiffuse,vec3(.333))/ky);reflectedLight.directDiffuse=diffuseColor.rgb*uKeyC*mix(vec3(.11,.12,.155),vec3(.90,.86,.78),r2);reflectedLight.indirectDiffuse*=1.12*mix(.80,1.,smoothstep(0.,.9,vP.y))*(1.+.9*uLi);vec3 Vv=normalize(vViewPosition);float rm=pow(1.-clamp(dot(Vv,normal),0.,1.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*rm*.45*uSunI*r2;}'});
  if(far)return[m];
  const e=patch(new T.MeshBasicMaterial({side:T.BackSide}),{key:'pek'+(B.ge?'g':'')+(B.ar?'a':'')+(B.pr?'p':''),uniforms:u,vpre,vert:pre+'vN_=vec3(0.);'.replace('vN_=vec3(0.);','')+ART,world:'{vec3 on_=normalize(mat3(instanceMatrix)*normal);float ds_=length(wp_.xyz-cameraPosition);wp_.xyz+=on_*clamp(ds_*.00042,.0010,.0068);}',color:'diffuseColor.rgb=vec3(.050,.028,.023)*(.30+.70*uAmb);',tail:'gl_FragColor.a=0.;'});return[m,e]};
const QC=new T.Quaternion(),AY=V(0,1,0);// allongé sur le côté
// un groupe d'habitants : L = [{k,...}], dessinés par put()
export class Peuple{
  constructor(gr,n){this.g=gr;this.M={};this.n=n;this.mx=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler();this.a=V();this.b=V()}
  async charge(vu,ordre=Object.keys(this.n)){const Q=ordre.filter(k=>this.n[k]&&!this.M[k]);for(const k of Q)charge(k).catch(()=>{});for(const k of Q){let o;try{o=await charge(k)}catch(e){continue}if(this.M[k])continue;const n=this.n[k];this.M[k]=[Math.min(n,8),Math.min(n,30),n].map((c,l)=>{const g=o.g[l].clone(),A=['st','st2'].map(a=>{const q=new T.InstancedBufferAttribute(new Float32Array(c*4),4);q.setUsage(T.DynamicDrawUsage);g.setAttribute(a,q);return q}),mt=mats(k,o,l),R=mt.map(m=>new T.InstancedMesh(g,m,c));R[0].castShadow=l<2;R[0].receiveShadow=true;R[0].instanceMatrix.setUsage(T.DynamicDrawUsage);if(R[1])R[1].instanceMatrix=R[0].instanceMatrix;for(const m of R){m.frustumCulled=false;m.count=0;this.g.add(m)}
      if(l<2)R[0].customDepthMaterial=ombre(o.b);return{R,A,c,n:0}});this.M[k].ge=!!o.b.ge;this.M[k].pr=!!o.b.pr;this.M[k].cou=o.b.nk||1.19;vu&&vu(k)}return Object.keys(this.n).every(k=>this.M[k])}
  begin(){for(const k in this.M)for(const l of this.M[k])l.n=0}
  // D distance caméra ; ph,mv marche ; b graine ; look tête ; br bras ; nod
  put(k,D,x,y,z,yaw,s,o={}){const M=this.M[k];if(!M||false)return;let l=D<5.5?0:D<17?1:2;while(l<2&&M[l].n>=M[l].c)l++;const q=M[l];if(q.n>=q.c)return;this.e.set(o.tilt||0,yaw,o.roll||0,'YXZ');this.mx.compose(this.a.set(x,y,z),o.cote?this.q.setFromEuler(this.e).multiply(QC.setFromAxisAngle(AY,o.cote)):this.q.setFromEuler(this.e),this.b.set(s,s*(o.sy||1),s));const i=q.n++,ge=M.ge?(o.peur?0:o.ge??MG(U.time.value,o.b||0)):0,ar=M.ge?0:o.arm||0;q.R[0].setMatrixAt(i,this.mx);q.A[0].setXYZW(i,o.ph||0,o.mv||0,o.b||0,(o.look||0)*(1-ge));q.A[1].setXYZW(i,o.br||0,(o.nod||0)*(1-ge),ge||ar,M.pr?o.peur||0:o.push||0)}
  end(){for(const k in this.M)for(const l of this.M[k]){for(const m of l.R){m.count=l.n;m.visible=l.n>0}if(l.n){l.R[0].instanceMatrix.needsUpdate=true;l.A[0].needsUpdate=l.A[1].needsUpdate=true}}}}
const ombre=B=>{const gu=GU(B);const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),u={value:new T.Vector4(B.hip||0,B.kn||0,B.sh||0,B.nk||0)};m.onBeforeCompile=s=>{s.uniforms.bq=u;Object.assign(s.uniforms,gu);s.uniforms.uT=U.time;s.vertexShader=GV(B)+'uniform float uT;attribute vec4 wt,st,st2;uniform vec4 bq;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 objN=vec3(0.);'+ART)};m.customProgramCacheKey=()=>'peo'+(B.ge?'g':'')+(B.ar?'a':'')+(B.pr?'p':'');return m};
// objets fixes (nourriture, charrettes) : même rendu, sans animation
export async function objet(k){const o=await charge(k);return{g:o.g,m:[mats(k,o,0),mats(k,o,1),mats(k,o,2)]}}
