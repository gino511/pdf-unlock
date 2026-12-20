const C="pdf-unlock-v1.0.17";
const FILES=["./","./index.html","./manifest.webmanifest","./manifest-dark.webmanifest","./icon180-light-v1016.png","./icon180-dark-v1016.png","./icon192-light-v1016.png","./icon512-light-v1016.png","./icon192-dark-v1016.png","./icon512-dark-v1016.png","./pdf.min.js","./pdf.worker.min.js","./pdf-lib.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  /* 頁面本體：網路優先（每次開啟都拿最新版），離線才用快取 */
  if(req.mode==="navigate"||url.pathname.endsWith("/index.html")){
    e.respondWith(
      fetch(url.href,{cache:"no-cache"}).then(res=>{
        if(res.ok){const a=res.clone(),b=res.clone();caches.open(C).then(c=>{c.put(req,a);c.put("./index.html",b)})}
        return res;
      }).catch(()=>caches.match(req).then(r=>r||caches.match("./index.html")||caches.match("./")))
    );
    return;
  }
  /* 圖示與函式庫：快取優先 */
  e.respondWith(caches.match(req).then(r=>r||fetch(req)));
});
