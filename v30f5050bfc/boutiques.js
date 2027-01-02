import{SON}from'./sons.js';
// Étals et comptoirs : marchandises, bourse, sac
const $=k=>document.getElementById(k);
const PC='<img src="s/piece.webp" width="256" height="256" alt="">';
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
 baton:{n:'Bâtons d’encens',e:"Bois de santal",p:2},
 // mets cuisinés et fruits
 raviolis:{n:'Raviolis grillés',e:"Plissés main, dorés d’un seul côté",p:4,d:"Lin : Le dessous, c’est le meilleur."},
 zongzi:{n:'Riz en feuille de bambou',e:"Un jaune d’œuf caché au milieu",p:3,d:"Akio déplie la feuille. Ça sent la forêt après la pluie."},
 patate:{n:'Patate douce rôtie',e:"Cuite deux heures sous la cendre",p:2,d:"Lin : J’ai les doigts tout chauds !"},
 galette:{n:'Galette à la ciboule',e:"Feuilletée, croustillante, à partager",p:3,d:"Il en reste toujours une miette sur le nez de Lin."},
 lune:{n:'Gâteau de lune',e:"Pâte de haricot et jaune d’œuf salé",p:5,d:"Akio : Maman en faisait, à la grande lune."},
 tanghulu:{n:'Fruits au sucre',e:"Des baies rouges sous une croûte de caramel",p:3,d:"Crac. Lin ne parle plus pendant une minute entière."},
 bouillie:{n:'Bouillie de riz',e:"Douce, avec un œuf et de la ciboule",p:3,d:"Ça réchauffe jusqu’au bout des pattes."},
 truite:{n:'Truite grillée au sel',e:"Sur sa brochette, la peau qui craque",p:5,d:"Akio ne laisse que les arêtes."},
 crabe:{n:'Crabe de rivière',e:"Cuit à la vapeur, on suce les pinces",p:6,d:"Lin : Il m’a regardée, celui-là."},
 pasteque:{n:'Tranches de pastèque',e:"Fraîches du puits",p:2,d:"Concours de pépins. Lin gagne."},
 prunes:{n:'Prunes noires',e:"Mûres, un peu acides",p:2,d:"Ça pique d’abord, et puis c’est doux."},
 grenade:{n:'Grenade',e:"Pleine de petits rubis",p:3,d:"Lin compte les grains. Elle abandonne à cent douze."},
 litchis:{n:'Litchis',e:"La coque craque, le fruit glisse",p:3,d:"Akio : On dirait un œil. Lin : Arrête !"},
 thebol:{n:'Bol de thé fumant',e:"Feuilles de printemps, eau de source",p:2,d:"Ils ne disent rien. C’est bien aussi."},
 lotus:{n:'Racine de lotus',e:"Percée comme une flûte",p:2,d:"Akio la garde pour la marmite."},
 bambou:{n:'Pousses de bambou',e:"Coupées avant le lever du soleil",p:2,d:"Akio les met à tremper."},
 // jolies choses
 masque:{n:'Masque de renard',e:"Laque blanche et pinceau rouge",p:8},
 epingle:{n:'Épingles à fleurs',e:"Cuivre doré, pétales de soie",p:7},
 ruban:{n:'Rubans de soie',e:"Au mètre, sur leur bobine",p:3},
 cerfvolant:{n:'Cerf-volant hirondelle',e:"Papier, bambou et beaucoup de vent",p:6},
 toupie:{n:'Toupies de bois',e:"Une grande, une petite, une ficelle",p:3},
 flute:{n:'Flûte de bambou',e:"Six trous, un pompon, un son de vent",p:5},
 poupee:{n:'Poupée de chiffon',e:"Cousue dans une vieille tunique",p:4},
 miroir:{n:'Miroir de bronze',e:"Poli pendant trois jours",p:9},
 boite:{n:'Boîte laquée',e:"Rouge, à fleurs d’or, pour les trésors",p:10},
 theiere:{n:'Théière céladon',e:"Avec ses deux petites tasses",p:8},
 gourde:{n:'Gourde calebasse',e:"Séchée, vernie, nouée de rouge",p:4},
 rouleau:{n:'Paysage à l’encre',e:"Trois montagnes et un soleil",p:9},
 moulin:{n:'Moulin à vent',e:"Il tourne dès que Lin court",p:2},
 // souvenirs : on ne les vend pas
 grelot:{n:'Grelots de buffle',e:"Le charretier les a détachés du collier. « On vous entendra venir, et on saura que c’est des amis. »",s:1},
 louveteau:{n:'Petit loup d’érable',e:"Taillé au couteau par le bûcheron, entre deux arbres. Il ne sait pas à quel point il est tombé juste.",s:1},
 amulette:{n:'Amulette « paix »',e:"Cousue par l’aïeule du pont. Deux mots dedans : dors tranquille.",s:1},
 baumepot:{n:'Baume aux sept herbes',e:"Dans une coquille. La guérisseuse du canal en donne un seul par an.",s:1},
 grue:{n:'Grue de papier',e:"Pliée devant le temple, avec une lettre du vieil homme du quai. La lettre n’est pas finie.",s:1},
 chapelet:{n:'Chapelet de santal',e:"Trouvé sous la statue, à l’endroit où Akio a posé l’encens. Le gardien a dit : garde-le.",s:1},
 jade:{n:'Anneau de jade',e:"Le panda roux le portait au temps où l’on troquait avec les hommes. Il te le confie.",s:1},
 noixgravee:{n:'Noix gravée',e:"« Ami », d’un côté. De l’autre, l’écureuil a signé avec les dents.",s:1},
 feuilledor:{n:'Feuille d’or du tanuki',e:"Posée sur la tête, elle change tout en n’importe quoi. C’est lui qui le dit.",s:1},
 plumefaucon:{n:'Plume du guetteur',e:"Le faucon ne donne qu’une plume dans sa vie.",s:1}};
