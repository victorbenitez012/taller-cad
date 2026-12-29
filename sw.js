// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1hp5lwj";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-B4ofRx8R.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DO8MhkGd.js","./assets/GLTFExporter-GQyZAt_-.js","./assets/GTAOPass-D1HrrxCf.js","./assets/OutputPass-DK4Qpjr8.js","./assets/Pass-B_ubKZwA.js","./assets/RenderPass-Dg3ow1Rs.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CRE-i1by.js","./assets/fotoRealista-BGVJHfpe.js","./assets/liviano-D027B3Ov.js","./assets/manifold-DOoVf2gA.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CCkRIave.js","./assets/node.browser-Df7eNw1g.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-pqYC9QBx.js","./assets/index-BwQhNROP.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CR2XKZPZ.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
