// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-102907w";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DBBLNdhZ.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CK2Uc25K.js","./assets/GLTFExporter-CX-puIbg.js","./assets/GTAOPass-DXADpzJd.js","./assets/OutputPass-D_F5q9Oz.js","./assets/Pass-CAUKC3G4.js","./assets/RenderPass-DZ5cTLOG.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CWhSrfBr.js","./assets/fotoRealista-167gwU_p.js","./assets/liviano-C9jgVeKm.js","./assets/manifold-DloR7K4w.js","./assets/manifold-Ds2PsIi3.js","./assets/node.browser-CTZVF-LG.js","./assets/node.browser-D3PrSN6e.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CmU-2iuX.js","./assets/vistaMovimiento-DbsOd3ZT.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
