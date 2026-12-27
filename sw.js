// 한 번 열면 인터넷 없이도 실행되도록 저장한다. 새 버전을 올리면 다음 접속 때 바뀐다.
const V='collapse-2eaa1d0f4b',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('collapse-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(!x.ok)throw 0;return x}).catch(()=>caches.match('./',{cacheName:V}).then(x=>x||Response.error())));
  else e.respondWith(caches.match(r,{cacheName:V}).then(x=>x||fetch(r)));
});
