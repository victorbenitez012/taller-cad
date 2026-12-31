// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-vssctf";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-kmhlfchY.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-De3vnZyr.js","./assets/GLTFExporter-CgNUrvrD.js","./assets/GTAOPass-C7qixwH2.js","./assets/OutputPass-DxioUDCM.js","./assets/Pass-Dqh5_sQX.js","./assets/RenderPass-CexvqZv3.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DYC4SW6L.js","./assets/fotoRealista-DysKC8kw.js","./assets/liviano-DHpw1tKA.js","./assets/manifold-DloR7K4w.js","./assets/manifold-wHAjrqRI.js","./assets/node.browser-ByF8Elig.js","./assets/node.browser-C6d_yNo9.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-CAQn961O.js","./assets/vistaMovimiento-DFXjXzZN.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-D9QECgif.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
