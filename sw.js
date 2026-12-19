const C="pdf-unlock-v1.0.10";
const FILES=["./","./index.html","./manifest.webmanifest","./icon180-v1010.png","./icon192-v1010.png","./icon512-v1010.png","./pdf.min.js","./pdf.worker.min.js","./pdf-lib.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
