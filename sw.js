// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-jn9u7w";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-Drnc4Xgj.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-D-MmxYtw.js","./assets/GLTFExporter-CPYjNPMt.js","./assets/GTAOPass-C2w_IqiH.js","./assets/OutputPass-DcuuzMow.js","./assets/Pass-DdiD2M-K.js","./assets/RenderPass-BRrIujOC.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DxgtxGyQ.js","./assets/fotoRealista-BPlVDst2.js","./assets/liviano-6_SsUY0Z.js","./assets/manifold-DloR7K4w.js","./assets/manifold-j2xsprQX.js","./assets/node.browser-CTgDSCQF.js","./assets/node.browser-QYu9d_Hu.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CRFOOFlG.js","./assets/vistaMovimiento-DdxtLcCH.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
