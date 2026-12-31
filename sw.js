// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-enyuc7";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DD6Hrqog.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CinVXmRo.js","./assets/GLTFExporter-qzor7y72.js","./assets/GTAOPass-yYKl42hj.js","./assets/OutputPass-BOij3aY3.js","./assets/Pass-DR4WdAoS.js","./assets/RenderPass-B9iD2Vgq.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Bhrw3RkK.js","./assets/fotoRealista-jQC0FLB1.js","./assets/liviano-oe6ETvMM.js","./assets/manifold-CYDKCHYG.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-QjuombzF.js","./assets/node.browser-rlKmf-mj.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BtZZ89Yq.js","./assets/vistaMovimiento-BBeM0snk.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9QECgif.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
