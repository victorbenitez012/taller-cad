// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1qin727";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-4wRPbBYG.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DmM5fMp6.js","./assets/GLTFExporter-aVLnbowZ.js","./assets/GTAOPass-CYspiwrL.js","./assets/OutputPass-LuC19Z-7.js","./assets/Pass-B4pXx0by.js","./assets/RenderPass-CjySxAi6.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-Gm6aOLih.js","./assets/fotoRealista-C0a7Zeol.js","./assets/liviano-K7qLiTgj.js","./assets/manifold-CqdMViZJ.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-Ce3FBLvM.js","./assets/node.browser-DKqQmy2l.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BRcE0nN1.js","./assets/vistaMovimiento-C0DI3p0S.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DxF0tt2t.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
