// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1exr89n";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-Bdcx3m3b.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Bc3nahAv.js","./assets/GLTFExporter-CMkN2KoP.js","./assets/GTAOPass-ByKLpX9y.js","./assets/OutputPass-BRIagHIn.js","./assets/Pass-CZGepeeE.js","./assets/RenderPass-B41iGY1r.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-BMU0umpH.js","./assets/fotoRealista-7rYu5rS3.js","./assets/liviano-B2-hb087.js","./assets/manifold-Cik0LEQk.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CVOO-E3W.js","./assets/node.browser-CkjXPmRS.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-0x3BQye-.js","./assets/index-ClhtPq96.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
