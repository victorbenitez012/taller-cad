// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-148ay7j";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-eD46dC69.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BCEzqV78.js","./assets/GLTFExporter-BzJkYqjP.js","./assets/GTAOPass-8P7O8uiv.js","./assets/OutputPass-BpsiolAy.js","./assets/Pass-iu6f4XxK.js","./assets/RenderPass-CCPIBx-q.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DPQCVy9_.js","./assets/fotoRealista-Byefkb_n.js","./assets/liviano-Cwchs6iY.js","./assets/manifold-DloR7K4w.js","./assets/manifold-rWtmWcMW.js","./assets/node.browser-DlDnpX_p.js","./assets/node.browser-DngU25JN.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CO9olxe6.js","./assets/vistaMovimiento-CGN-xtt_.js","./assets/index-DrpoueIo.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-C2WygLhK.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
