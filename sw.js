// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-eyws3d";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-SdUi47ug.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-sQQCuAEh.js","./assets/GLTFExporter-BJcszhDy.js","./assets/GTAOPass-WXRBvW0e.js","./assets/OutputPass-B9UQiNzj.js","./assets/Pass-BOngwR8H.js","./assets/RenderPass-PninjlZF.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DpTtWz7V.js","./assets/fotoRealista-5ALNUn3f.js","./assets/liviano-1FWeB7Md.js","./assets/manifold-C6wI0JEa.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-DX4fxrUH.js","./assets/node.browser-gq0IX0c2.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-5ITOzZrr.js","./assets/vistaMovimiento-Bv2abgde.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
