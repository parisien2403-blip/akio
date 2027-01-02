// Deux mondes, deux visages : un loup chez les hommes fait fuir et appelle la garde ; un homme chez les animaux n'entre pas.
// La ville des âmes, elle, prend chacun comme il est. Et quand la paix revient, plus personne ne regarde les oreilles.
import {HOMMES} from './dialogues.js';
import {SON} from './sons.js';
const PI=Math.PI,ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),nu=n=>(n||'').replace(/_j$/,''),un=L=>L[Math.random()*L.length|0];
const VILLAGE=/^(chemin|b_canal|bourg|b_temple)$/,CHEZ=/^(i_(poissonnerie|pecheur|auberge|echoppe|the|herboriste)|temple|auberge|echoppe|foyer)$/,BOIS=/^(bois1|bois2|foret|riviere)$/,BETES=/^(animaux|a_etang|a_marche|terrier|i_(ecureuil|lapin|hibou|grenouille|tanuki|loutre))$/;
const homme=o=>HOMMES.has(o.k)||o.k=='riziere';
const CRI=['Un loup ! Un loup !','Il marche debout !','À l’aide ! Un loup !'],ALERTE=['Appelez la garde !','Gardes ! À nous !','Courez chercher les gardes !'],PEUR=['Sauve qui peut !','Rentrez ! Vite !','Fermez les portes !','Les enfants, dedans !','Ne le regardez pas !'],SEUL=['Un loup !','Aaah !','Pas par ici !'];
const STOP=['Un homme ! Ici !','Halte, petit d’homme.','Pas un pas de plus.'],NON=['Va-t’en, s’il te plaît.','Les hommes n’entrent plus ici.','On ne te veut pas de mal. Mais pars.','La dernière fois, ils avaient des torches.','Retourne chez les tiens.'],OUI=['Oh ! C’est toi, louveteau. Passe, passe.','Des oreilles ! Il fallait le dire !','Pardon. On a eu peur de toi.'];
export const REFUS=[['On t’a demandé de partir, petit d’homme.','A:Je ne vous veux aucun mal.','C’est ce qu’ils disaient tous.'],['Ici, on ne parle qu’à ceux qui ont des oreilles. Des vraies.','A:…']];
export function makeAccueil(d){const{me,scene}=d,S={etat:''};let cur=null,t=0,tq=0,caches=[],gardes=[],fuite=[],bl=[],tous=[],sortie=null,mini=0,dit=0,apres=null,perdu=null,arr=0;
  const H=()=>d.hist(),haut=(x,y)=>d.ici().haut(x,y,0),dist=(x,y)=>d.ici().dist(x,y,0);
  // ---------- les bulles : ce qu'on crie, au-dessus des têtes
  const B=[0,1,2].map(()=>{const e=document.createElement('div');e.className='bu';e.setAttribute('aria-hidden','true');document.body.append(e);return{e,o:null,t:0}});
  const bulle=(o,txt,s=2.1)=>{const b=B.find(b=>b.o===o)||B.find(b=>!b.o)||B.slice().sort((a,c)=>a.t-c.t)[0];b.o=o;b.t=s;b.e.textContent=txt;place(b);b.e.classList.add('on')};
  const place=b=>{const p=d.ecran(b.o),w=b.e.offsetWidth/2+8;b.e.style.transform=`translate(${Math.max(w,Math.min(innerWidth-w,p[0])).toFixed(1)}px,${Math.max(66,p[1]).toFixed(1)}px) translate(-50%,-100%)`};
  const bulles=dt=>{for(const b of B)if(b.o){b.t-=dt;if(b.t<=0||b.o.parti){b.e.classList.remove('on');b.o=null}else place(b)}};
  // ---------- où l'on est, et ce que l'histoire permet
  const paix=()=>{const h=H();return h&&(h.fini||h.apres('8e'))};
  const force=()=>{const h=H();return!!(h&&h.contraint&&h.contraint())};
  S.zone=()=>{const n=nu(d.ici().n);return paix()?'':VILLAGE.test(n)?'v':CHEZ.test(n)?'c':BOIS.test(n)?'s':BETES.test(n)?'b':''};
  S.refuse=()=>!d.loup()&&S.zone()=='c'&&!S.etat;S.menace=()=>loups().length>0;S.actif=()=>/cri|arrive|combat|bloque|repli/.test(S.etat);S.ferme=()=>!!S.etat&&S.etat!='rentre';S.bloque=()=>S.etat=='bloque';
  // qui fait peur : Akio, ou sa sœur, selon le visage qu'ils portent
  const loups=()=>[...d.loup()?[me]:[],...d.linLoup()?[d.li]:[]];
  const vers=o=>{let b=me,m=1e9;for(const q of S.craint&&S.craint.length?S.craint:[me]){const D=Math.hypot(q.x-o.x,q.y-o.y);if(D<m){m=D;b=q}}return b};
  const face=(o,dt,k=9)=>{const q=vers(o),w=Math.atan2(q.x-o.x,-(q.y-o.y));o.a=ang(o.a+ang(w-o.a)*Math.min(1,dt*k));o.a0=o.a;o.rg=Math.max(-1,Math.min(1,ang(w-o.a)))};
  const reset=()=>{for(const b of B){b.e.classList.remove('on');b.o=null}S.etat='';t=0;tq=0;caches=[];gardes=[];fuite=[];bl=[];tous=[];S.craint=null;sortie=null;dit=0;apres=perdu=null};S.reset=reset;
  // ---------- courir jusqu'à une porte
  const libre=(x,y)=>{if(dist(x,y)>.2)return[x,y];for(let r=.25;r<3.6;r+=.25)for(let i=0;i<16;i++){const a=i/16*2*PI,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(dist(X,Y)>.24)return[X,Y]}return[x,y]};
  const portes=()=>d.ici().portes.map(p=>{const q=p.r,x=Math.max(-12,Math.min(12,(Math.max(q[0],-12.6)+Math.min(q[1],12.6))/2)),y=Math.max(-6,Math.min(q[3]<20?9:q[2]+.2,(Math.max(q[2],-6)+Math.min(q[3],q[2]+1.2))/2)),bord=Math.abs(x)>9.2&&p.r[1]-p.r[0]>5;
    let P=[x,y];if(bord){const s=Math.sign(x);const X=s>0?q[0]:q[1];P=[X-s*.1,-4];let m=-1;for(let yy=Math.max(-8,q[2]);yy<Math.min(1,q[3]);yy+=.4){const k=Math.min(.8,dist(X-s*.2,yy))-.04*Math.abs(yy+4);if(k>m){m=k;P=[X-s*.1,yy]}}}else P=libre(x,Math.max(y,-7));return{x:P[0],y:P[1],bord,d:p.d,v:nu(p.vers)}});
  const route=(o,x,y)=>{const[a,b]=libre(o.x,o.y),[u,v]=libre(x,y);let L=[];try{L=d.piste(a,b,u,v)}catch(e){}const R=[];if(Math.hypot(a-o.x,b-o.y)>.05)R.push([a,b]);for(let i=0;i<L.length;i++)if(i%2==0||i==L.length-1)R.push(L[i]);R.push([x,y]);return R};
  // avance sur sa route ; rend vrai quand il n'y a plus de chemin
  const avance=(o,dt,v)=>{const L=o.rt_;let vise=0;if(L&&L.length){let[x,y]=L[0],D=Math.hypot(x-o.x,y-o.y);while(D<.22&&L.length>1){L.shift();[x,y]=L[0];D=Math.hypot(x-o.x,y-o.y)}if(D>.08||L.length>1){vise=v;const s=Math.min(D,(o.w||0)*dt);o.x+=(x-o.x)/(D||1)*s;o.y+=(y-o.y)/(D||1)*s;const w=Math.atan2(x-o.x,-(y-o.y));if(D>.05)o.a=ang(o.a+ang(w-o.a)*Math.min(1,dt*9))}else L.length=0}
    o.w=(o.w||0)+(vise-(o.w||0))*Math.min(1,dt*7);o.ph+=dt*o.w*4.4/(o.s||1);o.mv=Math.min(1,o.w/.8);o.a0=o.a;return!L||!L.length};
  const leve=o=>{if(o.m!='acc'){o.av={m:o.m,x:o.x,y:o.y,z:o.z,a:o.a,a0:o.a0,as:o.as,f:o.f,v:o.v};o.m='acc';o.as=0;o.z=undefined;if(o.f&&o.k!='riziere'&&d.PE().M[o.k])o.f=undefined;o.mv=0;o.w=0}};
  const fuir=(o,att,P)=>{leve(o);let b=null,m=1e9;for(const p of P){const D=Math.hypot(p.x-o.x,p.y-o.y),q=D+(Math.hypot(p.x-me.x,p.y-me.y)<3.2?9:0)+((p.x-o.x)*(me.x-o.x)+(p.y-o.y)*(me.y-o.y)>0&&Math.hypot(me.x-o.x,me.y-o.y)<4?3:0)+Math.random()*1.5;if(q<m){m=q;b=p}}o.but=b;o.att=att;o.vu_=0;o.ret=0;o.vf=/fillette|gamin/.test(o.k)?3.1:/ancien|aieule/.test(o.k)?2.0:2.5+Math.random()*.6;o.rt_=null};
  const fuyards=(L,dt)=>{for(const o of[...L]){if((o.att-=dt)>0){o.vu_=(o.vu_||0)+dt;if(o.vu_<o.ret)continue;const u=o.vu_-o.ret;face(o,dt,10);o.tr=1;if(!o.garde_){o.peur=Math.min(1,(o.peur||0)+dt*5.5);o.hop=u<.34?Math.sin(u/.34*PI)*.13:0;const q=vers(o),D=Math.hypot(q.x-o.x,q.y-o.y)||1;if(u>.25&&D<6){const v=.55*dt,x=o.x+(o.x-q.x)/D*v,y=o.y+(o.y-q.y)/D*v;if(dist(x,y)>.22){o.x=x;o.y=y;o.ph+=dt*3;o.mv=.35}}}continue}if(o.hop)o.hop=0;o.tr=0;o.rg=undefined;if(!o.garde_)o.peur=Math.max(o.b>.5?.96:.72,(o.peur||1)-dt*.5);if(!o.but){L.splice(L.indexOf(o),1);continue}if(!o.rt_){o.rt_=route(o,o.but.x,o.but.y);o.fu=0;if(o.but.bord)o.rt_.push([o.but.x+Math.sign(o.but.x)*2.2,o.but.y])}o.fu+=dt;if(avance(o,dt,o.vf)||o.fu>14){o.parti=1;L.splice(L.indexOf(o),1);const G=d.GE(),i=G.indexOf(o);if(i>=0){G.splice(i,1);if(o.pose)caches.push(o)}if(o.garde_)gardes.splice(gardes.indexOf(o),1);if(!o.but.bord&&Math.hypot(o.x-me.x,o.y-me.y)<9)SON.joue('porte'+(Math.random()<.5?1:2),.14)}}};
  // ---------- le loup chez les hommes
  function crie(){const L=d.GE().filter(homme);if(!L.length)return;const z=S.zone(),f=force()||z!='v',P=portes();S.etat='cri';S.seul=f;t=0;L.sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));
    S.craint=loups();L.forEach((o,i)=>{const q=vers(o),D=Math.hypot(q.x-o.x,q.y-o.y),r=Math.min(.9,.04+D*.055+Math.random()*.12);fuir(o,r+1.15+Math.random()*.75,P);o.ret=r});fuite=L;bulle(L[0],un(f?SEUL:CRI),2.2);if(L[1])S.b2=L[Math.min(L.length-1,1+(Math.random()*2|0))];if(L[3])S.b3=L[3];SON.joue('tambour1',.22,0,1.3)}
  const KG=['lancier','rempart'];
  function arrive(){S.etat='arrive';arr=0;const P=portes(),cher=p=>{const D=Math.hypot(p.x-me.x,p.y-me.y);return Math.abs(D-8)+(p.bord?0:3)+(D<4.5?20:0)},p=P.sort((a,b)=>cher(a)-cher(b))[0]||{x:me.x+6,y:me.y};d.troupe().charge();
    gardes=KG.map((k,i)=>({k,x:p.x+(p.bord?Math.sign(p.x)*(.9+i*.9):(i-.5)*.5),y:p.y+(p.bord?(i-.5)*.5:0),a:0,s:1.1,ph:i*2,mv:0,w:0,b:.3+i*.3,garde_:1,lk:0,rt_:null,tr_:0}));SON.joue('gong1',.34);setTimeout(()=>SON.joue('gong1',.22),620);d.dis('La garde arrive ! Bats-toi, ou quitte le village.',3600)}
  const combat=()=>{S.etat='combat';const L=gardes;gardes=[];d.cbt().gardes({L,arene:{x:me.x,y:me.y,rx:5.2,ry:3.2}},{gagne:()=>{const f=perdu&&perdu.g;S.etat='repli';t=0;gardes=d.cbt().vaincus;const P=portes();for(const o of gardes){o.garde_=1;o.m='';fuir(o,0,P);o.vf=3.3}fuite=[...fuite,...gardes];bulle(gardes[0],'Repli ! Repli !',2.2);if(f)f();else d.dis('La garde se replie. Le village reste portes closes.',4600)},perd:()=>{const f=perdu&&perdu.p;d.cbt().fin();gardes=[];if(f)f();else d.chasse()}})};
  // repéré pendant l'histoire : les deux gardes les plus proches viennent, les autres courent donner l'alerte
  S.surpris=(L,g,p)=>{if(S.etat=='combat'||S.etat=='arrive')return;perdu={g,p};L=L.map(a=>({k:a.k,x:a.x,y:a.y,a:a.a,s:a.s,ph:a.ph,mv:a.mv,w:0,b:a.b,garde_:1,lk:0,tr_:0})).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));gardes=L.slice(0,2);d.troupe().charge();S.etat='arrive';arr=0;t=0;bulle(gardes[0],'Le loup ! Saisissez-le !',2);if(gardes[1])S.b2=gardes[1];const R=L.slice(2);if(R.length){const P=portes();for(const o of R){fuir(o,.3,P);o.vf=3;gardes.push(o);o.messager=1}fuite.push(...R)}SON.joue('gong1',.34)};
  // ---------- un homme chez les bêtes
  function barre(){const P=portes(),z=nu(d.ici().n),ext=P.filter(p=>p.bord||/^(i_|terrier)/.test(z)||p.v=='<'),Q=ext.length?ext:P;if(!Q.length)return;sortie=Q.sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y))[0];
    const L=d.GE().filter(o=>!homme(o)&&!(o.n>0)).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));if(!L.length)return;S.etat='bloque';t=0;dit=0;mini=Math.hypot(me.x-sortie.x,me.y-sortie.y);S.craint=null;const pris=L.filter(o=>!o.as&&!o.re);bl=pris.slice(0,Math.min(5,pris.length));tous=d.GE().filter(o=>!homme(o));tous.forEach((o,i)=>{if(!o.as)leve(o);o.rt_=null;o.tq=0;o.ret=Math.min(.8,.05+Math.hypot(o.x-me.x,o.y-me.y)*.05)});bl.sort((a,b)=>lat(a)-lat(b));bulle(bl[0],un(STOP),2.4);SON.joue('tambour1',.16,0,1.6)}
  const lat=o=>{let x=-sortie.x,y=(sortie.bord?-3.6:-1)-sortie.y;const l=Math.hypot(x,y)||1;return(-(y/l))*(o.x-me.x)+(x/l)*(o.y-me.y)};
  const devant=i=>{let dx=-sortie.x,dy=(sortie.bord?-3.6:-1)-sortie.y;const ex=me.x-sortie.x,ey=me.y-sortie.y,E=Math.hypot(ex,ey);if(E>1.2){dx=dx*.4+ex/E*6;dy=dy*.4+ey/E*6}const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const c=(i-(bl.length-1)/2)*.74,f=1.30-.10*c*c;return[me.x+dx*f-dy*c,me.y+dy*f+dx*c]};
  const rentrez=L=>{for(const o of L){const v=o.av;if(!v)continue;o.rt_=route(o,v.m=='va'?o.x:v.x,v.m=='va'?o.y:v.y);o.re=1}};
  const range=(o,dt)=>{if(avance(o,dt,1.3)){const v=o.av;if(v.m=='va'){let m=99;o.l.forEach((p,i)=>{const D=Math.hypot(p[0]-o.x,p[1]-o.y);if(D<m){m=D;o.i=i}})}else{o.x=v.x;o.y=v.y}Object.assign(o,{m:v.m,z:v.z,a0:v.a0,as:v.as,f:v.f,re:0,mv:0,w:0,av:null});return true}return false};
  // ---------- à chaque image
  S.maj=dt=>{const l=d.ici();if(l!==cur){cur=l;reset();return}if(!d.libre())return bulles(dt);bulles(dt);t+=dt;const z=S.zone(),loup=d.loup();
    for(const o of d.GE())if(o.re&&range(o,dt)){}
    if(!S.etat){if(d.enMue()||me.n||d.cbt().on||d.hist()&&d.hist().ombre&&d.hist().ombre())return;if(S.menace()&&z&&z!='b'&&t>.35&&d.GE().some(o=>homme(o)&&Math.hypot(o.x-me.x,o.y-me.y)<(z=='s'?6.5:13)))crie();else if(!loup&&z=='b'&&t>.15&&d.GE().some(o=>!homme(o)))barre();return}
    if(fuite.length)fuyards(fuite,dt);
    if(S.b2&&t>.9){bulle(S.b2,S.etat=='arrive'?'Ne le laisse pas filer !':S.seul?un(SEUL):un(ALERTE),2);S.b2=null}if(S.b3&&t>1.5){if(!S.b3.parti)bulle(S.b3,un(PEUR),1.7);S.b3=null}
    if(S.etat=='cri'){if(S.seul){if(!fuite.length)S.etat='vide'}else if(t>3.1&&!me.n)arrive();return}
    if(S.etat=='arrive'){arr+=dt;const T=d.troupe(),L=gardes.filter(o=>!o.messager);if(!L.every(o=>T.M[o.k]))return;let pret=0;for(const o of L){if((o.tq=(o.tq||0)-dt)<0||!o.rt_){o.tq=.45;o.rt_=route(o,me.x,me.y)}const D=Math.hypot(me.x-o.x,me.y-o.y);if(D>1.9)avance(o,dt,3.5);else{avance(Object.assign(o,{rt_:[]}),dt,0);o.rt_=null}if(D<2.7)pret++}
      if(me.n){arr=0;return}if(pret>=L.length||pret&&arr>3.5||arr>9){for(const o of L)if(Math.hypot(me.x-o.x,me.y-o.y)>4.5){const[x,y]=libre(me.x+(o.x>me.x?2.4:-2.4),me.y+.3);o.x=x;o.y=y}gardes=L;combat()}return}
    if(S.etat=='repli'){if(!gardes.length)S.etat='vide';return}
    if(S.etat=='vide'){if(!loup&&!S.vd){S.vd=1;d.dis('Les volets restent clos. Reviens plus tard, avec ton visage d’homme.',4600)}if(loup)S.vd=0;return}
    if(S.etat=='bloque'){if(loup){if(d.enMue())return;bulle(bl[0],un(OUI),2.8);for(const o of tous)o.rg=undefined;rentrez(tous.filter(o=>o.m=='acc'));tous=[];bl=[];S.etat='';t=-1;SON.joue('cloche3',.14,0,1.3);return}
      const q=Math.hypot(me.x-sortie.x,me.y-sortie.y);mini=Math.min(mini,q);const lim=mini+.95;if(q>lim){const k=lim/q;d.pousse(sortie.x+(me.x-sortie.x)*k,sortie.y+(me.y-sortie.y)*k)}
      for(const o of tous){if(t<o.ret)continue;if(!bl.includes(o)){if(o.as){const w=Math.atan2(me.x-o.x,-(me.y-o.y));o.rg=Math.max(-1,Math.min(1,ang(w-o.a)))}else face(o,dt,4.5)}}
      bl.forEach((o,i)=>{if(t<o.ret+.25){if(t>o.ret)face(o,dt,8);return}const[x,y]=devant(i),D=Math.hypot(x-o.x,y-o.y);if((o.tq-=dt)<0){o.tq=D>2?.5:.12;if(D>2)o.rt_=route(o,x,y);else if(dist(x,y)>.16)o.rt_=[[x,y]]}const fin=D<.12;avance(o,dt,D>2?2.7:Math.min(2.7,.6+D*2.4));if(D<.9)face(o,dt,12);else{const w=Math.atan2(me.x-o.x,-(me.y-o.y));o.rg=Math.max(-.95,Math.min(.95,ang(w-o.a)))}o.tr=0});
      if(dit==0&&t>2.3){dit=1;if(bl[1])bulle(bl[1],NON[0],2.4);d.dis(H()&&H().contraint&&H().contraint()?'Les animaux ne laissent passer aucun homme. Fais demi-tour.':'Les animaux ne laissent passer aucun homme. Deviens loup, ou fais demi-tour.',5200)}else if(dit&&t>dit*4.6+2){bulle(bl[dit%bl.length],NON[dit%NON.length],2.6);dit++}}};
  // ce qui reste d'eux : la hotte posée, la charrette ; et les gardes quand ils ne se battent pas encore
  S.restes=(PE,t_)=>{for(const o of caches){const[q,x,y,a]=o.pose,D=Math.hypot(me.x-x,me.y-y);PE.put(q,D<4?3:9,x,o.z||o.av&&o.av.z||0,-y,a,o.s,{b:.5})}};
  S.dessine=t_=>{const T=d.troupe();T.begin();for(const o of[...gardes,...d.cbt().soldats()]){const D=Math.hypot(me.x-o.x,me.y-o.y),p=o.p_||{};T.put(o.k,3,o.x,haut(o.x,o.y)+(p.lift||0)+Math.abs(Math.cos(o.ph))*.03*o.mv,-o.y,o.a,o.s,{ph:o.ph,mv:o.mv,b:o.b,tilt:(p.tilt||0)+.10*o.mv,roll:(p.roll||0)+.02*Math.sin(o.ph)*o.mv,nod:p.nod||0,br:p.br||0,arm:p.arm||0,push:p.push||0,sy:p.sy||1+.006*Math.sin(t_*2+o.b*20)})}T.end()};
  Object.defineProperties(S,{gardesL:{get:()=>gardes},mini:{get:()=>mini},sortie:{get:()=>sortie},bl:{get:()=>bl},fuite:{get:()=>fuite}});
  return S}
