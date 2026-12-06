// Offline cache. Bump VERSION whenever you edit any file so students get updates.
const VERSION='algogarden-v6-dark-arrays',FILES=['./','index.html','styles.css','usability.css','teacher.css','app.js','enhancements.js','usability.js','execution.js','teacher.js','array-types.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
