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

  // --- 14 EVENTOS MUNDIAIS DINÂMICOS (DURAÇÕES VARIADAS, MANCHETES URGENTES & MUDANÇAS NOS CIDADÃOS!) ---
  const WORLD_EVENTS_CATALOG = [
    {
      id: 'neighbor_war', icon: '⚔️', name: 'GUERRA ENTRE PAÍSES VIZINHOS', minDays: 3, maxDays: 5,
      headline: '🚨 PLANTÃO MUNDIAL URGENTE: GUERRA ESTOURA ENTRE PAÍSES VIZINHOS — ONDA DE REFUGIADOS NA FRONTEIRA!',
      subhead: 'Bombardeios nas fronteiras vizinhas multiplicaram refugiados desesperados e passaportes estrangeiros suspeitos no Guichê 04!',
      effectText: '+Refugiados na fila · +Estrangeiros · +10% Caos/dia',
      mods: { refugeeBoost: true, chaosPerDay: 8 }
    },
    {
      id: 'total_war', icon: '🔥', name: 'GUERRA TOTAL: BUROCRÁTIA vs. VIZINHOS', minDays: 3, maxDays: 6,
      headline: '🚨 EMERGÊNCIA NACIONAL: BUROCRÁTIA DECLARA GUERRA AOS VIZINHOS — LEI MARCIAL NA FRONTEIRA!',
      subhead: 'Soldados inimigos, sabotadores e armados invadem a fila! Prisões e abates pagam +35% de prêmio de guerra!',
      effectText: '+Armados/Espiões · +35% Prêmio em prisões/abates · +Risco de duelo',
      mods: { armedBoost: true, arrestMult: 1.35, chaosPerDay: 10 }
    },
    {
      id: 'stamp_pandemic', icon: '🦠', name: 'PANDEMIA DA "GRIPE DO CARIMBO"', minDays: 3, maxDays: 5,
      headline: '🚨 ALERTA GLOBAL DA OMS: PANDEMIA DA "GRIPE DO CARIMBO" MUTA CIDADÃOS NA FRONTEIRA!',
      subhead: 'Infectados chegam pálidos, suando, com febre >38,5°C e tossindo no vidro! Documentos contaminados exigem álcool!',
      effectText: 'Cidadãos visualmente doentes/febris · Docs contaminados · Rejeitar infectados!',
      mods: { pandemicMode: true, fineMult: 1.2 }
    },
    {
      id: 'nuclear_fallout', icon: '☣️', name: 'VAZAMENTO NUCLEAR NA FRONTEIRA', minDays: 2, maxDays: 4,
      headline: '🚨 PLANTÃO NUCLEAR: USINA VIZINHA VAZA RADIAÇÃO — CIDADÃOS E MALAS CONTAMINADOS!',
      subhead: 'Viajantes chegam com sintomas estranhos e bagagens brilhando no escuro! Use Raio-X e Geiger sem dó!',
      effectText: 'Cidadãos mutados/contaminados · +Contrabando tóxico/radioativo',
      mods: { falloutMode: true, chaosPerDay: 6 }
    },
    {
      id: 'global_crash', icon: '📉', name: 'QUEBRA GLOBAL DAS BOLSAS', minDays: 2, maxDays: 4,
      headline: '🚨 PÂNICO ECONÔMICO MUNDIAL: BOLSAS DESABAM E CIDADÃOS OFERECEM SUBORNOS DESESPERADOS!',
      subhead: 'Aluguel e comida sobem +25% durante a crise, mas a fila está cheia de gente tentando comprar passagem!',
      effectText: '+25% Custo de vida · 2× mais subornos na fila',
      mods: { costMult: 1.25, bribeBoost: true }
    },
    {
      id: 'spy_crisis', icon: '🕵️', name: 'CRISE DE ESPIONAGEM INTERNACIONAL', minDays: 3, maxDays: 5,
      headline: '🚨 CONTRA-ESPIONAGEM EM ALERTA MÁXIMO: REDE DE ESPIÕES INFILTRA O GUICHÊ 04!',
      subhead: 'Aumento extremo de agentes usando sotaque falso, jammers, 2º passaporte e mentiras no interrogatório!',
      effectText: '+Espiões, Jammers e Mentiras · +20% Salário de periculosidade',
      mods: { spyBoost: true, salaryMult: 1.2 }
    },
    {
      id: 'climate_catastrophe', icon: '🌪️', name: 'CATÁSTROFE CLIMÁTICA GLOBAL', minDays: 2, maxDays: 4,
      headline: '🚨 TEMPESTADE SOLAR & NEVASCA HISTÓRICA ATINGEM BUROCRÁTIA!',
      subhead: 'Frio/calor extremo, apagões repentinos e equipamentos descalibrando com o dobro de frequência!',
      effectText: 'Clima extremo · Mais apagões · -5% Sanidade/dia sem climatizar',
      mods: { stormMode: true, sanityDrain: 5 }
    },
    {
      id: 'naval_blockade', icon: '🏴‍☠️', name: 'BLOQUEIO NAVAL & CONTRABANDO', minDays: 3, maxDays: 5,
      headline: '🚨 BLOQUEIO NAVAL PARALISA PORTOS — MERCADO NEGRO DISPARA +60%!',
      subhead: 'Contrabandistas desesperados tentam atravessar tudo nas malas! Lucro altíssimo no Mercado Negro e Leilão!',
      effectText: '+60% Preço no Mercado Negro · 2× mais contrabando nas malas',
      mods: { contrabandBoost: true, bmPriceMult: 1.6 }
    },
    {
      id: 'diplomatic_summit', icon: '🏛️', name: 'CÚPULA DIPLOMÁTICA INTERNACIONAL', minDays: 2, maxDays: 3,
      headline: '🚨 CÚPULA MUNDIAL EM BUROCRÁTIA: ENXURRADA DE EMBAIXADORES E VIPS INTOCÁVEIS!',
      subhead: 'O mundo inteiro está olhando! Salário +35% por atendimento perfeito, mas qualquer erro custa 1,5× multa!',
      effectText: '+35% Salário · 1,5× Multas · Mais Embaixadores e VIPs',
      mods: { vipBoost: true, salaryMult: 1.35, fineMult: 1.5 }
    },
    {
      id: 'border_spring', icon: '✊', name: 'PRIMAVERA DAS FRONTEIRAS (REVOLTA)', minDays: 3, maxDays: 5,
      headline: '🚨 REVOLUÇÃO REGIONAL: MANIFESTANTES E REBELDES TOMAM AS RUAS DE BUROCRÁTIA!',
      subhead: 'Ovos no vidro, agentes rebeldes infiltrados e protestos o dia inteiro — escolha de que lado você está!',
      effectText: '2× mais Rebeldes · +Protestos no vidro · +10% Caos/dia',
      mods: { rebelBoost: true, chaosPerDay: 10 }
    },
    {
      id: 'insomnia_wave', icon: '💊', name: 'SURTO DE INSÔNIA & ALUCINAÇÃO', minDays: 2, maxDays: 4,
      headline: '🚨 MISTÉRIO NA ÁGUA MUNICIPAL: POPULAÇÃO SOFRE ALUCINAÇÕES E INSÔNIA COLETIVA!',
      subhead: 'Cidadãos chegam grogues, mentindo sem perceber no polígrafo e falando absurdos — sua sanidade está em risco!',
      effectText: 'Cidadãos alucinados · +Mentiras no polígrafo · -6% Sanidade/dia',
      mods: { hallucinationMode: true, sanityDrain: 6 }
    },
    {
      id: 'gold_rush', icon: '💰', name: 'CORRIDA DO OURO CLANDESTINO', minDays: 2, maxDays: 4,
      headline: '🚨 FEBRE DO OURO NA FRONTEIRA: GARIMPEIROS ESCONDEM BARRAS DE OURO NAS MALAS!',
      subhead: 'Bônus +40% na Esteira de Malas e chance dobrada de achar Chaves de Cofre nos criminosos presos!',
      effectText: '+40% Bônus em Malas · 2× Chaves de Cofre',
      mods: { goldRushMode: true, salaryMult: 1.15 }
    },
    {
      id: 'satellite_blackout', icon: '📡', name: 'APAGÃO GLOBAL DE SATÉLITES', minDays: 2, maxDays: 3,
      headline: '🚨 SATÉLITES FORA DO AR: TELEFONES FALHAM E GOLPISTAS CLONAM PASSAPORTES!',
      subhead: 'Sem verificação por satélite, aumentam drasticamente voos falsos e RGs clonados na fila!',
      effectText: '+Voos falsos e RGs clonados · +20% Salário de emergência',
      mods: { cloneBoost: true, salaryMult: 1.2 }
    },
    {
      id: 'cult_eclipse', icon: '⛪', name: 'ECLIPSE & FRENESI DA SEITA', minDays: 3, maxDays: 4,
      headline: '🚨 ECLIPSE DE SANGUE: SEITA DO GRANDE PROTOCOLO MARCHA SOBRE O CARTÓRIO!',
      subhead: 'Fiéis fanáticos invadem a fila oferecendo dinheiro e bênçãos em troca de carimbos sem verificação!',
      effectText: '2× mais seguidores da Seita · Oferendas maiores',
      mods: { cultBoost: true }
    }
  ];

  function rollWorldEvent(day, prevEventId = null) {
    const pool = WORLD_EVENTS_CATALOG.filter(e => e.id !== prevEventId);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const duration = picked.minDays + Math.floor(Math.random() * (picked.maxDays - picked.minDays + 1));
    return {
      ...picked,
      startDay: day,
      totalDays: duration,
      daysLeft: duration,
      justStarted: true
    };
  }

  // 🎉 19. FERIADOS BUROCRÁTICOS ABSURDOS
  const HOLIDAYS_CATALOG = [
    { id: 'carimbo_day', icon: '🎉', name: 'Dia Nacional do Carimbo', desc: 'Tinta infinita no expediente + R$ 20 de gratificação!', mods: { freeInk: true, bonusPay: 20 } },
    { id: 'queue_day', icon: '⏳', name: 'Dia da Fila Interminável', desc: '+2 cidadãos na fila, mas +25% de salário por atendimento!', mods: { extraQueue: 2, salaryMult: 1.25 } },
    { id: 'paper_saint', icon: '📄', name: 'Festa de São Protocolo', desc: '+12% Sanidade ao iniciar o turno e 0% chance de blackout!', mods: { sanityBonus: 12 } },
    { id: 'tax_carnival', icon: '💸', name: 'Carnaval da Sonegação', desc: 'Cidadãos oferecem 1,5× mais propina, mas a Corregedoria está alerta!', mods: { bribeMult: 1.5 } },
    { id: 'bureaucracy_anniv', icon: '🏛️', name: 'Aniversário de Burocrátia', desc: 'Salário +30% e 1 café extra na caneca da mesa!', mods: { salaryMult: 1.3, extraCoffee: 1 } }
  ];

  function getHolidayForDay(day) {
    if (day < 4 || day % 6 !== 0) return null;
    const idx = Math.floor(day / 6) % HOLIDAYS_CATALOG.length;
    return HOLIDAYS_CATALOG[idx];
  }

  // 🐕 20. AVENTURAS DO CÃO DE GUARDA
  function rollDogAdventure(dogLevel) {
    if (!dogLevel || dogLevel <= 0 || Math.random() > 0.35) return null;
    const pool = [
      { icon: '🐕', text: 'Seu cão de guarda achou uma carteira perdida no beco!', money: 15 + dogLevel * 8, sanity: 5, ammo: 0 },
      { icon: '🦴', text: 'Seu cão desenterrou um pacote de munição escondido atrás do cartório!', money: 0, sanity: 4, ammo: 2 },
      { icon: '🐾', text: 'Seu cão expulsou um ladrão tentando pular o muro de casa! Família aliviada.', money: 0, sanity: 10, ammo: 0 },
      { icon: '👞', text: 'Seu cão mordeu a perna de um fiscal da Receita e trouxe o sapato dele com R$ 30 dentro!', money: 30, sanity: 6, ammo: 0 },
      { icon: '🌭', text: 'Seu cão roubou a salsicha do vizinho e você teve que pagar R$ 10 pelo prejuízo (mas valeu a risada).', money: -10, sanity: 8, ammo: 0 }
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // 🏢 21. REUNIÃO DE CONDOMÍNIO MENSAL (a cada 10 dias)
  const CONDO_VOTES = [
    {
      title: '🏢 ASSEMBLEIA DE CONDOMÍNIO — Reforma da Fachada',
      desc: 'O síndico quer pintar o prédio de "Cinza Repartição" e cobrar taxa extra no aluguel.',
      options: [
        { label: '✅ Aprovar Reforma (+R$ 6/dia aluguel, +10% Sanidade)', feeDelta: 6, sanity: 10, heat: -5 },
        { label: '❌ Barrar & Brigar no Grupo (R$ 0 extra, -5% Sanidade)', feeDelta: 0, sanity: -5, heat: 3 },
        { label: '💰 Subornar o Síndico (-R$ 25, aluguel -R$ 5/dia)', feeDelta: -5, money: -25, sanity: 4, heat: 5 }
      ]
    },
    {
      title: '🏢 ASSEMBLEIA DE CONDOMÍNIO — Câmera no Corredor',
      desc: 'Os vizinhos querem instalar câmeras no prédio por causa dos "seus visitantes suspeitos".',
      options: [
        { label: '📹 Aprovar Câmeras (-15% Calor, +R$ 5/dia aluguel)', feeDelta: 5, sanity: 5, heat: -15 },
        { label: '🔌 Sabotar a Votação (Sem câmeras, +5% Calor)', feeDelta: 0, sanity: 2, heat: 5 }
      ]
    },
    {
      title: '🏢 ASSEMBLEIA DE CONDOMÍNIO — Proibir Cachorros e Rádio Alto',
      desc: 'A dona do 302 reclamou do seu cachorro e do rádio pirata de madrugada.',
      options: [
        { label: '🤫 Prometer Silêncio (-R$ 15 multa, paz na vizinhança)', feeDelta: 0, money: -15, sanity: 6, heat: -5 },
        { label: '📢 Aumentar o Volume (+12% Sanidade, +R$ 4/dia taxa)', feeDelta: 4, sanity: 12, heat: 6 }
      ]
    }
  ];

  // 📺 22. TV ESTATAL INTERATIVA NO LOBBY
  const STATE_TV_PROGRAMS = [
    { title: '📺 JORNAL DO GRANDE CARIMBO', text: '“A inflação caiu 400%! Quem disser que o pão subiu será carimbado como traidor!”', effects: { sanity: 4, gov: 3 } },
    { title: '📺 NOVELA: A FILA DO DESTINO', text: 'Capítulo 892: Clotilde descobre que seu verdadeiro pai era o Fiscal do Guichê 03!', effects: { sanity: 7, gov: 0 } },
    { title: '📺 PLANTÃO DA FRONTEIRA', text: '“Atenção oficiais: se virem alguém com bigode suspeito, carimbem PRIMEIRO e perguntem depois!”', effects: { sanity: 3, gov: 2 } },
    { title: '📺 RECEITAS DA CRISE', text: 'Hoje no programa culinário: como fazer um banquete com 2 batatas murchas e papel carbono!', effects: { sanity: 6, gov: 1 } }
  ];

  // 🎲 25. APOSTAS VOLUNTÁRIAS DE TURNO NO BRIEFING
  const SHIFT_BETS = [
    { id: 'zero_errors', label: '🎯 Zero Erros Hoje', reward: 80, penalty: 25, desc: 'Termine o turno sem nenhuma advertência (+R$ 80 ou perde R$ 25).' },
    { id: 'no_xray', label: '☢️ Sem Usar Raio-X', reward: 65, penalty: 20, desc: 'Sobreviva ao expediente sem ligar o Raio-X (+R$ 65 ou perde R$ 20).' },
    { id: 'fast_quota', label: '⚡ Atender 8+ Cidadãos', reward: 55, penalty: 15, desc: 'Processe pelo menos 8 cidadãos hoje (+R$ 55 ou perde R$ 15).' }
  ];

  // 👑 27. TRAÇOS HERDADOS NA DINASTIA FAMILIAR
  const HEIR_TRAITS = [
    { id: 'steady_hand', icon: '🔫', name: 'Mão Firme', desc: '+1.5s extra nos duelos armados de toda a carreira.' },
    { id: 'silver_tongue', icon: '🗣️', name: 'Lábia de Ouro', desc: '+30% em todas as propinas e vendas no Mercado Negro.' },
    { id: 'iron_nerves', icon: '🧠', name: 'Nervos de Aço', desc: 'Perde 35% menos Sanidade em traumas e multas.' },
    { id: 'bureaucratic_blood', icon: '📜', name: 'Sangue Burocrático', desc: '+20% de salário permanente em todo expediente.' }
  ];

  // 🔐 18. CÓDIGO SEMANAL DO COFRE DE EMERGÊNCIA NA PAREDE
  function getSafeCodeForWeek(week) {
    const a = ((week * 7 + 3) % 9) + 1;
    const b = ((week * 13 + 5) % 9) + 1;
    const c = ((week * 19 + 2) % 9) + 1;
    const d = ((week * 29 + 4) % 9) + 1;
    return `${a}${b}${c}${d}`;
  }

  // === 40 NOVOS SISTEMAS EXTREMO & PROFUNDIDADE (SEMANAS AVANÇADAS) ===
  // 5. Dicionário de Burocratês Arcaico / Idioma Estrangeiro
  const ARCHAIC_GLOSSARY = [
    { foreign: 'KRAMB-OK', valid: true, meaning: 'Visto Diplomático Aprovado' },
    { foreign: 'VEX-BAN', valid: false, meaning: 'PROIBIDO: Deportação Imediata' },
    { foreign: 'ZOL-TAX', valid: true, meaning: 'Isento de Taxa Alfandegária' },
    { foreign: 'NUL-CRIM', valid: false, meaning: 'PROIBIDO: Foragido Internacional' },
    { foreign: 'PRAV-CIV', valid: true, meaning: 'Trânsito Civil Regular' },
    { foreign: 'KONT-X', valid: false, meaning: 'PROIBIDO: Contrabandista Fichado' }
  ];

  // 6. Tabela de Código Morse Militar (por dia)
  const MORSE_TABLE = [
    { code: '.- / -...', text: 'AB-84' },
    { code: '-.-. / -..', text: 'CD-91' },
    { code: '. / ..-.', text: 'EF-42' },
    { code: '--. / ....', text: 'GH-77' },
    { code: '.. / .---', text: 'IJ-19' }
  ];
  function getDailyMorseAuth(day) {
    return MORSE_TABLE[day % MORSE_TABLE.length];
  }

  // 12. Palavra-Gatilho de Espião Adormecido (publicada no Jornal / Manual)
  const TRIGGER_WORDS_POOL = ['BORBOLETA DE CHUMBO', 'CARIMBO AZUL', 'SOPA FRIA', 'RELÓGIO PARADO', 'PATO DE FERRO', 'CHUVA SECA'];
  function getDailyTriggerWord(day) {
    return TRIGGER_WORDS_POOL[day % TRIGGER_WORDS_POOL.length];
  }

  // 21. Conselho de Família (Decisões de Vida)
  const FAMILY_COUNCIL_EVENTS = [
    {
      id: 'uni', title: '🎓 Faculdade Particular pro Filho', cost: 180,
      desc: 'Custa R$ 180 uma vez, mas garante +15% Conforto permanente e +R$ 12/dia quando formar!',
      rewardPerDay: 12, comfort: 15
    },
    {
      id: 'surgery', title: '🏥 Cirurgia de Ponta pra Mãe', cost: 220,
      desc: 'Custa R$ 220, mas cura permanentemente a saúde familiar (+25% Conforto, +15% Sanidade)!',
      rewardPerDay: 0, comfort: 25
    },
    {
      id: 'wedding', title: '💍 Casamento da Irmã com Juiz', cost: 260,
      desc: 'Custa R$ 260, mas reduz permanentemente 20% de todas as multas do Ministério!',
      rewardPerDay: 0, comfort: 18, fineDiscount: true
    }
  ];

  // 22. Rede de Informantes Própria
  const INFORMANT_NETWORK = [
    { id: 'port', icon: '⚓', name: 'Informante do Porto', upkeep: 18, desc: 'Avisa no início do turno se há Contrabando Vivo ou Anel de Falsificação hoje.' },
    { id: 'precinct', icon: '🚓', name: 'Informante da Delegacia', upkeep: 22, desc: 'Reduz -6% Calor Policial por dia e avisa antes de Auditoria Relâmpago.' },
    { id: 'press', icon: '📰', name: 'Informante da Imprensa', upkeep: 20, desc: 'Dá dica real de ação da Bolsa e pistas extras do Falso Ministro!' }
  ];

  // 26. Leilão de Imóveis Penhorados
  const FORECLOSURE_PROPERTIES = [
    { id: 'kitnet', icon: '🏚️', name: 'Kitnet Penhorada no Beco', cost: 240, dailyRent: 28, risk: '12% calote' },
    { id: 'loja_centro', icon: '🏪', name: 'Loja Comercial no Centro', cost: 520, dailyRent: 62, risk: '10% incêndio' },
    { id: 'galpao', icon: '🏭', name: 'Galpão da Fronteira', cost: 950, dailyRent: 118, risk: '8% batida' }
  ];

  // 29. Câmbio Negro / Cripto-Burocracia
  const FOREIGN_CURRENCIES = [
    { id: 'peso_norte', icon: '🪙', name: 'Peso de Burocrátia do Norte', base: 30 },
    { id: 'marco_cinza', icon: '💶', name: 'Marco Cinza da Fronteira', base: 65 },
    { id: 'buro_gold', icon: '🥇', name: 'Barra de Ouro Clandestino', base: 140 }
  ];

  // 30. Oficina de Modificação Ilegal da Cabine
  const ILLEGAL_BOOTH_MODS = [
    { id: 'false_counter', icon: '🗄️', name: 'Fundo Falso no Balcão', cost: 210, desc: 'Esconde propinas e ferramentas ilegais mesmo durante Auditoria Relâmpago!' },
    { id: 'oneway_mirror', icon: '🪞', name: 'Vidro Espelhado Unidirecional', cost: 260, desc: 'Cidadãos não veem você mexendo no Manual — bloqueia Troca-Troca na Fila!' },
    { id: 'desk_shock', icon: '⚡', name: 'Botão de Choque no Balcão', cost: 320, desc: 'Desbloqueia o botão ⚡ CHOQUE no guichê: atordoa criminosos/extorsionários na hora!' }
  ];

  // 32. Greves Gerais de Serviços Públicos
  const PUBLIC_STRIKES = [
    { id: 'water', icon: '🚰', name: 'GREVE DA ÁGUA', desc: 'Sem água na cidade: -5% Conforto da família e mais cidadãos com febre!' },
    { id: 'power', icon: '⚡', name: 'GREVE DA ENERGIA', desc: 'Racionamento severo: começa o turno com 65% de Energia!' },
    { id: 'trash', icon: '🗑️', name: 'GREVE DO LIXO', desc: 'Mau cheiro nas ruas: -8% Sanidade e fila 25% mais impaciente!' }
  ];

  // 33. Tribunal de Inquisição Burocrática (Defesas Jogáveis)
  const INQUISITION_DEFENSES = [
    { id: 'bribe_jury', label: '💰 Subornar Jurados (-R$ 120, 90% absolvição)', cost: 120, winChance: 0.9 },
    { id: 'museum_proof', label: '🖼️ Apresentar Provas do Museu (Grátis, +10% por relíquia)', cost: 0, winChance: 0.55 },
    { id: 'blame_intern', label: '🤖 Culpar o Guichê 03 / Estagiário (-10% GOV, 70% absolvição)', cost: 0, winChance: 0.7 }
  ];

  // 40. Relíquias Permanentes de Dinastia (Legado Imortal)
  const DYNASTY_RELICS = [
    { id: 'gold_stamp', icon: '🥇', name: 'Carimbo de Ouro da Família', desc: '+R$ 5 permanentes por cidadão correto.' },
    { id: 'silver_revolver', icon: '🔫', name: 'Revólver de Prata do Avô', desc: '+1s extra em todos os duelos armados.' },
    { id: 'annotated_manual', icon: '📓', name: 'Manual Anotado à Mão', desc: '-20% em todas as multas de advertência.' },
    { id: 'iron_badge', icon: '🛡️', name: 'Distintivo de Ferro (Geração)', desc: '+10% Saúde e Sanidade máxima ao iniciar dia.' }
  ];

  // 39. Reformas Globais da Cooperativa Online
  const COOP_REFORMS_CATALOG = [
    { id: 'tax_cut', icon: '💸', name: 'Corte de Impostos Global', desc: '-20% Aluguel e Comida para todos os guichês online!' },
    { id: 'double_arrest', icon: '🚨', name: 'Prêmio Dobrado de Prisão', desc: '2× Bônus ao chamar a Guarda contra criminosos!' },
    { id: 'free_ink', icon: '🖋️', name: 'Tinta & Papel Subsidiados', desc: '+10 Tinta e +10 Papel grátis no início de cada turno!' }
  ];

  // === 30 NOVOS CRUZAMENTOS DOCUMENTAIS (SEMANAS 12–41+) ===
  const EXTRA_CROSS_CHECKS = [
    { id: 'cpf_check_fraud', week: 12, tA: 'cpf_num', tB: 'rg_regnum', labelA: 'CPF Fiscal', labelB: 'Dígito RG', okA: '482.910.334-09', badA: '482.910.334-99', reason: 'CPF não bate com o dígito verificador do RG!' },
    { id: 'birth_vs_issue_fraud', week: 13, tA: 'birth_year', tB: 'rg_issue_year', labelA: 'Nascimento', labelB: 'Emissão RG', okA: '1958', badA: '1982', okB: '1979', reason: 'RG emitido ANTES da data de nascimento do cidadão!' },
    { id: 'cep_city_fraud', week: 14, tA: 'addr_cep', tB: 'form_city', labelA: 'CEP Endereço', labelB: 'Cidade', okA: '84000-010 (Oficial)', badA: '99999-666 (Outra Região)', reason: 'CEP informado não pertence à cidade declarada!' },
    { id: 'visa_purpose_fraud', week: 15, tA: 'visa_type', tB: 'form_purpose', labelA: 'Tipo de Visto', labelB: 'Motivo', okA: 'Visto Compatível', badA: 'Turismo (Proibido p/ Trabalho)', reason: 'Tipo de visto incompatível com o motivo da solicitação!' },
    { id: 'eye_color_fraud', week: 16, tA: 'doc_eye_color', tB: 'face', labelA: 'Olhos (RG)', labelB: 'Rosto', okA: 'Castanhos (Confere)', badA: 'Violeta Neon (Diverge)', reason: 'Cor dos olhos no RG não bate com o rosto no guichê!' },
    { id: 'hair_type_fraud', week: 17, tA: 'doc_hair_type', tB: 'face', labelA: 'Cabelo (RG)', labelB: 'Rosto', okA: 'Compatível', badA: 'Ruivo Longo (Cidadão Careca)', reason: 'Descrição capilar no RG contradiz o rosto no guichê!' },
    { id: 'scar_mark_fraud', week: 18, tA: 'doc_scar_mark', tB: 'face', labelA: 'Sinais/Cicatriz', labelB: 'Rosto', okA: 'Sem sinais', badA: 'Cicatriz em X na testa (Ausente)', reason: 'Cicatriz obrigatória registrada no RG não existe no rosto!' },
    { id: 'issuer_org_fraud', week: 19, tA: 'rg_issuer_org', tB: 'form_city', labelA: 'Órgão Emissor', labelB: 'Cidade', okA: 'SSP-Burocrátia', badA: 'SSP-Clandestina do Sul', reason: 'Órgão emissor do RG incompatível com a jurisdição!' },
    { id: 'minister_sig_fraud', week: 20, tA: 'dar_minister_sig', tB: 'manual_week_rules', labelA: 'Ass. Ministro', labelB: 'Norma', okA: 'Ministro Atual', badA: 'Ex-Ministro Deposto (Inválido)', reason: 'Guia assinada por ex-Ministro deposto!' },
    { id: 'bag_kg_ticket_fraud', week: 21, tA: 'bag_ticket_kg', tB: 'scale_weight', labelA: 'Etiqueta Mala', labelB: 'Balança', okA: '12 kg', badA: '4 kg (Mala pesa 34 kg!)', reason: 'Peso na etiqueta da mala diverge brutalmente da balança!' },
    { id: 'flight_board_fraud', week: 22, tA: 'flight_code_doc', tB: 'manual_week_rules', labelA: 'Voo Bilhete', labelB: 'Painel', okA: 'BUR-402 (Pousou)', badA: 'GHOST-999 (Inexistente)', reason: 'Número do voo não consta no painel de chegadas de hoje!' },
    { id: 'companions_mirror_fraud', week: 23, tA: 'declared_companions', tB: 'face', labelA: 'Acompanhantes', labelB: 'Fila', okA: 'Sozinho', badA: 'Sozinho (Há 2 cúmplices atrás!)', reason: 'Declarou viajar sozinho, mas há acompanhantes suspeitos!' },
    { id: 'stay_return_fraud', week: 24, tA: 'stay_days_doc', tB: 'return_ticket_date', labelA: 'Permanência', labelB: 'Volta', okA: '5 dias', badA: '3 dias', okB: 'Em 5 dias', badB: 'Daqui a 4 meses', reason: 'Prazo de permanência contradiz a data da passagem de volta!' },
    { id: 'nat_stamp_lang_fraud', week: 25, tA: 'passport_nat', tB: 'entry_stamp_lang', labelA: 'Nacionalidade', labelB: 'Carimbo', okA: 'Aliado', badA: 'Aliado', okB: 'Idioma Aliado', badB: 'Carimbo de País Inimigo', reason: 'Carimbo de entrada em idioma de país inimigo!' },
    { id: 'cnh_vehicle_fraud', week: 26, tA: 'cnh_category', tB: 'vehicle_plate_doc', labelA: 'Categoria CNH', labelB: 'Veículo', okA: 'Cat. D (Pesado)', badA: 'Cat. A (Moto)', okB: 'Caminhão na Cancela', reason: 'Categoria de CNH incompatível com o veículo na cancela!' },
    { id: 'vac_batch_fraud', week: 27, tA: 'vac_batch_num', tB: 'manual_week_rules', labelA: 'Lote Vacina', labelB: 'Norma', okA: 'VAC-884 (Aprovado)', badA: 'VAC-666 (RECOLHIDO!)', reason: 'Vacina de lote recolhido/adulterado (VAC-666)!' },
    { id: 'income_job_fraud', week: 28, tA: 'income_vs_job', tB: 'form_purpose', labelA: 'Renda/Prof.', labelB: 'Cargo', okA: 'R$ 1.800/mês (Coerente)', badA: 'R$ 95.000/mês (Pipoqueiro!)', reason: 'Renda absurda incompatível com a profissão (lavagem)!' },
    { id: 'mother_name_fraud', week: 29, tA: 'mother_name_rg', tB: 'mother_name_rec', labelA: 'Mãe (RG)', labelB: 'Mãe (Cert.)', okA: 'Dona Lúcia Silva', badA: 'Dona Lúcia Silva', okB: 'Dona Lúcia Silva', badB: 'Dona Gertrudes Rocha', reason: 'Nome da mãe no RG não bate com a Certidão!' },
    { id: 'allergy_bag_fraud', week: 30, tA: 'medical_allergy', tB: 'bag_ticket_kg', labelA: 'Alergia', labelB: 'Bagagem', okA: 'Nenhuma', badA: 'Alergia Fatal a Amendoim (Traz 5kg!)', reason: 'Alergia declarada contradiz conteúdo da própria mala!' },
    { id: 'tax_exempt_fraud', week: 31, tA: 'tax_exempt_seal', tB: 'manual_rule_tax', labelA: 'Selo Isenção', labelB: 'Portaria', okA: 'Taxa Regular', badA: 'ISENTO (Categoria Proibida!)', reason: 'Selo de isenção fiscal usado por categoria não isenta!' },
    { id: 'dar_time_fraud', week: 32, tA: 'dar_issue_time', tB: 'today_date', labelA: 'Hora da Guia', labelB: 'Hoje', okA: '08:12', badA: '23:59 (Futuro!)', reason: 'Horário de emissão da guia é no futuro!' },
    { id: 'barcode_proto_fraud', week: 33, tA: 'form_barcode', tB: 'form_protocol', labelA: 'Cód. Barras', labelB: 'Protocolo', okA: '║▌ 8409 (Confere)', badA: '║▌ 0000 (Divergente!)', reason: 'Código de barras do formulário não bate com o protocolo!' },
    { id: 'guarantor_debt_fraud', week: 34, tA: 'guarantor_sig', tB: 'manual_week_rules', labelA: 'Fiador', labelB: 'Lista Negra', okA: 'Fiador Regular', badA: 'Sr. Caloteiro (Lista Negra!)', reason: 'Fiador consta na lista negra de caloteiros do Estado!' },
    { id: 'fx_currency_fraud', week: 35, tA: 'tax_fx_currency', tB: 'manual_rule_tax', labelA: 'Moeda Taxa', labelB: 'Câmbio', okA: 'R$ Nacional', badA: 'Peso Desvalorizado (Insuficiente)', reason: 'Pagamento em moeda estrangeira abaixo do câmbio oficial!' },
    { id: 'postal_seal_fraud', week: 36, tA: 'postal_seal_year', tB: 'today_date', labelA: 'Selo Postal', labelB: 'Ano', okA: 'Selo 1984', badA: 'Selo 1979 (Fora de Circulação)', reason: 'Selo postal/fiscal fora de circulação!' },
    { id: 'education_job_fraud', week: 37, tA: 'education_lvl', tB: 'form_purpose', labelA: 'Escolaridade', labelB: 'Profissão', okA: 'Superior Completo', badA: 'Primário Incompleto (Cirurgião!)', reason: 'Escolaridade incompatível com profissão regulamentada!' },
    { id: 'union_badge_fraud', week: 38, tA: 'union_badge', tB: 'form_purpose', labelA: 'Sindicato', labelB: 'Empresa', okA: 'Sindicato Compatível', badA: 'Sind. Padeiros (Diz ser Nuclear!)', reason: 'Crachá sindical contradiz a empresa declarada!' },
    { id: 'insurance_policy_fraud', week: 39, tA: 'travel_insurance', tB: 'today_date', labelA: 'Seguro Viagem', labelB: 'Validade', okA: 'Apólice Ativa', badA: 'SEM APÓLICE (Zona de Risco!)', reason: 'Seguro viagem obrigatório ausente ou vencido!' },
    { id: 'paper_color_fraud', week: 40, tA: 'paper_watermark_color', tB: 'today_date', labelA: 'Papel Oficial', labelB: 'Dia', okA: 'Timbrado Oficial', badA: 'Xerox Comum (Proibido!)', reason: 'Formulário em papel xerocado em vez de timbrado oficial!' },
    { id: 'exit_before_entry_fraud', week: 41, tA: 'prev_exit_date', tB: 'prev_entry_date', labelA: 'Saída Anterior', labelB: 'Entrada', okA: '15/11/1984', badA: '02/10/1984', okB: '10/11/1984', reason: 'Data de saída do país anterior é ANTERIOR à entrada!' }
  ];

  // === 20 NOVOS EQUIPAMENTOS FÍSICOS NA BARRA DO GUICHÊ (SEMANAS 13–32+) ===
  const EXTRA_PHYSICAL_GADGETS = [
    { id: 'grams', btnId: 'btn-gad-grams', week: 13, label: '⚖️ GRAMAS', desc: 'Balança de Precisão: pesa envelopes/notas para pegar falsificações ou microchips.' },
    { id: 'magnet', btnId: 'btn-gad-magnet', week: 14, label: '🧲 ÍMÃ', desc: 'Ímã Industrial: detecta lâminas ocultas e grampos com escuta.' },
    { id: 'breath', btnId: 'btn-gad-breath', week: 15, label: '🍺 BAFÔMETRO', desc: 'Bafômetro no Vidro: detecta embriaguez/drogas em dias de Lei Seca.' },
    { id: 'infra', btnId: 'btn-gad-infra', week: 16, label: '🔴 INFRA', desc: 'Lanterna Infravermelha: revela sangue lavado e mensagens rebeldes invisíveis.' },
    { id: 'caliper', btnId: 'btn-gad-caliper', week: 17, label: '📏 ESPESSURA', desc: 'Paquímetro de Papel: mede espessura do RG para pegar páginas coladas.' },
    { id: 'tape', btnId: 'btn-gad-tape', week: 18, label: '📼 GRAVAR', desc: 'Gravador K7: grava ameaças/subornos como prova (-5% Calor Policial!).' },
    { id: 'barcode', btnId: 'btn-gad-barcode', week: 19, label: '║▌ SCANNER', desc: 'Scanner de Código de Barras: valida protocolo e passagem no banco central.' },
    { id: 'exhaust', btnId: 'btn-gad-exhaust', week: 20, label: '💨 EXAUSTOR', desc: 'Exaustor de Fumaça/Gás: limpa ar tóxico da cabine (+6% Saúde!).' },
    { id: 'polaroid', btnId: 'btn-gad-polaroid', week: 21, label: '📷 FOTO', desc: 'Câmera Polaroid: fotografa suspeito para checar procurados ou vender à imprensa (+R$ 15).' },
    { id: 'bell', btnId: 'btn-gad-bell', week: 22, label: '🔔 PRESSA', desc: 'Campainha de Pressão: acelera fila (+R$ 10 bônus produtividade, reduz paciência).' },
    { id: 'extinguisher', btnId: 'btn-gad-extinguisher', week: 23, label: '🧯 EXTINTOR', desc: 'Extintor de Incêndio: apaga fogo na mesa ou bomba incendiária instantaneamente.' },
    { id: 'shredder', btnId: 'btn-gad-shredder', week: 24, label: '✂️ TRITURAR', desc: 'Triturador de Papel: destrói provas de propina antes do Auditor (-8% Calor!).' },
    { id: 'jammer', btnId: 'btn-gad-jammer', week: 25, label: '📵 JAMMER', desc: 'Interferidor de Sinal: bloqueia transmissões de espiões e impede reforços.' },
    { id: 'oximeter', btnId: 'btn-gad-oximeter', week: 26, label: '🩺 PULSO', desc: 'Oxímetro de Balcão: mede tremedeira/pulso na entrega do documento.' },
    { id: 'microscope', btnId: 'btn-gad-microscope', week: 27, label: '🔬 MICRO', desc: 'Microscópio Portátil: inspeciona fibras e micro-perfurações do selo oficial.' },
    { id: 'handcuffs', btnId: 'btn-gad-handcuffs', week: 28, label: '⛓️ ALGEMAR', desc: 'Trava de Algemas na Grade: imobiliza extorsionário/criminoso antes do saque!' },
    { id: 'guard_radio', btnId: 'btn-gad-escort-radio', week: 29, label: '📻 RÁDIO', desc: 'Rádio da Guarda: chama escolta preventiva para evitar duelo armado.' },
    { id: 'spray', btnId: 'btn-gad-spray', week: 30, label: '🧽 LIMPAR', desc: 'Spray Limpa-Vidros: remove ovos, tomates e sangue do vidro (+3% Sanidade).' },
    { id: 'battery', btnId: 'btn-gad-battery', week: 31, label: '🔋 BATERIA', desc: 'Bateria Auxiliar (1×/dia): recarga instantânea de +45% Energia!' },
    { id: 'energy_coffee', btnId: 'btn-gad-energy-coffee', week: 32, label: '⚡ CAFÉ+', desc: 'Café Turbinado (1×/dia): 30s de Foco Burocrático (remove visão turva +10% 🧠)!' }
  ];

  // === PANFLETOS DE PROPAGANDA (10.000+ GOVERNO · 10.000+ RESISTÊNCIA/FACÇÕES) ===
  function caesarShift(str, shift = 3) {
    return str.replace(/[A-Z]/g, ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65));
  }

  function generatePropagandaPamphlet(side, day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const isGov = side === 'gov';

    // >18.000 combinações únicas para o GOVERNO (12 × 12 × 12 × 12 = 20.736+)
    const govHeaders = [
      'MINISTÉRIO DA VERDADE ABSOLUTA', 'DIRETORIA DO SORRISO OBRIGATÓRIO', 'SECRETARIA DO CARIMBO FELIZ',
      'COMITÊ DA FILA PATRIÓTICA', 'GABINETE DO IMPOSTO COM AMOR', 'DEPARTAMENTO DE OBEDIÊNCIA CIVIL',
      'INSTITUTO DA FILA SAUDÁVEL', 'CONSELHO DO SALÁRIO SIMBÓLICO', 'FUNDAÇÃO AMOR AO BUROCRATA',
      'CENTRAL DE ELOGIOS AO MINISTRO', 'AGÊNCIA DA FOME NUTRITIVA', 'TRIBUNAL DO BOM HUMOR ESTATAL'
    ];
    const govSlogans = [
      'SORRIA! RECLAMAR DO ALUGUEL AGORA DÁ 4 ANOS DE CARIMBO FORÇADO!',
      'COMER 1 VEZ POR DIA DEIXA O CIDADÃO MAIS LEVE E AERODINÂMICO!',
      'A FILA DE 9 HORAS É UM PRESENTE DO ESTADO PARA VOCÊ FAZER AMIZADES!',
      'PAGAR 85% DE IMPOSTO É A MAIOR PROVA DE AMOR À PÁTRIA!',
      'DENUNCIE SEU VIZINHO HOJE E GANHE 1 CLIP DE PAPEL USADO!',
      'SE A LUZ ACABOU, É PARA VOCÊ CONTEMPLAR A GRANDEZA DO MINISTRO NO ESCURO!',
      'NÃO EXISTE INFLAÇÃO: O PÃO É QUE ESTÁ MAIS VALORIZADO EMOCIONALMENTE!',
      'TRABALHAR 18 HORAS POR DIA PREVINE PENSAMENTOS PERIGOSOS!',
      'QUEM LÊ JORNAL CLANDESTINO PERDE AUTOMATICAMENTE O DIREITO A RESPIRAR!',
      'NOSSO PAÍS É TÃO RICO QUE ATÉ OS BURACOS DA RUA SÃO PISCINAS PÚBLICAS!',
      'CARIMBAR SEM PERGUNTAR É O CAMINHO MAIS CURTO PARA A FELICIDADE!',
      'SEU SALÁRIO NÃO ENCOLHEU — VOCÊ É QUE ESTÁ COMENDO DEMAIS!'
    ];
    const govBodies = [
      'Nota oficial: qualquer oficial flagrado bocejando terá o café substituído por água de bateria.',
      'Estudo científico do próprio Ministro prova que dormir 2 horas por noite aumenta a lealdade em 300%.',
      'Lembrete patriótico: as paredes do guichê têm ouvidos e dois deles são concursados.',
      'Promoção estatal: troque 3 rebeldes presos por um aperto de mão vigoroso do Chefe de Setor!',
      'Atenção: quem questionar a foto oficial do Ministro será redirecionado para a fila do porão.',
      'Pesquisa anônima (com RG obrigatório) mostrou que 114% dos cidadãos amam o governo atual.',
      'Aviso da Fazenda: respirar dentro da repartição poderá ser tributado a partir de segunda-feira.',
      'O Ministério informa que os boatos de crise são mentira — favor pagar a taxa de negação.',
      'Ordem do dia: se um cidadão chorar no vidro, cobre R$ 15 de taxa de umidade excessiva.',
      'Orgulho nacional: nossa fila já pode ser vista da órbita lunar (segundo nosso satélite de papelão).',
      'Comitê de Ética lembra: aceitar propina é crime — exceto se dividir 70% com o Ministério.',
      'Informamos que a água marrom da torneira agora contém ferro estatal 100% gratuito.'
    ];
    const govSecrets = [
      { plain: 'AUDITORIA AMANHA ESCONDA TUDO', rewardType: 'heat', val: -8, desc: 'Dica cifrada de um fiscal amigo (-8% Calor Policial)!' },
      { plain: 'SENHA DO BONUS DO MINISTERIO', rewardType: 'money', val: 25, desc: 'Código de gratificação oculto (+R$ 25)!' },
      { plain: 'ALVO REBELDE NA FILA HOJE', rewardType: 'gov', val: 6, desc: 'Alerta de contra-espionagem (+6% GOV)!' },
      { plain: 'ORCAMENTO SECRETO LIBERADO', rewardType: 'money', val: 35, desc: 'Verba secreta desviada pro seu caixa (+R$ 35)!' },
      { plain: 'PERIGO QUEM LER SERA VIGIADO', rewardType: 'sanity', val: -4, desc: 'Ameaça oculta da Corregedoria (-4% Sanidade)!' },
      { plain: 'CARIMBO PATRIOTICO PREMIADO', rewardType: 'sanity', val: 8, desc: 'Elogio secreto ao seu guichê (+8% Sanidade)!' },
      { plain: 'DENUNCIE O GUICHE TRES HOJE', rewardType: 'gov', val: 8, desc: 'Você ganhou pontos políticos (+8% GOV)!' },
      { plain: 'CORTA METADE DA MULTA HOJE', rewardType: 'money', val: 20, desc: 'Voucher burocrático secreto (+R$ 20)!' },
      { plain: 'NAO CONFIE NO SUPERVISOR HOJE', rewardType: 'clue', val: 1, desc: 'Pista secreta sobre o Falso Ministro (+1 Pista)!' },
      { plain: 'PROPINA LIBERADA SO HOJE', rewardType: 'heat', val: -6, desc: 'Salvo-conduto temporário (-6% Calor)!' }
    ];

    // >20.000 combinações únicas para a RESISTÊNCIA / FACÇÕES (12 × 12 × 12 × 10 = 17.280+)
    const resHeaders = [
      'FRENTE DO CARIMBO QUEBRADO', 'RESISTÊNCIA SUBTERRÂNEA DE BUROCRÁTIA', 'MOVIMENTO FILA LIVRE',
      'SINDICATO DOS SEM-PROTOCOLO', 'BRIGADA DA TINTA VERMELHA', 'CÉLULA ANÔNIMA DO BAIRRO SUL',
      'COLETIVO ANTI-MINISTRO', 'ORDEM DOS PAPÉIS RASGADOS', 'REBELDES DO PORÃO 09',
      'COALIZÃO DOS SONEGADORES UNIDOS', 'CLUBE SECRETO DO CARIMBO FALSO', 'GUERRILHA DO CAFÉ FRIO'
    ];
    const resSlogans = [
      'ACORDA, OFICIAL! O MINISTRO COME LAGOSTA ENQUANTO VOCÊ CONTA MOEDINHA!',
      'QUEIME O MANUAL! DEIXE OS NOSSOS PASSAREM E O SUBMUNDO TE COBRE DE OURO!',
      'O GOVERNO MENTE: O "MINISTRO" NA TV É UM ATOR PAGO COM SEU IMPOSTO!',
      'CHEGA DE CARIMBAR POBRE! SÓ QUEM MERECE INDEFERIDO É O PALÁCIO!',
      'SABOTE UM FISCAL HOJE E GANHE A ETERNA GRATIDÃO DA RESISTÊNCIA!',
      'A FILA É UMA PRISÃO DE CIMENTO — ABRA A CANCELA PARA A REVOLUÇÃO!',
      'SE VOCÊ NEGAR NOSSO AGENTE HOJE, SABEMOS ONDE FICA SEU CONDOMÍNIO!',
      'TROQUE O CARIMBO VERDE PELA LIBERDADE (E POR R$ 40 EM NOTAS USADAS)!',
      'O ROBÔ DO GUICHÊ 05 VAI ROUBAR SEU EMPREGO — JUNTE-SE A NÓS ANTES!',
      'TODA MULTA QUE VOCÊ APLICA VIRA CHARUTO NA BOCA DO CHEFE DE SETOR!',
      'NÃO SEJA CAPACHO DO REGIME! ESCONDA ESTE PANFLETO ANTES DO AUDITOR VER!',
      'QUANDO O REGIME CAIR, SÓ OS OFICIAIS AMIGOS VÃO MANTER A CABEÇA NO LUGAR!'
    ];
    const resBodies = [
      'Recado cifrado no rodapé: se guardar este papel na gaveta, decifre longe das câmeras.',
      'Aviso amigável (com desenho de bomba): estamos de olho em quem carimba nossos irmãos.',
      'Dossiê vazado: a "Taxa de Segurança" foi gasta na piscina aquecida do cachorro do Ministro.',
      'Proposta da célula: finja que não viu o selo torto e receba proteção contra extorsionários.',
      'Humor revolucionário: qual a diferença entre o Ministro e um carrapato? O carrapato solta quando morre.',
      'Atenção oficial: temos um espião dentro da sua própria delegacia. Guarde isso na gaveta!',
      'A resistência oferece plano odontológico clandestino para oficiais que colaborarem.',
      'Se o Auditor encontrar este panfleto na sua gaveta, diga que caiu do ventilador.',
      'Pista da madrugada: o estoque de munição do governo foi trocado por rolhas de cortiça.',
      'Mensagem do chefe rebelde: "Carimbe com o coração, não com o bolso do Ministério!"',
      'Ameaça elegante: se jogar este panfleto fora, vamos mandar 40 pombos pro vidro do seu guichê.',
      'Convite secreto: reunião da revolução às 03h atrás da padaria (trazer café e ódio ao Estado).'
    ];
    const resSecrets = [
      { plain: 'DOSSIE SECRETO DO FALSO MINISTRO', rewardType: 'clue', val: 1, desc: 'Pista explosiva do Falso Ministro (+1 Pista)!' },
      { plain: 'ENVELOPE ESCONDIDO NO LIXO', rewardType: 'money', val: 35, desc: 'Você achou um envelope da resistência (+R$ 35)!' },
      { plain: 'SENHA REBELDE DE PROTECAO', rewardType: 'rebel', val: 8, desc: 'Respeito ganho com a Resistência (+8% REB)!' },
      { plain: 'MAPA DOS TUNEL DE FUGA', rewardType: 'sanity', val: 10, desc: 'Rota de fuga secreta memorizada (+10% Sanidade)!' },
      { plain: 'SUBORNO DA CELULA SECRETA', rewardType: 'money', val: 45, desc: 'Pagamento clandestino decifrado (+R$ 45, +4% Calor)!' },
      { plain: 'AMEACA SABEMOS SEU ENDERECO', rewardType: 'sanity', val: -6, desc: 'Ameaça criptografada da facção (-6% Sanidade)!' },
      { plain: 'BOICOTE AO AUDITOR AMANHA', rewardType: 'heat', val: -10, desc: 'Resistência queimou sua ficha (-10% Calor)!' },
      { plain: 'CHAVE DO COFRE DO CARTEL', rewardType: 'key', val: 1, desc: 'Localização de +1 Chave de Cofre Criminal!' },
      { plain: 'BALAS ESCONDIDAS NO BANHEIRO', rewardType: 'ammo', val: 2, desc: 'Você recuperou +2 balas escondidas!' },
      { plain: 'DICA DE OURO NA BOLSA', rewardType: 'money', val: 30, desc: 'Vazamento financeiro da resistência (+R$ 30)!' }
    ];

    const header = isGov ? pick(govHeaders) : pick(resHeaders);
    const slogan = isGov ? pick(govSlogans) : pick(resSlogans);
    const body = isGov ? pick(govBodies) : pick(resBodies);
    const secret = isGov ? pick(govSecrets) : pick(resSecrets);
    const cipherShift = 2 + (day % 5);
    const encrypted = caesarShift(secret.plain, cipherShift);

    return {
      id: `pam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      artSeed: Math.floor(Math.random() * 9000000),
      side: isGov ? 'gov' : 'resistance',
      day,
      header,
      slogan,
      body,
      encrypted,
      cipherShift,
      secretPlain: secret.plain,
      secretDesc: secret.desc,
      rewardType: secret.rewardType,
      rewardVal: secret.val,
      decoded: false,
      claimed: false
    };
  }

  // === JORNAIS INDEPENDENTES / CLANDESTINOS (50.000+ NOTÍCIAS ÚNICAS NÃO CONTROLADAS PELO GOVERNO) ===
  function generateUndergroundNewspaper(day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const outlets = [
      { name: 'A GAZETA DO SUBSOLO', motto: '"A VERDADE QUE O MINISTÉRIO PROIBIU VOCÊ DE LER"' },
      { name: 'O CARIMBO CLANDESTINO', motto: '"IMPRESSO EM MIMEÓGRAFO NO PORÃO — QUEIME APÓS LER"' },
      { name: 'VOZ SEM CENSURA', motto: '"JORNALISMO INDEPENDENTE · PROIBIDO EM 14 BAIRROS"' },
      { name: 'FOLHA DA RESISTÊNCIA', motto: '"NENHUM MINISTRO APROVOU ESTA EDIÇÃO"' }
    ];
    // 15 × 15 × 15 × 15 = 50.625+ notícias únicas só na manchete principal + colunas!
    const subjects = [
      'Vazamento do Tesouro', 'Dossiê da Fronteira Norte', 'Gravação Secreta no Palácio',
      'Relatório da Cruz Vermelha', 'Ex-Guarda Arrependido', 'Carta de Jornalista Exilado',
      'Documentos Queimados no Porão', 'Interceptação de Rádio Militar', 'Escândalo da Vacina',
      'Investigação Independente', 'Denúncia Anônima do Porto', 'Auditoria Estrangeira',
      'Testemunho de Ex-Fiscal', 'Fuga em Massa na Prisão', 'Relatório Confidencial da ONU'
    ];
    const verbs = [
      'revela que o Ministro', 'prova que a cúpula do regime', 'confirma que a Receita Federal',
      'expõe como o Chefe de Setor', 'mostra que os bancos oficiais', 'entrega que o exército',
      'denuncia que o jornal estatal', 'escancara que o Conselho Supremo', 'desmascara como o prefeito',
      'detalha como os auditores', 'mostra que a fábrica de carimbos', 'prova que o Tribunal',
      'revela que a guarda de fronteira', 'comprova que o Ministério da Saúde', 'entrega que o sósia do Ministro'
    ];
    const scandals = [
      'desviou R$ 4 milhões para comprar 300 patos de porcelana suíça',
      'trocou o estoque de remédios da cidade por balinhas de hortelã vencidas',
      'vende passaportes originais no mercado negro por trás do cartório',
      'inventou a crise climática para cobrar taxa extra sobre guarda-chuvas',
      'mantém um cassino clandestino dentro da sala de arquivos mortos',
      'substituiu o Ministro original por um ator de novela desde o mês passado',
      'imprime dinheiro falso na própria gráfica do Banco Central de madrugada',
      'usa as multas dos oficiais para financiar um iate chamado "Austeridade"',
      'contratou robôs defeituosos que carimbam qualquer um que dê óleo lubrificante',
      'escondeu que 3 países vizinhos já cortaram relações diplomáticas hoje',
      'fabrica rebeldes falsos para justificar aumento de 40% nos impostos',
      'alugou metade da fronteira para contrabandistas de queijo radioativo',
      'censurou 19 notícias sobre epidemias para não atrapalhar o feriado',
      'paga o triplo ao Guichê 03 só porque o Jorginho é sobrinho do síndico',
      'planeja congelar poupanças de quem tiver mais de R$ 500 na conta'
    ];
    const impacts = [
      'enquanto a TV Estatal exibe novela reprisada para distrair o povo!',
      'e ameaça prender qualquer cidadão que comentar o assunto na fila!',
      '— fontes garantem que a revolta nos bairros pode explodir a qualquer hora!',
      'enquanto oficiais de guichê mal conseguem pagar o aluguel do mês!',
      'e o Diário do Carimbo chamou tudo de "teoria da conspiração de padeiros"!',
      '— leia rápido e passe adiante antes que a polícia apreenda os exemplares!',
      'enquanto o preço do pão sobe 18% na calada da noite!',
      'e juristas exilados classificam o caso como "o maior circo desde 1981"!',
      '— documentos originais estão circulando em panfletos cifrados nos guichês!',
      'enquanto o governo culpa "o excesso de café dos funcionários públicos"!',
      'e embaixadores estrangeiros já estão fazendo as malas às pressas!',
      '— o povo sussurra nos becos que o regime não dura mais duas semanas!',
      'enquanto a propaganda oficial insiste que "está tudo maravilhoso"!',
      'e testemunhas confirmam movimentação estranha de caminhões no porão!',
      '— guarde esta informação: ela pode salvar sua pele numa auditoria!'
    ];

    const foreignLeaks = [
      '🌍 NOTÍCIA DO EXTERIOR (CENSURADA): Países vizinhos zombam da nossa burocracia e criam imposto para turistas com "cara de cansado".',
      '🌍 RÁDIO ESTRANGEIRA: Satélites internacionais detectaram fumaça verde saindo do Ministério — governo diz que é "churrasco de confraternização".',
      '🌍 IMPRENSA LIVRE: O preço do Ouro Clandestino disparou lá fora após rumores de golpe em Burocrátia.',
      '🌍 VAZAMENTO DIPLOMÁTICO: Embaixadores receberam ordem secreta de nunca beber a água municipal de Burocrátia.',
      '🌍 BOLETIM EXTERNO: Organismos internacionais deram nota 0,4 em direitos humanos e nota 10 em criatividade para inventar multas.'
    ];
    const streetTips = [
      '💡 DICA CLANDESTINA: Se um cidadão falar a Palavra-Gatilho do Manual, é espião adormecido — indefira ou chame a Guarda!',
      '💡 DICA DO SUBSOLO: Guarde dinheiro excedente no Porão Secreto ou na Conta Offshore antes de qualquer bloqueio bancário!',
      '💡 DICA DA RUA: O Vendedor Ambulante às vezes carrega relíquias que pagam o próprio preço em 2 turnos.',
      '💡 DICA ANTI-AUDITOR: Panfletos da Resistência na sua gaveta dão multa se o Auditor entrar sem você ter o Fundo Falso no balcão!',
      '💡 DICA DE SOBREVIVÊNCIA: Juntar 3 pistas do Falso Ministro permite expor a farsa ou chantagear o palácio!'
    ];

    const outlet = pick(outlets);
    const headline = `${pick(subjects).toUpperCase()}: ${pick(verbs)} ${pick(scandals)}!`;
    const subhead = `Segundo fontes independentes, tudo aconteceu ${pick(impacts)}`;
    const leakReward = pick([
      { type: 'clue', text: '🕵️ Você decifrou um vazamento real: +1 Pista sobre o Falso Ministro!' },
      { type: 'sanity', text: '🧠 Saber a verdade lavou sua alma: +8% Sanidade!' },
      { type: 'money', text: '💰 Dica de arbitragem nas entrelinhas rendeu +R$ 25!' },
      { type: 'heat', text: '🧼 Você descobriu o horário da ronda policial: -7% Calor Policial!' }
    ]);

    return {
      day,
      edition: 300 + day * 7 + Math.floor(Math.random() * 5),
      outletName: outlet.name,
      outletMotto: outlet.motto,
      headline,
      subhead,
      foreignLeak: pick(foreignLeaks),
      streetTip: pick(streetTips),
      leakReward,
      decoded: false
    };
  }

  // === 40 TIPOS DE CRACHÁS GOVERNAMENTAIS (SEMANAS INTERMEDIÁRIAS — SEM. 5+) ===
  const GOV_BADGE_TYPES = [
    { id: 'fazenda', name: 'Ministério da Fazenda', prefix: 'FAZ', color: '#2b593c', level: 'Nível 3' },
    { id: 'receita', name: 'Receita Federal de Burocrátia', prefix: 'REC', color: '#244b5c', level: 'Nível 4' },
    { id: 'corregedoria', name: 'Corregedoria Interna', prefix: 'COR', color: '#7a2222', level: 'Nível 5' },
    { id: 'verdade', name: 'Ministério da Verdade', prefix: 'VRD', color: '#4d2b5c', level: 'Nível 5' },
    { id: 'carimbos', name: 'Diretoria Nacional de Carimbos', prefix: 'CAR', color: '#5c4b24', level: 'Nível 3' },
    { id: 'filas', name: 'Departamento de Gestão de Filas', prefix: 'FIL', color: '#3b4f2b', level: 'Nível 2' },
    { id: 'alfandega', name: 'Polícia Alfandegária', prefix: 'ALF', color: '#1f3652', level: 'Nível 4' },
    { id: 'censura', name: 'Comitê de Censura Prévia', prefix: 'CEN', color: '#6b1d2f', level: 'Nível 5' },
    { id: 'saude', name: 'Vigilância Sanitária Estatal', prefix: 'SAU', color: '#266147', level: 'Nível 3' },
    { id: 'defesa', name: 'Defesa Civil da Fronteira', prefix: 'DEF', color: '#4a4f26', level: 'Nível 4' },
    { id: 'transporte', name: 'Agência de Cancelas & Pedágios', prefix: 'TRN', color: '#3c4a57', level: 'Nível 2' },
    { id: 'energia', name: 'Companhia de Apagões & Energia', prefix: 'ENR', color: '#785a1c', level: 'Nível 3' },
    { id: 'agua', name: 'Autarquia de Água Marrom', prefix: 'AGU', color: '#255259', level: 'Nível 2' },
    { id: 'correios', name: 'Correios & Cartas Extraviadas', prefix: 'CTT', color: '#6b5620', level: 'Nível 2' },
    { id: 'imprensa', name: 'Gabinete da Imprensa Oficial', prefix: 'IMP', color: '#3d3354', level: 'Nível 4' },
    { id: 'radio', name: 'Fiscalização de Rádio & Antenas', prefix: 'RAD', color: '#2e4a3d', level: 'Nível 3' },
    { id: 'justica', name: 'Tribunal de Multas Rápidas', prefix: 'JUS', color: '#5c2424', level: 'Nível 5' },
    { id: 'arquivos', name: 'Arquivo Morto Central', prefix: 'ARQ', color: '#4a4336', level: 'Nível 2' },
    { id: 'obras', name: 'Secretaria de Buracos & Obras', prefix: 'OBR', color: '#6e4722', level: 'Nível 2' },
    { id: 'educacao', name: 'Ministério do Ensino Cívico', prefix: 'EDU', color: '#2d4b63', level: 'Nível 3' },
    { id: 'cultura', name: 'Conselho de Arte Aprovada', prefix: 'CUL', color: '#59334d', level: 'Nível 3' },
    { id: 'trabalho', name: 'Inspetoria de Turnos de 18h', prefix: 'TRB', color: '#474f2b', level: 'Nível 3' },
    { id: 'habitacao', name: 'Fundo de Aluguéis & Condomínios', prefix: 'HAB', color: '#543f2c', level: 'Nível 2' },
    { id: 'seguranca', name: 'Guarda Metropolitana', prefix: 'SEG', color: '#213347', level: 'Nível 4' },
    { id: 'inteligencia', name: 'Agência de Escutas & Espionagem', prefix: 'INT', color: '#292233', level: 'Nível 5' },
    { id: 'diplomacia', name: 'Chancelaria de Passaportes', prefix: 'DIP', color: '#1f4552', level: 'Nível 4' },
    { id: 'moeda', name: 'Casa da Moeda & Inflação', prefix: 'MOE', color: '#66501d', level: 'Nível 4' },
    { id: 'portos', name: 'Autoridade Portuária & Malas', prefix: 'PRT', color: '#244759', level: 'Nível 3' },
    { id: 'aeroporto', name: 'Controle de Voos Fantasmas', prefix: 'AER', color: '#294059', level: 'Nível 4' },
    { id: 'ferrovias', name: 'Companhia de Trens Atrasados', prefix: 'FER', color: '#4f3829', level: 'Nível 2' },
    { id: 'agricultura', name: 'Fomento da Batata Estatal', prefix: 'AGR', color: '#395929', level: 'Nível 2' },
    { id: 'meioambiente', name: 'Fiscalização de Fumaça Verde', prefix: 'AMB', color: '#2c5433', level: 'Nível 3' },
    { id: 'ciencia', name: 'Instituto de Pesquisas Duvidosas', prefix: 'CIE', color: '#363a5c', level: 'Nível 4' },
    { id: 'esportes', name: 'Comitê de Corrida na Fila', prefix: 'ESP', color: '#295745', level: 'Nível 2' },
    { id: 'turismo', name: 'Embratur de Burocrátia', prefix: 'TUR', color: '#5c4622', level: 'Nível 2' },
    { id: 'previdencia', name: 'Caixa de Aposentadoria Impossível', prefix: 'PRV', color: '#4d3b32', level: 'Nível 3' },
    { id: 'comercio', name: 'Junta de Comércio & Embargos', prefix: 'COM', color: '#2e4b52', level: 'Nível 3' },
    { id: 'mineracao', name: 'Departamento de Ouro Clandestino', prefix: 'MIN', color: '#6b531b', level: 'Nível 4' },
    { id: 'telecom', name: 'Central de Telefones Grampeados', prefix: 'TEL', color: '#383d54', level: 'Nível 4' },
    { id: 'palacio', name: 'Assessoria Direta do Ministro', prefix: 'PAL', color: '#751f1f', level: 'Nível 5' }
  ];

  // === CONTROLE DE IMPORTAÇÃO DE LIVROS (+250.000 LIVROS ÚNICOS — SEMANAS AVANÇADAS) ===
  const BOOK_FORBIDDEN_KEYWORDS = [
    'REVOLUÇÃO', 'GREVE GERAL', 'IMPOSTO É ROUBO', 'MINISTRO FALSO',
    'QUEDA DO REGIME', 'SINDICATO LIVRE', 'DESOBEDIÊNCIA', 'QUEIME O MANUAL'
  ];
  const BOOK_PRO_GOV_KEYWORDS = [
    'GLÓRIA AO CARIMBO', 'FILA SAGRADA', 'MINISTRO ETERNO', 'IMPOSTO SAGRADO', 'OBEDIÊNCIA FELIZ'
  ];

  function generateBookShipment(day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    // 20 × 20 × 15 × 15 = 90.000+ títulos/autores × 3 tipos = >270.000 livros únicos!
    const titleStarts = [
      'Manual Completo de', 'Tratado Secreto sobre', 'História Proibida de', 'Crônicas Absurdas de',
      'Memórias de um Fiscal em', 'Guia Prático de', 'Filosofia Aplicada de', 'Atlas Clandestino de',
      'Receitas de Sobrevivência em', 'Poemas Tristes de', 'Teoria Avançada de', 'Dicionário Ilustrado de',
      'Segredos Ocultos de', 'Cartas Proibidas de', 'Enciclopédia da Crise em', 'A Arte Milenar de',
      'Diário Confidencial de', 'Manifesto Disfarçado de', 'Compêndio Oficial de', 'Mistérios Noturnos de'
    ];
    const titleTopics = [
      'Carimbos Tortos', 'Filas Infinitas', 'Batatas Murchas', 'Passaportes Clandestinos',
      'Impostos Criativos', 'Guichês Abandonados', 'Pombos Mensageiros', 'Café de Repartição',
      'Burocrátia do Norte', 'Relógios Atrasados', 'Selos Falsificados', 'Aluguéis Impossíveis',
      'Turnos da Madrugada', 'Cães de Guarda', 'Rádios Piratas', 'Jornais Censurados',
      'Sósias Políticos', 'Auditores Nervosos', 'Malas de Fundo Falso', 'Protocolos Eternos'
    ];
    const titleSubs = [
      'Vol. I', 'Edição de Bolso', 'Versão Sem Cortes', 'Edição Ilustrada', 'Tomo IV',
      'Com Prefácio Duvidoso', 'Edição de Contrabando', 'Revisado em 1984', 'Capa Dura',
      'Traduzido do Burocratês', 'Tiragem Clandestina', 'Edição de Colecionador',
      'Com Notas de Rodapé', 'Edição Escolar', 'Impressão de Porão'
    ];
    const authors = [
      'Prof. Astolfo Carimbo', 'Dona Clotilde da Fila', 'Dr. Zé Ninguém', 'Barão do Selo Torto',
      'Anônimo do Guichê 09', 'Frei Protocolo', 'Mestre da Tinta Seca', 'Jornalista Exilado #42',
      'Engenheiro de Cancelas', 'Poeta da Repartição', 'Ex-Ministro Arrependido', 'Sra. Neide Rebelde',
      'Comandante do Café Frio', 'Escrivão Insone', 'Sábio do Arquivo Morto'
    ];

    const roll = Math.random();
    const kind = roll < 0.44 ? 'forbidden' : (roll < 0.72 ? 'pro_gov' : 'neutral');
    const keyword = kind === 'forbidden'
      ? pick(BOOK_FORBIDDEN_KEYWORDS)
      : (kind === 'pro_gov' ? pick(BOOK_PRO_GOV_KEYWORDS) : null);

    // 📕 Pós-Game: Símbolos & Palavras Proibidas nas Capas (+300.000 variações engraçadas!)
    const forbiddenSymbols = [
      { icon: '🦆', name: 'Pato Coroado (Zombaria ao Ministro)' },
      { icon: '🔥', name: 'Carimbo em Chamas (Subversão)' },
      { icon: '✊', name: 'Punho de Tinta (Revolta)' },
      { icon: '👁️', name: 'Olho Clandestino (Sociedade Secreta)' },
      { icon: '☠️', name: 'Caveira Sonegadora (Anti-Imposto)' },
      { icon: '💣', name: 'Bomba de Papel (Terrorismo Literário)' }
    ];
    const safeSymbols = [
      { icon: '⭐', name: 'Estrela Burocrática Oficial' },
      { icon: '🥔', name: 'Batata Patriótica' },
      { icon: '☕', name: 'Xícara do Expediente' },
      { icon: '📐', name: 'Esquadro do Protocolo' },
      { icon: '🏛️', name: 'Coluna do Ministério' },
      { icon: '📎', name: 'Clipe de Papel Cívico' }
    ];
    const coverColors = ['#5c2222', '#264259', '#2b4d33', '#5c4620', '#422952', '#2f3630', '#6b3222', '#243b42'];
    const coverForbidden = kind === 'forbidden' && Math.random() < 0.55;
    const coverSymbol = coverForbidden ? pick(forbiddenSymbols) : pick(safeSymbols);
    const coverColor = pick(coverColors);

    const fillerA = pick([
      'No capítulo terceiro, o autor descreve longamente como organizar clipes de papel por ordem alfabética sob chuva forte.',
      'Ao longo de quatrocentas páginas, discute-se a temperatura ideal do café morno servido às 07h55 da manhã.',
      'O narrador caminha pelas ruas cinzentas observando os postes tortos e as janelas fechadas da repartição central.',
      'Entre tabelas de câmbio e receitas de sopa rala, encontra-se uma anotação manuscrita quase escondida na margem.'
    ]);
    const fillerB = pick([
      'Mais adiante, o texto segue com estatísticas entediantes sobre o consumo mensal de papel carbono na província.',
      'Por fim, o apêndice lista 82 maneiras diferentes de dobrar um formulário sem rasgar o selo oficial.',
      'Os parágrafos finais elogiam a arquitetura de concreto úmido e encerram com um índice remissivo incompleto.',
      'Na última página, há apenas um carimbo borrado de livraria estrangeira e o cheiro forte de tinta fresca.'
    ]);
    const middle = kind === 'forbidden'
      ? `Entretanto, no meio da página 114, lê-se claramente: "O povo já sussurra nos becos: ${keyword} antes que o inverno chegue!"`
      : (kind === 'pro_gov'
        ? `Na página 88, o texto exalta com fervor patriótico: "Todo cidadão exemplar repete ao acordar: ${keyword} acima de tudo!"`
        : 'Na página 92, o autor apenas ensina a temperar batata cozida com sal grosso e paciência burocrática.');

    return {
      id: `bk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: `${pick(titleStarts)} ${pick(titleTopics)} — ${pick(titleSubs)}`,
      author: pick(authors),
      origin: pick(['Gráfica do Norte', 'Editora Subsolo', 'Imprensa Estrangeira', 'Porto Livre', 'Livraria Central']),
      kind, // 'forbidden' | 'pro_gov' | 'neutral'
      keyword,
      coverSymbol,
      coverColor,
      coverForbidden,
      excerpt: `${fillerA}\n\n${middle}\n\n${fillerB}`,
      resolved: false
    };
  }

  // === 320.000+ CAMPANHAS SATÍRICAS DE ESTIGMATIZAÇÃO & INIMIGOS INTERNOS FICTÍCIOS ===
  function generateInternalEnemyCampaign(day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const absurdGroups = [
      'Pessoas que Dobram o RG ao Meio', 'Bebedores de Café Sem Açúcar', 'Cidadãos que Chegam no Horário',
      'Donos de Guarda-Chuva Amarelo', 'Comedores de Batata Com Casca', 'Quem Não Sorri na Foto 3×4',
      'Colecionadores de Clipes Tortos', 'Moradores do Lado Par da Rua', 'Pessoas que Espirram Duas Vezes',
      'Fãs de Música em Volume Baixo', 'Usuários de Caneta Azul-Claro', 'Quem Anda Rápido na Calçada',
      'Pessoas que Leem as Letras Miúdas', 'Cidadãos com Dois Sobrenomes Curtos', 'Quem Pede Troco em Moedas',
      'Amantes de Pão Francês Torrado', 'Pessoas que Bocejam Antes das 10h', 'Donos de Gatos Desconfiados',
      'Quem Usa Meia de Cor Diferente', 'Cidadãos que Guardam Recibos Antigos'
    ];
    const fakeAccusations = [
      'estão drenando a energia da lâmpada UV do cartório',
      'conspiram secretamente para encurtar o tempo da fila',
      'são responsáveis diretos pelo preço alto da batata murcha',
      'enviam sinais de fumaça para países vizinhos durante o almoço',
      'desgastam o piso oficial com passos anti-patrióticos',
      'planejam substituir o carimbo verde por figurinhas brilhantes',
      'espalham boatos perigosos de que existe vida fora da fila',
      'sabotam a tinta das impressoras de advertência com olhares frios',
      'recusam-se a aplaudir o retrato do Ministro por 40 segundos',
      'acumulam oxigênio estatal sem pagar taxa de respiração',
      'incentivam cidadãos honestos a questionarem o aluguel',
      'mantêm estoques clandestinos de bom humor não regulamentado',
      'causam interferência no rádio estatal apenas existindo',
      'tentam desmoralizar o Chefe de Setor usando lógica básica',
      'traficam canetas que funcionam na primeira tentativa',
      'boicotam a novela estatal assistindo à parede de casa',
      'promovem o caos urbano andando com documentos organizados demais',
      'desacreditam a previsão do tempo oficial usando janelas',
      'recusam-se a chorar de emoção ao receber uma multa',
      'criam teorias absurdas de que o Ministro não sabe ler'
    ];
    const stateMeasures = [
      'devem pagar taxa extra de R$ 20 por suspeita crônica',
      'precisam ser vigiados de perto no guichê com olhar severo',
      'perdem o direito a bom-dia oficial durante todo o expediente',
      'estão proibidos de encostar os cotovelos no balcão',
      'devem declarar quantas vezes sorriram na última semana',
      'terão seus protocolos carimbados com 300% mais força',
      'ficam sujeitos a inspeção surpresa de intenção cívica',
      'devem aguardar 3 segundos extras antes de receber o RG',
      'serão incluídos no Cadastro Nacional de Gente Estranha',
      'precisam apresentar justificativa por parecerem calmos demais',
      'não podem reclamar do calor nem do frio dentro do prédio',
      'devem contribuir com o Fundo Patriótico de Carimbos Novos',
      'serão fotografados preventivamente para o Mural de Suspeitos',
      'precisam assinar termo prometendo não pensar demais hoje',
      'terão suas malas chacoalhadas com entusiasmo estatal',
      'estão temporariamente proibidos de elogiar países vizinhos',
      'devem repetir "Glória ao Registro" em voz audível',
      'serão monitorados por pombos concursados até o fim do mês',
      'não podem pedir segunda via sem chorar um pouquinho',
      'devem pagar taxa de suspeição preventiva no ato do carimbo'
    ];
    const slogans = [
      'DESCONFIE DO SEU VIZINHO — ELE PODE ESTAR ORGANIZADO DEMAIS!',
      'O INIMIGO INTERNO MORA NA FILA AO LADO!',
      'VIGILÂNCIA TOTAL CONTRA HÁBITOS SUSPEITOS!',
      'SE É DIFERENTE DO MANUAL, É TRAIÇÃO À PÁTRIA!',
      'DENUNCIE COMPORTAMENTOS ESTRANHOS E GANHE PRESTÍGIO!',
      'A UNIDADE NACIONAL DEPENDE DE ODIAR O GRUPO DA SEMANA!',
      'NÃO DEIXE O INIMIGO INTERNO FURAR A BUROCRACIA!',
      'CUIDADO: ELES PARECEM NORMAIS, MAS TÊM OPINIÃO PRÓPRIA!',
      'OBEDIÊNCIA CEGA É A ÚNICA VACINA CONTRA INIMIGOS INTERNOS!',
      'PROTEJA O CARIMBO — COBRE TAXA DOS SUSPEITOS HOJE!',
      'QUEM DEFENDE O GRUPO ALVO VIRA O PRÓXIMO ALVO!',
      'O MINISTÉRIO AVISOU: OLHO VIVO NOS ESQUISITOS!',
      'CONTRA A SUBVERSÃO COTIDIANA, MULTA SEM DÓ!',
      'SEU DEVER CÍVICO É DESCONFIAR DE QUEM CHEGA CEDO!',
      'A PROPAGANDA OFICIAL NUNCA ERRA (E QUEM DISCORDAR LEVA MULTA)!',
      'CIDADÃO EXEMPLAR APONTA O DEDO PRIMEIRO!',
      'MANTENHA A PARANOIA EM DIA — ORDEM DO PALÁCIO!',
      'HOJE O CULPADO DE TUDO JÁ FOI ESCOLHIDO PELO MINISTÉRIO!',
      'NÃO QUESTIONE O BODE EXPIATÓRIO OFICIAL DO DIA!',
      'GLÓRIA AO ESTADO — ABAIXO OS HÁBITOS INACEITÁVEIS!'
    ];
    return {
      day,
      group: pick(absurdGroups),
      accusation: pick(fakeAccusations),
      measure: pick(stateMeasures),
      slogan: pick(slogans)
    };
  }

  // === PÓS-GAME (SEM. 15+): DOSSIÊS INDIVIDUAIS COM HISTÓRICO COMPLETO ===
  function generateIndividualDossier(citizenName, isFraud, day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const cleanEntries = [
      '1981: Travessia regular pelo Posto Central — sem advertências.',
      '1982: Imposto de Renda declarado em dia no Banco Oficial de Burocrátia.',
      '1983: Renovação de RG aprovada sem pendências criminais.',
      '1984: Emprego confirmado por telefone — histórico cívico estável.'
    ];
    const anomalies = [
      '1983: Condenado por contrabando de armas — mas afirma ser ficha limpa hoje!',
      '1984: Registrou entrada em DUAS cidades diferentes no mesmo minuto (identidade clonada!).',
      '1984: Viajou clandestinamente para país em guerra há 48 horas sem carimbo!',
      '1983: Demitido do Guichê 03 por falsificação de selos imperiais!',
      '1984: Declarou falência total ontem, mas apresentou renda de R$ 85.000/mês hoje!',
      '1982: Constava como desaparecido/falecido no Arquivo Morto até semana passada!',
      '1984: Assinatura do processo anterior é de mão canhota (totalmente diferente da atual!).',
      '1983: Suspeito de financiar célula rebelde no Bairro Sul — vigilância máxima!'
    ];
    const hasAnomaly = Boolean(isFraud && Math.random() < 0.72);
    const e1 = pick(cleanEntries);
    const e2 = pick(cleanEntries.filter(x => x !== e1));
    const e3 = hasAnomaly ? pick(anomalies) : pick(cleanEntries.filter(x => x !== e1 && x !== e2));
    return {
      subject: citizenName,
      code: `DOS-${1000 + ((day * 37 + Math.floor(Math.random() * 800)) % 8999)}`,
      entries: [e1, e2, e3],
      hasAnomaly,
      anomalyText: hasAnomaly ? e3 : null,
      reported: false
    };
  }

  // === PÓS-GAME (SEM. 16+): SUSPENSÃO DE LICENÇAS COMERCIAIS & CONFISCO ARBITRÁRIO ===
  function generateStateWrit(day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const isConfiscation = Math.random() < 0.5;
    const isArbitrary = Math.random() < 0.55;
    const owners = [
      'Padaria do Seu Manoel', 'Barbearia Bigode Real', 'Quitanda Dona Neide',
      'Oficina do Zé da Graxa', 'Livraria Papel Velho', 'Farmácia Cura-Tudo',
      'Família Oliveira (Casa #42)', 'Sítio das Batatas (Lote 09)', 'Pensão da Tia Rosa',
      'Gráfica Clandestina Ltda.', 'Açougue Boi Cansado', 'Relojoaria Hora Errada'
    ];
    const validReasons = isConfiscation
      ? [
          'Ordem judicial comprovada: depósito de explosivos e contrabando pesado no subsolo.',
          'Sentença transitada em julgado: imóvel usado como cativeiro do cartel.'
        ]
      : [
          'Laudo sanitário oficial: venda de remédios falsificados e carne estragada.',
          'Processo fiscal confirmado: 4 anos de sonegação com notas clonadas.'
        ];
    const arbitraryReasons = isConfiscation
      ? [
          'CONFISCO ARBITRÁRIO: O dono esqueceu de sorrir ao passar pelo retrato do Ministro!',
          'CONFISCO SEM JUIZ: O primo do Chefe de Setor gostou da vista da casa e quer morar lá.',
          'MANDADO IRREGULAR: Imóvel confiscado porque o cachorro latiu para um auditor.'
        ]
      : [
          'SUSPENSÃO ARBITRÁRIA: Padaria vendeu pão sem cobrar taxa de "alegria cívica".',
          'MANDADO SEM ASSINATURA: Concorrente pagou propina no Ministério para fechar esta loja!',
          'SUSPENSÃO ILEGAL: O dono leu um jornal independente na calçada.'
        ];

    return {
      id: `wrt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: isConfiscation ? 'confiscation' : 'license_suspension',
      typeLabel: isConfiscation ? '🏚️ MANDADO DE CONFISCO DE PROPRIEDADE' : '🏪 MANDADO DE SUSPENSÃO DE LICENÇA COMERCIAL',
      docNum: `${isConfiscation ? 'CNF' : 'LIC'}-${2000 + ((day * 53 + Math.floor(Math.random() * 900)) % 7999)}`,
      target: pick(owners),
      seal: isArbitrary ? '✦ SELO PROVISÓRIO (SEM CARIMBO DO JUIZ)' : '★ SELO JUDICIAL SUPREMO AUTENTICADO',
      signature: isArbitrary ? 'Ass.: (Em branco / Rubrica suspeita)' : 'Ass.: Juiz-Corregedor Dr. Valdemar',
      reason: isArbitrary ? pick(arbitraryReasons) : pick(validReasons),
      isArbitrary,
      resolved: false
    };
  }

  // === 30 NOVOS SISTEMAS DE GESTÃO ENTRE DIAS & PÓS-GAME PROFUNDO ===
  const ESCAPE_PLAN_STAGES = [
    { step: 1, name: 'Passaporte Suíço Falso', cost: 220 },
    { step: 2, name: 'Passagem de Barco Clandestino', cost: 340 },
    { step: 3, name: 'Identidade Nova no Exterior', cost: 480 },
    { step: 4, name: 'Suborno do Piloto & Rota de Exílio (PRONTO!)', cost: 650 }
  ];
  const DINNER_GUESTS = [
    { id: 'jorginho', icon: '⚔️', name: 'Jorginho (Guichê 03)', cost: 30, desc: 'Jantar tenso: -3 pts no placar dele e +5% Sanidade!' },
    { id: 'delegado', icon: '👮', name: 'Delegado da Fronteira', cost: 45, desc: 'Vinho caro: -12% Calor Policial e +5% GOV!' },
    { id: 'rebelde', icon: '✊', name: 'Líder da Resistência', cost: 25, desc: 'Sopa secreta: +10% REB e +1 pista do Falso Ministro!' },
    { id: 'ambulante', icon: '🧳', name: 'Seu Zé da Muamba', cost: 20, desc: 'Papo de negócios: +R$ 45 em dica comercial e +6% 🧠!' }
  ];
  const CUSTOM_WEEKLY_LAWS = [
    { id: 'mustache_tax', label: '👨 Taxa de R$ 10 por Bigode (+R$ 30/dia)', cost: 110, bonusPerDay: 30 },
    { id: 'friday_amnesty', label: '🕊️ Anistia de Multas (-30% Multas)', cost: 130, fineMult: 0.7 },
    { id: 'stamp_bonus', label: '🟢 Gratificação de Carimbo (+R$ 4/acerto)', cost: 150, perCorrect: 4 }
  ];
  const DIPLOMATIC_TREATIES = [
    { id: 'trade_pact', icon: '🤝', name: 'Tratado Comercial do Norte', cost: 140, desc: '+25% renda de negócios e imóveis por 5 dias!' },
    { id: 'peace_accord', icon: '🕊️', name: 'Acordo de Paz na Fronteira', cost: 160, desc: '-15% Caos urbano e encerra embargos imediatamente!' },
    { id: 'visa_deal', icon: '🛂', name: 'Acordo de Vistos Expressos', cost: 120, desc: '+R$ 35/dia de taxa diplomática por 5 dias!' }
  ];
  const BUNKER_LEVELS = [
    { lvl: 1, icon: '⚡', name: 'Bunker Nv.1: Gerador Próprio', cost: 260, desc: 'Imune a apagões e Greve de Energia!' },
    { lvl: 2, icon: '🥔', name: 'Bunker Nv.2: Estufa de Batatas', cost: 380, desc: '-30% gasto de comida da família!' },
    { lvl: 3, icon: '🔫', name: 'Bunker Nv.3: Arsenal Subterrâneo', cost: 520, desc: '+2 balas grátis todo dia e +1s em duelos!' },
    { lvl: 4, icon: '☢️', name: 'Bunker Nv.4: Blindagem Nuclear Total', cost: 780, desc: 'Proteção total contra Guerra Total & Fallout Nuclear!' }
  ];
  const NG_PLUS_MUTATORS = [
    { id: 'hyper_econ', label: '📈 Economia Hiperinflacionária (2× Salário & 2× Custos)' },
    { id: 'armed_queue', label: '🔫 Fronteira Armada (+Duelos & +R$ 30 por captura)' },
    { id: 'total_censor', label: '🔥 Censura Total (+50% bônus em Livros/Artes)' }
  ];
  const RARE_COLLECTIONS = [
    { id: 'seals_col', icon: '♛', name: 'Coleção 5 Selos Imperiais', cost: 280, desc: '+15% salário permanente!' },
    { id: 'art_col', icon: '🖼️', name: 'Coleção 5 Obras Proibidas', cost: 340, desc: '+20% valor de revenda no Mercado Negro!' },
    { id: 'poster_col', icon: '📢', name: 'Coleção 5 Cartazes Raros', cost: 240, desc: '-15% em todas as multas permanentemente!' }
  ];
  const HAIA_DEFENSES = [
    { id: 'diplomatic_imm', label: '🏛️ Invocar Imunidade Diplomática (-R$ 200, 85% absolvição)', cost: 200, winChance: 0.85 },
    { id: 'blame_minister', label: '🦆 Culpar o Ministro Pato (-15% GOV, 70% absolvição)', cost: 0, winChance: 0.7 },
    { id: 'use_escape', label: '✈️ Acionar Plano de Fuga (100% — se completo!)', cost: 0, winChance: 1.0 }
  ];

  window.AdvancedSystems = {
    ESCAPE_PLAN_STAGES,
    DINNER_GUESTS,
    CUSTOM_WEEKLY_LAWS,
    DIPLOMATIC_TREATIES,
    BUNKER_LEVELS,
    NG_PLUS_MUTATORS,
    RARE_COLLECTIONS,
    HAIA_DEFENSES,
    generateInternalEnemyCampaign,
    generateIndividualDossier,
    generateStateWrit,
    GOV_BADGE_TYPES,
    BOOK_FORBIDDEN_KEYWORDS,
    BOOK_PRO_GOV_KEYWORDS,
    generateBookShipment,
    generatePropagandaPamphlet,
    generateUndergroundNewspaper,
    EXTRA_CROSS_CHECKS,
    EXTRA_PHYSICAL_GADGETS,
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
    WORLD_EVENTS_CATALOG,
    rollWorldEvent,
    HOLIDAYS_CATALOG,
    getHolidayForDay,
    rollDogAdventure,
    CONDO_VOTES,
    STATE_TV_PROGRAMS,
    SHIFT_BETS,
    HEIR_TRAITS,
    getSafeCodeForWeek,
    ARCHAIC_GLOSSARY,
    MORSE_TABLE,
    getDailyMorseAuth,
    TRIGGER_WORDS_POOL,
    getDailyTriggerWord,
    FAMILY_COUNCIL_EVENTS,
    INFORMANT_NETWORK,
    FORECLOSURE_PROPERTIES,
    FOREIGN_CURRENCIES,
    ILLEGAL_BOOTH_MODS,
    PUBLIC_STRIKES,
    INQUISITION_DEFENSES,
    DYNASTY_RELICS,
    COOP_REFORMS_CATALOG,
    getWeeklyAdvancedConfig,
    computeWeeklyGrade,
    generatePeddlerCatalog,
    getWeekendGlobalModifier,
    computePlayerTitle
  };
})();
