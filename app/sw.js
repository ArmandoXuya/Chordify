/* Chordify · service worker
 * Lo genera scripts/publicar-web.mjs: no edites el sw.js publicado.
 *  - Guarda toda la app al instalarse: abre sin internet.
 *  - Cuando hay versión nueva, espera a que la persona toque "Actualizar". */
const VERSION = '7.6-1797344296120';
const CACHE = 'chordify-' + VERSION;
const ARCHIVOS = ["./","./1315.47f532243e702ebc.js","./1372.e39e39b2be0fb43e.js","./1486.882c65ddee28c29a.js","./1745.d1821f88b5b88536.js","./185.7381afabb34ab741.js","./2486.58c31a870a79d8ab.js","./2841.75f0884e4ced91c2.js","./2912.953224b437fc9e4f.js","./2975.0884c3f0231c0559.js","./3150.3516cf93cd4bdd53.js","./3483.af1c2332f1011bee.js","./3544.bbb6154fe72ff308.js","./3671.dc1cfdada2aa2968.js","./3672.f166e6424ac91118.js","./3734.b4403f15633c8e9b.js","./3998.d932e6926b7b194c.js","./4087.2a2897c682d28bfc.js","./4090.132421ee34024970.js","./433.6bbda488b4eac8ed.js","./4458.f3289712085a5dd6.js","./446.fcb2ffa87f39b260.js","./4530.eb60926e446731f7.js","./469.a2803c28c005f4f2.js","./4764.44263bfb65b4c124.js","./4944.310a3e263e7d2bd8.js","./505.d21f1fcbc062ec54.js","./5454.1ebdc26b2c5c93be.js","./5675.692b368c171da1eb.js","./5778.792d21c1c5fb5c08.js","./5860.147eb287d93859be.js","./5951.5b6fdb5b736b7c64.js","./5962.bb2b27d131a90590.js","./6304.cf97c2cbcb890e29.js","./6468.466a8a31e39fca34.js","./6488.37bb099d02eb4d2b.js","./6592.34e85418335ca52a.js","./6642.266683e1e3936e4c.js","./6673.82c10d3dddf651a3.js","./6754.d6592879d620f6c3.js","./7059.ab897579f3681637.js","./7219.399a96abb81dd3a0.js","./7250.dd7a58df6c68d73e.js","./7331.3403d6266272c522.js","./7446.5db7d105bf4e626f.js","./7465.44b49238f3f9c02e.js","./7635.81cf3356772d876b.js","./7666.a0506c6e627966fe.js","./8058.92bc3c5df214f8f0.js","./8092.261ac2e584c0c4c6.js","./8382.c80e95347baeb3d8.js","./8484.bfcb5d08d0aac965.js","./8577.5f4f112ad7bf0bdb.js","./8594.6e8e4b8ff83f929b.js","./8633.a879a06079856ac6.js","./8781.cce502b5466ce2e1.js","./8811.be7028ba49485685.js","./8866.1e27ed8005c62dec.js","./8895.50843bdea018fab7.js","./9302.953c545990ccaff5.js","./9352.7d84c3937ff46d66.js","./9470.cc2631e1928ccbf2.js","./9588.8a7935593934fa50.js","./962.04956d1050772698.js","./9690.49b023099afec2b8.js","./9793.3cf2993fddb73d56.js","./9820.5e3b370abd56fba1.js","./9857.79e075fd26e8ba94.js","./9882.acb7447a4f78f87f.js","./9992.68d14bff43fb4f7e.js","./9995.8f71ac7715753261.js","./assets/data/EscalaArabes.json","./assets/data/EscalaArabeSostenido.json","./assets/data/EscalaBlues.json","./assets/data/EscalaBluesSistenidos.json","./assets/data/EscalasMayores.json","./assets/data/EscalasMayoresSostenidos.json","./assets/data/EscalasMenores.json","./assets/data/EscalasMenoresSostenidos.json","./assets/data/meMa.json","./assets/data/menu.json","./assets/data/notas.json","./assets/data/TipoCanto.json","./assets/favicon.ico","./assets/fonts/bricolage-grotesque-latin-400-normal.woff2","./assets/fonts/bricolage-grotesque-latin-600-normal.woff2","./assets/fonts/bricolage-grotesque-latin-800-normal.woff2","./assets/fonts/jetbrains-mono-latin-400-normal.woff2","./assets/fonts/jetbrains-mono-latin-600-normal.woff2","./assets/fonts/LICENSE-bricolage-grotesque.txt","./assets/fonts/LICENSE-jetbrains-mono.txt","./assets/icon/favicon.ico","./assets/icon/favicon2.png","./assets/Iconos/addblack.png","./assets/Iconos/addwhite.png","./assets/Iconos/CloseBlack.png","./assets/Iconos/Closewahite.png","./assets/Iconos/deleteblack.png","./assets/Iconos/deletewhite.png","./assets/Iconos/Editblack.png","./assets/Iconos/Editwhite.png","./assets/Iconos/goBlack.png","./assets/Iconos/gowhite.png","./assets/Iconos/logoutblack.png","./assets/Iconos/logoutwhite.png","./assets/Iconos/pushblack.png","./assets/Iconos/Pushblackfull.png","./assets/Iconos/pushwhite.png","./assets/Iconos/pushwhitefull.png","./assets/Iconos/refreshblack.png","./assets/Iconos/refreshwhite.png","./assets/Iconos/returnblack.png","./assets/Iconos/ReturnWhite.png","./assets/Iconos/saveblack.png","./assets/Iconos/saveWhite.png","./assets/LOGCHORDS.png","./assets/LOGCHORDSB.png","./assets/shapes.svg","./bricolage-grotesque-latin-400-normal.aa88aec4dd78aaca.woff2","./bricolage-grotesque-latin-600-normal.5e71f0cbcf4d3a75.woff2","./bricolage-grotesque-latin-800-normal.b0528978cef34ce0.woff2","./common.8df831b205ffa84e.js","./iconos/apple-touch-icon.png","./iconos/favicon-32.png","./iconos/icon-192.png","./iconos/icon-512.png","./iconos/icon-maskable-512.png","./index.html","./jetbrains-mono-latin-400-normal.db9d659a1acad1e2.woff2","./jetbrains-mono-latin-600-normal.ebeb24f1e7287d3a.woff2","./main.f0301e87fd8a1bcc.js","./manifest.webmanifest","./polyfills-core-js.93f56369317b7a8e.js","./polyfills-dom.516ff539260f3e0d.js","./polyfills.53dd1ba240d556a9.js","./runtime.479d2570d3fde083.js","./styles.47269d8a98782eb4.css","./svg/add-circle-outline.svg","./svg/add.svg","./svg/analytics-outline.svg","./svg/arrow-back-circle-outline.svg","./svg/barcode-outline.svg","./svg/calendar-outline.svg","./svg/camera-outline.svg","./svg/caret-down-circle-outline.svg","./svg/caret-up-circle-outline.svg","./svg/checkmark.svg","./svg/chevron-forward.svg","./svg/close-circle-outline.svg","./svg/close.svg","./svg/cloud-download-outline.svg","./svg/code-download-outline.svg","./svg/code-outline.svg","./svg/contrast-outline.svg","./svg/copy-outline.svg","./svg/create-outline.svg","./svg/document-text-outline.svg","./svg/ellipsis-vertical-outline.svg","./svg/eye-off-outline.svg","./svg/eye-outline.svg","./svg/flash-off-outline.svg","./svg/layers-outline.svg","./svg/library-outline.svg","./svg/list-circle.svg","./svg/log-out-outline.svg","./svg/mail.svg","./svg/moon-outline.svg","./svg/musical-notes-outline.svg","./svg/phone-portrait-outline.svg","./svg/pin-outline.svg","./svg/pin.svg","./svg/radio.svg","./svg/receipt-outline.svg","./svg/refresh-outline.svg","./svg/remove-circle-outline.svg","./svg/save-outline.svg","./svg/search-outline.svg","./svg/search.svg","./svg/settings-outline.svg","./svg/sparkles-outline.svg","./svg/sunny-outline.svg","./svg/swap-vertical-outline.svg","./svg/text.svg","./svg/trail-sign-outline.svg","./svg/trash-outline.svg","./svg/warning.svg"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('chordify-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'activar') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Firebase, Google, GitHub: directo a internet
  if (req.mode === 'navigate') {
    // La página siempre sale de la copia guardada: abre al instante y sin internet
    e.respondWith(
      caches.match('./index.html', { cacheName: CACHE }).then((r) => r || fetch(req)),
    );
    return;
  }
  // Lo demás: primero la copia guardada; si no está, se baja y se guarda
  e.respondWith(
    caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then((r) => r || fetch(req).then((resp) => {
      if (resp.ok) {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(req, copia));
      }
      return resp;
    })),
  );
});
