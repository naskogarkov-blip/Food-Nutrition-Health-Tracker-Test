var CACHE="food-tracker-v4-drivebackup2";
var FILES=["./","index.html","manifest.webmanifest","app-icon-192.png","app-icon-512.png","app-icon-maskable-512.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  // Do not delete other origin-wide caches: GitHub Pages projects share the same origin.
  // Keep this app's cache isolated and let old versioned caches expire naturally.
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){
        if(res&&res.ok){var cp=res.clone();c.put(r,cp);}
        return res;
      }).catch(function(){
        return hit||(r.mode==="navigate"?c.match("index.html"):Response.error());
      });
      return hit||net;
    });
  }));
});
