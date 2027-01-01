// L'histoire, chapitre par chapitre. « A: » Akio, « L: » Lin
import * as T from 'three';
import * as W from './world.js';
import {modele} from './objets3d.js';
import {SON} from './sons.js';
const {Geo,C,M4}=W,$=k=>document.getElementById(k);
const T1={
 reveil:['L:Akio ? Tu dors les yeux ouverts ?','A:Je réfléchis.','L:Mon ventre aussi réfléchit. Il a faim.','A:La rivière nous doit bien un poisson.','L:Mets ton chapeau. Si quelqu’un passe, on est des gens comme les autres.'],
 prise:['L:Il est énorme !','A:Il est normal. C’est toi qui es petite.','L:Tu crois que Maman pêchait ici ?','A:… Viens. On rentre avant la nuit.'],
 repas:['L:Raconte encore. Le temps d’avant.','A:Le vieil empereur voulait que les hommes et les animaux partagent tout. Les chemins, l’eau, les fêtes.','A:Des familles sont nées de ce partage. La nôtre aussi. Papa était un homme, Maman une louve.','L:Et après ?','A:Son fils, Moren, a pris le trône. Il a chassé les animaux. Et il a fait tuer tous ceux qui nous ressemblent.','L:Tous ?','A:Tous. Il ne reste que toi et moi.','L:… La dame dit que non.','A:Quelle dame ?','L:Celle qui me parle la nuit, au bord de l’eau.'],
 absente:['A:Lin ?','A:Sa couverture est froide. Elle est sortie… sous sa forme de louve, en pleine nuit.'],
 dame:['L:Oui, madame. Il est gentil. Mais il ronfle.','A:Lin ! À qui tu parles ?','L:À elle. Tu ne la vois pas ?','A:Il n’y a que l’eau.','L:Elle a des yeux comme les nôtres. Elle attend avec plein d’autres gens, dans une ville où il ne fait jamais jour.','A:Elle t’a dit son nom ?','L:Non. Quand je le demande, elle pleure.'],
 alerte:['L:Elle dit : « Cachez-vous. Ils ont entendu. »','A:Reste près de moi. On rentre.'],
 plume:['A:Une plume noire. Devant notre porte.','L:Les oiseaux perdent leurs plumes, non ?','A:Celle-là n’est pas tombée. Quelqu’un l’a plantée là.'],
 coucher:['L:On va devoir partir ?','A:Demain, on ira au village des hommes. Il nous faut du riz, et des nouvelles.','L:On a de quoi payer ?','A:Quinze pièces. Et si ça ne suffit pas, on vendra du poisson, ou on rendra service.','L:Et si on nous reconnaît ?','A:Le jour, on est des enfants comme les autres. Il suffit de rentrer avant la nuit.','L:Et la dame ?','A:Dors, petite sœur. Je veille.']};
