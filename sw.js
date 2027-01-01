// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-xpo51o";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-_yAtGM8_.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-CGi95-0Z.js","./assets/GLTFExporter-luPv7FFn.js","./assets/GTAOPass-BZAUXUxJ.js","./assets/OutputPass-BdoLwpr7.js","./assets/Pass-Bv0gILa_.js","./assets/RenderPass-9n-rdNPw.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-DcWZezVR.js","./assets/fotoRealista-ByoG04ID.js","./assets/liviano-4wl428Bt.js","./assets/manifold-CsvRwTaI.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-BAw5WJTD.js","./assets/node.browser-Zf-QujJv.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-BOcm7Mhy.js","./assets/vistaMovimiento-CFLPrJ6K.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
