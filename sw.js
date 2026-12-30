// 한 번 연 뒤에는 인터넷 없이도 열리게 한다. 새 판은 뒤에서 받아 다음에 열 때 쓴다. 할 일 서버의 답은 담아 두지 않는다
const V='todoapp-dd1237df',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('todoapp-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(key),net=(font?fetch(e.request):fetch(e.request.url,{cache:'no-cache'})).then(r=>{if(r.ok||r.type==='opaque')c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net}))});
