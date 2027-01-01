// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1egjnvz";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B_XbYzjq.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BQvUqGQE.js","./assets/GLTFExporter-IbfhpPLB.js","./assets/GTAOPass-C9T26nDn.js","./assets/OutputPass-BwXbKIxU.js","./assets/Pass-DmJxi5Gk.js","./assets/RenderPass-C4POV0--.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-BdrfeRHk.js","./assets/fotoRealista-BCHiyCY5.js","./assets/liviano-tX3DSUC0.js","./assets/manifold-DfzWDbBh.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CcRWe3Zj.js","./assets/node.browser-DEqtIasE.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-coZTsU9K.js","./assets/vistaMovimiento-BD2HJLfW.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DxF0tt2t.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
