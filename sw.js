const C='btimer-v153',FILES=['./','index.html','manifest.webmanifest','icon-152.png','icon-167.png','icon-180.png','icon-maskable-512.png','icon-192.png','icon-512.png','fonts/outfit-400.woff2','fonts/outfit-500.woff2','fonts/outfit-600.woff2','fonts/outfit-800.woff2','suoni-2.js'],
 // suoni registrati (circa 5 MB): si scaricano una volta sola. Se li cambi, cambia anche il numero nel nome del file
 SUONI='suoni-1.js';
// tutti i file o niente: se il download si interrompe resta in uso la versione di prima, completa
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),h=await caches.match(SUONI);
 await Promise.all([c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))),h?c.put(SUONI,h):c.add(SUONI)]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('btimer-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// prima la rete (così gli aggiornamenti arrivano), poi la copia salvata
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 // i suoni: prima la copia salvata
 if(u.pathname.endsWith('/'+SUONI)){e.respondWith(caches.open(C).then(c=>c.match(SUONI)).then(h=>h||fetch(r)));return}
 // il lettore dei PDF: lo mette da parte l'app al primo libro con il PDF, in una copia a se' che gli aggiornamenti non toccano
 if(u.pathname.includes('/pdf/')){e.respondWith(caches.open('rythmax-pdf-1').then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)));return}
 // la stima del tempo e il cambio di velocita' dei Brani: li mette da parte l'app al primo brano
 if(u.pathname.includes('/brani/')){e.respondWith(caches.open('rythmax-brani-1').then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)));return}
 const net=fetch(r).then(async res=>{if(res.ok||res.type==='opaque'){const c=await caches.open(C);await c.put(r,res.clone())}return res});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const hit=await(await caches.open(C)).match(r,{ignoreSearch:true});
  if(!hit)return net;
  return Promise.race([net.then(x=>x.ok||x.type==='opaque'?x:hit),new Promise(ok=>setTimeout(()=>ok(hit),3000))]).catch(()=>hit)})())});
