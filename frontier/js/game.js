/* ==========================================================================
   FRONTEIRA DE FERRO — Motor Interativo & Controlador Principal (js/game.js)
   JavaScript Vanilla sem ES Modules.
   - Divisão 50/50: Mesa Física de Documentos Arrastáveis + Cena Isométrica 3/4
   - Suporte completo a CNH (D1 / C2 / B2 / A1 / ESP), 220+ veículos isométricos,
     Luz UV em todos os papéis da mesa, Raio-X, Cão K-9, Pé-de-Cabra e Alarme.
   ========================================================================== */
(function () {
  'use strict';

  var SAVE_KEY = 'fronteira_ferro_save_v1';

  /* ========================================================================
     1. CAMADA ADAPTADORA DEFENSIVA DAS GLOBAIS DE DADOS
     ======================================================================== */
  var CNH_CLASSES = ['D1', 'C2', 'B2', 'A1', 'ESP'];

  function hashSimple(str) {
    var s = String(str || 'KRV');
    var h = 0;
    for (var i = 0; i < s.length; i++) {
      h = ((h << 5) - h) + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }

  function inferLicenseFromVehicle(v) {
    if (!v) return 'C2';
    var explicit = v.requiredLicense || v.licenseClass || v.cnhClass || v.license;
    if (explicit) {
      var up = String(explicit).toUpperCase().trim();
      if (CNH_CLASSES.indexOf(up) !== -1) return up;
    }
    var t = String(v.type || '').toLowerCase();
    var tn = String(v.typeName || '').toLowerCase();
    if (t === 'moto' || tn.indexOf('moto') >= 0) return 'D1';
    if (t === 'onibus' || t === 'militar' || t === 'blindado' || t === 'especial' || t === 'ambulancia' || t === 'diplomatico' || t === 'trator' ||
        tn.indexOf('militar') >= 0 || tn.indexOf('blindad') >= 0 || tn.indexOf('ônibus') >= 0 || tn.indexOf('onibus') >= 0 || tn.indexOf('diplom') >= 0 || tn.indexOf('ambul') >= 0) {
      return 'ESP';
    }
    if (t === 'caminhao' || t === 'truck' || t === 'carreta' || tn.indexOf('caminhão') >= 0 || tn.indexOf('caminhao') >= 0) return 'A1';
    if (t === 'van' || t === 'furgao' || t === 'pickup' || t === 'caminhonete' || t === 'utilitario' || t === 'suv' ||
        tn.indexOf('furg') >= 0 || tn.indexOf('van') >= 0 || tn.indexOf('caminhon') >= 0 || tn.indexOf('pickup') >= 0) {
      return 'B2';
    }
    return 'C2';
  }

  function inferYearFromVehicle(v) {
    if (!v) return 1974;
    if (v.year) return v.year;
    if (v.modelYear) return v.modelYear;
    return 1943 + (hashSimple(v.id || v.name) % 41);
  }

  var BASIC_INSPECTION_TOOLS = [
    {
      id: 'basic_uv',
      name: 'Lanterna de Luz UV',
      shortName: 'Luz UV',
      icon: '🔦',
      weekUnlock: 1,
      dayUnlock: 1,
      discipline: 'basic',
      energyCost: 0,
      target: 'Documentos na Mesa',
      clueHint: 'Passe sobre Passaporte, CNH, CRLV, Manifesto e Permissões (Tecla 1).',
      description: 'Revela tinta fluorescente oficial nos selos governamentais e expõe falsificações.',
      anomalySeverity: 'confiscate',
      anomalyTitle: 'Selo Governamental Falsificado',
      anomalyDetail: 'Ausência de fluorescência oficial ou marca d’água inválida no carimbo estatal.'
    },
    {
      id: 'basic_xray',
      name: 'Scanner Raio-X Portátil',
      shortName: 'Raio-X',
      icon: '☢️',
      weekUnlock: 1,
      dayUnlock: 1,
      discipline: 'basic',
      energyCost: 0,
      target: 'Estrutura e Caixas do Veículo',
      clueHint: 'Ative sobre o veículo isométrico para ver dentro da lataria (Tecla 2).',
      description: 'Projeta imagem radiográfica do veículo revelando fundos falsos e densidades metálicas/orgânicas.',
      anomalySeverity: 'confiscate',
      anomalyTitle: 'Fundo Falso ou Assinatura Densa',
      anomalyDetail: 'Compartimentos ocultos na carroceria ou carga metálica/orgânica escondida em caixas.'
    },
    {
      id: 'basic_scale',
      name: 'Balança Rodoviária',
      shortName: 'Balança',
      icon: '⚖️',
      weekUnlock: 1,
      dayUnlock: 1,
      discipline: 'basic',
      energyCost: 0,
      target: 'Peso Total do Veículo',
      clueHint: 'Compare sempre o visor da Balança com o Manifesto de Carga e o Peso Máx. no CRLV.',
      description: 'Mede automaticamente o peso bruto (tara + carga) no piso da pista de inspeção.',
      anomalySeverity: 'deny',
      anomalyTitle: 'Divergência de Peso ou Excesso de Carga',
      anomalyDetail: 'Indica carga não declarada escondida ou sobrecarga acima do limite legal do veículo.'
    },
    {
      id: 'basic_k9',
      name: 'Cão Farejador K-9',
      shortName: 'Cão K-9',
      icon: '🐕',
      weekUnlock: 1,
      dayUnlock: 1,
      discipline: 'basic',
      energyCost: 0,
      target: 'Compartimentos do Veículo',
      clueHint: 'Envie para detectar pólvora, narcóticos, químicos, tabaco, álcool ou animais (Tecla 3).',
      description: 'Pastor treinado pela guarnição que marca compartimentos suspeitos e arranha fundos falsos.',
      anomalySeverity: 'confiscate',
      anomalyTitle: 'Odor de Contrabando Detectado',
      anomalyDetail: 'Sinaliza compartimentos com cheiro suspeito e pode revelar compartimentos ocultos.'
    },
    {
      id: 'basic_crowbar',
      name: 'Pé-de-Cabra Tático',
      shortName: 'Pé-de-Cabra',
      icon: '🪛',
      weekUnlock: 1,
      dayUnlock: 1,
      discipline: 'basic',
      energyCost: 0,
      target: 'Trancas e Caixas Lacradas',
      clueHint: 'Use para abrir compartimentos trancados ou caixas suspeitas (Tecla 4). Cuidado: caixa limpa cobra -R$15.',
      description: 'Ferramenta de arrombamento mecânico para acesso imediato a trancas e caixotes lacrados.',
      anomalySeverity: 'confiscate',
      anomalyTitle: 'Carga Oculta em Caixa Lacrada',
      anomalyDetail: 'Expõe o conteúdo real por trás de rótulos falsos ou trancas recusadas pelo motorista.'
    }
  ];

  var FALLBACK_TOOL_DISCIPLINES = [
    { id: 'doc_forensics', name: 'Forense Documental', icon: '🔍', color: '#3b82f6', weekUnlock: 2 },
    { id: 'mech_inspect', name: 'Inspeção Mecânica', icon: '🔩', color: '#d97706', weekUnlock: 3 },
    { id: 'sci_physics', name: 'Ciências & Física', icon: '☢️', color: '#10b981', weekUnlock: 4 },
    { id: 'bio_psych', name: 'Biometria & Psique', icon: '🧠', color: '#a855f7', weekUnlock: 5 },
    { id: 'intel_counter', name: 'Contraespionagem', icon: '☎️', color: '#ef4444', weekUnlock: 6 },
    { id: 'martial_law', name: 'Estado de Sítio', icon: '⚡', color: '#dc2626', weekUnlock: 7 }
  ];

  var DISCIPLINE_SHORT_LABELS = {
    doc_forensics: '🔍 Doc',
    mech_inspect: '🔩 Mec',
    sci_physics: '☢️ Fís',
    bio_psych: '🧠 Bio',
    intel_counter: '☎️ Intel',
    martial_law: '⚡ Sítio'
  };

  var FALLBACK_WEEKS = [
    { week: 1, startDay: 1, title: 'Semana 1 — Básico', subtitle: 'Inspeção documental e física padrão da guarita', energyBudget: 6, anomalyChance: 0, maxAnomalies: 0 },
    { week: 2, startDay: 8, title: 'Semana 2 — Forense Documental', subtitle: 'Perícia avançada em papéis, tintas, microtextos e registros', energyBudget: 8, anomalyChance: 0.35, maxAnomalies: 1 },
    { week: 3, startDay: 15, title: 'Semana 3 — Mecânica & Estrutura', subtitle: 'Endoscópio, chassi, pneus, soldas e tanques adulterados', energyBudget: 9, anomalyChance: 0.45, maxAnomalies: 1 },
    { week: 4, startDay: 22, title: 'Semana 4 — Ciências & Física', subtitle: 'Câmera térmica, radiação, espectrometria e scanner RF', energyBudget: 10, anomalyChance: 0.55, maxAnomalies: 2 },
    { week: 5, startDay: 29, title: 'Semana 5 — Biometria & Psique', subtitle: 'Polígrafo, pupilometria, voz e microexpressões', energyBudget: 11, anomalyChance: 0.62, maxAnomalies: 2 },
    { week: 6, startDay: 36, title: 'Semana 6 — Contraespionagem', subtitle: 'Cifras, interceptação de rádio e arquivos secretos do Estado', energyBudget: 12, anomalyChance: 0.7, maxAnomalies: 2 },
    { week: 7, startDay: 43, title: 'Semana 7+ — Estado de Sítio', subtitle: 'Todas as 40 ferramentas forenses liberadas em alerta máximo', energyBudget: 14, anomalyChance: 0.8, maxAnomalies: 3 }
  ];

  function computeFallbackUnlockedToolIds(weekNum, unlockAll) {
    var tools = DataBridge.getForensicTools();
    return tools.filter(function (t) {
      return unlockAll || ((Number(t.weekUnlock) || 2) <= weekNum);
    }).map(function (t) { return t.id; });
  }

  var DataBridge = {
    getItems: function () {
      var fi = window.FRONTIER_ITEMS;
      if (!fi) return [];
      if (Array.isArray(fi)) return fi;
      return fi.items || fi.ITEMS || fi.all || fi.list || [];
    },
    getCategories: function () {
      if (Array.isArray(window.FRONTIER_CATEGORIES) && window.FRONTIER_CATEGORIES.length) {
        return window.FRONTIER_CATEGORIES;
      }
      var seen = {};
      var out = [];
      this.getItems().forEach(function (it) {
        var c = it.category || it.categoria || 'geral';
        if (!seen[c]) {
          seen[c] = true;
          out.push({ id: c, name: DataBridge.formatCategory(c) });
        }
      });
      return out;
    },
    formatCategory: function (cat) {
      if (!cat) return 'Geral';
      var cats = window.FRONTIER_CATEGORIES;
      if (Array.isArray(cats)) {
        for (var i = 0; i < cats.length; i++) {
          if (cats[i].id === cat) return cats[i].name;
        }
      }
      return String(cat).replace(/[_-]/g, ' ').replace(/\b\w/g, function (m) { return m.toUpperCase(); });
    },
    getDecrees: function () {
      var fd = window.FRONTIER_DECREES;
      if (!fd) return [];
      if (Array.isArray(fd)) return fd;
      return fd.decrees || fd.DECREES || fd.all || fd.list || [];
    },
    getVehicles: function () {
      var fv = window.FRONTIER_VEHICLES;
      if (!fv) return [];
      if (Array.isArray(fv)) return fv;
      return fv.vehicles || fv.VEHICLES || fv.archetypes || fv.all || fv.list || [];
    },
    getToolDisciplines: function () {
      if (Array.isArray(window.FRONTIER_TOOL_DISCIPLINES) && window.FRONTIER_TOOL_DISCIPLINES.length) {
        return window.FRONTIER_TOOL_DISCIPLINES;
      }
      return FALLBACK_TOOL_DISCIPLINES;
    },
    getDisciplineById: function (discId) {
      if (discId === 'basic') {
        return { id: 'basic', name: 'Básico (Posto)', icon: '🛡️', color: '#c9a23f', weekUnlock: 1 };
      }
      var list = this.getToolDisciplines();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === discId) return list[i];
      }
      return { id: discId || 'forensics', name: 'Forense', icon: '🔬', color: '#0284c7', weekUnlock: 2 };
    },
    getWeeks: function () {
      if (Array.isArray(window.FRONTIER_WEEKS) && window.FRONTIER_WEEKS.length) {
        return window.FRONTIER_WEEKS;
      }
      return FALLBACK_WEEKS;
    },
    getWeekForDay: function (dayNum) {
      var d = Math.max(1, parseInt(dayNum, 10) || 1);
      var weeks = this.getWeeks();
      var chosen = weeks[0];
      for (var i = 0; i < weeks.length; i++) {
        if (d >= (Number(weeks[i].startDay) || 1)) {
          chosen = weeks[i];
        }
      }
      return chosen || FALLBACK_WEEKS[0];
    },
    getBasicTools: function () {
      return BASIC_INSPECTION_TOOLS;
    },
    getForensicTools: function () {
      var ft = window.FRONTIER_TOOLS;
      if (!ft) return [];
      if (Array.isArray(ft)) return ft;
      return ft.tools || ft.TOOLS || ft.all || ft.list || [];
    },
    getForensicToolById: function (toolId) {
      var list = this.getForensicTools();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === toolId) return list[i];
      }
      return null;
    },
    runForensicTool: function (enc, toolId) {
      var gen = window.FRONTIER_GEN;
      if (gen && typeof gen.runForensicTool === 'function' && enc && enc.raw) {
        try {
          var res = gen.runForensicTool(enc.raw, toolId);
          if (res && typeof res === 'object') return res;
        } catch (e) {}
      }
      var tool = this.getForensicToolById(toolId) || { id: toolId, name: toolId, icon: '🔬', cleanReading: 'Nenhuma anomalia detectada.', alertReading: 'Anomalia crítica registrada!', anomalyCode: '', anomalyDetail: '' };
      var anomalies = (enc && Array.isArray(enc.forensicAnomalies)) ? enc.forensicAnomalies : [];
      var hit = null;
      for (var i = 0; i < anomalies.length; i++) {
        var an = anomalies[i];
        if (an && (an.toolId === toolId || (tool.anomalyCode && an.code === tool.anomalyCode) || an.anomalyCode === tool.anomalyCode)) {
          hit = an;
          break;
        }
      }
      if (hit) {
        return {
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon || '🔬',
          found: true,
          alertLevel: 'critical',
          reading: hit.alertReading || tool.alertReading || 'Anomalia crítica confirmada pelo instrumento.',
          detail: hit.detail || hit.anomalyDetail || tool.anomalyDetail || 'Infração forense confirmada.',
          anomalyCode: hit.code || hit.anomalyCode || tool.anomalyCode || ''
        };
      }
      return {
        toolId: tool.id,
        toolName: tool.name,
        icon: tool.icon || '🔬',
        found: false,
        alertLevel: 'clear',
        reading: tool.cleanReading || 'Leitura dentro dos parâmetros normais da República.',
        detail: '',
        anomalyCode: ''
      };
    },
    getNewspaperVariations: function () {
      var np = window.FRONTIER_NEWSPAPER;
      if (np && typeof np.getVariationCount === 'function') {
        try {
          var res = np.getVariationCount();
          if (res && typeof res === 'object') return res;
        } catch (e) {}
      }
      return {
        total: 1000000,
        headlines: 1000,
        weirdReports: 100,
        economy: 100,
        letters: 100,
        classifieds: 100,
        formattedTotal: '1.000.000+'
      };
    },
    generateNewspaperEdition: function (dayConfig, seedOffset) {
      var np = window.FRONTIER_NEWSPAPER;
      var offset = parseInt(seedOffset, 10) || 0;
      if (np && typeof np.generateEdition === 'function') {
        try {
          var ed = np.generateEdition(dayConfig || { day: 1, dayNumber: 1, currentDate: computeDateStr(1) }, offset);
          if (ed && typeof ed === 'object') return ed;
        } catch (e) {}
      }
      var dNum = (dayConfig && (dayConfig.dayNumber || dayConfig.day)) || 1;
      var dStr = (dayConfig && (dayConfig.currentDate || dayConfig.date)) || computeDateStr(dNum);
      return {
        editionNumber: 400 + dNum + offset,
        dateStr: dStr,
        motto: '“ORDEM, AÇO E SILÊNCIO”',
        mainArticle: {
          kicker: 'DECRETO DO COMITÊ CENTRAL',
          headline: (dayConfig && dayConfig.headline) || 'MINISTÉRIO PROÍBE SUSPIROS NÃO AUTORIZADOS NA FILA DA FRONTEIRA',
          lead: (dayConfig && dayConfig.briefing) || 'O Comitê de Disciplina determinou que toda inspiração profunda exige guia carimbada em três vias.',
          body: 'Segundo comunicado emitido nesta madrugada, cidadãos flagrados demonstrando cansaço cívico enquanto aguardam a revista rodoviária deverão pagar taxa de entusiasmo patriótico.',
          ministerQuote: '“Quem não sorri diante da burocracia tem algo escondido no estepe.” — Ministro da Coerência Estatal',
          stupidityIndex: 91
        },
        weirdReport: {
          city: 'Kravograd',
          headline: 'Inaugurada fila oficial para agendar vaga na fila do carimbo',
          body: 'Mais de 400 moradores compareceram ao pátio de concreto sob chuva fina para obter a senha que permite requerer a senha definitiva na semana que vem.'
        },
        economyBrief: {
          headline: 'Produção de beterrabas bate recorde de 430% no papel timbrado',
          body: 'O relatório trimestral confirmou abundância absoluta em todos os gráficos coloridos pendurados na sede do Ministério.',
          officialLie: 'Qualquer prateleira vazia é apenas uma ilusão de óptica causada por iluminação ocidental.'
        },
        citizenLetter: {
          author: 'Camarada B. K.',
          city: 'Setor 4',
          text: 'Prezado editor, escrevo para elogiar o aquecimento estatal que [CENSURADO] e deixou nossos pés [CENSURADO] durante toda a semana.',
          censorNote: 'NOTA DO CENSOR: O leitor foi convidado a revisar seu entusiasmo em curso noturno obrigatório.'
        },
        weatherLie: {
          actualWeather: (dayConfig && dayConfig.weather && (dayConfig.weather.label || dayConfig.weather)) || 'Neblina gelada',
          officialForecast: 'Sol radiante e brisa tropical de 24°C por ordem ministerial',
          warning: 'Portar guarda-chuva em dia oficialmente ensolarado configura derrotismo meteorológico.'
        },
        classifieds: [
          'TROCA-SE rádio que só sintoniza o Hino Nacional por par de meias secas.',
          'VENDE-SE formulário em branco (carimbado ontem). Tratar atrás da guarita.',
          'PROCURA-SE gato cinzento que fugiu levando o cartão de racionamento.'
        ],
        horoscope: {
          sign: 'Trator Ascendente em Concreto',
          text: 'Os astros aprovam sua obediência hoje. Evite perguntas difíceis e confira os selos sob luz ultravioleta.'
        },
        tempPolicyNotice: {
          summary: 'Fique atento às janelas temporárias de liberação e proibições relâmpago anunciadas para hoje.',
          notes: []
        }
      };
    },
    getPropagandaStats: function () {
      var fp = window.FRONTIER_PROPAGANDA;
      if (fp && typeof fp.getVariationCount === 'function') {
        try {
          var res = fp.getVariationCount();
          if (res && typeof res === 'object') return res;
        } catch (e) {}
      }
      return {
        total: 500000,
        proRegime: 250000,
        antiRegime: 250000,
        proPercent: 50,
        antiPercent: 50,
        formattedTotal: '500.000+',
        formattedPro: '250.000+',
        formattedAnti: '250.000+'
      };
    },
    generatePropaganda: function (options) {
      var opts = options || {};
      var fp = window.FRONTIER_PROPAGANDA;
      if (fp && typeof fp.generate === 'function') {
        try {
          var item = fp.generate(opts);
          if (item && typeof item === 'object') return item;
        } catch (e) {}
      }
      var side = (opts.side === 'pro' || opts.side === 'anti')
        ? opts.side
        : (Math.random() < 0.5 ? 'pro' : 'anti');
      var tone = (opts.tone && opts.tone !== 'any') ? opts.tone : (side === 'pro' ? 'influencia' : 'zombaria');
      var toneLabels = {
        chantagem: 'CHANTAGEM EMOCIONAL',
        influencia: 'INFLUÊNCIA IDEOLÓGICA',
        zombaria: 'ZOMBARIA ÁCIDA',
        ameaca: 'AMEAÇA DIRETA'
      };
      if (side === 'pro') {
        return {
          id: 'PROP-PRO-198501',
          side: 'pro',
          sideLabel: '★ A FAVOR DE KRAVÓVIA',
          tone: tone,
          toneLabel: toneLabels[tone] || 'INFLUÊNCIA IDEOLÓGICA',
          format: 'alto_falante',
          formatLabel: 'ALTO-FALANTE DA GUARITA',
          sender: 'Ministério da Verdade de Kravóvia',
          headline: 'OBEDIÊNCIA AO CARIMBO GARANTE AQUECIMENTO E ORGULHO PATRIÓTICO!',
          body: 'O Comitê Central relembra a todos os servidores da fronteira que a vigilância constante mantém os inimigos longe e o suprimento de batatas oficialmente garantido no papel.',
          slogan: 'CARIMBE COM FIRMEZA, PENSE COM PERMISSÃO!',
          footer: 'Transmissão oficial em volume máximo — República Suprema de Kravóvia.'
        };
      }
      return {
        id: 'PROP-ANTI-198502',
        side: 'anti',
        sideLabel: '✊ CONTRA O REGIME',
        tone: tone,
        toneLabel: toneLabels[tone] || 'ZOMBARIA ÁCIDA',
        format: 'panfleto_rebelde',
        formatLabel: 'PANFLETO CLANDESTINO',
        sender: 'Rádio Pirata Voz Livre de Kravograd',
        headline: 'O PALÁCIO PROMETEU ABUNDÂNCIA E ENTREGOU FILA PARA CARIMBAR A FILA!',
        body: 'Enquanto os ministros brindam com café importado contrabandeado por eles mesmos, o inspetor da fronteira congela na guarita contando pregos. Quem realmente controla a fronteira?',
        slogan: 'ABRA OS OLHOS ANTES QUE CARIMBEM SUA CONSCIÊNCIA!',
        footer: 'Distribuição clandestina — destrua se ouvir botas no pátio.'
      };
    },
    generatePropagandaPair: function (seed, tone) {
      var fp = window.FRONTIER_PROPAGANDA;
      var chosenTone = (tone && tone !== 'any') ? tone : 'any';
      var baseSeed = (seed !== undefined && seed !== null) ? seed : (Date.now() + Math.floor(Math.random() * 99999));
      if (fp && chosenTone === 'any' && typeof fp.generatePair === 'function') {
        try {
          var pair = fp.generatePair(baseSeed);
          if (pair && pair.pro && pair.anti) return pair;
        } catch (e) {}
      }
      return {
        pro: this.generatePropaganda({ side: 'pro', tone: chosenTone, seed: baseSeed }),
        anti: this.generatePropaganda({ side: 'anti', tone: chosenTone, seed: hashSimple(String(baseSeed) + '|ANTI') })
      };
    },
    generatePropagandaBatch: function (count, options) {
      var n = Math.max(2, parseInt(count, 10) || 6);
      var opts = options || {};
      var fp = window.FRONTIER_PROPAGANDA;
      if (fp && typeof fp.generateBatch === 'function') {
        try {
          var list = fp.generateBatch(n, opts);
          if (Array.isArray(list) && list.length) return list;
        } catch (e) {}
      }
      var out = [];
      for (var i = 0; i < n; i++) {
        out.push(this.generatePropaganda({
          side: i % 2 === 0 ? 'pro' : 'anti',
          tone: opts.tone || 'any',
          seed: (opts.seed || Date.now()) + i * 911
        }));
      }
      return out;
    },
    renderPortraitSVG: function (personOrSeed, opts) {
      if (window.PRBridge && typeof window.PRBridge.renderPixelPortraitHTML === 'function') {
        var prImg = window.PRBridge.renderPixelPortraitHTML(personOrSeed, opts);
        if (prImg) return prImg;
      }
      if (personOrSeed && typeof personOrSeed === 'object' && typeof personOrSeed.portraitSVG === 'string' && personOrSeed.portraitSVG.indexOf('<svg') >= 0 && !opts) {
        return personOrSeed.portraitSVG;
      }
      var fw = window.FRONTIER_WORLD;
      if (fw && typeof fw.renderPortraitSVG === 'function') {
        try {
          var seed = personOrSeed;
          var pOpts = Object.assign({}, opts || {});
          if (personOrSeed && typeof personOrSeed === 'object') {
            seed = personOrSeed.portraitSeed || personOrSeed.seed || personOrSeed.name || 'CIT-1';
            if (pOpts.gender === undefined && personOrSeed.gender) pOpts.gender = personOrSeed.gender;
            if (pOpts.nervous === undefined && personOrSeed.nervous !== undefined) pOpts.nervous = personOrSeed.nervous;
            if (pOpts.uniform === undefined && personOrSeed.isOfficial !== undefined) pOpts.uniform = personOrSeed.isOfficial;
          }
          var svg = fw.renderPortraitSVG(seed, pOpts);
          if (svg && typeof svg === 'string') return svg;
        } catch (e) {}
      }
      return DataBridge.fallbackPortraitSVG(personOrSeed);
    },
    renderSealSVG: function (countryId, isForged, uvActive) {
      var fw = window.FRONTIER_WORLD;
      if (fw && typeof fw.renderSealSVG === 'function') {
        try {
          var svg = fw.renderSealSVG(countryId || 'kravovia', !!isForged, !!uvActive);
          if (svg && typeof svg === 'string') return svg;
        } catch (e) {}
      }
      return DataBridge.fallbackSealSVG(!!isForged, !!uvActive);
    },
    renderVehicleSVG: function (vehicle, opts) {
      var arch = vehicle && (vehicle.archetype || vehicle);
      var colorHex = (vehicle && (vehicle.colorHex || vehicle.color)) || '#5a6a78';
      var plate = (vehicle && (vehicle.plate || vehicle.realPlate)) || 'KRV-0000';
      if (arch && typeof arch.renderSVG === 'function') {
        try {
          var svg = arch.renderSVG(colorHex, plate, opts || {});
          if (svg && typeof svg === 'string') return svg;
        } catch (e) {}
      }
      return DataBridge.fallbackVehicleSVG(colorHex, plate);
    },
    fallbackPortraitSVG: function (person) {
      var name = (person && (person.name || person.holderName)) || 'Cidadão';
      var hash = hashSimple(name);
      var skins = ['#e6c5a3', '#d7ae87', '#c29169', '#f0d4b7', '#9f704c'];
      var coats = ['#3b4531', '#4a3629', '#2f3d33', '#4b2929', '#2b3545'];
      var hairs = ['#1e1b18', '#4a3525', '#6e563f', '#8e8a84', '#2e221b'];
      var skin = skins[hash % skins.length];
      var coat = coats[(hash >> 2) % coats.length];
      var hair = hairs[(hash >> 4) % hairs.length];
      return '<svg viewBox="0 0 90 110" xmlns="http://www.w3.org/2000/svg">' +
        '<rect width="90" height="110" fill="#d8ceb6"/>' +
        '<path d="M8 110 Q12 82 32 78 L58 78 Q78 82 82 110 Z" fill="' + coat + '" stroke="#1b1a17" stroke-width="2"/>' +
        '<rect x="38" y="66" width="14" height="16" fill="' + skin + '" stroke="#1b1a17" stroke-width="1.6"/>' +
        '<ellipse cx="45" cy="48" rx="22" ry="26" fill="' + skin + '" stroke="#1b1a17" stroke-width="2"/>' +
        '<path d="M23 42 Q24 18 45 20 Q66 18 67 42 Q55 30 45 31 Q35 30 23 42 Z" fill="' + hair + '" stroke="#1b1a17" stroke-width="1.6"/>' +
        '<circle cx="36" cy="48" r="2.2" fill="#1b1917"/>' +
        '<circle cx="54" cy="48" r="2.2" fill="#1b1917"/>' +
        '<path d="M38 64 Q45 67 52 64" fill="none" stroke="#1b1a17" stroke-width="1.8"/>' +
        '</svg>';
    },
    fallbackSealSVG: function (forged, uvActive) {
      var stroke = uvActive ? (forged ? '#fb7185' : '#22d3ee') : (forged ? '#7c2d12' : '#1f4e78');
      var label = uvActive ? (forged ? 'FRAUDE' : 'UV OK') : 'OFICIAL';
      return '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="40" cy="40" r="34" fill="none" stroke="' + stroke + '" stroke-width="3" stroke-dasharray="' + (forged ? '7 4' : 'none') + '"/>' +
        '<circle cx="40" cy="40" r="27" fill="none" stroke="' + stroke + '" stroke-width="1.4"/>' +
        '<text x="40" y="44" text-anchor="middle" fill="' + stroke + '" font-family="Courier New, monospace" font-size="11" font-weight="bold">' + label + '</text>' +
        '</svg>';
    },
    fallbackVehicleSVG: function (color, plate) {
      return '<svg viewBox="0 0 460 320" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="75,215 290,115 390,155 175,255" fill="' + color + '" stroke="#1b1a17" stroke-width="3"/>' +
        '<polygon points="130,175 265,112 335,140 200,203" fill="#465763" stroke="#1b1a17" stroke-width="2.5"/>' +
        '<ellipse cx="145" cy="242" rx="22" ry="16" fill="#1d1c19" stroke="#1b1a17" stroke-width="3"/>' +
        '<ellipse cx="325" cy="168" rx="20" ry="15" fill="#1d1c19" stroke="#1b1a17" stroke-width="3"/>' +
        '<rect x="176" y="218" width="76" height="18" fill="#f3ebd3" stroke="#1b1a17" stroke-width="2"/>' +
        '<text x="214" y="231" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#1b1a17">' + escapeHtml(plate) + '</text>' +
        '</svg>';
    }
  };

  /* ========================================================================
     2. MINI-ÍCONES SVG EM NANQUIM PARA A CNH (D1 / C2 / B2 / A1 / ESP) E MANIFESTO
     ======================================================================== */
  function renderCnhClassIconSVG(cls) {
    if (cls === 'D1') {
      // Moto desenhada à mão
      return '<svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="11" cy="17" r="4.8" fill="none" stroke="#1b1a17" stroke-width="2"/>' +
        '<circle cx="33" cy="17" r="4.8" fill="none" stroke="#1b1a17" stroke-width="2"/>' +
        '<path d="M11 17 L18 10 L27 10 L33 17 M25 10 L29 5 L33 5 M15 11 L21 11" fill="none" stroke="#1b1a17" stroke-width="2" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (cls === 'C2') {
      // Carro de passeio
      return '<svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M5 16 L6 11 L13 10 L17 5 L29 5 L34 10 L39 11 L39 16 Z" fill="#8faec2" stroke="#1b1a17" stroke-width="1.8"/>' +
        '<circle cx="13" cy="17" r="3.4" fill="#1b1a17"/>' +
        '<circle cx="32" cy="17" r="3.4" fill="#1b1a17"/>' +
        '</svg>';
    }
    if (cls === 'B2') {
      // Van / Furgão / Utilitário
      return '<svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M5 16 L5 6 L30 6 L36 10 L39 11 L39 16 Z" fill="#8ea383" stroke="#1b1a17" stroke-width="1.8"/>' +
        '<rect x="26" y="8" width="7" height="4" fill="#e6f2f7" stroke="#1b1a17" stroke-width="1.2"/>' +
        '<circle cx="12" cy="17" r="3.4" fill="#1b1a17"/>' +
        '<circle cx="32" cy="17" r="3.4" fill="#1b1a17"/>' +
        '</svg>';
    }
    if (cls === 'A1') {
      // Caminhão pesado
      return '<svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="5" width="23" height="11" fill="#c79e59" stroke="#1b1a17" stroke-width="1.8"/>' +
        '<path d="M27 16 L27 8 L35 8 L39 12 L39 16 Z" fill="#6f8760" stroke="#1b1a17" stroke-width="1.8"/>' +
        '<circle cx="10" cy="17.5" r="3.2" fill="#1b1a17"/>' +
        '<circle cx="18" cy="17.5" r="3.2" fill="#1b1a17"/>' +
        '<circle cx="33" cy="17.5" r="3.2" fill="#1b1a17"/>' +
        '</svg>';
    }
    // ESP — Militar / Blindado / Ônibus / Especial
    return '<svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="6,16 10,8 33,8 39,13 38,16" fill="#5e6e48" stroke="#1b1a17" stroke-width="1.8"/>' +
      '<polygon points="22,3 23.6,6.8 27.5,7 24.4,9.4 25.4,13 22,10.8 18.6,13 19.6,9.4 16.5,7 20.4,6.8" fill="#c93728" stroke="#1b1a17" stroke-width="0.9"/>' +
      '<circle cx="12" cy="17.5" r="3.1" fill="#1b1a17"/>' +
      '<circle cx="22" cy="17.5" r="3.1" fill="#1b1a17"/>' +
      '<circle cx="32" cy="17.5" r="3.1" fill="#1b1a17"/>' +
      '</svg>';
  }

  function renderManifestTruckIconSVG() {
    return '<svg class="manifest-truck-ico" viewBox="0 0 38 22" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="2" y="4" width="21" height="12" fill="#e8cd86" stroke="#1b1a17" stroke-width="1.8"/>' +
      '<path d="M23 16 L23 7 L31 7 L35 11 L35 16 Z" fill="#c45242" stroke="#1b1a17" stroke-width="1.8"/>' +
      '<circle cx="8" cy="17.5" r="3" fill="#1b1a17"/>' +
      '<circle cx="16" cy="17.5" r="3" fill="#1b1a17"/>' +
      '<circle cx="30" cy="17.5" r="3" fill="#1b1a17"/>' +
      '</svg>';
  }

  /* ========================================================================
     3. UTILITÁRIOS GERAIS
     ======================================================================== */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatWeight(kg) {
    var num = Math.round((Number(kg) || 0) * 10) / 10;
    return num.toLocaleString('pt-BR') + ' kg';
  }

  function normalizeAction(act) {
    if (!act) return 'approve';
    var s = String(act).toLowerCase().trim();
    if (s === 'approve' || s === 'aprovar' || s === 'allow' || s === 'pass' || s === 'liberar') return 'approve';
    if (s === 'deny' || s === 'negar' || s === 'reject' || s === 'rejeitar' || s === 'turnback' || s === 'recusar') return 'deny';
    if (s === 'confiscate' || s === 'confiscar' || s === 'arrest' || s === 'prender' || s === 'seize' || s === 'apreender') return 'confiscate';
    return 'approve';
  }

  function formatActionLabel(act) {
    var a = normalizeAction(act);
    if (a === 'approve') return 'APROVAR ENTRADA';
    if (a === 'deny') return 'REJEITAR / NEGAR';
    if (a === 'confiscate') return 'CONFISCAR & PRENDER';
    return String(act || '---').toUpperCase();
  }

  function getAudio() {
    return window.FRONTIER_AUDIO || {
      muted: false,
      toggleMute: function () { return false; },
      playStamp: function () {},
      playGate: function () {},
      playEngine: function () {},
      playPaper: function () {},
      playUV: function () {},
      playXray: function () {},
      playDog: function () {},
      playCrowbar: function () {},
      playSiren: function () {},
      playCoin: function () {},
      playResult: function () {},
      playClick: function () {}
    };
  }

  /* ========================================================================
     4. ESTADO GLOBAL DO JOGO E DA MESA ARRASTÁVEL
     ======================================================================== */
  var state = {
    mode: 'campaign',
    day: 1,
    unlockAllTools: false,
    lastBriefedWeek: 0,
    credits: 100,
    loyalty: 75,
    warnings: 0,
    maxWarnings: 3,

    family: {
      sick: false,
      hungryDays: 0,
      coldDays: 0,
      unpaidRentDays: 0
    },

    stats: {
      totalInspected: 0,
      totalCorrect: 0,
      totalConfiscated: 0,
      totalBribesTaken: 0,
      fugitivesCaught: 0
    },

    dayData: null,
    vehicleIndex: 0,
    currentEncounter: null,
    dayStats: {
      correct: 0,
      wrong: 0,
      bonuses: 0,
      fines: 0,
      bribesTaken: 0,
      bribesAmount: 0,
      seizures: 0,
      fugitivesCaught: 0
    },

    // Estado da inspeção do veículo atual
    selectedCompartmentId: null,
    drawerOpen: false,
    uvActive: false,
    xrayActive: false,
    k9Used: false,
    k9Alerts: {},
    flaggedItems: {},
    openedCleanCrates: 0,
    bribeResolved: false,
    bribeAccepted: false,
    bribeDenounced: false,
    decisionLocked: false,

    // Estado Forense Avançado (+40 Ferramentas)
    energyMax: 6,
    energyLeft: 6,
    forensicsDrawerOpen: false,
    forensicDisciplineFilter: 'all',
    forensicSearchQuery: '',
    forensicUsed: {},
    forensicOpened: {},
    forensicBenchSession: null,
    forensicLog: [],
    forensicCriticalCount: 0,
    peekedCrates: {},
    forensicHotspotTags: {},

    // Fuga / Alarme
    fleeActive: false,
    fleeTimerId: null,
    fleeDeadline: 0,
    fleeDuration: 4600,
    fleeTriggeredOnce: false,

    // Mesa arrastável
    deskTopZ: 15,

    // Catálogo modal
    catalogMode: 'items',
    catalogLimit: 120,
    vehicleCatalogLimit: 36,

    // Jornal completo (Banca / Edições Extras)
    newspaperSeedOffset: 0,
    currentNewspaperEdition: null,
    previewDayData: null,

    // Motor de Propagandas Políticas Satíricas (50% Pró / 50% Contra)
    propagandaToneFilter: 'any',
    propagandaCurrentPair: null,
    propagandaBatch: [],
    propagandaSeedCounter: 1,
    propagandaTickerItem: null,
    propagandaTickerReactedKey: '',
    propagandaTickerSideOrder: ['pro', 'anti']
  };

  /* ========================================================================
     5. INTEGRAÇÃO COM FRONTIER_GEN (DIAS, CASOS E AVALIAÇÃO)
     ======================================================================== */
  function buildDayData(dayNum) {
    var gen = window.FRONTIER_GEN;
    var raw = null;
    if (gen && typeof gen.createDayConfig === 'function') {
      var catalogLen = Array.isArray(window.FRONTIER_DAYS) ? window.FRONTIER_DAYS.length : 10;
      var genArg = (state.mode === 'endless')
        ? (dayNum <= catalogLen ? (catalogLen + dayNum) : dayNum)
        : dayNum;
      raw = gen.createDayConfig(genArg, {
        unlockAllTools: Boolean(state.unlockAllTools),
        discoveredFactions: Array.isArray(state.discoveredFactions) ? state.discoveredFactions.slice() : []
      });
    }
    if (raw) return normalizeDayData(raw, dayNum);
    return buildFallbackDayData(dayNum);
  }

  function normalizeWeather(w) {
    var s = String(w || '').toLowerCase();
    if (s.indexOf('neve') >= 0 || s.indexOf('snow') >= 0) return { id: 'snow', label: 'NEVASCA' };
    if (s.indexOf('chuva') >= 0 || s.indexOf('rain') >= 0 || s.indexOf('tempest') >= 0) return { id: 'rain', label: 'CHUVA FRIA' };
    if (s.indexOf('noit') >= 0 || s.indexOf('noturn') >= 0) return { id: 'fog', label: 'TURNO NOTURNO' };
    if (s.indexOf('nebl') >= 0 || s.indexOf('fog') >= 0) return { id: 'fog', label: 'NEBLINA DENSA' };
    return { id: 'fog', label: s ? s.toUpperCase() : 'CÉU CINZENTO' };
  }

  function computeDateStr(dayNum) {
    var now = new Date();
    var d = new Date(1985, now.getMonth(), now.getDate() + Math.max(0, (dayNum || 1) - 1));
    var dd = String(d.getDate()).padStart(2, '0');
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    return dd + '/' + mm + '/' + d.getFullYear();
  }

  function normalizeDayData(raw, displayDay) {
    var decrees = Array.isArray(raw.decrees) ? raw.decrees : [];
    var dayCatalog = Array.isArray(window.FRONTIER_DAYS) ? window.FRONTIER_DAYS : [];
    var campaignEntry = (state.mode === 'campaign' && dayCatalog[displayDay - 1]) ? dayCatalog[displayDay - 1] : null;
    if (campaignEntry && Array.isArray(campaignEntry.fixedDecreeIds) && campaignEntry.fixedDecreeIds.length) {
      var allDecs = DataBridge.getDecrees();
      var existingIds = {};
      decrees.forEach(function (d) { existingIds[d.id] = true; });
      campaignEntry.fixedDecreeIds.forEach(function (fid) {
        if (!existingIds[fid]) {
          var found = allDecs.find(function (d) { return d.id === fid; });
          if (found) {
            decrees.unshift(found);
            existingIds[fid] = true;
          }
        }
      });
      raw.decrees = decrees;
    }

    var newspaper = raw.newspaper || DataBridge.generateNewspaperEdition(raw, 0);
    var fallbackWeek = DataBridge.getWeekForDay(displayDay);
    var weekNumber = Number(raw.weekNumber) || (fallbackWeek && fallbackWeek.week) || Math.max(1, Math.floor((displayDay - 1) / 7) + 1);
    var weekInfo = raw.weekInfo || fallbackWeek || FALLBACK_WEEKS[0];
    var energyBudget = Number(raw.energyBudget) || (weekInfo && Number(weekInfo.energyBudget)) || Math.min(14, 5 + weekNumber);
    var unlockedToolIds = Array.isArray(raw.unlockedToolIds)
      ? raw.unlockedToolIds.slice()
      : computeFallbackUnlockedToolIds(weekNumber, state.unlockAllTools);

    return {
      raw: raw,
      day: displayDay,
      weekNumber: weekNumber,
      weekInfo: weekInfo,
      energyBudget: energyBudget,
      unlockedToolIds: unlockedToolIds,
      date: raw.currentDate || computeDateStr(displayDay),
      edition: (newspaper && newspaper.editionNumber) || (400 + displayDay),
      title: raw.title || ('Dia ' + displayDay),
      headline: raw.headline || ('DIA ' + displayDay + ': VIGILÂNCIA MÁXIMA NA FRONTEIRA'),
      subhead: raw.briefing || raw.subhead || 'Cumpra todos os decretos ativos do Ministério da Segurança Fronteiriça.',
      weather: normalizeWeather(raw.weather),
      quota: raw.quota || 6,
      decrees: decrees,
      tempAmnesties: Array.isArray(raw.tempAmnesties) ? raw.tempAmnesties : [],
      tempFlashBans: Array.isArray(raw.tempFlashBans) ? raw.tempFlashBans : [],
      timedAllowedNow: Array.isArray(raw.timedAllowedNow) ? raw.timedAllowedNow : [],
      timedExpiredRecently: Array.isArray(raw.timedExpiredRecently) ? raw.timedExpiredRecently : [],
      timedBannedNow: Array.isArray(raw.timedBannedNow) ? raw.timedBannedNow : [],
      newspaper: newspaper,
      wanted: raw.wanted || null,
      wantedList: Array.isArray(raw.wantedList) && raw.wantedList.length ? raw.wantedList : (raw.wanted ? [raw.wanted] : []),
      tip: raw.tip || (campaignEntry && campaignEntry.tip) || 'Arraste os papéis na mesa, confira a classe da CNH azul, passe Luz UV nos selos e compare a Balança com o Manifesto.'
    };
  }

  function buildFallbackDayData(dayNum) {
    var allDecrees = DataBridge.getDecrees();
    var decrees = allDecrees.slice(0, Math.min(allDecrees.length, 2 + Math.min(dayNum, 3)));
    var weekInfo = DataBridge.getWeekForDay(dayNum);
    var weekNumber = (weekInfo && weekInfo.week) || Math.max(1, Math.floor((dayNum - 1) / 7) + 1);
    var energyBudget = (weekInfo && Number(weekInfo.energyBudget)) || Math.min(14, 5 + weekNumber);
    var unlockedToolIds = computeFallbackUnlockedToolIds(weekNumber, state.unlockAllTools);
    var rawStub = {
      day: dayNum,
      dayNumber: dayNum,
      weekNumber: weekNumber,
      weekInfo: weekInfo,
      energyBudget: energyBudget,
      unlockedToolIds: unlockedToolIds,
      currentDate: computeDateStr(dayNum),
      decrees: decrees,
      tempAmnesties: [],
      tempFlashBans: [],
      timedAllowedNow: [],
      timedExpiredRecently: [],
      timedBannedNow: [],
      quota: 5,
      weather: 'neblina'
    };
    var np = DataBridge.generateNewspaperEdition(rawStub, 0);
    return {
      raw: rawStub,
      day: dayNum,
      weekNumber: weekNumber,
      weekInfo: weekInfo,
      energyBudget: energyBudget,
      unlockedToolIds: unlockedToolIds,
      date: rawStub.currentDate,
      edition: (np && np.editionNumber) || (400 + dayNum),
      headline: 'DECRETO DO PARTIDO: CONTROLE ABSOLUTO NA FRONTEIRA',
      subhead: 'Contrabandistas intensificam operações no Setor 4.',
      weather: normalizeWeather('neblina'),
      quota: 5,
      decrees: decrees,
      tempAmnesties: [],
      tempFlashBans: [],
      timedAllowedNow: [],
      timedExpiredRecently: [],
      timedBannedNow: [],
      newspaper: np,
      wanted: null,
      tip: 'Cruze a Balança Rodoviária com o Manifesto, confira a classe da CNH e verifique os selos com Luz UV.'
    };
  }

  function getNextEncounter(dayData, index) {
    var gen = window.FRONTIER_GEN;
    var rawCase = null;
    if (gen && typeof gen.generateCase === 'function') {
      rawCase = gen.generateCase(dayData.raw || dayData, index);
    }
    if (rawCase) return normalizeEncounter(rawCase, dayData, index);
    return buildFallbackEncounter(dayData, index);
  }

  function normalizeCompartments(rawCase) {
    var rawComps = (rawCase && rawCase.compartments) || (rawCase && rawCase.vehicle && rawCase.vehicle.compartments) || [];
    return rawComps.map(function (c, idx) {
      var cx = (c.x !== undefined ? Number(c.x) : (22 + idx * 18)) + (c.w ? Number(c.w) / 2 : 0);
      var cy = (c.y !== undefined ? Number(c.y) : 52) + (c.h ? Number(c.h) / 2 : 0);
      cx = Math.max(10, Math.min(90, Math.round(cx)));
      cy = Math.max(18, Math.min(84, Math.round(cy)));

      var rawItems = c.items || [];
      var items = rawItems.map(function (entry, iIdx) {
        return normalizeCargoItem(entry, c.id || ('comp_' + idx), iIdx);
      });

      return {
        raw: c,
        id: c.id || ('comp_' + idx),
        name: c.name || ('Compartimento ' + (idx + 1)),
        x: cx,
        y: cy,
        locked: Boolean(c.locked),
        unlocked: !c.locked,
        hidden: Boolean(c.hidden),
        revealed: !c.hidden,
        inspected: false,
        items: items
      };
    });
  }

  function normalizeCargoItem(entry, compId, idx) {
    var base = (entry && entry.item && typeof entry.item === 'object') ? entry.item : (entry || {});
    var qty = entry.quantity || 1;
    var weight = Number(entry.weight !== undefined ? entry.weight : (base.weight || 5));
    var metal = Boolean(entry.metal || base.metal);
    var organic = Boolean(entry.organic || base.organic);
    var xraySig = metal && organic ? 'METÁLICO + ORGÂNICO' : (metal ? 'METÁLICO DENSO' : (organic ? 'ORGÂNICO' : 'BAIXA DENSIDADE'));
    var smell = entry.smell || base.smell || 'nenhum';

    return {
      uid: compId + '_item_' + idx,
      raw: entry,
      id: entry.itemId || base.id || ('it_' + idx),
      name: entry.name || base.name || 'Volume Desconhecido',
      icon: entry.icon || base.icon || '📦',
      category: entry.category || base.category || 'geral',
      sub: entry.sub || base.sub || '',
      categoryLabel: DataBridge.formatCategory(entry.category || base.category),
      quantity: qty,
      weight: Math.round(weight * 10) / 10,
      declared: entry.declared !== undefined ? Boolean(entry.declared) : true,
      inSealedCrate: Boolean(entry.inSealedCrate),
      crateOpened: Boolean(entry.crateOpened),
      disguisedAs: entry.disguisedAs || 'Caixa de Peças Industriais',
      smell: smell,
      metal: metal,
      organic: organic,
      xraySignature: entry.leadLined ? '⚠️ BLINDAGEM DE CHUMBO (OPACO)' : xraySig,
      leadLined: Boolean(entry.leadLined),
      boobyTrapped: Boolean(entry.boobyTrapped),
      modularSetId: entry.modularSetId || null,
      modularSetName: entry.modularSetName || '',
      hasUvCipher: Boolean(entry.hasUvCipher),
      uvCipherText: entry.uvCipherText || '',
      contraband: Boolean(entry.isContraband || entry.alwaysIllegal || base.alwaysIllegal),
      tempPolicy: entry.tempPolicy || base.tempPolicy || 'none',
      tempWindowDays: Array.isArray(entry.tempWindowDays)
        ? entry.tempWindowDays.slice(0, 2)
        : (Array.isArray(base.tempWindowDays) ? base.tempWindowDays.slice(0, 2) : null),
      tempReason: entry.tempReason || base.tempReason || '',
      desc: entry.desc || base.desc || ''
    };
  }

  function normalizeLicense(rawLicense, driverName, requiredClass, passport, countryId) {
    if (rawLicense && typeof rawLicense === 'object') {
      var classes = Array.isArray(rawLicense.authorizedClasses)
        ? rawLicense.authorizedClasses
        : (Array.isArray(rawLicense.classes) ? rawLicense.classes : [rawLicense.primaryClass || requiredClass]);
      classes = classes.map(function (c) { return String(c).toUpperCase().trim(); });
      return {
        id: rawLicense.id || ('CNH-' + (10000 + (hashSimple(driverName) % 89999))),
        holderName: rawLicense.holderName || driverName,
        authorizedClasses: classes,
        primaryClass: String(rawLicense.primaryClass || classes[classes.length - 1] || requiredClass).toUpperCase(),
        issueDate: rawLicense.issueDate || (passport && passport.issueDate) || '10/03/1981',
        expiryDate: rawLicense.expiryDate || (passport && passport.expiryDate) || '10/03/1987',
        isExpired: Boolean(rawLicense.isExpired),
        sealForged: Boolean(rawLicense.sealForged),
        countryId: rawLicense.countryId || countryId || 'kravovia'
      };
    }
    // Síntese defensiva caso generator.js ainda não tenha gerado documents.license
    var order = ['D1', 'C2', 'B2', 'A1'];
    var auth = [];
    if (requiredClass === 'ESP') {
      auth = ['C2', 'B2', 'ESP'];
    } else {
      var idx = order.indexOf(requiredClass);
      if (idx < 0) idx = 1;
      for (var i = 0; i <= idx; i++) {
        if (i === idx || i === 1 || (hashSimple(driverName + i) % 2 === 0)) {
          auth.push(order[i]);
        }
      }
      if (auth.indexOf(requiredClass) === -1) auth.push(requiredClass);
    }
    return {
      id: 'CNH-' + (10000 + (hashSimple(driverName + requiredClass) % 89999)),
      holderName: driverName,
      authorizedClasses: auth,
      primaryClass: requiredClass,
      issueDate: (passport && passport.issueDate) || '12/04/1981',
      expiryDate: (passport && passport.expiryDate) || '12/04/1987',
      isExpired: false,
      sealForged: false,
      countryId: countryId || 'kravovia'
    };
  }

  function normalizeEncounter(raw, dayData, index) {
    var d = raw.driver || {};
    var v = raw.vehicle || {};
    var vColor = raw.vehicleColor || { id: 'cinza', name: 'Cinza', hex: '#5a6a78' };
    var docs = raw.documents || {};
    var comps = normalizeCompartments(raw);
    var inter = raw.interrogation || {};
    var bribe = raw.bribe || null;

    var requiredLicense = inferLicenseFromVehicle(v);
    var vehicleYear = (docs.registration && docs.registration.year) || inferYearFromVehicle(v);

    var tare = Number(raw.baseWeight !== undefined ? raw.baseWeight : (v.baseWeight || 1200));
    var scaleWeight = Number(raw.actualWeight !== undefined ? raw.actualWeight : (tare + Number(raw.cargoWeight || 0)));
    var manifest = docs.manifest || null;
    var declaredCargoWeight = manifest && manifest.totalDeclaredWeight !== undefined ? Number(manifest.totalDeclaredWeight) : 0;
    var declaredTotalWeight = manifest && manifest.totalDeclaredVehicleWeight !== undefined ? Number(manifest.totalDeclaredVehicleWeight) : (tare + declaredCargoWeight);

    var permitsArr = Array.isArray(docs.permits) ? docs.permits : (docs.permit ? [docs.permit] : []);
    var driverName = d.name || 'Cidadão';
    var countryId = d.countryId || (raw.originCountry && raw.originCountry.id) || 'kravovia';
    var licenseDoc = normalizeLicense(docs.license || docs.cnh || null, driverName, requiredLicense, docs.passport, countryId);

    var regDoc = docs.registration ? Object.assign({}, docs.registration, {
      year: docs.registration.year || vehicleYear
    }) : null;

    return {
      raw: raw,
      index: index,
      driver: {
        raw: d,
        name: driverName,
        realName: d.realName || driverName,
        gender: d.gender || 'M',
        age: d.age || 34,
        dob: d.dob || (docs.passport && docs.passport.dob) || '12/05/1950',
        nationality: d.countryName || (raw.originCountry && raw.originCountry.name) || 'Kravóvia',
        countryId: countryId,
        occupation: d.occupation || 'Motorista',
        mood: d.nervous ? 'nervous' : (d.demeanor === 'arrogante' ? 'hostile' : 'calm'),
        demeanor: d.demeanor || 'calmo',
        isWanted: Boolean(raw.isWanted),
        isOfficial: Boolean(d.isOfficial),
        portraitSeed: d.portraitSeed || ('CIT-' + index),
        dialogue: {
          greeting: raw.greeting ? ('“' + raw.greeting + '”') : '“Bom dia, inspetor. Aqui estão meus documentos.”',
          destination: inter.destino ? ('“' + inter.destino + '”') : '“Estou em trânsito para a capital.”',
          cargo: inter.carga ? ('“' + inter.carga + '”') : '“Apenas o que está no manifesto.”',
          documents: inter.documento ? ('“' + inter.documento + '”') : '“Todos os documentos estão em ordem.”',
          pressure: inter.pressionar ? ('“' + inter.pressionar + '”') : '“Não tenho nada a esconder, inspetor.”'
        }
      },
      vehicle: {
        archetype: v,
        name: v.name || 'Automóvel',
        year: vehicleYear,
        type: v.type || 'carro',
        typeName: v.typeName || 'Automóvel',
        requiredLicense: requiredLicense,
        colorHex: vColor.hex || '#5a6a78',
        colorName: vColor.name || 'Cinza',
        plate: raw.realPlate || (regDoc && regDoc.plate) || 'KRV-0000',
        enginePitch: v.enginePitch || 1.0,
        tareWeight: Math.round(tare),
        maxWeight: v.maxWeight || 2500,
        maxAllowedWeight: raw.maxAllowedWeight || v.maxWeight || 2500,
        scaleWeight: Math.round(scaleWeight * 10) / 10,
        declaredCargoWeight: Math.round(declaredCargoWeight * 10) / 10,
        declaredTotalWeight: Math.round(declaredTotalWeight * 10) / 10,
        compartments: comps
      },
      documents: {
        passport: docs.passport || null,
        license: licenseDoc,
        registration: regDoc,
        manifest: manifest,
        originGuide: docs.originGuide || null,
        permits: permitsArr
      },
      passengers: Array.isArray(raw.passengers) ? raw.passengers : [],
      verbalLie: raw.verbalLie || null,
      scaleNeedsCalibration: Boolean(raw.scaleNeedsCalibration),
      isInternalAffairsTest: Boolean(raw.isInternalAffairsTest),
      patienceSeconds: Number(raw.patienceSeconds) || 0,
      convoyCode: raw.convoyCode || null,
      foreignDateFormat: raw.foreignDateFormat || null,
      hasBlackout: Boolean(raw.hasBlackout),
      hasUnstableCargo: Boolean(raw.hasUnstableCargo),
      clonedIdentity: raw.clonedIdentity || null,
      factionAuction: raw.factionAuction || null,
      factionContact: raw.factionContact || null,
      deskNote: raw.deskNote || null,
      inspectorClaim: raw.inspectorClaim || null,
      partialDiplomaticImmunity: Boolean(raw.partialDiplomaticImmunity),
      isBlacklistReturn: Boolean(raw.isBlacklistReturn),
      reactiveFleeOnInspect: Boolean(raw.reactiveFleeOnInspect),
      originCity: raw.originCity || d.city || 'Interior',
      destinationCity: raw.destinationCity || 'Kravograd',
      purpose: raw.purpose || 'Trânsito',
      stayDuration: raw.stayDuration || '3 dias',
      bribe: {
        available: Boolean(bribe && bribe.amount > 0),
        shown: false,
        amount: bribe ? Number(bribe.amount) : 0,
        text: bribe ? bribe.offerText : '',
        acceptResponse: bribe ? bribe.acceptResponse : '“Sábia escolha, inspetor.”',
        refuseResponse: bribe ? bribe.refuseResponse : '“Você vai se arrepender!”'
      },
      willFlee: Boolean(raw.willFlee),
      fleeTrigger: raw.fleeTrigger || 'none',
      fleeQuote: raw.fleeQuote || 'NINGUÉM VAI ME PRENDER! SAIA DA FRENTE DA CANCELA!',
      forensicAnomalies: Array.isArray(raw.forensicAnomalies) ? raw.forensicAnomalies.slice() : [],
      forensicClues: Array.isArray(raw.forensicClues) ? raw.forensicClues.slice() : [],
      violations: Array.isArray(raw.violations) ? raw.violations : [],
      expectedAction: normalizeAction(raw.expectedAction || 'approve')
    };
  }

  function buildFallbackEncounter(dayData, index) {
    var vehicles = DataBridge.getVehicles();
    var arch = vehicles.length ? vehicles[index % vehicles.length] : {
      id: 'volvo_c200', name: 'Volvo C200', year: 1943, type: 'caminhao', typeName: 'Caminhão', requiredLicense: 'A1', baseWeight: 3200, maxWeight: 7500,
      compartments: [
        { id: 'cabin', name: 'Cabine', x: 54, y: 42, w: 22, h: 26, locked: false, hidden: false },
        { id: 'cargo', name: 'Carroceria', x: 28, y: 46, w: 26, h: 28, locked: false, hidden: false }
      ]
    };
    return normalizeEncounter({
      driver: { name: 'Boris Volkov', gender: 'M', dob: '14/03/1952', countryId: 'kravovia', countryName: 'Kravóvia', occupation: 'Motorista', portraitSeed: 'FALLBACK-' + index },
      vehicle: arch,
      vehicleColor: { id: 'cinza', name: 'Cinza', hex: '#5a6a78' },
      realPlate: 'KRV-' + (1400 + index * 27),
      baseWeight: arch.baseWeight || 1200,
      cargoWeight: 0,
      actualWeight: arch.baseWeight || 1200,
      documents: {
        passport: { id: 'P-KRV-1001', holderName: 'Boris Volkov', gender: 'M', dob: '14/03/1952', countryId: 'kravovia', countryName: 'Kravóvia', city: 'Kravograd', issueDate: '01/01/1982', expiryDate: '01/01/1987', isExpired: false, sealForged: false, portraitSeed: 'FALLBACK-' + index },
        registration: { id: 'CRLV-202', ownerName: 'Boris Volkov', vehicleModel: arch.name, vehicleType: arch.typeName, year: inferYearFromVehicle(arch), plate: 'KRV-' + (1400 + index * 27), colorName: 'Cinza', declaredMaxWeight: arch.maxWeight, expiryDate: '01/01/1987', isExpired: false, sealForged: false },
        manifest: { id: 'MNF-303', declaredItems: [], totalDeclaredWeight: 0, totalDeclaredVehicleWeight: arch.baseWeight || 1200, sealForged: false, notes: 'Sem carga.' },
        permits: []
      },
      compartments: (arch.compartments || []).map(function (c) { return Object.assign({}, c, { items: [] }); }),
      violations: [],
      expectedAction: 'approve'
    }, dayData, index);
  }

  function evaluateEncounterDecision(enc, action, extraCtx) {
    var playerAct = normalizeAction(action);
    var ctx = Object.assign({
      openedCleanCrates: state.openedCleanCrates,
      acceptedBribe: state.bribeAccepted,
      stoppedFlee: false,
      failedFlee: false,
      forensicToolsUsed: Object.keys(state.forensicUsed || {}),
      forensicCriticalFound: state.forensicCriticalCount > 0,
      patienceExpired: Boolean(state.patienceExpired)
    }, extraCtx || {});

    var gen = window.FRONTIER_GEN;
    if (gen && typeof gen.evaluateDecision === 'function' && enc.raw) {
      var res = gen.evaluateDecision(enc.raw, playerAct, ctx);
      var netCredits = (Number(res.reward) || 0) - (Number(res.penalty) || 0);
      var correct = Boolean(res.correct);
      if (state.bribeDenounced && playerAct === 'confiscate' && !correct) {
        correct = true;
        netCredits = Math.max(netCredits, 65);
      }
      return {
        correct: correct,
        playerAction: playerAct,
        expectedAction: normalizeAction(res.expectedAction || enc.expectedAction),
        creditsDelta: netCredits,
        reward: Number(res.reward) || 0,
        penalty: Number(res.penalty) || 0,
        loyaltyDelta: Number(res.loyaltyDelta) || 0,
        warningAdded: !correct && (Number(res.penalty) >= 40 || ctx.failedFlee),
        headline: res.headline || (correct ? 'INSPEÇÃO CORRETA' : 'INFRAÇÃO DO INSPETOR'),
        details: Array.isArray(res.details) ? res.details : []
      };
    }

    var ok = playerAct === enc.expectedAction;
    return {
      correct: ok,
      playerAction: playerAct,
      expectedAction: enc.expectedAction,
      creditsDelta: ok ? 35 : -40,
      reward: ok ? 35 : 0,
      penalty: ok ? 0 : 40,
      loyaltyDelta: ok ? 3 : -8,
      warningAdded: !ok,
      headline: ok ? 'Inspeção validada pelo Ministério.' : 'Erro de procedimento registrado.',
      details: []
    };
  }

  /* ========================================================================
     6. PERSISTÊNCIA (LOCALSTORAGE)
     ======================================================================== */
  function saveProgress() {
    if (state.mode !== 'campaign') return;
    var isInShift = Boolean($('screen-game') && $('screen-game').classList.contains('active'));
    var payload = {
      day: state.day,
      vehicleIndex: isInShift ? (Number(state.vehicleIndex) || 0) : 0,
      inShift: isInShift,
      dayStats: isInShift ? state.dayStats : null,
      unlockAllTools: Boolean(state.unlockAllTools),
      credits: state.credits,
      loyalty: state.loyalty,
      warnings: state.warnings,
      family: state.family,
      stats: state.stats,
      factionRep: state.factionRep || {},
      discoveredFactions: Array.isArray(state.discoveredFactions) ? state.discoveredFactions : [],
      shopOwned: state.shopOwned || {},
      pgUpgrades: state.pgUpgrades || {},
      pgMutators: state.pgMutators || {},
      pgSectorZero: Boolean(state.pgSectorZero),
      frontierHub: state.frontierHub || {}
    };
    if (window.PRBridge && typeof window.PRBridge.saveUnifiedFrontier === 'function') {
      window.PRBridge.saveUnifiedFrontier(payload);
    } else {
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(payload)); } catch (e) {}
    }
  }

  function loadSavedProgress() {
    if (window.PRBridge && typeof window.PRBridge.loadUnifiedFrontier === 'function') {
      return window.PRBridge.loadUnifiedFrontier();
    }
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.day >= 1) return parsed;
    } catch (e) {}
    return null;
  }

  function clearSavedProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  /* ========================================================================
     7. NAVEGAÇÃO DE TELAS E TELA INICIAL
     ======================================================================== */
  function showScreen(screenId) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove('active');
    }
    var target = $(screenId);
    if (target) target.classList.add('active');
  }

  function updateAudioUI() {
    var muted = getAudio().muted;
    var icon = muted ? '🔇' : '🔊';
    if ($('audio-icon-title')) $('audio-icon-title').textContent = icon;
    if ($('audio-label-title')) $('audio-label-title').textContent = muted ? 'SOM: MUDO' : 'SOM: LIGADO';
    if ($('hud-audio-icon')) $('hud-audio-icon').textContent = icon;
  }

  var POSTGAME_UNLOCK_DAY = 64; // Desbloqueia a partir da Semana 10 (Dia 64+)

  function isPostgameUnlocked() {
    var saved = loadSavedProgress();
    var savedDay = (saved && Number(saved.day)) || 1;
    var metaMax = (window.FRONTIER_POSTGAME && window.FRONTIER_POSTGAME.loadMeta)
      ? (Number(window.FRONTIER_POSTGAME.loadMeta().maxDay) || 1)
      : 1;
    var curDay = Math.max(Number(state.day) || 1, savedDay, metaMax);
    return curDay >= POSTGAME_UNLOCK_DAY;
  }

  function getDiscoveredFactions() {
    var set = {};
    var out = [];
    var add = function (id) {
      if (id && !set[id]) { set[id] = true; out.push(id); }
    };
    if (Array.isArray(state.discoveredFactions)) state.discoveredFactions.forEach(add);
    var saved = loadSavedProgress();
    if (saved && Array.isArray(saved.discoveredFactions)) saved.discoveredFactions.forEach(add);
    return out;
  }

  function discoverFaction(factionId) {
    if (!factionId) return false;
    state.discoveredFactions = Array.isArray(state.discoveredFactions) ? state.discoveredFactions : [];
    var isNew = state.discoveredFactions.indexOf(factionId) === -1;
    if (isNew) {
      state.discoveredFactions.push(factionId);
      if (state.dayData && state.dayData.raw && Array.isArray(state.dayData.raw.discoveredFactions) &&
          state.dayData.raw.discoveredFactions.indexOf(factionId) === -1) {
        state.dayData.raw.discoveredFactions.push(factionId);
      }
      saveProgress();
      updatePostgameVisibility();
    }
    return isNew;
  }

  function updatePostgameVisibility() {
    var unlocked = isPostgameUnlocked();
    if ($('btn-open-postgame-title')) $('btn-open-postgame-title').classList.toggle('hidden', !unlocked);
    if ($('btn-hud-postgame')) $('btn-hud-postgame').classList.toggle('hidden', !unlocked);
    if ($('btn-endday-postgame')) $('btn-endday-postgame').classList.toggle('hidden', !unlocked);

    var hasResistanceContact = getDiscoveredFactions().length > 0;
    if ($('btn-open-resistance-title')) $('btn-open-resistance-title').classList.toggle('hidden', !hasResistanceContact);
    if ($('btn-briefing-resistance-paper')) $('btn-briefing-resistance-paper').classList.toggle('hidden', !hasResistanceContact);
    if ($('btn-hud-resistance')) $('btn-hud-resistance').classList.toggle('hidden', !hasResistanceContact);
  }

  function getSelectedStartWeekConfig() {
    var weekInfo = DataBridge.getWeekForDay(1);
    var tools = DataBridge.getForensicTools();
    return {
      startDay: 1,
      weekNum: 1,
      weekInfo: weekInfo,
      unlockAll: false,
      unlockedCount: 0,
      totalForensic: tools.length,
      energyBudget: (weekInfo && Number(weekInfo.energyBudget)) || 6
    };
  }

  function hasContinuableSave(saved) {
    if (!saved) return false;
    return Boolean(
      (saved.day && saved.day > 1) ||
      (saved.vehicleIndex && saved.vehicleIndex > 0) ||
      saved.inShift ||
      (saved.stats && saved.stats.totalInspected > 0)
    );
  }

  function updateTitleWeekSelectionUI() {
    updatePostgameVisibility();
    var saved = loadSavedProgress();
    if (hasContinuableSave(saved)) {
      var wk = Math.ceil((saved.day || 1) / 7);
      var suffix = saved.inShift
        ? ('DIA ' + saved.day + ' • SEM. ' + wk + ' • VEÍCULO #' + ((saved.vehicleIndex || 0) + 1))
        : ('DIA ' + saved.day + ' • SEM. ' + wk);
      $('btn-start-label').textContent = 'CONTINUAR DE ONDE PAROU (' + suffix + ')';
      $('btn-new-campaign').classList.remove('hidden');
    } else {
      $('btn-start-label').textContent = 'INICIAR NOVO TURNO (DIA 1 • SEM. 1)';
      $('btn-new-campaign').classList.add('hidden');
    }
  }

  var TITLE_ART_POSTERS = [
    { src: 'assets/propaganda_poster.jpg', caption: 'MINISTÉRIO DA VERDADE • CARTAZ Nº 1985-K' },
    { src: 'assets/poster_01.svg', caption: 'DIRETORIA DE CONTROLE FRONTEIRIÇO • CARTAZ Nº 01-K' },
    { src: 'assets/poster_02.svg', caption: 'UNIDADE TÁTICA K-9 • CARTAZ Nº 02-K' },
    { src: 'assets/poster_03.svg', caption: 'DEPARTAMENTO DE DOCUMENTAÇÃO • CARTAZ Nº 03-K' },
    { src: 'assets/poster_04.svg', caption: 'ALFÂNDEGA PESADA • CARTAZ Nº 04-K' },
    { src: 'assets/poster_05.svg', caption: 'COMANDO DO SETOR 4 • CARTAZ Nº 05-K' },
    { src: 'assets/poster_06.svg', caption: 'PLANO QUINQUENAL DE KRAVOGRAD • CARTAZ Nº 06-K' },
    { src: 'assets/poster_07.svg', caption: 'MINISTÉRIO DA AGRICULTURA • CARTAZ Nº 07-K' },
    { src: 'assets/poster_08.svg', caption: 'CAMPANHA DE RACIONAMENTO • CARTAZ Nº 08-K' },
    { src: 'assets/poster_09.svg', caption: 'DIRETRIZ ENERGÉTICA DE INVERNO • CARTAZ Nº 09-K' },
    { src: 'assets/poster_10.svg', caption: 'FERROVIA ESTATAL DE KRAVÓVIA • CARTAZ Nº 10-K' },
    { src: 'assets/poster_11.svg', caption: 'DECRETO DEC-105/E • CARTAZ Nº 11-K' },
    { src: 'assets/poster_12.svg', caption: 'DEPARTAMENTO DE CENSURA • CARTAZ Nº 12-K' },
    { src: 'assets/poster_13.svg', caption: 'CONTRAESPIONAGEM • CARTAZ Nº 13-K' },
    { src: 'assets/poster_14.jpg', caption: 'COMISSARIADO DE VIGILÂNCIA • CARTAZ Nº 14-K' },
    { src: 'assets/poster_15.svg', caption: 'TRIBUNAL FRONTEIRIÇO SUPREMO • CARTAZ Nº 15-K' },
    { src: 'assets/poster_16.svg', caption: 'DECRETO DEC-214/A • CARTAZ Nº 16-K' },
    { src: 'assets/poster_17.svg', caption: 'MINISTÉRIO DA CULTURA • CARTAZ Nº 17-K' },
    { src: 'assets/poster_18.svg', caption: 'A VOZ DE KRAVÓVIA • CARTAZ Nº 18-K' },
    { src: 'assets/poster_19.jpg', caption: 'GUARDA DE FRONTEIRA • CARTAZ Nº 19-K' },
    { src: 'assets/poster_20.jpg', caption: 'REPÚBLICA SUPREMA DE KRAVÓVIA • CARTAZ Nº 20-K' }
  ];

  function renderRandomTitlePoster() {
    var imgEl = $('title-poster-img');
    if (!imgEl || !TITLE_ART_POSTERS.length) return;
    var lastIdx = -1;
    try { lastIdx = parseInt(localStorage.getItem('fronteira_last_poster_idx'), 10); } catch (e) {}
    var idx = Math.floor(Math.random() * TITLE_ART_POSTERS.length);
    if (idx === lastIdx) idx = (idx + 1) % TITLE_ART_POSTERS.length;
    try { localStorage.setItem('fronteira_last_poster_idx', String(idx)); } catch (e) {}

    var chosen = TITLE_ART_POSTERS[idx];
    imgEl.style.display = '';
    if (imgEl.parentElement) imgEl.parentElement.classList.remove('poster-fallback');
    imgEl.src = chosen.src;
    if ($('title-poster-caption')) {
      $('title-poster-caption').textContent = chosen.caption;
    }
  }

  function refreshTitleScreen() {
    renderRandomTitlePoster();
    updateTitleWeekSelectionUI();
    updateAudioUI();
  }

  function getItemTempBadge(item, currentDay) {
    if (!item || !item.tempPolicy || item.tempPolicy === 'none') return null;
    if (!Array.isArray(item.tempWindowDays) || item.tempWindowDays.length < 2) return null;
    var s = parseInt(item.tempWindowDays[0], 10);
    var e = parseInt(item.tempWindowDays[1], 10);
    if (isNaN(s) || isNaN(e)) return null;
    var day = currentDay != null ? parseInt(currentDay, 10) : null;
    if (item.tempPolicy === 'timed_allow') {
      return {
        policy: 'timed_allow',
        startDay: s,
        endDay: e,
        label: '⏳ LIBERADO DIAS ' + s + '–' + e,
        expired: day != null && !isNaN(day) && day > e,
        active: day != null && !isNaN(day) && day >= s && day <= e,
        reason: item.tempReason || ''
      };
    }
    if (item.tempPolicy === 'timed_ban') {
      return {
        policy: 'timed_ban',
        startDay: s,
        endDay: e,
        label: '⚡ PROIBIDO DIAS ' + s + '–' + e,
        expired: day != null && !isNaN(day) && day > e,
        active: day != null && !isNaN(day) && day >= s && day <= e,
        reason: item.tempReason || ''
      };
    }
    return null;
  }

  function renderTempRulesBoardHtml(dayData, edition) {
    var d = dayData || {};
    var amnesties = Array.isArray(d.tempAmnesties) ? d.tempAmnesties : [];
    var flashBans = Array.isArray(d.tempFlashBans) ? d.tempFlashBans : [];
    var allowedItems = Array.isArray(d.timedAllowedNow) ? d.timedAllowedNow : [];
    var expiredItems = Array.isArray(d.timedExpiredRecently) ? d.timedExpiredRecently : [];
    var bannedItems = Array.isArray(d.timedBannedNow) ? d.timedBannedNow : [];
    var notice = (edition && edition.tempPolicyNotice) || null;

    var cards = [];

    amnesties.forEach(function (am) {
      var chipsHtml = allowedItems.slice(0, 4).map(function (it) {
        var win = Array.isArray(it.tempWindowDays) ? (' D' + it.tempWindowDays[0] + '–' + it.tempWindowDays[1]) : '';
        return '<span class="temp-item-chip">' + escapeHtml((it.icon || '📦') + ' ' + it.name + win) + '</span>';
      }).join('');
      cards.push(
        '<div class="temp-rule-card is-allow">' +
          '<div class="temp-rule-top">' +
            '<span class="temp-rule-title">⏳ ' + escapeHtml(am.label || 'Liberação Temporária') + '</span>' +
            '<span class="temp-window-badge allow">DIAS ' + escapeHtml(am.validFromDay) + '–' + escapeHtml(am.validUntilDay) + '</span>' +
          '</div>' +
          '<div class="temp-rule-reason">' + escapeHtml(am.reason || 'Subcategoria isenta de embargo durante esta janela.') +
            (am.validUntilDate ? (' (Até ' + escapeHtml(am.validUntilDate) + ')') : '') + '</div>' +
          (chipsHtml ? ('<div class="temp-items-chips">' + chipsHtml + '</div>') : '') +
        '</div>'
      );
    });

    flashBans.forEach(function (fb) {
      var banChips = bannedItems.slice(0, 4).map(function (it) {
        var win = Array.isArray(it.tempWindowDays) ? (' D' + it.tempWindowDays[0] + '–' + it.tempWindowDays[1]) : '';
        return '<span class="temp-item-chip">' + escapeHtml((it.icon || '⚡') + ' ' + it.name + win) + '</span>';
      }).join('');
      cards.push(
        '<div class="temp-rule-card is-ban">' +
          '<div class="temp-rule-top">' +
            '<span class="temp-rule-title">⚡ ' + escapeHtml(fb.label || 'Proibição Relâmpago') + '</span>' +
            '<span class="temp-window-badge ban">CONFISCAR • D' + escapeHtml(fb.validFromDay) + '–' + escapeHtml(fb.validUntilDay) + '</span>' +
          '</div>' +
          '<div class="temp-rule-reason">' + escapeHtml(fb.reason || 'Confisco imediato durante a vigência relâmpago.') +
            (fb.validUntilDate ? (' (Até ' + escapeHtml(fb.validUntilDate) + ')') : '') + '</div>' +
          (banChips ? ('<div class="temp-items-chips">' + banChips + '</div>') : '') +
        '</div>'
      );
    });

    if (expiredItems.length) {
      var expChips = expiredItems.slice(0, 5).map(function (it) {
        var endD = Array.isArray(it.tempWindowDays) ? it.tempWindowDays[1] : '?';
        return '<span class="temp-item-chip">' + escapeHtml((it.icon || '⚠️') + ' ' + it.name + ' (expirou D' + endD + ')') + '</span>';
      }).join('');
      cards.push(
        '<div class="temp-rule-card is-expired" style="grid-column: 1 / -1;">' +
          '<div class="temp-rule-top">' +
            '<span class="temp-rule-title">🚫 ALERTA: LIBERAÇÕES TEMPORÁRIAS RECENTEMENTE EXPIRADAS</span>' +
            '<span class="temp-window-badge expired">CONFISCAR SE ENCONTRADO</span>' +
          '</div>' +
          '<div class="temp-rule-reason">Estes itens tiveram anistia encerrada antes do Dia ' + escapeHtml(d.day || 1) + '. Motoristas podem tentar alegar que ainda estão liberados!</div>' +
          '<div class="temp-items-chips">' + expChips + '</div>' +
        '</div>'
      );
    } else if (allowedItems.length && !amnesties.length) {
      var allowOnlyChips = allowedItems.slice(0, 5).map(function (it) {
        var win = Array.isArray(it.tempWindowDays) ? (' D' + it.tempWindowDays[0] + '–' + it.tempWindowDays[1]) : '';
        return '<span class="temp-item-chip">' + escapeHtml((it.icon || '⏳') + ' ' + it.name + win) + '</span>';
      }).join('');
      cards.push(
        '<div class="temp-rule-card is-allow" style="grid-column: 1 / -1;">' +
          '<div class="temp-rule-top"><span class="temp-rule-title">⏳ ITENS EM LIBERAÇÃO TEMPORÁRIA HOJE</span><span class="temp-window-badge allow">VÁLIDOS HOJE</span></div>' +
          '<div class="temp-items-chips">' + allowOnlyChips + '</div>' +
        '</div>'
      );
    }

    if (notice && (notice.summary || notice.lead || notice.summaryLine || (Array.isArray(notice.notes) && notice.notes.length))) {
      var noticeText = notice.summary || notice.lead || '';
      var notesList = Array.isArray(notice.notes) && notice.notes.length
        ? ('<div class="temp-items-chips">' + notice.notes.slice(0, 4).map(function (n) {
            return '<span class="temp-item-chip">📌 ' + escapeHtml(typeof n === 'string' ? n : (n.text || n.label || '')) + '</span>';
          }).join('') + '</div>')
        : '';
      cards.push(
        '<div class="temp-rule-card" style="grid-column: 1 / -1; border-left-color: #6a5228; background: #f6efe0;">' +
          '<div class="temp-rule-top"><span class="temp-rule-title">📣 ' + escapeHtml(notice.headline || 'COMUNICADO DO DIÁRIO OFICIAL') + '</span><span class="temp-window-badge">DIA ' + escapeHtml(d.day || 1) + '</span></div>' +
          (noticeText ? ('<div class="temp-rule-reason">' + escapeHtml(noticeText) + '</div>') : '') +
          notesList +
        '</div>'
      );
    }

    if (!cards.length) {
      return '<div class="temp-rule-card" style="grid-column: 1 / -1;"><div class="temp-rule-reason">Nenhuma janela temporária extraordinária registrada para hoje. Consulte os decretos regulares.</div></div>';
    }
    return cards.join('');
  }

  /* ========================================================================
     8. INÍCIO DE CAMPANHA / INFINITO / JORNAL MATINAL
     ======================================================================== */
  function resetCareerState(mode, startDay, unlockAllTools) {
    state.mode = mode || 'campaign';
    state.day = Math.max(1, parseInt(startDay, 10) || 1);
    state.unlockAllTools = Boolean(unlockAllTools);
    state.lastBriefedWeek = 0;
    state.credits = (window.PRBridge && window.PRBridge.getSharedMoneyFallback) ? window.PRBridge.getSharedMoneyFallback(50) : 50;
    state.loyalty = 75;
    state.warnings = 0;
    state.family = { sick: false, hungryDays: 0, coldDays: 0, unpaidRentDays: 0 };
    state.stats = { totalInspected: 0, totalCorrect: 0, totalConfiscated: 0, totalBribesTaken: 0, fugitivesCaught: 0 };
    state.factionRep = {};
    state.discoveredFactions = [];
    state.shopOwned = {};
    state.activeResistanceProposal = null;
  }

  function startOrContinueCampaign(forceNew) {
    getAudio().playClick();
    var weekCfg = getSelectedStartWeekConfig();
    if (forceNew) {
      clearSavedProgress();
      resetCareerState('campaign', 1, false);
      if ($('title-week-select')) $('title-week-select').value = '1';
    } else if (weekCfg.startDay > 1) {
      resetCareerState('campaign', weekCfg.startDay, weekCfg.unlockAll);
    } else {
      var saved = loadSavedProgress();
      if (hasContinuableSave(saved)) {
        state.mode = 'campaign';
        state.day = saved.day || 1;
        state.unlockAllTools = Boolean(saved.unlockAllTools);
        state.lastBriefedWeek = 0;
        state.credits = saved.credits !== undefined ? saved.credits : 100;
        state.loyalty = saved.loyalty !== undefined ? saved.loyalty : 75;
        state.warnings = saved.warnings || 0;
        state.family = Object.assign({ sick: false, hungryDays: 0, coldDays: 0, unpaidRentDays: 0 }, saved.family || {});
        state.stats = Object.assign({ totalInspected: 0, totalCorrect: 0, totalConfiscated: 0, totalBribesTaken: 0, fugitivesCaught: 0 }, saved.stats || {});
        state.factionRep = Object.assign({}, saved.factionRep || {});
        state.discoveredFactions = Array.isArray(saved.discoveredFactions) ? saved.discoveredFactions.slice() : [];
        state.shopOwned = Object.assign({}, saved.shopOwned || {});
        state.pgUpgrades = Object.assign({}, saved.pgUpgrades || {});
        state.frontierHub = Object.assign({}, saved.frontierHub || {});
        state.pgMutators = Object.assign({}, saved.pgMutators || {});
        state.pgSectorZero = Boolean(saved.pgSectorZero);
        if (saved.inShift && saved.vehicleIndex > 0) {
          state.dayData = createDay(state.day);
          state.dayStats = Object.assign({ correct: 0, wrong: 0, bonuses: 0, fines: 0, seizures: 0, bribesTaken: 0, bribesAmount: 0 }, saved.dayStats || {});
          showScreen('screen-game');
          updateHUD();
          startWeatherEffect(state.dayData.weather.id);
          loadVehicleAtIndex(Math.min(saved.vehicleIndex, Math.max(0, (state.dayData.quota || 5) - 1)));
          return;
        }
      } else {
        resetCareerState('campaign', 1, false);
      }
    }
    openMorningBriefing();
  }

  function startEndlessMode() {
    getAudio().playClick();
    var weekCfg = getSelectedStartWeekConfig();
    resetCareerState('endless', weekCfg.startDay, weekCfg.unlockAll);
    openMorningBriefing();
  }

  function renderBriefingWeekToolsPanel(d) {
    var panel = $('briefing-week-tools-panel');
    if (!panel) return;

    var allTools = DataBridge.getForensicTools();
    var weekNum = d.weekNumber || 1;
    var weekInfo = d.weekInfo || DataBridge.getWeekForDay(d.day);
    var unlockedSet = {};
    (d.unlockedToolIds || []).forEach(function (id) { unlockedSet[id] = true; });
    var unlockedList = allTools.filter(function (t) { return unlockedSet[t.id]; });

    if (!allTools.length || (weekNum < 2 && !state.unlockAllTools && !unlockedList.length)) {
      panel.classList.add('hidden');
      state.lastBriefedWeek = weekNum;
      return;
    }

    var isNewWeekStart = (weekInfo && d.day === Number(weekInfo.startDay)) || (state.lastBriefedWeek !== weekNum);
    var newWeekTools = allTools.filter(function (t) {
      return Number(t.weekUnlock) === weekNum && unlockedSet[t.id];
    });
    var displayTools = newWeekTools.length ? newWeekTools : unlockedList.slice(-8);

    var titleEl = $('briefing-week-tools-title');
    var energyEl = $('briefing-week-energy-pill');
    var subEl = $('briefing-week-tools-sub');
    var gridEl = $('briefing-week-tools-grid');

    if (titleEl) {
      var prefix = isNewWeekStart ? '🔬 NOVOS EQUIPAMENTOS LIBERADOS NA SEMANA ' : '🔬 EQUIPAMENTOS FORENSES DA SEMANA ';
      titleEl.textContent = prefix + weekNum + (weekNum >= 7 ? '+' : '') + ' (' + unlockedList.length + '/' + allTools.length + ' ATIVOS)';
    }
    if (energyEl) {
      energyEl.textContent = '⚡ ENERGIA: ' + (d.energyBudget || 8) + ' / VEÍCULO';
    }
    if (subEl) {
      var wTitle = (weekInfo && weekInfo.title) ? (weekInfo.title + ' — ') : '';
      var wSub = (weekInfo && weekInfo.subtitle) ? weekInfo.subtitle : 'Use a Maleta Forense (Tecla F) para investigar pistas sutis de campo.';
      subEl.textContent = wTitle + wSub + ' • Abra a Maleta Forense com a tecla [F] no posto.';
    }
    if (gridEl) {
      gridEl.innerHTML = displayTools.map(function (t) {
        var disc = DataBridge.getDisciplineById(t.discipline);
        return '<div class="week-tool-card" style="border-left-color:' + escapeHtml(disc.color || '#2b6e7d') + '">' +
          '<div class="week-tool-card-top">' +
            '<span class="week-tool-card-name">' + escapeHtml((t.icon || '🔬') + ' ' + t.name) + '</span>' +
            '<span class="week-tool-cost">⚡' + escapeHtml(t.energyCost || 1) + '</span>' +
          '</div>' +
          '<div class="week-tool-card-desc">' + escapeHtml(t.description || t.anomalyTitle || '') + '</div>' +
          (t.clueHint ? ('<div class="week-tool-card-hint">👁️ ' + escapeHtml(t.clueHint) + '</div>') : '') +
        '</div>';
      }).join('');
    }

    panel.classList.remove('hidden');
    state.lastBriefedWeek = weekNum;
  }

  function openMorningBriefing() {
    state.dayData = buildDayData(state.day);
    state.newspaperSeedOffset = 0;
    state.currentNewspaperEdition = state.dayData.newspaper || DataBridge.generateNewspaperEdition(state.dayData.raw || state.dayData, 0);
    state.vehicleIndex = 0;
    state.dayStats = {
      correct: 0,
      wrong: 0,
      bonuses: 0,
      fines: 0,
      bribesTaken: 0,
      bribesAmount: 0,
      seizures: 0,
      fugitivesCaught: 0
    };

    var d = state.dayData;
    var ed = state.currentNewspaperEdition || {};
    var main = ed.mainArticle || {};
    var weird = ed.weirdReport || {};
    var econ = ed.economyBrief || {};

    var edNumRaw = ed.editionNumber || d.edition;
    var edNumStr = String(edNumRaw || '').toUpperCase().indexOf('EDIÇÃO') >= 0
      ? String(edNumRaw)
      : ('EDIÇÃO OFICIAL Nº ' + edNumRaw);
    $('briefing-edition').textContent = edNumStr + (state.mode === 'endless' ? ' • DITADURA INFINITA' : '');
    if ($('briefing-motto')) $('briefing-motto').textContent = ed.motto || '“ORDEM, AÇO E SILÊNCIO”';
    $('briefing-date').textContent = ed.dateStr || d.date;
    $('briefing-day-badge').textContent = 'SEMANA ' + (d.weekNumber || 1) + ' • DIA ' + d.day + ' DE SERVIÇO';
    $('briefing-weather-badge').textContent = 'CLIMA: ' + d.weather.label;
    $('briefing-quota-badge').textContent = 'COTA DO TURNO: ' + d.quota + ' VEÍCULOS';

    if ($('briefing-kicker')) $('briefing-kicker').textContent = main.kicker || 'DECRETO DO COMITÊ CENTRAL';
    if ($('briefing-stupidity-badge')) {
      var stLabel = main.stupidityIndex !== undefined && main.stupidityIndex !== null
        ? (typeof main.stupidityIndex === 'number' ? (main.stupidityIndex + '/100') : String(main.stupidityIndex))
        : ((main.stupidityScore || 89) + '/100');
      $('briefing-stupidity-badge').textContent = 'ÍNDICE DE ESTUPIDEZ: ' + stLabel;
    }
    $('briefing-headline').textContent = main.headline || d.headline;
    $('briefing-subhead').textContent = main.lead || d.subhead;
    if ($('briefing-minister-quote')) {
      if (main.ministerQuote) {
        $('briefing-minister-quote').textContent = main.ministerQuote;
        $('briefing-minister-quote').classList.remove('hidden');
      } else {
        $('briefing-minister-quote').classList.add('hidden');
      }
    }

    if ($('briefing-weird-city')) $('briefing-weird-city').textContent = (weird.city || 'KRAVOGRAD').toUpperCase();
    if ($('briefing-weird-headline')) $('briefing-weird-headline').textContent = weird.headline || 'Ocorrência insólita no interior';
    if ($('briefing-weird-body')) $('briefing-weird-body').textContent = weird.body || 'Detalhes arquivados pelo Ministério da Curiosidade.';

    if ($('briefing-econ-headline')) $('briefing-econ-headline').textContent = econ.headline || 'Milagre estatístico anunciado';
    if ($('briefing-econ-body')) $('briefing-econ-body').textContent = econ.body || 'Indicadores oficiais superam todas as expectativas da realidade.';
    if ($('briefing-econ-lie')) {
      $('briefing-econ-lie').textContent = econ.officialLie ? ('Mentira Oficial: ' + econ.officialLie) : 'Mentira Oficial: Todos os depósitos transbordam prosperidade.';
    }

    if ($('briefing-temp-day-tag')) $('briefing-temp-day-tag').textContent = 'VIGÊNCIA: DIA ' + d.day + ' (' + d.date + ')';
    if ($('briefing-temp-rules-body')) $('briefing-temp-rules-body').innerHTML = renderTempRulesBoardHtml(d, ed);
    renderBriefingWeekToolsPanel(d);

    $('briefing-tip').textContent = d.tip;
    $('briefing-decrees-list').innerHTML = renderDecreesHtml(d.decrees);
    renderWantedCard(d.wanted, $('briefing-wanted-portrait'), $('briefing-wanted-name'), $('briefing-wanted-details'), $('briefing-wanted-reward'));
    var wList = Array.isArray(d.wantedList) ? d.wantedList : (d.wanted ? [d.wanted] : []);
    if ($('briefing-wanted-details') && wList.length > 1) {
      var extraWantedHtml = '<div style="margin-top:8px;padding-top:6px;border-top:1px dashed rgba(0,0,0,0.28);text-align:left;">' +
        '<div style="font-size:10px;font-weight:900;color:#991b1b;margin-bottom:4px;">📋 LISTA COMPLETA DE PROCURADOS (' + wList.length + '/20 NA SEMANA ' + (d.weekNumber || 1) + '):</div>' +
        '<div style="max-height:145px;overflow-y:auto;display:grid;gap:4px;">' +
          wList.slice(1).map(function (w, wi) {
            return '<div style="display:flex;align-items:center;gap:6px;background:rgba(0,0,0,0.05);padding:3px 5px;border-radius:3px;font-size:10px;">' +
              '<div style="width:24px;height:28px;flex-shrink:0;">' + DataBridge.renderPortraitSVG(w) + '</div>' +
              '<div><strong>#' + (wi + 2) + ' ' + escapeHtml(w.name) + '</strong> • ' + escapeHtml(w.plateHint || '') + ' • R$ ' + (w.reward || 120) + '</div>' +
            '</div>';
          }).join('') +
        '</div></div>';
      $('briefing-wanted-details').innerHTML += extraWantedHtml;
    }

    showScreen('screen-briefing');
    getAudio().playPaper();
  }

  function renderDecreesHtml(decrees) {
    if (!decrees || !decrees.length) {
      return '<div class="decree-card"><div class="decree-card-title">Regras Padrão de Fronteira</div><div class="decree-card-desc">Verifique validade de documentos, classe da CNH, placa, cor e carga declarada.</div></div>';
    }
    return decrees.map(function (dec) {
      var act = normalizeAction(dec.severity || dec.action || dec.penalty || 'deny');
      var isConf = (act === 'confiscate');
      var badgeCls = isConf ? 'confiscate' : 'deny';
      var badgeTxt = isConf ? 'CONFISCAR' : 'REJEITAR';
      var title = dec.title || dec.name || 'Decreto Estatal';
      var desc = dec.description || dec.desc || dec.shortLabel || '';
      var code = dec.code ? ('[' + dec.code + '] ') : '';
      var exc = '';
      if (dec.permitException && window.FRONTIER_PERMITS && window.FRONTIER_PERMITS[dec.permitException]) {
        exc = ' (Exceção: ' + window.FRONTIER_PERMITS[dec.permitException].name + ')';
      }
      return '<div class="decree-card severity-' + badgeCls + '">' +
        '<div class="decree-card-top">' +
          '<span class="decree-card-title">' + escapeHtml(code + title) + '</span>' +
          '<span class="decree-badge ' + badgeCls + '">' + badgeTxt + '</span>' +
        '</div>' +
        '<div class="decree-card-desc">' + escapeHtml(desc + exc) + '</div>' +
      '</div>';
    }).join('');
  }

  function renderWantedCard(wanted, portraitEl, nameEl, detailsEl, rewardEl) {
    if (!wanted) {
      if (portraitEl) portraitEl.innerHTML = '<div style="padding:12px;font-size:11px;">SEM PROCURADOS HOJE</div>';
      if (nameEl) nameEl.textContent = 'NENHUM PROCURADO';
      if (detailsEl) detailsEl.innerHTML = 'Nenhum mandado individual emitido para o Setor 4 hoje.';
      if (rewardEl) rewardEl.textContent = 'VIGILÂNCIA PADRÃO';
      return;
    }
    if (portraitEl) portraitEl.innerHTML = DataBridge.renderPortraitSVG(wanted);
    if (nameEl) nameEl.textContent = wanted.name || 'DESCONHECIDO';
    var rows = [];
    if (wanted.crime) rows.push('<strong>Crime:</strong> ' + escapeHtml(wanted.crime));
    if (wanted.country) rows.push('<strong>Origem:</strong> ' + escapeHtml(wanted.country));
    if (wanted.plateHint) rows.push('<strong>Pista de Placa:</strong> ' + escapeHtml(wanted.plateHint));
    rows.push('<strong>Atenção:</strong> Pode usar passaporte com nome falso — compare o ROSTO!');
    if (detailsEl) detailsEl.innerHTML = rows.join('<br>');
    if (rewardEl) rewardEl.textContent = 'RECOMPENSA: R$ ' + (wanted.reward || 120);
  }

  /* ========================================================================
     9. INÍCIO DO TURNO E GESTÃO DO POSTO DE INSPEÇÃO
     ======================================================================== */
  function beginShift() {
    getAudio().playGate(false);
    state.turnRegistryLog = [];
    if (state.shiftTimerId) { clearInterval(state.shiftTimerId); state.shiftTimerId = null; }
    showScreen('screen-game');
    updateHUD();
    saveProgress();
    startWeatherEffect(state.dayData.weather.id);
    loadVehicleAtIndex(0);

    // Protocolo Ômega (Sem. 26+): Cronômetro global de expediente (toque de recolher)
    var limitSec = (state.dayData && Number(state.dayData.omegaShiftTimeLimit)) || 0;
    if (limitSec > 0) {
      state.shiftSecondsLeft = limitSec;
      state.shiftTimerId = setInterval(function () {
        if (!$('screen-game').classList.contains('active')) {
          clearInterval(state.shiftTimerId);
          state.shiftTimerId = null;
          return;
        }
        state.shiftSecondsLeft -= 1;
        var m = Math.floor(Math.max(0, state.shiftSecondsLeft) / 60);
        var s = Math.max(0, state.shiftSecondsLeft) % 60;
        if ($('hud-date')) {
          $('hud-date').textContent = '⏱️ ' + m + ':' + (s < 10 ? '0' : '') + s + ' • ' + state.dayData.date;
        }
        if (state.shiftSecondsLeft <= 0) {
          clearInterval(state.shiftTimerId);
          state.shiftTimerId = null;
          var missed = Math.max(0, (state.dayData.quota || 6) - state.vehicleIndex);
          if (missed > 0) {
            state.credits -= missed * 25;
            state.loyalty = Math.max(0, state.loyalty - missed * 4);
            state.dayStats.fines += missed * 25;
          }
          setToolLog('⏱️ TOQUE DE RECOLHER ÔMEGA', 'Tempo esgotado! ' + missed + ' veículo(s) ficaram na fila.', 'danger');
          finishDay();
        }
      }, 1000);
    }
  }

  function updateHUD() {
    var d = state.dayData || { day: state.day, weekNumber: 1, energyBudget: 6, date: computeDateStr(state.day), quota: 6, decrees: [] };
    var wk = d.weekNumber || 1;
    $('hud-day').textContent = 'SEM. ' + wk + ' • DIA ' + d.day + (state.mode === 'endless' ? ' ∞' : '');
    $('hud-date').textContent = d.date;
    $('desk-today-date').textContent = d.date;
    $('hud-quota').textContent = Math.min(state.vehicleIndex + (state.currentEncounter ? 1 : 0), d.quota) + ' / ' + d.quota;
    $('hud-credits').textContent = 'R$ ' + state.credits;
    $('hud-loyalty').textContent = Math.max(0, Math.min(100, Math.round(state.loyalty))) + '%';
    $('hud-loyalty-fill').style.width = Math.max(0, Math.min(100, state.loyalty)) + '%';
    $('hud-decrees-count').textContent = (d.decrees || []).length;

    // Medidor de Energia Forense do Veículo
    var eMax = Math.max(1, Number(state.energyMax) || Number(d.energyBudget) || 6);
    var eLeft = Math.max(0, Math.min(eMax, Number(state.energyLeft)));
    var ePct = Math.round((eLeft / eMax) * 100);
    var eStateCls = eLeft <= 0 ? 'empty' : (ePct <= 35 ? 'low' : '');
    if ($('hud-energy')) {
      $('hud-energy').textContent = '⚡ ' + eLeft + '/' + eMax;
      $('hud-energy').className = 'hud-value hud-energy' + (eStateCls ? (' ' + eStateCls) : '');
    }
    if ($('hud-energy-fill')) {
      $('hud-energy-fill').style.width = ePct + '%';
      $('hud-energy-fill').className = eStateCls;
    }

    var distrustPct = Math.max(0, Math.min(100, 100 - Math.round(state.loyalty)));
    var warnEl = $('hud-warnings');
    if (warnEl) {
      warnEl.textContent = distrustPct + '%';
      warnEl.style.color = distrustPct >= 75 ? '#ef4444' : (distrustPct >= 45 ? '#f59e0b' : '#22c55e');
    }
    updatePostgameVisibility();
  }

  function loadVehicleAtIndex(idx) {
    stopFleeTimer();
    if (state.patienceTimerId) { clearInterval(state.patienceTimerId); state.patienceTimerId = null; }
    state.vehicleIndex = idx;

    // Semana 4+: Telegrama Relâmpago no meio do turno (adiciona decreto urgente ao vivo!)
    if (state.dayData && state.dayData.midShiftAlert && !state.dayData.midShiftAlert.triggered &&
        idx === state.dayData.midShiftAlert.triggerAtVehicleIndex) {
      var msa = state.dayData.midShiftAlert;
      msa.triggered = true;
      if (msa.decree && Array.isArray(state.dayData.decrees)) {
        state.dayData.decrees.push(msa.decree);
        if (state.dayData.raw && Array.isArray(state.dayData.raw.decrees)) {
          state.dayData.raw.decrees.push(msa.decree);
        }
      }
      getAudio().playAlarm();
      setToolLog('⚡ TELEGRAMA RELÂMPAGO', msa.message + ' — Pasta de Decretos atualizada!', 'danger');
    }

    state.currentEncounter = getNextEncounter(state.dayData, idx);

    state.selectedCompartmentId = null;
    state.drawerOpen = false;
    state.uvActive = false;
    state.xrayActive = false;
    state.k9Used = false;
    state.k9Alerts = {};
    state.flaggedItems = {};
    state.openedCleanCrates = 0;
    state.bribeResolved = false;
    state.bribeAccepted = false;
    state.bribeDenounced = false;
    state.decisionLocked = false;
    state.fleeTriggeredOnce = false;
    state.scaleCalibrated = !state.currentEncounter.scaleNeedsCalibration;
    state.patienceExpired = false;
    state.deskTopZ = 15;

    // Reset do estado forense por veículo (incluindo bônus das 5 Facções)
    closeForensicBench();
    var facB = (window.FRONTIER_FACTION_PERKS && typeof window.FRONTIER_FACTION_PERKS.computeActiveBonuses === 'function')
      ? window.FRONTIER_FACTION_PERKS.computeActiveBonuses(state.factionRep)
      : null;
    var shB = (window.FRONTIER_SHOP && typeof window.FRONTIER_SHOP.computeBonuses === 'function')
      ? window.FRONTIER_SHOP.computeBonuses(state.shopOwned)
      : null;
    state.pgUpgrades = state.pgUpgrades || {};
    state.pgMutators = state.pgMutators || {};
    if ((facB && facB.autoCalibrateScale) || state.pgUpgrades.upg_scale || (shB && shB.autoCalibrateScale)) state.scaleCalibrated = true;
    var baseEnergy = ((state.dayData && Number(state.dayData.energyBudget)) || 6) +
      (facB ? (facB.extraEnergy || 0) : 0) +
      (shB ? (shB.extraEnergy || 0) : 0) +
      (state.pgUpgrades.upg_gen ? 1 : 0);
    if (state.pgMutators.half_energy) baseEnergy = Math.max(2, Math.floor(baseEnergy / 2));
    state.energyMax = baseEnergy;
    state.energyLeft = state.energyMax;
    state.forensicsDrawerOpen = false;
    state.forensicDisciplineFilter = 'all';
    state.forensicSearchQuery = '';
    state.forensicUsed = {};
    state.forensicOpened = {};
    state.forensicLog = [];
    state.forensicCriticalCount = 0;
    state.peekedCrates = {};
    state.forensicHotspotTags = {};
    if ($('forensics-search')) $('forensics-search').value = '';

    var enc = state.currentEncounter;
    updateHUD();
    setGateOpen(false);
    setAlarmVisual(false);
    setDecisionButtonsDisabled(false);
    setDrawerOpen(false);
    setForensicsDrawerOpen(false);
    closeForensicBench();

    $('documents-desk').classList.remove('uv-on');
    $('uv-overlay').classList.add('hidden');
    $('tool-uv').classList.remove('active');
    $('vehicle-stage').classList.remove('xray-active');
    $('vehicle-xray-badge').classList.add('hidden');
    $('tool-xray').classList.remove('active-xray');
    $('stamp-fx').className = 'stamp-fx hidden';

    var vStage = $('vehicle-stage');
    vStage.classList.remove('vehicle-parked', 'vehicle-leaving-right', 'vehicle-leaving-left');
    vStage.classList.add('vehicle-entering');

    renderVehicleStage();
    renderScaleSign();
    renderDriverPanel();
    renderAllDeskDocuments();
    renderCompartmentMiniTabs();
    renderCompartmentPanel();
    renderForensicCluesStrip();
    renderForensicAlertBanner();
    updateForensicsButtonUI();
    renderForensicsDrawer();
    updateLivePropagandaTickerForVehicle(idx);

    setToolLog('SISTEMA', enc.vehicle.name + ' (' + enc.vehicle.year + ' • ' + enc.vehicle.colorName + ' • Placa ' + enc.vehicle.plate + ') parou na balança.');
    if (state.activeResistanceProposal && window.FRONTIER_RESISTANCE_PAPER &&
        window.FRONTIER_RESISTANCE_PAPER.encounterMatchesProposal(enc, state.activeResistanceProposal)) {
      var ap = state.activeResistanceProposal;
      setToolLog('🕯️ SINAL CLANDESTINO', 'Veículo compatível com "' + ap.title + '" (' + ap.factionIcon + ' ' + ap.factionShort + ')! Carimbe APROVADO para receber +R$ ' + ap.rewardCredits + '.', 'alert');
    }
    getAudio().playEngine(enc.vehicle.enginePitch || 1.0);

    // Semana 13+: Apagão elétrico na guarita (bloqueado pelo upgrade Gerador Automático!)
    var shB2 = (window.FRONTIER_SHOP && window.FRONTIER_SHOP.computeBonuses) ? window.FRONTIER_SHOP.computeBonuses(state.shopOwned) : null;
    state.blackoutActive = Boolean(enc.hasBlackout) && !(state.pgUpgrades && state.pgUpgrades.upg_gen) && !(shB2 && shB2.immuneBlackout);
    if ($('documents-desk')) {
      $('documents-desk').classList.toggle('desk-blackout', state.blackoutActive);
    }
    // Pós-Game #3: Holofote móvel em turnos noturnos avançados
    if ($('vehicle-stage')) {
      var useSpot = Boolean(state.dayData && state.dayData.isNight && (state.dayData.weekNumber || 1) >= 11);
      $('vehicle-stage').classList.toggle('spotlight-night', useSpot);
    }
    // Estagiário contratado (Loja ou Pós-Game) avisa datas vencidas na chegada
    if ((state.pgInternHired || (shB2 && shB2.hasIntern)) && enc.documents) {
      var expHint = (enc.documents.passport && enc.documents.passport.isExpired) ||
        (enc.documents.license && enc.documents.license.isExpired) ||
        (enc.documents.registration && enc.documents.registration.isExpired);
      if (expHint) {
        setToolLog('🧑‍💼 ESTAGIÁRIO', 'Chefe, parece que tem algum documento com validade vencida nesse veículo!', 'alert');
      }
    }
    if (state.blackoutActive) {
      setToolLog('⚡ APAGÃO NA GUARITA (SEM. 13+)', 'Queda de energia! Pressione a tecla G para religar o Gerador Manual e iluminar os documentos.', 'danger');
    } else if (enc.factionAuction) {
      var fa = enc.factionAuction;
      setToolLog('⚔️ LEILÃO DE FACÇÕES (SEM. 17+)', fa.approveIcon + ' ' + fa.approveFactionName + ' oferece +R$ ' + fa.approveReward + ' para APROVAR vs. ' + fa.confiscateIcon + ' ' + fa.confiscateFactionName + ' oferece +R$ ' + fa.confiscateReward + ' para CONFISCAR!', 'alert');
    } else if (!(state.dayData && state.dayData.omegaBlindLog) && enc.convoyCode) {
      setToolLog('🚛 COMBOIO VINCULADO (SEM. 11+)', 'Veículo pertencente ao comboio ' + enc.convoyCode + '.', 'alert');
    } else if (!(state.dayData && state.dayData.omegaBlindLog) && enc.hasUnstableCargo) {
      setToolLog('☣️ CARGA INSTÁVEL (SEM. 14+)', 'Sensores detectam oscilação química/térmica na carroceria!', 'alert');
    }

    // Contato Orgânico com Facção da Resistência (emissário / carta clandestina na mesa)
    if (enc.factionContact) {
      var fc = enc.factionContact;
      var firstTime = discoverFaction(fc.factionId);
      setDriverDialogue(fc.whisper);
      setToolLog('🕯️ CONTATO CLANDESTINO', (firstTime ? ('NOVA FACÇÃO DESCOBERTA: ' + fc.factionIcon + ' ' + fc.factionName + '! Leia a carta na mesa — "O Subterrâneo" foi liberado (Tecla R)!') : ('Emissário de ' + fc.factionIcon + ' ' + fc.factionName + ' deixou uma carta na mesa.')), 'alert');
    }

    // Retaliação de Facção Rival (se alguma facção atingiu Rep. >= 70)
    enc.rivalAmbushFaction = null;
    if (state.factionRep && window.FRONTIER_RESISTANCE_PAPER && enc.expectedAction !== 'approve' && Math.random() < 0.35) {
      var highFacs = window.FRONTIER_RESISTANCE_PAPER.FACTIONS.filter(function (f) { return (state.factionRep[f.id] || 0) >= 70; });
      if (highFacs.length) {
        var allyF = highFacs[Math.floor(Math.random() * highFacs.length)];
        enc.rivalAmbushFaction = window.FRONTIER_RESISTANCE_PAPER.getFactionById(allyF.rivalId);
      }
    }

    // Semana 10+: Cronômetro de Paciência para Oficiais do Partido
    if (enc.patienceSeconds > 0) {
      var remain = enc.patienceSeconds;
      var moodEl = $('driver-mood-tag');
      if (moodEl) moodEl.textContent = '⏱️ PACIÊNCIA: ' + remain + 's';
      state.patienceTimerId = setInterval(function () {
        if (state.decisionLocked) {
          clearInterval(state.patienceTimerId);
          state.patienceTimerId = null;
          return;
        }
        remain -= 1;
        if (remain <= 0) {
          clearInterval(state.patienceTimerId);
          state.patienceTimerId = null;
          state.patienceExpired = true;
          if (moodEl) {
            moodEl.textContent = '⏱️ SEM PACIÊNCIA!';
            moodEl.className = 'driver-mood-tag hostile';
          }
          setToolLog('OFICIAL IMPACIENTE', 'O Oficial do Partido perdeu a paciência com a demora na guarita!', 'danger');
        } else if (moodEl) {
          moodEl.textContent = '⏱️ PACIÊNCIA: ' + remain + 's';
        }
      }, 1000);
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        vStage.classList.remove('vehicle-entering');
        vStage.classList.add('vehicle-parked');
      });
    });
  }

  function setGateOpen(open) {
    var gate = $('checkpoint-gate');
    if (!gate) return;
    gate.classList.toggle('open', !!open);
    gate.classList.toggle('closed', !open);
  }

  function setAlarmVisual(active) {
    $('checkpoint-stage').classList.toggle('alarm-active', !!active);
    $('tool-alarm').classList.toggle('urgent', !!active);
  }

  function setDecisionButtonsDisabled(disabled) {
    $('btn-approve').disabled = disabled;
    $('btn-deny').disabled = disabled;
    $('btn-confiscate').disabled = disabled;
  }

  function setDrawerOpen(open) {
    state.drawerOpen = Boolean(open);
    if (state.drawerOpen && state.forensicsDrawerOpen) {
      setForensicsDrawerOpen(false);
    }
    var drawer = $('compartment-drawer');
    if (drawer) drawer.classList.toggle('collapsed', !state.drawerOpen);
    updateForensicCluesVisibility();
  }

  function setToolLog(prefix, text, level) {
    var el = $('tool-feedback-log');
    if (!el) return;
    el.className = 'tool-feedback-log' + (level ? (' ' + level) : '');
    el.innerHTML = '<span class="log-prefix">[' + escapeHtml(prefix) + ']</span> ' + escapeHtml(text);
  }

  /* ========================================================================
     10. MESA FÍSICA DE DOCUMENTOS ARRASTÁVEIS (PASSAPORTE, CNH, CRLV, MANIFESTO, PASTA, PERMISSÃO)
     ======================================================================== */
  function renderUvStrip(isForged) {
    if (isForged) {
      return '<div class="doc-uv-secret forged">⚠️ ANOMALIA UV: Selo falsificado sem fluorescência estatal! (CONFISCAR)</div>';
    }
    return '<div class="doc-uv-secret">✓ MARCA UV AUTÊNTICA — Selo oficial verificado sob luz ultravioleta.</div>';
  }

  function buildPassportCardHtml(doc, enc, uv) {
    if (!doc) {
      return '<div class="doc-drag-handle"><div><span class="doc-handle-title">PASSAPORTE AUSENTE</span></div></div>' +
        '<div style="padding:12px;font-size:11px;color:#7f1d1d;font-weight:800;">O viajante não apresentou Passaporte!</div>';
    }
    var forged = Boolean(doc.sealForged);
    var expiryDisplay = doc.displayExpiryDate || doc.expiryDate || '---';
    var fmtTag = doc.dateFormatLabel ? (' <small style="color:#b45309;font-weight:800;">[' + escapeHtml(doc.dateFormatLabel) + ']</small>') : '';
    return '<div class="doc-drag-handle">' +
        '<div><span class="doc-handle-sub">' + escapeHtml(doc.countryName || enc.driver.nationality) + '</span><span class="doc-handle-title">PASSAPORTE OFICIAL</span></div>' +
        '<span class="doc-handle-serial">' + escapeHtml(doc.id || 'P-0000') + '</span>' +
      '</div>' +
      '<div class="passport-pages">' +
        '<div class="passport-left-page">' +
          '<div class="doc-photo-box">' + DataBridge.renderPortraitSVG(doc.portraitSeed || enc.driver.portraitSeed, { gender: doc.gender || enc.driver.gender, uniform: enc.driver.isOfficial }) + '</div>' +
          '<div class="passport-sign-line">ASSINATURA DO PORTADOR</div>' +
        '</div>' +
        '<div class="passport-right-page">' +
          '<div class="pp-row"><span class="pp-lbl">Nome Completo</span><span class="pp-val">' + escapeHtml(doc.holderName || enc.driver.name) + '</span></div>' +
          '<div class="pp-row-2col">' +
            '<div class="pp-row"><span class="pp-lbl">Nasc. (DOB)</span><span class="pp-val">' + escapeHtml(doc.dob || enc.driver.dob) + '</span></div>' +
            '<div class="pp-row"><span class="pp-lbl">Sexo</span><span class="pp-val">' + escapeHtml(doc.gender || enc.driver.gender) + '</span></div>' +
          '</div>' +
          '<div class="pp-row"><span class="pp-lbl">Cidade / Origem</span><span class="pp-val">' + escapeHtml((doc.city || enc.originCity) + ' • ' + (doc.countryCode || 'KRV')) + '</span></div>' +
          '<div class="pp-row-2col">' +
            '<div class="pp-row"><span class="pp-lbl">Emissão</span><span class="pp-val">' + escapeHtml(doc.issueDate || '---') + '</span></div>' +
            '<div class="pp-row"><span class="pp-lbl">Validade</span><span class="pp-val">' + escapeHtml(expiryDisplay) + fmtTag + '</span></div>' +
          '</div>' +
          '<div class="pp-row-2col">' +
            '<div class="pp-row"><span class="pp-lbl">Motivo</span><span class="pp-val">' + escapeHtml(enc.purpose || 'Trânsito') + '</span></div>' +
            '<div class="pp-row"><span class="pp-lbl">Permanência</span><span class="pp-val">' + escapeHtml(enc.stayDuration || '3 dias') + '</span></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="doc-bottom-seal-strip">' +
        '<div class="doc-seal-note">Confira o rosto, a validade (Hoje: <strong>' + escapeHtml(state.dayData.date) + '</strong>) e o selo sob Luz UV.</div>' +
        '<div class="doc-seal-box" data-seal-country="' + escapeHtml(doc.countryId || enc.driver.countryId) + '" data-seal-forged="' + (forged ? '1' : '0') + '">' +
          DataBridge.renderSealSVG(doc.countryId || enc.driver.countryId, forged, uv) +
        '</div>' +
      '</div>' +
      renderUvStrip(forged);
  }

  function buildLicenseCardHtml(doc, enc, uv) {
    if (!doc) {
      return '<div class="doc-drag-handle"><div><span class="doc-handle-title">CNH AUSENTE</span></div></div>' +
        '<div style="padding:12px;font-size:11px;color:#7f1d1d;font-weight:800;">Motorista sem Carteira de Habilitação!</div>';
    }
    var forged = Boolean(doc.sealForged);
    var authList = Array.isArray(doc.authorizedClasses) ? doc.authorizedClasses : [];
    var cellsHtml = CNH_CLASSES.map(function (code) {
      var isAuth = authList.indexOf(code) !== -1;
      return '<div class="cnh-cell' + (isAuth ? ' authorized' : '') + '" title="' + (isAuth ? ('Autorizado para classe ' + code) : ('NÃO autorizado para classe ' + code)) + '">' +
        '<span class="cnh-code">' + code + '</span>' +
        '<span class="cnh-icon">' + renderCnhClassIconSVG(code) + '</span>' +
        '<span class="cnh-stamp-mark">' + (isAuth ? '✓' : '—') + '</span>' +
      '</div>';
    }).join('');

    return '<div class="doc-drag-handle">' +
        '<div><span class="doc-handle-sub">DEPARTAMENTO DE HABILITAÇÃO</span><span class="doc-handle-title">CARTEIRA DE HABILITAÇÃO • CNH</span></div>' +
        '<span class="doc-handle-serial">' + escapeHtml(doc.id || 'CNH-000') + '</span>' +
      '</div>' +
      '<div class="cnh-classes-grid">' + cellsHtml + '</div>' +
      '<div class="cnh-body-grid">' +
        '<div class="cnh-fields">' +
          '<div class="cnh-field full"><span class="pp-lbl">Titular da Habilitação</span><span class="pp-val">' + escapeHtml(doc.holderName || enc.driver.name) + '</span></div>' +
          '<div class="cnh-field"><span class="pp-lbl">Classe Princ.</span><span class="pp-val">' + escapeHtml(doc.primaryClass || '---') + '</span></div>' +
          '<div class="cnh-field"><span class="pp-lbl">Validade</span><span class="pp-val">' + escapeHtml(doc.expiryDate || '---') + '</span></div>' +
        '</div>' +
        '<div class="doc-seal-box" data-seal-country="' + escapeHtml(doc.countryId || enc.driver.countryId) + '" data-seal-forged="' + (forged ? '1' : '0') + '">' +
          DataBridge.renderSealSVG(doc.countryId || enc.driver.countryId, forged, uv) +
        '</div>' +
      '</div>' +
      renderUvStrip(forged);
  }

  function buildRegistrationCardHtml(doc, enc, uv) {
    if (!doc) {
      return '<div class="doc-drag-handle"><div><span class="doc-handle-title">CRLV AUSENTE</span></div></div>' +
        '<div style="padding:12px;font-size:11px;color:#7f1d1d;font-weight:800;">Veículo sem Registro (CRLV)!</div>';
    }
    var forged = Boolean(doc.sealForged);
    return '<div class="doc-drag-handle">' +
        '<div><span class="doc-handle-sub">REGISTRO NACIONAL DE VEÍCULOS</span><span class="doc-handle-title">REGISTRO DO VEÍCULO • CRLV</span></div>' +
        '<span class="doc-handle-serial">' + escapeHtml(doc.id || 'CRLV') + '</span>' +
      '</div>' +
      '<div class="crlv-body">' +
        '<div class="crlv-boxes-grid">' +
          '<div class="crlv-box plate-box"><span class="pp-lbl">Placa / Número</span><span class="pp-val">' + escapeHtml(doc.plate || '---') + '</span></div>' +
          '<div class="crlv-box"><span class="pp-lbl">Ano</span><span class="pp-val">' + escapeHtml(doc.year || enc.vehicle.year) + '</span></div>' +
          '<div class="crlv-box full"><span class="pp-lbl">Proprietário</span><span class="pp-val">' + escapeHtml(doc.ownerName || enc.driver.name) + '</span></div>' +
          '<div class="crlv-box"><span class="pp-lbl">Modelo</span><span class="pp-val">' + escapeHtml(doc.vehicleModel || enc.vehicle.name) + '</span></div>' +
          '<div class="crlv-box"><span class="pp-lbl">Cor</span><span class="pp-val">' + escapeHtml(doc.colorName || '---') + '</span></div>' +
          '<div class="crlv-box"><span class="pp-lbl">Peso Máx.</span><span class="pp-val">' + formatWeight(doc.declaredMaxWeight || enc.vehicle.maxWeight) + '</span></div>' +
          '<div class="crlv-box"><span class="pp-lbl">Validade</span><span class="pp-val">' + escapeHtml(doc.expiryDate || '---') + '</span></div>' +
        '</div>' +
        '<div class="crlv-footer-row">' +
          '<div class="doc-seal-note">Compare Placa, Cor, Peso Máx. e Validade com o veículo na pista.</div>' +
          '<div class="doc-seal-box" data-seal-country="' + escapeHtml(enc.driver.countryId) + '" data-seal-forged="' + (forged ? '1' : '0') + '">' +
            DataBridge.renderSealSVG(enc.driver.countryId, forged, uv) +
          '</div>' +
        '</div>' +
      '</div>' +
      renderUvStrip(forged);
  }

  function buildManifestCardHtml(doc, enc, uv) {
    if (!doc) {
      return '<div class="doc-drag-handle"><div><span class="doc-handle-title">MANIFESTO AUSENTE</span></div></div>' +
        '<div style="padding:12px;font-size:11px;color:#7f1d1d;font-weight:800;">Sem Manifesto de Carga!</div>';
    }
    var forged = Boolean(doc.sealForged);
    var list = doc.declaredItems || [];
    var rowsHtml = list.length
      ? list.map(function (it) {
          return '<tr><td>' + escapeHtml(it.name || 'Mercadoria') + '</td><td>' + formatWeight(it.declaredWeight !== undefined ? it.declaredWeight : it.weight) + '</td><td>' + escapeHtml(it.quantity || 1) + '</td></tr>';
        }).join('')
      : '<tr><td colspan="3" style="text-align:center;font-style:italic;">Sem carga comercial declarada</td></tr>';

    return '<div class="doc-drag-handle">' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          renderManifestTruckIconSVG() +
          '<div><span class="doc-handle-sub">ALFÂNDEGA • CONHECIMENTO DE FRETE</span><span class="doc-handle-title">MANIFESTO DE CARGA</span></div>' +
        '</div>' +
        '<span class="doc-handle-serial">' + escapeHtml(doc.id || 'MNF-000') + '</span>' +
      '</div>' +
      '<div class="manifest-meta-row">' +
        '<div><span class="pp-lbl">Motorista</span><div class="pp-val">' + escapeHtml(enc.driver.name) + '</div></div>' +
        '<div><span class="pp-lbl">Origem → Destino</span><div class="pp-val">' + escapeHtml(enc.originCity + ' → ' + enc.destinationCity) + '</div></div>' +
      '</div>' +
      '<div class="manifest-table-wrap">' +
        '<table class="doc-manifest-table">' +
          '<thead><tr><th>Item Declarado</th><th>Peso</th><th>Qtd</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="manifest-salmon-bar">' +
        '<div class="salmon-stat"><small>PESO DA CARGA</small><strong>' + formatWeight(doc.totalDeclaredWeight) + '</strong></div>' +
        '<div class="salmon-stat"><small>PESO TOTAL (TARA+CARGA)</small><strong>' + formatWeight(doc.totalDeclaredVehicleWeight) + '</strong></div>' +
        '<div class="manifest-seal-mini" data-seal-country="' + escapeHtml(enc.driver.countryId) + '" data-seal-forged="' + (forged ? '1' : '0') + '">' +
          DataBridge.renderSealSVG(enc.driver.countryId, forged, uv) +
        '</div>' +
      '</div>' +
      renderUvStrip(forged);
  }

  function buildFolderCardHtml() {
    var d = state.dayData;
    var decreesHtml = (d.decrees || []).map(function (dec) {
      var act = normalizeAction(dec.severity || 'deny');
      var title = dec.title || dec.name || 'Decreto Estatal';
      var desc = dec.shortLabel || dec.description || '';
      return '<div class="folder-decree-item sev-' + act + '">' +
        '<strong>[' + (act === 'confiscate' ? 'CONFISCAR' : 'REJEITAR') + '] ' + escapeHtml(title) + '</strong>' +
        escapeHtml(desc) +
      '</div>';
    }).join('');

    var wantedHtml = '';
    var wListDesk = (Array.isArray(d.wantedList) && d.wantedList.length) ? d.wantedList : (d.wanted ? [d.wanted] : []);
    if (wListDesk.length) {
      wantedHtml = '<div style="margin-bottom:6px;">' +
        '<div style="font-size:9.5px;font-weight:900;color:#991b1b;letter-spacing:0.6px;margin-bottom:4px;">🚨 PROCURADOS PELO ESTADO (' + wListDesk.length + '/20)</div>' +
        '<div style="max-height:140px;overflow-y:auto;display:grid;gap:4px;">' +
          wListDesk.map(function (w, wi) {
            return '<div class="folder-wanted-mini" style="margin:0;">' +
              '<div class="mini-face">' + DataBridge.renderPortraitSVG(w) + '</div>' +
              '<div><strong style="color:#991b1b;">#' + (wi + 1) + ' ' + escapeHtml(w.name) + '</strong><br>' +
              'Pista: ' + escapeHtml(w.plateHint || 'Compare o rosto!') + ' • R$ ' + (w.reward || 120) + '</div>' +
            '</div>';
          }).join('') +
        '</div></div>';
    }

    var tempHtml = '';
    if (Array.isArray(d.tempAmnesties) && d.tempAmnesties.length) {
      tempHtml += d.tempAmnesties.map(function (am) {
        return '<div class="folder-temp-item">' +
          '<strong>⏳ [LIBERADO D' + escapeHtml(am.validFromDay) + '–' + escapeHtml(am.validUntilDay) + '] ' + escapeHtml(am.label) + '</strong>' +
          escapeHtml(am.reason || '') +
        '</div>';
      }).join('');
    }
    if (Array.isArray(d.tempFlashBans) && d.tempFlashBans.length) {
      tempHtml += d.tempFlashBans.map(function (fb) {
        return '<div class="folder-temp-item is-ban">' +
          '<strong>⚡ [CONFISCAR D' + escapeHtml(fb.validFromDay) + '–' + escapeHtml(fb.validUntilDay) + '] ' + escapeHtml(fb.label) + '</strong>' +
          escapeHtml(fb.reason || '') +
        '</div>';
      }).join('');
    }

    var epidemicHtml = '';
    if (d.epidemicCountry && d.epidemicCountry.name) {
      epidemicHtml = '<div class="folder-temp-item is-ban">' +
        '<strong>☣️ [SURTO EPIDEMIOLÓGICO] ' + escapeHtml(d.epidemicCountry.name) + '</strong>' +
        'Viajantes oriundos deste país exigem Alvará Fitossanitário válido hoje!' +
      '</div>';
    }
    var advMemosHtml = '';
    if (d.decreeConflictMemo) {
      advMemosHtml += '<div class="folder-temp-item"><strong>⚖️ [HIERARQUIA NÍVEL 3 — SEM. 16+]</strong>' + escapeHtml(d.decreeConflictMemo.inferiorNote) + '</div>';
    }
    if (d.sabotagedTool) {
      advMemosHtml += '<div class="folder-temp-item is-ban"><strong>⚠️ [FERRAMENTA SABOTADA — SEM. 18+]</strong>' + escapeHtml(d.sabotagedTool.icon + ' ' + d.sabotagedTool.name + ' pode dar leitura adulterada hoje! Confirme com outra ferramenta.') + '</div>';
    }
    if (d.forensicMaintenanceCost > 0) {
      advMemosHtml += '<div class="folder-temp-item"><strong>💸 [MANUTENÇÃO FORENSE — SEM. 21+]</strong>Cada exame na Bancada custa -R$ ' + d.forensicMaintenanceCost + '.</div>';
    }
    if (Array.isArray(state.turnRegistryLog) && state.turnRegistryLog.length) {
      advMemosHtml += '<div class="folder-temp-item"><strong>📒 [LIVRO DE REGISTRO DO TURNO]</strong>' +
        state.turnRegistryLog.slice(-6).map(function (r) { return escapeHtml(r.plate + ' (' + r.name + ')'); }).join(' • ') +
      '</div>';
    }

    return '<div class="doc-drag-handle">' +
        '<div><span class="doc-handle-sub">DIÁRIO OFICIAL • DIA ' + d.day + '</span><span class="doc-handle-title">★ PASTA DE DECRETOS</span></div>' +
        '<span class="doc-handle-serial">' + escapeHtml(d.date) + '</span>' +
      '</div>' +
      '<div class="folder-body">' +
        wantedHtml +
        epidemicHtml +
        advMemosHtml +
        tempHtml +
        (decreesHtml || '<div class="folder-decree-item">Regras padrão de fronteira em vigor.</div>') +
      '</div>';
  }

  function buildDeskNoteCardHtml(note) {
    if (!note) return '';
    var flipped = Boolean(note.flipped);
    var topBar = '<div class="doc-drag-handle desk-note-top" style="background:' + (note.color || '#57452e') + ';color:#fffbeb;">' +
      '<div><span class="doc-handle-sub" style="color:#fde68a;">' + (flipped ? 'VERSO DO BILHETE' : 'FRENTE • ENTREGUE NA MESA') + '</span>' +
      '<span class="doc-handle-title">' + note.icon + ' ' + escapeHtml(note.label) + '</span></div>' +
      '<button type="button" class="btn-flip-note" data-flip-note="1">' + (flipped ? '🔄 VER FRENTE' : '🔄 VIRAR (VERSO)') + '</button>' +
    '</div>';

    if (flipped) {
      var uvBlock = note.uvBackSecret
        ? '<div class="desk-note-uv-back" title="Ative a Lanterna UV (Tecla 1) para ler tinta invisível no verso">🔦 ' + escapeHtml(note.uvBackSecret) + '</div>'
        : '';
      return topBar +
        '<div class="desk-note-body">' +
          '<div class="desk-note-back">' + escapeHtml(note.backText) + '</div>' +
          uvBlock +
        '</div>';
    }

    var giftHtml = '';
    if (note.gift) {
      var g = note.gift;
      if (g.accepted) {
        giftHtml = '<div class="desk-note-gift-box"><strong>✓ PRESENTE ACEITO: ' + g.icon + ' ' + escapeHtml(g.name) + '</strong><span>(' + escapeHtml(g.label) + ')</span></div>';
      } else if (g.refused) {
        giftHtml = '<div class="desk-note-gift-box" style="background:#fef2f2;border-color:#991b1b;"><strong>✕ PRESENTE RECUSADO</strong></div>';
      } else {
        giftHtml = '<div class="desk-note-gift-box">' +
          '<div><strong>' + g.icon + ' PRESENTE OFERECIDO: ' + escapeHtml(g.name) + '</strong></div>' +
          '<div style="color:#166534;font-weight:700;">Bônus: ' + escapeHtml(g.label) + ' (pede para você APROVAR!)</div>' +
          '<div style="display:flex;gap:6px;margin-top:2px;">' +
            '<button type="button" class="btn btn-gold btn-xs" data-note-gift="accept">🎁 ACEITAR</button>' +
            '<button type="button" class="btn btn-dark btn-xs" data-note-gift="refuse">✕ RECUSAR</button>' +
          '</div></div>';
      }
    }

    return topBar +
      '<div class="desk-note-body">' +
        '<div class="desk-note-header" style="color:' + (note.color || '#1c1917') + ';">' + escapeHtml(note.header) + '</div>' +
        '<div>' + escapeHtml(note.body) + '</div>' +
        giftHtml +
        '<div class="desk-note-footer">' + escapeHtml(note.footer) + ' • <em>Dica: vire o bilhete para ver o verso!</em></div>' +
      '</div>';
  }

  function wireDeskNoteInteractions(cardEl, note) {
    if (!cardEl || !note) return;
    var flipBtn = cardEl.querySelector('[data-flip-note]');
    if (flipBtn) {
      flipBtn.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); });
      flipBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        note.flipped = !note.flipped;
        getAudio().playPaper();
        cardEl.classList.toggle('is-flipped', note.flipped);
        cardEl.innerHTML = buildDeskNoteCardHtml(note);
        wireDeskNoteInteractions(cardEl, note);
      });
    }
    var giftBtns = cardEl.querySelectorAll('[data-note-gift]');
    for (var gi = 0; gi < giftBtns.length; gi++) {
      giftBtns[gi].addEventListener('pointerdown', function (ev) { ev.stopPropagation(); });
      giftBtns[gi].addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (!note.gift || note.gift.accepted || note.gift.refused || state.decisionLocked) return;
        var act = this.getAttribute('data-note-gift');
        if (act === 'accept') {
          note.gift.accepted = true;
          var g = note.gift;
          if (g.effectType === 'energy') {
            state.energyLeft = Math.min(state.energyMax + 4, state.energyLeft + g.value);
          } else if (g.effectType === 'credits') {
            state.credits += g.value;
          } else if (g.effectType === 'family_warm') {
            state.family.coldDays = 0;
            state.credits += g.value;
          } else if (g.effectType === 'family_food') {
            state.family.hungryDays = 0;
            state.credits += g.value;
          } else if (g.effectType === 'family_cure') {
            state.family.sick = false;
            state.credits += g.value;
          }
          if (state.currentEncounter && state.currentEncounter.expectedAction !== 'approve') {
            state.loyalty = Math.max(0, state.loyalty - 4);
          }
          getAudio().playCoin();
          updateHUD();
          setToolLog('🎁 PRESENTE ACEITO', g.icon + ' ' + g.name + ' (' + g.label + ') guardado na cabine!', 'alert');
        } else {
          note.gift.refused = true;
          getAudio().playClick();
          setToolLog('🎁 PRESENTE RECUSADO', 'Você recusou o presente do motorista.', 'info');
        }
        cardEl.innerHTML = buildDeskNoteCardHtml(note);
        wireDeskNoteInteractions(cardEl, note);
      });
    }
  }

  function buildPermitCardHtml(permits, enc, uv) {
    var blocks = permits.map(function (p) {
      var forged = Boolean(p.sealForged);
      return '<div class="permit-item-block">' +
        '<div class="permit-name-title">' + escapeHtml(p.name || 'PERMISSÃO ESPECIAL') + ' <small style="font-family:monospace;font-size:9px;">(' + escapeHtml(p.id || p.code || 'PRM') + ')</small></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<div style="font-size:10px;line-height:1.35;">' +
            '<strong>Portador:</strong> ' + escapeHtml(p.holderName || enc.driver.name) + '<br>' +
            '<strong>Emissão:</strong> ' + escapeHtml(p.issueDate || '---') + '<br>' +
            '<strong>Validade:</strong> ' + escapeHtml(p.expiryDate || '---') +
          '</div>' +
          '<div class="doc-seal-box" data-seal-country="' + escapeHtml(p.countryId || enc.driver.countryId) + '" data-seal-forged="' + (forged ? '1' : '0') + '">' +
            DataBridge.renderSealSVG(p.countryId || enc.driver.countryId, forged, uv) +
          '</div>' +
        '</div>' +
        renderUvStrip(forged) +
      '</div>';
    }).join('');

    return '<div class="doc-drag-handle">' +
        '<div><span class="doc-handle-sub">SALVO-CONDUTO / ALVARÁ</span><span class="doc-handle-title">🎖️ PERMISSÃO ESPECIAL</span></div>' +
        '<span class="doc-handle-serial">' + permits.length + ' DOC</span>' +
      '</div>' +
      '<div class="permit-body">' + blocks + '</div>';
  }

  function getDefaultDeskLayout(deskW, deskH) {
    var rightColX = Math.max(18, Math.round(deskW - 318));
    var midRightX = Math.max(24, Math.round(deskW - 312));
    var crlvY = Math.max(150, Math.min(Math.round(deskH * 0.43), Math.max(150, deskH - 230)));
    var manifestY = Math.max(175, Math.min(Math.round(deskH * 0.50), Math.max(175, deskH - 225)));
    var folderY = Math.max(200, Math.min(Math.round(deskH * 0.62), Math.max(200, deskH - 195)));

    return {
      folder:       { left: Math.max(14, Math.round(deskW * 0.46)), top: folderY, rot: 1.8, z: 3 },
      passport:     { left: 12, top: 12, rot: -1.4, z: 5 },
      license:      { left: rightColX, top: 14, rot: 1.3, z: 6 },
      registration: { left: midRightX, top: crlvY, rot: -1.1, z: 7 },
      manifest:     { left: 14, top: manifestY, rot: 0.9, z: 8 },
      permit:       { left: Math.max(24, Math.round(deskW * 0.25)), top: Math.max(55, Math.round(deskH * 0.28)), rot: -2.0, z: 9 }
    };
  }

  function clampCardInsideDesk(card, left, top) {
    var desk = $('documents-desk');
    if (!desk || !card) return { left: left, top: top };
    var dw = desk.clientWidth || 560;
    var dh = desk.clientHeight || 480;
    var cw = card.offsetWidth || 300;
    var ch = card.offsetHeight || 190;
    var minL = 4;
    var minT = 6;
    var maxL = Math.max(minL, dw - Math.min(cw, dw - 12) - 4);
    var maxT = Math.max(minT, dh - Math.min(ch, dh - 12) - 4);
    return {
      left: Math.max(minL, Math.min(maxL, left)),
      top: Math.max(minT, Math.min(maxT, top))
    };
  }

  function renderAllDeskDocuments() {
    var enc = state.currentEncounter;
    var layer = $('desk-cards-layer');
    var desk = $('documents-desk');
    if (!enc || !layer || !desk) return;

    var docs = enc.documents;
    var uv = state.uvActive;
    var hasPermit = Array.isArray(docs.permits) && docs.permits.length > 0;

    // Atualiza o botão de permissão na barra rápida
    var pBtn = $('qbtn-permit');
    if (pBtn) {
      pBtn.classList.toggle('no-permit', !hasPermit);
      pBtn.textContent = hasPermit ? ('🎖️ Permissão (' + docs.permits.length + ')') : '🎖️ Permissão (0)';
    }

    layer.innerHTML = '';
    var cardsSpec = [
      { key: 'folder', cls: 'doc-folder', html: buildFolderCardHtml() },
      { key: 'passport', cls: 'doc-passport', html: buildPassportCardHtml(docs.passport, enc, uv) },
      { key: 'license', cls: 'doc-license', html: buildLicenseCardHtml(docs.license, enc, uv) },
      { key: 'registration', cls: 'doc-registration', html: buildRegistrationCardHtml(docs.registration, enc, uv) },
      { key: 'manifest', cls: 'doc-manifest', html: buildManifestCardHtml(docs.manifest, enc, uv) }
    ];

    if (hasPermit) {
      cardsSpec.push({ key: 'permit', cls: 'doc-permit', html: buildPermitCardHtml(docs.permits, enc, uv) });
    }
    if (enc.factionContact) {
      var fcl = enc.factionContact;
      var letterHtml = '<div class="doc-drag-handle" style="background:#261414;color:#fde68a;">' +
          '<div><span class="doc-handle-sub" style="color:#f87171;">QUEIME APÓS LER • CONTATO SECRETO</span><span class="doc-handle-title">' + escapeHtml(fcl.letterTitle) + '</span></div>' +
          '<span class="doc-handle-serial">' + fcl.factionIcon + '</span>' +
        '</div>' +
        '<div style="padding:10px 12px;background:#1c1917;color:#f5f5f4;font-size:11.5px;line-height:1.45;border-top:2px solid ' + fcl.factionColor + ';">' +
          '<div style="font-weight:800;color:#fde68a;margin-bottom:5px;">' + fcl.factionIcon + ' ' + escapeHtml(fcl.factionName) + ' (' + escapeHtml(fcl.leader) + ')</div>' +
          '<p style="margin:0 0 8px;">' + escapeHtml(fcl.letterBody) + '</p>' +
          '<div style="font-size:10px;color:#fca5a5;border-top:1px dashed #57534e;padding-top:5px;">✓ Contato registrado! Pressione <strong>R</strong> ou clique em <strong>🕯️</strong> no topo para abrir O Subterrâneo.</div>' +
        '</div>';
      cardsSpec.push({ key: 'faction_letter', cls: 'doc-permit', html: letterHtml });
    }
    if (docs.originGuide) {
      var og = docs.originGuide;
      var ogForged = Boolean(og.sealForged);
      var ogHtml = '<div class="doc-drag-handle">' +
          '<div><span class="doc-handle-sub">COOPERATIVA DE ORIGEM • SEM. 2+</span><span class="doc-handle-title">🧾 GUIA DE ORIGEM</span></div>' +
          '<span class="doc-handle-serial">' + escapeHtml(og.id || 'GUIA') + '</span>' +
        '</div>' +
        '<div style="padding:8px 10px;font-size:11px;display:grid;gap:4px;">' +
          '<div><span class="pp-lbl">Emitente</span><div class="pp-val">' + escapeHtml(og.coopName || 'Cooperativa') + '</div></div>' +
          '<div class="pp-row-2col">' +
            '<div><span class="pp-lbl">Cidade Saída</span><div class="pp-val">' + escapeHtml(og.originCity || '---') + '</div></div>' +
            '<div><span class="pp-lbl">Emissão</span><div class="pp-val">' + escapeHtml(og.issueDate || '---') + '</div></div>' +
          '</div>' +
          '<div class="pp-row-2col">' +
            '<div><span class="pp-lbl">Peso Declarado</span><div class="pp-val">' + formatWeight(og.declaredTotalWeight) + '</div></div>' +
            '<div><span class="pp-lbl">Volumes</span><div class="pp-val">' + escapeHtml(og.declaredVolumeCount || 0) + '</div></div>' +
          '</div>' +
          '<div class="doc-bottom-seal-strip">' +
            '<div class="doc-seal-note">Compare Cidade Saída e Peso Declarado com o Manifesto!</div>' +
            '<div class="doc-seal-box" data-seal-country="' + escapeHtml(enc.driver.countryId) + '" data-seal-forged="' + (ogForged ? '1' : '0') + '">' +
              DataBridge.renderSealSVG(enc.driver.countryId, ogForged, uv) +
            '</div>' +
          '</div>' +
        '</div>' + renderUvStrip(ogForged);
      cardsSpec.push({ key: 'origin_guide', cls: 'doc-manifest', html: ogHtml });
    }
    if (Array.isArray(enc.passengers) && enc.passengers.length) {
      var paxBlocks = enc.passengers.map(function (px) {
        var pxForged = Boolean(px.sealForged);
        return '<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px dashed rgba(0,0,0,0.18);">' +
          '<div class="doc-photo-box" style="width:42px;height:48px;flex:0 0 42px;">' + DataBridge.renderPortraitSVG(px.portraitSeed, { gender: px.gender }) + '</div>' +
          '<div style="flex:1;font-size:10.5px;">' +
            '<div><strong>' + escapeHtml(px.name) + '</strong> (' + escapeHtml(px.relation) + ')</div>' +
            '<div>Nasc.: ' + escapeHtml(px.dob) + ' • País: ' + escapeHtml(px.countryCode) + '</div>' +
            '<div>Validade: <strong>' + escapeHtml(px.expiryDate) + '</strong></div>' +
          '</div>' +
          '<div class="doc-seal-box" style="width:36px;height:36px;" data-seal-country="' + escapeHtml(px.countryId) + '" data-seal-forged="' + (pxForged ? '1' : '0') + '">' +
            DataBridge.renderSealSVG(px.countryId, pxForged, uv) +
          '</div>' +
        '</div>' + renderUvStrip(pxForged);
      }).join('');
      var paxHtml = '<div class="doc-drag-handle">' +
          '<div><span class="doc-handle-sub">CONTROLE DE OCUPANTES • SEM. 3+</span><span class="doc-handle-title">👥 PASSAGEIROS (' + enc.passengers.length + ')</span></div>' +
          '<span class="doc-handle-serial">PAX</span>' +
        '</div>' +
        '<div style="padding:6px 10px;">' + paxBlocks + '</div>';
      cardsSpec.push({ key: 'passengers', cls: 'doc-passport', html: paxHtml });
    }

    if (enc.deskNote) {
      cardsSpec.push({ key: 'desk_note', cls: 'doc-desk-note' + (enc.deskNote.flipped ? ' is-flipped' : ''), html: buildDeskNoteCardHtml(enc.deskNote), noteObj: enc.deskNote });
    }
    var deskW = desk.clientWidth || 580;
    var deskH = desk.clientHeight || 500;
    var layout = getDefaultDeskLayout(deskW, deskH);
    state.deskTopZ = 12;

    cardsSpec.forEach(function (spec) {
      var card = document.createElement('article');
      card.id = 'doc-card-' + spec.key;
      card.className = 'doc-card ' + spec.cls;
      card.setAttribute('data-doc-key', spec.key);
      card.innerHTML = spec.html;
      layer.appendChild(card);

      var pos = layout[spec.key] || { left: 20, top: 20, rot: 0, z: 5 };
      var clamped = clampCardInsideDesk(card, pos.left, pos.top);
      card.style.left = clamped.left + 'px';
      card.style.top = clamped.top + 'px';
      card.style.zIndex = pos.z;
      card.style.transform = 'rotate(' + pos.rot + 'deg)';
      card.setAttribute('data-rot', String(pos.rot));

      attachDeskDragBehavior(card);
      if (spec.noteObj) {
        wireDeskNoteInteractions(card, spec.noteObj);
      }
    });
  }

  function attachDeskDragBehavior(card) {
    var dragging = false;
    var pointerId = null;
    var startClientX = 0;
    var startClientY = 0;
    var startLeft = 0;
    var startTop = 0;

    card.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      // Permite rolar tabelas/listas internas sem travar caso clique direto na barra de rolagem
      var currentZ = parseInt(card.style.zIndex, 10) || 1;
      if (currentZ < state.deskTopZ) {
        state.deskTopZ += 1;
        card.style.zIndex = state.deskTopZ;
        getAudio().playPaper();
      }

      dragging = true;
      pointerId = ev.pointerId;
      startClientX = ev.clientX;
      startClientY = ev.clientY;
      startLeft = parseFloat(card.style.left) || 0;
      startTop = parseFloat(card.style.top) || 0;

      card.classList.remove('organizing');
      card.classList.add('is-dragging');
      try { card.setPointerCapture(pointerId); } catch (e) {}
    });

    card.addEventListener('pointermove', function (ev) {
      if (!dragging || ev.pointerId !== pointerId) return;
      var dx = ev.clientX - startClientX;
      var dy = ev.clientY - startClientY;
      var clamped = clampCardInsideDesk(card, startLeft + dx, startTop + dy);
      card.style.left = clamped.left + 'px';
      card.style.top = clamped.top + 'px';
    });

    function endDrag(ev) {
      if (!dragging || (pointerId !== null && ev.pointerId !== pointerId)) return;
      dragging = false;
      card.classList.remove('is-dragging');
      var rot = card.getAttribute('data-rot') || '0';
      card.style.transform = 'rotate(' + rot + 'deg)';
      try { card.releasePointerCapture(pointerId); } catch (e) {}
      pointerId = null;
    }

    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);
  }

  function focusDeskDocument(key) {
    if (!state.currentEncounter) return;
    if (key === 'permit') {
      var permits = state.currentEncounter.documents.permits || [];
      if (!permits.length) {
        getAudio().playClick();
        setToolLog('DOCUMENTOS', 'O motorista não apresentou nenhuma Permissão Especial. Confira a Pasta de Decretos se alguma é exigida.', 'alert');
        focusDeskDocument('folder');
        return;
      }
    }
    var card = $('doc-card-' + key);
    if (!card) return;

    state.deskTopZ += 1;
    card.style.zIndex = state.deskTopZ;
    getAudio().playPaper();

    var clamped = clampCardInsideDesk(card, parseFloat(card.style.left) || 12, parseFloat(card.style.top) || 12);
    card.style.left = clamped.left + 'px';
    card.style.top = clamped.top + 'px';

    card.classList.remove('focus-pulse');
    void card.offsetWidth;
    card.classList.add('focus-pulse');
  }

  function organizeDeskDocuments() {
    var desk = $('documents-desk');
    if (!desk) return;
    getAudio().playPaper();
    var deskW = desk.clientWidth || 580;
    var deskH = desk.clientHeight || 500;
    var layout = getDefaultDeskLayout(deskW, deskH);
    state.deskTopZ = 12;

    var cards = desk.querySelectorAll('.doc-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var key = card.getAttribute('data-doc-key');
      var pos = layout[key] || { left: 16, top: 16, rot: 0, z: 5 };
      var clamped = clampCardInsideDesk(card, pos.left, pos.top);
      card.classList.add('organizing');
      card.style.left = clamped.left + 'px';
      card.style.top = clamped.top + 'px';
      card.style.zIndex = pos.z;
      card.style.transform = 'rotate(' + pos.rot + 'deg)';
    }
    setToolLog('MESA', 'Documentos reorganizados sobre a mesa de inspeção.');
  }

  function refreshAllDeskSealsForUV() {
    var boxes = $('desk-cards-layer').querySelectorAll('[data-seal-country]');
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var cId = box.getAttribute('data-seal-country') || 'kravovia';
      var forged = box.getAttribute('data-seal-forged') === '1';
      box.innerHTML = DataBridge.renderSealSVG(cId, forged, state.uvActive);
    }
  }

  /* ========================================================================
     11. CENA ISOMÉTRICA, BALANÇA, HOTSPOTS E GAVETA DE COMPARTIMENTOS
     ======================================================================== */
  function renderScaleSign() {
    var enc = state.currentEncounter;
    if (!enc) return;
    var v = enc.vehicle;
    var readingEl = $('scale-reading');
    var diffEl = $('scale-declared-diff');
    if (enc.scaleNeedsCalibration && !state.scaleCalibrated) {
      readingEl.textContent = '⚠️ DESCALIBRADA';
      readingEl.style.cursor = 'pointer';
      readingEl.title = 'Clique para calibrar manualmente a balança rodoviária (Semana 6+)';
      readingEl.onclick = function () {
        state.scaleCalibrated = true;
        getAudio().playClick();
        setToolLog('BALANÇA', 'Balança rodoviária calibrada manualmente! Leitura estabilizada: ' + formatWeight(v.scaleWeight) + '.');
        renderScaleSign();
      };
      diffEl.textContent = 'Clique no visor para calibrar • Tara: ' + formatWeight(v.tareWeight);
    } else {
      readingEl.textContent = formatWeight(v.scaleWeight);
      readingEl.style.cursor = '';
      readingEl.title = '';
      readingEl.onclick = null;
      diffEl.textContent = 'Tara: ' + formatWeight(v.tareWeight) + ' • Cor: ' + v.colorName;
    }
    $('vtag-type').textContent = v.name + ' (' + v.year + ') • ' + v.typeName;
    $('vtag-plate').textContent = v.plate;
    $('vtag-license').textContent = 'EXIGE CNH: ' + v.requiredLicense;
  }

  function renderVehicleStage() {
    var enc = state.currentEncounter;
    if (!enc) return;
    var v = enc.vehicle;
    $('vehicle-svg-wrap').innerHTML = DataBridge.renderVehicleSVG(v, {
      xray: state.xrayActive,
      openedIds: v.compartments.filter(function (c) { return c.inspected; }).map(function (c) { return c.id; }),
      compartments: v.compartments.map(function (c) {
        return Object.assign({}, c.raw, {
          discovered: c.revealed,
          opened: c.inspected,
          locked: c.locked && !c.unlocked
        });
      })
    });
    renderVehicleHotspots();
  }

  function renderVehicleHotspots() {
    var enc = state.currentEncounter;
    var container = $('vehicle-hotspots');
    container.innerHTML = '';
    if (!enc) return;

    enc.vehicle.compartments.forEach(function (comp) {
      if (comp.hidden && !comp.revealed) return;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-btn';
      if (state.selectedCompartmentId === comp.id) btn.classList.add('selected');
      if (comp.inspected) btn.classList.add('inspected');
      if (comp.locked && !comp.unlocked) btn.classList.add('locked');
      if (comp.hidden && comp.revealed) btn.classList.add('hidden-revealed');
      if (state.k9Alerts[comp.id] && state.k9Alerts[comp.id].length) btn.classList.add('k9-alert');
      var fTags = state.forensicHotspotTags[comp.id];
      if (Array.isArray(fTags) && fTags.length) btn.classList.add('forensic-tagged');

      btn.style.left = comp.x + '%';
      btn.style.top = comp.y + '%';

      var ico = comp.hidden ? '⚠️' : (comp.locked && !comp.unlocked ? '🔒' : (comp.inspected ? '✓' : '📦'));
      var k9Mark = (state.k9Alerts[comp.id] && state.k9Alerts[comp.id].length) ? ' 🐕' : '';
      var fMark = (Array.isArray(fTags) && fTags.length) ? (' ' + fTags.join('')) : '';
      var xrayCount = state.xrayActive ? (' [' + comp.items.length + ']') : '';
      btn.textContent = ico + ' ' + comp.name + xrayCount + k9Mark + fMark;

      btn.addEventListener('click', function () {
        selectCompartment(comp.id);
      });
      container.appendChild(btn);
    });
  }

  function renderCompartmentMiniTabs() {
    var enc = state.currentEncounter;
    var wrap = $('compartment-tabs-mini');
    wrap.innerHTML = '';
    if (!enc) return;

    enc.vehicle.compartments.forEach(function (comp) {
      if (comp.hidden && !comp.revealed) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'comp-mini-tab' + (state.selectedCompartmentId === comp.id ? ' active' : '') + (comp.hidden ? ' secret' : '');
      b.textContent = (comp.locked && !comp.unlocked ? '🔒 ' : '') + comp.name;
      b.addEventListener('click', function () { selectCompartment(comp.id); });
      wrap.appendChild(b);
    });
  }

  function selectCompartment(compId) {
    var enc = state.currentEncounter;
    if (!enc) return;
    getAudio().playClick();
    state.selectedCompartmentId = compId;
    var comp = enc.vehicle.compartments.find(function (c) { return c.id === compId; });
    if (comp && (!comp.locked || comp.unlocked)) {
      comp.inspected = true;
    }
    setDrawerOpen(true);
    renderVehicleHotspots();
    renderCompartmentMiniTabs();
    renderCompartmentPanel();

    if (comp && comp.hidden && comp.items.length > 0 && (!comp.locked || comp.unlocked)) {
      onIncriminatingDiscovery(comp);
    }
  }

  function renderCompartmentPanel() {
    var enc = state.currentEncounter;
    var body = $('compartment-body');
    var titleEl = $('compartment-title');

    if (!enc || !state.selectedCompartmentId) {
      titleEl.textContent = 'INSPEÇÃO DE CARGA';
      body.innerHTML = '<div class="empty-compartment-msg">Clique nos compartimentos destacados sobre o veículo — ou use <strong>Raio-X</strong> / <strong>Cão K-9</strong> — para inspecionar a carga.</div>';
      return;
    }

    var comp = enc.vehicle.compartments.find(function (c) { return c.id === state.selectedCompartmentId; });
    if (!comp) return;

    titleEl.textContent = comp.name.toUpperCase() + (comp.hidden ? ' (OCULTO!)' : '');

    if (comp.locked && !comp.unlocked) {
      var peekPreviewHtml = '';
      if (comp.raw && comp.raw.peekedByBoroscope) {
        var previewItems = comp.items.length
          ? comp.items.map(function (pi) {
              return '<li>' + escapeHtml((pi.icon || '📦') + ' ' + pi.name + ' (' + pi.categoryLabel + ' • ' + formatWeight(pi.weight) + ')') + '</li>';
            }).join('')
          : '<li>Compartimento vazio.</li>';
        peekPreviewHtml = '<div style="text-align:left;width:100%;background:#e0f7fa;border:1.5px solid #0284c7;padding:6px 8px;font-size:10px;color:#0c4a6e;">' +
          '<strong>🔬 VISÃO DO ENDOSCÓPIO (Tranca intacta):</strong>' +
          '<ul style="margin:4px 0 0 16px;">' + previewItems + '</ul>' +
        '</div>';
      }
      body.innerHTML = '<div class="locked-box-prompt">' +
        '<p>🔒 <strong>Compartimento Trancado!</strong> Use o Pé-de-Cabra para forçar a fechadura.</p>' +
        peekPreviewHtml +
        '<button type="button" class="btn btn-gold btn-xs" id="btn-inline-crowbar">🪛 Arrombar com Pé-de-Cabra</button>' +
      '</div>';
      var btn = $('btn-inline-crowbar');
      if (btn) btn.addEventListener('click', useCrowbarTool);
      return;
    }

    if (!comp.items.length) {
      body.innerHTML = '<div class="empty-compartment-msg">Nenhum item encontrado em <strong>' + escapeHtml(comp.name) + '</strong>.</div>';
      return;
    }

    body.innerHTML = '';
    comp.items.forEach(function (ci) {
      var isSealed = ci.inSealedCrate && !ci.crateOpened;
      var isPeeked = isSealed && Boolean(state.peekedCrates[ci.uid]);
      var card = document.createElement('div');
      card.className = 'cargo-item-card' +
        (isSealed ? (isPeeked && !ci.declared ? ' undeclared' : ' sealed-crate') : (!ci.declared ? ' undeclared' : '')) +
        (state.flaggedItems[ci.uid] ? ' flagged' : '');

      var displayIcon = (isSealed && !isPeeked) ? '📦' : ci.icon;
      var displayName = isSealed
        ? (isPeeked
            ? ('🔬 ' + ci.name + ' (dentro da caixa “' + ci.disguisedAs + '” — lacre intacto!)')
            : ('Caixa Lacrada — Rótulo: “' + ci.disguisedAs + '”'))
        : (ci.name + (ci.quantity > 1 && ci.name.indexOf('x' + ci.quantity) === -1 ? (' ×' + ci.quantity) : ''));

      var tagsHtml = '';
      var tempNoteHtml = '';
      if (isSealed) {
        tagsHtml += '<span class="item-tag sealed">CAIXA LACRADA</span>';
        if (isPeeked) {
          tagsHtml += '<span class="item-tag boroscope-peek">🔬 ENDOSCÓPIO: CONTEÚDO REVELADO</span>';
          tagsHtml += ci.declared
            ? '<span class="item-tag declared">DECLARADO</span>'
            : '<span class="item-tag undeclared">NÃO DECLARADO</span>';
        }
        if (state.xrayActive) {
          tagsHtml += '<span class="item-tag xray-hint">RAIO-X: ' + escapeHtml(ci.xraySignature) + '</span>';
        }
      } else {
        tagsHtml += ci.declared
          ? '<span class="item-tag declared">DECLARADO</span>'
          : '<span class="item-tag undeclared">NÃO DECLARADO</span>';
        if (comp.hidden) tagsHtml += '<span class="item-tag hidden-item">FUNDO FALSO</span>';
        if (ci.sub === 'arquivo_privado') tagsHtml += '<span class="item-tag undeclared">📁 ARQUIVO PRIVADO</span>';
        if (ci.modularSetId) tagsHtml += '<span class="item-tag xray-hint">🧩 PEÇA MODULAR</span>';
        if (ci.metal) tagsHtml += '<span class="item-tag xray-hint">METÁLICO</span>';
        if (ci.organic) tagsHtml += '<span class="item-tag declared">ORGÂNICO</span>';
        if (state.uvActive && ci.hasUvCipher) {
          tagsHtml += '<span class="item-tag undeclared">🔦 ' + escapeHtml(ci.uvCipherText || 'CIFRA UV DETECTADA!') + '</span>';
        }
        if (state.k9Used && ci.smell && ci.smell !== 'nenhum' && ci.smell !== 'none') {
          tagsHtml += '<span class="item-tag hidden-item">🐕 ODOR: ' + escapeHtml(String(ci.smell).toUpperCase()) + '</span>';
        }
        if (ci.sub === 'arquivo_privado' && ci.desc) {
          tempNoteHtml += '<div class="cargo-temp-note" style="background:#1c1917;color:#fde68a;border-left:3px solid #dc2626;padding:4px 6px;margin-top:4px;">📂 ' + escapeHtml(ci.desc) + '</div>';
        }

        var tBadge = getItemTempBadge(ci, null);
        if (tBadge) {
          var tCls = tBadge.policy === 'timed_allow' ? 'temp-allow' : 'temp-ban';
          tagsHtml += '<span class="item-tag ' + tCls + '" title="' + escapeHtml(tBadge.reason || 'Confira a janela de dias no Jornal / HUD!') + '">' + escapeHtml(tBadge.label) + '</span>';
          if (tBadge.reason) {
            tempNoteHtml = '<div class="cargo-temp-note">📋 ' + escapeHtml(tBadge.reason) + '</div>';
          }
        }
      }

      var metaText = isSealed
        ? (isPeeked
            ? ('Categoria Real: ' + ci.categoryLabel + ' • Peso: ' + formatWeight(ci.weight) + ' • Sem taxa de arrombamento!')
            : ('Peso: ' + formatWeight(ci.weight) + ' • Arrombar caixa legítima gera taxa (-R$15)'))
        : ('Categoria: ' + ci.categoryLabel + ' • Peso: ' + formatWeight(ci.weight));

      card.innerHTML =
        '<div class="cargo-item-left">' +
          '<div class="cargo-item-ico">' + escapeHtml(displayIcon) + '</div>' +
          '<div class="cargo-item-info">' +
            '<div class="cargo-item-name">' + escapeHtml(displayName) + '</div>' +
            '<div class="cargo-item-meta">' + escapeHtml(metaText) + '</div>' +
            '<div class="cargo-item-meta">' + tagsHtml + '</div>' +
            tempNoteHtml +
          '</div>' +
        '</div>' +
        '<div class="cargo-item-actions"></div>';

      var actBox = card.querySelector('.cargo-item-actions');
      if (isSealed) {
        var openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'btn btn-xs btn-gold';
        openBtn.textContent = '🪛 Arrombar';
        openBtn.addEventListener('click', function () { openSealedCrate(ci, comp); });
        actBox.appendChild(openBtn);
      } else {
        var flagBtn = document.createElement('button');
        flagBtn.type = 'button';
        flagBtn.className = 'btn btn-xs ' + (state.flaggedItems[ci.uid] ? 'btn-danger' : 'btn-dark');
        flagBtn.textContent = state.flaggedItems[ci.uid] ? '🚩 Marcado' : '🚩 Suspeito';
        flagBtn.addEventListener('click', function () {
          getAudio().playClick();
          state.flaggedItems[ci.uid] = !state.flaggedItems[ci.uid];
          renderCompartmentPanel();
        });
        actBox.appendChild(flagBtn);
      }

      body.appendChild(card);
    });
  }

  function openSealedCrate(ci, comp) {
    // Semana 20+: Caixa armadilhada explode se arrombada antes de passar Raio-X!
    if (ci.boobyTrapped && !state.xrayActive) {
      getAudio().playAlarm();
      state.credits -= 45;
      updateHUD();
      setToolLog('💥 CAIXA ARMADILHADA (SEM. 20+)', 'Você forçou uma caixa armadilhada sem sondar com Raio-X antes! Multa tática de -R$ 45!', 'danger');
    }
    getAudio().playCrowbar();
    ci.crateOpened = true;
    var isCleanCrate = ci.declared && !ci.contraband;
    if (isCleanCrate) {
      state.openedCleanCrates += 1;
      setToolLog('PÉ-DE-CABRA', 'Caixa aberta em ' + comp.name + ': ' + ci.name + ' (legítima — indenização -R$15).', 'alert');
      speakCitizenReaction('tool_crowbar', { tense: false });
    } else {
      setToolLog('PÉ-DE-CABRA', 'CAIXA FRAUDADA! Conteúdo real em ' + comp.name + ': ' + ci.name + ' (' + ci.categoryLabel + ')!', 'danger');
      onIncriminatingDiscovery(comp);
    }
    renderCompartmentPanel();
  }

  function onIncriminatingDiscovery() {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;
    enc.driver.mood = 'nervous';
    updateDriverMoodUI();
    if (enc.bribe.available && !state.bribeResolved && !enc.bribe.shown) {
      enc.bribe.shown = true;
      renderBribeCard();
    }
    if (!speakCitizenReaction('incriminating', { tense: true })) {
      setDriverDialogue('“Espere, inspetor! Podemos resolver isso discretamente sem preencher relatório...”');
    }
  }

  /* ========================================================================
     12. MOTORISTA, BALÃO DE FALA, INTERROGATÓRIO E SUBORNO
     ======================================================================== */
  function renderDriverPanel() {
    var d = state.currentEncounter.driver;
    $('driver-header-name').textContent = d.name.toUpperCase();
    $('driver-portrait').innerHTML = DataBridge.renderPortraitSVG(d.portraitSeed, {
      gender: d.gender,
      nervous: d.mood === 'nervous',
      uniform: d.isOfficial
    });
    $('driver-meta-line').textContent = d.nationality + ' • ' + d.occupation;
    setDriverDialogue(d.dialogue.greeting);
    updateDriverMoodUI();
    renderBribeCard();
  }

  function updateDriverMoodUI() {
    var d = state.currentEncounter.driver;
    var el = $('driver-mood-tag');
    if (d.mood === 'hostile') {
      el.textContent = 'HOSTIL';
      el.className = 'driver-mood-tag hostile';
    } else if (d.mood === 'nervous') {
      el.textContent = 'NERVOSO';
      el.className = 'driver-mood-tag nervous';
    } else {
      el.textContent = (d.demeanor || 'CALMO').toUpperCase();
      el.className = 'driver-mood-tag';
    }
  }

  function setDriverDialogue(text) {
    $('driver-dialogue').textContent = text;
  }

  function speakCitizenReaction(situationKey, opts) {
    var enc = state.currentEncounter;
    if (!enc || !window.FRONTIER_DIALOGUES || typeof window.FRONTIER_DIALOGUES.compose !== 'function') return false;
    var isTense = enc.driver.mood === 'nervous' || enc.driver.mood === 'hostile' || enc.expectedAction !== 'approve';
    var line = window.FRONTIER_DIALOGUES.compose(situationKey, enc.raw || enc, Object.assign({ tense: isTense }, opts || {}));
    if (line) {
      setDriverDialogue(line);
      return true;
    }
    return false;
  }

  function renderBribeCard() {
    var enc = state.currentEncounter;
    var card = $('bribe-card');
    if (enc && enc.bribe.available && enc.bribe.shown && !state.bribeResolved) {
      card.classList.remove('hidden');
      $('bribe-text').textContent = enc.bribe.text;
      $('btn-accept-bribe').textContent = 'Aceitar R$ ' + enc.bribe.amount;
    } else {
      card.classList.add('hidden');
    }
  }

  function interrogateDriver(question) {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;
    getAudio().playClick();
    var dlg = enc.driver.dialogue;
    enc._askedQuestions = enc._askedQuestions || {};
    var alreadyAsked = Boolean(enc._askedQuestions[question]);
    enc._askedQuestions[question] = true;

    if (question === 'destination') {
      if (alreadyAsked && speakCitizenReaction(enc.driver.isWanted ? 'destino_wanted' : 'destino_normal')) {
        // nova resposta combinatória gerada
      } else {
        setDriverDialogue(dlg.destination);
      }
    } else if (question === 'cargo') {
      if (alreadyAsked && speakCitizenReaction(enc.expectedAction === 'confiscate' ? 'carga_hidden' : (enc.expectedAction === 'deny' ? 'carga_decree' : 'carga_clean'))) {
        // nova resposta combinatória gerada
      } else {
        setDriverDialogue(dlg.cargo);
      }
    } else if (question === 'documents') {
      if (alreadyAsked && speakCitizenReaction(enc.expectedAction === 'confiscate' ? 'documento_forged' : (enc.expectedAction === 'deny' ? 'documento_expired_or_mismatch' : 'documento_clean'))) {
        // nova resposta combinatória gerada
      } else {
        setDriverDialogue(dlg.documents);
      }
    } else if (question === 'pressure') {
      if (alreadyAsked && speakCitizenReaction(enc.expectedAction === 'approve' ? 'pressionar_clean' : (enc.expectedAction === 'deny' ? 'pressionar_deny' : 'pressionar_criminal'), { tense: enc.expectedAction !== 'approve' })) {
        // nova resposta combinatória gerada
      } else {
        setDriverDialogue(dlg.pressure);
      }
      if (enc.violations.length > 0 || enc.driver.isWanted) {
        enc.driver.mood = 'nervous';
        updateDriverMoodUI();
        if (enc.bribe.available && !state.bribeResolved && !enc.bribe.shown) {
          enc.bribe.shown = true;
          renderBribeCard();
        } else if (enc.willFlee && enc.fleeTrigger === 'pressure' && !state.fleeTriggeredOnce) {
          triggerFleeAttempt('Sob pressão, o suspeito engatou a marcha para furar a cancela!');
        }
      }
    }
  }

  function acceptBribe() {
    var enc = state.currentEncounter;
    if (!enc || state.bribeResolved || state.decisionLocked) return;
    getAudio().playCoin();
    state.bribeResolved = true;
    state.bribeAccepted = true;
    var facB = (window.FRONTIER_FACTION_PERKS && typeof window.FRONTIER_FACTION_PERKS.computeActiveBonuses === 'function')
      ? window.FRONTIER_FACTION_PERKS.computeActiveBonuses(state.factionRep)
      : null;
    var bribeMult = facB && facB.bribeBonusPct > 0 ? (1 + facB.bribeBonusPct / 100) : 1;
    var finalBribeAmt = Math.round(enc.bribe.amount * bribeMult);
    state.credits += finalBribeAmt;
    state.loyalty = Math.max(0, state.loyalty - Math.max(2, 8 - (facB ? (facB.loyaltyShield || 0) : 0)));
    state.dayStats.bribesTaken += 1;
    state.dayStats.bribesAmount += finalBribeAmt;
    state.stats.totalBribesTaken += 1;

    renderBribeCard();
    updateHUD();
    setDriverDialogue(enc.bribe.acceptResponse);
    setToolLog('SUBORNO', 'Recebeu R$ ' + enc.bribe.amount + ' por fora (-8% Lealdade). Risco de auditoria no fim do turno!', 'alert');
  }

  function rejectBribe() {
    var enc = state.currentEncounter;
    if (!enc || state.bribeResolved || state.decisionLocked) return;
    getAudio().playClick();
    state.bribeResolved = true;
    state.bribeDenounced = true;
    state.loyalty = Math.min(100, state.loyalty + 6);
    enc.driver.mood = 'hostile';
    updateDriverMoodUI();
    renderBribeCard();
    updateHUD();
    setDriverDialogue(enc.bribe.refuseResponse);
    setToolLog('DENÚNCIA', 'Suborno recusado e denunciado! Aplique CONFISCAR & PRENDER.', 'danger');

    if (enc.willFlee && !state.fleeTriggeredOnce && Math.random() < 0.6) {
      triggerFleeAttempt('O suspeito acelerou para fugir após ter o suborno denunciado!');
    }
  }

  /* ========================================================================
     13. FERRAMENTAS TÁTICAS (UV, RAIO-X, CÃO K-9, PÉ-DE-CABRA, ESTRUTURA, ALARME)
     ======================================================================== */
  function toggleUVTool() {
    if (!state.currentEncounter || state.decisionLocked) return;
    if (state.pgMutators && state.pgMutators.no_uv) {
      setToolLog('MUTADOR ATIVO', '🚫 Mutador "Sem Luz UV" ativo nesta run competitiva!', 'alert');
      return;
    }
    state.uvActive = !state.uvActive;
    getAudio().playUV();
    $('documents-desk').classList.toggle('uv-on', state.uvActive);
    $('uv-overlay').classList.toggle('hidden', !state.uvActive);
    $('tool-uv').classList.toggle('active', state.uvActive);
    // Atualiza apenas os selos SVG preservando exatamente onde o jogador arrastou os papéis!
    refreshAllDeskSealsForUV();
    renderCompartmentPanel();
    setToolLog('LUZ UV', state.uvActive
      ? 'Lanterna UV ligada sobre toda a mesa! Arraste os papéis para auditar todos os selos (Passaporte, CNH, CRLV, Manifesto, Permissão).'
      : 'Lanterna UV desligada.');
    if (state.uvActive) speakCitizenReaction('tool_uv');
  }

  function toggleXrayTool() {
    if (!state.currentEncounter || state.decisionLocked) return;
    state.xrayActive = !state.xrayActive;
    getAudio().playXray();
    $('vehicle-stage').classList.toggle('xray-active', state.xrayActive);
    $('vehicle-xray-badge').classList.toggle('hidden', !state.xrayActive);
    $('tool-xray').classList.toggle('active-xray', state.xrayActive);

    var revealedNames = [];
    var signatures = [];
    if (state.xrayActive) {
      state.currentEncounter.vehicle.compartments.forEach(function (comp) {
        if (comp.hidden && !comp.revealed) {
          comp.revealed = true;
          revealedNames.push(comp.name);
        }
        comp.items.forEach(function (ci) {
          signatures.push(comp.name + ': ' + ci.xraySignature);
        });
      });
    }

    renderVehicleStage();
    renderCompartmentMiniTabs();
    if (state.xrayActive) {
      speakCitizenReaction('tool_xray');
      if (state.currentEncounter && state.currentEncounter.reactiveFleeOnInspect && !state.fleeTriggeredOnce) {
        triggerFleeAttempt('Ao ver o Raio-X ligado, o criminoso de elite pisou fundo contra a cancela!');
      }
    }
    renderCompartmentPanel();

    if (state.xrayActive) {
      if (revealedNames.length) {
        setToolLog('RAIO-X', 'ALERTA! Fundo falso revelado na estrutura: ' + revealedNames.join(', ') + '! Clique no compartimento sobre o veículo.', 'danger');
      } else {
        setToolLog('RAIO-X', 'Scanner ativo. Leituras: ' + (signatures.slice(0, 4).join(' | ') || 'Sem anomalias estruturais.'), 'alert');
      }
    } else {
      setToolLog('RAIO-X', 'Scanner Raio-X desligado.');
    }
  }

  function useDogTool() {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;
    state.k9Used = true;
    state.k9Alerts = {};

    var suspiciousOdors = ['polvora', 'quimico', 'animal', 'alcool', 'droga', 'tabaco', 'fumo', 'combustivel'];
    var findings = [];
    var revealedHidden = [];

    enc.vehicle.compartments.forEach(function (comp) {
      var odors = [];
      comp.items.forEach(function (ci) {
        var sm = String(ci.smell || '').toLowerCase();
        if (sm && sm !== 'nenhum' && sm !== 'none') {
          if (suspiciousOdors.indexOf(sm) >= 0 || comp.hidden || ci.contraband) {
            if (odors.indexOf(sm) === -1) odors.push(sm);
          }
        }
      });
      if (odors.length) {
        state.k9Alerts[comp.id] = odors;
        findings.push(comp.name + ' (' + odors.join(', ').toUpperCase() + ')');
        if (comp.hidden && !comp.revealed) {
          comp.revealed = true;
          revealedHidden.push(comp.name);
        }
      }
    });

    getAudio().playDog(findings.length > 0);
    renderVehicleStage();
    renderCompartmentMiniTabs();
    renderCompartmentPanel();

    if (findings.length) {
      var extra = revealedHidden.length ? (' O cão arranhou e revelou: ' + revealedHidden.join(', ') + '!') : '';
      setToolLog('CÃO K-9', 'K-9 latiu forte! Odor detectado em: ' + findings.join(' • ') + '.' + extra, 'danger');
    } else {
      setToolLog('CÃO K-9', 'O cão farejou todo o veículo e não detectou pólvora, químicos, animais ocultos ou contrabando aromático.');
    }
    speakCitizenReaction('tool_k9', { tense: findings.length > 0 });
  }

  function useCrowbarTool() {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;

    var sel = enc.vehicle.compartments.find(function (c) { return c.id === state.selectedCompartmentId; });
    if (sel && sel.locked && !sel.unlocked) {
      getAudio().playCrowbar();
      sel.unlocked = true;
      sel.inspected = true;
      setDrawerOpen(true);
      setToolLog('PÉ-DE-CABRA', 'Tranca de ' + sel.name + ' arrombada!', 'alert');
      renderVehicleStage();
      renderCompartmentMiniTabs();
      renderCompartmentPanel();
      if (sel.hidden && sel.items.length > 0) onIncriminatingDiscovery(sel);
      return;
    }

    if (sel) {
      var sealed = sel.items.find(function (ci) { return ci.inSealedCrate && !ci.crateOpened; });
      if (sealed) {
        setDrawerOpen(true);
        openSealedCrate(sealed, sel);
        return;
      }
    }

    var anyLocked = enc.vehicle.compartments.find(function (c) { return (!c.hidden || c.revealed) && c.locked && !c.unlocked; });
    if (anyLocked) {
      state.selectedCompartmentId = anyLocked.id;
      getAudio().playCrowbar();
      anyLocked.unlocked = true;
      anyLocked.inspected = true;
      setDrawerOpen(true);
      setToolLog('PÉ-DE-CABRA', 'Você arrombou ' + anyLocked.name + '!', 'alert');
      renderVehicleStage();
      renderCompartmentMiniTabs();
      renderCompartmentPanel();
      if (anyLocked.hidden && anyLocked.items.length > 0) onIncriminatingDiscovery(anyLocked);
      return;
    }

    for (var i = 0; i < enc.vehicle.compartments.length; i++) {
      var c = enc.vehicle.compartments[i];
      if (c.hidden && !c.revealed) continue;
      var sc = c.items.find(function (ci) { return ci.inSealedCrate && !ci.crateOpened; });
      if (sc) {
        state.selectedCompartmentId = c.id;
        setDrawerOpen(true);
        openSealedCrate(sc, c);
        return;
      }
    }

    getAudio().playClick();
    setToolLog('PÉ-DE-CABRA', 'Nenhum compartimento trancado ou caixa lacrada visível no momento.');
  }

  function searchHiddenCompartmentsManually() {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;
    getAudio().playCrowbar();
    var found = [];
    enc.vehicle.compartments.forEach(function (c) {
      if (c.hidden && !c.revealed) {
        c.revealed = true;
        found.push(c.name);
      }
    });
    renderVehicleStage();
    renderCompartmentMiniTabs();
    if (found.length) {
      setToolLog('REVISTA FÍSICA', 'Som oco na lataria! Compartimento oculto encontrado: ' + found.join(', ') + '!', 'danger');
      speakCitizenReaction('incriminating', { tense: true });
      var hiddenComp = enc.vehicle.compartments.find(function (c) { return c.hidden; });
      if (hiddenComp) selectCompartment(hiddenComp.id);
    } else {
      setToolLog('REVISTA FÍSICA', 'Lataria e chassi batidos manualmente. Nenhum fundo falso adicional encontrado.');
    }
  }

  function toggleCargoDrawer() {
    var enc = state.currentEncounter;
    if (!enc) return;
    getAudio().playClick();
    if (state.drawerOpen) {
      setDrawerOpen(false);
    } else {
      if (!state.selectedCompartmentId) {
        var firstVis = enc.vehicle.compartments.find(function (c) { return !c.hidden || c.revealed; });
        if (firstVis) {
          selectCompartment(firstVis.id);
          return;
        }
      }
      setDrawerOpen(true);
      renderCompartmentMiniTabs();
      renderCompartmentPanel();
    }
  }

  /* ========================================================================
     13B. MALETA FORENSE AVANÇADA (+40 FERRAMENTAS, ENERGIA & PISTAS DE CAMPO)
     ======================================================================== */
  function updateForensicCluesVisibility() {
    var strip = $('forensic-clues-strip');
    if (!strip) return;
    var enc = state.currentEncounter;
    var clues = (enc && Array.isArray(enc.forensicClues)) ? enc.forensicClues : [];
    var shouldShow = clues.length > 0 && !state.drawerOpen && !state.forensicsDrawerOpen;
    strip.classList.toggle('hidden', !shouldShow);
  }

  function renderForensicCluesStrip() {
    var listEl = $('forensic-clues-list');
    var enc = state.currentEncounter;
    var clues = (enc && Array.isArray(enc.forensicClues)) ? enc.forensicClues : [];
    var wk = (state.dayData && state.dayData.weekNumber) || Math.ceil((state.day || 1) / 7);
    if (wk >= 30) {
      clues = [];
    } else if (wk >= 26 && clues.length > 1) {
      clues = clues.slice(0, 1);
    }
    if (listEl) {
      if (wk >= 30) {
        listEl.innerHTML = '<span class="clue-chip">🕶️ PROTOCOLO ÔMEGA (SEM. 30+): Pistas gratuitas suspensas — deduza pela fala, papéis e cena!</span>';
      } else {
        listEl.innerHTML = clues.map(function (c) {
          var txt = (typeof c === 'string') ? c : ((c && (c.text || c.clueText || c.label)) || '');
          if (!txt) return '';
          var hintTitle = (c && typeof c === 'object' && c.hint) ? (' title="' + escapeHtml(c.hint) + '"') : '';
          return '<span class="clue-chip"' + hintTitle + '>👁️ “' + escapeHtml(txt) + '”</span>';
        }).join('');
      }
    }
    updateForensicCluesVisibility();
  }

  function renderForensicAlertBanner() {
    var banner = $('forensic-alert-banner');
    var countEl = $('forensic-alert-count');
    if (!banner) return;
    if (state.forensicCriticalCount > 0) {
      if (countEl) countEl.textContent = String(state.forensicCriticalCount);
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  function updateForensicsButtonUI() {
    var allTools = DataBridge.getForensicTools();
    var total = allTools.length || 40;
    var unlockedIds = (state.dayData && Array.isArray(state.dayData.unlockedToolIds)) ? state.dayData.unlockedToolIds : [];
    var unlockedCount = Math.min(total, unlockedIds.length);

    var lbl = $('btn-forensics-label');
    if (lbl) lbl.textContent = 'Forense (' + unlockedCount + '/' + total + ')';

    var btn = $('btn-tool-forensics');
    if (btn) {
      btn.classList.toggle('active-forensics', Boolean(state.forensicsDrawerOpen));
      btn.classList.toggle('has-alert', state.forensicCriticalCount > 0);
    }

    var badge = $('forensics-alert-badge');
    if (badge) {
      if (state.forensicCriticalCount > 0) {
        badge.textContent = '🚨 ' + state.forensicCriticalCount;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
  }

  function setForensicsDrawerOpen(open) {
    state.forensicsDrawerOpen = Boolean(open);
    if (state.forensicsDrawerOpen && state.drawerOpen) {
      setDrawerOpen(false);
    }
    var drawer = $('forensics-drawer');
    if (drawer) drawer.classList.toggle('collapsed', !state.forensicsDrawerOpen);
    updateForensicsButtonUI();
    updateForensicCluesVisibility();
    if (state.forensicsDrawerOpen) {
      renderForensicsDrawer();
    }
  }

  function toggleForensicsDrawer() {
    if (!state.currentEncounter) return;
    getAudio().playClick();
    setForensicsDrawerOpen(!state.forensicsDrawerOpen);
  }

  function renderForensicsDrawer() {
    var d = state.dayData || { weekNumber: 1, energyBudget: 6, unlockedToolIds: [] };
    var allTools = DataBridge.getForensicTools();
    var unlockedSet = {};
    (d.unlockedToolIds || []).forEach(function (id) { unlockedSet[id] = true; });
    var unlockedCount = allTools.filter(function (t) { return unlockedSet[t.id]; }).length;

    var subEl = $('forensics-drawer-sub');
    if (subEl) {
      subEl.textContent = 'SEMANA ' + (d.weekNumber || 1) + ' • ' + unlockedCount + '/' + (allTools.length || 40) + ' LIBERADAS';
    }

    var eBadge = $('forensics-energy-badge');
    if (eBadge) {
      var ePct = state.energyMax ? (state.energyLeft / state.energyMax) : 0;
      eBadge.textContent = '⚡ ' + state.energyLeft + '/' + state.energyMax;
      eBadge.className = 'forensics-energy-badge' + (state.energyLeft <= 0 ? ' empty' : (ePct <= 0.35 ? ' low' : ''));
    }

    // Abas por Disciplina
    var tabsWrap = $('forensics-discipline-tabs');
    if (tabsWrap) {
      var disciplines = DataBridge.getToolDisciplines();
      tabsWrap.innerHTML = '';

      var allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'fdisc-tab' + (state.forensicDisciplineFilter === 'all' ? ' active' : '');
      allBtn.textContent = 'Todas (' + allTools.length + ')';
      allBtn.addEventListener('click', function () {
        getAudio().playClick();
        state.forensicDisciplineFilter = 'all';
        renderForensicsDrawer();
      });
      tabsWrap.appendChild(allBtn);

      disciplines.forEach(function (disc) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fdisc-tab' + (state.forensicDisciplineFilter === disc.id ? ' active' : '');
        b.title = disc.name + ' (Semana ' + (disc.weekUnlock || 2) + '+)';
        b.textContent = DISCIPLINE_SHORT_LABELS[disc.id] || ((disc.icon || '🔬') + ' ' + disc.name.slice(0, 6));
        b.addEventListener('click', function () {
          getAudio().playClick();
          state.forensicDisciplineFilter = disc.id;
          renderForensicsDrawer();
        });
        tabsWrap.appendChild(b);
      });
    }

    // Grade de Ferramentas
    var gridEl = $('forensics-tools-grid');
    if (gridEl) {
      var q = (state.forensicSearchQuery || '').trim().toLowerCase();
      var filtered = allTools.filter(function (t) {
        if (state.forensicDisciplineFilter !== 'all' && t.discipline !== state.forensicDisciplineFilter) return false;
        if (q) {
          var hay = ((t.name || '') + ' ' + (t.shortName || '') + ' ' + (t.target || '') + ' ' + (t.clueHint || '') + ' ' + (t.description || '') + ' ' + (t.anomalyTitle || '')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      gridEl.innerHTML = '';
      if (!filtered.length) {
        gridEl.innerHTML = '<div class="forensic-log-empty" style="grid-column:1/-1;color:#4a4337;">' +
          (allTools.length ? 'Nenhuma ferramenta encontrada com este filtro.' : 'Carregando banco de ferramentas forenses...') +
        '</div>';
      } else {
        var frag = document.createDocumentFragment();
        filtered.forEach(function (t) {
          var isUnlocked = Boolean(unlockedSet[t.id]);
          var usedRes = state.forensicUsed[t.id] || null;
          var alreadyOpened = Boolean(state.forensicOpened && state.forensicOpened[t.id]);
          var cost = Number(t.energyCost) || 1;
          var effectiveCost = alreadyOpened ? 0 : cost;
          var hasEnergy = state.energyLeft >= effectiveCost;
          var disc = DataBridge.getDisciplineById(t.discipline);

          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ftool-btn';
          btn.style.setProperty('--disc-color', disc.color || '#475569');

          var statusTxt = alreadyOpened ? 'Em exame (⚡0)' : 'Iniciar Exame';
          if (!isUnlocked) {
            btn.classList.add('locked');
            btn.disabled = true;
            statusTxt = '🔒 Sem. ' + (t.weekUnlock || 2);
          } else if (usedRes) {
            btn.classList.add('used');
            if (usedRes.alertLevel === 'critical') {
              btn.classList.add('used-critical');
              statusTxt = '🚨 FRAUDE (rever)';
            } else if (usedRes.alertLevel === 'hint') {
              btn.classList.add('used-hint');
              statusTxt = '⚠️ PISTA (rever)';
            } else {
              btn.classList.add('used-clear');
              statusTxt = '✓ Conforme (rever)';
            }
          } else if (!hasEnergy) {
            btn.classList.add('no-energy');
            statusTxt = '⚡ Insuf.';
          }

          btn.title = t.name + ' (⚡' + effectiveCost + ' • Sem. ' + (t.weekUnlock || 2) + ')\n' +
            (t.description || '') + (t.clueHint ? ('\nPista: ' + t.clueHint) : '');

          btn.innerHTML =
            '<div class="ftool-top">' +
              '<span class="ftool-ico">' + escapeHtml(t.icon || '🔬') + '</span>' +
              '<span class="ftool-cost">' + (isUnlocked ? ('⚡' + effectiveCost) : ('🔒S' + (t.weekUnlock || 2))) + '</span>' +
            '</div>' +
            '<div class="ftool-name">' + escapeHtml(t.shortName || t.name) + '</div>' +
            '<div class="ftool-status">' + escapeHtml(statusTxt) + '</div>';

          if (isUnlocked) {
            btn.addEventListener('click', function () {
              runForensicToolById(t.id);
            });
          }
          frag.appendChild(btn);
        });
        gridEl.appendChild(frag);
      }
    }

    // Monitor de Leituras Forenses
    var logEl = $('forensic-log');
    var logCountEl = $('forensic-log-count');
    if (logCountEl) {
      logCountEl.textContent = state.forensicLog.length + (state.forensicLog.length === 1 ? ' leitura' : ' leituras');
    }
    if (logEl) {
      if (!state.forensicLog.length) {
        logEl.innerHTML = '<div class="forensic-log-empty">Observe as <strong>pistas de campo</strong> e selecione um instrumento à esquerda para realizar uma perícia neste veículo.</div>';
      } else {
        logEl.innerHTML = state.forensicLog.map(function (entry) {
          var lvl = entry.alertLevel === 'critical' ? 'critical' : (entry.alertLevel === 'hint' ? 'hint' : 'clear');
          var sevAction = entry.severity ? normalizeAction(entry.severity) : null;
          var sevSuffix = (lvl === 'critical' && sevAction) ? (' • ' + (sevAction === 'confiscate' ? 'CONFISCAR' : 'REJEITAR')) : '';
          var badgeTxt = lvl === 'critical' ? ('🚨 INFRAÇÃO' + sevSuffix) : (lvl === 'hint' ? '⚠️ PISTA' : '✓ LIMPO');
          var detailLine = entry.detail || entry.extraVisualNote || '';
          var extraLine = (entry.detail && entry.extraVisualNote) ? (' • ' + entry.extraVisualNote) : '';
          return '<div class="flog-entry level-' + lvl + '">' +
            '<div class="flog-top">' +
              '<span class="flog-tool">' + escapeHtml((entry.icon || '🔬') + ' ' + (entry.toolName || entry.toolId)) + '</span>' +
              '<span class="flog-badge ' + lvl + '">' + badgeTxt + '</span>' +
            '</div>' +
            '<div class="flog-reading">' + escapeHtml(entry.reading || 'Sem leitura.') + '</div>' +
            (detailLine ? ('<div class="flog-detail">' + escapeHtml(detailLine + extraLine) + '</div>') : '') +
          '</div>';
        }).join('');
      }
    }
  }

  function addForensicHotspotTag(compId, tagIcon) {
    if (!state.forensicHotspotTags[compId]) state.forensicHotspotTags[compId] = [];
    if (state.forensicHotspotTags[compId].indexOf(tagIcon) === -1) {
      state.forensicHotspotTags[compId].push(tagIcon);
    }
  }

  function applySpecialForensicVisualEffects(toolId, res, enc) {
    if (!enc || !enc.vehicle || !Array.isArray(enc.vehicle.compartments)) return '';
    var notes = [];
    var changedStage = false;

    if (toolId === 'boroscope') {
      var revealedComps = [];
      var peekedNames = [];
      enc.vehicle.compartments.forEach(function (comp) {
        if ((comp.hidden && !comp.revealed) && (res.found || (comp.raw && comp.raw.discovered))) {
          comp.revealed = true;
          revealedComps.push(comp.name);
          addForensicHotspotTag(comp.id, '🔬');
          changedStage = true;
        }
        if (comp.locked && !comp.unlocked && comp.raw && comp.raw.peekedByBoroscope) {
          addForensicHotspotTag(comp.id, '🔬');
          changedStage = true;
        }
        comp.items.forEach(function (ci) {
          if (ci.inSealedCrate && !ci.crateOpened && (!state.peekedCrates[ci.uid] || (ci.raw && ci.raw.peekedByBoroscope))) {
            state.peekedCrates[ci.uid] = true;
            peekedNames.push(ci.name + ' (' + comp.name + ')');
            addForensicHotspotTag(comp.id, '🔬');
            changedStage = true;
          }
        });
      });
      if (revealedComps.length) notes.push('Fundo falso revelado: ' + revealedComps.join(', '));
      if (peekedNames.length) notes.push('Caixa(s) lacrada(s) espiada(s) sem quebrar lacre: ' + peekedNames.join(', '));
    } else if (toolId === 'thermal_cam') {
      var thermalHits = [];
      enc.vehicle.compartments.forEach(function (comp) {
        var discoveredByGen = Boolean(comp.raw && comp.raw.discovered);
        var hasThermalSig = comp.hidden || comp.items.some(function (ci) { return ci.organic || ci.category === 'animais'; });
        if (comp.hidden && !comp.revealed && (discoveredByGen || res.found || comp.items.some(function (ci) { return ci.category === 'animais' || ci.smell === 'animal'; }))) {
          comp.revealed = true;
          thermalHits.push(comp.name + ' (OCULTO!)');
          addForensicHotspotTag(comp.id, '🔥');
          changedStage = true;
        } else if (hasThermalSig && (res.found || discoveredByGen)) {
          addForensicHotspotTag(comp.id, '🔥');
          thermalHits.push(comp.name);
          changedStage = true;
        }
      });
      if (thermalHits.length) notes.push('Assinatura térmica marcada no veículo: ' + thermalHits.join(', '));
    } else if (toolId === 'rf_scanner') {
      var rfHits = [];
      enc.vehicle.compartments.forEach(function (comp) {
        var discoveredByGen = Boolean(comp.raw && comp.raw.discovered);
        var hasRfSig = comp.items.some(function (ci) { return ci.metal || ci.category === 'eletronicos'; });
        if (comp.hidden && !comp.revealed && (discoveredByGen || res.found || comp.items.some(function (ci) { return ci.category === 'eletronicos'; }))) {
          comp.revealed = true;
          rfHits.push(comp.name + ' (SINAL OCULTO!)');
          addForensicHotspotTag(comp.id, '📡');
          changedStage = true;
        } else if (hasRfSig && (res.found || discoveredByGen)) {
          addForensicHotspotTag(comp.id, '📡');
          rfHits.push(comp.name);
          changedStage = true;
        }
      });
      if (rfHits.length) notes.push('Emissão RF localizada em: ' + rfHits.join(', '));
    } else {
      // Sincroniza descobertas de fundo falso que qualquer outra ferramenta possa marcar em comp.raw.discovered
      enc.vehicle.compartments.forEach(function (comp) {
        if (comp.hidden && !comp.revealed && comp.raw && comp.raw.discovered) {
          comp.revealed = true;
          addForensicHotspotTag(comp.id, '🔬');
          changedStage = true;
        }
      });
    }

    if (changedStage) {
      renderVehicleStage();
      renderCompartmentMiniTabs();
      renderCompartmentPanel();
    }
    return notes.join(' • ');
  }

  function getForensicMiniGame(toolId) {
    var ga = window.FRONTIER_FORENSIC_GAMES_A || {};
    var gb = window.FRONTIER_FORENSIC_GAMES_B || {};
    return ga[toolId] || gb[toolId] || null;
  }

  function closeForensicBench() {
    if (state.forensicBenchSession && typeof state.forensicBenchSession.cleanup === 'function') {
      try { state.forensicBenchSession.cleanup(); } catch (e) {}
    }
    state.forensicBenchSession = null;
    if ($('fbench-stage')) $('fbench-stage').innerHTML = '';
    if ($('modal-forensic-bench')) $('modal-forensic-bench').classList.add('hidden');
  }

  function handleForensicSpecialReveal(revealType, toolId, groundTruth, enc) {
    if (!enc || !enc.vehicle || !Array.isArray(enc.vehicle.compartments)) return;
    var note = '';
    if (revealType === 'boroscope_peek') {
      note = applySpecialForensicVisualEffects('boroscope', groundTruth || { found: true }, enc);
    } else if (revealType === 'thermal_reveal') {
      note = applySpecialForensicVisualEffects('thermal_cam', groundTruth || { found: true }, enc);
    } else if (revealType === 'rf_reveal') {
      note = applySpecialForensicVisualEffects('rf_scanner', groundTruth || { found: true }, enc);
    } else if (revealType === 'reveal_hidden') {
      var changed = false;
      enc.vehicle.compartments.forEach(function (comp) {
        if (comp.hidden && !comp.revealed) {
          comp.revealed = true;
          addForensicHotspotTag(comp.id, '🔬');
          changed = true;
        }
      });
      if (changed) {
        renderVehicleStage();
        renderCompartmentMiniTabs();
        renderCompartmentPanel();
        note = 'Cavidade blindada/oculta revelada no veículo!';
      }
    }
    if (note && state.forensicBenchSession) {
      state.forensicBenchSession.specialNote = note;
    }
  }

  function submitForensicBenchVerdict(verdict) {
    var sess = state.forensicBenchSession;
    var enc = state.currentEncounter;
    if (!sess || !enc || sess.progress < 100) return;

    var tool = sess.tool;
    var gt = sess.groundTruth || {};
    var isFraud = verdict === 'fraud';

    var entry = {
      toolId: tool.id,
      toolName: tool.name,
      icon: tool.icon || '🔬',
      playerVerdict: isFraud ? 'fraud' : 'clean',
      found: isFraud,
      alertLevel: isFraud ? 'critical' : 'clear',
      reading: isFraud
        ? ('SEU LAUDO: 🚨 IRREGULARIDADE APONTADA (' + (tool.anomalyTitle || 'Fora do padrão oficial') + ')')
        : 'SEU LAUDO: ✓ CONFORME AO PADRÃO ESTATAL KRV-85',
      detail: sess.lastMsg ? ('Exame concluído: ' + sess.lastMsg) : '',
      anomalyCode: gt.anomalyCode || tool.anomalyCode || '',
      severity: isFraud ? (gt.severity || tool.anomalySeverity || 'confiscate') : null,
      extraVisualNote: sess.specialNote || ''
    };

    state.forensicUsed[tool.id] = entry;
    state.forensicLog = state.forensicLog.filter(function (item) { return item.toolId !== tool.id; });
    state.forensicLog.unshift(entry);
    state.forensicCriticalCount = Object.keys(state.forensicUsed).filter(function (k) {
      return state.forensicUsed[k] && state.forensicUsed[k].alertLevel === 'critical';
    }).length;

    getAudio().playStamp(isFraud ? 'deny' : 'approve');
    if (isFraud) {
      setToolLog('LAUDO FORENSE 🚨', tool.name + ': Irregularidade registrada pelo inspetor!', 'danger');
      if (gt.found || gt.alertLevel === 'critical') {
        onIncriminatingDiscovery();
      }
    } else {
      setToolLog('LAUDO FORENSE ✓', tool.name + ': Conformidade atestada pelo inspetor.');
    }

    closeForensicBench();
    updateHUD();
    updateForensicsButtonUI();
    renderForensicAlertBanner();
    renderForensicsDrawer();
  }

  function runForensicToolById(toolId) {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked) return;

    var tool = DataBridge.getForensicToolById(toolId);
    if (!tool) return;

    var unlockedIds = (state.dayData && Array.isArray(state.dayData.unlockedToolIds)) ? state.dayData.unlockedToolIds : [];
    if (unlockedIds.indexOf(toolId) === -1) {
      getAudio().playClick();
      setToolLog('FORENSE', tool.name + ' só é liberado na Semana ' + (tool.weekUnlock || 2) + '.', 'alert');
      return;
    }

    var alreadyOpened = Boolean(state.forensicOpened[toolId]);
    var cost = Number(tool.energyCost) || 1;
    if (!alreadyOpened) {
      if (state.energyLeft < cost) {
        getAudio().playClick();
        var eBadge = $('forensics-energy-badge');
        if (eBadge) {
          eBadge.classList.remove('shake');
          void eBadge.offsetWidth;
          eBadge.classList.add('shake');
        }
        setToolLog('ENERGIA', 'Energia insuficiente para ' + tool.name + ' (custo ⚡' + cost + ', restante ⚡' + state.energyLeft + ').', 'alert');
        return;
      }
      var maintCost = (state.dayData && Number(state.dayData.forensicMaintenanceCost)) || 0;
    if (maintCost > 0) {
      state.credits -= maintCost;
      updateHUD();
    }
    state.energyLeft = Math.max(0, state.energyLeft - cost);
      state.forensicOpened[toolId] = true;
      updateHUD();
      updateForensicsButtonUI();
      renderForensicsDrawer();
    }

    closeForensicBench();
    getAudio().playPaper();

    var rawRes = DataBridge.runForensicTool(enc, toolId) || {};
    var groundTruth = {
      toolId: rawRes.toolId || tool.id,
      toolName: rawRes.toolName || tool.name,
      icon: rawRes.icon || tool.icon || '🔬',
      found: Boolean(rawRes.found),
      alertLevel: rawRes.alertLevel || (rawRes.found ? 'critical' : 'clear'),
      reading: rawRes.reading || '',
      detail: rawRes.detail || '',
      anomalyCode: rawRes.anomalyCode || tool.anomalyCode || '',
      severity: rawRes.severity || (rawRes.found ? (tool.anomalySeverity || 'confiscate') : null)
    };

    var handler = getForensicMiniGame(toolId);
    var disc = DataBridge.getDisciplineById(tool.discipline);

    if ($('fbench-badge')) {
      $('fbench-badge').textContent = 'SEM. ' + (tool.weekUnlock || 2) + ' • ' + (disc && disc.name ? disc.name.toUpperCase() : 'PERÍCIA ESTATAL');
    }
    if ($('fbench-title')) {
      $('fbench-title').textContent = (tool.icon || '🔬') + ' ' + tool.name.toUpperCase();
    }
    if ($('fbench-mechanic-type')) {
      $('fbench-mechanic-type').textContent = (handler && handler.mechanicType) || (tool.target ? ('Alvo: ' + tool.target) : 'Inspeção Forense Manual');
    }
    if ($('fbench-instructions')) {
      $('fbench-instructions').textContent = (handler && handler.instructions) || (tool.description || 'Execute a verificação física e compare com o padrão ao lado.');
    }

    if ($('fbench-case-summary')) {
      var pp = (enc.documents && enc.documents.passport) || {};
      var reg = (enc.documents && enc.documents.registration) || {};
      $('fbench-case-summary').innerHTML =
        '<div><strong>Motorista:</strong> ' + escapeHtml(enc.driver.name) + '</div>' +
        '<div><strong>Origem:</strong> ' + escapeHtml(enc.driver.nationality + ' (' + (enc.originCity || '—') + ')') + '</div>' +
        '<div><strong>Passaporte:</strong> ' + escapeHtml(pp.id || '—') + ' (Val: ' + escapeHtml(pp.expiryDate || '—') + ')</div>' +
        '<div><strong>Veículo:</strong> ' + escapeHtml(enc.vehicle.name + ' (' + (reg.year || (enc.raw && enc.raw.vehicle && enc.raw.vehicle.year) || '1979') + ')') + '</div>' +
        '<div><strong>Placa / Cor:</strong> ' + escapeHtml(enc.vehicle.plate + ' • ' + enc.vehicle.colorName) + '</div>' +
        '<div><strong>Balança / Decl.:</strong> ' + escapeHtml(formatWeight(enc.vehicle.scaleWeight) + ' / ' + formatWeight(enc.vehicle.declaredTotalWeight)) + '</div>';
    }

    if ($('fbench-ref-title')) {
      $('fbench-ref-title').textContent = '📐 ' + ((handler && handler.referenceTitle) || 'PADRÃO OFICIAL KRV-85');
    }
    if ($('fbench-ref-list')) {
      var lines = (handler && Array.isArray(handler.referenceLines) && handler.referenceLines.length)
        ? handler.referenceLines
        : [tool.description || 'Compare a leitura obtida com os documentos da mesa.', 'Em caso de divergência, registre irregularidade.'];
      $('fbench-ref-list').innerHTML = lines.map(function (ln) {
        return '<li>' + escapeHtml(ln) + '</li>';
      }).join('');
    }

    var sess = {
      tool: tool,
      groundTruth: groundTruth,
      progress: 0,
      lastMsg: '',
      specialNote: '',
      cleanup: null
    };
    state.forensicBenchSession = sess;

    function updateProgress(pct, msg) {
      if (state.forensicBenchSession !== sess) return;
      var p = Math.max(sess.progress, Math.min(100, Math.round(Number(pct) || 0)));
      sess.progress = p;
      if (msg) sess.lastMsg = msg;
      var bar = $('fbench-progress-bar');
      var lbl = $('fbench-progress-label');
      if (bar) {
        bar.style.width = p + '%';
        bar.classList.toggle('done', p >= 100);
      }
      if (lbl) {
        lbl.textContent = p >= 100
          ? ('✓ Exame físico concluído (100%)' + (msg ? (' — ' + msg) : '') + '. Compare com o padrão e emita seu laudo!')
          : ((msg || 'Realize a inspeção no aparelho…') + ' (' + p + '%)');
      }
      var bClean = $('btn-fbench-verdict-clean');
      var bFraud = $('btn-fbench-verdict-fraud');
      if (bClean) bClean.disabled = p < 100;
      if (bFraud) bFraud.disabled = p < 100;
    }

    updateProgress(0, 'Inicie o manuseio do instrumento acima');
    $('modal-forensic-bench').classList.remove('hidden');

    var stageEl = $('fbench-stage');
    if (handler && typeof handler.mount === 'function') {
      sess.cleanup = handler.mount(stageEl, {
        tool: tool,
        encounter: enc,
        rawCase: enc.raw || enc,
        groundTruth: groundTruth,
        audio: getAudio(),
        markProgress: updateProgress,
        onSpecialReveal: function (type) {
          handleForensicSpecialReveal(type, toolId, groundTruth, enc);
        }
      });
    } else {
      stageEl.innerHTML = '<div style="padding:30px;text-align:center"><button id="fbench-fallback-btn" class="btn btn-primary">EXECUTAR CALIBRAÇÃO MANUAL</button><div id="fbench-fallback-out" style="margin-top:16px;font-family:monospace"></div></div>';
      $('fbench-fallback-btn').addEventListener('click', function () {
        $('fbench-fallback-out').textContent = groundTruth.reading || 'Leitura concluída.';
        updateProgress(100, 'Calibração concluída');
      });
    }
  }

  /* ========================================================================
     14. MECÂNICA DE FUGA & BOTÃO DE ALARME / CANCELA
     ======================================================================== */
  function triggerFleeAttempt(reasonText) {
    if (state.fleeActive || state.decisionLocked) return;
    state.fleeActive = true;
    state.fleeTriggeredOnce = true;
    state.fleeDeadline = Date.now() + state.fleeDuration;

    setDrawerOpen(false);
    setForensicsDrawerOpen(false);
    closeForensicBench();
    getAudio().playSiren();
    setAlarmVisual(true);
    setDecisionButtonsDisabled(true);
    $('flee-banner').classList.remove('hidden');
    setDriverDialogue('“' + state.currentEncounter.fleeQuote + '”');
    setToolLog('EMERGÊNCIA', reasonText + ' APERTE [🚨 ALARME] OU [ESPAÇO] AGORA!', 'danger');

    state.fleeTimerId = setInterval(function () {
      var remaining = state.fleeDeadline - Date.now();
      var pct = Math.max(0, (remaining / state.fleeDuration) * 100);
      $('flee-timer-fill').style.width = pct + '%';
      if (remaining <= 0) {
        onFugitiveEscaped();
      }
    }, 60);
  }

  function stopFleeTimer() {
    if (state.fleeTimerId) {
      clearInterval(state.fleeTimerId);
      state.fleeTimerId = null;
    }
    state.fleeActive = false;
    $('flee-banner').classList.add('hidden');
  }

  function pressAlarmButton() {
    var enc = state.currentEncounter;
    if (!enc) return;
    if (state.fleeActive) {
      stopFleeTimer();
      state.decisionLocked = true;
      getAudio().playGate(false);
      getAudio().playResult(true);
      setAlarmVisual(false);

      var result = evaluateEncounterDecision(enc, 'confiscate', { stoppedFlee: true });
      state.stats.fugitivesCaught += 1;
      state.dayStats.fugitivesCaught += 1;
      applyResultStatsAndShowTelegram(result, 'confiscate');
      return;
    }

    getAudio().playSiren();
    setAlarmVisual(true);
    setToolLog('ALARME', 'Sirene acionada e cancela travada. Pressione rapidamente quando um contrabandista tentar fugir!');
    setTimeout(function () {
      if (!state.fleeActive) setAlarmVisual(false);
    }, 1400);
  }

  function onFugitiveEscaped() {
    var enc = state.currentEncounter;
    stopFleeTimer();
    state.decisionLocked = true;
    setAlarmVisual(false);
    getAudio().playEngine(1.35);
    getAudio().playResult(false);

    var vStage = $('vehicle-stage');
    vStage.classList.remove('vehicle-parked');
    vStage.classList.add('vehicle-leaving-right');

    var result = evaluateEncounterDecision(enc, 'approve', { failedFlee: true });
    result.correct = false;
    result.warningAdded = true;
    applyResultStatsAndShowTelegram(result, 'approve');
  }

  /* ========================================================================
     15. DECISÃO FINAL (CARIMBOS DE MADEIRA) E TELEGRAMA DO MINISTÉRIO
     ======================================================================== */
  function submitDecision(action) {
    var enc = state.currentEncounter;
    if (!enc || state.decisionLocked || state.fleeActive) return;

    if (action === 'confiscate' && enc.willFlee && !state.fleeTriggeredOnce) {
      triggerFleeAttempt('Ao ouvir a ordem de prisão, o motorista acelerou contra a cancela!');
      return;
    }

    state.decisionLocked = true;
    setDecisionButtonsDisabled(true);
    setDrawerOpen(false);
    setForensicsDrawerOpen(false);
    closeForensicBench();

    getAudio().playStamp(action);
    speakCitizenReaction('verdict_' + action, { tense: action !== 'approve' });
    var stampEl = $('stamp-fx');
    stampEl.textContent = action === 'approve' ? 'APROVADO' : (action === 'deny' ? 'REJEITADO' : 'CONFISCADO');
    stampEl.className = 'stamp-fx ' + action + ' slam';

    var desk = $('documents-desk');
    if (desk) {
      desk.classList.remove('desk-shake');
      void desk.offsetWidth;
      desk.classList.add('desk-shake');
    }

    var vStage = $('vehicle-stage');
    if (action === 'approve') {
      setGateOpen(true);
      getAudio().playGate(true);
      setTimeout(function () {
        vStage.classList.remove('vehicle-parked');
        vStage.classList.add('vehicle-leaving-right');
      }, 280);
    } else if (action === 'deny') {
      setGateOpen(false);
      setTimeout(function () {
        vStage.classList.remove('vehicle-parked');
        vStage.classList.add('vehicle-leaving-left');
      }, 280);
    } else {
      setGateOpen(false);
      setAlarmVisual(true);
    }

    var result = evaluateEncounterDecision(enc, action);

    setTimeout(function () {
      setAlarmVisual(false);
      getAudio().playResult(result.correct);
      applyResultStatsAndShowTelegram(result, action);
    }, 660);
  }

  function applyResultStatsAndShowTelegram(result, action) {
    var facB = (window.FRONTIER_FACTION_PERKS && typeof window.FRONTIER_FACTION_PERKS.computeActiveBonuses === 'function')
      ? window.FRONTIER_FACTION_PERKS.computeActiveBonuses(state.factionRep)
      : null;

    if (facB && facB.unlockedCount > 0) {
      var perkDelta = 0;
      if (result.correct) {
        if (facB.correctBonus > 0) perkDelta += facB.correctBonus;
        if (action === 'confiscate' && facB.seizureBonus > 0) perkDelta += facB.seizureBonus;
        if (action === 'confiscate' && state.currentEncounter && state.currentEncounter.driver && state.currentEncounter.driver.isWanted && facB.wantedBonus > 0) {
          perkDelta += facB.wantedBonus;
        }
      } else if (result.penalty > 0 && facB.fineDiscountPct > 0) {
        var savedFine = Math.round(result.penalty * (facB.fineDiscountPct / 100));
        if (savedFine > 0) {
          perkDelta += savedFine;
          result.details.push('🏴 BENEFÍCIO DE FACÇÃO: Multa reduzida em ' + facB.fineDiscountPct + '% (+R$ ' + savedFine + ').');
        }
      }
      if (state.openedCleanCrates > 0 && facB.crateFeeDiscount > 0) {
        var crateSaved = Math.min(state.openedCleanCrates * 15, state.openedCleanCrates * facB.crateFeeDiscount);
        if (crateSaved > 0) perkDelta += crateSaved;
      }
      if (result.loyaltyDelta < 0 && facB.loyaltyShield > 0) {
        result.loyaltyDelta = Math.min(0, result.loyaltyDelta + facB.loyaltyShield);
      }
      if (perkDelta > 0) {
        result.creditsDelta += perkDelta;
        result.reward += perkDelta;
        result.details.push('🏴 BÔNUS ATIVO DAS FACÇÕES: +R$ ' + perkDelta + ' (' + facB.unlockedCount + ' benefícios desbloqueados).');
      }
    }

    state.stats.totalInspected += 1;
    state.credits += result.creditsDelta;
    // Sem limite fixo de erros: perder dinheiro ou errar aumenta desconfiança (reduz Confiança/Lealdade); acertar recupera!
    if (!result.correct && state.credits < 0) {
      result.loyaltyDelta -= 5;
      result.details.push('📉 DÍVIDA + ERRO: Saldo negativo aumentou a desconfiança do Ministério (-5% Confiança).');
    }
    // Mutador Paranoia Máxima (#21): dobra perda de confiança em erros
    if (!result.correct && state.pgMutators && state.pgMutators.iron_trust && result.loyaltyDelta < 0) {
      result.loyaltyDelta *= 2;
    }
    // Upgrades da Loja (42 itens do Almoxarifado)
    var shB3 = (window.FRONTIER_SHOP && window.FRONTIER_SHOP.computeBonuses) ? window.FRONTIER_SHOP.computeBonuses(state.shopOwned) : null;
    if (shB3 && shB3.ownedCount > 0) {
      var shopDelta = 0;
      if (result.correct) {
        shopDelta += (shB3.correctBonus || 0);
        if (action === 'confiscate') shopDelta += (shB3.seizureBonus || 0);
        if (action === 'confiscate' && state.currentEncounter && state.currentEncounter.driver && state.currentEncounter.driver.isWanted) {
          shopDelta += (shB3.wantedBonus || 0);
        }
      } else if (result.penalty > 0 && shB3.fineDiscountPct > 0) {
        shopDelta += Math.round(result.penalty * (shB3.fineDiscountPct / 100));
      }
      if (state.openedCleanCrates > 0 && shB3.crateFeeDiscount > 0) {
        shopDelta += Math.min(state.openedCleanCrates * 15, state.openedCleanCrates * shB3.crateFeeDiscount);
      }
      if (result.loyaltyDelta < 0 && shB3.loyaltyShield > 0) {
        result.loyaltyDelta = Math.min(0, result.loyaltyDelta + shB3.loyaltyShield);
      }
      if (shopDelta > 0) {
        state.credits += shopDelta;
        result.creditsDelta += shopDelta;
        result.details.push('🛒 BÔNUS DO ALMOXARIFADO (' + shB3.ownedCount + ' upgrades): +R$ ' + shopDelta + '.');
      }
    }

    // Upgrades Físicos da Guarita (#16) + Regime Ativo (#11)
    if (state.pgUpgrades && result.correct) {
      if (state.pgUpgrades.upg_uv) { state.credits += 8; result.creditsDelta += 8; }
      if (state.pgUpgrades.upg_k9 && action === 'confiscate') { state.credits += 12; result.creditsDelta += 12; }
    }
    if (state.dayData && state.dayData.activeRegime && state.dayData.activeRegime.stampTax > 0) {
      state.credits -= state.dayData.activeRegime.stampTax;
      result.creditsDelta -= state.dayData.activeRegime.stampTax;
    }
    // Registrar Museu, 32 Arquivos Secretos e 50 Medalhas (#26–#28)
    if (window.FRONTIER_POSTGAME && state.currentEncounter) {
      var allItms = [];
      ((state.currentEncounter.vehicle && state.currentEncounter.vehicle.compartments) || []).forEach(function (cp) {
        (cp.items || []).forEach(function (it) { allItms.push(it); });
      });
      var wkM = (state.dayData && state.dayData.scoreMultiplier) || 1;
      var curScore = Math.round(((state.stats.totalCorrect * 120) + (state.day * 250) + (state.stats.totalConfiscated * 90)) * wkM * (state.pgSectorZero ? 3 : 1));
      window.FRONTIER_POSTGAME.recordProgress({
        inspected: 1,
        correct: result.correct ? 1 : 0,
        confiscated: (result.correct && action === 'confiscate') ? 1 : 0,
        day: state.day,
        credits: state.credits,
        score: curScore,
        factionRep: state.factionRep,
        vehicleId: state.currentEncounter.raw && state.currentEncounter.raw.vehicleId,
        items: allItms
      });
    }

    state.loyalty = Math.max(0, Math.min(100, state.loyalty + result.loyaltyDelta));

    if (result.correct) {
      state.stats.totalCorrect += 1;
      state.dayStats.correct += 1;
      if (result.reward > 0) state.dayStats.bonuses += result.reward;
      if (result.penalty > 0) state.dayStats.fines += result.penalty;
      if (action === 'confiscate') {
        state.stats.totalConfiscated += 1;
        state.dayStats.seizures += 1;
      }
    } else {
      state.dayStats.wrong += 1;
      if (action === 'approve' && result.expectedAction === 'confiscate') {
        state.dayStats.missedSmugglers = (state.dayStats.missedSmugglers || 0) + 1;
      }
      if (state.currentEncounter && state.currentEncounter.rivalAmbushFaction) {
        var ambF = state.currentEncounter.rivalAmbushFaction;
        state.credits -= 65;
        state.loyalty = Math.max(0, state.loyalty - 8);
        result.creditsDelta -= 65;
        result.details.push('⚔️ EMBOSCADA DE FACÇÃO RIVAL (' + ambF.icon + ' ' + ambF.shortName + '): Retaliação pela sua alta reputação na facção inimiga (-R$ 65, -8% Confiança)!');
      }
      if (result.penalty > 0) state.dayStats.fines += result.penalty;
      if (result.reward > 0) state.dayStats.bonuses += result.reward;
      if (result.warningAdded) state.warnings += 1;
    }

    // Proposta Clandestina da Resistência: se o inspetor APROVOU um veículo compatível com a facção!
    if (action === 'approve' && state.activeResistanceProposal && window.FRONTIER_RESISTANCE_PAPER) {
      var prop = state.activeResistanceProposal;
      if (window.FRONTIER_RESISTANCE_PAPER.encounterMatchesProposal(state.currentEncounter, prop)) {
        state.factionRep = state.factionRep || {};
        state.factionRep[prop.factionId] = Math.min(100, (state.factionRep[prop.factionId] || 0) + (prop.repGain || 15));
        if (prop.rivalId) {
          state.factionRep[prop.rivalId] = Math.max(0, (state.factionRep[prop.rivalId] || 0) - (prop.rivalRepLoss || 6));
        }
        var extraPropBonus = (facB && facB.proposalBonus) ? facB.proposalBonus : 0;
        var totalPropPay = prop.rewardCredits + extraPropBonus;
        state.credits += totalPropPay;
        result.creditsDelta += totalPropPay;
        result.details.push('🕯️ CONTRATO CLANDESTINO CUMPRIDO (' + prop.factionIcon + ' ' + prop.factionName + '): Contrabando liberado! (+R$ ' + totalPropPay + ', +' + prop.repGain + ' Rep. na facção, -' + prop.rivalRepLoss + ' Rep. na rival ' + prop.rivalName + ').');
        state.activeResistanceProposal = null;
      }
    }

    // Registro do turno (Semana 15+: permite flagrar clonagens de placa/identidade)
    if (state.currentEncounter && state.currentEncounter.vehicle) {
      state.turnRegistryLog = state.turnRegistryLog || [];
      state.turnRegistryLog.push({
        plate: state.currentEncounter.vehicle.plate,
        name: state.currentEncounter.driver ? state.currentEncounter.driver.name : '---'
      });
    }

    // Semana 17+: Pagamento do Leilão de Facções Rivais
    if (state.currentEncounter && state.currentEncounter.factionAuction) {
      var auc = state.currentEncounter.factionAuction;
      state.factionRep = state.factionRep || {};
      if (action === 'approve') {
        state.credits += auc.approveReward;
        result.creditsDelta += auc.approveReward;
        state.factionRep[auc.approveFactionId] = Math.min(100, (state.factionRep[auc.approveFactionId] || 0) + 12);
        state.factionRep[auc.confiscateFactionId] = Math.max(0, (state.factionRep[auc.confiscateFactionId] || 0) - 8);
        result.details.push('⚔️ LEILÃO DE FACÇÕES: ' + auc.approveIcon + ' ' + auc.approveFactionName + ' pagou +R$ ' + auc.approveReward + ' pela liberação (+12 Rep., -8 na rival).');
      } else if (action === 'confiscate') {
        state.credits += auc.confiscateReward;
        result.creditsDelta += auc.confiscateReward;
        state.factionRep[auc.confiscateFactionId] = Math.min(100, (state.factionRep[auc.confiscateFactionId] || 0) + 12);
        state.factionRep[auc.approveFactionId] = Math.max(0, (state.factionRep[auc.approveFactionId] || 0) - 8);
        result.details.push('⚔️ LEILÃO DE FACÇÕES: ' + auc.confiscateIcon + ' ' + auc.confiscateFactionName + ' pagou +R$ ' + auc.confiscateReward + ' pelo confisco (+12 Rep., -8 na rival).');
      }
    }

    updateHUD();
    saveProgress();
    showTelegramModal(result);
  }

  function showTelegramModal(result) {
    $('telegram-code').textContent = 'DIA ' + state.day + ' • VEÍCULO #' + (state.vehicleIndex + 1);
    var vBadge = $('telegram-verdict-badge');
    vBadge.textContent = result.correct ? 'INSPEÇÃO CORRETA' : 'INFRAÇÃO DO INSPETOR';
    vBadge.className = 'telegram-verdict ' + (result.correct ? 'ok' : 'fail');

    var moneyEl = $('telegram-money-delta');
    moneyEl.textContent = (result.creditsDelta >= 0 ? '+R$ ' : '-R$ ') + Math.abs(result.creditsDelta);
    moneyEl.className = 'telegram-money ' + (result.creditsDelta >= 0 ? 'positive' : 'negative');

    $('telegram-player-action').textContent = formatActionLabel(result.playerAction);
    $('telegram-expected-action').textContent = formatActionLabel(result.expectedAction);
    $('telegram-message').textContent = result.headline;

    var vBox = $('telegram-violations');
    if (result.details && result.details.length) {
      vBox.innerHTML = result.details.map(function (line) {
        var isClean = line.indexOf('nenhuma infração') >= 0 || line.indexOf('total conformidade') >= 0 || line.indexOf('(+') >= 0;
        return '<div class="violation-pill' + (isClean ? ' clean' : '') + '">' + (isClean ? '✓ ' : '⚠️ ') + escapeHtml(line) + '</div>';
      }).join('');
    } else {
      vBox.innerHTML = '<div class="violation-pill clean">✓ Relatório arquivado no Ministério.</div>';
    }

    var isLast = (state.vehicleIndex + 1 >= state.dayData.quota) || (state.loyalty <= 0);
    $('btn-telegram-next').textContent = isLast ? 'ENCERRAR TURNO ▶' : 'PRÓXIMO VEÍCULO ▶';
    $('modal-telegram').classList.remove('hidden');
  }

  function handleTelegramNext() {
    getAudio().playClick();
    $('modal-telegram').classList.add('hidden');

    if (state.loyalty <= 0) {
      if (!state.tribunalUsedThisRun && window.FRONTIER_POSTGAME) {
        openTribunalModal();
        return;
      }
      triggerGameOver('DESCONFIANÇA TOTAL DO REGIME', 'A confiança do governo chegou a 0% (100% de desconfiança). A Polícia Secreta assumiu sua guarita imediatamente.');
      return;
    }

    if (state.vehicleIndex + 1 < state.dayData.quota) {
      loadVehicleAtIndex(state.vehicleIndex + 1);
    } else {
      openEndOfDayScreen();
    }
  }

  /* ========================================================================
     16. RELATÓRIO DE FIM DE DIA, AUDITORIA E ECONOMIA FAMILIAR
     ======================================================================== */
  var currentExpensesState = { rent: true, heat: true, food: true, medicine: true };

  function openEndOfDayScreen() {
    stopWeatherEffect();
    var salary = 40 + Math.min(state.day * 5, 30);
    state.credits += salary;

    // Protocolo Ômega (Sem. 26+): Paranoia do Regime + Auditoria Retroativa de Turno
    var paranoiaDecay = (state.dayData && Number(state.dayData.omegaParanoiaDecay)) || 0;
    if (paranoiaDecay > 0) {
      state.loyalty = Math.max(0, state.loyalty - paranoiaDecay);
    }
    var retroFine = 0;
    if (state.dayData && state.dayData.omegaLevel >= 1 && (state.dayStats.missedSmugglers || 0) > 0) {
      retroFine = 110;
      state.credits -= retroFine;
      state.loyalty = Math.max(0, state.loyalty - 14);
    }

    var endFacB = (window.FRONTIER_FACTION_PERKS && typeof window.FRONTIER_FACTION_PERKS.computeActiveBonuses === 'function')
      ? window.FRONTIER_FACTION_PERKS.computeActiveBonuses(state.factionRep)
      : null;
    var endShopB = (window.FRONTIER_SHOP && typeof window.FRONTIER_SHOP.computeBonuses === 'function')
      ? window.FRONTIER_SHOP.computeBonuses(state.shopOwned)
      : null;
    var passiveIncome = ((endFacB && endFacB.dailyPassiveIncome > 0) ? endFacB.dailyPassiveIncome : 0) +
      ((endShopB && endShopB.dailyIncome > 0) ? endShopB.dailyIncome : 0);
    if (passiveIncome > 0) state.credits += passiveIncome;

    var auditBox = $('endday-audit-box');
    var auditFine = 0;
    if (state.dayStats.bribesTaken > 0) {
      var caughtChance = Math.min(0.85, 0.35 * state.dayStats.bribesTaken);
      if (Math.random() < caughtChance) {
        auditFine = Math.max(50, state.dayStats.bribesAmount + 20);
        state.credits -= auditFine;
        state.loyalty = Math.max(0, state.loyalty - 18);
        auditBox.className = 'audit-box';
        auditBox.innerHTML = '🚨 AUDITORIA DA POLÍCIA SECRETA: Renda incompatível detectada! Confisco de -R$ ' + auditFine + ' e +18% Desconfiança!';
      } else {
        auditBox.className = 'audit-box safe';
        auditBox.innerHTML = '🕵️ AUDITORIA DA POLÍCIA SECRETA: Os fiscais não descobriram os subornos de hoje... mantenha discrição.';
      }
    } else {
      auditBox.className = 'audit-box hidden';
    }

    $('endday-title').textContent = 'RELATÓRIO DE ENCERRAMENTO — DIA ' + state.day;
    var totalV = state.dayStats.correct + state.dayStats.wrong;
    var accPct = totalV ? Math.round((state.dayStats.correct / totalV) * 100) : 100;
    var gradeEl = $('endday-grade');
    gradeEl.textContent = accPct >= 80 ? 'EXEMPLAR' : (accPct >= 50 ? 'REGULAR' : 'INSATISFATÓRIO');
    gradeEl.className = 'dossier-stamp' + (accPct < 50 ? ' bad' : '');

    var ledgerRows = [
      { lbl: 'Salário Base do Turno', val: '+R$ ' + salary, cls: 'pos' },
      { lbl: 'Bônus de Inspeção, Apreensões & Recompensas', val: '+R$ ' + state.dayStats.bonuses, cls: 'pos' }
    ];
    if (passiveIncome > 0) {
      ledgerRows.push({ lbl: '🏴 Renda Clandestina Diária das Facções', val: '+R$ ' + passiveIncome, cls: 'pos' });
    }
    if (state.dayStats.bribesAmount > 0) {
      ledgerRows.push({ lbl: 'Subornos Recebidos (' + state.dayStats.bribesTaken + ')', val: '+R$ ' + state.dayStats.bribesAmount, cls: 'pos' });
    }
    if (state.dayStats.fines > 0) {
      ledgerRows.push({ lbl: 'Multas & Indenizações do Turno', val: '-R$ ' + state.dayStats.fines, cls: 'neg' });
    }
    if (auditFine > 0) {
      ledgerRows.push({ lbl: 'Confisco da Auditoria Secreta', val: '-R$ ' + auditFine, cls: 'neg' });
    }
    if (retroFine > 0) {
      ledgerRows.push({ lbl: '🚨 Auditoria Retroativa Ômega (Contrabando que escapou)', val: '-R$ ' + retroFine + ' (-14% Conf.)', cls: 'neg' });
    }
    if (paranoiaDecay > 0) {
      ledgerRows.push({ lbl: '👁️ Paranoia do Regime (Semana 26+)', val: '-' + paranoiaDecay + '% Confiança', cls: 'neg' });
    }

    var weekMult = (state.dayData && Number(state.dayData.scoreMultiplier)) || Number((1 + (Math.ceil(state.day / 7) - 1) * 0.25).toFixed(2));
    var compScore = Math.round(((state.stats.totalCorrect * 120) + (state.day * 250) + (state.stats.totalConfiscated * 90)) * weekMult);
    ledgerRows.push({ lbl: '🏆 Pontuação Competitiva (Mult. x' + weekMult.toFixed(2) + ')', val: compScore.toLocaleString('pt-BR') + ' PTS', cls: 'pos' });

    $('endday-ledger').innerHTML = ledgerRows.map(function (r) {
      return '<div class="ledger-row"><span>' + escapeHtml(r.lbl) + '</span><span class="' + r.cls + '">' + escapeHtml(r.val) + '</span></div>';
    }).join('');
    $('endday-subtotal').textContent = 'R$ ' + state.credits;

    var famNotes = [];
    if (state.family.sick) famNotes.push('🤒 DOENTE (precisa de Remédios!)');
    if (state.family.hungryDays > 0) famNotes.push('🍽️ Com fome (' + state.family.hungryDays + 'd)');
    if (state.family.coldDays > 0) famNotes.push('❄️ Com frio (' + state.family.coldDays + 'd)');
    if (state.family.unpaidRentDays > 0) famNotes.push('⚠️ Aluguel atrasado!');
    $('family-status-box').innerHTML = 'Status da Família: <strong>' + (famNotes.length ? famNotes.join(' • ') : 'Saudável e abrigada') + '</strong>';

    currentExpensesState = { rent: true, heat: true, food: true, medicine: state.family.sick };
    state.frontierHubDaily = {};
    renderExpensesChecklist();
    renderFrontierBetweenHub();

    $('endday-accuracy').textContent = state.dayStats.correct + ' / ' + totalV + ' (' + accPct + '%)';
    $('endday-loyalty').textContent = Math.round(state.loyalty) + '%';
    $('endday-warnings').textContent = Math.max(0, 100 - Math.round(state.loyalty)) + '%';
    $('btn-next-day').textContent = '▶ ASSINAR E AVANÇAR PARA O DIA ' + (state.day + 1);

    showScreen('screen-endday');
    getAudio().playCoin();
  }

  function renderExpensesChecklist() {
    var expFacB = (window.FRONTIER_FACTION_PERKS && typeof window.FRONTIER_FACTION_PERKS.computeActiveBonuses === 'function')
      ? window.FRONTIER_FACTION_PERKS.computeActiveBonuses(state.factionRep)
      : null;
    var expShopB = (window.FRONTIER_SHOP && typeof window.FRONTIER_SHOP.computeBonuses === 'function')
      ? window.FRONTIER_SHOP.computeBonuses(state.shopOwned)
      : null;
    var famDisc = ((expFacB && expFacB.familyCostDiscount > 0) ? expFacB.familyCostDiscount : 0) +
      ((expShopB && expShopB.familyDiscount > 0) ? expShopB.familyDiscount : 0);
    var infl = (state.dayData && Number(state.dayData.omegaInflationFactor)) || 1;
    var rentCost = Math.max(10, Math.round(40 * infl) - Math.round(famDisc * 0.4));
    var heatCost = Math.max(5, Math.round(25 * infl) - Math.round(famDisc * 0.3));
    var foodCost = Math.max(5, Math.round(30 * infl) - Math.round(famDisc * 0.3));
    var list = [
      { key: 'rent', label: 'Aluguel Estatal' + (infl > 1 ? (' (Infl. x' + infl + ')') : ''), cost: rentCost, note: state.family.unpaidRentDays > 0 ? 'URGENTE' : (famDisc > 0 ? 'Desconto de Facção!' : 'Obrigatório') },
      { key: 'heat', label: 'Aquecimento a Carvão', cost: heatCost, note: 'Evita frio/doença' },
      { key: 'food', label: 'Rações de Comida', cost: foodCost, note: 'Evita fome' }
    ];
    if (state.family.sick) {
      list.push({ key: 'medicine', label: 'Remédios Estatais', cost: Math.max(10, Math.round(35 * infl) - Math.round(famDisc * 0.25)), note: 'Cura doença' });
    }

    var wrap = $('endday-expenses');
    wrap.innerHTML = '';
    var totalExp = 0;

    list.forEach(function (exp) {
      if (currentExpensesState[exp.key]) totalExp += exp.cost;
      var row = document.createElement('div');
      row.className = 'expense-item';
      row.innerHTML = '<label><input type="checkbox" ' + (currentExpensesState[exp.key] ? 'checked' : '') + '> <span>' + escapeHtml(exp.label) + ' <small>(' + escapeHtml(exp.note) + ')</small></span></label><strong>-R$ ' + exp.cost + '</strong>';
      var cb = row.querySelector('input');
      cb.addEventListener('change', function () {
        getAudio().playClick();
        currentExpensesState[exp.key] = cb.checked;
        renderExpensesChecklist();
      });
      wrap.appendChild(row);
    });

    var proj = state.credits - totalExp;
    var projEl = $('endday-projected');
    projEl.textContent = (proj < 0 ? '-R$ ' : 'R$ ') + Math.abs(proj);
    projEl.className = proj < 0 ? 'negative' : '';
  }

  function renderFrontierBetweenHub(statusMsg) {
    var host = $('frontier-between-hub');
    if (!host) return;
    if (!state.frontierHub) state.frontierHub = {};
    if (!state.frontierHubDaily) state.frontierHubDaily = {};
    var h = state.frontierHub;
    var d = state.frontierHubDaily;
    var houseLvl = h.houseLvl || 0;
    var k9Lvl = h.k9Lvl || 0;
    var gateLvl = h.gateLvl || 0;
    var houseNames = ['Barração da Rodovia', 'Casa de Alvenaria (-25% Aluguel)', 'Sobrado c/ Lareira (Imune a Frio)'];
    var houseCost = houseLvl === 0 ? 160 : 320;
    var k9Cost = k9Lvl === 0 ? 110 : (k9Lvl === 1 ? 180 : 260);
    var gateCost = gateLvl === 0 ? 150 : 280;

    host.innerHTML =
      (statusMsg ? '<div class="fbh-status">' + escapeHtml(statusMsg) + '</div>' : '') +
      '<div class="fbh-card">' +
        '<h4>🏠 FAMÍLIA &amp; CASA DA FRONTEIRA</h4>' +
        '<div>Moradia: <strong>' + houseNames[houseLvl] + '</strong></div>' +
        '<div class="fbh-btns">' +
          '<button type="button" class="fbh-btn" id="fbh-house" ' + ((houseLvl >= 2 || state.credits < houseCost) ? 'disabled' : '') + '>' + (houseLvl >= 2 ? '✓ Sobrado Máximo' : ('🏗️ Melhorar Casa (-R$ ' + houseCost + ')')) + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-supper" ' + ((d.supper || state.credits < 22) ? 'disabled' : '') + '>' + (d.supper ? '✓ Ceia Servida Hoje' : '🍲 Ceia Quente (-R$ 22 · Zera Fome/Frio/Gripe)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-talk" ' + (d.talk ? 'disabled' : '') + '>' + (d.talk ? '✓ Conversou Hoje' : '👨‍👩‍👧‍👦 Cuidar &amp; Conversar c/ Família (+4% Lealdade)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-rations" ' + ((d.rations || state.credits < 18) ? 'disabled' : '') + '>' + (d.rations ? '✓ Mantimentos Comprados' : '📦 Mantimentos Clandestinos (-R$ 18 · -R$15 Comida)') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fbh-card">' +
        '<h4>🚧 GUARITA, CANCELA &amp; CÃO K-9</h4>' +
        '<div>Cão K-9: <strong>Nv.' + k9Lvl + '/3</strong> · Guarita: <strong>Nv.' + gateLvl + '/2</strong></div>' +
        '<div class="fbh-btns">' +
          '<button type="button" class="fbh-btn" id="fbh-k9" ' + ((k9Lvl >= 3 || state.credits < k9Cost) ? 'disabled' : '') + '>' + (k9Lvl >= 3 ? '✓ Cão K-9 Elite Máximo' : ('🐕 Treinar Cão K-9 (-R$ ' + k9Cost + ' · +R$20/dia)')) + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-gate" ' + ((gateLvl >= 2 || state.credits < gateCost) ? 'disabled' : '') + '>' + (gateLvl >= 2 ? '✓ Guarita Blindada Máxima' : ('🚧 Blindar Guarita/Cancela (-R$ ' + gateCost + ' · +5% Leald./d)')) + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-cal" ' + ((d.cal || state.credits < 25) ? 'disabled' : '') + '>' + (d.cal ? '✓ Scanner Calibrado' : '🔧 Calibrar Raio-X/Placas (-R$ 25 · +R$35 amanhã)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-sgt" ' + ((d.sgt || state.credits < 30) ? 'disabled' : '') + '>' + (d.sgt ? '✓ Sargento Agradado' : '👮 Café pro Sargento (-R$ 30 · +8% Lealdade)') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fbh-card">' +
        '<h4>⛽ RODOVIA &amp; SUBMUNDO DA FRONTEIRA</h4>' +
        '<div>Negócios ativos: <strong>' + ((h.gasStation ? 1 : 0) + (h.tireShop ? 1 : 0) + (h.truckInn ? 1 : 0)) + '/3</strong></div>' +
        '<div class="fbh-btns">' +
          '<button type="button" class="fbh-btn" id="fbh-gas" ' + ((h.gasStation || state.credits < 240) ? 'disabled' : '') + '>' + (h.gasStation ? '✓ ⛽ Posto Rodoviário (+R$45/d)' : '⛽ Comprar Posto Gasolina (-R$ 240 · +R$45/d)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-tire" ' + ((h.tireShop || state.credits < 190) ? 'disabled' : '') + '>' + (h.tireShop ? '✓ 🔧 Borracharia 24h (+R$35/d)' : '🔧 Comprar Borracharia 24h (-R$ 190 · +R$35/d)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-inn" ' + ((h.truckInn || state.credits < 320) ? 'disabled' : '') + '>' + (h.truckInn ? '✓ 🛏️ Pousada Caminhoneiros (+R$60/d)' : '🛏️ Comprar Pousada (-R$ 320 · +R$60/d)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-toll" ' + (d.toll ? 'disabled' : '') + '>' + (d.toll ? '✓ Pedágio Paralelo Feito' : '🚚 Esquema Pedágio Paralelo (+R$ 55 · -6% Leald.)') + '</button>' +
          '<button type="button" class="fbh-btn" id="fbh-radio" ' + ((d.radio || state.credits < 20) ? 'disabled' : '') + '>' + (d.radio ? '✓ Escuta Feita Hoje' : '📻 Escuta Contrabandistas (-R$ 20 · +R$45 amanhã)') + '</button>' +
        '</div>' +
      '</div>';

    var refreshEnd = function (msg) {
      $('endday-subtotal').textContent = 'R$ ' + state.credits;
      $('endday-loyalty').textContent = Math.round(state.loyalty) + '%';
      $('endday-warnings').textContent = Math.max(0, 100 - Math.round(state.loyalty)) + '%';
      renderExpensesChecklist();
      saveProgress();
      renderFrontierBetweenHub(msg);
    };
    var bind = function (id, fn) { var el = $(id); if (el) el.addEventListener('click', fn); };

    bind('fbh-house', function () {
      if (houseLvl >= 2 || state.credits < houseCost) return;
      state.credits -= houseCost; h.houseLvl = houseLvl + 1;
      getAudio().playCoin(); refreshEnd('🏗️ Casa da Fronteira melhorada para ' + houseNames[h.houseLvl] + '!');
    });
    bind('fbh-supper', function () {
      if (d.supper || state.credits < 22) return;
      d.supper = true; state.credits -= 22;
      state.family.hungryDays = 0; state.family.coldDays = 0; state.family.sick = false;
      $('family-status-box').innerHTML = 'Status da Família: <strong>Aquecida, alimentada e saudável!</strong>';
      getAudio().playCoin(); refreshEnd('🍲 Ceia quente servida! Fome, frio e doença zerados!');
    });
    bind('fbh-talk', function () {
      if (d.talk) return;
      d.talk = true; state.loyalty = Math.min(100, (state.loyalty || 75) + 4);
      getAudio().playClick(); refreshEnd('👨‍👩‍👧‍👦 Sua família agradeceu o carinho! Moral renovada (+4% Lealdade).');
    });
    bind('fbh-rations', function () {
      if (d.rations || state.credits < 18) return;
      d.rations = true; state.credits -= 18; h.nextFoodBonus = 15;
      getAudio().playClick(); refreshEnd('📦 Mantimentos clandestinos guardados (+R$ 15 de economia amanhã)!');
    });
    bind('fbh-k9', function () {
      if (k9Lvl >= 3 || state.credits < k9Cost) return;
      state.credits -= k9Cost; h.k9Lvl = k9Lvl + 1;
      getAudio().playCoin(); refreshEnd('🐕 Cão K-9 treinado para Nível ' + h.k9Lvl + ' (+R$ ' + (h.k9Lvl * 20) + '/dia em apreensões)!');
    });
    bind('fbh-gate', function () {
      if (gateLvl >= 2 || state.credits < gateCost) return;
      state.credits -= gateCost; h.gateLvl = gateLvl + 1;
      getAudio().playCoin(); refreshEnd('🚧 Guarita & Cancela blindadas (Nv.' + h.gateLvl + ')!');
    });
    bind('fbh-cal', function () {
      if (d.cal || state.credits < 25) return;
      d.cal = true; state.credits -= 25; h.nextShiftBonus = (h.nextShiftBonus || 0) + 35;
      getAudio().playClick(); refreshEnd('🔧 Raio-X e Scanner calibrados (+R$ 35 de bônus amanhã)!');
    });
    bind('fbh-sgt', function () {
      if (d.sgt || state.credits < 30) return;
      d.sgt = true; state.credits -= 30; state.loyalty = Math.min(100, (state.loyalty || 75) + 8);
      getAudio().playCoin(); refreshEnd('👮 Sargento da Cancela satisfeito (+8% Lealdade ao Regime)!');
    });
    bind('fbh-gas', function () {
      if (h.gasStation || state.credits < 240) return;
      state.credits -= 240; h.gasStation = true;
      getAudio().playCoin(); refreshEnd('⛽ Posto de Gasolina na Rodovia comprado (+R$ 45/dia)!');
    });
    bind('fbh-tire', function () {
      if (h.tireShop || state.credits < 190) return;
      state.credits -= 190; h.tireShop = true;
      getAudio().playCoin(); refreshEnd('🔧 Borracharia & Guincho 24h comprada (+R$ 35/dia)!');
    });
    bind('fbh-inn', function () {
      if (h.truckInn || state.credits < 320) return;
      state.credits -= 320; h.truckInn = true;
      getAudio().playCoin(); refreshEnd('🛏️ Pousada dos Caminhoneiros comprada (+R$ 60/dia)!');
    });
    bind('fbh-toll', function () {
      if (d.toll) return;
      d.toll = true; state.credits += 55; state.loyalty = Math.max(0, (state.loyalty || 75) - 6);
      getAudio().playCoin(); refreshEnd('🚚 Pedágio paralelo cobrado (+R$ 55 no caixa unificado, -6% Lealdade)!');
    });
    bind('fbh-radio', function () {
      if (d.radio || state.credits < 20) return;
      d.radio = true; state.credits -= 20; h.nextShiftBonus = (h.nextShiftBonus || 0) + 45;
      getAudio().playClick(); refreshEnd('📻 Frequência dos contrabandistas interceptada (+R$ 45 amanhã)!');
    });
  }

  function confirmEndDayAndAdvance() {
    getAudio().playStamp('approve');

    if (state.loyalty <= 0) {
      triggerGameOver('DESCONFIANÇA TOTAL DO REGIME', 'A auditoria estatal derrubou a confiança do governo para 0%. Você foi removido do posto.');
      return;
    }

    var totalSpent = 0;
    var h = state.frontierHub || {};
    var houseRentMult = (h.houseLvl || 0) >= 2 ? 0.6 : ((h.houseLvl || 0) === 1 ? 0.75 : 1);
    if (currentExpensesState.rent) { totalSpent += Math.round(40 * houseRentMult); state.family.unpaidRentDays = 0; } else { state.family.unpaidRentDays += 1; }
    if (currentExpensesState.heat || (h.houseLvl || 0) >= 2) { totalSpent += (h.houseLvl || 0) >= 2 ? 0 : 25; state.family.coldDays = 0; } else { state.family.coldDays += 1; }
    if (currentExpensesState.food) { totalSpent += Math.max(5, 30 - (h.nextFoodBonus || 0)); state.family.hungryDays = 0; } else { state.family.hungryDays += 1; }
    if (state.family.sick && currentExpensesState.medicine) { totalSpent += 35; state.family.sick = false; }
    h.nextFoodBonus = 0;

    // Renda passiva da Rodovia, K-9 e bônus calibrados da Fronteira!
    var passiveGain = ((h.k9Lvl || 0) * 20) + (h.gasStation ? 45 : 0) + (h.tireShop ? 35 : 0) + (h.truckInn ? 60 : 0) + (h.nextShiftBonus || 0);
    h.nextShiftBonus = 0;
    if ((h.gateLvl || 0) > 0) state.loyalty = Math.min(100, (state.loyalty || 75) + (h.gateLvl * 5));

    state.credits = state.credits - totalSpent + passiveGain;

    if ((state.family.coldDays >= 1 && state.family.hungryDays >= 1) || state.family.coldDays >= 2 || state.family.hungryDays >= 2) {
      state.family.sick = true;
    }
    if (state.family.unpaidRentDays >= 2) {
      triggerGameOver('FAMÍLIA DESPEJADA', 'Dois dias sem pagar o aluguel resultaram no despejo da sua família e na sua remoção do posto.');
      return;
    }
    if (state.credits < -60) {
      triggerGameOver('PRISÃO POR DÍVIDA ESTATAL', 'Seu débito com o Banco Central de Kravóvia ultrapassou o limite tolerado (-R$ 60).');
      return;
    }

    state.day += 1;
    saveProgress();
    openMorningBriefing();
  }

  function triggerGameOver(stampText, reasonText) {
    stopFleeTimer();
    stopWeatherEffect();
    getAudio().playResult(false);
    clearSavedProgress();

    $('gameover-stamp').textContent = stampText;
    $('gameover-reason').textContent = reasonText;

    var acc = state.stats.totalInspected
      ? Math.round((state.stats.totalCorrect / state.stats.totalInspected) * 100)
      : 0;

    $('gameover-stats').innerHTML =
      '<div class="go-stat"><small>DIAS SOBREVIVIDOS</small><strong>' + state.day + '</strong></div>' +
      '<div class="go-stat"><small>VEÍCULOS INSPECIONADOS</small><strong>' + state.stats.totalInspected + '</strong></div>' +
      '<div class="go-stat"><small>PRECISÃO OPERACIONAL</small><strong>' + acc + '%</strong></div>' +
      '<div class="go-stat"><small>CONTRABANDOS CONFISCADOS</small><strong>' + state.stats.totalConfiscated + '</strong></div>';

    showScreen('screen-gameover');
  }

  /* ========================================================================
     17. MODAL DE CATÁLOGO COMPLETO (612 ITENS, 69 DECRETOS, 220+ VEÍCULOS)
     ======================================================================== */
  function openCatalogModal() {
    getAudio().playPaper();
    var items = DataBridge.getItems();
    var decrees = DataBridge.getDecrees();
    var vehicles = DataBridge.getVehicles();
    var basicTools = DataBridge.getBasicTools();
    var forensicTools = DataBridge.getForensicTools();

    $('cat-count-items').textContent = items.length;
    $('cat-count-decrees').textContent = decrees.length;
    $('cat-count-vehicles').textContent = vehicles.length;
    if ($('cat-count-tools')) {
      $('cat-count-tools').textContent = basicTools.length + forensicTools.length;
    }

    var catSelect = $('catalog-category');
    var cats = DataBridge.getCategories();
    catSelect.innerHTML = '<option value="all">Todas as Categorias (' + cats.length + ')</option>';
    cats.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = (c.icon ? (c.icon + ' ') : '') + (c.name || DataBridge.formatCategory(c.id));
      catSelect.appendChild(opt);
    });

    // Popula tipos de veículos dinamicamente com rótulos limpos e contagem
    var vTypeSelect = $('catalog-vehicle-type');
    var TYPE_LABELS = {
      carro: 'Automóveis / Carros',
      caminhao: 'Caminhões',
      furgao: 'Furgões / Vans',
      pickup: 'Pickups / Caminhonetes',
      moto: 'Motocicletas',
      onibus: 'Ônibus',
      especial: 'Especiais / Militares'
    };
    var typeCounts = {};
    vehicles.forEach(function (v) {
      var tk = String(v.type || 'outro').toLowerCase();
      typeCounts[tk] = (typeCounts[tk] || 0) + 1;
    });
    var typeKeys = Object.keys(typeCounts);
    vTypeSelect.innerHTML = '<option value="all">Todos os Tipos (' + vehicles.length + ')</option>';
    typeKeys.forEach(function (tk) {
      var opt = document.createElement('option');
      opt.value = tk;
      opt.textContent = (TYPE_LABELS[tk] || DataBridge.formatCategory(tk)) + ' (' + typeCounts[tk] + ')';
      vTypeSelect.appendChild(opt);
    });

    // Popula disciplinas de ferramentas forenses
    var tDiscSelect = $('catalog-tool-discipline');
    if (tDiscSelect) {
      var discs = DataBridge.getToolDisciplines();
      tDiscSelect.innerHTML = '<option value="all">Todas as Disciplinas</option>' +
        '<option value="basic">🛡️ Básico (Posto • Sem. 1)</option>';
      discs.forEach(function (disc) {
        var opt = document.createElement('option');
        opt.value = disc.id;
        opt.textContent = (disc.icon ? (disc.icon + ' ') : '') + disc.name + ' (Sem. ' + (disc.weekUnlock || 2) + ')';
        tDiscSelect.appendChild(opt);
      });
    }

    state.catalogMode = 'items';
    state.catalogLimit = 120;
    state.vehicleCatalogLimit = 36;
    $('catalog-search').value = '';
    $('catalog-category').value = 'all';
    $('catalog-status').value = 'all';
    $('catalog-vehicle-type').value = 'all';
    $('catalog-license-class').value = 'all';
    if ($('catalog-tool-week')) $('catalog-tool-week').value = 'all';
    if ($('catalog-tool-discipline')) $('catalog-tool-discipline').value = 'all';
    updateCatalogModeTabs();
    renderCatalogGrid();

    $('modal-catalog').classList.remove('hidden');
  }

  function updateCatalogModeTabs() {
    var btns = document.querySelectorAll('.cat-mode-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-mode') === state.catalogMode);
    }
    var isItems = state.catalogMode === 'items';
    var isVehicles = state.catalogMode === 'vehicles';
    var isTools = state.catalogMode === 'tools';
    $('catalog-category').style.display = isItems ? '' : 'none';
    $('catalog-status').style.display = isItems ? '' : 'none';
    $('catalog-vehicle-type').style.display = isVehicles ? '' : 'none';
    $('catalog-license-class').style.display = isVehicles ? '' : 'none';
    if ($('catalog-tool-week')) $('catalog-tool-week').style.display = isTools ? '' : 'none';
    if ($('catalog-tool-discipline')) $('catalog-tool-discipline').style.display = isTools ? '' : 'none';
  }

  function getItemLegalityStatus(it) {
    if (it.alwaysIllegal || it.isContraband || it.contraband) return 'contraband';
    if (it.category === 'armas' || it.category === 'quimicos' || it.category === 'luxo' || it.category === 'eletronicos') return 'restricted';
    return 'legal';
  }

  function renderCatalogGrid() {
    var query = ($('catalog-search').value || '').trim().toLowerCase();
    var grid = $('catalog-grid');
    grid.innerHTML = '';

    if (state.catalogMode === 'items') {
      var cat = $('catalog-category').value;
      var st = $('catalog-status').value;
      var currentDay = state.dayData ? state.dayData.day : null;
      var items = DataBridge.getItems().filter(function (it) {
        if (cat !== 'all' && it.category !== cat) return false;
        if (st === 'timed_allow') {
          if (it.tempPolicy !== 'timed_allow') return false;
        } else if (st === 'timed_ban') {
          if (it.tempPolicy !== 'timed_ban') return false;
        } else if (st !== 'all' && getItemLegalityStatus(it) !== st) {
          return false;
        }
        if (query) {
          var hay = ((it.name || '') + ' ' + (it.category || '') + ' ' + (it.sub || '') + ' ' + (it.smell || '') + ' ' + (it.desc || '') + ' ' + (it.tempReason || '')).toLowerCase();
          if (hay.indexOf(query) === -1) return false;
        }
        return true;
      });

      $('catalog-results-count').textContent = items.length.toLocaleString('pt-BR') + ' itens encontrados';
      var slice = items.slice(0, state.catalogLimit);
      var frag = document.createDocumentFragment();

      slice.forEach(function (it) {
        var leg = getItemLegalityStatus(it);
        var tBadge = getItemTempBadge(it, currentDay);
        var card = document.createElement('div');
        var cardStatusCls = tBadge ? ('status-' + tBadge.policy) : ('status-' + leg);
        card.className = 'cat-card ' + cardStatusCls;
        var legTxt = leg === 'contraband' ? 'SEMPRE ILEGAL' : (leg === 'restricted' ? 'SUJEITO A DECRETO' : 'COMUM / LEGAL');
        var legTag = leg === 'contraband' ? 'undeclared' : (leg === 'restricted' ? 'sealed' : 'declared');

        var tempTagHtml = '';
        if (tBadge) {
          var badgeCls = tBadge.policy === 'timed_allow'
            ? (tBadge.expired ? 'temp-expired' : 'temp-allow')
            : 'temp-ban';
          var suffix = '';
          if (currentDay != null) {
            if (tBadge.policy === 'timed_allow' && tBadge.expired) suffix = ' (EXPIRADO)';
            else if (tBadge.active) suffix = ' (ATIVO HOJE)';
          }
          tempTagHtml = '<span class="item-tag ' + badgeCls + '">' + escapeHtml(tBadge.label + suffix) + '</span>';
        }

        card.innerHTML =
          '<div class="cat-card-head">' +
            '<span class="cat-card-ico">' + escapeHtml(it.icon || '📦') + '</span>' +
            '<div><div class="cat-card-title">' + escapeHtml(it.name) + '</div>' +
            '<div class="cat-card-sub">' + escapeHtml(DataBridge.formatCategory(it.category)) + ' • ' + formatWeight(it.weight) + '</div></div>' +
          '</div>' +
          (it.desc ? '<div class="cat-card-sub" style="color:#c9c4b8;line-height:1.35;">' + escapeHtml(it.desc) + '</div>' : '') +
          (tBadge && tBadge.reason ? '<div class="cat-card-sub" style="color:#f0d48b;line-height:1.3;">📋 ' + escapeHtml(tBadge.reason) + '</div>' : '') +
          '<div class="cat-card-tags">' +
            '<span class="item-tag ' + legTag + '">' + legTxt + '</span>' +
            tempTagHtml +
            (it.smell && it.smell !== 'nenhum' ? '<span class="item-tag hidden-item">🐕 ' + escapeHtml(it.smell) + '</span>' : '') +
            (it.metal ? '<span class="item-tag xray-hint">☢️ Metal</span>' : '') +
            (it.organic ? '<span class="item-tag declared">🌿 Orgânico</span>' : '') +
          '</div>';
        frag.appendChild(card);
      });

      grid.appendChild(frag);
      if (items.length > state.catalogLimit) {
        var moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'btn btn-gold';
        moreBtn.style.gridColumn = '1 / -1';
        moreBtn.textContent = 'CARREGAR MAIS ITENS (' + (items.length - state.catalogLimit) + ' restantes)';
        moreBtn.addEventListener('click', function () {
          state.catalogLimit += 180;
          renderCatalogGrid();
        });
        grid.appendChild(moreBtn);
      }
      return;
    }

    if (state.catalogMode === 'decrees') {
      var decrees = DataBridge.getDecrees().filter(function (d) {
        if (!query) return true;
        var hay = ((d.title || '') + ' ' + (d.description || '') + ' ' + (d.code || '') + ' ' + (d.shortLabel || '')).toLowerCase();
        return hay.indexOf(query) !== -1;
      });
      $('catalog-results-count').textContent = decrees.length + ' decretos encontrados';
      decrees.forEach(function (d) {
        var act = normalizeAction(d.severity || 'deny');
        var card = document.createElement('div');
        card.className = 'cat-card status-' + (act === 'confiscate' ? 'contraband' : 'restricted');
        card.innerHTML =
          '<div class="cat-card-head"><div>' +
            '<div class="cat-card-title">' + escapeHtml((d.code ? '[' + d.code + '] ' : '') + d.title) + '</div>' +
            '<div class="cat-card-sub" style="color:#d2ccc0;margin-top:3px;">' + escapeHtml(d.description || d.shortLabel || '') + '</div>' +
          '</div></div>' +
          '<div class="cat-card-tags"><span class="decree-badge ' + (act === 'confiscate' ? 'confiscate' : 'deny') + '">' + (act === 'confiscate' ? 'CONFISCAR' : 'REJEITAR') + '</span></div>';
        grid.appendChild(card);
      });
      return;
    }

    if (state.catalogMode === 'vehicles') {
      var vType = $('catalog-vehicle-type').value;
      var vClass = $('catalog-license-class').value;
      var palettePreview = ['#637052', '#526575', '#8c5a44', '#6b675c', '#45594c', '#7c6b4b'];

      var vehicles = DataBridge.getVehicles().filter(function (v) {
        var reqCls = inferLicenseFromVehicle(v);
        var yr = inferYearFromVehicle(v);
        if (vType !== 'all' && String(v.type || '').toLowerCase() !== vType) return false;
        if (vClass !== 'all' && reqCls !== vClass) return false;
        if (query) {
          var hay = ((v.name || '') + ' ' + (v.make || '') + ' ' + (v.typeName || '') + ' ' + (v.type || '') + ' ' + yr + ' ' + reqCls).toLowerCase();
          if (hay.indexOf(query) === -1) return false;
        }
        return true;
      });

      $('catalog-results-count').textContent = vehicles.length + ' veículos encontrados';
      var vSlice = vehicles.slice(0, state.vehicleCatalogLimit);
      var vFrag = document.createDocumentFragment();

      vSlice.forEach(function (v, idx) {
        var reqCls = inferLicenseFromVehicle(v);
        var yr = inferYearFromVehicle(v);
        var previewColor = palettePreview[idx % palettePreview.length];
        var card = document.createElement('div');
        card.className = 'cat-card status-legal';
        var compNames = (v.compartments || []).map(function (c) { return c.name + (c.hidden ? ' (oculto)' : ''); }).join(', ');
        card.innerHTML =
          '<div class="cat-vehicle-svg">' + DataBridge.renderVehicleSVG({ archetype: v, colorHex: previewColor, plate: 'KRV-' + yr }, {}) + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<div class="cat-card-title">' + escapeHtml(v.name) + ' <small style="color:#c9b892;">(' + escapeHtml(yr) + ')</small></div>' +
            '<span class="cat-cnh-pill">CNH ' + escapeHtml(reqCls) + '</span>' +
          '</div>' +
          '<div class="cat-card-sub">' + escapeHtml(v.typeName || v.type) + ' • Tara: ' + formatWeight(v.baseWeight) + ' • Máx: ' + formatWeight(v.maxWeight) + '</div>' +
          '<div class="cat-card-sub">Compartimentos: ' + escapeHtml(compNames) + '</div>';
        vFrag.appendChild(card);
      });

      grid.appendChild(vFrag);
      if (vehicles.length > state.vehicleCatalogLimit) {
        var moreVBtn = document.createElement('button');
        moreVBtn.type = 'button';
        moreVBtn.className = 'btn btn-gold';
        moreVBtn.style.gridColumn = '1 / -1';
        moreVBtn.textContent = 'CARREGAR MAIS VEÍCULOS (' + (vehicles.length - state.vehicleCatalogLimit) + ' restantes)';
        moreVBtn.addEventListener('click', function () {
          state.vehicleCatalogLimit += 48;
          renderCatalogGrid();
        });
        grid.appendChild(moreVBtn);
      }
      return;
    }

    if (state.catalogMode === 'tools') {
      var wkFilter = $('catalog-tool-week') ? $('catalog-tool-week').value : 'all';
      var discFilter = $('catalog-tool-discipline') ? $('catalog-tool-discipline').value : 'all';
      var allToolsList = DataBridge.getBasicTools().concat(DataBridge.getForensicTools());

      var filteredTools = allToolsList.filter(function (t) {
        var wk = Number(t.weekUnlock) || 1;
        if (wkFilter !== 'all' && String(wk) !== wkFilter) return false;
        if (discFilter !== 'all' && t.discipline !== discFilter) return false;
        if (query) {
          var disc = DataBridge.getDisciplineById(t.discipline);
          var hay = ((t.name || '') + ' ' + (t.shortName || '') + ' ' + (t.description || '') + ' ' + (t.clueHint || '') + ' ' + (t.target || '') + ' ' + (t.anomalyTitle || '') + ' ' + (t.anomalyDetail || '') + ' ' + (disc.name || '') + ' semana ' + wk).toLowerCase();
          if (hay.indexOf(query) === -1) return false;
        }
        return true;
      });

      $('catalog-results-count').textContent = filteredTools.length + ' meios de inspeção encontrados';
      var tFrag = document.createDocumentFragment();

      filteredTools.forEach(function (t) {
        var isBasic = t.discipline === 'basic';
        var disc = DataBridge.getDisciplineById(t.discipline);
        var wk = Number(t.weekUnlock) || 1;
        var sev = normalizeAction(t.anomalySeverity || 'confiscate');
        var sevBadge = sev === 'confiscate' ? 'CONFISCAR' : 'REJEITAR';
        var cost = Number(t.energyCost) || 0;

        var card = document.createElement('div');
        card.className = 'cat-card cat-tool-card' + (isBasic ? ' cat-tool-basic' : '');
        card.style.setProperty('--disc-color', disc.color || '#0284c7');

        card.innerHTML =
          '<div class="cat-card-head">' +
            '<span class="cat-card-ico">' + escapeHtml(t.icon || '🔬') + '</span>' +
            '<div>' +
              '<div class="cat-card-title">' + escapeHtml(t.name) + '</div>' +
              '<div class="cat-card-sub">Alvo: ' + escapeHtml(t.target || 'Veículo / Documentos') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="cat-card-tags">' +
            '<span class="tool-disc-pill" style="--disc-color:' + escapeHtml(disc.color || '#475569') + '">' + escapeHtml((disc.icon || '🔬') + ' ' + disc.name) + '</span>' +
            '<span class="tool-week-pill">' + (isBasic ? 'SEMANA 1 • BÁSICO' : ('SEMANA ' + wk + (t.dayUnlock ? (' • DIA ' + t.dayUnlock) : ''))) + '</span>' +
            '<span class="tool-cost-pill">⚡' + (cost === 0 ? 'GRÁTIS' : cost) + '</span>' +
          '</div>' +
          (t.description ? ('<div class="cat-card-sub" style="color:#d6d1c4;line-height:1.35;">' + escapeHtml(t.description) + '</div>') : '') +
          (t.clueHint ? ('<div class="tool-cat-hint">👁️ Quando usar: ' + escapeHtml(t.clueHint) + '</div>') : '') +
          '<div class="tool-cat-detect">' +
            '<strong>Detecta: ' + escapeHtml(t.anomalyTitle || 'Anomalia Forense') + '</strong>' +
            (t.anomalyDetail ? (' — ' + escapeHtml(t.anomalyDetail)) : '') +
            ' <span class="decree-badge ' + (sev === 'confiscate' ? 'confiscate' : 'deny') + '" style="margin-left:4px;">' + sevBadge + '</span>' +
          '</div>';

        tFrag.appendChild(card);
      });

      grid.appendChild(tFrag);
    }
  }

  function renderDecreesModalContentHtml() {
    var d = state.dayData;
    var tempBlock = '';
    if ((d.tempAmnesties && d.tempAmnesties.length) || (d.tempFlashBans && d.tempFlashBans.length) || (d.timedExpiredRecently && d.timedExpiredRecently.length)) {
      tempBlock = '<div class="np-temp-rules-panel" style="margin-top:0;">' +
        '<div class="np-temp-rules-hdr">' +
          '<span>⏳ REGRAS TEMPORÁRIAS & PROIBIÇÕES RELÂMPAGO</span>' +
          '<span class="np-temp-rules-day">DIA ' + escapeHtml(d.day) + '</span>' +
        '</div>' +
        '<div class="np-temp-rules-grid">' + renderTempRulesBoardHtml(d, state.currentNewspaperEdition || d.newspaper) + '</div>' +
      '</div>';
    }

    var wantedHtml = '';
    var wListModal = (Array.isArray(d.wantedList) && d.wantedList.length) ? d.wantedList : (d.wanted ? [d.wanted] : []);
    if (wListModal.length) {
      wantedHtml = '<div class="wanted-poster" style="margin-top:8px;">' +
        '<div class="wanted-header" style="font-size:16px;">PROCURADOS PELO ESTADO (' + wListModal.length + '/20) • CONFISCAR</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:8px;max-height:280px;overflow-y:auto;text-align:left;">' +
          wListModal.map(function (w, wi) {
            return '<div style="display:flex;gap:8px;align-items:center;background:rgba(0,0,0,0.06);padding:6px;border:1px solid rgba(153,27,27,0.3);border-radius:3px;">' +
              '<div class="wanted-portrait-box" style="width:52px;height:60px;margin:0;flex-shrink:0;">' + DataBridge.renderPortraitSVG(w) + '</div>' +
              '<div style="font-size:10.5px;line-height:1.3;font-family:Courier New,monospace;">' +
                '<strong style="color:#7f1d1d;">#' + (wi + 1) + ' ' + escapeHtml(w.name) + '</strong><br>' +
                escapeHtml(w.crime || 'Crimes contra o Estado') + '<br>' +
                'Pista: <strong>' + escapeHtml(w.plateHint || 'Compare o rosto!') + '</strong> • <strong>R$ ' + (w.reward || 120) + '</strong>' +
              '</div></div>';
          }).join('') +
        '</div></div>';
    }
    return tempBlock + renderDecreesHtml(d.decrees) + wantedHtml;
  }

  function openQuickDecreesModal() {
    if (!state.dayData) return;
    getAudio().playPaper();
    $('modal-decrees-body').innerHTML = renderDecreesModalContentHtml();
    $('modal-decrees').classList.remove('hidden');
  }

  /* ========================================================================
     17B. MODAL DE JORNAL COMPLETO (A VOZ DE KRAVÓVIA — 1.000.000+ VARIAÇÕES)
     ======================================================================== */
  function formatCensoredHtml(text) {
    var safe = escapeHtml(text || '');
    // Converte marcações [CENSURADO...], [REDIGIDO...], [APAGADO...] ou blocos ████ em tarjas pretas autênticas
    return safe
      .replace(/\[((?:CENSURADO|REDIGIDO|APAGADO|CLASSIFICADO|OMITIDO)[^\]]*)\]/gi, function (m, inner) {
        return '<span class="censor-bar" title="' + inner + '">██████████</span>';
      })
      .replace(/(█{3,})/g, '<span class="censor-bar" title="Trecho censurado">$1</span>');
  }

  function getActiveNewspaperDayData() {
    if (state.dayData) return state.dayData;
    if (!state.previewDayData) {
      var saved = loadSavedProgress();
      var previewDayNum = (saved && saved.day >= 1) ? saved.day : 1;
      state.previewDayData = buildDayData(previewDayNum);
    }
    return state.previewDayData;
  }

  function openNewspaperModal() {
    var d = getActiveNewspaperDayData();
    if (!state.currentNewspaperEdition) {
      state.currentNewspaperEdition = d.newspaper || DataBridge.generateNewspaperEdition(d.raw || d, state.newspaperSeedOffset);
    }
    getAudio().playPaper();
    renderFullNewspaperModal(d, state.currentNewspaperEdition, false);
    $('modal-newspaper').classList.remove('hidden');
  }

  function printExtraNewspaperEdition() {
    var d = getActiveNewspaperDayData();
    state.newspaperSeedOffset += 1;
    state.currentNewspaperEdition = DataBridge.generateNewspaperEdition(d.raw || d, state.newspaperSeedOffset);
    getAudio().playPaper();
    renderFullNewspaperModal(d, state.currentNewspaperEdition, true);
  }

  function renderFullNewspaperModal(dayData, edition, animatePrint) {
    var d = dayData || { day: 1, date: computeDateStr(1) };
    var ed = edition || DataBridge.generateNewspaperEdition(d.raw || d, state.newspaperSeedOffset);
    var vInfo = DataBridge.getNewspaperVariations();

    var main = ed.mainArticle || {};
    var weird = ed.weirdReport || {};
    var econ = ed.economyBrief || {};
    var letter = ed.citizenLetter || {};
    var weather = ed.weatherLie || {};
    var horo = ed.horoscope || {};
    var classifieds = Array.isArray(ed.classifieds) ? ed.classifieds : [];

    var extraTag = state.newspaperSeedOffset > 0 ? (' • EDIÇÃO EXTRA #' + state.newspaperSeedOffset) : '';
    var varStr = vInfo.formattedTotal || (vInfo.total ? vInfo.total.toLocaleString('pt-BR') + '+' : '1.000.000+');
    var edRaw = ed.editionNumber || d.edition || (400 + (d.day || 1));
    var edFormatted = String(edRaw).toUpperCase().indexOf('EDIÇÃO') >= 0
      ? String(edRaw)
      : ('EDIÇÃO OFICIAL Nº ' + edRaw + extraTag);

    if ($('np-modal-variations')) {
      $('np-modal-variations').textContent = '🖨️ ' + varStr + ' variações tipográficas possíveis';
    }
    if ($('np-modal-edition')) {
      $('np-modal-edition').textContent = edFormatted;
    }
    if ($('np-modal-motto')) {
      $('np-modal-motto').textContent = ed.motto || '“ORDEM, AÇO E SILÊNCIO”';
    }
    if ($('np-modal-date')) {
      $('np-modal-date').textContent = ed.dateStr || d.date || computeDateStr(d.day || 1);
    }
    if ($('np-modal-day-tag')) {
      $('np-modal-day-tag').textContent = 'ÓRGÃO OFICIAL DO PARTIDO • DIA ' + (d.day || 1);
    }
    if ($('np-modal-price-tag')) {
      $('np-modal-price-tag').textContent = ed.priceLabel || 'PREÇO: R$ 2 (OU 1 DENÚNCIA DE VIZINHO)';
    }
    if ($('np-modal-variations-sub')) {
      $('np-modal-variations-sub').textContent = 'VARIAÇÕES: ' + varStr;
    }

    var parsedScore = main.stupidityScore !== undefined
      ? Number(main.stupidityScore)
      : (typeof main.stupidityIndex === 'number' ? main.stupidityIndex : parseInt(String(main.stupidityIndex || '92'), 10));
    var stScore = Math.max(0, Math.min(100, isNaN(parsedScore) ? 92 : parsedScore));
    var stDisplay = (typeof main.stupidityIndex === 'string' && main.stupidityIndex.trim())
      ? main.stupidityIndex
      : (stScore + '/100');

    var mainBodyHtml = '';
    if (Array.isArray(main.paragraphs) && main.paragraphs.length) {
      mainBodyHtml = main.paragraphs.map(function (p) {
        return '<p style="margin-bottom:7px;">' + escapeHtml(p) + '</p>';
      }).join('');
    } else {
      mainBodyHtml = '<p>' + escapeHtml(main.body || d.subhead || 'O Ministério reforça que questionar o regulamento constitui atraso na fila.') + '</p>';
    }

    var mainSectionHtml =
      '<section class="bs-main-article">' +
        '<div class="bs-main-top">' +
          '<span class="bs-kicker">' + escapeHtml(main.kicker || 'DECISÃO SUPREMA DO GABINETE') + '</span>' +
          '<div class="stupidity-meter-box" title="Índice de Estupidez Burocrática calculado clandestinamente">' +
            '<span>ESTUPIDEZ: ' + escapeHtml(stDisplay) + '</span>' +
            '<div class="stupidity-bar"><div class="stupidity-bar-fill" style="width:' + stScore + '%"></div></div>' +
          '</div>' +
        '</div>' +
        '<h2 class="bs-main-headline">' + escapeHtml(main.headline || d.headline || 'DECRETO OFICIAL DO DIA') + '</h2>' +
        (main.lead ? ('<p class="bs-main-lead">' + escapeHtml(main.lead) + '</p>') : '') +
        '<div class="bs-main-cols">' +
          '<div class="bs-main-body">' + mainBodyHtml + '</div>' +
          '<blockquote class="bs-minister-quote">' +
            '<small>🎙️ DECLARAÇÃO DO MINISTÉRIO</small>' +
            escapeHtml(main.ministerQuote || '“A lógica é um luxo burguês que Kravóvia superou com sucesso.”') +
          '</blockquote>' +
        '</div>' +
      '</section>';

    var weirdAndEconHtml =
      '<div class="bs-columns-2">' +
        '<section class="bs-box">' +
          '<div class="bs-box-title">' +
            '<span>🤡 REPORTAGEM BIZARRA DO PAÍS</span>' +
            '<span class="np-city-chip">' + escapeHtml((weird.city || 'INTERIOR').toUpperCase()) + '</span>' +
          '</div>' +
          '<h3 class="bs-sub-headline">' + escapeHtml(weird.headline || 'Episódio insólito registrado na província') + '</h3>' +
          '<p class="bs-paragraph">' + escapeHtml(weird.body || 'Autoridades locais seguem investigando com extrema seriedade burocrática.') + '</p>' +
        '</section>' +
        '<section class="bs-box">' +
          '<div class="bs-box-title"><span>📉 MILAGRE ESTATÍSTICO DA ECONOMIA</span></div>' +
          '<h3 class="bs-sub-headline">' + escapeHtml(econ.headline || 'Metas quinquenais batidas em apenas 3 horas') + '</h3>' +
          '<p class="bs-paragraph">' + escapeHtml(econ.body || 'Os números foram ajustados à mão pelo Departamento de Otimismo.') + '</p>' +
          (econ.officialLie ? ('<div class="np-official-lie">★ VERDADE OFICIAL: ' + escapeHtml(econ.officialLie) + '</div>') : '') +
        '</section>' +
      '</div>';

    var tempRulesHtml =
      '<section class="np-temp-rules-panel" style="margin-top:0;">' +
        '<div class="np-temp-rules-hdr">' +
          '<span>⏳ QUADRO OFICIAL DE LIBERAÇÕES TEMPORÁRIAS & ⚡ PROIBIÇÕES RELÂMPAGO</span>' +
          '<span class="np-temp-rules-day">REFERÊNCIA: DIA ' + escapeHtml(d.day || 1) + '</span>' +
        '</div>' +
        '<div class="np-temp-rules-grid">' + renderTempRulesBoardHtml(d, ed) + '</div>' +
      '</section>';

    var letterSender = letter.sender || ((letter.author || 'Cidadão Anônimo') + (letter.city ? (', ' + letter.city) : ''));
    var letterText = letter.text || letter.body || 'Escrevo para agradecer ao Partido pelo [CENSURADO] recebido ontem.';

    var weatherActual = weather.actualWeather || (d.weather && d.weather.label) || 'Neblina gelada';
    var weatherOfficial = weather.officialForecast || (weather.fakeTemp ? (weather.fakeTemp + ' — ' + (weather.headline || 'Céu perfeito')) : (weather.headline || 'Sol perfeito de 23°C'));
    var weatherForecastBody = weather.forecast || weather.body || '';
    var weatherWarning = weather.warning || weather.advisory || 'Reclamar de hipotermia em dia oficialmente ensolarado gera multa.';

    var horoSignLabel = horo.sign || horo.signsLabel || 'Burocrata em Ascensão';
    var horoMainText = horo.text || horo.prediction || 'Hoje os astros favorecem carimbos firmes, desconfiança cívica e conferência rigorosa de datas.';
    var horoExtraHtml = '';
    if (Array.isArray(horo.featuredSigns) && horo.featuredSigns.length) {
      horoExtraHtml += '<div style="display:flex;flex-direction:column;gap:3px;font-size:10px;border-top:1px dashed #7b715e;padding-top:4px;">' +
        horo.featuredSigns.slice(0, 3).map(function (fs) {
          return '<div><strong>' + escapeHtml(fs.sign || '') + ':</strong> ' + escapeHtml(fs.text || '') + '</div>';
        }).join('') +
      '</div>';
    }
    if (horo.luckyTip) {
      horoExtraHtml += '<div style="font-size:9.5px;font-weight:800;color:#4a3c24;">🍀 ' + escapeHtml(horo.luckyTip) + '</div>';
    }

    var letterWeatherHoroHtml =
      '<div class="bs-columns-3">' +
        '<section class="bs-box bs-letter-box">' +
          '<div class="bs-box-title"><span>✉️ CARTA DO LEITOR (CENSURADA)</span></div>' +
          '<p class="bs-letter-text">' + formatCensoredHtml(letterText) + '</p>' +
          '<div class="bs-letter-author">— ' + escapeHtml(letterSender) + '</div>' +
          '<div class="bs-censor-stamp">⬛ ' + escapeHtml(letter.censorNote || 'CENSURA ESTATAL: Remetente convocado para esclarecimentos voluntários.') + '</div>' +
        '</section>' +
        '<section class="bs-box">' +
          '<div class="bs-box-title"><span>🌦️ PREVISÃO DO TEMPO MENTIROSA</span></div>' +
          '<div class="bs-weather-compare">' +
            '<div class="bs-weather-cell"><small>Realidade na Guarita</small><strong>' + escapeHtml(String(weatherActual).toUpperCase()) + '</strong></div>' +
            '<div class="bs-weather-cell official"><small>Boletim Oficial</small><strong>' + escapeHtml(weatherOfficial) + '</strong></div>' +
          '</div>' +
          (weatherForecastBody ? ('<p class="bs-paragraph" style="font-size:10.5px;">' + escapeHtml(weatherForecastBody) + '</p>') : '') +
          '<div class="bs-weather-warn">⚠️ ' + escapeHtml(weatherWarning) + '</div>' +
        '</section>' +
        '<section class="bs-box">' +
          '<div class="bs-box-title"><span>🔮 HORÓSCOPO ESTATAL</span></div>' +
          '<span class="bs-horoscope-sign">★ ' + escapeHtml(horoSignLabel) + '</span>' +
          '<p class="bs-paragraph">' + escapeHtml(horoMainText) + '</p>' +
          horoExtraHtml +
        '</section>' +
      '</div>';

    var classifiedCardsHtml = classifieds.length
      ? classifieds.map(function (cl) {
          if (typeof cl === 'string') {
            return '<div class="bs-classified-item">' + escapeHtml(cl) + '</div>';
          }
          if (cl && typeof cl === 'object') {
            var cCat = cl.category || cl.kicker || '';
            var cTitle = cl.title || '';
            var cHeader = cCat && cTitle ? ('[' + cCat + '] ' + cTitle) : (cTitle || cCat);
            var cText = cl.text || cl.body || cl.desc || '';
            var cContact = cl.contact || cl.price || '';
            return '<div class="bs-classified-item">' +
              (cHeader ? ('<strong>' + escapeHtml(cHeader) + '</strong>') : '') +
              escapeHtml(cText) +
              (cContact ? ('<div style="margin-top:2px;font-weight:900;color:#4a3c26;">' + escapeHtml(cContact) + '</div>') : '') +
            '</div>';
          }
          return '';
        }).join('')
      : '<div class="bs-classified-item"><strong>AVISO</strong>Classificados suspensos temporariamente por excesso de sinceridade.</div>';

    var classifiedsSectionHtml =
      '<section class="bs-box">' +
        '<div class="bs-box-title"><span>📌 CLASSIFICADOS & ANÚNCIOS DA REPÚBLICA</span><span style="font-family:Courier New,monospace;font-size:10px;">APROVADOS PELO CENSOR</span></div>' +
        '<div class="bs-classifieds-grid">' + classifiedCardsHtml + '</div>' +
      '</section>';

    var npPropSeed = 'NP-PROP|' + (d.day || 1) + '|' + state.newspaperSeedOffset + '|' + (ed.editionNumber || 401);
    var npPropPair = DataBridge.generatePropagandaPair(npPropSeed, 'any');
    var npPro = npPropPair.pro || DataBridge.generatePropaganda({ side: 'pro', seed: npPropSeed + '|P' });
    var npAnti = npPropPair.anti || DataBridge.generatePropaganda({ side: 'anti', seed: npPropSeed + '|A' });

    var propagandaInterceptHtml =
      '<section class="bs-box bs-propaganda-box">' +
        '<div class="bs-box-title">' +
          '<span>📢 TRANSMISSÃO &amp; PANFLETO INTERCEPTADO</span>' +
          '<button type="button" class="btn btn-xs btn-propaganda btn-np-open-propaganda">📢 ABRIR MURAL COMPLETO</button>' +
        '</div>' +
        '<div class="bs-prop-grid">' +
          '<article class="bs-prop-card pro">' +
            '<div class="bs-prop-top">' +
              '<span class="bs-prop-tag">' + escapeHtml(npPro.sideLabel || '★ A FAVOR DE KRAVÓVIA') + '</span>' +
              '<span>' + escapeHtml(formatPropagandaToneBadge(npPro.tone, npPro.toneLabel)) + '</span>' +
            '</div>' +
            '<h4 class="bs-prop-headline">' + escapeHtml(npPro.headline || '') + '</h4>' +
            '<p class="bs-prop-body">' + escapeHtml(npPro.body || '') + '</p>' +
            '<div class="bs-prop-slogan">“' + escapeHtml(npPro.slogan || '') + '”</div>' +
            '<div class="bs-prop-meta">' +
              '<span>' + escapeHtml(npPro.sender || 'Ministério da Verdade') + '</span>' +
              '<span>' + escapeHtml(npPro.formatLabel || 'CARTAZ ESTATAL') + '</span>' +
            '</div>' +
          '</article>' +
          '<article class="bs-prop-card anti">' +
            '<div class="bs-prop-top">' +
              '<span class="bs-prop-tag">' + escapeHtml(npAnti.sideLabel || '✊ CONTRA O REGIME') + '</span>' +
              '<span>' + escapeHtml(formatPropagandaToneBadge(npAnti.tone, npAnti.toneLabel)) + '</span>' +
            '</div>' +
            '<h4 class="bs-prop-headline">' + escapeHtml(npAnti.headline || '') + '</h4>' +
            '<p class="bs-prop-body">' + escapeHtml(npAnti.body || '') + '</p>' +
            '<div class="bs-prop-slogan">“' + escapeHtml(npAnti.slogan || '') + '”</div>' +
            '<div class="bs-prop-meta">' +
              '<span>' + escapeHtml(npAnti.sender || 'Rádio Pirata') + '</span>' +
              '<span>' + escapeHtml(npAnti.formatLabel || 'PANFLETO CLANDESTINO') + '</span>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>';

    $('np-modal-body').innerHTML =
      mainSectionHtml +
      weirdAndEconHtml +
      tempRulesHtml +
      letterWeatherHoroHtml +
      propagandaInterceptHtml +
      classifiedsSectionHtml;

    if ($('np-modal-scroll')) {
      $('np-modal-scroll').scrollTop = 0;
    }

    var sheet = $('np-modal-sheet');
    if (sheet && animatePrint) {
      sheet.classList.remove('print-flash');
      void sheet.offsetWidth;
      sheet.classList.add('print-flash');
    }
  }

  /* ========================================================================
     17B. PROPAGANDAS POLÍTICAS SATÍRICAS (TICKER AO VIVO + MURAL 50/50)
     ======================================================================== */
  function getPropagandaToneIcon(tone) {
    if (tone === 'chantagem') return '💀';
    if (tone === 'influencia') return '🧠';
    if (tone === 'zombaria') return '🤡';
    if (tone === 'ameaca') return '⚠️';
    return '📢';
  }

  function formatPropagandaToneBadge(tone, toneLabel) {
    var ico = getPropagandaToneIcon(tone);
    var lbl = toneLabel || (tone ? String(tone).toUpperCase() : 'PROPAGANDA');
    return ico + ' ' + lbl;
  }

  function nextPropagandaSeed(tag) {
    state.propagandaSeedCounter = (state.propagandaSeedCounter || 0) + 1;
    return String(tag || 'PROP') + '|' + state.day + '|' + state.vehicleIndex + '|' + state.propagandaSeedCounter + '|' + Date.now();
  }

  function getCurrentTickerVehicleKey() {
    var dNum = (state.dayData && state.dayData.day) || state.day || 1;
    return 'D' + dNum + '-V' + state.vehicleIndex;
  }

  function updateLivePropagandaTickerForVehicle(vehicleIdx) {
    var idx = Math.max(0, parseInt(vehicleIdx, 10) || 0);
    // Garante equilíbrio rigoroso 50/50 em blocos de 2 veículos (ordem embaralhada a cada par)
    if (idx % 2 === 0) {
      state.propagandaTickerSideOrder = Math.random() < 0.5 ? ['pro', 'anti'] : ['anti', 'pro'];
    }
    var side = state.propagandaTickerSideOrder[idx % 2] || (idx % 2 === 0 ? 'pro' : 'anti');
    var item = DataBridge.generatePropaganda({
      side: side,
      tone: 'any',
      seed: nextPropagandaSeed('TICKER-VEH-' + idx)
    });
    state.propagandaTickerItem = item;
    renderPropagandaTicker(item, true);
  }

  function cyclePropagandaTicker() {
    var currentSide = state.propagandaTickerItem ? state.propagandaTickerItem.side : null;
    // Alternância 50/50 com pequena variação aleatória
    var nextSide = currentSide ? (Math.random() < 0.65 ? (currentSide === 'pro' ? 'anti' : 'pro') : currentSide) : 'any';
    var item = DataBridge.generatePropaganda({
      side: nextSide,
      tone: 'any',
      seed: nextPropagandaSeed('TICKER-MANUAL')
    });
    state.propagandaTickerItem = item;
    getAudio().playClick();
    renderPropagandaTicker(item, true);
  }

  function renderPropagandaTicker(item, animate) {
    var tickerEl = $('propaganda-ticker');
    if (!tickerEl || !item) return;

    var isAnti = item.side === 'anti';
    tickerEl.classList.remove('ticker-pro', 'ticker-anti');
    tickerEl.classList.add(isAnti ? 'ticker-anti' : 'ticker-pro');

    if (animate) {
      tickerEl.classList.remove('ticker-flash');
      void tickerEl.offsetWidth;
      tickerEl.classList.add('ticker-flash');
    }

    var sideBadge = $('ticker-side-badge');
    if (sideBadge) {
      sideBadge.textContent = isAnti
        ? '📻 RÁDIO PIRATA • ✊ CONTRA'
        : '📢 ALTO-FALANTE • ★ A FAVOR';
    }

    var toneBadge = $('ticker-tone-badge');
    if (toneBadge) {
      toneBadge.textContent = formatPropagandaToneBadge(item.tone, item.toneLabel);
    }

    var hlEl = $('ticker-headline');
    if (hlEl) {
      hlEl.textContent = item.headline || 'Transmissão em andamento...';
      hlEl.title = (item.headline || '') + ' — “' + (item.slogan || '') + '”';
    }

    var senderEl = $('ticker-sender');
    if (senderEl) {
      var fmt = item.formatLabel ? ('[' + item.formatLabel + '] ') : '';
      senderEl.textContent = fmt + (item.sender || '') + (item.slogan ? (' • “' + item.slogan + '”') : '');
    }

    var reactBtn = $('btn-ticker-react');
    if (reactBtn) {
      var reactedThisVehicle = state.propagandaTickerReactedKey === getCurrentTickerVehicleKey();
      reactBtn.disabled = reactedThisVehicle;
      reactBtn.classList.toggle('reacted', reactedThisVehicle);
      if (reactedThisVehicle) {
        reactBtn.textContent = isAnti ? '✓ Reportado' : '✓ Aplaudido';
        reactBtn.title = 'Você já reagiu à transmissão deste veículo (aguarde o próximo veículo).';
      } else if (isAnti) {
        reactBtn.textContent = '🔥 Reportar (+2)';
        reactBtn.title = 'Denunciar transmissão subversiva ao Comissário (+2% Lealdade)';
      } else {
        reactBtn.textContent = '👏 Aplaudir (+1)';
        reactBtn.title = 'Aplaudir transmissão estatal (+1% Lealdade)';
      }
    }

    var hudPropBtn = $('btn-hud-propaganda');
    if (hudPropBtn) {
      hudPropBtn.classList.toggle('has-anti-signal', isAnti);
    }
  }

  function reactToPropagandaTicker() {
    var item = state.propagandaTickerItem;
    if (!item) return;
    var vehKey = getCurrentTickerVehicleKey();
    if (state.propagandaTickerReactedKey === vehKey) {
      getAudio().playClick();
      return;
    }

    state.propagandaTickerReactedKey = vehKey;
    var isAnti = item.side === 'anti';
    var delta = isAnti ? 2 : 1;
    state.loyalty = Math.max(0, Math.min(100, (Number(state.loyalty) || 0) + delta));
    updateHUD();

    if (isAnti) {
      getAudio().playStamp();
      setToolLog('RÁDIO PIRATA', 'Interferência rebelde ("' + (item.sender || 'Clandestino') + '") reportada à guarnição! (+2% Lealdade)', 'ok');
    } else {
      getAudio().playClick();
      setToolLog('ALTO-FALANTE', 'Você aplaudiu o comunicado oficial diante das câmeras do posto. (+1% Lealdade)', 'ok');
    }
    renderPropagandaTicker(item, false);
  }

  function updatePropagandaModalStatsUI() {
    var statsEl = $('prop-modal-stats');
    if (!statsEl) return;
    var st = DataBridge.getPropagandaStats();
    var pctPro = st.proPercent != null ? st.proPercent : 50;
    var pctAnti = st.antiPercent != null ? st.antiPercent : 50;
    var fmtTotal = st.formattedTotal || '500.000+';
    var fmtPro = st.formattedPro || '';
    var fmtAnti = st.formattedAnti || '';
    var detail = (fmtPro && fmtAnti)
      ? (pctPro + '% A Favor (' + fmtPro + ') • ' + pctAnti + '% Contra (' + fmtAnti + ') • Total: ' + fmtTotal + ' variações')
      : (pctPro + '% A Favor • ' + pctAnti + '% Contra • Total: ' + fmtTotal + ' variações');
    statsEl.textContent = detail;
  }

  function renderPropagandaPosterSide(prefix, item) {
    if (!item) return;
    var isPro = prefix === 'pro';
    if ($('prop-' + prefix + '-side')) {
      $('prop-' + prefix + '-side').textContent = item.sideLabel || (isPro ? '★ A FAVOR DE KRAVÓVIA' : '✊ CONTRA O REGIME');
    }
    if ($('prop-' + prefix + '-format')) {
      $('prop-' + prefix + '-format').textContent = item.formatLabel || (isPro ? 'CARTAZ ESTATAL' : 'PANFLETO CLANDESTINO');
    }
    if ($('prop-' + prefix + '-tone')) {
      $('prop-' + prefix + '-tone').textContent = formatPropagandaToneBadge(item.tone, item.toneLabel);
    }
    if ($('prop-' + prefix + '-sender')) {
      $('prop-' + prefix + '-sender').textContent = item.sender || (isPro ? 'Ministério da Verdade' : 'Resistência Livre');
    }
    if ($('prop-' + prefix + '-headline')) {
      $('prop-' + prefix + '-headline').textContent = item.headline || '';
    }
    if ($('prop-' + prefix + '-body')) {
      $('prop-' + prefix + '-body').textContent = item.body || '';
    }
    if ($('prop-' + prefix + '-slogan')) {
      $('prop-' + prefix + '-slogan').textContent = '“' + (item.slogan || '') + '”';
    }
    if ($('prop-' + prefix + '-footer')) {
      $('prop-' + prefix + '-footer').textContent = item.footer || '';
    }
    if ($('prop-' + prefix + '-id')) {
      $('prop-' + prefix + '-id').textContent = item.id || (isPro ? 'PROP-PRO' : 'PROP-ANTI');
    }
  }

  function renderPropagandaDuel(pair, animate) {
    if (!pair) return;
    state.propagandaCurrentPair = pair;
    renderPropagandaPosterSide('pro', pair.pro);
    renderPropagandaPosterSide('anti', pair.anti);

    var grid = $('prop-duel-grid');
    if (grid && animate) {
      grid.classList.remove('duel-refresh');
      void grid.offsetWidth;
      grid.classList.add('duel-refresh');
    }
  }

  function generateNewPropagandaDuel(playSound) {
    var tone = state.propagandaToneFilter || 'any';
    var pair = DataBridge.generatePropagandaPair(nextPropagandaSeed('DUEL-' + tone), tone);
    if (playSound) {
      getAudio().playPaper();
    }
    renderPropagandaDuel(pair, true);
  }

  function renderPropagandaBatchGrid(list) {
    var grid = $('prop-batch-grid');
    if (!grid) return;
    var arr = Array.isArray(list) ? list : [];
    state.propagandaBatch = arr;

    var proCount = 0;
    var antiCount = 0;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && arr[i].side === 'anti') antiCount++;
      else proCount++;
    }
    if ($('prop-batch-balance')) {
      $('prop-batch-balance').textContent = proCount + ' ★ PRÓ • ' + antiCount + ' ✊ CONTRA';
    }

    grid.innerHTML = arr.map(function (item, idx) {
      var sideCls = item.side === 'anti' ? 'anti' : 'pro';
      var sideShort = item.side === 'anti' ? '✊ CONTRA' : '★ PRÓ';
      return '<button type="button" class="prop-mini-card ' + sideCls + '" data-prop-batch-idx="' + idx + '" title="Clique para destacar esta peça no Mural acima">' +
        '<div class="prop-mini-top">' +
          '<span class="prop-mini-side">' + sideShort + ' • ' + escapeHtml(item.formatLabel || '') + '</span>' +
          '<span>' + escapeHtml(getPropagandaToneIcon(item.tone)) + '</span>' +
        '</div>' +
        '<div class="prop-mini-headline">' + escapeHtml(item.headline || '') + '</div>' +
        '<div class="prop-mini-slogan">“' + escapeHtml(item.slogan || '') + '”</div>' +
      '</button>';
    }).join('');
  }

  function generatePropagandaBatchList(playSound) {
    var tone = state.propagandaToneFilter || 'any';
    var list = DataBridge.generatePropagandaBatch(6, {
      side: 'any',
      tone: tone,
      seed: nextPropagandaSeed('BATCH-' + tone)
    });
    if (playSound) {
      getAudio().playPaper();
      getAudio().playClick();
    }
    renderPropagandaBatchGrid(list);
  }

  function setPropagandaToneFilter(tone) {
    var valid = (tone === 'chantagem' || tone === 'influencia' || tone === 'zombaria' || tone === 'ameaca') ? tone : 'any';
    state.propagandaToneFilter = valid;
    var btns = document.querySelectorAll('[data-prop-tone]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-prop-tone') === valid);
    }
    generateNewPropagandaDuel(true);
    generatePropagandaBatchList(false);
  }

  function openPropagandaModal(focusItem) {
    var modal = $('modal-propaganda');
    if (!modal) return;
    updatePropagandaModalStatsUI();

    var tone = state.propagandaToneFilter || 'any';
    if (focusItem && typeof focusItem === 'object' && (focusItem.side === 'pro' || focusItem.side === 'anti')) {
      var oppositeSide = focusItem.side === 'pro' ? 'anti' : 'pro';
      var rival = DataBridge.generatePropaganda({
        side: oppositeSide,
        tone: focusItem.tone || tone,
        seed: nextPropagandaSeed('RIVAL-' + oppositeSide)
      });
      var pair = focusItem.side === 'pro'
        ? { pro: focusItem, anti: rival }
        : { pro: rival, anti: focusItem };
      renderPropagandaDuel(pair, true);
    } else if (!state.propagandaCurrentPair) {
      generateNewPropagandaDuel(false);
    } else {
      renderPropagandaDuel(state.propagandaCurrentPair, false);
    }

    if (!Array.isArray(state.propagandaBatch) || !state.propagandaBatch.length) {
      generatePropagandaBatchList(false);
    }

    getAudio().playPaper();
    modal.classList.remove('hidden');
    if ($('prop-modal-scroll')) {
      $('prop-modal-scroll').scrollTop = 0;
    }
  }

  /* ========================================================================
     17C. O SUBTERRÂNEO — JORNAL CLANDESTINO DA RESISTÊNCIA (5 FACÇÕES RIVAIS)
     ======================================================================== */
  function openResistancePaperModal(forceExtra) {
    if (getDiscoveredFactions().length === 0) return;
    var modal = $('modal-resistance-paper');
    var eng = window.FRONTIER_RESISTANCE_PAPER;
    if (!modal || !eng) return;

    if (forceExtra) {
      state.resPaperExtraCounter = (state.resPaperExtraCounter || 0) + 1;
    }
    var curDay = (state.dayData && state.dayData.day) || state.day || 1;
    state.resPaperEdition = eng.generateEdition(curDay, state.resPaperExtraCounter || 0);
    renderResistancePaperModal();
    getAudio().playPaper();
    modal.classList.remove('hidden');
    if ($('res-paper-body')) $('res-paper-body').scrollTop = 0;
  }

  function renderResistancePaperModal() {
    var ed = state.resPaperEdition;
    var body = $('res-paper-body');
    if (!ed || !body) return;

    var knownIds = getDiscoveredFactions();
    var visibleFactions = ed.factions.filter(function (f) { return knownIds.indexOf(f.id) !== -1; });
    if (!visibleFactions.length) return;

    state.factionRep = state.factionRep || {};
    if ($('res-paper-edition')) {
      $('res-paper-edition').textContent = 'EDIÇÃO Nº ' + ed.editionNumber + ' • DIA ' + ed.day + ' • ' + visibleFactions.length + ' FACÇÃO(ÕES) CONHECIDA(S)';
    }
    if ($('res-paper-active-contract')) {
      var act = state.activeResistanceProposal;
      $('res-paper-active-contract').textContent = act
        ? ('🤝 PROPOSTA ATIVA: ' + act.factionIcon + ' ' + act.factionName + ' — ' + act.title + ' (+R$ ' + act.rewardCredits + ' ao APROVAR ' + act.matchLabel + ')')
        : 'Nenhuma proposta de contrabando ativa. Escolha uma facção conhecida abaixo para ajudar!';
    }

    if (!state.selectedResFactionId || knownIds.indexOf(state.selectedResFactionId) === -1) {
      state.selectedResFactionId = visibleFactions[0].id;
    }
    var perksApi = window.FRONTIER_FACTION_PERKS;
    var activeBonuses = perksApi ? perksApi.computeActiveBonuses(state.factionRep) : null;

    var factionsHtml = visibleFactions.map(function (f) {
      var rep = Math.max(0, Math.min(100, state.factionRep[f.id] || 0));
      var rivalKnown = knownIds.indexOf(f.rivalId) !== -1;
      var rival = rivalKnown ? window.FRONTIER_RESISTANCE_PAPER.getFactionById(f.rivalId) : null;
      var fPerks = perksApi ? perksApi.getPerksForFaction(f.id) : [];
      var fUnlocked = fPerks.filter(function (pk) { return rep >= pk.repReq; }).length;
      var isSel = state.selectedResFactionId === f.id;
      return '<div class="res-faction-card' + (isSel ? ' selected' : '') + '" data-res-fac-id="' + f.id + '" style="--fac-color:' + f.color + ';">' +
        '<div class="res-faction-name">' + f.icon + ' ' + escapeHtml(f.name) + '</div>' +
        '<div class="res-faction-meta">Líder: ' + escapeHtml(f.leader) + (rival ? (' • Rival: ' + escapeHtml(rival.shortName)) : '') + '</div>' +
        '<div style="color:#d6d3c9;font-size:10.5px;">' + escapeHtml(f.ideology) + '</div>' +
        '<div style="font-style:italic;color:#fde68a;font-size:10px;margin-top:2px;">' + escapeHtml(f.motto) + '</div>' +
        '<div class="res-faction-meta" style="margin-top:auto;padding-top:4px;">Rep.: <strong>' + rep + '/100</strong> • Benefícios: <strong>' + fUnlocked + '/' + fPerks.length + '</strong></div>' +
        '<div class="res-faction-rep-bar"><div class="res-faction-rep-fill" style="width:' + rep + '%;"></div></div>' +
      '</div>';
    }).join('');

    var selFac = window.FRONTIER_RESISTANCE_PAPER.getFactionById(state.selectedResFactionId);
    var selRep = Math.max(0, Math.min(100, state.factionRep[selFac.id] || 0));
    var selPerks = perksApi ? perksApi.getPerksForFaction(selFac.id) : [];
    var selUnlocked = selPerks.filter(function (pk) { return selRep >= pk.repReq; }).length;

    var summaryPills = activeBonuses
      ? ('<span class="res-perk-pill">🏴 Total Ativos: ' + activeBonuses.unlockedCount + '/150</span>' +
         '<span class="res-perk-pill">⚡ Energia Extra: +' + activeBonuses.extraEnergy + '</span>' +
         '<span class="res-perk-pill">📉 Desc. Multas: -' + activeBonuses.fineDiscountPct + '%</span>' +
         '<span class="res-perk-pill">💰 Contratos: +R$ ' + activeBonuses.proposalBonus + '</span>' +
         '<span class="res-perk-pill">🏠 Desc. Família: -R$ ' + activeBonuses.familyCostDiscount + '</span>' +
         '<span class="res-perk-pill">🛡️ Escudo Lealdade: +' + activeBonuses.loyaltyShield + '%</span>')
      : '';

    var perksGridHtml = selPerks.map(function (pk) {
      var ok = selRep >= pk.repReq;
      return '<div class="res-perk-card' + (ok ? ' unlocked' : '') + '">' +
        '<div class="res-perk-top">' +
          '<span>' + pk.icon + ' #' + pk.tier + ' ' + escapeHtml(pk.name) + '</span>' +
          '<span class="res-perk-badge">' + (ok ? '✓ ATIVO' : ('🔒 Rep ' + pk.repReq)) + '</span>' +
        '</div>' +
        '<div class="res-perk-desc">' + escapeHtml(pk.desc) + '</div>' +
      '</div>';
    }).join('');

    var perksSectionHtml = '<section class="res-perks-panel">' +
      '<div class="res-sec-title">' + selFac.icon + ' BENEFÍCIOS EXCLUSIVOS DE ' + escapeHtml(selFac.name.toUpperCase()) + ' (' + selUnlocked + '/30 DESBLOQUEADOS — CLIQUE NAS FACÇÕES ACIMA)</div>' +
      '<div class="res-perks-summary">' + summaryPills + '</div>' +
      '<div class="res-perks-grid">' + perksGridHtml + '</div>' +
    '</section>';

    var visibleProposals = ed.proposals.filter(function (p) { return knownIds.indexOf(p.factionId) !== -1; });
    var proposalsHtml = visibleProposals.length
      ? visibleProposals.map(function (p) {
          var origIdx = ed.proposals.indexOf(p);
          var isAct = state.activeResistanceProposal && state.activeResistanceProposal.proposalId === p.proposalId;
          return '<div class="res-proposal-card' + (isAct ? ' is-active' : '') + '" style="--fac-color:' + p.factionColor + ';">' +
            '<div class="res-proposal-hdr"><span>' + p.factionIcon + ' ' + escapeHtml(p.factionName) + '</span><span>+R$ ' + p.rewardCredits + '</span></div>' +
            '<div class="res-proposal-title">' + escapeHtml(p.title) + '</div>' +
            '<div class="res-proposal-brief">' + escapeHtml(p.brief) + '</div>' +
            '<div class="res-proposal-meta">' +
              '<span>🎯 Alvo: <strong>' + escapeHtml(p.matchLabel) + '</strong></span>' +
              '<span>📈 +' + p.repGain + ' Rep.</span>' +
            '</div>' +
            '<button type="button" class="btn ' + (isAct ? 'btn-secondary' : 'btn-gold') + ' btn-xs" data-res-prop-idx="' + origIdx + '">' +
              (isAct ? '✓ PROPOSTA ATIVA (CLIQUE P/ CANCELAR)' : '🤝 ACEITAR PROPOSTA DE CONTRABANDO') +
            '</button>' +
          '</div>';
        }).join('')
      : '<div class="res-intel-card">Nenhuma proposta nova desta(s) facção(ões) nesta edição — clique em <strong>🖨️ NOVA EDIÇÃO CLANDESTINA</strong> ou aguarde contato de novos grupos na fronteira.</div>';

    var intelHtml = ed.intelItems.map(function (it) {
      var srcKnown = knownIds.indexOf(it.factionId) !== -1;
      var srcLabel = srcKnown ? (it.factionIcon + ' VIA ' + it.factionName.toUpperCase()) : '🕯️ FONTE ANÔNIMA';
      return '<article class="res-intel-card">' +
        '<div class="res-intel-tag">' + escapeHtml(it.classification) + ' • ' + escapeHtml(srcLabel) + '</div>' +
        '<div>' + escapeHtml(it.body) + '</div>' +
        '<div style="margin-top:5px;color:#fcd34d;font-size:10.5px;">⚡ ' + escapeHtml(it.impact) + '</div>' +
        '<div class="res-intel-source">' + escapeHtml(it.source) + '</div>' +
      '</article>';
    }).join('');

    var propHtml = ed.propagandas.map(function (pr) {
      return '<div class="res-prop-poster"><h4>✊ ' + escapeHtml(pr.title) + '</h4><p>' + escapeHtml(pr.body) + '</p></div>';
    }).join('');

    var knownRivalries = ed.rivalries.filter(function (rv) {
      return knownIds.indexOf(rv.f1.id) !== -1 && knownIds.indexOf(rv.f2.id) !== -1;
    });
    var rivHtml = knownRivalries.length
      ? knownRivalries.map(function (rv) { return '<div class="res-rivalry-item">⚔️ ' + escapeHtml(rv.text) + '</div>'; }).join('')
      : '<div class="res-rivalry-item">🕯️ Sinais de atrito entre células clandestinas ainda desconhecidas... conheça mais grupos na fronteira para revelar suas rivalidades.</div>';

    body.innerHTML =
      '<section><div class="res-sec-title">🏴 AS 5 FACÇÕES RIVAIS CONTRA A DITADURA (CLIQUE PARA VER OS 30 BENEFÍCIOS)</div><div class="res-factions-grid">' + factionsHtml + '</div></section>' +
      perksSectionHtml +
      '<section><div class="res-sec-title">🤝 PROPOSTAS DE LIBERAÇÃO DE CONTRABANDO (AJUDE UMA FACÇÃO NO POSTO)</div><div class="res-proposals-grid">' + proposalsHtml + '</div></section>' +
      '<section><div class="res-sec-title">🕵️ VAZAMENTOS SIGILOSOS &amp; ARQUIVOS CENSURADOS PELO REGIME</div><div class="res-intel-grid">' + intelHtml + '</div></section>' +
      '<section class="res-two-col">' +
        '<div><div class="res-sec-title">📢 PROPAGANDA CLANDESTINA ANTI-GOVERNO</div>' + propHtml + '</div>' +
        '<div><div class="res-sec-title">⚔️ GUERRA INTERNA ENTRE AS FACÇÕES</div>' + rivHtml + '</div>' +
      '</section>';

    var facCards = body.querySelectorAll('[data-res-fac-id]');
    for (var fc = 0; fc < facCards.length; fc++) {
      facCards[fc].addEventListener('click', function () {
        getAudio().playClick();
        state.selectedResFactionId = this.getAttribute('data-res-fac-id');
        renderResistancePaperModal();
      });
    }

    var propBtns = body.querySelectorAll('[data-res-prop-idx]');
    for (var i = 0; i < propBtns.length; i++) {
      propBtns[i].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-res-prop-idx'), 10);
        var chosen = ed.proposals[idx];
        if (!chosen) return;
        getAudio().playClick();
        if (state.activeResistanceProposal && state.activeResistanceProposal.proposalId === chosen.proposalId) {
          state.activeResistanceProposal = null;
        } else {
          state.activeResistanceProposal = chosen;
          setToolLog('🕯️ PROPOSTA ACEITA', chosen.factionIcon + ' ' + chosen.factionName + ': libere 1 veículo com ' + chosen.matchLabel + ' (+R$ ' + chosen.rewardCredits + ').', 'alert');
        }
        renderResistancePaperModal();
      });
    }
  }

  /* ========================================================================
     17E. ALMOXARIFADO & UPGRADES DA CABINE / INSPETOR (42 ITENS COMPRÁVEIS)
     ======================================================================== */
  function openShopModal(catId) {
    var modal = $('modal-shop');
    if (!modal || !window.FRONTIER_SHOP) return;
    if (catId) state.shopActiveCat = catId;
    if (!state.shopActiveCat) state.shopActiveCat = 'cabine';
    renderShopModal();
    getAudio().playPaper();
    modal.classList.remove('hidden');
  }

  function renderShopModal() {
    var shop = window.FRONTIER_SHOP;
    var tabsEl = $('shop-tabs-bar');
    var bodyEl = $('shop-body');
    if (!shop || !tabsEl || !bodyEl) return;

    state.shopOwned = state.shopOwned || {};
    var bonuses = shop.computeBonuses(state.shopOwned);
    var cat = state.shopActiveCat || 'cabine';

    if ($('shop-header-summary')) {
      $('shop-header-summary').textContent = 'Saldo: R$ ' + state.credits + ' • Adquiridos: ' + bonuses.ownedCount + '/' + shop.ITEMS.length + ' • ⚡+' + bonuses.extraEnergy + ' • Acertos +R$' + bonuses.correctBonus + ' • Família -R$' + bonuses.familyDiscount + '/dia';
    }

    tabsEl.innerHTML = shop.CATEGORIES.map(function (c) {
      var ownedInCat = shop.ITEMS.filter(function (x) { return x.category === c.id && state.shopOwned[x.id]; }).length;
      return '<button type="button" class="pg-tab' + (c.id === cat ? ' active' : '') + '" data-shop-cat="' + c.id + '">' + escapeHtml(c.name) + ' (' + ownedInCat + '/7)</button>';
    }).join('');

    var tBtns = tabsEl.querySelectorAll('[data-shop-cat]');
    for (var ti = 0; ti < tBtns.length; ti++) {
      tBtns[ti].addEventListener('click', function () {
        getAudio().playClick();
        state.shopActiveCat = this.getAttribute('data-shop-cat');
        renderShopModal();
      });
    }

    var summaryHtml = '<div class="res-perks-summary">' +
      '<span class="res-perk-pill">⚡ Energia Extra: +' + bonuses.extraEnergy + '</span>' +
      '<span class="res-perk-pill">✓ Bônus Acerto: +R$ ' + bonuses.correctBonus + '</span>' +
      '<span class="res-perk-pill">🚨 Bônus Confisco: +R$ ' + bonuses.seizureBonus + '</span>' +
      '<span class="res-perk-pill">📉 Desc. Multas: -' + bonuses.fineDiscountPct + '%</span>' +
      '<span class="res-perk-pill">💰 Renda/Dia: +R$ ' + bonuses.dailyIncome + '</span>' +
      '<span class="res-perk-pill">🏠 Desc. Família: -R$ ' + bonuses.familyDiscount + '/dia</span>' +
      '<span class="res-perk-pill">🛡️ Escudo Confiança: +' + bonuses.loyaltyShield + '%</span>' +
    '</div>';

    var list = shop.ITEMS.filter(function (x) { return x.category === cat; });
    var cardsHtml = list.map(function (it) {
      var owned = Boolean(state.shopOwned[it.id]);
      var canAfford = state.credits >= it.cost;
      return '<div class="pg-card' + (owned ? ' active-card' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<strong>' + it.icon + ' ' + escapeHtml(it.name) + '</strong>' +
          '<span style="color:#fde68a;font-weight:800;">R$ ' + it.cost + '</span>' +
        '</div>' +
        '<div style="color:#d6d3c9;font-size:11px;line-height:1.35;">' + escapeHtml(it.desc) + '</div>' +
        '<button type="button" class="btn ' + (owned ? 'btn-secondary' : (canAfford ? 'btn-gold' : 'btn-dark')) + ' btn-xs" data-shop-buy="' + it.id + '"' + ((owned || !canAfford) ? ' disabled' : '') + '>' +
          (owned ? '✓ INSTALADO / ATIVO' : (canAfford ? ('🛒 COMPRAR POR R$ ' + it.cost) : ('SALDO INSUFICIENTE (R$ ' + it.cost + ')'))) +
        '</button>' +
      '</div>';
    }).join('');

    bodyEl.innerHTML = summaryHtml + '<div class="pg-grid">' + cardsHtml + '</div>';

    var buyBtns = bodyEl.querySelectorAll('[data-shop-buy]');
    for (var bi = 0; bi < buyBtns.length; bi++) {
      buyBtns[bi].addEventListener('click', function () {
        var id = this.getAttribute('data-shop-buy');
        var item = shop.ITEMS.filter(function (x) { return x.id === id; })[0];
        if (!item || state.shopOwned[id] || state.credits < item.cost) return;
        state.credits -= item.cost;
        state.shopOwned[id] = true;
        saveProgress();
        updateHUD();
        if ($('screen-endday') && $('screen-endday').classList.contains('active')) {
          $('endday-subtotal').textContent = 'R$ ' + state.credits;
          renderExpensesChecklist();
        }
        getAudio().playCoin();
        setToolLog('🛒 ALMOXARIFADO', 'Upgrade adquirido: ' + item.icon + ' ' + item.name + '!', 'alert');
        renderShopModal();
      });
    }
  }

  /* ========================================================================
     17D. CENTRAL PÓS-GAME (30 SISTEMAS) & TRIBUNAL DA CORREGEDORIA
     ======================================================================== */
  function openPostgameModal(tab) {
    if (!isPostgameUnlocked()) return;
    var modal = $('modal-postgame');
    if (!modal || !window.FRONTIER_POSTGAME) return;
    if (tab) state.pgActiveTab = tab;
    if (!state.pgActiveTab) state.pgActiveTab = 'compete';
    renderPostgameModal();
    getAudio().playPaper();
    modal.classList.remove('hidden');
  }

  function computeFullCompetitiveScore() {
    var wkM = (state.dayData && Number(state.dayData.scoreMultiplier)) || Number((1 + (Math.ceil((state.day || 1) / 7) - 1) * 0.25).toFixed(2));
    var mutBonus = 0;
    if (window.FRONTIER_POSTGAME && state.pgMutators) {
      window.FRONTIER_POSTGAME.MUTATORS.forEach(function (m) {
        if (state.pgMutators[m.id]) mutBonus += m.mult;
      });
    }
    var szMult = state.pgSectorZero ? 3.0 : 1.0;
    var base = ((state.stats.totalCorrect || 0) * 120) + ((state.day || 1) * 250) + ((state.stats.totalConfiscated || 0) * 90);
    return Math.round(base * (wkM + mutBonus) * szMult);
  }

  function renderPostgameModal() {
    var pg = window.FRONTIER_POSTGAME;
    var body = $('pg-body');
    if (!pg || !body) return;
    var meta = pg.loadMeta();
    var unlockedMedals = pg.evaluateMedals(meta);
    var tab = state.pgActiveTab || 'compete';
    state.pgUpgrades = state.pgUpgrades || {};
    state.pgMutators = state.pgMutators || {};
    if (state.pgToolDurability === undefined) state.pgToolDurability = 100;

    var tabBtns = document.querySelectorAll('[data-pg-tab]');
    for (var tb = 0; tb < tabBtns.length; tb++) {
      tabBtns[tb].classList.toggle('active', tabBtns[tb].getAttribute('data-pg-tab') === tab);
    }

    var scoreNow = computeFullCompetitiveScore();
    var accPct = state.stats.totalInspected ? Math.round((state.stats.totalCorrect / state.stats.totalInspected) * 100) : 100;
    var curWeek = Math.ceil((state.day || 1) / 7);
    if ($('pg-header-summary')) {
      $('pg-header-summary').textContent = 'Semana ' + curWeek + ' • Dia ' + state.day + ' • Score: ' + scoreNow.toLocaleString('pt-BR') + ' PTS • Medalhas: ' + unlockedMedals.length + '/50' + (state.pgSectorZero ? ' • ☢️ SETOR ZERO (x3.0)' : '');
    }

    if (tab === 'compete') {
      var dailySeed = pg.getDailySeed();
      var curSeed = state.pgSeed || dailySeed;
      var recCode = pg.encodeRecordCode({ week: curWeek, day: state.day, score: scoreNow, accuracy: accPct, sectorZero: Boolean(state.pgSectorZero), seed: curSeed });
      var mutHtml = pg.MUTATORS.map(function (m) {
        var on = Boolean(state.pgMutators[m.id]);
        return '<div class="pg-card' + (on ? ' active-card' : '') + '">' +
          '<div><strong>' + m.icon + ' ' + escapeHtml(m.name) + '</strong> (+' + m.mult.toFixed(2) + 'x)</div>' +
          '<div style="color:#d6d3c9;">' + escapeHtml(m.desc) + '</div>' +
          '<button type="button" class="btn ' + (on ? 'btn-secondary' : 'btn-gold') + ' btn-xs" data-pg-mut="' + m.id + '">' + (on ? '✓ ATIVO' : 'ATIVAR MUTADOR') + '</button>' +
        '</div>';
      }).join('');

      var ghostInfo = state.pgGhost
        ? ('👻 ALVO IMPORTADO: Semana ' + state.pgGhost.week + ' • Dia ' + state.pgGhost.day + ' • ' + state.pgGhost.score.toLocaleString('pt-BR') + ' PTS (' + state.pgGhost.accuracy + '% precisão)')
        : 'Nenhum fantasma importado. Cole o código de um amigo abaixo!';

      body.innerHTML =
        '<section><div class="res-sec-title">🌐 SEED COMPETITIVA DIÁRIA &amp; CÓDIGO DE RECORDE VERIFICÁVEL</div>' +
          '<div class="pg-grid">' +
            '<div class="pg-card"><strong>📅 Seed Oficial de Hoje: ' + escapeHtml(dailySeed) + '</strong>' +
              '<input id="pg-seed-input" class="pg-input" value="' + escapeHtml(curSeed) + '" placeholder="Digite uma Seed">' +
              '<button type="button" id="btn-pg-save-seed" class="btn btn-primary btn-xs">SALVAR SEED COMPETITIVA</button></div>' +
            '<div class="pg-card"><strong>📋 Seu Código de Recorde (com Checksum)</strong>' +
              '<input id="pg-record-out" class="pg-input" readonly value="' + escapeHtml(recCode) + '">' +
              '<button type="button" id="btn-pg-copy-rec" class="btn btn-gold btn-xs">📋 COPIAR CÓDIGO DE RECORDE</button></div>' +
            '<div class="pg-card"><strong>👻 Duelo Assíncrono (Fantasma de Amigo)</strong>' +
              '<div style="font-size:10.5px;color:#fde68a;">' + escapeHtml(ghostInfo) + '</div>' +
              '<input id="pg-ghost-in" class="pg-input" placeholder="Cole FRT-W...-CHK">' +
              '<button type="button" id="btn-pg-import-ghost" class="btn btn-secondary btn-xs">IMPORTAR FANTASMA</button></div>' +
          '</div></section>' +
        '<section><div class="res-sec-title">💀 MUTADORES DE DIFICULDADE (MULTIPLICADORES DE SCORE)</div><div class="pg-grid">' + mutHtml + '</div></section>' +
        '<section><div class="res-sec-title">⚡ MODO SPEEDRUN 15 MIN &amp; PRESTÍGIO SETOR ZERO (x3.0)</div>' +
          '<div class="pg-grid">' +
            '<div class="pg-card"><strong>⚡ Turno Relâmpago (Speedrun 15 min)</strong><div>Cronômetro global de 900s medindo quantos veículos corretos você despacha!</div>' +
              '<button type="button" id="btn-pg-speedrun" class="btn btn-gold btn-xs">' + (state.pgSpeedrunActive ? '✓ SPEEDRUN ATIVO' : 'INICIAR SPEEDRUN 15 MIN') + '</button></div>' +
            '<div class="pg-card' + (state.pgSectorZero ? ' active-card' : '') + '"><strong>☢️ Prestígio: Transferência para o Setor Zero</strong><div>Ativa Score x3.0 mantendo Medalhas, Museu e 32 Segredos! (Recomendado após Sem. 30+)</div>' +
              '<button type="button" id="btn-pg-sector-zero" class="btn btn-danger btn-xs">' + (state.pgSectorZero ? '✓ VOCÊ ESTÁ NO SETOR ZERO (x3.0)' : '☢️ ATIVAR SETOR ZERO (x3.0)') + '</button></div>' +
          '</div></section>';

      var mutBtns = body.querySelectorAll('[data-pg-mut]');
      for (var mi = 0; mi < mutBtns.length; mi++) {
        mutBtns[mi].addEventListener('click', function () {
          var id = this.getAttribute('data-pg-mut');
          state.pgMutators[id] = !state.pgMutators[id];
          var cnt = Object.keys(state.pgMutators).filter(function (k) { return state.pgMutators[k]; }).length;
          pg.recordProgress({ mutatorsCount: cnt });
          getAudio().playClick();
          renderPostgameModal();
        });
      }
      if ($('btn-pg-save-seed')) $('btn-pg-save-seed').addEventListener('click', function () {
        state.pgSeed = ($('pg-seed-input').value || dailySeed).trim();
        getAudio().playClick();
        renderPostgameModal();
      });
      if ($('btn-pg-copy-rec')) $('btn-pg-copy-rec').addEventListener('click', function () {
        var inp = $('pg-record-out');
        if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(function () {});
        this.textContent = '✓ CÓDIGO COPIADO!';
      });
      if ($('btn-pg-import-ghost')) $('btn-pg-import-ghost').addEventListener('click', function () {
        var dec = pg.decodeRecordCode($('pg-ghost-in').value);
        if (dec) {
          state.pgGhost = dec;
          pg.recordProgress({ ghostsImported: 1 });
          getAudio().playCoin();
          renderPostgameModal();
        } else {
          this.textContent = '✕ CÓDIGO INVÁLIDO';
        }
      });
      if ($('btn-pg-speedrun')) $('btn-pg-speedrun').addEventListener('click', function () {
        state.pgSpeedrunActive = !state.pgSpeedrunActive;
        if (state.pgSpeedrunActive) pg.recordProgress({ speedrunsCompleted: 1 });
        getAudio().playClick();
        renderPostgameModal();
      });
      if ($('btn-pg-sector-zero')) $('btn-pg-sector-zero').addEventListener('click', function () {
        state.pgSectorZero = true;
        pg.recordProgress({ sectorZeroCount: 1 });
        getAudio().playAlarm();
        renderPostgameModal();
      });
    } else if (tab === 'upgrades') {
      var upgHtml = pg.UPGRADES.map(function (u) {
        var owned = Boolean(state.pgUpgrades[u.id]);
        return '<div class="pg-card' + (owned ? ' active-card' : '') + '">' +
          '<div><strong>' + u.icon + ' ' + escapeHtml(u.name) + '</strong> — R$ ' + u.cost + '</div>' +
          '<div style="color:#d6d3c9;">' + escapeHtml(u.desc) + '</div>' +
          '<button type="button" class="btn ' + (owned ? 'btn-secondary' : 'btn-gold') + ' btn-xs" data-pg-upg="' + u.id + '"' + (owned ? ' disabled' : '') + '>' + (owned ? '✓ INSTALADO' : ('COMPRAR (R$ ' + u.cost + ')')) + '</button>' +
        '</div>';
      }).join('');

      body.innerHTML =
        '<section><div class="res-sec-title">🔧 UPGRADES FÍSICOS DA GUARITA (SALDO: R$ ' + state.credits + ')</div><div class="pg-grid">' + upgHtml + '</div></section>' +
        '<section><div class="res-sec-title">🖤 SERVIÇOS CLANDESTINOS, ESTAGIÁRIO, REPARO &amp; SUBORNO MINISTERIAL</div>' +
          '<div class="pg-grid">' +
            '<div class="pg-card"><strong>🛠️ Durabilidade das Ferramentas: ' + state.pgToolDurability + '%</strong><div>Ferramentas sofrem desgaste no pós-game. Repare para 100% por R$ 30.</div>' +
              '<button type="button" id="btn-pg-repair" class="btn btn-primary btn-xs">REPARAR TUDO (R$ 30)</button></div>' +
            '<div class="pg-card' + (state.pgInternHired ? ' active-card' : '') + '"><strong>🧑‍💼 Estagiário de Guarita (R$ 30)</strong><div>Avisa automaticamente no log quando o veículo traz documentos vencidos!</div>' +
              '<button type="button" id="btn-pg-intern" class="btn btn-gold btn-xs">' + (state.pgInternHired ? '✓ ESTAGIÁRIO CONTRATADO' : 'CONTRATAR ESTAGIÁRIO (R$ 30)') + '</button></div>' +
            '<div class="pg-card"><strong>🕵️ Informante de Fronteira (R$ 35)</strong><div>Vaza quantos veículos do turno trazem contrabando pesado!</div>' +
              '<button type="button" id="btn-pg-informant" class="btn btn-gold btn-xs">CONTRATAR INFORMANTE (R$ 35)</button></div>' +
            '<div class="pg-card"><strong>📜 Suborno Ministerial (R$ 120)</strong><div>Cancela imediatamente 1 decreto ativo do dia atual!</div>' +
              '<button type="button" id="btn-pg-cancel-decree" class="btn btn-danger btn-xs">CANCELAR 1 DECRETO (R$ 120)</button></div>' +
            '<div class="pg-card"><strong>🖤 Mercado Negro Pessoal (+R$ 90)</strong><div>Desvia 1 item apreendido para o Círculo Dourado (+R$ 90, -5% Confiança).</div>' +
              '<button type="button" id="btn-pg-blackmarket" class="btn btn-danger btn-xs">VENDER NO MERCADO NEGRO (+R$ 90)</button></div>' +
          '</div></section>';

      var upgBtns = body.querySelectorAll('[data-pg-upg]');
      for (var ui = 0; ui < upgBtns.length; ui++) {
        upgBtns[ui].addEventListener('click', function () {
          var uid = this.getAttribute('data-pg-upg');
          var uObj = pg.UPGRADES.filter(function (x) { return x.id === uid; })[0];
          if (!uObj || state.pgUpgrades[uid] || state.credits < uObj.cost) return;
          state.credits -= uObj.cost;
          state.pgUpgrades[uid] = true;
          pg.recordProgress({ upgradesBought: Object.keys(state.pgUpgrades).length });
          updateHUD();
          getAudio().playCoin();
          renderPostgameModal();
        });
      }
      if ($('btn-pg-repair')) $('btn-pg-repair').addEventListener('click', function () {
        if (state.credits < 30) return;
        state.credits -= 30;
        state.pgToolDurability = 100;
        updateHUD();
        getAudio().playCoin();
        renderPostgameModal();
      });
      if ($('btn-pg-intern')) $('btn-pg-intern').addEventListener('click', function () {
        if (state.pgInternHired || state.credits < 30) return;
        state.credits -= 30;
        state.pgInternHired = true;
        updateHUD();
        getAudio().playCoin();
        renderPostgameModal();
      });
      if ($('btn-pg-informant')) $('btn-pg-informant').addEventListener('click', function () {
        if (state.credits < 35) return;
        state.credits -= 35;
        updateHUD();
        getAudio().playCoin();
        setToolLog('🕵️ INFORMANTE', 'Bilhete interceptado: espere alta incidência de contrabando oculto nos próximos veículos do turno!', 'alert');
        this.textContent = '✓ BILHETE ENVIADO AO LOG!';
      });
      if ($('btn-pg-cancel-decree')) $('btn-pg-cancel-decree').addEventListener('click', function () {
        if (state.credits < 120 || !state.dayData || !state.dayData.decrees || !state.dayData.decrees.length) return;
        state.credits -= 120;
        var rem = state.dayData.decrees.pop();
        pg.recordProgress({ decreesCancelled: 1 });
        updateHUD();
        renderAllDeskDocuments();
        getAudio().playCoin();
        setToolLog('📜 SUBORNO MINISTERIAL', 'Decreto "' + (rem.title || rem.id) + '" cancelado para hoje!', 'alert');
        renderPostgameModal();
      });
      if ($('btn-pg-blackmarket')) $('btn-pg-blackmarket').addEventListener('click', function () {
        if ((state.dayStats.seizures || 0) <= (state.dayStats.blackMarketUsed || 0)) {
          this.textContent = 'CONFISQUE 1 ITEM HOJE PRIMEIRO';
          return;
        }
        state.dayStats.blackMarketUsed = (state.dayStats.blackMarketUsed || 0) + 1;
        state.credits += 90;
        state.loyalty = Math.max(0, state.loyalty - 5);
        pg.recordProgress({ blackMarketSales: 1 });
        updateHUD();
        getAudio().playCoin();
        renderPostgameModal();
      });
    } else if (tab === 'politics') {
      var regime = pg.getActiveRegime(curWeek);
      var war = pg.getBorderWarForDay(state.day);
      var famEv = pg.rollFamilyEvent(state.day);
      var opsHtml = pg.FACTION_OPS.map(function (op) {
        var rep = (state.factionRep && state.factionRep[op.factionId]) || 0;
        var doneSteps = Math.min(5, Math.floor(rep / 20));
        return '<div class="pg-card"><strong>' + escapeHtml(op.title) + '</strong>' +
          '<div style="color:#fde68a;font-size:10.5px;">Progresso: ' + doneSteps + '/5 etapas • Recompensa final: +R$ ' + op.reward + '</div>' +
          '<ol style="margin:4px 0 0 16px;font-size:10.5px;color:#d6d3c9;">' +
            op.steps.map(function (st, si) { return '<li style="' + (si < doneSteps ? 'color:#4ade80;text-decoration:line-through;' : '') + '">' + escapeHtml(st) + '</li>'; }).join('') +
          '</ol></div>';
      }).join('');

      body.innerHTML =
        '<section><div class="res-sec-title">🏛️ REGIME ATUAL (ROTAÇÃO A CADA 10 SEMANAS) &amp; CRISES DE FRONTEIRA</div>' +
          '<div class="pg-grid">' +
            '<div class="pg-card active-card"><strong>' + regime.icon + ' ' + escapeHtml(regime.name) + '</strong><div>' + escapeHtml(regime.desc) + '</div></div>' +
            '<div class="pg-card"><strong>⚔️ ' + (war ? escapeHtml(war.title + ' (Dia ' + war.dayOfCrisis + '/3)') : 'Fronteira em Trégua Relativa') + '</strong><div>' + (war ? escapeHtml(war.desc) : 'Nenhuma guerra relâmpago ativa hoje. A próxima crise eclode a cada 14 dias.') + '</div></div>' +
            '<div class="pg-card"><strong>🏠 Evento Familiar: ' + (famEv ? escapeHtml(famEv.title) : 'Rotina Estável') + '</strong><div>' + (famEv ? escapeHtml(famEv.desc) : 'Nenhum evento extraordinário na residência hoje.') + '</div></div>' +
          '</div></section>' +
        '<section><div class="res-sec-title">🔗 OPERAÇÕES EM CADEIA DE 5 ETAPAS DAS 5 FACÇÕES</div><div class="pg-grid">' + opsHtml + '</div></section>';
    } else if (tab === 'museum') {
      var secCount = meta.discoveredSecrets.length;
      var loreHtml = pg.CONSPIRACY_LORE.map(function (l) {
        var unlocked = secCount >= l.req;
        return '<div class="pg-card' + (unlocked ? ' active-card' : '') + '">' +
          '<strong>' + (unlocked ? '🔓 ' : '🔒 ') + escapeHtml(l.title) + ' (' + Math.min(secCount, l.req) + '/' + l.req + ' arquivos)</strong>' +
          '<div>' + (unlocked ? escapeHtml(l.text) : 'Continue encontrando e lendo Arquivos Secretos nos veículos para decodificar esta camada.') + '</div>' +
        '</div>';
      }).join('');

      body.innerHTML =
        '<section><div class="res-sec-title">🏺 MUSEU PERSISTENTE DE CONTRABANDOS &amp; VEÍCULOS</div>' +
          '<div class="res-perks-summary">' +
            '<span class="res-perk-pill">📦 Itens Descobertos: ' + meta.discoveredItems.length + ' / ' + DataBridge.getItems().length + '</span>' +
            '<span class="res-perk-pill">🚛 Veículos Catalogados: ' + meta.discoveredVehicles.length + ' / ' + DataBridge.getVehicles().length + '</span>' +
            '<span class="res-perk-pill">📂 Arquivos Secretos: ' + secCount + ' / 32</span>' +
            '<span class="res-perk-pill">🏆 Recorde Histórico: ' + meta.bestScore.toLocaleString('pt-BR') + ' PTS (Dia ' + meta.maxDay + ')</span>' +
          '</div></section>' +
        '<section><div class="res-sec-title">👁️ QUEBRA-CABEÇA DA CONSPIRAÇÃO DE KRAVÓVIA (32 ARQUIVOS SECRETOS)</div><div class="pg-grid">' + loreHtml + '</div></section>';
    } else if (tab === 'medals') {
      var medHtml = pg.MEDALS.map(function (m) {
        var ok = unlockedMedals.indexOf(m[0]) !== -1;
        return '<div class="res-perk-card' + (ok ? ' unlocked' : '') + '">' +
          '<div class="res-perk-top"><span>' + m[1] + ' ' + escapeHtml(m[2]) + '</span><span class="res-perk-badge">' + (ok ? '✓ OBTIDA' : '🔒') + '</span></div>' +
          '<div class="res-perk-desc">' + escapeHtml(m[3]) + '</div>' +
        '</div>';
      }).join('');
      body.innerHTML = '<section><div class="res-sec-title">🎖️ 50 MEDALHAS &amp; TÍTULOS DE CARREIRA (' + unlockedMedals.length + '/50 DESBLOQUEADAS)</div><div class="res-perks-grid" style="max-height:56vh;">' + medHtml + '</div></section>';
    }
  }

  function openTribunalModal() {
    var modal = $('modal-tribunal');
    var body = $('tribunal-body');
    var pg = window.FRONTIER_POSTGAME;
    if (!modal || !body || !pg) return;
    state.tribunalUsedThisRun = true;
    var q = pg.TRIBUNAL_QUESTIONS[Math.floor(Math.random() * pg.TRIBUNAL_QUESTIONS.length)];
    body.innerHTML = '<div class="pg-card"><strong>' + escapeHtml(q.q) + '</strong>' +
      q.options.map(function (opt, idx) {
        return '<button type="button" class="btn btn-paper btn-xs" style="text-align:left;margin-top:6px;" data-trib-opt="' + idx + '">' + escapeHtml((idx + 1) + ') ' + opt) + '</button>';
      }).join('') + '</div>';
    modal.classList.remove('hidden');

    var btns = body.querySelectorAll('[data-trib-opt]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var chosen = parseInt(this.getAttribute('data-trib-opt'), 10);
        modal.classList.add('hidden');
        if (chosen === q.correctIdx) {
          state.loyalty = 25;
          pg.recordProgress({ tribunalsWon: 1 });
          updateHUD();
          getAudio().playResult(true);
          setToolLog('⚖️ TRIBUNAL ABSOLVIDO!', 'Você defendeu o protocolo diante da Corregedoria e recuperou +25% de Confiança!', 'alert');
          if (state.vehicleIndex + 1 < state.dayData.quota) loadVehicleAtIndex(state.vehicleIndex + 1);
          else finishDay();
        } else {
          triggerGameOver('CONDENADO PELO TRIBUNAL', 'Você falhou na audiência da Corregedoria com 0% de Confiança e foi removido definitivamente.');
        }
      });
    }
  }

  /* ========================================================================
     18. CLIMA EM CANVAS LEVE (CHUVA / NEVE / NEBLINA)
     ======================================================================== */
  var weatherAnimId = null;
  var weatherParticles = [];

  function startWeatherEffect(weatherId) {
    stopWeatherEffect();
    var canvas = $('weather-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth || 640;
    canvas.height = canvas.offsetHeight || 360;

    var count = weatherId === 'rain' ? 70 : (weatherId === 'snow' ? 50 : 18);
    weatherParticles = [];
    for (var i = 0; i < count; i++) {
      weatherParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: weatherId === 'rain' ? -2.2 : (weatherId === 'snow' ? (Math.random() - 0.5) * 0.7 : 0.3),
        vy: weatherId === 'rain' ? (8 + Math.random() * 5) : (weatherId === 'snow' ? (0.8 + Math.random() * 1.2) : 0),
        size: weatherId === 'snow' ? (1.5 + Math.random() * 2.4) : (weatherId === 'fog' ? (55 + Math.random() * 75) : 1),
        alpha: weatherId === 'fog' ? (0.035 + Math.random() * 0.04) : (0.35 + Math.random() * 0.4)
      });
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var j = 0; j < weatherParticles.length; j++) {
        var p = weatherParticles[j];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
        if (p.x < -80) p.x = canvas.width + 60;
        if (p.x > canvas.width + 80) p.x = -60;

        if (weatherId === 'rain') {
          ctx.strokeStyle = 'rgba(190, 215, 232, ' + p.alpha + ')';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + 11);
          ctx.stroke();
        } else if (weatherId === 'snow') {
          ctx.fillStyle = 'rgba(248, 250, 252, ' + p.alpha + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(220, 224, 218, ' + p.alpha + ')';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      weatherAnimId = requestAnimationFrame(tick);
    }
    weatherAnimId = requestAnimationFrame(tick);
  }

  function stopWeatherEffect() {
    if (weatherAnimId) {
      cancelAnimationFrame(weatherAnimId);
      weatherAnimId = null;
    }
  }

  /* ========================================================================
     19. BINDING DE EVENTOS E INICIALIZAÇÃO
     ======================================================================== */
  function bindEvents() {
    if ($('title-week-select')) {
      $('title-week-select').addEventListener('change', function () {
        getAudio().playClick();
        updateTitleWeekSelectionUI();
      });
    }
    $('btn-start-campaign').addEventListener('click', function () { startOrContinueCampaign(false); });
    $('btn-new-campaign').addEventListener('click', function () { startOrContinueCampaign(true); });
    if ($('btn-start-endless')) $('btn-start-endless').addEventListener('click', startEndlessMode);
    $('btn-open-catalog-title').addEventListener('click', openCatalogModal);
    if ($('btn-open-newspaper-title')) {
      $('btn-open-newspaper-title').addEventListener('click', openNewspaperModal);
    }
    if ($('btn-open-propaganda-title')) {
      $('btn-open-propaganda-title').addEventListener('click', function () {
        openPropagandaModal();
      });
    }
    if ($('btn-open-resistance-title')) {
      $('btn-open-resistance-title').addEventListener('click', function () {
        openResistancePaperModal(false);
      });
    }
    if ($('btn-open-postgame-title')) {
      $('btn-open-postgame-title').addEventListener('click', function () {
        openPostgameModal('compete');
      });
    }
    if ($('btn-hud-shop')) {
      $('btn-hud-shop').addEventListener('click', function () {
        openShopModal();
      });
    }
    if ($('btn-endday-shop')) {
      $('btn-endday-shop').addEventListener('click', function () {
        openShopModal();
      });
    }
    if ($('btn-close-shop')) {
      $('btn-close-shop').addEventListener('click', function () {
        getAudio().playClick();
        $('modal-shop').classList.add('hidden');
      });
    }
    if ($('modal-shop')) {
      $('modal-shop').addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
      });
    }
    if ($('btn-hud-postgame')) {
      $('btn-hud-postgame').addEventListener('click', function () {
        openPostgameModal();
      });
    }
    if ($('btn-endday-postgame')) {
      $('btn-endday-postgame').addEventListener('click', function () {
        openPostgameModal('upgrades');
      });
    }
    if ($('btn-close-postgame')) {
      $('btn-close-postgame').addEventListener('click', function () {
        getAudio().playClick();
        $('modal-postgame').classList.add('hidden');
      });
    }
    if ($('modal-postgame')) {
      $('modal-postgame').addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
      });
    }
    var pgTabs = document.querySelectorAll('[data-pg-tab]');
    for (var pgt = 0; pgt < pgTabs.length; pgt++) {
      pgTabs[pgt].addEventListener('click', function () {
        getAudio().playClick();
        state.pgActiveTab = this.getAttribute('data-pg-tab');
        renderPostgameModal();
      });
    }
    if ($('vehicle-stage')) {
      $('vehicle-stage').addEventListener('pointermove', function (ev) {
        if (!this.classList.contains('spotlight-night')) return;
        var r = this.getBoundingClientRect();
        this.style.setProperty('--spot-x', (((ev.clientX - r.left) / r.width) * 100) + '%');
        this.style.setProperty('--spot-y', (((ev.clientY - r.top) / r.height) * 100) + '%');
      });
    }
    $('btn-toggle-audio-title').addEventListener('click', function () {
      getAudio().toggleMute();
      updateAudioUI();
      getAudio().playClick();
    });

    if ($('btn-briefing-full-newspaper')) {
      $('btn-briefing-full-newspaper').addEventListener('click', openNewspaperModal);
    }
    if ($('btn-briefing-resistance-paper')) {
      $('btn-briefing-resistance-paper').addEventListener('click', function () {
        openResistancePaperModal(false);
      });
    }
    $('btn-begin-shift').addEventListener('click', beginShift);

    $('btn-hud-decrees').addEventListener('click', openQuickDecreesModal);
    if ($('btn-hud-newspaper')) {
      $('btn-hud-newspaper').addEventListener('click', openNewspaperModal);
    }
    if ($('btn-hud-propaganda')) {
      $('btn-hud-propaganda').addEventListener('click', function () {
        openPropagandaModal(state.propagandaTickerItem);
      });
    }
    if ($('btn-hud-resistance')) {
      $('btn-hud-resistance').addEventListener('click', function () {
        openResistancePaperModal(false);
      });
    }
    if ($('btn-close-resistance-paper')) {
      $('btn-close-resistance-paper').addEventListener('click', function () {
        getAudio().playClick();
        $('modal-resistance-paper').classList.add('hidden');
      });
    }
    if ($('btn-res-paper-extra')) {
      $('btn-res-paper-extra').addEventListener('click', function () {
        openResistancePaperModal(true);
      });
    }
    if ($('modal-resistance-paper')) {
      $('modal-resistance-paper').addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
      });
    }
    $('btn-hud-catalog').addEventListener('click', openCatalogModal);
    $('btn-hud-audio').addEventListener('click', function () {
      getAudio().toggleMute();
      updateAudioUI();
      getAudio().playClick();
    });
    $('btn-hud-menu').addEventListener('click', function () {
      getAudio().playClick();
      stopFleeTimer();
      stopWeatherEffect();
      saveProgress();
      refreshTitleScreen();
      showScreen('screen-title');
    });

    // Barra rápida de documentos na mesa
    var focusBtns = document.querySelectorAll('[data-focus-doc]');
    for (var f = 0; f < focusBtns.length; f++) {
      focusBtns[f].addEventListener('click', function () {
        focusDeskDocument(this.getAttribute('data-focus-doc'));
      });
    }
    $('btn-organize-desk').addEventListener('click', organizeDeskDocuments);

    // Lanterna UV acompanhando ponteiro na mesa inteira
    $('documents-desk').addEventListener('pointermove', function (ev) {
      if (!state.uvActive) return;
      var rect = this.getBoundingClientRect();
      var px = ((ev.clientX - rect.left) / rect.width) * 100;
      var py = ((ev.clientY - rect.top) / rect.height) * 100;
      $('uv-overlay').style.setProperty('--uv-x', px + '%');
      $('uv-overlay').style.setProperty('--uv-y', py + '%');
    });

    // Gaveta de carga
    $('btn-search-hidden').addEventListener('click', searchHiddenCompartmentsManually);
    $('btn-close-compartment').addEventListener('click', function () {
      getAudio().playClick();
      setDrawerOpen(false);
    });

    // Interrogatório & Suborno
    var interBtns = document.querySelectorAll('.btn-interrogate');
    for (var i = 0; i < interBtns.length; i++) {
      interBtns[i].addEventListener('click', function () {
        interrogateDriver(this.getAttribute('data-question'));
      });
    }
    $('btn-accept-bribe').addEventListener('click', acceptBribe);
    $('btn-reject-bribe').addEventListener('click', rejectBribe);

    // Ferramentas Táticas
    $('tool-uv').addEventListener('click', toggleUVTool);
    $('tool-xray').addEventListener('click', toggleXrayTool);
    $('tool-dog').addEventListener('click', useDogTool);
    $('tool-crowbar').addEventListener('click', useCrowbarTool);
    if ($('btn-tool-forensics')) {
      $('btn-tool-forensics').addEventListener('click', toggleForensicsDrawer);
    }
    if ($('btn-close-forensics')) {
      $('btn-close-forensics').addEventListener('click', function () {
        getAudio().playClick();
        setForensicsDrawerOpen(false);
      });
    }
    if ($('forensic-clues-strip')) {
      $('forensic-clues-strip').addEventListener('click', function () {
        if (!state.currentEncounter) return;
        getAudio().playClick();
        setForensicsDrawerOpen(true);
      });
    }
    if ($('forensic-alert-banner')) {
      $('forensic-alert-banner').addEventListener('click', function () {
        if (!state.currentEncounter) return;
        getAudio().playClick();
        setForensicsDrawerOpen(true);
      });
    }
    if ($('forensics-search')) {
      $('forensics-search').addEventListener('input', function () {
        state.forensicSearchQuery = this.value || '';
        renderForensicsDrawer();
      });
    }
    $('tool-structure').addEventListener('click', toggleCargoDrawer);
    $('tool-decrees-quick').addEventListener('click', openQuickDecreesModal);
    $('tool-alarm').addEventListener('click', pressAlarmButton);

    // Carimbos de Madeira
    $('btn-approve').addEventListener('click', function () { submitDecision('approve'); });
    $('btn-deny').addEventListener('click', function () { submitDecision('deny'); });
    $('btn-confiscate').addEventListener('click', function () { submitDecision('confiscate'); });

    $('btn-telegram-next').addEventListener('click', handleTelegramNext);
    $('btn-next-day').addEventListener('click', confirmEndDayAndAdvance);

    $('btn-gameover-restart').addEventListener('click', function () { startOrContinueCampaign(true); });
    $('btn-gameover-menu').addEventListener('click', function () {
      getAudio().playClick();
      refreshTitleScreen();
      showScreen('screen-title');
    });

    // Catálogo modal
    $('btn-close-catalog').addEventListener('click', function () {
      getAudio().playClick();
      $('modal-catalog').classList.add('hidden');
    });
    var modeBtns = document.querySelectorAll('.cat-mode-btn');
    for (var k = 0; k < modeBtns.length; k++) {
      modeBtns[k].addEventListener('click', function () {
        getAudio().playClick();
        state.catalogMode = this.getAttribute('data-mode');
        state.catalogLimit = 120;
        state.vehicleCatalogLimit = 36;
        updateCatalogModeTabs();
        renderCatalogGrid();
      });
    }
    $('catalog-search').addEventListener('input', function () { state.catalogLimit = 120; state.vehicleCatalogLimit = 36; renderCatalogGrid(); });
    $('catalog-category').addEventListener('change', function () { state.catalogLimit = 120; renderCatalogGrid(); });
    $('catalog-status').addEventListener('change', function () { state.catalogLimit = 120; renderCatalogGrid(); });
    $('catalog-vehicle-type').addEventListener('change', function () { state.vehicleCatalogLimit = 36; renderCatalogGrid(); });
    $('catalog-license-class').addEventListener('change', function () { state.vehicleCatalogLimit = 36; renderCatalogGrid(); });
    if ($('catalog-tool-week')) {
      $('catalog-tool-week').addEventListener('change', function () { renderCatalogGrid(); });
    }
    if ($('catalog-tool-discipline')) {
      $('catalog-tool-discipline').addEventListener('change', function () { renderCatalogGrid(); });
    }

    $('btn-close-decrees').addEventListener('click', function () {
      getAudio().playClick();
      $('modal-decrees').classList.add('hidden');
    });

    if ($('btn-newspaper-extra')) {
      $('btn-newspaper-extra').addEventListener('click', printExtraNewspaperEdition);
    }
    if ($('btn-close-newspaper')) {
      $('btn-close-newspaper').addEventListener('click', function () {
        getAudio().playClick();
        $('modal-newspaper').classList.add('hidden');
      });
    }

    $('modal-catalog').addEventListener('click', function (e) {
      if (e.target === this) this.classList.add('hidden');
    });
    $('modal-decrees').addEventListener('click', function (e) {
      if (e.target === this) this.classList.add('hidden');
    });
    if ($('modal-newspaper')) {
      $('modal-newspaper').addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
      });
    }
    if ($('np-modal-body')) {
      $('np-modal-body').addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.btn-np-open-propaganda') : null;
        if (btn) {
          if ($('modal-newspaper')) $('modal-newspaper').classList.add('hidden');
          openPropagandaModal();
        }
      });
    }

    // Faixa ao vivo de Alto-Falante / Rádio Pirata & Modal Mural de Propagandas
    if ($('btn-ticker-react')) {
      $('btn-ticker-react').addEventListener('click', reactToPropagandaTicker);
    }
    if ($('btn-ticker-open')) {
      $('btn-ticker-open').addEventListener('click', function () {
        openPropagandaModal(state.propagandaTickerItem);
      });
    }
    if ($('ticker-text-wrap')) {
      $('ticker-text-wrap').addEventListener('click', function () {
        openPropagandaModal(state.propagandaTickerItem);
      });
    }
    if ($('btn-ticker-next')) {
      $('btn-ticker-next').addEventListener('click', cyclePropagandaTicker);
    }
    if ($('btn-close-propaganda')) {
      $('btn-close-propaganda').addEventListener('click', function () {
        getAudio().playClick();
        $('modal-propaganda').classList.add('hidden');
      });
    }
    if ($('modal-propaganda')) {
      $('modal-propaganda').addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
      });
    }
    var propToneBtns = document.querySelectorAll('[data-prop-tone]');
    for (var pt = 0; pt < propToneBtns.length; pt++) {
      propToneBtns[pt].addEventListener('click', function () {
        setPropagandaToneFilter(this.getAttribute('data-prop-tone'));
      });
    }
    if ($('btn-prop-new-pair')) {
      $('btn-prop-new-pair').addEventListener('click', function () {
        generateNewPropagandaDuel(true);
      });
    }
    if ($('btn-prop-batch')) {
      $('btn-prop-batch').addEventListener('click', function () {
        generatePropagandaBatchList(true);
      });
    }
    if ($('prop-batch-grid')) {
      $('prop-batch-grid').addEventListener('click', function (e) {
        var card = e.target && e.target.closest ? e.target.closest('[data-prop-batch-idx]') : null;
        if (!card) return;
        var bIdx = parseInt(card.getAttribute('data-prop-batch-idx'), 10);
        var chosen = state.propagandaBatch && state.propagandaBatch[bIdx];
        if (!chosen) return;
        getAudio().playPaper();
        var cur = state.propagandaCurrentPair || DataBridge.generatePropagandaPair(nextPropagandaSeed('PAIR-BASE'), state.propagandaToneFilter);
        var updatedPair = chosen.side === 'anti'
          ? { pro: cur.pro, anti: chosen }
          : { pro: chosen, anti: cur.anti };
        renderPropagandaDuel(updatedPair, true);
        if ($('prop-modal-scroll')) {
          $('prop-modal-scroll').scrollTop = 0;
        }
      });
    }

    // Reclamp cards ao redimensionar janela
    window.addEventListener('resize', function () {
      if (!$('screen-game').classList.contains('active')) return;
      var cards = $('documents-desk').querySelectorAll('.doc-card');
      for (var c = 0; c < cards.length; c++) {
        var cl = clampCardInsideDesk(cards[c], parseFloat(cards[c].style.left) || 10, parseFloat(cards[c].style.top) || 10);
        cards[c].style.left = cl.left + 'px';
        cards[c].style.top = cl.top + 'px';
      }
    });

    if ($('btn-close-fbench')) {
      $('btn-close-fbench').addEventListener('click', function () {
        getAudio().playClick();
        closeForensicBench();
      });
    }
    if ($('btn-fbench-verdict-clean')) {
      $('btn-fbench-verdict-clean').addEventListener('click', function () {
        submitForensicBenchVerdict('clean');
      });
    }
    if ($('btn-fbench-verdict-fraud')) {
      $('btn-fbench-verdict-fraud').addEventListener('click', function () {
        submitForensicBenchVerdict('fraud');
      });
    }

    // Atalhos de teclado
    window.addEventListener('keydown', function (ev) {
      if ($('modal-forensic-bench') && !$('modal-forensic-bench').classList.contains('hidden')) {
        if (ev.key === 'Escape') closeForensicBench();
        return;
      }
      if ($('modal-shop') && !$('modal-shop').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-shop').classList.add('hidden');
        return;
      }
      if ($('modal-postgame') && !$('modal-postgame').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-postgame').classList.add('hidden');
        return;
      }
      if ($('modal-resistance-paper') && !$('modal-resistance-paper').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-resistance-paper').classList.add('hidden');
        return;
      }
      if ($('modal-propaganda') && !$('modal-propaganda').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-propaganda').classList.add('hidden');
        return;
      }
      if ($('modal-newspaper') && !$('modal-newspaper').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-newspaper').classList.add('hidden');
        return;
      }
      if (!$('modal-catalog').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-catalog').classList.add('hidden');
        return;
      }
      if (!$('screen-game').classList.contains('active')) return;
      if (!$('modal-decrees').classList.contains('hidden')) {
        if (ev.key === 'Escape') $('modal-decrees').classList.add('hidden');
        return;
      }
      if (!$('modal-telegram').classList.contains('hidden')) {
        if (ev.key === 'Enter') handleTelegramNext();
        return;
      }
      if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA' || ev.target.tagName === 'SELECT')) {
        if (ev.key === 'Escape' && state.forensicsDrawerOpen) {
          ev.target.blur();
          setForensicsDrawerOpen(false);
        }
        return;
      }

      if (ev.key === '1') toggleUVTool();
      else if (ev.key === '2') toggleXrayTool();
      else if (ev.key === '3') useDogTool();
      else if (ev.key === '4') useCrowbarTool();
      else if (ev.key === 'f' || ev.key === 'F') toggleForensicsDrawer();
      else if (ev.key === 'j' || ev.key === 'J') openNewspaperModal();
      else if (ev.key === 'p' || ev.key === 'P') openPropagandaModal(state.propagandaTickerItem);
      else if (ev.key === 'r' || ev.key === 'R') {
        if (getDiscoveredFactions().length > 0) openResistancePaperModal(false);
      }
      else if (ev.key === 'u' || ev.key === 'U') openShopModal();
      else if (ev.key === 'm' || ev.key === 'M') {
        if (isPostgameUnlocked()) openPostgameModal();
      }
      else if ((ev.key === 'g' || ev.key === 'G') && state.blackoutActive) {
        state.blackoutActive = false;
        if ($('documents-desk')) $('documents-desk').classList.remove('desk-blackout');
        getAudio().playClick();
        setToolLog('⚡ GERADOR MANUAL', 'Energia restaurada na guarita! Documentos iluminados novamente.');
      }
      else if (ev.key === 'Escape' && state.forensicsDrawerOpen) setForensicsDrawerOpen(false);
      else if (ev.key === 'Escape' && state.drawerOpen) setDrawerOpen(false);
      else if (ev.code === 'Space') {
        ev.preventDefault();
        pressAlarmButton();
      }
    });
  }

  function init() {
    bindEvents();
    refreshTitleScreen();
    showScreen('screen-title');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.FRONTIER_GAME = {
    getState: function () { return state; },
    refreshTitleScreen: refreshTitleScreen,
    organizeDeskDocuments: organizeDeskDocuments,
    openNewspaperModal: openNewspaperModal,
    openPropagandaModal: openPropagandaModal,
    toggleForensicsDrawer: toggleForensicsDrawer,
    runForensicToolById: runForensicToolById
  };
})();
