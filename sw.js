// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-7841ss";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BHmcpWZe.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Bn0zTuQ1.js","./assets/GLTFExporter-CeChoTp3.js","./assets/GTAOPass-B_Iqy9uC.js","./assets/OutputPass-Bsrshp9x.js","./assets/Pass-CjoeaNCo.js","./assets/RenderPass-DyqNZtXD.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-D6Zz3d6B.js","./assets/fotoRealista-CWFXEmO3.js","./assets/liviano-B7Ylq4Gg.js","./assets/manifold-DloR7K4w.js","./assets/manifold-nDp-m8Qu.js","./assets/node.browser-CWvKfvN5.js","./assets/node.browser-ZGAIlJ92.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-vBBS6L50.js","./assets/index-C2IyjXDz.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-LJXNtslY.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
