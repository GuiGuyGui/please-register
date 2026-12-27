// Módulo dos 30 Sistemas de Complexidade Avançada de PLEASE, REGISTER!
(() => {
  const SAFE_BOMB_WIRES = [
    { id: 'red', label: '🔴 FIO VERMELHO' },
    { id: 'blue', label: '🔵 FIO AZUL' },
    { id: 'yellow', label: '🟡 FIO AMARELO' }
  ];

  const EMBARGO_POOL = [
    { icon: '🧀', name: 'Queijo Artesanal', desc: 'Embargado esta semana por ordem do Ministro!' },
    { icon: '⌚', name: 'Relógio de Pulso', desc: 'Proibido na fronteira esta semana!' },
    { icon: '📖', name: 'Livro de Poesia', desc: 'Considerado subversivo esta semana!' },
    { icon: '💊', name: 'Caixa de Aspirina', desc: 'Item sob embargo sanitário esta semana!' }
  ];

  const SECRET_KEYWORDS = [
    'A CORUJA CARIMBA À MEIA-NOITE',
    'O CAFÉ DO MINISTRO ESFRIOU',
    'CARIMBO SECO NÃO FAZ BARULHO',
    'O PATO VOOU SOBRE O CARTÓRIO',
    'TRÊS VIAS SEM ASSINATURA'
  ];

  const CURRENCY_RATES = [
    { code: 'RUB', name: 'Rubro Burocrático', mult: 2.0 },
    { code: 'CRD', name: 'Carimbo-Dólar', mult: 0.5 },
    { code: 'PSO', name: 'Peso Carimbado', mult: 1.0 }
  ];

  const FACTION_MISSIONS = [
    { id: 'gov_arrests', faction: '🏛️ GOV', title: 'Prender/Abater 3 criminosos', type: 'arrests', target: 3, reward: 120, repGov: 18 },
    { id: 'outlaw_bribes', faction: '☠️ BAND', title: 'Aceitar 2 subornos no guichê', type: 'bribes', target: 2, reward: 110, repOutlaw: 18 },
    { id: 'rebel_pass', faction: '✊ REB', title: 'Ajudar 2 agentes rebeldes', type: 'rebels', target: 2, reward: 115, repRebel: 18 },
    { id: 'cult_sanity', faction: '⛪ SEITA', title: 'Terminar 2 dias com Sanidade ≥ 75%', type: 'sane_days', target: 2, reward: 105, repCult: 18 }
  ];

  const NATIONAL_DECREES = [
    { id: 'martial_bonus', icon: '🪖', name: 'Estado de Sítio', desc: '+30% prêmio em prisões/abates a semana toda!' },
    { id: 'open_border', icon: '🕊️', name: 'Fronteira Aberta', desc: '+25% salário por cidadão aprovado corretamente!' },
    { id: 'triple_tax', icon: '💰', name: 'Imposto Triplo', desc: '+R$ 80 de adicional fixo todo dia (-6% GOV/dia)!' }
  ];

  const LOCAL_SLANG_VALID = [
    'Quem não carimba, não mama — ditado clássico de Burocrátia!',
    'Em terra de carimbo, quem tem tinta é rei, oficial!',
    'Boleto vencido não espera nem o Ministro!'
  ];

  const LOCAL_SLANG_SPY = [
    'Quem não… estampa, não bebe leite? É assim que vocês falam aqui, né?!',
    'Em terra de borracha, quem tem líquido é monarca… acertei?!',
    'Papel de dívida expirado não aguarda o Secretário! Haha, sou muito local!'
  ];

  function getWeeklyAdvancedConfig(week, dayNumber) {
    const safeBombWire = SAFE_BOMB_WIRES[(week - 1) % SAFE_BOMB_WIRES.length];
    const embargoedItem = week >= 15 ? EMBARGO_POOL[(week - 15) % EMBARGO_POOL.length] : null;
    const secretKeyword = week >= 38 ? SECRET_KEYWORDS[(week + dayNumber) % SECRET_KEYWORDS.length] : null;
    const currencyToday = week >= 34 ? CURRENCY_RATES[(week + dayNumber) % CURRENCY_RATES.length] : null;
    const legalizedBribeWeek = week >= 36 && (week % 2 === 1);
    const extremeTemp = week >= 18 && (dayNumber % 4 === 0) ? (dayNumber % 8 === 0 ? 'cold' : 'heat') : null;
    const massRaidDay = week >= 25 && (dayNumber % 7 === 0);
    const privatizedCosts = week >= 42;
    return {
      safeBombWire,
      embargoedItem,
      secretKeyword,
      currencyToday,
      legalizedBribeWeek,
      extremeTemp,
      massRaidDay,
      privatizedCosts
    };
  }

  function computeWeeklyGrade(correct, citations) {
    if (citations === 0 && correct >= 8) return { grade: 'S', bonus: 100, gov: 10, label: 'EXEMPLAR (PROMOÇÃO RELÂMPAGO!)' };
    if (citations <= 1 && correct >= 5) return { grade: 'A', bonus: 50, gov: 5, label: 'ÓTIMO DESEMPENHO' };
    if (citations <= 2) return { grade: 'B', bonus: 0, gov: 0, label: 'DENTRO DA MÉDIA' };
    if (citations <= 4) return { grade: 'C', bonus: -25, gov: -5, label: 'ABAIXO DO ESPERADO (-R$ 25)' };
    return { grade: 'F', bonus: -60, gov: -12, label: 'PÉSSIMO! CORREGEDORIA DE OLHO (-R$ 60)' };
  }

  // --- VENDEDOR AMBULANTE ("SEU ZÉ DA MUAMBA" — 15 x 12 x 10 x 8 = 14.400 ITENS ÚNICOS!) ---
  const PEDDLER_BASES = [
    { icon: '🧿', name: 'Amuleto' }, { icon: '🍾', name: 'Garrafa' }, { icon: '🗿', name: 'Estatueta' },
    { icon: '🖋️', name: 'Caneta-Carimbo' }, { icon: '🕶️', name: 'Óculos' }, { icon: '☕', name: 'Caneca' },
    { icon: '⏱️', name: 'Relógio' }, { icon: '🪴', name: 'Vaso' }, { icon: '🔑', name: 'Chaveiro' },
    { icon: '🏮', name: 'Lampião' }, { icon: '🎩', name: 'Mini-Cartola' }, { icon: '🫙', name: 'Pote' },
    { icon: '🏅', name: 'Medalha' }, { icon: '🗽', name: 'Busto' }, { icon: '🌵', name: 'Cacto' }
  ];
  const PEDDLER_ADJS = [
    'Amaldiçoado(a)', 'Contrabandeado(a)', 'Radioativo(a)', 'do Ministro Bêbado',
    'de Ouro Falso', 'do Paraguai de Burocrátia', 'do Subsolo', 'de Plástico Tóxico',
    'Benzido(a) pela Seita', 'Roubado(a) do Museu', 'do Ex-Oficial', 'de Duplo Sentido'
  ];
  const PEDDLER_ORIGINS = [
    'da Feira do Rolo', 'do Beco 09', 'do Lixão Oficial', 'do Porto', 'da Alfândega',
    'da Sogra do Prefeito', 'do Porão do Cartório', 'de 1969', 'da Esquina Quente', 'do Mercado Clandestino'
  ];
  const PEDDLER_EFFECTS = [
    { kind: 'salary_boost', tag: '⭐ MELHORIA', desc: '+R$ 2 permanentes por cidadão correto!', costMin: 75, costMax: 130 },
    { kind: 'duel_boost', tag: '🔫 COMBATE', desc: '+0,4s permanentes de reação nos duelos!', costMin: 70, costMax: 120 },
    { kind: 'heat_shield', tag: '🧼 SIGILO', desc: '-20% Calor Policial agora + +8% 🏛️ GOV!', costMin: 50, costMax: 90 },
    { kind: 'cursed_profit', tag: '☠️ DEBUFF / LUCRO', desc: 'Ganha +R$ 110 na hora, MAS -14% 🧠 Sanidade e +12% Calor!', costMin: 25, costMax: 45 },
    { kind: 'cursed_heal', tag: '🎲 DUVIDOSO', desc: '70% chance +30% ❤️ Saúde · 30% chance vencido (-12% ❤️)!', costMin: 30, costMax: 55 },
    { kind: 'ammo_gas_pack', tag: '📦 SUPRIMENTOS', desc: '+4 Balas, +1 Gás e +1 Calmante Tarja Preta!', costMin: 60, costMax: 100 },
    { kind: 'family_decor', tag: '🪴 DECORAÇÃO', desc: 'Decora sua mesa do guichê + +15% Conforto na família!', costMin: 45, costMax: 85 },
    { kind: 'chaos_relic', tag: '🖼️ RELÍQUIA', desc: 'Vai pro Museu + reduz -14% Caos da cidade!', costMin: 55, costMax: 95 }
  ];

  function generatePeddlerCatalog(day, week) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const items = [];
    for (let i = 0; i < 3; i++) {
      const base = pick(PEDDLER_BASES);
      const adj = pick(PEDDLER_ADJS);
      const orig = pick(PEDDLER_ORIGINS);
      const eff = pick(PEDDLER_EFFECTS);
      const scale = 1 + Math.min(1.5, (week - 1) * 0.04);
      const cost = Math.round((eff.costMin + Math.floor(Math.random() * (eff.costMax - eff.costMin + 1))) * scale);
      items.push({
        uid: `ped_${day}_${i}_${Math.random().toString(36).slice(2, 6)}`,
        icon: base.icon,
        name: `${base.name} ${adj} ${orig}`,
        kind: eff.kind,
        tag: eff.tag,
        desc: eff.desc,
        cost,
        bought: false
      });
    }
    return {
      day,
      greeting: pick([
        'Shhh! Seu Zé da Muamba chegou na porta do prédio com o casaco cheio de raridades!',
        'Psiu, oficial! Olha o que caiu do caminhão do Ministério hoje — só 3 peças únicas!',
        'Ei, carimbador! Trouxe relíquias, decorações e bugigangas duvidosas direto do Beco 09!'
      ]),
      items
    };
  }

  // --- NOVO PACOTE DE 30 SISTEMAS (VEÍCULOS, CURSOS, DIETA, EVENTO GLOBAL DE FIM DE SEMANA, PATENTES) ---
  const VEHICLE_TIERS = [
    { level: 0, icon: '🚶', name: 'A Pé (Ônibus Lotado)', cost: 0, sanityBonus: 0, antiAmbush: false },
    { level: 1, icon: '🚲', name: 'Bicicleta Enferrujada', cost: 90, sanityBonus: 4, antiAmbush: false },
    { level: 2, icon: '🚗', name: 'Fusca 1974 da Repartição', cost: 240, sanityBonus: 8, antiAmbush: false },
    { level: 3, icon: '🚙', name: 'Blindado Ministerial', cost: 520, sanityBonus: 12, antiAmbush: true }
  ];

  const NIGHT_COURSES = [
    { id: 'speed_read', icon: '📖', name: 'Leitura Dinâmica', cost: 140, desc: 'Relógio do turno 10% mais lento permanentemente!' },
    { id: 'bureau_law', icon: '⚖️', name: 'Direito Burocrático', cost: 160, desc: '+15% chance de vencer Recursos Judiciais de multas!' }
  ];

  const DIET_TIERS = {
    miojo: { id: 'miojo', label: '🍜 Miojo (0,6× custo / -5% ❤️)', mult: 0.6, hpDelta: -5, sanDelta: 0, famDelta: -4 },
    pf: { id: 'pf', label: '🍛 PF Padrão (1× custo)', mult: 1.0, hpDelta: 0, sanDelta: 0, famDelta: 0 },
    banquete: { id: 'banquete', label: '🥩 Banquete (1,6× custo / +10% 🧠 & Família)', mult: 1.6, hpDelta: 6, sanDelta: 10, famDelta: 10 }
  };

  function getWeekendGlobalModifier() {
    const dow = new Date().getDay(); // 0=Dom, 5=Sex, 6=Sab
    if (dow === 5 || dow === 6 || dow === 0) {
      return dow === 6
        ? { active: true, id: 'weekend_spy_hunt', title: '🌍 EVENTO GLOBAL DE FIM DE SEMANA: CAÇA AOS ESPIÕES (+40% prêmios da Guarda/abates!)', arrestMult: 1.4, salaryMult: 1 }
        : { active: true, id: 'weekend_bonus_pay', title: '🌍 EVENTO GLOBAL DE FIM DE SEMANA: MUTIRÃO NACIONAL (+30% salário em todos os guichês!)', arrestMult: 1, salaryMult: 1.3 };
    }
    return { active: false, id: 'weekday', title: '', arrestMult: 1, salaryMult: 1 };
  }

  function computePlayerTitle(st) {
    if ((st.totalKills || 0) >= 8) return '🩸 O CARNICEIRO';
    if ((st.totalBribesAccepted || 0) >= 8) return '💰 O CORRUPTO';
    if ((st.bmHeat || 0) >= 50) return '🕶️ BARÃO DO SUBMUNDO';
    if ((st.govRep || 50) >= 80) return '😇 SANTO BUROCRÁTICO';
    return '📋 OFICIAL DE CARREIRA';
  }

  // --- NEGÓCIOS DE FACHADA (RENDA PASSIVA DIÁRIA & LAVAGEM) + BICOS NOTURNOS ---
  const BUSINESS_CATALOG = [
    { id: 'bakery', icon: '🥖', name: 'Padaria de Fachada', cost: 180, dailyIncome: 22, heatDelta: -5, desc: '+R$ 22/dia e lava -5% Calor Policial toda manhã!' },
    { id: 'printshop', icon: '🖨️', name: 'Gráfica Clandestina', cost: 280, dailyIncome: 40, heatDelta: 4, inkBonus: 2, desc: '+R$ 40/dia + +2 Tinta grátis/manhã (+4% Calor)!' },
    { id: 'kitnet', icon: '🏢', name: 'Quitinete de Aluguel', cost: 380, dailyIncome: 55, heatDelta: 0, desc: '+R$ 55/dia de aluguel garantido!' },
    { id: 'bingo', icon: '🎰', name: 'Casa de Bingo do Subsolo', cost: 560, dailyIncome: 90, heatDelta: 8, desc: '+R$ 90/dia em dinheiro vivo (+8% Calor/dia)!' }
  ];

  const NIGHT_GIGS = [
    { id: 'ghost_broker', icon: '🗂️', name: 'Despachante Fantasma', pay: 45, sanDelta: -10, hpDelta: 0, heatDelta: 4, desc: '+R$ 45 / -10% 🧠 Sanidade / +4% Calor' },
    { id: 'sell_blood', icon: '🩸', name: 'Doar Sangue no Postinho', pay: 35, sanDelta: 0, hpDelta: -12, heatDelta: 0, desc: '+R$ 35 / -12% ❤️ Saúde' },
    { id: 'fake_minutes', icon: '📝', name: 'Falsificar Ata do Síndico', pay: 40, sanDelta: -4, hpDelta: 0, heatDelta: 6, desc: '+R$ 40 / +6% Calor Policial' },
    { id: 'type_minister', icon: '⌨️', name: 'Digitar Processos do Ministro', pay: 55, sanDelta: -14, hpDelta: 0, heatDelta: 0, desc: '+R$ 55 / -14% 🧠 Sanidade' }
  ];

  window.AdvancedSystems = {
    SAFE_BOMB_WIRES,
    EMBARGO_POOL,
    SECRET_KEYWORDS,
    CURRENCY_RATES,
    FACTION_MISSIONS,
    NATIONAL_DECREES,
    LOCAL_SLANG_VALID,
    LOCAL_SLANG_SPY,
    VEHICLE_TIERS,
    NIGHT_COURSES,
    DIET_TIERS,
    BUSINESS_CATALOG,
    NIGHT_GIGS,
    getWeeklyAdvancedConfig,
    computeWeeklyGrade,
    generatePeddlerCatalog,
    getWeekendGlobalModifier,
    computePlayerTitle
  };
})();
