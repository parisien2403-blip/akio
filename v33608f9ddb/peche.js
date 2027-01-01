// La pêche : perche de bambou, bouchon sur l'eau, la touche, et le poisson qui sort
import * as T from 'three';
import * as W from './world.js';
import {modele} from './objets3d.js';
import {SON} from './sons.js';
const {Geo,C,M4,U,V}=W,al=(a,b)=>a+Math.random()*(b-a),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// où l'on pêche : place des pieds, sens du regard, point où tombe le bouchon, hauteur de l'eau
export const COINS={peche:[{x:3.02,y:2.11,vx:.507,vy:-.862,l:1.45,eau:-.50}]};
const PRISES=[['poisson',52,'Un beau poisson de rivière !'],['carpe',14,'Une carpe rouge, énorme !'],['anguille',12,'Une anguille ! Elle glisse entre les doigts.'],['crevettes',10,'Des crevettes accrochées à la ligne !'],['sandales',5,'Une paire de sandales… Quelqu’un doit marcher pieds nus.']];
export function makePeche({scene,me,hero,lieu,bout,aide,sauver,occupe}){
  const S={on:false};let g=null,ph='',t=0,att=0,coin=null,prise=null,relache=0,pris=null,bx=0,by=0,trem=0,sorti=0;const A=V(),B=V(),P=V(),Q=V(),bo=V(),v1=V();
  const mat=()=>modele('baton').material;
  function outils(){g=new T.Group();g.visible=false;scene.add(g);const G=new Geo(),L=2.5;for(let k=0;k<9;k++){const a=k/9*L,b=(k+1)/9*L,r=.0165-.0125*k/9;const c=new T.CylinderGeometry(r-.0014,r,b-a,10);G.add(c,C(k%2?'#b99a52':'#c6a85e'),M4(0,(a+b)/2,0));G.add(new T.TorusGeometry(r,.0022,5,12),C('#7d6330'),M4(0,b,0,Math.PI/2))}G.add(new T.CylinderGeometry(.0195,.0195,.30,10),C('#6b2a1c'),M4(0,.15,0));
    g.per=new T.Mesh(G.build(),mat());const F=new Geo();F.add(new T.SphereGeometry(.050,16,12,0,6.284,0,Math.PI/2),C('#c8301e'));F.add(new T.SphereGeometry(.050,16,12,0,6.284,Math.PI/2,Math.PI/2),C('#f2ead8'));F.add(new T.CylinderGeometry(.007,.010,.11,8),C('#4a2c18'),M4(0,.075,0));g.bou=new T.Mesh(F.build(),mat());
    const n=22,lg=new T.CylinderGeometry(1,1,1,5,n,true);const cc=new Float32Array(lg.attributes.position.count*3).fill(.82);lg.setAttribute('color',new T.BufferAttribute(cc,3));lg.setAttribute('aw',new T.BufferAttribute(new Float32Array(cc.length/3),1));g.fil=new T.Mesh(lg,mat());g.fil.n=n;
    const rm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:{t:U.time,f:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t,f;void main(){float d=length(u),a=0.;for(int i=0;i<3;i++){float k=fract(t*.42+float(i)/3.);a+=smoothstep(.035,.0,abs(d-k*.95))*(1.-k)*(1.-k);}gl_FragColor=vec4(.75,.88,.92,a*.55*f);}'});
    g.ond=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),rm);g.pois={};for(const m of[g.per,g.bou,g.fil,g.ond]){m.frustumCulled=false;g.add(m)}g.per.castShadow=g.bou.castShadow=true}
  S.pres=()=>{if(S.on)return{x:me.x+coin.vx*.3,y:me.y+coin.vy*.3,lib:ph=='mord'?'Tirer !':ph=='bilan'?'Relancer':'Remonter',geste:S.agit,fort:ph=='mord'};if(occupe()||(me.n||0))return null;for(const c of COINS[lieu()]||[])if(Math.hypot(me.x-c.x,me.y-c.y)<.75)return{x:me.x+c.vx*.3,y:me.y+c.vy*.3,lib:'Pêcher',geste:()=>S.lance(c)};return null};
  S.lance=c=>{if(!g)outils();coin=c;S.on=true;S.debut=U.time.value;ph='lance';t=0;relache=0;prise=null;Object.assign(me,{vx:0,vy:0,v:0});const l=c.l*al(.85,1.1),a=al(-.16,.16);bx=c.x+(c.vx*Math.cos(a)-c.vy*Math.sin(a))*l;by=c.y+(c.vy*Math.cos(a)+c.vx*Math.sin(a))*l;g.visible=true;S.plouf=0};
  S.fin=()=>{S.on=false;ph='';if(g)g.visible=false;if(pris)pris.visible=false};
  S.agit=()=>{if(ph=='mord'){let n=0,k=Math.random()*PRISES.reduce((a,p)=>a+p[1],0);for(;n<PRISES.length-1&&(k-=PRISES[n][1])>0;)n++;prise=S.force?PRISES.find(q=>q[0]==S.force):PRISES[n];ph='sort';t=0;SON.joue('plouf'+(1+Math.random()*3|0),.42);navigator.vibrate?.(60)}else if(ph=='attend'){ph='vide';t=0;SON.joue('plouf1',.16);aide('Trop tôt. Attends que le bouchon plonge.')}else if(ph=='bilan'){S.lance(coin)}};
  // le doigt qui pousse vraiment range la perche
  S.maj=(dt,i)=>{if(!S.on)return;t+=dt;if(i.l>.45&&ph!='sort'){relache+=dt;if(relache>.22){S.fin();return}}else relache=0;
    const yaw=Math.atan2(coin.vx,-coin.vy);me.yaw+=Math.atan2(Math.sin(yaw-me.yaw),Math.cos(yaw-me.yaw))*Math.min(1,dt*7);me.x+=(coin.x-me.x)*Math.min(1,dt*5);me.y+=(coin.y-me.y)*Math.min(1,dt*5);
    if(ph=='lance'&&t>1.05&&!S.plouf){S.plouf=1;SON.joue('plouf2',.20)}
    if(ph=='lance'&&t>1.5){ph='attend';t=0;att=al(3,8.5);trem=al(1,2.4)}
    else if(ph=='attend'&&t>att){ph='mord';t=0;SON.joue('plouf3',.34);navigator.vibrate?.([40,50,40])}
    else if(ph=='mord'&&t>1.35){ph='vide';t=0;aide('Il a filé avec l’appât.')}
    else if(ph=='vide'&&t>1.4)S.lance(coin);
    else if(ph=='sort'&&t>1.15){const k=prise[0],plein=(bout.sac[k]||0)>=9;if(!plein)bout.prend(k);aide(plein?'Le panier est plein. Akio le relâche.':prise[2]);ph='bilan';t=0;sauver()}};
  // après l'animation d'Akio : les bras, la perche, le fil
  S.pose=()=>{if(!S.on)return;const b=hero.B,k1=ph=='lance'?ss(0,.42,t)*(1-ss(.55,.86,t)):0,tir=ph=='sort'?ss(0,.25,t):ph=='mord'?.18*Math.sin(t*30):0,rep=ph=='bilan'?1:0,hf=Math.sin(U.time.value*1.3)*.02,x=-.95-1.05*k1-.42*tir+hf+.25*rep;
    b.uaL.rotation.set(x,.10,-.42);b.faL.rotation.set(-.62-.25*k1,0,.10);b.uaR.rotation.set(x+.16,-.10,.46);b.faR.rotation.set(-.78-.25*k1,0,-.10);b.spine&&(b.spine.rotation.x=-.05-.10*tir-.06*k1);hero.root.updateMatrixWorld(true);b.haL.getWorldPosition(A);b.haR.getWorldPosition(B);
    const el=.42+1.35*k1+.55*tir+(ph=='mord'?-.10:0)+.02*hf+.5*rep,d=P.set(coin.vx*Math.cos(el),Math.sin(el),-coin.vy*Math.cos(el));A.add(B).multiplyScalar(.5);g.per.position.copy(A).addScaledVector(d,-.24);g.per.quaternion.setFromUnitVectors(v1.set(0,1,0),d);Q.copy(g.per.position).addScaledVector(d,2.5);
    const te=U.time.value;if(ph=='lance'){const q=ss(.52,1.05,t);bo.set(bx,coin.eau,-by);v1.copy(Q);v1.y-=.55;bo.lerpVectors(v1,bo,q);bo.y+=Math.sin(q*Math.PI)*.75}else if(ph=='sort'||ph=='bilan'){v1.set(bx,coin.eau,-by);const q=ph=='bilan'?1:ss(.02,.80,t);bo.copy(Q);bo.y-=.75;bo.x+=.10*Math.sin(te*3);bo.lerpVectors(v1,bo,q);bo.y+=Math.sin(q*Math.PI)*.7}
    else{const n=ph=='attend'&&t>trem&&t<trem+.35;bo.set(bx+.012*Math.sin(te*1.1),coin.eau+.014*Math.sin(te*2.1)-(ph=='mord'?.075+.03*Math.sin(t*17):0)-(n?.028*Math.abs(Math.sin((t-trem)*26)):0),-by);if(ph=='attend'&&t>trem+1.6)trem=t+al(.4,1.8)}
    g.bou.position.copy(bo);g.bou.rotation.set(.18*Math.sin(te*1.7),0,.20*Math.cos(te*1.4));
    const eau=(ph=='attend'||ph=='mord'||ph=='vide'||ph=='lance'&&t>1.05);g.ond.visible=eau||ph=='sort'&&t<.9;g.ond.position.set(bx,coin.eau+.025,-by);g.ond.scale.setScalar(ph=='mord'||ph=='sort'?1.9:1.05);g.ond.material.uniforms.f.value=ph=='mord'||ph=='sort'?1.7:.8;
    // fil : une chaînette molle, tendue quand ça tire
    {const p=g.fil.geometry.attributes.position,n=g.fil.n,mou=ph=='mord'||ph=='sort'?.02:ph=='bilan'?0:.26,cam=W.U.cam?W.U.cam.value:v1;const r=.0062;for(let j=0;j<=n;j++){const s=j/n,x=Q.x+(bo.x-Q.x)*s,y=Q.y+(bo.y+.10-Q.y)*s-mou*4*s*(1-s)*.5,z=Q.z+(bo.z-Q.z)*s;for(let i=0;i<=5;i++){const a=i/5*6.283,o=j*6+i;p.setXYZ(o,x+Math.cos(a)*r,y,z+Math.sin(a)*r)}}p.needsUpdate=true}
    if(ph=='sort'||ph=='bilan'){const k=prise[0];if(!g.pois[k]){g.pois[k]=modele(k);g.pois[k].castShadow=true;g.pois[k].frustumCulled=false;g.add(g.pois[k])}pris=g.pois[k];pris.visible=ph=='sort'||t<.9;pris.position.copy(bo);pris.position.y-=.03;pris.scale.setScalar(1.35*(ph=='sort'?1:1-ss(.55,.9,t)));pris.rotation.set(0,te*3,.5*Math.sin(te*(ph=='sort'?16:9)));if(ph=='bilan'){v1.copy(A);pris.position.lerp(v1,ss(.25,.9,t))}}else if(pris)pris.visible=false};
  return S}
