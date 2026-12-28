// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-hnkg6m";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-Cd1wF_5L.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BgaGItNx.js","./assets/GLTFExporter-sJVnv6jV.js","./assets/GTAOPass-CPrajaH4.js","./assets/OutputPass-BhZBSQq3.js","./assets/Pass-ddQmvKBy.js","./assets/RenderPass-BqE7ir9r.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CNJXus6L.js","./assets/fotoRealista-AsgmerPd.js","./assets/liviano-nG_vcs1m.js","./assets/manifold-D6Qh3ghw.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-8XHoqADz.js","./assets/node.browser-BqCuWYaz.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-C7m_K7FT.js","./assets/index-BwQhNROP.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-EV-LDZTa.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIJO) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const pedido = e.request;
  if (pedido.method !== 'GET') return;
  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return;
  if (pedido.mode === 'navigate') {
    e.respondWith(
      fetch(pedido)
        .then((r) => {
          if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put('./', copia)); }
          return r;
        })
        .catch(() => caches.match('./', { cacheName: CACHE }).then((r) => r || caches.match('./index.html', { cacheName: CACHE })).then((r) => r || Response.error())),
    );
    return;
  }
  e.respondWith(caches.match(pedido, { ignoreSearch: true }).then((r) => r || fetch(pedido)));
});
