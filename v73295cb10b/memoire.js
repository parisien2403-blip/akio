// La mémoire des habitants : qui Akio a rencontré, où, ce qu'on s'est dit ; et l'album qui les rassemble
import {VIES,PROCHES,SALUT,GRANDS} from './vies.js';
import {NOMS,HOMMES,DIAL} from './dialogues.js';
import {NOM} from './plan.js';
const un=L=>L[Math.random()*L.length|0],nu=n=>(n||'').replace(/_j$/,'');
export function makeMemoire(d){
  // pour chacun : c morceaux d'histoire entendus, l dernier lieu, t dernière heure, n fois parlé, a vu sans Lin, f revu après la fin, r lieu de la rencontre
  const M={m:{}};let ici=new Set();const H=()=>d.hist(),apres=id=>{const h=H();return!!h&&h.apres(id)};
  const TOTAL=Object.keys(VIES).length+GRANDS.length,pret=(k,c)=>c<3&&!(c==2&&VIES[k].f&&!apres('8e'));
  M.entre=()=>{ici=new Set()};M.dispo=o=>!!o&&!o.jum&&!!VIES[o.k]&&!ici.has(o.k)&&(!M.m[o.k]||pret(o.k,M.m[o.k].c));M.nom=k=>M.m[k]&&VIES[k]?VIES[k].n:NOMS[k];
  M.nombre=()=>Object.keys(M.m).filter(k=>VIES[k]).length+GRANDS.filter(g=>apres(g[3][0][0])).length;
  // ce qu'il dit cette fois : il reconnaît Akio, se souvient, continue son histoire ; ensuite, il bavarde
  M.parle=o=>{const k=o.k,V=VIES[k],l=nu(d.lieu());
    if(o.jum&&PROCHES[k]){const[n,T]=PROCHES[k],i=o.vj=(o.vj??-1)+1;return{t:T[i%T.length],nom:n}}
    if(!V)return null;const neuf=!M.m[k],q=M.m[k]||={c:0,l,t:0,n:0,r:l},prem=!ici.has(k),seul=!!(H()&&H().absente()),S=SALUT[HOMMES.has(k)?'homme':'bete'],T=[],dt=Date.now()-q.t;ici.add(k);
    const c0=q.c;if(prem&&!neuf){const s=q.a&&!seul?un(S.lin):apres('8e')&&!q.f?un(S.fin):dt>72e6?un(S.longtemps):q.l!=l&&dt<12e5?un(S.ailleurs):'';if(s)T.push(s);if(!s&&q.c)T.push(V.r[q.c-1]);if(q.a&&!seul)q.a=0;if(apres('8e'))q.f=1}
    if(seul)q.a=1;
    if(prem&&pret(k,q.c))T.push(...V.h[q.c++]);
    else if(!T.length||prem&&T.length<2){const L=[...DIAL[k].filter(x=>!seul||!x.some(y=>/^L:/.test(y))),...V.p.map(x=>[x])];T.push(...L[q.n%L.length])}
    q.l=l;q.t=Date.now();q.n++;return{t:T,nom:V.n,fin:()=>{if(neuf)d.dit(`${V.n} rejoint la collection : ${M.nombre()} sur ${TOTAL}`);else if(c0<3&&q.c==3)d.dit(`Tu connais toute l’histoire de ${V.n}.`);d.sauver()}}};
  // ses pensées, à voix haute, quand on passe près de lui
  const pe=document.getElementById('pe');let tp=6,vu=null,tv=0,der='';
  M.maj=(dt,L,me,peut,ecran)=>{if(vu){tv-=dt;const D=Math.hypot(vu.x-me.x,vu.y-me.y);if(tv<=0||!peut||!L.includes(vu)||D>7){pe.classList.remove('on');vu=null;tp=8+Math.random()*9}else{const p=ecran(vu);pe.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-100%)`}return}
    if(!peut||(tp-=dt)>0)return;const C=L.filter(o=>VIES[o.k]&&!o.jum&&o.m!='riz'&&o.k!=der&&(o.n||0)==(me.n||0)).map(o=>[Math.hypot(o.x-me.x,o.y-me.y),o]).filter(q=>q[0]>1.5&&q[0]<5.5).sort((a,b)=>a[0]-b[0]);tp=2;
    for(const[,o]of C){const p=ecran(o);if(p[0]<110||p[0]>innerWidth-110||p[1]<120||p[1]>innerHeight-90)continue;vu=o;der=o.k;const P=VIES[o.k].p;o.ip=((o.ip??(Math.random()*P.length|0))+1)%P.length;pe.textContent=P[o.ip];tv=2.6+P[o.ip].length*.055;pe.style.transform=`translate(${p[0]}px,${p[1]}px) translate(-50%,-100%)`;pe.classList.add('on');break}};
  // ---------- l'album
  const ou=q=>NOM[q]||'Shenrai',port=(k,i)=>`<span class="po${i?' inc':''}"><img src="v_${k}.webp" alt="" loading="lazy" decoding="async"></span>`;
  const liste=()=>[...Object.keys(VIES).map(k=>{const q=M.m[k];return{k,vu:!!q,n:VIES[k].n,c:q?q.c:0,s:3}}),...GRANDS.map(g=>{const c=g[3].filter(x=>apres(x[0])).length;return{k:g[0],vu:c>0,n:g[1],c,s:g[3].length,g}})];
  M.onglet=()=>M.nombre();
  M.html=ch=>{const L=liste(),n=M.nombre();L.sort((a,b)=>b.vu-a.vu);return{ch:L.some(x=>x.k==ch)?ch:L[0].k,n,total:TOTAL,l:L.map(x=>`<li><button type="button" class="ca" data-v="${x.k}" aria-pressed="${x.k==ch}" aria-label="${x.vu?x.n:'Inconnu'}">${port(x.k,!x.vu)}<em>${x.vu?x.n.split(',')[0].replace(/^(La|Le) /,''):'?'}</em><u>${Array.from({length:x.s},(_,i)=>`<s class="${i<x.c?'ok':''}"></s>`).join('')}</u></button></li>`).join('')}};
  M.fiche=k=>{const x=liste().find(x=>x.k==k);if(!x)return'';if(!x.vu)return`<div class="fiv"><div class="tt">${port(k,1)}<div><h3>Inconnu</h3><small>Pas encore rencontré</small></div></div><p>${x.g?'L’histoire te mènera peut-être jusqu’à lui.':'Quelque part dans Shenrai, quelqu’un vit sa vie. Si tu le croises, parle-lui.'}</p></div>`;
    if(x.g)return`<div class="fiv"><div class="tt">${port(k)}<div><h3>${x.n}</h3><small>${x.g[2]}</small></div></div>${x.g[3].slice(0,x.c).map(q=>`<p>${q[1]}</p>`).join('')}${x.c<x.s?'<p class="sui">Son histoire continue…</p>':''}</div>`;
    const V=VIES[k],q=M.m[k];return`<div class="fiv"><div class="tt">${port(k)}<div><h3>${V.n}</h3><small>${V.m}</small></div></div><dl><div><dt>Son but</dt> <dd>${V.b}</dd></div><div><dt>Rencontre</dt> <dd>${ou(q.r)}</dd></div>${q.l!=q.r?`<div><dt>Dernière fois</dt> <dd>${ou(q.l)}</dd></div>`:''}</dl>${V.h.slice(0,q.c).map(h=>`<blockquote>${h.map(l=>/^A:/.test(l)?`<i>« ${l.slice(2).replace(/«\s?/g,'“').replace(/\s?»/g,'”')} »</i>`:l).join('<br>')}</blockquote>`).join('')}${q.c<3?`<p class="sui">${q.c==2&&!pret(k,2)?'La suite viendra plus tard, quand Shenrai aura changé.':'Son histoire continue. Reparle-lui quand tu le recroiseras.'}</p>`:''}</div>`};
  M.garde=()=>M.m;M.reprise=m=>{M.m={};for(const k in m||{})if(VIES[k]&&m[k]&&isFinite(m[k].c))M.m[k]=m[k];ici=new Set()};
  return M}
