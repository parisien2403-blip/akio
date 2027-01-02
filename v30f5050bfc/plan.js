// La carte de Shenrai : un vrai pays dessiné ; Akio est posé là où il se trouve, l'étoile là où l'histoire l'attend
import C from './plan/lieux.js';
export const NOM={peche:'La rivière',maison_ext:'La maison',bois1:'Le bois des érables',bois2:'Le vieux pont',chemin:'Les rizières',b_canal:'Les quais du canal',bourg:'Le village',b_temple:'La place du temple',
 foret:'La grande forêt',riviere:'La grande rivière',cascade:'La cascade',animaux:'Le village des animaux',a_etang:'L’étang',a_marche:'Le marché des animaux',magie1:'Le sentier des flammes',magie2:'Les vieilles marches',sanctuaire:'Le sanctuaire',
 mort1:'La forêt morte',mort2:'Le bois des corbeaux',fantomes:'La ville oubliée',f_rue:'La rue des lanternes',f_gare:'La gare',palais:'Le palais oublié',f_quais:'Les quais oubliés',arbre:'Le grand arbre',arbre2:'Au pied de l’arbre',
 k_porte:'La grande porte',k_statues:'L’allée des statues',k_cour:'La cour d’armes',k_jardin:'Le jardin',k_caserne:'La caserne',k_galerie:'La galerie',k_armes:'L’armurerie',k_trone:'La salle du trône',k_cachots:'Les cachots',k_chambre:'Les appartements',
 maison_int:'Dans la maison',i_poissonnerie:'Poissonnerie',i_pecheur:'Chez le pêcheur',i_auberge:'Auberge',i_echoppe:'Potier',i_the:'Maison de thé',temple:'Temple',i_herboriste:'Herboriste',terrier:'Terrier',i_ecureuil:'Écureuil',i_lapin:'Lapin',i_hibou:'Hibou',i_kogen:'Chez Kogen',i_grenouille:'Grenouille',i_tanuki:'Tanuki',i_loutre:'Loutre',abandon:'Maison vide',f_train:'Le train'};
