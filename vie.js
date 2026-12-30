// La vie sur les chemins : charrettes, repiqueuses des rizières, voyageurs, habitants du hameau, nourriture des boutiques
import * as T from 'three';
import * as W from './world.js';
import{Peuple,objet}from'./peuple.js';
import{ETALS}from'./etals.js';
const {U,FU,V,mix,walkY,rng}=W,an=a=>Math.atan2(Math.sin(a),Math.cos(a));
class Objets{ // un modèle, n exemplaires, trois niveaux de détail
  constructor(gr,k,n){this.k=k;this.n=n;this.g=gr;this.l=null}
  async charge(){const o=await objet(this.k);this.l=o.g.map((g,i)=>{const R=o.m[i].map(m=>new T.InstancedMesh(g,m,this.n));R[0].castShadow=i<2;R[0].receiveShadow=true;if(R[1])R[1].instanceMatrix=R[0].instanceMatrix;for(const m of R){m.frustumCulled=false;m.count=0;m.visible=false;this.g.add(m)}return{R,n:0}})}
  begin(){if(this.l)for(const l of this.l)l.n=0}
  put(D,m,a=9,b=30){if(!this.l)return;const l=this.l[D<a?0:D<b?1:2];l.R[0].setMatrixAt(l.n++,m)}
  end(){if(this.l)for(const l of this.l){for(const m of l.R){m.count=l.n;m.visible=l.n>0}if(l.n)l.R[0].instanceMatrix.needsUpdate=true}}}
