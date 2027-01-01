import{SON}from'./sons.js';
// Étals et comptoirs : marchandises, bourse, sac
const $=k=>document.getElementById(k),K='stroke="#3b2110" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"',svg=s=>`<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
const PC=svg('<circle cx="24" cy="24" r="17" fill="#c99a3c" stroke="#4d3110" stroke-width="2.5"/><circle cx="24" cy="24" r="12.500" fill="none" stroke="#8a5f1c" stroke-width="1.500"/><rect x="18.500" y="18.500" width="11" height="11" fill="#f0dfb8" stroke="#4d3110" stroke-width="2"/>');
// n nom · e description · p prix · d ce que l'on dit en le mangeant (sans d : on le garde)
export const OBJETS={
 brioche:{n:'Brioche vapeur',e:"Moelleuse, fourrée aux haricots rouges",p:3,d:"Lin : Elle est encore toute chaude !"},
 dore:{n:'Petit pain doré',e:"Croûte au sésame, sorti du four",p:2,d:"Lin a du sésame jusque dans les cheveux."},
 riz:{n:'Boulette de riz',e:"Riz pressé, feuille d’algue",p:2,d:"Akio partage la boulette en deux."},
 soupe:{n:'Bol de nouilles',e:"Bouillon, œuf et ciboule",p:4,d:"Lin : J’ai fini avant toi !"},
 mochi:{n:'Brochette sucrée',e:"Trois boules de riz gluant",p:2,d:"Lin : La rose est pour moi !"},
 brochette:{n:'Brochettes grillées',e:"Viande laquée à la sauce de soja",p:3,d:"Akio en garderait bien deux de plus."},
 tofu:{n:'Pain de tofu',e:"Pressé ce matin sur sa planchette",p:2,d:"Akio le coupe en dés dans la marmite."},
 oeufs:{n:'Œufs frais',e:"Un petit panier de quatre",p:2,d:"Akio en garde deux pour demain."},
 poisson:{n:'Poisson de rivière',e:"Pêché ce matin. À cuire à la maison",p:4,d:"Akio le fait griller sur trois brindilles.",pend:1},
 carpe:{n:'Carpe rouge',e:"Lourde, l’œil encore clair",p:6,d:"Lin voulait la relâcher. Trop tard.",pend:1},
 anguille:{n:'Anguilles',e:"Deux belles, bien nerveuses",p:5,d:"Lin refuse de regarder pendant qu’Akio les prépare.",pend:1},
 crevettes:{n:'Crevettes de rivière',e:"Une pleine corbeille",p:3,d:"Lin les mange avec la tête."},
 seche:{n:'Poisson séché',e:"Se garde tout l’hiver",p:3,d:"Akio : Dur comme du bois, mais bon.",pend:1},
 radis:{n:'Radis blancs',e:"Croquants, encore pleins de terre",p:1,d:"Lin : Ça pique !",pend:1},
 chou:{n:'Chou frisé',e:"Serré, lourd, craquant",p:1,d:"Akio en met la moitié au saumure."},
 aubergine:{n:'Aubergines',e:"La peau brille comme de la laque",p:1,d:"Akio les garde sous la cendre, juste assez.",pend:1},
 courge:{n:'Courge',e:"De quoi tenir deux jours",p:2,d:"Lin garde les graines pour le jardin."},
 taro:{n:'Taros',e:"À cuire longtemps",p:1,d:"Ça tient au corps.",pend:1},
 champignons:{n:'Champignons noirs',e:"Ramassés sur les vieux troncs",p:3,d:"Toute la maison sent la forêt.",pend:1},
 ail:{n:'Tresse d’ail',e:"Pour la cuisine et le mauvais œil",p:2,d:"Lin recule d’un pas.",pend:1},
 piment:{n:'Guirlande de baies rouges',e:"Séchées, très fortes",p:2,d:"Akio : De l’eau. Vite.",pend:1},
 kaki:{n:'Kakis mûrs',e:"Sucrés comme du miel",p:1,d:"Lin en a jusqu’au menton.",pend:1},
 mandarine:{n:'Mandarines',e:"La peau part toute seule",p:2,d:"Lin jette les pépins dans le feu.",pend:1},
 peche:{n:'Pêches blanches',e:"À manger tout de suite",p:3,d:"Le jus coule jusqu’aux coudes.",pend:1},
 poire:{n:'Poires d’eau',e:"Fermes et fraîches",p:2,d:"Akio croque dedans en marchant.",pend:1},
 chataignes:{n:'Châtaignes',e:"À fendre et à griller",p:1,d:"Lin en cache trois dans sa manche.",pend:1},
 miel:{n:'Pot de miel sauvage',e:"Récolté en forêt",p:5,d:"Lin y plonge un doigt, puis deux.",pend:1},
 rizsac:{n:'Petit sac de riz',e:"De quoi manger une semaine",p:7,d:"Akio remplit la jarre de la maison.",pend:1},
 sel:{n:'Sac de sel',e:"Gris, venu de la côte",p:3,d:"Une pincée suffit.",pend:1},
 epices:{n:'Poivre et badiane',e:"Arrivés par la route des caravanes",p:5,d:"Akio éternue trois fois.",pend:1},
 soja:{n:'Jarre de sauce de soja',e:"Vieillie deux ans",p:3,pend:1},
 the:{n:'Galette de thé',e:"Pressée, marquée du sceau du marchand",p:4,d:"Lin fait la grimace : C’est amer !"},
 herbes:{n:'Bouquet de simples',e:"Contre la fièvre et les coups",p:3,pend:1},
 etoffe:{n:'Rouleaux de coton',e:"Teints à l’indigo",p:6,pend:1},
 soie:{n:'Soie peinte',e:"Légère comme de l’eau",p:9,pend:1},
 eventail:{n:'Éventail de papier',e:"Des lames de bambou",p:3},
 ombrelle:{n:'Ombrelle de papier huilé',e:"Pour la pluie et le soleil",p:5},
 sandales:{n:'Sandales de paille',e:"Tressées serré",p:2,pend:1},
 peigne:{n:'Peigne de buis',e:"Lin en rêve depuis l’été",p:3},
 bol:{n:'Petit bol bleu',e:"Un émail lisse, à la taille de Lin",p:4},
 cruche:{n:'Cruche à eau',e:"Garde l’eau du puits bien fraîche",p:6,pend:1},
 sifflet:{n:'Sifflet d’argile',e:"En forme de moineau",p:3},
 encre:{n:'Pinceau et pierre à encre',e:"Pour que Lin dessine encore",p:5},
 lanterne:{n:'Lanterne de papier',e:"S’allume avec une braise",p:4,pend:1},
 clochette:{n:'Clochette de bronze',e:"Son clair, chasse les mauvais rêves",p:4,pend:1},
 baton:{n:'Bâtons d’encens',e:"Bois de santal",p:2}};
// ce qu'Akio porte lui-même, à la main ; tout le reste va dans le panier de Lin
export const PORTE=new Set(['poisson','carpe','anguille','seche','rizsac','cruche','soja','lanterne','ombrelle','etoffe']);
export const VENDEURS={
 b_canal:[{x:-11.4,y:-1.75,r:2.5,nom:'La poissonnière du canal',t:'Sorti de l’eau il y a une heure, regarde ses ouïes.',v:['poisson','carpe','anguille','crevettes','seche']},{x:11.2,y:-2.15,r:2.5,nom:'La marchande des quais',t:'Mes barques arrivent avant l’aube.',v:['kaki','chou','mandarine','rizsac','sel']}],
 b_temple:[{x:-8.0,y:-1.0,r:2.5,nom:'Le vieux potier',t:'Chaque bol a son défaut. C’est par là qu’on le reconnaît.',v:['bol','cruche','sifflet','the']},{x:8.0,y:-1.1,r:2.5,nom:'La maraîchère',t:'Goûte avant d’acheter.',v:['kaki','chou','piment','aubergine','taro']},{x:-5.15,y:7.4,r:2.3,nom:'La marchande d’encens',t:'Un bâton pour ceux qui sont partis, un pour ceux qui restent.',v:['baton','clochette','lanterne','peigne']},{x:5.15,y:7.2,r:2.3,nom:'La vendeuse de nouilles',t:'Assieds-toi, ça bout.',v:['soupe','brioche','riz','brochette']}],
 f_rue:[{x:-6.7,y:-3.5,r:2.4,nom:'Le spectre aux soupes',t:'Mange. Moi, je ne sens plus que la chaleur.',v:['soupe','brioche','the']},{x:6.8,y:-3.1,r:2.4,nom:'Le spectre du gril',t:'Tes pièces brillent encore. Les nôtres se sont éteintes.',v:['brochette','mochi','riz']},{x:-5.3,y:5,r:2.3,nom:'Le vendeur de masques',t:'Choisis bien. Il y en a qui regardent en retour.',v:['lanterne','clochette','sifflet','baton']},{x:5.4,y:5.6,r:2.3,nom:'Le spectre au poisson',t:'Pêché cette nuit, dans l’eau noire.',v:['poisson','carpe','anguille']}],
 a_marche:[{x:-9.4,y:1.05,r:2.6,nom:'La grenouille aux champignons',t:'Celui-là se mange. Celui-ci aussi. Presque.',v:['champignons','herbes','taro']},{x:-5.6,y:1.75,r:2.6,nom:'Le chat pêcheur',t:'J’en ai goûté un ou deux, pour vérifier.',v:['poisson','anguille','seche','crevettes']},{x:-1.95,y:2.6,r:2.6,nom:'Le panda au miel',t:'Doucement avec le pot, il est plein.',v:['miel','brioche','mochi']},{x:2.0,y:2.6,r:2.6,nom:'Le shiba des noix',t:'Ramassées avant les écureuils !',v:['chataignes','piment','kaki','peche','poire']},{x:5.7,y:1.75,r:2.6,nom:'La brebis tisserande',t:'C’est ma propre laine. Le reste vient de loin.',v:['etoffe','soie','sandales','ombrelle']},{x:9.6,y:1.05,r:2.6,nom:'Le renard au chaudron',t:'Ne me demande pas la recette, demande-moi un bol.',v:['soupe','riz','brochette','the']}],
 i_poissonnerie:[{x:-1.2,y:.3,r:1.9,nom:'La poissonnière',k:'marchande',t:'Tout est sorti de l’eau ce matin. Choisis à l’œil.',v:['poisson','carpe','anguille','crevettes','seche']}],
 i_herboriste:[{x:-1.0,y:-.3,r:1.9,nom:'L’herboriste',k:'aieule',t:'Chaque tiroir a son nom. Je les connais tous.',v:['herbes','the','epices','miel','champignons','ail']}],
 i_the:[{x:.1,y:-1.0,r:1.6,nom:'La maîtresse de thé',k:'servante',t:'Assieds-toi. L’eau chante, écoute-la.',v:['the','mochi','dore','eventail']}],
 i_tanuki:[{x:2.25,y:-.45,r:1.7,nom:'Le tanuki caviste',t:'Vingt ans de fût ! Pour toi, plutôt la sauce.',v:['soja','cruche','sel']}],
 auberge:[{x:3.9,y:.0,r:1.9,nom:'La patronne de l’auberge',img:'v_colporteuse.webp',t:'Entrez, les petits ! Ça sort du feu.',v:['soupe','brioche','riz','mochi','brochette','the']}],
 echoppe:[{x:-.3,y:-1.1,r:1.8,nom:'Le potier',k:'potier',t:'Touchez avec les yeux d’abord.',v:['bol','cruche','soja','sifflet','clochette']}],
 bourg:[{x:-9.6,y:1.35,r:2.5,nom:'La vieille au potager',t:'Tout vient de mon jardin.',v:['chou','radis','aubergine','kaki']},{x:-10.7,y:-.98,r:2.5,nom:'La marchande d’étoffes',t:'Touchez, touchez. Teint à l’indigo.',v:['etoffe','soie','sandales']},{x:-4,y:2.78,r:2.5,nom:'Le poissonnier',t:'La rivière a été bonne ce matin.',v:['poisson','carpe','seche','crevettes']},{x:4.6,y:2.68,r:2.5,nom:'Les paniers vapeur',t:'Attention, c’est brûlant.',v:['brioche','dore','riz','oeufs']},{x:9.8,y:1.18,r:2.5,nom:'L’étal de poteries',t:'Le grand choix est dans l’échoppe, derrière moi.',v:['cruche','bol','soja','miel']},{x:10.8,y:-1.15,r:2.5,nom:'La fermière',t:'Des kakis, mes agneaux ?',v:['chou','radis','aubergine','kaki']}]};
// chaque objet a sa photo, calculée sous Blender (bl/objets.py)
const icone=k=>OBJETS[k]?`<img src="o/${k}.webp" width="384" height="384" loading="lazy" alt="">`:'';
// ce qu'un marchand reprend : ce qu'il vend lui-même, et le poisson frais chez ceux qui cuisinent ; un peu moins cher qu'à l'étal
const PECHE={poisson:3,carpe:4,anguille:3,crevettes:2},vente=k=>PECHE[k]||Math.floor(OBJETS[k].p/2),reprend=(v,k)=>vente(k)>0&&(v.v.includes(k)||PECHE[k]&&(v.v.some(q=>PECHE[q])||/auberge|nouilles|gril/.test(v.nom)));
export function makeBoutiques({me,lieu,occupe,dire,sauver,visage=()=>''}){
  const B={pieces:15,sac:{},ouverte:null,pres:null,main:''},bo=$('bo'),dit=t=>{$('bt').textContent=t};
  const bourse=()=>{$('pi').textContent=B.pieces;const n=Object.values(B.sac).reduce((a,b)=>a+b,0);$('sn').textContent=n;$('sn').hidden=!n;$('sac').setAttribute('aria-label',`Ouvrir le panier de Lin. ${B.pieces} pièces, ${n} objet${n>1?'s':''}`)};
  const lignes=()=>{$('bp').textContent=B.pieces;const v=B.ouverte;let h='';const on=$('bg');on.hidden=v=='sac';if(v!='sac'){const n=Object.keys(B.sac).filter(k=>B.sac[k]>0&&reprend(v,k));for(const b of on.children)b.setAttribute('aria-pressed',(b.dataset.g=='v')==!!B.vend);on.children[1].textContent='Vendre'+(n.length?` (${n.reduce((a,k)=>a+B.sac[k],0)})`:'')}if(v=='sac'){const n=B.carnet?B.carnet(icone):'',L=Object.keys(B.sac).filter(k=>B.sac[k]>0);h=n+L.map(k=>{const o=OBJETS[k];return`<li><span class="ic">${icone(k)}</span><span class="tx"><strong>${o.n}${B.sac[k]>1?' × '+B.sac[k]:''}</strong><em>${o.e}</em></span><span class="ch">${PORTE.has(k)?`<button type="button" class="pf" data-t="${k}">${B.main==k?'Au panier':'À la main'}</button>`:''}${o.d?`<button type="button" class="pf" data-m="${k}">Manger</button>`:''}</span></li>`}).join('')}else if(B.vend){const L=Object.keys(B.sac).filter(k=>B.sac[k]>0&&reprend(v,k));h=L.map(k=>{const o=OBJETS[k];return`<li><span class="ic">${icone(k)}</span><span class="tx"><strong>${o.n}${B.sac[k]>1?' × '+B.sac[k]:''}</strong><em>${o.e}</em></span><button type="button" class="pf" data-v="${k}" aria-label="Vendre ${o.n} pour ${vente(k)} pièces">+ ${vente(k)}${PC}</button></li>`}).join('')||`<li class="vide">Rien à vendre ici pour l’instant. ${v.v.some(q=>PECHE[q])?'Ta pêche l’intéresse.':'Il reprend ce qui ressemble à son étal.'}</li>`}else h=v.v.map(k=>{const o=OBJETS[k],n=B.sac[k]||0;return`<li${B.pieces<o.p?' data-no="1"':''}><span class="ic">${icone(k)}</span><span class="tx"><strong>${o.n}</strong><em>${o.e}</em><small>${n?'Dans le panier : '+n:''}</small></span><button type="button" class="pf" data-a="${k}" aria-label="Acheter ${o.n} pour ${o.p} pièces">${o.p}${PC}</button></li>`}).join('');$('bl').innerHTML=h;bourse()};
  const ouvre=(v,nom,img,t)=>{B.ouverte=v;B.vend=false;$('bn').textContent=nom;const i=bo.querySelector('header i');i.hidden=!img;i.style.backgroundImage=img?`url(${img})`:'';bo.querySelector('header').classList.toggle('sans',!img);dit(t);lignes();$('bx').textContent=v=='sac'?'Fermer':'Au revoir';bo.classList.add('on');$('ma').classList.remove('on')};
  B.acheter=()=>{const v=B.pres;if(!v||B.ouverte||occupe())return false;me.yaw=Math.atan2(v.x-me.x,-(v.y-me.y));ouvre(v,v.nom,v.img||visage(v),v.t);return true};
  B.voirSac=()=>{if(B.ouverte||occupe())return;ouvre('sac','Le panier de Lin','',Object.values(B.sac).some(n=>n>0)?'Que veux-tu faire ?':B.carnet&&B.carnet()?'Ce que tu as promis.':'Il est vide. Les marchands sont dans les villages.')};
  B.ferme=()=>{if(!B.ouverte)return;B.ouverte=null;bo.classList.remove('on')};
  $('bl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v){const k=b.dataset.v,n=vente(k);if(!B.sac[k])return;B.sac[k]--;if(!B.sac[k]&&B.main==k)B.main='';B.gagne(n);dit(`Marché conclu. ${n} pièce${n>1?'s':''} pour toi.`);lignes();($('bl').querySelector(`[data-v="${k}"]`)||$('bg').children[1]).focus({preventScroll:true});sauver()}else if(b.dataset.a){const o=OBJETS[b.dataset.a],k=b.dataset.a;if(B.pieces<o.p){const m=o.p-B.pieces;dit(`Il te manque ${m} pièce${m>1?'s':''}.`);return}if((B.sac[k]||0)>=9){dit('Le panier de Lin en est déjà plein.');return}B.pieces-=o.p;B.prend(k);dit(PORTE.has(k)?'Akio le prend à la main. Bonne route !':'Lin le range dans son panier. Bonne route !');lignes();$('bl').querySelector(`[data-a="${k}"]`)?.focus({preventScroll:true});sauver()}else if(b.dataset.t){const k=b.dataset.t;B.main=B.main==k?'':k;lignes();$('bl').querySelector(`[data-t="${k}"]`)?.focus({preventScroll:true});sauver()}else{const k=b.dataset.m;if(!B.sac[k])return;B.sac[k]--;if(!B.sac[k]&&B.main==k)B.main='';dit(OBJETS[k].d);lignes();sauver()}});
  $('bg').onclick=e=>{const b=e.target.closest('button');if(!b)return;B.vend=b.dataset.g=='v';lignes();$('bl').scrollTop=0};$('ma').onclick=B.acheter;$('sac').onclick=B.voirSac;$('bx').onclick=B.ferme;bo.addEventListener('click',e=>{if(e.target===bo)B.ferme()});addEventListener('keydown',e=>{if(e.key=='Escape')B.ferme()});for(const e of document.querySelectorAll('.pc'))e.innerHTML=PC;
  B.maj=()=>{let p=null,d0=9;if(!occupe()&&!B.ouverte)for(const v of VENDEURS[lieu()]||VENDEURS[lieu().replace(/^i_/,'')]||[]){const d=Math.hypot(me.x-v.x,me.y-v.y);if(d<v.r&&d<d0&&(me.n||0)==0){p=v;d0=d}}if(p!==B.pres){B.pres=p;$('ma').classList.toggle('on',!!p)}};
  B.prend=k=>{B.sac[k]=(B.sac[k]||0)+1;if(PORTE.has(k))B.main=k;bourse()};
  B.gagne=(n,muet)=>{B.pieces+=n;muet||SON.joue('piece1',.4);bourse()};
  B.reprise=(n,s,m)=>{B.main=PORTE.has(m)&&(s||{})[m]>0?m:'';B.pieces=Math.max(0,n|0);B.sac={};for(const k in s||{})if(OBJETS[k])B.sac[k]=Math.max(0,Math.min(9,s[k]|0));bourse()};bourse();return B}
