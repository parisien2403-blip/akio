// Les lieux : lumière, portes, échelles, habitants. Repère des plaques : X droite, Y vers le fond, Z haut.
const PI=Math.PI,E=300,IN={soleil:[-.62,-.34,.74],coul:'#ffdcb4',i:2.3,ciel:'#c9cfe0',sol:'#6e503a',hi:.80,li:.32,ex:.92,ombre:.95,vent:0,marche:1.5,course:3.4,zoom:1,om:4.6,poussiere:[-.8,3.6,-1.6,2.9,.3,2.6]};
const porteInt=(vers,p,a)=>({r:[-1.75,-.4,2.50,9],d:[0,1],vers,p,a,yaw:0});
const mezz=[{z:2.145,sol:[[2.95,3.82,-2.32,-.82]]}],echMezz={bas:[2.52,-1.62],haut:[3.28,-1.62],pied:[2.62,-1.62,0],tete:[2.90,-1.62,2.05],dir:[1,0],n:[0,1]};
const riz=(x,k,dy=0)=>[x,2+.9*Math.sin(x*.26+.6)+.35*Math.sin(x*.7+1)+3*(k+.55)+dy,.28+.36*k-.13];
const R=(k,x,l,o={})=>{const q=riz(x,l,o.dy||0);return{k,x:q[0],y:q[1],z:q[2],m:'riz',a:o.a??(x>0?-.9:.9),...o}};
// passage par la gauche (O), la droite (D), le fond (N) ou le bas (S) d'un lieu
const G_=(x,vers,p,a)=>({r:[-30,x,-9,1.5],d:[-1,0],vers,p,a,yaw:-PI/2}),D_=(x,vers,p,a)=>({r:[x,30,-9,1.5],d:[1,0],vers,p,a,yaw:PI/2});
const BOIS={soleil:[-.30,-.40,.72],coul:'#ffe0b4',i:2.6,ciel:'#b4c8c0',sol:'#4a4a36',hi:1.10,li:0,ex:.94,ombre:.8,vent:.7,marche:1.7,course:4.8,zoom:1.2,om:13,brume:[.32,.38,.32,22,22,.90],feuilles:.6,petales:[-12,12,-8,6,0,6],poussiere:[-11,11,-7,5,.3,5],vapeurs:[]};
const MAGIE={...BOIS,coul:'#cfe4f0',i:1.7,ciel:'#7fa6b4',sol:'#2c3c3a',hi:1.0,li:.45,ex:.98,brume:[.13,.24,.28,21,20,.90],feuilles:.2,petales:null};
const NUIT={soleil:[.46,-.44,.72],coul:'#a9c0ff',i:1.55,ciel:'#6f86c4',sol:'#3a3442',hi:.85,li:.75,ex:1.0,ombre:.7,vent:.5,marche:1.7,course:4.8,zoom:1.2,om:13,brume:[.040,.062,.125,24,40,.85],nuit:1,vapeurs:[]};
const JOUR={soleil:[-.52,-.50,.62],coul:'#fff0cc',i:3.4,ciel:'#b8d2e0',sol:'#6c6650',hi:1.10,li:0,ex:.96,ombre:1,brume:[.50,.60,.62,26,48,.80],nuit:0,lampes:[],vapeurs:[],feuilles:.8,petales:[-12,12,-8,7,0,6],poussiere:[-11,11,-7,5,.3,5]};
// porte d'une maison : on entre dans un intérieur commun, on ressort devant la même porte
const M_=(x,y,vers='foyer',w=.8,i,e=1.1)=>({r:[x-w,x+w,y,30],d:[0,1],vers,...(i||{p:[-1.07,2.45],a:[-1.07,1.35],yaw:0}),ret:{p:[x,y-.15],a:[x,y-e]}});
const SORTIE={r:[-1.75,-.4,2.36,9],d:[0,1],vers:'<'},BAS={p:[0,-3.65],a:[0,-2.6],yaw:PI};
const VILLE={soleil:[-.55,-.52,.44],coul:'#ffca92',i:3.6,ciel:'#a9bbd4',sol:'#6a5c48',hi:1.05,li:0,ex:.98,ombre:1,vent:.6,marche:1.7,course:4.8,zoom:1.25,om:13,brume:[.38,.36,.35,32,58,.78],feuilles:1,petales:[-12,12,-8,7,0,6],vapeurs:[]};
const CORB={soleil:[-.60,-.48,.42],coul:'#ffc49c',i:2.9,ciel:'#aaa2bc',sol:'#5a4642',hi:1.30,li:.35,ex:.96,ombre:.8,vent:.5,marche:1.7,course:4.9,zoom:1.15,om:14,brume:[.235,.165,.185,27,40,.80],vapeurs:[]};
const NOIR={...IN,soleil:[-.40,-.66,.62],coul:'#ffc79a',i:1.7,ciel:'#9088a4',sol:'#4a3430',hi:.92,li:.6,ex:.98,om:8,zoom:1.1,marche:1.6,course:3.8,vapeurs:[],poussiere:[-5,5,-4,4,.3,5]};
const KC=15.35;// haut du grand escalier
// l'armée au garde-à-vous, de part et d'autre de l'allée
const RANGS=(()=>{const L=[],A=[['banniere','lancier','lancier','lancier','banniere'],['corbeau_hache','corbeau_hache','corbeau_hache','corbeau_hache','corbeau_hache'],['rempart','ecarlate','rempart','ecarlate','rempart']],B=[['banniere','archer','archer','archer','banniere'],['corbeau_hache','corbeau_hache','corbeau_hache','corbeau_hache','corbeau_hache'],['cornu','ferme','cornu','ferme','cornu']];
 for(const[s,G]of[[-1,A],[1,B]])for(let r=0;r<3;r++)for(let c=0;c<5;c++)L.push({k:G[r][c],x:s*(5.0+c*1.55),y:4.6-r*2.0,a:0,b:((r*5+c)*.137+(s>0?.4:0))%1});
 return[...L,{k:'generale',x:0,y:7.3,a:0,s:1.06},{k:'corbeau_chef',x:-3.6,y:7.4,a:.2,s:1.15},{k:'corbeau_chef',x:3.6,y:7.4,a:-.2,s:1.15},{k:'corbeau_lame',m:'va',v:1.1,l:[[-12,-3.2],[-6,-2.8],[0,-3.2],[6,-2.8],[12,-3.2]]},{k:'corbeau_lame',x:-4.4,y:-1.6,a:PI/2+.4},{k:'corbeau_lame',x:4.4,y:-1.6,a:-PI/2-.4}]})();
