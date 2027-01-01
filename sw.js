// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1b1sm1y";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-CE6EU1Pa.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DYFrRfYi.js","./assets/GLTFExporter-Cq13zTKd.js","./assets/GTAOPass-ErTgN4AH.js","./assets/OutputPass-Bek-Nvxj.js","./assets/Pass-tySZUi8M.js","./assets/RenderPass-B36PQq1q.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DE0s3IQa.js","./assets/fotoRealista-MVti8K7q.js","./assets/liviano-B6ZEkQ8l.js","./assets/manifold-DIw7FQhd.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-NClfoD7L.js","./assets/node.browser-RLo46N5X.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-9lP-VKP1.js","./assets/vistaMovimiento-Cg19-vOl.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DxF0tt2t.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
