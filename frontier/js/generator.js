/* ============================================================================
   FRONTEIRA DE FERRO — Motor Procedural de Dias, Regras, Casos e Avaliação
   Expõe globalmente: window.FRONTIER_GEN
   Compatível com window.FRONTIER_VEHICLES, window.FRONTIER_WORLD,
   window.FRONTIER_ITEMS, window.FRONTIER_CATEGORIES, window.FRONTIER_DECREES,
   window.FRONTIER_PERMITS e window.FRONTIER_DAYS.
   ============================================================================ */
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // Utilitários Gerais, Datas e Aleatoriedade
  // --------------------------------------------------------------------------
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    var copy = (arr || []).slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  // Data base da campanha: Dia e mês atuais no ano de 1985 (avançando para 1986)
  function getDateForDay(dayNumber) {
    var now = new Date();
    var d = new Date(1985, now.getMonth(), now.getDate());
    d.setDate(d.getDate() + Math.max(0, (dayNumber || 1) - 1));
    return d;
  }

  function addDays(dateObj, deltaDays) {
    var d = new Date(dateObj.getTime());
    d.setDate(d.getDate() + deltaDays);
    return d;
  }

  function formatDateBR(dateObj) {
    return pad2(dateObj.getDate()) + '/' + pad2(dateObj.getMonth() + 1) + '/' + dateObj.getFullYear();
  }

  function formatDateISO(dateObj) {
    return dateObj.getFullYear() + '-' + pad2(dateObj.getMonth() + 1) + '-' + pad2(dateObj.getDate());
  }

  var MONTHS_PT_UPPER = [
    'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
    'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
  ];

  function formatDateLongPT(dateObj) {
    return pad2(dateObj.getDate()) + ' DE ' + MONTHS_PT_UPPER[dateObj.getMonth()] + ' DE ' + dateObj.getFullYear();
  }

  function parseDateBR(str) {
    if (!str || typeof str !== 'string') return getDateForDay(1);
    var parts = str.split('/');
    if (parts.length !== 3) return getDateForDay(1);
    return new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
  }

  function round1(num) {
    return Math.round((Number(num) || 0) * 10) / 10;
  }

  // --------------------------------------------------------------------------
  // Acesso Seguro aos Catálogos Globais
  // --------------------------------------------------------------------------
  function getVehicles() {
    return Array.isArray(window.FRONTIER_VEHICLES) ? window.FRONTIER_VEHICLES : [];
  }

  function getWorld() {
    return window.FRONTIER_WORLD || {
      countries: [{ id: 'kravovia', name: 'República Suprema de Kravóvia', code: 'KRV', cities: ['Kravograd'], isHome: true }],
      colors: [{ id: 'cinza', name: 'Cinza', hex: '#6d757d' }],
      firstNamesM: ['Viktor'],
      firstNamesF: ['Elena'],
      lastNames: ['Volkov']
    };
  }

  function getItems() {
    return Array.isArray(window.FRONTIER_ITEMS) ? window.FRONTIER_ITEMS : [];
  }

  function getDecreesCatalog() {
    return Array.isArray(window.FRONTIER_DECREES) ? window.FRONTIER_DECREES : [];
  }

  function getDaysCatalog() {
    return Array.isArray(window.FRONTIER_DAYS) ? window.FRONTIER_DAYS : [];
  }

  function getToolsCatalog() {
    return Array.isArray(window.FRONTIER_TOOLS) ? window.FRONTIER_TOOLS : [];
  }

  function getToolDisciplines() {
    return Array.isArray(window.FRONTIER_TOOL_DISCIPLINES) ? window.FRONTIER_TOOL_DISCIPLINES : [];
  }

  function getWeeksCatalog() {
    return Array.isArray(window.FRONTIER_WEEKS) ? window.FRONTIER_WEEKS : [];
  }

  function findToolById(toolId) {
    if (!toolId) return null;
    var tools = getToolsCatalog();
    for (var i = 0; i < tools.length; i++) {
      if (tools[i].id === toolId) return tools[i];
    }
    return null;
  }

  function getWeekInfoForDay(dayNumber) {
    var num = Math.max(1, parseInt(dayNumber, 10) || 1);
    var weekNumber = Math.max(1, Math.ceil(num / 7));
    var weeks = getWeeksCatalog();
    for (var i = 0; i < weeks.length; i++) {
      if (weeks[i].week === weekNumber) return weeks[i];
    }
    if (weekNumber > 25 && weeks.length) {
      var omegaBase = weeks[weeks.length - 1];
      var omegaLvl = weekNumber - 25;
      return Object.assign({}, omegaBase, {
        week: weekNumber,
        startDay: (weekNumber - 1) * 7 + 1,
        endDay: weekNumber * 7,
        title: 'Semana ' + weekNumber + ' — Protocolo Ômega +' + omegaLvl,
        subtitle: 'Escala competitiva infinita (Nível Ômega +' + omegaLvl + '): até 3 anomalias simultâneas e multiplicador x' + (1 + (weekNumber - 1) * 0.25).toFixed(2) + '.',
        energyBudget: Math.max(8, 10 - Math.floor(omegaLvl / 5)),
        anomalyChance: Math.min(0.95, 0.88 + omegaLvl * 0.01),
        maxAnomalies: 3
      });
    }
    var fallbackBudgets = [6, 6, 7, 7, 8, 9, 10, 11, 12, 14];
    var fallbackChances = [0, 0, 0, 0, 0.36, 0.45, 0.54, 0.61, 0.67, 0.72];
    return {
      week: weekNumber,
      startDay: (weekNumber - 1) * 7 + 1,
      endDay: weekNumber === 7 ? 999 : weekNumber * 7,
      title: 'Semana ' + weekNumber + ' — Operação Fronteiriça',
      subtitle: 'Vigilância ampliada na Ponte de Ferro.',
      disciplineUnlock: null,
      energyBudget: fallbackBudgets[weekNumber - 1] || 6,
      anomalyChance: fallbackChances[weekNumber - 1] || 0,
      maxAnomalies: weekNumber <= 1 ? 0 : (weekNumber <= 3 ? 1 : 2)
    };
  }

  function vehicleMatchesToolFilter(vehicle, filter) {
    if (!filter || !Array.isArray(filter) || !filter.length) return true;
    if (!vehicle) return false;
    var vType = String(vehicle.type || '').toLowerCase();
    var vBody = String(vehicle.bodyStyle || '').toLowerCase();
    var vId = String(vehicle.id || '').toLowerCase();
    for (var i = 0; i < filter.length; i++) {
      var f = String(filter[i] || '').toLowerCase();
      if (f === vType || f === vBody || f === vId) return true;
      if (vehicleMatchesTypeTarget(vehicle, f)) return true;
    }
    return false;
  }

  var RED_HERRING_CLUES = [
    'O motorista boceja cansado e enxuga a testa por causa do aquecedor velho da cabine.',
    'Há poeira comum de rodovia vicinal acumulada nos para-lamas e no para-choque.',
    'Uma caixa de ferramentas chacoalha levemente no porta-malas ao estacionar.',
    'O cheiro forte dentro da cabine parece ser apenas café requentado em garrafa térmica.',
    'As bordas do passaporte estão gastas pelo uso diário de anos na estrada.',
    'O motor dá uma engasgada breve em marcha lenta, típica de vela antiga no frio.',
    'O condutor batuca no volante impaciente com a fila extensa da ponte.',
    'Um pedaço de fita isolante segura o retrovisor interno do veículo.'
  ];

  function getPermitsList() {
    var p = window.FRONTIER_PERMITS;
    if (Array.isArray(p)) return p;
    if (p && typeof p === 'object') {
      return Object.keys(p).map(function (k) {
        var entry = p[k];
        if (entry && typeof entry === 'object') {
          return Object.assign({ id: k }, entry);
        }
        return { id: k, name: String(entry) };
      });
    }
    return [];
  }

  var FALLBACK_PERMIT_NAMES = {
    sanitaria: { id: 'sanitaria', name: 'Permissão Sanitária', code: 'SAN-84' },
    agricola: { id: 'agricola', name: 'Autorização Agrícola', code: 'AGR-84' },
    diplomatica: { id: 'diplomatica', name: 'Salvo-Conduto Diplomático', code: 'DIP-84' },
    militar: { id: 'militar', name: 'Ordem Militar de Trânsito', code: 'MIL-84' },
    noturna: { id: 'noturna', name: 'Passe de Circulação Noturna', code: 'NOT-84' },
    comercial: { id: 'comercial', name: 'Licença Comercial Especial', code: 'COM-84' },
    medica: { id: 'medica', name: 'Passe Médico de Emergência', code: 'MED-84' },
    cultural: { id: 'cultural', name: 'Licença do Ministério da Cultura', code: 'CUL-84' },
    imprensa: { id: 'imprensa', name: 'Credencial de Imprensa Estatal', code: 'IMP-84' },
    carga_pesada: { id: 'carga_pesada', name: 'Autorização de Carga Pesada', code: 'PES-84' },
    estatal: { id: 'estatal', name: 'Credencial do Comitê Central', code: 'EST-84' }
  };

  function getPermitMeta(permitId) {
    if (!permitId) return null;
    var list = getPermitsList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === permitId) return list[i];
    }
    if (FALLBACK_PERMIT_NAMES[permitId]) return FALLBACK_PERMIT_NAMES[permitId];
    return {
      id: permitId,
      name: 'Permissão Especial (' + String(permitId).toUpperCase() + ')',
      code: String(permitId).slice(0, 3).toUpperCase() + '-84'
    };
  }

  function findCountryById(id) {
    var countries = getWorld().countries || [];
    for (var i = 0; i < countries.length; i++) {
      if (countries[i].id === id) return countries[i];
    }
    return countries[0];
  }

  function findDecreeById(id) {
    var all = getDecreesCatalog();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function getDecreeType(decree) {
    return (decree && (decree.type || decree.ruleType || decree.kind)) || '';
  }

  function getDecreeTarget(decree) {
    if (!decree) return null;
    if (decree.params && typeof decree.params === 'object') {
      var p = decree.params;
      if (p.category !== undefined) return p.category;
      if (p.sub !== undefined) return p.sub;
      if (p.vehicleType !== undefined) return p.vehicleType;
      if (p.color !== undefined) return p.color;
      if (p.colors !== undefined) return p.colors;
      if (p.country !== undefined) return p.country;
      if (p.maxWeight !== undefined) return p.maxWeight;
      if (p.minCargoWeight !== undefined) return p.minCargoWeight;
      if (p.item !== undefined) return p.item;
      if (p.permit !== undefined) return p.permit;
      if (p.maxDays !== undefined) return p.maxDays;
      if (p.minDays !== undefined) return p.minDays;
      if (p.purpose !== undefined) return p.purpose;
      if (p.city !== undefined) return p.city;
      if (p.licenseClass !== undefined) return p.licenseClass;
      if (p.initials !== undefined) return p.initials;
      if (p.parity !== undefined) return p.parity;
      if (p.minYear !== undefined) return p.minYear;
      if (p.smell !== undefined) return p.smell;
      if (p.maxItems !== undefined) return p.maxItems;
      if (p.discipline !== undefined) return p.discipline;
      if (p.weightFactor !== undefined) return p.weightFactor;
      if (p.value !== undefined) return p.value;
    }
    if (decree.target !== undefined) return decree.target;
    if (decree.value !== undefined) return decree.value;
    if (decree.param !== undefined) return decree.param;
    return null;
  }

  function parseStayDurationDays(stayStr) {
    var s = String(stayStr || '').toLowerCase();
    if (s.indexOf('retorno') !== -1) return 0;
    var m = s.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 1;
  }

  function extractSurnameInitial(fullName) {
    var parts = String(fullName || '').trim().split(/\s+/);
    var last = parts.length > 1 ? parts[parts.length - 1] : (parts[0] || '');
    return last ? last.charAt(0).toUpperCase() : '';
  }

  function extractPlateLastDigit(plate) {
    var digits = String(plate || '').replace(/\D/g, '');
    if (!digits.length) return null;
    return parseInt(digits.charAt(digits.length - 1), 10);
  }

  function isSevereWeather(weather) {
    var w = String(weather || '').toLowerCase();
    return w === 'neblina' || w === 'chuva' || w === 'neve' || w === 'tempestade' || w === 'noite' || w === 'noturno';
  }

  function isCargoVehicle(vehicle) {
    if (!vehicle) return false;
    var t = String(vehicle.type || '').toLowerCase();
    var b = String(vehicle.bodyStyle || '').toLowerCase();
    return t === 'caminhao' || t === 'furgao' || t === 'van' || b === 'van' || b.indexOf('truck') === 0;
  }

  function vehicleMatchesTypeTarget(vehicle, target) {
    if (!vehicle || target == null) return false;
    var targets = Array.isArray(target) ? target : [target];
    var vType = String(vehicle.type || '').toLowerCase();
    var vBody = String(vehicle.bodyStyle || '').toLowerCase();
    var vTypeName = String(vehicle.typeName || '').toLowerCase();
    for (var i = 0; i < targets.length; i++) {
      var t = String(targets[i]).toLowerCase();
      if (t === vType) return true;
      if (t === 'van' && (vType === 'furgao' || vBody === 'van')) return true;
      if (t === 'furgao' && (vType === 'van' || vBody === 'van')) return true;
      if (t === 'pickup' && (vType === 'pickup' || vBody === 'pickup' || vehicle.id === 'boiadeiro' || vTypeName === 'caminhonete')) return true;
      if (t === 'onibus' && vBody === 'bus') return true;
      if (t === 'especial' && (vType === 'especial' || vBody === 'military' || vBody === 'tractor' || vehicle.id === 'ost9' || vehicle.id === 'med3')) return true;
      if (t === 'trator' && vBody === 'tractor') return true;
      if (t === 'militar' && vBody === 'military') return true;
      if (t === 'diplomatico' && vehicle.id === 'ost9') return true;
      if (t === 'ambulancia' && (vehicle.id === 'med3' || vehicle.sideLabel === 'MED')) return true;
    }
    return false;
  }

  var ALL_LICENSE_CLASSES = ['D1', 'C2', 'B2', 'A1', 'ESP'];

  function buildAuthorizedClassesFor(reqClass) {
    var rc = reqClass || 'C2';
    if (rc === 'D1') return Math.random() < 0.55 ? ['D1'] : ['D1', 'C2'];
    if (rc === 'C2') return Math.random() < 0.7 ? ['C2'] : ['D1', 'C2'];
    if (rc === 'B2') return Math.random() < 0.65 ? ['C2', 'B2'] : ['D1', 'C2', 'B2'];
    if (rc === 'A1') return Math.random() < 0.65 ? ['C2', 'B2', 'A1'] : ['D1', 'C2', 'B2', 'A1'];
    if (rc === 'ESP') return Math.random() < 0.55 ? ['C2', 'B2', 'ESP'] : ['C2', 'B2', 'A1', 'ESP'];
    return ['C2'];
  }

  function buildInvalidAuthorizedClassesFor(reqClass) {
    var rc = reqClass || 'C2';
    if (rc === 'A1') return pick([['C2'], ['C2', 'B2'], ['D1', 'C2']]);
    if (rc === 'ESP') return pick([['C2'], ['C2', 'B2'], ['C2', 'B2', 'A1']]);
    if (rc === 'D1') return pick([['C2'], ['C2', 'B2']]);
    if (rc === 'B2') return pick([['C2'], ['D1', 'C2']]);
    if (rc === 'C2') return ['D1'];
    return ['D1'];
  }

  function getDecreeSeverity(decree) {
    if (!decree) return 'deny';
    return decree.severity === 'confiscate' ? 'confiscate' : 'deny';
  }

  function getDecreeLabel(decree) {
    return (decree && (decree.title || decree.name || decree.shortText || decree.description || decree.id)) || 'Decreto Estatal';
  }

  function targetMatches(target, value) {
    if (target == null || value == null) return false;
    if (Array.isArray(target)) return target.indexOf(value) !== -1;
    return String(target).toLowerCase() === String(value).toLowerCase();
  }

  function permitSatisfiesException(exceptionSpec, hasPermitType) {
    if (!exceptionSpec || !hasPermitType) return false;
    var reqList = Array.isArray(exceptionSpec) ? exceptionSpec : [exceptionSpec];

    if (typeof hasPermitType === 'boolean') {
      return hasPermitType;
    }
    if (typeof hasPermitType === 'function') {
      for (var i = 0; i < reqList.length; i++) {
        if (hasPermitType(reqList[i])) return true;
      }
      return false;
    }
    if (typeof hasPermitType === 'string') {
      return reqList.indexOf(hasPermitType) !== -1;
    }
    if (Array.isArray(hasPermitType)) {
      for (var j = 0; j < reqList.length; j++) {
        if (hasPermitType.indexOf(reqList[j]) !== -1) return true;
      }
      return false;
    }
    if (hasPermitType instanceof Set) {
      for (var k = 0; k < reqList.length; k++) {
        if (hasPermitType.has(reqList[k])) return true;
      }
      return false;
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // Dados Textuais de Sabor (Manchetes Infinitas, Crimes, Disfarces, Diálogos)
  // --------------------------------------------------------------------------
  var ENDLESS_HEADLINES = [
    'ALERTA VERMELHO: Contrabando recorde detectado no setor sul!',
    'MINISTÉRIO DO INTERIOR endurece revistas na Ponte de Ferro.',
    'COMUNICADO OFICIAL: Rumores de sabotagem nas cooperativas de fronteira.',
    'BOLETIM DE INTELIGÊNCIA: Agentes estrangeiros usam veículos comuns.',
    'OPERAÇÃO PENTE-FINO: Ordem de tolerância zero a documentos adulterados.',
    'ESCASSEZ NO MERCADO: Aumenta o tráfico clandestino de mantimentos e peças.',
    'TOQUE DE RECOLHER ESTENDIDO: Vigilância máxima em todos os postos.',
    'DIRETRIZ SUPREMA: Fiscais exemplares receberão bônus de produtividade.'
  ];

  var ENDLESS_BRIEFINGS = [
    'Verifique cada selo sob luz UV e não confie em motoristas apressados.',
    'O Comitê Central acompanha sua precisão. Erros serão descontados do salário.',
    'Suspeita-se de fundos falsos em veículos de carga. Use o Raio-X sempre que possível.',
    'Cidadãos honestos devem passar sem atraso; infratores devem responder à lei.',
    'Mantenha o cão farejador atento a odores incomuns e cargas lacradas.'
  ];

  var ENDLESS_WEATHERS = ['neblina', 'chuva', 'neve', 'nublado', 'noite', 'tempestade'];

  var WANTED_CRIMES = [
    'Tráfico internacional de armamentos e munição',
    'Espionagem industrial contra a República Suprema',
    'Falsificação em massa de passaportes estatais',
    'Sabotagem na Usina Hidroelétrica de Kravograd',
    'Desvio de ouro do Banco Central de Kravóvia',
    'Liderança de célula clandestina de contrabando',
    'Fuga da Penitenciária de Segurança Máxima Norte-4',
    'Furto de documentos confidenciais do Ministério da Defesa'
  ];

  var CRATE_DISGUISES = [
    'Peças Agrícolas Certificadas',
    'Enlatados da Cooperativa Estatal',
    'Livros Didáticos do Ministério',
    'Rolamentos Industriais Padrão',
    'Tecidos de Algodão Bruto',
    'Material Hospitalar Comum',
    'Ferramentas de Manutenção Viária',
    'Ração Seca para Gado',
    'Louça de Porcelana Popular',
    'Sobressalentes de Trator'
  ];

  var OCCUPATIONS = [
    'Comerciante', 'Motorista Autônomo', 'Técnico Agrícola', 'Operário Metalúrgico',
    'Representante Comercial', 'Enfermeiro', 'Professor', 'Mecânico',
    'Inspetor Sanitário', 'Funcionário Postal', 'Engenheiro Civil', 'Feirante',
    'Músico da Orquestra', 'Carpinteiro', 'Transportador Estatal', 'Diplomata'
  ];

  var PURPOSES = [
    'Comércio regional', 'Entrega de mercadorias', 'Visita familiar',
    'Turismo', 'Serviço técnico', 'Trânsito para a capital', 'Abastecimento de cooperativa',
    'Missão oficial', 'Atendimento médico', 'Mudança residencial'
  ];

  var STAY_DURATIONS = ['Trânsito (1 dia)', '3 dias', '7 dias', '14 dias', '30 dias', 'Retorno ao lar'];

  var COOP_NAMES = [
    'Cooperativa Estatal Ferro & Grão Nº 4',
    'Entreposto Logístico do Sul',
    'Armazém Coletivo Estrela Vermelha',
    'Sindicato de Transportes de Fronteira',
    'Fábrica Popular de Insumos K-12'
  ];

  var PASSENGER_RELATIONS = [
    'Cônjuge', 'Colega de cooperativa', 'Ajudante de carga', 'Parente próximo', 'Técnico acompanhante'
  ];

  var MODULAR_CONTRABAND_SETS = [
    {
      setId: 'mod_rifle',
      assembledName: 'Fuzil de Assalto Desmontado (3 Peças)',
      parts: [
        { id: 'mod_rifle_cano', name: 'Tubo de Aço Rosqueado 45cm', category: 'ferramentas', sub: 'peca_modular', weight: 1.8, metal: true, organic: false, smell: 'metal', icon: '🔩', desc: 'Peça metálica usinada; sozinha parece encanamento, mas com gatilho e coronha forma um fuzil.' },
        { id: 'mod_rifle_mola', name: 'Conjunto de Molas & Percussor', category: 'ferramentas', sub: 'peca_modular', weight: 0.9, metal: true, organic: false, smell: 'quimico', icon: '⚙️', desc: 'Mecanismo de mola de alta precisão com cheiro de óleo de armamento.' },
        { id: 'mod_rifle_coronha', name: 'Peça de Madeira Torneada Anatômica', category: 'cotidiano', sub: 'peca_modular', weight: 1.5, metal: false, organic: true, smell: 'terra', icon: '🪵', desc: 'Madeira talhada em formato suspeito de apoio de ombro.' }
      ]
    },
    {
      setId: 'mod_radio_espiao',
      assembledName: 'Transmissor Criptografado Clandestino (3 Peças)',
      parts: [
        { id: 'mod_rad_bobina', name: 'Bobina de Cobre de Alta Frequência', category: 'eletronicos', sub: 'peca_modular', weight: 1.1, metal: true, organic: false, smell: 'nenhum', icon: '🧲', desc: 'Enrolamento de cobre calibrado para ondas curtas militares.' },
        { id: 'mod_rad_cristal', name: 'Oscilador de Quartzo Cifrado', category: 'eletronicos', sub: 'peca_modular', weight: 0.4, metal: true, organic: false, smell: 'nenhum', icon: '💎', desc: 'Componente eletrônico selado; isolado parece peça de relógio.' },
        { id: 'mod_rad_antena', name: 'Haste Metálica Telescópica Dobrável', category: 'ferramentas', sub: 'peca_modular', weight: 0.8, metal: true, organic: false, smell: 'metal', icon: '📡', desc: 'Estende-se até 2 metros — ideal para transmissão clandestina.' }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // Pools de Políticas Temporárias (Anistias Curtas e Proibições Relâmpago)
  // --------------------------------------------------------------------------
  var TEMP_AMNESTY_POOL = [
    { id: 'amn_frutas', label: 'Anistia de Frutas Frescas', category: 'legumes', sub: 'fruta', reason: 'Escassez de vitaminas nos refeitórios do Partido — frutas liberadas temporariamente.' },
    { id: 'amn_raizes', label: 'Liberação de Raízes e Tubérculos', category: 'legumes', sub: 'raiz', reason: 'Estoque estatal de batatas congelou; raízes liberadas por janela curta.' },
    { id: 'amn_cafe_cha', label: 'Anistia de Café e Chás', category: 'alimentos', sub: 'cafe_cha', reason: 'Inspetores dormiram no posto — café e chá tolerados por tempo limitado.' },
    { id: 'amn_doces', label: 'Tolerância de Doces e Confeitos', category: 'alimentos', sub: 'doce', reason: 'Aniversário do Supremo Líder: guloseimas liberadas temporariamente.' },
    { id: 'amn_laticinios', label: 'Corredor de Laticínios', category: 'alimentos', sub: 'laticinio', reason: 'Vacas da cooperativa entraram em greve silenciosa; laticínios liberados.' },
    { id: 'amn_especiarias', label: 'Liberação de Especiarias', category: 'alimentos', sub: 'especiaria', reason: 'Sopa oficial foi declarada insossa demais; temperos tolerados nesta janela.' },
    { id: 'amn_remedios', label: 'Anistia Médica Emergencial', category: 'quimicos', sub: 'remedio', reason: 'Surto de gripe cinzenta no Setor 4 — remédios liberados temporariamente.' },
    { id: 'amn_sementes', label: 'Janela de Plantio Estatal', category: 'botanica', sub: 'semente', reason: 'Campanha emergencial de semeadura autoriza sementes por poucos dias.' },
    { id: 'amn_pecas_carro', label: 'Trégua de Peças Automotivas', category: 'ferramentas', sub: 'peca_carro', reason: 'Frota do Ministério quebrou na estrada; peças automotivas liberadas.' },
    { id: 'amn_musica', label: 'Semana da Música Tolerada', category: 'livros', sub: 'musica', reason: 'Festival Patriótico libera discos e partituras durante esta janela.' },
    { id: 'amn_perfumes', label: 'Anistia de Perfumes e Cosméticos', category: 'luxo', sub: 'perfume', reason: 'Delegação diplomática reclamou do cheiro na capital; perfumes liberados.' },
    { id: 'amn_aves', label: 'Liberação Temporária de Aves', category: 'animais', sub: 'ave', reason: 'Quarentena avícola suspensa temporariamente para abastecer mercados.' },
    { id: 'amn_radios', label: 'Janela de Manutenção de Rádios', category: 'eletronicos', sub: 'radio', reason: 'Transmissor estatal falhou; receptores de rádio tolerados nesta janela.' },
    { id: 'amn_roupas', label: 'Anistia de Vestuário de Inverno', category: 'cultura', sub: 'roupa_estrangeira', reason: 'Fábrica têxtil atrasou casacos — vestuário externo tolerado por poucos dias.' }
  ];

  var TEMP_FLASH_BAN_POOL = [
    { id: 'fb_alcool', label: 'Lei Seca Relâmpago (Álcool)', category: 'alimentos', sub: 'alcool', severity: 'confiscate', reason: 'Generais exageraram no banquete; qualquer bebida alcoólica deve ser confiscada!' },
    { id: 'fb_cameras', label: 'Bloqueio Relâmpago de Câmeras', category: 'eletronicos', sub: 'camera', severity: 'confiscate', reason: 'Comboio secreto cruza o país — câmeras e lentes proibidas temporariamente.' },
    { id: 'fb_mapas', label: 'Proibição Relâmpago de Mapas', category: 'livros', sub: 'mapa', severity: 'confiscate', reason: 'O governo mudou o nome de três rios; mapas antigos viraram subversão!' },
    { id: 'fb_joias', label: 'Confisco Temporário de Joias', category: 'luxo', sub: 'joia', severity: 'confiscate', reason: 'Fuga de capitais burgueses detectada — joias sob confisco imediato nesta janela.' },
    { id: 'fb_tabaco', label: 'Embargo Relâmpago de Tabaco', category: 'botanica', sub: 'tabaco', severity: 'confiscate', reason: 'Incêndio no depósito do Ministério levou à proibição súbita de tabaco.' },
    { id: 'fb_fungos', label: 'Alerta Micológico Temporário', category: 'botanica', sub: 'fungo', severity: 'confiscate', reason: 'Cogumelos suspeitos causaram alucinações no comissário; fungos proibidos.' },
    { id: 'fb_jornais', label: 'Apagão de Imprensa Externa', category: 'livros', sub: 'jornal', severity: 'confiscate', reason: 'Notícias indesejadas circulando no exterior — jornais confiscados nesta janela.' },
    { id: 'fb_moedas', label: 'Trava Cambial Relâmpago', category: 'luxo', sub: 'moeda', severity: 'confiscate', reason: 'Reforma monetária secreta em curso; moedas e divisas sob confisco temporário.' },
    { id: 'fb_repteis', label: 'Quarentena Relâmpago de Répteis', category: 'animais', sub: 'reptil', severity: 'confiscate', reason: 'Uma serpente escapou no Parlamento; répteis banidos por janela emergencial.' },
    { id: 'fb_arte', label: 'Congelamento de Obras de Arte', category: 'cultura', sub: 'arte', severity: 'confiscate', reason: 'Suspeita de contrabando de quadros do Museu Estatal — arte sob confisco temporário.' },
    { id: 'fb_carnes', label: 'Embargo Sanitário Relâmpago de Carnes', category: 'alimentos', sub: 'carne', severity: 'confiscate', reason: 'Lote deteriorado detectado na fronteira sul — carnes proibidas temporariamente.' },
    { id: 'fb_pecas_elet', label: 'Bloqueio de Componentes Eletrônicos', category: 'eletronicos', sub: 'peca_eletronica', severity: 'confiscate', reason: 'Interferência nas antenas do Partido — peças eletrônicas sob confisco relâmpago.' }
  ];

  // --------------------------------------------------------------------------
  // Utilitários de Políticas Temporárias (Anistias, Janelas e Proibições Relâmpago)
  // --------------------------------------------------------------------------
  function parseTempWindow(item) {
    if (!item || !Array.isArray(item.tempWindowDays) || item.tempWindowDays.length < 2) return null;
    var s = parseInt(item.tempWindowDays[0], 10);
    var e = parseInt(item.tempWindowDays[1], 10);
    if (isNaN(s) || isNaN(e)) return null;
    return s <= e ? [s, e] : [e, s];
  }

  function getItemTempStatus(item, dayNumber) {
    var policy = (item && item.tempPolicy) || 'none';
    var win = parseTempWindow(item);
    var day = Math.max(1, parseInt(dayNumber, 10) || 1);
    if (!win || policy === 'none') {
      return { policy: 'none', startDay: null, endDay: null, isActiveNow: false, isExpired: false, isFuture: false, reason: (item && item.tempReason) || '' };
    }
    var s = win[0];
    var e = win[1];
    return {
      policy: policy,
      startDay: s,
      endDay: e,
      isActiveNow: day >= s && day <= e,
      isExpired: day > e,
      isFuture: day < s,
      reason: (item && item.tempReason) || ''
    };
  }

  function matchesTempRule(item, rule) {
    if (!item || !rule) return false;
    if (rule.itemId) {
      return targetMatches(rule.itemId, item.id || item.itemId);
    }
    var itemSub = item.sub || item.subcategory || '';
    if (rule.category && rule.sub) {
      return targetMatches(rule.category, item.category) && targetMatches(rule.sub, itemSub);
    }
    if (rule.sub) {
      return targetMatches(rule.sub, itemSub);
    }
    if (rule.category) {
      return targetMatches(rule.category, item.category);
    }
    return false;
  }

  function extractDayNumber(dayConfigOrDay) {
    if (typeof dayConfigOrDay === 'number' && !isNaN(dayConfigOrDay)) return dayConfigOrDay;
    if (dayConfigOrDay && typeof dayConfigOrDay === 'object') {
      var n = dayConfigOrDay.dayNumber || dayConfigOrDay.day;
      if (typeof n === 'number' && !isNaN(n)) return n;
    }
    return null;
  }

  function isItemCoveredByTempAmnesty(item, dayConfig) {
    if (!item || item.alwaysIllegal || !dayConfig || !Array.isArray(dayConfig.tempAmnesties)) return false;
    var dayNum = extractDayNumber(dayConfig);
    if (dayNum == null) return false;
    for (var i = 0; i < dayConfig.tempAmnesties.length; i++) {
      var am = dayConfig.tempAmnesties[i];
      if (!am) continue;
      if (dayNum >= am.validFromDay && dayNum <= am.validUntilDay && matchesTempRule(item, am)) {
        return true;
      }
    }
    return false;
  }

  function isItemExemptByTempPolicy(item, dayConfigOrDay) {
    if (!item || item.alwaysIllegal) return false;
    var dayNum = extractDayNumber(dayConfigOrDay);
    if (dayNum == null) return false;
    var st = getItemTempStatus(item, dayNum);
    if (st.policy === 'timed_allow' && st.isActiveNow) {
      return true;
    }
    if (dayConfigOrDay && typeof dayConfigOrDay === 'object' && isItemCoveredByTempAmnesty(item, dayConfigOrDay)) {
      return true;
    }
    return false;
  }

  function getActiveFlashBanForItem(item, dayConfig) {
    if (!item || item.alwaysIllegal || !dayConfig || !Array.isArray(dayConfig.tempFlashBans)) return null;
    var dayNum = extractDayNumber(dayConfig);
    if (dayNum == null) return null;
    // Se o próprio item goza de liberação temporária ativa hoje, não contradizer com flash ban
    var st = getItemTempStatus(item, dayNum);
    if (st.policy === 'timed_allow' && st.isActiveNow) return null;
    if (isItemCoveredByTempAmnesty(item, dayConfig)) return null;

    for (var i = 0; i < dayConfig.tempFlashBans.length; i++) {
      var fb = dayConfig.tempFlashBans[i];
      if (!fb) continue;
      if (dayNum >= fb.validFromDay && dayNum <= fb.validUntilDay && matchesTempRule(item, fb)) {
        return fb;
      }
    }
    return null;
  }

  function buildDayTempRules(dayNumber, selectedDecrees) {
    var num = Math.max(1, parseInt(dayNumber, 10) || 1);
    var items = getItems();

    // Janela curta determinística (blocos de 2 dias para anistia e blocos de 2-3 dias para flash ban)
    var amnBlock = Math.floor((num - 1) / 2);
    var amnFrom = amnBlock * 2 + 1;
    var amnUntil = amnFrom + (amnBlock % 2 === 0 ? 2 : 1); // 2 ou 3 dias

    // Se algum decreto do dia proíbe uma categoria presente no pool de anistias, dá preferência tática!
    var chosenAmnBase = null;
    if (Array.isArray(selectedDecrees) && selectedDecrees.length) {
      for (var d = 0; d < selectedDecrees.length && !chosenAmnBase; d++) {
        var dec = selectedDecrees[d];
        var dt = getDecreeType(dec);
        var dv = getDecreeTarget(dec);
        if (dt === 'ban_category' && dv) {
          var matchingAmns = TEMP_AMNESTY_POOL.filter(function (a) { return targetMatches(dv, a.category); });
          if (matchingAmns.length) {
            chosenAmnBase = matchingAmns[amnBlock % matchingAmns.length];
          }
        }
      }
    }
    if (!chosenAmnBase) {
      chosenAmnBase = TEMP_AMNESTY_POOL[amnBlock % TEMP_AMNESTY_POOL.length];
    }

    var tempAmnesties = [{
      id: chosenAmnBase.id + '_d' + amnFrom,
      label: chosenAmnBase.label,
      category: chosenAmnBase.category,
      sub: chosenAmnBase.sub,
      validFromDay: amnFrom,
      validUntilDay: amnUntil,
      validUntilDate: formatDateBR(getDateForDay(amnUntil)),
      reason: chosenAmnBase.reason
    }];

    // Proibição relâmpago (bloco deslocado para não trocar exatamente no mesmo dia que a anistia)
    var fbBlock = Math.floor(num / 2);
    var fbFrom = Math.max(1, fbBlock * 2);
    var fbUntil = fbFrom + 2;
    if (num < fbFrom) { fbFrom = num; fbUntil = num + 1; }
    if (num > fbUntil) { fbFrom = num; fbUntil = num + 2; }

    var fbIdx = (fbBlock + 3) % TEMP_FLASH_BAN_POOL.length;
    var chosenFbBase = TEMP_FLASH_BAN_POOL[fbIdx];
    if (chosenFbBase.category === chosenAmnBase.category && chosenFbBase.sub === chosenAmnBase.sub) {
      chosenFbBase = TEMP_FLASH_BAN_POOL[(fbIdx + 1) % TEMP_FLASH_BAN_POOL.length];
    }

    var tempFlashBans = [{
      id: chosenFbBase.id + '_d' + fbFrom,
      label: chosenFbBase.label,
      category: chosenFbBase.category,
      sub: chosenFbBase.sub,
      validFromDay: fbFrom,
      validUntilDay: fbUntil,
      validUntilDate: formatDateBR(getDateForDay(fbUntil)),
      severity: chosenFbBase.severity || 'confiscate',
      reason: chosenFbBase.reason
    }];

    // Amostras de itens temporários do catálogo (window.FRONTIER_ITEMS)
    var allowedNowAll = [];
    var expiredAll = [];
    var bannedNowAll = [];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || !it.tempPolicy || it.tempPolicy === 'none') continue;
      var st = getItemTempStatus(it, num);
      if (st.policy === 'timed_allow') {
        if (st.isActiveNow) {
          allowedNowAll.push(it);
        } else if (st.isExpired) {
          expiredAll.push({ item: it, delta: num - st.endDay });
        }
      } else if (st.policy === 'timed_ban' && st.isActiveNow) {
        bannedNowAll.push(it);
      }
    }

    // Priorizar itens recém-expirados (menor diferença num - endDay)
    expiredAll.sort(function (a, b) { return a.delta - b.delta; });

    function summarizeTempItem(it) {
      var win = parseTempWindow(it);
      return {
        id: it.id,
        name: it.name,
        icon: it.icon || '📦',
        category: it.category,
        sub: it.sub || '',
        tempPolicy: it.tempPolicy,
        tempWindowDays: win,
        tempReason: it.tempReason || ''
      };
    }

    var timedAllowedNow = shuffle(allowedNowAll).slice(0, 8).map(summarizeTempItem);
    var recentSlice = expiredAll.filter(function (x) { return x.delta <= 3; });
    var timedExpiredRecently = shuffle(recentSlice.length ? recentSlice : expiredAll)
      .slice(0, 8)
      .map(function (x) { return summarizeTempItem(x.item); });
    var timedBannedNow = shuffle(bannedNowAll).slice(0, 8).map(summarizeTempItem);

    return {
      tempAmnesties: tempAmnesties,
      tempFlashBans: tempFlashBans,
      timedAllowedNow: timedAllowedNow,
      timedExpiredRecently: timedExpiredRecently,
      timedBannedNow: timedBannedNow
    };
  }

  // --------------------------------------------------------------------------
  // Geradores de Identidade e Placa
  // --------------------------------------------------------------------------
  function generateName(gender) {
    var world = getWorld();
    var firstList = gender === 'F' ? world.firstNamesF : world.firstNamesM;
    return pick(firstList) + ' ' + pick(world.lastNames);
  }

  function generatePlate(countryCode, suffixDigits) {
    var code = (countryCode || 'KRV').slice(0, 3).toUpperCase();
    var digits = suffixDigits
      ? String(randInt(10, 99)) + String(suffixDigits).slice(-2)
      : String(randInt(1000, 9999));
    return code + '-' + digits;
  }

  function mutatePlate(plate) {
    var parts = String(plate).split('-');
    var prefix = parts[0] || 'KRV';
    var num = parts[1] || '1234';
    // Altera sutilmente 1 ou 2 dígitos (ou 1 letra) para exigir atenção do jogador!
    var chars = num.split('');
    var idx = randInt(0, chars.length - 1);
    var oldDigit = parseInt(chars[idx], 10);
    var newDigit = isNaN(oldDigit) ? 7 : (oldDigit + randInt(1, 8)) % 10;
    chars[idx] = String(newDigit);
    var mutated = prefix + '-' + chars.join('');
    if (mutated === plate) {
      mutated = prefix + '-' + String(randInt(1000, 9999));
    }
    return mutated;
  }

  function generateDOB(age, refDate) {
    var year = refDate.getFullYear() - age;
    var month = randInt(1, 12);
    var day = randInt(1, 28);
    return pad2(day) + '/' + pad2(month) + '/' + year;
  }

  function generateDocId(prefix) {
    return prefix + '-' + randInt(10000, 99999);
  }

  // --------------------------------------------------------------------------
  // 1. createDayConfig(dayNumber)
  // --------------------------------------------------------------------------
  function areDecreesCompatible(existing, candidate) {
    if (!candidate) return false;
    var candType = getDecreeType(candidate);
    var candTarget = getDecreeTarget(candidate);

    for (var i = 0; i < existing.length; i++) {
      var d = existing[i];
      if (d.id === candidate.id) return false;
      var dType = getDecreeType(d);
      var dTarget = getDecreeTarget(d);
      // Não acumular dois limites de peso diferentes
      if (candType === 'max_weight' && dType === 'max_weight') return false;
      // Não combinar allow_only_colors com ban_color
      if ((candType === 'allow_only_colors' && (dType === 'ban_color' || dType === 'allow_only_colors')) ||
          (candType === 'ban_color' && dType === 'allow_only_colors')) return false;
      // Evitar duplicação de regras globais únicas
      var singletons = [
        'max_stay_days', 'ban_purpose', 'ban_destination_city', 'ban_license_class',
        'min_passport_validity', 'ban_name_initial', 'ban_plate_parity', 'min_vehicle_year',
        'min_cargo_weight', 'max_item_count', 'ban_mixed_categories', 'escalate_deny_to_confiscate',
        'bribe_instant_arrest', 'mandatory_forensic_discipline', 'weather_restriction', 'require_permit'
      ];
      if (candType === dType && singletons.indexOf(candType) !== -1) return false;
      // Não duplicar a mesma regra e alvo
      if (candType === dType && String(candTarget) === String(dTarget)) return false;
    }

    // Não permitir que todos os veículos ou todos os países fiquem banidos
    if (candType === 'ban_vehicle_type') {
      var vCount = existing.filter(function (d) { return getDecreeType(d) === 'ban_vehicle_type'; }).length;
      if (vCount >= 2) return false;
    }
    if (candType === 'ban_country') {
      var cCount = existing.filter(function (d) { return getDecreeType(d) === 'ban_country'; }).length;
      if (cCount >= 2) return false;
    }
    if (candType === 'ban_color') {
      var colCount = existing.filter(function (d) { return getDecreeType(d) === 'ban_color'; }).length;
      if (colCount >= 2) return false;
    }
    return true;
  }

  function createWantedProfile(dayNumber) {
    var world = getWorld();
    var gender = Math.random() < 0.7 ? 'M' : 'F';
    var name = generateName(gender);
    var foreignCountries = world.countries.filter(function (c) { return !c.isHome; });
    var country = pick(foreignCountries.length ? foreignCountries : world.countries);
    var portraitSeed = 'WANTED-' + dayNumber + '-' + randInt(100000, 999999);
    var hintDigits = pad2(randInt(10, 99));
    var reward = 120 + Math.min(180, (dayNumber - 1) * 15);

    var portraitSVG = typeof world.renderPortraitSVG === 'function'
      ? world.renderPortraitSVG(portraitSeed, { gender: gender })
      : '';

    return {
      name: name,
      gender: gender,
      portraitSeed: portraitSeed,
      portraitSVG: portraitSVG,
      country: country.name,
      countryId: country.id,
      countryCode: country.code,
      crime: pick(WANTED_CRIMES),
      reward: reward,
      plateHint: 'Final ' + hintDigits,
      plateSuffix: hintDigits
    };
  }

  function createDayConfig(dayNumber, options) {
    options = options || {};
    var num = Math.max(1, parseInt(dayNumber, 10) || 1);
    var unlockAllTools = Boolean(options.unlockAllTools);
    var rawWeekNumber = Math.ceil(num / 7);
    var weekNumber = Math.max(1, rawWeekNumber);
    var weekInfo = getWeekInfoForDay(num);
    var toolsCatalog = getToolsCatalog();
    var unlockedToolIds = toolsCatalog
      .filter(function (t) { return unlockAllTools || t.weekUnlock <= weekNumber; })
      .map(function (t) { return t.id; });
    var energyBudget = unlockAllTools
      ? 14
      : (weekInfo && weekInfo.energyBudget ? weekInfo.energyBudget : Math.min(14, 5 + weekNumber));

    var daysCatalog = getDaysCatalog();
    var allDecrees = getDecreesCatalog();
    var dateObj = getDateForDay(num);
    var currentDate = formatDateBR(dateObj);
    var dateISO = formatDateISO(dateObj);
    window.FRONTIER_CURRENT_YEAR = dateObj.getFullYear();
    var isEndless = num > daysCatalog.length;

    var title, headline, briefing, weather, quota, isNight, timeLimit, tip;
    var enableWanted = true;
    var enableBribes = true;
    var enableFlee = true;
    var selectedDecrees = [];

    if (!isEndless && daysCatalog[num - 1]) {
      var cfg = daysCatalog[num - 1];
      title = cfg.title || ('Dia ' + num + ' — Turno de Fronteira');
      headline = cfg.headline || cfg.news || 'FRONT DE FERRO: Cumprimento rigoroso dos decretos do dia.';
      briefing = cfg.briefing || cfg.subtitle || cfg.description || 'Inspecione documentos, veículos e cargas conforme o Diário Oficial.';
      weather = cfg.weather || 'nublado';
      quota = cfg.quota || Math.min(12, 5 + num);
      isNight = Boolean(cfg.isNight || weather === 'noite' || weather === 'noturno');
      timeLimit = cfg.timeLimit || cfg.shiftDuration || 300;
      tip = cfg.tip || '';
      if (typeof cfg.enableWanted === 'boolean') enableWanted = cfg.enableWanted;
      if (typeof cfg.enableBribes === 'boolean') enableBribes = cfg.enableBribes;
      if (typeof cfg.enableFlee === 'boolean') enableFlee = cfg.enableFlee;

      // Resolver decretos fixos (suporta fixedDecreeIds, fixedDecrees, decrees)
      var fixedRaw = cfg.fixedDecreeIds || cfg.fixedDecrees || cfg.decrees || cfg.mandatoryDecrees || [];
      for (var i = 0; i < fixedRaw.length; i++) {
        var entry = fixedRaw[i];
        var dec = typeof entry === 'string' ? findDecreeById(entry) : entry;
        if (dec && areDecreesCompatible(selectedDecrees, dec)) {
          selectedDecrees.push(dec);
        }
      }

      // Sortear randomDecreeCount decretos extras
      var extraCount = typeof cfg.randomDecreeCount === 'number' ? cfg.randomDecreeCount : 0;
      if (extraCount > 0 && allDecrees.length) {
        var pool = shuffle(allDecrees.filter(function (d) {
          return !d.minDay || d.minDay <= num;
        }));
        for (var j = 0; j < pool.length && extraCount > 0; j++) {
          if (areDecreesCompatible(selectedDecrees, pool[j])) {
            selectedDecrees.push(pool[j]);
            extraCount--;
          }
        }
      }
    } else {
      // Modo Infinito / Semanas Avançadas
      title = 'Dia ' + num + ' — ' + (weekInfo && weekInfo.title ? weekInfo.title : 'Estado de Sítio Contínuo');
      headline = pick(ENDLESS_HEADLINES);
      briefing = (weekInfo && weekInfo.subtitle ? weekInfo.subtitle + ' ' : '') + pick(ENDLESS_BRIEFINGS);
      weather = pick(ENDLESS_WEATHERS);
      isNight = weather === 'noite' || weather === 'noturno';
      quota = Math.min(14, 7 + Math.floor((num - daysCatalog.length) / 2));
      timeLimit = 320;
      tip = 'Semana ' + weekNumber + ': ' + unlockedToolIds.length + ' meios forenses liberados (Energia: ' + energyBudget + '). Leia as pistas sutis antes de gastar energia!';

      var targetDecreeCount = weekNumber >= 25
        ? Math.min(8, 5 + Math.floor((weekNumber - 24) / 2))
        : randInt(4, 6);
      var endlessPool = shuffle(allDecrees.filter(function (d) {
        return !d.minDay || d.minDay <= num;
      }));
      for (var k = 0; k < endlessPool.length && selectedDecrees.length < targetDecreeCount; k++) {
        if (areDecreesCompatible(selectedDecrees, endlessPool[k])) {
          selectedDecrees.push(endlessPool[k]);
        }
      }
    }

    var tempRules = buildDayTempRules(num, selectedDecrees);

    // Semana 4+: Telegrama Relâmpago no meio do turno (altera uma regra dinamicamente no veículo #3)
    var midShiftAlert = null;
    if (weekNumber >= 4) {
      var candidateMidDecrees = allDecrees.filter(function (d) {
        return (!d.minDay || d.minDay <= num) && areDecreesCompatible(selectedDecrees, d) &&
          (getDecreeType(d) === 'max_weight' || getDecreeType(d) === 'ban_color' || getDecreeType(d) === 'ban_purpose' || getDecreeType(d) === 'ban_sub');
      });
      if (candidateMidDecrees.length) {
        var alertDec = pick(candidateMidDecrees);
        midShiftAlert = {
          triggerAtVehicleIndex: 2,
          headline: '⚡ TELEGRAMA RELÂMPAGO DO MINISTÉRIO (ORDEM IMEDIATA)',
          message: 'Novo decreto entra em vigor AGORA para o restante do turno: ' + (alertDec.title || alertDec.shortLabel),
          decree: alertDec,
          triggered: false
        };
      }
    }

    // Semana 8+: Zona de Surto Epidemiológico ativa no dia
    var epidemicCountry = null;
    if (weekNumber >= 8) {
      var fCountries = (getWorld().countries || []).filter(function (c) { return !c.isHome; });
      if (fCountries.length) {
        epidemicCountry = pick(fCountries);
      }
    }

    // Semana 16+: Hierarquia Ministerial (Decreto Supremo vs. Nota de Subsecretaria sem efeito)
    var decreeConflictMemo = null;
    if (weekNumber >= 16 && selectedDecrees.length > 0) {
      var supDec = selectedDecrees[0];
      decreeConflictMemo = {
        supremeTitle: supDec.title || supDec.shortLabel,
        inferiorNote: 'Subsecretaria Regional tentou suspender "' + (supDec.title || 'Decreto') + '", mas o Carimbo Nível 3 do Comitê Central PREVALECE!'
      };
    }

    // Semana 18+: Ferramenta Forense Sabotada do Dia
    var sabotagedTool = null;
    if (weekNumber >= 18 && toolsCatalog.length) {
      var sTool = pick(toolsCatalog);
      sabotagedTool = {
        id: sTool.id,
        name: sTool.name,
        icon: sTool.icon || '⚠️'
      };
    }

    // Semana 21+: Custo de Manutenção Forense por exame
    var forensicMaintenanceCost = weekNumber >= 21
      ? (6 + Math.min(10, Math.floor((weekNumber - 21) / 2) * 2))
      : 0;

    var omegaLevel = Math.max(0, weekNumber - 25);
    var omegaInflationFactor = weekNumber >= 26
      ? Number((1 + Math.floor((weekNumber - 23) / 3) * 0.15).toFixed(2))
      : 1;
    var omegaParanoiaDecay = weekNumber >= 26
      ? Math.min(5, 2 + Math.floor(omegaLevel / 3))
      : 0;
    var omegaShiftTimeLimit = weekNumber >= 26
      ? Math.max(210, 360 - omegaLevel * 12)
      : 0;
    var scoreMultiplier = Number((1 + (weekNumber - 1) * 0.25).toFixed(2));

    var pgApi = window.FRONTIER_POSTGAME;
    var activeRegime = pgApi ? pgApi.getActiveRegime(weekNumber) : null;
    var borderWar = pgApi ? pgApi.getBorderWarForDay(num) : null;
    var familyEvent = pgApi ? pgApi.rollFamilyEvent(num) : null;
    var extremeWeatherEffect = (weekNumber >= 12 && isSevereWeather(weather))
      ? (weather === 'neve' ? 'frozen_locks' : (weather === 'tempestade' ? 'geomagnetic_xray' : 'acid_ink'))
      : null;

    // Lista de Procurados pelo Estado: aumenta de 2 em 2 a cada semana (Sem. 1 = 2, Sem. 2 = 4 ... máx. 20)
    var wantedCount = Math.min(20, weekNumber * 2);
    var wantedList = [];
    var usedWantedNames = {};
    for (var wi = 0; wi < wantedCount; wi++) {
      var wp = createWantedProfile(num);
      var triesW = 0;
      while (usedWantedNames[wp.name] && triesW < 10) {
        wp = createWantedProfile(num);
        triesW++;
      }
      usedWantedNames[wp.name] = true;
      wp.id = 'WNT-' + num + '-' + (wi + 1);
      wantedList.push(wp);
    }

    var dayConfig = {
      day: num,
      dayNumber: num,
      weekNumber: weekNumber,
      rawWeekNumber: rawWeekNumber,
      weekInfo: weekInfo,
      omegaLevel: omegaLevel,
      omegaInflationFactor: omegaInflationFactor,
      omegaParanoiaDecay: omegaParanoiaDecay,
      omegaBlindLog: weekNumber >= 26,
      omegaShiftTimeLimit: omegaShiftTimeLimit,
      activeRegime: activeRegime,
      borderWar: borderWar,
      familyEvent: familyEvent,
      extremeWeatherEffect: extremeWeatherEffect,
      scoreMultiplier: scoreMultiplier,
      energyBudget: energyBudget,
      unlockedToolIds: unlockedToolIds,
      unlockAllTools: unlockAllTools,
      midShiftAlert: midShiftAlert,
      epidemicCountry: epidemicCountry,
      decreeConflictMemo: decreeConflictMemo,
      sabotagedTool: sabotagedTool,
      forensicMaintenanceCost: forensicMaintenanceCost,
      _seenPassers: [],
      _factionContactSpawned: false,
      discoveredFactions: Array.isArray(options.discoveredFactions) ? options.discoveredFactions.slice() : [],
      escapedBlacklist: Array.isArray(options.escapedBlacklist) ? options.escapedBlacklist.slice() : [],
      title: title,
      headline: headline,
      briefing: briefing,
      tip: tip,
      weather: weather,
      isNight: isNight,
      quota: quota,
      timeLimit: timeLimit,
      enableWanted: enableWanted,
      enableBribes: enableBribes,
      enableFlee: enableFlee,
      currentDate: currentDate,
      dateStr: formatDateLongPT(dateObj),
      dateISO: dateISO,
      decrees: selectedDecrees,
      tempAmnesties: tempRules.tempAmnesties,
      tempFlashBans: tempRules.tempFlashBans,
      timedAllowedNow: tempRules.timedAllowedNow,
      timedExpiredRecently: tempRules.timedExpiredRecently,
      timedBannedNow: tempRules.timedBannedNow,
      wantedList: wantedList,
      wanted: wantedList[0] || createWantedProfile(num),
      isEndless: isEndless,
      _wantedSpawned: false,
      _wantedSpawnedCount: 0,
      _spawnedWantedIds: {},
      newspaper: null
    };

    if (window.FRONTIER_NEWSPAPER && typeof window.FRONTIER_NEWSPAPER.generateEdition === 'function') {
      try {
        dayConfig.newspaper = window.FRONTIER_NEWSPAPER.generateEdition(dayConfig, 0);
      } catch (e) {
        dayConfig.newspaper = null;
      }
    }

    return dayConfig;
  }

  // --------------------------------------------------------------------------
  // 2. itemViolatesDecree(item, decree, hasPermitType, dayConfigOrDay)
  // --------------------------------------------------------------------------
  var ITEM_LEVEL_DECREE_TYPES = {
    ban_category: true,
    ban_sub: true,
    ban_organic: true,
    ban_metal: true,
    ban_smell: true,
    ban_odor: true,
    ban_item: true,
    ban_flammable: true,
    require_permit: true
  };

  function itemViolatesDecree(item, decree, hasPermitType, dayConfigOrDay) {
    if (!item || !decree) return false;
    if (decree.permitException && permitSatisfiesException(decree.permitException, hasPermitType)) {
      return false;
    }

    var type = getDecreeType(decree);
    var target = getDecreeTarget(decree);

    // Liberação temporária ativa (timed_allow dentro da janela ou tempAmnesties do dia)
    // isenta proibições de decreto de categoria/subcategoria/item — exceto alwaysIllegal!
    if (ITEM_LEVEL_DECREE_TYPES[type] && !item.alwaysIllegal && isItemExemptByTempPolicy(item, dayConfigOrDay)) {
      return false;
    }

    switch (type) {
      case 'ban_category':
        return targetMatches(target, item.category);
      case 'ban_sub':
        return targetMatches(target, item.sub || item.subcategory);
      case 'ban_organic':
        return Boolean(item.organic || item.isOrganic);
      case 'ban_metal':
        return Boolean(item.metal || item.isMetal);
      case 'ban_smell':
      case 'ban_odor':
        return target ? targetMatches(target, item.smell) : Boolean(item.smell && item.smell !== 'nenhum');
      case 'ban_item':
        return targetMatches(target, item.id || item.itemId);
      case 'ban_flammable':
        return Boolean(item.flammable || item.smell === 'polvora' || item.sub === 'explosivo' || item.sub === 'combustivel');
      case 'require_permit':
        // Se o decreto exige permissão para uma categoria/subcategoria específica
        if (decree.category && !targetMatches(decree.category, item.category)) return false;
        if (decree.sub && !targetMatches(decree.sub, item.sub || item.subcategory)) return false;
        if (decree.category || decree.sub) {
          return !permitSatisfiesException(target || decree.permit || decree.permitException, hasPermitType);
        }
        return false;
      default:
        return false;
    }
  }

  // --------------------------------------------------------------------------
  // 3. caseViolatesDecree(caseData, decree)
  // --------------------------------------------------------------------------
  function getValidPermitIds(caseData) {
    var permits = (caseData && caseData.documents && caseData.documents.permits) || [];
    var valid = [];
    for (var i = 0; i < permits.length; i++) {
      var p = permits[i];
      if (!p.isExpired && !p.sealForged && p.valid !== false) {
        valid.push(p.type || p.id);
      }
    }
    return valid;
  }

  function getAllCaseItems(caseData) {
    var comps = (caseData && caseData.compartments) || [];
    var list = [];
    for (var i = 0; i < comps.length; i++) {
      var items = comps[i].items || [];
      for (var j = 0; j < items.length; j++) {
        list.push({ item: items[j], compartment: comps[i] });
      }
    }
    return list;
  }

  function evaluateDecreeOnCase(caseData, decree, dayConfig) {
    if (!caseData || !decree) return null;
    var validPermits = getValidPermitIds(caseData);
    var hasPermitFn = function (pid) {
      return validPermits.indexOf(pid) !== -1;
    };

    if (decree.permitException && permitSatisfiesException(decree.permitException, hasPermitFn)) {
      return null;
    }

    var type = getDecreeType(decree);
    var target = getDecreeTarget(decree);
    var sev = getDecreeSeverity(decree);
    var label = getDecreeLabel(decree);

    if (type === 'ban_vehicle_type' || type === 'ban_night_vehicle') {
      if (caseData.vehicle && vehicleMatchesTypeTarget(caseData.vehicle, target)) {
        return {
          code: 'DECREE_VEHICLE',
          decreeId: decree.id,
          severity: sev,
          label: 'Veículo proibido por decreto',
          detail: label + ' (' + caseData.vehicle.typeName + ' sem permissão de exceção).',
          detectableBy: 'Diário Oficial / Inspeção Visual'
        };
      }
    } else if (type === 'ban_color') {
      if (caseData.vehicleColor && targetMatches(target, caseData.vehicleColor.id)) {
        return {
          code: 'DECREE_COLOR',
          decreeId: decree.id,
          severity: sev,
          label: 'Cor de veículo restrita',
          detail: label + ' (veículo de cor ' + caseData.vehicleColor.name + ').',
          detectableBy: 'Diário Oficial / Inspeção Visual'
        };
      }
    } else if (type === 'ban_country') {
      var driverC = caseData.driver && caseData.driver.countryId;
      var originC = caseData.originCountry && caseData.originCountry.id;
      if (targetMatches(target, driverC) || targetMatches(target, originC)) {
        var cObj = findCountryById(targetMatches(target, driverC) ? driverC : originC);
        return {
          code: 'DECREE_COUNTRY',
          decreeId: decree.id,
          severity: sev,
          label: 'País sob embargo fronteiriço',
          detail: label + ' (' + (cObj ? cObj.name : target) + ').',
          detectableBy: 'Passaporte / Diário Oficial'
        };
      }
    } else if (type === 'max_weight') {
      var limit = Number(target);
      if (!isNaN(limit) && caseData.actualWeight > limit) {
        return {
          code: 'DECREE_MAX_WEIGHT',
          decreeId: decree.id,
          severity: sev,
          label: 'Peso acima do limite do decreto',
          detail: label + ' (Balança: ' + Math.round(caseData.actualWeight) + ' kg / Limite: ' + limit + ' kg).',
          detectableBy: 'Balança Rodoviária'
        };
      }
    } else if (type === 'require_permit' && !decree.category && !decree.sub) {
      if (!hasPermitFn(target || decree.permit)) {
        var pm = getPermitMeta(target || decree.permit);
        return {
          code: 'DECREE_REQUIRE_PERMIT',
          decreeId: decree.id,
          severity: sev,
          label: 'Sem permissão obrigatória',
          detail: label + ' (falta ' + (pm ? pm.name : 'permissão válida') + ').',
          detectableBy: 'Documentos / Permissões'
        };
      }
    } else if (type === 'max_stay_days') {
      var maxDays = Number(target);
      var stayDays = parseStayDurationDays(caseData.stayDuration);
      if (!isNaN(maxDays) && stayDays > maxDays) {
        return {
          code: 'DECREE_MAX_STAY',
          decreeId: decree.id,
          severity: sev,
          label: 'Permanência acima do limite do decreto',
          detail: label + ' (Passaporte declara "' + caseData.stayDuration + '", máximo: ' + maxDays + ' dias).',
          detectableBy: 'Passaporte (Permanência)'
        };
      }
    } else if (type === 'ban_purpose') {
      if (caseData.purpose && targetMatches(target, caseData.purpose)) {
        return {
          code: 'DECREE_PURPOSE',
          decreeId: decree.id,
          severity: sev,
          label: 'Motivo de viagem proibido por decreto',
          detail: label + ' (Passaporte declara motivo: "' + caseData.purpose + '").',
          detectableBy: 'Passaporte (Motivo da Viagem)'
        };
      }
    } else if (type === 'ban_destination_city') {
      if (caseData.destinationCity && targetMatches(target, caseData.destinationCity)) {
        return {
          code: 'DECREE_DEST_CITY',
          decreeId: decree.id,
          severity: sev,
          label: 'Cidade de destino fechada por decreto',
          detail: label + ' (Manifesto aponta destino: "' + caseData.destinationCity + '").',
          detectableBy: 'Manifesto (Origem → Destino)'
        };
      }
    } else if (type === 'ban_license_class') {
      var reqLic = (caseData.vehicle && caseData.vehicle.licenseClass) || (caseData.documents && caseData.documents.license && caseData.documents.license.primaryClass);
      if (reqLic && targetMatches(target, reqLic)) {
        return {
          code: 'DECREE_LICENSE_CLASS',
          decreeId: decree.id,
          severity: sev,
          label: 'Categoria de CNH suspensa por decreto',
          detail: label + ' (Veículo/CNH classe ' + reqLic + ' suspensa hoje).',
          detectableBy: 'Carteira de Habilitação (CNH)'
        };
      }
    } else if (type === 'min_passport_validity') {
      var minValidDays = Number(target);
      var ppDoc = caseData.documents && caseData.documents.passport;
      if (!isNaN(minValidDays) && ppDoc && !ppDoc.isExpired && ppDoc.expiryDate && dayConfig && dayConfig.currentDate) {
        var curD = parseDateBR(dayConfig.currentDate);
        var expD = parseDateBR(ppDoc.expiryDate);
        var diffDays = Math.round((expD.getTime() - curD.getTime()) / 86400000);
        if (diffDays >= 0 && diffDays < minValidDays) {
          return {
            code: 'DECREE_PASSPORT_MARGIN',
            decreeId: decree.id,
            severity: sev,
            label: 'Validade do passaporte abaixo da margem mínima',
            detail: label + ' (Vence em ' + ppDoc.expiryDate + ' — restam apenas ' + diffDays + ' dias; mínimo: ' + minValidDays + ' dias).',
            detectableBy: 'Passaporte (Data de Validade)'
          };
        }
      }
    } else if (type === 'ban_name_initial') {
      var holderFull = (caseData.documents && caseData.documents.passport && caseData.documents.passport.holderName) || (caseData.driver && caseData.driver.name) || '';
      var surInit = extractSurnameInitial(holderFull);
      if (surInit && targetMatches(target, surInit)) {
        return {
          code: 'DECREE_SURNAME_INITIAL',
          decreeId: decree.id,
          severity: sev,
          label: 'Sobrenome sob restrição alfabética do decreto',
          detail: label + ' (Portador "' + holderFull + '" possui sobrenome iniciado por "' + surInit + '").',
          detectableBy: 'Passaporte / CNH (Nome Completo)'
        };
      }
    } else if (type === 'ban_plate_parity') {
      var lastDig = extractPlateLastDigit(caseData.realPlate);
      if (lastDig !== null) {
        var isOdd = (lastDig % 2) === 1;
        if ((target === 'odd' && isOdd) || (target === 'even' && !isOdd)) {
          return {
            code: 'DECREE_PLATE_PARITY',
            decreeId: decree.id,
            severity: sev,
            label: 'Placa fora do rodízio patriótico',
            detail: label + ' (Placa real ' + caseData.realPlate + ' termina em ' + lastDig + ' — ' + (isOdd ? 'ímpar' : 'par') + ').',
            detectableBy: 'Inspeção Visual da Placa / CRLV'
          };
        }
      }
    } else if (type === 'min_vehicle_year') {
      var minYear = Number(target);
      var vYear = Number((caseData.documents && caseData.documents.registration && caseData.documents.registration.year) || (caseData.vehicle && caseData.vehicle.year));
      if (!isNaN(minYear) && !isNaN(vYear) && vYear < minYear) {
        return {
          code: 'DECREE_VEHICLE_YEAR',
          decreeId: decree.id,
          severity: sev,
          label: 'Veículo mais antigo que o ano mínimo do decreto',
          detail: label + ' (Ano no CRLV: ' + vYear + ' / Mínimo permitido: ' + minYear + ').',
          detectableBy: 'CRLV (Ano de Fabricação)'
        };
      }
    } else if (type === 'min_cargo_weight') {
      var minCargo = Number(target);
      if (!isNaN(minCargo) && isCargoVehicle(caseData.vehicle) && Number(caseData.cargoWeight || 0) < minCargo) {
        return {
          code: 'DECREE_MIN_CARGO',
          decreeId: decree.id,
          severity: sev,
          label: 'Veículo de carga abaixo do peso mínimo exigido',
          detail: label + ' (Carga real: ' + Math.round(caseData.cargoWeight || 0) + ' kg / Mínimo para vans/caminhões: ' + minCargo + ' kg).',
          detectableBy: 'Balança Rodoviária / Manifesto'
        };
      }
    } else if (type === 'allow_only_colors') {
      var allowedCols = Array.isArray(target) ? target : [target];
      if (caseData.vehicleColor && !targetMatches(allowedCols, caseData.vehicleColor.id)) {
        return {
          code: 'DECREE_ONLY_COLORS',
          decreeId: decree.id,
          severity: sev,
          label: 'Cor do veículo fora do padrão cromático oficial',
          detail: label + ' (Veículo de cor ' + caseData.vehicleColor.name + ' não está entre as cores sóbrias autorizadas).',
          detectableBy: 'Inspeção Visual / CRLV'
        };
      }
    } else if (type === 'max_item_count') {
      var maxItems = Number(target);
      var allEntriesCount = getAllCaseItems(caseData);
      var totalVolumes = 0;
      for (var ic = 0; ic < allEntriesCount.length; ic++) {
        totalVolumes += Math.max(1, Number(allEntriesCount[ic].item.quantity || 1));
      }
      if (!isNaN(maxItems) && totalVolumes > maxItems) {
        return {
          code: 'DECREE_MAX_ITEMS',
          decreeId: decree.id,
          severity: sev,
          label: 'Excesso de volumes acima do limite do decreto',
          detail: label + ' (Total no veículo: ' + totalVolumes + ' volumes / Máximo: ' + maxItems + ').',
          detectableBy: 'Manifesto & Revista de Compartimentos'
        };
      }
    } else if (type === 'ban_mixed_categories') {
      var allEntriesCat = getAllCaseItems(caseData);
      var catMap = {};
      var catList = [];
      for (var mc = 0; mc < allEntriesCat.length; mc++) {
        var cId = allEntriesCat[mc].item.category;
        if (cId && !catMap[cId]) {
          catMap[cId] = true;
          catList.push(cId);
        }
      }
      if (catList.length > 1) {
        return {
          code: 'DECREE_MIXED_CARGO',
          decreeId: decree.id,
          severity: sev,
          label: 'Carga mista de categorias diferentes proibida',
          detail: label + ' (Categorias encontradas no veículo: ' + catList.join(', ') + ').',
          detectableBy: 'Revista de Compartimentos / Arquivo Central'
        };
      }
    } else if (type === 'weather_restriction') {
      var curWeather = (dayConfig && dayConfig.weather) || '';
      if (isSevereWeather(curWeather)) {
        if (caseData.vehicle && vehicleMatchesTypeTarget(caseData.vehicle, 'moto')) {
          return {
            code: 'DECREE_WEATHER_MOTO',
            decreeId: decree.id,
            severity: sev,
            label: 'Motocicleta proibida sob clima severo',
            detail: label + ' (Clima atual: ' + curWeather + ' — motos interditadas sem Salvo-Conduto Noturno).',
            detectableBy: 'Clima no HUD / Inspeção Visual'
          };
        }
        var wFactor = Number(target) || 0.7;
        var reducedMax = Math.round(((caseData.vehicle && caseData.vehicle.maxWeight) || 2000) * wFactor);
        if (caseData.actualWeight > reducedMax) {
          return {
            code: 'DECREE_WEATHER_WEIGHT',
            decreeId: decree.id,
            severity: sev,
            label: 'Peso acima do teto reduzido por clima severo (-30%)',
            detail: label + ' (Clima ' + curWeather + ': Balança ' + Math.round(caseData.actualWeight) + ' kg / Limite reduzido: ' + reducedMax + ' kg).',
            detectableBy: 'Clima no HUD & Balança Rodoviária'
          };
        }
      }
    } else if (type === 'bribe_instant_arrest') {
      if (caseData.bribe) {
        return {
          code: 'DECREE_BRIBE_ARREST',
          decreeId: decree.id,
          severity: 'confiscate',
          label: 'Tentativa de suborno sob Protocolo Anti-Corrupção',
          detail: label + ' (Motorista ofereceu propina de ₵ ' + (caseData.bribe.amount || 0) + ' — prisão imediata obrigatória).',
          detectableBy: 'Oferta de Suborno no Balcão'
        };
      }
    }

    // Verifica itens no veículo (respeitando políticas temporárias / anistias do dia)
    var dayCtx = dayConfig || (caseData && caseData.dayNumber ? { dayNumber: caseData.dayNumber } : null);
    var entries = getAllCaseItems(caseData);
    var offending = [];
    for (var i = 0; i < entries.length; i++) {
      if (itemViolatesDecree(entries[i].item, decree, hasPermitFn, dayCtx)) {
        offending.push(entries[i].item.name);
      }
    }
    if (offending.length) {
      return {
        code: 'DECREE_ITEM',
        decreeId: decree.id,
        severity: sev,
        label: 'Carga proibida por decreto',
        detail: label + ' — encontrado: ' + offending.slice(0, 3).join(', ') + '.',
        detectableBy: 'Revista de Compartimentos'
      };
    }

    return null;
  }

  function caseViolatesDecree(caseData, decree, dayConfig) {
    return Boolean(evaluateDecreeOnCase(caseData, decree, dayConfig));
  }

  // --------------------------------------------------------------------------
  // Auditoria Completa das Infrações Reais de um Caso
  // --------------------------------------------------------------------------
  function computeCaseViolations(caseData, dayConfig) {
    var violations = [];
    var docs = caseData.documents || {};
    var decrees = (dayConfig && dayConfig.decrees) || [];

    // 1. Procurado do Dia
    if (caseData.isWanted) {
      violations.push({
        code: 'WANTED_FUGITIVE',
        severity: 'confiscate',
        label: 'Procurado do Dia detectado!',
        detail: 'Identidade real: ' + caseData.driver.realName + ' (usando nome falso "' + caseData.driver.name + '").',
        detectableBy: 'Cartaz de Procurado (Rosto / Placa)'
      });
    }

    // 2. Selos falsificados (Luz UV)
    if (docs.passport && docs.passport.sealForged) {
      violations.push({
        code: 'FORGED_PASSPORT_SEAL',
        severity: 'confiscate',
        label: 'Selo falsificado no Passaporte',
        detail: 'O carimbo do passaporte não possui tinta UV oficial e tem falha geométrica.',
        detectableBy: 'Lanterna UV'
      });
    }
    if (docs.registration && docs.registration.sealForged) {
      violations.push({
        code: 'FORGED_CRLV_SEAL',
        severity: 'confiscate',
        label: 'Selo falsificado no CRLV',
        detail: 'O selo de licenciamento do veículo é falsificado (sem fluorescência UV).',
        detectableBy: 'Lanterna UV'
      });
    }
    if (docs.manifest && docs.manifest.sealForged) {
      violations.push({
        code: 'FORGED_MANIFEST_SEAL',
        severity: 'confiscate',
        label: 'Selo falsificado no Manifesto',
        detail: 'O manifesto de carga traz carimbo aduaneiro adulterado.',
        detectableBy: 'Lanterna UV'
      });
    }
    if (docs.license && docs.license.sealForged) {
      violations.push({
        code: 'FORGED_LICENSE_SEAL',
        severity: 'confiscate',
        label: 'Selo falsificado na CNH',
        detail: 'O carimbo da Carteira de Habilitação não possui tinta UV oficial.',
        detectableBy: 'Lanterna UV'
      });
    }
    var permits = docs.permits || [];
    for (var pIdx = 0; pIdx < permits.length; pIdx++) {
      var perm = permits[pIdx];
      if (perm.sealForged) {
        violations.push({
          code: 'FORGED_PERMIT_SEAL',
          severity: 'confiscate',
          label: 'Permissão falsificada (' + perm.name + ')',
          detail: 'A permissão especial "' + perm.name + '" possui selo falsificado.',
          detectableBy: 'Lanterna UV'
        });
      } else if (perm.isExpired) {
        violations.push({
          code: 'EXPIRED_PERMIT',
          severity: 'deny',
          label: 'Permissão vencida (' + perm.name + ')',
          detail: 'A permissão "' + perm.name + '" venceu em ' + perm.expiryDate + '.',
          detectableBy: 'Verificação de Datas'
        });
      }
    }

    // 3. Passaporte, CNH e CRLV vencidos / divergentes
    if (docs.passport && docs.passport.isExpired) {
      violations.push({
        code: 'EXPIRED_PASSPORT',
        severity: 'deny',
        label: 'Passaporte vencido',
        detail: 'Validade expirada em ' + docs.passport.expiryDate + ' (hoje é ' + dayConfig.currentDate + ').',
        detectableBy: 'Verificação de Datas'
      });
    }
    if (docs.license && docs.license.isExpired) {
      violations.push({
        code: 'EXPIRED_LICENSE',
        severity: 'deny',
        label: 'CNH vencida',
        detail: 'Carteira de Habilitação venceu em ' + docs.license.expiryDate + ' (hoje é ' + dayConfig.currentDate + ').',
        detectableBy: 'Verificação de Datas / CNH'
      });
    }
    if (
      docs.license &&
      docs.passport &&
      docs.license.holderName &&
      docs.license.holderName !== docs.passport.holderName
    ) {
      violations.push({
        code: 'LICENSE_NAME_MISMATCH',
        severity: 'confiscate',
        label: 'Nome divergente na CNH',
        detail: 'Passaporte: "' + docs.passport.holderName + '" / CNH: "' + docs.license.holderName + '".',
        detectableBy: 'Passaporte vs CNH'
      });
    }
    if (docs.license && caseData.vehicle && caseData.vehicle.licenseClass) {
      var reqLicClass = caseData.vehicle.licenseClass;
      var authList = Array.isArray(docs.license.authorizedClasses) ? docs.license.authorizedClasses : [];
      if (authList.indexOf(reqLicClass) === -1) {
        violations.push({
          code: 'INVALID_LICENSE_CLASS',
          severity: 'deny',
          label: 'Categoria da CNH incompatível (' + reqLicClass + ')',
          detail: 'Veículo exige categoria ' + reqLicClass + ', mas a CNH autoriza apenas: ' + (authList.length ? authList.join(', ') : 'nenhuma') + '.',
          detectableBy: 'Carteira de Habilitação (CNH)'
        });
      }
    }
    if (docs.registration && docs.registration.isExpired) {
      violations.push({
        code: 'EXPIRED_REGISTRATION',
        severity: 'deny',
        label: 'CRLV do veículo vencido',
        detail: 'Documento do veículo venceu em ' + docs.registration.expiryDate + '.',
        detectableBy: 'Verificação de Datas'
      });
    }
    if (docs.registration && docs.registration.plate !== caseData.realPlate) {
      violations.push({
        code: 'PLATE_MISMATCH',
        severity: 'deny',
        label: 'Placa divergente do CRLV',
        detail: 'Placa no veículo: ' + caseData.realPlate + ' / Placa no CRLV: ' + docs.registration.plate + '.',
        detectableBy: 'Inspeção Visual / CRLV'
      });
    }
    if (docs.registration && docs.registration.colorId !== caseData.vehicleColor.id) {
      violations.push({
        code: 'COLOR_MISMATCH',
        severity: 'deny',
        label: 'Cor divergente do CRLV',
        detail: 'Cor real do veículo: ' + caseData.vehicleColor.name + ' / Cor no CRLV: ' + docs.registration.colorName + '.',
        detectableBy: 'Inspeção Visual / CRLV'
      });
    }

    // 4. Sobrepeso em relação ao limite estrutural do veículo
    if (caseData.actualWeight > caseData.vehicle.maxWeight) {
      violations.push({
        code: 'VEHICLE_OVERWEIGHT',
        severity: 'deny',
        label: 'Excesso de peso no veículo',
        detail: 'Peso na balança: ' + Math.round(caseData.actualWeight) + ' kg (máximo do veículo: ' + caseData.vehicle.maxWeight + ' kg).',
        detectableBy: 'Balança Rodoviária'
      });
    }

    // 5. Itens sempre ilegais, ocultos em fundo falso, disfarçados em caixa lacrada ou sob regime temporário
    var entries = getAllCaseItems(caseData);
    var validPermits = getValidPermitIds(caseData);
    var hasPermitFn = function (pid) { return validPermits.indexOf(pid) !== -1; };
    var currentDayNum = extractDayNumber(dayConfig) || caseData.dayNumber || 1;

    for (var i = 0; i < entries.length; i++) {
      var it = entries[i].item;
      var comp = entries[i].compartment;

      // Atualiza lista de decretos violados no próprio item para a UI destacar!
      it.violatesDecrees = [];
      for (var dIdx = 0; dIdx < decrees.length; dIdx++) {
        if (itemViolatesDecree(it, decrees[dIdx], hasPermitFn, dayConfig)) {
          it.violatesDecrees.push(decrees[dIdx].id);
        }
      }

      if (it.alwaysIllegal) {
        violations.push({
          code: 'ALWAYS_ILLEGAL_ITEM',
          severity: 'confiscate',
          label: 'Contrabando proibido: ' + it.name,
          detail: it.name + ' encontrado em "' + comp.name + '"' + (it.inSealedCrate ? ' (dentro de caixa lacrada)' : '') + '.',
          detectableBy: comp.hidden ? 'Raio-X / Cão Farejador' : (it.inSealedCrate ? 'Pé-de-Cabra' : 'Revista de Compartimentos')
        });
      } else if (it.hiddenInFalseBottom || (!it.declared && it.inSealedCrate && it.disguisedAs)) {
        violations.push({
          code: 'CONCEALED_SMUGGLING',
          severity: 'confiscate',
          label: 'Carga oculta não declarada: ' + it.name,
          detail: it.hiddenInFalseBottom
            ? it.name + ' escondido em fundo falso ("' + comp.name + '") fora do manifesto.'
            : it.name + ' oculto em caixa lacrada rotulada falsamente como "' + it.disguisedAs + '".',
          detectableBy: it.hiddenInFalseBottom ? 'Raio-X / Cão Farejador' : 'Pé-de-Cabra / Manifesto'
        });
      }

      // 5b. Políticas Temporárias do Item (timed_allow expirado / timed_ban ativo) e Proibições Relâmpago do Dia
      if (!it.alwaysIllegal) {
        var tempSt = getItemTempStatus(it, currentDayNum);
        if (tempSt.policy === 'timed_allow' && tempSt.isExpired) {
          violations.push({
            code: 'EXPIRED_TEMP_ALLOW',
            severity: 'confiscate',
            label: 'Liberação temporária expirou no Dia ' + tempSt.endDay + ': ' + it.name,
            detail: it.name + ' era permitido apenas nos Dias ' + tempSt.startDay + '–' + tempSt.endDay + ' (expirou no Dia ' + tempSt.endDay + '; hoje é Dia ' + currentDayNum + ').' + (tempSt.reason ? ' ' + tempSt.reason : ''),
            detectableBy: 'Jornal / Quadro de Validades Temporárias'
          });
        } else if (tempSt.policy === 'timed_ban' && tempSt.isActiveNow) {
          violations.push({
            code: 'TEMP_BANNED_ITEM',
            severity: 'confiscate',
            label: 'Proibição temporária (Dias ' + tempSt.startDay + '–' + tempSt.endDay + '): ' + it.name,
            detail: it.name + ' está em proibição temporária nos Dias ' + tempSt.startDay + '–' + tempSt.endDay + ' (hoje é Dia ' + currentDayNum + ').' + (tempSt.reason ? ' ' + tempSt.reason : ''),
            detectableBy: 'Jornal / Quadro de Proibições Temporárias'
          });
        }

        var activeFlash = getActiveFlashBanForItem(it, dayConfig);
        if (activeFlash) {
          it.violatesDecrees.push(activeFlash.id);
          violations.push({
            code: 'TEMP_FLASH_BAN',
            severity: activeFlash.severity === 'deny' ? 'deny' : 'confiscate',
            label: 'Proibição relâmpago (Dias ' + activeFlash.validFromDay + '–' + activeFlash.validUntilDay + '): ' + it.name,
            detail: activeFlash.label + ' — ' + it.name + ' proibido temporariamente até o Dia ' + activeFlash.validUntilDay + '. ' + (activeFlash.reason || ''),
            detectableBy: 'Jornal / Regras Temporárias do Dia'
          });
        }
      }
    }

    // 6. Decretos do Dia
    for (var k = 0; k < decrees.length; k++) {
      var decViol = evaluateDecreeOnCase(caseData, decrees[k], dayConfig);
      if (decViol) {
        violations.push(decViol);
      }
    }

    // 7. Anomalias Forenses Avançadas (Semanas 5–10+)
    var forensicList = Array.isArray(caseData.forensicAnomalies) ? caseData.forensicAnomalies : [];
    for (var fa = 0; fa < forensicList.length; fa++) {
      var anom = forensicList[fa];
      if (!anom) continue;
      violations.push({
        code: anom.code || 'FORENSIC_ANOMALY',
        severity: anom.severity === 'deny' ? 'deny' : 'confiscate',
        label: anom.label || anom.anomalyTitle || 'Anomalia Forense Detectada',
        detail: anom.detail || anom.anomalyDetail || 'Irregularidade confirmada por inspeção forense especializada.',
        detectableBy: (anom.toolIcon ? anom.toolIcon + ' ' : '') + (anom.toolName || 'Inspeção Forense'),
        toolId: anom.toolId || null,
        isForensic: true
      });
    }

    // 8. Novas Mecânicas Progressivas (Semanas 2–10+)
    // 8a. Semana 2+: Guia de Origem da Cooperativa divergente do Manifesto
    if (docs.originGuide && docs.manifest) {
      var og = docs.originGuide;
      if (og.sealForged) {
        violations.push({
          code: 'FORGED_ORIGIN_GUIDE_SEAL',
          severity: 'confiscate',
          label: 'Selo falsificado na Guia de Origem',
          detail: 'A Guia da Cooperativa de Origem apresenta carimbo sem fluorescência UV.',
          detectableBy: 'Lanterna UV / Guia de Origem'
        });
      }
      if (og.weightMismatch) {
        violations.push({
          code: 'ORIGIN_GUIDE_MISMATCH',
          severity: 'deny',
          label: 'Peso divergente entre Guia de Origem e Manifesto',
          detail: 'Guia de Origem declara ' + og.declaredTotalWeight + ' kg, mas Manifesto declara ' + docs.manifest.totalDeclaredWeight + ' kg.',
          detectableBy: 'Guia de Origem × Manifesto'
        });
      } else if (og.cityMismatch) {
        violations.push({
          code: 'ORIGIN_GUIDE_MISMATCH',
          severity: 'deny',
          label: 'Cidade de saída divergente na Guia de Origem',
          detail: 'Guia de Origem aponta saída de "' + og.originCity + '", mas Manifesto/Passaporte indica "' + caseData.originCity + '".',
          detectableBy: 'Guia de Origem × Manifesto'
        });
      }
    }

    // 8b. Semana 3+: Passageiros a bordo (passaporte vencido, falsificado ou procurado)
    var paxList = Array.isArray(caseData.passengers) ? caseData.passengers : [];
    for (var px = 0; px < paxList.length; px++) {
      var pax = paxList[px];
      if (pax.isWanted) {
        violations.push({
          code: 'PASSENGER_WANTED',
          severity: 'confiscate',
          label: 'Passageiro é o Procurado do Dia!',
          detail: 'O acompanhante "' + pax.name + '" corresponde ao retrato do Procurado do Dia!',
          detectableBy: 'Cartão de Passageiros × Cartaz de Procurado'
        });
      }
      if (pax.sealForged) {
        violations.push({
          code: 'PASSENGER_FORGED_SEAL',
          severity: 'confiscate',
          label: 'Passaporte falsificado de passageiro (' + pax.name + ')',
          detail: 'O documento do passageiro ' + pax.name + ' falhou na inspeção UV.',
          detectableBy: 'Lanterna UV / Cartão de Passageiros'
        });
      } else if (pax.isExpired) {
        violations.push({
          code: 'PASSENGER_EXPIRED_PASSPORT',
          severity: 'deny',
          label: 'Passaporte vencido de passageiro (' + pax.name + ')',
          detail: 'O passaporte do acompanhante ' + pax.name + ' venceu em ' + pax.expiryDate + '.',
          detectableBy: 'Cartão de Passageiros (Validade)'
        });
      }
    }

    // 8c. Semana 3+: Contrabando Modular Desmontado (3 peças espalhadas nos compartimentos)
    var modCounts = {};
    for (var mi = 0; mi < entries.length; mi++) {
      var mSetId = entries[mi].item && entries[mi].item.modularSetId;
      if (mSetId) {
        modCounts[mSetId] = (modCounts[mSetId] || 0) + 1;
      }
    }
    for (var ms = 0; ms < MODULAR_CONTRABAND_SETS.length; ms++) {
      var mSet = MODULAR_CONTRABAND_SETS[ms];
      if ((modCounts[mSet.setId] || 0) >= 3) {
        violations.push({
          code: 'MODULAR_CONTRABAND',
          severity: 'confiscate',
          label: 'Contrabando desmontado detectado: ' + mSet.assembledName,
          detail: 'As 3 peças espalhadas nos compartimentos formam um(a) ' + mSet.assembledName + ' ilegal!',
          detectableBy: 'Revista Completa de Todos os Compartimentos'
        });
      }
    }

    // 8d. Semana 4+: Mentira Verbal no Interrogatório contradizendo o Passaporte/Manifesto
    if (caseData.verbalLie) {
      violations.push({
        code: 'VERBAL_CONTRADICTION',
        severity: 'deny',
        label: 'Contradição verbal no interrogatório',
        detail: caseData.verbalLie.detail,
        detectableBy: 'Interrogatório (Destino) × Passaporte/Manifesto'
      });
    }

    // 8e. Semana 5+: Cifra UV oculta em Arquivo Particular
    var hasUvCipher = entries.some(function (e) { return e.item && e.item.hasUvCipher; });
    if (hasUvCipher) {
      violations.push({
        code: 'UV_CIPHER_CONTRABAND',
        severity: 'confiscate',
        label: 'Mensagem cifrada em tinta UV encontrada em Arquivo Privado!',
        detail: 'Sob Luz UV, o arquivo particular revela coordenadas secretas da Resistência.',
        detectableBy: 'Revista de Compartimentos + Lanterna UV'
      });
    }

    // 8f. Semana 8+: Zona de Surto Epidemiológico (exige Alvará Fitossanitário)
    if (dayConfig && dayConfig.epidemicCountry && caseData.originCountry &&
        caseData.originCountry.id === dayConfig.epidemicCountry.id &&
        !hasPermitFn('sanitario')) {
      violations.push({
        code: 'EPIDEMIC_QUARANTINE',
        severity: 'deny',
        label: 'Viajante de Zona de Surto sem Alvará Fitossanitário',
        detail: dayConfig.epidemicCountry.name + ' está em alerta epidemiológico hoje; exige Alvará Fitossanitário válido.',
        detectableBy: 'Passaporte (Origem) + Alerta Epidemiológico'
      });
    }

    // 8g. Semana 15+: Clonagem de Identidade/Placa de cidadão que já passou hoje
    if (caseData.clonedIdentity) {
      violations.push({
        code: 'CLONED_TURN_IDENTITY',
        severity: 'confiscate',
        label: 'Clonagem de placa/identidade no mesmo turno!',
        detail: 'A placa/identidade "' + caseData.clonedIdentity.matchText + '" já cruzou a fronteira hoje! Confira o Livro de Registro do Turno.',
        detectableBy: 'Livro de Registro do Turno (Semana 15+)'
      });
    }

    // 8h. Semana 19+: Falso Fiscal da Corregedoria
    if (caseData.inspectorClaim === 'impostor') {
      violations.push({
        code: 'FAKE_INSPECTOR_IMPOSTOR',
        severity: 'confiscate',
        label: 'Impostor disfarçado de Fiscal da Corregedoria!',
        detail: 'Apresentou uniforme oficial exigindo passagem livre, mas sua credencial é falsa.',
        detectableBy: 'Luz UV / Forense Documental (Semana 19+)'
      });
    }

    // 8i. Semana 24+: Foragido da Lista Negra retornando disfarçado
    if (caseData.isBlacklistReturn) {
      violations.push({
        code: 'BLACKLIST_RETURNER',
        severity: 'confiscate',
        label: 'Foragido da Lista Negra retornando disfarçado!',
        detail: 'Criminoso reincidente de turnos anteriores tentando cruzar sob novo nome/veículo.',
        detectableBy: 'Cartaz / Registro de Lista Negra (Semana 24+)'
      });
    }

    // 8k. Pós-Game: Troca de motorista com passageiro na fila (#8)
    if (caseData.driverSwappedWithPax) {
      violations.push({
        code: 'DRIVER_SEAT_SWAP',
        severity: 'confiscate',
        label: 'Troca fraudulenta de motorista na fila!',
        detail: 'A CNH apresentada pertence ao passageiro "' + caseData.driverSwappedWithPax + '", não a quem está dirigindo!',
        detectableBy: 'CNH × Cartão de Passageiros'
      });
    }

    // 8l. Pós-Game: Contrabando dissolvido em líquidos (#6)
    if (caseData.liquidSmuggling) {
      violations.push({
        code: 'LIQUID_SMUGGLING',
        severity: 'confiscate',
        label: 'Contrabando dissolvido em carga líquida!',
        detail: 'Anomalia química de densidade detectada nos galões/tanques do veículo.',
        detectableBy: 'Refratômetro / Espectrômetro / Balança'
      });
    }

    // 8j. Semana 22+: Imunidade Diplomática Parcial (isenta apenas 'deny', nunca 'confiscate')
    if (caseData.partialDiplomaticImmunity) {
      violations = violations.filter(function (v) { return v.severity === 'confiscate'; });
    }

    // Determinar ação esperada
    var expectedAction = 'approve';
    for (var v = 0; v < violations.length; v++) {
      if (violations[v].severity === 'confiscate') {
        expectedAction = 'confiscate';
        break;
      }
      expectedAction = 'deny';
    }

    // Lei Marcial de Tolerância Zero: eleva qualquer NEGAR para CONFISCAR
    var hasMartialEscalate = decrees.some(function (dd) {
      return getDecreeType(dd) === 'escalate_deny_to_confiscate';
    });
    if (hasMartialEscalate && expectedAction === 'deny') {
      expectedAction = 'confiscate';
      violations.push({
        code: 'DECREE_MARTIAL_ESCALATE',
        severity: 'confiscate',
        label: 'Lei Marcial de Tolerância Zero ativa',
        detail: 'Infração administrativa elevada para CONFISCAR/PRENDER pelo Decreto de Tolerância Zero.',
        detectableBy: 'Pasta de Decretos (Lei Marcial)'
      });
    }

    return {
      violations: violations,
      expectedAction: expectedAction
    };
  }

  // --------------------------------------------------------------------------
  // Criação de Instância de Item nos Compartimentos
  // --------------------------------------------------------------------------
  var _uidCounter = 1;
  function makeItemInstance(catalogItem, opts) {
    opts = opts || {};
    var qty = opts.quantity || 1;
    var unitWeight = Number(catalogItem.weight) || 5;
    var totalWeight = opts.overrideWeight != null ? opts.overrideWeight : round1(unitWeight * qty);

    return {
      uid: 'item-' + (_uidCounter++),
      itemId: catalogItem.id,
      id: catalogItem.id,
      name: qty > 1 ? catalogItem.name + ' (x' + qty + ')' : catalogItem.name,
      baseName: catalogItem.name,
      quantity: qty,
      category: catalogItem.category,
      sub: catalogItem.sub || catalogItem.subcategory || '',
      weight: totalWeight,
      unitWeight: unitWeight,
      alwaysIllegal: Boolean(catalogItem.alwaysIllegal),
      smell: catalogItem.smell || 'nenhum',
      metal: Boolean(catalogItem.metal),
      organic: Boolean(catalogItem.organic),
      icon: catalogItem.icon || '📦',
      desc: catalogItem.desc || catalogItem.description || '',
      tempPolicy: catalogItem.tempPolicy || 'none',
      tempWindowDays: parseTempWindow(catalogItem),
      tempReason: catalogItem.tempReason || '',
      declared: opts.declared !== false,
      inSealedCrate: Boolean(opts.inSealedCrate),
      crateOpened: false,
      disguisedAs: opts.disguisedAs || null,
      hiddenInFalseBottom: Boolean(opts.hiddenInFalseBottom),
      isContraband: Boolean(opts.isContraband || catalogItem.alwaysIllegal),
      dogAlert: Boolean(
        catalogItem.alwaysIllegal ||
        opts.hiddenInFalseBottom ||
        opts.isContraband ||
        catalogItem.smell === 'polvora' ||
        catalogItem.smell === 'droga' ||
        catalogItem.smell === 'animal' ||
        catalogItem.smell === 'quimico'
      ),
      violatesDecrees: []
    };
  }

  // --------------------------------------------------------------------------
  // Diálogos de Interrogatório e Suborno
  // --------------------------------------------------------------------------
  function buildInterrogation(caseData, dayConfig) {
    var d = caseData.driver;
    var dest = caseData.destinationCity;
    var origin = caseData.originCity + ', ' + caseData.originCountry.name;
    var declaredList = (caseData.documents.manifest && caseData.documents.manifest.declaredItems) || [];
    var declaredSummary = declaredList.length
      ? declaredList.map(function (x) { return x.name; }).slice(0, 3).join(', ')
      : 'apenas bagagem pessoal, nada comercial';

    var hasHidden = caseData.violations.some(function (v) {
      return v.code === 'CONCEALED_SMUGGLING' || v.code === 'ALWAYS_ILLEGAL_ITEM';
    });
    var hasDocError = caseData.violations.some(function (v) {
      return v.code.indexOf('EXPIRED') !== -1 || v.code.indexOf('MISMATCH') !== -1 || v.code.indexOf('FORGED') !== -1 || v.code === 'INVALID_LICENSE_CLASS';
    });
    var hasLicenseClassErr = caseData.violations.some(function (v) {
      return v.code === 'INVALID_LICENSE_CLASS';
    });
    var hasLicenseNameErr = caseData.violations.some(function (v) {
      return v.code === 'LICENSE_NAME_MISMATCH';
    });
    var hasDecreeError = caseData.violations.some(function (v) {
      return v.code.indexOf('DECREE_') === 0 || v.code === 'VEHICLE_OVERWEIGHT';
    });
    var hasExpiredTempAllow = caseData.violations.some(function (v) {
      return v.code === 'EXPIRED_TEMP_ALLOW';
    });
    var hasTempBanError = caseData.violations.some(function (v) {
      return v.code === 'TEMP_BANNED_ITEM' || v.code === 'TEMP_FLASH_BAN';
    });
    var forensicAnoms = Array.isArray(caseData.forensicAnomalies) ? caseData.forensicAnomalies : [];
    var hasForensicDoc = forensicAnoms.some(function (a) { return a.discipline === 'doc_forensics'; });
    var hasForensicMech = forensicAnoms.some(function (a) { return a.discipline === 'mech_inspect' || a.discipline === 'sci_physics'; });
    var hasForensicBio = forensicAnoms.some(function (a) { return a.discipline === 'bio_psych'; });
    var hasForensicIntel = forensicAnoms.some(function (a) { return a.discipline === 'intel_counter' || a.discipline === 'martial_law'; });

    var dlgEngine = window.FRONTIER_DIALOGUES;
    var hasPrivateFiles = getAllCaseItems(caseData).some(function (e) {
      return e.item && e.item.sub === 'arquivo_privado';
    });

    if (dlgEngine && typeof dlgEngine.compose === 'function') {
      var isTense = caseData.expectedAction !== 'approve';
      var gKey = caseData.expectedAction === 'approve' ? 'greeting_clean' : 'greeting_suspect';
      var dKey = caseData.isWanted
        ? 'destino_wanted'
        : (hasForensicBio ? 'destino_bio_nervous' : (hasForensicIntel ? 'destino_intel' : 'destino_normal'));
      var cKey = hasHidden
        ? 'carga_hidden'
        : (hasPrivateFiles ? 'carga_private_files' : (hasForensicMech ? 'carga_mech' : ((hasExpiredTempAllow || hasTempBanError || hasDecreeError) ? 'carga_decree' : 'carga_clean')));
      var docKey = caseData.violations.some(function (v) { return v.code.indexOf('FORGED') !== -1; }) || hasForensicDoc
        ? 'documento_forged'
        : ((hasLicenseNameErr || hasLicenseClassErr) ? 'documento_cnh_err' : ((hasDocError || caseData.isWanted) ? 'documento_expired_or_mismatch' : 'documento_clean'));
      var pKey = caseData.expectedAction === 'approve'
        ? 'pressionar_clean'
        : (caseData.expectedAction === 'deny' ? 'pressionar_deny' : 'pressionar_criminal');

      var dResp = dlgEngine.compose(dKey, caseData, { tense: isTense });
      if (caseData.verbalLie && caseData.verbalLie.spokenLine) {
        dResp = caseData.verbalLie.spokenLine;
      }

      return {
        greeting: dlgEngine.compose(gKey, caseData, { tense: isTense }),
        interrogation: {
          destino: dResp,
          carga: dlgEngine.compose(cKey, caseData, { tense: isTense }),
          documento: dlgEngine.compose(docKey, caseData, { tense: isTense }),
          pressionar: dlgEngine.compose(pKey, caseData, { tense: isTense })
        }
      };
    }

    var greetingsClean = [
      'Bom dia, inspetor. Aqui estão todos os meus papéis em ordem.',
      'Saudações à República. Seguem passaporte, documento do veículo e manifesto.',
      'Tudo certo por aqui, senhor fiscal. Pode conferir com calma.',
      'Glória a Kravóvia. Estou apenas seguindo viagem para ' + dest + '.'
    ];
    var greetingsSuspect = [
      'Com licença, inspetor... estou com um pouco de pressa, dá pra agilizar?',
      'Aqui estão os papéis. Já passei por aqui dezenas de vezes, nunca deu problema.',
      'Boa tarde... tudo absolutamente normal no veículo, nem precisa perder tempo abrindo tudo.',
      'Se o senhor carimbar logo, eu desobstruo a fila rapidamente.'
    ];

    var greeting = caseData.expectedAction === 'approve' ? pick(greetingsClean) : pick(greetingsSuspect);

    var destinoResp = 'Venho de ' + origin + ' com destino a ' + dest + '. Motivo: ' + caseData.purpose + ' (' + caseData.stayDuration + ').';
    if (caseData.isWanted) {
      destinoResp = 'É... venho do interior, indo visitar uns parentes em ' + dest + '. Viagem curta, sem importância.';
    } else if (hasForensicBio) {
      destinoResp = 'Venho de ' + origin + '... quer dizer, sim, ' + caseData.originCity + '! Indo para ' + dest + '. Estou apenas cansado da viagem.';
    } else if (hasForensicIntel) {
      destinoResp = 'Rota direta de ' + origin + ' para ' + dest + '. Não parei em lugar nenhum e não devo satisfações além do formulário.';
    }

    var cargaResp;
    if (hasHidden) {
      cargaResp = pick([
        'Estou levando só ' + declaredSummary + '. O resto é peso morto do próprio veículo.',
        'Só o que está escrito no manifesto: ' + declaredSummary + '. Não abri aquelas caixas, já vieram lacradas da fábrica.',
        'Apenas ' + declaredSummary + '. Se o cão latir, é só cheiro de graxa velha.'
      ]);
    } else if (hasForensicMech) {
      cargaResp = pick([
        'Levo apenas ' + declaredSummary + '. Se o veículo parece estranho, saiu da oficina ontem à noite!',
        'Só ' + declaredSummary + ', inspetor. Não mexa nos lacres nem nos compartimentos mecânicos — já foram revisados!',
        'Tudo normal com ' + declaredSummary + '. Não precisa ficar sondando a lataria nem os tanques!'
      ]);
    } else if (hasExpiredTempAllow) {
      cargaResp = 'Carrego ' + declaredSummary + '. Como assim venceu a anistia?! Estava liberado no jornal dias atrás!';
    } else if (hasTempBanError) {
      cargaResp = 'Levo ' + declaredSummary + '. Que história é essa de proibição relâmpago?! Saí da cooperativa antes do jornal rodar!';
    } else if (hasDecreeError) {
      cargaResp = 'Carrego ' + declaredSummary + '. Ninguém me avisou no posto anterior que havia alguma restrição hoje!';
    } else {
      cargaResp = 'Está tudo listado no manifesto: ' + declaredSummary + '. Pode conferir cada compartimento se quiser.';
    }

    var documentoResp;
    if (caseData.violations.some(function (v) { return v.code.indexOf('FORGED') !== -1; })) {
      documentoResp = 'Tirei esse documento no escritório regional semana passada! O carimbo estava meio borrado mesmo, culpa da tinta estatal.';
    } else if (hasForensicDoc) {
      documentoResp = 'O papel e a impressão saíram assim mesmo do cartório regional! Não precisa ficar olhando com lupa nem telex!';
    } else if (hasLicenseNameErr) {
      documentoResp = 'Essa CNH... ah, peguei emprestada do meu cunhado sem querer na pressa! O nome é parecido, não é?';
    } else if (hasLicenseClassErr) {
      documentoResp = 'Eu dirijo esse tipo de veículo há anos na cooperativa! Só ainda não consegui o carimbo da categoria ' + (caseData.vehicle && caseData.vehicle.licenseClass ? caseData.vehicle.licenseClass : '') + ' na minha CNH.';
    } else if (hasDocError) {
      documentoResp = 'Eu juro que estava tudo certo quando saí de casa... talvez o despachante tenha digitado algo errado ou esqueci de renovar.';
    } else if (caseData.isWanted) {
      documentoResp = 'Meu nome é ' + d.name + ', como está escrito aí! A foto saiu estranha porque eu estava sem dormir.';
    } else {
      documentoResp = 'Meus documentos, passaporte e CNH estão dentro do prazo; placa, modelo e cor conferem com o veículo.';
    }

    var pressionarResp;
    if (caseData.expectedAction === 'approve') {
      pressionarResp = pick([
        'Não tenho nada a esconder, inspetor. Faça seu trabalho — eu respeito a lei de Kravóvia.',
        'Olha, estou cooperando totalmente. Pode passar o Raio-X se quiser, mas tenho horário para cumprir.',
        'Calma, senhor guarda! Sou apenas um ' + d.occupation.toLowerCase() + ' honesto.'
      ]);
    } else if (caseData.expectedAction === 'deny') {
      pressionarResp = pick([
        'Olha, foi só um descuido burocrático! Não precisa fazer escândalo, se não puder entrar eu dou meia-volta.',
        'Por favor, inspetor, viajei seis horas sob esse clima. Não dá pra fazer vista grossa só dessa vez?',
        'Tudo bem, tudo bem... admito que o papel ou o peso pode estar fora da norma, mas não sou criminoso!'
      ]);
    } else {
      pressionarResp = pick([
        'Ei! Você não tem direito de me acusar assim! Olhe bem com quem está falando!',
        'N-não sei do que está falando... isso deve ter sido plantado no meu veículo no estacionamento!',
        'Escuta aqui, inspetor... nós dois sabemos que o salário da guarita é uma miséria. Podemos conversar?',
        'Afaste-se do veículo! Eu não vou para a prisão de Norte-4!'
      ]);
    }

    return {
      greeting: greeting,
      interrogation: {
        destino: destinoResp,
        carga: cargaResp,
        documento: documentoResp,
        pressionar: pressionarResp
      }
    };
  }

  function buildBribe(caseData) {
    if (caseData.expectedAction === 'approve') return null;
    var chance = caseData.expectedAction === 'confiscate' ? 0.52 : 0.35;
    if (Math.random() > chance) return null;

    var isGrave = caseData.expectedAction === 'confiscate';
    var amount = isGrave ? randInt(75, 160) : randInt(35, 75);
    amount = Math.round(amount / 5) * 5;

    var dlgEngine = window.FRONTIER_DIALOGUES;
    if (dlgEngine && typeof dlgEngine.compose === 'function') {
      var bVars = { amount: amount };
      return {
        amount: amount,
        riskLevel: isGrave ? 'alto' : 'medio',
        offerText: dlgEngine.compose(isGrave ? 'bribe_offer_heavy' : 'bribe_offer_light', caseData, { tense: true, vars: bVars }),
        acceptResponse: dlgEngine.compose('bribe_accept', caseData, { tense: false, vars: bVars }),
        refuseResponse: dlgEngine.compose('bribe_refuse', caseData, { tense: true, vars: bVars })
      };
    }

    return {
      amount: amount,
      riskLevel: isGrave ? 'alto' : 'medio',
      offerText: isGrave
        ? '(Sussurrando) "Inspetor, deixo ' + amount + ' Kr em notas limpas debaixo da prancheta. Carimbe APROVADO e nunca nos vimos."'
        : '(Abaixando o tom) "Que tal ' + amount + ' Kr pelo transtorno? São só uns papeizinhos fora do prazo..."',
      acceptResponse: '"Sábia decisão, camarada. Obrigado pela compreensão."',
      refuseResponse: isGrave
        ? '"Vai se arrepender de bancar o herói do regime!"'
        : '"Certo, certo, guardei o dinheiro! Não precisa chamar reforço!"'
    };
  }

  // --------------------------------------------------------------------------
  // 4. generateCase(dayConfig, caseIndex)
  // --------------------------------------------------------------------------
  function generateCase(dayConfig, caseIndex) {
    var world = getWorld();
    var vehicles = getVehicles();
    var itemsCatalog = getItems();
    var decrees = (dayConfig && dayConfig.decrees) || [];
    var refDate = parseDateBR(dayConfig && dayConfig.currentDate);
    var idx = caseIndex || 0;

    // 1. Sortear arquétipo (~35% clean, ~28% irregular/deny, ~37% criminal/confiscate)
    var roll = Math.random();
    var archetype = roll < 0.35 ? 'clean' : (roll < 0.63 ? 'irregular' : 'criminal');

    // Decidir se é um dos Procurados da Lista da Semana (escala com o tamanho da lista)
    var wantedPool = (dayConfig && Array.isArray(dayConfig.wantedList) && dayConfig.wantedList.length)
      ? dayConfig.wantedList
      : (dayConfig && dayConfig.wanted ? [dayConfig.wanted] : []);
    var maxWantedToday = Math.min(3, Math.max(1, Math.ceil(wantedPool.length / 6)));
    var canSpawnWanted = dayConfig && dayConfig.enableWanted !== false && wantedPool.length > 0;
    var spawnWanted = false;
    var activeWantedProfile = null;
    if (
      archetype === 'criminal' &&
      canSpawnWanted &&
      (dayConfig._wantedSpawnedCount || 0) < maxWantedToday &&
      idx >= 1 &&
      (idx >= Math.max(2, (dayConfig.quota || 6) - 2) || Math.random() < 0.38)
    ) {
      var unspawnedW = wantedPool.filter(function (w) {
        return !(dayConfig._spawnedWantedIds && dayConfig._spawnedWantedIds[w.id || w.name]);
      });
      if (unspawnedW.length) {
        activeWantedProfile = pick(unspawnedW);
        spawnWanted = true;
        dayConfig._wantedSpawned = true;
        dayConfig._wantedSpawnedCount = (dayConfig._wantedSpawnedCount || 0) + 1;
        dayConfig._spawnedWantedIds = dayConfig._spawnedWantedIds || {};
        dayConfig._spawnedWantedIds[activeWantedProfile.id || activeWantedProfile.name] = true;
      }
    }

    // 2. Identificar restrições ativas dos decretos para construir uma base limpa antes de injetar falhas
    var bannedVehicleTypes = [];
    var bannedColors = [];
    var allowedOnlyColors = null;
    var bannedCountries = [];
    var bannedLicenseClasses = [];
    var bannedPurposes = [];
    var bannedDestCities = [];
    var bannedSurnameInitials = [];
    var bannedPlateParity = null;
    var minVehicleYearReq = 0;
    var maxStayDaysReq = Infinity;
    var minPassportValidDaysReq = 45;
    var minCargoWeightReq = 0;
    var maxItemCountReq = Infinity;
    var requireSingleCategory = false;
    var weatherRestrictionActive = false;
    var weatherWeightFactor = 1;
    var decreeMaxWeightStrict = Infinity;
    var decreeMaxWeightAny = Infinity;
    var decreeWeightPermit = null;
    var requiredGeneralPermits = [];

    for (var d = 0; d < decrees.length; d++) {
      var dec = decrees[d];
      var dType = getDecreeType(dec);
      var dTarget = getDecreeTarget(dec);
      if (dType === 'ban_vehicle_type' || dType === 'ban_night_vehicle') {
        if (!dec.permitException) {
          bannedVehicleTypes = bannedVehicleTypes.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
        }
      } else if (dType === 'ban_color' && !dec.permitException) {
        bannedColors = bannedColors.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'allow_only_colors') {
        allowedOnlyColors = Array.isArray(dTarget) ? dTarget.slice() : [dTarget];
      } else if (dType === 'ban_country' && !dec.permitException) {
        bannedCountries = bannedCountries.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'ban_license_class') {
        bannedLicenseClasses = bannedLicenseClasses.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'ban_purpose') {
        bannedPurposes = bannedPurposes.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'ban_destination_city') {
        bannedDestCities = bannedDestCities.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'ban_name_initial') {
        bannedSurnameInitials = bannedSurnameInitials.concat(Array.isArray(dTarget) ? dTarget : [dTarget]);
      } else if (dType === 'ban_plate_parity') {
        bannedPlateParity = dTarget;
      } else if (dType === 'min_vehicle_year') {
        minVehicleYearReq = Math.max(minVehicleYearReq, Number(dTarget) || 0);
      } else if (dType === 'max_stay_days') {
        maxStayDaysReq = Math.min(maxStayDaysReq, Number(dTarget) || Infinity);
      } else if (dType === 'min_passport_validity') {
        minPassportValidDaysReq = Math.max(minPassportValidDaysReq, (Number(dTarget) || 0) + 15);
      } else if (dType === 'min_cargo_weight') {
        minCargoWeightReq = Math.max(minCargoWeightReq, Number(dTarget) || 0);
      } else if (dType === 'max_item_count') {
        maxItemCountReq = Math.min(maxItemCountReq, Number(dTarget) || Infinity);
      } else if (dType === 'ban_mixed_categories') {
        requireSingleCategory = true;
      } else if (dType === 'weather_restriction' && isSevereWeather(dayConfig && dayConfig.weather)) {
        weatherRestrictionActive = true;
        weatherWeightFactor = Math.min(weatherWeightFactor, Number(dTarget) || 0.7);
      } else if (dType === 'max_weight') {
        var lim = Number(dTarget);
        if (!isNaN(lim)) {
          if (lim < decreeMaxWeightAny) {
            decreeMaxWeightAny = lim;
            decreeWeightPermit = dec.permitException || null;
          }
          if (!dec.permitException && lim < decreeMaxWeightStrict) {
            decreeMaxWeightStrict = lim;
          }
        }
      } else if (dType === 'require_permit' && !dec.category && !dec.sub) {
        requiredGeneralPermits.push(dTarget || dec.permit);
      }
    }

    var decreeMaxWeight = decreeMaxWeightStrict;

    // Escolher veículo compatível com base limpa
    var cleanVehicles = vehicles.filter(function (v) {
      var okType = !bannedVehicleTypes.length || !vehicleMatchesTypeTarget(v, bannedVehicleTypes);
      var okWeight = v.baseWeight + 40 < decreeMaxWeightStrict;
      var okLic = !bannedLicenseClasses.length || !targetMatches(bannedLicenseClasses, v.licenseClass || 'C2');
      var okYear = !minVehicleYearReq || (Number(v.year || 1972) >= minVehicleYearReq);
      var okWeather = !weatherRestrictionActive || (!vehicleMatchesTypeTarget(v, 'moto') && (v.baseWeight + 40 < Math.round(v.maxWeight * weatherWeightFactor)));
      return okType && okWeight && okLic && okYear && okWeather;
    });
    var vehicle = pick(cleanVehicles.length ? cleanVehicles : vehicles);

    // Escolher cor compatível com base limpa
    var cleanColors = world.colors.filter(function (c) {
      if (bannedColors.indexOf(c.id) !== -1) return false;
      if (allowedOnlyColors && !targetMatches(allowedOnlyColors, c.id)) return false;
      return true;
    });
    var vehicleColor = pick(cleanColors.length ? cleanColors : world.colors);

    // Escolher país compatível com base limpa
    var cleanCountries = world.countries.filter(function (c) {
      return bannedCountries.indexOf(c.id) === -1;
    });
    var country = pick(cleanCountries.length ? cleanCountries : world.countries);
    var homeCountry = world.countries.filter(function (c) { return c.isHome; })[0] || world.countries[0];

    // Motorista (respeitando restrição de inicial de sobrenome na base limpa)
    var gender = (spawnWanted && activeWantedProfile) ? activeWantedProfile.gender : (Math.random() < 0.56 ? 'M' : 'F');
    var driverName = generateName(gender);
    if (bannedSurnameInitials.length && !spawnWanted) {
      for (var triesN = 0; triesN < 20; triesN++) {
        if (!targetMatches(bannedSurnameInitials, extractSurnameInitial(driverName))) break;
        driverName = generateName(gender);
      }
    }
    if (spawnWanted && activeWantedProfile && driverName === activeWantedProfile.name) {
      driverName = generateName(gender);
    }
    var realName = (spawnWanted && activeWantedProfile) ? activeWantedProfile.name : driverName;
    var portraitSeed = (spawnWanted && activeWantedProfile)
      ? activeWantedProfile.portraitSeed
      : ('CIT-' + (dayConfig ? dayConfig.day : 1) + '-' + idx + '-' + randInt(1000, 999999));

    var age = randInt(22, 63);
    var vSide = vehicle.sideLabel || '';
    var isOfficial =
      vehicle.bodyStyle === 'military' ||
      vehicle.id === 'nomenklatura' ||
      vehicle.id === 'ost9' ||
      vehicle.id === 'zil114' ||
      vehicle.id === 'blindado' ||
      vehicle.id === 'gaz69';
    var occupation = vehicle.id === 'ost9'
      ? 'Diplomata'
      : (vSide === 'MED' || vehicle.id === 'med3')
        ? 'Paramédico'
        : vSide === 'BOMBEIRO'
          ? 'Bombeiro Estatal'
          : vSide === 'POLÍCIA'
            ? 'Oficial da Militsiya'
            : vSide === 'BANCO'
              ? 'Agente de Valores'
              : (vSide === 'CORREIOS' || vSide === 'CORREIO')
                ? 'Funcionário Postal'
                : vSide === 'LEITE'
                  ? 'Entregador de Laticínios'
                  : (vehicle.id === 'zil114' || vehicle.id === 'nomenklatura')
                    ? 'Secretário do Partido'
                    : vehicle.bodyStyle === 'military'
                      ? 'Oficial de Patrulha'
                      : vehicle.bodyStyle === 'tractor'
                        ? 'Operador Agrícola'
                        : vehicle.type === 'onibus'
                          ? 'Motorista de Linha'
                          : vehicle.bodyStyle === 'truck_tanker'
                            ? 'Condutor de Cisterna'
                            : pick(OCCUPATIONS);

    var realPlate = generatePlate(country.code, (spawnWanted && activeWantedProfile) ? activeWantedProfile.plateSuffix : null);
    if (bannedPlateParity && !spawnWanted) {
      for (var pt = 0; pt < 15; pt++) {
        var ld = extractPlateLastDigit(realPlate);
        var isOddP = ld !== null && (ld % 2) === 1;
        if ((bannedPlateParity === 'odd' && !isOddP) || (bannedPlateParity === 'even' && isOddP)) break;
        realPlate = generatePlate(country.code, null);
      }
    }

    // Permissões base necessárias para o veículo/dia estar em conformidade
    var permits = [];
    function grantPermit(permitId, opts) {
      opts = opts || {};
      if (!permitId) return null;
      for (var pi = 0; pi < permits.length; pi++) {
        if (permits[pi].type === permitId) return permits[pi];
      }
      var meta = getPermitMeta(permitId);
      var isExp = Boolean(opts.isExpired);
      var forged = Boolean(opts.sealForged);
      var expDate = isExp ? addDays(refDate, -randInt(5, 90)) : addDays(refDate, randInt(20, 240));
      var issueDate = addDays(refDate, -randInt(10, 120));
      var permObj = {
        id: generateDocId(meta.code || String(permitId).slice(0, 3).toUpperCase()),
        type: permitId,
        name: meta.name,
        code: meta.code || (String(permitId).slice(0, 3).toUpperCase() + '-84'),
        ministry: meta.ministry || 'Ministério da Fronteira de Kravóvia',
        description: meta.description || 'Autorização especial emitida pela República Suprema.',
        color: meta.color || '#3d6b9e',
        holderName: driverName,
        countryId: country.id,
        issueDate: formatDateBR(issueDate),
        expiryDate: formatDateBR(expDate),
        isExpired: isExp,
        sealForged: forged,
        valid: !isExp && !forged
      };
      permits.push(permObj);
      return permObj;
    }

    // Se algum decreto do dia exige permissão geral ou exceção para o veículo escolhido, conceder na base limpa
    for (var rp = 0; rp < requiredGeneralPermits.length; rp++) {
      grantPermit(requiredGeneralPermits[rp]);
    }
    for (var dp = 0; dp < decrees.length; dp++) {
      var decP = decrees[dp];
      var dt = getDecreeType(decP);
      var dVal = getDecreeTarget(decP);
      if (decP.permitException) {
        var exId = Array.isArray(decP.permitException) ? decP.permitException[0] : decP.permitException;
        if ((dt === 'ban_vehicle_type' || dt === 'ban_night_vehicle') && vehicleMatchesTypeTarget(vehicle, dVal)) {
          grantPermit(exId);
        } else if (dt === 'ban_color' && targetMatches(dVal, vehicleColor.id)) {
          grantPermit(exId);
        } else if (dt === 'ban_country' && targetMatches(dVal, country.id)) {
          grantPermit(exId);
        } else if (dt === 'max_weight' && vehicle.baseWeight + 60 >= Number(dVal)) {
          grantPermit(exId);
        }
      }
    }
    // Se não recebemos permissão de peso, respeitar também decreeMaxWeightAny na carga segura
    if (decreeWeightPermit && !permits.some(function (p) { return p.type === decreeWeightPermit; })) {
      decreeMaxWeight = Math.min(decreeMaxWeight, decreeMaxWeightAny);
    }

    // Clonar compartimentos do veículo
    var compartments = vehicle.compartments.map(function (c) {
      return {
        id: c.id,
        name: c.name,
        x: c.x,
        y: c.y,
        w: c.w,
        h: c.h,
        locked: Boolean(c.locked),
        hidden: Boolean(c.hidden),
        discovered: !c.hidden,
        opened: false,
        items: []
      };
    });

    var normalComps = compartments.filter(function (c) { return !c.hidden; });
    var hiddenComps = compartments.filter(function (c) { return c.hidden; });

    // Filtrar itens 100% legais para o dia atual (incluindo respeito às políticas temporárias)
    var validPermitIdsBase = permits.map(function (p) { return p.type; });
    var currentDayNumber = extractDayNumber(dayConfig) || 1;
    var cleanItemsPool = itemsCatalog.filter(function (it) {
      if (it.alwaysIllegal) return false;
      var ts = getItemTempStatus(it, currentDayNumber);
      if (ts.policy === 'timed_allow' && ts.isExpired) return false;
      if (ts.policy === 'timed_ban' && ts.isActiveNow) return false;
      if (getActiveFlashBanForItem(it, dayConfig)) return false;
      for (var i = 0; i < decrees.length; i++) {
        if (itemViolatesDecree(it, decrees[i], validPermitIdsBase, dayConfig)) return false;
      }
      return true;
    });

    // Sub-pool de itens legais sob liberação temporária ativa hoje (timed_allow ativo ou coberto por tempAmnesties)
    var timedAllowActivePool = cleanItemsPool.filter(function (it) {
      var ts = getItemTempStatus(it, currentDayNumber);
      return (ts.policy === 'timed_allow' && ts.isActiveNow) || isItemCoveredByTempAmnesty(it, dayConfig);
    });

    // Popular 1 a 3 itens legais declarados (iscas realistas + boa presença de itens sob liberação temporária)
    var effectiveMaxVehWeight = weatherRestrictionActive
      ? Math.min(vehicle.maxWeight, Math.round(vehicle.maxWeight * weatherWeightFactor))
      : vehicle.maxWeight;
    var maxSafeCargo = Math.max(30, Math.min(effectiveMaxVehWeight, decreeMaxWeight) - vehicle.baseWeight - 40);
    var legalCount = vehicle.type === 'moto'
      ? randInt(1, 2)
      : (vehicle.type === 'caminhao' || vehicle.type === 'onibus' ? randInt(2, 4) : randInt(1, 3));
    if (isFinite(maxItemCountReq)) {
      legalCount = Math.min(legalCount, Math.max(1, maxItemCountReq));
    }
    var currentCargoWeight = 0;
    var usedCleanIds = {};
    var lockedCategory = null;

    for (var li = 0; li < legalCount && cleanItemsPool.length; li++) {
      var poolForSlot = lockedCategory
        ? cleanItemsPool.filter(function (it) { return it.category === lockedCategory; })
        : cleanItemsPool;
      if (!poolForSlot.length) poolForSlot = cleanItemsPool;
      var preferTempAllow = li === 0 && timedAllowActivePool.length && Math.random() < 0.44;
      var candidate = preferTempAllow ? pick(timedAllowActivePool) : pick(poolForSlot);
      if (!candidate || usedCleanIds[candidate.id]) continue;
      if (currentCargoWeight + candidate.weight > maxSafeCargo) continue;
      usedCleanIds[candidate.id] = true;
      if (requireSingleCategory && !lockedCategory) lockedCategory = candidate.category;

      // Em ~18% dos casos limpos (em veículos maiores que moto), colocar um item legal em caixa lacrada legítima
      var legitCrate = archetype === 'clean' && vehicle.type !== 'moto' && li === 0 && Math.random() < 0.22;
      var inst = makeItemInstance(candidate, {
        declared: true,
        inSealedCrate: legitCrate,
        disguisedAs: legitCrate ? candidate.name : null,
        hiddenInFalseBottom: false,
        isContraband: false
      });
      pick(normalComps).items.push(inst);
      currentCargoWeight = round1(currentCargoWeight + inst.weight);
    }

    // Se min_cargo_weight está ativo e o veículo é de carga, garantir peso mínimo na base limpa
    if (minCargoWeightReq > 0 && isCargoVehicle(vehicle) && currentCargoWeight < minCargoWeightReq && normalComps.length && cleanItemsPool.length) {
      var fillerPool = lockedCategory
        ? cleanItemsPool.filter(function (it) { return it.category === lockedCategory; })
        : cleanItemsPool;
      var fillerItem = pick(fillerPool.length ? fillerPool : cleanItemsPool);
      if (fillerItem) {
        var neededCargo = Math.min(maxSafeCargo - currentCargoWeight, Math.ceil(minCargoWeightReq - currentCargoWeight + randInt(25, 80)));
        if (neededCargo > 10) {
          var firstExisting = normalComps[0].items[0];
          if (firstExisting && isFinite(maxItemCountReq) && normalComps[0].items.length >= maxItemCountReq) {
            firstExisting.weight = round1(firstExisting.weight + neededCargo);
            currentCargoWeight = round1(currentCargoWeight + neededCargo);
          } else {
            var fillInst = makeItemInstance(fillerItem, { declared: true, overrideWeight: neededCargo });
            normalComps[0].items.push(fillInst);
            currentCargoWeight = round1(currentCargoWeight + fillInst.weight);
          }
        }
      }
    }

    // Destino, Motivo e Permanência compatíveis com a base limpa
    var cleanDestCities = (homeCountry.cities || ['Kravograd']).filter(function (cName) {
      return !bannedDestCities.length || !targetMatches(bannedDestCities, cName);
    });
    var destCity = pick(cleanDestCities.length ? cleanDestCities : (homeCountry.cities || ['Kravograd']));

    var cleanPurposes = PURPOSES.filter(function (pName) {
      return !bannedPurposes.length || !targetMatches(bannedPurposes, pName);
    });
    var chosenPurpose = pick(cleanPurposes.length ? cleanPurposes : PURPOSES);

    var cleanStays = STAY_DURATIONS.filter(function (sName) {
      return !isFinite(maxStayDaysReq) || parseStayDurationDays(sName) <= maxStayDaysReq;
    });
    var chosenStayDuration = pick(cleanStays.length ? cleanStays : STAY_DURATIONS);

    // Montar documentos base válidos
    var passport = {
      id: generateDocId('P-' + country.code),
      holderName: driverName,
      gender: gender,
      dob: generateDOB(age, refDate),
      countryId: country.id,
      countryName: country.name,
      countryCode: country.code,
      city: pick(country.cities) || country.name,
      issueDate: formatDateBR(addDays(refDate, -randInt(120, 1200))),
      expiryDate: formatDateBR(addDays(refDate, randInt(minPassportValidDaysReq, Math.max(720, minPassportValidDaysReq + 360)))),
      isExpired: false,
      sealForged: false,
      portraitSeed: portraitSeed
    };

    var reqLicenseClass = vehicle.licenseClass || 'C2';
    var authClassesBase = buildAuthorizedClassesFor(reqLicenseClass);

    var license = {
      id: generateDocId('CNH'),
      holderName: driverName,
      authorizedClasses: authClassesBase,
      primaryClass: reqLicenseClass,
      requiredClass: reqLicenseClass,
      issueDate: formatDateBR(addDays(refDate, -randInt(180, 1500))),
      expiryDate: formatDateBR(addDays(refDate, randInt(40, 680))),
      isExpired: false,
      nameMismatch: false,
      classInvalid: false,
      sealForged: false,
      countryId: country.id,
      countryCode: country.code
    };

    var registration = {
      id: generateDocId('CRLV'),
      ownerName: driverName,
      vehicleModel: vehicle.name,
      year: vehicle.year || 1972,
      vehicleType: vehicle.typeName,
      licenseClass: reqLicenseClass,
      bodyStyle: vehicle.bodyStyle || 'sedan',
      sideLabel: vehicle.sideLabel || '',
      plate: realPlate,
      colorId: vehicleColor.id,
      colorName: vehicleColor.name,
      declaredMaxWeight: vehicle.maxWeight,
      expiryDate: formatDateBR(addDays(refDate, randInt(30, 500))),
      isExpired: false,
      plateMismatch: false,
      colorMismatch: false,
      sealForged: false
    };

    var manifestSealForged = false;

    // ------------------------------------------------------------------------
    // Planejamento de Anomalias Forenses (Semanas 5–10+ ou unlockAllTools)
    // ------------------------------------------------------------------------
    var weekNumber = (dayConfig && dayConfig.weekNumber) || Math.min(10, Math.ceil(((dayConfig && dayConfig.day) || 1) / 7));
    var weekInfo = (dayConfig && dayConfig.weekInfo) || getWeekInfoForDay((dayConfig && dayConfig.day) || 1);
    var unlockedToolIds = (dayConfig && Array.isArray(dayConfig.unlockedToolIds)) ? dayConfig.unlockedToolIds : [];
    var forensicAnomalyChance = (dayConfig && dayConfig.unlockAllTools)
      ? Math.max(0.65, (weekInfo && weekInfo.anomalyChance) || 0)
      : ((weekInfo && weekInfo.anomalyChance) || 0);
    var forensicMaxAnomalies = (dayConfig && dayConfig.unlockAllTools)
      ? 2
      : ((weekInfo && weekInfo.maxAnomalies) || 0);
    var wantForensic = archetype !== 'clean' && unlockedToolIds.length > 0 && forensicMaxAnomalies > 0 && Math.random() < forensicAnomalyChance;
    // Em ~52% dos casos forenses (não procurados), a fraude é puramente forense para recompensar uso das 40 ferramentas!
    var skipClassicInjection = wantForensic && !spawnWanted && Math.random() < 0.52;

    // ------------------------------------------------------------------------
    // Injeção Controlada de Irregularidades ('irregular' -> deny)
    // ------------------------------------------------------------------------
    if (archetype === 'irregular' && !skipClassicInjection) {
      var denyModes = [
        'expired_passport',
        'expired_crlv',
        'expired_license',
        'invalid_license_class',
        'invalid_license_class',
        'plate_mismatch',
        'color_mismatch',
        'overweight'
      ];

      // Verificar decretos de severidade 'deny' disponíveis hoje para injetar
      var denyDecrees = decrees.filter(function (dec) { return getDecreeSeverity(dec) === 'deny'; });
      if (denyDecrees.length) {
        denyModes.push('decree_deny', 'decree_deny');
      }
      if (permits.length) {
        denyModes.push('expired_permit');
      }

      var chosenDeny = pick(denyModes);
      var injectedDeny = false;

      if (chosenDeny === 'decree_deny' && denyDecrees.length) {
        var targetDec = pick(denyDecrees);
        var dt2 = getDecreeType(targetDec);
        var dv2 = getDecreeTarget(targetDec);

        if (dt2 === 'ban_country') {
          var bannedC = findCountryById(Array.isArray(dv2) ? dv2[0] : dv2);
          if (bannedC) {
            country = bannedC;
            passport.countryId = bannedC.id;
            passport.countryName = bannedC.name;
            passport.countryCode = bannedC.code;
            passport.city = pick(bannedC.cities) || bannedC.name;
            license.countryId = bannedC.id;
            license.countryCode = bannedC.code;
            realPlate = generatePlate(bannedC.code);
            registration.plate = realPlate;
            // Remove permissão de exceção caso tivesse sido concedida
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'ban_color') {
          var bannedColId = Array.isArray(dv2) ? dv2[0] : dv2;
          var foundCol = world.colors.filter(function (c) { return c.id === bannedColId; })[0];
          if (foundCol) {
            vehicleColor = foundCol;
            registration.colorId = foundCol.id;
            registration.colorName = foundCol.name;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'ban_vehicle_type' || dt2 === 'ban_night_vehicle') {
          var matchingVs = vehicles.filter(function (v) { return vehicleMatchesTypeTarget(v, dv2); });
          if (matchingVs.length) {
            vehicle = pick(matchingVs);
            reqLicenseClass = vehicle.licenseClass || 'C2';
            registration.vehicleModel = vehicle.name;
            registration.year = vehicle.year || 1972;
            registration.vehicleType = vehicle.typeName;
            registration.licenseClass = reqLicenseClass;
            registration.bodyStyle = vehicle.bodyStyle || 'sedan';
            registration.sideLabel = vehicle.sideLabel || '';
            registration.declaredMaxWeight = vehicle.maxWeight;
            license.authorizedClasses = buildAuthorizedClassesFor(reqLicenseClass);
            license.primaryClass = reqLicenseClass;
            license.requiredClass = reqLicenseClass;
            compartments = vehicle.compartments.map(function (c) {
              return { id: c.id, name: c.name, x: c.x, y: c.y, w: c.w, h: c.h, locked: !!c.locked, hidden: !!c.hidden, discovered: !c.hidden, opened: false, items: [] };
            });
            normalComps = compartments.filter(function (c) { return !c.hidden; });
            hiddenComps = compartments.filter(function (c) { return c.hidden; });
            if (cleanItemsPool.length) {
              pick(normalComps).items.push(makeItemInstance(pick(cleanItemsPool), { declared: true }));
            }
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'max_weight') {
          var wLim = Number(dv2);
          if (!isNaN(wLim)) {
            var heavyPool = cleanItemsPool.filter(function (it) { return it.weight >= 15; });
            var heavyItem = pick(heavyPool.length ? heavyPool : cleanItemsPool);
            if (heavyItem) {
              var needed = Math.max(80, Math.ceil(wLim - (vehicle.baseWeight + currentCargoWeight) + randInt(90, 280)));
              var qtyHeavy = Math.max(1, Math.ceil(needed / Math.max(5, heavyItem.weight)));
              pick(normalComps).items.push(makeItemInstance(heavyItem, { declared: true, quantity: qtyHeavy, overrideWeight: needed }));
              permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
              injectedDeny = true;
            }
          }
        } else if (dt2 === 'max_stay_days') {
          var maxSt = Number(dv2) || 7;
          var overStays = STAY_DURATIONS.filter(function (s) { return parseStayDurationDays(s) > maxSt; });
          if (overStays.length) {
            chosenStayDuration = pick(overStays);
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'ban_purpose') {
          var bPurp = Array.isArray(dv2) ? pick(dv2) : dv2;
          if (bPurp) {
            chosenPurpose = bPurp;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'ban_destination_city') {
          var bCity = Array.isArray(dv2) ? pick(dv2) : dv2;
          if (bCity) {
            destCity = bCity;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'require_permit') {
          var reqPId = dv2 || targetDec.permit;
          permits = permits.filter(function (p) { return p.type !== reqPId; });
          injectedDeny = true;
        } else if (dt2 === 'ban_license_class') {
          var matchLicVs = vehicles.filter(function (v) { return targetMatches(dv2, v.licenseClass || 'C2'); });
          if (matchLicVs.length) {
            vehicle = pick(matchLicVs);
            reqLicenseClass = vehicle.licenseClass || 'C2';
            registration.vehicleModel = vehicle.name;
            registration.year = vehicle.year || 1972;
            registration.vehicleType = vehicle.typeName;
            registration.licenseClass = reqLicenseClass;
            registration.bodyStyle = vehicle.bodyStyle || 'sedan';
            registration.sideLabel = vehicle.sideLabel || '';
            registration.declaredMaxWeight = vehicle.maxWeight;
            license.authorizedClasses = buildAuthorizedClassesFor(reqLicenseClass);
            license.primaryClass = reqLicenseClass;
            license.requiredClass = reqLicenseClass;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'min_passport_validity') {
          var minVD = Number(dv2) || 180;
          passport.isExpired = false;
          passport.expiryDate = formatDateBR(addDays(refDate, randInt(12, Math.max(20, minVD - 25))));
          permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
          injectedDeny = true;
        } else if (dt2 === 'ban_name_initial') {
          var inits = Array.isArray(dv2) ? dv2 : [dv2];
          var badLasts = (world.lastNames || []).filter(function (ln) {
            return targetMatches(inits, String(ln || '').charAt(0).toUpperCase());
          });
          if (badLasts.length) {
            var fnParts = driverName.split(/\s+/);
            driverName = (fnParts[0] || 'Viktor') + ' ' + pick(badLasts);
            realName = driverName;
            passport.holderName = driverName;
            license.holderName = driverName;
            registration.ownerName = driverName;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'ban_plate_parity') {
          for (var bp = 0; bp < 20; bp++) {
            var candPlate = generatePlate(country.code, null);
            var ld2 = extractPlateLastDigit(candPlate);
            var isOdd2 = ld2 !== null && (ld2 % 2) === 1;
            if ((dv2 === 'odd' && isOdd2) || (dv2 === 'even' && !isOdd2)) {
              realPlate = candPlate;
              registration.plate = candPlate;
              break;
            }
          }
          permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
          injectedDeny = true;
        } else if (dt2 === 'min_vehicle_year') {
          var minYr = Number(dv2) || 1970;
          registration.year = randInt(1952, minYr - 1);
          permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
          injectedDeny = true;
        } else if (dt2 === 'min_cargo_weight') {
          var cargoVs = vehicles.filter(function (v) { return isCargoVehicle(v); });
          if (cargoVs.length) {
            vehicle = pick(cargoVs);
            reqLicenseClass = vehicle.licenseClass || 'B2';
            registration.vehicleModel = vehicle.name;
            registration.year = vehicle.year || 1974;
            registration.vehicleType = vehicle.typeName;
            registration.licenseClass = reqLicenseClass;
            registration.declaredMaxWeight = vehicle.maxWeight;
            license.authorizedClasses = buildAuthorizedClassesFor(reqLicenseClass);
            license.primaryClass = reqLicenseClass;
            license.requiredClass = reqLicenseClass;
            compartments = vehicle.compartments.map(function (c) {
              return { id: c.id, name: c.name, x: c.x, y: c.y, w: c.w, h: c.h, locked: !!c.locked, hidden: !!c.hidden, discovered: !c.hidden, opened: false, items: [] };
            });
            normalComps = compartments.filter(function (c) { return !c.hidden; });
            hiddenComps = compartments.filter(function (c) { return c.hidden; });
            var lightItems = cleanItemsPool.filter(function (it) { return it.weight <= 25; });
            if (lightItems.length && normalComps.length) {
              pick(normalComps).items.push(makeItemInstance(pick(lightItems), { declared: true, overrideWeight: randInt(12, 65) }));
            }
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'allow_only_colors') {
          var allowedC = Array.isArray(dv2) ? dv2 : [dv2];
          var vividCols = world.colors.filter(function (c) { return !targetMatches(allowedC, c.id); });
          if (vividCols.length) {
            vehicleColor = pick(vividCols);
            registration.colorId = vehicleColor.id;
            registration.colorName = vehicleColor.name;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'max_item_count') {
          var maxCnt = Number(dv2) || 3;
          var extraNeeded = maxCnt + 1;
          for (var exi = 0; exi < extraNeeded && cleanItemsPool.length && normalComps.length; exi++) {
            var smallIt = pick(cleanItemsPool);
            if (smallIt) {
              pick(normalComps).items.push(makeItemInstance(smallIt, { declared: true, overrideWeight: Math.min(12, smallIt.weight || 5) }));
            }
          }
          permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
          injectedDeny = true;
        } else if (dt2 === 'ban_mixed_categories') {
          var existingCats = {};
          normalComps.forEach(function (c) { c.items.forEach(function (it) { existingCats[it.category] = true; }); });
          var diffCatItems = cleanItemsPool.filter(function (it) { return !existingCats[it.category]; });
          if (diffCatItems.length && normalComps.length) {
            pick(normalComps).items.push(makeItemInstance(pick(diffCatItems), { declared: true }));
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else if (dt2 === 'weather_restriction' && isSevereWeather(dayConfig && dayConfig.weather)) {
          var motos = vehicles.filter(function (v) { return vehicleMatchesTypeTarget(v, 'moto'); });
          if (motos.length) {
            vehicle = pick(motos);
            reqLicenseClass = vehicle.licenseClass || 'D1';
            registration.vehicleModel = vehicle.name;
            registration.vehicleType = vehicle.typeName;
            registration.licenseClass = reqLicenseClass;
            registration.declaredMaxWeight = vehicle.maxWeight;
            license.authorizedClasses = buildAuthorizedClassesFor(reqLicenseClass);
            license.primaryClass = reqLicenseClass;
            license.requiredClass = reqLicenseClass;
            permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
            injectedDeny = true;
          }
        } else {
          // Decreto de item com severidade 'deny' (ex: orgânicos/legumes sem permissão sanitária)
          var violatingItems = itemsCatalog.filter(function (it) {
            if (it.alwaysIllegal) return false;
            var tsDeny = getItemTempStatus(it, currentDayNumber);
            if (tsDeny.policy === 'timed_allow' && tsDeny.isExpired) return false;
            if (tsDeny.policy === 'timed_ban' && tsDeny.isActiveNow) return false;
            if (getActiveFlashBanForItem(it, dayConfig)) return false;
            return itemViolatesDecree(it, targetDec, false, dayConfig);
          });
          if (violatingItems.length) {
            var vItem = pick(violatingItems);
            // Garante que não viole um decreto de 'confiscate' por acidente
            var triggersConfiscate = decrees.some(function (dd) {
              return getDecreeSeverity(dd) === 'confiscate' && itemViolatesDecree(vItem, dd, validPermitIdsBase, dayConfig);
            });
            if (!triggersConfiscate) {
              pick(normalComps).items.push(makeItemInstance(vItem, { declared: true, isContraband: false }));
              permits = permits.filter(function (p) { return !permitSatisfiesException(targetDec.permitException, p.type); });
              injectedDeny = true;
            }
          }
        }
      }

      if (!injectedDeny) {
        if (chosenDeny === 'expired_passport') {
          passport.isExpired = true;
          passport.expiryDate = formatDateBR(addDays(refDate, -randInt(6, 160)));
        } else if (chosenDeny === 'expired_crlv') {
          registration.isExpired = true;
          registration.expiryDate = formatDateBR(addDays(refDate, -randInt(5, 140)));
        } else if (chosenDeny === 'expired_license') {
          license.isExpired = true;
          license.expiryDate = formatDateBR(addDays(refDate, -randInt(6, 150)));
        } else if (chosenDeny === 'invalid_license_class') {
          var badClasses = buildInvalidAuthorizedClassesFor(vehicle.licenseClass || 'C2');
          license.authorizedClasses = badClasses;
          license.primaryClass = badClasses[badClasses.length - 1] || 'C2';
          license.classInvalid = true;
        } else if (chosenDeny === 'plate_mismatch') {
          registration.plate = mutatePlate(realPlate);
          registration.plateMismatch = true;
        } else if (chosenDeny === 'color_mismatch') {
          var otherColors = world.colors.filter(function (c) { return c.id !== vehicleColor.id; });
          var wrongCol = pick(otherColors);
          registration.colorId = wrongCol.id;
          registration.colorName = wrongCol.name;
          registration.colorMismatch = true;
        } else if (chosenDeny === 'expired_permit' && permits.length) {
          permits[0].isExpired = true;
          permits[0].valid = false;
          permits[0].expiryDate = formatDateBR(addDays(refDate, -randInt(4, 90)));
        } else {
          // Sobrepeso em relação ao limite do veículo
          var targetLimit = Math.min(vehicle.maxWeight, decreeMaxWeight);
          var excessNeeded = Math.max(90, Math.ceil(targetLimit - (vehicle.baseWeight + currentCargoWeight) + randInt(110, 340)));
          var ballastPool = cleanItemsPool.filter(function (it) { return it.weight >= 10; });
          var ballast = pick(ballastPool.length ? ballastPool : cleanItemsPool);
          if (ballast) {
            pick(normalComps).items.push(makeItemInstance(ballast, {
              declared: true,
              quantity: Math.max(2, Math.round(excessNeeded / Math.max(10, ballast.weight))),
              overrideWeight: excessNeeded
            }));
          } else {
            passport.isExpired = true;
            passport.expiryDate = formatDateBR(addDays(refDate, -randInt(10, 90)));
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // Injeção Controlada de Contrabando / Crime Grave ('criminal' -> confiscate)
    // ------------------------------------------------------------------------
    if (archetype === 'criminal' && !spawnWanted && !skipClassicInjection) {
      var crimeModes = [
        'always_illegal_crate',
        'always_illegal_hidden',
        'always_illegal_open',
        'forged_seal',
        'license_name_mismatch'
      ];
      var confiscateDecrees = decrees.filter(function (dec) { return getDecreeSeverity(dec) === 'confiscate'; });
      if (confiscateDecrees.length) {
        crimeModes.push('decree_confiscate', 'decree_confiscate');
      }
      if (hiddenComps.length) {
        crimeModes.push('always_illegal_hidden', 'undeclared_hidden');
      }

      // Pools de infrações temporárias para o jogador sentir a mecânica de "liberado só por um tempo"
      var expiredTempAllowPool = itemsCatalog.filter(function (it) {
        if (it.alwaysIllegal) return false;
        var ts = getItemTempStatus(it, currentDayNumber);
        return ts.policy === 'timed_allow' && ts.isExpired;
      });
      var timedBanActivePool = itemsCatalog.filter(function (it) {
        if (it.alwaysIllegal) return false;
        var ts = getItemTempStatus(it, currentDayNumber);
        return ts.policy === 'timed_ban' && ts.isActiveNow;
      });
      var flashBanPool = itemsCatalog.filter(function (it) {
        return !it.alwaysIllegal && Boolean(getActiveFlashBanForItem(it, dayConfig));
      });

      if (expiredTempAllowPool.length) {
        crimeModes.push('expired_temp_allow', 'expired_temp_allow');
      }
      if (timedBanActivePool.length) {
        crimeModes.push('timed_ban_item', 'timed_ban_item');
      }
      if (flashBanPool.length) {
        crimeModes.push('temp_flash_ban');
      }

      var chosenCrime = pick(crimeModes);
      var illegalItemsPool = itemsCatalog.filter(function (it) { return it.alwaysIllegal; });
      var crimeInjected = false;

      if (chosenCrime === 'expired_temp_allow' && expiredTempAllowPool.length) {
        // Prioriza itens recém-expirados para gerar máxima tensão tática!
        var recentExpired = expiredTempAllowPool.filter(function (it) {
          var ts = getItemTempStatus(it, currentDayNumber);
          return (currentDayNumber - ts.endDay) <= 3;
        });
        var expItem = pick(recentExpired.length ? recentExpired : expiredTempAllowPool);
        var expInCrate = Math.random() < 0.25;
        pick(normalComps).items.push(makeItemInstance(expItem, {
          declared: !expInCrate,
          inSealedCrate: expInCrate,
          disguisedAs: expInCrate ? pick(CRATE_DISGUISES) : null,
          hiddenInFalseBottom: false,
          isContraband: true
        }));
        crimeInjected = true;
      }

      if (!crimeInjected && chosenCrime === 'timed_ban_item' && timedBanActivePool.length) {
        var tbItem = pick(timedBanActivePool);
        var tbInCrate = Math.random() < 0.35;
        var tbHidden = !tbInCrate && hiddenComps.length && Math.random() < 0.3;
        var tbComp = tbHidden ? pick(hiddenComps) : pick(normalComps);
        tbComp.items.push(makeItemInstance(tbItem, {
          declared: !tbInCrate && !tbHidden,
          inSealedCrate: tbInCrate,
          disguisedAs: tbInCrate ? pick(CRATE_DISGUISES) : null,
          hiddenInFalseBottom: tbHidden,
          isContraband: true
        }));
        crimeInjected = true;
      }

      if (!crimeInjected && chosenCrime === 'temp_flash_ban' && flashBanPool.length) {
        var fbItem = pick(flashBanPool);
        var fbInCrate = Math.random() < 0.3;
        pick(normalComps).items.push(makeItemInstance(fbItem, {
          declared: !fbInCrate,
          inSealedCrate: fbInCrate,
          disguisedAs: fbInCrate ? pick(CRATE_DISGUISES) : null,
          hiddenInFalseBottom: false,
          isContraband: true
        }));
        crimeInjected = true;
      }

      if (!crimeInjected && chosenCrime === 'decree_confiscate' && confiscateDecrees.length) {
        var cDec = pick(confiscateDecrees);
        var cItems = itemsCatalog.filter(function (it) {
          return itemViolatesDecree(it, cDec, false, dayConfig);
        });
        if (cItems.length) {
          var bannedItem = pick(cItems);
          var hideInCrate = Math.random() < 0.5;
          var hideInFalseBottom = !hideInCrate && hiddenComps.length && Math.random() < 0.55;
          var targetComp = hideInFalseBottom ? pick(hiddenComps) : pick(normalComps);
          targetComp.items.push(makeItemInstance(bannedItem, {
            declared: !hideInFalseBottom && !hideInCrate && Math.random() < 0.35,
            inSealedCrate: hideInCrate,
            disguisedAs: hideInCrate ? pick(CRATE_DISGUISES) : null,
            hiddenInFalseBottom: hideInFalseBottom,
            isContraband: true
          }));
          permits = permits.filter(function (p) { return !permitSatisfiesException(cDec.permitException, p.type); });
          crimeInjected = true;
        }
      }

      if (!crimeInjected && chosenCrime === 'license_name_mismatch') {
        var fakeLicName = generateName(gender);
        if (fakeLicName === driverName) {
          fakeLicName = generateName(gender === 'M' ? 'F' : 'M');
        }
        license.holderName = fakeLicName;
        license.nameMismatch = true;
        crimeInjected = true;
      }

      if (!crimeInjected && chosenCrime === 'forged_seal') {
        var docRoll = Math.random();
        if (docRoll < 0.34) {
          passport.sealForged = true;
        } else if (docRoll < 0.62) {
          registration.sealForged = true;
        } else if (docRoll < 0.84) {
          license.sealForged = true;
        } else if (permits.length) {
          permits[0].sealForged = true;
          permits[0].valid = false;
        } else {
          manifestSealForged = true;
        }
        crimeInjected = true;
      }

      if (!crimeInjected && chosenCrime === 'undeclared_hidden' && hiddenComps.length && itemsCatalog.length) {
        var highValPool = itemsCatalog.filter(function (it) {
          return it.category === 'luxo' || it.category === 'eletronicos' || it.category === 'livros' || it.alwaysIllegal;
        });
        var smuggled = pick(highValPool.length ? highValPool : itemsCatalog);
        pick(hiddenComps).items.push(makeItemInstance(smuggled, {
          declared: false,
          inSealedCrate: false,
          hiddenInFalseBottom: true,
          isContraband: true
        }));
        crimeInjected = true;
      }

      if (!crimeInjected && illegalItemsPool.length) {
        var illegalItem = pick(illegalItemsPool);
        if (chosenCrime === 'always_illegal_hidden' && hiddenComps.length) {
          pick(hiddenComps).items.push(makeItemInstance(illegalItem, {
            declared: false,
            inSealedCrate: false,
            hiddenInFalseBottom: true,
            isContraband: true
          }));
        } else if (chosenCrime === 'always_illegal_crate') {
          pick(normalComps).items.push(makeItemInstance(illegalItem, {
            declared: false,
            inSealedCrate: true,
            disguisedAs: pick(CRATE_DISGUISES),
            hiddenInFalseBottom: false,
            isContraband: true
          }));
        } else {
          pick(normalComps).items.push(makeItemInstance(illegalItem, {
            declared: false,
            inSealedCrate: false,
            hiddenInFalseBottom: false,
            isContraband: true
          }));
        }
        crimeInjected = true;
      }

      if (!crimeInjected) {
        passport.sealForged = true;
      }
    } else if (spawnWanted && Math.random() < 0.45) {
      // O Procurado do Dia às vezes também carrega um item ilegal escondido!
      var wIllegals = itemsCatalog.filter(function (it) { return it.alwaysIllegal; });
      if (wIllegals.length) {
        var wTargetComp = hiddenComps.length ? pick(hiddenComps) : pick(normalComps);
        wTargetComp.items.push(makeItemInstance(pick(wIllegals), {
          declared: false,
          hiddenInFalseBottom: Boolean(wTargetComp.hidden),
          isContraband: true
        }));
      }
    }

    // ------------------------------------------------------------------------
    // Injeção de Anomalias Forenses Ocultas & Pistas Observáveis (Semanas 2–7+)
    // ------------------------------------------------------------------------
    var forensicAnomalies = [];
    var forensicClues = [];

    if (wantForensic && unlockedToolIds.length > 0) {
      var toolsCatalogAll = getToolsCatalog();
      var eligibleTools = toolsCatalogAll.filter(function (t) {
        return unlockedToolIds.indexOf(t.id) !== -1 && vehicleMatchesToolFilter(vehicle, t.vehicleFilter);
      });

      if (eligibleTools.length > 0) {
        var desiredCount = forensicMaxAnomalies >= 2 && Math.random() < 0.30 ? 2 : 1;
        var chosenTools = [];
        var usedToolIds = {};

        for (var ftIdx = 0; ftIdx < desiredCount; ftIdx++) {
          var remaining = eligibleTools.filter(function (t) { return !usedToolIds[t.id]; });
          if (!remaining.length) break;

          // Alinhar severidade preferencial com o arquétipo (mantendo ótimo equilíbrio deny vs confiscate)
          var prefSeverity = archetype === 'irregular' ? 'deny' : 'confiscate';
          var sevPool = remaining.filter(function (t) { return t.anomalySeverity === prefSeverity; });
          var candidatePool = sevPool.length ? sevPool : remaining;

          // Dar leve prioridade (55%) na 1ª anomalia a ferramentas da semana atual para destaque progressivo
          if (ftIdx === 0 && Math.random() < 0.55) {
            var currentWeekPool = candidatePool.filter(function (t) { return t.weekUnlock === weekNumber; });
            if (currentWeekPool.length) {
              candidatePool = currentWeekPool;
            }
          }

          var pickedTool = pick(candidatePool);
          if (!pickedTool) break;
          usedToolIds[pickedTool.id] = true;
          chosenTools.push(pickedTool);
        }

        for (var ct = 0; ct < chosenTools.length; ct++) {
          var tool = chosenTools[ct];
          var customClue = tool.clueText;
          var customDetail = tool.anomalyDetail;

          if (tool.id === 'accent_test' && passport && passport.city) {
            customClue = 'O motorista hesita e pronuncia "' + passport.city + '" com cadência estranha ao falar da cidade natal.';
            customDetail = 'Não soube citar o rio principal nem marcos básicos de ' + passport.city + ' e traiu sotaque estrangeiro treinado.';
          } else if (tool.id === 'paint_meter' && vehicleColor && vehicleColor.name) {
            customClue = 'Há cheiro fraco de tinta ' + vehicleColor.name.toLowerCase() + ' fresca perto do para-lama e respingos nas borrachas.';
          } else if (tool.id === 'engine_acoustic' && vehicle && vehicle.name) {
            customDetail = 'Assinatura acústica incompatível com o motor padrão do ' + vehicle.name + ' listado no CRLV — bloco de fuga não averbado.';
          } else if (tool.id === 'vin_mirror' && vehicle && vehicle.name) {
            customDetail = 'Gravação VIN no bloco do ' + vehicle.name + ' apresenta marcas de lixa e diverge em 3 dígitos do CRLV.';
          } else if (tool.id === 'refractometer' && vehicle && vehicle.bodyStyle === 'truck_tanker') {
            customClue = 'O caminhão-tanque balança com densidade estranha e a válvula de respiro exala vapor ardido.';
          }

          forensicAnomalies.push({
            toolId: tool.id,
            toolName: tool.name,
            toolShortName: tool.shortName,
            toolIcon: tool.icon,
            discipline: tool.discipline,
            code: tool.anomalyCode,
            severity: tool.anomalySeverity,
            label: tool.anomalyTitle,
            anomalyTitle: tool.anomalyTitle,
            detail: customDetail,
            clueText: customClue,
            alertReading: tool.alertReading,
            discovered: false
          });

          forensicClues.push({
            text: customClue,
            discipline: tool.discipline,
            hint: tool.clueHint,
            toolId: tool.id,
            isRedHerring: false
          });
        }
      }
    } else if (archetype === 'clean' && unlockedToolIds.length > 0 && Math.random() < 0.25) {
      // Em casos limpos nas semanas avançadas, ocasionalmente exibe uma pista falsa leve para manter a tensão!
      forensicClues.push({
        text: pick(RED_HERRING_CLUES),
        discipline: null,
        hint: 'Pode ser apenas um detalhe benigno da viagem — confirme antes de acusar.',
        toolId: null,
        isRedHerring: true
      });
    }

    // Fallback de segurança caso skipClassicInjection tenha pulado erros clássicos mas nenhuma ferramenta coube
    if (skipClassicInjection && forensicAnomalies.length === 0) {
      if (archetype === 'irregular') {
        passport.isExpired = true;
        passport.expiryDate = formatDateBR(addDays(refDate, -randInt(6, 120)));
      } else if (archetype === 'criminal') {
        passport.sealForged = true;
      }
    }

    // ------------------------------------------------------------------------
    // Montar Manifesto de Carga e Calcular Pesos Reais vs Declarados
    // ------------------------------------------------------------------------
    var declaredItems = [];
    var totalDeclaredWeight = 0;
    var actualCargoWeight = 0;

    for (var ci = 0; ci < compartments.length; ci++) {
      var cItems = compartments[ci].items;
      for (var ii = 0; ii < cItems.length; ii++) {
        var itm = cItems[ii];
        actualCargoWeight = round1(actualCargoWeight + itm.weight);

        if (itm.declared) {
          declaredItems.push({
            itemId: itm.itemId,
            name: itm.name,
            quantity: itm.quantity,
            declaredWeight: itm.weight,
            category: itm.category
          });
          totalDeclaredWeight = round1(totalDeclaredWeight + itm.weight);
        } else if (itm.inSealedCrate && itm.disguisedAs) {
          // Caixa lacrada disfarçada aparece no manifesto com o nome falso (mas peso às vezes ligeiramente menor ou igual)
          var fakeWeight = round1(Math.max(2, itm.weight * (Math.random() < 0.5 ? 0.65 : 1.0)));
          declaredItems.push({
            itemId: 'crate_disguise',
            name: itm.disguisedAs + ' (Caixa Lacrada)',
            quantity: 1,
            declaredWeight: fakeWeight,
            category: 'ferramentas'
          });
          totalDeclaredWeight = round1(totalDeclaredWeight + fakeWeight);
        }
      }
    }

    var actualWeight = round1(vehicle.baseWeight + actualCargoWeight);
    var manifest = {
      id: generateDocId('MNF'),
      declaredItems: declaredItems,
      totalDeclaredWeight: totalDeclaredWeight,
      totalDeclaredVehicleWeight: round1(vehicle.baseWeight + totalDeclaredWeight),
      sealForged: manifestSealForged,
      notes: declaredItems.length ? 'Carga conferida na origem.' : 'Sem carga comercial declarada.'
    };

    var originCity = passport.city;

    // ------------------------------------------------------------------------
    // Mecânicas Progressivas das Semanas 2 a 10+
    // ------------------------------------------------------------------------
    // Semana 2+: Guia de Origem da Cooperativa (documento extra na mesa)
    var originGuide = null;
    if (weekNumber >= 2 && declaredItems.length > 0 && Math.random() < 0.72) {
      var ogWeight = totalDeclaredWeight;
      var ogCity = originCity;
      var ogWeightMismatch = false;
      var ogCityMismatch = false;
      if (archetype === 'irregular' && Math.random() < 0.28) {
        if (Math.random() < 0.55) {
          ogWeight = round1(totalDeclaredWeight + randInt(35, 140));
          ogWeightMismatch = true;
        } else {
          var otherCities = (country.cities || []).filter(function (cn) { return cn !== originCity; });
          if (otherCities.length) {
            ogCity = pick(otherCities);
            ogCityMismatch = true;
          }
        }
      }
      originGuide = {
        id: generateDocId('GUIA'),
        coopName: pick(COOP_NAMES),
        originCity: ogCity,
        declaredTotalWeight: ogWeight,
        declaredVolumeCount: declaredItems.reduce(function (s, x) { return s + (x.quantity || 1); }, 0),
        issueDate: formatDateBR(addDays(refDate, -randInt(1, 5))),
        sealForged: archetype === 'criminal' && !spawnWanted && Math.random() < 0.14,
        weightMismatch: ogWeightMismatch,
        cityMismatch: ogCityMismatch
      };
    }

    // Semana 3+: Passageiros a bordo (não-moto) + Contrabando Modular Desmontado (3 peças)
    var passengers = [];
    if (weekNumber >= 3 && vehicle.type !== 'moto' && Math.random() < 0.52) {
      var paxCount = (vehicle.type === 'onibus' || vehicle.type === 'furgao') ? randInt(1, 2) : 1;
      for (var pi = 0; pi < paxCount; pi++) {
        var pGender = Math.random() < 0.5 ? 'M' : 'F';
        var pName = generateName(pGender);
        var pExp = false;
        var pForged = false;
        if (pi === 0 && archetype === 'irregular' && Math.random() < 0.26) pExp = true;
        if (pi === 0 && archetype === 'criminal' && !spawnWanted && Math.random() < 0.2) pForged = true;
        passengers.push({
          id: generateDocId('PAX'),
          name: pName,
          gender: pGender,
          dob: generateDOB(randInt(19, 60), refDate),
          relation: pick(PASSENGER_RELATIONS),
          countryId: country.id,
          countryCode: country.code,
          expiryDate: formatDateBR(addDays(refDate, pExp ? -randInt(5, 90) : randInt(60, 540))),
          isExpired: pExp,
          sealForged: pForged,
          isWanted: false,
          portraitSeed: 'PAX-' + (dayConfig ? dayConfig.day : 1) + '-' + idx + '-' + pi + '-' + randInt(100, 999)
        });
      }
    }

    if (weekNumber >= 3 && archetype === 'criminal' && !spawnWanted && normalComps.length >= 1 && Math.random() < 0.26) {
      var modSet = pick(MODULAR_CONTRABAND_SETS);
      for (var mp = 0; mp < modSet.parts.length; mp++) {
        var partSpec = modSet.parts[mp];
        var partInst = makeItemInstance(partSpec, { declared: true, isContraband: false });
        partInst.modularSetId = modSet.setId;
        partInst.modularSetName = modSet.assembledName;
        var targetModComp = normalComps[mp % normalComps.length];
        targetModComp.items.push(partInst);
        actualCargoWeight = round1(actualCargoWeight + partInst.weight);
        declaredItems.push({
          itemId: partInst.itemId,
          name: partInst.name,
          quantity: 1,
          declaredWeight: partInst.weight,
          category: partInst.category
        });
        totalDeclaredWeight = round1(totalDeclaredWeight + partInst.weight);
      }
      actualWeight = round1(vehicle.baseWeight + actualCargoWeight);
      manifest.totalDeclaredWeight = totalDeclaredWeight;
      manifest.totalDeclaredVehicleWeight = round1(vehicle.baseWeight + totalDeclaredWeight);
    }

    // Semana 4+: Mentiras Verbais no Interrogatório contradizendo o Passaporte/Manifesto
    var verbalLie = null;
    if (weekNumber >= 4 && archetype === 'irregular' && Math.random() < 0.28) {
      var fakeDestPool = (homeCountry.cities || ['Kravograd', 'Ferrovila', 'Stalinsk']).filter(function (c) { return c !== destCity; });
      var fakeDest = pick(fakeDestPool.length ? fakeDestPool : ['Stalinsk']);
      var fakeStayPool = STAY_DURATIONS.filter(function (s) { return s !== chosenStayDuration; });
      var fakeStay = pick(fakeStayPool.length ? fakeStayPool : ['30 dias']);
      verbalLie = {
        field: 'destination',
        spokenValue: fakeDest + ' (' + fakeStay + ')',
        docValue: destCity + ' (' + chosenStayDuration + ')',
        spokenLine: '(Desviando o olhar) "Estou indo direto para ' + fakeDest + ' ficar ' + fakeStay + ', inspetor! Tudo certinho com o que tá aí no papel!"',
        detail: 'Motorista disse que vai para "' + fakeDest + '" por "' + fakeStay + '", mas os documentos declaram "' + destCity + '" por "' + chosenStayDuration + '".'
      };
    }

    // Semana 5+: Cifra UV oculta em Arquivo Privado
    if (weekNumber >= 5 && archetype === 'criminal' && !spawnWanted && normalComps.length && Math.random() < 0.22) {
      var privPool = itemsCatalog.filter(function (it) { return it.sub === 'arquivo_privado'; });
      if (privPool.length) {
        var cipherItem = makeItemInstance(pick(privPool), { declared: true, isContraband: true });
        cipherItem.hasUvCipher = true;
        cipherItem.uvCipherText = 'CIFRA UV: "PONTO DE ENCONTRO SETOR 7 — CÉLULA RESISTÊNCIA"';
        pick(normalComps).items.push(cipherItem);
      }
    }

    // Semana 6+: Balança Rodoviária precisa de calibração manual
    var scaleNeedsCalibration = weekNumber >= 6 && Math.random() < 0.42;

    // Semana 7+: Caixas lacradas com revestimento de chumbo (cegam o Raio-X)
    if (weekNumber >= 7) {
      for (var lc = 0; lc < compartments.length; lc++) {
        for (var li2 = 0; li2 < compartments[lc].items.length; li2++) {
          if (compartments[lc].items[li2].inSealedCrate && Math.random() < 0.45) {
            compartments[lc].items[li2].leadLined = true;
          }
        }
      }
    }

    // Semana 8+: Surto Epidemiológico — garantir Alvará Fitossanitário na base limpa
    if (weekNumber >= 8 && dayConfig && dayConfig.epidemicCountry && country.id === dayConfig.epidemicCountry.id && archetype === 'clean') {
      grantPermit('sanitario');
    }

    // Semana 9+: Teste Secreto da Corregedoria Disfarçada
    var isInternalAffairsTest = weekNumber >= 9 && Math.random() < 0.24;

    // Semana 10+: Cronômetro de Paciência para Oficiais do Partido
    var patienceSeconds = (weekNumber >= 10 && isOfficial) ? randInt(45, 65) : 0;

    // ------------------------------------------------------------------------
    // Mecânicas Competitivas Avançadas das Semanas 11 a 25+
    // ------------------------------------------------------------------------
    // Semana 11+: Comboios Vinculados
    var convoyCode = (weekNumber >= 11 && Math.random() < 0.30)
      ? ('CMB-' + (dayConfig ? dayConfig.day : 1) + '-' + pad2(Math.floor(idx / 2) + 1) + ' (' + ((idx % 2) + 1) + '/2)')
      : null;

    // Semana 12+: Datas em formato estrangeiro MM/DD/AAAA no Passaporte
    var foreignDateFormat = null;
    if (weekNumber >= 12 && !country.isHome && passport.expiryDate && Math.random() < 0.36) {
      var epParts = passport.expiryDate.split('/');
      if (epParts.length === 3) {
        passport.displayExpiryDate = epParts[1] + '/' + epParts[0] + '/' + epParts[2];
        passport.dateFormatLabel = 'MM/DD/AAAA';
        foreignDateFormat = 'MM/DD/AAAA';
      }
    }

    // Semana 13+: Apagões Elétricos na Guarita
    var hasBlackout = weekNumber >= 13 && Math.random() < 0.32;

    // Semana 14+: Carga Química/Biológica Instável
    var hasUnstableCargo = weekNumber >= 14 && archetype !== 'clean' && Math.random() < 0.28;

    // Semana 15+: Clonagem de Identidade/Placa de quem já passou hoje
    var clonedIdentity = null;
    var seenPassers = (dayConfig && Array.isArray(dayConfig._seenPassers)) ? dayConfig._seenPassers : [];
    if (weekNumber >= 15 && archetype === 'criminal' && !spawnWanted && seenPassers.length > 0 && Math.random() < 0.32) {
      var victim = pick(seenPassers);
      realPlate = victim.plate;
      registration.plate = victim.plate;
      clonedIdentity = { plate: victim.plate, name: victim.name, matchText: victim.plate + ' (' + victim.name + ')' };
    } else if (archetype === 'clean' && dayConfig && Array.isArray(dayConfig._seenPassers)) {
      dayConfig._seenPassers.push({ name: driverName, plate: realPlate });
    }

    // Semana 17+: Leilão de Facções Rivais em Tempo Real (apenas entre facções já conhecidas!)
    var factionAuction = null;
    var knownFacsForAuction = (dayConfig && Array.isArray(dayConfig.discoveredFactions)) ? dayConfig.discoveredFactions : [];
    if (weekNumber >= 17 && window.FRONTIER_RESISTANCE_PAPER && knownFacsForAuction.length >= 2 && Math.random() < 0.30) {
      var facPool = window.FRONTIER_RESISTANCE_PAPER.FACTIONS.filter(function (f) { return knownFacsForAuction.indexOf(f.id) !== -1; });
      if (facPool.length >= 2) {
        var fApprove = pick(facPool);
        var fConfiscate = window.FRONTIER_RESISTANCE_PAPER.getFactionById(fApprove.rivalId);
        if (knownFacsForAuction.indexOf(fConfiscate.id) === -1) {
          fConfiscate = facPool.filter(function (f) { return f.id !== fApprove.id; })[0];
        }
        if (fApprove && fConfiscate) {
          factionAuction = {
            approveFactionId: fApprove.id,
            approveFactionName: fApprove.shortName,
            approveIcon: fApprove.icon,
            approveReward: randInt(80, 130),
            confiscateFactionId: fConfiscate.id,
            confiscateFactionName: fConfiscate.shortName,
            confiscateIcon: fConfiscate.icon,
            confiscateReward: randInt(95, 155)
          };
        }
      }
    }

    // Contato Orgânico com Facções da Resistência (integrantes enviando cartas / cruzando a fronteira)
    var factionContact = null;
    if (window.FRONTIER_RESISTANCE_PAPER && dayConfig && dayConfig.day >= 2 && !dayConfig._factionContactSpawned && idx >= 1) {
      var knownIds = Array.isArray(dayConfig.discoveredFactions) ? dayConfig.discoveredFactions : [];
      var unknownFacs = window.FRONTIER_RESISTANCE_PAPER.FACTIONS.filter(function (f) {
        return knownIds.indexOf(f.id) === -1;
      });
      // Descoberta gradual: garante primeiro contato logo no Dia 2, e os demais ao longo dos dias seguintes
      var contactChance = knownIds.length === 0 ? 0.85 : 0.42;
      if (unknownFacs.length > 0 && Math.random() < contactChance) {
        var newFac = unknownFacs[0];
        dayConfig._factionContactSpawned = true;
        var modeType = pick(['letter', 'courier', 'smuggler']);
        var letterBodies = {
          ferroviaria: 'Inspetor — deixei esta carta dobrada sob o passaporte. Sou emissário do Maquinista "Valk", da Frente Ferroviária Livre. Estamos organizando a queda do Comitê pelos trilhos. Procure o jornal clandestino "O Subterrâneo" (Tecla R) se quiser lucrar ajudando os operários.',
          tinta_negra: 'Não leia em voz alta. A Tipógrafa "Helena-0" da Ordem da Tinta Negra acompanha seu turno. Temos arquivos censurados que o jornal estatal esconde de você. Abra "O Subterrâneo" (Tecla R) para ler nossos vazamentos e propostas.',
          punho_norte: 'Escute bem, guarda. O Coronel Desertor "Korsakov" do Punho de Aço do Norte precisa de olhos na fronteira sul. Deixei a senha de nossa célula neste bilhete — acesse "O Subterrâneo" (Tecla R) quando estiver sozinho na cabine.',
          circulo_dourado: 'Um presente discreto do Banqueiro Exilado "Midas-85", do Círculo Dourado de Korinth. O salário da guarita é uma piada; temos propostas de contrabando que pagam dez vezes mais. Confira nossa coluna em "O Subterrâneo" (Tecla R).',
          raiz_silenciosa: 'Paz, camarada. A Dra. "Nadia Semente", da Raiz Silenciosa, está desviando remédios e sementes para famílias famintas. Se algum dia puder aliviar o carimbo, deixamos nosso contato seguro em "O Subterrâneo" (Tecla R).'
        };
        factionContact = {
          factionId: newFac.id,
          factionName: newFac.name,
          factionShort: newFac.shortName,
          factionIcon: newFac.icon,
          factionColor: newFac.color,
          leader: newFac.leader,
          contactType: modeType,
          letterTitle: modeType === 'letter'
            ? '✉️ CARTA CLANDESTINA SOB O PASSAPORTE'
            : (modeType === 'courier' ? '🕵️ BILHETE DE EMISSÁRIO DA FRONTEIRA' : '📦 RECADO SECRETO DE CONTRABANDISTA'),
          letterBody: letterBodies[newFac.id] || ('Contato secreto estabelecido com ' + newFac.name + '. Acesse O Subterrâneo (Tecla R).'),
          whisper: '(Abaixando a voz perto do guichê) "Deixei uma carta dobrada nos meus papéis, inspetor... leia antes de carimbar. ' + newFac.motto + '"'
        };
      }
    }

    // Semana 19+: Fiscais Reais vs. Impostores de Uniforme
    var inspectorClaim = null;
    if (weekNumber >= 19 && Math.random() < 0.22) {
      if (archetype === 'criminal' && !spawnWanted) {
        inspectorClaim = 'impostor';
        isOfficial = true;
        occupation = 'Fiscal da Corregedoria (?)';
        passport.sealForged = true;
      } else if (archetype === 'clean') {
        inspectorClaim = 'real';
        isOfficial = true;
        occupation = 'Fiscal da Corregedoria';
      }
    }

    // Semana 20+: Caixas Lacradas Armadilhadas (exigem Raio-X antes do Pé-de-Cabra)
    if (weekNumber >= 20) {
      for (var bc = 0; bc < compartments.length; bc++) {
        for (var bi = 0; bi < compartments[bc].items.length; bi++) {
          if (compartments[bc].items[bi].inSealedCrate && Math.random() < 0.38) {
            compartments[bc].items[bi].boobyTrapped = true;
          }
        }
      }
    }

    // Semana 22+: Imunidade Diplomática Parcial (isenta 'deny', mas nunca 'confiscate')
    var partialDiplomaticImmunity = weekNumber >= 22 &&
      (occupation === 'Diplomata' || permits.some(function (p) { return p.type === 'diplomatico' && !p.isExpired && !p.sealForged; }));

    // Semana 24+: Lista Negra Acumulada (foragido reincidente disfarçado)
    var isBlacklistReturn = weekNumber >= 24 && archetype === 'criminal' && !spawnWanted && Math.random() < 0.25;

    // Pós-Game: Troca de motorista com passageiro (#8), Contrabando em Líquidos (#6), Bi-Articulado (#4)
    var driverSwappedWithPax = null;
    if (weekNumber >= 14 && archetype === 'criminal' && !spawnWanted && passengers.length > 0 && Math.random() < 0.18) {
      driverSwappedWithPax = passengers[0].name;
      license.holderName = passengers[0].name;
    }
    var liquidSmuggling = weekNumber >= 16 && archetype === 'criminal' && !spawnWanted && (vehicle.bodyStyle === 'truck_tanker' || Math.random() < 0.12);
    var isBiArticulated = weekNumber >= 15 && vehicle.type === 'caminhao' && Math.random() < 0.35;

    // Montar objeto preliminar do caso
    var caseData = {
      id: 'CASE-' + (dayConfig ? dayConfig.day : 1) + '-' + pad2(idx + 1),
      caseIndex: idx,
      dayNumber: dayConfig ? dayConfig.day : 1,
      activeDecrees: decrees,
      archetype: archetype,
      isWanted: spawnWanted,
      wantedMatch: spawnWanted,
      wantedReward: (spawnWanted && activeWantedProfile) ? activeWantedProfile.reward : 0,

      driver: {
        name: driverName,
        realName: realName,
        gender: gender,
        age: age,
        dob: passport.dob,
        countryId: country.id,
        countryName: country.name,
        countryCode: country.code,
        city: originCity,
        occupation: occupation,
        portraitSeed: portraitSeed,
        nervous: archetype === 'criminal' ? Math.random() < 0.68 : (archetype === 'irregular' ? Math.random() < 0.35 : Math.random() < 0.12),
        demeanor: archetype === 'criminal' ? pick(['nervoso', 'apressado', 'arrogante']) : (archetype === 'irregular' ? pick(['apressado', 'submisso', 'calmo']) : pick(['calmo', 'calmo', 'submisso'])),
        isOfficial: isOfficial
      },

      vehicle: vehicle,
      vehicleId: vehicle.id,
      vehicleColor: vehicleColor,
      realPlate: realPlate,
      baseWeight: vehicle.baseWeight,
      cargoWeight: actualCargoWeight,
      actualWeight: actualWeight,
      maxAllowedWeight: Math.min(effectiveMaxVehWeight, decreeMaxWeight),

      originCountry: country,
      originCity: originCity,
      destinationCity: destCity,
      purpose: chosenPurpose,
      stayDuration: chosenStayDuration,

      documents: {
        passport: passport,
        license: license,
        registration: registration,
        manifest: manifest,
        originGuide: originGuide,
        permits: permits
      },

      passengers: passengers,
      verbalLie: verbalLie,
      scaleNeedsCalibration: scaleNeedsCalibration,
      isInternalAffairsTest: isInternalAffairsTest,
      patienceSeconds: patienceSeconds,
      convoyCode: convoyCode,
      foreignDateFormat: foreignDateFormat,
      hasBlackout: hasBlackout,
      hasUnstableCargo: hasUnstableCargo,
      clonedIdentity: clonedIdentity,
      factionAuction: factionAuction,
      factionContact: factionContact,
      inspectorClaim: inspectorClaim,
      partialDiplomaticImmunity: partialDiplomaticImmunity,
      isBlacklistReturn: isBlacklistReturn,
      driverSwappedWithPax: driverSwappedWithPax,
      liquidSmuggling: liquidSmuggling,
      isBiArticulated: isBiArticulated,
      reactiveFleeOnInspect: weekNumber >= 23 && archetype === 'criminal' && Math.random() < 0.35,

      compartments: compartments,
      weekNumber: weekNumber,
      energyBudget: (dayConfig && dayConfig.energyBudget) || 6,
      forensicAnomalies: forensicAnomalies,
      forensicClues: forensicClues,
      forensicResults: {},
      greeting: '',
      interrogation: null,
      bribe: null,
      willFlee: false,
      fleeTrigger: 'none',
      fleeQuote: '',
      violations: [],
      expectedAction: 'approve',
      summaryReason: ''
    };

    // 5. Auditoria determinística de todas as infrações reais
    var audit = computeCaseViolations(caseData, dayConfig);
    caseData.violations = audit.violations;
    caseData.expectedAction = audit.expectedAction;

    // 6. Diálogos, Suborno e Comportamento de Fuga (respeitando flags progressivas do dia)
    var dialog = buildInterrogation(caseData, dayConfig);
    caseData.greeting = dialog.greeting;
    caseData.interrogation = dialog.interrogation;
    caseData.bribe = (!dayConfig || dayConfig.enableBribes !== false) ? buildBribe(caseData) : null;
    caseData.deskNote = (window.FRONTIER_NOTES && typeof window.FRONTIER_NOTES.generateNote === 'function' && Math.random() < 0.68)
      ? window.FRONTIER_NOTES.generateNote(caseData)
      : null;

    // Protocolo Anti-Corrupção Sumário: reauditar se o motorista ofereceu propina
    var hasBribeArrestDecree = decrees.some(function (dd) { return getDecreeType(dd) === 'bribe_instant_arrest'; });
    if (hasBribeArrestDecree && !caseData.bribe && archetype === 'criminal' && Math.random() < 0.35 && (!dayConfig || dayConfig.enableBribes !== false)) {
      caseData.bribe = {
        amount: randInt(35, 95),
        quote: 'Que tal um agrado por fora, camarada? Ninguém precisa saber que conversamos...'
      };
    }
    if (hasBribeArrestDecree && caseData.bribe) {
      var bribeAudit = computeCaseViolations(caseData, dayConfig);
      caseData.violations = bribeAudit.violations;
      caseData.expectedAction = bribeAudit.expectedAction;
    }

    caseData.summaryReason = caseData.violations.length
      ? caseData.violations.map(function (v) { return v.label; }).join(' • ')
      : 'Documentação, veículo e carga 100% em conformidade.';

    var canFlee = !dayConfig || dayConfig.enableFlee !== false;
    var fleeChance = canFlee
      ? (spawnWanted ? 0.65 : (caseData.expectedAction === 'confiscate' ? 0.32 : (caseData.expectedAction === 'deny' ? 0.08 : 0)))
      : 0;
    caseData.willFlee = Math.random() < fleeChance;
    if (caseData.willFlee) {
      caseData.fleeTrigger = spawnWanted ? 'confiscate' : pick(['confiscate', 'pressure']);
      caseData.fleeQuote = (window.FRONTIER_DIALOGUES && typeof window.FRONTIER_DIALOGUES.compose === 'function')
        ? window.FRONTIER_DIALOGUES.compose('flee_shout', caseData, { tense: true })
        : pick([
            'NINGUÉM VAI ME PRENDER! SAIA DA FRENTE DA CANCELA!',
            'PISANDO FUNDO! VOCÊS NUNCA VÃO ME PEGAR!',
            'MALDITOS BUROCRATAS! VOU FURAR O BLOQUEIO!'
          ]);
    }

    return caseData;
  }

  // --------------------------------------------------------------------------
  // 5. evaluateDecision(caseData, action, context)
  // --------------------------------------------------------------------------
  function evaluateDecision(caseData, action, context) {
    context = context || {};
    var expected = (caseData && caseData.expectedAction) || 'approve';
    var violations = (caseData && caseData.violations) || [];
    var openedCleanCrates = Math.max(0, parseInt(context.openedCleanCrates, 10) || 0);
    var acceptedBribe = Boolean(context.acceptedBribe);
    var stoppedFlee = Boolean(context.stoppedFlee);
    var failedFlee = Boolean(context.failedFlee);

    var correct = action === expected;
    var reward = 0;
    var penalty = 0;
    var loyaltyDelta = 0;
    var resistanceDelta = 0;
    var headline = '';
    var details = [];

    if (correct) {
      if (action === 'approve') {
        reward = caseData.driver && caseData.driver.isOfficial ? 45 : 35;
        loyaltyDelta = 2;
        resistanceDelta = 1;
        headline = 'Passagem regular autorizada com sucesso.';
        details.push('Cidadão, veículo e carga estavam em total conformidade (+' + reward + ' Kr).');
      } else if (action === 'deny') {
        reward = 50;
        loyaltyDelta = 4;
        resistanceDelta = 0;
        headline = 'Irregularidade bloqueada corretamente na fronteira.';
        details.push('Acesso negado conforme as normas da República (+' + reward + ' Kr).');
      } else if (action === 'confiscate') {
        reward = 85;
        loyaltyDelta = 7;
        resistanceDelta = -2;
        if (caseData.isWanted) {
          var bounty = caseData.wantedReward || 120;
          reward += bounty;
          loyaltyDelta += 6;
          headline = 'FORAGIDO CAPTURADO! Recompensa estatal liberada!';
          details.push('Procurado "' + caseData.driver.realName + '" detido na fronteira (+' + bounty + ' Kr de recompensa).');
        } else {
          headline = 'Contrabando confiscado e suspeito detido!';
          details.push('Apreensão exemplar elogiada pelo Ministério (+' + reward + ' Kr).');
        }
      }
    } else {
      if (action === 'approve' && expected === 'deny') {
        penalty = 40;
        loyaltyDelta = -6;
        resistanceDelta = 2;
        headline = 'ADVERTÊNCIA: Veículo irregular cruzou a fronteira!';
        details.push('Você autorizou uma passagem que deveria ter sido NEGADA (-40 Kr).');
      } else if (action === 'approve' && expected === 'confiscate') {
        penalty = caseData.isWanted ? 110 : 80;
        loyaltyDelta = caseData.isWanted ? -18 : -14;
        resistanceDelta = 5;
        headline = caseData.isWanted
          ? 'FALHA CRÍTICA: O Procurado do Dia escapou pela guarita!'
          : 'FALHA GRAVE: Contrabando ilegal passou pela fronteira!';
        details.push('Crime grave não impedido — multa pesada aplicada (-' + penalty + ' Kr).');
      } else if (action === 'deny' && expected === 'approve') {
        penalty = 35;
        loyaltyDelta = -4;
        resistanceDelta = -3;
        headline = 'Reclamação formal: cidadão regular foi barrado.';
        details.push('Não havia nenhuma irregularidade no caso; deveria ter sido APROVADO (-35 Kr).');
      } else if (action === 'deny' && expected === 'confiscate') {
        reward = 15;
        penalty = 35;
        loyaltyDelta = -5;
        resistanceDelta = 2;
        headline = 'Suspeito liberado para retornar! Deveria ter sido confiscado.';
        details.push('Você impediu a entrada (+15 Kr), mas deixou o infrator escapar sem prisão (-35 Kr).');
      } else if (action === 'confiscate' && expected === 'approve') {
        penalty = 70;
        loyaltyDelta = -8;
        resistanceDelta = -8;
        headline = 'ESCÂNDALO: Prisão e confisco indevidos de cidadão inocente!';
        details.push('Abuso de autoridade contra viajante 100% em dia (-70 Kr).');
      } else if (action === 'confiscate' && expected === 'deny') {
        reward = 10;
        penalty = 45;
        loyaltyDelta = -4;
        resistanceDelta = -4;
        headline = 'Excesso de rigor: falta administrativa exigia apenas negação.';
        details.push('Infrações burocráticas devem ser NEGADAS, não confiscadas (-45 Kr).');
      }
    }

    // Listar motivos/infrações reais do caso
    if (violations.length) {
      for (var i = 0; i < violations.length; i++) {
        details.push('Infração real: ' + violations[i].label + ' — ' + violations[i].detail);
      }
    } else {
      details.push('Auditoria do posto: nenhuma infração detectada neste veículo.');
    }

    // Modificadores de contexto
    if (openedCleanCrates > 0) {
      var crateFee = openedCleanCrates * 15;
      penalty += crateFee;
      details.push('Indenização por arrombar ' + openedCleanCrates + ' caixa(s) lacrada(s) legítima(s) (-' + crateFee + ' Kr).');
    }

    if (acceptedBribe) {
      var bribeAmt = (caseData.bribe && caseData.bribe.amount) || 0;
      loyaltyDelta -= 10;
      resistanceDelta += 4;
      details.push('Suborno aceito às escondidas (+' + bribeAmt + ' Kr no bolso, mas sua lealdade caiu).');
    }

    if (stoppedFlee) {
      reward += 40;
      loyaltyDelta += 5;
      details.push('Tentativa de fuga neutralizada na cancela! Bônus tático (+40 Kr).');
    } else if (failedFlee) {
      penalty += 60;
      loyaltyDelta -= 10;
      details.push('O veículo furou o bloqueio e escapou para o território! (-60 Kr).');
    }

    // Decreto de Vistoria Forense Compulsória (exige uso real de ferramenta da disciplina na Bancada Forense)
    var caseDecrees = (caseData && Array.isArray(caseData.activeDecrees)) ? caseData.activeDecrees : [];
    var isForeignDriver = Boolean(caseData && caseData.originCountry && !caseData.originCountry.isHome);
    if (isForeignDriver && caseDecrees.length) {
      var usedIds = Array.isArray(context.forensicToolsUsed) ? context.forensicToolsUsed : [];
      var toolsCat = getToolsCatalog();
      for (var md = 0; md < caseDecrees.length; md++) {
        if (getDecreeType(caseDecrees[md]) !== 'mandatory_forensic_discipline') continue;
        var reqDisc = getDecreeTarget(caseDecrees[md]);
        var metDisc = usedIds.some(function (tid) {
          for (var ti = 0; ti < toolsCat.length; ti++) {
            if (toolsCat[ti].id === tid && toolsCat[ti].discipline === reqDisc) return true;
          }
          return false;
        });
        if (!metDisc) {
          penalty += 45;
          loyaltyDelta -= 6;
          details.push('AUDITORIA FORENSE: Decreto exigia executar ao menos 1 exame de Forense Documental na Bancada (Tecla F) em motorista estrangeiro (-45 Kr).');
        } else {
          reward += 15;
          details.push('Vistoria Forense Documental compulsória cumprida na bancada (+15 Kr).');
        }
      }
    }

    // Semana 9+: Teste Secreto da Corregedoria Disfarçada
    if (caseData && caseData.isInternalAffairsTest) {
      if (!correct || acceptedBribe) {
        penalty = Math.round(penalty * 2) + (acceptedBribe ? 80 : 0);
        loyaltyDelta -= 10;
        details.push('🕵️ CORREGEDORIA DISFARÇADA: Este motorista era um fiscal secreto do Ministério! Sanção DOBRADA aplicada.');
      } else {
        reward += 30;
        loyaltyDelta += 4;
        details.push('🕵️ CORREGEDORIA DISFARÇADA: Você passou no teste secreto de integridade do Ministério (+30 Kr, +4% Lealdade).');
      }
    }

    // Semana 10+: Cronômetro de Paciência de Oficial do Partido
    if (context.patienceExpired) {
      loyaltyDelta -= 6;
      penalty += 25;
      details.push('⏱️ OFICIAL DO PARTIDO IMPACIENTE: Demora excessiva na guarita gerou reclamação formal (-25 Kr, -6% Lealdade).');
    }

    // Semana 24+: Foragido da Lista Negra (recompensa e multa dobradas)
    if (caseData && caseData.isBlacklistReturn) {
      if (correct && action === 'confiscate') {
        reward += 95;
        loyaltyDelta += 6;
        details.push('🎯 LISTA NEGRA CAPTURADA: Foragido reincidente detido (+95 Kr extras!).');
      } else {
        penalty += 90;
        loyaltyDelta -= 10;
        details.push('🚨 FORAGIDO DA LISTA NEGRA ESCAPOU DE NOVO! Sanção dobrada (-90 Kr).');
      }
    }

    // Semana 19+: Fiscal Real da Corregedoria barrado indevidamente
    if (caseData && caseData.inspectorClaim === 'real' && action !== 'approve') {
      loyaltyDelta -= 10;
      penalty += 40;
      details.push('⚠️ FISCAL REAL BARRADO: Você reteve um fiscal autêntico da Corregedoria (-40 Kr, -10% Lealdade).');
    }

    return {
      correct: correct,
      expectedAction: expected,
      reward: reward,
      penalty: penalty,
      loyaltyDelta: loyaltyDelta,
      resistanceDelta: resistanceDelta,
      headline: headline,
      details: details
    };
  }

  // --------------------------------------------------------------------------
  // 6. runForensicTool(caseData, toolId) — Execução das 40 Ferramentas Forenses
  // --------------------------------------------------------------------------
  function runForensicTool(caseData, toolId) {
    var tool = findToolById(toolId);
    if (!tool) {
      return {
        toolId: toolId || '',
        toolName: 'Ferramenta Desconhecida',
        icon: '❓',
        discipline: null,
        energyCost: 0,
        found: false,
        alertLevel: 'clear',
        reading: 'Instrumento não cadastrado no catálogo da guarita.',
        detail: '',
        anomalyCode: null,
        severity: null
      };
    }

    function finalize(res) {
      if (caseData && typeof caseData === 'object') {
        if (!caseData.forensicResults || typeof caseData.forensicResults !== 'object') {
          caseData.forensicResults = {};
        }
        caseData.forensicResults[tool.id] = res;
      }
      return res;
    }

    if (!caseData || typeof caseData !== 'object') {
      return {
        toolId: tool.id,
        toolName: tool.name,
        icon: tool.icon,
        discipline: tool.discipline,
        energyCost: tool.energyCost,
        found: false,
        alertLevel: 'clear',
        reading: tool.cleanReading,
        detail: 'Nenhum veículo ativo para inspeção.',
        anomalyCode: null,
        severity: null
      };
    }

    // 1. Verificar se existe anomalia forense ativa específica para esta ferramenta
    var anomalies = Array.isArray(caseData.forensicAnomalies) ? caseData.forensicAnomalies : [];
    for (var i = 0; i < anomalies.length; i++) {
      var anom = anomalies[i];
      if (anom && anom.toolId === tool.id) {
        anom.discovered = true;
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: anom.alertReading || tool.alertReading,
          detail: anom.detail || tool.anomalyDetail,
          anomalyCode: anom.code || tool.anomalyCode,
          severity: anom.severity || tool.anomalySeverity
        });
      }
    }

    // 2. Leituras auxiliares / sinergias táticas com o caso (caixas lacradas, fundos falsos, procurados, documentos)
    var entries = getAllCaseItems(caseData);
    var docs = caseData.documents || {};
    var comps = Array.isArray(caseData.compartments) ? caseData.compartments : [];

    // Endoscópio de Fibra Óptica: espia caixas lacradas e compartimentos trancados SEM arrombar nem gerar multa!
    if (tool.id === 'boroscope') {
      var peekedCrates = [];
      var peekedLocked = [];
      var foundSuspectInside = false;

      for (var bi = 0; bi < entries.length; bi++) {
        var bItem = entries[bi].item;
        var bComp = entries[bi].compartment;
        if (bItem.inSealedCrate && !bItem.crateOpened) {
          bItem.peekedByBoroscope = true;
          var isFake = !bItem.declared || bItem.alwaysIllegal || bItem.isContraband || (Array.isArray(bItem.violatesDecrees) && bItem.violatesDecrees.length > 0);
          if (isFake) foundSuspectInside = true;
          peekedCrates.push(bItem.name + ' (em "' + bComp.name + '"' + (bItem.disguisedAs ? ', rótulo: "' + bItem.disguisedAs + '"' : '') + ')');
        } else if (bComp.locked && !bComp.opened && !bComp.hidden) {
          bComp.peekedByBoroscope = true;
          if (bItem.alwaysIllegal || bItem.isContraband || (Array.isArray(bItem.violatesDecrees) && bItem.violatesDecrees.length > 0)) {
            foundSuspectInside = true;
          }
          peekedLocked.push(bItem.name + ' (em "' + bComp.name + '")');
        }
      }

      if (peekedCrates.length || peekedLocked.length) {
        var combined = peekedCrates.concat(peekedLocked);
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: foundSuspectInside,
          alertLevel: foundSuspectInside ? 'critical' : 'hint',
          reading: foundSuspectInside
            ? 'FIBRA ÓPTICA REVELOU CONTRABANDO SEM ARROMBAR!'
            : 'Endoscópio espiou volumes fechados sem danificar os lacres.',
          detail: 'Conteúdo interno avistado sem gerar multa: ' + combined.join('; ') + '.',
          anomalyCode: foundSuspectInside ? 'CONCEALED_SMUGGLING' : null,
          severity: foundSuspectInside ? 'confiscate' : null
        });
      }
    }

    // Câmera Térmica IR: detecta animais vivos em fundos falsos ou caixas lacradas
    if (tool.id === 'thermal_cam') {
      var livingHidden = entries.filter(function (e) {
        return (e.item.category === 'animais' || e.item.smell === 'animal') && (e.item.hiddenInFalseBottom || e.item.inSealedCrate || e.compartment.hidden);
      });
      if (livingHidden.length) {
        livingHidden.forEach(function (e) { e.compartment.discovered = true; });
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'ASSINATURA TÉRMICA VIVA! Animal oculto detectado em compartimento fechado!',
          detail: 'Calor corporal (37–39 °C) emanando de "' + livingHidden[0].compartment.name + '" (' + livingHidden[0].item.name + ').',
          anomalyCode: 'CONCEALED_SMUGGLING',
          severity: 'confiscate'
        });
      }
    }

    // Scanner RF: detecta eletrônicos ocultos em fundos falsos ou caixas lacradas
    if (tool.id === 'rf_scanner') {
      var hiddenElec = entries.filter(function (e) {
        return e.item.category === 'eletronicos' && (e.item.hiddenInFalseBottom || e.item.inSealedCrate || e.compartment.hidden);
      });
      if (hiddenElec.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'SINAL ELETRÔNICO OCULTO! Circuito/rádio detectado em compartimento fechado!',
          detail: 'Emissão de oscilador local captada em "' + hiddenElec[0].compartment.name + '" (' + hiddenElec[0].item.name + ').',
          anomalyCode: 'CONCEALED_SMUGGLING',
          severity: 'confiscate'
        });
      }
    }

    // Raio-X Retroespalhamento (Backscatter): revela fundos falsos e caixas disfarçadas
    if (tool.id === 'backscatter_xray') {
      var discoveredHidden = [];
      for (var ci = 0; ci < comps.length; ci++) {
        if (comps[ci].hidden) {
          comps[ci].discovered = true;
          if (comps[ci].items && comps[ci].items.length) {
            discoveredHidden.push(comps[ci].name + ': ' + comps[ci].items.map(function (x) { return x.name; }).join(', '));
          }
        }
      }
      var hiddenCrates = entries.filter(function (e) { return e.item.inSealedCrate && !e.item.declared; });
      if (discoveredHidden.length || hiddenCrates.length) {
        var bsParts = discoveredHidden.slice();
        if (hiddenCrates.length) {
          bsParts.push('Caixa(s) adulterada(s): ' + hiddenCrates.map(function (e) { return e.item.name; }).join(', '));
        }
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'BACKSCATTER PENETROU A ESTRUTURA! Carga oculta revelada!',
          detail: bsParts.join(' | ') + '.',
          anomalyCode: 'CONCEALED_SMUGGLING',
          severity: 'confiscate'
        });
      }
    }

    // Coletor de Digitais & Telex Central: também flagram o Procurado do Dia e fraudes de cadastro
    if (tool.id === 'fingerprint_kit' && caseData.isWanted) {
      return finalize({
        toolId: tool.id,
        toolName: tool.name,
        icon: tool.icon,
        discipline: tool.discipline,
        energyCost: tool.energyCost,
        found: true,
        alertLevel: 'critical',
        reading: 'MATCH DATILOSCÓPICO! É O PROCURADO DO DIA!',
        detail: 'As digitais pertencem ao foragido "' + caseData.driver.realName + '" (usando identidade falsa "' + caseData.driver.name + '").',
        anomalyCode: 'WANTED_FUGITIVE',
        severity: 'confiscate'
      });
    }

    if (tool.id === 'central_telex') {
      if (caseData.isWanted) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'ALERTA VERMELHO DO TELEX! Placa/indivíduo ligado ao Procurado do Dia!',
          detail: 'Arquivo Central vinculou a passagem ao foragido "' + caseData.driver.realName + '". Detenção imediata!',
          anomalyCode: 'WANTED_FUGITIVE',
          severity: 'confiscate'
        });
      }
      if (docs.registration && docs.registration.plate !== caseData.realPlate) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'TELEX ACUSOU DIVERGÊNCIA DE PLACA!',
          detail: 'Cadastro central aponta divergência entre placa física (' + caseData.realPlate + ') e CRLV (' + docs.registration.plate + ').',
          anomalyCode: 'PLATE_MISMATCH',
          severity: 'deny'
        });
      }
      if (docs.license && docs.passport && docs.license.holderName !== docs.passport.holderName) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'TELEX ACUSOU TITULARIDADE DIVERGENTE NA CNH!',
          detail: 'CNH pertence a "' + docs.license.holderName + '", não a "' + docs.passport.holderName + '".',
          anomalyCode: 'LICENSE_NAME_MISMATCH',
          severity: 'confiscate'
        });
      }
    }

    // Paquímetro de Lacres: denuncia caixas lacradas com conteúdo disfarçado
    if (tool.id === 'seal_caliper') {
      var fakeCrates = entries.filter(function (e) { return e.item.inSealedCrate && !e.item.declared; });
      if (fakeCrates.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'LACRE DA CAIXA VIOLADO E RECOLADO!',
          detail: 'A caixa rotulada como "' + (fakeCrates[0].item.disguisedAs || 'carga lacrada') + '" em "' + fakeCrates[0].compartment.name + '" teve o selo adulterado.',
          anomalyCode: 'CONCEALED_SMUGGLING',
          severity: 'confiscate'
        });
      }
    }

    // Detector de Metais Não-Ferrosos: pista de metal oculto em fundo falso / caixa
    if (tool.id === 'nonferrous_detector') {
      var metalHidden = entries.filter(function (e) {
        return e.item.metal && (e.item.hiddenInFalseBottom || (e.item.inSealedCrate && !e.item.declared));
      });
      if (metalHidden.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'hint',
          reading: 'SINAL METÁLICO ANÔMALO DETECTADO!',
          detail: 'Indução metálica detectada dentro de "' + metalHidden[0].compartment.name + '" — recomenda-se revista minuciosa.',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // Nariz Eletrônico: capta vapores químicos/pólvora/droga ocultos
    if (tool.id === 'gas_sniffer') {
      var chemHidden = entries.filter(function (e) {
        return (e.item.smell === 'quimico' || e.item.smell === 'polvora' || e.item.smell === 'droga') && (e.item.hiddenInFalseBottom || e.item.inSealedCrate || e.item.alwaysIllegal);
      });
      if (chemHidden.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'TRAÇOS GASOSOS SUSPEITOS NO AR DO COMPARTIMENTO!',
          detail: 'Vapores compatíveis com "' + chemHidden[0].item.smell + '" emanando de "' + chemHidden[0].compartment.name + '".',
          anomalyCode: chemHidden[0].item.alwaysIllegal ? 'ALWAYS_ILLEGAL_ITEM' : 'CONCEALED_SMUGGLING',
          severity: 'confiscate'
        });
      }
    }

    // Higrômetro Agrícola: pista de orgânicos/legumes ocultos em caixas ou fundos falsos
    if (tool.id === 'moisture_probe') {
      var orgHidden = entries.filter(function (e) {
        return (e.item.organic || e.item.category === 'legumes' || e.item.category === 'botanica') && (e.item.hiddenInFalseBottom || e.item.inSealedCrate);
      });
      if (orgHidden.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: false,
          alertLevel: 'hint',
          reading: 'UMIDADE ELEVADA EM VOLUME FECHADO!',
          detail: 'Indício de matéria orgânica/vegetal úmida dentro de "' + orgHidden[0].compartment.name + '".',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // Balança Diferencial de Eixos: denuncia sobrepeso real ou carga não declarada pesada
    if (tool.id === 'axle_scale') {
      if (caseData.actualWeight > caseData.maxAllowedWeight) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'SOBRECARGA CONFIRMADA NOS EIXOS!',
          detail: 'Soma dos eixos atingiu ' + Math.round(caseData.actualWeight) + ' kg (limite permitido: ' + Math.round(caseData.maxAllowedWeight) + ' kg).',
          anomalyCode: 'VEHICLE_OVERWEIGHT',
          severity: 'deny'
        });
      }
      var declVehW = docs.manifest ? docs.manifest.totalDeclaredVehicleWeight : caseData.actualWeight;
      if (caseData.actualWeight > declVehW + 20) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: false,
          alertLevel: 'hint',
          reading: 'DESEQUILÍBRIO SUSPEITO EM RELAÇÃO AO MANIFESTO!',
          detail: 'Os eixos registram +' + Math.round(caseData.actualWeight - declVehW) + ' kg não explicados pelo manifesto de carga.',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // Telefone Vermelho: checa permissões falsificadas ou vencidas
    if (tool.id === 'red_phone') {
      var badPerms = (docs.permits || []).filter(function (p) { return p.sealForged || p.isExpired; });
      if (badPerms.length) {
        var bp = badPerms[0];
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'critical',
          reading: 'COMITÊ CENTRAL INVALIDOU A PERMISSÃO!',
          detail: 'A permissão "' + bp.name + '" consta como ' + (bp.sealForged ? 'FALSIFICADA' : 'EXPIRADA em ' + bp.expiryDate) + '.',
          anomalyCode: bp.sealForged ? 'FORGED_PERMIT_SEAL' : 'EXPIRED_PERMIT',
          severity: bp.sealForged ? 'confiscate' : 'deny'
        });
      }
    }

    // Lupa / Reagente / Relevo Foto: alerta se algum documento tiver selo falsificado (incentivando UV)
    if (tool.id === 'micro_lens' || tool.id === 'ink_reagent' || tool.id === 'photo_seam') {
      var anyForged = Boolean(
        (docs.passport && docs.passport.sealForged) ||
        (docs.registration && docs.registration.sealForged) ||
        (docs.license && docs.license.sealForged) ||
        (docs.manifest && docs.manifest.sealForged) ||
        (docs.permits || []).some(function (p) { return p.sealForged; })
      );
      if (anyForged) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: false,
          alertLevel: 'hint',
          reading: 'ANOMALIA NA TINTA DO CARIMBO — USE A LANTERNA UV!',
          detail: 'A análise documental detectou pigmentação suspeita em um dos carimbos oficiais. Passe a Luz UV para confirmar falsificação.',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // Polígrafo: detecta estresse fisiológico em criminosos clássicos / procurados
    if (tool.id === 'polygraph') {
      var hasMajorCrime = caseData.isWanted || (caseData.violations || []).some(function (v) { return v.severity === 'confiscate'; });
      if (hasMajorCrime) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: false,
          alertLevel: 'hint',
          reading: 'OSCILAÇÃO CARDÍACA SUSPEITA (118 bpm)!',
          detail: 'O condutor apresentou picos de estresse fisiológico ao ser questionado — há algo grave escondido neste caso!',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // K-9 Fiscal: alerta para moeda/documentos ilegais ou selos falsos
    if (tool.id === 'k9_ink') {
      var paperContraband = entries.filter(function (e) {
        return (e.item.sub === 'moeda' || e.item.category === 'livros' || e.item.category === 'luxo') && (e.item.alwaysIllegal || e.item.hiddenInFalseBottom || e.item.inSealedCrate);
      });
      if (paperContraband.length) {
        return finalize({
          toolId: tool.id,
          toolName: tool.name,
          icon: tool.icon,
          discipline: tool.discipline,
          energyCost: tool.energyCost,
          found: true,
          alertLevel: 'hint',
          reading: 'K-9 FISCAL SINALIZOU CHEIRO DE TINTA GRÁFICA / VALORES!',
          detail: 'O cão indicou interesse intenso em "' + paperContraband[0].compartment.name + '" — reviste cuidadosamente.',
          anomalyCode: null,
          severity: null
        });
      }
    }

    // 3. Leitura Limpa Padrão
    return finalize({
      toolId: tool.id,
      toolName: tool.name,
      icon: tool.icon,
      discipline: tool.discipline,
      energyCost: tool.energyCost,
      found: false,
      alertLevel: 'clear',
      reading: tool.cleanReading,
      detail: 'Nenhuma irregularidade detectada por ' + tool.name + '.',
      anomalyCode: null,
      severity: null
    });
  }

  // --------------------------------------------------------------------------
  // Exposição Global
  // --------------------------------------------------------------------------
  window.FRONTIER_GEN = {
    createDayConfig: createDayConfig,
    itemViolatesDecree: itemViolatesDecree,
    caseViolatesDecree: caseViolatesDecree,
    getItemTempStatus: getItemTempStatus,
    getWeekInfoForDay: getWeekInfoForDay,
    generateCase: generateCase,
    evaluateDecision: evaluateDecision,
    runForensicTool: runForensicTool
  };
})();
