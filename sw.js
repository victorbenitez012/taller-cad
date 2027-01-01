// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-e3fueh";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-Ad0Av3T2.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CVaUAtVP.js","./assets/GLTFExporter-B9S_ZmQr.js","./assets/GTAOPass-vmXMl3Ns.js","./assets/OutputPass-D7FG-BZZ.js","./assets/Pass-DDiZRrM8.js","./assets/RenderPass-DrO4YJfD.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-BobCdRnO.js","./assets/fotoRealista-DVp3ASy4.js","./assets/liviano-Cj856vJn.js","./assets/manifold-6lR1AIcz.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-DR6agG_a.js","./assets/node.browser-DRWr5jab.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-B5IOk5cX.js","./assets/vistaMovimiento-CGaxQz1_.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
