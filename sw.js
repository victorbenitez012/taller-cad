// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-6jabt9";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-E_uEd0pM.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BcZTmW_s.js","./assets/GLTFExporter-BQBFVPJh.js","./assets/GTAOPass-Cfs9xMc2.js","./assets/OutputPass-BAudIIHj.js","./assets/Pass-BChJVQUl.js","./assets/RenderPass-C6CYhI0W.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Ll3KBL73.js","./assets/fotoRealista-DmY5PWrp.js","./assets/liviano-0CYGVonA.js","./assets/manifold-DloR7K4w.js","./assets/manifold-FAvXOUHU.js","./assets/node.browser-BxTvu-wJ.js","./assets/node.browser-CLSu5UYj.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BNLp0eEg.js","./assets/index-C3XEEzw2.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-46OR0Z5v.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
