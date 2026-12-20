// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1priudb";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B0Wg7VmS.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-p7RbmY3H.js","./assets/GLTFExporter-DyBv1Xlo.js","./assets/GTAOPass-BdiO-vNC.js","./assets/OutputPass-CrVI-Fze.js","./assets/Pass-CytJVY96.js","./assets/RenderPass-CSNMW26V.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoRealista-V76MQ015.js","./assets/liviano-BCYvdBx_.js","./assets/manifold-CFweDRm-.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-Dd6rwedS.js","./assets/node.browser-t3lZe_B1.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Un53ZnsS.js","./assets/index-CQlHx5QJ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-vMWKTrSR.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