import{METS}from'./mets.js';
// ce qu'Akio porte lui-même, à la main ; tout le reste va dans le panier de Lin
export const PORTE=new Set(['poisson','carpe','anguille','seche','rizsac','cruche','soja','lanterne','ombrelle','etoffe','moulin','cerfvolant','flute']);
export const VENDEURS={
 b_canal:[{x:-11.4,y:-1.75,r:2.5,nom:'La poissonnière du canal',t:'Sorti de l’eau il y a une heure, regarde ses ouïes.',v:['poisson','carpe','anguille','crevettes','seche','crabe']},{x:11.2,y:-2.15,r:2.5,nom:'La marchande des quais',t:'Mes barques arrivent avant l’aube.',v:['kaki','mandarine','litchis','pasteque','lotus','rizsac','sel']}],
 b_temple:[{x:-8.0,y:-1.0,r:2.5,nom:'Le vieux potier',t:'Chaque bol a son défaut. C’est par là qu’on le reconnaît.',v:['bol','cruche','sifflet','theiere','gourde']},{x:8.0,y:-1.1,r:2.5,nom:'La maraîchère',t:'Goûte avant d’acheter.',v:['prunes','grenade','chou','piment','aubergine','bambou']},{x:-5.15,y:7.4,r:2.3,nom:'La marchande d’encens',t:'Un bâton pour ceux qui sont partis, un pour ceux qui restent.',v:['baton','clochette','lanterne','peigne','epingle','miroir']},{x:5.15,y:7.2,r:2.3,nom:'La vendeuse de nouilles',t:'Assieds-toi, ça bout.',v:['soupe','raviolis','galette','brioche','thebol']}],
 f_rue:[{x:-6.7,y:-3.5,r:2.4,nom:'Le spectre aux soupes',t:'Mange. Moi, je ne sens plus que la chaleur.',v:['soupe','bouillie','zongzi','thebol']},{x:6.8,y:-3.1,r:2.4,nom:'Le spectre du gril',t:'Tes pièces brillent encore. Les nôtres se sont éteintes.',v:['brochette','tanghulu','truite','patate']},{x:-5.3,y:5,r:2.3,nom:'Le vendeur de masques',t:'Choisis bien. Il y en a qui regardent en retour.',v:['masque','lanterne','cerfvolant','toupie','flute','baton']},{x:5.4,y:5.6,r:2.3,nom:'Le spectre au poisson',t:'Pêché cette nuit, dans l’eau noire.',v:['poisson','carpe','anguille','crabe']}],
 a_marche:[{x:-9.4,y:1.05,r:2.6,nom:'La grenouille aux champignons',t:'Celui-là se mange. Celui-ci aussi. Presque.',v:['champignons','herbes','taro','bambou','lotus']},{x:-5.6,y:1.75,r:2.6,nom:'Le chat pêcheur',t:'J’en ai goûté un ou deux, pour vérifier.',v:['truite','poisson','anguille','seche','crevettes']},{x:-1.95,y:2.6,r:2.6,nom:'Le panda au miel',t:'Doucement avec le pot, il est plein.',v:['miel','lune','mochi','bambou']},{x:2.0,y:2.6,r:2.6,nom:'Le blaireau potier',t:'Les pots ne sont pas à vendre. Ce qu’il y a dedans, oui.',v:['chataignes','prunes','peche','poire','grenade','toupie']},{x:5.7,y:1.75,r:2.6,nom:'La brebis tisserande',t:'C’est ma propre laine. Le reste vient de loin.',v:['etoffe','soie','ruban','poupee','sandales','ombrelle']},{x:9.6,y:1.05,r:2.6,nom:'Le renard au chaudron',t:'Ne me demande pas la recette, demande-moi un bol.',v:['soupe','patate','riz','brochette','thebol']}],
 i_poissonnerie:[{x:-1.2,y:.3,r:1.9,nom:'La poissonnière',k:'marchande',t:'Tout est sorti de l’eau ce matin. Choisis à l’œil.',v:['poisson','carpe','anguille','crevettes','crabe','seche']}],
 i_herboriste:[{x:-1.0,y:-.3,r:1.9,nom:'L’herboriste',k:'aieule',t:'Chaque tiroir a son nom. Je les connais tous.',v:['herbes','the','epices','miel','champignons','ail','gourde']}],
 i_the:[{x:.1,y:-1.0,r:1.6,nom:'La maîtresse de thé',k:'servante',t:'Assieds-toi. L’eau chante, écoute-la.',v:['thebol','mochi','lune','dore','theiere','eventail']}],
 i_tanuki:[{x:2.25,y:-.45,r:1.7,nom:'Le tanuki caviste',t:'Vingt ans de fût ! Pour toi, plutôt la sauce.',v:['soja','gourde','cruche','sel']}],
 auberge:[{x:3.9,y:.0,r:1.9,nom:'La patronne de l’auberge',img:'v_colporteuse.webp',t:'Entrez, les petits ! Ça sort du feu.',v:['soupe','raviolis','bouillie','brioche','truite','brochette','mochi','thebol']}],
 echoppe:[{x:-.3,y:-1.1,r:1.8,nom:'Le potier',k:'potier',t:'Touchez avec les yeux d’abord.',v:['bol','cruche','theiere','boite','sifflet','clochette']}],
 bourg:[{x:-9.6,y:1.35,r:2.5,nom:'La vieille au potager',t:'Tout vient de mon jardin.',v:['chou','radis','courge','ail','prunes']},{x:-10.7,y:-.98,r:2.5,nom:'La marchande d’étoffes',t:'Touchez, touchez. Teint à l’indigo.',v:['etoffe','soie','ruban','sandales','eventail','peigne']},{x:-4,y:2.78,r:2.5,nom:'Le poissonnier',t:'La rivière a été bonne ce matin.',v:['poisson','carpe','seche','crevettes','truite']},{x:4.6,y:2.68,r:2.5,nom:'Les paniers vapeur',t:'Attention, c’est brûlant.',v:['brioche','raviolis','zongzi','dore','oeufs','tofu']},{x:9.8,y:1.18,r:2.5,nom:'L’étal de poteries',t:'Le grand choix est dans l’échoppe, derrière moi.',v:['cruche','bol','soja','miel','moulin','encre','rouleau']},{x:10.8,y:-1.15,r:2.5,nom:'La fermière',t:'Des kakis, mes agneaux ?',v:['kaki','poire','pasteque','aubergine','taro','patate']}]};
