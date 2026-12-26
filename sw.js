// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1sxba09";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BJrULIHw.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-B-igQVP3.js","./assets/GLTFExporter-DohcOEfW.js","./assets/GTAOPass-DAz0eXLg.js","./assets/OutputPass-Cgf_jyR9.js","./assets/Pass-CGCEaRa-.js","./assets/RenderPass-DeKQJ2PY.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CEjYL7nG.js","./assets/fotoRealista-p-yMAh-h.js","./assets/liviano-CU_SsuOm.js","./assets/manifold-DloR7K4w.js","./assets/manifold-WYjIbaWn.js","./assets/node.browser-BkUyFu3J.js","./assets/node.browser-CQVTcKeT.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-C-_wM8Ye.js","./assets/index-BwQhNROP.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
