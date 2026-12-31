// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-xxnpvq";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BT5SnznZ.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BnIVcQLV.js","./assets/GLTFExporter-BPhAPlhX.js","./assets/GTAOPass-DDOkxhPC.js","./assets/OutputPass-D7txmov6.js","./assets/Pass-jQtdb6N1.js","./assets/RenderPass-493ptRKV.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CNeODFkP.js","./assets/fotoRealista-nsJhSXd5.js","./assets/liviano-D67bhF5Y.js","./assets/manifold-Bknh9BPL.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BFK2cksC.js","./assets/node.browser-Bpr2nWea.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Cny-tBv4.js","./assets/vistaMovimiento-B-x8brpl.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9QECgif.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
