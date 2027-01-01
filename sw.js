// cuquiz: funciona sin internet. Abre al instante con la copia guardada y, por detrás, descarga la versión nueva para la próxima vez.
const CACHE='cuquiz-v27';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-192.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./vendor/peerjs.min.js','./vendor/qrcode.js','./vendor/qrscan.js','./juego.js?v=9','./puntos.js?v=4','./compartir.js?v=3','./i18n.js?v=9'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font)return;
  if(same&&u.pathname.includes('/prueba/'))return; // versión de prueba: siempre desde la red, no toca la copia guardada
  if(r.mode==='navigate'){
    const app=new URL('./',self.registration.scope).pathname,p=u.pathname;
    if(p!==app&&p!==app+'index.html')return;
    const net=fetch(r).then(res=>{if(!res.ok)return res;const cp=res.clone();return caches.open(CACHE).then(c=>c.put('./index.html',cp)).then(()=>res,()=>res)});
    e.waitUntil(net.catch(()=>{}));
    // Abre al instante la copia guardada; la versión nueva queda lista para la próxima vez. Sin copia, se usa la red.
    e.respondWith(caches.match('./index.html').then(hit=>hit||net).catch(()=>net));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
    return hit||net;
  }));
});
