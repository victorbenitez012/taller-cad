// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-11ggcrv";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-DSYNyffE.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-DOG8M3rx.js","./assets/GLTFExporter-BrQHgKDN.js","./assets/GTAOPass-DpCDV8Ln.js","./assets/OutputPass-BIOCpFpF.js","./assets/Pass-DjBzu1ph.js","./assets/RenderPass-CMwprLuu.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DpuLhwE1.js","./assets/fotoRealista-BU_6vISX.js","./assets/liviano-DyP9HD0O.js","./assets/manifold-DloR7K4w.js","./assets/manifold-DxZs95Sq.js","./assets/node.browser-A90hUJe8.js","./assets/node.browser-mMJGIXxy.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-2B782CME.js","./assets/vistaMovimiento-BDF1AsZj.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
