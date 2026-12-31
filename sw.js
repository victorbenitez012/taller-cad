// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1igrry7";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-mR0X-j_Z.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-C-qca2WN.js","./assets/GLTFExporter-9IsEGrhG.js","./assets/GTAOPass-CSkTDCU3.js","./assets/OutputPass-J_3B3olk.js","./assets/Pass-DFYy55fS.js","./assets/RenderPass-Dt4CEPte.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-T_ATIi-Q.js","./assets/fotoRealista-CS6pWfjx.js","./assets/liviano-BsL7au_d.js","./assets/manifold-CCfp2inV.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-DtClfV31.js","./assets/node.browser-RKB8h1LQ.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-ctNZWrYp.js","./assets/index-C3XEEzw2.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-BL6TvyTn.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
