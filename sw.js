// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-17k9kdc";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-LMw6EBMG.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DIZQzVuC.js","./assets/GLTFExporter-6vk4qoMx.js","./assets/GTAOPass-CrQJRlsj.js","./assets/OutputPass-coaLlLkR.js","./assets/Pass-BZGYPgf_.js","./assets/RenderPass-qTViEF5s.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-qlhxwurS.js","./assets/fotoRealista-CIwb-Mv_.js","./assets/liviano-D8gfsgRW.js","./assets/manifold-DloR7K4w.js","./assets/manifold-OP0PwxRQ.js","./assets/node.browser-BSWTG7C1.js","./assets/node.browser-DS4jz0og.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BDLHhyfk.js","./assets/index-BwQhNROP.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CH3CyW04.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
