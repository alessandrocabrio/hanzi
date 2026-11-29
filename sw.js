// Offline cache: app shell + audio recordings + pinyin library (for adding new words offline after first use)
const CACHE='hanzi-v3', AUDIO='hanzi-audio-v1';
const SHELL=['./','index.html','hsk-data.js','audio-index.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('script.google.com')||u.hostname.endsWith('googleusercontent.com'))return;
  // audio: cache first (files never change)
  if(u.origin===location.origin&&u.pathname.includes('/audio/')){
    e.respondWith(caches.open(AUDIO).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
    return;
  }
  // app files: network first (so updates arrive), cache fallback offline
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(u.origin===location.origin||u.hostname==='cdn.jsdelivr.net')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
