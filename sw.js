// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-ef8wgd";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BbufhYIJ.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-kbKClrtU.js","./assets/GLTFExporter-CPiQekch.js","./assets/GTAOPass-DyjT1DNF.js","./assets/OutputPass-DV8lEDMg.js","./assets/Pass-D05vDw-C.js","./assets/RenderPass-pUntXHEG.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CvKm-GX7.js","./assets/fotoRealista-DbA_sk08.js","./assets/liviano-C0-A2A4G.js","./assets/manifold-BlUDXTNC.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CqGnDuvC.js","./assets/node.browser-IkyNLvwB.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CgOgfM1-.js","./assets/index-CrT923Nb.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-BL6TvyTn.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
