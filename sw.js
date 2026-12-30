// Akio : une version = un cache. Le jeu reste jouable sans réseau une fois chargé.
const C='akio-99328a359e';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('akio-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),ici=u.origin===location.origin;if(!ici&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const page=r.mode==='navigate',ranger=async q=>{if(q&&(q.ok||q.type==='opaque')){const c=await caches.open(C);await c.put(r,q.clone())}return q};
  if(page)e.respondWith(fetch(r,{cache:'no-cache'}).then(ranger).catch(()=>caches.match(r,{ignoreSearch:true})));
  else e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r,ici?{cache:'no-cache'}:{}).then(ranger)))});
