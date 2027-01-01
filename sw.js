// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1x4nh6l";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DChrb3jp.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-Bkh1QSEN.js","./assets/GLTFExporter-Bab0ya1-.js","./assets/GTAOPass-BYODrOdk.js","./assets/OutputPass-BQi4XXK-.js","./assets/Pass-DWUB8O4f.js","./assets/RenderPass-CFhmoWcZ.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-C_pJk-9V.js","./assets/fotoRealista-B0VGf4lW.js","./assets/liviano-BTM0cLkp.js","./assets/manifold-DloR7K4w.js","./assets/manifold-maOfSyFs.js","./assets/node.browser-BbNb7Crn.js","./assets/node.browser-C5i5roFK.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-Bgmpo2RN.js","./assets/vistaMovimiento-Bymchvtx.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DCOuBAOC.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
