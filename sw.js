/* CaVeSal® Academy — service worker
   Interfaz: precache. Guías (data/): red primero (4 s) y copia guardada si no hay conexión. */
var VERSION = 'cavesal-academy-v47';
var SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'manifest.json',
  'img/academy-portada.jpg', 'img/academy-logo.jpg', 'img/icon-192.png', 'img/icon-512.png',
  'img/apple-touch-icon.png', 'img/favicon.png', 'img/cavesal-emblema.png',
  'manual.html', 'manual-en.html', 'manual-pt.html', 'atlas/', 'atlas/index.html', 'atlas/atlas.css', 'atlas/atlas.js', 'atlas/iota-terminos.html', 'atlas/apgar-neonatal.html', 'atlas/capurro-neonatal.html', 'atlas/ballard-neonatal.html', 'atlas/ortolani-barlow.html', 'atlas/malformaciones-miembros.html', 'atlas/ictericia-visual.html', 'atlas/lactancia-canguro.html', 'atlas/cuidados-piel-rn.html', 'atlas/iota-reglas-simples.html', 'atlas/o-rads.html',
  'atlas/img/antil-b1.jpg', 'atlas/img/eco-tn-normal.jpg', 'atlas/img/eco-tn-aumentada.jpg', 'atlas/img/cc-banana.jpg', 'atlas/img/cc-cerebelo.jpg', 'atlas/img/cc-hpe.jpg', 'atlas/img/cp-espina.jpg', 'atlas/img/cp-gastro.jpg', 'atlas/img/cp-gastro2.jpg', 'atlas/img/cp-gastro3.jpg', 'atlas/img/cp-onfalocele.jpg', 'atlas/img/cp-onfalocele2.jpg', 'atlas/img/cp-pelviectasia.jpg', 'atlas/img/cc-labio-bilat.jpg', 'atlas/img/cc-paladar-tomo.jpg', 'atlas/img/co-hdc.jpg', 'atlas/img/mb-pliegue.jpg', 'atlas/img/pc-central.jpg', 'atlas/img/dp-au-normal.jpg','atlas/img/ut-lee-a.jpg','atlas/img/ut-lee-b.jpg','atlas/img/ut-ack-a.jpg','atlas/img/ut-ack-b.jpg', 'atlas/img/ut-kar-2.jpg', 'atlas/img/ut-kar-3.jpg', 'atlas/img/ut-kar-4.jpg', 'atlas/img/ut-kar-5.jpg', 'atlas/img/dp-au-ip.jpg', 'atlas/img/dp-au-ip2.jpg', 'atlas/img/dp-au-aedf.jpg', 'atlas/img/dp-au-redf.jpg', 'atlas/img/dp-acm-cef.jpg', 'atlas/img/dp-dv-rev.jpg', 'atlas/img/dp-acm-vaso.jpg', 'atlas/img/dp-acm-psv1.jpg', 'atlas/img/dp-acm-psv2.jpg', 'atlas/img/dp-dv-onda.jpg', 'atlas/img/dp-dv-anat.jpg', 'atlas/img/co-plsvc-4c.jpg', 'atlas/img/co-plsvc-3vv.jpg', 'atlas/img/co-plsvc-3vt.jpg', 'atlas/img/antil-b3.jpg', 'atlas/img/antil-m3.jpg', 'atlas/img/antil-m5.jpg', 'atlas/img/auscities.jpg', 'atlas/img/dermoide.jpg', 'atlas/img/endometrioma.jpg', 'atlas/img/fibroma.jpg', 'atlas/img/hemorragico.jpg', 'atlas/img/hidrosalpinx.jpg', 'atlas/img/iota-b2.jpg', 'atlas/img/iota-b3.jpg', 'atlas/img/iota-b4.jpg', 'atlas/img/iota-b5.jpg', 'atlas/img/iota-m1.jpg', 'atlas/img/iota-m2.jpg', 'atlas/img/iota-m5.jpg', 'atlas/img/iota-m4.jpg', 'atlas/img/orads0.jpg', 'atlas/img/orads1.jpg', 'atlas/musa.html', 'atlas/ieta.html', 'atlas/ila.html', 'atlas/segmentos-utero.html', 'atlas/pas.html', 'atlas/pas-ecografia.html', 'atlas/pas-conducta.html', 'atlas/histerotomia-ward.html', 'atlas/zonas-ureterales.html', 'atlas/suturas-compresivas.html', 'atlas/torniquete-uterino.html', 'atlas/sop-rotterdam.html', 'atlas/tanner.html', 'atlas/eco-11-14.html', 'atlas/biometria-fetal.html', 'atlas/cabeza-cara-fetal.html', 'atlas/marcadores-blandos-2t.html', 'atlas/placenta-cordon-eco.html', 'atlas/corazon-situs.html', 'atlas/columna-pared-cordon.html', 'atlas/placenta-previa.html', 'atlas/vacunas-semaforo.html', 'atlas/atrofia-vulvovaginal.html', 'atlas/thm-tipo-via-momento.html', 'atlas/doppler-fetal.html', 'atlas/pelvis-hodge.html', 'atlas/mecanismo-parto.html', 'atlas/cervicometria.html', 'atlas/pop-q-pesarios.html', 'atlas/suelo-pelvico.html', 'atlas/doppler-rciu.html', 'atlas/doppler-rciu-conducta.html', 'atlas/doppler-simulacion.html', 'atlas/img/doppler-simulacion.webp', 'atlas/bi-rads.html', 'atlas/colposcopia-bethesda.html', 'atlas/endometriosis-idea-enzian.html', 'atlas/straw-10.html', 'atlas/amsel-nugent.html', 'atlas/elegibilidad-anticonceptiva.html', 'atlas/img/musa-adeno.jpg', 'atlas/img/musa-mioma.jpg', 'atlas/img/ieta-trilaminar.jpg', 'atlas/img/pas-saedi.jpg', 'atlas/img/wu-orads2.jpg', 'atlas/img/wu-orads3.jpg', 'atlas/img/wu-orads4.jpg', 'atlas/img/wu-orads5.jpg'];
