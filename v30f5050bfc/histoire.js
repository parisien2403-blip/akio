// L'histoire, d'un bout à l'autre : ce module lit le récit étape par étape et met le monde en scène
import {aTaille,pousse,plante,prepare as prepare_} from './semis.js';
import * as T from 'three';
import * as W from './world.js';
import {modele} from './objets3d.js';
import {SON} from './sons.js';
import {LIEUX} from './cartes.js';
import {Peuple} from './peuple.js';
import {QUAIS} from './voyage.js';
import {S,TAG,SEUL,GENERIQUE,APRES} from './recit.js';
import {HOMMES} from './dialogues.js';
const {Geo,C,M4,V}=W,$=k=>document.getElementById(k),PI=Math.PI,nu=n=>n.replace(/_j$/,''),ang=a=>Math.atan2(Math.sin(a),Math.cos(a));
// un texte du récit devient une liste de répliques et de choix
const typo=s=>s.replace(/'/g,'’').replace(/ ([?!;:»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const $pa=()=>document.getElementById('pa').dataset.manette||'A';
export const lignes=t=>{const o=[];for(let l of t.trim().split('\n')){l=l.trim();if(!l)continue;const q=o[o.length-1];if(l.startsWith('? '))o.push({q:typo(l.slice(2)).split('|').map(x=>x.trim()),r:[[],[]]});else if(/^[12] /.test(l)&&q&&q.q)q.r[l[0]-1].push(typo(l.slice(2)));else o.push(typo(l))}return o};
// ce qui dure d'une étape à l'autre tant que rien ne le change
const ENV=S.map(()=>({}));{const e={h:0,lin:1,ok:null,non:'',reste:'',cie:0,maitre:0,erm:1};S.forEach((s,i)=>{for(const k of['h','lin','ok','non','reste','cie','erm'])if(s[k]!==undefined)e[k]=s[k];if(s.maitrise)e.maitre=1;if(s.h===undefined&&s.ht)e.h=s.ht[1];Object.assign(ENV[i],e)})}
const rang=id=>S.findIndex(s=>s.id==id);
export function makeHistoire(d){
  const {me,li,scene,lieu,haut,temps,heure,sauver}=d,H={i:-1,sub:[],lin:null,t:0,fini:false,sombre:0},V_=()=>H.i>=0,E=()=>ENV[H.i],P_=()=>S[H.i];
  let vuL='',occupe=false,neuf=false,base=0,rep=null,calme0='false|false',msg=0,ep=null,obj=[],lum=[],cle='';
  const aide=t=>d.aide(t.replace(/^L: /,'Lin : '));
  // ---------- écran de titre : noir, quelques mots, puis retour au jeu
  const carte=(ht,titre,bas,pendant,tps)=>new Promise(ok=>{occupe=true;const c=$('ct');c.innerHTML='';for(const[t,x]of[['small',ht],['strong',titre],['em',bas]])if(x){const e=document.createElement(t);e.textContent=x;c.append(e)}c.classList.add('on');const t0=Date.now();setTimeout(async()=>{try{pendant&&await pendant()}catch(e){console.error(e)}setTimeout(()=>{c.classList.remove('on');setTimeout(()=>{occupe=false;ok()},700)},Math.max(300,(tps||(ht?3600:2300))-(Date.now()-t0)))},750)});
  const pause=ms=>new Promise(ok=>{occupe=true;setTimeout(()=>{occupe=false;ok()},ms)});
  const dire=(t,o)=>new Promise(ok=>t?d.recit(lignes(t),ok,o):ok());
  // ---------- ce qui découle de l'étape : formes, Lin, portes, décor
  const formes=()=>{if(!V_())return;const e=E();if(e.reste=='h')d.mue(false);else if(e.reste=='l')d.mue(true);else if(!e.maitre)d.mue(temps.nuit)};
  // l'histoire impose-t-elle sa forme, ici et maintenant ?
  H.contraint=()=>{if(!V_())return false;const e=E();return e.reste=='l'||e.reste=='h'||!e.maitre&&!!temps.nuit};H.carte=(...a)=>carte(...a);
  H.forme=n=>{if(!V_())return true;formes();return false};
  H.change=f=>{// le bouton au loup : a-t-il la main ?
    if(!V_())return true;const e=E();if(P_().mue)return true;if(e.reste=='l'){aide('Le loup garde la porte. Akio n’arrive plus à revenir.');return false}if(e.reste=='h'){aide(f?'Pas ici. On pourrait le voir.':'');return false}if(!e.maitre&&temps.nuit){aide('La nuit, le loup commande. Akio ne sait pas encore lui dire non.');return false}return true};
  const but=()=>{const s=V_()&&P_(),b=s&&s.but?(s.but2&&d.pieces()<s.paie?s.but2:s.but)+(s.nq?` (${Math.min(H.sub.length,s.nq)}/${s.nq})`:s.trouve&&s.trouve.length>1?` (${H.sub.length}/${s.trouve.length})`:''):'';if($('hb').textContent!=b)$('hb').textContent=b;$('bu').classList.toggle('on',!!b)};
  const etat=()=>{const s=V_()&&P_(),p=d.pec();H.lin=null;if(s){if(s.linA)H.lin=s.linA[0]==nu(lieu())?{x:s.linA[1],y:s.linA[2],yaw:s.linA[3]}:false;else if(!E().lin)H.lin=false}if(p)p.force=s&&s.peche?'poisson':'';but();const c=H.calme(lieu())+'|'+H.plein(lieu());if(c!=calme0){calme0=c;d.regens()}decor()};
  H.sansAkio=()=>V_()&&!!P_().sansA&&!neuf;
  H.absente=()=>V_()&&!E().lin&&!P_().linA;
  H.ermite=()=>H.fini?false:!V_()||!!E().erm;
  // ceux qui parlent à cette étape : on ne commence pas sans eux
  H.noms=()=>{const s=V_()&&P_();return s?[...new Set([...((s.intro||'')+'\n'+(s.dit||'')+'\n'+(s.puis||'')).matchAll(/^\s*(?:\d+ )?([a-z]\w+):/gm)].map(m=>m[1]))]:[]};const pasLa=()=>H.noms().some(k=>d.vient(k))||acteurs.some(a=>ici(a)&&!a.suit&&!troupe(a.k,a.f).pret);
  H.plein=l=>V_()&&(P_().l==nu(l)||!!P_().acteurs&&P_().acteurs.some(a=>a.l==nu(l)));H.calme=l=>{const s=V_()&&P_();return!!(s&&s.calme&&s.calme.test(nu(l)))};
  H.sans=()=>V_()&&P_().sans||(H.fini?[]:null);
  H.parole=(k,n)=>{if(!H.absente())return null;const L=SEUL[HOMMES.has(k)?'homme':'bete'];return L[n%L.length]};
  H.bloque=v=>{if(!V_())return false;const e=E();v=nu(v);if(v=='i_kogen')v='sanctuaire';if(e.reste=='l'&&/^(i_(?!grenouille|loutre|tanuki|ecureuil|lapin|hibou)|auberge|echoppe|foyer|temple)/.test(v)){aide('Un loup, en plein jour, chez les hommes ? Mieux vaut rester dehors.');return true}if(!e.ok||e.ok.test(v))return false;aide(e.non||'Pas par là.');return true};
  H.gele=()=>V_();H.occupe=()=>occupe||!!(ep&&ep.fige);H.actif=()=>V_();
  // ---------- passer à l'étape suivante
  async function commence(frais){const s=P_(),e=E();H.t=0;H.pris=0;vuL='';cle='';if(ep){ep.fin&&ep.fin();ep=null}H.sombre=0;
    const met=async()=>{if(frais){const h=s.h??e.h;if((s.h!==undefined||s.titre||s.noir)&&temps.phase!=h){temps.va(h,h==3?400:300);heure()}if(s.place){await d.charger(s.place[0]);d.placer(...d.jn(s.place))}}etat();formes();await prepare(s)};
    if(frais&&s.titre)await carte('Chapitre '+s.titre[0],s.titre[1],'',met);else if(frais&&s.noir)await carte('',s.noir,'',met);else await met();
    neuf=false;for(const q of[s,S[H.i+1]])if(q&&q.avant=='tronc')d.precharge('tronc.mp4');if(s.peche)base=d.poissons();if(s.regle)aide(typo(s.regle));sauver()}
  async function suivant(){H.sub=[];if(H.i>=S.length-1)return termine();H.i++;neuf=true;await commence(true)}
  async function finit(){const s=P_();occupe=true;if(ep){ep.fin&&ep.fin();ep=null}H.sombre=0;if(s.avant)await FX[s.avant](s);occupe=false;await dire(s.dit);occupe=true;if(s.gain){d.gagne(s.gain)}if(s.fx&&FX[s.fx])await FX[s.fx](s);occupe=false;await dire(s.puis);occupe=false;await suivant()}
  async function termine(){for(const[i,x]of GENERIQUE.entries())await carte(i?'':'Fin',x,'',i==0?async()=>{H.fini=true}:null,i?3000:5200);H.i=-1;H.fini=true;etat();d.regens();prepare({});sauver();aide('Shenrai t’appartient. Promène-toi où tu veux, sous la forme que tu veux.')}
  const FX={
    async tronc(){await d.film('tronc.mp4')},
    async corbeaux(){d.ames(null);SON.joue('corbeau2',.5);const r=H.lin||li;for(let k=0;k<5;k++)setTimeout(()=>d.plumes(r.x-.9+.5*k,1.9+.3*(k%2),-(r.y+.3*(k%3))),k*170);setTimeout(()=>SON.joue('corbeau4',.34),900);await pause(1500)},
    async gong(){SON.joue('gong1',.30);await pause(900)},async bruit(){SON.joue('grincement2',.34);setTimeout(()=>SON.joue('corbeau1',.14),700);await pause(1400)},
    async cri(){SON.joue('loup2',.34);setTimeout(()=>SON.joue('corbeau3',.4),800);await pause(1700)},
    async envol(){const r=H.lin||li,x=r.x,y=r.y;for(let k=0;k<14;k++)setTimeout(()=>{d.plumes(x-1.6+.28*k,.6+.16*k,-(y+.4*Math.sin(k)));if(k%4==0)SON.joue('corbeau'+(1+k%5),.45)},k*120);await pause(1000);H.lin=false;obj=[];acteurs=[];await pause(1500)},
    async hurle(){SON.joue('loup1',.5);await pause(1900)},async ames(){},async homme(){d.mue(false);SON.joue('vent',.0);await pause(1100)},
    async nuit(){temps.va(3,400);heure();await pause(300)},
    async appel(){SON.joue('gong1',.34);for(let k=0;k<7;k++)setTimeout(()=>H.sombre=k%2?.12:.42,k*190);await pause(1500);H.sombre=0},
    async renard(){const o={x:-3,y:-2.3};for(let k=0;k<4;k++)setTimeout(()=>d.ames([[o.x,o.y+.1]]),k*300);await pause(1500)},
    async depart(){SON.joue('train2',.34);acteurs=[];await pause(2200);d.ames(null)}};
  // ---------- les personnages du récit
  const TR={};let acteurs=[];const gr=new T.Group();scene.add(gr);
  const troupe=(k,f)=>TR[k+(f?'*':'')]||=(()=>{const g=new T.Group(),p=new Peuple(g,{[k]:4});gr.add(g);const o={p,pret:false};p.charge().then(()=>{if(f)g.traverse(m=>{if(m.material)spectral(m.material,f,TEINTE[k]);m.castShadow=false});o.pret=true});return o})();
  // ce qu'il faut charger et poser pour l'étape
  async function prepare(s){const L=H.fini?APRES:(s.acteurs||[]);acteurs=L.map((a,i)=>({b:(i*.37+.21)%1,ph:i*1.7,mv:0,lk:0,s:1,...a,a0:a.a??0,a:a.a??0,i:0,g:0}));if(V_()&&E().cie){acteurs.push({l:'*',k:'hane',suit:1,s:1,b:.4,ph:0,mv:0,lk:0,a:0,a0:0,x:0,y:0})}
    for(const a of acteurs){for(const k of[a.k,a.kj])if(k)troupe(k,a.f)}const t0=Date.now();while(acteurs.some(a=>!troupe(a.k,a.f).pret)&&Date.now()-t0<6000)await new Promise(r=>setTimeout(r,60))}
  const ici=a=>(a.l=='*'||a.l==nu(lieu()))&&(!a.qd||a.qd==(d.soir()?'soir':'jour'));
  H.gens=()=>acteurs.filter(a=>ici(a)&&!a.suit&&a.x!==undefined);
  H.dessine=dt=>{for(const k in TR)TR[k].p.begin();const t=W.U.time.value;
    for(const a of acteurs){if(!ici(a))continue;if(a.suit){if(H.lin&&H.lin.x!==undefined)continue;a.x=li.x;a.y=li.y;a.a=li.yaw;a.v_=li.v;a.ph+=dt*li.v*5.2;a.mv=Math.min(1,li.v/.8);if(li.at>0)continue}
      else if(a.ronde)ronde(a,dt);else if(a.balaie){a.a=a.a0+Math.sin(t*.55+a.b*6)*a.balaie;a.mv=0}
      const D=Math.hypot(me.x-a.x,me.y-a.y),z=haut(...(a.sol||[a.x,a.y])),w=ang(Math.atan2(me.x-a.x,-(me.y-a.y))-a.a);if(!a.garde&&!a.suit){if(D<2.6&&Math.abs(w)<2.4)a.a=ang(a.a+w*Math.min(1,dt*2.2));else a.a=ang(a.a+ang(a.a0-a.a)*Math.min(1,dt*1.2))}
      a.lk+=((D<3.6&&Math.abs(w)<1.7&&!a.garde?Math.max(-.9,Math.min(.9,w)):0)-a.lk)*Math.min(1,dt*3);
      {const k=a.kj&&!temps.nuit?a.kj:a.k,q=troupe(k,a.f);if(q.pret)q.p.put(k,D<4?3:9,a.x,z+(a.f?.05+.03*Math.sin(t*1.2):0)+Math.abs(Math.cos(a.ph))*.024*a.mv-(a.bas==1?.16:0),-a.y,a.a,a.s,{ph:a.ph,mv:a.mv,b:a.b,look:a.lk,nod:.05*Math.max(0,Math.sin(t*1.4+a.b*40))+(a.bas?.25:0),br:.05*Math.sin(t*1.1+a.b*30),tilt:a.bas?.16:.03*a.mv,sy:1+.006*Math.sin(t*1.8+a.b*20)})}
      if(!a.suit&&!a.f&&D<.44&&D>.01)d.pousse(a.x+(me.x-a.x)*.44/D,a.y+(me.y-a.y)*.44/D)}
    for(const k in TR)TR[k].p.end();objets(t);if(ep&&ep.maj3)ep.maj3(dt,t);d.cone(ombres())};
  const ronde=(a,dt)=>{const q=a.ronde,n=q.length;if(a.x===undefined){a.x=q[0][0];a.y=q[0][1];a.j=1;a.sg=1;a.p_=0}if(a.p_>0){a.p_-=dt;a.mv+=(0-a.mv)*Math.min(1,dt*6);const c=q[a.j];if(a.p_<.9){const w=Math.atan2(c[0]-a.x,-(c[1]-a.y));a.a=ang(a.a+ang(w-a.a)*Math.min(1,dt*4))}return}const c=q[a.j],dx=c[0]-a.x,dy=c[1]-a.y,D=Math.hypot(dx,dy);if(D<.1){if(a.tour)a.j=(a.j+1)%n;else{if(a.j+a.sg<0||a.j+a.sg>=n)a.sg*=-1;a.j+=a.sg}a.p_=a.tour?.5:2.2;return}a.x+=dx/D*a.v*dt;a.y+=dy/D*a.v*dt;a.a=ang(a.a+ang(Math.atan2(dx,-dy)-a.a)*Math.min(1,dt*5));a.ph+=dt*a.v*5.2/a.s;a.mv+=(1-a.mv)*Math.min(1,dt*6)};
  // ---------- passer sans être vu : chaque garde a un champ de vision, la jauge monte tant qu'il nous voit
  const LG=3.5,OU=.56;
  const ombres=()=>{const s=V_()&&P_();if(!s||!s.ombre||nu(lieu())!=s.l||occupe||d.combat().on)return[];return acteurs.filter(a=>a.garde&&a.x!==undefined).map(a=>({x:a.x,y:a.y,z:haut(a.x,a.y),a:a.a,L:LG,o:OU,g:a.g}))};
  const vu=dt=>{let m=0;for(const a of acteurs){if(!a.garde||a.x===undefined)continue;const D=Math.hypot(me.x-a.x,me.y-a.y),w=Math.abs(ang(Math.atan2(me.x-a.x,-(me.y-a.y))-a.a)),v=!d.combat().voile&&(D<LG&&w<OU||D<1.7&&me.v>2.9);a.g=Math.max(0,Math.min(1,a.g+dt*(v?(D<1.8?2.2:.95):-1.1)));m=Math.max(m,a.g)}H.jauge=m;return m};
  async function pris(){const s=P_();SON.joue(temps.nuit?'corbeau2':'gong1',.34);H.jauge=0;const o=s.ombre.entree;await carte('','Repéré !',E().ok&&/k_/.test(E().ok.source)?'Hane fait diversion. Vous revenez à l’entrée.':'Akio s’échappe de justesse et revient sur ses pas.',()=>{d.placer(...d.jn(o));for(const a of acteurs)a.g=0},2600);aide(typo(s.regle||'Passe dans le dos des gardes.'))}
  // ---------- ce qu'on trouve par terre
  const plume=()=>{const m=modele('baton');if(!m)return null;const G=new Geo(),s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.075,.05,.085,.26,.012,.42);s.bezierCurveTo(-.055,.30,-.065,.08,0,0);const g=new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:14});G.add(g,C('#16171f'),M4(0,.10,0));const c=new T.CylinderGeometry(.005,.007,.50,7);G.add(c,C('#55585f'),M4(.003,.25,.004));for(let i=0;i<7;i++){const q=new T.BoxGeometry(.004,.075,.012);G.add(q,C('#2b3350'),M4(.022,.17+i*.042,.006,0,0,-.75));G.add(q.clone(),C('#2b3350'),M4(-.020,.17+i*.042,.006,0,0,.75))}const p=new T.Mesh(G.build(),m.material);p.rotation.set(-.10,.25,.16);p.scale.setScalar(1.55);return p};
  const pose=(k,x,y,e=1)=>{if(aTaille(k)){const m=pousse(k,d.cu);plante(m,d.ici(),x,y);if(e!=1)m.scale.setScalar(e*.8);scene.add(m);return m}const m=k=='plume'?plume():modele(k);if(!m)return null;if(k!='plume'){m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,h=Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z),s=({rizsac:.46,lanterne:.62}[k]||.34)*e/h;m.scale.setScalar(s);m.position.set(x,haut(x,y)-b.min.y*s,-y);m.rotation.y=.5}else m.position.set(x,haut(x,y)-.02,-y);m.castShadow=true;m.frustumCulled=false;scene.add(m);return m};
  // la grande table du partage, d'un bout à l'autre de la place
  const table=()=>{const m=modele('baton');if(!m)return[];const y=-1.55,X=5.5,z=haut(0,y),G=new Geo(),bo=C('#6b4428'),bc=C('#8a5b34'),ro=C('#9c2a20'),or=C('#d9a441'),B=(w,h,d,c,x,yy,zz)=>G.add(new T.BoxGeometry(w,h,d),c,M4(x,yy,zz));for(let i=0;i<8;i++){const x=-X+X/8+i*X/4;B(X/4-.012,.045,.78,i%2?bc:bo,x,.50,0);for(const s of[-1,1]){B(.07,.48,.07,bo,x-X/8+.10,.24,s*.30)}B(X/4,.035,.30,bo,x,.27,.66);for(const s of[-1,1])B(.05,.26,.24,bo,x+s*.42,.13,.66)}B(2*X-.3,.012,.30,ro,0,.530,0);for(const s of[-1,1])B(2*X-.3,.013,.018,or,0,.531,s*.135);
    const t=new T.Mesh(G.build(),m.material);t.position.set(0,z,-y);t.castShadow=t.receiveShadow=true;t.frustumCulled=false;scene.add(t);const L=[t],K=['bol','riz','soupe','mochi','poisson','brioche','brochette','the','bol','champignons','dore','courge'];for(let i=0;i<30;i++){const k=K[(i*5+(i>>3))%K.length],o=modele(k);if(!o)continue;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,h=Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z),q=({poisson:.34,courge:.26,brochette:.28}[k]||.24)*1.2/h,x=-X+.3+i*(2*X-.6)/29,d=(i%2?.20:-.20);o.scale.setScalar(q);o.position.set(x,z+.535-b.min.y*q,-y+d);o.rotation.y=i*1.7;o.castShadow=true;o.frustumCulled=false;scene.add(o);L.push(o)}return L};
  function decor(){const l=nu(lieu()),s=V_()?P_():{},c=H.i+l+H.sub.join()+lieu()+H.fini;if(c==cle)return;cle=c;for(const m of obj)scene.remove(m);obj=[];lum=[];
    for(const p of s.plumes||[])if(p[0]==l)obj.push(pose('plume',p[1],p[2]));for(const p of s.feux||[])if(p[0]==l)obj.push(pose('lanterne',p[1],p[2],1.5));
    (s.trouve||[]).forEach((q,i)=>{if(q.c!==undefined){if(!H.sub.includes(i))d.cue().remet(q.l,q.c)}else if(q.l==l&&q.m&&!H.sub.includes(i))obj.push(pose(q.m,q.x,q.y))});if(l=='bourg'&&(s.table||H.fini))obj.push(...table());obj=obj.filter(Boolean);
    const A=(s.ames||[]).filter(a=>a[0]==l).map(a=>[a[1],a[2]]);d.ames(A.length?A:null);if(s.ep&&ep&&ep.decor)ep.decor()}
  const objets=()=>{};
  // ---------- où aller : on cherche la route, de porte en porte
  const sorties=l=>{const o=[];for(const p of LIEUX[l]?.portes||[]){const v=nu(p.vers);if(v=='<')continue;const r=LIEUX[v]?.portes.find(q=>nu(q.vers)==l);let a=p.ret&&p.ret.p||r&&r.a;if(!a){const q=p.r;a=[Math.max(-10,Math.min(10,(Math.max(q[0],-11)+Math.min(q[1],11))/2)),Math.max(-5,Math.min(8,(Math.max(q[2],-6)+Math.min(q[3],9))/2))]}o.push([v,a])}if(l=='palais')o.push(['fantomes',[0,-3.0]]);if(l=='abandon')o.push(['f_rue',[-1.07,2.2]]);if(l=='f_gare')o.push(['f_train',[2,.1]],['arbre',[2,.1]]);if(l=='arbre')o.push(['f_gare',[-12,-1.3]]);return o};
  const RT={};const route=(de,a)=>{const e=V_()?E():{},c=de+a+H.i;if(RT[c]!==undefined)return RT[c];const vu=new Set([de]),F=[[de,null]];let r=null;while(F.length){const[l,p]=F.shift();if(l==a){r=p;break}for(const[v,q]of sorties(l))if(!vu.has(v)&&(!e.ok||e.ok.test(v))){vu.add(v);F.push([v,p||q])}}return RT[c]=r};
  H.route=(de,a)=>route(de,a);H.vers=()=>{const s=V_()&&P_();if(!s)return'';const l=nu(lieu());if(s.trouve){const R=s.trouve.filter((q,i)=>!H.sub.includes(i));return(R.find(q=>q.l==l)||R[0]||{}).l}return l==s.l?(s.vers||s.l):s.l};H.ombre=()=>{const s=V_()&&P_();return!!(s&&s.ombre&&nu(lieu())==s.l)};
  const cible=()=>{const s=P_(),l=nu(lieu());if(s.auto||ep&&ep.fige||occupe)return null;
    if(s.ombre&&l==s.l)return[s.ombre.sortie[0],s.ombre.sortie[1]];
    if(s.trouve||s.quest&&l==s.l){const L=s.trouve?s.trouve.map((q,i)=>({...q,i})):s.quest.map((q,i)=>{const o=gens(q);return{...q,i,l:s.l,x:o?o.x:q.x,y:o?o.y:q.y}});const R=L.filter(q=>!H.sub.includes(q.i));const I=R.filter(q=>q.l==l).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));if(I[0])return[I[0].x,I[0].y];return R[0]?sur(route(l,R[0].l)):null}
    if(ep&&ep.cible&&l==s.l)return ep.cible();const but_=s.vers||s.l;if(l==but_&&s.pv)return s.pv;if(l==s.l)return s.ep||s.cache?null:s.p||null;return sur(route(l,s.l))};
  const sur=p=>{if(!p)return null;let[x,y]=p;const dx=me.x-x,dy=me.y-y;return[x,y]};
  const gens=q=>{let b=null,m=q.suit?99:1.6;for(const o of d.gens())if(o.k==q.k){const D=Math.hypot(o.x-q.x,o.y-q.y);if(D<m){m=D;b=o}}return b};
  // ---------- le bouton d'action : parler, examiner, payer
  const refuse=s=>{if(s.forme=='l'&&!d.loup()){const n=performance.now();if(n-msg>5000){msg=n;aide('Ici, personne ne répond à un visage d’homme. Deviens loup.')}return true}return false};
  H.pres=()=>{if(!V_()||occupe||ep&&ep.fige)return null;const s=P_(),l=nu(lieu());if(ep&&ep.pres){const p=ep.pres();if(p)return p}
    if(s.paie&&l==s.l&&Math.hypot(me.x-s.p[0],me.y-s.p[1])<s.r){return{x:s.x[0],y:s.x[1],lib:`Payer ${s.paie} pièces`,geste:()=>{if(d.pieces()<s.paie)return dire(s.manque);d.paie(s.paie,s.prend);finit()}}}
    for(const[i,q]of(s.trouve||[]).entries()){if(q.l!=l||H.sub.includes(i)||Math.hypot(me.x-q.x,me.y-q.y)>(q.rr||1.35))continue;return{x:q.x,y:q.y,lib:q.lib,geste:async()=>{if(q.son)SON.joue(q.son,.4);if(q.c!==undefined)d.cue().prend(q.l,q.c);await dire(q.dit);if(!V_()||P_()!==s)return;H.sub.push(i);if(H.sub.length>=s.trouve.length)finit();else{but();decor();sauver()}}}}
    if(s.quest&&l==s.l)for(const[i,q]of s.quest.entries()){if(H.sub.includes(i))continue;const o=gens(q);if(!o&&d.vient(q.k))continue;const x=o?o.x:q.x,y=o?o.y:q.y;if(Math.hypot(me.x-x,me.y-y)>(q.rr||1.5))continue;return{x,y,lib:'Parler',geste:async()=>{if(refuse(s))return;d.causeur(o);await dire(q.dit);if(!V_()||P_()!==s)return;H.sub.push(i);if(H.sub.length>=s.nq)finit();else{but();sauver()}}}}
    return null};
  // ---------- à chaque image
  H.maj=dt=>{const l0=lieu(),l=nu(l0);H.hud&&H.hud(dt);if(H.fini&&!V_())decor();if(!V_()||neuf||occupe)return;if(H.i+l0!=vuL){vuL=H.i+l0;H.t=0;H.att=0;const s=P_();if(s.ht&&l==s.ht[0]&&temps.phase!=s.ht[1]){temps.va(s.ht[1],500);heure()}cle='';etat()}
    if(ep&&ep.maj&&(ep.fige||d.libre())){ep.maj(dt);if(!ep||ep.fige)return}if(!d.libre())return;const s=P_();if(!s.ombre&&d.accueil().actif())return;H.t+=dt;
    if(s.ombre){if(l==s.l){if(d.combat().on||d.accueil().actif())return;if(vu(dt)>=1){H.jauge=0;if(/^k_/.test(l)||!d.loup())pris();else{const G=acteurs.filter(a=>a.garde&&a.x!==undefined);acteurs=acteurs.filter(a=>!G.includes(a));d.accueil().surpris(G,()=>{aide('La voie est libre. File avant qu’il en vienne d’autres !')},async()=>{d.accueil().reset();await prepare(s);pris()})}return}const q=s.ombre.sortie;if(Math.hypot(me.x-q[0],me.y-q[1])<q[2]||s.ombre.y&&me.y>s.ombre.y){H.jauge=0;finit()}}return}H.jauge=0;
    if(H.t<(s.t??.7))return;if(s.paie||s.trouve||s.quest){if(s.paie)but();return}
    if(s.peche){if(d.poissons()>base){if(!H.pris){H.pris=1;H.t=-1.2}else{H.pris=0;const p=d.pec();p&&p.on&&p.fin();finit()}}return}
    if(s.auto){finit();return}if(l!=s.l)return;if(s.p&&Math.hypot(me.x-s.p[0],me.y-s.p[1])>(s.r||2.4))return;
    if(H.att<20&&pasLa()){H.att+=dt;return}
    if(s.mue){if(d.loup()==(s.mue=='l')&&!d.enMue())finit();return}if(refuse(s))return;
    if(s.ep){if(!ep){if(s.intro&&!H.sub.includes('i')){H.sub.push('i');dire(s.intro)}else{ep=EP[s.ep](s);ep.decor&&ep.decor()}}return}
    finit()};
  // ---------- les épreuves
  const hud=$('ep'),cx=hud.getContext('2d');const ecran=(w,h)=>{const r=Math.min(2,devicePixelRatio||1);if(hud.width!=w*r){hud.width=w*r;hud.height=h*r;hud.style.width=w+'px';hud.style.height=h+'px'}cx.setTransform(r,0,0,r,0,0);cx.clearRect(0,0,w,h)};const montre=(on,g)=>{hud.classList.toggle('on',!!on);hud.classList.toggle('grand',!!g)};
  const rond=(x,y,r,c,w)=>{cx.beginPath();cx.arc(x,y,Math.max(0,r),0,7);if(w){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke()}else{cx.fillStyle=c;cx.fill()}};const arc=(x,y,r,k,c,w)=>{cx.beginPath();cx.arc(x,y,r,-PI/2,-PI/2+k*PI*2);cx.lineWidth=w;cx.strokeStyle=c;cx.stroke()};
  const EP={
    // le combat : si l'on tombe, on reprend juste avant, sans rien perdre
    combat(s){const c=d.combat(),va=()=>c.lance(s.combat,{gagne:()=>finit(),perd:async()=>{c.fin();await carte('','Akio ploie un genou','L’ombre se retire dans la brume. Reprends ton souffle.',()=>{d.placer(s.l,[s.combat.ici[0],s.combat.ici[1]],0);d.combat().repos()},2800);if(ep===moi)va()}});const moi={cible:()=>null,combat:1,maj(){},fin(){c.fin()}};va();return moi},
    // suivre le souffle de la forêt : garder le doigt posé quand le cercle s'ouvre, lâcher quand il se ferme
    souffle(){let t=0,p=0,ok=0,app=false,brille=0;const BUT=17,A=()=>app=true,R=()=>app=false,kd=e=>{if(/^(Space|Enter)$/.test(e.code)){app=e.type=='keydown';e.preventDefault()}};hud.addEventListener('pointerdown',A);addEventListener('pointerup',R);addEventListener('pointercancel',R);addEventListener('keydown',kd);addEventListener('keyup',kd);montre(1,1);H.sombre=.45;
      return{fige:1,cible:()=>null,get etat(){return{t,p,ok}},set app(v){app=v},maj(dt){t+=dt;const c=.5-.5*Math.cos(t*2*PI/5.6);p=Math.max(0,Math.min(1,p+(app?dt:-dt)/2.5));const e=Math.abs(p-c),bon=e<.30;ok=Math.max(0,ok+(bon?dt:-dt*.6));brille+=((bon?1:0)-brille)*Math.min(1,dt*6);ecran(320,372);const x=160,y=160;
          rond(x,y,150,'rgba(8,14,30,.72)');arc(x,y,146,1,'rgba(217,164,65,.25)',5);arc(x,y,146,Math.min(1,ok/BUT),'#f1c765',5);rond(x,y,34+92*c,'rgba(176,222,255,.95)',3.5);rond(x,y,34+92*p,`rgba(255,${200+40*brille|0},${120+70*brille|0},${.30+.35*brille})`);rond(x,y,34+92*p,'#ffe9b8',2);
          cx.fillStyle='#fdf1d3';cx.font='700 21px "Shippori Mincho",Georgia,serif';cx.textAlign='center';const m=Math.sin(t*2*PI/5.6)>0;cx.strokeStyle='#060a16';cx.lineWidth=4;cx.lineJoin='round';const tx=m?(document.body.classList.contains('man')?`Garde ${$pa()} appuyé : inspire`:'Pose ton doigt : inspire'):'Lâche : souffle';cx.strokeText(tx,x,346);cx.fillText(tx,x,346);if(ok>=BUT)finit()},
        fin(){hud.removeEventListener('pointerdown',A);removeEventListener('pointerup',R);removeEventListener('pointercancel',R);removeEventListener('keydown',kd);removeEventListener('keyup',kd);montre(0);H.sombre=0}}},
    // trouver sans voir : l'anneau bat plus vite quand on approche
    ecoute(s){let ph=0,att=0;const vus=()=>H.sub.filter(x=>x!='i');const allume=()=>d.ames(vus().map(i=>[s.caches[i][1],s.caches[i][2]]));montre(1);H.sombre=.58;let bat=0;
      return{cible:()=>null,decor(){allume()},maj(dt){H.sombre=.58;let m=99,j=-1;s.caches.forEach((c,i)=>{if(H.sub.includes(i))return;const D=Math.hypot(me.x-c[1],me.y-c[2]);if(D<m){m=D;j=i}});const k=Math.max(0,1-m/7);ph+=dt*(1.1+7.5*k*k);if(ph>=1){ph-=1;if(k>.1)SON.joue('cloche1',.03+.13*k,0,1.25+.5*k)}ecran(120,120);rond(60,60,54,'rgba(8,14,30,.7)');rond(60,60,10+40*ph,`rgba(150,215,255,${(1-ph)*(.35+.65*k)})`,3+3*k);rond(60,60,7+9*k,'#bfe6ff');arc(60,60,54,vus().length/s.caches.length,'#f1c765',4);
          if(m<.85&&j>=0){H.sub.push(j);allume();SON.joue('cloche2',.25,0,1.4);if(vus().length>=s.caches.length){dire(s.mots[vus().length-1]).then(finit);ep=null;montre(0)}else{dire(s.mots[vus().length-1]);sauver()}}},fin(){montre(0);H.sombre=0}}},
    // répondre aux flammes, dans le même ordre
    ordre(s){const N=s.notes;let tour=H.sub.includes('o2')?2:H.sub.includes('o1')?1:0,seq=[],mode='joue',t=-1,k=0,lit=-1,lt=0;const M=N.map(n=>pose('lanterne',n[1],n[2],1.25)).filter(Boolean),tire=()=>{seq=[];for(let i=0;i<s.tours[tour];i++){let a;do a=Math.random()*N.length|0;while(a===seq[i-1]);seq.push(a)}};tire();const brule=i=>{lit=i;lt=.62;d.ames([[N[i][1],N[i][2]]]);SON.joue('cloche'+(1+i%3),.34,0,[.84,1,1.18,1.42][i])};montre(1);aide('Regarde bien les flammes.');
      return{cible:()=>null,get etat(){return{seq,mode,k,tour}},pres(){if(mode!='toi')return null;for(let i=0;i<N.length;i++)if(Math.hypot(me.x-N[i][1],me.y-N[i][2])<1.05)return{x:N[i][1],y:N[i][2]+.01,lib:'Toucher la flamme',geste:()=>{brule(i);if(seq[k]===i){if(++k>=seq.length){mode='bien';t=0}}else{mode='rate';t=0;aide('Ce n’était pas celle-là. Regarde encore.')}}};return null},
        maj(dt){t+=dt;if(lt>0&&(lt-=dt)<=0){lit=-1;d.ames(null)}if(mode=='joue'&&t>.95){t=0;if(k<seq.length)brule(seq[k++]);else{mode='toi';k=0;aide(`À toi : ${seq.length} flammes.`)}}if(mode=='rate'&&t>1.9){mode='joue';k=0;t=-.4}if(mode=='bien'&&t>1.1){tour++;if(tour>=s.tours.length){finit();return}H.sub.push('o'+tour);tire();mode='joue';k=0;t=-.5;aide('Bien. Encore.');sauver()}
          ecran(120,120);rond(60,60,54,'rgba(8,14,30,.7)');arc(60,60,54,tour/s.tours.length,'#f1c765',4);const n=seq.length;for(let i=0;i<n;i++){const a=-PI/2+i/n*PI*2;rond(60+30*Math.cos(a),60+30*Math.sin(a),7,mode!='joue'&&i<k||mode=='joue'&&i<k?(mode=='joue'?'#9fd6ff':'#ffd98a'):'rgba(255,255,255,.22)')}},
        fin(){for(const m of M)scene.remove(m);montre(0);d.ames(null)}}},
    // porter la flamme d'une lanterne à l'autre avant qu'elle ne meure
    flamme(s){let n=0,t=0,on=false;const L=s.stele,M=L.map(q=>pose('lanterne',q[1],q[2],1.35)).filter(Boolean),feu=()=>d.ames(L.slice(0,n).slice(-3).map(q=>[q[1],q[2]]).concat(on?[[me.x,me.y]]:[])),pr=i=>Math.hypot(me.x-L[i][1],me.y-L[i][2])<1.0;montre(1);
      return{cible:()=>on||!n?[L[n][1],L[n][2]]:[L[n-1][1],L[n-1][2]],get etat(){return{n,t,on}},maj(dt){if(on){t-=dt;if(t<=0){on=false;feu();SON.joue('vent',.2);aide('La flamme s’est éteinte. Reprends-la à la dernière lanterne allumée.')}}
          if(!on&&n&&pr(n-1)){on=true;t=s.temps;feu()}if((on||!n)&&pr(n)){SON.joue('cloche3',.26,0,1+.06*n);aide(typo(L[n][3]));n++;on=true;t=s.temps;if(n>=L.length){finit();return}feu()}
          ecran(120,120);rond(60,60,54,'rgba(8,14,30,.7)');arc(60,60,54,n/L.length,'#9fd6ff',4);const k=on?t/s.temps:0;cx.save();cx.translate(60,74);cx.beginPath();const h=46*(.25+.75*k);cx.moveTo(0,-h);cx.bezierCurveTo(20,-h*.45,17,10,0,12);cx.bezierCurveTo(-17,10,-20,-h*.45,0,-h);cx.fillStyle=on?(k<.3?'#ff7a4a':'#ffc35a'):'rgba(255,255,255,.18)';cx.fill();cx.restore()},
        fin(){for(const m of M)scene.remove(m);montre(0)}}}};
  // l'œil : se remplit quand un garde nous voit
  H.hud=()=>{const j=H.jauge||0,o=$('oe');o.classList.toggle('on',j>.03);if(j>.03)o.style.setProperty('--j',j)};
  // ---------- début, reprise, sauvegarde
  H.debut=()=>{H.fini=false;H.i=0;H.sub=[];neuf=true;return commence(true)};
  H.images=n=>{const s=V_()&&P_();if(!s)return;n=nu(n);prepare_((s.trouve||[]).filter(q=>q.l==n&&q.m).map(q=>q.m));if((s.plumes||[]).some(p=>p[0]==n))prepare_(['plume'])};H.chapitre=()=>{if(!V_())return H.fini?[9,'Shenrai t’appartient']:[0,'Promenade libre'];for(let i=H.i;i>=0;i--)if(S[i].titre)return S[i].titre;return[1,'']};H.reserve=(n,c)=>{if(!V_())return false;for(let i=H.i;i<S.length;i++)if((S[i].trouve||[]).some((q,j)=>q.c===c&&q.l==n&&!(i==H.i&&H.sub.includes(j))))return true;return false};
  H.garde=()=>V_()?{c:S[H.i].id,s:H.sub.filter(x=>x!='i'),f:neuf?1:0}:{c:H.fini?'fin':'libre'};
  H.reprise=p=>{H.sub=[];H.fini=false;neuf=false;const v={0:'1a',1:'1b',2:'1c',3:'1e',4:'1f',5:'1g',99:'2a'},c=p&&(p.c||v[p.e]);if(c=='fin'){H.fini=true;H.i=-1;prepare({});etat();return}H.i=c&&c!='libre'?rang(c):-1;if(H.i<0){etat();return}H.sub=Array.isArray(p.s)?p.s:[];neuf=!!p.f||p.e==99;if(neuf)H.sub=[];commence(neuf)};
  H.aller=async id=>{H.i=rang(id);H.fini=false;H.sub=[];neuf=true;await commence(true)};
  H.odeur=()=>{if(!V_())return null;const s=P_(),l=nu(lieu());if(s.odeur){if(s.odeur.l==l)return s.odeur;const q=route(l,s.odeur.l);return q&&{x:q[0],y:q[1],c:s.odeur.c,t:s.odeur.t}}if(!H.absente())return null;const c=cible();return c&&{x:c[0],y:c[1],c:'#ff86ae',t:'L’odeur du ruban de Lin. Faible, mais elle est là.'}};
  H.apres=id=>H.fini||V_()&&H.i>rang(id);Object.defineProperty(H,'e',{get:()=>V_()?S[H.i].id:99});H.passe=()=>finit();H.epreuve=()=>ep;H.acteurs=()=>acteurs;H.cible=()=>V_()?cible():null;
  return H}
