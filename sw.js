// Akio : une version = un cache. Le jeu reste jouable sans réseau une fois chargé.
const C='akio-e2b4c12ec9';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('akio-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),ici=u.origin===location.origin;if(!ici&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const page=r.mode==='navigate',ranger=async q=>{if(q&&(q.status==200||q.type==='opaque')){const c=await caches.open(C);await c.put(r,q.clone())}return q};
  // la musique est demandée par morceaux : on garde le fichier entier et on sert le morceau voulu
  const h=r.headers.get('range');
  if(h&&ici){e.respondWith((async()=>{const c=await caches.open(C);let m=await c.match(u.href);if(!m){m=await fetch(u.href,{cache:'no-cache'});if(!m.ok)return m;await c.put(u.href,m.clone())}const b=await m.blob(),q=/bytes=(\d*)-(\d*)/.exec(h)||[],d=q[1]?+q[1]:Math.max(0,b.size-(+q[2]||0)),f=q[1]&&q[2]?Math.min(+q[2],b.size-1):b.size-1;return new Response(b.slice(d,f+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Length':f-d+1,'Content-Range':`bytes ${d}-${f}/${b.size}`,'Accept-Ranges':'bytes'}})})());return}
  if(page)e.respondWith(fetch(r,{cache:'no-cache'}).then(ranger).catch(()=>caches.match(r,{ignoreSearch:true})));
  else e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r,ici?{cache:'no-cache'}:{}).then(ranger)))});