var DATOS = ['data/version.json', 'data/hc.css', 'data/emergencias.css', 'data/emergencias-es.json', 'data/emergencias-en.json', 'data/emergencias-pt.json',
  'data/hc-es.json', 'data/hc-en.json', 'data/hc-pt.json',
  'data/biblio-hc-es.json', 'data/biblio-hc-en.json', 'data/biblio-hc-pt.json', 'data/biblio-emergencias-es.json', 'data/biblio-emergencias-en.json', 'data/biblio-emergencias-pt.json',
  'data/calculadora.css', 'data/calculadora-es.json', 'data/calculadora-en.json', 'data/calculadora-pt.json',
  'data/biblio-calculadora-es.json', 'data/biblio-calculadora-en.json', 'data/biblio-calculadora-pt.json',
  'data/neonatal.css', 'data/neonatal-es.json', 'data/neonatal-en.json', 'data/neonatal-pt.json',
  'data/biblio-neonatal-es.json', 'data/biblio-neonatal-en.json', 'data/biblio-neonatal-pt.json'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(SHELL).then(function () { return Promise.all(DATOS.map(function (d) { return c.add(d).catch(function () {}); })); });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('cavesal-academy-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function redConTiempo(req, ms) {
  return new Promise(function (ok, mal) {
    var t = setTimeout(function () { mal(new Error('timeout')); }, ms);
    fetch(req, { cache: 'no-cache' }).then(function (r) { clearTimeout(t); ok(r); }, function (er) { clearTimeout(t); mal(er); });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return; // fuentes, verificación de licencia, buscadores externos
  if (u.pathname.indexOf('/data/') >= 0) {
    e.respondWith(redConTiempo(req, 4000).then(function (r) {
      if (r && r.ok) { var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, copia); }); }
      return r;
    }).catch(function () { return caches.match(req).then(function (m) { return m || Response.error(); }); }));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (m) {
    var red = fetch(req).then(function (r) {
      if (r && r.ok) { var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, copia); }); }
      return r;
    }).catch(function () { return m; });
    return m || red;
  }));
});
