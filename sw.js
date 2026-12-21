// Temple offline cache.
// The page itself is fetched from the network first, so updates show up as soon as there is internet;
// everything else (fonts, icons, the camera detector) is served from the cache once it has been downloaded.
const V='temple-v4';
const FILES=["./", "index.html", "fonts.css", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "fonts/Inter-400-latin-ext.woff2", "fonts/Inter-400-latin.woff2", "fonts/Inter-500-latin-ext.woff2", "fonts/Inter-500-latin.woff2", "fonts/Inter-600-latin-ext.woff2", "fonts/Inter-600-latin.woff2", "fonts/Inter-700-latin-ext.woff2", "fonts/Inter-700-latin.woff2", "fonts/InterTight-600-latin-ext.woff2", "fonts/InterTight-600-latin.woff2", "fonts/InterTight-700-latin-ext.woff2", "fonts/InterTight-700-latin.woff2", "fonts/InterTight-800-latin-ext.woff2", "fonts/InterTight-800-latin.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(req,res)=>{if(res&&res.ok&&new URL(req.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  const page=req.mode==='navigate'||/\/(index\.html)?$/.test(new URL(req.url).pathname);
  if(page){e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>put(req,r)).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>put(req,res))));
});
