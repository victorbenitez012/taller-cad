// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-pv8t77";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DOG_WmmG.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DnK5gkNm.js","./assets/GLTFExporter-VeYLs8tP.js","./assets/GTAOPass-CW6ew-X2.js","./assets/OutputPass-q25gyEC6.js","./assets/Pass-CcepnuzV.js","./assets/RenderPass-Bo_-JgKf.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Dcu9Gv0i.js","./assets/fotoRealista-BLg9QqVJ.js","./assets/liviano-H7P1ee1q.js","./assets/manifold-DJWrPNMp.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-6CZN0ei-.js","./assets/node.browser-DymRD1he.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-xYX0LzdJ.js","./assets/vistaMovimiento-DH222B_t.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9QECgif.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
