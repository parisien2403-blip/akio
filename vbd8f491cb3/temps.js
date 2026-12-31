// Le temps qui passe : jour, fin d'après-midi, coucher de soleil, nuit, trente minutes chacun. La lumière des lieux suit l'heure.
export const DUREE=1800,PHASES=['Jour','Fin d’après-midi','Coucher de soleil','Nuit'];
const FONDU=150;// secondes de glissement d'une lumière à la suivante
// m : teinte, s : saturation, h : brume (couleur, force), l : lampes, a/b : haut et bas du ciel, c : force du ciel, e : étoiles
const P=(m,s,h,hk,l,a,b,c,e=0)=>[...m,s,...h,hk,l,...a,...b,c,e];
const CJ=[.20,.42,.72],CB=[.62,.74,.80],AA=[.26,.40,.62],AB=[.86,.66,.38],SA=[.22,.16,.34],SB=[1.0,.34,.12],NA=[.004,.009,.030],NB=[.018,.036,.085];
// une table par lumière d'origine de l'image
const T={
 foret:[P([1.12,1.12,1.10],1.04,[.5,.55,.5],0,0,CJ,CB,.25),P([1.22,1.0,.70],1.10,[.60,.42,.18],.24,.05,AA,AB,.45),P([1.06,.62,.44],1.12,[.62,.20,.09],.42,.45,SA,SB,.70),P([.205,.320,.600],.66,[.020,.042,.095],.55,1.25,NA,NB,.92,.6)],
 soleil:[P([1.40,1.46,1.52],1.0,[.6,.7,.8],.06,-.65,CJ,CB,.75),P([1.06,.94,.72],1.08,[.70,.48,.22],.12,.05,AA,AB,.70),P([.86,.50,.40],1.10,[.60,.20,.10],.30,.55,SA,SB,.85),P([.150,.225,.44],.60,[.014,.026,.066],.45,1.25,NA,NB,.97,1)],
 couchant:[P([1.75,2.15,2.35],.80,[.55,.68,.80],.20,-.55,CJ,CB,.90),P([1.60,1.55,1.30],.98,[.72,.50,.26],.22,-.15,AA,AB,.85),P([1.08,1.0,.96],1.05,[.55,.18,.10],.16,.15,SA,SB,.70),P([.36,.50,.92],.62,[.014,.024,.064],.50,.95,NA,NB,.97,1)],
 jour:[P([1,1,1],1,[.5,.6,.7],0,0,CJ,CB,0),P([1.10,.95,.70],1.06,[.70,.48,.22],.18,0,AA,AB,.55),P([.98,.56,.42],1.08,[.60,.20,.10],.38,0,SA,SB,.80),P([.14,.21,.42],.62,[.014,.028,.070],.50,1,NA,NB,.95,1)],
 dedans:[P([1.05,1.05,1.05],1,[0,0,0],0,0,CJ,CB,0),P([1.08,.98,.86],1.03,[0,0,0],0,.05,CJ,CB,0),P([1.0,.82,.70],1.04,[0,0,0],0,.15,CJ,CB,0),P([.50,.52,.70],.88,[0,0,0],0,.70,CJ,CB,0)],
 ombre:[P([1.10,1.10,1.10],1,[0,0,0],0,0,CJ,CB,0),P([1.08,1.02,.96],1,[0,0,0],0,0,CJ,CB,0),P([1.02,.94,.90],1,[0,0,0],0,0,CJ,CB,0),P([.88,.90,1.0],.96,[0,0,0],0,.15,CJ,CB,0)],
 fixe:[0,1,2,3].map(()=>P([1,1,1],1,[0,0,0],0,0,CJ,CB,0))};
T.magie=T.foret.map((q,i)=>{const r=[...q];if(i==3){r[0]=.30;r[1]=.44;r[2]=.70;r[3]=.85;r[7]=.35}return r});
T.mort=T.foret.map((q,i)=>{const r=[...q];if(i==3){r[0]=.22;r[1]=.30;r[2]=.50}return r});
const DE=n=>/^arbre/.test(n)?'jour':/_j$/.test(n)?'jour':/^(fantomes|f_|palais|abandon)/.test(n)?'fixe':/^k_(porte|statues|cour|jardin)$/.test(n)?'couchant':/^k_/.test(n)?'ombre':/^(maison_int|auberge|echoppe|foyer|terrier|temple|i_\w+)$/.test(n)?'dedans':/^(bourg|b_|chemin|maison_ext)/.test(n)?'soleil':/^magie/.test(n)?'magie':n=='mort2'?'magie':n=='mort1'?'mort':'foret';
export const temps={t:240,get phase(){return Math.floor(this.t/DUREE)%4},get nuit(){return this.phase==3},avance(dt){this.t=(this.t+dt)%(DUREE*4)},va(p,r=1){this.t=((p%4)+4)%4*DUREE+r},
 fondu(){const r=this.t%DUREE,p=this.phase,f=x=>x*x*(3-2*x)*.5,k=Math.max(0,(r-(DUREE-FONDU))/FONDU),q=Math.max(0,1-r/FONDU);return k>0?[p,(p+1)%4,f(k)]:[p,(p+3)%4,f(q)]},get vers(){return this.t%DUREE/DUREE},
 grade(n){const A=T[DE(n)],p=this.phase,r=this.t%DUREE,k=Math.max(0,(r-(DUREE-FONDU))/FONDU),u=k*k*(3-2*k)*.5,r0=Math.max(0,1-r/FONDU),v=r0*r0*(3-2*r0)*.5;
  return A[p].map((x,i)=>x+(A[(p+1)%4][i]-x)*u+(A[(p+3)%4][i]-x)*v)}};
