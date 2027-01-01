// Taller CAD: service worker armado solo (no editar, sale de src/nucleo/instalable.ts)
const CACHE = "taller-cad-12emzy4";
const PREFIJO = "taller-cad-";
const ARCHIVOS = ["./","./assets/index-C_UEPHMA.js","./assets/CopyShader-CHGAmNbz.js","./assets/EffectComposer-BcmNuXUb.js","./assets/GLTFExporter-DE58OS2i.js","./assets/GTAOPass-4e8B_lqd.js","./assets/OutputPass-fx_Bh7iA.js","./assets/Pass-BwHsEE7O.js","./assets/RenderPass-sEuQEbjC.js","./assets/__vite-browser-external-BtQTJ51O.js","./assets/droid-sans-bold-Bu9sn6lE.js","./assets/fotoAltaCalidad-CgqGDlRw.js","./assets/fotoRealista-Bf1R_vsN.js","./assets/liviano-BmXosdBD.js","./assets/manifold-CGlAlw1r.js","./assets/manifold-DloR7K4w.js","./assets/node.browser-B9iasqk5.js","./assets/node.browser-P-bmX-ro.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/sdk-q_tAhtjt.js","./assets/vistaMovimiento-DIWtD0UB.js","./assets/index-BUKM6D97.css","./assets/manifold-BjgfFrW-.wasm","./assets/trabajador-CKrljRgk.js","./complemento-ejemplo.js","./complementos-LEEME.txt","./icono-180.png","./icono-192.png","./icono-512.png","./icono-maskable-512.png","./llms.txt","./manifest.webmanifest"];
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