const photo=k=>OBJETS[k]||k=='chapeau'?`<img src="o/${k}.webp" width="512" height="512" loading="lazy" alt="">`:'',decoupe=k=>OBJETS[k]||k=='chapeau'?`<img src="s/${k}.webp" width="256" height="256" loading="lazy" alt="">`:'';
// ce qu'un marchand reprend : ce qu'il vend lui-même, et le poisson frais chez ceux qui cuisinent ; un peu moins cher qu'à l'étal
const PECHE={poisson:3,carpe:4,anguille:3,crevettes:2},vente=k=>OBJETS[k].s?0:PECHE[k]||Math.floor(OBJETS[k].p/2),reprend=(v,k)=>vente(k)>0&&(v.v.includes(k)||PECHE[k]&&(v.v.some(q=>PECHE[q])||/auberge|nouilles|gril/.test(v.nom)));
export function makeBoutiques({ferme=()=>false,me,lieu,occupe,dire,sauver,visage=()=>''}){
  const B={pieces:15,sac:{},vus:{},ouverte:null,pres:null,main:'',objets:OBJETS,repas:null,guide:null},bo=$('bo'),sg=$('sg'),dit=t=>{$('bt').textContent=t};let ong='m',choix='',qui='';
  const nbp=n=>`${n} pièce${n>1?'s':''}`,niveau=()=>B.pieces<8?0:B.pieces<40?1:2;
  const bourse=()=>{$('pi').textContent=B.pieces;const v='s/bourse'+niveau()+'.webp';for(const i of document.querySelectorAll('.bim'))if(!i.src.endsWith(v))i.src=v;const n=Object.values(B.sac).reduce((a,b)=>a+b,0);$('sn').textContent=n;$('sn').hidden=!n;$('sac').setAttribute('aria-label',`Ouvrir le sac, ${n} objet${n>1?'s':''}`);$('pb').setAttribute('aria-label',`Bourse : ${nbp(B.pieces)}`)};
  // ---------- chez un marchand
  const lignes=()=>{$('bp').textContent=B.pieces;const v=B.ouverte;if(!v||v=='sac')return bourse();const n=Object.keys(B.sac).filter(k=>B.sac[k]>0&&reprend(v,k)),on=$('bg');for(const b of on.children)b.setAttribute('aria-pressed',(b.dataset.g=='v')==!!B.vend);on.children[1].textContent='Vendre'+(n.length?` (${n.reduce((a,k)=>a+B.sac[k],0)})`:'');
    const carte=(k,a,prix,lib,no)=>{const o=OBJETS[k],q=B.sac[k]||0;return`<li${no?' data-no="1"':''}><span class="ic">${photo(k)}${q?`<b class="q" title="dans le sac">${q}</b>`:''}</span><strong>${o.n}</strong><em>${o.e}</em><button type="button" class="pf" data-${a}="${k}" aria-label="${lib} ${o.n} pour ${nbp(prix)}">${a=='v'?'+ ':''}${prix}${PC}</button></li>`};
    $('bl').innerHTML=B.vend?n.map(k=>carte(k,'v',vente(k),'Vendre')).join('')||`<li class="vide">Rien à vendre ici pour l’instant. ${v.v.some(q=>PECHE[q])?'Ta pêche l’intéresse.':'Il reprend ce qui ressemble à son étal.'}</li>`:v.v.map(k=>carte(k,'a',OBJETS[k].p,'Acheter',B.pieces<OBJETS[k].p)).join('');bourse()};
  const ouvre=(v,nom,img,t)=>{B.ouverte=v;B.vend=false;$('bn').textContent=nom;const i=bo.querySelector('header i');i.hidden=!img;i.style.backgroundImage=img?`url(${img})`:'';bo.querySelector('header').classList.toggle('sans',!img);dit(t);lignes();$('bl').scrollTop=0;bo.classList.add('on');$('ma').classList.remove('on')};
  B.acheter=()=>{const v=B.pres;if(!v||B.ouverte||occupe())return false;me.yaw=Math.atan2(v.x-me.x,-(v.y-me.y));ouvre(v,v.nom,v.img||visage(v),v.t);return true};
  // ---------- le sac : ce qui se mange, les objets, les souvenirs, le carnet
  const genre=k=>OBJETS[k].s?'s':METS[k]?'m':'o',ONG={m:['À manger','Rien à manger. Les marchands, la pêche et les bois en ont plein.'],o:['Objets','Aucun objet pour l’instant.'],s:['Souvenirs','Rends service aux villageois : ils n’oublient pas de remercier.'],c:['Carnet',''],v:['Rencontres',''],p:['Plan',''],r:['Options','']};
  function sacoche(){const K=Object.keys(OBJETS).filter(k=>B.sac[k]>0);$('so').innerHTML=Object.keys(ONG).map(g=>{const n=g=='r'||g=='p'||g=='v'?0:g=='c'?(B.carnet?B.carnet().length:0):K.filter(k=>genre(k)==g).length;return`<button type="button" role="tab" data-g="${g}" aria-selected="${g==ong}">${ONG[g][0]}${n?`<b>${n}</b>`:''}</button>`}).join('');const c=ong=='c';sg.classList.toggle('carnet',c||ong=='r'||ong=='p');sg.classList.toggle('plan',ong=='p');sg.classList.toggle('album',ong=='v');sg.classList.toggle('regl',ong=='r');$('sp').textContent=ong=='p'?'Tu es ici : '+B.plan.ici():nbp(B.pieces)+' de bronze';$('sh').textContent=ong=='p'?'Plan de Shenrai':ong=='v'?'Ceux que j’ai rencontrés':'Notre sac';bourse();
    if(ong=='v'){const A=B.album,q=A.html(qui);if(q.ch!=qui){qui=q.ch;return sacoche()}$('sp').textContent=`${q.n} sur ${q.total}`;$('sl').innerHTML=q.l;$('sd').innerHTML=A.fiche(qui);return}
    if(c){const L=B.carnet?B.carnet():[],h=B.but&&B.but();$('sl').innerHTML=(h?`<li class="hi"><span class="tx"><small>L’histoire</small><strong>${h}</strong></span><button type="button" class="bt" data-h="1">${ETO}Montre-moi</button></li>`:'')+L.map(q=>`<li><span class="ic">${decoupe(q.obj)}</span><span class="tx"><small>${q.de}</small><strong>${q.titre}</strong><em>${q.ou}</em></span><button type="button" class="bt" data-h="${q.k}">${ETO}Montre-moi</button></li>`).join('')+(L.length?'':`<li class="vide">Aucun service en cours. Une pièce tourne au-dessus de ceux qui ont besoin d’aide.</li>`);$('sd').innerHTML='';return}
    if(ong=='p'){$('sl').innerHTML=B.plan.html();$('sd').innerHTML='';B.plan.centre();return}
    if(ong=='r'){const s=$('oq');const im=(n,c='ico')=>`<img class="${c}" src="ui/${n}.webp" alt="">`,rg=(k,t,i,m)=>{const x=B.opt?B.opt(k):.65;return`<div class="li">${im(i)}<h3><label for="g_${k}">${t}</label></h3>${im(m,'mi2')}<div class="gl" style="--v:${x}"><i></i><i></i><input id="g_${k}" data-r="${k}" type="range" min="0" max="100" value="${Math.round(x*100)}"></div>${im('ic_fort')}</div>`};
      $('sl').innerHTML=`<li class="ru im">${im('plaque1','pl')}<div class="co"><div class="te">${im('ic_image')}<h3><label for="sq">Image</label></h3><p>« Automatique » s’adapte à ton appareil.</p></div><select id="sq">${s.innerHTML}</select></div></li><li class="ru so">${im('plaque2','pl')}${im('notes','no')}${rg('mus','Musique','ic_note','ic_mel')}${rg('eff','Effets sonores','ic_son','ic_eclat')}</li><li class="ru me">${im('plaque3','pl')}<div class="te">${im('ic_rouleau')}<h3>Menu de démarrage</h3><p>Ta partie est enregistrée. « Charger partie » te ramènera ici.</p></div><button type="button" class="bt" id="s4">Sauvegarder</button><button type="button" id="sz" aria-label="Revenir au menu"></button></li>`;$('sq').value=s.value;$('sq').oninput=()=>{s.value=$('sq').value;s.dispatchEvent(new Event('input'))};
      for(const r of $('sl').querySelectorAll('[data-r]')){r.oninput=()=>{r.parentNode.style.setProperty('--v',r.value/100);B.opt&&B.opt(r.dataset.r,r.value/100)};r.onchange=()=>{if(r.dataset.r=='eff')SON.joue('piece1',.4)}}$('sd').innerHTML='';return}
    const L=K.filter(k=>genre(k)==ong);if(ong=='o')L.unshift('chapeau');if(!L.includes(choix))choix=L[0]||'';const vide=Math.max(0,(L.length>10?15:10)-L.length);$('sl').innerHTML=L.map(k=>`<li><button type="button" class="ca" data-k="${k}" aria-pressed="${k==choix}" aria-label="${k=='chapeau'?'Chapeaux de paille':OBJETS[k].n}">${decoupe(k)}${B.sac[k]>1?`<b>${B.sac[k]}</b>`:''}${B.vus[k]||k=='chapeau'?'':'<i>neuf</i>'}</button></li>`).join('')+'<li><span class="ca"></span></li>'.repeat(vide);
    if(choix=='chapeau'){const q=B.coiffe,b=(k,n)=>`<button type="button" class="bt${q.t(k)?'':' fort'}" data-c="${k}">${n} : ${q.t(k)?'dans le dos':'sur la tête'}</button>`;$('sd').innerHTML=`<span class="im">${photo('chapeau')}</span><div><h3>Chapeaux de paille</h3><p>${q.a()?'Sur la tête ou dans le dos, comme tu veux.':'Celui d’Akio est resté accroché au mur de la maison.'}</p><div class="ac">${q.a()?b('a','Akio'):''}${b('l','Lin')}</div></div>`;return}
    const k=choix,o=OBJETS[k];if(k)B.vus[k]=1;$('sd').innerHTML=k?`<span class="im">${photo(k)}</span><div><h3>${o.n}</h3><p>${o.e}${o.s?'':'.'}</p><div class="ac">${METS[k]?`<button type="button" class="bt fort" data-m="${k}">${METS[k].t=='boire'&&k!='miel'?'S’asseoir et boire':'S’asseoir et manger'}</button>`:o.d&&!o.s?`<button type="button" class="bt" data-p="${k}">Garder pour la marmite</button>`:''}${PORTE.has(k)?`<button type="button" class="bt" data-t="${k}">${B.main==k?'Ranger':'Prendre à la main'}</button>`:''}</div>${o.s?'':`<small>Se revend ${nbp(vente(k)||1)}</small>`}</div>`:`<p class="rien">${ONG[ong][1]}</p>`}
  const ETO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l2.300 7.200L21.500 11l-7.200 2.300L12 20.500l-2.300-7.200L2.500 11l7.200-2.300z"/></svg>';
  B.voirSac=g=>{if(B.ouverte||occupe())return;B.ouverte='sac';B.plan.place();ong=g||(/[crpv]/.test(ong)?'m':ong);if(!g&&!Object.keys(B.sac).some(k=>B.sac[k]>0&&genre(k)==ong))ong=['m','o','s','c'].find(q=>q=='c'||Object.keys(B.sac).some(k=>B.sac[k]>0&&genre(k)==q));sacoche();sg.classList.add('on');if(ong=='p')B.plan.centre();SON.joue('sac1',.4)};
  B.ferme=()=>{if(!B.ouverte)return;if(B.ouverte=='sac')SON.joue('sac2',.3);B.ouverte=null;bo.classList.remove('on');sg.classList.remove('on');$('cd').classList.remove('on')};
  sg.addEventListener('click',e=>{if(e.target===sg)return B.ferme();const b=e.target.closest('button');if(!b)return;const q=b.dataset;if(q.g){ong=q.g;if(ong=='p')B.plan.place();$('sl').scrollTop=0;sacoche()}else if(q.k){choix=q.k;const y=$('sl').scrollTop;sacoche();$('sl').scrollTop=y}else if(q.v){qui=q.v;const y=$('sl').scrollTop;sacoche();$('sl').scrollTop=y;$('sd').scrollTop=0;$('sl').querySelector(`[data-v="${qui}"]`)?.focus({preventScroll:true});SON.joue('sac2',.12)}else if(q.c){B.coiffe.met(q.c);sacoche()}else if(q.h){B.ferme();B.guide&&B.guide(q.h=='1'?'':q.h)}else if(q.m){B.ferme();B.repas&&B.repas(q.m)}else if(q.p){B.retire(q.p);B.note&&B.note(OBJETS[q.p].d);sacoche();sauver()}else if(q.t){B.main=B.main==q.t?'':q.t;sacoche();sauver()}else if(b.id=='s4')B.sauvegarde&&B.sauvegarde();else if(b.id=='sz'){b.disabled=true;B.accueil&&B.accueil()}else if(b.id=='sx')B.ferme()});
  $('bl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v){const k=b.dataset.v,n=vente(k);if(!B.sac[k])return;B.retire(k);B.gagne(n);dit(`Marché conclu. ${nbp(n)} pour toi.`);lignes();($('bl').querySelector(`[data-v="${k}"]`)||$('bg').children[1]).focus({preventScroll:true});sauver()}
    else if(b.dataset.a){const o=OBJETS[b.dataset.a],k=b.dataset.a,y=$('bl').scrollTop;if(B.pieces<o.p){dit(`Il te manque ${nbp(o.p-B.pieces)}.`);return}if((B.sac[k]||0)>=9){dit('Le sac en est déjà plein.');return}B.pieces-=o.p;SON.joue('piece1',.3);B.prend(k);dit(PORTE.has(k)?'Akio le prend à la main. Bonne route !':METS[k]?'Asseyez-vous donc pour le manger !':'Lin le range dans son panier. Bonne route !');lignes();$('bl').scrollTop=y;$('bl').querySelector(`[data-a="${k}"]`)?.focus({preventScroll:true});sauver()}});
  $('bg').onclick=e=>{const b=e.target.closest('button');if(!b)return;B.vend=b.dataset.g=='v';lignes();$('bl').scrollTop=0};$('ma').onclick=B.acheter;$('sac').onclick=()=>B.voirSac();$('pb').onclick=()=>B.voirBourse();$('pl').onclick=()=>B.voirSac('p');$('bx').onclick=B.ferme;bo.addEventListener('click',e=>{if(e.target===bo)B.ferme()});addEventListener('keydown',e=>{if(e.key=='Escape')B.ferme();if((e.key=='i'||e.key=='I')&&!B.ouverte)B.voirSac()});for(const e of document.querySelectorAll('.pc'))e.innerHTML=PC;
  // la bourse de près : les pièces s'enfilent par dix sur un cordon
  B.voirBourse=()=>{if(B.ouverte||occupe())return;const n=B.pieces,d=n/10|0,u=n%10,t=[d?`${d} enfilade${d>1?'s':''} de dix`:'',u?`${u} pièce${u>1?'s':''} à part`:''].filter(Boolean).join(' et ');B.ouverte='don';suite=null;$('cd').innerHTML=`<section role="dialog" aria-modal="true" aria-label="La bourse"><small>La bourse brodée de maman</small><span class="im"><img src="o/bourse${niveau()}.webp" width="512" height="512" alt=""></span><h3>${n?nbp(n)+' de bronze':'Plus une pièce'}</h3><p>${t?t[0].toUpperCase()+t.slice(1)+'. ':'Le poisson se vend bien, et les voisins ont toujours besoin d’un coup de main. '}Sur chaque pièce, quatre caractères de l’empereur Aren : « monnaie de la paix ».</p><button type="button" class="pf">Refermer</button></section>`;$('cd').classList.add('on');SON.joue('piece1',.35)};
  // ---------- on te donne quelque chose : on le regarde de près
  let suite=null;B.recoit=(k,de,f)=>{const o=OBJETS[k];if(!o)return;B.prend(k);if(PORTE.has(k))B.main='';B.ouverte='don';$('cd').innerHTML=`<section role="dialog" aria-modal="true" aria-label="${o.n}"><small>${de}</small><span class="im">${photo(k)}</span><h3>${o.n}</h3><p>${o.e}${o.s?'':'.'}</p><button type="button" class="pf">Merci</button></section>`;$('cd').classList.add('on');SON.joue('don1',.4);suite=f||null;sauver()};
  $('cd').addEventListener('click',e=>{if(e.target===$('cd')||e.target.closest('button')){B.ouverte=null;$('cd').classList.remove('on');const f=suite;suite=null;f&&f()}});
  B.maj=()=>{let p=null,d0=9;if(!occupe()&&!B.ouverte)for(const v of VENDEURS[lieu()]||VENDEURS[lieu().replace(/^i_/,'')]||[]){const d=Math.hypot(me.x-v.x,me.y-v.y);if(d<v.r&&d<d0&&(me.n||0)==0&&!ferme(v)){p=v;d0=d}}if(p!==B.pres){B.pres=p;$('ma').classList.toggle('on',!!p)}};
  B.retire=k=>{if(!B.sac[k])return;B.sac[k]--;if(!B.sac[k]&&B.main==k)B.main='';bourse()};
  B.prend=k=>{B.sac[k]=Math.min(9,(B.sac[k]||0)+1);if(PORTE.has(k))B.main=k;bourse()};
  B.gagne=(n,muet)=>{B.pieces+=n;muet||SON.joue('piece1',.4);bourse()};
  B.reprise=(n,s,m,vus)=>{B.main=PORTE.has(m)&&(s||{})[m]>0?m:'';B.pieces=Math.max(0,n|0);B.sac={};B.vus=vus||{...s};for(const k in s||{})if(OBJETS[k])B.sac[k]=Math.max(0,Math.min(9,s[k]|0));bourse()};bourse();return B}
