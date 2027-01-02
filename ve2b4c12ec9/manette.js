// La manette : marcher, agir, et parcourir tous les menus sans toucher l'écran
const $=i=>document.getElementById(i);
const LET={x:['A','B','X','Y','LB','RB','LT','RT','Vue','Menu','L3','R3'],p:['✕','○','□','△','L1','R1','L2','R2','Partage','Options','L3','R3'],n:['B','A','Y','X','L','R','ZL','ZR','−','+','L3','R3']};
// le bouton qui va avec chaque commande à l'écran
const TOUCHE={cA:0,cE:1,cG:2,fl:1,vo:4,pa:0,ma:0,sac:2,w:3,et:4,pl:5,jn:8,oc:10,os:11,cp:1,sx:1,rx:1,bx:1};
export function makeManette(d){const M={menu:false};let pv=[],actif=false,genre='',cible=null,cle='',rep=0,sens='',t0=0,gauche=0,im=0;
  const pad=()=>{let b=null;for(const g of(navigator.getGamepads&&navigator.getGamepads())||[])if(g&&g.connected&&g.buttons.length>3&&(!b||g.timestamp>b.timestamp))b=g;return b};
  const marque=g=>{const k=/054c|dualsense|dualshock|playstation|sony/i.test(g.id)?'p':/057e|nintendo|joy-con|pro controller/i.test(g.id)?'n':'x';if(k==genre)return;genre=k;for(const i in TOUCHE){const e=$(i);e&&(e.dataset.manette=LET[k][TOUCHE[i]])}for(const i of['so','bg']){$(i).dataset.g1=LET[k][4];$(i).dataset.g2=LET[k][5]}};
  const allume=v=>{if(v==actif)return;actif=v;document.body.classList.toggle('man',v);if(!v)vise(null)};
  for(const e of['pointerdown','keydown'])addEventListener(e,x=>{if(x.isTrusted&&(e=='keydown'||x.pointerType!=''))allume(false)},true);
  const on=i=>{const e=$(i);return e&&e.classList.contains('on')?e:null},jeu=()=>document.body.classList.contains('go');
  // le panneau ouvert le plus haut
  const panneau=()=>on('sv')||on('o')||on('cr')||on('cd')||on('sg')||on('bo')||on('dc')||on('rb')||(!jeu()&&!$('in')?$('menu'):null);
  const vu=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;const c=getComputedStyle(e);return c.visibility=='hidden'||c.display=='none'||c.pointerEvents=='none'&&e.tagName!='INPUT'?null:r};
  const liste=p=>[...p.querySelectorAll('button,select,input')].filter(e=>!e.disabled&&e.getAttribute('aria-disabled')!='true'&&e.getAttribute('role')!='tab'&&!/^(sx|cp)$/.test(e.id)&&e.dataset.a!='ferme'&&!e.dataset.z&&!(e.parentNode.id=='bg')&&vu(e));
  const signe=e=>e?(e.id||'')+JSON.stringify({...e.dataset,manette:0}):'';
  const vise=(e,doux)=>{if(cible&&cible!==e)cible.classList.remove('mf');cible=e;cle=signe(e);if(!e)return;e.classList.add('mf');e.focus({preventScroll:true});e.scrollIntoView({block:'nearest',inline:'nearest',behavior:doux?'smooth':'auto'})};
  const premier=(p,L)=>p.id=='menu'?L.find(e=>e.classList.contains('on'))||L[0]:p.id=='sg'?L.find(e=>e.getAttribute('aria-pressed')=='true')||L[0]:p.id=='sv'?L.find(e=>e.dataset.a=='non')||L.find(e=>e.dataset.a=='va')||L[0]:L[0];
  let pan=null,pos=null;
  // un menu se redessine souvent : on retrouve le même bouton, ou le plus proche
  const suis=p=>{const L=liste(p);if(pan!==p){pan=p;cible&&cible.classList.remove('mf');cible=null;cle=''}
    if(cible&&cible.isConnected&&L.includes(cible)){const r=cible.getBoundingClientRect();pos=[r.left+r.width/2,r.top+r.height/2];if(!cible.classList.contains('mf'))cible.classList.add('mf');return L}
    let e=cle&&L.find(x=>signe(x)==cle);if(!e&&p.id=='sv')e=L.find(x=>x.dataset.a=='non');if(!e&&cle&&pos){let m=1e9;for(const x of L){const r=x.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-pos[0],r.top+r.height/2-pos[1]);if(q<m){m=q;e=x}}}
    e=e||premier(p,L);if(e)vise(e);else{cible=null;cle=''}return L};
  const bouge=(p,L,s)=>{if(!cible)return;
    if(cible.type=='range'&&/[gd]/.test(s)){cible.value=+cible.value+(s=='d'?5:-5);cible.dispatchEvent(new Event('input',{bubbles:true}));gauche=cible;return}
    if(cible.tagName=='SELECT'&&/[gd]/.test(s))return change(s=='d'?1:-1);
    const r=cible.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;let b=null,m=1e9;for(const e of L){if(e===cible)continue;const q=e.getBoundingClientRect(),u=q.left+q.width/2-x,v=q.top+q.height/2-y,h=/[gd]/.test(s),a=h?(s=='d'?u:-u):(s=='b'?v:-v);if(a<6)continue;
      const ec=h?Math.max(0,Math.max(q.top-r.bottom,r.top-q.bottom)+6)*3+Math.abs(v)*.5:Math.max(0,Math.max(q.left-r.right,r.left-q.right)+6)*.6+Math.abs(u)*.35,n=a+ec;if(h&&Math.abs(v)>a*2.2&&ec>60)continue;if(n<m){m=n;b=e}}
    if(!b&&p.id=='menu'&&/[hb]/.test(s))b=L[s=='b'?0:L.length-1];if(!b)return;vise(b,1);d.son();if(b.classList.contains('ca')&&b.dataset.k){b.click();suis(p)}};
  const change=n=>{const k=cible.options.length;cible.selectedIndex=(cible.selectedIndex+n+k)%k;cible.dispatchEvent(new Event('input',{bubbles:true}));d.son()};
  const onglet=(p,n)=>{const T=[...p.querySelectorAll(p.id=='bo'?'#bg button':'[role=tab]')].filter(vu);if(T.length<2)return;let i=p.id=='bo'?(d.bout().vend?1:0):T.findIndex(e=>e.getAttribute('aria-selected')=='true');T[(i+n+T.length)%T.length].click();cle='';cible=null;d.son()};
  const valide=p=>{if(!cible)return;if(cible.tagName=='SELECT')return change(1);if(cible.type=='range')return;if(cible.classList.contains('ca')){const e=[...document.querySelectorAll('#sd button')].find(vu);if(e)vise(e);return}cible.click()};
  const retour=p=>{if(p.id=='sg'&&cible&&cible.closest('#sd')){const e=p.querySelector('.ca[aria-pressed=true]');if(e)return vise(e)}
    if(p.id=='sv'){const n=p.querySelector('[data-a=non]');return(n||p.querySelector('[data-a=ferme]')).click()}if(p.id=='o')return $('ofin').click();if(p.id=='cr')return $('cfin').click();if(p.id=='cd')return p.querySelector('button')?.click();if(p.id=='dc')return $('non').click();if(p.id=='rb')return $('rx').click();if(p.id!='menu')d.bout().ferme()};
  const touche=(t,c='Enter')=>document.body.dispatchEvent(new KeyboardEvent(t,{key:c=='Enter'?'Enter':c,code:c,bubbles:true,cancelable:true}));
  const presse=i=>{const e=$(i);if(e&&vu(e)&&getComputedStyle(e).opacity>.3)e.click()};
  const defile=(p,v)=>{let e=[...p.querySelectorAll('#sl,#bl,ul,section')].find(x=>x.scrollHeight>x.clientHeight+4&&/auto|scroll/.test(getComputedStyle(x).overflowY));if(e)e.scrollTop+=v};
  const tour=t=>{requestAnimationFrame(tour);const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;const g=pad();if(!g||document.hidden){M.menu=false;if(!g&&actif)allume(false);return}
    const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5)},A=i=>{const v=g.axes[i]||0;return Math.abs(v)>.22?v:0},N=[];for(let i=0;i<16;i++)N[i]=B(i);const neuf=i=>N[i]&&!pv[i],lache=i=>!N[i]&&pv[i];
    if(N.some(Boolean)||A(0)||A(1)||A(2)||A(3)){marque(g);allume(true)}
    if(actif)fais(g,N,neuf,lache,A,t,dt);pv=N};
  function fais(g,N,neuf,lache,A,t,dt){const film=on('cv'),p=film?null:panneau();M.menu=!!p&&p.id!='rb';
    if(lache(0)&&M.bas){M.bas=0;touche('keyup')}
    if(film){if(neuf(1)||neuf(9))$('cp').click();return}
    if(!jeu()&&$('in')){if(neuf(0)||neuf(1)||neuf(9))touche('keydown');return}
    if(!p){if(pan){pan=null;vise(null)}if(!jeu())return;
      const c=d.combat&&d.combat();if(c&&c.on&&!on('di')){if(neuf(0))c.attaque();if(neuf(1))c.esquive();if(neuf(2))c.garde(1);if(lache(2))c.garde(0);if(neuf(3))presse('w');if(neuf(4))c.voilons();if(neuf(9))d.bout().voirSac('r');return}
      if(c&&neuf(1)&&d.loup()&&!document.body.classList.contains('assis')&&!on('di'))c.sens();if(c&&neuf(4)&&on('vo')){c.voilons();return}
      if(neuf(0)){M.bas=1;touche('keydown')}if(neuf(1)&&document.body.classList.contains('assis'))$('rx').click();if(neuf(2))d.bout().voirSac();if(neuf(3))presse('w');if(neuf(4))presse('et');if(neuf(5))d.bout().voirSac('p');if(neuf(8))vu($('jn'))&&$('jn').classList.contains('on')?$('jn').click():d.bout().voirSac('p');if(neuf(9))d.bout().voirSac('r');if(neuf(10))presse('oc');if(neuf(11))presse('os');return}
    // la carte se promène au stick et se rapproche avec les gâchettes
    const ck=p.id=='sg'&&p.classList.contains('plan')?$('ck'):null;
    if(ck){const x=A(0)+A(2)+(N[15]?1:0)-(N[14]?1:0),y=A(1)+A(3)+(N[13]?1:0)-(N[12]?1:0);ck.scrollLeft+=Math.round(x*900*dt);ck.scrollTop+=Math.round(y*900*dt);const z=(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0);if(Math.abs(z)>.1){const r=ck.getBoundingClientRect();ck.dispatchEvent(new WheelEvent('wheel',{deltaY:-z*900*dt,clientX:r.left+r.width/2,clientY:r.top+r.height/2,cancelable:true}))}
      if(neuf(0))ck.parentNode.querySelector('[data-z="0"]').click()}
    else{const L=suis(p),x=A(0),y=A(1),s=N[12]||y<-.5&&-y>=Math.abs(x)?'h':N[13]||y>.5&&y>=Math.abs(x)?'b':N[14]||x<-.5?'g':N[15]||x>.5?'d':'';if(s){if(s!=sens){bouge(p,L,s);rep=t+380;im=0}else if(t>rep&&++im>5){bouge(p,L,s);rep=t+(cible&&cible.type=='range'?55:120)}}else if(gauche){gauche.dispatchEvent(new Event('change',{bubbles:true}));gauche=0}sens=s;
      if(A(3))defile(p,A(3)*900*dt);if(neuf(0))valide(p)}
    if(neuf(1))retour(p);if(/^(sg|bo)$/.test(p.id)){if(neuf(4))onglet(p,-1);if(neuf(5))onglet(p,1);if(neuf(9)||p.id=='sg'&&neuf(2)||p.id=='sg'&&neuf(8))d.bout().ferme()}}
  requestAnimationFrame(tour);return M}
