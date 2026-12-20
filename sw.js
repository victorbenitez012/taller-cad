// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1msogwo";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DAsh30T1.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BZx0v5xp.js","./assets/GLTFExporter-DefJWIza.js","./assets/GTAOPass-CMmfUlwg.js","./assets/OutputPass-D953H-Br.js","./assets/Pass-_y_HD9yQ.js","./assets/RenderPass-SQ657qKE.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DGvW2avm.js","./assets/fotoRealista-DmWZU9AD.js","./assets/liviano-CeSxmsR4.js","./assets/manifold-DloR7K4w.js","./assets/manifold-mUsAQBUm.js","./assets/node.browser-BN9zBrB_.js","./assets/node.browser-BuNKKBxW.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DJFghP0_.js","./assets/index-CQlHx5QJ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-LJXNtslY.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
