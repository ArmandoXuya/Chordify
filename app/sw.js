/* Chordify · service worker
 * Lo genera scripts/publicar-web.mjs: no edites el sw.js publicado.
 *  - Guarda toda la app al instalarse: abre sin internet.
 *  - Cuando hay versión nueva, espera a que la persona toque "Actualizar". */
const VERSION = '8.3-1797463140808';
const CACHE = 'chordify-' + VERSION;
const ARCHIVOS = ["./","./1049.8c95bfd82837405b.js","./1074.6c4854a48cc84315.js","./1102.2dd07d647f252de3.js","./1227.03bb0b6b6598f8e3.js","./1433.43ff0801d889fd57.js","./1577.4887e247b10b8907.js","./2075.acaaa97a35bf8315.js","./2113.0c87c15ab9a91af5.js","./2144.1466920522110c0f.js","./2348.70359f85fa4b3ebf.js","./2375.d4391e7943b952a4.js","./2415.4ccfab9335a83986.js","./2560.c5c15711922650ab.js","./2628.4912dc20d17a5ca3.js","./2885.c961f1278609c393.js","./3162.27a7326ed37c9fb6.js","./3506.b87b08c490424c40.js","./3511.98bfd08807de55c1.js","./3814.c4b84d9604f53392.js","./4171.e157cf7cabfe4b96.js","./4183.fbaeacea2b0845b7.js","./4406.af6654002b2c2542.js","./441.5c295b2f9e71f4d7.js","./4463.4ba210c34624f583.js","./4591.88351ccc3423c04d.js","./4699.d99e88eabd09d4e3.js","./4786.823618c4d536ef21.js","./5100.839badd2e9761886.js","./5197.5fb2de9beb69e4bf.js","./5222.549a08c827f36579.js","./5712.89a945db1f8d951a.js","./5887.f196a8a929562fc0.js","./5949.1c3969d430021868.js","./6024.4af75f3db4f6fd90.js","./604.356d99492ae77924.js","./6433.cd8daf06ce63df1c.js","./6840.ede21831d01a7b9d.js","./7030.5c10ab8fa8a2ff67.js","./7076.4fa1ed6182d46273.js","./7179.d8123c1b865a5ee2.js","./7240.098e19418e173771.js","./7372.a2b198699b3be384.js","./7428.b2c9ad9731208b18.js","./771.7fd9f687f0594b31.js","./7720.68f63828eee75362.js","./8066.42fb11381beb74df.js","./8193.cb7f525033ec1abc.js","./8314.48f047cb74f48fae.js","./8477.c94531f75b8c90cb.js","./8584.d2aab07cfb8bd6e5.js","./8587.3aef470b7c3efba3.js","./8729.ac7a2841c034e9d1.js","./8805.85259e1d899925b8.js","./8814.03262125f7f274e7.js","./8970.2346c8ca79d8afbd.js","./9303.0a939c08a9997f80.js","./9344.a3399e9497244d1a.js","./964.dbbb8f4175b5ab73.js","./9977.dfb6af23e31fcb21.js","./assets/data/EscalaArabes.json","./assets/data/EscalaArabeSostenido.json","./assets/data/EscalaBlues.json","./assets/data/EscalaBluesSistenidos.json","./assets/data/EscalasMayores.json","./assets/data/EscalasMayoresSostenidos.json","./assets/data/EscalasMenores.json","./assets/data/EscalasMenoresSostenidos.json","./assets/data/meMa.json","./assets/data/menu.json","./assets/data/notas.json","./assets/data/TipoCanto.json","./assets/fonts/bricolage-grotesque-latin-400-normal.woff2","./assets/fonts/bricolage-grotesque-latin-600-normal.woff2","./assets/fonts/bricolage-grotesque-latin-800-normal.woff2","./assets/fonts/jetbrains-mono-latin-400-normal.woff2","./assets/fonts/jetbrains-mono-latin-600-normal.woff2","./assets/fonts/LICENSE-bricolage-grotesque.txt","./assets/fonts/LICENSE-jetbrains-mono.txt","./assets/icon/favicon.ico","./assets/icon/favicon2.png","./assets/LOGCHORDS.png","./assets/LOGCHORDSB.png","./assets/shapes.svg","./bricolage-grotesque-latin-400-normal.aa88aec4dd78aaca.woff2","./bricolage-grotesque-latin-600-normal.5e71f0cbcf4d3a75.woff2","./bricolage-grotesque-latin-800-normal.b0528978cef34ce0.woff2","./common.d2f0879e7b0671bb.js","./iconos/apple-touch-icon.png","./iconos/favicon-32.png","./iconos/icon-192.png","./iconos/icon-512.png","./iconos/icon-maskable-512.png","./index.html","./jetbrains-mono-latin-400-normal.db9d659a1acad1e2.woff2","./jetbrains-mono-latin-600-normal.ebeb24f1e7287d3a.woff2","./main.2ceb0241a1372b74.js","./manifest.webmanifest","./polyfills-core-js.c76198334f717402.js","./polyfills-dom.bf542500b6fca113.js","./polyfills.738ff5e29c1f38a5.js","./runtime.bbf0e938a3f1fab5.js","./styles.4b21231553b430b6.css","./svg/add.svg","./svg/alert.svg","./svg/analytics-outline.svg","./svg/archive-outline.svg","./svg/archive.svg","./svg/arrow-back-circle-outline.svg","./svg/barcode-outline.svg","./svg/cafe.svg","./svg/calendar-outline.svg","./svg/camera-outline.svg","./svg/caret-down-circle-outline.svg","./svg/caret-up-circle-outline.svg","./svg/checkbox.svg","./svg/checkmark-circle.svg","./svg/checkmark.svg","./svg/clipboard-outline.svg","./svg/close.svg","./svg/cloud-download-outline.svg","./svg/code-download-outline.svg","./svg/code-outline.svg","./svg/compass-outline.svg","./svg/contrast-outline.svg","./svg/copy-outline.svg","./svg/create-outline.svg","./svg/document-text-outline.svg","./svg/download-outline.svg","./svg/ellipsis-vertical.svg","./svg/eye-off-outline.svg","./svg/eye-outline.svg","./svg/folder-open-outline.svg","./svg/key-outline.svg","./svg/layers-outline.svg","./svg/library-outline.svg","./svg/lock-closed-outline.svg","./svg/log-out-outline.svg","./svg/mail-outline.svg","./svg/moon-outline.svg","./svg/musical-note.svg","./svg/musical-notes-outline.svg","./svg/open-outline.svg","./svg/pause-circle-outline.svg","./svg/people-circle-outline.svg","./svg/people-outline.svg","./svg/person-add-outline.svg","./svg/phone-portrait-outline.svg","./svg/pin-outline.svg","./svg/pin.svg","./svg/play-circle-outline.svg","./svg/play.svg","./svg/pricetag-outline.svg","./svg/radio.svg","./svg/receipt-outline.svg","./svg/refresh-outline.svg","./svg/remove-circle-outline.svg","./svg/search-outline.svg","./svg/search.svg","./svg/settings-outline.svg","./svg/share-social-outline.svg","./svg/sparkles-outline.svg","./svg/square.svg","./svg/stop.svg","./svg/sunny-outline.svg","./svg/swap-vertical-outline.svg","./svg/text.svg","./svg/trail-sign-outline.svg","./svg/trash-outline.svg","./svg/triangle.svg","./svg/warning.svg"];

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
