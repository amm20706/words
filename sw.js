/* NE Words offline helper (CU). It keeps a copy of the student page so it can open without internet.
   It only touches the student page (/ and /index.html); the teacher page and the server are not affected. */
var C='ne-words-page-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add(new Request('./',{cache:'reload'}))}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('ne-words-page-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function isPage(r){if(r.method!=='GET')return false;var u=new URL(r.url);return u.origin===self.location.origin&&/\/(index\.html)?$/.test(u.pathname)}
self.addEventListener('fetch',function(e){var r=e.request;if(!isPage(r))return;
 e.respondWith(new Promise(function(res){var done=false;function give(x){if(!done&&x){done=true;res(x)}}
  function cached(){return caches.match('./',{ignoreSearch:true})}
  /* always try the internet first, so students get the newest version; use the saved copy only when it fails or is very slow */
  var to=setTimeout(function(){cached().then(give)},7000);
  fetch(r).then(function(x){clearTimeout(to);if(x&&x.ok&&!x.redirected){var cp=x.clone();caches.open(C).then(function(c){c.put('./',cp)})}give(x)},
   function(){clearTimeout(to);cached().then(function(m){give(m||Response.error())})})}))});
