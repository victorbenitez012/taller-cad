// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-cgrt1y";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-fNvVlyui.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DTjDsvr1.js","./assets/GLTFExporter-CGbu-gxA.js","./assets/GTAOPass-ogqMqSX3.js","./assets/OutputPass-Cw7uYhb-.js","./assets/Pass-1Rah43-E.js","./assets/RenderPass-CHVaCYr7.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoRealista-ynOFdMeX.js","./assets/liviano-CVtHr_tp.js","./assets/manifold-Bl7GjyIA.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BHlzZi5h.js","./assets/node.browser-CTjU0ZcV.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DBo2uE3l.js","./assets/index-CQlHx5QJ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-vMWKTrSR.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
