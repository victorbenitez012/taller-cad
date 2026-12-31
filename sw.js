// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-pf8wna";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-CFtxaxLs.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CieRbl7-.js","./assets/GLTFExporter-C0L-f4VU.js","./assets/GTAOPass-Zu43wXyo.js","./assets/OutputPass-DcfP9K4k.js","./assets/Pass-Jk9WQfME.js","./assets/RenderPass-CsGj2FBD.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Cm_PMy5m.js","./assets/fotoRealista-B7Bv04aZ.js","./assets/liviano-DYmLMGbe.js","./assets/manifold-Ci1HEX7n.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BaMPvyVa.js","./assets/node.browser-Cb4W-mn3.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BFkNsih1.js","./assets/vistaMovimiento-BqbEsCi9.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9LzJueq.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
