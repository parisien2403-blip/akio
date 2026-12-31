// Le train des âmes : on monte à quai, la nuit défile aux fenêtres, on descend au bout
import {SON} from './sons.js';
export const QUAIS={f_gare:{x:2.0,y:.65,r:1.5,vers:'arbre',p:[-9.4,-.95],a:[-8.6,-2.6],yaw:0},arbre:{x:-12.0,y:-.75,r:1.6,vers:'f_gare',p:[2.0,.5],a:[2.0,-1.6],yaw:0}};
const DUREE=26;
export function makeVoyage({me,lieu,nuit,occupe,part,portes,aide,cu,sieges,assis,asseoir}){
  const S={t:0,de:null,v:0,d:0};
  S.pres=()=>{if(!portes()||occupe()||(me.n||0))return null;const l=lieu(),sg=sieges();if(sg){if(assis())return null;const c=sg.find(c=>Math.abs(me.x-c)<.85);return c===undefined?null:{x:c,y:me.y+.4,lib:'S’asseoir',geste:()=>asseoir(c)}}const b=l.replace(/_j$/,''),q=QUAIS[b];if(!q||Math.abs(me.x-q.x)>q.r||Math.abs(me.y-q.y)>1.0)return null;return{x:me.x,y:me.y+.4,lib:'Monter dans le train',geste:()=>{if(b=='f_gare'&&!nuit()){aide('Le train dort. Il ne roule que la nuit, quand les âmes s’éveillent.');return}S.monte(b)}}};
  S.monte=b=>{const q=QUAIS[b];S.de=b;S.t=0;S.v=0;S.d=0;S.fini=false;for(const p of portes()){Object.assign(p,{vers:q.vers,p:q.p,a:q.a,yaw:q.yaw,ferme:true})}SON.joue('train1',.42);part({vers:'f_train',p:[0,-.9],a:null,yaw:0})};
  S.maj=dt=>{cu.trD.value=S.d;if(lieu()!='f_train'||!S.de)return;S.t+=dt;const k=S.t<3?S.t/3:S.t>DUREE-5?Math.max(0,(DUREE-S.t)/5):1;S.v=k*k*(3-2*k);S.d+=S.v*dt;cu.trV.value=S.v;if(S.t>DUREE-5&&!S.siffle){S.siffle=1;SON.joue('train2',.40)}
    if(S.t>DUREE&&!S.fini){S.fini=true;S.siffle=0;for(const p of portes())p.ferme=false;aide(S.de=='f_gare'?'Le train s’arrête au bout de la nuit. On peut descendre.':'La ville fantôme. On peut descendre.')}};
  return S}
