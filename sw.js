// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-qpzw28";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-sq713wFM.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CzZSwmNS.js","./assets/GLTFExporter-Cawg36fQ.js","./assets/GTAOPass-CY7CF8h7.js","./assets/OutputPass-VQb4JuEV.js","./assets/Pass-CTVSFnCM.js","./assets/RenderPass-CD0XTcV1.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-B2BFQ4aY.js","./assets/fotoRealista-ZkRi_8ym.js","./assets/liviano-DdHZtjhn.js","./assets/manifold-D39F33KN.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-C7OKFbul.js","./assets/node.browser-yld25eQz.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-qM0azcX5.js","./assets/index-QMW__7PZ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
