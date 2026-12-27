// 離線用：先開手機裡存的版本，同時在背景更新
const V='snow-c1cbbb9327',F='snow-fonts',A=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('snow-')&&n!=V&&n!=F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{const l=e.data?.cache;if(l)e.waitUntil(caches.open(F).then(c=>Promise.all(l.map(async u=>{if(!await c.match(u)){const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}}))).catch(()=>{}))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
if(u.origin==location.origin){if(!u.href.startsWith(self.registration.scope))return;const k=q.mode=='navigate'?'./index.html':q;e.respondWith(caches.open(V).then(async c=>await c.match(k,{ignoreSearch:true})||fetch(q)))}
else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(F).then(async c=>{const m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok)c.put(q.url,r.clone());return r}))});
