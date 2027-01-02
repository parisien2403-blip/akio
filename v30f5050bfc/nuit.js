// La nuit dans Shenrai : les hommes ferment leurs volets, la garde de nuit de l'empereur tourne ; chez les animaux on dort, un ou deux veillent ; Kogen rentre dans sa cabane
import * as T from 'three';
import {modele} from './objets3d.js';
import {SON} from './sons.js';
import * as W from './world.js';
const {Geo,C,M4,V,patch}=W,PI=Math.PI,nu=n=>(n||'').replace(/_j$/,''),ang=a=>Math.atan2(Math.sin(a),Math.cos(a)),un=L=>L[Math.random()*L.length|0];
// une patrouille : le premier ouvre la route, la lanterne au poing ; l'autre suit dans ses pas
const pat=(...l)=>[{k:'corbeau_hache',pat:1,m:'va',v:.92,l,s:1.14,b:.25},{k:'corbeau_lame',pat:2,m:'suit',x:l[0][0],y:l[0][1],a:0,s:1.14,b:.7}];
const d=(k,x,y,a=PI/2,o)=>({k,x,y,a,dodo:1,b:(x*7.3%1+1)%1,...o});
const NUIT={
 chemin:[{k:'bucheron',m:'va',v:.8,l:[[-10.4,-4.6],[-6,-3.8],[-1.5,-3.0],[1.6,-3.2]]},...pat([10.6,-4.1],[7.9,-3.6],[7.3,-3.5],[3.4,-3.5],[1.0,-3.0],[-3,-3.2],[-7,-4.0])],
 b_canal:[{k:'ancien',x:11.9,y:-4.6,a:PI-.3},...pat([-12,-5.2],[-7.2,-3.8],[-3,-3.6],[0,-3.7],[3,-3.6],[7.2,-3.8],[12,-5.4])],
 bourg:[{k:'marchande',x:4.6,y:2.68,a:-.1},{k:'ancien',m:'va',v:.62,l:[[-4.6,4.3],[0,3.9],[4.4,4.4]]},...pat([-8.4,-3.6],[-4.6,-3.0],[-1,-4.4],[2.6,-4.4],[6.4,-4.4],[8.4,-4.2]),{k:'corbeau_lame',pat:3,x:-6.4,y:1.0,a:.35,s:1.14}],
 b_temple:[{k:'ancien',x:-1.0,y:8.8,a:PI-.4},...pat([-9.6,-4.0],[-5,-4.4],[0,-3.4],[5,-4.4],[9.6,-4.0])],
 maison_ext:[],bois1:[],bois2:[],foret:[],riviere:[{k:'ancien',x:-7.6,y:-1.9,a:.5}],
 i_poissonnerie:[{k:'marchande',x:-1.2,y:2.15,a:0}],i_pecheur:[{k:'aieule',x:-2.15,y:-.7,a:PI/2,as:.42}],i_the:[{k:'servante',x:.1,y:.75,a:0,as:.42}],i_herboriste:[{k:'aieule',x:-1.0,y:1.15,a:0}],i_echoppe:[{k:'potier',x:-.6,y:.35,a:0}],
 i_auberge:[{k:'marchande',x:3.9,y:1.17,a:0},{k:'bucheron',x:-3.3,y:-.12,a:0,as:.24},{k:'moissonneur',x:.7,y:-2.13,a:PI,as:.24}],temple:[],
 animaux:[{k:'faucon',x:4.9,y:2.45,n:1,a:-.2},{k:'hibou',m:'va',v:.7,l:[[-9.8,-3.8],[-5,-3.8],[-1,-3.4],[4,-3.6],[8.4,-3.4]]},d('koala',5.55,-1.75,PI/2,{s:.95}),d('pandaroux',1.1,-2.1,-PI/2-.15)],
 a_etang:[{k:'grenouille',x:-3.2,y:-.6,a:-PI/2},d('loutre',9.4,-2.3),d('tortue',-7.2,-2.9,PI/2-.2)],
 a_marche:[{k:'tanuki',m:'va',v:.8,l:[[-10.4,-4.2],[-5,-3.6],[0,-3.2],[5,-3.6],[10.4,-4.0]]},d('panda',.9,-.2,PI/2,{s:1.05}),d('cerf',-7.4,-2.2,PI/2+.15)],
 terrier:[d('koala',2.3,-1.5,PI/2,{s:.9}),d('loutre',-1.2,-2.0,-PI/2)],
 i_lapin:[d('lapin',2.3,-1.9),d('souris',-.35,-2.3),d('herisson',2.6,1.2,PI/2)],i_ecureuil:[d('ecureuil',1.9,-1.5)],i_hibou:[{k:'hibou',x:-.1,y:-.02,a:0},d('cerf',2.0,-1.75)],
 i_grenouille:[{k:'lezard',x:-2.5,y:2.0,a:.5},d('grenouille',2.4,-1.7)],i_loutre:null,i_tanuki:[{k:'tanuki',x:2.25,y:.15,a:-.2},d('sanglier',-.9,-1.9)]};