// une présence : bleue, légère, à demi effacée
const TEINTE={servante:[1.5,.62,1.05],bucheron:[1.45,.95,.42],ancien:[.55,1.45,.78],mika:[1.02,.62,1.6],ren:[.52,.95,1.5],sayo:[1.45,.68,1.05]};
function spectral(m,f=1,c=[.50,.92,1.55]){const tx=c.map(x=>x.toFixed(2)).join();const co=(f<1?f:.12).toFixed(2);if(Array.isArray(m))return m.forEach(x=>spectral(x,f,c));if(m.userData.sp)return;m.userData.sp=1;const o=m.onBeforeCompile,k=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):()=>'';m.onBeforeCompile=(s,r)=>{o&&o.call(m,s,r);const q=s.fragmentShader,i=q.lastIndexOf('}');s.fragmentShader=q.slice(0,i)+`{float e_=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(e_>${f<1?'2.':'.90'})discard;float l_=dot(gl_FragColor.rgb,vec3(.3,.55,.15));gl_FragColor.rgb=mix(vec3(l_)*vec3(${tx}),gl_FragColor.rgb,${co})*${f>=1?'1.15':f>.9?'.56':'.86'}+vec3(${tx})*vec3(.08,.09,.11)*${f>=1?'1.':f>.9?'.08':'.34'};}`+q.slice(i)};m.customProgramCacheKey=()=>k()+'sp'+co+tx;m.needsUpdate=true}
