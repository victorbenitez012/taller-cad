// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-zqovgo";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-D5hc4reY.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-D2RdcuUY.js","./assets/GLTFExporter-DWc4qkXb.js","./assets/GTAOPass-CG47YBVe.js","./assets/OutputPass-jueu5sgS.js","./assets/Pass-CqRbosfE.js","./assets/RenderPass-96RQutEf.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DFqH4t3P.js","./assets/fotoRealista-BAhIUWYk.js","./assets/liviano-B-eMdmqq.js","./assets/manifold-ChC6P8b2.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BZU5J1MN.js","./assets/node.browser-C2bXHsKS.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-D64fYn8D.js","./assets/vistaMovimiento-tMe9Xv69.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-fz6LD7Ka.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
