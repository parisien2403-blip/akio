// La poussière d'étoiles : une traînée qui file au sol vers la prochaine étape, puis s'efface (l'idée de Germain dans Lueurs de Lutèce)
import * as T from 'three';
import {SON} from './sons.js';
// le chemin à pied, sur une grille, en gardant ses distances avec les murs ; on évite les autres sorties
export function trace(l,x0,y0,x1,y1,evite=[],q=.16){
  const B=l.bornes,nx=Math.ceil((B[1]-B[0])/q),ny=Math.ceil((B[3]-B[2])/q),N=nx*ny,X=i=>B[0]+(i+.5)*q,Y=j=>B[2]+(j+.5)*q,I=x=>Math.max(0,Math.min(nx-1,(x-B[0])/q|0)),J=y=>Math.max(0,Math.min(ny-1,(y-B[2])/q|0)),c=new Float32Array(N);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const d=l.dist(X(i),Y(j));if(d<.095)continue;let k=1+2.2*Math.max(0,.6-d)+(d<.2?5:0);for(const e of evite)if(Math.hypot(X(i)-e[0],Y(j)-e[1])<1.1)k+=30;c[j*nx+i]=k}
  let s=J(y0)*nx+I(x0);if(!c[s]){let m=9;for(let k=0;k<N;k++)if(c[k]){const d=Math.hypot(X(k%nx)-x0,Y(k/nx|0)-y0);if(d<m){m=d;s=k}}}
  const D=new Float64Array(N).fill(1e9),P=new Int32Array(N).fill(-1),H=[[0,s]];D[s]=0;let fin=s,md=1e9;
  const mt=i=>{while(i){const u=i-1>>1;if(H[u][0]<=H[i][0])break;[H[u],H[i]]=[H[i],H[u]];i=u}},ds=()=>{let i=0;for(;;){let m=i,a=2*i+1;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m==i)return;[H[m],H[i]]=[H[i],H[m]];i=m}};
  while(H.length){const[d,k]=H[0],z=H.pop();if(H.length){H[0]=z;ds()}if(d>D[k])continue;const i=k%nx,j=k/nx|0,e=Math.hypot(X(i)-x1,Y(j)-y1);if(e<md-1e-5){md=e;fin=k}if(e<q)break;
    for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const u=i+a,v=j+b;if(!a&&!b||u<0||v<0||u>=nx||v>=ny)continue;const w=v*nx+u;if(!c[w]||a&&b&&(!c[j*nx+u]||!c[v*nx+i]))continue;const n=d+Math.hypot(a,b)*c[w];if(n<D[w]-1e-5){D[w]=n;P[w]=k;H.push([n,w]);mt(H.length-1)}}}
  let L=[];for(let k=fin;k>=0;k=P[k])L.push([X(k%nx),Y(k/nx|0)]);L.reverse();for(let t=0;t<6;t++)L=L.map((p,i)=>i&&i<L.length-1?[(L[i-1][0]+2*p[0]+L[i+1][0])/4,(L[i-1][1]+2*p[1]+L[i+1][1])/4]:p);L.ok=md<1.6;L.reste=md;return L}
export function makeEtoile(d){const{me,sV,mat}=d,N=1500,E={};let g=null,m=null,libre=0,t1=0;
  const init=()=>{g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*3).fill(-999),3));g.setAttribute('gi',new T.BufferAttribute(new Float32Array(N*4),4));m=new T.Points(g,mat);m.frustumCulled=false};
  const seme=(x,y,z,t0,vie,taille,ty)=>{const p=g.attributes,i=libre;libre=(libre+1)%N;p.position.setXYZ(i,x,y,z);p.normal.setXYZ(i,t0,vie,taille);p.gi.setXYZW(i,Math.random(),Math.random(),ty,Math.random())};
  E.pts=()=>m;E.actif=t=>t<t1;
  E.file=(L,t)=>{if(!g)init();const V=6.2,MX=30,l=d.lieu();let s=0,f=0;const R=Math.random;for(let i=1;i<L.length&&s<MX;i++){const[a,b]=L[i-1],[c,e]=L[i],k=Math.hypot(c-a,e-b);s+=k;f+=k*32;const pa=1-Math.max(0,s-MX*.75)/(MX*.25)*.7;while(f>=1){f--;const u=R(),w=(R()+R()-1)*.30,x=a+(c-a)*u-(e-b)/(k||1)*w,y=b+(e-b)*u+(c-a)/(k||1)*w,et=R()<.34;seme(x,l.haut(x,y)+.05+R()*R()*.55,-y,t+s/V+R()*.20,(et?3.6:4.2)+R()*2.2,(et?.22+R()*.16:.065+R()*.06)*pa,et?1:0)}}
    if(s<MX&&L.ok){const[x,y]=L[L.length-1],z=l.haut(x,y);for(let i=0;i<70;i++){const a=i/70*Math.PI*7,r=.55*(1-i/100);seme(x+Math.cos(a)*r,z+.08+i*.024,-(y+Math.sin(a)*r),t+s/V+i*.018,1.7+R()*1.4,i%3?.07:.20,i%3?0:1)}}
    for(const k of['position','normal','gi'])g.attributes[k].needsUpdate=true;t1=t+s/V+9;SON.joue('etoile1',.34);if(m.parent!==sV)sV.add(m)};
  return E}
