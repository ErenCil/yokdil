const C='yokdil-3628b5afbf65',F=["./", "app-1dcf20a850af.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/bricolage-latin-1.woff2", "fonts/bricolage-latin-ext-0.woff2", "fonts/figtree-latin-3.woff2", "fonts/figtree-latin-ext-2.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('yokdil-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const u=new URL(r.url);if(u.pathname.indexOf('/ses/')>=0){e.respondWith(sesYanit(r,u.pathname));return}
 e.respondWith(caches.open(C).then(async c=>(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./'))||fetch(r)))});
/* ses dosyaları: çalındıkça ayrı önbelleğe (sürüm değişince silinmez); iPhone parça (Range) ister, 206 ile parçayı ver */
async function sesYanit(r,yol){const c=await caches.open('ses-1');let res=await c.match(yol);
 if(!res){res=await fetch(yol);if(!res.ok)return res;await c.put(yol,res.clone())}
 const rg=r.headers.get('range'),m=rg&&/bytes=(\d*)-(\d*)/.exec(rg);if(!m)return res;
 const b=await res.arrayBuffer(),n=b.byteLength,s=m[1]?+m[1]:0,en=m[2]?Math.min(+m[2],n-1):n-1;
 return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':'audio/mp4','Content-Range':'bytes '+s+'-'+en+'/'+n,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}})}
