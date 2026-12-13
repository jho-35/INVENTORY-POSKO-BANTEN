/* Service worker INVENTORY POSKO BANTEN: jaringan dulu, cache sebagai cadangan saat offline. */
var V='ipb-v1';
var SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','data.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
  var isData=/\/data\.json$/.test(u.pathname);
  e.respondWith(fetch(r,isData?{cache:'no-store'}:undefined).then(function(res){
    if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(isData?'data.json':r,cp)})}return res
  }).catch(function(){return caches.match(isData?'data.json':r).then(function(m){return m||caches.match('index.html')})}))});