// où aller, et le repère à suivre dans chaque lieu
const BUTS={1:['Va pêcher derrière la maison','peche',3.02,2.11],2:['Rapporte le poisson à la maison','maison_int'],3:['Retrouve Lin','peche',0,0],4:['Ramène Lin à la maison','maison_int'],5:['Entre te mettre à l’abri','maison_int']};
const PAS={maison_int:{peche:[-1.07,2.2],maison_ext:[-1.07,2.2]},maison_ext:{peche:[5.3,3.1],maison_int:[.2,-2.05]},peche:{maison_int:[-1.0,-6.0],maison_ext:[-1.0,-6.0]}};
export const RIVE={x:1.35,y:1.05,yaw:2.6};
export function makeHistoire({me,scene,lieu,haut,temps,heure,placer,raconte,pec,poissons,sauver,plumes,ames,libre,aide}){
  const H={e:99,lin:null,t:0},V=()=>H.e<99;let base=0,rep=null,pl=null,occupe=false,vuL='';
  const va=e=>{H.e=e;H.t=0;etat();sauver()};
  // ce qui découle de l'étape : où est Lin, quel temps il fait
  const etat=()=>{H.lin=H.e==3?(lieu()=='peche'?RIVE:false):null;if(H.e==1)base=poissons();const p=pec();if(p)p.force=H.e==1?'poisson':'';const b=BUTS[H.e];$('hb').textContent=b?b[0]:'';$('bu').classList.toggle('on',!!b)};
  // écran de titre : noir, titre, puis retour au jeu
  const carte=(hautT,titre,bas,pendant)=>new Promise(ok=>{occupe=true;const c=$('ct');c.innerHTML='';for(const[t,x]of[['small',hautT],['strong',titre],['em',bas]])if(x){const e=document.createElement(t);e.textContent=x;c.append(e)}c.classList.add('on');setTimeout(()=>{pendant&&pendant()},750);setTimeout(()=>{c.classList.remove('on');setTimeout(()=>{occupe=false;ok()},700)},titre?3600:1900)});
  H.debut=async()=>{H.e=0;H.lin=null;etat();await carte('Chapitre 1','Loin de tous','')};
  H.reprise=p=>{H.e=p&&isFinite(p.e)?p.e:99;H.t=0;vuL='';etat()};H.garde=()=>({e:H.e});
  H.gele=()=>V();H.occupe=()=>occupe;
  // on ne quitte pas la clairière avant la fin du chapitre
  H.bloque=v=>{if(!V()||PAS[v])return false;aide(H.e<3?'Lin : On ne part pas le ventre vide !':H.e==3?'Les pas de Lin vont vers la rivière.':'Il faut d’abord mettre Lin à l’abri.');return true};
  H.calme=l=>V()&&l=='peche';
  H.maj=dt=>{const l=lieu();repere(l);if(!V()||occupe||!libre())return;if(l!=vuL){vuL=l;H.t=0;etat();
      if(H.e==2&&l=='maison_ext'&&temps.phase<2){temps.va(2,500);heure()}
      if(H.e==3&&l=='peche')ames([RIVE.x-.55,RIVE.y+1.0])}
    H.t+=dt;if(H.t<.7)return;const d=(x,y)=>Math.hypot(me.x-x,me.y-y);
    if(H.e==0&&l=='maison_int')raconte(T1.reveil,()=>va(1));
    else if(H.e==1&&poissons()>base){if(!H.pris){H.pris=1;H.t=-1.2}else{H.pris=0;const p=pec();p&&p.on&&p.fin();raconte(T1.prise,()=>va(2))}}
    else if(H.e==2&&l=='maison_int'&&H.t>1.3)raconte(T1.repas,()=>carte('','La nuit tombe','',()=>{temps.va(3,200);heure();H.e=3;H.lin=false;placer('maison_int',[.25,.35],0)}).then(()=>{etat();sauver();raconte(T1.absente,null,true)}));
    else if(H.e==3&&l=='peche'&&d(RIVE.x,RIVE.y)<2.5){me.yaw=Math.atan2(RIVE.x-me.x,-(RIVE.y-me.y));raconte(T1.dame,()=>{occupe=true;ames(null);SON.joue('corbeau2',.5);for(let k=0;k<5;k++)setTimeout(()=>plumes(RIVE.x-.9+.5*k,1.9+.3*(k%2),-(RIVE.y+.3*(k%3))),k*170);setTimeout(()=>SON.joue('corbeau4',.34),900);setTimeout(()=>{occupe=false;raconte(T1.alerte,()=>va(4))},1500)})}
    else if(H.e==4&&l=='maison_ext'&&d(.2,-2.3)<2.3)raconte(T1.plume,()=>va(5));
    else if(H.e==5&&l=='maison_int')raconte(T1.coucher,()=>carte('Fin du chapitre 1','Loin de tous','À suivre : Deux visages',()=>{temps.va(0,240);heure();H.e=99;placer('maison_int',[.25,.35],0)}).then(()=>{etat();sauver()}))};
  // une petite lanterne montre le chemin ; la plume noire attend devant la porte
  const repere=l=>{const b=BUTS[H.e];if(!rep){const m=modele('lanterne');if(!m)return;rep=m;rep.scale.setScalar(1.55);rep.frustumCulled=false;scene.add(rep)}
    let p=null;if(b&&!occupe)p=l==b[1]?(H.e==3?null:b[2]!==undefined?[b[2],b[3]]:null):(PAS[l]||{})[b[1]];const t=W.U.time.value;rep.visible=!!p&&Math.hypot(me.x-p[0],me.y-p[1])>.9;if(p){rep.position.set(p[0],haut(p[0],p[1])+1.55+.06*Math.sin(t*2.2),-p[1]);rep.rotation.y=.3*Math.sin(t*1.3)}
    if(!pl){const m=modele('baton');if(!m)return;const G=new Geo(),s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.075,.05,.085,.26,.012,.42);s.bezierCurveTo(-.055,.30,-.065,.08,0,0);const g=new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:14});G.add(g,C('#16171f'),M4(0,.10,0));const c=new T.CylinderGeometry(.005,.007,.50,7);G.add(c,C('#55585f'),M4(.003,.25,.004));for(let i=0;i<7;i++){const q=new T.BoxGeometry(.004,.075,.012);G.add(q,C('#2b3350'),M4(.022,.17+i*.042,.006,0,0,-.75));G.add(q.clone(),C('#2b3350'),M4(-.020,.17+i*.042,.006,0,0,.75))}pl=new T.Mesh(G.build(),m.material);pl.castShadow=true;pl.frustumCulled=false;pl.rotation.set(-.10,.25,.16);pl.scale.setScalar(1.55);scene.add(pl)}
    pl.visible=l=='maison_ext'&&(H.e==4||H.e==5);if(pl.visible)pl.position.set(-.50,haut(-.50,-2.42)-.02,2.42)};
  return H}
