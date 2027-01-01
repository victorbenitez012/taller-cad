// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-p7w6d";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B8OmMFM7.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CgYCFq6J.js","./assets/GLTFExporter-Dle-6Gle.js","./assets/GTAOPass-InjsIHz6.js","./assets/OutputPass-BofrUQGn.js","./assets/Pass-Bulte8Vg.js","./assets/RenderPass-Bw4JsLaM.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DoEp5UJA.js","./assets/fotoRealista-Bw-ts9TE.js","./assets/liviano-B7oId5gQ.js","./assets/manifold-DloR7K4w.js","./assets/manifold-iF0my_bC.js","./assets/node.browser-Dah9SG4w.js","./assets/node.browser-DtNTDa0H.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DHcGo9f8.js","./assets/vistaMovimiento-Cj-rEG1h.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DCOuBAOC.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
