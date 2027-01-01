// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-19qlt8";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-j-ARpUTG.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Ba9r1FeN.js","./assets/GLTFExporter-C44r13Yo.js","./assets/GTAOPass-CodgF1hO.js","./assets/OutputPass-c2hP3kLL.js","./assets/Pass-CKl4Bu-m.js","./assets/RenderPass--fKWoK2G.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-BUvXcAVt.js","./assets/fotoRealista-D9bMM_rz.js","./assets/liviano-Cg3LQMaI.js","./assets/manifold-CjeQOJwG.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-DXXRessU.js","./assets/node.browser-H2_27dh5.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-DNySMfQe.js","./assets/vistaMovimiento-CJn2CNZM.js","./assets/index-DuvufKyr.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DT-wdy9m.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
