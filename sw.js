/* 远山青网页版离线缓存 v21.96 */
var CACHE="yuanshanqing-web-21.96";
var FILES=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/cover-green.jpg", "img/cover-morning.jpg", "img/cover-night.jpg", "img/cover-sunset.jpg", "img/donate-wechat.jpg", "img/empty.png", "img/hero-illus.jpg", "img/hero.jpg", "img/icon-alipay.png", "img/icon-halou.png", "img/icon-ujing.png", "img/icon-wechat.png", "img/icon-xxt.png", "img/icon-ykt.png", "img/splash.jpg", "img/texture.jpg"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return; /* Tim/天气/拼车等联网请求直连 */
  e.respondWith(
    fetch(req).then(function(res){
      if(res.ok){var copy=res.clone(); /* v371bugfixC 140 只缓存成功响应 */
      caches.open(CACHE).then(function(c){c.put(req,copy);});}
      return res;
    }).catch(function(){return caches.match(req,{ignoreSearch:true});})
  );
});
