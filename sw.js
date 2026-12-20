// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-rp845b";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BKOec9xN.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Enq6a7vi.js","./assets/GLTFExporter-BahP6MiA.js","./assets/GTAOPass-DvRLrxOE.js","./assets/OutputPass-BByPmt23.js","./assets/Pass-DvoGXoCk.js","./assets/RenderPass-BRHG6eFi.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DlQLHIuV.js","./assets/fotoRealista-Dtk26tSA.js","./assets/liviano-B-6r1nTF.js","./assets/manifold-CblQe001.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CGplE6FU.js","./assets/node.browser-CO288e2K.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Us67EY-u.js","./assets/index-QMW__7PZ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-LJXNtslY.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
