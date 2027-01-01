// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-nnyl0n";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-Dz-Gc5LG.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Cw9s7JwF.js","./assets/GLTFExporter-C05Dm6x6.js","./assets/GTAOPass-mr1GsgaW.js","./assets/OutputPass-CHH_fQ8X.js","./assets/Pass-BbZzOLm7.js","./assets/RenderPass-DCOw4l8n.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-8fZcvBn_.js","./assets/fotoRealista-DsF9rLQ2.js","./assets/liviano-zV2gzHsH.js","./assets/manifold-CqTNSkZo.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BYfh5E7Z.js","./assets/node.browser-CYO50GNo.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DTPphGaQ.js","./assets/vistaMovimiento-DKWFJxsr.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DCOuBAOC.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