const DANS={maison_ext:['maison_int'],b_canal:['i_poissonnerie','i_pecheur'],bourg:['i_auberge','i_echoppe'],b_temple:['i_the','temple','i_herboriste'],animaux:['i_lapin','i_ecureuil','i_hibou','terrier'],sanctuaire:['i_kogen'],a_etang:['i_grenouille','i_tanuki','i_loutre'],f_rue:['abandon'],f_gare:['f_train']};
const nu=n=>(n||'').replace(/_j$/,''),PARENT={};for(const k in DANS)for(const i of DANS[k])PARENT[i]=k;PARENT.auberge=PARENT.echoppe='bourg';PARENT.foyer='b_canal';
export const dehors=n=>{n=nu(n);return PARENT[n]||n};
// grands noms, visibles de loin  ; les salles du palais ne s'écrivent que si l'on y est
const GRAND=new Set(['maison_ext','bourg','foret','animaux','fantomes','arbre2']),SALLE=/^k_(galerie|trone|armes|cachots|chambre|jardin|caserne|cour)$/;
const PAYS=[['Pays des hommes',.295,.745],['Pays des animaux',.70,.765],['Palais des corbeaux',.865,.085]];
const $=i=>document.getElementById(i);
export function makePlan({ou,but}){
  const P={z:2.1,f:''};let el=null,inn=null;
  P.ou=()=>{const o=ou(),n=nu(o.n),d=PARENT[n]||n;return{n,d,dans:n!=d,u:o.u,v:o.v}};
  P.ici=()=>{const o=P.ou();return o.dans?`${NOM[o.n]||NOM[o.d]}, ${(NOM[o.d]||'').replace(/^L/,'l')}`:NOM[o.d]||''};P.place=()=>{};
  const pos=(n,u=.5)=>{const q=C.L[n]||C.L.maison_ext;return[q[0]+(u-.5)*.034,q[1]]};
  P.html=()=>{const o=P.ou(),B=dehors(but()),g=C.L[B]&&B!=o.d?pos(B):null,m=pos(o.d,o.dans||SALLE.test(o.d)?.5:o.u);
    return`<li class="cadre"><div id="ck"><div id="ci"><img class="fo" src="plan/carte.webp" alt="Carte de Shenrai">${PAYS.map(([t,x,y])=>`<span class="pays" style="left:${x*100}%;top:${y*100}%">${t}</span>`).join('')}${Object.keys(C.L).filter(n=>!SALLE.test(n)||n==o.d).map(n=>{const[x,y]=C.L[n];return`<span data-x="${x}" data-y="${y}" class="no${GRAND.has(n)?' gr':''}${n==o.d?' la':''}" style="left:${x*100}%;top:${y*100}%">${NOM[n]}</span>`}).join('')}${g?`<img class="but" src="s/etoile.webp" alt="But" style="left:${g[0]*100}%;top:${g[1]*100}%">`:''}<span class="ak" style="left:${m[0]*100}%;top:${m[1]*100}%"><i><img src="v_akio_h.webp" alt="Akio"></i></span></div></div><div class="zo"><button type="button" data-z="1" aria-label="Agrandir">+</button><button type="button" data-z="-1" aria-label="Réduire">−</button><button type="button" data-z="0" aria-label="Me retrouver"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5.500"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg></button></div></li>`};
  // chaque nom se range autour de son lieu, là où il ne gêne ni un autre nom, ni Akio, ni l'étoile ; faute de place, il attend qu'on s'approche
  const noms=()=>{const W=inn.offsetWidth,H=inn.offsetHeight,B=[],k=s=>{const e=inn.querySelector(s);return e&&[parseFloat(e.style.left)*W/100,parseFloat(e.style.top)*H/100]},a=k('.ak'),g=k('.but');if(a)B.push([a[0]-25,a[1]-62,a[0]+25,a[1]+5]);if(g)B.push([g[0]-20,g[1]-20,g[0]+20,g[1]+20]);
    const p=[...inn.querySelectorAll('.pays')].map(e=>{const x=parseFloat(e.style.left)*W/100,y=parseFloat(e.style.top)*H/100;return[x-e.offsetWidth/2,y-e.offsetHeight/2,x+e.offsetWidth/2,y+e.offsetHeight/2]});
    const L=[...inn.querySelectorAll('.no')].map(e=>({e,x:e.dataset.x*W,y:e.dataset.y*H,w:e.offsetWidth,h:e.offsetHeight,p:e.classList.contains('la')?0:e.classList.contains('gr')?1:2})).filter(l=>l.w).sort((a,b)=>a.p-b.p);
    const c=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0])+5)*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1])+3);
    for(const l of L){const d=H*.03,f=H*.046;let m=1e9,q=null;
      [[0,d],[0,-f-l.h],[l.w*.35,d],[-l.w*.35,d],[l.w*.35,-f-l.h],[-l.w*.35,-f-l.h],[l.w/2+f,-l.h/2],[-l.w/2-f,-l.h/2],[0,d+l.h*1.1],[0,-f-l.h*2.1]].forEach(([dx,dy],i)=>{const x=l.x+dx-l.w/2,y=l.y+dy,r=[x,y,x+l.w,y+l.h];let s=i*3;for(const b of B)s+=c(r,b)*4;for(const b of p)s+=c(r,b);if(r[0]<6||r[1]<4||r[2]>W-6||r[3]>H-4)s+=4000;if(s<m){m=s;q=r}});
      const ok=l.p<2||m<160;l.e.style.visibility=ok?'':'hidden';l.e.style.transform=`translate(${(q[0]-l.x).toFixed(1)}px,${(q[1]-l.y).toFixed(1)}px)`;if(ok)B.push(q)}};
  const mini=()=>Math.max(1,el.clientWidth/(el.clientHeight*C.r)),taille=()=>{inn.style.height=el.clientHeight*P.z+'px';inn.style.width=el.clientHeight*P.z*C.r+'px';inn.classList.toggle('loin',el.clientHeight*P.z<620);noms()};
  const zoome=(z,x,y)=>{const a=(el.scrollLeft+x)/inn.offsetWidth,b=(el.scrollTop+y)/inn.offsetHeight;P.z=Math.max(mini(),Math.min(5,z));taille();el.scrollLeft=a*inn.offsetWidth-x;el.scrollTop=b*inn.offsetHeight-y};
  P.centre=()=>{el=$('ck');inn=$('ci');if(!el||!el.clientHeight)return;P.z=Math.max(mini(),P.z);taille();const o=P.ou(),[x,y]=pos(o.d,o.u);el.scrollLeft=x*inn.offsetWidth-el.clientWidth/2;el.scrollTop=y*inn.offsetHeight-el.clientHeight*.55;
    const D=new Map();let d0=0,z0=1,m=null;
    el.onpointerdown=e=>{D.set(e.pointerId,[e.clientX,e.clientY]);if(e.pointerType=='mouse')el.setPointerCapture(e.pointerId);if(D.size==2){const[a,b]=[...D.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=P.z}};
    el.onpointermove=e=>{const p=D.get(e.pointerId);if(!p)return;const r=el.getBoundingClientRect();if(D.size==1){el.scrollLeft-=e.clientX-p[0];el.scrollTop-=e.clientY-p[1]}D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size==2){const[a,b]=[...D.values()];zoome(z0*Math.hypot(a[0]-b[0],a[1]-b[1])/Math.max(20,d0),(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top)}};
    el.onpointerup=el.onpointercancel=e=>D.delete(e.pointerId);el.onwheel=e=>{e.preventDefault();const r=el.getBoundingClientRect();zoome(P.z*Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)};
    el.parentNode.querySelector('.zo').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const z=+b.dataset.z;if(z)zoome(P.z*(z>0?1.45:1/1.45),el.clientWidth/2,el.clientHeight/2);else{P.z=Math.max(P.z,2.1);P.centre()}}};
  addEventListener('resize',()=>{if($('ck')&&$('ck').clientHeight)P.centre()});
  return P}
