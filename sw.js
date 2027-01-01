// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1ugvqbk";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-ChWZzxUH.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CH0gsMFQ.js","./assets/GLTFExporter-uUPDL2IC.js","./assets/GTAOPass-rO9mmyNI.js","./assets/OutputPass-D-hvv_eJ.js","./assets/Pass-CVk2-Eg7.js","./assets/RenderPass-pDeX550n.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-mBG5Olp2.js","./assets/fotoRealista-A1pvccoH.js","./assets/liviano-BGdiC_BW.js","./assets/manifold-ByIoAVXJ.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BeptxPMz.js","./assets/node.browser-DO3mCKHE.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BaVdSmH7.js","./assets/vistaMovimiento-BtYoWeEf.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DQnoRFvx.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