const HALTE=['Halte ! Le couvre-feu a sonné.','Qui va là ? … Des enfants. Rentrez chez vous.','Pas de promenade la nuit. Ordre de l’empereur.'],PAROLES=[['Le couvre-feu a sonné, petit. Les volets sont clos, et toi, tu es dehors.','A:Je rentrais, justement.','Alors rentre. Un loup rôde dans la région. La nuit, on ne pose pas de questions deux fois.'],['Ronde de nuit. Rien à signaler.','A:Jamais rien ?','Jamais. C’est ce qu’on répète au palais, tous les matins.']],CALME=[['Ronde de nuit. Mais c’est nous qui portons les lanternes, maintenant.','A:Vous ne cherchez plus personne ?','Si. Les vieux qui oublient leur chemin. On les ramène.']];
export const DORT=[['Zzz…','A:Il dort. On reviendra au matin.'],['Zzz… encore cinq minutes…','A:Chut. Laissons-le dormir.']];
// la cabane de Kogen, le soir
export const CHEZ=[['Entre, entre. La porte n’est jamais fermée. Il n’y a personne à qui la fermer.','A:On vous dérange ?','Le soir, je parle à la marmite. Elle écoute bien, mais elle ne répond pas. Assieds-toi.'],['Tu entends ? L’arbre craque. Il s’étire, lui aussi, avant de dormir.']];
export function makeNuit(o){
  const{scene}=o,S={},G=[];let mat=null,lan=null,zz=[],trace=[],li_=0,tb=0;
  const geos=[];const L1=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
  // la couchette : natte, oreiller, couette en carrés cousus, bombée sur le dormeur
  const couche=i=>{if(geos[i])return geos[i];const g=new Geo(),B=(w,h,p,c,x,y,z)=>g.add(new T.BoxGeometry(w,h,p),C(c),M4(x,y,z));B(1.90,.07,.84,'#cdbf8e',-.72,.035,0);for(const s of[-1,1])B(1.90,.074,.045,'#5b6b4c',-.72,.036,s*.40);{const q=new T.SphereGeometry(1,22,14);q.scale(.17,.075,.29);g.add(q,C('#efe6d2'),M4(-1.40,.12,0))}
    const A=[['#8e3a34','#b9574a','#d8b27a'],['#33527a','#4c729c','#cfc3a2'],['#3d6146','#5d8660','#d2c48e']][i],nx=34,nz=26,P=[],N=[],K=[],I=[],col=new T.Color(),H=(u,v)=>{const s=Math.sin(PI*v),b=Math.pow(Math.max(0,s),.55),e=Math.min(1,u*9)*Math.min(1,(1-u)*12+.55);return .085+.37*b*(.80+.20*Math.sin(u*2.6+.5))*e+.012*Math.abs(Math.sin(u*PI*6))*Math.abs(Math.sin(v*PI*5))};
    for(let a=0;a<=nx;a++)for(let b=0;b<=nz;b++){const u=a/nx,v=b/nz,x=.10-1.20*u,z=(v-.5)*(.86+.03*Math.sin(u*14));P.push(x,H(u,v),z);const e=.01,dx=(H(Math.min(1,u+e),v)-H(Math.max(0,u-e),v))/(-1.2*2*e),dz=(H(u,Math.min(1,v+e))-H(u,Math.max(0,v-e)))/(.86*2*e);const n=V(-dx,1,-dz).normalize();N.push(n.x,n.y,n.z);const bord=u>.90||v<.05||v>.95||u<.03;col.set(bord?A[2]:A[(Math.floor(u*6)+Math.floor(v*5))%2]);K.push(col.r,col.g,col.b)}
    for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const q=a*(nz+1)+b;I.push(q,q+nz+1,q+1,q+1,q+nz+1,q+nz+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));q.setAttribute('color',new T.Float32BufferAttribute(K,3));q.setIndex(I);g.add(q,C('#ffffff'));return geos[i]=g.build()};
  // la lanterne de la ronde
  const lanterne=()=>{const g=new T.Group(),p=[[.035,-.115],[.082,-.085],[.102,0],[.082,.085],[.035,.115]].map(q=>new T.Vector2(...q)),c=new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p).getPoints(18),22),patch(new T.MeshBasicMaterial({color:new T.Color(1.15,.56,.17)}),{key:'lanR',color:'diffuseColor.rgb*=.80+.20*abs(sin((vW.y)*95.));',tail:'gl_FragColor.a=0.;'})),f=new Geo();f.add(new T.CylinderGeometry(.040,.040,.022,14),C('#2a1a12'),M4(0,.122,0));f.add(new T.CylinderGeometry(.040,.040,.022,14),C('#2a1a12'),M4(0,-.122,0));f.add(new T.CylinderGeometry(.004,.004,.16,6),C('#2a1a12'),M4(0,.20,0));const h=new T.Mesh(f.build(),mat);for(const m of[c,h]){m.frustumCulled=false;g.add(m)}g.visible=false;scene.add(g);return g};
  const hist=()=>o.hist();
  S.force=()=>{const h=hist();return!!(h&&h.contraint&&h.contraint())};const paix=()=>{const h=hist();return!!(h&&(h.fini||h.apres('8e')))};
  // l'histoire garde son monde à l'endroit où elle se joue
  S.active=n=>{n=nu(n);const h=hist();return o.nuit()&&NUIT[n]!==undefined&&NUIT[n]!==null&&!(h&&h.plein&&h.plein(n))};
  S.liste=l=>{if(!S.active(l.n))return l.gens;const L=NUIT[nu(l.n)];return S.force()?L.filter(g=>!g.pat):L};
  S.dort=(n,x,y,r=1.5)=>S.active(n)&&!NUIT[nu(n)].some(g=>!g.dodo&&!g.pat&&Math.hypot((g.x??g.l[0][0])-x,(g.y??g.l[0][1])-y)<(/^i_/.test(n)?2.8:r));
  // Kogen : dehors le jour, chez lui dès que le soleil se couche, sauf quand sa leçon se donne sous les étoiles
  S.chezLui=()=>{const h=hist(),e=h&&h.actif()?h.e:'';return o.soir()&&!/^(4[a-i]|8[fg])/.test(e)};
  S.signe=n=>{n=nu(n);return n=='sanctuaire'||n=='i_kogen'?'k'+S.chezLui():n in NUIT?'n'+S.active(n)+S.force():''};
  const vide=()=>{for(const g of G){scene.remove(g.m)}G.length=0;trace=[];S.lum=null;li_=0;if(lan)lan.visible=false;for(const e of zz)e.classList.remove('on')};S.entre=vide;
  // ceux de la ronde qui peuvent encore se battre
  S.ronde=()=>o.GE().filter(g=>g.pat&&!g.parti);
  S.dit=g=>{const L=paix()?CALME:PAROLES;return L[(g.vu||0)%L.length]};
  S.maj=(dt,GE,me,zz_)=>{const l=o.ici(),t=W.U.time.value;if(!mat){const m=modele('baton');if(m)mat=m.material}
    // les couchettes
    for(const g of GE)if(g.dodo&&mat&&!G.some(q=>q.g===g)){g.fu=(o.PE()?.M[g.k]?.cou||1.19)/1.19*g.s;const m=new T.Mesh(couche((g.b*97|0)%3),mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.scale.setScalar(.98*g.fu);m.position.set(g.x,l.haut(g.x,g.y,g.n||0),-g.y);m.rotation.y=g.a-PI/2;scene.add(m);G.push({g,m})}
    for(const q of G){const v=q.g.m!='acc';q.m.scale.y=q.g.fu*(v?1+.035*Math.sin(t*1.5+q.g.b*20):.42)}
    // la ronde
    const A=GE.find(g=>g.pat==1),B=GE.find(g=>g.pat==2);if(A&&A.m=='va'){if(!A.mis){A.mis=1;let m=-1;A.l.forEach((p,i)=>{const D=Math.hypot(p[0]-me.x,p[1]-me.y);if(D>m){m=D;A.i=i;A.x=p[0];A.y=p[1]}});A.sg=A.i==A.l.length-1?-1:1}if(B&&!B.mis){B.mis=1;B.x=A.x;B.y=A.y}const q=trace[trace.length-1];if(!q||Math.hypot(q[0]-A.x,q[1]-A.y)>.06)trace.push([A.x,A.y]);if(B&&B.m=='suit'){let s=0,c=trace[0],p=[A.x,A.y];for(let i=trace.length-1;i>=0;i--){s+=Math.hypot(trace[i][0]-p[0],trace[i][1]-p[1]);p=trace[i];if(s>1.05){c=trace[i];trace.splice(0,Math.max(0,i-2));break}}const dx=c[0]-B.x,dy=c[1]-B.y,D=Math.hypot(dx,dy),at=Math.hypot(me.x-B.x,me.y-B.y)<.7&&dx*(me.x-B.x)+dy*(me.y-B.y)>0,v=s<1.0||at?0:Math.min(1.5,D*2.6);B.w=(B.w||0)+(v-(B.w||0))*Math.min(1,dt*6);if(D>.03){B.x+=dx/D*Math.min(D,B.w*dt);B.y+=dy/D*Math.min(D,B.w*dt)}const w=B.w>.12?Math.atan2(dx,-dy):A.a;B.a=ang(B.a+ang(w-B.a)*Math.min(1,dt*5));B.a0=B.a;B.ph+=dt*B.w*5.2/B.s;B.mv=Math.min(1,B.w/.8)}}
    // un enfant dehors après le couvre-feu : on l'arrête d'un mot
    tb-=dt;if(!o.loup()&&!paix()&&o.libre()&&tb<=0)for(const g of GE)if(g.pat&&g.pat!=2&&!g.hal){const D=Math.hypot(me.x-g.x,me.y-g.y),w=Math.abs(ang(Math.atan2(me.x-g.x,-(me.y-g.y))-g.a));if(D<3.1&&w<1.1){g.hal=1;g.pa=3.2;tb=2;o.bulle(g,un(HALTE),2.8);SON.joue('corbeau'+(1+(Math.random()*5|0)),.16);break}}
    for(const g of GE)if(g.pat&&g.pa>0&&g.hal){const w=Math.atan2(me.x-g.x,-(me.y-g.y));g.a=ang(g.a+ang(w-g.a)*Math.min(1,dt*5))}
    const A0=A;{const A=A0||o.mene();if(A&&!lan&&mat)lan=lanterne();if(lan){const v=!!A;lan.visible=v;S.lum=null;if(v){const c=Math.cos(A.a),s=Math.sin(A.a),f=.36*A.s,r=.40*A.s;const x=A.x+s*f+c*r,y=A.y-c*f+s*r;lan.position.set(x,l.haut(A.x,A.y)+.66*A.s+Math.abs(Math.cos(A.ph))*.024*A.mv,-y);lan.rotation.set(.10*Math.sin(A.ph)*A.mv,-A.a,.05*Math.sin(t*1.7));S.lum=lan.position;if(!l.li){W.FU.uL.value[4].set(x,lan.position.y+.1,-y,2.2);W.FU.uLi.value=.55;li_=1}}else if(li_){li_=0;if(!l.li)W.FU.uLi.value=0}}}
    // les « zzz »
    while(zz.length<3){const e=document.createElement('div');e.className='zz';e.setAttribute('aria-hidden','true');e.innerHTML='<i>z</i><i>z</i><i>z</i>';document.body.append(e);zz.push(e)}
    const D=zz_?GE.filter(g=>g.dodo&&g.m!='acc'&&(g.n||0)==(me.n||0)).map(g=>[Math.hypot(g.x-me.x,g.y-me.y),g]).filter(q=>q[0]<9).sort((a,b)=>a[0]-b[0]):[];
    zz.forEach((e,i)=>{const q=D[i];e.classList.toggle('on',!!q);if(!q)return;const g=q[1],p=o.ecran({x:g.x-Math.sin(g.a)*1.35*(g.fu||g.s),y:g.y+Math.cos(g.a)*1.35*(g.fu||g.s),n:g.n,s:.42});e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`})};
  S.G=G;return S}
