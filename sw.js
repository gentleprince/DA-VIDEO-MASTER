// Offline support: keeps a copy of the app after the first load
const CACHE='davm-v6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./privacy.html','./icon-180.png','./icon-192.png','./icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js','https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js','https://cdn.jsdelivr.net/npm/htm@3.1.1/dist/htm.umd.js','https://cdn.jsdelivr.net/npm/mediabunny@1.46.0/+esm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('davm-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Libraries come from the saved copy first; app files check the network first so updates arrive
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||/huggingface|hf\.co/.test(u))return;
const net=()=>fetch(e.request).then(r=>{if(r.status===200){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r});
const saved=()=>caches.match(e.request,{ignoreSearch:true,ignoreVary:true});
e.respondWith(/cdnjs\.cloudflare|cdn\.jsdelivr/.test(u)?saved().then(c=>c||net()):net().catch(saved))});
