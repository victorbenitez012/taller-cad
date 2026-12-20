// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-m2d99f";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-CtxzwSRj.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-p9C01wuu.js","./assets/GLTFExporter-gnfrahaP.js","./assets/GTAOPass-CFvri68F.js","./assets/OutputPass-CS_ofXdh.js","./assets/Pass-Cb6-zB__.js","./assets/RenderPass-DILaj7d6.js","./assets/ShaderPass-Cc0amrFO.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoRealista-0Sb-k2C0.js","./assets/liviano-C_zg-6VQ.js","./assets/manifold-D5tT1976.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-B7T5NSVh.js","./assets/node.browser-DZDGBUK5.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Fi26HgkY.js","./assets/index-CQlHx5QJ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-vMWKTrSR.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
