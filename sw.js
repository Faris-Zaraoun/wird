// opens the app without a connection. Recitations are streamed, never stored here
const CACHE = 'wird-9567fc656b', CORE = ["./", "./assets/engine-cbe04254e3.js", "./manifest.webmanifest", "./assets/manrope-latin.woff2", "./assets/manrope-latin-ext.woff2", "./assets/0148e957f4daf06011b631efbb6d3697.json", "./assets/2a0723c454cbde7ac82fdb51cf3f3889.json", "./assets/8609a9838c8e33466cedf6cdb15d09c3.woff2", "./assets/97ea6f26b99f1cc1c81064fa6b3fd53b.json", "./assets/b70750df2839134e96f99c1fb51dc1eb.woff2", "./assets/e77b8ef6f5e5c73b41819da5f84faf85.json", "./assets/1e0744dd0a5ebb5612420ddbaed4ae85.jpg", "./assets/3f6399bfc8684a10a7de3b6444c58825.jpg", "./assets/51dd6c60243cbe853b55dbc0fd315fb3.jpg", "./assets/5899c9c1708352f489588b6e5ff7569d.jpg", "./assets/5aa9122329ead8a2109936e94c97acaa.jpg", "./assets/5f3bcaf90d4a850cb15130c1c0f5721f.jpg", "./assets/625c9bfcab2dab0efd12ac0dc1fff3e8.jpg", "./assets/66f83ff83b7094bebded908e46a4eb9e.jpg", "./assets/6cb55f65a627139405225ba5065a0a07.jpg", "./assets/804f9959c90280131efa242866c6c7b1.jpg", "./assets/a349a9a5a831cbc9121932b3e0fcdfd0.jpg", "./assets/bdd2b22256d3e840f08eeb16d88129ca.jpg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('wird-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/audio/')) return;
  const keep = (r) => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); } return r; };
  // files in assets never change under the same name; the page itself is asked for afresh first, so updates arrive
  if (u.pathname.includes('/assets/')) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(keep)));
  else {
    const saved = () => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
    const net = fetch(e.request); // not stored: a page is only ever saved by install, together with the engine it needs
    // on a weak signal the saved page opens after 3 s
    const slow = new Promise((ok) => setTimeout(ok, 3000)).then(saved).then((r) => r || net);
    e.respondWith(Promise.race([net, slow]).catch(() => saved().then((r) => r || Response.error())));
    net.catch(() => {}); // it may fail after the saved page has been shown
  }
});
