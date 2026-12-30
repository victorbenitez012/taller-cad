// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-hz7khr";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-C-j7pLTz.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Bi_4nDcr.js","./assets/GLTFExporter-CMX5wkax.js","./assets/GTAOPass-C4PkgJ8O.js","./assets/OutputPass-DY4WBHvd.js","./assets/Pass-DQuLGEyD.js","./assets/RenderPass-BMRXbwsd.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DHTYnDkW.js","./assets/fotoRealista-ChodEtxV.js","./assets/liviano-FafMbd_k.js","./assets/manifold-DloR7K4w.js","./assets/manifold-ize9tRRJ.js","./assets/node.browser-DFFZ_NN7.js","./assets/node.browser-yNJOmbJM.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-ClP2Z_Oi.js","./assets/index-DIj9UBiO.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DyXoZ1f_.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
