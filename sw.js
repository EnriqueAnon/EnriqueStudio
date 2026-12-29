const files=["kl.html","games.html", "gerai.html", "icon180.png", "icon192.png", "icon512.png", "index.html", "kampung.html", "lepak.html", "mamak.html", "million.html", "pasar.html", "studio.webmanifest", "tools.html", "train.html"],prefix='enrique-'+self.registration.scope+'-',version=prefix+'577bf61c7b93'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 let path=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(!files.includes(path))return
 e.respondWith(caches.open(version).then(cache=>cache.match(new URL(path,self.registration.scope).href)).then(r=>r||fetch(e.request)))
})
