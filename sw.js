// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-4zvjgy";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B9DCqs2T.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BESU6DGZ.js","./assets/GLTFExporter-C-tAF55G.js","./assets/GTAOPass-F_3Mn0FM.js","./assets/OutputPass-CgkcaxUn.js","./assets/Pass-DsGafTKa.js","./assets/RenderPass-wMFHZ1Bs.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DJJD7Dxo.js","./assets/fotoRealista-DfNOnY3_.js","./assets/liviano-C5OKhV70.js","./assets/manifold-CKnurbDj.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-B1HmUTfq.js","./assets/node.browser-CDpIOvag.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BcRrae4z.js","./assets/vistaMovimiento-D7LyvDNB.js","./assets/index-DuvufKyr.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DT-wdy9m.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
