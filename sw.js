/* Bir sürümün bütün dosyaları birlikte indirilir ve birlikte açılır; eski ve yeni dosyalar karışmaz.
   Numara index.html içindeki VER ile aynı olmalı ve her yayında artmalı. */
const C='tod-v40',F=['./','index.html','manifest.webmanifest','icon.svg','icon.png','tasks.js','tasks2.js','tasks3.js','tasks4.js','tasks_en.js','tasks5.js','tasks6.js','tasks7.js','tasks8.js','tasks9.js','tasks_msg.js','tasks_call2.js','tasks_call3.js','tasks_msg2.js','tasks_msg3.js','tasks_cpl2.js','tasks_cpl3.js','tasks_cpl4.js','tasks_fr2.js','tasks_cpl5.js','tasks_msg4.js','tasks_fr3.js','tasks_x.js','tasks_hot.js','tasks_dress.js','tasks_spice.js','tasks_story.js','tasks_remote.js','tasks_remote2.js','tasks_shower.js','tasks_shower2.js','tasks_new.js','firebase-config.js','online.js','rtc.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;   // Firebase ve TURN isteklerine karışma
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request.url,{cache:'no-cache'})));
});
