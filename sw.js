// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-73n9kr";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-jtXNTqYY.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CtHsNJ_c.js","./assets/GLTFExporter-BjkAL8-P.js","./assets/GTAOPass-CNo00ooX.js","./assets/OutputPass-CEhd5n_N.js","./assets/Pass-Cuehhx44.js","./assets/RenderPass-DeNOW33F.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-ChF--0vW.js","./assets/fotoRealista-C4oWBRfb.js","./assets/liviano-DgRwidZf.js","./assets/manifold-BEiT-_WJ.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BVysagJx.js","./assets/node.browser-VLEt4CRt.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-C3XMMDNu.js","./assets/index-ClhtPq96.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
