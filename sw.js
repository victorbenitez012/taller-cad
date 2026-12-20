// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-hs9jqz";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-GO6mStDq.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CPYwl7nS.js","./assets/GLTFExporter-CA_gviem.js","./assets/GTAOPass-BHE9uWUx.js","./assets/OutputPass-BK7Q29tg.js","./assets/Pass--8Z5Pxo9.js","./assets/RenderPass-BknuFs5b.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DYIsfAjT.js","./assets/fotoRealista-DpIXOlvL.js","./assets/liviano-CkhjvrPj.js","./assets/manifold-DloR7K4w.js","./assets/manifold-TyO6eecO.js","./assets/node.browser-BASdOtfU.js","./assets/node.browser-DXzitNX2.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-XT70J6rH.js","./assets/index-C2IyjXDz.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-LJXNtslY.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