const route=p=>{const l=[0];for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,l,L:l[l.length-1]}},sur=(R,s,o)=>{s=Math.max(0,Math.min(R.L-.01,s));let a=0,b=R.l.length-1;while(b-a>1){const m=(a+b)>>1;R.l[m]<=s?a=m:b=m}const t=(s-R.l[a])/(R.l[a+1]-R.l[a]||1),[x,z]=R.p[a],[c,d]=R.p[a+1],l=Math.hypot(c-x,d-z)||1,dx=(c-x)/l,dz=(d-z)/l;return[mix(x,c,t)-dz*o,mix(z,d,t)+dx*o,Math.atan2(dx,dz)]};
export function makeVie(scene,noRef,me,fight,hm){
  const r=rng(77),GR=new T.Group();scene.add(GR);noRef.push(GR);const rev=a=>a.slice().reverse();
  // ---- itinéraires
  const iP=(z)=>{let b=0,d=1e9;W.PATH.forEach((q,i)=>{const e=Math.abs(q[1]-z);if(e<d){d=e;b=i}});return b},R1=route([...rev(W.BR).filter(q=>q[0]<-5.5),...W.RL]),R2=route([...W.PATH.slice(iP(60),iP(-80)),...W.PV.filter(q=>q[0]>-86)]),R3=route(W.RL.slice(3)),R4=route(W.BR.filter(q=>q[0]<-47)),HR=[W.PV.filter(q=>q[0]<-79),...W.HL].map(route);
  const CH=[],ajC=(R,t,k,v,q='charretier')=>CH.push({R,t:t*R.L,k,v,d:CH.length%2?-1:1,q,ph:r()*6,b:r(),yaw:null,w:1,tr:0,rl:0,s:.98+.05*r()});
  ajC(R1,.08,'ch_riz',1.05);ajC(R1,.72,'ch_leg',.95);ajC(R2,.10,'ch_foin',1.0);ajC(R2,.46,'ch_leg',1.05);ajC(R2,.86,'ch_riz',.95);ajC(R3,.5,'ch_foin',.9);ajC(R4,.4,'ch_leg',.9);
  const VO=[];for(const[R,n]of[[R1,6],[R2,8],[R3,3]])for(let i=0;i<n;i++)VO.push({R,t:(i+r()*.7)/n*R.L,d:i%2?1:-1,o:(i%2?.55:.75),v:.95+.35*r(),k:['porteur','fermiere','marchande','bucheron','moissonneur','ancien','servante'][(VO.length*3+i)%7],ph:r()*6,b:r(),w:1,s:.97+.07*r()});
  // ---- repiqueuses : des lignes de femmes courbées dans l'eau, porteurs sur les digues
  const RW=[];{const Z=W.RZ;let c=0;for(let j=0;j<4;j++)for(let i=0;i<Z.n;i++){const x0=Z.x0+i*Z.w+.9,[z0,z1]=Z.rows[j];if((i+j)%2==0||j==1){const n=j==1?3:2,z=mix(z0,z1,.35+.3*r());for(let k=0;k<n;k++)RW.push({x:x0+1.5+k*2.3+r()*.7,z:z+(r()-.5)*1.4,x0:x0+.6,x1:x0+Z.w-2.4,yaw:3.1416*(j%2)+(r()-.5)*.5,k:'riziere',ph:r()*6,b:r(),s:.95+.08*r(),y:W.rzY(x0+2)-.34})}}
    for(const[x,z,yaw,k]of[[24,82.9,.2,'porteur'],[33.5,86.4,3.0,'ancien'],[45.2,83.0,-.3,'fermiere'],[52,86.5,3.3,'marchande'],[28.4,86.6,2.9,'gamin']])RW.push({x,z,yaw,k,fix:1,ph:r()*6,b:r(),s:1,y:walkY(x,z)})}
  // ---- hameau : qui fait quoi
  const HB=[],TY=['chat','renard','shiba','koala','brebis','moineau','coq','grenouille','panda','faucon'];{let i=0;const VE=['panda','grenouille','brebis'];let v=0;for(const q of hm.sp){const y=q.y??walkY(q.x,q.z);if(q.b)HB.push({...q,y,k:q.m=='v'?VE[v++%3]:TY[(i++*3+1)%8],ph:r()*6,b:r(),s:.96+.08*r()});else HB.push({...q,y,k:q.m=='j'?['shiba','chat','coq'][i++%3]:TY[(i++*7+2)%10],ph:r()*6,b:r(),s:.96+.08*r()})}
    for(const[x,y,z,yaw,k]of hm.HA_)HB.push({x,y,z,yaw,k:k||TY[i++%10],m:'s',ph:r()*6,b:r(),s:1});
    for(const[x,z,n]of[[-88.6,-98.9,3],[-95.6,-96.6,2],[-86.2,-90.0,2],[-97.8,-105.6,2]])for(let j=0;j<n;j++){const g=j/n*6.283+x,R=.72;HB.push({x:x+Math.cos(g)*R,z:z+Math.sin(g)*R,y:walkY(x,z),yaw:Math.atan2(-Math.cos(g),-Math.sin(g)),k:TY[(i+=3)%10],m:'g',ph:r()*6,b:r(),s:.96+.08*r()})}
    for(let j=0;j<11;j++){const R=HR[j<4?0:1+j%5];HB.push({R,t:r()*R.L,d:j%2?1:-1,o:(r()-.5)*1.5,v:.75+.5*r(),k:TY[(j*3)%10],m:'r',ph:r()*6,b:r(),w:1,s:.95+.09*r()})}}
  const compte=(...L)=>{const n={};for(const l of L)for(const o of l)n[o.k]=(n[o.k]||0)+1;return n},P1=new Peuple(GR,{...compte(VO,RW),charretier:CH.length}),P2=new Peuple(GR,compte(HB)),OC={},OF=[];for(const k of['ch_riz','ch_leg','ch_foin'])OC[k]=new Objets(GR,k,CH.filter(c=>c.k==k).length);OC.r=new Objets(GR,'ch_roue',CH.length*2);
  const nk={};for(const e of ETALS)(nk[e.k]||=[]).push(e);for(const k in nk)OF.push({o:new Objets(GR,k,nk[k].length),l:nk[k].map(e=>({...e,m:new T.Matrix4().makeRotationY(e.ry).scale(new T.Vector3(1.24,1.24,1.24)).setPosition(e.x,e.y,e.z)}))});
  const S={CH,RW,HB,VO,P1,P2,GR};S.charge=async()=>{await Promise.all(Object.values(OC).map(o=>o.charge()));await P1.charge();for(const o of OF)await o.o.charge();await P2.charge();S.pret=true};
  const M=new T.Matrix4(),M2=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),a=V(),b=V();
  const marche=(o,dt,c)=>{const d=Math.hypot((o.x??1e3)-me.p.x,(o.z??1e3)-me.p.z);o.w=mix(o.w,d<(c?2.6:1.25)?0:1,Math.min(1,dt*3.5));if(o.tr>0){o.tr-=dt}else{o.t+=o.d*o.v*o.w*dt;if(o.t>o.R.L-1.5&&o.d>0||o.t<1.5&&o.d<0){o.d*=-1;o.tr=c?3.2:1.4}}
    const g=(c?.55:o.o)*(o.d>0?1:-1);o.og=o.og===undefined?g:mix(o.og,g,Math.min(1,dt*.9));const p=sur(o.R,o.t,o.og),ty=p[2]+(o.d<0?3.1416:0);o.x=p[0];o.z=p[1];o.yaw=o.yaw===null||o.yaw===undefined?ty:o.yaw+an(ty-o.yaw)*Math.min(1,dt*(c?1.3:3));const y=walkY(o.x,o.z);o.y=o.y===undefined||Math.abs(o.y-y)>1.5?y:mix(o.y,y,Math.min(1,dt*9));const v=o.tr>0?.35:o.v*o.w;o.ph+=dt*v*3.35/(o.s||1);o.mv=Math.min(1,v*1.1);o.dd=v*dt;return d};
  const regard=(o,D)=>{if(D>5.5)return 0;const x=an(Math.atan2(me.p.x-o.x,me.p.z-o.z)-o.yaw);return Math.abs(x)<1.7?Math.max(-.95,Math.min(.95,x)):0};
  const pousse=(o,D,R)=>{if(D<R&&D>.01&&Math.abs(me.p.y-o.y)<1.2){me.p.x=o.x+(me.p.x-o.x)/D*R;me.p.z=o.z+(me.p.z-o.z)/D*R}};
  S.update=(dt,cp)=>{if(!P1.M)return;const t=U.time.value,nu=FU.uLi.value;P1.begin();P2.begin();for(const k in OC)OC[k].begin();
    for(const o of CH){marche(o,dt,1);const D=Math.hypot(o.x-cp.x,o.z-cp.z);if(D>120)continue;const sy=Math.sin(o.yaw),cy=Math.cos(o.yaw),X=o.x+sy*1.72,Z=o.z+cy*1.72,Y=walkY(X,Z);o.cy=o.cy===undefined||Math.abs(o.cy-Y)>1.5?Y:mix(o.cy,Y,Math.min(1,dt*9));const pi=-Math.atan2(walkY(X+sy*.8,Z+cy*.8)-o.cy,.8)*.6;o.pi=mix(o.pi||0,pi,Math.min(1,dt*5));o.rl+=o.dd/.42;
      P1.put('charretier',D,o.x,o.y+Math.abs(Math.cos(o.ph))*.022*o.mv,o.z,o.yaw,o.s,{ph:o.ph,mv:o.mv*.9,b:o.b,tilt:.06,look:regard(o,Math.hypot(me.p.x-o.x,me.p.z-o.z))*.6});
      e.set(o.pi,o.yaw,.010*Math.sin(o.rl*2.7)*o.mv,'YXZ');M.compose(a.set(X,o.cy+.006*Math.sin(o.rl*5)*o.mv,Z),q.setFromEuler(e),b.set(1,1,1));OC[o.k].put(D,M);for(const s of[-1,1]){M2.makeRotationX(o.rl).setPosition(s*.505,.42,0);M2.premultiply(M);OC.r.put(D,M2)}
      const c={x:X,z:Z,y:o.cy};pousse(c,Math.hypot(me.p.x-X,me.p.z-Z),1.02);pousse(o,Math.hypot(me.p.x-o.x,me.p.z-o.z),.42)}
    for(const o of VO){const d=marche(o,dt);if(nu>.8&&o.b>.45)continue;const D=Math.hypot(o.x-cp.x,o.z-cp.z);if(D>95)continue;P1.put(o.k,D,o.x,o.y+Math.abs(Math.cos(o.ph))*.026*o.mv,o.z,o.yaw,o.s,{ph:o.ph,mv:o.mv,b:o.b,tilt:.035*o.mv,roll:.018*Math.sin(o.ph)*o.mv,look:regard(o,d)});pousse(o,d,.36)}
    if(me.p.x>-6&&me.p.z>30)for(const o of RW){if(nu>.8&&!o.fix)continue;const D=Math.hypot(o.x-cp.x,o.z-cp.z);if(D>95)continue;const d=Math.hypot(me.p.x-o.x,me.p.z-o.z);if(o.fix)P1.put(o.k,D,o.x,o.y,o.z,o.yaw+.12*Math.sin(t*.4+o.b*9),o.s,{ph:0,mv:0,b:o.b,look:regard(o,d),sy:1+.006*Math.sin(t*1.8+o.b*9)});
      else{o.ph+=dt;const c=(t*.33+o.b*7)%1,pl=W.ss(.0,.35,c)*(1-W.ss(.55,.95,c)),av=c>.95?dt*.9:0;o.x+=av*(o.sg||=1);if(o.x>o.x1)o.sg=-1;if(o.x<o.x0)o.sg=1;const rep=Math.sin(t*.11+o.b*40)>.86;P1.put('riziere',D,o.x,o.y,o.z,o.yaw,o.s,{ph:o.ph*3,mv:c>.93?.35:0,b:o.b,tilt:rep?.02:.26+.34*pl,br:rep?0:.35*pl*Math.sin(t*9+o.b*9)*.3,look:rep?regard(o,d*.5):.25*Math.sin(t*.5+o.b*20),nod:rep?-.25:-.12})}pousse(o,d,.36)}
    if(me.p.x<-26&&me.p.z<-34)for(const o of HB){if(nu>.8&&o.m!='s'&&o.b>.6)continue;let d;if(o.m=='r')d=marche(o,dt);else d=Math.hypot(me.p.x-o.x,me.p.z-o.z);const D=Math.hypot(o.x-cp.x,o.z-cp.z);if(D>90)continue;const pt=o.k=='moineau',mv=o.m=='r'?o.mv:0,hop=mv?pt?Math.abs(Math.sin(o.ph*.8))*.13*mv:Math.abs(Math.cos(o.ph))*.028*mv:0,L=regard(o,d);
      P2.put(o.k,D,o.x,o.y+hop,o.z,o.yaw+(mv?0:.10*Math.sin(t*.37+o.b*30)),o.s,{ph:o.ph,mv:pt?mv*.4:mv,b:o.b,look:L||(mv?0:.45*Math.sin(t*.31+o.b*50)*Math.sin(t*.13+o.b*9)),nod:o.m=='g'?.10*Math.max(0,Math.sin(t*2.1+o.b*40)):0,tilt:o.m=='j'?.30+.14*Math.sin(t*1.7+o.b*9):.03*mv,roll:mv?.022*Math.sin(o.ph):.010*Math.sin(t*1.1+o.b*12),br:o.m=='g'||o.m=='v'?.10*Math.sin(t*1.6+o.b*30):0,sy:1+(mv?0:.007*Math.sin(t*1.9+o.b*20))});pousse(o,d,o.k=='panda'?.5:.36)}
    P1.end();P2.end();for(const k in OC)OC[k].end();for(const f of OF){f.o.begin();for(const l of f.l){const D=Math.hypot(l.x-cp.x,l.z-cp.z);if(D<75)f.o.put(D,l.m,6.5,20)}f.o.end()}};
  return S}
