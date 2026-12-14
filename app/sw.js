importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyDpGvYjJDEE30k9ZqRSwDLkLE9-W-OKBBA",authDomain:"colegio-carlina-app.firebaseapp.com",projectId:"colegio-carlina-app",storageBucket:"colegio-carlina-app.firebasestorage.app",messagingSenderId:"380283835642",appId:"1:380283835642:web:4fb8cf2ea28d6eeb5ae543"});
firebase.messaging();
const V='carlina-app-v3';const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./brasao.png','./governo.jpg','./fachada-app.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
