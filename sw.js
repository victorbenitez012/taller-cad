// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-16hi3u";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-o3tB6Pwm.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CU9TSaHp.js","./assets/GLTFExporter-DU22toEj.js","./assets/GTAOPass-CK9Rbgjs.js","./assets/OutputPass-JEnu-a8j.js","./assets/Pass-DSzCu3yM.js","./assets/RenderPass-ClTT-6cz.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-kEvTimMb.js","./assets/fotoRealista-BipfD7dR.js","./assets/liviano-BvYbSNSj.js","./assets/manifold-C8_qIOT4.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-CPW5FpqH.js","./assets/node.browser-Dzanuwj3.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CP1S_0GZ.js","./assets/index-QMW__7PZ.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
