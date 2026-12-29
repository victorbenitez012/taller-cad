// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-1twwzxn";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-BI-hRVMq.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-D_4w2_64.js","./assets/GLTFExporter-CfIO5FSh.js","./assets/GTAOPass-C9pULSI2.js","./assets/OutputPass-DEOAOWtp.js","./assets/Pass-CyDm5cEV.js","./assets/RenderPass-CemuJadl.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DCFWD21R.js","./assets/fotoRealista-4pOP3TQD.js","./assets/liviano-CQbxTU8H.js","./assets/manifold-Czx5OqY-.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-B-EDp48d.js","./assets/node.browser-KHLbpARO.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-C88bohqi.js","./assets/index-BwQhNROP.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-DvWd6t3v.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
