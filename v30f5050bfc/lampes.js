// Les lanternes de papier : une 出口 à chaque sortie, et celle du bonheur, 福, là où l'histoire attend Akio
import * as T from 'three';
import {VS,TON,PL} from './semis.js';
import TA from './c/lampes.js';
import OU from './c/sorties.js';
const TX={},LD=new T.TextureLoader(),image=f=>TX[f]||=(()=>{const t=LD.load('c/'+f+'.webp');t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;return t})();
const FS=`uniform sampler2D im,ib;uniform float cl,op,fl,ex,ec;varying vec2 u;${TON}
void main(){vec4 t=texture2D(im,u);float a=t.a*op;if(a<.02)discard;vec3 b=texture2D(ib,u).rgb,v=1.-(1.-clamp(t.rgb*pow(cl,1./2.2),0.,1.))*(1.-min(b*fl,vec3(1.)));v=clamp(v,0.,.955);vec3 c=pow(v,vec3(2.2));for(int i=0;i<6;i++)c*=pow((v+.006)/(ton(c)+.006),vec3(1.7));gl_FragColor=vec4(c*a,a);}`;
const FH=`uniform float op,fl,ex,ec;uniform vec3 te;varying vec2 u;void main(){float r=length(u-.5)*2.,g=max(0.,exp(-r*r*5.5)-.004);gl_FragColor=vec4(te*g*fl*op/(ex*ec),0.);}`;
const DALLES=/^(b_|bourg|k_|f_|fantomes|palais|temple|peche)/;
export function makeLampes(d){const{scene,cu,me}=d,nu=n=>n.replace(/_j$/,'');let vu=null,L=[],but=null,cle='';
  for(const k in TA)for(const p of'ab')image(k+'_'+p);
  const lampe=(k,x,y)=>{const q=TA[k],l=d.lieu(),G=new T.Group(),mk=(fs,t,a,u,plus)=>{const m=new T.Mesh(PL,new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,transparent:true,depthWrite:!plus,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:plus?T.OneFactor:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:plus?T.OneFactor:T.OneMinusSrcAlphaFactor,uniforms:{tai:{value:new T.Vector2(...t)},anc:{value:new T.Vector2(...a)},op:{value:0},fl:{value:1},ex:cu.ex,ec:cu.ec,...u}}));m.frustumCulled=false;m.renderOrder=plus?4:3;G.add(m);return m};
    const c=mk(FS,q.t,q.a,{im:{value:image(k+'_a')},ib:{value:image(k+'_b')},cl:{value:Math.max(.42,Math.min(1.,.30+.56*l.clair(x,y)))}}),H=q.r*7.5,ox=(q.f[0]-q.a[0])*q.t[0],oy=(q.f[1]-q.a[1])*q.t[1],h=mk(FH,[H,H],[.5-ox/H,.5-oy/H],{te:{value:new T.Vector3(1,.34,.085)}},1),s=mk(FH,[1.9,.72],[.5-ox*.6/1.9,.5],{te:{value:new T.Vector3(1,.40,.12)}},1);
    G.position.set(x,l.haut(x,y,0),-y);scene.add(G);return{g:G,c,h,s,x,y,k,op:0,vif:0,cl:c.material.uniforms.cl.value,ph:Math.random()*9}};
  const ote=o=>{scene.remove(o.g);for(const m of[o.c,o.h,o.s])m.material.dispose()};
  // une place tout près du but, dégagée, plutôt derrière que devant
  const place=(l,[x,y])=>{let b=null,m=-9;for(const r of[.62,.8,1,1.25])for(let i=0;i<16;i++){const a=i*Math.PI/8,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r,h=l.haut(u,v,0);if(!isFinite(h)||Math.abs(h-l.haut(x,y,0))>.22||l.dist(u,v,0)<.06)continue;let w=0;for(const z of[.08,.5,1,1.5])w+=Math.min(1,d.voit(u,v,h+z));const s=w*1.1-r*.6+.35*Math.sin(a)-.25*Math.cos(a)+Math.min(.3,l.dist(u,v,0))-(l.portes.some(p=>u>p.r[0]-.2&&u<p.r[1]+.2&&v>p.r[2]-.2&&v<p.r[3]+.2)?3:0)-([...d.gens(),...(l.gens||[])].some(g=>g.x!==undefined&&(Math.hypot(g.x-u,g.y-v)<.5||Math.abs(g.x-u-.4)<.55&&g.y>v-.2&&g.y<v+2.4))?1.6:0);if(s>m){m=s;b=[u,v]}}return m>2.2?b:null};
  const P=new T.Vector3(),Q=new T.Vector3(),R=new T.Vector3();
  return{eclaire(cam){const V=cu.gP.value;cu.gQ.value.set(cam.aspect,d.nuit()?.62:0);let i=0;R.setFromMatrixColumn(cam.matrixWorld,0);Q.setFromMatrixColumn(cam.matrixWorld,1);const H=Q.clone();for(const o of[...L,but]){if(!o||i>4)continue;const q=TA[o.k];P.copy(o.g.position).addScaledVector(R,(q.f[0]-q.a[0])*q.t[0]).addScaledVector(H,(q.f[1]-q.a[1])*q.t[1]);Q.copy(P).addScaledVector(R,q.r);P.project(cam);Q.project(cam);if(Math.abs(P.x)>1.4||Math.abs(P.y)>1.4||P.z>1)continue;V[i++].set(.5+.5*P.x,.5+.5*P.y,Math.abs(Q.x-P.x)*.5,o.op*(.85+.35*o.vif))}const r_=d.ronde&&d.ronde();if(r_&&i<5){P.copy(r_);Q.copy(P).addScaledVector(R,.11);P.project(cam);Q.project(cam);if(Math.abs(P.x)<1.4&&Math.abs(P.y)<1.4&&P.z<1)V[i++].set(.5+.5*P.x,.5+.5*P.y,Math.abs(Q.x-P.x)*.5,.95)}for(;i<5;i++)V[i].w=0},
get L(){return[...L,but].filter(Boolean)},maj(dt,t){const l=d.lieu();if(!l)return;const n=nu(l.n),dur=DALLES.test(n)||d.dedans(l.n);
    if(vu!==l){vu=l;L.forEach(ote);if(but)ote(but);but=null;cle='';L=(OU[l.n]||OU[n]||[]).map(([v,x,y])=>({...lampe(dur?'sortie_i':'sortie',x,y),v}));for(const o of L)o.op=1}
    const h=d.hist(),libre=h&&d.libre(),c=libre?h.cible():null,ailleurs=c&&nu(h.vers()||'')!=n;let ac=null;
    if(c&&ailleurs){let m=3.4;for(const o of L){const q=Math.hypot(o.x-c[0],o.y-c[1]);if(q<m){m=q;ac=o}}}
    if(libre){const K=c&&!ac?n+(ailleurs?'s':'b'):'';if(K!=cle||but&&c&&Math.hypot(c[0]-but.cx,c[1]-but.cy)>1.3){cle=K;if(but){but.fin=1;L.push(but);but=null}if(K){const p=place(l,c);if(p){but=lampe((ailleurs?'sortie':'but')+(dur?'_i':''),p[0],p[1]);but.cx=c[0];but.cy=c[1]}}}}
    for(const o of[...L,but]){if(!o)continue;o.op+=((o.fin?0:1)-o.op)*Math.min(1,dt*3);const A=o==ac||o==but;o.vif+=((A?1:0)-o.vif)*Math.min(1,dt*2);
      const fl=.96+.05*Math.sin(t*7.3+o.ph)*Math.sin(t*3.1+o.ph*2)+.03*Math.sin(t*17+o.ph),po=o.vif*(.5+.5*Math.sin(t*2.4)),nt=d.nuit()?1:0;for(const m of[o.c,o.h,o.s])m.material.uniforms.op.value=o.op;o.c.material.uniforms.cl.value=o.cl*(nt?.7:1);o.c.material.uniforms.fl.value=fl*(.90+.12*o.vif);o.h.material.uniforms.fl.value=fl*((nt?.22:.13)+o.vif*.16+po*.16);o.s.material.uniforms.fl.value=fl*((nt?.20:.07)+o.vif*.08+po*.06);
      if(!o.fin&&!(me.n||0)){const x=me.x-o.x,y=(me.y-o.y)*1.4,q=Math.hypot(x,y),r=.20;if(q<r&&q>.01)d.pousse(o.x+x/q*r,o.y+y/q*r/1.4)}}
    L=L.filter(o=>!(o.fin&&o.op<.02&&(ote(o),1)))}}}
