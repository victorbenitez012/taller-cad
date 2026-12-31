// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1dfy1t2";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B3ORE5CA.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Bjt8mocl.js","./assets/GLTFExporter-B49yUzaN.js","./assets/GTAOPass-DohGpXz9.js","./assets/OutputPass-D1NV3KpW.js","./assets/Pass-8xmDkc_T.js","./assets/RenderPass-DfZUAEB6.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Dm5Tj8D-.js","./assets/fotoRealista-CgM-aZvI.js","./assets/liviano-DSrXIbzc.js","./assets/manifold-D6a93QMC.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-C2ll9q_w.js","./assets/node.browser-CL6Fme9g.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DhaQS08s.js","./assets/vistaMovimiento-kWch5y0C.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CjRX4DFM.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
