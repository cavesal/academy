/* CaVeSal® Academy — Atlas médico: utilidades comunes de las láminas */
(function () {
  'use strict';
  var K = 'cavesal_academy_lang';
  var A = window.Atlas = {};
  A.lang = 'es';
  try { var g = localStorage.getItem(K); if (g === 'en' || g === 'pt') A.lang = g; } catch (e) {}
  A.setLang = function (l) { A.lang = l; try { localStorage.setItem(K, l); } catch (e) {} };
  A.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* láminas publicadas (orden del índice y de la barra) */
  A.LAMINAS = [
    { href: 'iota-terminos.html', t: { es: 'IOTA: términos', en: 'IOTA: terms', pt: 'IOTA: termos' } },
    { href: 'iota-reglas-simples.html', t: { es: 'IOTA: reglas simples B y M', en: 'IOTA: Simple Rules B and M', pt: 'IOTA: regras simples B e M' } },
    { href: 'o-rads.html', t: { es: 'O-RADS US', en: 'O-RADS US', pt: 'O-RADS US' } },
    { href: 'musa.html', t: { es: 'MUSA y miomas FIGO', en: 'MUSA and FIGO fibroids', pt: 'MUSA e miomas FIGO' } },
    { href: 'ieta.html', t: { es: 'IETA: endometrio', en: 'IETA: endometrium', pt: 'IETA: endométrio' } },
    { href: 'ila.html', t: { es: 'ILA y bolsillo máximo', en: 'AFI and deepest pocket', pt: 'ILA e maior bolsão' } },
    { href: 'segmentos-utero.html', t: { es: 'Sectores S1, S2, S3', en: 'Sectors S1, S2, S3', pt: 'Setores S1, S2, S3' } },
    { href: 'pas.html', t: { es: 'Acretismo (PAS)', en: 'Accreta (PAS)', pt: 'Acretismo (PAS)' } },
    { href: 'pas-ecografia.html', t: { es: 'PAS: ecografía S1/S2', en: 'PAS: S1/S2 ultrasound', pt: 'PAS: ultrassom S1/S2' } },
    { href: 'pas-conducta.html', t: { es: 'PAS: OSCS o histerectomía', en: 'PAS: OSCS or hysterectomy', pt: 'PAS: OSCS ou histerectomia' } },
    { href: 'placenta-previa.html', t: { es: 'Placenta previa', en: 'Placenta previa', pt: 'Placenta prévia' } },
    { href: 'histerotomia-ward.html', t: { es: 'Histerotomía y maniobra de Ward', en: 'Hysterotomy and Ward maneuver', pt: 'Histerotomia e manobra de Ward' } },
    { href: 'zonas-ureterales.html', t: { es: 'Zonas de riesgo ureteral', en: 'Ureteral risk zones', pt: 'Zonas de risco ureteral' } },
    { href: 'suturas-compresivas.html', t: { es: 'Suturas compresivas S1/S2', en: 'Compression sutures S1/S2', pt: 'Suturas compressivas S1/S2' } },
    { href: 'torniquete-uterino.html', t: { es: 'Torniquete uterino', en: 'Uterine tourniquet', pt: 'Torniquete uterino' } },
    { href: 'sop-rotterdam.html', t: { es: 'SOP: Rotterdam y mFG', en: 'PCOS: Rotterdam and mFG', pt: 'SOP: Rotterdam e mFG' } },
    { href: 'tanner.html', t: { es: 'Estadios de Tanner', en: 'Tanner stages', pt: 'Estágios de Tanner' } },
    { href: 'eco-11-14.html', t: { es: 'Ecografía 11–14: TN', en: '11–14 scan: NT', pt: 'Ultrassom 11–14: TN' } },
    { href: 'biometria-fetal.html', t: { es: 'Biometría fetal', en: 'Fetal biometry', pt: 'Biometria fetal' } },
    { href: 'cabeza-cara-fetal.html', t: { es: 'Cabeza y cara fetal', en: 'Fetal head and face', pt: 'Cabeça e face fetal' } },
    { href: 'marcadores-blandos-2t.html', t: { es: 'Marcadores blandos 2.º trimestre', en: 'Second-trimester soft markers', pt: 'Marcadores brandos do 2.º trimestre' } },
    { href: 'placenta-cordon-eco.html', t: { es: 'Placenta y cordón: inserción', en: 'Placenta and cord: insertion', pt: 'Placenta e cordão: inserção' } },
    { href: 'corazon-situs.html', t: { es: 'Corazón: cortes, cayados y HDC', en: 'Heart: views, arches and CDH', pt: 'Coração: cortes, arcos e HDC' } },
    { href: 'columna-pared-cordon.html', t: { es: 'Columna, pared, cordón y riñones', en: 'Spine, wall, cord and kidneys', pt: 'Coluna, parede, cordão e rins' } },
    { href: 'vacunas-semaforo.html', t: { es: 'Semáforo de vacunas', en: 'Vaccine traffic light', pt: 'Semáforo de vacinas' } },
    { href: 'atrofia-vulvovaginal.html', t: { es: 'Atrofia vulvovaginal', en: 'Vulvovaginal atrophy', pt: 'Atrofia vulvovaginal' } },
    { href: 'thm-tipo-via-momento.html', t: { es: 'THM: tipo, vía y momento', en: 'MHT: type, route and timing', pt: 'TRH: tipo, via e momento' } },
    { href: 'pelvis-hodge.html', t: { es: 'Pelvis: Hodge y Caldwell-Moloy', en: 'Pelvis: Hodge and Caldwell-Moloy', pt: 'Pelve: Hodge e Caldwell-Moloy' } },
    { href: 'mecanismo-parto.html', t: { es: 'Mecanismo del parto', en: 'Mechanism of labor', pt: 'Mecanismo do parto' } },
    { href: 'cervicometria.html', t: { es: 'Cervicometría', en: 'Cervical length', pt: 'Cervicometria' } },
    { href: 'pop-q-pesarios.html', t: { es: 'POP-Q y pesarios', en: 'POP-Q and pessaries', pt: 'POP-Q e pessários' } },
    { href: 'suelo-pelvico.html', t: { es: 'Suelo pélvico', en: 'Pelvic floor', pt: 'Assoalho pélvico' } },
    { href: 'doppler-fetal.html', t: { es: 'Doppler fetal: AU, ACM, DV, AO', en: 'Fetal Doppler: UA, MCA, DV, OA', pt: 'Doppler fetal: AU, ACM, DV, AO' } },
    { href: 'doppler-rciu.html', t: { es: 'Doppler RCIU: Barcelona', en: 'FGR Doppler: Barcelona', pt: 'Doppler RCF: Barcelona' } },
    { href: 'doppler-simulacion.html', t: { es: 'Doppler: simulación de ondas', en: 'Doppler: waveform simulation', pt: 'Doppler: simulação de ondas' } },
    { href: 'doppler-rciu-conducta.html', t: { es: 'RCIU precoz y tardía: conducta', en: 'Early and late FGR: management', pt: 'RCF precoce e tardia: conduta' } },
    { href: 'bi-rads.html', t: { es: 'BI-RADS', en: 'BI-RADS', pt: 'BI-RADS' } },
    { href: 'colposcopia-bethesda.html', t: { es: 'Colposcopia y Bethesda', en: 'Colposcopy and Bethesda', pt: 'Colposcopia e Bethesda' } },
    { href: 'endometriosis-idea-enzian.html', t: { es: 'Endometriosis: IDEA y #Enzian', en: 'Endometriosis: IDEA and #Enzian', pt: 'Endometriose: IDEA e #Enzian' } },
    { href: 'straw-10.html', t: { es: 'STRAW+10', en: 'STRAW+10', pt: 'STRAW+10' } },
    { href: 'amsel-nugent.html', t: { es: 'Amsel y Nugent', en: 'Amsel and Nugent', pt: 'Amsel e Nugent' } },
    { href: 'elegibilidad-anticonceptiva.html', t: { es: 'Elegibilidad anticonceptiva', en: 'Contraceptive eligibility', pt: 'Elegibilidade anticoncepcional' } },
    { href: 'apgar-neonatal.html', t: { es: 'Puntaje de Apgar', en: 'Apgar score', pt: 'Escore de Apgar' } },
    { href: 'capurro-neonatal.html', t: { es: 'Capurro somático (con dibujos)', en: 'Somatic Capurro (with drawings)', pt: 'Capurro somático (com desenhos)' } },
    { href: 'ballard-neonatal.html', t: { es: 'New Ballard', en: 'New Ballard', pt: 'New Ballard' } },
    { href: 'ortolani-barlow.html', t: { es: 'Ortolani y Barlow', en: 'Ortolani and Barlow', pt: 'Ortolani e Barlow' } },
    { href: 'malformaciones-miembros.html', t: { es: 'Malformaciones de miembros', en: 'Limb malformations', pt: 'Malformações de membros' } },
    { href: 'ictericia-visual.html', t: { es: 'Ictericia y fototerapia', en: 'Jaundice and phototherapy', pt: 'Icterícia e fototerapia' } },
    { href: 'lactancia-canguro.html', t: { es: 'Agarre al pecho y método canguro', en: 'Breastfeeding latch and kangaroo care', pt: 'Pega na mama e método canguru' } },
    { href: 'cuidados-piel-rn.html', t: { es: 'Piel, cráneo, cordón y eliminaciones', en: 'Skin, skull, cord and elimination', pt: 'Pele, crânio, cordão e eliminações' } }
  ];
  A.nav = function (el, actual) {
    if (!el) return;
    el.innerHTML = A.LAMINAS.map(function (x) {
      return '<a href="' + x.href + '"' + (x.href === actual ? ' aria-current="page"' : '') + '>' + A.esc(x.t[A.lang]) + '</a>';
    }).join('');
  };

  /* créditos de imágenes reales (licencias libres con uso comercial) */
  A.CRED = {
    moroNT: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Nuchal_translucency_Dr._Wolfgang_Moroder.jpg' },
    moroEd: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Nuchal_edema_in_Down_Syndrome_Dr._W._Moroder.jpg' },
    moroBan: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Banana_sign_at_16_weeks_Ultrasound_by_Dr._Wolfgang_Moroder.jpg' },
    moroCer: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Cervelletto_e_cisterna_magna_ecografia_ad_ultrasuoni_Dr._Wolfgang_Moroder.jpg' },
    moroHpe: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Holoprosencephaly_fetus_14_weeks_US_by_Dr._W._Moroder.jpg' },
    moroSpi: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Spina_bifida_lombare_sagittale.jpg' },
    moroNF: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Nuchal_fold_measurement_on_the_TC_plane_Dr._Moroder.jpg' },
    moroPla: { txt: 'Wolfgang Moroder · Wikimedia Commons · CC BY-SA 3.0 (cropped)', url: 'https://commons.wikimedia.org/wiki/File:Human_placenta_umbilical_cord_Ultrasound_by_Dr._W._Moroder.jpg' },
    arrietaGas: { txt: 'Arrieta Navarro JC et al. · J Surg Case Rep 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.1093/jscr/rjag981' },
    morozovGas: { txt: 'Morozov D et al. · Children 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.3390/children13030408' },
    jainOmf: { txt: 'Jain D et al. · Cureus 2026 · CC BY 4.0', url: 'https://doi.org/10.7759/cureus.107713' },
    cuboOmf: { txt: 'Cubo AM et al. · Case Rep Med 2020 · CC BY 4.0', url: 'https://doi.org/10.1155/2020/4578912' },
    farlaPyel: { txt: 'Farladansky-Gershnabel S et al. · Children 2023 · CC BY 4.0', url: 'https://doi.org/10.3390/children10020407' },
    fujitoCleft: { txt: 'Fujito H et al. · Cureus 2025 · CC BY 4.0 (redimensionada)', url: 'https://doi.org/10.7759/cureus.79323' },
    mimGas: { txt: 'Mme Mim · Wikimedia Commons · CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Gastrochisis_0001.jpg' },
    nairUA: { txt: 'Nair AK et al. · Cureus 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.7759/cureus.113984' },
    oforiUA: { txt: 'Ofori et al. · Cureus 2026 · CC BY 4.0', url: 'https://doi.org/10.7759/cureus.110982' },
    srisuHF: { txt: 'Srisupundit K, Luewan S, Tongsong T · Diagnostics 2023 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.3390/diagnostics13040779' },
    saACM: { txt: 'Sá MI, Illa M, Guedes-Martins L · Diagnostics 2026 · CC BY 4.0', url: 'https://doi.org/10.3390/diagnostics16020214' },
    ochiengACM: { txt: 'Ochieng et al. · Pan Afr Med J 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.11604/pamj.2026.53.167.51257' },
    aktasDV: { txt: 'Ankara Aktas et al. · Diagnostics 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.3390/diagnostics16101488' },
    deckxDV: { txt: 'Deckx et al. · Cureus 2026 · CC BY 4.0', url: 'https://doi.org/10.7759/cureus.106678' },
    abePL: { txt: 'Abe et al. · Cureus 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.7759/cureus.115622' },
    weiPL: { txt: 'Wei et al. · Front Med 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.3389/fmed.2026.1743489' },
    leeUA: { txt: 'Lee et al. · Diagnostics 2025 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.3390/diagnostics15020233' },
    karUA: { txt: 'Karpagam RK et al. · Cureus 2024 · CC BY 4.0 (redimensionada)', url: 'https://doi.org/10.7759/cureus.63591' },
    ackahUA: { txt: 'Ackah JA et al. · Arch Gynecol Obstet 2026 · CC BY 4.0 (recortada)', url: 'https://doi.org/10.1007/s00404-026-08503-2' },
    dawes: { txt: 'Dr Laughlin Dawes · Wikimedia Commons · CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Cdh0002.jpg' },
    antil: { txt: 'Antil N, et al. Abdom Radiol 2022;47(9):3318. CC BY 4.0', url: 'https://doi.org/10.1007/s00261-022-03580-8' },
    wu: { txt: 'Wu L, Wu Y, et al. J Clin Med 2026;15(17):6717. CC BY 4.0', url: 'https://doi.org/10.3390/jcm15176717' },
    hagg: { txt: 'Mikael Häggström · Wikimedia Commons · CC0', url: '' },
    heil: { txt: 'James Heilman, MD · Wikimedia Commons · CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Auscities.PNG' },
    mim: { txt: 'Mme Mim · Wikimedia Commons · CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Fibroma_in_US.jpg' },
    iota: { txt: 'Timmerman D, et al. UOG 2026;67(5):702. CC BY 4.0', url: 'https://doi.org/10.1002/uog.70191' },
    hou: { txt: 'Hou L, et al. Front Oncol 2026;16:1721601. CC BY 4.0', url: 'https://doi.org/10.3389/fonc.2026.1721601' },
    roman: { txt: 'Román Cataña EA, et al. J Surg Case Rep 2026;(4):rjag297. CC BY 4.0', url: 'https://doi.org/10.1093/jscr/rjag297' },
    haggcl: { txt: 'Mikael Häggström · Wikimedia Commons · CC0', url: 'https://commons.wikimedia.org/wiki/File:Ultrasonography_of_corpus_luteum.jpg' },
    haggad: { txt: 'Mikael Häggström · Wikimedia Commons · CC0', url: 'https://commons.wikimedia.org/wiki/File:Linear_striations_of_adenomyosis.jpg' },
    haggmi: { txt: 'Mikael Häggström · Wikimedia Commons · CC0', url: 'https://commons.wikimedia.org/wiki/File:Subserosal_uterine_fibroid.png' },
    haggtri: { txt: 'Mikael Häggström · Wikimedia Commons · CC0', url: 'https://commons.wikimedia.org/wiki/File:Triple-line_endometrium.jpg' },
    saedi: { txt: 'Saedi N, et al. Case Rep Obstet Gynecol 2026:9537307. CC BY 4.0', url: 'https://doi.org/10.1155/crog/9537307' },
    ekem: { txt: 'Ekem · Wikimedia Commons · CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Hydrosalpinx_(left).jpg' }
  };

  /* dibujos didácticos propios (vectores CaVeSal®), estilo ecográfico */
  function S(k, cuerpo, rot) {
    return '<svg class="dib" viewBox="0 0 200 140" role="img" aria-hidden="true"><defs>' +
      '<radialGradient id="st' + k + '" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#8d939a"/><stop offset="1" stop-color="#34383d"/></radialGradient>' +
      '<linearGradient id="sh' + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".92"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>' +
      '</defs><rect width="200" height="140" rx="10" fill="#101317"/>' + cuerpo.replace(/#ST/g, 'url(#st' + k + ')').replace(/#SH/g, 'url(#sh' + k + ')') +
      (rot ? '<text x="192" y="132" text-anchor="end" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#ffd166">' + rot + '</text>' : '') + '</svg>';
  }
  var EST = '<ellipse cx="100" cy="68" rx="88" ry="60" fill="#ST"/>';
  var PARED = 'fill="#050607" stroke="#dfe3e8" stroke-width="2.2"';
  var SOL = 'fill="#9aa1a8" stroke="#c9ced4" stroke-width="1"';
  function color(pts, r) { return pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 3.2) + '" fill="' + (i % 2 ? '#2f7dff' : '#ff3b30') + '"/>'; }).join(''); }
  var SECTOR = '<path d="M40 128 L70 18 Q100 8 130 18 L160 128" fill="none" stroke="#3ddc84" stroke-width="1.2" stroke-dasharray="4 3"/>';
  A.DIB = {
    b1: function () { return S('b1', EST + '<ellipse cx="100" cy="68" rx="54" ry="38" ' + PARED + '/>', 'B1'); },
    b2: function () { return S('b2', EST + '<ellipse cx="100" cy="68" rx="56" ry="40" ' + PARED + '/>' +
      '<path d="M154 58 Q142 66 154 78 Z" ' + SOL + '/><path d="M134 92 L150 82" stroke="#ffd166" stroke-width="1.5"/>' +
      '<text x="104" y="104" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffd166">&lt;7 mm</text>', 'B2'); },
    b3: function () { return S('b3', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#ST"/>' +
      '<path d="M66 54 L134 54 L172 132 L28 132 Z" fill="#SH"/>' +
      '<path d="M84 60 L70 132 M100 60 L100 132 M116 60 L130 132" stroke="#000" stroke-width="5" opacity=".5"/>' +
      '<ellipse cx="100" cy="44" rx="38" ry="22" fill="#d9dde2"/><ellipse cx="96" cy="40" rx="20" ry="10" fill="#f4f6f8"/>', 'B3'); },
    b4: function () { return S('b4', EST + '<rect x="30" y="26" width="140" height="86" rx="40" ' + PARED + '/>' +
      '<path d="M76 28 Q72 70 80 110 M124 28 Q130 70 118 110 M78 70 Q100 64 126 72" stroke="#dfe3e8" stroke-width="1.6" fill="none"/>' +
      '<path d="M30 122 L170 122" stroke="#ffd166" stroke-width="1.3" marker-end="none"/><text x="70" y="136" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffd166">&lt;100 mm</text>', 'B4'); },
    b5: function () { return S('b5', EST + SECTOR + '<ellipse cx="100" cy="72" rx="50" ry="36" ' + PARED + '/>', 'CS 1'); },
    m1: function () { return S('m1', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#2b2f34"/>' +
      '<path d="M48 70 Q40 40 66 34 Q76 18 98 30 Q122 16 136 36 Q162 40 154 64 Q170 84 148 98 Q140 122 112 112 Q94 128 76 110 Q46 112 52 92 Q34 82 48 70 Z" fill="#7f868e" stroke="#b5bbc2" stroke-width="1.4"/>' +
      '<circle cx="80" cy="60" r="7" fill="#5d636a"/><circle cx="118" cy="80" r="9" fill="#5d636a"/><circle cx="104" cy="52" r="4" fill="#a3a9b0"/><circle cx="90" cy="92" r="5" fill="#a3a9b0"/>', 'M1'); },
    m2: function () { return S('m2', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#3a3e44"/>' +
      '<path d="M20 30 Q100 6 180 30 L180 120 Q100 136 20 120 Z" fill="#030405"/>' +
      '<path d="M60 120 Q52 70 80 52 Q100 40 120 52 Q148 70 140 120 Z" fill="#8d939a" stroke="#c9ced4" stroke-width="1.4"/>' +
      '<path d="M86 118 Q84 82 100 70 Q116 82 114 118" fill="none" stroke="#c9ced4" stroke-width="1.6"/>' +
      '<path d="M150 50 Q166 56 160 70 Q150 64 150 50 Z" fill="#6b7178"/>', 'M2'); },
    m3: function () { return S('m3', EST + '<ellipse cx="100" cy="68" rx="60" ry="42" ' + PARED + '/>' +
      '<path d="M62 46 Q72 52 68 62 Q58 58 62 46 Z M96 27 Q106 36 98 46 Q88 38 96 27 Z M138 44 Q130 54 138 62 Q148 56 138 44 Z M76 106 Q82 94 94 100 Q88 110 76 106 Z M124 104 Q126 90 138 94 Q136 106 124 104 Z" ' + SOL + '/>', '≥4'); },
    m4: function () { return S('m4', '<rect x="6" y="8" width="188" height="110" rx="46" ' + PARED + '/>' +
      '<path d="M50 10 Q60 60 44 116 M96 8 Q86 64 104 118 M146 10 Q136 60 150 116 M8 62 Q50 54 98 66 Q140 74 192 60" stroke="#dfe3e8" stroke-width="2.4" fill="none"/>' +
      '<path d="M92 50 Q86 60 96 74 Q112 80 112 64 Q118 54 104 50 Q98 42 92 50 Z M140 72 Q132 82 142 92 Q156 96 154 82 Q160 72 140 72 Z" ' + SOL + '/>' +
      '<text x="12" y="134" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#ffd166">≥100 mm</text>', 'M4'); },
    m5: function () { return S('m5', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#2b2f34"/>' + SECTOR +
      '<ellipse cx="100" cy="72" rx="56" ry="42" fill="#868d95"/>' +
      color([[70,60],[82,52],[96,64],[110,50],[124,62],[132,78],[118,86],[104,80],[90,92],[76,82],[66,74],[100,100],[114,104],[86,66],[120,72],[94,48],[138,64],[60,88]], 4), 'CS 4'); },
    o0: function () { return S('o0', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#ST"/>' +
      '<ellipse cx="100" cy="76" rx="44" ry="30" fill="#050607" opacity=".55"/>' +
      '<path d="M60 10 L140 10 L170 130 L30 130 Z" fill="#000" opacity=".75"/>' +
      '<text x="100" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-size="40" font-weight="900" fill="#ffd166">?</text>', '0'); },
    o1: function () { return S('o1', EST + '<circle cx="72" cy="60" r="12" fill="#050607"/><circle cx="104" cy="50" r="9" fill="#050607"/><circle cx="128" cy="74" r="13" fill="#050607"/><circle cx="92" cy="86" r="8" fill="#050607"/><circle cx="116" cy="96" r="6" fill="#050607"/>', '≤3 cm'); },
    o2: function () { return S('o2', EST + '<ellipse cx="100" cy="68" rx="56" ry="40" ' + PARED + '/>', '<10 cm'); },
    o3: function () { return S('o3', EST + '<rect x="34" y="28" width="132" height="82" rx="38" ' + PARED + '/>' +
      '<path d="M84 30 Q78 70 88 108 M86 68 Q120 60 164 70" stroke="#dfe3e8" stroke-width="1.6" fill="none"/>' + color([[60,40]], 2.6), 'CS 2'); },
    o4: function () { return S('o4', EST + SECTOR + '<ellipse cx="100" cy="70" rx="58" ry="40" ' + PARED + '/>' +
      '<path d="M100 110 Q86 96 92 84 Q100 76 108 84 Q116 96 100 110 Z" ' + SOL + '/>' + color([[98,90],[104,96]], 2.6), 'CS 2'); },
    o5: function () { return S('o5', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#3a3e44"/><path d="M14 112 Q100 140 186 112 L186 126 L14 126 Z" fill="#030405"/>' +
      '<rect x="26" y="20" width="148" height="88" rx="36" ' + PARED + '/>' +
      '<path d="M74 22 Q82 64 70 106 M128 22 Q120 64 134 106" stroke="#dfe3e8" stroke-width="2" fill="none"/>' +
      '<path d="M84 46 Q76 64 90 86 Q114 92 118 70 Q124 50 104 44 Q92 36 84 46 Z" fill="#868d95"/>' + color([[92,58],[104,52],[110,66],[98,74],[106,82],[90,70]], 3.4), 'CS 3–4'); }
  };

  /* láminas MUSA, IETA y PAS: dibujos propios */
  var LENS = 'M28 70 Q100 38 172 70 Q100 102 28 70Z';
  function puntos(n, seed) { var p = [], x = seed || 7; for (var i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; var a = x / 233280; x = (x * 9301 + 49297) % 233280; var b = x / 233280; p.push([44 + a * 112, 60 + b * 20]); } return p; }
  A.DIB.end = function (k, big) {
    var e = '', ut = '<ellipse cx="100" cy="70" rx="92" ry="60" fill="#ST"/>', base = '<path d="' + LENS + '" fill="#cfd4d9"/>';
    var mid = '<path d="M34 70 L166 70" stroke="#f4f6f8" stroke-width="2"/>';
    switch (k) {
      case 'hiper': e = base; break;
      case 'iso': e = '<path d="' + LENS + '" fill="#8d939a" stroke="#c9ced4" stroke-width="1"/>'; break;
      case 'hipo': e = '<path d="' + LENS + '" fill="#30353a" stroke="#c9ced4" stroke-width="1"/>'; break;
      case 'tri': e = '<path d="' + LENS + '" fill="#30353a" stroke="#eef1f4" stroke-width="2.6"/>' + mid; break;
      case 'het': e = base + puntos(14, 3).map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (3 + i % 3) + '" fill="' + (i % 2 ? '#7d848c' : '#eef1f4') + '"/>'; }).join(''); break;
      case 'qreg': e = base + '<circle cx="70" cy="68" r="5" fill="#050607"/><circle cx="104" cy="72" r="6" fill="#050607"/><circle cx="134" cy="67" r="4" fill="#050607"/>'; break;
      case 'qirr': e = base + '<path d="M62 64 l8 -2 l2 6 l-4 6 l-7 -3z M98 66 l9 1 l-1 9 l-9 1 l2 -5z M128 62 l7 3 l-3 8 l-6 -4z" fill="#050607"/>'; break;
      case 'lin': e = base + mid; break;
      case 'nolin': e = base + '<path d="M34 70 Q60 62 86 70 Q112 78 138 70 Q152 66 166 70" stroke="#050607" stroke-width="1.6" fill="none"/>'; break;
      case 'irr': e = base + '<path d="M34 70 l12 -4 l10 7 l12 -6 l10 8 l12 -7 l10 6 l12 -5 l10 6 l12 -4 l10 2" stroke="#050607" stroke-width="1.6" fill="none"/>'; break;
      case 'nodef': e = base; break;
      case 'brillo': e = base + '<ellipse cx="100" cy="70" rx="26" ry="12" fill="#9aa1a8" stroke="#ffffff" stroke-width="2.4"/>'; break;
      case 'ureg': e = '<path d="' + LENS + '" fill="#cfd4d9" stroke="#30353a" stroke-width="3"/>'; break;
      case 'uirr': e = '<path d="M28 70 l10 -6 l8 2 l10 -8 l10 3 l10 -7 l12 2 l10 -5 l12 4 l10 -3 l10 5 l10 3 l10 6 l10 4 l-10 4 l-10 6 l-12 4 l-10 -2 l-12 6 l-10 -3 l-12 5 l-10 -4 l-10 3 l-10 -5 l-8 -3z" fill="#cfd4d9" stroke="#30353a" stroke-width="2.4"/>'; break;
      case 'uint': e = '<path d="' + LENS + '" fill="#cfd4d9" stroke="#30353a" stroke-width="3" stroke-dasharray="40 10 70 14 200"/><path d="M96 46 l6 -10 l6 10" fill="#cfd4d9"/>'; break;
      case 'undef': e = '<path d="' + LENS + '" fill="#b5bbc1" filter="url(#bl' + k + ')"/>'; break;
      case 'cs1': case 'cs2': case 'cs3': case 'cs4': var n = { cs1: 0, cs2: 3, cs3: 8, cs4: 16 }[k]; e = base + color(puntos(n, 11), 3); break;
      case 'vd': e = base + '<path d="M100 110 L100 72 M100 80 L86 68 M100 76 L114 66" stroke="#ff3b30" stroke-width="2.4" fill="none"/>'; break;
      case 'mf': e = base + '<path d="M100 110 L100 90 M100 90 L76 66 M100 90 L92 64 M100 90 L110 64 M100 90 L126 68" stroke="#ff3b30" stroke-width="2" fill="none"/>'; break;
      case 'mm': e = base + '<path d="M60 104 L66 70 M100 110 L98 68 M140 104 L132 70" stroke="#ff3b30" stroke-width="2" fill="none"/><path d="M80 106 L82 72 M120 106 L116 70" stroke="#2f7dff" stroke-width="2" fill="none"/>'; break;
      case 'disp': e = base + color(puntos(7, 5), 2.6); break;
      case 'circ': e = base + '<ellipse cx="100" cy="70" rx="24" ry="11" fill="#9aa1a8"/><ellipse cx="100" cy="70" rx="28" ry="14" fill="none" stroke="#ff3b30" stroke-width="2" stroke-dasharray="7 4"/><ellipse cx="100" cy="70" rx="28" ry="14" fill="none" stroke="#2f7dff" stroke-width="2" stroke-dasharray="4 7" stroke-dashoffset="5"/>'; break;
    }
    var f = k === 'undef' ? '<filter id="bl' + k + '"><feGaussianBlur stdDeviation="3"/></filter>' : '';
    return S('e' + k + (big ? 'B' : ''), (f ? '<defs>' + f + '</defs>' : '') + ut + e, big ? 'IETA' : '');
  };
  A.DIB.endMed = function (dl, liq) {
    return '<svg class="eco" viewBox="0 0 360 170" role="img"><rect width="360" height="170" rx="12" fill="#11161b"/>' +
      '<ellipse cx="96" cy="86" rx="84" ry="62" fill="#767d85"/><path d="M28 86 Q96 52 164 86 Q96 120 28 86Z" fill="#cfd4d9"/>' +
      '<path d="M96 66 L96 106" stroke="#ffd166" stroke-width="2"/><path d="M90 66 L102 66 M90 106 L102 106" stroke="#ffd166" stroke-width="2"/><text x="96" y="160" fill="#ffd166" font-size="11" font-weight="800" text-anchor="middle">' + A.esc(dl) + '</text>' +
      '<ellipse cx="270" cy="86" rx="84" ry="62" fill="#767d85"/><path d="M202 86 Q270 48 338 86 Q270 124 202 86Z" fill="#cfd4d9"/><path d="M226 86 Q270 74 314 86 Q270 98 226 86Z" fill="#050607"/>' +
      '<path d="M270 66 L270 79 M270 93 L270 106" stroke="#ffd166" stroke-width="2"/><path d="M264 66 L276 66 M264 79 L276 79 M264 93 L276 93 M264 106 L276 106" stroke="#ffd166" stroke-width="2"/>' +
      '<text x="270" y="160" fill="#ffd166" font-size="11" font-weight="800" text-anchor="middle">a + b · ' + A.esc(liq) + ' ✕</text></svg>';
  };
  A.DIB.musaL = function () { return S('ml', '<ellipse cx="100" cy="72" rx="90" ry="58" fill="#ST"/><path d="' + LENS + '" fill="#cfd4d9" transform="translate(0 2)"/>' +
    '<path d="M70 62 L64 34 M92 60 L90 28 M114 60 L120 30 M136 64 L146 40 M80 82 L74 108 M120 82 L128 110" stroke="#eef1f4" stroke-width="2.6"/>', 'MUSA'); };
  A.DIB.musaM = function () { return S('mm', '<ellipse cx="80" cy="74" rx="66" ry="50" fill="#ST"/><path d="M30 74 Q80 52 130 74 Q80 96 30 74Z" fill="#cfd4d9"/>' +
    '<circle cx="150" cy="56" r="34" fill="#8d939a" stroke="#dfe3e8" stroke-width="2"/><path d="M134 34 L126 18 M150 30 L150 12 M166 34 L176 18" stroke="#000" stroke-width="5" opacity=".45"/>' +
    '<circle cx="150" cy="56" r="38" fill="none" stroke="#ff3b30" stroke-width="2" stroke-dasharray="6 5"/>', 'FIGO 6'); };
  A.DIB.pasL = function () { return S('pl', '<rect x="10" y="10" width="180" height="120" rx="8" fill="#2b2f34"/>' +
    '<path d="M10 92 Q100 70 190 92 L190 130 L10 130Z" fill="#767d85"/><path d="M10 40 Q100 20 190 40 L190 92 Q100 70 10 92Z" fill="#9aa1a8"/>' +
    '<ellipse cx="60" cy="62" rx="14" ry="8" fill="#050607"/><ellipse cx="104" cy="54" rx="18" ry="9" fill="#050607"/><ellipse cx="148" cy="64" rx="12" ry="7" fill="#050607"/><path d="M80 80 Q100 74 120 80" stroke="#050607" stroke-width="4" fill="none"/>' +
    '<path d="M10 104 Q100 84 190 104" stroke="#3ddc84" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>', 'PAS'); };

  A.RECORTE = { es: 'Recortada.', en: 'Cropped.', pt: 'Recortada.' };

  /* galería: items = [{img, c: clave de crédito, url?: enlace propio, t: {es:[título, texto], ...}}] */
  A.galeria = function (el, items) {
    el.innerHTML = items.map(function (x) {
      var c = A.CRED[x.c], u = x.url || c.url, t = x.t[A.lang];
      return '<figure><img src="img/' + x.img + '.jpg" alt="' + A.esc(t[0]) + '" loading="lazy">' +
        '<figcaption><b>' + A.esc(t[0]) + '</b>' + A.esc(t[1]) +
        '<span class="cred">' + (u ? '<a href="' + u + '" target="_blank" rel="noopener">' + A.esc(c.txt) + '</a>' : A.esc(c.txt)) + '. ' + A.RECORTE[A.lang] + '</span></figcaption></figure>';
    }).join('');
  };

  A.textos = function (UI) {
    var u = UI[A.lang];
    document.documentElement.lang = A.lang;
    document.querySelectorAll('[data-t]').forEach(function (n) { var k = n.getAttribute('data-t'); if (u[k]) n.textContent = u[k]; });
    document.querySelectorAll('.idi button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === A.lang); });
    return u;
  };
  A.panel = function (el, titulo, parrafos, vacio) {
    if (!titulo) { el.innerHTML = '<p class="vacio">' + A.esc(vacio) + '</p>'; return; }
    el.innerHTML = '<h3>' + A.esc(titulo) + '</h3>' + parrafos.map(function (p) { return '<p>' + A.esc(p) + '</p>'; }).join('');
  };

  /* filas de tabla clicables con detalle (todas las láminas) */
  var HINT = { es: 'Tocá una fila para ver el detalle.', en: 'Tap a row to see the details.', pt: 'Toque uma linha para ver o detalhe.' };
  function prepTablas() {
    document.querySelectorAll('section.lam table.tb').forEach(function (t) {
      if (t.dataset.fx === A.lang && t.querySelector('tbody tr[tabindex]')) return;
      t.dataset.fx = A.lang;
      t.querySelectorAll('tbody tr').forEach(function (r) { r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button'); r.classList.add('fila'); });
      var cont = t.closest('.scroll, .tab2') || t;
      var h = cont.previousElementSibling && cont.previousElementSibling.classList.contains('hint') ? cont.previousElementSibling : null;
      if (!h) { h = document.createElement('p'); h.className = 'hint'; cont.parentNode.insertBefore(h, cont); }
      h.textContent = HINT[A.lang];
      var ex = cont.nextElementSibling;
      if (!ex || !ex.classList.contains('exp-fila')) { ex = document.createElement('div'); ex.className = 'exp exp-fila'; ex.setAttribute('aria-live', 'polite'); cont.parentNode.insertBefore(ex, cont.nextSibling); }
      ex.hidden = true; ex.innerHTML = '';
    });
  }
  function abrirFila(r) {
    var t = r.closest('table'), cont = t.closest('.scroll, .tab2') || t, ex = cont.nextElementSibling;
    var hs = [].slice.call(t.querySelectorAll('thead th')).map(function (x) { return x.textContent.trim(); });
    var cs = [].slice.call(r.children);
    t.querySelectorAll('tbody tr').forEach(function (x) { x.classList.toggle('on', x === r); });
    var tit = cs[0].textContent.trim();
    ex.hidden = false;
    ex.innerHTML = '<h3>' + A.esc(tit) + '</h3>' + cs.slice(1).map(function (c, i) { return '<p><b>' + A.esc(hs[i + 1] || '') + (hs[i + 1] ? ': ' : '') + '</b>' + A.esc(c.textContent.trim()) + '</p>'; }).join('');
  }
  document.addEventListener('click', function (ev) { var r = ev.target.closest && ev.target.closest('section.lam table.tb tbody tr'); if (r) abrirFila(r); });
  document.addEventListener('keydown', function (ev) { var r = ev.target.closest && ev.target.closest('tr.fila'); if (r && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); abrirFila(r); } });
  if (window.MutationObserver) { var mo = new MutationObserver(function () { mo.disconnect(); prepTablas(); obs(); }); var obs = function () { var m = document.querySelector('main'); if (m) mo.observe(m, { childList: true, subtree: true }); }; document.addEventListener('DOMContentLoaded', function () { prepTablas(); obs(); }); }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(function () {});
})();
