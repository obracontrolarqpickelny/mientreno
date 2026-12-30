const CACHE='misalud-v9',FIG='misalud-fig-v4';
const BASE=['./','./index.html','./figuras.js','./musculos.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>caches.open(FIG)).then(async c=>{const L=await(await fetch('./fig/lista.json')).json();await c.addAll(L.map(x=>'./'+x))}).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==FIG&&k!=='compartido').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  // «Compartir» desde otra app (la de la balanza): se guardan los archivos y se abre la app para leerlos
  if(r.method==='POST'&&u.origin===location.origin&&u.searchParams.has('compartir')){
    e.respondWith((async()=>{let n=0;try{const fd=await r.formData();const c=await caches.open('compartido');for(const k of await c.keys())await c.delete(k);
      for(const f of fd.getAll('archivos')){if(!f||typeof f==='string')continue;await c.put('./compartido/'+n,new Response(f,{headers:{'x-nombre':encodeURIComponent(f.name||'archivo.csv')}}));n++}}catch(err){}
      return Response.redirect('./?compartido='+n,303)})());
    return}
  if(r.method!=='GET'||u.origin!==location.origin)return;
  // figuras de los ejercicios: no cambian, primero lo guardado
  if(u.pathname.includes('/fig/')&&!u.pathname.endsWith('lista.json')){e.respondWith(caches.open(FIG).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
