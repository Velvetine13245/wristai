const CACHE='claude-pwa-v11';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS).catch(()=>{})));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  // 只缓存同源静态资源，API 请求直接走网络
  if(url.origin!==self.location.origin)return;
  // HTML 页面优先走网络，保证版本更新后立刻生效（旧缓存仅作离线兜底）
  if(req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html')){
    e.respondWith(
      fetch(req).then(resp=>{
        if(resp&&resp.status===200){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
        return resp;
      }).catch(()=>caches.match(req))
    );
    return;
  }
  // 静态资源：网络优先，后台更新缓存
  e.respondWith(
    fetch(req).then(resp=>{
      if(resp&&resp.status===200){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
      return resp;
    }).catch(()=>caches.match(req))
  );
});
