// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1ew4n33";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-N20mOG_B.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-7JwSW9_e.js","./assets/GLTFExporter-usEQdAwl.js","./assets/GTAOPass-D16B1_kc.js","./assets/OutputPass-GrKjw9MA.js","./assets/Pass-BKLsY1j1.js","./assets/RenderPass-DRDG5eBV.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-t8c1ZiCd.js","./assets/fotoRealista-CAJSgm-c.js","./assets/liviano-JQ5RquB2.js","./assets/manifold-CF3MYLU2.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CVHpL5Ka.js","./assets/node.browser-ClyhF_2z.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Blyh3W6u.js","./assets/vistaMovimiento-DJxNkrKI.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9QECgif.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
