self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.hostname.endsWith('supabase.co'))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('lily').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
