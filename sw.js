// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-f017j0";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BRD45PS7.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DXurRGFV.js","./assets/GLTFExporter-DJtFRay6.js","./assets/GTAOPass-Bw2_89vz.js","./assets/OutputPass-CPUPxyIY.js","./assets/Pass-Bc-jZ8YC.js","./assets/RenderPass-DFnxqCks.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-BpV655ys.js","./assets/fotoRealista-67BVDbsN.js","./assets/liviano-CLZrr9vX.js","./assets/manifold-BWv179Q3.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-D6fulmPU.js","./assets/node.browser-RGdUSVv3.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CZWnBxyf.js","./assets/index-DIj9UBiO.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-BL6TvyTn.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
