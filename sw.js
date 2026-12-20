// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1ohy7we";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-pIoQ0Aop.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-B2Zf3nNr.js","./assets/GLTFExporter-mOr-NXu6.js","./assets/GTAOPass-BVBBNM_H.js","./assets/OutputPass-DHCt83Sm.js","./assets/Pass-CanFNGIC.js","./assets/RenderPass-BJW3z5A1.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-tjo8nZPM.js","./assets/fotoRealista-k_quDSyB.js","./assets/liviano-BFJKWb6n.js","./assets/manifold-BxlkhDl3.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-D5uXQ22b.js","./assets/node.browser-DzSLAmpW.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-OshuDg1P.js","./assets/index-C2IyjXDz.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-LJXNtslY.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