export const LIEUX={
 b_canal:{...VILLE,
  portes:[G_(-12.6,'chemin',[11,-3.9],[9.9,-4.0]),D_(12.6,'bourg',[-9.2,-4.0],[-8.0,-3.9]),M_(-11.05,.45),M_(11.35,.45)],
  gens:[{k:'marchande',x:-11.4,y:-1.75,a:0},{k:'fermiere',x:11.2,y:-2.15,a:0},{k:'servante',x:-10.7,y:-4.3,a:PI},{k:'ancien',x:11.9,y:-4.6,a:PI-.3},{k:'aieule',x:-8.6,y:.1,a:.2},{k:'potier',x:8.4,y:-.1,a:-.2},{k:'gamin',x:.9,y:-3.0,a:PI,s:1},{k:'fillette',x:1.6,y:-2.95,a:PI-.3},{k:'porteur',m:'va',v:1.05,l:[[-12,-5.2],[-7.2,-3.8],[-3,-3.6],[0,-3.7],[3,-3.6],[7.2,-3.8],[12,-5.4]]},{k:'moissonneur',m:'va',v:.9,l:[[12,-6.4],[8,-7.4],[7,-4.2],[2.4,-3.9],[-2.4,-3.9],[-7,-4.4],[-8.5,-7.4]]},{k:'charretier',x:-12.2,y:-7.6,a:.5}]},
 b_temple:{...VILLE,zoom:1.15,
  portes:[{r:[-30,-10.1,-9,-1.4],d:[-1,0],vers:'bourg',p:[9.2,-4.2],a:[8.0,-4.2],yaw:-PI/2},{r:[10.1,30,-9,-1.4],d:[1,0],vers:'foret',p:[-10.8,-4.7],a:[-9.75,-4.7],yaw:PI/2},M_(-10.7,.05,'foyer',.7),M_(10.7,.05,'foyer',.7),M_(0,17.6,'temple',1.6,BAS)],
  gens:[{k:'potier',x:-8.0,y:-1.0,a:0},{k:'fermiere',x:8.0,y:-1.1,a:0},{k:'aieule',x:-5.15,y:7.4,a:PI/2},{k:'marchande',x:5.15,y:7.2,a:-PI/2},{k:'servante',x:7.6,y:-3.5,a:PI},{k:'ancien',x:-7.5,y:-3.4,a:PI+.2},{k:'ancien',x:-1.0,y:8.8,a:PI-.4},{k:'aieule',x:1.2,y:8.9,a:PI+.4},{k:'bucheron',x:3.2,y:6.6,a:PI/2},{k:'porteur',m:'va',v:1.05,l:[[-9.6,-4.0],[-5,-4.4],[0,-3.4],[5,-4.4],[9.6,-4.0]]},{k:'servante',m:'va',v:.9,l:[[.8,-3],[.9,3],[1.9,8],[1.8,11.4]]},{k:'gamin',m:'va',v:2.4,b:1,l:[[-2,-1.5],[0,-2.4],[2,-1.2],[1.4,1.2],[-1,1.4]]},{k:'fillette',m:'va',v:2.3,b:1,l:[[2,-1.2],[1.4,1.2],[-1,1.4],[-2,-1.5],[0,-2.4]]}]},
 a_etang:{...BOIS,brume:[.36,.40,.35,24,24,.86],
  portes:[G_(-11.2,'animaux',[11,-3.6],[9.9,-3.4]),D_(11.2,'a_marche',[-11.1,-4.2],[-10,-4.0]),M_(-4.6,3.95,'terrier',.5,null,.5),M_(4.9,4.65,'terrier',.5,null,.4),M_(.3,6.85,'terrier',.45,null,.6)],
  gens:[{k:'grenouille',x:-3.2,y:-.6,a:-PI/2},{k:'loutre',x:3.6,y:.4,a:PI/2},{k:'ecureuil',x:-9.4,y:-2.4,a:.3},{k:'tanuki',x:9.4,y:-2.2,a:-.3},{k:'moineau',x:-1.4,y:2.2,a:0,s:.9},{k:'hibou',x:6.4,y:4.4,a:.2},{k:'lezard',x:-6.2,y:3.7,a:-.1},{k:'cerf',m:'va',v:1.0,l:[[-10.4,-4.8],[-5,-5.0],[0,-4.7],[5,-4.8],[10.2,-4.5]]},{k:'martre',m:'va',v:.9,l:[[8.8,-5.6],[4,-5.6],[-1,-5.5],[-6,-5.8]]},{k:'grue',x:6.2,y:-2.7,a:-.25},{k:'tortue',x:-6.6,y:-2.9,a:.35}],
  gardiens:[['vert',-7.0,-6.4,.9,1.0],['bleu',7.6,-6.4,1.0,1.0]]},
 // la forêt morte, puis le cimetière des lanternes : plus personne ne vient jusque-là
 mort1:{...BOIS,coul:'#d8dce0',i:1.9,ciel:'#9aa6ac',sol:'#3a3a36',hi:1.0,brume:[.27,.30,.32,18,17,.94],feuilles:.15,
  portes:[G_(-11,'a_marche',[11.1,-4.1],[10,-3.9]),D_(11,'mort2',[-10.9,-4.2],[-9.8,-4.0])],
  gens:[{k:'faucon',x:-7.4,y:-2.4,a:.5},{k:'hibou',x:-6.4,y:-2.1,a:-.5}],gardiens:[['violet',7.6,-5.6,.85,.9]]},
 mort2:{...BOIS,coul:'#b8c6e6',i:1.5,ciel:'#7f90bc',sol:'#34333c',hi:.9,li:.55,brume:[.12,.16,.25,19,20,.92],feuilles:.1,petales:null,
  portes:[G_(-11,'mort1',[10.9,-4.2],[9.8,-4.1]),D_(11,'fantomes',[-13.0,-1.4],[-11.8,-1.4])],
  gens:[],gardiens:[['bleu',-6.8,-5.8,.9,.9]],flammes:[[-9.6,-4.2],[-5,-4.0],[0,-3.4],[4.6,-3.9],[9.8,-4.2]]},
 a_marche:{...BOIS,coul:'#ffd2a0',brume:[.36,.36,.29,23,22,.88],
  portes:[G_(-11.2,'a_etang',[11.1,-4.3],[10,-4.4]),D_(11.2,'mort1',[-10.9,-4.2],[-9.8,-4.1])],
  gens:[{k:'grenouille',x:-9.3,y:1.05,z:.12,a:.15,s:1.1},{k:'chat',x:-5.45,y:1.75,z:.1,a:.1},{k:'panda',x:-1.9,y:2.6,z:.0,a:.05,s:1.05},{k:'blaireau',x:2.0,y:2.6,z:.04,a:-.05},{k:'brebis',x:5.6,y:1.75,z:.0,a:-.1},{k:'renard',x:9.5,y:1.05,z:.05,a:-.15},{k:'pandaroux',x:-9.0,y:-1.0,a:PI},{k:'sanglier',x:-5.2,y:-.4,a:PI+.2},{k:'loutre',x:1.8,y:.4,a:PI,b:.31},{k:'macaque',x:6.0,y:-.4,a:PI-.2},{k:'koala',x:-3.4,y:-2.15,z:.12,a:PI,as:.14},{k:'tanuki',m:'va',v:1.0,l:[[-10.4,-4.2],[-5,-3.6],[0,-3.2],[5,-3.6],[10.4,-4.0]]},{k:'lezard',m:'va',v:1.05,l:[[9.6,-3.4],[4,-3.0],[-1,-2.8],[-6,-3.0]]},{k:'cerf',m:'va',v:1.0,b:.57,l:[[-8.6,-2.4],[-6,-2.2],[-7.4,-3.2]]},{k:'ecureuil',x:3.9,y:-.2,a:PI+.3},{k:'tortue',x:-1.0,y:-1.6,a:.2},{k:'souris',m:'va',v:2.0,l:[[2.2,-2.0],[4.4,-2.2],[3.6,-3.6],[1.6,-3.2]]}],
  gardiens:[['or',7.4,-6.0,.9,1.0],['violet',-7.6,-6.0,.85,.9]]},
 foyer:{...IN,lampes:[[-1.35,-.55,.35,1.7]],feu:[-1.35,-.55,.2,.10],vapeurs:[[-1.35,-.55,.8,.22]],portes:[SORTIE],gens:[{k:'aieule',x:-1.35,y:-1.55,a:PI,as:.42},{k:'fermiere',x:-2.35,y:-.55,a:PI/2,as:.42},{k:'ancien',x:2.0,y:2.05,a:.2,as:.14},{k:'fillette',x:.75,y:-2.2,a:-.6}]},
 terrier:{...IN,ciel:'#b8c4b8',lampes:[[.2,-.55,.5,1.9]],feu:[.2,-.55,.24,.11],vapeurs:[[.2,-.55,.95,.24]],portes:[SORTIE],gens:[{k:'koala',x:2.75,y:.70,a:-.3,as:.24,s:.9,b:.53},{k:'loutre',x:1.35,y:-1.0,a:-PI/2-.3,b:.72},{k:'ecureuil',x:-1.95,y:-2.42,a:PI+.2,b:.9}]},
 temple:{...IN,soleil:[-.40,-.66,.62],coul:'#ffd9a4',i:1.9,ciel:'#8d8494',hi:.8,li:.7,ex:.98,om:8,zoom:1.15,marche:1.6,course:3.6,lampes:[[0,1.0,1.6,2.6],[-2.75,.9,1.6,2.2],[2.75,.9,1.6,2.2]],vapeurs:[[0,1.2,1.4,.18]],poussiere:[-5,5,-4,4,.3,5],
  portes:[{r:[-30,30,-30,-3.45],d:[0,-1],vers:'<'}],gens:[{k:'ancien',x:-1.5,y:-.45,a:PI,as:.42},{k:'aieule',x:1.5,y:-.45,a:PI,as:.42},{k:'servante',x:2.5,y:-1.75,a:PI,as:.42},{k:'potier',x:-3.6,y:-1.2,a:PI/2+.6}]},
 bois1:{...BOIS,coul:'#ffcf96',i:3.2,brume:[.42,.37,.30,22,24,.88],feuilles:1,
  portes:[G_(-11,'maison_ext',[6.7,-4.75],[5.7,-4.65]),D_(11,'bois2',[-10.9,-4.3],[-9.8,-4.1])],
  gens:[{k:'bucheron',x:7.7,y:-1.3,a:-.6},{k:'porteur',m:'va',v:.95,l:[[9.6,-4.0],[4.6,-4.2],[.8,-3.3],[-3.6,-3.7],[-8,-4.8]]}],
  gardiens:[['or',-6.4,-2.4,1.0,1.1],['corail',2.4,-1.4,.8,1.0]]},
 bois2:{...BOIS,
  portes:[G_(-11,'bois1',[10.9,-4.2],[9.8,-4.1]),D_(11,'chemin',[-11,-4.75],[-9.9,-4.55])],
  gens:[{k:'aieule',x:6.2,y:-2.4,a:-.5},{k:'gamin',m:'va',v:2.1,l:[[9.4,-4.2],[7.0,-3.7],[5.2,-4.6],[8.0,-5.2]]}],
  gardiens:[['bleu',-7.6,-1.8,1.0,1.0],['vert',-5.2,-5.6,.75,.9]]},
 // derrière la maison d'Akio : la rivière et l'arbre couché d'où l'on pêche
 peche:{...BOIS,brume:[.36,.42,.40,24,26,.86],lampes:[[-5.2,-3.1,1.72,1.4]],
  portes:[D_(11.2,'maison_ext',[-5.9,-1.75],[-4.5,-2.5])]},
 riviere:{...BOIS,brume:[.36,.42,.40,24,26,.86],
  portes:[G_(-11,'foret',[10.8,-3.9],[9.7,-3.9]),D_(11,'cascade',[-10.9,-4.2],[-9.8,-4.2])],
  gens:[{k:'ancien',x:-7.6,y:-1.9,a:.5},{k:'fermiere',x:8.6,y:-2.4,a:-.6}],
  gardiens:[['rose',7.2,-5.8,.85,.9]]},
 cascade:{...BOIS,brume:[.40,.47,.45,24,26,.84],
  portes:[G_(-11,'riviere',[10.9,-4.1],[9.8,-4.0]),D_(11,'animaux',[-11,-4.3],[-9.9,-4.0])],
  gens:[{k:'moineau',x:6.6,y:-2.6,a:-.4,s:.9},{k:'grenouille',x:-4.6,y:-2.2,a:.5,s:.95},{k:'renard',m:'va',v:1.0,l:[[9.6,-4.1],[5.4,-4.2],[3.0,-4.0]]}],
  gardiens:[['vert',-7.4,-2.6,1.0,1.0],['or',8.6,-2.0,.8,.9]]},
 magie1:{...MAGIE,
  portes:[{r:[-30,30,-30,-5.25],d:[0,-1],vers:'foret',p:[.35,6.3],a:[.3,5.2],yaw:0},{r:[-1.6,2.4,7.2,30],d:[0,1],vers:'magie2',p:[.2,-4.7],a:[.2,-3.6],yaw:PI}],
  flammes:[[-1.4,-5.4],[-3.6,-4.2],[-3.2,-1.8],[-.4,-.6],[1.6,.8],[1.2,3.0],[.2,5.4],[.4,7.4]],
  gardiens:[['bleu',3.2,-3.0,1.1,1.2],['violet',-6.4,-3.4,.9,1.0],['vert',4.4,-5.6,.75,.9]]},
 magie2:{...MAGIE,coul:'#ffe6bc',i:2.3,ciel:'#a4bdb6',brume:[.26,.34,.31,22,24,.88],
  portes:[{r:[-30,30,-30,-4.45],d:[0,-1],vers:'magie1',p:[.4,6.9],a:[.3,5.8],yaw:0},{r:[-1.0,1.0,3.9,30],d:[0,1],vers:'sanctuaire',p:[-.4,-6.0],a:[-1.1,-5.2],yaw:PI}],
  flammes:[[.3,-4.4],[.1,-3.6],[.3,-2.0],[.2,-.3]],
  gardiens:[['violet',-5.0,-4.0,1.05,1.1],['corail',4.8,-3.8,.9,1.0]]},
 maison_ext:{soleil:[-.62,-.50,.42],coul:'#ffca92',i:3.7,ciel:'#a9bbd4',sol:'#6c6442',hi:1.05,li:0,ex:.95,ombre:1,vent:1,marche:1.7,course:4.6,zoom:1.2,om:9,brume:[.40,.37,.32,21,30,.75],
  petales:[-4,9,-8,3,0,5],feuilles:1,vapeurs:[[.95,.25,6.05,1]],
  portes:[{r:[-.38,.78,-1.82,9],d:[0,1],vers:'maison_int',p:[-1.07,2.45],a:[-1.07,1.35],yaw:0},{r:[-30,-5.72,-3.2,-.3],d:[-1,0],vers:'peche',p:[11.9,-3.3],a:[10.6,-3.4],yaw:-PI/2},{r:[6.55,30,-8,-2.9],d:[1,0],vers:'bois1',p:[-10.9,-4.4],a:[-9.8,-4.6],yaw:PI/2}]},
 maison_int:{...IN,lampes:[[-1.35,-.55,.35,1.7]],feu:[-1.35,-.55,.2,.10],vapeurs:[[-1.35,-.55,.66,.22]],niveaux:mezz,echelles:[{...echMezz,de:0,a:1}],portes:[porteInt('maison_ext',[.2,-1.9],[.2,-2.15])]},
 chemin:{soleil:[-.62,-.38,.40],coul:'#ffca92',i:3.7,ciel:'#a9bbd4',sol:'#6c6442',hi:1.05,li:0,ex:1.0,ombre:1,vent:1,marche:1.7,course:4.8,zoom:1.25,om:13,brume:[.46,.42,.36,27,95,.80],feuilles:1,petales:[-12,12,-8,2,0,5],vapeurs:[],
  portes:[G_(-11.15,'bois2',[10.9,-4.35],[9.8,-4.2]),D_(11.15,'b_canal',[-12.4,-4.4],[-11.3,-4.3])],
  gens:[R('riziere',-3.6,0),R('riziere',-2.2,0,{dy:.5}),R('riziere',6.0,1),R('riziere',8.0,0,{dy:.3}),R('moissonneur',-6.0,2),R('moissonneur',3.4,2),R('aieule',11.2,1),{k:'charretier',x:-1.0,y:-1.75,a:-.5},{k:'aieule',x:-7.2,y:-1.6,a:.5},{k:'fermiere',m:'va',v:.85,l:[[-10.4,-4.6],[-6,-3.8],[-1.5,-3.0],[1.6,-3.2]]},{k:'porteur',m:'va',v:1.0,l:[[10.6,-4.1],[7.9,-3.6],[7.3,-3.5],[3.4,-3.5],[1.0,-3.0],[-3,-3.2],[-7,-4.0]]},{k:'gamin',m:'va',v:2.3,l:[[-5.8,-4.6],[-4.0,-5.0],[-3.2,-4.2],[-5.0,-3.8]]},{k:'fillette',m:'va',v:2.2,l:[[-5.0,-3.8],[-5.8,-4.6],[-4.0,-5.0],[-3.2,-4.2]]}]},
 bourg:{soleil:[-.60,-.60,.44],coul:'#ffca92',i:3.8,ciel:'#a9bbd4',sol:'#6a5c48',hi:1.05,li:0,ex:.98,ombre:1,vent:.6,marche:1.7,course:4.8,zoom:1.25,om:13,brume:[.40,.36,.32,32,62,.80],feuilles:1,petales:[-12,12,-8,7,0,6],vapeurs:[[3.9,1.9,1.15,.35],[4.5,1.95,1.05,.35]],
  portes:[{r:[-30,-9.35,-9,-2.4],d:[-1,0],vers:'b_canal',p:[12.4,-4.5],a:[11.3,-4.4],yaw:-PI/2},{r:[9.35,30,-9,-2.7],d:[1,0],vers:'b_temple',p:[-10.0,-3.3],a:[-8.9,-3.6],yaw:PI/2},{r:[-8.5,-6.9,6.85,30],d:[0,1],vers:'auberge',p:[-1.07,2.45],a:[-1.07,1.55],yaw:0},{r:[7.0,8.7,6.85,30],d:[0,1],vers:'echoppe',p:[-1.07,2.45],a:[-1.07,1.55],yaw:0}],
  gens:[{k:'aieule',x:-9.6,y:1.35,a:.1},{k:'bucheron',x:-4.0,y:2.78,a:.1},{k:'servante',x:-10.7,y:-.98,a:.2},{k:'marchande',x:4.6,y:2.68,a:-.1},{k:'potier',x:9.8,y:1.18,a:-.1},{k:'fermiere',x:10.8,y:-1.15,a:-.2},
   {k:'fermiere',x:-3.6,y:.95,a:PI-.2},{k:'ancien',x:-9.2,y:-.35,a:PI+.3},{k:'servante',x:4.1,y:.85,a:PI+.2},{k:'ancien',x:1.55,y:1.1,a:-1.2},{k:'aieule',x:1.9,y:.1,a:-1.9},{k:'charretier',x:3.2,y:-3.2,a:.6},
   {k:'porteur',m:'va',v:1.1,l:[[-4.6,4.3],[0,3.9],[4.4,4.4],[8.0,4.6]]},{k:'moissonneur',m:'va',v:.9,l:[[8.4,-4.2],[4,-5.2],[-1,-4.4],[-4.6,-3.0],[-4.2,.6]]},{k:'potier',m:'va',v:.95,l:[[-1.9,5.6],[-1.9,2.6],[-3.8,-1.0],[-8.4,-3.6]]},{k:'gamin',m:'va',v:2.5,l:[[1.7,-1.0],[0,-1.5],[-1.8,-.8],[-2.0,1.0],[0,2.3],[2.0,2.0]],b:1},{k:'fillette',m:'va',v:2.4,l:[[-1.8,-.8],[-2.0,1.0],[0,2.3],[2.0,2.0],[1.7,-1.0],[0,-1.5]],b:1}]},
 auberge:{...IN,lampes:[[2.1,1.6,1.0,1.2]],feu:[2.6,2.3,.25,.07],vapeurs:[[2.12,2.6,.95,.30],[3.14,2.6,.95,.26],[2.45,1.28,1.2,.16]],portes:[porteInt('bourg',[-7.7,6.6],[-7.7,5.7])],
  gens:[{k:'marchande',x:1.35,y:1.95,a:-.1},{k:'ancien',x:-2.6,y:1.70,a:.1,as:.40},{k:'bucheron',x:-2.35,y:-.90,a:.05,as:.42},{k:'fermiere',x:1.6,y:-.82,a:-.05,as:.40},{k:'porteur',x:-1.9,y:-2.22,a:PI,as:.42,f:'porteur_assis',pose:['hotte',-1.12,-2.62,.25]},{k:'moissonneur',x:1.15,y:-2.16,a:PI,as:.42},{k:'servante',m:'va',v:.9,l:[[.35,.6],[-.6,.2],[-.75,-1.3],[.2,-.6]]}]},
 echoppe:{...IN,lampes:[[-2.75,-.55,.4,1.5]],feu:[-2.8,-.55,.25,.10],niveaux:mezz,echelles:[{...echMezz,de:0,a:1}],portes:[porteInt('bourg',[7.85,6.6],[7.85,5.7])],
  gens:[{k:'potier',x:-.3,y:.52,a:0},{k:'fermiere',x:.75,y:1.25,a:2.7},{k:'gamin',x:-1.55,y:-1.75,a:2.4}]},
 foret:{soleil:[-.20,-.40,.78],coul:'#ffe0b4',i:2.5,ciel:'#b4c8c0',sol:'#4a4a36',hi:1.10,li:0,ex:.92,ombre:.75,vent:.7,marche:1.7,course:4.8,zoom:1.2,om:13,brume:[.32,.38,.32,22,20,.92],feuilles:.6,petales:[-12,12,-8,6,0,6],poussiere:[-11,11,-7,5,.3,5],vapeurs:[],
  portes:[G_(-10.95,'b_temple',[10.2,-3.3],[9.1,-3.4]),{r:[10.95,30,-9,0],d:[1,0],vers:'riviere',p:[-10.9,-4.2],a:[-9.8,-4.0],yaw:PI/2},{r:[-1.4,2.2,6.6,30],d:[0,1],vers:'magie1',p:[-1.2,-5.4],a:[-2.0,-4.6],yaw:PI}],gardiens:[['or',-4.6,-1.6,1.1,1.1],['violet',7.8,-4.6,.8,.9]],flammes:[[-1.0,-3.4],[.2,-1.6],[.6,1.0],[.3,3.6],[.35,6.0]],
  gens:[{k:'bucheron',m:'va',v:.9,l:[[-6.6,-3.5],[-3.2,-3.9],[.4,-2.8],[3.6,-3.0]]}]},
 sanctuaire:{soleil:[-.26,-.42,.78],coul:'#ffe0b4',i:2.4,ciel:'#b4c8c0',sol:'#4a4a36',hi:1.10,li:0,ex:.92,ombre:.75,vent:.6,marche:1.7,course:4.6,zoom:1.15,om:10,brume:[.32,.38,.32,26,17,.92],feuilles:.5,petales:[-9,9,-8,5,0,6],poussiere:[-9,9,-7,4,.3,5],feu:[-5.6,-2.6,.2,.12],vapeurs:[[-5.6,-2.6,.55,.6]],
  portes:[{r:[-30,30,-30,-6.15],d:[0,-1],vers:'magie2',p:[.1,4.2],a:[.1,3.1],yaw:0}],ermite:{x:-3.0,y:-2.3,a:.55}},
 animaux:{soleil:[-.40,-.40,.66],coul:'#ffd2a0',i:2.6,ciel:'#aebccb',sol:'#54493a',hi:1.05,li:0,ex:.95,ombre:.8,vent:.6,marche:1.7,course:4.8,zoom:1.2,om:13,brume:[.36,.36,.29,23,19,.90],feuilles:.6,petales:[-12,12,-8,5,0,6],poussiere:[-11,11,-7,4,.3,5],feu:[2.9,-1.4,.3,.14],vapeurs:[[2.9,-1.4,.5,.9],[8.92,1.6,3.2,.8]],
  portes:[G_(-11.2,'cascade',[10.9,-4.1],[9.8,-4.2]),D_(11.2,'a_etang',[-11.1,-4.6],[-10,-4.7]),M_(-10.85,.15,'terrier',.7),M_(7.8,-.55,'terrier',.7),{...M_(-3.22,1.45,'terrier',.5),n:1,ret:{p:[-3.22,1.2],a:null,et:1}},{...M_(.77,2.68,'terrier',.5),n:2,ret:{p:[.77,2.45],a:null,et:2}}],
  niveaux:[{z:2.831,sol:[[-4.42,1.10,.80,1.74],[-.25,1.10,.80,2.10],[3.32,5.95,1.97,2.98]],pont:[[.62,1.72,3.75,2.72,.40,.10,.26]]},{z:5.581,sol:[[-.78,2.28,2.16,2.98]]}],
  echelles:[{bas:[-.55,-.22],haut:[-.55,1.18],pied:[-.55,-.06,.03],tete:[-.55,.50,2.75],dir:[0,1],n:[1,0],de:0,a:1},{bas:[.62,1.28],haut:[.62,2.55],pied:[.62,1.38,2.831],tete:[.62,1.93,5.5],dir:[0,1],n:[1,0],de:1,a:2}],
  gens:[{k:'pandaroux',x:1.45,y:-.75,a:1.4,b:.44},{k:'shiba',x:4.35,y:-.7,a:-1.3},{k:'koala',x:3.2,y:-.35,a:.05,s:.95},{k:'chat',x:-3.7,y:1.30,n:1,a:.2},{k:'faucon',x:4.9,y:2.45,n:1,a:-.2},{k:'coq',x:-9.4,y:-1.0,a:.4},{k:'grenouille',x:8.2,y:-.75,a:-.2},{k:'brebis',x:-6.0,y:-1.5,a:.1},{k:'macaque',x:-7.6,y:-1.6,a:-.5,b:.62},{k:'renard',m:'va',v:1.0,l:[[-9.8,-3.8],[-5,-3.8],[-1,-3.4],[4,-3.6],[8.4,-3.4]]},{k:'ecureuil',m:'va',v:.95,b:.27,l:[[9.6,-3.7],[6.8,-2.2],[4.6,-3.2],[.6,-3.0]]},{k:'martre',m:'va',v:1.0,b:.81,l:[[11,-3.4],[12.4,-2.6],[10.2,-3.8]]},{k:'lapin',x:-2.9,y:-1.7,a:.15},{k:'herisson',x:6.4,y:-1.4,a:-.35},{k:'souris',m:'va',v:2.1,l:[[-1.6,-2.6],[.4,-2.2],[1.2,-3.6],[-1.0,-4.4],[-2.6,-3.6]]}]},
 fantomes:{soleil:[.46,-.44,.72],coul:'#a9c0ff',i:1.55,ciel:'#6f86c4',sol:'#3a3442',hi:.85,li:.75,ex:1.0,ombre:.7,vent:.5,marche:1.7,course:4.8,zoom:1.2,om:13,brume:[.040,.062,.125,24,40,.85],nuit:1,vapeurs:[[-6.8,5.7,1.35,.35]],lampes:[[-13,5,2.0,1.4],[-7.2,5.4,2.0,1.6],[7.2,5.4,2.0,1.6],[13.4,5,2.0,1.4],[0,8.5,2.8,1.4]],
  portes:[{r:[-30,-13.15,-9,4],d:[-1,0],vers:'mort2',p:[10.9,-4.2],a:[9.8,-4.1],yaw:-PI/2},{r:[13.15,30,-9,4],d:[1,0],vers:'f_rue',p:[0,-5.7],a:[0,-4.6],yaw:PI},{r:[-6,6,-30,-2.95],d:[0,-1],vers:'f_quais',p:[-10.1,-2.9],a:[-8.9,-2.9],yaw:PI/2},M_(0,15.6,'palais',2.4,BAS)],spectres:{maitre:1}},
 palais:{...IN,soleil:[-.40,-.66,.62],coul:'#a9c0ff',i:1.6,ciel:'#7f8fc8',sol:'#3a3442',hi:.9,li:.7,ex:1.0,om:8,zoom:1.15,marche:1.6,course:3.6,nuit:1,lampes:[[0,1.0,1.6,2.2],[-2.75,.9,1.6,2.2],[2.75,.9,1.6,2.2]],vapeurs:[[0,1.2,1.4,.18]],poussiere:[-5,5,-4,4,.3,5],
  portes:[{r:[-30,30,-30,-3.45],d:[0,-1],vers:'<'}],spectres:{foule:0,l:[[0,-3],[0,0],[0,1]],fixes:[[0,3.55,1.15,0],[-1.5,-.45,,PI],[1.5,-.45,,PI],[-2.5,-1.75,,PI],[2.5,-1.75,,PI],[-3.6,1.0,,PI/2],[3.6,1.0,,-PI/2],[-3.9,2.9,.5,.4],[3.9,2.9,.5,-.4]]}},
 abandon:{...IN,soleil:[.34,-.66,.66],coul:'#a9c0ff',i:1.5,ciel:'#7f95cc',sol:'#3a3442',hi:.95,li:.6,ex:1.0,nuit:1,lampes:[[-1.35,-.55,.45,1.8]],poussiere:[-3.8,3.6,-2,2.9,.3,2.6],portes:[SORTIE],spectres:{foule:0,l:[[-1,1.5],[0,0],[0,-2]],fixes:[[1.45,-.55,,0],[2.6,-1.75,-.25,-PI/2],[-2.7,-1.6,,PI/2+.4]]}},
 // la grande rue sous les ponts
 f_rue:{...NUIT,om:12,zoom:1.15,lampes:[[-4.6,-3,2.3,2.4],[4.6,-3,2.3,2.4],[-3.5,5.3,2.3,2.2],[3.5,5.3,2.3,2.2],[0,12.4,2.6,2.2]],
  portes:[{r:[-30,30,-30,-5.6],d:[0,-1],vers:'fantomes',p:[13,-1.4],a:[11.8,-1.4],yaw:-PI/2},{r:[-8,8,14.6,40],d:[0,1],vers:'f_gare',p:[0,-5.7],a:[0,-4.5],yaw:PI},{r:[-30,-6.4,-1.55,-.15],d:[-1,0],vers:'abandon',p:[-1.07,2.45],a:[-1.07,1.35],yaw:0,ret:{p:[-6.3,-.85],a:[-5.2,-.85],yaw:PI/2}},{r:[6.4,30,-1.1,.25],d:[1,0],vers:'abandon',p:[-1.07,2.45],a:[-1.07,1.35],yaw:0,ret:{p:[6.3,-.45],a:[5.2,-.45],yaw:-PI/2}}],
  spectres:{foule:1.5,l:[[0,-7.4],[.5,-3.5],[-.4,1.5],[.2,8],[0,15],[0,24]],fixes:[[-6.75,-4.0,,PI/2],[-6.7,-3.0,,PI/2],[6.85,-3.0,,-PI/2],[-4.75,-4.1,,-PI/2],[-4.7,-3.0,,-PI/2-.3],[4.85,-3.6,,PI/2],[4.8,-2.5,,PI/2+.2],[-5.35,5,,PI/2],[-3.4,4.6,,-PI/2],[5.4,5.6,,-PI/2],[3.45,5.9,,PI/2],[3.4,4.9,,PI/2],[-3.1,12.2,,-PI/2],[3.1,12.6,,PI/2],
   [-6.55,-3.6,5.74,PI/2-.5],[-6.55,-2.7,5.74,PI/2-.2],[-6.6,.3,5.74,PI/2],[6.75,-3.2,5.74,-PI/2+.4],[6.7,-2.1,5.74,-PI/2+.2],[6.7,.6,5.74,-PI/2],[-1.7,8.15,4.02,.15],[-.6,8.15,4.22,-.1],[.9,8.15,4.22,.1],[2.1,8.15,3.95,-.2],[-1.0,16.7,6.0,.1],[.4,16.7,6.05,0],[1.7,16.7,5.9,-.1]]}},
 // les quais, l'eau noire et la ville d'en face
 f_quais:{...NUIT,lampes:[[-11.2,-2.2,2,1.9],[-7.6,-.8,2,1.6],[.6,-.8,2,1.6],[5.4,-.8,2,1.6],[11,-2.2,2,2.2]],
  portes:[G_(-9.9,'fantomes',[-1,-3.0],[-1,-1.9]),],
  spectres:{l:[[-14,-3.6],[-7,-4.2],[0,-3.0],[7,-4.0],[14,-3.4]],fixes:[[-11.6,.5,,0],[-10.7,.5,,0],[9.2,.45,,0],[12.9,.5,,0],[8.8,-1.9,,PI],[10.1,-1.9,,PI-.2],[12.4,-1.8,,PI+.2],[-11.9,-1.8,,PI],[-5.6,7.6,,PI],[-5.1,4.2,,.3],[-1.4,.6,,PI],[-.7,.65,,PI-.2],[-2.6,5.6,-.68,0],[4.0,4.15,-.68,.4],[11.4,6.4,-.68,-.3]]}},
 // la gare perchée, le train de nuit à quai
 // le train des âmes et, au bout, la vallée de l'arbre géant
 f_train:{...IN,train:1,nuit:1,sieges:[-1.05,3.15],soleil:[-.30,-.72,.62],coul:'#ffd0a0',i:1.7,ciel:'#8f96b8',sol:'#4a2c24',hi:1.05,li:.6,ex:1,om:7,zoom:1.12,marche:1.5,course:3.2,lampes:[[-3.15,-.42,1.95,1.9],[-1.05,-.42,1.95,1.9],[1.05,-.42,1.95,1.9],[3.15,-.42,1.95,1.9]],vapeurs:[],poussiere:[-4,4,-1.6,1.6,.3,2.4],
  portes:[{r:[3.82,30,-3,3],d:[1,0],vers:'arbre',p:[-9.4,-.95],a:[-8.6,-2.6],yaw:0},{r:[-30,-3.82,-3,3],d:[-1,0],vers:'arbre',p:[-9.4,-.95],a:[-8.6,-2.6],yaw:0}],
  spectres:{foule:0,l:[[-6,-.9],[0,-.9],[6,-.9]],fixes:[[-3.87,.42,-.27,PI/2],[-3.87,1.10,-.27,PI/2],[-2.43,.42,-.27,-PI/2],[.33,.42,-.27,PI/2],[1.77,1.10,-.27,-PI/2],[1.05,.55,,.25],[3.87,1.10,-.27,-PI/2]]}},
 arbre:{nuit:1,soleil:[-.62,-.46,.62],coul:'#fff0d0',i:3.7,ciel:'#bcd8f0',sol:'#7c8a4c',hi:1.15,li:0,ex:1.0,ombre:1,vent:1,marche:1.7,course:5.0,zoom:1.0,om:14,brume:[.46,.68,.92,45,200,.6],feuilles:.3,petales:[-12,12,-8,2,0,5],poussiere:[-11,11,-8,3,.2,4],vapeurs:[],lampes:[],
  ames:[{p:[6.5,62,4],R:5.4,H:36,n:130}],
  portes:[{r:[6,14,3.3,30],d:[0,1],vers:'arbre2',p:[.2,-3.0],a:[.2,-1.9],yaw:PI}],
  spectres:{foule:1.1,nu:1,l:[[9.6,3.4],[8.4,1.6],[6.0,-.4],[2.6,-2.0],[-1.5,-3.2],[-5.5,-3.6],[-9.0,-3.0]],fixes:[[-13.6,-.7,,PI],[-10.4,-.8,,PI],[-7.4,-2.6,,PI/2]]}},
 arbre2:{nuit:1,soleil:[-.55,-.60,.60],coul:'#fff0d0',i:3.5,ciel:'#bcd8f0',sol:'#7c8a4c',hi:1.15,li:0,ex:1.0,ombre:1,vent:1,marche:1.7,course:4.8,zoom:1.08,om:13,brume:[.46,.68,.92,40,180,.55],feuilles:.5,petales:[-11,11,-7,5,0,8],poussiere:[-10,10,-7,4,.2,6],vapeurs:[],lampes:[],
  ames:[{p:[0,12.6,0],R:5.0,H:21,n:70}],
  portes:[{r:[-30,30,-30,-2.75],d:[0,-1],vers:'arbre',p:[9.4,2.9],a:[8.6,1.7],yaw:0}],
  spectres:{foule:.75,nu:1,l:[[0,5.0],[0,3.2],[1.2,1.6],[.2,-.4],[-1.4,-1.9],[-4.5,-2.0]],fixes:[[-5.2,-2.6,,PI/2-.4],[5.4,-2.9,,-PI/2+.4],[-3.4,2.6,,.5],[3.5,2.3,,-.5]]}},
 // ---------- le palais des corbeaux
 k_porte:{...CORB,flammesol:1,
  portes:[G_(-11,'f_gare',[9.6,-3.0],[8.6,-3.2]),{r:[-2.2,2.2,8.0,30],d:[0,1],vers:'k_statues',p:[0,-5.7],a:[0,-4.6],yaw:PI}],
  gens:[{k:'corbeau_hache',x:-2.25,y:6.7,a:.12},{k:'corbeau_hache',x:2.25,y:6.7,a:-.12},{k:'corbeau_chef',x:4.0,y:-1.0,a:-.5,s:1.12},{k:'lancier',x:-6.0,y:-.3,a:.1},{k:'lancier',x:-8.2,y:-.4,a:-.1},{k:'cornu',x:6.9,y:-.5,a:0},{k:'rempart',x:8.6,y:-.6,a:-.15},{k:'banniere',x:-3.9,y:-1.2,a:.3},{k:'corbeau_lame',m:'va',v:1.15,l:[[-10.6,-4.4],[-4,-3.9],[3,-4.1],[10.8,-4.3]]},{k:'ecarlate',m:'va',v:1.1,l:[[9.6,-2.6],[4.6,-2.9],[-1.5,-2.6],[-8.6,-2.4]]},{k:'ombre',x:10.6,y:-1.6,a:-.8}]},
 k_statues:{...CORB,zoom:1.08,om:16,
  portes:[{r:[-30,30,-30,-5.45],d:[0,-1],vers:'k_porte',p:[0,8.2],a:[0,6.9],yaw:0},{r:[-2,2,15.8,60],d:[0,1],vers:'k_cour',p:[0,-5.7],a:[0,-4.6],yaw:PI}],
  gens:[{k:'corbeau_hache',x:-4.7,y:-.75,a:.1},{k:'corbeau_hache',x:4.7,y:-.75,a:-.1},{k:'corbeau_hache',x:-7.6,y:2.6,a:.2},{k:'corbeau_hache',x:7.6,y:2.6,a:-.2},{k:'ferme',x:-2.5,y:2.6,a:.3},{k:'ferme',x:2.5,y:2.6,a:-.3},{k:'lancier',x:-1.75,y:14.6,a:.1},{k:'lancier',x:1.75,y:14.6,a:-.1},{k:'cornu',x:-5.4,y:9.8,a:.4},{k:'cornu',x:5.4,y:9.8,a:-.4},{k:'rempart',x:-10.2,y:-.6,a:.2},{k:'rempart',x:10.2,y:-.6,a:-.2},{k:'archer',x:-12.2,y:-1.0,a:.3},{k:'archer',x:12.2,y:-1.0,a:-.3},{k:'corbeau_chef',x:-3.0,y:-3.6,a:.8},{k:'generale',x:-1.7,y:-3.9,a:-1.3},{k:'corbeau_lame',m:'va',v:1.1,l:[[-12,-4.2],[-5,-4.8],[2,-4.6],[7,-4.9],[12,-4.2]]},{k:'ecarlate',m:'va',v:1.1,l:[[11,-2.9],[5,-3.0],[1,-2.6],[4,-3.4]]},{k:'ombre',x:9.2,y:9.2,a:-.6}]},
 k_cour:{...CORB,zoom:1.05,om:17,
  portes:[{r:[-30,30,-30,-5.45],d:[0,-1],vers:'k_statues',p:[0,16.0],a:[0,14.7],yaw:0},{r:[-2,2,KC,60],d:[0,1],vers:'k_galerie',p:[0,-4.2],a:[0,-3.1],yaw:PI},G_(-13.0,'k_jardin',[10.75,-4.2],[9.6,-4.2]),D_(13.0,'k_caserne',[0,-4.2],[0,-3.1])],
  gens:[...RANGS]},
 k_jardin:{...CORB,coul:'#ffc0a0',feuilles:1,petales:[-12,12,-8,7,0,6],
  portes:[{r:[10.95,30,-9,-3.0],d:[1,0],vers:'k_cour',p:[-13.2,-3.2],a:[-12.0,-3.2],yaw:PI/2},D_(12.75,'k_cour',[-13.2,-3.2],[-12.0,-3.2])],
  gens:[{k:'moren',x:2.9,y:3.2,a:-.5,s:1.12},{k:'generale',x:-3.4,y:-2.2,a:.3},{k:'corbeau_chef',x:-9.8,y:-2.9,a:.4,s:1.12},{k:'ombre',x:9.0,y:-2.8,a:-.4},{k:'corbeau_lame',m:'va',v:.95,l:[[-11,-5.4],[-4,-5.6],[4,-5.5],[11,-5.3]]}]},
 k_galerie:{...NOIR,om:9.5,zoom:1.12,lampes:[[0,1.2,1.8,2.6],[-2.75,.0,1.4,1.6],[2.75,.0,1.4,1.6]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_cour',p:[0,KC-.2],a:[0,KC-1.3],yaw:0},{r:[-1.5,1.5,4.75,30],d:[0,1],vers:'k_trone',p:[0,-4.2],a:[0,-3.1],yaw:PI},{r:[-7.6,-5.6,4.75,30],d:[0,1],vers:'k_armes',p:[0,-4.2],a:[0,-3.1],yaw:PI},{r:[5.6,7.6,4.75,30],d:[0,1],vers:'k_cachots',p:[0,-4.2],a:[0,-3.1],yaw:PI}],
  gens:[{k:'ferme',x:-1.75,y:4.55,a:0},{k:'ferme',x:1.75,y:4.55,a:0},{k:'corbeau_hache',x:-5.3,y:4.4,a:.1},{k:'corbeau_hache',x:7.75,y:4.35,a:-.2},{k:'generale',x:3.2,y:-.9,a:-.5},{k:'cornu',x:2.0,y:-1.4,a:PI/2-.2},{k:'archer',x:-6.6,y:.4,a:.5},{k:'corbeau_lame',m:'va',v:1.1,l:[[-6.4,-3.0],[-2,-2.6],[2,-2.9],[6.4,-2.7]]}]},
 k_trone:{...NOIR,om:9.5,zoom:1.12,lampes:[[0,2.6,2,2.8],[-2.6,1.2,1.4,1.6],[2.6,1.2,1.4,1.6]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_galerie',p:[0,4.7],a:[0,3.5],yaw:0},{r:[-30,-2.35,3.9,30],d:[-1,0],vers:'k_chambre',p:[0,-4.2],a:[0,-3.1],yaw:PI}],
  gens:[{k:'moren',x:.15,y:4.72,a:0,s:1.05},{k:'generale',x:-1.75,y:3.05,a:.15},{k:'corbeau_chef',x:1.8,y:3.05,a:-.15,s:1.06},{k:'corbeau_hache',x:-1.5,y:1.3,a:PI/2-.5},{k:'corbeau_hache',x:1.5,y:1.3,a:-PI/2+.5},{k:'ferme',x:-1.5,y:-.3,a:PI/2},{k:'ferme',x:1.5,y:-.3,a:-PI/2},{k:'corbeau_hache',x:-1.5,y:-2.2,a:PI/2},{k:'corbeau_hache',x:1.5,y:-2.2,a:-PI/2},{k:'banniere',x:-3.4,y:2.2,a:.2},{k:'banniere',x:3.4,y:2.2,a:-.2},{k:'ombre',x:5.2,y:-1.2,a:-.7}]},
 k_armes:{...NOIR,lampes:[[-3.3,3.0,1.6,3.0],[1.6,-.4,2.6,1.6]],feu:[-3.3,3.9,1.2,.10],vapeurs:[[-3.3,4.0,2.4,.3]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_galerie',p:[-6.55,4.6],a:[-6.4,3.4],yaw:0}],
  gens:[{k:'potier',x:-2.2,y:2.0,a:PI/2+.3},{k:'corbeau_lame',x:2.4,y:-.35,a:PI},{k:'rempart',x:4.4,y:.9,a:-.6},{k:'archer',x:-4.4,y:-1.6,a:.6},{k:'cornu',x:3.4,y:-2.2,a:-.8}]},
 k_caserne:{...NOIR,lampes:[[0,.4,2,2.4],[-3.6,-.4,.6,1.8]],feu:[-3.6,-.4,.12,.10],vapeurs:[[-3.6,-.4,1.0,.24]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_cour',p:[13.2,-3.2],a:[12.0,-3.2],yaw:-PI/2}],
  gens:[{k:'lancier',x:-1.4,y:-.75,a:PI-.1},{k:'archer',x:.2,y:-.75,a:PI},{k:'ecarlate',x:1.6,y:-.75,a:PI+.2},{k:'corbeau_lame',x:-.8,y:1.95,a:0},{k:'rempart',x:1.1,y:1.95,a:.1},{k:'cornu',x:-2.7,y:-1.0,a:-.9},{k:'corbeau_hache',x:3.0,y:.4,a:-.6},{k:'ombre',x:4.9,y:1.6,a:-.5}]},
 k_chambre:{...NOIR,lampes:[[0,1.2,1.8,2.0],[-5.0,1.4,1,1.4]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_trone',p:[-2.2,4.6],a:[-1.2,4.3],yaw:PI/2}],
  gens:[{k:'servante',x:2.3,y:.6,a:-.4},{k:'corbeau_chef',x:-2.2,y:-2.3,a:.4,s:1.1}]},
 k_cachots:{...NOIR,coul:'#a9b8e0',ciel:'#8a94b8',lampes:[[-2.28,1.9,2.2,2.0],[2.28,1.9,2.2,2.0],[4.0,.4,1.2,1.8]],
  portes:[{r:[-30,30,-30,-3.9],d:[0,-1],vers:'k_galerie',p:[6.55,4.6],a:[6.4,3.4],yaw:0}],
  gens:[{k:'lezard',x:-4.9,y:3.7,a:.2},{k:'macaque',x:-3.9,y:4.1,a:-.2},{k:'renard',x:4.2,y:3.8,a:.1},{k:'brebis',x:5.2,y:4.0,a:-.3},{k:'ferme',x:-1.9,y:1.6,a:.2},{k:'corbeau_hache',x:2.0,y:1.5,a:-.2},{k:'cornu',x:-4.6,y:-2.4,a:.3}]},
 f_gare:{...NUIT,lampes:[[-9.4,-2.6,2.4,2.0],[-3.1,-2.6,2.4,2.0],[3.1,-2.6,2.4,2.0],[9.4,-2.6,2.4,2.0],[0,1.2,1.6,2.6]],
  portes:[{r:[-30,30,-30,-5.6],d:[0,-1],vers:'f_rue',p:[0,14.2],a:[0,13.0],yaw:0},D_(9.75,'k_porte',[-10.9,-3.6],[-9.6,-3.8])],
  spectres:{l:[[-14,-4.6],[-7,-4.0],[0,-5.0],[7,-4.2],[14,-4.8]],fixes:[[-9.2,-2.75,,.1],[9.3,-2.85,,-.1],[-8.6,-5.2,,PI],[8.5,-5.3,,PI],[-10.4,.5,,PI],[-7.2,.6,,PI],[-6.5,.5,,PI-.3],[-1.4,.6,,PI],[.9,.55,,PI],[1.7,.5,,PI+.3],[5.4,.6,,PI],[7.4,.5,,PI],[11.6,.6,,PI]]}}};
// le jour, la ville est abandonnée : ni spectres ni flammes, les lampadaires dorment
for(const n of['fantomes','f_rue','f_quais','f_gare'])LIEUX[n+'_j']={...LIEUX[n],...JOUR,spectres:{...LIEUX[n].spectres,k:n}};
for(const n in LIEUX)LIEUX[n].portes=LIEUX[n].portes.filter(p=>p.vers=='<'||LIEUX[p.vers]);
// les soldats sont plus grands qu'Akio
for(const n in LIEUX)if(/^k_/.test(n))for(const g of LIEUX[n].gens||[])if(!/servante|potier|lezard|macaque|renard|brebis/.test(g.k))g.s=(g.s||1)*1.14;

// chez l'empereur, les gardes sont des hommes le jour ; la nuit, ils se changent en corbeaux. Moren et les prisonniers ne changent pas.
{const HO={corbeau_hache:['lancier','cornu','rempart','lancier'],corbeau_lame:['ecarlate','archer','ombre'],corbeau_chef:['ferme','generale']},CO={cornu:'hache',lancier:'hache',rempart:'hache',banniere:'hache',ferme:'hache',ecarlate:'lame',archer:'lame',ombre:'lame',generale:'chef'};
for(const n in LIEUX)if(/^k_/.test(n)){let i=0;for(const g of LIEUX[n].gens||[]){const c=HO[g.k];if(c){g.kn=g.k;g.k=c[i++%c.length]}else if(CO[g.k])g.kn='corbeau_'+CO[g.k]}}}
// l'eau de chaque lieu : f sens du courant (x, y), v vitesse, e écume, z niveau d'un étang sans repère, chutes [x, demi-largeur, y, épaisseur, bas, haut]
for(const[n,e]of Object.entries({riviere:{v:.62,e:.75},peche:{f:[1,-.04],v:.58,e:.75},cascade:{v:.70,e:.6,chutes:[[-.4,1.25,4.85,.75,-.36,7.10]]},foret:{v:.65,e:.8,chutes:[[-8.74,.75,-.50,.45,-.5,-.33],[-8.95,.75,3.45,.45,-.35,.20],[-10.25,.75,8.85,.45,.24,1.02]]},
 bois2:{v:.70,e:.8,chutes:[[.91,1.5,.25,.55,-3.0,-2.70],[1.39,1.5,4.25,.55,-2.75,-2.30],[.86,1.5,8.75,.55,-2.32,-1.85]]},b_canal:{v:.24,e:.18},maison_ext:{v:.34,e:.3},chemin:{v:.04},sanctuaire:{v:.05},a_etang:{v:.07,z:-.34},f_quais:{f:[1,0],v:.26,e:.15,z:-1.0},k_jardin:{v:.04,z:-.22}}))if(LIEUX[n]){LIEUX[n].eau=e;if(LIEUX[n+'_j'])LIEUX[n+'_j'].eau=e}
// ---------- un intérieur par maison : i_nom, porte au fond (x, y), habitants, lampes
{const D={
 poissonnerie:{o:[3.35,2.7],z:1.05,ex:1.02,lampes:[[-3,-.1,1.95,1.6],[-.2,-.1,1.95,1.6],[2.6,-.1,1.95,1.6]],gens:[{k:'marchande',x:-1.2,y:2.15,a:0},{k:'ancien',x:1.6,y:-.9,a:2.6},{k:'fermiere',m:'va',v:.8,l:[[2.9,.8],[2.3,-.6],[.2,-.3],[-2.6,-.3]]}]},
 pecheur:{o:[-2.2,3.4],z:1.28,feu:[-1.2,-.7,.2,.10],vapeurs:[[-1.2,-.7,.75,.22]],lampes:[[-1.2,1.2,2.1,1.6],[1.8,.8,2.1,1.6]],gens:[{k:'bucheron',x:1.0,y:-1.55,a:PI-.3},{k:'aieule',x:-2.15,y:-.7,a:PI/2,as:.42},{k:'gamin',x:.1,y:1.6,a:-.6}]},
 the:{o:[-2.95,2.9],z:1.12,feu:[.1,-.25,.2,.06],vapeurs:[[.1,-.25,.62,.18]],lampes:[[-2.3,-.3,1.7,1.5],[2.4,-.3,1.7,1.5]],gens:[{k:'servante',x:.1,y:.75,a:0,as:.42},{k:'ancien',x:-1.25,y:-.35,a:PI/2,as:.42},{k:'moissonneur',x:1.45,y:-.35,a:-PI/2,as:.42}]},
 herboriste:{o:[2.55,3.0],z:1.2,lampes:[[-2.4,-.6,1.9,1.5],[.3,-.6,1.9,1.5],[2.7,-.6,1.9,1.5]],gens:[{k:'aieule',x:-1.0,y:1.15,a:0},{k:'fermiere',x:1.7,y:-.55,a:-2.4},{k:'fillette',x:-1.9,y:-1.6,a:.8}]},
 grenouille:{o:[0,3.9],z:1.12,lampes:[[-1.7,1.7,1.8,1.5],[0,1.0,1.8,1.5],[1.7,1.7,1.8,1.5]],eau:{v:.05,z:-.14},gens:[{k:'grenouille',x:2.5,y:-.9,a:-.7},{k:'grenouille',x:-2.2,y:-1.7,a:.6,s:.85},{k:'lezard',x:-2.5,y:2.0,a:.5}]},
 loutre:{o:[.2,3.0],z:1.18,feu:[-.75,-.95,.2,.10],vapeurs:[[-.75,-.95,.75,.22]],lampes:[[-1.4,.8,1.7,1.5],[1.5,.3,1.7,1.5]],eau:{v:.06,z:.02},gens:[{k:'loutre',x:1.05,y:-.9,a:PI/2},{k:'martre',x:-1.75,y:-.85,a:PI/2,as:.38},{k:'loutre',x:-1.4,y:1.9,a:.2,s:.8}]},
 tanuki:{o:[-1.1,3.0],z:1.08,lampes:[[-2.3,-.4,1.7,1.7],[.6,-.7,1.7,1.7],[2.7,-.4,1.7,1.7]],gens:[{k:'tanuki',x:2.25,y:.15,a:-.2},{k:'sanglier',x:-.45,y:-.65,a:1.9,as:.12},{k:'tanuki',x:1.45,y:-1.6,a:-2.3,s:.9},{k:'pandaroux',m:'va',v:.8,l:[[-1.0,1.4],[-1.6,-.2],[-1.9,-1.6]]}]},
 ecureuil:{o:[-.9,3.07],z:1.2,lampes:[[-1.2,.5,2.1,1.5],[.9,-.8,1.5,1.5]],gens:[{k:'ecureuil',x:.9,y:-.45,a:-1.1},{k:'ecureuil',x:-1.35,y:-1.5,a:.7,s:.8}]},
 lapin:{o:[1.3,3.89],z:1.12,lampes:[[-1.3,.9,1.5,1.6],[1.2,.5,1.5,1.6],[-.1,-.5,1.5,1.4]],gens:[{k:'lapin',x:1.15,y:-1.75,a:-.5},{k:'souris',x:-1.55,y:.3,a:1.0},{k:'herisson',x:2.55,y:.55,a:-1.2}]},
 hibou:{o:[0,3.0],z:1.15,lampes:[[-1.6,.7,2.0,1.5],[1.6,.7,2.0,1.5],[0,.1,2.5,1.8]],gens:[{k:'hibou',x:-.1,y:-.02,a:0},{k:'cerf',x:1.35,y:-1.5,a:-2.4}]},
 kogen:{o:[1.25,3.37],z:1.18,feu:[.05,-.35,.24,.11],vapeurs:[[.05,-.35,.95,.22]],lampes:[[-1.35,.95,1.95,1.6],[1.55,.75,2.2,1.5],[.05,-.35,.6,1.6]],ermite:{x:-.95,y:.62,a:.25,soir:1}},
 auberge:{o:[0,3.6],z:1.0,ret:{p:[-7.7,6.6],a:[-7.7,5.7]},feu:[3.3,1.5,.6,.07],vapeurs:[[3.3,1.75,1.1,.28],[4.3,1.75,1.1,.28]],lampes:[[-3.7,-.4,2,1.6],[-1.9,-1,2.2,1.6],[0,.2,2.3,1.6],[3.8,-.4,2,1.6]],gens:[{k:'marchande',x:3.9,y:1.17,a:0},{k:'bucheron',x:-3.3,y:-.12,a:0,as:.24},{k:'ancien',x:-2.5,y:-1.68,a:PI,as:.24},{k:'porteur',x:.0,y:-.57,a:0,as:.24,f:'porteur_assis',pose:['hotte',-.62,-.28,.2]},{k:'moissonneur',x:.7,y:-2.13,a:PI,as:.24},{k:'fermiere',x:3.6,y:-.97,a:0,as:.24},{k:'servante',m:'va',v:.9,l:[[2.1,-.2],[-.9,.3],[-1.35,-1.4],[1.85,-1.5]]}]},
 echoppe:{o:[-2.35,3.3],z:1.2,ret:{p:[7.85,6.6],a:[7.85,5.7]},feu:[2.15,-.4,.3,.12],lampes:[[-2.2,.3,2,1.5],[.3,-.2,2,1.5]],gens:[{k:'potier',x:-.6,y:.35,a:0},{k:'fermiere',x:1.4,y:-.95,a:PI-.3},{k:'gamin',x:-1.9,y:-1.5,a:.7}]}};
for(const n in D){const d=D[n],[x,y]=d.o;LIEUX['i_'+n]={...IN,vapeurs:[],...d,zoom:d.z,om:8,poussiere:[-3.4,3.4,-2.6,2.4,.3,2.4],portes:[{r:[x-.55,x+.55,y-.35,9],d:[0,1],vers:'<'}]};delete LIEUX['i_'+n].o}
const V=(p,n)=>{const[x,y]=D[n].o;Object.assign(p,{vers:'i_'+n,p:[x,y-.42],a:[x,y-1.55],yaw:0});if(D[n].ret)p.ret={...D[n].ret,yaw:0}},F=(l,v)=>LIEUX[l].portes.filter(p=>p.vers==v);
[['b_canal','foyer',['poissonnerie','pecheur']],['b_temple','foyer',['the','herboriste']],['a_etang','terrier',['grenouille','loutre','tanuki']],['bourg','auberge',['auberge']],['bourg','echoppe',['echoppe']]].forEach(([l,v,N])=>F(l,v).forEach((p,i)=>N[i]&&V(p,N[i])));
LIEUX.sanctuaire.portes.push(M_(.33,.95,'i_kogen',.85));V(LIEUX.sanctuaire.portes.at(-1),'kogen');
{const P=F('animaux','terrier');V(P[0],'lapin');V(P[2],'ecureuil');V(P[3],'hibou')}}

// heures calculées
for(const v of 'arbre2_nuit arbre_nuit i_kogen_nuit k_cour_jour'.split(' ')){const i=v.lastIndexOf('_');if(LIEUX[v.slice(0,i)])LIEUX[v.slice(0,i)]['v_'+v.slice(i+1)]=1}

{const M=new Set([]);for(const n in LIEUX){if(M.has(n))continue;const P=[];for(let p of LIEUX[n].portes){let k=0;const v0=p.vers;while(p&&M.has(p.vers)&&k++<9){const q=LIEUX[p.vers].portes.find(q=>q.vers!='<'&&q.vers!=n&&q.d[0]==p.d[0]&&q.d[1]==p.d[1]);p=q&&q.vers!=n?{...p,vers:q.vers,p:q.p,a:q.a,yaw:q.yaw}:null}if(p&&!M.has(p.vers))P.push(p)}LIEUX[n].portes=P}for(const n of M)delete LIEUX[n]}
