// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-17289b6";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-D9LCCd0F.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DSkj-PdB.js","./assets/GLTFExporter-C5C8pNza.js","./assets/GTAOPass-Bx_0LAvz.js","./assets/OutputPass-m7Jo9aPo.js","./assets/Pass-Bxtzh9zi.js","./assets/RenderPass-ByTczuKJ.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DG12IafX.js","./assets/fotoRealista-pTTJryVR.js","./assets/liviano-pWH-bNNH.js","./assets/manifold-DEabq1CZ.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-88rmqjdv.js","./assets/node.browser-ZQqExa-N.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-C8j2HPsf.js","./assets/vistaMovimiento-DCZQnWx1.js","./assets/index-DuvufKyr.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-Dktur7tb.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
