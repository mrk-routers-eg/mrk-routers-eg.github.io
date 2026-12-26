/* MRK service worker */
var CACHE="mrk-v1";
var SHELL=["/","/index.html","/icon-192.png","/icon-512.png"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL).catch(function(){})}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 var u=e.request.url;
 if(u.indexOf("script.google.com")>-1||u.indexOf("wa.me")>-1)return;
 var isHTML=e.request.headers.get("accept")&&e.request.headers.get("accept").indexOf("text/html")>-1;
 if(isHTML){e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)});return r}).catch(function(){return caches.match(e.request)}));return}
 e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(res){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp)});return res})}));
});
