/* CaVeSal® Academy — Medical Education
   Sitio puente: lee las guías espejadas (data/) de Historia Clínica y Emergencias.
   Nadie edita data/ a mano: lo genera scripts/espejo.mjs cada día. */
(function () {
  'use strict';

  /* ================= configuración ================= */
  var LICENSE_API = 'https://script.google.com/macros/s/AKfycbzMHJG48y5W0sIadQxrrFx78Toge2FRBIMRDqKe5GQmvmnpDory1ftALVfJCvZX2WK6/exec';
  var GUMROAD = 'https://cavesal.gumroad.com/l/cavesal';
  var K_LIC = 'cavesal_academy_licencia';
  var K_CLAVE = 'cavesal_academy_clave';
  var K_IA_PASE = 'cavesal_academy_ia_pase';
  var K_LANG = 'cavesal_academy_lang';
  // claves Full ya activadas en las otras apps del mismo dominio (cavesal.app)
  var CLAVES_APPS = ['cavesal_full_unlocked', 'cavesal_emerg_full_unlocked', 'cavesal_hc_full_unlocked', 'cavesal_gyn_full_unlocked'];
  var REVERIFICAR_MS = 3 * 864e5;
  var GRACIA_MS = 7 * 864e5;
  var APPS = {
    calc: 'https://cavesal.app/full/',
    hc: 'https://historia.cavesal.app/',
    em: 'https://cavesal.app/cavesal-emergencias/full/',
    gyn: 'https://cavesal.app/cavesal-gyn/full/',
    neo: 'https://tiny-steps-care-compass.lovable.app/',
    ia: 'https://ia.cavesal.app/chat.html'
  };

  /* ================= textos de la interfaz ================= */
  var T = {
    es: {
      lema: 'Medical Education', navHC: 'Guías HC', navEM: 'Emergencias', navCA: 'Calculadora', navBib: 'Biblioteca', navArt: 'Artículos', buscar: 'Buscar',
      offline: 'Sin conexión — estás viendo la última copia guardada de las guías.',
      pieTexto: 'Material de formación para profesionales de la salud. Las guías se mantienen en su app de origen y se copian aquí automáticamente.',
      sync: 'Guías sincronizadas el', inicio: 'Inicio',
      heroTit: 'Todas las guías CaVeSal® en un solo lugar',
      heroTxt: 'Historia Clínica, Emergencias Obstétricas y Calculadora Prenatal, con un buscador común, la bibliografía completa y acceso directo a la literatura científica.',
      heroPh: 'Buscar en todas las guías (ej.: sulfato de magnesio, HELLP, Bishop)',
      secGuias: 'Guías', secHerr: 'Herramientas', secProx: 'Próximamente', secApps: 'Volver a mis apps',
      hcTit: 'Guías de Historia Clínica', hcTxt: 'Referencia completa de la Historia Clínica: obstetricia, ginecología, preconcepcional y estudios.',
      emTit: 'Guías de Emergencias Obstétricas', emTxt: 'Protocolos por código y pestaña, con tablas, algoritmos y fuentes.',
      guias: 'guías', capitulos: 'capítulos', fichas: 'fichas', pestanas: 'pestañas',
      busTit: 'Buscador común', busTxt: 'Busca a la vez en Historia Clínica, Emergencias y Calculadora.',
      bibTit: 'Biblioteca', bibTxt: 'Bibliografía completa de cada app, con enlaces a las fuentes.',
      artTit: 'Artículos científicos', artTxt: 'PubMed, Cochrane, Epistemonikos, LILACS y más, con guías oficiales.',
      atlasTit: 'Atlas médico', atlasTxt: 'IOTA, O-RADS, MUSA, IETA, ILA, sectores vasculares del útero, acretismo (PAS) y hemorragia posparto quirúrgica (Ward, uréter, suturas compresivas, torniquete), SOP, Tanner y ecografía obstétrica (TN, biometría, cabeza, corazón, columna, pared y cordón), y neonatología (Apgar, Capurro, Ballard, Ortolani, ictericia, lactancia, piel del RN), con esquemas propios, imágenes reales y clasificaciones.',
      clasTit: 'Tablas y clasificaciones', clasTxt: 'Escalas y clasificaciones de consulta rápida, con su fuente.',
      calc: 'Calculadora Prenatal', hc: 'Historia Clínica', em: 'Emergencias Obstétricas', gyn: 'CaVeSal® GYN', neo: 'CaVeSal® Neonatal', navNE: 'Neonatal', neTit: 'Guías de Neonatal y Primera Infancia', neTxt: 'Atención del recién nacido, reanimación, ictericia, seguimiento, neurodesarrollo, vacunas y calculadora pediátrica, con sus fuentes.', neBajada: 'Las pestañas de la guía de CaVeSal® Neonatal y Primera Infancia. Contenido pendiente de revisión clínica.', origenNE: 'Copia fiel de la guía de CaVeSal® Neonatal y Primera Infancia.', bibNE: 'Bibliografía — Neonatal y Primera Infancia',
      hcBajada: 'Elegí un capítulo. El contenido es el mismo que el de la Historia Clínica, en el idioma seleccionado.',
      caTit: 'Guía de la Calculadora Prenatal', caTxt: 'Criterios, umbrales y conductas que usa la Calculadora, con su fuente.', caBajada: 'Las 8 áreas de la guía de la Calculadora Prenatal. Lo que ya está en la Historia Clínica se enlaza, no se repite.', origenCA: 'Copia fiel de la guía de la Calculadora Prenatal CaVeSal®.', bibCA: 'Bibliografía — Calculadora Prenatal',
      emBajada: 'Las 16 pestañas de la guía de Emergencias Obstétricas, con el color de cada código.',
      indice: 'Índice', otrosCap: 'Otros capítulos', otrasPest: 'Otras pestañas', irA: 'Ir a…',
      soloEs: 'Las guías de Emergencias están disponibles solo en español.', soloEsBib: 'Esta bibliografía todavía no está en tu idioma; se muestra en español.',
      origenHC: 'Copia fiel de las guías de la Historia Clínica CaVeSal®.',
      origenEM: 'Copia fiel de la guía de Emergencias Obstétricas CaVeSal®.',
      verOriginal: 'Ver en la app original',
      busPh: 'Escribí un término clínico', todo: 'Todo', resultados: 'resultados', resultado: 'resultado',
      sinRes: 'No encontramos coincidencias. Probá con otro término o buscá en artículos científicos.',
      escribe: 'Escribí al menos 2 letras para buscar.', buscarArt: 'Buscar en artículos',
      bibBajada: 'Fuentes académicas, guías internacionales y normativas que respaldan cada app.',
      bibHC: 'Bibliografía — Historia Clínica', bibEM: 'Bibliografía — Emergencias Obstétricas',
      artBajada: 'Escribí el tema y elegí dónde buscar. Se abre en una pestaña nueva. Para más resultados, escribí en inglés.',
      artPh: 'Ej.: magnesium sulfate neuroprotection preterm',
      pubmed: 'Literatura biomédica indexada (NLM / NIH).', consensus: 'Respuestas basadas en estudios, con resumen de la evidencia.', scholar: 'Artículos, tesis, libros y citas.', sdir: 'Revistas y libros de Elsevier; resúmenes libres, texto completo según acceso.', redalyc: 'Revistas de acceso abierto de América Latina, España y Portugal.', scopus: 'Base de citas de Elsevier; requiere acceso institucional.', wos: 'Base de citas de Clarivate; requiere acceso institucional. Se abre su buscador.', artTipT: 'Antes de citar:', artTip: 'revisá la revista, los autores, la metodología y la fecha, y citá la fuente original.',
      cochrane: 'Revisiones sistemáticas Cochrane.', episte: 'Evidencia de revisiones sistemáticas, en español.', lilacs: 'Literatura latinoamericana (BVS / OPS).', trip: 'Guías y evidencia en una sola búsqueda.', epmc: 'Artículos con mucho texto completo gratuito.',
      volverA: 'Volver a', motTit: 'Buscar artículos', guiTit: 'Guías y fuentes oficiales', guiTxt: 'Accesos directos a las páginas oficiales. Los documentos se abren en su sitio de origen, siempre en la versión vigente.',
      gPy: 'Paraguay', gInt: 'Organismos internacionales', gSoc: 'Sociedades y guías clínicas', gFet: 'Medicina fetal y ecografía', pdf: 'PDF',
      dPrenatal: 'Manual Nacional de Normas de Cuidados: Preconcepcional, Prenatal, Parto, Nacimiento y Puerperio (3.ª ed., 2022).', dGine: 'Manual Nacional de Normas de Atención de Patologías Ginecológicas (1.ª ed., 2025).', dPatol: 'Manual Nacional de Normas de Atención de las Principales Patologías Obstétricas (2018).', dCR: 'Guía de Código Rojo Materno Neonatal (2.ª ed., 2022).', dMat: 'Todos los manuales y guías del Ministerio para descargar.', dFPGO: 'Federación Paraguaya de Ginecología y Obstetricia.', dRevFPGO: 'Revista Ginecología Obstetricia, de acceso abierto (FPGO).',
      dOMS: 'Guías y salud materna de la Organización Mundial de la Salud.', dIRIS: 'Repositorio de publicaciones de la OMS.', dCLAP: 'Centro Latinoamericano de Perinatología (OPS/OMS).', dFIGO: 'Federación Internacional de Ginecología y Obstetricia.', dCDC: 'Embarazo y salud materna (EE. UU.).',
      dNICE: 'Guías clínicas del Reino Unido.', dACOG: 'Guías clínicas del Colegio Americano de Obstetras y Ginecólogos.', dRCOG: 'Green-top Guidelines del Real Colegio de Obstetras y Ginecólogos.', dSMFM: 'Publicaciones de la Society for Maternal-Fetal Medicine.', dSOGC: 'Guías de la Sociedad de Obstetras y Ginecólogos de Canadá.',
      dISUOG: 'Guías de la Sociedad Internacional de Ecografía en Obstetricia y Ginecología.', dFMF: 'Fetal Medicine Foundation: calculadoras de riesgo y cursos.', dBCN: 'Protocolos de Medicina Fetal Barcelona.',
      accTit: 'Acceso para profesionales con versión Full',
      accTxt: 'Academy está incluida en cualquier versión Full de CaVeSal®: Calculadora Prenatal, Historia Clínica o Emergencias Obstétricas. Si ya activaste una de ellas en este dispositivo, entrás directamente.',
      accPh: 'Tu clave de licencia', accBtn: 'Entrar', accComprobando: 'Comprobando…',
      accNoTiene: '¿Todavía no tenés una versión Full?', accVer: 'Ver opciones',
      tutTit: 'Tutorial', tutTxt: 'Cómo usar Academy paso a paso: acceso, buscador, guías, artículos e instalación.', tutPie: 'Tutorial y manual de uso', ytPie: 'Seguinos en YouTube',
      accHC: 'Desde la Historia Clínica, el botón Academy abre este sitio con tu clave.',
      mNoExiste: 'No encontramos esa clave. Revisá que esté completa.',
      mNoActivada: 'Esta clave todavía no se activó. Activala primero en su app (Calculadora, Historia Clínica o Emergencias) y después volvé.',
      mIA: 'Esta es una clave de CaVeSal® IA. Para entrar a Academy abrí el botón Academy dentro de CaVeSal® IA (ia.cavesal.app), o usá la clave de tu Calculadora, Historia Clínica o Emergencias.',
      mVencida: 'Tu plan anual venció el {f}. Renovalo para seguir usando Academy.',
      mError: 'No pudimos comprobar la clave. Revisá tu conexión e intentá de nuevo.',
      mVacia: 'Escribí tu clave.', renovar: 'Renovar plan',
      avisoVence: 'Tu plan anual vence el {f}.', noEncontrado: 'No encontramos esa página.', cargando: 'Cargando…', errorDatos: 'No pudimos cargar las guías. Revisá tu conexión.',
      salir: 'Cerrar sesión en este dispositivo'
    },
    en: {
      lema: 'Medical Education', navHC: 'HC Guides', navEM: 'Emergencies', navCA: 'Calculator', navBib: 'Library', navArt: 'Articles', buscar: 'Search',
      offline: 'Offline — you are viewing the last saved copy of the guides.',
      pieTexto: 'Training material for health professionals. Guides are maintained in their source app and copied here automatically.',
      sync: 'Guides synced on', inicio: 'Home',
      heroTit: 'All CaVeSal® guides in one place',
      heroTxt: 'Clinical Record, Obstetric Emergencies and Prenatal Calculator, with a shared search, the complete bibliography and direct access to the scientific literature.',
      heroPh: 'Search all guides (e.g. magnesium sulfate, HELLP, Bishop)',
      secGuias: 'Guides', secHerr: 'Tools', secProx: 'Coming soon', secApps: 'Back to my apps',
      hcTit: 'Clinical Record guides', hcTxt: 'Full Clinical Record reference: obstetrics, gynecology, preconception and tests.',
      emTit: 'Obstetric Emergencies guides', emTxt: 'Protocols by code and tab, with tables, algorithms and sources.',
      guias: 'guides', capitulos: 'chapters', fichas: 'cards', pestanas: 'tabs',
      busTit: 'Shared search', busTxt: 'Search Clinical Record, Emergencies and Calculator at once.',
      bibTit: 'Library', bibTxt: 'Complete bibliography for each app, with links to sources.',
      artTit: 'Scientific articles', artTxt: 'PubMed, Cochrane, Epistemonikos, LILACS and more, plus official guidelines.',
      atlasTit: 'Medical atlas', atlasTxt: 'IOTA, O-RADS, MUSA, IETA, AFI, uterine vascular sectors, placenta accreta (PAS) and surgical postpartum hemorrhage (Ward, ureter, compression sutures, tourniquet), PCOS, Tanner and obstetric ultrasound (NT, biometry, head, heart, spine, wall and cord), and neonatology (Apgar, Capurro, Ballard, Ortolani, jaundice, breastfeeding, newborn skin), with our own drawings, real images and classifications.',
      clasTit: 'Tables and classifications', clasTxt: 'Quick-reference scores and classifications, with their source.',
      calc: 'Prenatal Calculator', hc: 'Clinical Record', em: 'Obstetric Emergencies', gyn: 'CaVeSal® GYN', neo: 'CaVeSal® Neonatal', navNE: 'Neonatal', neTit: 'Neonatal and Early Childhood guides', neTxt: 'Newborn care, resuscitation, jaundice, follow-up, neurodevelopment, vaccines and pediatric calculator, with their sources.', neBajada: 'The tabs of the CaVeSal® Neonatal and Early Childhood guide. Content pending clinical review.', origenNE: 'Faithful copy of the CaVeSal® Neonatal and Early Childhood guide.', bibNE: 'Bibliography — Neonatal and Early Childhood',
      hcBajada: 'Choose a chapter. Content is the same as in the Clinical Record, in the selected language.',
      caTit: 'Prenatal Calculator guide', caTxt: 'Criteria, thresholds and management used by the Calculator, with their source.', caBajada: 'The 8 areas of the Prenatal Calculator guide. What is already in the Clinical Record is linked, not repeated.', origenCA: 'Faithful copy of the CaVeSal® Prenatal Calculator guide.', bibCA: 'Bibliography — Prenatal Calculator',
      emBajada: 'The 16 tabs of the Obstetric Emergencies guide, with each code\'s color.',
      indice: 'Contents', otrosCap: 'Other chapters', otrasPest: 'Other tabs', irA: 'Go to…',
      soloEs: 'Emergency guides are available in Spanish only.', soloEsBib: 'This bibliography is not yet available in your language; showing Spanish.',
      origenHC: 'Faithful copy of the CaVeSal® Clinical Record guides.',
      origenEM: 'Faithful copy of the CaVeSal® Obstetric Emergencies guide.',
      verOriginal: 'View in the original app',
      busPh: 'Type a clinical term', todo: 'All', resultados: 'results', resultado: 'result',
      sinRes: 'No matches found. Try another term or search scientific articles.',
      escribe: 'Type at least 2 letters to search.', buscarArt: 'Search articles',
      bibBajada: 'Academic sources, international guidelines and regulations behind each app.',
      bibHC: 'Bibliography — Clinical Record', bibEM: 'Bibliography — Obstetric Emergencies',
      artBajada: 'Type a topic and choose where to search. It opens in a new tab.',
      artPh: 'E.g. magnesium sulfate neuroprotection preterm',
      pubmed: 'Indexed biomedical literature (NLM / NIH).', consensus: 'Study-based answers with an evidence summary.', scholar: 'Articles, theses, books and citations.', sdir: 'Elsevier journals and books; free abstracts, full text depending on access.', redalyc: 'Open-access journals from Latin America, Spain and Portugal.', scopus: 'Elsevier citation database; institutional access required.', wos: 'Clarivate citation database; institutional access required. Opens its search page.', artTipT: 'Before citing:', artTip: 'check the journal, authors, methods and date, and cite the original source.',
      cochrane: 'Cochrane systematic reviews.', episte: 'Evidence from systematic reviews.', lilacs: 'Latin American literature (VHL / PAHO).', trip: 'Guidelines and evidence in a single search.', epmc: 'Articles with plenty of free full text.',
      volverA: 'Back to', motTit: 'Search articles', guiTit: 'Guidelines and official sources', guiTxt: 'Direct links to official pages. Documents open on their original site, always in the current version.',
      gPy: 'Paraguay', gInt: 'International organizations', gSoc: 'Societies and clinical guidelines', gFet: 'Fetal medicine and ultrasound', pdf: 'PDF',
      dPrenatal: 'National care standards: preconception, prenatal, birth and postpartum (3rd ed., 2022). In Spanish.', dGine: 'National standards for gynecological conditions (1st ed., 2025). In Spanish.', dPatol: 'National standards for the main obstetric conditions (2018). In Spanish.', dCR: 'Maternal-Neonatal Code Red guide (2nd ed., 2022). In Spanish.', dMat: 'All Ministry manuals and guides for download. In Spanish.', dFPGO: 'Paraguayan Federation of Obstetrics and Gynecology.', dRevFPGO: 'Open-access journal Ginecología Obstetricia (FPGO).',
      dOMS: 'World Health Organization guidelines and maternal health.', dIRIS: 'WHO publications repository.', dCLAP: 'Latin American Center for Perinatology (PAHO/WHO).', dFIGO: 'International Federation of Gynecology and Obstetrics.', dCDC: 'Pregnancy and maternal health (USA).',
      dNICE: 'UK clinical guidelines.', dACOG: 'Clinical guidance from the American College of Obstetricians and Gynecologists.', dRCOG: 'Green-top Guidelines from the Royal College of Obstetricians and Gynaecologists.', dSMFM: 'Society for Maternal-Fetal Medicine publications.', dSOGC: 'Society of Obstetricians and Gynaecologists of Canada guidelines.',
      dISUOG: 'International Society of Ultrasound in Obstetrics and Gynecology guidelines.', dFMF: 'Fetal Medicine Foundation: risk calculators and courses.', dBCN: 'Fetal Medicine Barcelona protocols.',
      accTit: 'Access for professionals with a Full version',
      accTxt: 'Academy is included in any CaVeSal® Full version: Prenatal Calculator, Clinical Record or Obstetric Emergencies. If you already activated one on this device, you get in directly.',
      accPh: 'Your license key', accBtn: 'Enter', accComprobando: 'Checking…',
      accNoTiene: 'No Full version yet?', accVer: 'See options',
      tutTit: 'Tutorial', tutTxt: 'How to use Academy step by step: access, search, guides, articles and installation.', tutPie: 'Tutorial and user manual', ytPie: 'Follow us on YouTube',
      accHC: 'From the Clinical Record, the Academy button opens this site with your key.',
      mNoExiste: 'We could not find that key. Check that it is complete.',
      mNoActivada: 'This key has not been activated yet. Activate it in its app first (Calculator, Clinical Record or Emergencies) and come back.',
      mIA: 'This is a CaVeSal® AI key. To enter Academy, open the Academy button inside CaVeSal® AI (ia.cavesal.app), or use your Calculator, Clinical Record or Emergencies key.',
      mVencida: 'Your annual plan expired on {f}. Renew it to keep using Academy.',
      mError: 'We could not check the key. Check your connection and try again.',
      mVacia: 'Type your key.', renovar: 'Renew plan',
      avisoVence: 'Your annual plan expires on {f}.', noEncontrado: 'Page not found.', cargando: 'Loading…', errorDatos: 'We could not load the guides. Check your connection.',
      salir: 'Sign out on this device'
    },
    pt: {
      lema: 'Medical Education', navHC: 'Guias HC', navEM: 'Emergências', navCA: 'Calculadora', navBib: 'Biblioteca', navArt: 'Artigos', buscar: 'Buscar',
      offline: 'Sem conexão — você está vendo a última cópia salva das guias.',
      pieTexto: 'Material de formação para profissionais de saúde. As guias são mantidas no app de origem e copiadas aqui automaticamente.',
      sync: 'Guias sincronizadas em', inicio: 'Início',
      heroTit: 'Todas as guias CaVeSal® em um só lugar',
      heroTxt: 'Prontuário Clínico, Emergências Obstétricas e Calculadora Pré-natal, com busca comum, a bibliografia completa e acesso direto à literatura científica.',
      heroPh: 'Buscar em todas as guias (ex.: sulfato de magnésio, HELLP, Bishop)',
      secGuias: 'Guias', secHerr: 'Ferramentas', secProx: 'Em breve', secApps: 'Voltar aos meus apps',
      hcTit: 'Guias do Prontuário Clínico', hcTxt: 'Referência completa do Prontuário: obstetrícia, ginecologia, pré-concepção e exames.',
      emTit: 'Guias de Emergências Obstétricas', emTxt: 'Protocolos por código e aba, com tabelas, algoritmos e fontes.',
      guias: 'guias', capitulos: 'capítulos', fichas: 'fichas', pestanas: 'abas',
      busTit: 'Busca comum', busTxt: 'Busque ao mesmo tempo no Prontuário, em Emergências e na Calculadora.',
      bibTit: 'Biblioteca', bibTxt: 'Bibliografia completa de cada app, com links para as fontes.',
      artTit: 'Artigos científicos', artTxt: 'PubMed, Cochrane, Epistemonikos, LILACS e mais, com diretrizes oficiais.',
      atlasTit: 'Atlas médico', atlasTxt: 'IOTA, O-RADS, MUSA, IETA, ILA, setores vasculares do útero, acretismo (PAS) e hemorragia pós-parto cirúrgica (Ward, ureter, suturas compressivas, torniquete), SOP, Tanner e ultrassom obstétrico (TN, biometria, cabeça, coração, coluna, parede e cordão), e neonatologia (Apgar, Capurro, Ballard, Ortolani, icterícia, amamentação, pele do RN), com esquemas próprios, imagens reais e classificações.',
      clasTit: 'Tabelas e classificações', clasTxt: 'Escalas e classificações de consulta rápida, com sua fonte.',
      calc: 'Calculadora Pré-natal', hc: 'Prontuário Clínico', em: 'Emergências Obstétricas', gyn: 'CaVeSal® GYN', neo: 'CaVeSal® Neonatal', navNE: 'Neonatal', neTit: 'Guias de Neonatal e Primeira Infância', neTxt: 'Atenção ao recém-nascido, reanimação, icterícia, seguimento, neurodesenvolvimento, vacinas e calculadora pediátrica, com suas fontes.', neBajada: 'As abas do guia CaVeSal® Neonatal e Primeira Infância. Conteúdo pendente de revisão clínica.', origenNE: 'Cópia fiel do guia CaVeSal® Neonatal e Primeira Infância.', bibNE: 'Bibliografia — Neonatal e Primeira Infância',
      hcBajada: 'Escolha um capítulo. O conteúdo é o mesmo do Prontuário Clínico, no idioma selecionado.',
      caTit: 'Guia da Calculadora Pré-natal', caTxt: 'Critérios, limiares e condutas que a Calculadora usa, com sua fonte.', caBajada: 'As 8 áreas do guia da Calculadora Pré-natal. O que já está no Prontuário Clínico é linkado, não repetido.', origenCA: 'Cópia fiel do guia da Calculadora Pré-natal CaVeSal®.', bibCA: 'Bibliografia — Calculadora Pré-natal',
      emBajada: 'As 16 abas da guia de Emergências Obstétricas, com a cor de cada código.',
      indice: 'Índice', otrosCap: 'Outros capítulos', otrasPest: 'Outras abas', irA: 'Ir para…',
      soloEs: 'As guias de Emergências estão disponíveis apenas em espanhol.', soloEsBib: 'Esta bibliografia ainda não está no seu idioma; é exibida em espanhol.',
      origenHC: 'Cópia fiel das guias do Prontuário Clínico CaVeSal®.',
      origenEM: 'Cópia fiel da guia de Emergências Obstétricas CaVeSal®.',
      verOriginal: 'Ver no app original',
      busPh: 'Digite um termo clínico', todo: 'Tudo', resultados: 'resultados', resultado: 'resultado',
      sinRes: 'Nenhum resultado. Tente outro termo ou busque em artigos científicos.',
      escribe: 'Digite pelo menos 2 letras para buscar.', buscarArt: 'Buscar em artigos',
      bibBajada: 'Fontes acadêmicas, diretrizes internacionais e normas que respaldam cada app.',
      bibHC: 'Bibliografia — Prontuário Clínico', bibEM: 'Bibliografia — Emergências Obstétricas',
      artBajada: 'Digite o tema e escolha onde buscar. Abre em uma nova aba. Para mais resultados, escreva em inglês.',
      artPh: 'Ex.: magnesium sulfate neuroprotection preterm',
      pubmed: 'Literatura biomédica indexada (NLM / NIH).', consensus: 'Respostas baseadas em estudos, com resumo da evidência.', scholar: 'Artigos, teses, livros e citações.', sdir: 'Revistas e livros da Elsevier; resumos livres, texto completo conforme o acesso.', redalyc: 'Revistas de acesso aberto da América Latina, Espanha e Portugal.', scopus: 'Base de citações da Elsevier; requer acesso institucional.', wos: 'Base de citações da Clarivate; requer acesso institucional. Abre a página de busca.', artTipT: 'Antes de citar:', artTip: 'confira a revista, os autores, a metodologia e a data, e cite a fonte original.',
      cochrane: 'Revisões sistemáticas Cochrane.', episte: 'Evidência de revisões sistemáticas.', lilacs: 'Literatura latino-americana (BVS / OPAS).', trip: 'Diretrizes e evidência em uma única busca.', epmc: 'Artigos com muito texto completo gratuito.',
      volverA: 'Voltar para', motTit: 'Buscar artigos', guiTit: 'Diretrizes e fontes oficiais', guiTxt: 'Acesso direto às páginas oficiais. Os documentos abrem no site de origem, sempre na versão vigente.',
      gPy: 'Paraguai', gInt: 'Organismos internacionais', gSoc: 'Sociedades e diretrizes clínicas', gFet: 'Medicina fetal e ultrassonografia', pdf: 'PDF',
      dPrenatal: 'Normas nacionais de cuidados: pré-concepção, pré-natal, parto e puerpério (3.ª ed., 2022). Em espanhol.', dGine: 'Normas nacionais das patologias ginecológicas (1.ª ed., 2025). Em espanhol.', dPatol: 'Normas nacionais das principais patologias obstétricas (2018). Em espanhol.', dCR: 'Guia de Código Vermelho Materno-Neonatal (2.ª ed., 2022). Em espanhol.', dMat: 'Todos os manuais e guias do Ministério para baixar. Em espanhol.', dFPGO: 'Federação Paraguaia de Ginecologia e Obstetrícia.', dRevFPGO: 'Revista Ginecología Obstetricia, de acesso aberto (FPGO).',
      dOMS: 'Diretrizes e saúde materna da Organização Mundial da Saúde.', dIRIS: 'Repositório de publicações da OMS.', dCLAP: 'Centro Latino-Americano de Perinatologia (OPAS/OMS).', dFIGO: 'Federação Internacional de Ginecologia e Obstetrícia.', dCDC: 'Gravidez e saúde materna (EUA).',
      dNICE: 'Diretrizes clínicas do Reino Unido.', dACOG: 'Diretrizes do Colégio Americano de Obstetras e Ginecologistas.', dRCOG: 'Green-top Guidelines do Royal College of Obstetricians and Gynaecologists.', dSMFM: 'Publicações da Society for Maternal-Fetal Medicine.', dSOGC: 'Diretrizes da Sociedade de Obstetras e Ginecologistas do Canadá.',
      dISUOG: 'Diretrizes da Sociedade Internacional de Ultrassonografia em Obstetrícia e Ginecologia.', dFMF: 'Fetal Medicine Foundation: calculadoras de risco e cursos.', dBCN: 'Protocolos da Medicina Fetal Barcelona.',
      accTit: 'Acesso para profissionais com versão Full',
      accTxt: 'O Academy está incluído em qualquer versão Full da CaVeSal®: Calculadora Pré-natal, Prontuário Clínico ou Emergências Obstétricas. Se você já ativou uma delas neste dispositivo, entra diretamente.',
      accPh: 'Sua chave de licença', accBtn: 'Entrar', accComprobando: 'Verificando…',
      accNoTiene: 'Ainda não tem uma versão Full?', accVer: 'Ver opções',
      tutTit: 'Tutorial', tutTxt: 'Como usar o Academy passo a passo: acesso, busca, guias, artigos e instalação.', tutPie: 'Tutorial e manual de uso', ytPie: 'Siga-nos no YouTube',
      accHC: 'No Prontuário Clínico, o botão Academy abre este site com sua chave.',
      mNoExiste: 'Não encontramos essa chave. Verifique se está completa.',
      mNoActivada: 'Esta chave ainda não foi ativada. Ative-a primeiro no seu app (Calculadora, Prontuário ou Emergências) e depois volte.',
      mIA: 'Esta é uma chave da CaVeSal® IA. Para entrar no Academy, abra o botão Academy dentro da CaVeSal® IA (ia.cavesal.app), ou use a chave da Calculadora, Prontuário ou Emergências.',
      mVencida: 'Seu plano anual venceu em {f}. Renove-o para continuar usando o Academy.',
      mError: 'Não foi possível verificar a chave. Verifique sua conexão e tente novamente.',
      mVacia: 'Digite sua chave.', renovar: 'Renovar plano',
      avisoVence: 'Seu plano anual vence em {f}.', noEncontrado: 'Página não encontrada.', cargando: 'Carregando…', errorDatos: 'Não foi possível carregar as guias. Verifique sua conexão.',
      salir: 'Sair neste dispositivo'
    }
  };

  /* ================= utilidades ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var vista = $('#vista');
  var lang = (function () {
    var l = '';
    try { l = localStorage.getItem(K_LANG) || ''; } catch (e) {}
    if (!T[l]) l = (navigator.language || 'es').slice(0, 2);
    return T[l] ? l : 'es';
  })();
  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || k; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function fecha(iso) {
    var d = new Date(iso); if (isNaN(d)) return iso || '';
    return d.toLocaleDateString(lang === 'en' ? 'en-GB' : lang === 'pt' ? 'pt-BR' : 'es-PY', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  function enlaceVolver(href, txt) { return '<a href="' + href + '">' + esc(txt) + '</a>'; }
  function migas(items) {
    return '<nav class="migas" aria-label="Ruta">' + [enlaceVolver('#/', t('inicio'))].concat(items).join('<span aria-hidden="true">›</span>') + '</nav>';
  }

  /* ================= datos ================= */
  var memo = {};
  function cargar(nombre) {
    if (!memo[nombre]) {
      memo[nombre] = fetch('data/' + nombre).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return /\.css$/.test(nombre) ? r.text() : r.json();
      }).catch(function (e) { delete memo[nombre]; throw e; });
    }
    return memo[nombre];
  }
  function hoja(nombre) {
    var id = 'hoja-' + nombre.replace(/\W/g, '');
    if (document.getElementById(id)) return Promise.resolve();
    return cargar(nombre).then(function (css) {
      if (document.getElementById(id)) return;
      var s = document.createElement('style'); s.id = id; s.textContent = css; document.head.appendChild(s);
    });
  }
  var version = null;
  function cargarVersion() {
    return cargar('version.json').then(function (v) {
      version = v;
      var p = $('#pie-sync'); if (p && v.actualizado) p.textContent = t('sync') + ' ' + fecha(v.actualizado);
      return v;
    }).catch(function () { return null; });
  }

  /* ================= licencia ================= */
  /* Academy incluida en los planes de CaVeSal® IA (2026-11-09): el botón Academy de ia.cavesal.app
     abre este sitio con #ia=<pase corto>; se canjea por una sesión de 30 días que se reverifica
     contra el Worker de IA (la cuenta debe seguir activa). No usa el Apps Script de licencias. */
  var IA_API = 'https://cavesal-ai-gateway.cavesal76.workers.dev';
  var K_IA = 'cavesal_academy_ia';
  function leerIA() { try { return JSON.parse(ls(K_IA)) || null; } catch (e) { return null; } }
  function postIA(ruta, cuerpo) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    return fetch(IA_API + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json(); })
      .finally(function () { clearTimeout(to); });
  }
  /* Promesa {ok:true} si la sesión de IA vale; {ok:false} si no hay o ya no vale */
  function accesoPorIA() {
    var pase = '';
    try { pase = sessionStorage.getItem(K_IA_PASE) || ''; } catch (e) {}
    var canje = Promise.resolve();
    if (pase) {
      canje = postIA('/academy-canjear', { token: pase }).then(function (d) {
        if (d && d.ok && d.sesion) ls(K_IA, JSON.stringify({ sesion: d.sesion, plan: d.plan, t: Date.now() }));
      }).catch(function () {}).then(function () { try { sessionStorage.removeItem(K_IA_PASE); } catch (e) {} });
    }
    return canje.then(function () {
      var s = leerIA();
      if (!s || !s.sesion) return { ok: false };
      if (Date.now() - (s.t || 0) < REVERIFICAR_MS) return { ok: true };
      if (!navigator.onLine) return { ok: true };
      return postIA('/academy-verificar', { token: s.sesion }).then(function (d) {
        if (d && d.ok) { s.t = Date.now(); ls(K_IA, JSON.stringify(s)); return { ok: true }; }
        ls(K_IA, null); return { ok: false };
      }, function () { return { ok: true }; });
    });
  }
  function leerEstado() { try { return JSON.parse(ls(K_LIC)) || null; } catch (e) { return null; } }
  function guardarEstado(e) { ls(K_LIC, JSON.stringify(e)); }
  function anualVencida(e) { return !!(e && e.plan === 'anual' && e.vence && Date.parse(e.vence) + GRACIA_MS < Date.now()); }
  function clavesApps() {
    var out = [];
    CLAVES_APPS.forEach(function (k) { var v = (ls(k) || '').trim(); if (v.length > 3 && v !== 'true' && v !== '1' && out.indexOf(v) < 0) out.push(v); });
    return out;
  }
  function candidatas() {
    var out = []; var e = leerEstado();
    var manual = (ls(K_CLAVE) || '').trim();
    if (manual) out.push(manual);
    if (e && e.clave && out.indexOf(e.clave) < 0) out.push(e.clave);
    clavesApps().forEach(function (c) { if (out.indexOf(c) < 0) out.push(c); });
    return out;
  }
  function consultar(clave) {
    var u = LICENSE_API + '?clave=' + encodeURIComponent(clave) + '&accion=verificar&producto=academy';
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    return fetch(u, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json(); })
      .finally(function () { clearTimeout(to); });
  }
  function interpretar(d) {
    if (!d || typeof d !== 'object') return { ok: false, motivo: 'error' };
    var prod = String(d.producto || '').toLowerCase();
    if (prod === 'ia' || prod === 'ia_recarga' || d.mensaje === 'no_aplica') return { ok: false, motivo: 'ia' };
    if (d.valido === true || d.valido === 'true') {
      var e = { ok: true, plan: d.plan || 'vida', vence: d.vence || null };
      if (anualVencida(e)) return { ok: false, motivo: 'vencida', vence: d.vence };
      return e;
    }
    if (d.mensaje === 'ya_usada') return { ok: true, plan: d.plan || 'vida', vence: d.vence || null }; // compatibilidad con el script anterior
    if (d.mensaje === 'no_activada') return { ok: false, motivo: 'no_activada' };
    if (d.mensaje === 'vencida') return { ok: false, motivo: 'vencida', vence: d.vence };
    return { ok: false, motivo: 'no_existe' };
  }
  // Devuelve {ok, motivo?, vence?}. Primero el plan de CaVeSal® IA; si no hay, las claves de las otras apps.
  function comprobarAcceso() {
    return accesoPorIA().then(function (r) { return r && r.ok ? { ok: true } : comprobarAccesoLicencia(); });
  }
  function comprobarAccesoLicencia() {
    var e = leerEstado();
    if (e && e.ok && anualVencida(e)) return Promise.resolve({ ok: false, motivo: 'vencida', vence: e.vence });
    if (e && e.ok && Date.now() - (e.t || 0) < REVERIFICAR_MS) return Promise.resolve({ ok: true });
    if (!navigator.onLine) {
      if (e && e.ok) return Promise.resolve({ ok: true });
      if (clavesApps().length) return Promise.resolve({ ok: true, provisorio: true });
      return Promise.resolve({ ok: false });
    }
    var lista = candidatas();
    var ultimo = { ok: false };
    var fallaRed = false;
    function probar(i) {
      if (i >= lista.length) {
        if (fallaRed && ((e && e.ok) || clavesApps().length)) return { ok: true, provisorio: true };
        return ultimo;
      }
      var c = lista[i];
      return consultar(c).then(function (d) {
        var r = interpretar(d);
        if (r.ok) {
          guardarEstado({ clave: c, ok: true, plan: r.plan, vence: r.vence, t: Date.now() });
          return { ok: true };
        }
        if (e && e.clave === c) guardarEstado({ clave: c, ok: false, motivo: r.motivo, vence: r.vence || e.vence || null, t: Date.now() });
        if (i === 0 || ultimo.motivo !== 'vencida') ultimo = r;
        return probar(i + 1);
      }, function () { fallaRed = true; return probar(i + 1); });
    }
    return Promise.resolve(probar(0));
  }
  function mensajeMotivo(r) {
    switch (r && r.motivo) {
      case 'no_activada': return t('mNoActivada');
      case 'ia': return t('mIA');
      case 'vencida': return t('mVencida').replace('{f}', fecha(r.vence));
      case 'error': return t('mError');
      case 'no_existe': return t('mNoExiste');
      default: return '';
    }
  }

  /* regreso a la app de origen (?desde=calc|em|hc|gyn): Academy se abre aparte y ofrece volver */
  var K_DESDE = 'cavesal_academy_desde';
  (function leerOrigen() {
    var d = '', u = '';
    try {
      var sp = new URLSearchParams(location.search);
      d = sp.get('desde') || '';
      if (d && APPS[d]) {
        var ref = document.referrer || '';
        u = /^https:\/\/([a-z0-9-]+\.)?cavesal\.app\//.test(ref) && ref.indexOf('/academy/') < 0 ? ref : APPS[d];
        sessionStorage.setItem(K_DESDE, JSON.stringify({ d: d, u: u }));
        sp.delete('desde');
        var q = sp.toString();
        history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
      }
    } catch (e) {}
  })();
  function origen() { try { return JSON.parse(sessionStorage.getItem(K_DESDE)) || null; } catch (e) { return null; } }
  function pintarVolver() {
    var o = origen(), bar = document.getElementById('volver-app');
    if (!o || !APPS[o.d]) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'volver-app'; bar.className = 'volver-app';
      var hdr = document.querySelector('header.top'); if (hdr) hdr.insertAdjacentElement('afterend', bar); else document.body.prepend(bar);
    }
    bar.innerHTML = '<a href="' + esc(o.u) + '" id="volver-link">← ' + esc(t('volverA')) + ' ' + esc(t(o.d)) + '</a>';
    bar.querySelector('a').addEventListener('click', function (ev) {
      ev.preventDefault();
      var dest = o.u;
      try { window.close(); } catch (e) {}
      setTimeout(function () { location.href = dest; }, 250);
    });
  }

  /* clave y/o idioma que llegan en el enlace (desde la Historia Clínica): #k=CLAVE&lang=xx */
  (function leerEnlace() {
    var h = location.hash.replace(/^#\/?\??/, '');
    if (!/(^|&)(k|lang|ia)=/.test(h)) return;
    var p = new URLSearchParams(h);
    var k = (p.get('k') || '').trim();
    var l = (p.get('lang') || '').trim().toLowerCase();
    var pase = (p.get('ia') || '').trim();
    if (pase) { try { sessionStorage.setItem(K_IA_PASE, pase); } catch (e) {} }
    if (k) {
      ls(K_CLAVE, k);
      var e = leerEstado();
      if (!e || e.clave !== k) guardarEstado({ clave: k, ok: false, t: 0 });
    }
    if (T[l]) { lang = l; ls(K_LANG, l); }
    history.replaceState(null, '', location.pathname + location.search + '#/');
  })();

  /* ================= interfaz general ================= */
  function manualURL() { return lang === 'en' ? 'manual-en.html' : lang === 'pt' ? 'manual-pt.html' : 'manual.html'; }
  function aplicarIdioma() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    document.querySelectorAll('[data-ta]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-ta'))); });
    var s = $('#sel-lang'); if (s) s.value = lang;
    var mt = $('#pie-tut'); if (mt) mt.href = manualURL();
    pintarVolver();
    if (version) { var p = $('#pie-sync'); if (p) p.textContent = t('sync') + ' ' + fecha(version.actualizado); }
  }
  function marcarNav(seccion) {
    document.querySelectorAll('.top-nav a').forEach(function (a) {
      if (a.getAttribute('href') === '#/' + seccion) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function estadoRed() { var a = $('#aviso-offline'); if (a) a.hidden = navigator.onLine; }
  window.addEventListener('online', estadoRed);
  window.addEventListener('offline', estadoRed);

  $('#sel-lang').addEventListener('change', function () {
    lang = this.value; ls(K_LANG, lang); aplicarIdioma(); render();
  });
  $('#btn-buscar').addEventListener('click', function () {
    if (/^#\/buscar/.test(location.hash)) { var i = $('#q'); if (i) i.focus(); }
    else location.hash = '#/buscar';
  });

  function cargando() { vista.innerHTML = '<div class="cargando" role="status">' + esc(t('cargando')) + '</div>'; }
  function error() { vista.innerHTML = '<div class="vacio">' + esc(t('errorDatos')) + '</div>'; }
  function noEncontrado() { vista.innerHTML = migas([]) + '<div class="vacio">' + esc(t('noEncontrado')) + '</div>'; }

  function irAncla(id) {
    if (!id) { window.scrollTo(0, 0); return; }
    requestAnimationFrame(function () {
      var el = document.getElementById(id);
      if (!el) { window.scrollTo(0, 0); return; }
      el.scrollIntoView({ block: 'start' });
      el.classList.remove('destello'); void el.offsetWidth; el.classList.add('destello');
    });
  }

  /* ================= router ================= */
  function ruta() {
    var h = location.hash.replace(/^#\/?/, '');
    var i = h.indexOf('?');
    var path = i >= 0 ? h.slice(0, i) : h;
    var qs = i >= 0 ? h.slice(i + 1) : '';
    return { partes: path.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } }), q: new URLSearchParams(qs) };
  }

  var acceso = null; // resultado de comprobarAcceso
  var ultimaVista = '';
  function render() {
    if (!acceso || !acceso.ok) { marcarNav(''); vistaAcceso(acceso); return; }
    var r = ruta(); var p = r.partes;
    marcarNav(p[0] || '');
    switch (p[0]) {
      case undefined: case '': return vistaInicio();
      case 'hc': return vistaHC(p);
      case 'emergencias': return vistaGuia('emergencias', p);
      case 'calculadora': return vistaGuia('calculadora', p);
      case 'neonatal': return vistaGuia('neonatal', p);
      case 'buscar': return vistaBuscar(r.q);
      case 'biblioteca': return vistaBiblioteca(p);
      case 'articulos': return vistaArticulos(r.q);
      default: return noEncontrado();
    }
  }
  window.addEventListener('hashchange', render);

  /* ================= acceso ================= */
  function vistaAcceso(r) {
    ultimaVista = '';
    var msg = r ? mensajeMotivo(r) : '';
    var renovar = r && r.motivo === 'vencida';
    vista.innerHTML =
      '<section class="acceso">' +
      '<img src="img/academy-logo.jpg" alt="CaVeSal® Academy — Medical Education" width="284" height="210">' +
      '<h1>' + esc(t('accTit')) + '</h1>' +
      '<p>' + esc(t('accTxt')) + '</p>' +
      '<form id="f-acceso" autocomplete="off">' +
      '<label class="sr" for="clave">' + esc(t('accPh')) + '</label>' +
      '<input class="campo" id="clave" name="clave" placeholder="' + esc(t('accPh')) + '" autocapitalize="characters" spellcheck="false" required>' +
      '<button class="btn btn-teal" type="submit">' + esc(t('accBtn')) + '</button>' +
      '</form>' +
      '<p class="msg' + (msg ? ' err' : '') + '" id="acc-msg" role="status">' + esc(msg) + '</p>' +
      (renovar ? '<a class="btn btn-navy" href="' + GUMROAD + '" target="_blank" rel="noopener">' + esc(t('renovar')) + '</a>' : '') +
      '<small>' + esc(t('accNoTiene')) + ' <a href="' + GUMROAD + '" target="_blank" rel="noopener">' + esc(t('accVer')) + '</a></small>' +
      '<small>' + esc(t('accHC')) + '</small>' +
      '<small><a href="' + manualURL() + '">' + esc(t('tutPie')) + '</a></small>' +
      '</section>';
    $('#f-acceso').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var c = $('#clave').value.trim();
      var m = $('#acc-msg');
      if (!c) { m.className = 'msg err'; m.textContent = t('mVacia'); return; }
      m.className = 'msg'; m.textContent = t('accComprobando');
      consultar(c).then(function (d) {
        var res = interpretar(d);
        if (res.ok) {
          ls(K_CLAVE, c);
          guardarEstado({ clave: c, ok: true, plan: res.plan, vence: res.vence, t: Date.now() });
          acceso = { ok: true }; render();
        } else { m.className = 'msg err'; m.textContent = mensajeMotivo(res); }
      }, function () { m.className = 'msg err'; m.textContent = t('mError'); });
    });
  }

  /* ================= inicio ================= */
  function tarjeta(href, titulo, texto, meta, extra) {
    var tag = href ? 'a' : 'div';
    return '<' + tag + (href ? ' href="' + href + '"' : '') + ' class="tarjeta' + (extra || '') + '">' +
      '<h3>' + esc(titulo) + '</h3><p>' + esc(texto) + '</p>' + (meta ? '<span class="meta">' + meta + '</span>' : '') + '</' + tag + '>';
  }
  function vistaInicio() {
    ultimaVista = '';
    var c = (version && version.conteos) || {}; c.hc = c.hc || { capitulos: 4, guias: 187 }; c.emergencias = c.emergencias || { pestanas: 16, fichas: 193 }; c.calculadora = c.calculadora || { pestanas: 8, fichas: 40 }; c.neonatal = c.neonatal || { pestanas: 18, fichas: 123 };
    var e = leerEstado(); var aviso = '';
    if (e && e.ok && e.plan === 'anual' && e.vence && Date.parse(e.vence) - Date.now() < 15 * 864e5) {
      aviso = '<div class="aviso-es">' + esc(t('avisoVence').replace('{f}', fecha(e.vence))) + ' <a href="' + GUMROAD + '" target="_blank" rel="noopener">' + esc(t('renovar')) + '</a></div>';
    }
    vista.innerHTML = aviso +
      '<section class="hero">' +
      '<div><span class="eyebrow">CaVeSal® Academy · Medical Education</span>' +
      '<h1>' + esc(t('heroTit')) + '</h1><p>' + esc(t('heroTxt')) + '</p>' +
      '<form class="hero-busca" id="f-hero" role="search"><label class="sr" for="q-hero">' + esc(t('buscar')) + '</label>' +
      '<input class="campo" id="q-hero" type="search" placeholder="' + esc(t('heroPh')) + '">' +
      '<button class="btn btn-teal" type="submit">' + esc(t('buscar')) + '</button></form></div>' +
      '<img src="img/academy-portada.jpg" alt="CaVeSal® Academy — Medical Education" width="1536" height="1024">' +
      '</section>' +
      '<h2 class="seccion">' + esc(t('secGuias')) + '</h2><div class="grid">' +
      tarjeta('#/hc', t('hcTit'), t('hcTxt'), c.hc.guias + ' ' + t('guias') + ' · ' + c.hc.capitulos + ' ' + t('capitulos') + ' · ES · EN · PT') +
      tarjeta('#/emergencias', t('emTit'), t('emTxt'), c.emergencias.fichas + ' ' + t('fichas') + ' · ' + c.emergencias.pestanas + ' ' + t('pestanas') + ' · ' + emLangs().join(' · ').toUpperCase(), ' tab-em c-rojo') +
      tarjeta('#/calculadora', t('caTit'), t('caTxt'), c.calculadora.fichas + ' ' + t('fichas') + ' · ' + c.calculadora.pestanas + ' ' + t('pestanas') + ' · ' + gLangs('calculadora').join(' · ').toUpperCase(), ' tab-em c-cian') +
      tarjeta('#/neonatal', t('neTit'), t('neTxt'), c.neonatal.fichas + ' ' + t('fichas') + ' · ' + c.neonatal.pestanas + ' ' + t('pestanas') + ' · ' + gLangs('neonatal').join(' · ').toUpperCase(), ' tab-em c-rosa') +
      '</div>' +
      '<h2 class="seccion">' + esc(t('secHerr')) + '</h2><div class="grid">' +
      tarjeta('#/buscar', t('busTit'), t('busTxt')) +
      tarjeta('#/biblioteca', t('bibTit'), t('bibTxt')) +
      tarjeta('#/articulos', t('artTit'), t('artTxt'), 'PubMed · Cochrane · LILACS · OMS · FIGO · ISUOG') +
      tarjeta(manualURL(), t('tutTit'), t('tutTxt'), 'ES · EN · PT') +
      tarjeta('atlas/', t('atlasTit'), t('atlasTxt'), 'IOTA · O-RADS · MUSA · IETA · ILA · PAS · HPP · SOP · Tanner · TN · Morfología · Neonatal · ES · EN · PT') +
      '</div>' +
      '<h2 class="seccion">' + esc(t('secProx')) + '</h2><div class="grid">' +
      tarjeta('', t('clasTit'), t('clasTxt'), '', ' prox') +
      '</div>' +
      '<h2 class="seccion">' + esc(t('secApps')) + '</h2><div class="grid">' +
      '<a class="tarjeta" href="' + APPS.calc + '"><h3>' + esc(t('calc')) + '</h3><span class="meta">cavesal.app/full</span></a>' +
      '<a class="tarjeta" href="' + APPS.hc + '"><h3>' + esc(t('hc')) + '</h3><span class="meta">historia.cavesal.app</span></a>' +
      '<a class="tarjeta" href="' + APPS.em + '"><h3>' + esc(t('em')) + '</h3><span class="meta">cavesal.app/cavesal-emergencias</span></a>' +
      '<a class="tarjeta" href="' + APPS.gyn + '"><h3>' + esc(t('gyn')) + '</h3><span class="meta">cavesal.app/cavesal-gyn</span></a>' +
      '<a class="tarjeta" href="' + APPS.neo + '"><h3>' + esc(t('neo')) + '</h3><span class="meta">' + esc(APPS.neo.replace(/^https:\/\//, '').replace(/\/$/, '')) + '</span></a>' +
      '<a class="tarjeta" href="' + APPS.ia + '"><h3>CaVeSal® IA</h3><span class="meta">ia.cavesal.app</span></a>' +
      '</div>';
    $('#f-hero').addEventListener('submit', function (ev) {
      ev.preventDefault();
      location.hash = '#/buscar?q=' + encodeURIComponent($('#q-hero').value.trim());
    });
    window.scrollTo(0, 0);
  }

  /* ================= Historia Clínica ================= */
  function datosHC() { return Promise.all([cargar('hc-' + lang + '.json'), hoja('hc.css')]).then(function (r) { return r[0]; }); }
  function contar(cap) { return cap.guias.length + ' ' + t('guias'); }
  function vistaHC(p) {
    if (p[1] === 'g' && p[2] && ultimaVista.indexOf('hc/') === 0 && ultimaVista.slice(-3) === '|' + lang && document.getElementById(p[2])) { irAncla(p[2]); return; }
    cargando();
    datosHC().then(function (d) {
      if (!p[1]) {
        ultimaVista = '';
        vista.innerHTML = migas([enlaceVolver('#/hc', t('hcTit'))]) +
          '<h1>' + esc(t('hcTit')) + '</h1><p class="bajada">' + esc(t('hcBajada')) + '</p><div class="grid">' +
          d.capitulos.map(function (c) {
            return tarjeta('#/hc/c/' + c.id, c.nombre, c.guias.slice(0, 4).map(function (g) { return g.titulo; }).join(' · ') + '…', contar(c));
          }).join('') + '</div>';
        window.scrollTo(0, 0); return;
      }
      var cap = null, ancla = null;
      if (p[1] === 'c') cap = d.capitulos.find(function (c) { return c.id === p[2]; });
      if (p[1] === 'g') {
        cap = d.capitulos.find(function (c) { return c.guias.some(function (g) { return g.id === p[2]; }); });
        ancla = p[2];
      }
      if (!cap) return noEncontrado();
      vista.innerHTML = migas([enlaceVolver('#/hc', t('hcTit')), esc(cap.nombre)]) +
        '<div class="lectura">' +
        '<aside class="indice" aria-label="' + esc(t('indice')) + '"><h2>' + esc(t('indice')) + '</h2><ol>' +
        cap.guias.map(function (g) { return '<li><a href="#/hc/g/' + g.id + '">' + esc(g.titulo) + '</a></li>'; }).join('') + '</ol>' +
        '<details><summary>' + esc(t('otrosCap')) + '</summary><ol>' +
        d.capitulos.filter(function (c) { return c.id !== cap.id; }).map(function (c) { return '<li><a href="#/hc/c/' + c.id + '">' + esc(c.nombre) + '</a></li>'; }).join('') +
        '</ol></details></aside>' +
        '<div><div class="indice-movil"><label class="sr" for="sel-guia">' + esc(t('irA')) + '</label><select class="campo" id="sel-guia"><option value="">' + esc(t('irA')) + '</option>' +
        cap.guias.map(function (g) { return '<option value="' + g.id + '">' + esc(g.titulo) + '</option>'; }).join('') + '</select></div>' +
        '<h1>' + esc(cap.nombre) + '</h1><p class="bajada">' + esc(contar(cap)) + '</p>' +
        '<div class="hc-src">' +
        cap.guias.map(function (g) {
          return '<section class="guide" id="' + g.id + '"><h3>' + esc(g.titulo) + '</h3>' + (g.fuente ? '<p class="source">' + esc(g.fuente) + '</p>' : '') + '<div class="body">' + g.html + '</div></section>';
        }).join('') + '</div>' +
        '<p class="origen">' + esc(t('origenHC')) + ' <a href="' + esc(d.fuente || APPS.hc) + '" target="_blank" rel="noopener">' + esc(t('verOriginal')) + '</a></p>' +
        '</div></div>';
      var sel = $('#sel-guia');
      sel.addEventListener('change', function () { if (this.value) location.hash = '#/hc/g/' + this.value; });
      // la ruta de capítulo y la de guía del mismo capítulo comparten la página ya pintada
      ultimaVista = 'hc/' + cap.id + '|' + lang;
      irAncla(ancla);
    }, error);
  }

  /* ================= Emergencias y Calculadora ================= */
  var GUIAS = {
    emergencias: { css: 'emergencias.css', cls: 'emg-src', tit: 'emTit', baj: 'emBajada', origen: 'origenEM', app: APPS.em, color: null },
    calculadora: { css: 'calculadora.css', cls: 'calc-src', tit: 'caTit', baj: 'caBajada', origen: 'origenCA', app: APPS.calc, color: 'cian' },
    neonatal: { css: 'neonatal.css', cls: 'neo-src', tit: 'neTit', baj: 'neBajada', origen: 'origenNE', app: APPS.neo, color: 'rosa' }
  };
  function gLang(app) { return (version && version.archivos && version.archivos[app + '-' + lang + '.json']) ? lang : 'es'; }
  function gLangs(app) { return ['es', 'en', 'pt'].filter(function (l) { return l === 'es' || (version && version.archivos && version.archivos[app + '-' + l + '.json']); }); }
  function emLang() { return gLang('emergencias'); }
  function emLangs() { return gLangs('emergencias'); }
  function vistaGuia(app, p) {
    var G = GUIAS[app], raiz = '#/' + app;
    var col = function (g) { return G.color || g.color; };
    if (p[1] && p[2] && ultimaVista === app + '/' + p[1] + '|' + lang && document.getElementById(p[2])) { irAncla(p[2]); return; }
    cargando();
    Promise.all([cargar(app + '-' + gLang(app) + '.json'), hoja(G.css)]).then(function (r) {
      var d = r[0];
      var aviso = gLang(app) !== lang ? '<div class="aviso-es">' + esc(t('soloEs')) + '</div>' : '';
      if (!p[1]) {
        ultimaVista = '';
        vista.innerHTML = migas([enlaceVolver(raiz, t(G.tit))]) + aviso +
          '<h1>' + esc(t(G.tit)) + '</h1><p class="bajada">' + esc(t(G.baj)) + '</p><div class="grid">' +
          d.grupos.map(function (g) { return tarjeta(raiz + '/' + g.id, g.nombre, g.bajada || '', g.fichas.length + ' ' + t('fichas'), ' tab-em c-' + col(g)); }).join('') + '</div>';
        window.scrollTo(0, 0); return;
      }
      var g = d.grupos.find(function (x) { return x.id === p[1]; });
      if (!g) return noEncontrado();
      vista.innerHTML = migas([enlaceVolver(raiz, t(G.tit)), esc(g.nombre)]) +
        '<div class="lectura">' +
        '<aside class="indice" aria-label="' + esc(t('indice')) + '"><h2>' + esc(t('indice')) + '</h2><ol>' +
        g.fichas.map(function (f) { return '<li><a href="' + raiz + '/' + g.id + '/' + f.id + '">' + esc(f.titulo) + '</a></li>'; }).join('') + '</ol>' +
        '<details><summary>' + esc(t('otrasPest')) + '</summary><ol>' +
        d.grupos.filter(function (x) { return x.id !== g.id; }).map(function (x) { return '<li><a href="' + raiz + '/' + x.id + '">' + esc(x.nombre) + '</a></li>'; }).join('') +
        '</ol></details></aside>' +
        '<div><div class="indice-movil"><label class="sr" for="sel-ficha">' + esc(t('irA')) + '</label><select class="campo" id="sel-ficha"><option value="">' + esc(t('irA')) + '</option>' +
        g.fichas.map(function (f) { return '<option value="' + f.id + '">' + esc(f.titulo) + '</option>'; }).join('') + '</select></div>' +
        aviso +
        '<header class="cabecera-em c-' + col(g) + '"><h1>' + esc(g.titulo || g.nombre) + '</h1>' + (g.bajada ? '<p>' + esc(g.bajada) + '</p>' : '') + '</header>' +
        '<div class="' + G.cls + '"><section class="demo-panel active">' + g.html + '</section></div>' +
        '<p class="origen">' + esc(t(G.origen)) + ' <a href="' + esc(d.fuente || G.app) + '" target="_blank" rel="noopener">' + esc(t('verOriginal')) + '</a></p>' +
        '</div></div>';
      $('#sel-ficha').addEventListener('change', function () { if (this.value) location.hash = raiz + '/' + g.id + '/' + this.value; });
      ultimaVista = app + '/' + g.id + '|' + lang;
      irAncla(p[2]);
    }, error);
  }

  /* ================= buscador ================= */
  var indices = {};
  function indice() {
    if (indices[lang]) return Promise.resolve(indices[lang]);
    var l = lang;
    return Promise.all([cargar('hc-' + l + '.json'), cargar('emergencias-' + emLang() + '.json'), cargar('calculadora-' + gLang('calculadora') + '.json').catch(function () { return { grupos: [] }; }), cargar('neonatal-' + gLang('neonatal') + '.json').catch(function () { return { grupos: [] }; })]).then(function (r) {
      var items = [];
      r[0].capitulos.forEach(function (c) {
        c.guias.forEach(function (g) {
          items.push({ app: 'hc', titulo: g.titulo, grupo: c.nombre, texto: g.texto || '', href: '#/hc/g/' + g.id, nt: norm(g.titulo), nx: norm(g.texto), ng: norm(c.nombre) });
        });
      });
      r[1].grupos.forEach(function (gr) {
        gr.fichas.forEach(function (f) {
          items.push({ app: 'em', color: gr.color, titulo: f.titulo, grupo: gr.nombre, texto: f.texto || '', href: '#/emergencias/' + gr.id + '/' + f.id, nt: norm(f.titulo), nx: norm(f.texto), ng: norm(gr.nombre) });
        });
      });
      r[2].grupos.forEach(function (gr) {
        gr.fichas.forEach(function (f) {
          items.push({ app: 'ca', titulo: f.titulo, grupo: gr.nombre, texto: f.texto || '', href: '#/calculadora/' + gr.id + '/' + f.id, nt: norm(f.titulo), nx: norm(f.texto), ng: norm(gr.nombre) });
        });
      });
      r[3].grupos.forEach(function (gr) {
        gr.fichas.forEach(function (f) {
          items.push({ app: 'ne', titulo: f.titulo, grupo: gr.nombre, texto: f.texto || '', href: '#/neonatal/' + gr.id + '/' + f.id, nt: norm(f.titulo), nx: norm(f.texto), ng: norm(gr.nombre) });
        });
      });
      indices[l] = items; return items;
    });
  }
  function contarEn(h, n) { var c = 0, i = h.indexOf(n); while (i >= 0 && c < 20) { c++; i = h.indexOf(n, i + n.length); } return c; }
  function buscar(items, q, filtro) {
    var terms = norm(q).split(/[\s,;]+/).filter(function (x) { return x.length > 1; });
    if (!terms.length) return [];
    var frase = norm(q).trim();
    var out = [];
    items.forEach(function (it) {
      if (filtro !== 'todo' && it.app !== filtro) return;
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var tt = terms[i];
        var enT = it.nt.indexOf(tt) >= 0, enG = it.ng.indexOf(tt) >= 0, n = contarEn(it.nx, tt);
        if (!enT && !enG && !n) return;
        score += (enT ? 12 : 0) + (enG ? 3 : 0) + Math.min(n, 10);
      }
      if (terms.length > 1 && (it.nt.indexOf(frase) >= 0 || it.nx.indexOf(frase) >= 0)) score += 15;
      out.push({ it: it, score: score, terms: terms });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }
  function resaltar(txt, terms) {
    var n = norm(txt);
    if (n.length !== txt.length) return esc(txt);
    var marcas = new Array(txt.length);
    terms.forEach(function (tt) { var i = n.indexOf(tt); while (i >= 0) { for (var k = i; k < i + tt.length; k++) marcas[k] = 1; i = n.indexOf(tt, i + tt.length); } });
    var html = '', abierto = false;
    for (var i = 0; i < txt.length; i++) {
      if (marcas[i] && !abierto) { html += '<mark>'; abierto = true; }
      if (!marcas[i] && abierto) { html += '</mark>'; abierto = false; }
      html += esc(txt[i]);
    }
    return html + (abierto ? '</mark>' : '');
  }
  function fragmento(it, terms) {
    var pos = -1;
    for (var i = 0; i < terms.length && pos < 0; i++) pos = it.nx.indexOf(terms[i]);
    var txt = it.texto;
    if (it.nx.length !== txt.length) pos = -1;
    var ini = Math.max(0, pos < 0 ? 0 : pos - 80);
    var fin = Math.min(txt.length, ini + 240);
    var s = txt.slice(ini, fin);
    return (ini > 0 ? '…' : '') + resaltar(s, terms) + (fin < txt.length ? '…' : '');
  }
  function vistaBuscar(qs) {
    ultimaVista = '';
    var q = qs.get('q') || '';
    var filtro = qs.get('f') || 'todo';
    if (['todo', 'hc', 'em', 'ca', 'ne'].indexOf(filtro) < 0) filtro = 'todo';
    vista.innerHTML = migas([esc(t('buscar'))]) +
      '<div class="busca-fija"><form id="f-bus" role="search"><label class="sr" for="q">' + esc(t('buscar')) + '</label>' +
      '<input class="campo" id="q" type="search" value="' + esc(q) + '" placeholder="' + esc(t('busPh')) + '" autocomplete="off">' +
      '<button class="btn btn-teal" type="submit">' + esc(t('buscar')) + '</button></form>' +
      '<div class="filtros" role="group">' +
      [['todo', t('todo')], ['hc', t('hc')], ['em', t('em')], ['ca', t('calc')], ['ne', t('navNE')]].map(function (f) {
        return '<button type="button" class="filtro" data-f="' + f[0] + '" aria-pressed="' + (f[0] === filtro) + '">' + esc(f[1]) + '</button>';
      }).join('') + '</div></div><div id="res"></div>';
    var inp = $('#q');
    function ir(nq, nf) { var h = '#/buscar?q=' + encodeURIComponent(nq) + (nf && nf !== 'todo' ? '&f=' + nf : ''); if (location.hash !== h) history.replaceState(null, '', h); }
    var timer;
    function pintar() {
      var cq = inp.value.trim(); var res = $('#res');
      if (cq.replace(/\s/g, '').length < 2) { res.innerHTML = '<p class="conteo">' + esc(t('escribe')) + '</p>'; return; }
      indice().then(function (items) {
        var r = buscar(items, cq, filtro);
        if (!r.length) {
          res.innerHTML = '<div class="vacio">' + esc(t('sinRes')) + '<br><br><a class="btn btn-line" href="#/articulos?q=' + encodeURIComponent(cq) + '">' + esc(t('buscarArt')) + '</a></div>';
          return;
        }
        var lim = r.slice(0, 80);
        res.innerHTML = '<p class="conteo" role="status">' + r.length + ' ' + esc(r.length === 1 ? t('resultado') : t('resultados')) + '</p><ol class="resultados">' +
          lim.map(function (x) {
            var it = x.it;
            return '<li class="resultado"><a href="' + it.href + '">' +
              '<span class="chip' + (it.app === 'em' ? ' em' : it.app === 'ca' ? ' ca' : it.app === 'ne' ? ' ne' : '') + '">' + esc(it.app === 'em' ? t('em') : it.app === 'ca' ? t('calc') : it.app === 'ne' ? t('navNE') : t('hc')) + '</span> ' +
              '<span class="chip es">' + esc(it.grupo) + '</span>' +
              '<h3>' + resaltar(it.titulo, x.terms) + '</h3><p>' + fragmento(it, x.terms) + '</p></a></li>';
          }).join('') + '</ol>';
      }, function () { res.innerHTML = '<div class="vacio">' + esc(t('errorDatos')) + '</div>'; });
    }
    inp.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { ir(inp.value.trim(), filtro); pintar(); }, 220); });
    $('#f-bus').addEventListener('submit', function (ev) { ev.preventDefault(); ir(inp.value.trim(), filtro); pintar(); inp.blur(); });
    document.querySelectorAll('.filtro').forEach(function (b) {
      b.addEventListener('click', function () {
        filtro = b.getAttribute('data-f');
        document.querySelectorAll('.filtro').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        ir(inp.value.trim(), filtro); pintar();
      });
    });
    pintar();
    if (!q) inp.focus();
    window.scrollTo(0, 0);
  }

  /* ================= biblioteca ================= */
  function vistaBiblioteca(p) {
    var B = {
      hc: { tit: 'bibHC', cls: 'hc-src', css: 'hc.css' },
      emergencias: { tit: 'bibEM', cls: 'emg-src', css: 'emergencias.css' },
      calculadora: { tit: 'bibCA', cls: 'calc-src', css: 'calculadora.css' },
      neonatal: { tit: 'bibNE', cls: 'neo-src', css: 'neonatal.css' }
    };
    function bLangs(app) { return ['es', 'en', 'pt'].filter(function (l) { return l === 'es' || (version && version.archivos && version.archivos['biblio-' + app + '-' + l + '.json']); }); }
    if (!p[1]) {
      ultimaVista = '';
      vista.innerHTML = migas([esc(t('bibTit'))]) + '<h1>' + esc(t('bibTit')) + '</h1><p class="bajada">' + esc(t('bibBajada')) + '</p><div class="grid">' +
        tarjeta('#/biblioteca/hc', t('bibHC'), t('hcTxt'), 'ES · EN · PT') +
        tarjeta('#/biblioteca/emergencias', t('bibEM'), t('emTxt'), bLangs('emergencias').join(' · ').toUpperCase(), ' tab-em c-rojo') +
        tarjeta('#/biblioteca/calculadora', t('bibCA'), t('caTxt'), bLangs('calculadora').join(' · ').toUpperCase(), ' tab-em c-cian') +
        tarjeta('#/biblioteca/neonatal', t('bibNE'), t('neTxt'), bLangs('neonatal').join(' · ').toUpperCase(), ' tab-em c-rosa') + '</div>';
      window.scrollTo(0, 0); return;
    }
    var cfg = B[p[1]];
    if (!cfg) return noEncontrado();
    var key = 'biblio/' + p[1] + '|' + lang;
    if (p[2] && ultimaVista === key && document.getElementById(p[2])) { irAncla(p[2]); return; }
    cargando();
    var bl = p[1] === 'hc' || bLangs(p[1]).indexOf(lang) >= 0 ? lang : 'es';
    Promise.all([cargar('biblio-' + p[1] + '-' + bl + '.json'), hoja(cfg.css)]).then(function (r) {
      var aviso = bl !== lang ? '<div class="aviso-es">' + esc(t('soloEsBib')) + '</div>' : '';
      vista.innerHTML = migas([enlaceVolver('#/biblioteca', t('bibTit')), esc(t(cfg.tit))]) + aviso +
        '<div class="biblio ' + cfg.cls + '">' + r[0].html + '</div>';
      ultimaVista = key;
      irAncla(p[2]);
    }, error);
  }

  /* ================= artículos ================= */
  function vistaArticulos(qs) {
    ultimaVista = '';
    var q = qs.get('q') || '';
    var L = lang === 'es' ? 'es' : (lang === 'pt' ? 'pt' : 'en');
    var motores = [
      ['PubMed', t('pubmed'), 'https://pubmed.ncbi.nlm.nih.gov/?term='],
      ['Cochrane Library', t('cochrane'), 'https://www.cochranelibrary.com/search?text='],
      ['Epistemonikos', t('episte'), 'https://www.epistemonikos.org/' + L + '/search?q='],
      ['BVS / LILACS', t('lilacs'), 'https://pesquisa.bvsalud.org/portal/?lang=' + L + '&q='],
      ['Trip Database', t('trip'), 'https://www.tripdatabase.com/Searchresult?criteria='],
      ['Europe PMC', t('epmc'), 'https://europepmc.org/search?query='],
      ['Consensus', t('consensus'), 'https://consensus.app/results/?q='],
      ['Google Scholar', t('scholar'), 'https://scholar.google.com/scholar?q='],
      ['ScienceDirect', t('sdir'), 'https://www.sciencedirect.com/search?qs='],
      ['Redalyc', t('redalyc'), 'https://www.redalyc.org/busquedaArticuloFiltros.oa?q='],
      ['Scopus', t('scopus'), 'https://www.scopus.com/results/results.uri?src=s&sot=b&sdt=b&s=TITLE-ABS-KEY(', ')'],
      ['Web of Science', t('wos'), 'https://www.webofscience.com/wos/woscc/basic-search', '', 1]
    ];
    var MS = 'https://www.mspbs.gov.py/dependencias/progsalud/adjunto/';
    var fuentes = [
      [t('gPy'), [
        ['MSPBS — Manual Prenatal 2022', t('dPrenatal'), MS + '59c707-ManualNacionalPrenatal.pdf', 1],
        ['MSPBS — Patologías Obstétricas', t('dPatol'), MS + '717658-ManualNacionaldeNormasdeAtenciondelasPrincipalesPatologiasObstetricas.pdf', 1],
        ['MSPBS — Patologías Ginecológicas 2025', t('dGine'), MS + 'af6451-ManualNacionaldeNormasdeAtencindePatologasGinecolgicasAo2025.pdf', 1],
        ['MSPBS — Código Rojo 2022', t('dCR'), MS + '7c281b-CodigoRojo.pdf', 1],
        ['MSPBS — Materiales', t('dMat'), 'https://www.mspbs.gov.py/progsalud/documentaciones-materiales.html'],
        ['FPGO', t('dFPGO'), 'https://fpgo.org.py/'],
        ['Revista FPGO', t('dRevFPGO'), 'https://revistafpgo.org/']
      ]],
      [t('gInt'), [
        ['OMS / WHO', t('dOMS'), 'https://www.who.int/health-topics/maternal-health'],
        ['WHO IRIS', t('dIRIS'), 'https://iris.who.int/'],
        ['OPS / CLAP', t('dCLAP'), 'https://www.paho.org/es/clap'],
        ['FIGO', t('dFIGO'), 'https://www.figo.org/'],
        ['CDC', t('dCDC'), 'https://www.cdc.gov/pregnancy/']
      ]],
      [t('gSoc'), [
        ['NICE', t('dNICE'), 'https://www.nice.org.uk/guidance/published'],
        ['ACOG', t('dACOG'), 'https://www.acog.org/clinical'],
        ['RCOG', t('dRCOG'), 'https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/'],
        ['SMFM', t('dSMFM'), 'https://www.smfm.org/publications'],
        ['SOGC', t('dSOGC'), 'https://www.sogc.org/']
      ]],
      [t('gFet'), [
        ['ISUOG', t('dISUOG'), 'https://www.isuog.org/clinical-resources/isuog-guidelines.html'],
        ['Fetal Medicine Foundation', t('dFMF'), 'https://fetalmedicine.org/'],
        ['Medicina Fetal Barcelona', t('dBCN'), 'https://fetalmedicinebarcelona.org/protocolos/']
      ]]
    ];
    vista.innerHTML = migas([esc(t('artTit'))]) + '<h1>' + esc(t('artTit')) + '</h1>' +
      '<h2 class="art-sec">' + esc(t('motTit')) + '</h2><p class="bajada">' + esc(t('artBajada')) + '</p>' +
      '<form id="f-art" class="hero-busca" role="search"><label class="sr" for="q-art">' + esc(t('artTit')) + '</label>' +
      '<input class="campo" id="q-art" type="search" value="' + esc(q) + '" placeholder="' + esc(t('artPh')) + '"></form>' +
      '<div class="motores">' + motores.map(function (m, i) {
        return '<button type="button" class="motor" data-i="' + i + '"><strong>' + esc(m[0]) + '</strong><span>' + esc(m[1]) + '</span></button>';
      }).join('') + '</div><p class="bajada"><b>' + esc(t('artTipT')) + '</b> ' + esc(t('artTip')) + '</p>' +
      '<h2 class="art-sec">' + esc(t('guiTit')) + '</h2><p class="bajada">' + esc(t('guiTxt')) + '</p>' +
      fuentes.map(function (g) {
        return '<h3 class="art-grupo">' + esc(g[0]) + '</h3><div class="motores">' + g[1].map(function (f) {
          return '<a class="motor" href="' + f[2] + '" target="_blank" rel="noopener"><strong>' + esc(f[0]) + (f[3] ? ' <em class="etq-pdf">' + esc(t('pdf')) + '</em>' : '') + '</strong><span>' + esc(f[1]) + '</span></a>';
        }).join('') + '</div>';
      }).join('');
    function abrir(i) {
      var v = $('#q-art').value.trim();
      if (!v && !motores[i][4]) { $('#q-art').focus(); return; }
      var m = motores[i]; window.open(m[4] ? m[2] : m[2] + encodeURIComponent(v) + (m[3] || ''), '_blank', 'noopener');
    }
    document.querySelectorAll('button.motor').forEach(function (b) { b.addEventListener('click', function () { abrir(+b.getAttribute('data-i')); }); });
    $('#f-art').addEventListener('submit', function (ev) { ev.preventDefault(); abrir(0); });
    if (!q) $('#q-art').focus();
    window.scrollTo(0, 0);
  }

  /* ================= arranque ================= */
  aplicarIdioma();
  estadoRed();
  cargando();
  var pVersion = cargarVersion();
  comprobarAcceso().then(function (r) { acceso = r; }, function () { acceso = { ok: false, motivo: 'error' }; })
    .then(function () { return pVersion; }).then(render, render);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
