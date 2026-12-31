// Engine principal de PLEASE, REGISTER! (Humor Negro, Ferramentas, Suborno, Extorsão e Loja)
(() => {
  const SAVE_KEY = 'please_register_save_v3';
  const AUTH_KEY = 'please_register_auth_v1';
  let authSession = null; // { username, displayName, token }
  let leaderboardReturnScreen = null;

  const state = {
    day: 1,
    money: 50,
    health: 100,
    sanity: 100,
    ammo: 3,
    gasCharges: 2,
    govRep: 50,
    outlawRep: 15,
    rebelFactionRep: 10,
    cultRep: 10,
    activeLaws: [], // Leis permanentes votadas no Plebiscito!
    extraWarCountries: [], // Países aliados que viraram inimigos após Crise Diplomática!
    blackMarketStash: [], // [{ uid, icon, name, category, buyCost, sellMin, sellMax, riskPct, heldDays }]
    bmHeat: 0, // Calor policial do Mercado Negro (0..100%)
    houseLevel: 0, // 0: Kitnet, 1: Reforma, 2: Casa Própria (Aluguel 0), 3: Mansão
    escortVisits: 0,
    hasSecondFamily: false,
    prestigeLevel: 0,
    prestigeSkills: [], // Árvore de Talentos de Prestígio ('slow_clock', 'bm_master', 'gun_master', 'pol_master')
    skillPoints: 0,
    frontierPost: 'central', // Mapa de 4 Fronteiras ('central', 'nuclear', 'airport', 'underworld')
    generation: 1, // Dinastia Familiar (passa o guichê para herdeiro no Game Over!)
    weeklyContract: null, // { id, week, title, target, progress, reward, done }
    globalVoted: false,
    delayedConsequences: [], // [{ dueDay, kind, title, desc, penaltyMoney, loseUpgrade, heatDelta, salaryCutDays }]
    midShiftDecree: null, // ⚡ Decreto Relâmpago das 14:00 (Sem. 13+)
    silentSabotageTool: null, // 🔧 Equipamento silenciosamente descalibrado (Sem. 15+)
    calibrationPaid: false,
    salaryCutDays: 0, // Efeito Borboleta: corte de salário por dias!
    dailyMail: null, // { news, letters: [...] } Lobby de Casa & Correspondência
    familyChattedToday: false,
    chemReagentLeft: 3, // 🧪 Reagente Químico (Sem. 25+: 3/dia)
    shiftRgHistory: [], // 📋 Histórico de RGs do turno (Sem. 27+: pega clones!)
    contagionBreachedToday: false, // 🦠 Deixou passar infectado (Sem. 29+)
    activeBreakerTools: [], // ⚡ Disjuntor (Sem. 30+: máx 2 eletrônicos ativos)
    escapedCriminals: [], // 🚨 Criminosos perigosos liberados -> crimes hediondos e punições pesadas amanhã!
    cityChaos: 15, // 🗺️ Caos da Cidade de Burocrátia (0..100)
    rivalScore: 0, // ⚔️ Placar do Jorginho (Guichê 03)
    storyArcs: { fiscal_rival: 0, rebel_leader: 0, cartel_boss: 0, gossip_neighbor: 0, ia_agent: 0 }, // 🎭 5 Arcos
    hasSecretBasement: false, // 🕳️ Porão Secreto embaixo do Guichê
    basementCash: 0, // Dinheiro imune à Receita/Corregedoria!
    insiderTipStock: null, // 📞/📻 Dica real de Insider Trading para amanhã!
    pirateRadioBmBoost: false, // 📻 +25% no Mercado Negro amanhã!
    museumCriminals: [], // 🖼️ Mural da Vergonha
    museumContraband: [], // 🖼️ Museu de Contrabandos
    unlockedEndings: [], // 🖼️ Finais desbloqueados
    bestArcadeStreak: 0, // ⚡ Recorde no Modo Plantão do Caos
    gameMode: 'career', // 'career' | 'daily' | 'arcade'
    arcadeStreak: 0,
    pendingBoothCall: null,
    guardDogLevel: 0, // 🐕 0=Nenhum, 1=Vira-Lata Caramelo, 2=Cão-Polícia
    dogFedToday: true,
    pills: 0, // 💊 Calmante Tarja Preta
    booze: 0, // 🥃 Pinga do Balcão
    addiction: 0, // Vício (0..100%)
    boozeActiveToday: false,
    auctionQueue: [], // 🔨 Itens confiscados p/ Leilão Clandestino
    sectorChief: false, // 🏛️ Chefe de Setor (1 Veto Executivo/dia!)
    dailyVetoUsed: false,
    hiredStaff: [], // 👷 ['janitor', 'guard', 'runner']
    frozenBankCash: 0, // 📉 Congelamento bancário (só Porão escapa!)
    frozenBankDays: 0,
    cartelActiveToday: false, // 💼 Cartel dos Guichês 01-05
    hasHealthInsurance: false, // 🏦 Seguro de Saúde Familiar
    climatePaidToday: false, // 🌡️ Climatização da cabine
    injuredBlur: false, // 🩸 Sequela de tiro até pagar médico
    factionMission: null, // 📜 Missão secreta de facção (5 dias)
    criminalVaultKeys: 0, // 🔑 Chaves de cofres de criminosos presos
    nightShiftMode: false, // 🌙 Turno da Madrugada (2,5x salário!)
    nationalDecree: null, // 👑 Decreto Nacional do Conselho Supremo
    weekCorrectSum: 0, // 📊 Acertos na semana p/ Boletim S/A/B/C/F
    weekCitationsSum: 0,
    peddlerOffer: null, // 🧳 Visita atual do Vendedor Ambulante (3 itens únicos dentre 14.400!)
    nextPeddlerDay: 3,
    peddlerSalaryBonus: 0,
    peddlerDuelBonusMs: 0,
    peddlerDecors: [], // Decorações compradas do ambulante exibidas na mesa!
    shortStocks: { carimbo_sa: 0, burocoin: 0, mortadela: 0 }, // 📈 Short na Bolsa
    hasTenant: false, // 🏠 Inquilino no quarto extra
    courses: [], // 🎓 Cursos noturnos ('speed_read', 'bureau_law')
    vehicleLevel: 0, // 🚗 0=A pé, 1=Bike, 2=Fusca, 3=Blindado
    dietTier: 'pf', // 🍽️ 'miojo' | 'pf' | 'banquete'
    govLoan: 0, // 🧾 Consignado do Ministério
    bribeNewspaperNext: false, // 💼 Subornou o Jornal
    hasIntern: false, // 🤖 Estagiário contratado (1x/dia)
    internUsedToday: false,
    redeemedPromoDay: 0, // 🎁 Código secreto do jornal
    careerHistory: [], // 📊 Histórico de Saldo/Acertos p/ gráfico retro no Museu
    businesses: [], // 🏢 Negócios de fachada comprados (renda passiva diária!)
    nightOutDoneToday: false, // 🌃 1 saída noturna/noite
    nightGigDoneToday: false, // 📱 1 bico noturno/noite
    thermosCoffeeReady: false, // ☕ Garrafa térmica (+10% tempo amanhã!)
    worldEvent: null, // 🌍 Evento Mundial ativo (duração 2-6 dias!)
    nextWorldEventDay: 4,
    lastWorldEventId: null,
    heirTrait: null, // 👑 Traço herdado na Dinastia
    diaryLog: [], // 📖 Diário Secreto do Oficial
    activeShiftBet: null, // 🎲 Aposta voluntária do turno
    usedXrayToday: false,
    coffeeSipsLeft: 3, // ☕ Goles na caneca da mesa
    wallSafeOpenedWeek: 0, // 🔐 Cofre de emergência na parede
    condoFeeDelta: 0, // 🏢 Reajuste de condomínio das assembleias
    radioStation: 0, // 📻 0=Estatal, 1=Pirata, 2=Jazz
    regimeCollapsedCount: 0, // 🏛️ Quedas de regime/impeachment
    queueFightActive: false, // 📢 Briga na fila
    todayHoliday: null, // 🎉 Feriado burocrático
    snitchNextHint: null, // 🐀 Dica de delação premiada
    // === 40 NOVOS SISTEMAS EXTREMO & PROFUNDIDADE ===
    offshoreCash: 0, // 🏦 Conta Offshore Suíça
    informants: [], // 🕵️ Rede de Informantes ('port','precinct','press')
    hasDocFactory: false, // 🖨️ Fábrica Clandestina no Porão
    politicalRank: 0, // 🏛️ 0=Civil, 1=Vereador, 2=Deputado (Imunidade!)
    foreclosureProps: [], // 🏘️ Imóveis Penhorados
    combatTrained: false, // 🥊 Clube de Tiro & Colete Permanente
    hasCriminalLawyer: false, // ⚖️ Advogado Criminalista Retido
    fxWallet: { peso_norte: 0, marco_cinza: 0, buro_gold: 0 }, // 🪙 Câmbio Negro
    fxPrices: { peso_norte: 30, marco_cinza: 65, buro_gold: 140 },
    illegalBoothMods: [], // 🔧 Modificações Ilegais ('false_counter','oneway_mirror','desk_shock')
    familyDecisions: [], // 👨‍👩‍👧‍👦 Decisões do Conselho de Família
    roboSabotaged: false, // 🤖 Sabotagem do Robô Guichê 05
    ministerClues: 0, // 🕵️ Pistas do Falso Ministro (3 = expor ou chantagear!)
    ministerExposed: false,
    dynastyRelics: [], // 🏆 Relíquias Permanentes de Dinastia
    paperStock: 20, // 📄 Racionamento de Papel/Caneta
    publicStrike: null, // 🚧 Greve Geral ativa
    doubleShiftToday: false, // ⏱️ Turno Duplo 18h (3× Salário!)
    auditorWatchingLeft: 0, // 👀 Auditor atrás de você na cabine (3 cidadãos)
    ringCaughtCount: 0, // 💍 Anel de Falsificação detectado hoje
    inquisitionPending: false, // ⚖️ Tribunal de Inquisição Burocrática
    activeCoopReform: null, // 🌐 Reforma Global Online ativa
    pamphletDrawer: [], // 🗄️ Gaveta de Panfletos de Propaganda (Governo & Resistência)
    pinnedPosters: [], // 📌 Cartazes Políticos Ilustrados colados em qualquer lugar da tela!
    undergroundNewsToday: null, // 🗞️ Jornal Clandestino Independente do Dia
    bookShipmentsToday: [], // 📚 Remessas de Livros p/ Censura & Propaganda (Sem. 10+)
    artShipmentsToday: [], // 🖼️ Obras de Arte p/ Arquivo de Obras Proibidas & Desvio (Sem. 8+)
    stateWritsToday: [], // ⚖️ Pós-Game: Mandados de Suspensão de Licenças & Confisco (Sem. 16+)
    // === 30 NOVOS SISTEMAS DE GESTÃO ENTRE DIAS & PÓS-GAME ===
    smuggleClientsBooked: 0, // ✈️ Agência de Viagens Clandestina
    unionPower: 0, // ✊ Sindicato dos Guichês (nível 0–5)
    hasArtGallery: false, // 🖼️ Galeria Clandestina Própria
    hasBookPress: false, // 📚 Editora Subterrânea de Livros Censurados
    escapePlanStage: 0, // ✈️ Plano de Fuga (0–4)
    homeSecurityLevel: 0, // 🔒 Cofre/Segurança Residencial
    bakerySawdust: false, // 🥖 Pão com Serragem (2x lucro, +Caos)
    dinnerDoneToday: false, // 🍽️ Jantar Secreto em Casa
    dailyEnddayActions: {}, // 🔒 Trava anti-exploit: ações não-compra só podem ser usadas 1× por noite!
    familyLifeInsurance: false, // 🛡️ Seguro de Vida VIP Familiar
    stampInkLab: false, // 🧪 Oficina de Carimbos & Tintas
    customLaw: null, // 🏛️ Lei Semanal de Lobby Própria
    hasBodyguard: false, // 🕶️ Guarda-Costas Particular
    chiefBribePact: false, // 🤝 Consórcio de Propina c/ Chefe de Setor
    neighborhoodBias: null, // ⚖️ Mediação de Bairros
    pensionFund: 0, // 🏦 Fundo de Aposentadoria (Juros Compostos)
    pensionLockDays: 0,
    roboHackedTomorrow: false, // 💻 Espionagem Industrial no Robô G-05
    soldStateSecrets: 0, // 🕵️ Segredos de Estado Vendidos
    hasBorderParking: false, // 🅿️ Estacionamento & Banheiro Pago da Fila
    presidentialVotes: 0, // 🗳️ Campanha Presidencial (meta 100 votos!)
    subordinateStaff: 0, // 🏢 Diretor-Geral: Oficiais nos Guichês 01–03 (0–3)
    activeTreaty: null, // 🌍 Tratado Diplomático ativo
    cryoRejuvenations: 0, // ❄️ Rejuvenescimentos Criogênicos
    haiaPending: false, // ⚖️ Tribunal de Haia / ONU
    rareCollections: [], // 🏆 Coleções de Relíquias Raras
    bunkerLevel: 0, // ☢️ Bunker Subterrâneo (0–4)
    ngMutators: [], // 🌀 Mutadores Linha do Tempo Alternativa
    customChallengeNote: '', // 🌐 Desafio Personalizado do Conselho
    careerStats: { booksCensored: 0, artsDiverted: 0, writsExec: 0 },
    achievements: [],
    loanSharkDebt: 0,
    stocks: { carimbo_sa: 0, burocoin: 0, mortadela: 0 },
    stockPrices: { carimbo_sa: 40, burocoin: 75, mortadela: 28 },
    activeChaos: null,
    chaosTimer: null,
    power: 100, // Semana 20+: Racionamento de energia
    ink: 12,    // Semana 22+: Tinta do carimbo
    toolsUsedOnCitizen: 0,
    checkedLuggageOnCitizen: false,
    boughtUpgrades: [],
    trinkets: [], // [{ id, x, y }] objetos animados colecionados na mesa (com grandes intervalos!)
    lastTrinketDay: 0,
    boothScars: [], // [{ type: 'bullet'|'blood'|'scorch'|'grime', x, y, rot }] marcas acumuladas ao longo das semanas
    family: [], // membros aleatórios morando no apartamento
    familyCrisesToday: [],
    rebelRep: 0,
    totalBribesAccepted: 0,
    totalKills: 0,
    prevStats: {
      killsYesterday: 0,
      bribesYesterday: 0,
      rebelsHelpedYesterday: 0,
      citationsYesterday: 0,
      processedYesterday: 0
    },
    dayConfig: null,
    todayNewspaper: null,
    newsOpenedInShift: false,
    queue: [],
    currentCitizen: null,
    processedCount: 0,
    correctCount: 0,
    baggageDoneToday: 0,
    currentBeltBag: null,
    bonusToday: 0,
    citationsToday: 0,
    finesToday: 0,
    damageToday: 0,
    killsToday: 0,
    bribesToday: 0,
    rebelsHelpedToday: 0,
    glassCracked: false,
    copBoycottToday: false,

    clockMinutes: 8 * 60,
    clockInterval: null,
    dayEnded: false,
    dayEndingPending: false,

    zCounter: 20,
    inspectMode: false,
    uvMode: false,
    gunArmed: false,
    duelActive: false,
    duelTimer: null,
    duelRemainingMs: 0,
    inspectFirst: null,
    detectedDiscrepancy: false,
    manualTab: 'rules',
    typewriterTimer: null,
    distractionTimer: null,
    patienceTimer: null,
    patiencePct: 100,
    bombTimer: null,
    bombRemainingMs: 0,
    liveRadioWanted: null,
    jammedGadget: null,
    recalibrating: false,
    endDayBaseNet: 0,
    pendingFoodCost: 15,
    pendingHeatCost: 0
  };

  const els = {
    screenTitle: document.getElementById('screen-title'),
    screenNewspaper: document.getElementById('screen-newspaper'),
    screenBriefing: document.getElementById('screen-briefing'),
    screenEndday: document.getElementById('screen-endday'),
    screenEnding: document.getElementById('screen-ending'),
    screenAiConfig: document.getElementById('screen-ai-config'),
    screenHelp: document.getElementById('screen-help'),
    screenAchievements: document.getElementById('screen-achievements'),
    screenMuseum: document.getElementById('screen-museum'),
    museumBonusBanner: document.getElementById('museum-bonus-banner'),
    museumContent: document.getElementById('museum-content'),
    btnOpenMuseum: document.getElementById('btn-open-museum'),
    btnOpenMuseumTitle: document.getElementById('btn-open-museum-title'),
    btnCloseMuseum: document.getElementById('btn-close-museum'),
    btnModeDaily: document.getElementById('btn-mode-daily'),
    btnModeArcade: document.getElementById('btn-mode-arcade'),
    incomingCallBanner: document.getElementById('incoming-call-banner'),
    incomingCallText: document.getElementById('incoming-call-text'),
    btnCallAnswer: document.getElementById('btn-call-answer'),
    btnCallIgnore: document.getElementById('btn-call-ignore'),
    homeCityMap: document.getElementById('home-city-map'),
    homeStoryArcs: document.getElementById('home-story-arcs'),
    dailyLeaderboardBox: document.getElementById('daily-leaderboard-box'),
    screenLeaderboard: document.getElementById('screen-leaderboard'),
    globalPoliticsBox: document.getElementById('global-politics-box'),
    leaderboardStatus: document.getElementById('leaderboard-status'),
    leaderboardList: document.getElementById('leaderboard-list'),
    btnOpenRanking: document.getElementById('btn-open-ranking'),
    btnOpenRankingTitle: document.getElementById('btn-open-ranking-title'),
    btnOpenRankingLogged: document.getElementById('btn-open-ranking-logged'),
    btnRefreshLeaderboard: document.getElementById('btn-refresh-leaderboard'),
    btnCloseLeaderboard: document.getElementById('btn-close-leaderboard'),
    authLoggedOut: document.getElementById('auth-logged-out'),
    authLoggedIn: document.getElementById('auth-logged-in'),
    authUsername: document.getElementById('auth-username'),
    authPassword: document.getElementById('auth-password'),
    authStatus: document.getElementById('auth-status'),
    authUserDisplay: document.getElementById('auth-user-display'),
    authSyncNote: document.getElementById('auth-sync-note'),
    btnAuthLogin: document.getElementById('btn-auth-login'),
    btnAuthRegister: document.getElementById('btn-auth-register'),
    btnAuthLogout: document.getElementById('btn-auth-logout'),
    hudUserBadge: document.getElementById('hud-user-badge'),
    hudUserName: document.getElementById('hud-user-name'),
    achievementsList: document.getElementById('achievements-list'),
    btnAchievements: document.getElementById('btn-achievements'),
    btnCloseAchievements: document.getElementById('btn-close-achievements'),
    hudPrestigeBadge: document.getElementById('hud-prestige-badge'),
    hudPrestigeNum: document.getElementById('hud-prestige-num'),
    boothTvBadge: document.getElementById('booth-tv-badge'),
    boothPetBadge: document.getElementById('booth-pet-badge'),
    deskChaosBanner: document.getElementById('desk-chaos-banner'),
    deskChaosText: document.getElementById('desk-chaos-text'),
    btnDeskChaosAct: document.getElementById('btn-desk-chaos-act'),
    enddayDramaBox: document.getElementById('endday-drama-box'),
    enddayExtrasBody: document.getElementById('endday-extras-body'),

    btnTitleAi: document.getElementById('btn-title-ai'),
    btnAiConfig: document.getElementById('btn-ai-config'),
    aiEnabledToggle: document.getElementById('ai-enabled-toggle'),
    aiEndpoint: document.getElementById('ai-endpoint'),
    aiModel: document.getElementById('ai-model'),
    aiTone: document.getElementById('ai-tone'),
    aiApikey: document.getElementById('ai-apikey'),
    aiTestStatus: document.getElementById('ai-test-status'),
    btnAiTest: document.getElementById('btn-ai-test'),
    btnAiSave: document.getElementById('btn-ai-save'),
    btnAiClose: document.getElementById('btn-ai-close'),

    citizenChatForm: document.getElementById('citizen-chat-form'),
    citizenChatInput: document.getElementById('citizen-chat-input'),
    btnChatSend: document.getElementById('btn-chat-send'),

    newsEdition: document.getElementById('news-edition'),
    newsDate: document.getElementById('news-date'),
    newsHeadline: document.getElementById('news-headline'),
    newsSubhead: document.getElementById('news-subhead'),
    newsPoliticsText: document.getElementById('news-politics-text'),
    newsCityText: document.getElementById('news-city-text'),
    newsOddText: document.getElementById('news-odd-text'),
    newsProfBox: document.getElementById('news-prof-box'),
    newsProfText: document.getElementById('news-prof-text'),
    newsSecretBox: document.getElementById('news-secret-box'),
    newsSecretDisguise: document.getElementById('news-secret-disguise'),
    newsSecretDecoded: document.getElementById('news-secret-decoded'),
    btnDecodeNews: document.getElementById('btn-decode-news'),
    btnOpenNews: document.getElementById('btn-open-news'),
    newsEventBox: document.getElementById('news-event-box'),
    btnNewsContinue: document.getElementById('btn-news-continue'),

    endingBadge: document.getElementById('ending-badge'),
    endingTitle: document.getElementById('ending-title'),
    endingDesc: document.getElementById('ending-desc'),
    endingStats: document.getElementById('ending-stats'),
    btnEndingHeir: document.getElementById('btn-ending-heir'),
    btnEndingContinue: document.getElementById('btn-ending-continue'),
    btnEndingRestart: document.getElementById('btn-ending-restart'),

    btnNewGame: document.getElementById('btn-new-game'),
    btnContinueGame: document.getElementById('btn-continue-game'),
    savedDayNum: document.getElementById('saved-day-num'),

    briefingDayTitle: document.getElementById('briefing-day-title'),
    briefingIntro: document.getElementById('briefing-intro'),
    briefingRulesList: document.getElementById('briefing-rules-list'),
    briefingNote: document.getElementById('briefing-note'),
    btnStartDay: document.getElementById('btn-start-day'),

    hudWeek: document.getElementById('hud-week'),
    hudDay: document.getElementById('hud-day'),
    hudDate: document.getElementById('hud-date'),
    hudClock: document.getElementById('hud-clock'),
    hudProcessed: document.getElementById('hud-processed'),
    hudQuotaBadge: document.getElementById('hud-quota-badge'),
    hudQuotaNum: document.getElementById('hud-quota-num'),
    hudBaggageBadge: document.getElementById('hud-baggage-badge'),
    hudBaggageDone: document.getElementById('hud-baggage-done'),
    hudBaggageQuota: document.getElementById('hud-baggage-quota'),
    hudCitations: document.getElementById('hud-citations'),
    hudHealth: document.getElementById('hud-health'),
    hudSanity: document.getElementById('hud-sanity'),
    hudPowerBadge: document.getElementById('hud-power-badge'),
    hudPower: document.getElementById('hud-power'),
    hudInkBadge: document.getElementById('hud-ink-badge'),
    hudInk: document.getElementById('hud-ink'),
    hudMoney: document.getElementById('hud-money'),
    hudEventBadge: document.getElementById('hud-event-badge'),
    hudQueueCount: document.getElementById('hud-queue-count'),
    btnMobileMode: document.getElementById('btn-mobile-mode'),
    mobileViewTabs: document.getElementById('mobile-view-tabs'),
    mobileStatusMirror: document.getElementById('mobile-status-mirror'),
    tabMobileBooth: document.getElementById('tab-mobile-booth'),
    tabMobileDesk: document.getElementById('tab-mobile-desk'),
    btnMobileInspect: document.getElementById('btn-mobile-inspect'),
    btnMobileReturn: document.getElementById('btn-mobile-return'),
    btnGadgetGunQuick: document.getElementById('btn-gadget-gun-quick'),
    btnMusic: document.getElementById('btn-music'),
    btnAudio: document.getElementById('btn-audio'),
    btnHelp: document.getElementById('btn-help'),
    btnCloseHelp: document.getElementById('btn-close-help'),

    queueSilhouettes: document.getElementById('queue-silhouettes'),
    btnCallNext: document.getElementById('btn-call-next'),
    boothWindow: document.getElementById('booth-window'),
    boothWeatherLayer: document.getElementById('booth-weather-layer'),
    boothWeatherBadge: document.getElementById('booth-weather-badge'),
    boothScarsLayer: document.getElementById('booth-scars-layer'),
    gasChamberOverlay: document.getElementById('gas-chamber-overlay'),
    govRepBar: document.getElementById('gov-rep-bar'),
    govRepVal: document.getElementById('gov-rep-val'),
    outlawRepBar: document.getElementById('outlaw-rep-bar'),
    outlawRepVal: document.getElementById('outlaw-rep-val'),
    factionRowRebel: document.getElementById('faction-row-rebel'),
    rebelRepBar: document.getElementById('rebel-rep-bar'),
    rebelRepVal: document.getElementById('rebel-rep-val'),
    factionRowCult: document.getElementById('faction-row-cult'),
    cultRepBar: document.getElementById('cult-rep-bar'),
    cultRepVal: document.getElementById('cult-rep-val'),
    boothProtestLayer: document.getElementById('booth-protest-layer'),
    boothArmorBadge: document.getElementById('booth-armor-badge'),
    boothLuggageBadge: document.getElementById('booth-luggage-badge'),
    heightRulerOverlay: document.getElementById('height-ruler-overlay'),
    rulerLiveBadge: document.getElementById('ruler-live-badge'),
    patienceTrack: document.getElementById('patience-track'),
    patienceBar: document.getElementById('patience-bar'),
    deskTrinkets: document.getElementById('desk-trinkets'),
    citizenStage: document.getElementById('citizen-stage'),
    citizenCanvas: document.getElementById('citizen-canvas'),
    xrayOverlay: document.getElementById('xray-overlay'),
    xrayCanvas: document.getElementById('xray-canvas'),
    xrayReadout: document.getElementById('xray-readout'),
    btnCloseXray: document.getElementById('btn-close-xray'),
    btnXrayLayer2: document.getElementById('btn-xray-layer2'),
    glassCrackOverlay: document.getElementById('glass-crack-overlay'),
    duelOverlay: document.getElementById('duel-overlay'),
    duelTimerBar: document.getElementById('duel-timer-bar'),
    muzzleFlash: document.getElementById('muzzle-flash'),
    boothShutter: document.getElementById('booth-shutter'),
    dialogueBox: document.getElementById('dialogue-box'),
    dialogueSpeaker: document.getElementById('dialogue-speaker'),
    polygraphBadge: document.getElementById('polygraph-badge'),
    dialogueText: document.getElementById('dialogue-text'),

    gadgetsBar: document.getElementById('gadgets-bar'),
    btnGadgetLuggage: document.getElementById('btn-gadget-luggage'),
    btnGadgetBelt: document.getElementById('btn-gadget-belt'),
    btnGadgetXray: document.getElementById('btn-gadget-xray'),
    btnGadgetUv: document.getElementById('btn-gadget-uv'),
    btnGadgetScale: document.getElementById('btn-gadget-scale'),
    btnGadgetFp: document.getElementById('btn-gadget-fp'),
    btnGadgetPhone: document.getElementById('btn-gadget-phone'),
    btnGadgetThermo: document.getElementById('btn-gadget-thermo'),
    btnGadgetPolygraph: document.getElementById('btn-gadget-polygraph'),
    btnGadgetCivic: document.getElementById('btn-gadget-civic'),
    btnGadgetDisguise: document.getElementById('btn-gadget-disguise'),
    btnGadgetAccent: document.getElementById('btn-gadget-accent'),
    btnGadgetChem: document.getElementById('btn-gadget-chem'),
    btnGadgetLoupe: document.getElementById('btn-gadget-loupe'),
    btnGadgetHistory: document.getElementById('btn-gadget-history'),
    btnGadgetMirror: document.getElementById('btn-gadget-mirror'),
    btnGadgetDisinfect: document.getElementById('btn-gadget-disinfect'),
    btnGadgetClimate: document.getElementById('btn-gadget-climate'),
    btnGadgetFiscalStamp: document.getElementById('btn-gadget-fiscal-stamp'),
    btnGadgetZoom: document.getElementById('btn-gadget-zoom'),
    btnDelegateIntern: document.getElementById('btn-delegate-intern'),
    btnLeftHanded: document.getElementById('btn-left-handed'),
    bpmMonitorBadge: document.getElementById('bpm-monitor-badge'),
    barricadeOverlay: document.getElementById('barricade-overlay'),
    barricadeStatus: document.getElementById('barricade-status'),
    btnHoldBarricade: document.getElementById('btn-hold-barricade'),
    deskPostit: document.getElementById('desk-postit'),
    homePromoInput: document.getElementById('home-promo-input'),
    btnRedeemPromo: document.getElementById('btn-redeem-promo'),
    nightlifeBody: document.getElementById('nightlife-body'),
    empireBody: document.getElementById('empire-body'),
    clinicBody: document.getElementById('clinic-body'),
    financeBody: document.getElementById('finance-body'),
    btnUsePills: document.getElementById('btn-use-pills'),
    btnUseBooze: document.getElementById('btn-use-booze'),
    btnBriefingVeto: document.getElementById('btn-briefing-veto'),
    boothRadioChatter: document.getElementById('booth-radio-chatter'),
    btnGadgetCrank: document.getElementById('btn-gadget-crank'),
    btnGadgetEndgame: document.getElementById('btn-gadget-endgame'),
    btnGadgetGas: document.getElementById('btn-gadget-gas'),
    btnGadgetGuard: document.getElementById('btn-gadget-guard'),

    endgamePanel: document.getElementById('endgame-panel'),
    endgamePanelTitle: document.getElementById('endgame-panel-title'),
    btnCloseEndgame: document.getElementById('btn-close-endgame'),
    endgameTerminal: document.getElementById('endgame-terminal'),
    endgameTermHeader: document.getElementById('endgame-term-header'),
    endgameTermOutput: document.getElementById('endgame-term-output'),
    endgameToolsGrid: document.getElementById('endgame-tools-grid'),

    corridorQueueStrip: document.getElementById('corridor-queue-strip'),
    corridorSilhouettes: document.getElementById('corridor-silhouettes'),
    polygraphPanel: document.getElementById('polygraph-panel'),
    btnClosePolygraph: document.getElementById('btn-close-polygraph'),
    polygraphWaveCanvas: document.getElementById('polygraph-wave-canvas'),
    polygraphVerdict: document.getElementById('polygraph-verdict'),
    polygraphAnswer: document.getElementById('polygraph-answer'),
    polygraphQuestionsList: document.getElementById('polygraph-questions-list'),

    btnInspect: document.getElementById('btn-inspect'),
    btnInterrogate: document.getElementById('btn-interrogate'),
    btnAskDoc: document.getElementById('btn-ask-doc'),
    btnReturnDocs: document.getElementById('btn-return-docs'),
    inspectStatus: document.getElementById('inspect-status'),
    citationPrinter: document.getElementById('citation-printer'),

    deskPanel: document.getElementById('desk-panel'),
    radioAlertBanner: document.getElementById('radio-alert-banner'),
    uvLampOverlay: document.getElementById('uv-lamp-overlay'),
    blackoutOverlay: document.getElementById('blackout-overlay'),
    gunDrawer: document.getElementById('gun-drawer'),
    btnToggleDrawer: document.getElementById('btn-toggle-drawer'),
    gunAmmoCount: document.getElementById('gun-ammo-count'),
    btnEquipGun: document.getElementById('btn-equip-gun'),
    deskDocuments: document.getElementById('desk-documents'),
    dropzoneReturn: document.getElementById('dropzone-return'),
    calDayNum: document.getElementById('cal-day-num'),
    calYearNum: document.getElementById('cal-year-num'),
    scaleReadout: document.getElementById('scale-readout'),
    scaleKgValue: document.getElementById('scale-kg-value'),
    inspectLine: document.getElementById('inspect-line'),

    luggagePanel: document.getElementById('luggage-panel'),
    luggagePanelTitle: document.getElementById('luggage-panel-title'),
    luggagePanelSub: document.getElementById('luggage-panel-sub'),
    luggageGrid: document.getElementById('luggage-grid'),
    beltActions: document.getElementById('belt-actions'),
    beltFalseBottomWrap: document.getElementById('belt-false-bottom-wrap'),
    btnBeltFalseBottom: document.getElementById('btn-belt-false-bottom'),
    btnBeltApprove: document.getElementById('btn-belt-approve'),
    btnBeltConfiscate: document.getElementById('btn-belt-confiscate'),
    btnCloseLuggage: document.getElementById('btn-close-luggage'),

    fpPanel: document.getElementById('fp-panel'),
    fpRgCanvas: document.getElementById('fp-rg-canvas'),
    fpLiveCanvas: document.getElementById('fp-live-canvas'),
    fpVerdict: document.getElementById('fp-verdict'),
    btnCloseFp: document.getElementById('btn-close-fp'),

    phonePanel: document.getElementById('phone-panel'),
    phoneTarget: document.getElementById('phone-target'),
    phoneTranscript: document.getElementById('phone-transcript'),
    phoneVerdict: document.getElementById('phone-verdict'),
    btnClosePhone: document.getElementById('btn-close-phone'),

    btnToggleManual: document.getElementById('btn-toggle-manual'),
    deskCoffeeMug: document.getElementById('desk-coffee-mug'),
    coffeeSipsCount: document.getElementById('coffee-sips-count'),
    btnRadioStation: document.getElementById('btn-radio-station'),
    btnMegaphone: document.getElementById('btn-megaphone'),
    btnWallSafe: document.getElementById('btn-wall-safe'),
    boothMedalsStrip: document.getElementById('booth-medals-strip'),
    boothCompanionBadge: document.getElementById('booth-companion-badge'),
    briefingBetBox: document.getElementById('briefing-bet-box'),
    briefingDoubleShiftBox: document.getElementById('briefing-doubleshift-box'),
    auditorBehindBadge: document.getElementById('auditor-behind-badge'),
    metalDetectorBadge: document.getElementById('metal-detector-badge'),
    vipSideAlert: document.getElementById('vip-side-alert'),
    btnPneumaticTube: document.getElementById('btn-pneumatic-tube'),
    btnGateCam: document.getElementById('btn-gate-cam'),
    btnRfidReader: document.getElementById('btn-rfid-reader'),
    btnThermalSeal: document.getElementById('btn-thermal-seal'),
    btnDeathRegistry: document.getElementById('btn-death-registry'),
    btnBoothShock: document.getElementById('btn-booth-shock'),
    btnStampQuarantine: document.getElementById('btn-stamp-quarantine'),
    btnStampConfiscate: document.getElementById('btn-stamp-confiscate'),
    homeStateTv: document.getElementById('home-state-tv'),
    homeWallNotes: document.getElementById('home-wall-notes'),
    btnPamphletDrawer: document.getElementById('btn-pamphlet-drawer'),
    pinnedPostersLayer: document.getElementById('pinned-posters-layer'),
    pamphletDrawerCount: document.getElementById('pamphlet-drawer-count'),
    screenPamphletDrawer: document.getElementById('screen-pamphlet-drawer'),
    pamphletDrawerList: document.getElementById('pamphlet-drawer-list'),
    btnClosePamphletDrawer: document.getElementById('btn-close-pamphlet-drawer'),
    btnUndergroundNews: document.getElementById('btn-underground-news'),
    screenUndergroundNews: document.getElementById('screen-underground-news'),
    ugEdition: document.getElementById('ug-edition'),
    ugDate: document.getElementById('ug-date'),
    ugTitle: document.getElementById('ug-title'),
    ugMotto: document.getElementById('ug-motto'),
    ugHeadline: document.getElementById('ug-headline'),
    ugSubhead: document.getElementById('ug-subhead'),
    ugForeign: document.getElementById('ug-foreign'),
    ugTip: document.getElementById('ug-tip'),
    ugLeakBox: document.getElementById('ug-leak-box'),
    btnUgDecode: document.getElementById('btn-ug-decode'),
    btnUgBurn: document.getElementById('btn-ug-burn'),
    btnCloseUgNews: document.getElementById('btn-close-ug-news'),
    btnBookControl: document.getElementById('btn-book-control'),
    screenBookControl: document.getElementById('screen-book-control'),
    bookKeywordsBar: document.getElementById('book-keywords-bar'),
    bookShipmentBody: document.getElementById('book-shipment-body'),
    btnCloseBookControl: document.getElementById('btn-close-book-control'),
    btnStateWrits: document.getElementById('btn-state-writs'),
    screenStateWrits: document.getElementById('screen-state-writs'),
    stateWritsBody: document.getElementById('state-writs-body'),
    btnCloseStateWrits: document.getElementById('btn-close-state-writs'),
    btnArtArchive: document.getElementById('btn-art-archive'),
    screenArtArchive: document.getElementById('screen-art-archive'),
    artArchiveBody: document.getElementById('art-archive-body'),
    btnCloseArtArchive: document.getElementById('btn-close-art-archive'),
    manualBook: document.getElementById('manual-book'),
    manualDayNum: document.getElementById('manual-day-num'),
    btnCloseManual: document.getElementById('btn-close-manual'),
    manualContent: document.getElementById('manual-content'),

    stampTray: document.getElementById('stamp-tray'),
    btnToggleStamps: document.getElementById('btn-toggle-stamps'),
    btnStampApprove: document.getElementById('btn-stamp-approve'),
    btnStampDeny: document.getElementById('btn-stamp-deny'),

    enddayTitle: document.getElementById('endday-title'),
    enddaySubtitle: document.getElementById('endday-subtitle'),
    ledgerPrev: document.getElementById('ledger-prev'),
    ledgerCorrectCount: document.getElementById('ledger-correct-count'),
    ledgerSalary: document.getElementById('ledger-salary'),
    ledgerBonus: document.getElementById('ledger-bonus'),
    ledgerFineCount: document.getElementById('ledger-fine-count'),
    ledgerFines: document.getElementById('ledger-fines'),
    ledgerDamageRow: document.getElementById('ledger-damage-row'),
    ledgerDamage: document.getElementById('ledger-damage'),
    ledgerRent: document.getElementById('ledger-rent'),
    ledgerFood: document.getElementById('ledger-food'),
    chkPayFood: document.getElementById('chk-pay-food'),
    ledgerHeatRow: document.getElementById('ledger-heat-row'),
    ledgerHeat: document.getElementById('ledger-heat'),
    chkPayHeat: document.getElementById('chk-pay-heat'),
    ledgerTotal: document.getElementById('ledger-total'),
    enddayStatusMsg: document.getElementById('endday-status-msg'),
    btnNextDay: document.getElementById('btn-next-day'),
    enddayMobileTabs: document.getElementById('endday-mobile-tabs'),
    enddayMobileBalance: document.getElementById('endday-mobile-balance'),
    btnNextDayMobile: document.getElementById('btn-next-day-mobile'),
    homeLobbyNews: document.getElementById('home-lobby-news'),
    homeFamilyChatBox: document.getElementById('home-family-chat-box'),
    homeMailboxList: document.getElementById('home-mailbox-list'),
    blackmarketStashSection: document.getElementById('blackmarket-stash-section'),
    blackmarketStashList: document.getElementById('blackmarket-stash-list'),
    bmHeatVal: document.getElementById('bm-heat-val'),
    houseUpgradeBox: document.getElementById('house-upgrade-box'),
    secondFamilyBox: document.getElementById('second-family-box'),
    btnRestartFromEnd: document.getElementById('btn-restart-from-end'),
    familyMembersList: document.getElementById('family-members-list'),
    familyCrisesList: document.getElementById('family-crises-list'),
    shopItemsList: document.getElementById('shop-items-list')
  };

  // --- FERRAMENTAS DESBLOQUEADAS (AUTO + COMPRADAS) ---
  function getUnlockedUpgrades(dayNum = state.day) {
    const set = new Set(state.boughtUpgrades);
    window.GameData.SHOP_CATALOG.forEach(item => {
      if (item.autoDay !== null && dayNum >= item.autoDay) {
        set.add(item.id);
      }
    });
    return set;
  }

  function hasUpgrade(id) {
    return getUnlockedUpgrades().has(id);
  }

  function hasEvent(eventId) {
    if (!state.dayConfig) return false;
    const list = state.dayConfig.activeEvents || (state.dayConfig.event ? [state.dayConfig.event] : []);
    return list.some(e => e && e.id === eventId);
  }

  function consumePower(cost) {
    if (state.day < 96) return true; // Semana 20+: Racionamento de energia
    if (state.power < cost) {
      window.RetroAudio.playEmptyClick();
      setStatus(`<strong>⚡ SEM ENERGIA (${state.power}%)!</strong> Clique em <strong>⚡ MANIVELA</strong> para recarregar o gerador!`, 'match-found');
      return false;
    }
    state.power = Math.max(0, state.power - cost);
    updateHUD();
    return true;
  }

  function crankGenerator() {
    if (state.day < 96 || state.dayEnded) return;
    window.RetroAudio.playScale();
    state.power = Math.min(100, state.power + 22);
    updateHUD();
    setStatus(`<strong>⚡ GERADOR MANUAL:</strong> Energia recarregada para <strong>${state.power}%</strong>!`, 'no-match');
  }

  function tryRecalibrateGadget(id) {
    if (state.jammedGadget !== id) return false;
    if (state.recalibrating) return true;
    state.recalibrating = true;
    window.RetroAudio.playClick();
    setStatus('<strong>🔧 RECALIBRANDO EQUIPAMENTO...</strong> Aguarde 2,8s (a fila continua perdendo paciência!)', 'match-found');
    updateGadgetButtons();
    setTimeout(() => {
      state.jammedGadget = null;
      state.recalibrating = false;
      window.RetroAudio.playMatchOk();
      setStatus('<strong>✓ EQUIPAMENTO RECALIBRADO!</strong> Pronto para uso.', 'no-match');
      updateGadgetButtons();
    }, 2800);
    return true;
  }

  function updateGadgetButtons() {
    const hasCit = Boolean(state.currentCitizen) && !state.dayEnded;
    const unlocked = getUnlockedUpgrades();

    // Revelação progressiva: só mostra botões que o jogador JÁ desbloqueou/comprou!
    const configure = (btn, id, baseLabel) => {
      if (!btn) return;
      if (unlocked.has(id)) {
        btn.classList.remove('hidden');
        const isJammed = state.jammedGadget === id;
        btn.disabled = !hasCit || (isJammed && state.recalibrating);
        btn.classList.toggle('jammed', isJammed);
        btn.textContent = isJammed ? (state.recalibrating ? '🔧 ...' : '🔧 TRAVADO') : baseLabel;
        btn.title = isJammed ? 'Equipamento superaquecido! Clique para recalibrar (2,8s)' : baseLabel;
      } else {
        btn.classList.add('hidden');
        btn.disabled = true;
        btn.classList.remove('jammed');
      }
    };

    // Mala: só aparece quando desbloqueada (Sem 3 / Dia 11 ou Loja)
    if (unlocked.has('luggage')) {
      els.btnGadgetLuggage.classList.remove('hidden');
      const citHasBag = hasCit && state.currentCitizen.hasLuggage;
      els.btnGadgetLuggage.disabled = !citHasBag;
      els.btnGadgetLuggage.textContent = hasCit ? (citHasBag ? '💼 MALA' : 'SEM MALA') : '💼 MALA';
      els.btnGadgetLuggage.title = citHasBag ? 'Inspecionar bagagem do cidadão' : 'Este cidadão não trouxe mala';
    } else {
      els.btnGadgetLuggage.classList.add('hidden');
      els.btnGadgetLuggage.disabled = true;
    }
    if (els.boothLuggageBadge) {
      els.boothLuggageBadge.classList.toggle('hidden', !(unlocked.has('luggage') && hasCit && state.currentCitizen.hasLuggage));
    }

    // Esteira de Bagagens (Semana 3+ / Dia 11+ com cota crescente!)
    if (els.btnGadgetBelt) {
      const bQuota = (state.dayConfig && state.dayConfig.baggageQuota) || 0;
      const showBelt = bQuota > 0;
      els.btnGadgetBelt.classList.toggle('hidden', !showBelt);
      els.btnGadgetBelt.disabled = !showBelt || state.dayEnded;
      els.btnGadgetBelt.textContent = `🚚 ${state.baggageDoneToday}/${bQuota}`;
      els.btnGadgetBelt.title = `Esteira de Bagagens: ${state.baggageDoneToday}/${bQuota} malas verificadas hoje`;
    }

    configure(els.btnGadgetXray, 'xray', '☢️ RAIO-X');
    configure(els.btnGadgetUv, 'uv', '🔦 UV [U]');
    configure(els.btnGadgetScale, 'scale', '⚖️ PESAR');
    configure(els.btnGadgetFp, 'fingerprint', '🧬 DIGITAL');
    configure(els.btnGadgetPhone, 'phone', '☎️ LIGAR');
    configure(els.btnGadgetThermo, 'thermometer', '🌡️ FEBRE');
    configure(els.btnGadgetPolygraph, 'polygraph', '🎙️ POLÍGRAFO');

    // === 6 NOVOS EQUIPAMENTOS + 2 CARIMBOS ESPECIAIS (SEMANAS AVANÇADAS) ===
    const wkNow = (state.dayConfig && state.dayConfig.week) || 1;
    const cit = state.currentCitizen;
    if (els.btnPneumaticTube) {
      const showSup = wkNow >= 8 && hasCit && cit.needsSupervisorSign && !cit.supervisorSigned;
      els.btnPneumaticTube.classList.toggle('hidden', !showSup);
      els.btnPneumaticTube.disabled = !showSup;
    }
    if (els.btnGateCam) {
      const showGate = wkNow >= 8 && hasCit && Boolean(cit.vehicleInfo);
      els.btnGateCam.classList.toggle('hidden', !showGate);
      els.btnGateCam.disabled = !showGate;
    }
    if (els.btnRfidReader) {
      const showRfid = wkNow >= 10;
      els.btnRfidReader.classList.toggle('hidden', !showRfid);
      els.btnRfidReader.disabled = !showRfid || !hasCit;
    }
    if (els.btnThermalSeal) {
      const showTherm = wkNow >= 11;
      els.btnThermalSeal.classList.toggle('hidden', !showTherm);
      els.btnThermalSeal.disabled = !showTherm || !hasCit;
    }
    if (els.btnDeathRegistry) {
      const showDeath = wkNow >= 8;
      els.btnDeathRegistry.classList.toggle('hidden', !showDeath);
      els.btnDeathRegistry.disabled = !showDeath || !hasCit;
    }
    if (els.btnBoothShock) {
      const hasShock = Array.isArray(state.illegalBoothMods) && state.illegalBoothMods.includes('desk_shock');
      els.btnBoothShock.classList.toggle('hidden', !hasShock);
      els.btnBoothShock.disabled = !hasShock || !hasCit;
    }
    // 🛠️ 20 Novos Equipamentos Físicos Progressivos na Barra do Guichê (Semanas 13–32+)
    if (window.AdvancedSystems && window.AdvancedSystems.EXTRA_PHYSICAL_GADGETS) {
      const noCitNeeded = new Set(['exhaust', 'extinguisher', 'shredder', 'spray', 'battery', 'energy_coffee']);
      window.AdvancedSystems.EXTRA_PHYSICAL_GADGETS.forEach(g => {
        const btn = document.getElementById(g.btnId);
        if (!btn) return;
        const unlockedW = wkNow >= g.week;
        btn.classList.toggle('hidden', !unlockedW);
        const usedDaily = (g.id === 'battery' && state.batteryUsedToday) || (g.id === 'energy_coffee' && state.energyCoffeeUsedToday);
        btn.disabled = !unlockedW || state.dayEnded || usedDaily || (!noCitNeeded.has(g.id) && !hasCit);
      });
    }
    if (els.btnStampQuarantine) els.btnStampQuarantine.classList.toggle('hidden', wkNow < 9);
    if (els.btnStampConfiscate) els.btnStampConfiscate.classList.toggle('hidden', wkNow < 9);
    if (els.btnBookControl) {
      const pendingBooks = (state.bookShipmentsToday || []).filter(b => !b.resolved).length;
      const showBooks = wkNow >= 10;
      els.btnBookControl.classList.toggle('hidden', !showBooks);
      els.btnBookControl.disabled = !showBooks || state.dayEnded;
      els.btnBookControl.textContent = `📚 LIVROS (${pendingBooks})`;
    }
    if (els.btnStateWrits) {
      const pendingWrits = (state.stateWritsToday || []).filter(w => !w.resolved).length;
      const showWrits = wkNow >= 16;
      els.btnStateWrits.classList.toggle('hidden', !showWrits);
      els.btnStateWrits.disabled = !showWrits || state.dayEnded;
      els.btnStateWrits.textContent = `⚖️ MANDADOS (${pendingWrits})`;
    }
    if (els.btnArtArchive) {
      const pendingArts = (state.artShipmentsToday || []).filter(a => !a.resolved).length;
      const showArts = wkNow >= 8;
      els.btnArtArchive.classList.toggle('hidden', !showArts);
      els.btnArtArchive.disabled = !showArts || state.dayEnded;
      els.btnArtArchive.textContent = `🖼️ ARTES (${pendingArts})`;
    }

    // Teste Cívico (só aparece a partir do Dia 56 / Semana 12)
    if (els.btnGadgetCivic) {
      const civicUnlocked = state.day >= 56;
      els.btnGadgetCivic.classList.toggle('hidden', !civicUnlocked);
      els.btnGadgetCivic.disabled = !civicUnlocked || !hasCit;
      els.btnGadgetCivic.textContent = '🕵️ CÍVICO';
      const spyAlert = civicUnlocked && hasCit && unlocked.has('spy_radar') && state.currentCitizen.issueType === 'spy_infiltrator';
      els.btnGadgetCivic.classList.toggle('spy-alert', spyAlert);
    }

    // 🎩 Tirar Disfarce (Sem. 14+ / Dia 66+)
    if (els.btnGadgetDisguise) {
      const showDisg = state.day >= 66;
      const canRemove = showDisg && hasCit && state.currentCitizen.hasDisguise && !state.currentCitizen.disguiseRemoved;
      els.btnGadgetDisguise.classList.toggle('hidden', !showDisg);
      els.btnGadgetDisguise.disabled = !canRemove;
      els.btnGadgetDisguise.classList.toggle('spy-alert', canRemove);
    }
    // 🔊 Analisador de Sotaque (Sem. 24+ / Dia 116+)
    if (els.btnGadgetAccent) {
      const showAcc = state.day >= 116;
      els.btnGadgetAccent.classList.toggle('hidden', !showAcc);
      els.btnGadgetAccent.disabled = !showAcc || !hasCit;
    }
    // 🧪 Reagente Químico (Sem. 25+ / Dia 121+ — 3/dia)
    if (els.btnGadgetChem) {
      const showChem = state.day >= 121;
      els.btnGadgetChem.classList.toggle('hidden', !showChem);
      els.btnGadgetChem.disabled = !showChem || !hasCit || state.chemReagentLeft <= 0;
      els.btnGadgetChem.textContent = `🧪 REAGENTE (${state.chemReagentLeft})`;
    }
    // 🔍 Lupa de Microimpressão (Sem. 26+ / Dia 126+)
    if (els.btnGadgetLoupe) {
      const showLoupe = state.day >= 126;
      els.btnGadgetLoupe.classList.toggle('hidden', !showLoupe);
      els.btnGadgetLoupe.disabled = !showLoupe || !hasCit;
    }
    // 📋 Histórico de RGs do Turno (Sem. 27+ / Dia 131+)
    if (els.btnGadgetHistory) {
      const showHist = state.day >= 131;
      els.btnGadgetHistory.classList.toggle('hidden', !showHist);
      els.btnGadgetHistory.disabled = !showHist;
    }
    if (els.btnGadgetMirror) {
      const showMir = state.day >= 96;
      els.btnGadgetMirror.classList.toggle('hidden', !showMir);
      els.btnGadgetMirror.disabled = !showMir || !hasCit;
    }
    if (els.btnGadgetDisinfect) {
      const showDis = state.day >= 141;
      const needDis = showDis && hasCit && state.currentCitizen.dirtyDocs && !state.currentCitizen.docsDisinfected;
      els.btnGadgetDisinfect.classList.toggle('hidden', !showDis);
      els.btnGadgetDisinfect.disabled = !needDis;
      els.btnGadgetDisinfect.classList.toggle('spy-alert', needDis);
    }
    if (els.btnGadgetClimate) {
      const hasExtTemp = Boolean(state.dayConfig && state.dayConfig.advCfg && state.dayConfig.advCfg.extremeTemp);
      els.btnGadgetClimate.classList.toggle('hidden', !hasExtTemp);
      els.btnGadgetClimate.disabled = !hasExtTemp || state.climatePaidToday || state.money < 15;
      els.btnGadgetClimate.textContent = state.climatePaidToday ? '✓ CLIMA OK' : '🔥 CLIMA (-R$15)';
    }
    if (els.btnGadgetFiscalStamp) {
      const showFis = state.day >= 156;
      const needFis = showFis && hasCit && state.currentCitizen.requiresFiscalStamp && !state.currentCitizen.fiscalStamped;
      els.btnGadgetFiscalStamp.classList.toggle('hidden', !showFis);
      els.btnGadgetFiscalStamp.disabled = !needFis;
      els.btnGadgetFiscalStamp.classList.toggle('spy-alert', needFis);
    }
    if (els.btnGadgetZoom) {
      const showZ = state.day >= 71;
      els.btnGadgetZoom.classList.toggle('hidden', !showZ);
      els.btnGadgetZoom.disabled = !showZ || !hasCit;
    }
    if (els.btnDelegateIntern) {
      const showI = Boolean(state.hasIntern);
      els.btnDelegateIntern.classList.toggle('hidden', !showI);
      els.btnDelegateIntern.disabled = !showI || !hasCit || state.internUsedToday;
      els.btnDelegateIntern.textContent = state.internUsedToday ? '🤖 USADO' : '🤖 ESTAGIÁRIO';
    }
    if (els.btnUsePills) {
      const hasP = (state.pills || 0) > 0;
      els.btnUsePills.classList.toggle('hidden', !hasP);
      els.btnUsePills.disabled = !hasP || state.dayEnded;
      els.btnUsePills.textContent = `💊 CALMANTE (${state.pills || 0})`;
    }
    if (els.btnUseBooze) {
      const hasB = (state.booze || 0) > 0;
      els.btnUseBooze.classList.toggle('hidden', !hasB);
      els.btnUseBooze.disabled = !hasB || state.dayEnded;
      els.btnUseBooze.textContent = `🥃 PINGA (${state.booze || 0})`;
    }

    // Manivela do Gerador (Semana 20+ / Dia 96+)
    if (els.btnGadgetCrank) {
      const powerMode = state.day >= 96;
      els.btnGadgetCrank.classList.toggle('hidden', !powerMode);
      els.btnGadgetCrank.disabled = !powerMode || state.dayEnded;
      els.btnGadgetCrank.classList.toggle('spy-alert', powerMode && state.power <= 25);
    }

    // Console de Investigação Endgame (20 ferramentas — desbloqueia 1 por semana a partir da Semana 23 / Dia 111!)
    if (els.btnGadgetEndgame) {
      const curWeek = (state.dayConfig && state.dayConfig.week) || Math.floor((state.day - 1) / 5) + 1;
      const unlockedEndgameCount = (window.GameData.ENDGAME_TOOLS || []).filter(t => curWeek >= t.unlockWeek).length;
      const showEndgame = unlockedEndgameCount > 0;
      els.btnGadgetEndgame.classList.toggle('hidden', !showEndgame);
      els.btnGadgetEndgame.disabled = !showEndgame || !hasCit;
      els.btnGadgetEndgame.textContent = `🧪 ENDGAME (${unlockedEndgameCount})`;
    }

    // Câmara de Gás Embutida na Cabine (desbloqueada via 🏛️ Governo ≥ 65% na Loja!)
    if (els.btnGadgetGas) {
      const hasGas = unlocked.has('gas_chamber');
      els.btnGadgetGas.classList.toggle('hidden', !hasGas);
      els.btnGadgetGas.disabled = !hasGas || !hasCit || state.gasCharges <= 0;
      els.btnGadgetGas.textContent = `☠️ GÁS (${state.gasCharges})`;
      els.btnGadgetGas.classList.toggle('spy-alert', hasGas && state.duelActive && state.gasCharges > 0);
    }

    // Guarda: só aparece a partir da Semana 2 (Dia 6+, quando entram extorsionários/contrabando)
    const guardUnlocked = state.day >= 6;
    els.btnGadgetGuard.classList.toggle('hidden', !guardUnlocked);
    const isGuardStrike = hasEvent('guard_strike');
    if (guardUnlocked) {
      if (state.copBoycottToday) {
        els.btnGadgetGuard.disabled = true;
        els.btnGadgetGuard.textContent = '👮 BOICOTE!';
        els.btnGadgetGuard.title = 'Polícia boicotou seu guichê hoje por você recusar propina!';
      } else if (isGuardStrike) {
        els.btnGadgetGuard.disabled = true;
        els.btnGadgetGuard.textContent = '🪧 GREVE!';
        els.btnGadgetGuard.title = 'A Guarda está em greve hoje — use o Revólver [G]!';
      } else {
        els.btnGadgetGuard.disabled = !hasCit;
        els.btnGadgetGuard.textContent = '🚨 GUARDA';
        els.btnGadgetGuard.title = 'Chamar a Guarda contra Extorsão / Contrabando';
      }
    }

    // Oculta a barra inteira se nenhum equipamento estiver visível ainda (Dia 1 limpo!)
    if (els.gadgetsBar) {
      const anyVisible = Array.from(els.gadgetsBar.querySelectorAll('.gadget-btn'))
        .some(b => !b.classList.contains('hidden'));
      els.gadgetsBar.classList.toggle('hidden', !anyVisible);
    }

    // Régua de Altura na parede (só quando desbloqueada)
    if (els.heightRulerOverlay) {
      els.heightRulerOverlay.classList.toggle('hidden', !unlocked.has('height_ruler'));
    }

    els.boothArmorBadge.classList.toggle('hidden', !unlocked.has('armored_glass'));

    // Gaveta do Revólver
    const hasGun = unlocked.has('gun_drawer');
    els.gunDrawer.classList.toggle('hidden', !hasGun);
    els.gunAmmoCount.textContent = `BALAS: ${state.ammo}`;
    els.btnEquipGun.disabled = !hasGun || !hasCit;
    els.btnEquipGun.textContent = state.gunArmed ? '🔫 GUARDAR ARMA' : '🔫 SACAR ARMA';
    els.btnEquipGun.classList.toggle('armed', state.gunArmed);

    // Botão rápido de Revólver na barra de equipamentos (essencial no Modo Celular durante duelos!)
    if (els.btnGadgetGunQuick) {
      els.btnGadgetGunQuick.classList.toggle('hidden', !(hasGun && mobileMode));
      els.btnGadgetGunQuick.disabled = !hasGun || !hasCit;
      els.btnGadgetGunQuick.textContent = state.gunArmed ? `🔫 ATIRE (${state.ammo})` : `🔫 ARMA (${state.ammo})`;
      els.btnGadgetGunQuick.classList.toggle('spy-alert', state.duelActive);
    }

    if (els.btnMobileReturn) {
      els.btnMobileReturn.disabled = els.btnReturnDocs.disabled;
    }

    // Chat de interrogatório livre
    if (els.citizenChatInput && els.btnChatSend) {
      els.citizenChatInput.disabled = !hasCit;
      els.btnChatSend.disabled = !hasCit;
    }

    // Badge do botão IA no topo
    if (els.btnAiConfig && window.AIEngine) {
      const ready = window.AIEngine.isReady();
      els.btnAiConfig.textContent = ready ? '🤖 IA: ON' : '🤖 IA: OFF';
      els.btnAiConfig.classList.toggle('ai-active', ready);
    }
  }

  // --- PERSISTÊNCIA ---
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.day === 'number' && typeof parsed.money === 'number') {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function buildSavePayload() {
    let existingFrontier = null;
    try {
      const prevRaw = localStorage.getItem(SAVE_KEY);
      if (prevRaw) {
        const prevObj = JSON.parse(prevRaw);
        if (prevObj && prevObj.frontier) existingFrontier = prevObj.frontier;
      }
    } catch (_) {}
    if (existingFrontier) existingFrontier.credits = state.money;
    return {
      frontier: existingFrontier,
      day: state.day,
      money: state.money,
      health: state.health,
      sanity: state.sanity,
      ammo: state.ammo,
      gasCharges: state.gasCharges,
      govRep: state.govRep,
      outlawRep: state.outlawRep,
      rebelFactionRep: state.rebelFactionRep,
      cultRep: state.cultRep,
      activeLaws: state.activeLaws,
      extraWarCountries: state.extraWarCountries,
      blackMarketStash: state.blackMarketStash,
      bmHeat: state.bmHeat,
      houseLevel: state.houseLevel,
      escortVisits: state.escortVisits,
      hasSecondFamily: state.hasSecondFamily,
      prestigeLevel: state.prestigeLevel,
      prestigeSkills: state.prestigeSkills,
      skillPoints: state.skillPoints,
      frontierPost: state.frontierPost,
      generation: state.generation,
      weeklyContract: state.weeklyContract,
      globalVoted: state.globalVoted,
      delayedConsequences: state.delayedConsequences,
      calibrationPaid: state.calibrationPaid,
      salaryCutDays: state.salaryCutDays,
      escapedCriminals: state.escapedCriminals,
      cityChaos: state.cityChaos,
      rivalScore: state.rivalScore,
      storyArcs: state.storyArcs,
      hasSecretBasement: state.hasSecretBasement,
      basementCash: state.basementCash,
      insiderTipStock: state.insiderTipStock,
      pirateRadioBmBoost: state.pirateRadioBmBoost,
      museumCriminals: state.museumCriminals,
      museumContraband: state.museumContraband,
      unlockedEndings: state.unlockedEndings,
      bestArcadeStreak: state.bestArcadeStreak,
      guardDogLevel: state.guardDogLevel,
      dogFedToday: state.dogFedToday,
      pills: state.pills,
      booze: state.booze,
      addiction: state.addiction,
      auctionQueue: state.auctionQueue,
      sectorChief: state.sectorChief,
      hiredStaff: state.hiredStaff,
      frozenBankCash: state.frozenBankCash,
      frozenBankDays: state.frozenBankDays,
      hasHealthInsurance: state.hasHealthInsurance,
      injuredBlur: state.injuredBlur,
      factionMission: state.factionMission,
      criminalVaultKeys: state.criminalVaultKeys,
      nationalDecree: state.nationalDecree,
      weekCorrectSum: state.weekCorrectSum,
      weekCitationsSum: state.weekCitationsSum,
      nextPeddlerDay: state.nextPeddlerDay,
      peddlerSalaryBonus: state.peddlerSalaryBonus,
      peddlerDuelBonusMs: state.peddlerDuelBonusMs,
      peddlerDecors: state.peddlerDecors,
      shortStocks: state.shortStocks,
      hasTenant: state.hasTenant,
      courses: state.courses,
      vehicleLevel: state.vehicleLevel,
      dietTier: state.dietTier,
      govLoan: state.govLoan,
      bribeNewspaperNext: state.bribeNewspaperNext,
      hasIntern: state.hasIntern,
      careerHistory: state.careerHistory,
      businesses: state.businesses,
      thermosCoffeeReady: state.thermosCoffeeReady,
      worldEvent: state.worldEvent,
      nextWorldEventDay: state.nextWorldEventDay,
      lastWorldEventId: state.lastWorldEventId,
      heirTrait: state.heirTrait,
      diaryLog: state.diaryLog,
      wallSafeOpenedWeek: state.wallSafeOpenedWeek,
      condoFeeDelta: state.condoFeeDelta,
      radioStation: state.radioStation,
      regimeCollapsedCount: state.regimeCollapsedCount,
      offshoreCash: state.offshoreCash,
      informants: state.informants,
      hasDocFactory: state.hasDocFactory,
      politicalRank: state.politicalRank,
      foreclosureProps: state.foreclosureProps,
      combatTrained: state.combatTrained,
      hasCriminalLawyer: state.hasCriminalLawyer,
      fxWallet: state.fxWallet,
      fxPrices: state.fxPrices,
      illegalBoothMods: state.illegalBoothMods,
      familyDecisions: state.familyDecisions,
      ministerClues: state.ministerClues,
      ministerExposed: state.ministerExposed,
      dynastyRelics: state.dynastyRelics,
      pamphletDrawer: (state.pamphletDrawer || []).slice(0, 30),
      pinnedPosters: (state.pinnedPosters || []).slice(0, 14),
      unionPower: state.unionPower,
      hasArtGallery: state.hasArtGallery,
      hasBookPress: state.hasBookPress,
      escapePlanStage: state.escapePlanStage,
      homeSecurityLevel: state.homeSecurityLevel,
      bakerySawdust: state.bakerySawdust,
      familyLifeInsurance: state.familyLifeInsurance,
      stampInkLab: state.stampInkLab,
      customLaw: state.customLaw,
      hasBodyguard: state.hasBodyguard,
      chiefBribePact: state.chiefBribePact,
      pensionFund: state.pensionFund,
      pensionLockDays: state.pensionLockDays,
      soldStateSecrets: state.soldStateSecrets,
      hasBorderParking: state.hasBorderParking,
      presidentialVotes: state.presidentialVotes,
      subordinateStaff: state.subordinateStaff,
      activeTreaty: state.activeTreaty,
      cryoRejuvenations: state.cryoRejuvenations,
      rareCollections: state.rareCollections,
      bunkerLevel: state.bunkerLevel,
      ngMutators: state.ngMutators,
      careerStats: state.careerStats,
      achievements: state.achievements,
      loanSharkDebt: state.loanSharkDebt,
      stocks: state.stocks,
      stockPrices: state.stockPrices,
      ink: state.ink,
      boughtUpgrades: state.boughtUpgrades,
      trinkets: state.trinkets,
      lastTrinketDay: state.lastTrinketDay,
      boothScars: state.boothScars,
      family: state.family,
      rebelRep: state.rebelRep,
      totalBribesAccepted: state.totalBribesAccepted,
      totalKills: state.totalKills,
      prevStats: state.prevStats
    };
  }

  let cloudSaveTimer = null;
  function syncCloudSave(payload) {
    if (!authSession || !authSession.token) return;
    if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(() => {
      fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save',
          username: authSession.username,
          token: authSession.token,
          save: payload
        })
      }).catch(() => {});
    }, 600);
  }

  function saveProgress() {
    try {
      const payload = buildSavePayload();
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      syncCloudSave(payload);
    } catch (_) {}
  }

  function loadAuthSession() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (raw) authSession = JSON.parse(raw);
    } catch (_) { authSession = null; }
  }

  function refreshContinueButton() {
    const saved = loadSave();
    if (saved && saved.day >= 1) {
      els.savedDayNum.textContent = saved.day;
      els.btnContinueGame.classList.remove('hidden');
    } else {
      els.btnContinueGame.classList.add('hidden');
    }
  }

  function getMyBoothNumber() {
    return (authSession && authSession.boothNumber) ? String(authSession.boothNumber) : '04';
  }

  function applyBoothNumberToUI() {
    const loggedBooth = (authSession && authSession.boothNumber) ? String(authSession.boothNumber) : null;
    const bNum = loggedBooth || '04';
    document.title = `PLEASE, REGISTER! — Posto de Registro nº ${bNum}`;
    const wallSign = document.querySelector('.booth-wall-sign');
    if (wallSign) wallSign.innerHTML = `GUICHÊ ${bNum}<br /><span>CHORAR DÁ MULTA</span>`;
    const corrSign = document.querySelector('.corridor-sign');
    if (corrSign) corrSign.textContent = `← ENTRADA · GUICHÊ ${bNum}`;
    const subTitle = document.querySelector('.game-subtitle');
    if (subTitle) subTitle.textContent = `DEPARTAMENTO CENTRAL DE REGISTRO CIVIL — GUICHÊ ${bNum}`;
    const titleBrief = document.getElementById('title-booth-briefing');
    if (titleBrief) {
      titleBrief.innerHTML = loggedBooth
        ? `Você foi convocado como <strong>Oficial de Registro</strong> no <strong>Guichê ${loggedBooth}</strong>.`
        : `Você foi convocado como <strong>Oficial de Registro</strong>. Entre ou cadastre-se abaixo para receber seu <strong>Guichê exclusivo</strong> (ou jogue como convidado no Guichê 04).`;
    }
    const endSub = document.getElementById('endday-subtitle');
    if (endSub) endSub.textContent = `FECHAMENTO DE CAIXA — GUICHÊ ${bNum}`;
    document.querySelectorAll('.dynamic-booth-num').forEach(el => {
      el.textContent = bNum;
    });
  }

  function updateAuthUI(cloudReady = true) {
    const logged = Boolean(authSession && authSession.username);
    const bNum = getMyBoothNumber();
    if (els.authLoggedOut) els.authLoggedOut.classList.toggle('hidden', logged);
    if (els.authLoggedIn) els.authLoggedIn.classList.toggle('hidden', !logged);
    if (els.authUserDisplay && logged) {
      els.authUserDisplay.textContent = `${(authSession.displayName || authSession.username).toUpperCase()} · GUICHÊ ${bNum}`;
    }
    if (els.hudUserBadge && els.hudUserName) {
      els.hudUserBadge.classList.toggle('hidden', !logged);
      if (logged) els.hudUserName.textContent = `${authSession.displayName || authSession.username} (G-${bNum})`;
    }
    if (els.authSyncNote && logged) {
      els.authSyncNote.textContent = cloudReady
        ? `☁️ Guichê exclusivo #${bNum} — progresso sincronizado entre PC e Celular!`
        : `💾 Guichê exclusivo #${bNum} ativo!`;
    }
    applyBoothNumberToUI();
  }

  async function handleAuth(action) {
    const username = (els.authUsername && els.authUsername.value || '').trim();
    const password = (els.authPassword && els.authPassword.value || '');
    if (els.authStatus) {
      els.authStatus.className = 'auth-status';
      els.authStatus.textContent = action === 'register' ? 'Criando conta...' : 'Entrando...';
    }
    try {
      const body = { action, username, password };
      if (action === 'register') {
        const localSaved = loadSave();
        if (localSaved) body.save = localSaved;
      }
      const resp = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        if (els.authStatus) {
          els.authStatus.className = 'auth-status err';
          els.authStatus.textContent = data.error || 'Não foi possível conectar ao servidor de contas.';
        }
        return;
      }
      authSession = {
        username: data.username,
        displayName: data.displayName || data.username,
        boothNumber: data.boothNumber || '04',
        token: data.token
      };
      try { localStorage.setItem(AUTH_KEY, JSON.stringify(authSession)); } catch (_) {}
      if (data.save && typeof data.save === 'object') {
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(data.save)); } catch (_) {}
      }
      refreshContinueButton();
      updateAuthUI(Boolean(data.cloud));
      window.RetroAudio.playMatchOk();
    } catch (_) {
      if (els.authStatus) {
        els.authStatus.className = 'auth-status err';
        els.authStatus.textContent = 'Servidor de contas indisponível neste ambiente. Você pode jogar normalmente sem conta!';
      }
    }
  }

  async function claimIncomingGifts() {
    if (!authSession || !authSession.token) return;
    try {
      const resp = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'claim_gifts',
          username: authSession.username,
          token: authSession.token
        })
      });
      const data = await resp.json().catch(() => ({}));
      const gifts = Array.isArray(data.gifts) ? data.gifts : [];
      if (!gifts.length) return;
      const msgs = [];
      gifts.forEach(g => {
        const senderTag = `Diretor ★P${g.fromPrestige} [GUICHÊ ${g.fromBooth}] ${g.fromName}`;
        if (g.giftType === 'money') {
          state.money += 60;
          msgs.push(`💵 ${senderTag} enviou +R$ 60!`);
        } else if (g.giftType === 'supplies') {
          state.ammo += 3;
          state.gasCharges += 1;
          msgs.push(`📦 ${senderTag} enviou +3 Balas e +1 Gás!`);
        } else if (g.giftType === 'clean_heat') {
          state.bmHeat = Math.max(0, (state.bmHeat || 0) - 25);
          changeFactionRep(10, 0);
          msgs.push(`🧼 ${senderTag} abafou sua ficha (-25% Calor / +10% GOV)!`);
        } else if (g.giftType === 'meds') {
          state.health = Math.min(100, state.health + 25);
          state.sanity = Math.min(100, state.sanity + 25);
          msgs.push(`☕ ${senderTag} enviou +25% ❤️ Saúde e +25% 🧠 Sanidade!`);
        } else if (g.giftType === 'prank_drunk') {
          const drunk = window.CitizenGenerator.generateCitizen(state.dayConfig, { unlockedSet: getUnlockedUpgrades(), forceExtortion: true });
          drunk.greeting = `🍺 [PRESENTE DE GREGO DE ${g.fromName.toUpperCase()}]: Ei! Seu colega do Guichê ${g.fromBooth} me mandou aqui bêbado pra te dar trabalho!`;
          state.queue.unshift(drunk);
          renderQueue();
          msgs.push(`😈 [SABOTAGEM] ${g.fromName} (Guichê ${g.fromBooth}) mandou um BÊBADO VIOLENTO pra sua fila!`);
        } else if (g.giftType === 'prank_inspector') {
          const insp = window.CitizenGenerator.generateCitizen(state.dayConfig, { unlockedSet: getUnlockedUpgrades(), forceAuditorTrap: true });
          insp.greeting = `🕵️ [PRESENTE DE GREGO DE ${g.fromName.toUpperCase()}]: Denúncia anônima do Guichê ${g.fromBooth}! Auditoria surpresa agora!`;
          state.queue.unshift(insp);
          renderQueue();
          msgs.push(`😈 [SABOTAGEM] ${g.fromName} (Guichê ${g.fromBooth}) mandou um FISCAL DA CORREGEDORIA pra sua fila!`);
        }
      });
      saveProgress();
      updateHUD();
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🎁 AJUDA DE PRESTÍGIO RECEBIDA:</strong> ${msgs.join(' | ')}`, 'no-match');
    } catch (_) {}
  }

  async function sendPrestigeHelp(targetUsernameKey, targetDisplay, giftType) {
    if (!authSession || !authSession.token) return;
    try {
      const resp = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send_help',
          username: authSession.username,
          token: authSession.token,
          targetUsername: targetUsernameKey,
          giftType
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        if (els.leaderboardStatus) els.leaderboardStatus.textContent = `⚠ ${data.error || 'Erro ao enviar ajuda.'}`;
        return;
      }
      window.RetroAudio.playMatchOk();
      if (els.leaderboardStatus) {
        els.leaderboardStatus.textContent = `✅ Ajuda enviada para ${targetDisplay}! (Total de ajudas enviadas: ${data.helpsGiven})`;
      }
    } catch (_) {}
  }

  function contributeGlobalGoal(count = 1) {
    fetch('/api/account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'global_contrib', amount: count })
    }).catch(() => {});
  }

  function renderGlobalPoliticsBox(gp) {
    if (!els.globalPoliticsBox || !gp) return;
    const votes = gp.votes || { minister: 0, syndicate: 0, rebels: 0 };
    const vMin = Number(votes.minister || 0);
    const vSyn = Number(votes.syndicate || 0);
    const vReb = Number(votes.rebels || 0);
    const totalVotes = Math.max(1, vMin + vSyn + vReb);
    const arrests = Number(gp.arrests || 0);
    const goal = Number(gp.goal || 500);
    const pct = Math.min(100, Math.round((arrests / goal) * 100));
    let leaderLabel = '🏛️ MINISTRO';
    if (vSyn > vMin && vSyn >= vReb) leaderLabel = '☠️ SINDICATO';
    else if (vReb > vMin && vReb > vSyn) leaderLabel = '✊ REBELDES';

    els.globalPoliticsBox.classList.remove('hidden');
    els.globalPoliticsBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <strong style="color:#ffd86b;">🌍 POLÍTICA GLOBAL ONLINE · Líder: ${leaderLabel}</strong>
        <span style="font-size:13px;color:#b8c7ab;">🏛️ ${vMin} (${Math.round((vMin / totalVotes) * 100)}%) · ☠️ ${vSyn} · ✊ ${vReb}</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;">
        <button type="button" class="pixel-btn primary btn-gv" data-cand="minister" style="font-size:6px;padding:3px 6px;" ${state.globalVoted ? 'disabled' : ''}>🏛️ VOTAR MINISTRO</button>
        <button type="button" class="pixel-btn warn-btn btn-gv" data-cand="syndicate" style="font-size:6px;padding:3px 6px;" ${state.globalVoted ? 'disabled' : ''}>☠️ VOTAR SINDICATO</button>
        <button type="button" class="pixel-btn btn-gv" data-cand="rebels" style="font-size:6px;padding:3px 6px;" ${state.globalVoted ? 'disabled' : ''}>✊ VOTAR REBELDES</button>
        ${state.globalVoted ? '<span style="font-size:13px;color:#82f0a9;align-self:center;">✓ Voto registrado!</span>' : ''}
      </div>
      <div style="margin-top:6px;font-size:13px;color:#d6e3cc;">
        🚨 <strong>META COLETIVA GLOBAL:</strong> ${arrests}/${goal} criminosos neutralizados (${pct}%)
        <div style="height:8px;background:#1a1d17;border:1px solid #4d5944;margin-top:3px;">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#f2b749,#78e08f);"></div>
        </div>
      </div>
    `;
    els.globalPoliticsBox.querySelectorAll('.btn-gv').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (state.globalVoted) return;
        const choice = btn.dataset.cand;
        btn.disabled = true;
        try {
          const resp = await fetch('/api/account', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'global_vote', choice })
          });
          const resData = await resp.json().catch(() => ({}));
          if (!resp.ok) {
            btn.disabled = false;
            return;
          }
          state.globalVoted = true;
          saveProgress();
          window.RetroAudio.playStamp();
          if (resData.globalPolitics) renderGlobalPoliticsBox(resData.globalPolitics);
        } catch (_) {
          btn.disabled = false;
        }
      });
    });
  }

  async function openLeaderboardModal() {
    leaderboardReturnScreen = document.querySelector('.modal-screen.active');
    showScreen(els.screenLeaderboard);
    if (els.leaderboardStatus) els.leaderboardStatus.textContent = 'Carregando classificação global...';
    if (els.leaderboardList) els.leaderboardList.innerHTML = '';
    if (els.globalPoliticsBox) els.globalPoliticsBox.classList.add('hidden');
    try {
      const resp = await fetch('/api/account?action=leaderboard');
      const data = await resp.json().catch(() => ({}));
      if (data.globalPolitics) renderGlobalPoliticsBox(data.globalPolitics);
      if (els.dailyLeaderboardBox) {
        const dList = Array.isArray(data.dailyLeaderboard) ? data.dailyLeaderboard : [];
        els.dailyLeaderboardBox.classList.remove('hidden');
        if (dList.length === 0) {
          els.dailyLeaderboardBox.innerHTML = `<strong>🔥 DESAFIO DIÁRIO GLOBAL (${data.dailyDate || 'HOJE'}):</strong> Nenhuma pontuação enviada hoje — seja o 1º!`;
        } else {
          els.dailyLeaderboardBox.innerHTML = `<strong>🔥 TOP DESAFIO DIÁRIO (${data.dailyDate || 'HOJE'}):</strong> ` +
            dList.slice(0, 5).map((r, i) => `#${i + 1} [${r.boothNumber || '04'}] <strong>${r.username}</strong> (${r.score} pts)`).join(' · ');
        }
      }
      const list = Array.isArray(data.leaderboard) ? data.leaderboard : [];
      const myPrestige = state.prestigeLevel || 0;
      if (els.leaderboardStatus) {
        const prestigeHint = myPrestige >= 1
          ? ` · ★ Seu cargo de Prestígio (★P${myPrestige}) libera envio de ajuda aos colegas abaixo!`
          : ' · Alcance Prestígio (★P1+) para enviar ajuda a outros jogadores!';
        els.leaderboardStatus.textContent = data.cloud
          ? `☁️ Ranking Global Online (${list.length} oficiais)${prestigeHint}`
          : `🏅 Ranking (${list.length} oficiais)${prestigeHint}`;
      }
      if (list.length === 0) {
        els.leaderboardList.innerHTML = '<div style="font-size:17px;color:#5a5343;padding:8px;">Nenhum oficial cadastrado ainda. Crie sua conta na tela inicial para aparecer no topo!</div>';
        return;
      }
      els.leaderboardList.innerHTML = '';
      list.forEach((row, idx) => {
        const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
        const isMe = authSession && (row.usernameKey === authSession.username);
        const topCls = idx < 3 ? `top${idx + 1}` : '';
        const bTag = `<span style="color:#f2b749;font-family:var(--font-pixel);font-size:7px;">[GUICHÊ ${row.boothNumber || '04'}]</span>`;
        const titleTag = row.prestige >= 3 ? '★CHANCELER' : (row.prestige === 2 ? '★INSPETOR-CHEFE' : (row.prestige === 1 ? '★DIRETOR' : ''));
        const helpsTag = row.helpsGiven > 0 ? ` <span style="color:#82f0a9;font-size:13px;">(🤝${row.helpsGiven})</span>` : '';

        const el = document.createElement('div');
        el.className = `lb-row ${topCls} ${isMe ? 'me' : ''}`;
        el.innerHTML = `
          <span class="lb-rank">${medal}</span>
          <span>${bTag} <strong>${row.username}</strong> ${titleTag ? `<span style="color:#ffd86b;font-size:12px;">${titleTag}</span>` : ''}${helpsTag}</span>
          <span class="lb-stat">SEM ${row.week} · DIA ${row.day}</span>
          <span class="lb-stat" style="color:#ffe382;">R$ ${row.money}</span>
        `;
        if (authSession && !isMe && row.usernameKey) {
          const helpBar = document.createElement('div');
          helpBar.style.cssText = 'grid-column:1/-1;display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;padding-top:4px;border-top:1px dashed #3e4538;';
          const vipHtml = myPrestige >= 1
            ? `<span style="font-size:13px;color:#c9d4be;align-self:center;">🎁 Diretor:</span>
               <button type="button" class="pixel-btn primary" data-g="money" style="font-size:6px;padding:3px 5px;">💵 +R$60</button>
               <button type="button" class="pixel-btn" data-g="supplies" style="font-size:6px;padding:3px 5px;">📦 +3 Balas/1 Gás</button>
               <button type="button" class="pixel-btn" data-g="clean_heat" style="font-size:6px;padding:3px 5px;">🧼 Abafar Ficha</button>
               <button type="button" class="pixel-btn" data-g="meds" style="font-size:6px;padding:3px 5px;">☕ +25% ❤️/🧠</button>`
            : '';
          const prankHtml = `
            <span style="font-size:13px;color:#ff9e85;align-self:center;">😈 Sabotar:</span>
            <button type="button" class="pixel-btn warn-btn" data-g="prank_drunk" style="font-size:6px;padding:3px 5px;">🍺 Mandar Bêbado</button>
            <button type="button" class="pixel-btn warn-btn" data-g="prank_inspector" style="font-size:6px;padding:3px 5px;">🕵️ Mandar Fiscal</button>
          `;
          helpBar.innerHTML = vipHtml + prankHtml;
          helpBar.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
              btn.disabled = true;
              sendPrestigeHelp(row.usernameKey, row.username, btn.dataset.g);
            });
          });
          el.appendChild(helpBar);
        }
        els.leaderboardList.appendChild(el);
      });
    } catch (_) {
      if (els.leaderboardStatus) els.leaderboardStatus.textContent = 'Não foi possível carregar o Ranking agora.';
    }
  }

  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  }

  // --- UTILITÁRIOS DE UI ---
  function showScreen(screenEl) {
    [els.screenTitle, els.screenNewspaper, els.screenBriefing, els.screenEndday, els.screenEnding, els.screenAiConfig, els.screenHelp, els.screenAchievements, els.screenLeaderboard, els.screenMuseum].forEach(el => {
      if (el) el.classList.remove('active');
    });
    if (screenEl) screenEl.classList.add('active');
  }

  function unlockAchievement(id) {
    if (!Array.isArray(state.achievements)) state.achievements = [];
    if (state.achievements.includes(id)) return;
    const def = (window.GameData.ACHIEVEMENTS_CATALOG || []).find(a => a.id === id);
    state.achievements.push(id);
    saveProgress();
    if (def) {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🏆 CONQUISTA DESBLOQUEADA:</strong> ${def.icon} ${def.name} — ${def.desc}`, 'no-match');
    }
  }

  function renderAchievementsModal() {
    if (!els.achievementsList) return;
    const unlocked = Array.isArray(state.achievements) ? state.achievements : [];
    els.achievementsList.innerHTML = (window.GameData.ACHIEVEMENTS_CATALOG || []).map(a => {
      const ok = unlocked.includes(a.id);
      return `
        <div class="ach-card ${ok ? 'unlocked' : ''}">
          <div class="ach-title">${ok ? a.icon : '🔒'} ${a.name}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
      `;
    }).join('');
  }

  function stopDeskChaos() {
    if (state.chaosTimer) {
      clearTimeout(state.chaosTimer);
      state.chaosTimer = null;
    }
    state.activeChaos = null;
    document.body.classList.remove('hacker-glitch');
    if (els.deskChaosBanner) els.deskChaosBanner.classList.add('hidden');
  }

  function maybeTriggerDeskChaos() {
    if (state.dayEnded || state.activeChaos || !state.currentCitizen) return;
    const week = (state.dayConfig && state.dayConfig.week) || 1;
    if (week < 7 || Math.random() > 0.24) return;

    const pool = [];
    if (week >= 7) pool.push({ id: 'intern', text: '👔 ESTAGIÁRIO (Guichê 05): "Chefe, esse cara trouxe dinamite, aprovo?!"', btn: '🚨 BARRAR!', reward: 15, penMoney: 25, penHp: 0, penSan: 5, ach: 'intern_hero' });
    if (week >= 8) pool.push({ id: 'rat', text: '🐀 RATO NA MESA! Um rato gigante está roendo os documentos oficiais!', btn: '🥾 ESPANTAR!', reward: 5, penMoney: 15, penHp: 0, penSan: 10, ach: 'rat_slayer' });
    if (week >= 12) pool.push({ id: 'fire', text: '🔥 INCÊNDIO / ☣️ GÁS TÓXICO NO ARQUIVO! Fumaça entrando na cabine!', btn: '🧯 EXTINTOR!', reward: 10, penMoney: 10, penHp: 12, penSan: 5, ach: null });
    if (week >= 14) pool.push({ id: 'hacker', text: '⚡ HACKERS NO SISTEMA! Painéis invertidos — reinicie o disjuntor!', btn: '⚡ DISJUNTOR!', reward: 10, penMoney: 15, penHp: 0, penSan: 8, ach: null });
    if (!pool.length) return;

    const ev = pool[Math.floor(Math.random() * pool.length)];
    state.activeChaos = ev;
    if (ev.id === 'hacker') document.body.classList.add('hacker-glitch');
    window.RetroAudio.playDuelAlert();
    if (els.deskChaosText) els.deskChaosText.textContent = ev.text;
    if (els.btnDeskChaosAct) els.btnDeskChaosAct.textContent = ev.btn;
    if (els.deskChaosBanner) els.deskChaosBanner.classList.remove('hidden');

    state.chaosTimer = setTimeout(() => {
      if (state.activeChaos !== ev || state.dayEnded) return;
      stopDeskChaos();
      state.finesToday += ev.penMoney;
      if (ev.penHp) changeHealth(-ev.penHp);
      if (ev.penSan) changeSanity(-ev.penSan);
      printCitation(`CAOS NO GUICHÊ! Você não resolveu a emergência a tempo (-R$ ${ev.penMoney})!`, ev.penMoney);
    }, 6500);
  }

  function resolveDeskChaos() {
    const ev = state.activeChaos;
    if (!ev) return;
    stopDeskChaos();
    state.bonusToday += ev.reward;
    if (ev.id === 'intern') changeFactionRep(3, 0);
    if (ev.ach) unlockAchievement(ev.ach);
    window.RetroAudio.playMatchOk();
    setStatus(`<strong>✅ EMERGÊNCIA RESOLVIDA!</strong> Bônus rápido: <strong>+R$ ${ev.reward}</strong>!`, 'no-match');
    updateHUD();
  }

  function updateHUD() {
    const cfg = state.dayConfig || window.GameData.getDayConfig(state.day);
    if (els.hudWeek) els.hudWeek.textContent = cfg.week || 1;
    if (els.enddayMobileBalance) {
      els.enddayMobileBalance.textContent = `R$ ${state.money}`;
      els.enddayMobileBalance.style.color = state.money < 0 ? '#ff7c74' : '#7ee081';
    }
    els.hudDay.textContent = state.day;
    els.hudDate.textContent = window.GameData.formatDate(cfg.date);
    els.calDayNum.textContent = `${String(cfg.date.d).padStart(2, '0')}/${String(cfg.date.m).padStart(2, '0')}`;
    if (els.calYearNum) els.calYearNum.textContent = cfg.date.y;
    els.manualDayNum.textContent = `${state.day} (SEM ${cfg.week || 1})`;

    const hh = String(Math.floor(state.clockMinutes / 60)).padStart(2, '0');
    const mm = String(state.clockMinutes % 60).padStart(2, '0');
    els.hudClock.textContent = `${hh}:${mm}`;

    els.hudProcessed.textContent = state.processedCount;
    if (els.hudQuotaBadge && els.hudQuotaNum) {
      const q = cfg.minQuota || 0;
      els.hudQuotaBadge.classList.toggle('hidden', q <= 0);
      els.hudQuotaNum.textContent = q;
    }
    if (els.hudBaggageBadge && els.hudBaggageDone && els.hudBaggageQuota) {
      const bq = cfg.baggageQuota || 0;
      els.hudBaggageBadge.classList.toggle('hidden', bq <= 0);
      els.hudBaggageDone.textContent = state.baggageDoneToday;
      els.hudBaggageQuota.textContent = bq;
    }
    els.hudCitations.textContent = state.citationsToday;
    els.hudHealth.textContent = Math.max(0, state.health);
    els.hudSanity.textContent = Math.max(0, state.sanity);
    if (els.hudPowerBadge && els.hudPower) {
      els.hudPowerBadge.classList.toggle('hidden', state.day < 96);
      els.hudPower.textContent = state.power;
    }
    if (els.hudInkBadge && els.hudInk) {
      els.hudInkBadge.classList.toggle('hidden', state.day < 106);
      els.hudInk.textContent = state.ink;
    }
    els.hudMoney.textContent = `R$ ${state.money}`;
    if (els.hudPrestigeBadge && els.hudPrestigeNum) {
      els.hudPrestigeBadge.classList.toggle('hidden', !(state.prestigeLevel > 0));
      els.hudPrestigeNum.textContent = state.prestigeLevel || 0;
    }
    if (els.hudQueueCount) els.hudQueueCount.textContent = state.queue.length;
    if (els.govRepBar && els.govRepVal) {
      els.govRepBar.style.width = `${state.govRep}%`;
      els.govRepVal.textContent = `${state.govRep}%`;
    }
    if (els.outlawRepBar && els.outlawRepVal) {
      els.outlawRepBar.style.width = `${state.outlawRep}%`;
      els.outlawRepVal.textContent = `${state.outlawRep}%`;
    }
    const showExtraFactions = state.day >= 26;
    if (els.factionRowRebel && els.rebelRepBar && els.rebelRepVal) {
      els.factionRowRebel.classList.toggle('hidden', !showExtraFactions);
      els.rebelRepBar.style.width = `${state.rebelFactionRep || 0}%`;
      els.rebelRepVal.textContent = `${state.rebelFactionRep || 0}%`;
    }
    if (els.factionRowCult && els.cultRepBar && els.cultRepVal) {
      els.factionRowCult.classList.toggle('hidden', !showExtraFactions);
      els.cultRepBar.style.width = `${state.cultRep || 0}%`;
      els.cultRepVal.textContent = `${state.cultRep || 0}%`;
    }
    document.body.classList.toggle('low-sanity', state.sanity <= 25);
    document.body.classList.toggle('low-sanity-flicker', state.sanity < 40);
    document.body.classList.toggle('time-afternoon', state.clockMinutes >= 13 * 60 && state.clockMinutes < 16 * 60);
    document.body.classList.toggle('time-dusk', state.clockMinutes >= 16 * 60);
    document.body.classList.toggle('night-shift', Boolean(state.nightShiftMode));
    document.body.classList.toggle('frontier-nuclear', state.frontierPost === 'nuclear');
    document.body.classList.toggle('frontier-airport', state.frontierPost === 'airport');
    document.body.classList.toggle('frontier-underworld', state.frontierPost === 'underworld');
    if (els.boothWeatherLayer && state.worldEvent) {
      els.boothWeatherLayer.classList.toggle('ash', state.worldEvent.id === 'total_war');
      els.boothWeatherLayer.classList.toggle('fallout', state.worldEvent.id === 'nuclear_fallout');
    } else if (els.boothWeatherLayer) {
      els.boothWeatherLayer.classList.remove('ash', 'fallout');
    }
    if (els.boothMedalsStrip) {
      const medalIcons = ['🏅', '🎖️', '⭐', '🏆', '👑', '🛡️', '💎', '🔥'];
      const count = Math.min(8, (state.achievements || []).length);
      els.boothMedalsStrip.textContent = medalIcons.slice(0, count).join('');
    }
    if (els.coffeeSipsCount && els.deskCoffeeMug) {
      els.coffeeSipsCount.textContent = String(Math.max(0, state.coffeeSipsLeft || 0));
      els.deskCoffeeMug.disabled = (state.coffeeSipsLeft || 0) <= 0;
    }
    if (els.pamphletDrawerCount) {
      els.pamphletDrawerCount.textContent = String((state.pamphletDrawer || []).length);
    }

    const activeEvts = (cfg.activeEvents || (cfg.event && cfg.event.badge ? [cfg.event] : [])).filter(e => e && e.badge);
    if (activeEvts.length > 0) {
      els.hudEventBadge.textContent = activeEvts.map(e => e.badge).join(' + ');
      els.hudEventBadge.classList.remove('hidden');
    } else {
      els.hudEventBadge.classList.add('hidden');
    }
  }

  function changeSanity(delta) {
    const effDelta = (delta < 0 && state.heirTrait && state.heirTrait.id === 'iron_nerves')
      ? Math.round(delta * 0.65)
      : delta;
    state.sanity = Math.max(0, Math.min(100, state.sanity + effDelta));
    updateHUD();
    if (state.sanity <= 0 && !state.dayEnded) {
      triggerEnding('insane');
    }
  }

  function changeHealth(delta) {
    state.health = Math.max(0, Math.min(100, state.health + delta));
    updateHUD();
    if (state.health <= 0 && !state.dayEnded) {
      triggerEnding('shot_dead');
    }
  }

  function hasSkill(skillId) {
    return Array.isArray(state.prestigeSkills) && state.prestigeSkills.includes(skillId);
  }

  function getCurrentFrontier() {
    const list = window.GameData.FRONTIER_POSTS || [];
    return list.find(f => f.id === (state.frontierPost || 'central')) || list[0] || { id: 'central', name: '🏛️ Fronteira Central', salaryMult: 1, killBonus: 0, beltBonus: 0 };
  }

  function getCurrentEra() {
    const w = (state.dayConfig && state.dayConfig.week) || Math.floor((state.day - 1) / 5) + 1;
    return (state.dayConfig && state.dayConfig.era) || (window.GameData.getPoliticalEra ? window.GameData.getPoliticalEra(w) : { id: 'classic', name: '🏛️ ERA CLÁSSICA', salaryMult: 1, fineMult: 1 });
  }

  function ensureWeeklyContract(week) {
    if (week < 2) return;
    if (state.weeklyContract && state.weeklyContract.week === week) return;
    const pool = window.GameData.WEEKLY_CONTRACTS || [];
    if (!pool.length) return;
    const picked = pool[(week - 2) % pool.length];
    state.weeklyContract = {
      id: picked.id,
      week,
      title: picked.title,
      type: picked.type,
      target: picked.target,
      progress: 0,
      reward: picked.reward + Math.floor(week / 2) * 15,
      done: false
    };
  }

  function progressWeeklyContract(type, amount = 1) {
    const c = state.weeklyContract;
    if (!c || c.done || c.type !== type) return;
    c.progress = Math.min(c.target, (c.progress || 0) + amount);
    if (c.progress >= c.target) {
      c.done = true;
      state.money += c.reward;
      state.bonusToday += c.reward;
      window.RetroAudio.playCash();
      setStatus(`<strong>📜 CONTRATO SEMANAL CONCLUÍDO!</strong> ${c.title} — Recompensa: <strong>+R$ ${c.reward}</strong>!`, 'no-match');
      updateHUD();
    }
  }

  function changeFactionRep(govDelta, outlawDelta, rebelDelta = 0, cultDelta = 0) {
    const mult = hasSkill('pol_master') ? 1.5 : 1;
    const adj = (d) => (d > 0 ? Math.round(d * mult) : (d || 0));
    state.govRep = Math.max(0, Math.min(100, (state.govRep ?? 50) + adj(govDelta)));
    state.outlawRep = Math.max(0, Math.min(100, (state.outlawRep ?? 15) + adj(outlawDelta)));
    state.rebelFactionRep = Math.max(0, Math.min(100, (state.rebelFactionRep ?? 10) + adj(rebelDelta)));
    state.cultRep = Math.max(0, Math.min(100, (state.cultRep ?? 10) + adj(cultDelta)));
    updateHUD();
  }

  function hasLaw(lawId) {
    return Array.isArray(state.activeLaws) && state.activeLaws.includes(lawId);
  }

  function throwProtestSplats() {
    if (!els.boothProtestLayer || state.day < 46 || Math.random() > 0.16) return;
    if (Array.isArray(state.hiredStaff) && state.hiredStaff.includes('janitor')) {
      setStatus('<strong>🧹 FAXINEIRO ZÉ RODO:</strong> Jogaram ovos no vidro, mas seu faxineiro já passou o rodo na hora!', 'no-match');
      return;
    }
    const count = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('div');
      sp.className = 'protest-splat';
      sp.textContent = Math.random() < 0.5 ? '🥚' : '🍅';
      sp.title = 'Clique para limpar o vidro (+R$ 5)';
      sp.style.left = `${18 + Math.floor(Math.random() * 62)}%`;
      sp.style.top = `${16 + Math.floor(Math.random() * 54)}%`;
      sp.addEventListener('click', (e) => {
        e.stopPropagation();
        sp.remove();
        state.bonusToday += 5;
        window.RetroAudio.playClick();
        setStatus('<strong>🧽 VIDRO LIMPO!</strong> Manifestantes vaiam lá fora (+R$ 5 adicional de limpeza)!', 'no-match');
        updateHUD();
      });
      els.boothProtestLayer.appendChild(sp);
    }
    setStatus('<strong>🪧 MANIFESTAÇÃO NA JANELA!</strong> Jogaram ovos/tomates no vidro — clique neles para limpar!', 'match-found');
  }

  function setStatus(html, variant = '') {
    els.inspectStatus.innerHTML = html;
    els.inspectStatus.className = 'inspect-status';
    if (variant) els.inspectStatus.classList.add(variant);
    if (els.mobileStatusMirror) {
      els.mobileStatusMirror.innerHTML = html;
      els.mobileStatusMirror.className = 'mobile-status-mirror' + (mobileMode && mobileActiveTab === 'desk' ? '' : ' hidden');
      if (variant) els.mobileStatusMirror.classList.add(variant);
    }
  }

  function showDialogue(speaker, text, pitch = 170, options = {}) {
    if (state.typewriterTimer) {
      clearInterval(state.typewriterTimer);
      state.typewriterTimer = null;
    }
    els.dialogueBox.classList.remove('hidden');
    els.dialogueBox.classList.toggle('menacing', Boolean(options.menacing));
    els.dialogueSpeaker.textContent = speaker;
    els.dialogueText.textContent = '';

    if (options.polygraph !== undefined) {
      els.polygraphBadge.classList.remove('hidden', 'lie', 'truth');
      if (options.polygraph === 'lie') {
        els.polygraphBadge.classList.add('lie');
        els.polygraphBadge.textContent = '🎙️ MENTIRA 94%';
      } else {
        els.polygraphBadge.classList.add('truth');
        els.polygraphBadge.textContent = '🎙️ VERDADE 88%';
      }
    } else {
      els.polygraphBadge.classList.add('hidden');
    }

    let idx = 0;
    state.typewriterTimer = setInterval(() => {
      if (idx < text.length) {
        els.dialogueText.textContent += text[idx];
        if (idx % 3 === 0 && text[idx] !== ' ') {
          window.RetroAudio.playSpeechBlip(pitch);
        }
        idx++;
      } else {
        clearInterval(state.typewriterTimer);
        state.typewriterTimer = null;
      }
    }, 20);
  }

  function hideDialogue() {
    if (state.typewriterTimer) {
      clearInterval(state.typewriterTimer);
      state.typewriterTimer = null;
    }
    els.dialogueBox.classList.add('hidden');
    els.dialogueBox.classList.remove('menacing');
    els.polygraphBadge.classList.add('hidden');
  }

  function renderQueue(walkAnim = false) {
    els.queueSilhouettes.innerHTML = '';
    if (els.hudQueueCount) els.hudQueueCount.textContent = state.queue.length;
    for (let i = 0; i < state.queue.length; i++) {
      const div = document.createElement('div');
      div.className = 'queue-person' + (i === 0 ? ' next' : '');
      els.queueSilhouettes.appendChild(div);
    }

    // Faixa panorâmica da fila no topo da mesa (silhuetas humanas animadas)
    if (els.corridorSilhouettes) {
      els.corridorSilhouettes.innerHTML = '';
      const coats = ['#2b312a', '#35302a', '#262f36', '#3a2d2d', '#2d362c', '#333229'];
      const heads = ['#1e221d', '#25211d', '#1c2024', '#241e1e'];
      const maxVisible = Math.min(state.queue.length, 24);
      for (let i = 0; i < maxVisible; i++) {
        const cit = state.queue[i];
        const p = document.createElement('div');
        p.className = 'corridor-person'
          + (walkAnim ? ' walking' : '')
          + (cit && cit.faceAppearance && cit.faceAppearance.hat ? ' has-hat' : '')
          + (cit && cit.hasLuggage ? ' has-bag' : '');
        p.style.setProperty('--p-coat', coats[i % coats.length]);
        p.style.setProperty('--p-head', heads[i % heads.length]);
        p.style.animationDelay = `${(i % 6) * 0.28}s`;
        p.innerHTML = `
          <div class="corridor-head"></div>
          <div class="corridor-body"></div>
          <div class="corridor-legs"><span></span><span></span></div>
        `;
        els.corridorSilhouettes.appendChild(p);
      }
    }
  }

  function stopDistractionTimer() {
    if (state.distractionTimer) {
      clearTimeout(state.distractionTimer);
      state.distractionTimer = null;
    }
  }

  function stopPatienceTimer() {
    if (state.patienceTimer) {
      clearInterval(state.patienceTimer);
      state.patienceTimer = null;
    }
    if (els.patienceTrack) els.patienceTrack.classList.add('hidden');
  }

  function startPatienceTimer() {
    stopPatienceTimer();
    const cit = state.currentCitizen;
    if (!cit || state.day < 6 || state.dayEnded) return;

    state.patiencePct = 100;
    els.patienceTrack.classList.remove('hidden');
    els.patienceBar.style.width = '100%';
    els.patienceBar.className = 'patience-bar';

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const weekPenalty = Math.max(0, (week - 2) * 2.5);
    const baseSec = Math.max(12, (cit.isExtortionist ? 30 : 42) - weekPenalty);
    const totalSec = hasUpgrade('muzak') ? baseSec * 1.75 : baseSec;
    const stepPct = 100 / (totalSec * 2);

    state.patienceTimer = setInterval(() => {
      if (!state.currentCitizen || state.currentCitizen !== cit || state.dayEnded || state.duelActive) {
        stopPatienceTimer();
        return;
      }
      state.patiencePct = Math.max(0, state.patiencePct - stepPct);
      els.patienceBar.style.width = `${state.patiencePct}%`;
      els.patienceBar.className = 'patience-bar' + (state.patiencePct < 25 ? ' danger' : (state.patiencePct < 50 ? ' warn' : ''));

      if (state.patiencePct <= 0) {
        stopPatienceTimer();
        window.RetroAudio.playDiscrepancy();
        const sanLoss = 6 + Math.floor(week / 3);
        changeSanity(-sanLoss);
        setStatus(`<strong>⏳ A FILA PERDEU A PACIÊNCIA!</strong> Vaias no corredor (-${sanLoss}% Sanidade)!`, 'match-found');
        if (cit.willShoot && hasUpgrade('gun_drawer')) {
          startDuel();
        }
      }
    }, 500);
  }

  function scheduleNextDistraction() {
    stopDistractionTimer();
    if (!state.currentCitizen || state.dayEnded) return;
    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const baseDelay = Math.max(4500, 9000 - (week - 1) * 350);
    const delay = baseDelay + Math.floor(Math.random() * 4500);
    state.distractionTimer = setTimeout(() => {
      if (!state.currentCitizen || state.dayEnded) return;
      const cit = state.currentCitizen;
      let line;
      if (cit.aiDistraction && !cit._usedAiDistraction) {
        line = cit.aiDistraction;
        cit._usedAiDistraction = true;
      } else if (window.GameData.generateDistraction) {
        line = window.GameData.generateDistraction();
      } else {
        const lines = window.GameData.DISTRACTION_LINES;
        line = lines[Math.floor(Math.random() * lines.length)];
      }
      const speaker = cit.isExtortionist ? 'EXTORSIONÁRIO (IMPACIENTE)' : 'CIDADÃO (DISTRAÇÃO)';
      showDialogue(speaker, line, cit.voicePitch, { menacing: cit.isExtortionist });
      scheduleNextDistraction();
    }, delay);
  }

  // --- MANUAL DE NORMAS (ABAS LIBERADAS PROGRESSIVAMENTE) ---
  function renderManualContent() {
    const cfg = state.dayConfig || window.GameData.getDayConfig(state.day);

    // Oculta abas que ainda não existem no dia atual (sem spoilers!)
    document.querySelectorAll('.manual-tab').forEach(btn => {
      const t = btn.dataset.tab;
      const unlockedTab = t === 'rules'
        || (t === 'cities' && state.day >= 6)
        || (t === 'seals' && state.day >= 16)
        || (t === 'wanted' && state.day >= 21);
      btn.classList.toggle('hidden', !unlockedTab);
    });

    if (
      (state.manualTab === 'cities' && state.day < 6) ||
      (state.manualTab === 'seals' && state.day < 16) ||
      (state.manualTab === 'wanted' && state.day < 21)
    ) {
      state.manualTab = 'rules';
    }
    const tab = state.manualTab;

    document.querySelectorAll('.manual-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (tab === 'rules') {
      const rulesHtml = cfg.rules.map(r => `<li>${r}</li>`).join('');
      const taxRuleBlock = state.day >= 11
        ? `<div class="doc-field inspectable" data-inspect-type="manual_rule_tax" data-inspect-label="Norma de Taxa (DAR)" style="margin-top:8px;border:2px solid #59503d;padding:6px;background:#ddd3b8;">
             <strong>PORTARIA FISCAL:</strong> Abertura de Firma e Certidão Oficial exigem <strong>Guia de Taxa (DAR) PAGA</strong> no mesmo nome.
           </div>`
        : '';
      const weekMetaBlock = cfg.week >= 9
        ? `<div class="doc-field inspectable" data-inspect-type="manual_week_rules" data-inspect-label="Normas da Semana ${cfg.week}" style="margin-top:8px;border:2px solid #7d2828;padding:6px;background:#e3d4b8;">
             <strong>CÓDIGOS DA SEMANA ${cfg.week}:</strong><br />
             • Prefixo do Protocolo: <strong>${cfg.protocolPrefix}-</strong><br />
             • Assinatura no Formulário: <strong>OBRIGATÓRIA</strong><br />
             ${cfg.week >= 10 ? `• Vacina Vigente: <strong>${cfg.requiredVaccine}</strong><br />` : ''}
             ${cfg.decrees.length ? `• <strong>${cfg.decrees.length} Decreto(s) ativo(s)</strong> (leia acima!)` : ''}
           </div>`
        : '';
      const banksBlock = cfg.week >= 13
        ? `<div class="doc-field inspectable" data-inspect-type="manual_banks" data-inspect-label="Bancos Oficiais Autorizados" style="margin-top:8px;border:2px solid #2b4a3d;padding:6px;background:#d6e0d4;">
             <strong>🏦 BANCOS OFICIAIS (DAR):</strong><br />
             ${window.GameData.VALID_BANKS.map(b => `• ${b}`).join('<br />')}
           </div>`
        : '';
      const warBlock = cfg.week >= 21 && cfg.warCountries && cfg.warCountries.length
        ? `<div class="doc-field inspectable" data-inspect-type="manual_war" data-inspect-label="Países em Guerra na Semana" style="margin-top:8px;border:2px solid #8c221d;padding:6px;background:#e6cfc8;">
             <strong>🌍 PAÍSES EM GUERRA (PROIBIDOS):</strong><br />
             ${cfg.warCountries.map(c => `⛔ ${c}`).join('<br />')}
           </div>`
        : '';
      const safeCode = window.AdvancedSystems ? window.AdvancedSystems.getSafeCodeForWeek(cfg.week || 1) : '4219';
      const triggerWord = window.AdvancedSystems ? window.AdvancedSystems.getDailyTriggerWord(state.day) : 'CARIMBO AZUL';
      const dailyMorse = window.AdvancedSystems ? window.AdvancedSystems.getDailyMorseAuth(state.day) : { code: '.- / -...', text: 'AB-84' };
      const glossaryHtml = (cfg.week >= 7 && window.AdvancedSystems && window.AdvancedSystems.ARCHAIC_GLOSSARY)
        ? `<div style="margin-top:6px;border:2px solid #4d4535;padding:5px 7px;background:#e0d6bc;font-size:13px;">
            <strong>📖 GLOSSÁRIO ESTRANGEIRO (BUROCRATÊS):</strong><br/>
            ${window.AdvancedSystems.ARCHAIC_GLOSSARY.map(g => `• <strong>${g.foreign}</strong>: ${g.valid ? '✅' : '⛔'} ${g.meaning}`).join('<br/>')}
          </div>`
        : '';
      const intelBlock = (cfg.week >= 7)
        ? `<div style="margin-top:6px;border:2px solid #7d1c17;padding:5px 7px;background:#ebd4ce;font-size:13px;">
            🕵️ <strong>PALAVRA-GATILHO DE ESPIÃO HOJE:</strong> "${triggerWord}" (quem disser isso é infiltrado!)<br/>
            ${cfg.week >= 10 ? `📡 <strong>CÓDIGO MORSE DO DIA:</strong> ${dailyMorse.code} = <strong>${dailyMorse.text}</strong>` : ''}
          </div>`
        : '';
      const badgeBlock = (cfg.week >= 5 && window.AdvancedSystems && window.AdvancedSystems.GOV_BADGE_TYPES)
        ? `<div style="margin-top:6px;border:2px solid #3c4f3d;padding:5px 7px;background:#dce3d5;font-size:12px;">
            <strong>🪪 CRACHÁS GOVERNAMENTAIS (40 ÓRGÃOS — SEM. 5+):</strong><br/>
            Confira sempre: <strong>Prefixo do Nº</strong> vs Órgão, <strong>Validade</strong> vs HOJE e <strong>Registro</strong> vs RG!<br/>
            <details style="margin-top:3px;"><summary style="cursor:pointer;font-weight:bold;">Ver lista completa dos 40 prefixos</summary>
              <div style="margin-top:3px;line-height:1.35;">${window.AdvancedSystems.GOV_BADGE_TYPES.map(b => `<strong>${b.prefix}</strong>: ${b.name}`).join(' · ')}</div>
            </details>
          </div>`
        : '';
      const enemyBlock = state.internalEnemyCampaign
        ? `<div style="margin-top:6px;border:2px solid #8c221d;padding:5px 7px;background:#edd8d1;font-size:12px;">
            📣 <strong>INIMIGO INTERNO DO DIA:</strong> <strong>${state.internalEnemyCampaign.group}</strong><br/>
            • Acusação: ${state.internalEnemyCampaign.accusation}.<br/>
            • Ordem: ${state.internalEnemyCampaign.measure}.
          </div>`
        : '';
      const safeBlock = `<div style="margin-top:8px;border:2px dashed #59503d;padding:5px 7px;background:#e3dcc6;font-size:14px;">
        🔐 <strong>COFRE DE EMERGÊNCIA (SEMANA ${cfg.week || 1}):</strong> Senha oficial <strong style="color:#7d1c17;">${safeCode}</strong> (abre 1× por semana no botão 🔐 COFRE).
      </div>${enemyBlock}${badgeBlock}${glossaryHtml}${intelBlock}`;
      const profBlock = cfg.week >= 2 && cfg.professionDecree
        ? `<div class="doc-field inspectable" data-inspect-type="manual_professions" data-inspect-label="Decreto de Profissões Hoje" style="margin-top:8px;border:2px solid #7d2828;padding:6px;background:#e6d9c3;">
             <strong>💼 PROFISSÕES HOJE (DIA ${state.day}):</strong><br />
             • ⛔ PROIBIDAS: <strong>${cfg.professionDecree.bannedRoles.join('</strong>, <strong>')}</strong><br />
             • ⭐ ENTRADA GARANTIDA: <strong>${cfg.professionDecree.vipRoles.join('</strong>, <strong>')}</strong>
           </div>${safeBlock}`
        : safeBlock;
      els.manualContent.innerHTML = `
        <h4>SEMANA ${cfg.week} — DIA ${state.day}</h4>
        <ul class="manual-list">${rulesHtml}</ul>
        ${profBlock}
        ${taxRuleBlock}
        ${weekMetaBlock}
        ${banksBlock}
        ${warBlock}
      `;
    } else if (tab === 'cities') {
      const allowedList = (cfg.allowedCities && cfg.allowedCities.length) ? cfg.allowedCities : window.GameData.VALID_CITIES;
      const blockedList = cfg.blockedCities || [];
      const allowedHtml = allowedList
        .map(c => `<li>✅ <strong>${c.name}</strong> (${c.uf})${state.day >= 17 ? ` — CEP: <code>${c.cep}</code>` : ''}</li>`)
        .join('');
      const blockedHtml = blockedList
        .map(c => `<li>⛔ <strong>${c.name}</strong> (${c.uf})</li>`)
        .join('');
      els.manualContent.innerHTML = `
        <h4>🛂 TRAVESSIA DE CIDADES — DIA ${state.day}</h4>
        <p style="margin:0 0 6px;font-size:16px;">A lista muda <strong>todo dia</strong>! Cidades bloqueadas ou fora da lista = <strong>INDEFERIDO</strong>.</p>
        <div class="inspectable" data-inspect-type="manual_cities" data-inspect-label="Cidades Liberadas Hoje" style="padding:6px;border:2px solid #2b4a3d;background:#d6e0d4;margin-bottom:8px;">
          <strong style="color:#1b4d2b;">✅ LIBERADAS PARA TRAVESSIA HOJE:</strong>
          <ul class="manual-list" style="margin-top:4px;">${allowedHtml}</ul>
        </div>
        ${blockedHtml ? `
        <div class="inspectable" data-inspect-type="manual_cities" data-inspect-label="Cidades Bloqueadas Hoje" style="padding:6px;border:2px solid #8c221d;background:#e6cfc8;">
          <strong style="color:#7d1c17;">⛔ BLOQUEADAS PARA TRAVESSIA HOJE:</strong>
          <ul class="manual-list" style="margin-top:4px;">${blockedHtml}</ul>
        </div>` : ''}
      `;
    } else if (tab === 'seals') {
      els.manualContent.innerHTML = `
        <h4>AUTENTICIDADE DE SELOS &amp; UV</h4>
        <p style="margin:0 0 8px;">Compare o selo no RG e ative a <strong>Luz UV [U]</strong>:</p>
        <div class="manual-seal-grid">
          <div class="manual-seal-card valid inspectable" data-inspect-type="manual_seal" data-inspect-label="Selo Oficial Autêntico">
            <div style="color:#2c5238;font-size:24px;">★</div>
            <strong>OFICIAL</strong><br />
            Verde · ★<br />UV: OFICIAL 1984
          </div>
          <div class="manual-seal-card invalid">
            <div style="color:#7d3c68;font-size:24px;">✦</div>
            <strong>FALSIFICADO</strong><br />
            Roxo · ✦<br />UV: FEITO NO PORÃO
          </div>
        </div>
      `;
    } else if (tab === 'wanted') {
      const list = [...window.GameData.WANTED_LIST];
      if (state.liveRadioWanted && !list.includes(state.liveRadioWanted)) {
        list.unshift(`${state.liveRadioWanted} [URGENTE 12:00]`);
      }
      const wantedHtml = list
        .map(name => `<div class="wanted-entry">⛔ ${name}</div>`)
        .join('');
      const wantedPhotos = (cfg.wantedPhotos && cfg.wantedPhotos.length) ? cfg.wantedPhotos : [];
      const photosHtml = wantedPhotos.length
        ? `<div style="margin-top:10px;border-top:2px dashed #6e6754;padding-top:8px;">
             <strong style="color:#8c221d;">📸 PROCURADOS POR FOTO (PODEM USAR NOME FALSO!):</strong>
             <div class="wanted-photos-grid inspectable" data-inspect-type="manual_wanted_photo" data-inspect-label="Fotos de Procurados no Manual">
               ${wantedPhotos.map((wp, i) => `
                 <div class="wanted-photo-card">
                   <canvas width="80" height="80" class="pixel-canvas wanted-mugshot-canvas" data-wp-idx="${i}"></canvas>
                   <div class="wanted-photo-crime">${wp.crime}</div>
                 </div>
               `).join('')}
             </div>
           </div>`
        : '';
      els.manualContent.innerHTML = `
        <h4>LISTA DE RESTRITOS</h4>
        <p style="margin:0 0 8px;">Proibidos de registrar — pode acionar a Guarda!</p>
        <div class="inspectable" data-inspect-type="manual_wanted" data-inspect-label="Lista de Restritos" style="padding:6px;">
          ${wantedHtml}
        </div>
        ${photosHtml}
      `;
      if (wantedPhotos.length) {
        els.manualContent.querySelectorAll('.wanted-mugshot-canvas').forEach(cv => {
          const idx = parseInt(cv.dataset.wpIdx, 10);
          if (wantedPhotos[idx]) {
            window.PortraitRenderer.draw(cv, wantedPhotos[idx].appearance, { isPhoto: true });
          }
        });
      }
    }

    bindInspectables(els.manualContent);
  }

  // --- OBJETOS ANIMADOS PERMANENTES NA MESA (VASINHO DE FLOR, PORTA-RETRATOS, ETC.) ---
  function ensureStarterTrinkets() {
    if (!Array.isArray(state.trinkets)) state.trinkets = [];
    const deskW = (els.deskPanel && els.deskPanel.clientWidth) || 760;
    if (!state.trinkets.some(t => t.id === 'flower_pot')) {
      state.trinkets.push({ id: 'flower_pot', x: Math.max(225, Math.min(deskW - 210, 240)), y: 118 });
    }
    if (!state.trinkets.some(t => t.id === 'photo_frame')) {
      state.trinkets.push({ id: 'photo_frame', x: Math.max(280, Math.min(deskW - 155, 298)), y: 118 });
    }
  }

  function buildAnimatedPropHtml(def) {
    if (def.id === 'flower_pot') {
      return `
        <div class="prop-art prop-flower_pot">
          <div class="flower-stem">
            <div class="flower-leaf"></div>
            <div class="flower-bloom"></div>
          </div>
          <div class="pot-base"><div class="pot-rim"></div></div>
        </div>
        <span class="desk-trinket-name">${def.name}</span>
      `;
    }
    if (def.id === 'photo_frame') {
      return `
        <div class="prop-art prop-photo_frame">
          <div class="frame-outer"><div class="frame-pic"></div></div>
        </div>
        <span class="desk-trinket-name">${def.name}</span>
      `;
    }
    if (def.id === 'candle') {
      return `
        <div class="prop-art prop-candle">
          <div class="candle-wax"><div class="candle-flame"></div></div>
        </div>
        <span class="desk-trinket-name">${def.name}</span>
      `;
    }
    if (def.id === 'cactus') {
      return `
        <div class="prop-art prop-cactus">
          <div class="cactus-body"></div>
          <div class="cactus-pot"></div>
        </div>
        <span class="desk-trinket-name">${def.name}</span>
      `;
    }
    return `
      <div class="prop-art prop-${def.id}">
        <span class="prop-emoji-anim">${def.icon}</span>
      </div>
      <span class="desk-trinket-name">${def.name}</span>
    `;
  }

  function awardTrinket(trinketId, forceMilestone = false) {
    if (state.trinkets.some(t => t.id === trinketId)) return false;
    // Grandes intervalos: no máximo 1 objeto novo a cada 3 dias (exceto marcos raros)
    if (!forceMilestone && state.lastTrinketDay > 0 && (state.day - state.lastTrinketDay) < 3) {
      return false;
    }
    const def = window.GameData.DESK_TRINKETS.find(t => t.id === trinketId);
    if (!def) return false;
    const idx = state.trinkets.length;
    const deskW = els.deskPanel.clientWidth || 760;
    const baseX = deskW >= 720 ? 245 : 220;
    const x = Math.min(deskW - 190, baseX + (idx % 4) * 62);
    const y = 116 + Math.floor(idx / 4) * 58;
    state.trinkets.push({ id: trinketId, x: Math.max(120, x), y });
    state.lastTrinketDay = state.day;
    saveProgress();
    renderDeskTrinkets();
    window.RetroAudio.playMatchOk();
    setStatus(`<strong>🎁 NOVO OBJETO NA MESA:</strong> ${def.icon} ${def.name} — arraste onde quiser!`, 'no-match');
    return true;
  }

  function renderDeskTrinkets() {
    if (!els.deskTrinkets) return;
    els.deskTrinkets.innerHTML = '';
    // Decorações compradas do Vendedor Ambulante na mesa!
    (state.peddlerDecors || []).forEach(dec => {
      const dEl = document.createElement('div');
      dEl.className = 'desk-trinket';
      dEl.style.left = `${dec.x}px`;
      dEl.style.top = `${dec.y}px`;
      dEl.style.fontSize = '22px';
      dEl.title = `🧳 ${dec.name}`;
      dEl.textContent = dec.icon;
      dEl.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setStatus(`<strong>🧳 DECORAÇÃO DO AMBULANTE:</strong> ${dec.icon} ${dec.name} enfeitando seu Guichê 04!`);
      });
      els.deskTrinkets.appendChild(dEl);
    });
    state.trinkets.forEach(entry => {
      const def = window.GameData.DESK_TRINKETS.find(t => t.id === entry.id);
      if (!def) return;
      if (entry.y < 108) entry.y = 116;
      const el = document.createElement('div');
      el.className = 'desk-trinket animated-prop';
      el.style.left = `${entry.x}px`;
      el.style.top = `${entry.y}px`;
      el.title = `${def.name}: ${def.quip}`;
      el.innerHTML = buildAnimatedPropHtml(def);

      let dragging = false;
      let moved = false;
      let sx = 0, sy = 0, ox = entry.x, oy = entry.y;
      el.addEventListener('pointerdown', (e) => {
        dragging = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        ox = entry.x;
        oy = entry.y;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        const deskRect = els.deskPanel.getBoundingClientRect();
        entry.x = Math.max(110, Math.min(ox + dx, deskRect.width - 70));
        entry.y = Math.max(108, Math.min(oy + dy, deskRect.height - 60));
        el.style.left = `${entry.x}px`;
        el.style.top = `${entry.y}px`;
      });
      el.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!moved) {
          window.RetroAudio.playClick();
          setStatus(`<strong>${def.icon} ${def.name}:</strong> ${def.quip}`);
        } else {
          saveProgress();
        }
      });
      els.deskTrinkets.appendChild(el);
    });
  }

  // --- CLIMA DINÂMICO, HORÁRIO & MARCAS ACUMULADAS NO GUICHÊ ---
  const WEATHER_PRESETS = [
    { id: 'clear', label: '☁️ NUBLADO', cls: 'weather-clear' },
    { id: 'rain', label: '🌧️ CHUVA', cls: 'weather-rain' },
    { id: 'storm', label: '⛈️ TEMPESTADE', cls: 'weather-storm' },
    { id: 'snow', label: '❄️ NEVASCA', cls: 'weather-snow' },
    { id: 'smog', label: '🌫️ SMOG TÓXICO', cls: 'weather-smog' },
    { id: 'sunset', label: '🌇 CREPÚSCULO', cls: 'weather-sunset' }
  ];

  function pickDailyWeather(cfg) {
    const d = cfg.day || 1;
    const month = (cfg.date && cfg.date.m) || 12;
    // Meses de inverno (Dez, Jan, Fev) têm alta chance de neve/tempestade; outros rotacionam
    if (month === 12 || month === 1 || month === 2) {
      const winterCycle = ['snow', 'rain', 'snow', 'storm', 'smog', 'clear'];
      const id = winterCycle[(d - 1) % winterCycle.length];
      return WEATHER_PRESETS.find(w => w.id === id) || WEATHER_PRESETS[0];
    }
    const cycle = ['clear', 'rain', 'smog', 'sunset', 'storm', 'rain', 'clear', 'snow'];
    const id = cycle[(d - 1) % cycle.length];
    return WEATHER_PRESETS.find(w => w.id === id) || WEATHER_PRESETS[0];
  }

  function applyDailyWeather(cfg) {
    if (!els.boothWindow || !els.boothWeatherLayer) return;
    const weather = pickDailyWeather(cfg);
    WEATHER_PRESETS.forEach(w => els.boothWindow.classList.remove(w.cls));
    els.boothWindow.classList.add(weather.cls);

    if (els.boothWeatherBadge) {
      els.boothWeatherBadge.textContent = weather.label;
      els.boothWeatherBadge.classList.remove('hidden');
    }

    els.boothWeatherLayer.innerHTML = '';
    if (weather.id === 'rain' || weather.id === 'storm') {
      const dropCount = weather.id === 'storm' ? 28 : 18;
      for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('span');
        drop.className = 'weather-drop';
        drop.style.left = `${(i * 37) % 105}%`;
        drop.style.animationDuration = `${(weather.id === 'storm' ? 0.55 : 0.85) + (i % 5) * 0.12}s`;
        drop.style.animationDelay = `-${(i % 7) * 0.18}s`;
        els.boothWeatherLayer.appendChild(drop);
      }
    } else if (weather.id === 'snow') {
      for (let i = 0; i < 24; i++) {
        const flake = document.createElement('span');
        flake.className = 'weather-flake';
        flake.style.left = `${(i * 29) % 100}%`;
        flake.style.width = `${3 + (i % 3)}px`;
        flake.style.height = flake.style.width;
        flake.style.animationDuration = `${3.2 + (i % 6) * 0.65}s`;
        flake.style.animationDelay = `-${(i % 8) * 0.55}s`;
        els.boothWeatherLayer.appendChild(flake);
      }
    } else if (weather.id === 'smog') {
      for (let i = 0; i < 4; i++) {
        const band = document.createElement('div');
        band.className = 'weather-smog-band';
        band.style.top = `${15 + i * 22}%`;
        band.style.animationDelay = `-${i * 2.1}s`;
        els.boothWeatherLayer.appendChild(band);
      }
    }
  }

  function updateBoothTimeOfDay() {
    if (!els.boothWindow) return;
    els.boothWindow.classList.toggle('time-afternoon', state.clockMinutes >= 13 * 60 && state.clockMinutes < 15 * 60 + 30);
    els.boothWindow.classList.toggle('time-dusk', state.clockMinutes >= 15 * 60 + 30);
  }

  function addBoothScar(type, xPct, yPct) {
    if (!Array.isArray(state.boothScars)) state.boothScars = [];
    const x = xPct !== undefined ? xPct : (14 + Math.floor(Math.random() * 72));
    const y = yPct !== undefined ? yPct : (18 + Math.floor(Math.random() * 64));
    const rot = Math.floor(Math.random() * 360);
    state.boothScars.push({ type, x, y, rot });
    if (state.boothScars.length > 28) state.boothScars.shift();
    renderBoothScars();
    saveProgress();
  }

  function renderBoothScars() {
    if (!els.boothScarsLayer) return;
    els.boothScarsLayer.innerHTML = '';
    if (!Array.isArray(state.boothScars)) return;
    state.boothScars.forEach(s => {
      const el = document.createElement('div');
      el.className = `scar-${s.type}`;
      el.style.left = `${s.x}%`;
      el.style.top = `${s.y}%`;
      if (s.type !== 'blood') el.style.transform = `translate(-50%, -50%) rotate(${s.rot || 0}deg)`;
      els.boothScarsLayer.appendChild(el);
    });
  }

  function renderNewspaperModal(paper, inShift = false) {
    state.newsOpenedInShift = Boolean(inShift);
    els.newsEdition.textContent = paper.edition;
    els.newsDate.textContent = paper.dateStr;
    els.newsHeadline.textContent = paper.headline;
    els.newsSubhead.textContent = paper.subhead;
    if (els.newsPoliticsText) els.newsPoliticsText.textContent = paper.stupidNews;
    if (els.newsCityText) els.newsCityText.textContent = paper.cityNews || '';
    if (els.newsOddText) els.newsOddText.textContent = paper.oddNews || '';
    if (els.newsProfBox && els.newsProfText) {
      els.newsProfBox.classList.toggle('hidden', !paper.profNote);
      els.newsProfText.textContent = paper.profNote || '';
    }
    els.newsEventBox.textContent = paper.eventForecast;

    if (els.newsSecretBox && els.newsSecretDisguise && els.newsSecretDecoded) {
      if (paper.secretMsg) {
        els.newsSecretBox.classList.remove('hidden');
        els.newsSecretDisguise.textContent = paper.secretMsg.disguise;
        els.newsSecretDecoded.textContent = paper.secretMsg.decoded;
        els.newsSecretDecoded.classList.add('hidden');
        if (els.btnDecodeNews) els.btnDecodeNews.textContent = '🔎 LER NAS ENTRELINHAS';
      } else {
        els.newsSecretBox.classList.add('hidden');
      }
    }
    if (els.btnNewsContinue) {
      els.btnNewsContinue.textContent = inShift ? 'VOLTAR AO GUICHÊ' : 'IR PARA O BOLETIM';
    }
    showScreen(els.screenNewspaper);
  }

  function openNewspaperAnytime() {
    if (!state.dayConfig) state.dayConfig = window.GameData.getDayConfig(state.day);
    if (!state.todayNewspaper) {
      state.todayNewspaper = window.GameData.generateNewspaper(state.prevStats, state.dayConfig);
    }
    window.RetroAudio.playPaperPick();
    renderNewspaperModal(state.todayNewspaper, true);
  }

  // --- INÍCIO DE DIA: JORNAL DA MANHÃ (SEMPRE!) -> BRIEFING ---
  function openMorningFlow() {
    state.dayConfig = window.GameData.getDayConfig(state.day);
    // 🌍 Ciclo de Eventos Mundiais Dinâmicos (intervalos aleatórios de 3–7 dias, duração 2–6 dias!)
    if (state.worldEvent) {
      if ((state.worldEvent.daysLeft || 0) <= 0) {
        state.lastWorldEventId = state.worldEvent.id;
        state.worldEvent = null;
        state.nextWorldEventDay = state.day + 3 + Math.floor(Math.random() * 5);
      } else {
        state.worldEvent.justStarted = false;
      }
    } else if (state.day >= (state.nextWorldEventDay || 4) && window.AdvancedSystems && window.AdvancedSystems.rollWorldEvent) {
      state.worldEvent = window.AdvancedSystems.rollWorldEvent(state.day, state.lastWorldEventId);
    }
    state.dayConfig.worldEvent = state.worldEvent;
    // 🚨 Consequência Pesada de Criminosos Liberados Ontem (Manchete de Tragédia + Punições Reais!)
    if (!state.prevStats) state.prevStats = {};
    state.prevStats.escapedCrimeReport = null;
    if (Array.isArray(state.escapedCriminals) && state.escapedCriminals.length > 0 && window.GameData.generateEscapedCriminalAftermath) {
      const escaped = state.escapedCriminals.shift();
      const report = window.GameData.generateEscapedCriminalAftermath(escaped);
      if (state.bribeNewspaperNext) {
        state.bribeNewspaperNext = false;
        report.fine = Math.round(report.fine * 0.5);
        report.sanityLoss = Math.round(report.sanityLoss * 0.5);
        report.heatGain = Math.round(report.heatGain * 0.5);
        report.headline = `📰 [ABAFADO PELO JORNAL] ${report.headline}`;
      }
      state.prevStats.escapedCrimeReport = report;
      state.money -= report.fine;
      state.sanity = Math.max(5, state.sanity - report.sanityLoss);
      state.bmHeat = Math.min(100, (state.bmHeat || 0) + report.heatGain);
      changeFactionRep(-report.govLoss, 6);
      state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(5, m.comfort - report.familyPanic); });
      addBoothScar('blood');
      saveProgress();
    }
    const paper = window.GameData.generateNewspaper(state.prevStats, state.dayConfig);
    state.todayNewspaper = paper;
    renderNewspaperModal(paper, false);

    // Se a IA estiver ativa, gera edição inédita em background sem travar a tela!
    if (window.AIEngine && window.AIEngine.isReady()) {
      const targetDay = state.day;
      window.AIEngine.generateAINewspaper(state.prevStats, state.dayConfig).then(aiPaper => {
        if (!aiPaper || state.day !== targetDay) return;
        paper.edition = `${paper.edition} · 🤖 IA`;
        paper.headline = aiPaper.headline;
        if (aiPaper.subhead) paper.subhead = aiPaper.subhead;
        if (aiPaper.stupidNews) paper.stupidNews = aiPaper.stupidNews;
        if (els.screenNewspaper.classList.contains('active')) {
          els.newsEdition.textContent = paper.edition;
          els.newsHeadline.textContent = paper.headline;
          els.newsSubhead.textContent = paper.subhead;
          if (els.newsPoliticsText) els.newsPoliticsText.textContent = paper.stupidNews;
        }
      });
    }
  }

  function openBriefing() {
    if (!state.dayConfig || state.dayConfig.day !== state.day) {
      state.dayConfig = window.GameData.getDayConfig(state.day);
    }
    state.dayConfig.worldEvent = state.worldEvent;
    const cfg = state.dayConfig;

    els.briefingDayTitle.textContent = `SEMANA ${cfg.week} · DIA ${cfg.day} — ${window.GameData.formatDate(cfg.date)}`;
    els.briefingIntro.textContent = (cfg.intro || '').replace(/Guichê 04/gi, `Guichê ${getMyBoothNumber()}`);
    const allRules = [...cfg.rules];
    const wkMod = window.AdvancedSystems ? window.AdvancedSystems.getWeekendGlobalModifier() : { active: false };
    if (wkMod.active) {
      allRules.unshift(`<strong>${wkMod.title}</strong>`);
    }
    if (state.worldEvent) {
      const we = state.worldEvent;
      allRules.unshift(`<strong>[🌍 EVENTO MUNDIAL — ${we.daysLeft}d RESTANTES] ${we.icon} ${we.name}:</strong> ${we.effectText}`);
    }
    const era = getCurrentEra();
    const frontier = getCurrentFrontier();
    if (cfg.week >= 11 || (era && era.id !== 'classic')) {
      allRules.unshift(`<strong>[ERA POLÍTICA] ${era.name}</strong> — ${era.desc}`);
    }
    if (frontier && frontier.id !== 'central') {
      allRules.unshift(`<strong>[POSTO ATUAL] ${frontier.name}</strong> — ${frontier.desc}`);
    }
    if (state.generation > 1) {
      const traitTxt = state.heirTrait ? ` · Traço Herdado: ${state.heirTrait.icon} ${state.heirTrait.name}` : '';
      allRules.unshift(`<strong>[DINASTIA] Geração #${state.generation}</strong>${traitTxt}`);
    }
    const holiday = window.AdvancedSystems ? window.AdvancedSystems.getHolidayForDay(state.day) : null;
    state.todayHoliday = holiday;
    if (holiday) {
      allRules.unshift(`<strong>[FERIADO] ${holiday.icon} ${holiday.name}:</strong> ${holiday.desc}`);
    }
    (cfg.activeEvents || []).forEach(ev => {
      allRules.unshift(`<strong>[EVENTO DE HOJE] ${ev.title}</strong> ${ev.desc}`);
    });
    els.briefingRulesList.innerHTML = allRules.map(r => `<li>${r}</li>`).join('');
    // 🎲 Apostas Voluntárias de Turno no Briefing
    state.activeShiftBet = null;
    if (els.briefingBetBox && window.AdvancedSystems && window.AdvancedSystems.SHIFT_BETS) {
      els.briefingBetBox.innerHTML = `
        <div style="font-family:var(--font-pixel);font-size:7.5px;color:#ffd86b;">🎲 APOSTA VOLUNTÁRIA DE TURNO (OPCIONAL):</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${window.AdvancedSystems.SHIFT_BETS.map(b => `<button type="button" class="pixel-btn small btn-pick-bet" data-bet-id="${b.id}" title="${b.desc}">${b.label} (+R$${b.reward})</button>`).join('')}
        </div>
        <div id="briefing-bet-status" style="font-size:12.5px;color:#c9d4be;">Nenhuma aposta selecionada.</div>
      `;
      els.briefingBetBox.querySelectorAll('.btn-pick-bet').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.betId;
          const found = window.AdvancedSystems.SHIFT_BETS.find(x => x.id === id);
          state.activeShiftBet = (state.activeShiftBet && state.activeShiftBet.id === id) ? null : found;
          const stEl = document.getElementById('briefing-bet-status');
          if (stEl) {
            stEl.textContent = state.activeShiftBet
              ? `✅ APOSTA ATIVA: ${state.activeShiftBet.label} — ${state.activeShiftBet.desc}`
              : 'Nenhuma aposta selecionada.';
          }
          window.RetroAudio.playClick();
        });
      });
    }
    // ⏱️ 38. Turno Duplo 18h + 🚧 32. Greve Geral + 🤖 35. Robô Guichê 05 + 📄 36. Racionamento
    state.doubleShiftToday = false;
    const strikePool = (window.AdvancedSystems && window.AdvancedSystems.PUBLIC_STRIKES) || [];
    state.publicStrike = (cfg.week >= 7 && strikePool.length && Math.random() < 0.28)
      ? strikePool[Math.floor(Math.random() * strikePool.length)]
      : null;
    if (els.briefingDoubleShiftBox) {
      if (cfg.week >= 5) {
        els.briefingDoubleShiftBox.classList.remove('hidden');
        const strikeTxt = state.publicStrike ? `<div style="color:#ff8c7a;">🚧 <strong>${state.publicStrike.icon} ${state.publicStrike.name}:</strong> ${state.publicStrike.desc}</div>` : '';
        const roboTxt = cfg.week >= 12 ? `<div style="color:#82f0a9;">🤖 <strong>AMEAÇA DO ROBÔ (GUICHÊ 05):</strong> Faça ${state.roboSabotaged ? '4+ (Sabotado!)' : '7+'} acertos hoje ou o Ministério corta R$ 40!</div>` : '';
        els.briefingDoubleShiftBox.innerHTML = `
          ${strikeTxt}${roboTxt}
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px;color:#ffd86b;">
            <input type="checkbox" id="chk-double-shift" />
            ⏱️ <strong>ATIVAR TURNO DUPLO (18h seguidas):</strong> 3× Salário hoje, mas visão turva e tremedeira na mesa!
          </label>
        `;
        const chkDs = document.getElementById('chk-double-shift');
        if (chkDs) chkDs.addEventListener('change', () => { state.doubleShiftToday = chkDs.checked; });
      } else {
        els.briefingDoubleShiftBox.classList.add('hidden');
      }
    }
    els.briefingNote.textContent = cfg.note;
    state.dailyVetoUsed = false;
    if (els.btnBriefingVeto) {
      const canVeto = Boolean(state.sectorChief) && ((cfg.activeEvents && cfg.activeEvents.length > 0) || (cfg.decrees && cfg.decrees.length > 0));
      els.btnBriefingVeto.classList.toggle('hidden', !canVeto);
      els.btnBriefingVeto.disabled = !canVeto;
      els.btnBriefingVeto.textContent = '🏛️ VETAR EVENTO/DECRETO DE HOJE';
    }

    showScreen(els.screenBriefing);
  }

  let barricadeClicks = 0;
  let barricadeTimer = null;
  function startBarricadeRevolt() {
    if (!els.barricadeOverlay) return;
    barricadeClicks = 0;
    els.barricadeOverlay.classList.remove('hidden');
    if (els.btnHoldBarricade) els.btnHoldBarricade.textContent = '🛡️ SEGURAR BARRICADA (0/5)';
    window.RetroAudio.playSiren();
    if (barricadeTimer) clearTimeout(barricadeTimer);
    barricadeTimer = setTimeout(() => {
      if (barricadeClicks < 5 && els.barricadeOverlay && !els.barricadeOverlay.classList.contains('hidden')) {
        els.barricadeOverlay.classList.add('hidden');
        state.cityChaos = 65;
        state.money -= 100;
        changeHealth(-30);
        setStatus('<strong>🔥 A MULTIDÃO INVADIU O GUICHÊ!</strong> -30% ❤️ Saúde e -R$ 100 saqueados!', 'match-found');
        updateHUD();
      }
    }, 10000);
  }

  function startDay() {
    showScreen(null);
    window.RetroAudio.playShutter();
    window.RetroAudio.setCombatMusic(false);
    window.RetroAudio.startMusic();

    if (!state.dayConfig || state.dayConfig.day !== state.day) {
      state.dayConfig = window.GameData.getDayConfig(state.day);
    }
    state.dayConfig.worldEvent = state.worldEvent;
    const unlocked = getUnlockedUpgrades();
    // Em dia de Greve da Guarda, o Ministério garante pelo menos 2 balas na gaveta
    if (hasEvent('guard_strike') && unlocked.has('gun_drawer') && state.ammo < 2) {
      state.ammo = 2;
    }
    if (hasSkill('gun_master') && unlocked.has('gun_drawer')) {
      state.ammo = Math.min(12, state.ammo + 2);
    }
    ensureWeeklyContract((state.dayConfig && state.dayConfig.week) || 1);
    // Café radioativo drena 5 de saúde no início do turno
    if (unlocked.has('radioactive_coffee')) {
      state.health = Math.max(10, state.health - 5);
    }

    // Resfria o Calor Policial levemente a cada manhã e valoriza itens segurados no Mercado Negro!
    state.bmHeat = Math.max(0, (state.bmHeat || 0) - 8);
    if (Array.isArray(state.blackMarketStash)) {
      state.blackMarketStash.forEach(item => {
        if (item.heldToday) {
          item.heldToday = false;
          item.heldDays = (item.heldDays || 0) + 1;
          item.sellMin = Math.round(item.sellMin * 1.25);
          item.sellMax = Math.round(item.sellMax * 1.25);
          item.riskPct = Math.min(82, item.riskPct + 8);
        }
      });
    }

    // Flutuação diária da Bolsa de Valores de Burocrátia (+ Dica REAL de Insider Trading!) + Juros do Agiota!
    (window.GameData.STOCK_MARKET_LIST || []).forEach(st => {
      const prev = (state.stockPrices && state.stockPrices[st.id]) || st.basePrice;
      const isInsider = state.insiderTipStock && state.insiderTipStock === st.id;
      const mult = isInsider ? (1.58 + Math.random() * 0.25) : (0.6 + Math.random() * 1.15);
      if (!state.stockPrices) state.stockPrices = {};
      state.stockPrices[st.id] = Math.max(8, Math.round(prev * mult));
    });
    state.insiderTipStock = null;
    if (state.loanSharkDebt > 0) {
      state.loanSharkDebt = Math.round(state.loanSharkDebt * 1.15);
    }
    if (state.day >= 6) unlockAchievement('survive_w1');
    stopDeskChaos();
    // ☕ Café da mesa + 🎉 Feriado + 🐕 Aventura do Cão + 📢 Briga na Fila + 🏛️ Impeachment/Queda de Regime
    state.usedXrayToday = false;
    state.batteryUsedToday = false;
    state.energyCoffeeUsedToday = false;
    state.dinnerDoneToday = false;
    state.dailyEnddayActions = {};
    if (state.chiefBribePact && state.auditorWatchingLeft > 0) {
      state.auditorWatchingLeft = 0; // Consórcio com Chefe de Setor blinda 1 auditoria!
    }
    if (state.bunkerLevel >= 1) state.power = 100;
    if (state.bunkerLevel >= 3) state.ammo = Math.min(16, (state.ammo || 0) + 2);
    if (state.stampInkLab) state.ink = Math.max(state.ink || 12, 20);
    if (state.roboHackedTomorrow) {
      state.roboHackedTomorrow = false;
      state.correctCount += 2;
      setTimeout(() => setStatus('<strong>💻 ESPIONAGEM NO ROBÔ G-05:</strong> Relatórios roubados renderam <strong>+2 acertos automáticos</strong> hoje!', 'no-match'), 1600);
    }
    if ((state.smuggleClientsBooked || 0) > 0) {
      const gain = state.smuggleClientsBooked * 90;
      state.bonusToday += gain;
      state.bmHeat = Math.min(100, (state.bmHeat || 0) + state.smuggleClientsBooked * 6);
      state.smuggleClientsBooked = 0;
      setTimeout(() => setStatus(`<strong>✈️ AGÊNCIA CLANDESTINA:</strong> Clientes VIP atravessaram na calada! <strong>+R$ ${gain}</strong>!`, 'match-found'), 2100);
    }
    state.watchedTvToday = false;
    state.condoVotedDay = null;
    state.queueFightActive = false;
    state.ringCaughtCount = 0;
    state.auditorWatchingLeft = (state.dayConfig && state.dayConfig.week >= 8 && Math.random() < 0.3) ? 3 : 0;
    // 🗞️ Gera o Jornal Clandestino Independente do dia (50.000+ notícias únicas!) + 📚 Remessas de Livros (Sem. 10+)
    renderPinnedPosters();
    state.bookShipmentsToday = [];
    state.artShipmentsToday = [];
    if (state.dayConfig && state.dayConfig.week >= 8 && window.ArtworkEngine && window.ArtworkEngine.generateArtworkInspection) {
      for (let i = 0; i < 2; i++) {
        state.artShipmentsToday.push(window.ArtworkEngine.generateArtworkInspection(state.day));
      }
    }
    if (state.dayConfig && state.dayConfig.week >= 10 && window.AdvancedSystems && window.AdvancedSystems.generateBookShipment) {
      const count = 2 + (state.day % 2);
      for (let i = 0; i < count; i++) {
        state.bookShipmentsToday.push(window.AdvancedSystems.generateBookShipment(state.day));
      }
    }
    state.stateWritsToday = [];
    if (window.AdvancedSystems && window.AdvancedSystems.generateInternalEnemyCampaign) {
      state.internalEnemyCampaign = window.AdvancedSystems.generateInternalEnemyCampaign(state.day);
    }
    if (state.dayConfig && state.dayConfig.week >= 16 && window.AdvancedSystems && window.AdvancedSystems.generateStateWrit) {
      const wCount = 1 + (state.day % 2);
      for (let i = 0; i < wCount; i++) {
        state.stateWritsToday.push(window.AdvancedSystems.generateStateWrit(state.day));
      }
    }
    if (window.AdvancedSystems && window.AdvancedSystems.generateUndergroundNewspaper) {
      state.undergroundNewsToday = window.AdvancedSystems.generateUndergroundNewspaper(state.day);
    }
    // ⚠️ Se Auditor entrar e achar panfleto da Resistência na gaveta (sem Fundo Falso) -> multa + Calor!
    if (state.auditorWatchingLeft > 0 && !(Array.isArray(state.illegalBoothMods) && state.illegalBoothMods.includes('false_counter'))) {
      const hasRebelPam = (state.pamphletDrawer || []).some(p => p.side === 'resistance');
      if (hasRebelPam) {
        state.finesToday += 30;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 10);
        setTimeout(() => setStatus('<strong>👀 AUDITOR REVISTOU SUA GAVETA!</strong> Achou panfleto da Resistência (-R$ 30, +10% Calor)!', 'match-found'), 1800);
      }
    }
    state.paperStock = (state.dayConfig && state.dayConfig.week >= 12 ? 12 : 99) + (state.activeCoopReform === 'free_ink' ? 10 : 0);
    if (state.activeCoopReform === 'free_ink') state.ink = (state.ink || 12) + 10;
    document.body.classList.toggle('double-shift-fatigue', Boolean(state.doubleShiftToday));
    if (Array.isArray(state.dynastyRelics) && state.dynastyRelics.includes('iron_badge')) {
      state.health = Math.min(100, state.health + 10);
      state.sanity = Math.min(100, state.sanity + 10);
    }
    if (state.publicStrike) {
      if (state.publicStrike.id === 'power') state.power = Math.min(state.power || 100, 65);
      if (state.publicStrike.id === 'trash') changeSanity(-8);
      if (state.publicStrike.id === 'water') state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(5, m.comfort - 5); });
    }
    // 🕵️ 22. Alertas da Rede de Informantes + 2. Fila VIP Paralela aleatória
    if (Array.isArray(state.informants) && state.informants.length) {
      const tips = [];
      if (state.informants.includes('precinct')) {
        state.bmHeat = Math.max(0, (state.bmHeat || 0) - 6);
        if (state.auditorWatchingLeft > 0) tips.push('🚓 Delegacia avisa: Auditor Relâmpago na cabine hoje!');
      }
      if (state.informants.includes('port')) tips.push('⚓ Porto avisa: cuidado com Contrabando Vivo e Anéis de Falsificação!');
      if (state.informants.includes('press')) {
        state.ministerClues = Math.min(3, (state.ministerClues || 0) + 1);
        tips.push(`📰 Imprensa enviou pista secreta do Falso Ministro (${state.ministerClues}/3)!`);
      }
      if (tips.length) setTimeout(() => setStatus(`<strong>🕵️ REDE DE INFORMANTES:</strong> ${tips.join(' · ')}`, 'no-match'), 1400);
    }
    if (state.dayConfig && state.dayConfig.week >= 6 && Math.random() < 0.35) {
      setTimeout(() => {
        if (!state.dayEnded && els.vipSideAlert) {
          els.vipSideAlert.classList.remove('hidden');
          els.vipSideAlert.innerHTML = `
            <div><strong>👑 FILA VIP LATERAL!</strong> Ministro pede carimbo expresso!</div>
            <div style="display:flex;gap:4px;margin-top:4px;">
              <button type="button" id="btn-vip-side-ok" class="pixel-btn primary" style="font-size:6px;padding:3px 5px;">✅ ATENDER (+R$30)</button>
              <button type="button" id="btn-vip-side-no" class="pixel-btn warn-btn" style="font-size:6px;padding:3px 5px;">❌ IGNORAR</button>
            </div>
          `;
          const bOk = document.getElementById('btn-vip-side-ok');
          const bNo = document.getElementById('btn-vip-side-no');
          if (bOk) bOk.addEventListener('click', () => {
            state.bonusToday += 30; changeFactionRep(5, 0); els.vipSideAlert.classList.add('hidden');
            window.RetroAudio.playCash(); updateHUD();
          });
          if (bNo) bNo.addEventListener('click', () => {
            changeFactionRep(-4, 2); els.vipSideAlert.classList.add('hidden'); updateHUD();
          });
        }
      }, 24000);
    }
    state.coffeeSipsLeft = 3 + ((state.todayHoliday && state.todayHoliday.mods && state.todayHoliday.mods.extraCoffee) || 0);
    if (els.btnMegaphone) els.btnMegaphone.classList.add('hidden');
    if (state.todayHoliday && state.todayHoliday.mods) {
      if (state.todayHoliday.mods.freeInk) state.ink = Math.max(state.ink || 12, 25);
      if (state.todayHoliday.mods.sanityBonus) changeSanity(state.todayHoliday.mods.sanityBonus);
      if (state.todayHoliday.mods.bonusPay) state.bonusToday += state.todayHoliday.mods.bonusPay;
    }
    if (window.AdvancedSystems && state.guardDogLevel > 0) {
      const dogAdv = window.AdvancedSystems.rollDogAdventure(state.guardDogLevel);
      if (dogAdv) {
        if (dogAdv.money) state.money += dogAdv.money;
        if (dogAdv.sanity) changeSanity(dogAdv.sanity);
        if (dogAdv.ammo) state.ammo += dogAdv.ammo;
        state.diaryLog = state.diaryLog || [];
        state.diaryLog.unshift(`Dia ${state.day}: ${dogAdv.icon} ${dogAdv.text}`);
        state.diaryLog = state.diaryLog.slice(0, 30);
      }
    }
    // 🏛️ 28. Queda de Regime / Impeachment se GOV = 0 e Rebeldes >= 90
    if ((state.govRep || 50) <= 0 && (state.rebelFactionRep || 0) >= 90) {
      state.regimeCollapsedCount = (state.regimeCollapsedCount || 0) + 1;
      state.govRep = 50;
      state.rebelFactionRep = 40;
      state.bonusToday += 150;
      const eras = window.GameData.POLITICAL_ERAS || [];
      if (eras.length > 1) {
        const nextEra = eras[state.regimeCollapsedCount % eras.length];
        state.forcedEraId = nextEra.id;
      }
      state.diaryLog = state.diaryLog || [];
      state.diaryLog.unshift(`Dia ${state.day}: 🏛️ QUEDA DO REGIME! Impeachment histórico! Novo governo assumiu (+R$ 150)!`);
      setTimeout(() => {
        setStatus('<strong>🏛️ QUEDA DO REGIME / IMPEACHMENT!</strong> O governo caiu sob pressão rebelde! Nova Era Política instalada (+R$ 150)!', 'no-match');
      }, 900);
    }
    // 📢 Briga na fila aleatória durante o expediente (resolvida com Megafone!)
    if (state.day >= 2 && Math.random() < 0.38) {
      setTimeout(() => {
        if (!state.dayEnded && state.queue.length > 0 && els.btnMegaphone) {
          state.queueFightActive = true;
          els.btnMegaphone.classList.remove('hidden');
          window.RetroAudio.playSiren();
          setStatus('<strong>📢 BRIGA NA FILA LÁ FORA!</strong> Clique em <strong>📢 FILA</strong> (Megafone) para acalmar a confusão (+R$ 15)!', 'match-found');
        }
      }, 18000 + Math.random() * 20000);
    }
    if (els.boothProtestLayer) els.boothProtestLayer.innerHTML = '';
    state.copBoycottToday = false;
    state.dayConfig.wantedPhotos = window.CitizenGenerator.generateWantedPhotos
      ? window.CitizenGenerator.generateWantedPhotos(state.dayConfig)
      : [];

    if (state.gameMode === 'daily') {
      const todayKey = new Date().toISOString().slice(0, 10);
      const dailyCfg = window.GameData.getDayConfig(12); // Dificuldade equilibrada e justa p/ todos!
      dailyCfg.citizenCount = 12;
      state.dayConfig = dailyCfg;
      state.queue = window.GameData.withSeededRandom(`daily_${todayKey}`, () =>
        window.CitizenGenerator.generateDayQueue(dailyCfg, unlocked)
      );
    } else if (state.gameMode === 'arcade') {
      const arcCfg = window.GameData.getDayConfig(15);
      arcCfg.citizenCount = 8;
      state.dayConfig = arcCfg;
      state.arcadeStreak = 0;
      state.queue = window.CitizenGenerator.generateDayQueue(arcCfg, unlocked);
    } else {
      state.queue = window.CitizenGenerator.generateDayQueue(state.dayConfig, unlocked);
    }
    // Pré-carrega diálogos e bilhetes inéditos da fila em background via IA (zero travamento!)
    if (window.AIEngine && window.AIEngine.isReady()) {
      window.AIEngine.enrichDayQueue(state.queue, state.dayConfig, (count) => {
        if (!state.dayEnded) {
          setStatus(`<strong>🤖 IA PRONTA:</strong> ${count} cidadãos da fila enriquecidos com diálogos e bilhetes inéditos!`, 'no-match');
        }
      });
    }
    state.currentCitizen = null;
    state.processedCount = 0;
    state.correctCount = 0;
    state.baggageDoneToday = 0;
    state.currentBeltBag = null;
    state.power = 100;
    state.toolsUsedOnCitizen = 0;
    state.checkedLuggageOnCitizen = false;
    state.bonusToday = 0;
    state.citationsToday = 0;
    state.finesToday = 0;
    state.damageToday = 0;
    state.killsToday = 0;
    state.bribesToday = 0;
    state.rebelsHelpedToday = 0;
    state.glassCracked = false;
    state.clockMinutes = 8 * 60;
    state.dayEnded = false;
    state.dayEndingPending = false;
    state.detectedDiscrepancy = false;

    stopDuel();
    stopBombTimer();
    state.liveRadioWanted = null;
    state.midShiftDecree = null;
    state.chemReagentLeft = 3;
    state.shiftRgHistory = [];
    state.contagionBreachedToday = false;
    state.activeBreakerTools = [];
    state.boozeActiveToday = false;
    state.climatePaidToday = false;
    document.body.classList.toggle('injured-blur', Boolean(state.injuredBlur));
    // 📉 Congelamento Bancário (devolve após 3 dias ou congela 50% do saldo visível!)
    if ((state.frozenBankDays || 0) > 0) {
      state.frozenBankDays--;
      if (state.frozenBankDays === 0 && (state.frozenBankCash || 0) > 0) {
        state.money += state.frozenBankCash;
        state.frozenBankCash = 0;
      }
    } else if (state.day >= 35 && state.money >= 200 && Math.random() < 0.1) {
      const frozen = Math.round(state.money * 0.5);
      state.money -= frozen;
      state.frozenBankCash = frozen;
      state.frozenBankDays = 3;
    }
    if (els.boothRadioChatter) els.boothRadioChatter.classList.add('hidden');
    // 💊 Abstinência de Vício & Desintoxicação natural
    if ((state.addiction || 0) >= 60) {
      state.sanity = Math.max(10, state.sanity - 10);
    }
    state.addiction = Math.max(0, (state.addiction || 0) - 12);
    // 🐕 Cão com fome mastiga o formulário (-R$ 15)
    if ((state.guardDogLevel || 0) > 0 && !state.dogFedToday) {
      state.finesToday += 15;
    }
    if ((state.guardDogLevel || 0) > 0) state.dogFedToday = false;
    // 🧹 Faxineiro Zé Rodo dá +4% Sanidade no início do turno
    if (Array.isArray(state.hiredStaff) && state.hiredStaff.includes('janitor')) {
      state.sanity = Math.min(100, state.sanity + 4);
    }
    state.internUsedToday = false;
    // 🚗 Veículo (+Sanidade/manhã), 🏠 Inquilino (+R$25/dia), 🧾 Consignado (-R$25/dia) & 🌧️ Áudio de Clima
    const veh = (window.AdvancedSystems && window.AdvancedSystems.VEHICLE_TIERS[state.vehicleLevel || 0]) || null;
    if (veh && veh.sanityBonus) state.sanity = Math.min(100, state.sanity + veh.sanityBonus);
    if (state.hasTenant && (state.houseLevel || 0) >= 2) {
      state.money += 25;
      if (Math.random() < 0.12) state.bmHeat = Math.min(100, (state.bmHeat || 0) + 15);
    }
    // 🏢 Negócios de Fachada: renda passiva diária, tinta grátis e lavagem de Calor!
    (window.AdvancedSystems ? window.AdvancedSystems.BUSINESS_CATALOG : []).forEach(biz => {
      if (Array.isArray(state.businesses) && state.businesses.includes(biz.id)) {
        state.money += biz.dailyIncome;
        if (biz.heatDelta) state.bmHeat = Math.max(0, Math.min(100, (state.bmHeat || 0) + biz.heatDelta));
        if (biz.inkBonus) state.ink = Math.min(20, (state.ink || 12) + biz.inkBonus);
      }
    });
    if ((state.govLoan || 0) > 0) {
      const pay = Math.min(25, state.govLoan);
      state.govLoan -= pay;
      state.money -= pay;
    }
    if (window.RetroAudio.playWeatherCue && state.dayConfig && state.dayConfig.weather) {
      window.RetroAudio.playWeatherCue(state.dayConfig.weather);
    }
    // 🔥 Revolta no Guichê (Barricada quando Caos Urbano atinge 100%!)
    if ((state.cityChaos || 0) >= 100 && els.barricadeOverlay) {
      startBarricadeRevolt();
    }
    // 🔧 Sabotagem Silenciosa nas Ferramentas (Sem. 15+ / Dia 71+) — evitável pagando Calibração Preventiva!
    state.silentSabotageTool = null;
    if (state.day >= 71 && !state.calibrationPaid && Math.random() < 0.45) {
      const sabPool = ['xray', 'endgame'];
      state.silentSabotageTool = sabPool[Math.floor(Math.random() * sabPool.length)];
    }
    state.calibrationPaid = false;
    if (els.radioAlertBanner) els.radioAlertBanner.classList.add('hidden');
    setGunArmed(false);
    els.gunDrawer.classList.remove('open');
    clearDesk();
    closeAllGadgetPanels();
    setUVMode(false);
    els.blackoutOverlay.classList.toggle('hidden', !hasEvent('blackout'));
    els.glassCrackOverlay.classList.add('hidden');
    els.boothWindow.classList.remove('extortion-alert');
    els.citationPrinter.innerHTML = '';
    els.boothShutter.classList.remove('closed');
    hideDialogue();
    clearCanvas(els.citizenCanvas);

    els.btnCallNext.disabled = false;
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    els.btnAskDoc.classList.add('hidden');
    els.stampTray.classList.toggle('open', unlocked.has('turbo_stamp'));

    setInspectMode(false);
    updateGadgetButtons();
    renderDeskTrinkets();
    applyDailyWeather(state.dayConfig);
    updateBoothTimeOfDay();
    // Desgaste natural do guichê ao longo das semanas (rachaduras/sujeira acumulando)
    const curWeekScars = (state.dayConfig && state.dayConfig.week) || 1;
    const grimeCount = (state.boothScars || []).filter(s => s.type === 'grime').length;
    if (curWeekScars >= 2 && grimeCount < Math.min(6, curWeekScars - 1)) {
      addBoothScar('grime');
    } else {
      renderBoothScars();
    }
    renderQueue();
    renderManualContent();
    updateHUD();
    claimIncomingGifts();
    // Objetos animados chegam aos poucos, com grandes intervalos ao longo das semanas!
    if (state.day >= 4 && !state.trinkets.some(t => t.id === 'flower_pot')) awardTrinket('flower_pot', true);
    else if (state.day >= 9 && !state.trinkets.some(t => t.id === 'photo_frame')) awardTrinket('photo_frame', true);
    else if (state.day >= 15 && !state.trinkets.some(t => t.id === 'medal')) awardTrinket('medal', true);
    setStatus('Expediente aberto! Clique em <strong>PRÓXIMO!</strong> para chamar o cidadão.');

    if (state.clockInterval) clearInterval(state.clockInterval);
    const curWeek = (state.dayConfig && state.dayConfig.week) || 1;
    const baseTickMs = Math.max(1650, 4100 - (curWeek - 1) * 140);
    let tickMs = unlocked.has('radioactive_coffee') ? Math.round(baseTickMs * 1.35) : baseTickMs;
    if (hasSkill('slow_clock')) tickMs = Math.round(tickMs * 1.15);
    if (Array.isArray(state.courses) && state.courses.includes('speed_read')) tickMs = Math.round(tickMs * 1.1);
    if (state.thermosCoffeeReady) { tickMs = Math.round(tickMs * 1.1); state.thermosCoffeeReady = false; }
    state.clockInterval = setInterval(() => {
      if (state.dayEnded) return;
      state.clockMinutes += 10;
      updateBoothTimeOfDay();
      // Semana 8+ (Dia 36+): Boletim de Emergência AO VIVO às 12:00!
      if (state.day >= 36 && state.clockMinutes === 12 * 60 && !state.liveRadioWanted) {
        triggerLiveRadioAlert();
      }
      // Semana 13+ (Dia 61+): ⚡ Decreto Relâmpago no Meio do Turno às 14:00!
      if (state.day >= 61 && state.clockMinutes === 14 * 60 && !state.midShiftDecree && Math.random() < 0.55) {
        triggerMidShiftDecree();
      }
      // 📞 Telefone Tocando Sozinho no Meio do Turno (10:30 ou 15:00)!
      if ((state.clockMinutes === 10 * 60 + 30 || state.clockMinutes === 15 * 60) && !state.pendingBoothCall && Math.random() < 0.45) {
        triggerIncomingBoothCall();
      }
      // 🏃 Boy do Cartório recarrega Energia e Tinta automaticamente às 12:00!
      if (state.clockMinutes === 12 * 60 && Array.isArray(state.hiredStaff) && state.hiredStaff.includes('runner')) {
        state.power = Math.min(100, state.power + 25);
        state.ink = Math.min(18, (state.ink || 12) + 4);
        setStatus('<strong>🏃 BOY DO CARTÓRIO:</strong> Chegou correndo com +25% ⚡ Energia e +4 🖋️ Tinta!', 'no-match');
        updateHUD();
      }
      // 💬 Rádio / Grupo dos Guichês (09:30, 11:30, 13:30, 15:30)
      if ([570, 690, 810, 930].includes(state.clockMinutes) && els.boothRadioChatter && window.GameData.generateBoothRadioMessage) {
        els.boothRadioChatter.textContent = window.GameData.generateBoothRadioMessage(state.queue[0], state.currentCitizen);
        els.boothRadioChatter.classList.remove('hidden');
      }
      // 🕶️ Apagão Total (13:00–15:00 em dias pares da Semana 24+!)
      if (state.day >= 116 && state.day % 2 === 0 && els.blackoutOverlay) {
        if (state.clockMinutes === 13 * 60) {
          els.blackoutOverlay.classList.remove('hidden');
          setStatus('<strong>🕶️ APAGÃO TOTAL (13:00–15:00)!</strong> Use a <strong>🔦 LUZ UV [U]</strong> como lanterna!', 'match-found');
        } else if (state.clockMinutes === 15 * 60) {
          els.blackoutOverlay.classList.add('hidden');
          setStatus('<strong>💡 ENERGIA RESTABELECIDA!</strong> Fim do apagão parcial.', 'no-match');
        }
      }
      if (state.clockMinutes >= 17 * 60) {
        state.clockMinutes = 17 * 60;
        updateHUD();
        clearInterval(state.clockInterval);
        state.clockInterval = null;
        if (state.currentCitizen) {
          state.dayEndingPending = true;
          setStatus('<strong>17:00 — Fim do expediente!</strong> Conclua o atendimento atual.');
        } else {
          finishDay();
        }
      } else {
        updateHUD();
      }
    }, tickMs);
  }

  function clearCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function clearDesk() {
    els.deskDocuments.innerHTML = '';
    els.scaleReadout.classList.add('hidden');
    clearInspectLine();
  }

  function closeAllGadgetPanels() {
    els.xrayOverlay.classList.add('hidden');
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');
    if (els.polygraphPanel) els.polygraphPanel.classList.add('hidden');
    if (els.endgamePanel) els.endgamePanel.classList.add('hidden');
  }

  // --- CHAMAR PRÓXIMO CIDADÃO ---
  function callNextCitizen() {
    if (state.currentCitizen || state.dayEnded) return;
    if (state.queue.length === 0) {
      finishDay();
      return;
    }

    window.RetroAudio.playBell();
    const citizen = state.queue.shift();
    state.currentCitizen = citizen;
    state.detectedDiscrepancy = false;
    state.toolsUsedOnCitizen = 0;
    state.checkedLuggageOnCitizen = false;
    // Semana 15+ (Dia 71+): chance crescente de equipamento superaquecer e precisar recalibrar!
    state.jammedGadget = null;
    state.recalibrating = false;
    const jamWeek = (state.dayConfig && state.dayConfig.week) || 1;
    const jamChance = Math.min(0.55, 0.28 + Math.max(0, jamWeek - 15) * 0.04);
    if (state.day >= 71 && Math.random() < jamChance) {
      const candidates = ['xray', 'scale', 'uv', 'thermometer'].filter(id => hasUpgrade(id));
      if (candidates.length) {
        state.jammedGadget = candidates[Math.floor(Math.random() * candidates.length)];
      }
    }
    renderQueue(true);
    closeAllGadgetPanels();

    els.btnCallNext.disabled = true;
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    const missingTax = state.day >= 3 && citizen.form.purposeNeedsTax && !citizen.tax;
    els.btnAskDoc.classList.toggle('hidden', !missingTax);
    els.boothWindow.classList.toggle('extortion-alert', citizen.isExtortionist);
    if (els.boothTvBadge) els.boothTvBadge.classList.toggle('hidden', !citizen.isLiveTv);
    if (els.boothPetBadge) {
      const petAlert = hasUpgrade('desk_pet') && !citizen.isValid;
      els.boothPetBadge.classList.toggle('hidden', !petAlert);
    }
    setInspectMode(false);
    setGunArmed(false);
    updateGadgetButtons();
    setTimeout(() => maybeTriggerDeskChaos(), 2800);
    throwProtestSplats();

    if (citizen.hiddenNote && !citizen.hiddenNote.isRebelNote) {
      changeSanity(-2);
    }

    els.citizenStage.classList.remove('leaving');
    els.citizenStage.classList.add('entering');
    // Ajusta altura visual na régua da parede (150cm..198cm)
    const hCm = citizen.actualHeight || 175;
    const yShift = Math.round((176 - hCm) * 0.75);
    els.citizenStage.style.bottom = `${Math.max(40, Math.min(82, 62 - yShift))}px`;
    if (els.rulerLiveBadge) els.rulerLiveBadge.textContent = `📐 ${(hCm / 100).toFixed(2).replace('.', ',')}m`;

    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.citizenStage.classList.remove('entering');
      });
    });

    const speaker = citizen.isExtortionist ? 'EXTORSIONÁRIO (AMEAÇA!)' : 'CIDADÃO';
    showDialogue(speaker, citizen.greeting, citizen.voicePitch, { menacing: citizen.isExtortionist });
    spawnCitizenDocuments(citizen);
    // 🔊 Monitor de BPM ao vivo no vidro (Sem. 14+ / Dia 66+)
    if (els.bpmMonitorBadge) {
      const showBpm = state.day >= 66;
      els.bpmMonitorBadge.classList.toggle('hidden', !showBpm);
      if (showBpm) {
        const bpm = citizen.bpmBase || 74;
        els.bpmMonitorBadge.textContent = `💓 ${bpm} BPM`;
        els.bpmMonitorBadge.classList.toggle('high', bpm >= 105);
      }
    }
    scheduleNextDistraction();
    startPatienceTimer();

    if (citizen.isExtortionist) {
      window.RetroAudio.playDiscrepancy();
      const isStrike = state.dayConfig && state.dayConfig.event && state.dayConfig.event.id === 'guard_strike';
      if (isStrike && hasUpgrade('gun_drawer')) {
        setStatus('<strong>⚠ EXTORSIONÁRIO EM DIA DE GREVE!</strong> Abra a <strong>GAVETA [G]</strong> e prepare o revólver!', 'match-found');
      } else {
        setStatus('<strong>⚠ EXTORSÃO VIOLENTA!</strong> Use <strong>🚨 GUARDA</strong>, <strong>☠️ GÁS</strong> ou o <strong>🔫 REVÓLVER [G]</strong>!', 'match-found');
      }
    } else if ((state.guardDogLevel || 0) > 0 && (citizen.willShoot || (citizen.xrayFinding && citizen.xrayFinding.illegal) || citizen.issueType === 'luggage_contraband' || citizen.issueType === 'hidden_camo_contraband')) {
      window.RetroAudio.playDiscrepancy();
      setStatus(`<strong>🐕 ${state.guardDogLevel >= 2 ? 'CÃO-POLÍCIA' : 'VIRA-LATA CARAMELO'} ROSNOU FORTE!</strong> Ele farejou arma ou contrabando escondido neste cidadão!`, 'match-found');
    } else {
      setStatus('Analise documentos e ferramentas. Use <strong>CONFERIR [Espaço]</strong> ou abra os <strong>CARIMBOS</strong>.');
      // 😳 Situações Bizarras, Humor Ácido Extremo & Duplo Sentido no Guichê!
      if (window.GameData.generateBizarreBoothSituation && Math.random() < 0.24) {
        setTimeout(() => {
          if (state.currentCitizen === citizen && !state.dayEnded && !state.duelActive) {
            const biz = window.GameData.generateBizarreBoothSituation(citizen);
            if (biz.bonusMoney) state.bonusToday += biz.bonusMoney;
            if (biz.sanityDelta) changeSanity(biz.sanityDelta);
            setStatus(biz.text);
            updateHUD();
          }
        }, 2100);
      }
    }

    // ATENTADO TERRORISTA DOS BANDIDOS (quando a barra de Bandidos está baixa e você irritou a facção!)
    const canTerroristAttack = state.day >= 5 && state.outlawRep <= 22 && (citizen.isExtortionist || citizen.isRebel || (citizen.guardJustified && Math.random() < 0.35));
    if (canTerroristAttack && (hasUpgrade('gun_drawer') || hasUpgrade('gas_chamber')) && !state.duelActive) {
      setTimeout(() => {
        if (state.currentCitizen === citizen && !state.duelActive && !state.dayEnded) {
          startDuel(true);
        }
      }, 1400);
    }
  }

  // --- CRIAR DOCUMENTOS, BILHETES, SUBORNOS E AMEAÇAS NA MESA ---
  function spawnCitizenDocuments(citizen) {
    clearDesk();
    window.RetroAudio.playPaperDrop();

    const deskW = els.deskPanel.clientWidth || 760;
    const deskH = els.deskPanel.clientHeight || 620;
    const wideDesk = deskW >= 780;

    const rgLeft = wideDesk ? 124 : 114;
    const rgTop = wideDesk ? 190 : 184;
    const formLeft = wideDesk
      ? Math.min(458, Math.max(rgLeft + 328, deskW - 325))
      : Math.max(114, deskW - 322);
    const formTop = wideDesk ? 196 : Math.min(350, Math.max(280, deskH - 250));
    const taxLeft = wideDesk ? 250 : 132;
    const taxTop = Math.min(395, Math.max(255, deskH - 205));

    // 1. RG
    const rgEl = document.createElement('div');
    rgEl.className = 'doc-card doc-rg';
    rgEl.dataset.docType = 'rg';
    rgEl.style.left = `${rgLeft}px`;
    rgEl.style.top = `${rgTop}px`;
    rgEl.style.zIndex = ++state.zCounter;

    const sealClass = citizen.rg.isImperialSeal
      ? 'seal-imperial'
      : (citizen.rg.sealValid ? 'seal-official' : 'seal-forged');
    const sealIcon = citizen.rg.isImperialSeal ? '♛' : (citizen.rg.sealValid ? '★' : '✦');
    const sealText = citizen.rg.isImperialSeal ? 'IMPÉRIO' : (citizen.rg.sealValid ? 'REPÚBLICA' : 'REPUBLIKA');
    const uvMarkClass = citizen.rg.uvValid ? '' : 'forged';
    const uvMarkText = citizen.rg.uvValid ? '★ UV: OFICIAL 1984' : '⚠ UV: FEITO NO PORÃO';

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const bloodRgHtml = week >= 7
      ? `<div class="doc-field inspectable" data-inspect-type="rg_blood" data-inspect-label="Tipo Sanguíneo no RG">
           <span class="doc-field-label">Sangue</span>
           <span class="doc-field-value">${citizen.rg.bloodType}</span>
         </div>`
      : '';

    const heightRgHtml = hasUpgrade('height_ruler')
      ? `<div class="doc-field inspectable" data-inspect-type="rg_height" data-inspect-label="Altura no RG">
           <span class="doc-field-label">Altura</span>
           <span class="doc-field-value">${(citizen.rg.height / 100).toFixed(2).replace('.', ',')}m</span>
         </div>`
      : '';

    const regRgHtml = week >= 14
      ? `<div class="doc-field inspectable" data-inspect-type="rg_regnum" data-inspect-label="Nº Registro no RG">
           <span class="doc-field-label">Reg. Geral</span>
           <span class="doc-field-value" style="font-size:15px;">${citizen.rg.regNumber}</span>
         </div>`
      : '';

    const maritalRgHtml = week >= 11
      ? `<div class="doc-field inspectable" data-inspect-type="rg_marital" data-inspect-label="Estado Civil no RG">
           <span class="doc-field-label">Est. Civil</span>
           <span class="doc-field-value" style="font-size:15px;">${citizen.rg.maritalStatus}</span>
         </div>`
      : '';

    const weightRgHtml = hasUpgrade('scale')
      ? `<div class="doc-field inspectable" data-inspect-type="rg_weight" data-inspect-label="Peso no RG">
           <span class="doc-field-label">Peso</span>
           <span class="doc-field-value">${citizen.rg.weight} kg</span>
         </div>`
      : '';

    const cityRgHtml = week >= 2
      ? `<div class="doc-field inspectable" data-inspect-type="rg_city" data-inspect-label="Cidade no Passaporte">
           <span class="doc-field-label">Cidade (Travessia)</span>
           <span class="doc-field-value">${citizen.rg.city}</span>
         </div>`
      : '';

    const rgSigHtml = week >= 16
      ? `<div class="doc-field inspectable" data-inspect-type="rg_sig" data-inspect-label="Assinatura no RG">
           <span class="doc-field-label">Assinatura</span>
           <canvas width="110" height="24" class="sig-canvas rg-sig-canvas"></canvas>
         </div>`
      : '';

    const sealRgHtml = week >= 4
      ? `<div class="rg-seal ${sealClass} inspectable" data-inspect-type="rg_seal" data-inspect-label="Selo do RG">
           <span class="rg-seal-icon">${sealIcon}</span>
           <span>${sealText}</span>
         </div>`
      : '';

    rgEl.innerHTML = `
      <div class="doc-header">
        <span>${week >= 2 ? 'PASSAPORTE / IDENTIDADE (RG)' : 'CARTEIRA DE IDENTIDADE (RG)'}</span>
        <span>OFICIAL</span>
      </div>
      <div class="rg-body">
        <div class="rg-photo-box">
          <canvas width="80" height="80" class="pixel-canvas inspectable" data-inspect-type="rg_photo" data-inspect-label="Foto no RG"></canvas>
        </div>
        <div class="rg-fields">
          <div class="doc-field inspectable" data-inspect-type="rg_name" data-inspect-label="Nome no RG">
            <span class="doc-field-label">Nome Completo</span>
            <span class="doc-field-value">${citizen.rg.name}</span>
          </div>
          <div class="rg-row-split">
            <div class="doc-field inspectable" data-inspect-type="rg_dob" data-inspect-label="Nascimento no RG">
              <span class="doc-field-label">Nascimento</span>
              <span class="doc-field-value">${citizen.rg.dob}</span>
            </div>
            ${state.day >= 2 ? `<div class="doc-field inspectable" data-inspect-type="rg_gender" data-inspect-label="Sexo no RG">
              <span class="doc-field-label">Sexo</span>
              <span class="doc-field-value">${citizen.rg.gender || citizen.actualGender || 'M'}</span>
            </div>` : ''}
            ${weightRgHtml}
            ${bloodRgHtml}
          </div>
          <div class="rg-row-split">
            ${heightRgHtml}
            ${maritalRgHtml}
            ${regRgHtml}
          </div>
          ${state.day >= 71 ? `<div class="doc-field inspectable" data-inspect-type="rg_trait" data-inspect-label="Sinal Particular no RG">
            <span class="doc-field-label">Sinal Particular</span>
            <span class="doc-field-value">${citizen.rg.trait || 'Sem marcas'}</span>
          </div>` : ''}
          ${cityRgHtml}
          <div class="doc-field inspectable" data-inspect-type="rg_expiry" data-inspect-label="Validade do RG">
            <span class="doc-field-label">Validade</span>
            <span class="doc-field-value">${citizen.rg.expiry}</span>
          </div>
          ${rgSigHtml}
          <div class="uv-secret-mark ${uvMarkClass} inspectable" data-inspect-type="rg_uv" data-inspect-label="Marca UV do RG">${citizen.hasGluedEdge ? 'UV: [EMENDA DE COLA NA BORDA!]' : uvMarkText}</div>
        </div>
        ${sealRgHtml}
      </div>
    `;
    els.deskDocuments.appendChild(rgEl);
    window.PortraitRenderer.draw(rgEl.querySelector('.rg-photo-box canvas'), citizen.rg.photoAppearance, { isPhoto: true });
    const rgSigCanvas = rgEl.querySelector('.rg-sig-canvas');
    if (rgSigCanvas) window.PortraitRenderer.drawSignature(rgSigCanvas, citizen.rg.sigSeed);
    makeDraggable(rgEl);

    // 2. FORMULÁRIO DE REGISTRO
    const formEl = document.createElement('div');
    formEl.className = 'doc-card doc-form';
    formEl.id = 'active-form-doc';
    formEl.dataset.docType = 'form';
    formEl.style.left = `${formLeft}px`;
    formEl.style.top = `${formTop}px`;
    formEl.style.zIndex = ++state.zCounter;

    const bloodFormHtml = week >= 7
      ? `<div class="doc-field inspectable" data-inspect-type="form_blood" data-inspect-label="Tipo Sanguíneo no Formulário">
           <span class="doc-field-label">Tipo Sanguíneo</span>
           <span class="doc-field-value">${citizen.form.bloodType}</span>
         </div>`
      : '';

    const cepFormHtml = week >= 11
      ? `<div class="doc-field inspectable" data-inspect-type="form_cep" data-inspect-label="CEP no Formulário">
           <span class="doc-field-label">CEP</span>
           <span class="doc-field-value">${citizen.form.cep}</span>
         </div>`
      : '';

    const incomeFormHtml = week >= 13
      ? `<div class="doc-field inspectable" data-inspect-type="form_income" data-inspect-label="Renda Mensal no Formulário">
           <span class="doc-field-label">Renda (${state.dayConfig.taxRatePct}% DAR)</span>
           <span class="doc-field-value">R$ ${citizen.form.income},00</span>
         </div>`
      : '';

    const sigFormHtml = week >= 16
      ? `<div class="doc-field inspectable" data-inspect-type="form_sig" data-inspect-label="Caligrafia no Formulário">
           <span class="doc-field-label">Assinatura (Caligrafia)</span>
           ${citizen.form.signed ? '<canvas width="110" height="24" class="sig-canvas form-sig-canvas"></canvas>' : '<div class="form-signature missing">[SEM ASSINATURA]</div>'}
         </div>`
      : (week >= 9
        ? `<div class="doc-field inspectable" data-inspect-type="form_signature" data-inspect-label="Assinatura no Formulário">
             <span class="doc-field-label">Assinatura</span>
             <div class="form-signature ${citizen.form.signed ? '' : 'missing'}">${citizen.form.signed ? citizen.form.name : '[SEM ASSINATURA]'}</div>
           </div>`
        : '');

    const jobFormHtml = (week >= 2 || hasUpgrade('phone')) && citizen.job
      ? `<div class="doc-field inspectable" data-inspect-type="form_profession" data-inspect-label="Profissão no Formulário">
           <span class="doc-field-label">${hasUpgrade('phone') ? `Profissão / Local (Tel: ${citizen.job.phone})` : 'Profissão Declarada'}</span>
           <span class="doc-field-value" style="font-size:16px;">${hasUpgrade('phone') ? `${citizen.job.role} — ${citizen.job.company}` : citizen.job.role}</span>
         </div>`
      : '';

    formEl.innerHTML = `
      <div class="doc-header">
        <span>FORMULÁRIO DE REGISTRO</span>
        <span class="inspectable" data-inspect-type="form_protocol" data-inspect-label="Protocolo do Formulário">${citizen.form.protocol}</span>
      </div>
      <div class="form-body">
        <div class="doc-field inspectable" data-inspect-type="form_name" data-inspect-label="Nome no Formulário">
          <span class="doc-field-label">Nome Declarado</span>
          <span class="doc-field-value">${citizen.form.name}</span>
        </div>
        <div class="doc-field inspectable" data-inspect-type="form_purpose" data-inspect-label="Finalidade no Formulário">
          <span class="doc-field-label">Finalidade do Registro</span>
          <span class="doc-field-value">${citizen.form.purpose}</span>
        </div>
        ${citizen.guarantorName ? `<div class="doc-field inspectable" data-inspect-type="form_guarantor" data-inspect-label="Fiador no Formulário"><span class="doc-field-label">Fiador / Testemunha</span><span class="doc-field-value">${citizen.guarantorName}</span></div>` : ''}
        ${citizen.timeWindow ? `<div class="doc-field inspectable" data-inspect-type="form_timewindow" data-inspect-label="Janela de Horário"><span class="doc-field-label">Janela do Passe</span><span class="doc-field-value">${citizen.timeWindow}</span></div>` : ''}
        ${citizen.inkColor ? `<div class="doc-field inspectable" data-inspect-type="form_ink" data-inspect-label="Cor da Tinta"><span class="doc-field-label">Cor da Tinta</span><span class="doc-field-value" style="color:${citizen.inkColor === 'VERMELHA' ? '#b02020' : '#1b3a7a'};">${citizen.inkColor}</span></div>` : ''}
        ${citizen.requiresFiscalStamp ? '<div style="font-size:12px;color:#8a1c1c;font-weight:bold;background:#fff0b3;padding:2px 4px;margin:2px 0;">🔏 EXIGE VISTO FISCAL ANTES DO CARIMBO!</div>' : ''}
        ${citizen.dirtyDocs ? '<div style="font-size:12px;color:#fff;font-weight:bold;background:#782020;padding:2px 4px;margin:2px 0;">☣️ DOCUMENTO CONTAMINADO — USE 🧴 ÁLCOOL!</div>' : ''}
        ${jobFormHtml}
        <div class="rg-row-split">
          <div class="doc-field inspectable" data-inspect-type="form_date" data-inspect-label="Data do Formulário">
            <span class="doc-field-label">Data do Pedido</span>
            <span class="doc-field-value">${citizen.form.date}</span>
          </div>
          ${state.day >= 2 ? `<div class="doc-field inspectable" data-inspect-type="form_gender" data-inspect-label="Sexo no Formulário">
            <span class="doc-field-label">Sexo</span>
            <span class="doc-field-value">${citizen.form.gender || citizen.actualGender || 'M'}</span>
          </div>` : ''}
          ${bloodFormHtml}
          ${cepFormHtml}
          ${incomeFormHtml}
        </div>
        ${sigFormHtml}
        <div class="form-stamp-zone" id="form-stamp-zone">
          AGUARDANDO CARIMBO
        </div>
      </div>
    `;
    els.deskDocuments.appendChild(formEl);
    const formSigCanvas = formEl.querySelector('.form-sig-canvas');
    if (formSigCanvas) window.PortraitRenderer.drawSignature(formSigCanvas, citizen.form.sigSeed);
    makeDraggable(formEl);

    // 3. GUIA DE TAXA (DAR)
    if (citizen.tax) {
      const taxEl = document.createElement('div');
      taxEl.className = 'doc-card doc-tax';
      taxEl.dataset.docType = 'tax';
      taxEl.style.left = `${taxLeft}px`;
      taxEl.style.top = `${taxTop}px`;
      taxEl.style.zIndex = ++state.zCounter;

      const statusClass = citizen.tax.paid ? 'paid' : 'unpaid';
      const statusText = citizen.tax.paid ? 'PAGO ✓' : 'PENDENTE ✕';

      const bankHtml = week >= 13 && citizen.tax.bank
        ? `<div class="doc-field inspectable" data-inspect-type="tax_bank" data-inspect-label="Banco Emissor da DAR">
             <span class="doc-field-label">Banco Emissor</span>
             <span class="doc-field-value" style="font-size:15px;">${citizen.tax.bank}</span>
           </div>`
        : '';

      taxEl.innerHTML = `
        <div class="doc-header">
          <span>GUIA DE TAXA (DAR)</span>
          <span>${citizen.tax.code}</span>
        </div>
        <div class="tax-body">
          <div class="doc-field inspectable" data-inspect-type="tax_name" data-inspect-label="Nome na Guia de Taxa">
            <span class="doc-field-label">Contribuinte</span>
            <span class="doc-field-value">${citizen.tax.name}</span>
          </div>
          ${bankHtml}
          <div class="doc-field inspectable" data-inspect-type="tax_amount" data-inspect-label="Valor Pago na DAR">
            <span class="doc-field-label">Valor Recolhido</span>
            <span class="doc-field-value">${citizen.tax.amount}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Bancária</span>
            <span class="tax-status ${statusClass} inspectable" data-inspect-type="tax_status" data-inspect-label="Status da Guia de Taxa">${statusText}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(taxEl);
      makeDraggable(taxEl);
    }

    // 3B. CARTEIRA DE VACINAÇÃO (SEMANA 4+)
    if (citizen.vaccine) {
      const vacEl = document.createElement('div');
      vacEl.className = 'doc-card doc-vaccine';
      vacEl.dataset.docType = 'vaccine';
      vacEl.style.left = `${Math.max(120, formLeft - 70)}px`;
      vacEl.style.top = `${Math.min(deskH - 180, 340)}px`;
      vacEl.style.zIndex = ++state.zCounter;

      const vacClass = citizen.vaccine.status === 'EM DIA' ? 'paid' : 'unpaid';
      vacEl.innerHTML = `
        <div class="doc-header">
          <span>💉 CARTEIRA DE VACINAÇÃO</span>
          <span>SAÚDE</span>
        </div>
        <div class="vaccine-body">
          <div class="doc-field">
            <span class="doc-field-label">Portador</span>
            <span class="doc-field-value">${citizen.vaccine.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="vaccine_name" data-inspect-label="Vacina Aplicada">
            <span class="doc-field-label">Dose Registrada</span>
            <span class="doc-field-value">${citizen.vaccine.vaccine}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação</span>
            <span class="tax-status ${vacClass} inspectable" data-inspect-type="vaccine_status" data-inspect-label="Status da Vacina">${citizen.vaccine.status}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(vacEl);
      makeDraggable(vacEl);
    }

    // 3C. CERTIDÃO DE ANTECEDENTES CRIMINAIS (SEMANA 7+ — 4º DOCUMENTO!)
    if (citizen.record) {
      const recEl = document.createElement('div');
      recEl.className = 'doc-card doc-record';
      recEl.dataset.docType = 'record';
      recEl.style.left = `${Math.max(120, rgLeft + 30)}px`;
      recEl.style.top = `${Math.min(deskH - 175, 345)}px`;
      recEl.style.zIndex = ++state.zCounter;

      const recClass = citizen.record.status === 'NADA CONSTA' ? 'paid' : 'unpaid';
      recEl.innerHTML = `
        <div class="doc-header">
          <span>📑 ANTECEDENTES CRIMINAIS</span>
          <span>POLÍCIA</span>
        </div>
        <div class="record-body">
          <div class="doc-field">
            <span class="doc-field-label">Cidadão</span>
            <span class="doc-field-value">${citizen.record.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="record_regnum" data-inspect-label="Nº RG na Certidão">
            <span class="doc-field-label">Registro Geral (RG)</span>
            <span class="doc-field-value">${citizen.record.regNumber}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Criminal</span>
            <span class="tax-status ${recClass} inspectable" data-inspect-type="record_status" data-inspect-label="Situação Criminal">${citizen.record.status}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(recEl);
      makeDraggable(recEl);
    }

    // 3D. PACOTE SUSPEITO TIC-TAC (SEMANA 9+ — BOMBA NA MESA!)
    stopBombTimer();
    if (citizen.hasBombPackage) {
      const bombEl = document.createElement('div');
      bombEl.className = 'doc-card doc-bomb';
      bombEl.id = 'active-bomb-doc';
      bombEl.dataset.docType = 'bomb';
      bombEl.style.left = `${Math.max(130, Math.floor(deskW / 2) - 125)}px`;
      bombEl.style.top = '175px';
      bombEl.style.zIndex = ++state.zCounter + 20;

      const safeWireId = (state.dayConfig && state.dayConfig.advCfg && state.dayConfig.advCfg.safeBombWire && state.dayConfig.advCfg.safeBombWire.id) || 'red';
      bombEl.innerHTML = `
        <div class="doc-header">
          <span>💣 PACOTE SUSPEITO</span>
          <span>TIC-TAC!</span>
        </div>
        <div class="bomb-body">
          <div style="font-size:14.5px;">Corte o fio certo conforme o Manual desta semana!</div>
          <div id="bomb-timer-text" class="bomb-timer">7.0s</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="pixel-btn warn-btn btn-wire-cut" data-wire="red" style="font-size:6px;padding:4px 5px;">🔴 VERMELHO</button>
            <button type="button" class="pixel-btn primary btn-wire-cut" data-wire="blue" style="font-size:6px;padding:4px 5px;">🔵 AZUL</button>
            <button type="button" class="pixel-btn accent btn-wire-cut" data-wire="yellow" style="font-size:6px;padding:4px 5px;">🟡 AMARELO</button>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(bombEl);
      bombEl.querySelectorAll('.btn-wire-cut').forEach(wBtn => {
        wBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          stopBombTimer();
          bombEl.remove();
          if (wBtn.dataset.wire === safeWireId) {
            state.bonusToday += 25;
            window.RetroAudio.playMatchOk();
            setStatus('<strong>✂️ FIO CERTO CORTADO!</strong> Pacote neutralizado (+R$ 25)!', 'no-match');
          } else {
            window.RetroAudio.playGlassSmash();
            addBoothScar('scorch');
            changeHealth(-25);
            setStatus('<strong>💥 FIO ERRADO! BOOOOM!</strong> A bomba explodiu (-25% ❤️ Saúde)!', 'match-found');
          }
          updateHUD();
        });
      });
      makeDraggable(bombEl);
      startBombTimer(bombEl);
    }

    // 3E. PERMISSÃO DIPLOMÁTICA (SEMANA 21+ — PAÍSES EM GUERRA VS ALIADOS!)
    if (citizen.diplomatic) {
      const dipEl = document.createElement('div');
      dipEl.className = 'doc-card doc-diplomatic';
      dipEl.dataset.docType = 'diplomatic';
      dipEl.style.left = `${Math.max(125, formLeft - 45)}px`;
      dipEl.style.top = `${Math.min(deskH - 170, 355)}px`;
      dipEl.style.zIndex = ++state.zCounter;
      dipEl.innerHTML = `
        <div class="doc-header">
          <span>🌍 PERMISSÃO DIPLOMÁTICA</span>
          <span>${citizen.diplomatic.code}</span>
        </div>
        <div class="diplomatic-body">
          <div class="doc-field">
            <span class="doc-field-label">Portador</span>
            <span class="doc-field-value">${citizen.diplomatic.name}</span>
          </div>
          <div class="doc-field inspectable" data-inspect-type="dip_country" data-inspect-label="País de Origem">
            <span class="doc-field-label">País de Origem</span>
            <span class="doc-field-value">${citizen.diplomatic.country}</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(dipEl);
      makeDraggable(dipEl);
    }

    // 4. BILHETE ESTRANHO ESCONDIDO (HUMOR NEGRO + TINTA UV)
    if (citizen.hiddenNote) {
      const noteEl = document.createElement('div');
      noteEl.className = 'doc-card doc-note';
      noteEl.dataset.docType = 'note';
      noteEl.style.left = `${Math.max(115, deskW - 275)}px`;
      noteEl.style.top = `${Math.min(deskH - 180, 390)}px`;
      noteEl.style.zIndex = ++state.zCounter;

      noteEl.innerHTML = `
        <div class="doc-header">
          <span>🗒️ BILHETE ESCONDIDO</span>
          <span>???</span>
        </div>
        <div class="note-body">
          <div class="note-title">${citizen.hiddenNote.title}</div>
          <div>${citizen.hiddenNote.body}</div>
          <div class="uv-secret-mark">${citizen.hiddenNote.uvSecret}</div>
        </div>
      `;
      els.deskDocuments.appendChild(noteEl);
      makeDraggable(noteEl);
    }

    // 4B. CARTÃO / PANFLETO DE SERVIÇO VIRÁVEL (MENSAGEM ESCONDIDA NO VERSO!)
    if (citizen.serviceFlyer) {
      const f = citizen.serviceFlyer;
      const flyerEl = document.createElement('div');
      flyerEl.className = `doc-card doc-service-card theme-${f.theme}`;
      flyerEl.dataset.docType = 'service_flyer';
      flyerEl.style.left = `${Math.max(120, Math.min(deskW - 285, wideDesk ? 340 : 140))}px`;
      flyerEl.style.top = `${Math.min(deskH - 175, 365)}px`;
      flyerEl.style.zIndex = ++state.zCounter;

      const esc = f.escortInvite;
      const escortBtnHtml = esc
        ? `<button type="button" class="btn-escort-accept" ${state.money < esc.cost ? 'disabled' : ''}>💋 ACEITAR CONVITE DE ${esc.name.toUpperCase()} (-R$ ${esc.cost} · +${esc.health}%❤️ +${esc.sanity}%🧠)</button>`
        : '';

      const prop = f.proposal;
      const propBtnHtml = prop
        ? `<div class="flyer-proposal-actions" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
             <button type="button" class="pixel-btn primary btn-flyer-prop-accept" style="font-size:6.5px;padding:4px 6px;">${prop.acceptLabel} (~R$ ${prop.reward} · Risco ${prop.riskPct}%)</button>
             <button type="button" class="pixel-btn warn-btn btn-flyer-prop-ignore" style="font-size:6.5px;padding:4px 6px;">🚫 IGNORAR</button>
           </div>`
        : '';

      flyerEl.innerHTML = `
        <div class="service-front">
          <div class="service-header">
            <span>${f.icon} ${f.title}</span>
            <button type="button" class="btn-flip-card" title="Virar cartão para ver o verso">🔄 VIRAR</button>
          </div>
          <div class="service-body">
            <div class="service-tag">${f.tag} · TEL: ${f.phone}</div>
            <div class="service-slogan">${f.slogan}</div>
            <div class="service-promo">${f.promo}</div>
            <div class="service-flip-hint">✍️ Parece haver algo rabiscado atrás... clique em VIRAR!</div>
          </div>
        </div>
        <div class="service-back hidden">
          <div class="service-header back-hdr">
            <span>✍️ VERSO — ${f.backBadge}</span>
            <button type="button" class="btn-flip-card" title="Voltar para a frente">🔄 FRENTE</button>
          </div>
          <div class="service-back-body tone-${f.backTone}">
            <div class="service-handwriting">${f.backMessage}</div>
            <div class="service-sig">${f.backSignature}</div>
            ${propBtnHtml}
            ${escortBtnHtml}
            <div class="uv-secret-mark">${f.uvSecret}</div>
          </div>
        </div>
      `;

      const propAcceptBtn = flyerEl.querySelector('.btn-flyer-prop-accept');
      const propIgnoreBtn = flyerEl.querySelector('.btn-flyer-prop-ignore');
      if (propAcceptBtn && prop) {
        propAcceptBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (prop.status !== 'pending') return;
          prop.status = 'accepted';
          propAcceptBtn.disabled = true;
          if (propIgnoreBtn) propIgnoreBtn.disabled = true;

          const roll = Math.random() * 100;
          const isImmediateScam = roll < (prop.riskPct * 0.35);
          const hasFutureProblem = !isImmediateScam && roll < prop.riskPct;

          if (isImmediateScam) {
            const loss = Math.round(prop.reward * 0.55);
            state.money -= loss;
            state.bmHeat = Math.min(100, (state.bmHeat || 0) + prop.heat);
            changeSanity(-8);
            window.RetroAudio.playSiren();
            propAcceptBtn.textContent = `💥 GOLPE! (-R$ ${loss})`;
            printCitation(`VERSO DO BILHETE: A proposta (${f.backBadge}) era golpe imediato! Prejuízo de -R$ ${loss} e +${prop.heat}% Calor!`, loss);
            setStatus(`<strong>💥 VOCÊ CAIU NA PROPOSTA DO BILHETE!</strong> Prejuízo de <strong>-R$ ${loss}</strong> e +${prop.heat}% Calor Policial!`, 'match-found');
          } else {
            state.money += prop.reward;
            state.bonusToday += prop.reward;
            state.bmHeat = Math.min(100, (state.bmHeat || 0) + prop.heat);
            if (prop.sanityGain) changeSanity(prop.sanityGain);
            if (prop.healthGain) changeHealth(prop.healthGain);
            if (prop.ammoGain) state.ammo = Math.min(12, state.ammo + prop.ammoGain);
            changeFactionRep(prop.repGov, prop.repOutlaw, prop.repRebel, prop.repCult);
            window.RetroAudio.playCash();
            propAcceptBtn.textContent = `✓ ACEITO (+R$ ${prop.reward})`;

            let futureHint = '';
            if (hasFutureProblem && prop.futureTrouble) {
              if (!Array.isArray(state.delayedConsequences)) state.delayedConsequences = [];
              const delay = 2 + Math.floor(Math.random() * 3); // 2 a 4 dias depois!
              state.delayedConsequences.push({
                dueDay: state.day + delay,
                ...prop.futureTrouble
              });
              futureHint = ' (⚠ Mas você teve um mau pressentimento sobre os próximos dias...)';
            }
            const extras = [
              prop.sanityGain ? `+${prop.sanityGain}%🧠` : '',
              prop.healthGain ? `+${prop.healthGain}%❤️` : '',
              prop.ammoGain ? `+${prop.ammoGain}🔫` : ''
            ].filter(Boolean).join(' ');
            setStatus(`<strong>💰 PROPOSTA DO BILHETE ACEITA!</strong> Lucro: <strong>+R$ ${prop.reward}</strong> ${extras}${futureHint}`, 'no-match');
          }
          saveProgress();
          updateHUD();
        });
      }
      if (propIgnoreBtn && prop) {
        propIgnoreBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (prop.status !== 'pending') return;
          prop.status = 'ignored';
          if (propAcceptBtn) propAcceptBtn.disabled = true;
          propIgnoreBtn.disabled = true;
          propIgnoreBtn.textContent = '✓ IGNORADA';
          window.RetroAudio.playPaperDrop();
          setStatus('<strong>🚫 PROPOSTA IGNORADA:</strong> Você fingiu que nem leu o verso do bilhete. Melhor dormir tranquilo!', 'no-match');
        });
      }

      const escBtn = flyerEl.querySelector('.btn-escort-accept');
      if (escBtn && esc) {
        escBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (esc.accepted || state.money < esc.cost) return;
          esc.accepted = true;
          state.money -= esc.cost;
          state.escortVisits = (state.escortVisits || 0) + 1;
          state.health = Math.min(100, state.health + esc.health);
          state.sanity = Math.min(100, state.sanity + esc.sanity);
          window.RetroAudio.playMatchOk();
          escBtn.disabled = true;
          escBtn.textContent = '✓ CONVITE ACEITO — ENCONTRO MARCADO!';
          let extra = '';
          if (Math.random() < 0.18 && Array.isArray(state.family)) {
            state.family.forEach(m => { if (!m.lost && !m.isSecond) m.comfort = Math.max(5, m.comfort - 8); });
            extra = ' (⚠ Sua família sentiu cheiro de perfume caro em casa: -8% conforto!)';
          }
          saveProgress();
          updateHUD();
          setStatus(`<strong>💋 NOITE VIP COM ${esc.name.toUpperCase()} (${esc.club}):</strong> -R$ ${esc.cost} → <strong>+${esc.health}% ❤️ Saúde · +${esc.sanity}% 🧠 Sanidade</strong>!${extra}`, 'no-match');
        });
      }

      const frontEl = flyerEl.querySelector('.service-front');
      const backEl = flyerEl.querySelector('.service-back');
      flyerEl.querySelectorAll('.btn-flip-card').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.RetroAudio.playPaperPick();
          const showingBack = backEl.classList.contains('hidden');
          frontEl.classList.toggle('hidden', showingBack);
          backEl.classList.toggle('hidden', !showingBack);
          flyerEl.classList.toggle('flipped', showingBack);
        });
      });

      els.deskDocuments.appendChild(flyerEl);
      makeDraggable(flyerEl);
    }

    // 4C. BILHETE CLANDESTINO DO MERCADO NEGRO (ÓRGÃOS, DROGAS, CONTRABANDO PESADO)
    if (citizen.blackMarketOffer) {
      const bm = citizen.blackMarketOffer;
      const bmEl = document.createElement('div');
      bmEl.className = 'doc-card doc-blackmarket';
      bmEl.dataset.docType = 'blackmarket';
      bmEl.style.left = `${Math.max(120, Math.min(deskW - 290, wideDesk ? 220 : 125))}px`;
      bmEl.style.top = `${Math.min(deskH - 185, 345)}px`;
      bmEl.style.zIndex = ++state.zCounter;

      const canAffordBm = state.money >= bm.buyCost;
      bmEl.innerHTML = `
        <div class="doc-header">
          <span>🕶️ MERCADO NEGRO · ${bm.category}</span>
          <span>SIGILO</span>
        </div>
        <div class="bm-body">
          <div class="bm-broker">FORNECEDOR: ${bm.broker}</div>
          <div class="bm-item-name">${bm.icon} ${bm.name}</div>
          <div class="bm-desc">${bm.desc}</div>
          <div class="bm-stats">
            <span class="profit">REVENDA: R$ ${bm.sellMin}–${bm.sellMax}</span>
            <span class="risk">RISCO: ${bm.riskPct}%</span>
          </div>
          <div class="bm-actions">
            <button type="button" class="btn-bm-buy" ${!canAffordBm ? 'disabled' : ''}>🕶️ COMPRAR (-R$ ${bm.buyCost})</button>
            <button type="button" class="btn-bm-burn">🔥 QUEIMAR</button>
          </div>
        </div>
      `;

      bmEl.querySelector('.btn-bm-buy').addEventListener('click', (e) => {
        e.stopPropagation();
        if (bm.status !== 'pending' || state.money < bm.buyCost) return;
        bm.status = 'bought';
        state.money -= bm.buyCost;
        if (!Array.isArray(state.blackMarketStash)) state.blackMarketStash = [];
        state.blackMarketStash.push({ ...bm, heldDays: 0 });
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 12);
        changeFactionRep(-5, 7);
        window.RetroAudio.playCash();
        bmEl.remove();
        saveProgress();
        updateHUD();
        setStatus(`<strong>🕶️ COMPRA CLANDESTINA FEITA!</strong> ${bm.icon} ${bm.name} escondido no estoque — venda no fim do dia! (+12% Calor Policial)`, 'match-found');
      });

      bmEl.querySelector('.btn-bm-burn').addEventListener('click', (e) => {
        e.stopPropagation();
        if (bm.status !== 'pending') return;
        bm.status = 'burned';
        state.bmHeat = Math.max(0, (state.bmHeat || 0) - 3);
        changeFactionRep(2, 0);
        window.RetroAudio.playPaperDrop();
        bmEl.remove();
        setStatus('<strong>🔥 BILHETE DO MERCADO NEGRO QUEIMADO!</strong> Melhor não se meter nisso hoje (+2% GOV).', 'no-match');
      });

      els.deskDocuments.appendChild(bmEl);
      makeDraggable(bmEl);
    }

    // 4D. CARTÃO DE ACOMPANHANTE / DUPLA NO GUICHÊ (SEMANA 15+)
    if (citizen.pairCompanion) {
      const pairEl = document.createElement('div');
      pairEl.className = 'doc-card doc-pair';
      pairEl.dataset.docType = 'pair';
      pairEl.style.left = `${Math.max(120, Math.min(deskW - 265, wideDesk ? 380 : 135))}px`;
      pairEl.style.top = `${Math.min(deskH - 165, 290)}px`;
      pairEl.style.zIndex = ++state.zCounter;
      pairEl.innerHTML = `
        <div class="doc-header">
          <span>👥 DUPLA NO GUICHÊ</span>
          <span>${citizen.pairCompanion.relation.toUpperCase()}</span>
        </div>
        <div class="bm-body" style="color:#1f1b16;">
          <div><strong>Acompanhante:</strong> ${citizen.pairCompanion.name}</div>
          <div style="font-size:15px;color:#6e221d;">${citizen.pairCompanion.impostorHint}</div>
        </div>
      `;
      els.deskDocuments.appendChild(pairEl);
      makeDraggable(pairEl);
    }

    // 4E. URNA ELEITORAL FRAUDULENTA (A CADA 3 SEMANAS)
    if (citizen.hasElectionBallot) {
      const elBallot = document.createElement('div');
      elBallot.className = 'doc-card doc-election';
      elBallot.dataset.docType = 'election';
      elBallot.style.left = `${Math.max(120, Math.min(deskW - 280, wideDesk ? 260 : 125))}px`;
      elBallot.style.top = `${Math.min(deskH - 180, 320)}px`;
      elBallot.style.zIndex = ++state.zCounter;
      elBallot.innerHTML = `
        <div class="doc-header">
          <span>🗳️ URNA ELEITORAL DE BUROCRÁTIA</span>
          <span>SECRETO</span>
        </div>
        <div class="bm-body" style="color:#151b24;">
          <div style="font-size:15px;">O governo mandou a urna no balcão! O que você faz com os votos?</div>
          <div class="bm-actions" style="flex-direction:column;">
            <button type="button" class="btn-el-gov" style="background:#245c38;color:#fff;">🏛️ FRAUDAR PRO GOVERNO (+12% GOV)</button>
            <button type="button" class="btn-el-band" style="background:#8c221d;color:#ffe382;">☠️ PROS BANDIDOS (+R$ 80 / +12% BAND)</button>
            <button type="button" class="btn-el-clean" style="background:#3b4a5e;color:#fff;">🗳️ VOTO LIMPO (+10% Sanidade)</button>
          </div>
        </div>
      `;
      elBallot.querySelector('.btn-el-gov').addEventListener('click', (e) => {
        e.stopPropagation();
        changeFactionRep(12, -8);
        unlockAchievement('election_rig');
        elBallot.remove();
        setStatus('<strong>🗳️ ELEIÇÃO FRAUDADA PRO GOVERNO!</strong> (+12% GOV / -8% BAND)', 'no-match');
      });
      elBallot.querySelector('.btn-el-band').addEventListener('click', (e) => {
        e.stopPropagation();
        state.money += 80;
        changeFactionRep(-10, 12);
        unlockAchievement('election_rig');
        elBallot.remove();
        updateHUD();
        setStatus('<strong>🗳️ VOTOS VENDIDOS PROS BANDIDOS!</strong> (+R$ 80 / +12% BAND / -10% GOV)', 'match-found');
      });
      elBallot.querySelector('.btn-el-clean').addEventListener('click', (e) => {
        e.stopPropagation();
        state.sanity = Math.min(100, state.sanity + 10);
        unlockAchievement('election_rig');
        elBallot.remove();
        updateHUD();
        setStatus('<strong>🗳️ VOTO LIMPO REGISTRADO!</strong> Sua consciência agradece (+10% Sanidade).', 'no-match');
      });
      els.deskDocuments.appendChild(elBallot);
      makeDraggable(elBallot);
    }

    // 4F. CARTÃO DE PROPINA DO POLICIAL CORRUPTO (SEMANA 9+ / DIA 41+)
    if (citizen.corruptCop) {
      const cop = citizen.corruptCop;
      const copEl = document.createElement('div');
      copEl.className = 'doc-card doc-corrupt-cop';
      copEl.dataset.docType = 'corrupt_cop';
      copEl.style.left = `${Math.max(120, Math.min(deskW - 285, wideDesk ? 280 : 125))}px`;
      copEl.style.top = `${Math.min(deskH - 180, 310)}px`;
      copEl.style.zIndex = ++state.zCounter + 5;

      const canPayCop = state.money >= cop.demand;
      copEl.innerHTML = `
        <div class="doc-header">
          <span>👮 INSPEÇÃO POLICIAL · ${cop.badge}</span>
          <span>EXIGÊNCIA</span>
        </div>
        <div class="bm-body" style="color:#e8f0f8;">
          <div style="font-size:16px;">"Passa <strong>R$ ${cop.demand}</strong> pro café da Delegacia ou mando a <strong>🚨 GUARDA</strong> boicotar seu guichê hoje!"</div>
          <div class="bm-actions">
            <button type="button" class="btn-cop-pay" style="background:#245c38;color:#fff;" ${!canPayCop ? 'disabled' : ''}>💵 PAGAR (-R$ ${cop.demand})</button>
            <button type="button" class="btn-cop-refuse" style="background:#8c221d;color:#ffe382;">🚫 RECUSAR</button>
          </div>
        </div>
      `;
      copEl.querySelector('.btn-cop-pay').addEventListener('click', (e) => {
        e.stopPropagation();
        if (cop.status !== 'pending' || state.money < cop.demand) return;
        cop.status = 'paid';
        state.money -= cop.demand;
        changeFactionRep(4, 0);
        window.RetroAudio.playCash();
        copEl.remove();
        updateHUD();
        showDialogue('POLICIAL CORRUPTO', 'Assim que eu gosto, oficial! A Guarda continua de olho no seu botão hoje. Pode carimbar meu papel aí!', 120);
        setStatus(`<strong>👮 PROPINA PAGA (-R$ ${cop.demand}):</strong> A Guarda continua trabalhando hoje (+4% GOV).`, 'no-match');
      });
      copEl.querySelector('.btn-cop-refuse').addEventListener('click', (e) => {
        e.stopPropagation();
        if (cop.status !== 'pending') return;
        cop.status = 'refused';
        state.copBoycottToday = true;
        state.finesToday += 20;
        changeSanity(6);
        window.RetroAudio.playSiren();
        copEl.remove();
        printCitation('BOICOTE POLICIAL! Você recusou propina ao Inspetor — botão 🚨 GUARDA desativado hoje + multa inventada (-R$ 20)!', 20);
        updateGadgetButtons();
        updateHUD();
        showDialogue('POLICIAL CORRUPTO', 'Bancando o honesto?! Então se vira SEM A GUARDA o resto do dia — e toma R$ 20 de multa por poeira no vidro!', 105, { menacing: true });
        setStatus('<strong>👮 BOICOTE DA POLÍCIA!</strong> Botão 🚨 GUARDA bloqueado hoje (+6% Sanidade por integridade)!', 'match-found');
      });
      els.deskDocuments.appendChild(copEl);
      makeDraggable(copEl);
    }

    // 4G. EMBAIXADOR VIP COM IMUNIDADE DIPLOMÁTICA (SEMANA 13+)
    // 🐶 Pet/Filho no Colo + 💧 Campo Borrado + 💍 Relíquia + 🌹 Admirador + 👑 VIP Fura-Fila + 💵 Troco + 🐀 Dica de Delação
    if (els.boothCompanionBadge) {
      if (citizen.hasPetOrChild) {
        els.boothCompanionBadge.textContent = `${citizen.hasPetOrChild.icon} ${citizen.hasPetOrChild.label}`;
        els.boothCompanionBadge.classList.remove('hidden');
      } else {
        els.boothCompanionBadge.classList.add('hidden');
      }
    }
    // 👀 10. Auditor na Cabine + 🚨 8. Detector de Metais + 📋 Dossiê Extremo (5,6,11,15,17,18,19,20,34) + 🔄 9. Troca-Troca
    if (els.auditorBehindBadge) {
      els.auditorBehindBadge.classList.toggle('hidden', (state.auditorWatchingLeft || 0) <= 0);
      if (state.auditorWatchingLeft > 0) els.auditorBehindBadge.textContent = `👀 AUDITOR NA CABINE (${state.auditorWatchingLeft})`;
    }
    if (els.metalDetectorBadge) {
      const beep = Boolean(citizen.metalDetector && citizen.metalDetector.beeped);
      els.metalDetectorBadge.classList.toggle('hidden', !beep);
      if (beep) {
        els.metalDetectorBadge.textContent = citizen.metalDetector.hasMedicalNote
          ? '🚨 DETECTOR APITOU (Laudo: Pino Cirúrgico)'
          : '🚨 DETECTOR APITOU! (Sem laudo — cheque Raio-X!)';
      }
    }
    const extLines = [];
    if (citizen.needsSupervisorSign) extLines.push('📨 <strong>EXIGE DUPLA ASSINATURA:</strong> Clique em <strong>📨 SUPERVISOR</strong> antes de devolver!');
    if (citizen.requiredSpecialStamp === 'quarantine') extLines.push('☣️ <strong>DECRETO SANITÁRIO:</strong> Use o carimbo <strong>☣️ QUARENTENA</strong>!');
    if (citizen.requiredSpecialStamp === 'confiscate') extLines.push('🚨 <strong>DECRETO ALFANDEGÁRIO:</strong> Use o carimbo <strong>🚨 CONFISCADO</strong>!');
    if (citizen.archaicStamp) extLines.push(`📖 <strong>CARIMBO ESTRANGEIRO:</strong> <code>${citizen.archaicStamp.foreign}</code> (traduza no Manual!)`);
    if (citizen.morseCodeDoc) extLines.push(`📡 <strong>AUTORIZAÇÃO MORSE:</strong> <code>${citizen.morseCodeDoc.shownCode}</code> (confira código do dia no Manual!)`);
    if (citizen.ringFraudBatch) extLines.push(`💍 <strong>NÚMERO DE LOTE:</strong> <code>${citizen.ringFraudBatch}</code> (padrão de quadrilha!)`);
    if (citizen.perfectSeqFraud) extLines.push(`🖨️ <strong>SÉRIE SEQUENCIAL:</strong> <code>${citizen.perfectSeqFraud}</code> (gráfica clandestina!)`);
    if (citizen.gunPermitDoc) extLines.push(`🔫 <strong>PORTE DE ARMA:</strong> ${citizen.gunPermitDoc.caliber} · Ass.: ${citizen.gunPermitDoc.signedBy}`);
    if (citizen.secededDistrictDoc) extLines.push(`🏴 <strong>PASSAPORTE SEPARATISTA:</strong> ${citizen.secededDistrictDoc} (rebeldes!)`);
    if (citizen.isProtectedWitness) extLines.push(`🕶️ <strong style="color:#82f0a9;">ORDEM SECRETA — TESTEMUNHA PROTEGIDA:</strong> Ignore erros nos papéis e <strong>APROVE</strong>!`);
    if (extLines.length || citizen.liveContraband) {
      const extEl = document.createElement('div');
      extEl.className = 'doc-card';
      extEl.style.cssText = 'left:140px;top:295px;background:#1b2024;color:#e6eff5;border-color:#5a85a8;max-width:265px;z-index:' + (++state.zCounter) + ';';
      extEl.innerHTML = `
        <div class="doc-header" style="background:#26455e;color:#fff;">📑 ANEXO DE ALTA COMPLEXIDADE</div>
        <div class="doc-body" style="padding:7px;font-size:12.5px;line-height:1.35;">
          ${extLines.map(l => `<div style="margin-bottom:4px;">${l}</div>`).join('')}
          ${citizen.liveContraband ? `<div style="margin-top:4px;color:#ffd86b;">🐾 <strong>MALA MEXENDO!</strong> <button type="button" class="pixel-btn warn-btn btn-open-live-bag" style="font-size:6px;padding:3px 5px;">🧤 ABRIR C/ LUVA</button></div>` : ''}
        </div>
      `;
      const liveBtn = extEl.querySelector('.btn-open-live-bag');
      if (liveBtn) {
        liveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.detectedDiscrepancy = true;
          state.bonusToday += 25;
          liveBtn.disabled = true;
          liveBtn.textContent = `🚨 ${citizen.liveContraband}`;
          window.RetroAudio.playSiren();
          setStatus(`<strong>🐾 CONTRABANDO VIVO APREENDIDO:</strong> ${citizen.liveContraband}! (+R$ 25 bônus!)`, 'match-found');
          updateHUD();
        });
      }
      els.deskDocuments.appendChild(extEl);
      makeDraggable(extEl);
    }
    // 📋 30 Novos Cruzamentos Documentais (Ficha de Auditoria Avançada — Semanas 12–41+)
    if (citizen.extraCrossDoc) {
      const ec = citizen.extraCrossDoc;
      const crossEl = document.createElement('div');
      crossEl.className = 'doc-card';
      crossEl.style.cssText = 'left:240px;top:270px;background:#e8e2cc;color:#1b1a14;border-color:#5a4d2c;max-width:255px;z-index:' + (++state.zCounter) + ';';
      crossEl.innerHTML = `<div class="doc-header" style="background:#4a3d1f;color:#fff4d2;">📋 AUDITORIA AVANÇADA (SEM. ${ec.week}+)</div><div class="doc-body" style="padding:7px;font-size:13px;"></div>`;
      const bodyEl = crossEl.querySelector('.doc-body');
      const fA = document.createElement('div');
      fA.className = 'doc-field inspectable';
      fA.dataset.inspectType = ec.tA;
      fA.dataset.inspectLabel = ec.labelA;
      fA.innerHTML = `<span class="doc-field-label">${ec.labelA}</span><span class="doc-field-value">${ec.valA}</span>`;
      bodyEl.appendChild(fA);
      if (ec.valB) {
        const fB = document.createElement('div');
        fB.className = 'doc-field inspectable';
        fB.dataset.inspectType = ec.tB;
        fB.dataset.inspectLabel = ec.labelB;
        fB.innerHTML = `<span class="doc-field-label">${ec.labelB}</span><span class="doc-field-value">${ec.valB}</span>`;
        bodyEl.appendChild(fB);
      } else {
        const hint = document.createElement('div');
        hint.style.cssText = 'font-size:11.5px;color:#5c523b;margin-top:3px;';
        hint.textContent = `🔍 Cruze "${ec.labelA}" com "${ec.labelB}" usando CONFERIR!`;
        bodyEl.appendChild(hint);
      }
      els.deskDocuments.appendChild(crossEl);
      makeDraggable(crossEl);
    }
    // 🪪 Crachá Governamental (40 tipos — Semanas Intermediárias Sem. 5+)
    if (citizen.govBadge) {
      const b = citizen.govBadge;
      const bEl = document.createElement('div');
      bEl.className = 'doc-card doc-gov-badge';
      bEl.style.left = `${Math.max(125, Math.min(deskW - 265, wideDesk ? 275 : 130))}px`;
      bEl.style.top = `${Math.min(deskH - 200, 290)}px`;
      bEl.style.zIndex = ++state.zCounter + 2;
      bEl.innerHTML = `
        <div class="doc-header" style="background:${b.color};color:#fff;">
          <span>🪪 CRACHÁ ESTATAL</span>
          <span>${b.level}</span>
        </div>
        <div class="doc-body" style="padding:7px;font-size:12.5px;"></div>
      `;
      const bBody = bEl.querySelector('.doc-body');
      const dDept = document.createElement('div');
      dDept.className = 'doc-field inspectable';
      dDept.dataset.inspectType = 'badge_dept';
      dDept.dataset.inspectLabel = 'Órgão do Crachá';
      dDept.innerHTML = `<span class="doc-field-label">Órgão (Prefixo oficial: ${b.expectedPrefix})</span><span class="doc-field-value" style="font-size:14px;">${b.dept}</span>`;
      const dNum = document.createElement('div');
      dNum.className = 'doc-field inspectable';
      dNum.dataset.inspectType = 'badge_num';
      dNum.dataset.inspectLabel = 'Nº do Crachá';
      dNum.innerHTML = `<span class="doc-field-label">Número</span><span class="doc-field-value">${b.number}</span>`;
      const dDate = document.createElement('div');
      dDate.className = 'doc-field inspectable';
      dDate.dataset.inspectType = 'badge_date';
      dDate.dataset.inspectLabel = 'Validade do Crachá';
      dDate.innerHTML = `<span class="doc-field-label">Validade</span><span class="doc-field-value">${b.expiry}</span>`;
      const dReg = document.createElement('div');
      dReg.className = 'doc-field inspectable';
      dReg.dataset.inspectType = 'badge_reg';
      dReg.dataset.inspectLabel = 'Registro Funcional';
      dReg.innerHTML = `<span class="doc-field-label">Registro Funcional</span><span class="doc-field-value" style="font-size:14px;">${b.regNumber}</span>`;
      bBody.appendChild(dDept);
      bBody.appendChild(dNum);
      bBody.appendChild(dDate);
      bBody.appendChild(dReg);
      els.deskDocuments.appendChild(bEl);
      makeDraggable(bEl);
    }
    // 🗂️ Pós-Game (Sem. 15+): Dossiê Individual com Histórico Completo
    if (citizen.individualDossier) {
      const dos = citizen.individualDossier;
      const dEl = document.createElement('div');
      dEl.className = 'doc-card doc-dossier';
      dEl.style.left = `${Math.max(135, Math.min(deskW - 285, wideDesk ? 305 : 138))}px`;
      dEl.style.top = `${Math.min(deskH - 220, 305)}px`;
      dEl.style.zIndex = ++state.zCounter + 3;
      dEl.innerHTML = `
        <div class="doc-header">
          <span>🗂️ DOSSIÊ INDIVIDUAL</span>
          <span>${dos.code}</span>
        </div>
        <div class="doc-body" style="padding:7px;font-size:12px;line-height:1.32;"></div>
      `;
      const dBody = dEl.querySelector('.doc-body');
      const histField = document.createElement('div');
      histField.className = 'doc-field inspectable';
      histField.dataset.inspectType = 'dossier_history';
      histField.dataset.inspectLabel = 'Histórico no Dossiê';
      histField.innerHTML = `
        <span class="doc-field-label">Titular: ${dos.subject}</span>
        <div style="margin-top:3px;">${dos.entries.map(line => `• ${line}`).join('<br/>')}</div>
      `;
      dBody.appendChild(histField);
      const repBtn = document.createElement('button');
      repBtn.type = 'button';
      repBtn.className = 'pixel-btn warn-btn';
      repBtn.style.cssText = 'font-size:6px;padding:4px 6px;margin-top:5px;width:100%;';
      repBtn.textContent = '🚩 REPORTAR ANOMALIA NO HISTÓRICO';
      repBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dos.reported) return;
        dos.reported = true;
        repBtn.disabled = true;
        if (dos.hasAnomaly) {
          state.detectedDiscrepancy = true;
          state.bonusToday += 30;
          window.RetroAudio.playCash();
          repBtn.textContent = '✅ ANOMALIA CONFIRMADA (+R$30)';
          setStatus(`<strong>🗂️ ANOMALIA HISTÓRICA CONFIRMADA!</strong> ${dos.anomalyText} (+R$ 30 bônus pós-game!)`, 'match-found');
        } else {
          state.finesToday += 15;
          window.RetroAudio.playError();
          repBtn.textContent = '❌ HISTÓRICO LIMPO (-R$15)';
          setStatus('<strong>🗂️ FALSO ALERTA NO DOSSIÊ!</strong> O histórico deste cidadão estava limpo (-R$ 15)!', 'match-found');
        }
        updateHUD();
      });
      dBody.appendChild(repBtn);
      els.deskDocuments.appendChild(dEl);
      makeDraggable(dEl);
    }
    // 📣 Estigmatização de Grupo Absurdo / Propaganda de Inimigo Interno (+320.000 campanhas)
    if (state.day >= 3 && state.internalEnemyCampaign && Math.random() < 0.18) {
      const camp = state.internalEnemyCampaign;
      const eEl = document.createElement('div');
      eEl.className = 'doc-card';
      eEl.style.cssText = 'left:165px;top:350px;background:#291714;color:#ffe5dc;border-color:#c93b3b;max-width:255px;z-index:' + (++state.zCounter + 2) + ';';
      eEl.innerHTML = `
        <div class="doc-header" style="background:#8c1d18;color:#fff2b2;">📣 ALVO DA PROPAGANDA</div>
        <div class="doc-body" style="padding:7px;font-size:12.5px;line-height:1.3;">
          <div>Este cidadão pertence ao grupo alvo de hoje: <strong>${camp.group}</strong>!</div>
          <div style="font-size:11.5px;opacity:0.9;margin:3px 0;">"${camp.slogan}"</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="pixel-btn warn-btn btn-en-tax" style="font-size:6px;padding:3px 5px;">💸 TAXAR (+R$20 · +5% GOV)</button>
            <button type="button" class="pixel-btn primary btn-en-ign" style="font-size:6px;padding:3px 5px;">🤝 TRATAR IGUAL (+4% 🧠)</button>
          </div>
        </div>
      `;
      eEl.querySelector('.btn-en-tax').addEventListener('click', (e) => {
        e.stopPropagation();
        state.bonusToday += 20;
        changeFactionRep(5, 0, -2, 0);
        changeSanity(-4);
        window.RetroAudio.playCash();
        eEl.remove();
        updateHUD();
        setStatus(`<strong>📣 TAXA DE INIMIGO INTERNO COBRADA!</strong> +R$ 20, +5% GOV, -4% 🧠 Sanidade.`, 'match-found');
      });
      eEl.querySelector('.btn-en-ign').addEventListener('click', (e) => {
        e.stopPropagation();
        changeSanity(4);
        changeFactionRep(-2, 0, 3, 0);
        window.RetroAudio.playMatchOk();
        eEl.remove();
        updateHUD();
        setStatus('<strong>🤝 PROPAGANDA IGNORADA!</strong> Você tratou o cidadão com dignidade (+4% 🧠, +3% REB).', 'no-match');
      });
      els.deskDocuments.appendChild(eEl);
      makeDraggable(eEl);
    }
    // 📢 Panfleto de Propaganda (Governo vs. Resistência — guardar na gaveta, decifrar ou jogar fora!)
    if (citizen.propagandaPamphlet) {
      const pam = citizen.propagandaPamphlet;
      const pEl = document.createElement('div');
      pEl.className = `doc-card doc-propaganda ${pam.side}`;
      pEl.style.left = `${Math.max(130, Math.min(deskW - 280, wideDesk ? 310 : 140))}px`;
      pEl.style.top = `${Math.min(deskH - 210, 325)}px`;
      pEl.style.zIndex = ++state.zCounter + 4;
      const sideBadge = pam.side === 'gov' ? '🏛️ CARTAZ DO GOVERNO' : '✊ CARTAZ DA RESISTÊNCIA';
      const posterVisual = (window.PosterArt && window.PosterArt.renderPosterVisual)
        ? `<div class="poster-art-frame">${window.PosterArt.renderPosterVisual(pam)}</div>`
        : '';
      pEl.innerHTML = `
        <div class="doc-header">
          <span>${sideBadge}</span>
          <span>DIA ${pam.day}</span>
        </div>
        <div class="doc-body" style="padding:7px;font-size:12.5px;line-height:1.3;">
          ${posterVisual}
          <div style="font-weight:bold;margin-bottom:3px;">${pam.header}</div>
          <div style="margin-bottom:3px;">"${pam.slogan}"</div>
          <div style="opacity:0.9;margin-bottom:4px;">${pam.body}</div>
          <div class="prop-cipher-box">🔐 CIFRADO (+${pam.cipherShift}): <span class="prop-cipher-txt">${pam.encrypted}</span></div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button type="button" class="pixel-btn primary btn-pam-pin" style="font-size:6px;padding:3px 5px;">📌 COLAR NA PAREDE</button>
            <button type="button" class="pixel-btn accent btn-pam-save" style="font-size:6px;padding:3px 5px;">🗄️ GAVETA</button>
            <button type="button" class="pixel-btn btn-pam-decode" style="font-size:6px;padding:3px 5px;">🔓 DECIFRAR</button>
            <button type="button" class="pixel-btn warn-btn btn-pam-trash" style="font-size:6px;padding:3px 5px;">🗑️ LIXO</button>
          </div>
        </div>
      `;
      pEl.querySelector('.btn-pam-pin').addEventListener('click', (e) => {
        e.stopPropagation();
        pinPosterToWorkspace(pam);
        pEl.remove();
        setStatus('<strong>📌 CARTAZ COLADO!</strong> Arraste-o para QUALQUER LUGAR da tela (fica salvo na sua cabine)!', 'no-match');
      });
      pEl.querySelector('.btn-pam-decode').addEventListener('click', (e) => {
        e.stopPropagation();
        pam.decoded = true;
        const cTxt = pEl.querySelector('.prop-cipher-txt');
        if (cTxt) cTxt.innerHTML = `<strong style="color:#ffd86b;">${pam.secretPlain}</strong> — ${pam.secretDesc}`;
        e.currentTarget.disabled = true;
        window.RetroAudio.playMatchOk();
      });
      pEl.querySelector('.btn-pam-save').addEventListener('click', (e) => {
        e.stopPropagation();
        state.pamphletDrawer = [pam, ...(state.pamphletDrawer || [])].slice(0, 30);
        window.RetroAudio.playPaperDrop();
        pEl.remove();
        saveProgress();
        updateHUD();
        setStatus(`<strong>🗄️ PANFLETO GUARDADO NA GAVETA!</strong> Leia ou decifre depois no botão <strong>🗄️ GAVETA</strong>.`, 'no-match');
      });
      pEl.querySelector('.btn-pam-trash').addEventListener('click', (e) => {
        e.stopPropagation();
        if (pam.side === 'gov') changeFactionRep(-2, 0, 2, 0);
        else changeFactionRep(2, 0, -2, 0);
        window.RetroAudio.playStamp();
        pEl.remove();
        updateHUD();
        setStatus(pam.side === 'gov'
          ? '<strong>🗑️ PANFLETO DO GOVERNO NO LIXO!</strong> (-2% GOV, +2% REB)'
          : '<strong>🗑️ PANFLETO REBELDE NO LIXO!</strong> (+2% GOV, -2% REB)', 'no-match');
      });
      els.deskDocuments.appendChild(pEl);
      makeDraggable(pEl);
    }
    if (citizen.swapDocTrap && !(Array.isArray(state.illegalBoothMods) && state.illegalBoothMods.includes('oneway_mirror'))) {
      setTimeout(() => {
        if (state.currentCitizen === citizen && !state.dayEnded) {
          setStatus('<strong>🔄 TROCA-TROCA NA FILA!</strong> O cidadão tentou trocar o documento enquanto você se distraiu — desconfie!', 'match-found');
        }
      }, 9500);
    }
    if (citizen.blurredField) {
      const targetNode = Array.from(els.deskDocuments.querySelectorAll('.inspectable')).find(n => n.dataset.inspectType === citizen.blurredField);
      const targetEl = targetNode ? targetNode.querySelector('.doc-field-value') : null;
      if (targetEl) {
        targetEl.classList.add('field-blurred');
        targetEl.title = '💧 Documento borrado por água/café! Passe o mouse ou use a lupa para ler melhor.';
      }
    }
    if (state.snitchNextHint) {
      const hintTxt = state.snitchNextHint;
      state.snitchNextHint = null;
      setTimeout(() => setStatus(`<strong>🐀 DICA DA DELAÇÃO PREMIADA:</strong> ${hintTxt}`, 'no-match'), 650);
    }
    if (citizen.beggingHeirloom) {
      const hl = citizen.beggingHeirloom;
      const hlEl = document.createElement('div');
      hlEl.className = 'doc-card';
      hlEl.style.cssText = 'left:155px;top:330px;background:#2b2316;color:#ffecc2;border-color:#d4a33b;max-width:240px;z-index:' + (++state.zCounter) + ';';
      hlEl.innerHTML = `
        <div class="doc-header" style="background:#6b4e18;color:#fff;">💍 RELÍQUIA DE FAMÍLIA</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 5px;">"${hl.line}"<br/><strong>${hl.item} (Vale R$ ${hl.value})</strong></p>
          <div style="display:flex;gap:4px;">
            <button type="button" class="pixel-btn primary btn-hl-take" style="font-size:6px;padding:4px 5px;">💍 PEGAR (+R$ ${hl.value})</button>
            <button type="button" class="pixel-btn warn-btn btn-hl-refuse" style="font-size:6px;padding:4px 5px;">❌ RECUSAR</button>
          </div>
        </div>
      `;
      hlEl.querySelector('.btn-hl-take').addEventListener('click', (e) => {
        e.stopPropagation();
        const mult = (state.heirTrait && state.heirTrait.id === 'silver_tongue') ? 1.3 : 1;
        const gain = Math.round(hl.value * mult);
        state.money += gain;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 6);
        changeFactionRep(-4, 5);
        window.RetroAudio.playCash();
        hlEl.remove();
        updateHUD();
        setStatus(`<strong>💍 RELÍQUIA ACEITA!</strong> +R$ ${gain} no bolso (+6% Calor, -4% GOV).`, 'match-found');
      });
      hlEl.querySelector('.btn-hl-refuse').addEventListener('click', (e) => {
        e.stopPropagation();
        changeSanity(4);
        hlEl.remove();
        updateHUD();
        setStatus('<strong>💍 RELÍQUIA RECUSADA!</strong> Sua consciência agradece (+4% Sanidade).', 'no-match');
      });
      els.deskDocuments.appendChild(hlEl);
      makeDraggable(hlEl);
    }
    if (citizen.isSecretAdmirer) {
      const adm = citizen.isSecretAdmirer;
      const admEl = document.createElement('div');
      admEl.className = 'doc-card';
      admEl.style.cssText = 'left:180px;top:355px;background:#2b1622;color:#ffd9eb;border-color:#d45d8b;max-width:235px;z-index:' + (++state.zCounter) + ';';
      admEl.innerHTML = `
        <div class="doc-header" style="background:#7d264b;color:#fff;">🌹 ADMIRADOR SECRETO</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <div><strong>${adm.gift}</strong></div>
          <div style="font-style:italic;margin:4px 0;">${adm.note}</div>
          <button type="button" class="pixel-btn primary btn-adm-ok" style="font-size:6px;padding:4px 6px;">😊 GUARDAR (+6% 🧠)</button>
        </div>
      `;
      admEl.querySelector('.btn-adm-ok').addEventListener('click', (e) => {
        e.stopPropagation();
        changeSanity(6);
        window.RetroAudio.playMatchOk();
        admEl.remove();
        updateHUD();
        setStatus('<strong>🌹 PRESENTE DO ADMIRADOR!</strong> +6% Sanidade mental no turno!', 'no-match');
      });
      els.deskDocuments.appendChild(admEl);
      makeDraggable(admEl);
    }
    if (citizen.vipLineCutter) {
      const vip = citizen.vipLineCutter;
      const vipEl = document.createElement('div');
      vipEl.className = 'doc-card';
      vipEl.style.cssText = 'left:200px;top:340px;background:#241e12;color:#fff0c2;border-color:#e0b443;max-width:240px;z-index:' + (++state.zCounter) + ';';
      vipEl.innerHTML = `
        <div class="doc-header" style="background:#8a6816;color:#fff;">👑 VIP FURA-FILA</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 5px;"><strong>${vip.badge}</strong><br/>"Pago R$ ${vip.bribeOffer} pra passar na frente dessa plebe!"</p>
          <div style="display:flex;gap:4px;">
            <button type="button" class="pixel-btn primary btn-vip-ok" style="font-size:6px;padding:4px 5px;">💰 ACEITAR (+R$${vip.bribeOffer})</button>
            <button type="button" class="pixel-btn warn-btn btn-vip-back" style="font-size:6px;padding:4px 5px;">🚫 FIM DA FILA</button>
          </div>
        </div>
      `;
      vipEl.querySelector('.btn-vip-ok').addEventListener('click', (e) => {
        e.stopPropagation();
        state.money += vip.bribeOffer;
        changeFactionRep(-5, 4);
        window.RetroAudio.playCash();
        vipEl.remove();
        updateHUD();
        setStatus(`<strong>👑 CARTEIRADA ACEITA!</strong> +R$ ${vip.bribeOffer} (fila ficou revoltada, -5% GOV).`, 'match-found');
      });
      vipEl.querySelector('.btn-vip-back').addEventListener('click', (e) => {
        e.stopPropagation();
        changeFactionRep(5, -2);
        changeSanity(4);
        window.RetroAudio.playMatchOk();
        vipEl.remove();
        updateHUD();
        setStatus('<strong>👑 VIP MANDADO PRO FIM DA FILA!</strong> A multidão aplaudiu (+5% GOV, +4% 🧠)!', 'no-match');
      });
      els.deskDocuments.appendChild(vipEl);
      makeDraggable(vipEl);
    }
    if (citizen.cashTaxChange) {
      const ch = citizen.cashTaxChange;
      const opts = [ch.correctChange, ch.correctChange + 5, Math.max(1, ch.correctChange - 3)].sort(() => Math.random() - 0.5);
      const chEl = document.createElement('div');
      chEl.className = 'doc-card';
      chEl.style.cssText = 'left:220px;top:365px;background:#19261b;color:#dcf5df;border-color:#4fa866;max-width:240px;z-index:' + (++state.zCounter) + ';';
      chEl.innerHTML = `
        <div class="doc-header" style="background:#265934;color:#fff;">💵 TROCO DA TAXA EM DINHEIRO</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 5px;">Taxa: <strong>R$ ${ch.taxDue}</strong> · Entregou nota de <strong>R$ ${ch.paidCash}</strong>.<br/>Devolva o troco exato:</p>
          <div style="display:flex;gap:4px;">
            ${opts.map(v => `<button type="button" class="pixel-btn primary btn-chg-opt" data-val="${v}" style="font-size:6px;padding:4px 6px;">R$ ${v}</button>`).join('')}
          </div>
        </div>
      `;
      chEl.querySelectorAll('.btn-chg-opt').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const chosen = Number(btn.dataset.val);
          chEl.remove();
          if (chosen === ch.correctChange) {
            state.bonusToday += 15;
            window.RetroAudio.playCash();
            setStatus('<strong>💵 TROCO EXATO!</strong> Bônus de caixa perfeito: <strong>+R$ 15</strong>!', 'no-match');
          } else {
            state.finesToday += 10;
            window.RetroAudio.playError();
            setStatus(`<strong>💵 TROCO ERRADO!</strong> Era R$ ${ch.correctChange}. Diferença descontada (-R$ 10)!`, 'match-found');
          }
          updateHUD();
        });
      });
      els.deskDocuments.appendChild(chEl);
      makeDraggable(chEl);
    }

    // 📦 Envelope Pesado (Sem. 18+), 📜 Alvará de Emancipação (Sem. 12+) & 🎭 Falso Oficial (Sem. 17+)
    if (citizen.hasHeavyEnvelope) {
      const envEl = document.createElement('div');
      envEl.className = 'doc-card';
      envEl.style.cssText = 'background:#e8dec3;color:#2b2314;border-color:#8a6d3b;max-width:230px;';
      envEl.innerHTML = `
        <div class="doc-header" style="background:#6e5223;color:#fff;">📦 ENVELOPE PESADO</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 5px;">Envelope estranhamente pesado deixado no balcão!</p>
          <button type="button" class="pixel-btn warn-btn btn-rip-env" style="font-size:6px;padding:4px 6px;">✂️ RASGAR ENVELOPE</button>
        </div>
      `;
      envEl.querySelector('.btn-rip-env').addEventListener('click', (e) => {
        e.stopPropagation();
        if (citizen.issueType === 'heavy_envelope_fraud') {
          state.detectedDiscrepancy = true;
          state.bonusToday += 25;
          window.RetroAudio.playDiscrepancy();
          setStatus('<strong>📦 CONTRABANDO NO ENVELOPE!</strong> Você achou um chip espião colado dentro (+R$ 25)!', 'match-found');
        } else {
          state.finesToday += 10;
          window.RetroAudio.playPaperDrop();
          setStatus('<strong>📦 CARTA INOCENTE RASGADA!</strong> Só tinha receita de bolo da avó (-R$ 10)!', 'match-found');
        }
        envEl.remove(); updateHUD();
      });
      placeDocumentOnDesk(envEl, 240, 210);
    }
    if (citizen.emancipationPermit) {
      const emEl = document.createElement('div');
      emEl.className = 'doc-card';
      emEl.style.cssText = 'background:#e8f4e5;color:#183016;border-color:#4c8a47;max-width:225px;';
      emEl.innerHTML = `<div class="doc-header" style="background:#2d6129;color:#fff;">📜 ALVARÁ JUDICIAL</div><div class="doc-body" style="padding:6px;font-size:13px;">Menor emancipado legalmente por ordem do Juiz — <strong>ENTRADA AUTORIZADA!</strong></div>`;
      placeDocumentOnDesk(emEl, 200, 260);
    }
    if (citizen.isFakeReplacement) {
      const fkEl = document.createElement('div');
      fkEl.className = 'doc-card';
      fkEl.style.cssText = 'background:#2b1e16;color:#ffe6c7;border-color:#d48a38;max-width:245px;';
      fkEl.innerHTML = `
        <div class="doc-header" style="background:#7a4b16;color:#fff;">🎭 "SUBSTITUTO DO GUICHÊ 04"</div>
        <div class="doc-body" style="padding:7px;font-size:13px;">
          <p style="margin:0 0 5px;">"Ei colega! O chefe mandou eu te render agora! Passa a chave da gaveta e vai descansar!"</p>
          <div style="display:flex;gap:4px;">
            <button type="button" class="pixel-btn warn-btn btn-fk-give" style="font-size:5.5px;padding:3px 5px;">🔑 ENTREGAR CHAVE</button>
            <button type="button" class="pixel-btn primary btn-fk-bust" style="font-size:5.5px;padding:3px 5px;">🚨 DESMASCARAR</button>
          </div>
        </div>
      `;
      fkEl.querySelector('.btn-fk-give').addEventListener('click', (e) => {
        e.stopPropagation(); state.money -= 120; window.RetroAudio.playSiren(); fkEl.remove();
        setStatus('<strong>🎭 GOLPE DO FALSO OFICIAL!</strong> Ele limpou R$ 120 da sua gaveta e fugiu rindo!', 'match-found'); updateHUD();
      });
      fkEl.querySelector('.btn-fk-bust').addEventListener('click', (e) => {
        e.stopPropagation(); state.bonusToday += 40; window.RetroAudio.playCash(); fkEl.remove();
        setStatus('<strong>🚨 IMPOSTOR DESMASCARADO!</strong> A Guarda prendeu o falso substituto (+R$ 40 prêmio)!', 'no-match'); updateHUD();
      });
      placeDocumentOnDesk(fkEl, 260, 140);
    }

    // 📢 Repórter Ao Vivo no Vidro (Sem. 14+) + 📡 Jammer de Espião (Sem. 39+)
    if (citizen.isPressReporter) {
      const repEl = document.createElement('div');
      repEl.className = 'doc-card';
      repEl.style.cssText = 'background:#1e262e;color:#eef4fa;border-color:#5ba4cf;max-width:255px;';
      repEl.innerHTML = `
        <div class="doc-header" style="background:#26506b;color:#fff;">📢 REPÓRTER AO VIVO NO VIDRO!</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 6px;">"Oficial! Ao vivo pro telejornal: o Governo está destruindo Burocrátia ou fazendo um milagre?"</p>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            <button type="button" class="pixel-btn primary btn-rep-gov" style="font-size:5.5px;padding:3px 5px;">🏛️ ELOGIAR (+10% GOV / -8% REB)</button>
            <button type="button" class="pixel-btn warn-btn btn-rep-reb" style="font-size:5.5px;padding:3px 5px;">✊ CRITICAR (+10% REB / -8% GOV)</button>
          </div>
        </div>
      `;
      repEl.querySelector('.btn-rep-gov').addEventListener('click', (e) => {
        e.stopPropagation(); changeFactionRep(10, 0, -8, 0); repEl.remove();
        setStatus('<strong>📢 ENTREVISTA AO VIVO:</strong> Você elogiou o Ministro (+10% GOV / -8% REB)!', 'no-match');
      });
      repEl.querySelector('.btn-rep-reb').addEventListener('click', (e) => {
        e.stopPropagation(); changeFactionRep(-8, 0, 10, 0); repEl.remove();
        setStatus('<strong>📢 ENTREVISTA AO VIVO:</strong> Você detonou o Governo ao vivo (+10% REB / -8% GOV)!', 'match-found');
      });
      placeDocumentOnDesk(repEl, 230, 150);
    }
    if (citizen.hasSignalJammer) {
      const jamEl = document.createElement('div');
      jamEl.className = 'doc-card';
      jamEl.style.cssText = 'background:#2b1515;color:#ffd0cc;border-color:#d9382e;max-width:240px;';
      jamEl.innerHTML = `
        <div class="doc-header" style="background:#7a1c16;color:#fff;">📡 INTERFERÊNCIA DE SINAL!</div>
        <div class="doc-body" style="padding:7px;font-size:13.5px;">
          <p style="margin:0 0 5px;">Seu telefone e console estão chiando! Há um bloqueador (Jammer) de espião no bolso do cidadão!</p>
          <button type="button" class="pixel-btn warn-btn btn-jam-hit" style="font-size:6px;padding:4px 6px;">📡 CONFIRMAR JAMMER (ESPIÃO!)</button>
        </div>
      `;
      jamEl.querySelector('.btn-jam-hit').addEventListener('click', (e) => {
        e.stopPropagation();
        state.detectedDiscrepancy = true;
        els.btnInterrogate.classList.remove('hidden');
        window.RetroAudio.playDiscrepancy();
        setStatus('<strong>📡 JAMMER CONFIRMADO!</strong> Este cidadão é um espião — INDEFIRA ou chame a 🚨 GUARDA!', 'match-found');
        jamEl.remove();
      });
      placeDocumentOnDesk(jamEl, 250, 180);
    }

    // 🎫 3º DOCUMENTO — PASSAGEM DE TRANSPORTE (Sem. 18+ / Dia 86+: Cruzamento Triplo + Voo + Cód. Visto + Carimbos + Peso Mala!)
    if (citizen.ticket) {
      const tk = citizen.ticket;
      const tkEl = document.createElement('div');
      tkEl.className = 'doc-card';
      tkEl.style.borderColor = '#4e7894';
      tkEl.style.background = '#e7eff5';
      tkEl.style.color = '#162129';
      tkEl.innerHTML = `
        <div class="doc-header" style="background:#26465c;color:#e6f4ff;">🎫 PASSAGEM · ${tk.flightCode}</div>
        <div class="doc-body" style="padding:7px 9px;font-size:14px;">
          <div class="doc-field inspectable" data-inspect-type="ticket_city" data-inspect-label="Cidade na Passagem">
            <span class="doc-field-label">Origem</span>
            <span class="doc-field-value">${tk.city}</span>
          </div>
          <div class="rg-row-split">
            <div class="doc-field">
              <span class="doc-field-label">Mala Declarada</span>
              <span class="doc-field-value">${tk.bagWeightKg} kg</span>
            </div>
            ${week >= 20 ? `<div class="doc-field inspectable" data-inspect-type="visa_code" data-inspect-label="Código de Visto">
              <span class="doc-field-label">Cód. Visto</span>
              <span class="doc-field-value">${tk.visaCode}</span>
            </div>` : ''}
          </div>
          ${week >= 21 ? `<div class="doc-field inspectable" data-inspect-type="travel_stamps" data-inspect-label="Carimbos de Viagem">
            <span class="doc-field-label">Carimbos (Entrada → Saída)</span>
            <span class="doc-field-value">${tk.entryDate} → ${tk.exitDate}</span>
          </div>` : ''}
          <button type="button" class="pixel-btn primary btn-check-flight" style="font-size:6px;padding:3px 6px;margin-top:4px;">📻 CHECAR LINHA ${tk.flightCode}</button>
        </div>
      `;
      tkEl.querySelector('.btn-check-flight').addEventListener('click', (e) => {
        e.stopPropagation();
        state.toolsUsedOnCitizen++;
        if (tk.flightValid) {
          window.RetroAudio.playMatchOk();
          setStatus(`<strong>📻 RODOVIÁRIA / TORRE:</strong> Linha <strong>${tk.flightCode}</strong> confirmada hoje vindo de ${tk.city}!`, 'no-match');
        } else {
          window.RetroAudio.playDiscrepancy();
          state.detectedDiscrepancy = true;
          els.btnInterrogate.classList.remove('hidden');
          setStatus(`<strong>📻 ALERTA DA TORRE:</strong> Linha <strong>${tk.flightCode}</strong> NÃO EXISTE nos registros de hoje! Passagem falsificada!`, 'match-found');
        }
      });
      placeDocumentOnDesk(tkEl, 210, 220);
    }

    // 📜 Termo de "Rotina" com Letras Miúdas (Sem. 12+ — Armadilha Contratual!)
    if (citizen.routineContract) {
      const rc = citizen.routineContract;
      const rcEl = document.createElement('div');
      rcEl.className = 'doc-card routine-contract-card';
      rcEl.style.borderColor = '#d6b45c';
      rcEl.style.background = '#f4ecd4';
      rcEl.style.color = '#1b1d17';
      rcEl.innerHTML = `
        <div class="doc-header" style="background:#5c4b22;color:#fff3cc;">📜 ${rc.title}</div>
        <div class="doc-body" style="padding:8px;font-size:15px;">
          <p style="margin:0 0 6px;">${rc.surface}</p>
          <div class="rc-fineprint hidden" style="font-size:12px;color:#8a1c1c;background:#fff8d6;border:1px dashed #8a1c1c;padding:4px;margin-bottom:6px;">${rc.finePrint}</div>
          <div class="uv-hidden-mark" style="font-size:11px;">${rc.finePrint}</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="pixel-btn btn-rc-inspect" style="font-size:6px;padding:3px 5px;">🔍 LER LETRAS MIÚDAS</button>
            <button type="button" class="pixel-btn primary btn-rc-sign" style="font-size:6px;padding:3px 5px;">✍️ ASSINAR</button>
            <button type="button" class="pixel-btn warn-btn btn-rc-rip" style="font-size:6px;padding:3px 5px;">🗑️ RASGAR</button>
          </div>
        </div>
      `;
      rcEl.querySelector('.btn-rc-inspect').addEventListener('click', (e) => {
        e.stopPropagation();
        rc.inspected = true;
        rcEl.querySelector('.rc-fineprint').classList.remove('hidden');
        window.RetroAudio.playPaperPick();
      });
      rcEl.querySelector('.btn-rc-sign').addEventListener('click', (e) => {
        e.stopPropagation();
        if (rc.status !== 'pending') return;
        rc.status = 'signed';
        if (rc.isTrap) {
          window.RetroAudio.playSiren();
          let msg = '';
          if (rc.trapType === 'debt') {
            state.loanSharkDebt = (state.loanSharkDebt || 0) + rc.trapValue;
            msg = `📜 ARMADILHA CONTRATUAL! Você assinou sem ler e assumiu dívida de R$ ${rc.trapValue} no Agiota!`;
          } else if (rc.trapType === 'cash') {
            state.money -= rc.trapValue;
            msg = `📜 ARMADILHA CONTRATUAL! Confisco imediato de -R$ ${rc.trapValue} da sua conta!`;
          } else if (rc.trapType === 'house') {
            if ((state.houseLevel || 0) > 0) {
              state.houseLevel--;
              msg = '📜 ARMADILHA CONTRATUAL! Você cedeu 1 nível da sua casa ao Estado!';
            } else {
              state.money -= 160;
              msg = '📜 ARMADILHA CONTRATUAL! Sem casa para hipotecar, o Estado confiscou -R$ 160!';
            }
          } else {
            state.bmHeat = Math.min(100, (state.bmHeat || 0) + rc.trapValue);
            msg = `📜 ARMADILHA CONTRATUAL! Você assumiu a culpa de desvios (+${rc.trapValue}% Calor Policial)!`;
          }
          printCitation(msg, 0);
          setStatus(`<strong>${msg}</strong>`, 'match-found');
        } else {
          state.bonusToday += rc.reward;
          window.RetroAudio.playCash();
          setStatus(`<strong>📜 RECIBO LEGÍTIMO!</strong> Você leu/assinou o benefício real: <strong>+R$ ${rc.reward}</strong>!`, 'no-match');
        }
        rcEl.remove();
        updateHUD();
      });
      rcEl.querySelector('.btn-rc-rip').addEventListener('click', (e) => {
        e.stopPropagation();
        if (rc.status !== 'pending') return;
        rc.status = 'ripped';
        window.RetroAudio.playPaperDrop();
        setStatus(rc.isTrap
          ? '<strong>🗑️ ARMADILHA RASGADA!</strong> Você escapou de uma cláusula ruinosa nas letras miúdas!'
          : '<strong>🗑️ RECIBO RASGADO!</strong> Era um bônus legítimo, mas pelo menos você não caiu em golpe.', 'no-match');
        rcEl.remove();
      });
      placeDocumentOnDesk(rcEl, 240, 120);
    }

    if (citizen.vipAmbassador) {
      const amb = citizen.vipAmbassador;
      const ambEl = document.createElement('div');
      ambEl.className = 'doc-card doc-ambassador';
      ambEl.dataset.docType = 'ambassador';
      ambEl.style.left = `${Math.max(120, Math.min(deskW - 285, wideDesk ? 310 : 125))}px`;
      ambEl.style.top = `${Math.min(deskH - 180, 315)}px`;
      ambEl.style.zIndex = ++state.zCounter + 4;
      ambEl.innerHTML = `
        <div class="doc-header">
          <span>🤝 EMBAIXADOR VIP · ${amb.country.toUpperCase()}</span>
          <span>IMUNIDADE</span>
        </div>
        <div class="bm-body" style="color:#f0e8ff;">
          <div style="font-size:15.5px;">${amb.contrabandNote}</div>
          <div class="bm-actions">
            <button type="button" class="btn-amb-allow" style="background:#245c38;color:#fff;">🤝 RESPEITAR (+R$40 / +8% GOV)</button>
            <button type="button" class="btn-amb-bust" style="background:#8c221d;color:#ffe382;">🚨 CONFISCAR (CRISE!)</button>
          </div>
        </div>
      `;
      ambEl.querySelector('.btn-amb-allow').addEventListener('click', (e) => {
        e.stopPropagation();
        if (amb.status !== 'pending') return;
        amb.status = 'allowed';
        state.money += 40;
        changeFactionRep(8, -8, -10, 0);
        window.RetroAudio.playCash();
        ambEl.remove();
        updateHUD();
        setStatus(`<strong>🤝 IMUNIDADE RESPEITADA:</strong> Embaixador de ${amb.country} pagou +R$ 40 (+8% GOV / -10% ✊ REB).`, 'no-match');
      });
      ambEl.querySelector('.btn-amb-bust').addEventListener('click', (e) => {
        e.stopPropagation();
        if (amb.status !== 'pending') return;
        amb.status = 'busted';
        if (!Array.isArray(state.extraWarCountries)) state.extraWarCountries = [];
        if (!state.extraWarCountries.includes(amb.country)) state.extraWarCountries.push(amb.country);
        changeFactionRep(-12, 6, 12, 0);
        window.RetroAudio.playSiren();
        ambEl.remove();
        saveProgress();
        updateHUD();
        setStatus(`<strong>🌍 CRISE DIPLOMÁTICA!</strong> ${amb.country} declarou hostilidade (+12% ✊ REB / -12% GOV)!`, 'match-found');
      });
      els.deskDocuments.appendChild(ambEl);
      makeDraggable(ambEl);
    }

    // 4H. FANÁTICO DA SEITA DO GRANDE PROTOCOLO (SEMANA 8+)
    if (citizen.cultFollower) {
      const cf = citizen.cultFollower;
      const cfEl = document.createElement('div');
      cfEl.className = 'doc-card doc-cult';
      cfEl.dataset.docType = 'cult';
      cfEl.style.left = `${Math.max(120, Math.min(deskW - 280, wideDesk ? 250 : 125))}px`;
      cfEl.style.top = `${Math.min(deskH - 180, 325)}px`;
      cfEl.style.zIndex = ++state.zCounter + 4;
      cfEl.innerHTML = `
        <div class="doc-header">
          <span>⛪ SEITA DO GRANDE PROTOCOLO</span>
          <span>OFERENDA</span>
        </div>
        <div class="bm-body" style="color:#f3e0ff;">
          <div style="font-size:15.5px;">"Aceite nossa bênção de +R$ ${cf.reward} e +8% Sanidade em nome do Carimbo Eterno!"</div>
          <div class="bm-actions">
            <button type="button" class="btn-cult-yes" style="background:#662e91;color:#fff;">⛪ ACEITAR (+R$${cf.reward} / +8%🧠)</button>
            <button type="button" class="btn-cult-no" style="background:#2f2a2a;color:#ddd;">RECUSAR</button>
          </div>
        </div>
      `;
      cfEl.querySelector('.btn-cult-yes').addEventListener('click', (e) => {
        e.stopPropagation();
        if (cf.status !== 'pending') return;
        cf.status = 'accepted';
        state.money += cf.reward;
        state.sanity = Math.min(100, state.sanity + 8);
        changeFactionRep(-3, 0, 0, 12);
        window.RetroAudio.playMatchOk();
        cfEl.remove();
        updateHUD();
        setStatus(`<strong>⛪ BÊNÇÃO DA SEITA ACEITA!</strong> +R$ ${cf.reward} · +8% Sanidade · +12% ⛪ SEITA!`, 'no-match');
      });
      cfEl.querySelector('.btn-cult-no').addEventListener('click', (e) => {
        e.stopPropagation();
        cf.status = 'rejected';
        changeFactionRep(3, 0, 0, -8);
        cfEl.remove();
        setStatus('<strong>⛪ Oferenda da Seita recusada</strong> (+3% GOV / -8% SEITA).');
      });
      els.deskDocuments.appendChild(cfEl);
      makeDraggable(cfEl);
    }

    // 5. ENVELOPE DE SUBORNO
    if (citizen.bribe) {
      const bribeEl = document.createElement('div');
      bribeEl.className = 'doc-card doc-bribe';
      bribeEl.id = 'active-bribe-doc';
      bribeEl.dataset.docType = 'bribe';
      bribeEl.style.left = `${wideDesk ? 130 : 120}px`;
      bribeEl.style.top = `${Math.min(deskH - 175, 385)}px`;
      bribeEl.style.zIndex = ++state.zCounter;

      bribeEl.innerHTML = `
        <div class="doc-header">
          <span>💵 ENVELOPE "CAFÉ"</span>
          <span>SUBORNO</span>
        </div>
        <div class="bribe-body">
          <div style="font-size:16px;">Proposta silenciosa na mesa:</div>
          <div class="bribe-amount">+ R$ ${citizen.bribe.amount}</div>
          <div class="bribe-actions">
            <button type="button" class="btn-bribe-accept">EMBOLSO</button>
            <button type="button" class="btn-bribe-reject">RECUSAR (+R$5)</button>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(bribeEl);
      bribeEl.querySelector('.btn-bribe-accept').addEventListener('click', (e) => {
        e.stopPropagation();
        handleBribe(true, bribeEl);
      });
      bribeEl.querySelector('.btn-bribe-reject').addEventListener('click', (e) => {
        e.stopPropagation();
        handleBribe(false, bribeEl);
      });
      makeDraggable(bribeEl);
    }

    // 6. BILHETE DE EXTORSÃO VIOLENTA
    if (citizen.isExtortionist) {
      const extEl = document.createElement('div');
      extEl.className = 'doc-card doc-extortion';
      extEl.dataset.docType = 'extortion';
      extEl.style.left = `${wideDesk ? 140 : 122}px`;
      extEl.style.top = `${Math.min(deskH - 165, 385)}px`;
      extEl.style.zIndex = ++state.zCounter;

      extEl.innerHTML = `
        <div class="doc-header">
          <span>☠️ AMEAÇA DO SUBMUNDO</span>
          <span>PERIGO</span>
        </div>
        <div class="extortion-body">
          <strong>"CARIMBA DEFERIDO AGORA."</strong><br />
          Se negar sem chamar a <strong>🚨 GUARDA</strong> (ou sem Vidro Blindado), o guichê será atacado!
        </div>
      `;
      els.deskDocuments.appendChild(extEl);
      makeDraggable(extEl);
    }

    bindInspectables(els.deskDocuments);
  }

  // --- SUBORNO (INCLUINDO ARMADILHA DO AUDITOR DISFARÇADO!) ---
  function handleBribe(accept, bribeEl) {
    const citizen = state.currentCitizen;
    if (!citizen || !citizen.bribe || citizen.bribe.status !== 'pending') return;

    if (accept) {
      if (citizen.bribe.isAuditorTrap) {
        // ARMADILHA! ERA AUDITOR DO MINISTÉRIO!
        citizen.bribe.status = 'trapped';
        state.citationsToday++;
        state.finesToday += 40;
        window.RetroAudio.playSiren();
        citizen.faceAppearance.expression = 'smug';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
        printCitation('FLAGRANTE DE CORRUPÇÃO! O cidadão era AUDITOR DISFARÇADO do Ministério! Propina confiscada + Multa -R$ 40.', 40);
        showDialogue('AUDITOR DO MINISTÉRIO', 'TE PEGUEI! *mostra distintivo* Teste de integridade reprovado! Multa de R$ 40! (E meus docs são válidos, carimba logo!)', 140, { menacing: true });
        setStatus('<strong>ARMADILHA! AUDITOR DISFARÇADO!</strong> Você levou multa de <strong>-R$ 40</strong> por aceitar propina!', 'match-found');
      } else if (citizen.bribe.isLegalizedBribe) {
        citizen.bribe.status = 'accepted';
        const paidBribe = citizen.bribe.amount;
        state.money += paidBribe;
        changeFactionRep(4, 0);
        window.RetroAudio.playCash();
        setStatus(`<strong>🧾 PROPINA OFICIAL COM NOTA FISCAL!</strong> Você embolsou +R$ ${paidBribe} legalmente (+4% GOV)!`, 'no-match');
      } else if (state.midShiftDecree && state.midShiftDecree.id === 'sting_surge_14h') {
        citizen.bribe.status = 'trapped';
        state.citationsToday++;
        state.finesToday += 80;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 25);
        window.RetroAudio.playSiren();
        printCitation('⚡ OPERAÇÃO MÃOS LIMPAS (14:00)! Você aceitou suborno durante o Decreto Relâmpago! Confisco -R$ 80 + 25% Calor!', 80);
        setStatus('<strong>⚡ FLAGRANTE NO DECRETO DAS 14:00!</strong> Suborno confiscado (-R$ 80 e +25% Calor)!', 'match-found');
      } else {
        citizen.bribe.status = 'accepted';
        const paidBribe = state.outlawRep >= 65 ? Math.round(citizen.bribe.amount * 1.5) : citizen.bribe.amount;
        state.money += paidBribe;
        state.bribesToday++;
        state.totalBribesAccepted++;
        changeFactionRep(-6, 9);
        // 🪤 Armadilha da Corregedoria com Efeito Atrasado (2 dias depois!)
        if (citizen.bribe.isStingBribe) {
          if (!Array.isArray(state.delayedConsequences)) state.delayedConsequences = [];
          state.delayedConsequences.push({
            dueDay: state.day + 2,
            kind: 'sting_bribe',
            title: '🪤 INTIMAÇÃO ATRASADA DA CORREGEDORIA!',
            desc: `Aquele "cafezinho" de R$ ${paidBribe} de 2 dias atrás era de um AGENTE INFILTRADO! Confisco de 40% do saldo + 1 equipamento apreendido!`,
            loseUpgrade: true,
            heatDelta: 30
          });
        }
        window.RetroAudio.playCash();
        citizen.faceAppearance.expression = 'smug';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
        showDialogue('CIDADÃO (SORRISO MALICIOSO)', 'Sábia escolha, oficial... agora passa esse carimbo verde aí.', citizen.voicePitch);
        setStatus(`Você embolsou <strong>+R$ ${paidBribe}</strong> de suborno (-6% GOV / +9% BAND)!`);
      }
    } else {
      citizen.bribe.status = 'rejected';
      const bonus = citizen.bribe.isAuditorTrap ? 10 : 5;
      state.bonusToday += bonus;
      changeFactionRep(4, -3);
      window.RetroAudio.playMatchOk();
      if (citizen.bribe.isAuditorTrap) {
        showDialogue('AUDITOR DO MINISTÉRIO', 'Excelente, oficial! Era um teste de corrupção do Ministério. Bônus de integridade +R$ 10! Agora prossiga com meu cadastro.', 150);
        setStatus('<strong>PASSOU NA AUDITORIA SECRETA!</strong> Suborno falso recusado (<strong>+R$ 10</strong>).', 'no-match');
      } else {
        citizen.faceAppearance.expression = 'angry';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
        showDialogue('CIDADÃO', 'Tsc! Bancando o santinho por um salário de fome...', citizen.voicePitch);
        setStatus('Suborno recusado e confiscado! O Ministério agradece (<strong>+R$ 5</strong> de bônus).', 'no-match');
      }
    }

    bribeEl.remove();
    updateHUD();
  }

  // --- FERRAMENTAS DE VERIFICAÇÃO ---
  function openLuggageInspector() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('luggage') || !citizen.hasLuggage || !citizen.luggage) return;
    state.toolsUsedOnCitizen++;
    state.checkedLuggageOnCitizen = true;
    window.RetroAudio.playSuitcase();
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');
    els.luggagePanel.classList.remove('hidden');
    if (els.luggagePanelTitle) els.luggagePanelTitle.textContent = '💼 MALA DO CIDADÃO';
    if (els.luggagePanelSub) els.luggagePanelSub.textContent = 'Clique em qualquer objeto suspeito ou proibido para registrar infração:';
    if (els.beltActions) els.beltActions.classList.add('hidden');
    if (els.beltFalseBottomWrap) els.beltFalseBottomWrap.classList.add('hidden');
    state.currentBeltBag = null;

    els.luggageGrid.innerHTML = '';
    citizen.luggage.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'luggage-item';
      btn.innerHTML = `
        <span class="luggage-icon">${item.icon}</span>
        <div>
          <div class="luggage-name">${item.name}</div>
          <div class="luggage-desc">${item.desc}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (item.camoItem) {
          if (item.opened) return;
          item.opened = true;
          if (item.hasHiddenContraband) {
            btn.classList.add('flagged');
            window.RetroAudio.playDiscrepancy();
            state.detectedDiscrepancy = true;
            state.bonusToday += 25;
            els.btnInterrogate.classList.remove('hidden');
            setStatus(`<strong>🔪 CONTRABANDO ESCONDIDO EM ${item.name}!</strong> Você desmontou o objeto e achou contrabando oculto (+R$ 25 bônus)!`, 'match-found');
          } else {
            state.finesToday += 15;
            window.RetroAudio.playGlassSmash();
            printCitation(`DANO PATRIMONIAL: Você rasgou "${item.name}" de um inocente e não havia nada ilegal dentro! Multa: -R$ 15.`, 15);
            setStatus(`<strong>💸 ITEM INOCENTE DESTRUÍDO!</strong> Nada ilegal dentro de ${item.name} — multa de -R$ 15!`, 'match-found');
          }
          updateHUD();
          return;
        }
        if (item.isContraband) {
          btn.classList.add('flagged');
          window.RetroAudio.playDiscrepancy();
          state.detectedDiscrepancy = true;
          recordMuseumEntry('contraband', { icon: item.icon, name: item.name });
          if (!item._queuedAuction) {
            item._queuedAuction = true;
            if (!Array.isArray(state.auctionQueue)) state.auctionQueue = [];
            state.auctionQueue.push({ icon: item.icon || '📦', name: item.name, bid: 45, round: 0 });
          }
          els.btnInterrogate.classList.remove('hidden');
          if (item.icon === '💀') awardTrinket('skull');
          setStatus(`<strong>CONTRABANDO NA MALA:</strong> ${item.name}! Você pode INTERROGAR, INDEFERIR ou chamar a <strong>🚨 GUARDA</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playClick();
          if (item.icon === '🦆') awardTrinket('duck');
          else if (item.icon === '🕯️') awardTrinket('candle');
          else setStatus(`<strong>${item.name}:</strong> Estranho, mas não é proibido por lei.`);
        }
      });
      els.luggageGrid.appendChild(btn);
    });
  }

  // --- ESTEIRA DE BAGAGENS AVULSAS (SEMANA 3+ COM COTA CRESCENTE) ---
  function openBaggageBelt() {
    if (state.dayEnded || !state.dayConfig || !(state.dayConfig.baggageQuota > 0)) return;
    window.RetroAudio.playSuitcase();
    els.fpPanel.classList.add('hidden');
    if (els.phonePanel) els.phonePanel.classList.add('hidden');

    if (!state.currentBeltBag) {
      const week = (state.dayConfig && state.dayConfig.week) || 1;
      const hasContraband = Math.random() < 0.5;
      const hiddenInFalseBottom = week >= 17 && hasContraband && Math.random() < 0.55;
      const normals = [...window.GameData.NORMAL_LUGGAGE_ITEMS]
        .sort(() => Math.random() - 0.5)
        .slice(0, hasContraband && !hiddenInFalseBottom ? 3 : 4)
        .map(item => ({ ...item, isContraband: false }));
      let falseBottomItem = null;
      if (hasContraband) {
        const illegal = {
          ...window.GameData.CONTRABAND_LUGGAGE_ITEMS[
            Math.floor(Math.random() * window.GameData.CONTRABAND_LUGGAGE_ITEMS.length)
          ],
          isContraband: true
        };
        if (hiddenInFalseBottom) falseBottomItem = illegal;
        else normals.push(illegal);
      }
      state.currentBeltBag = {
        tag: `BAG-${Math.floor(1000 + Math.random() * 9000)}`,
        hasContraband,
        hasFalseBottomCheck: week >= 17,
        falseBottomChecked: false,
        falseBottomItem,
        items: normals.sort(() => Math.random() - 0.5)
      };
    }

    const bag = state.currentBeltBag;
    els.luggagePanel.classList.remove('hidden');
    if (els.luggagePanelTitle) {
      els.luggagePanelTitle.textContent = `🚚 ESTEIRA ${bag.tag} (${state.baggageDoneToday}/${state.dayConfig.baggageQuota})`;
    }
    if (els.luggagePanelSub) {
      els.luggagePanelSub.textContent = 'Verifique se há contrabando e escolha LIBERAR MALA ou CONFISCAR (+R$ 8 por acerto):';
    }
    if (els.beltFalseBottomWrap) {
      els.beltFalseBottomWrap.classList.toggle('hidden', !(bag.hasFalseBottomCheck && !bag.falseBottomChecked));
    }
    if (els.beltActions) els.beltActions.classList.remove('hidden');

    els.luggageGrid.innerHTML = '';
    bag.items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'luggage-item';
      btn.innerHTML = `
        <span class="luggage-icon">${item.icon}</span>
        <div>
          <div class="luggage-name">${item.name}</div>
          <div class="luggage-desc">${item.desc}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (item.camoItem) {
          if (item.opened) return;
          item.opened = true;
          if (item.hasHiddenContraband) {
            btn.classList.add('flagged');
            window.RetroAudio.playDiscrepancy();
            state.detectedDiscrepancy = true;
            state.bonusToday += 25;
            els.btnInterrogate.classList.remove('hidden');
            setStatus(`<strong>🔪 CONTRABANDO ESCONDIDO EM ${item.name}!</strong> Você desmontou o objeto e achou contrabando oculto (+R$ 25 bônus)!`, 'match-found');
          } else {
            state.finesToday += 15;
            window.RetroAudio.playGlassSmash();
            printCitation(`DANO PATRIMONIAL: Você rasgou "${item.name}" de um inocente e não havia nada ilegal dentro! Multa: -R$ 15.`, 15);
            setStatus(`<strong>💸 ITEM INOCENTE DESTRUÍDO!</strong> Nada ilegal dentro de ${item.name} — multa de -R$ 15!`, 'match-found');
          }
          updateHUD();
          return;
        }
        if (item.isContraband) {
          btn.classList.add('flagged');
          window.RetroAudio.playDiscrepancy();
          if (item.icon === '💀') awardTrinket('skull');
          setStatus(`<strong>🚚 CONTRABANDO NA ESTEIRA:</strong> ${item.name}! Clique em <strong>🚨 CONFISCAR</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playClick();
          if (item.icon === '🦆') awardTrinket('duck');
          else if (item.icon === '🕯️') awardTrinket('candle');
          else setStatus(`<strong>${item.name}:</strong> Item bizarro, mas legalizado.`);
        }
      });
      els.luggageGrid.appendChild(btn);
    });
  }

  function resolveBeltBag(confiscated) {
    const bag = state.currentBeltBag;
    if (!bag || state.dayEnded) return;

    const correct = (confiscated && bag.hasContraband) || (!confiscated && !bag.hasContraband);
    state.baggageDoneToday++;
    state.currentBeltBag = null;
    els.luggagePanel.classList.add('hidden');
    if (els.beltActions) els.beltActions.classList.add('hidden');

    if (correct) {
      const weGold = state.worldEvent && state.worldEvent.mods && state.worldEvent.mods.goldRushMode ? 1.4 : 1;
      const beltReward = Math.round((8 + (getCurrentFrontier().beltBonus || 0)) * weGold);
      state.bonusToday += beltReward;
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🚚 MALA ${bag.tag} TRIADA CORRETAMENTE!</strong> (+R$ ${beltReward} · Cota: ${state.baggageDoneToday}/${state.dayConfig.baggageQuota})`, 'no-match');
    } else {
      state.citationsToday++;
      let fine = 10;
      if (hasEvent('hyperinflation')) fine = Math.max(20, fine * 2);
      if (hasLaw('law_overtime')) fine = Math.round(fine * 1.3);
      const eraFineMult = getCurrentEra().fineMult || 1;
      if (eraFineMult !== 1 && fine > 0) fine = Math.max(5, Math.round(fine * eraFineMult));
      state.finesToday += fine;
      printCitation(
        confiscated
          ? `ESTEIRA (${bag.tag}): Você confiscou uma mala limpa sem contrabando! Multa: -R$ ${fine}.`
          : `ESTEIRA (${bag.tag}): Você liberou contrabando na esteira de bagagens! Multa: -R$ ${fine}.`,
        fine
      );
      setStatus('<strong>🚚 ERRO NA ESTEIRA DE BAGAGENS!</strong> Multa de -R$ 10 aplicada.', 'match-found');
    }

    updateGadgetButtons();
    updateHUD();
  }

  function checkCircuitBreaker(toolKey) {
    if (!state.dayConfig || !state.dayConfig.circuitBreakerActive) return;
    if (!Array.isArray(state.activeBreakerTools)) state.activeBreakerTools = [];
    if (!state.activeBreakerTools.includes(toolKey)) {
      state.activeBreakerTools.push(toolKey);
      if (state.activeBreakerTools.length > 2) {
        const dropped = state.activeBreakerTools.shift();
        setStatus(`<strong>⚡ DISJUNTOR (2/2):</strong> Energia redirecionada para ${toolKey.toUpperCase()} — sistema ${dropped.toUpperCase()} foi desligado!`, 'no-match');
      }
    }
  }

  function openXRayScanner() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('xray')) return;
    if (tryRecalibrateGadget('xray')) return;
    if (!consumePower(25)) return;
    checkCircuitBreaker('xray');
    state.usedXrayToday = true;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playXRay();
    els.xrayOverlay.classList.remove('hidden');
    if (els.btnXrayLayer2) {
      els.btnXrayLayer2.classList.toggle('hidden', state.day < 106);
      els.btnXrayLayer2.disabled = false;
    }
    const xraySabotaged = state.silentSabotageTool === 'xray' && Math.random() < 0.45;
    const shownFinding = xraySabotaged
      ? (citizen.xrayFinding.illegal
        ? { illegal: false, label: 'Nenhum objeto metálico detectado. (*zumbido estranho na tela...*)' }
        : { illegal: true, label: 'ALERTA: OBJETO METÁLICO SUSPEITO! (*imagem tremida/descalibrada...*)' })
      : citizen.xrayFinding;
    window.PortraitRenderer.drawXRay(els.xrayCanvas, shownFinding);

    els.xrayReadout.textContent = shownFinding.label;
    els.xrayReadout.classList.toggle('danger', Boolean(shownFinding.illegal));

    if (shownFinding.illegal) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>RAIO-X:</strong> ${shownFinding.label} Aperte <strong>🚨 GUARDA</strong> ou prepare o <strong>🔫 REVÓLVER [G]</strong>!`, 'match-found');
      if (!xraySabotaged && citizen.willShoot && hasUpgrade('gun_drawer') && !state.duelActive) {
        setTimeout(() => {
          if (state.currentCitizen === citizen && !state.duelActive) {
            els.xrayOverlay.classList.add('hidden');
            startDuel();
          }
        }, 1200);
      }
    } else {
      setStatus(`<strong>RAIO-X:</strong> ${shownFinding.label}`, 'no-match');
    }
  }

  function setUVMode(active) {
    state.uvMode = active;
    document.body.classList.toggle('uv-mode', active);
    els.uvLampOverlay.classList.toggle('hidden', !active);
    els.btnGadgetUv.classList.toggle('active', active);
  }

  function toggleUVLamp() {
    if (!hasUpgrade('uv')) return;
    if (tryRecalibrateGadget('uv')) return;
    if (!state.uvMode && !consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playUVSwitch();
    setUVMode(!state.uvMode);
    if (state.uvMode) {
      setStatus('<strong>🔦 LUZ UV LIGADA:</strong> Observe marcas d’água ocultas no RG e tinta invisível nos bilhetes!');
    }
  }

  function useFloorScale() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('scale')) return;
    if (tryRecalibrateGadget('scale')) return;
    checkCircuitBreaker('scale');
    window.RetroAudio.playScale();
    els.scaleReadout.classList.remove('hidden');
    const combinedMode = state.day >= 136 && citizen.hasLuggage && citizen.ticket;
    const shownWeight = combinedMode ? (citizen.actualWeight + citizen.ticket.bagWeightKg) : citizen.actualWeight;
    els.scaleKgValue.textContent = combinedMode ? `${shownWeight} kg (c/ mala)` : `${shownWeight} kg`;

    const diff = Math.abs(citizen.actualWeight - citizen.rg.weight);
    if (combinedMode) {
      setStatus(`<strong>🧮 BALANÇA COMBINADA:</strong> Total ${shownWeight} kg (desconte a mala de ${citizen.ticket.bagWeightKg} kg na Passagem para conferir com o RG de ${citizen.rg.weight} kg!).`, diff > 5 ? 'match-found' : 'no-match');
      if (diff > 5) {
        window.RetroAudio.playDiscrepancy();
        state.detectedDiscrepancy = true;
        els.btnInterrogate.classList.remove('hidden');
      }
      return;
    }
    if (diff > 5) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>⚖️ BALANÇA:</strong> ${citizen.actualWeight} kg (RG declara ${citizen.rg.weight} kg — DIVERGÊNCIA DE ${diff} kg!)`, 'match-found');
    } else {
      setStatus(`<strong>⚖️ BALANÇA:</strong> ${citizen.actualWeight} kg — compatível com o RG (${citizen.rg.weight} kg).`, 'no-match');
    }
  }

  function openFingerprintScanner() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('fingerprint')) return;
    if (!consumePower(20)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.remove('hidden');

    window.PortraitRenderer.drawFingerprint(els.fpRgCanvas, citizen.rg.fpSeed);
    window.PortraitRenderer.drawFingerprint(els.fpLiveCanvas, citizen.liveFpSeed);

    const match = citizen.rg.fpSeed === citizen.liveFpSeed;
    els.fpVerdict.className = 'fp-verdict ' + (match ? 'match' : 'mismatch');
    if (match) {
      window.RetroAudio.playMatchOk();
      els.fpVerdict.textContent = '✓ DIGITAIS COMPATÍVEIS';
      setStatus('<strong>🧬 DIGITAIS:</strong> Coleta ao vivo corresponde ao RG.', 'no-match');
    } else {
      window.RetroAudio.playDiscrepancy();
      els.fpVerdict.textContent = '✕ DIVERGÊNCIA BIOMÉTRICA! IMPOSTOR!';
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus('<strong>🧬 DIGITAIS DIVERGENTES!</strong> Este cidadão está usando o RG de outra pessoa!', 'match-found');
    }
  }

  async function callEmployerPhone() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('phone') || !citizen.job) return;
    window.RetroAudio.playPhoneRing();
    els.luggagePanel.classList.add('hidden');
    els.fpPanel.classList.add('hidden');
    els.phonePanel.classList.remove('hidden');

    const job = citizen.job;
    els.phoneTarget.textContent = `DISCANDO ${job.phone} — ${job.company.toUpperCase()}`;
    els.phoneTranscript.textContent = 'Trimmm... Trimmm... aguardando o chefe atender...';
    els.phoneVerdict.className = 'fp-verdict';
    els.phoneVerdict.textContent = '';

    const story = job.fakeBossAccomplice
      ? job.fallbackStory
      : await window.AIEngine.generateEmployerCall(citizen);
    if (state.currentCitizen !== citizen || state.dayEnded) return;
    state.toolsUsedOnCitizen++;

    els.phoneTranscript.textContent = `"${story}"`;
    if (job.fakeBossAccomplice) {
      window.RetroAudio.playClick();
      els.phoneVerdict.className = 'fp-verdict';
      els.phoneVerdict.style.color = '#f2c94c';
      els.phoneVerdict.textContent = '⚠ ATENÇÃO: CONFIRA SE A EMPRESA/CARGO DITO NO TELEFONE BATE COM O FORMULÁRIO!';
      setStatus('<strong>☎️ TELEFONE SUSPEITO:</strong> Leia com atenção o que o "chefe" disse — pode ser um comparsa mentindo!');
    } else if (job.employed) {
      window.RetroAudio.playMatchOk();
      els.phoneVerdict.className = 'fp-verdict match';
      els.phoneVerdict.textContent = '✓ EMPREGO CONFIRMADO PELO CHEFE';
      setStatus(`<strong>☎️ TELEFONE:</strong> Emprego na "${job.company}" confirmado!`, 'no-match');
    } else {
      window.RetroAudio.playDiscrepancy();
      els.phoneVerdict.className = 'fp-verdict mismatch';
      els.phoneVerdict.textContent = '✕ EMPREGO FALSO / DEMITIDO!';
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>☎️ FRAUDE DE EMPREGO:</strong> ${citizen.rg.name} NÃO trabalha na "${job.company}"!`, 'match-found');
    }
  }

  // --- PAINEL DO POLÍGRAFO COM PERGUNTAS PRONTAS (SEMANA 11+ OU LOJA) ---
  function drawPolygraphWave(mode = 'idle') {
    const canvas = els.polygraphWaveCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#0d1710';
    ctx.fillRect(0, 0, w, h);

    // Grade verde retrô
    ctx.strokeStyle = 'rgba(72, 130, 86, 0.25)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 14) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    ctx.strokeStyle = mode === 'lie' ? '#ff5449' : (mode === 'truth' ? '#6df296' : '#94b89c');
    ctx.lineWidth = 2;
    ctx.beginPath();
    const mid = h / 2;
    for (let x = 0; x <= w; x += 4) {
      let amp = 2;
      if (mode === 'truth') {
        amp = (x % 36 === 0) ? 9 : ((x % 36 === 4) ? -6 : (Math.sin(x * 0.2) * 2));
      } else if (mode === 'lie') {
        amp = (Math.sin(x * 0.7) * 18) + ((x % 12 === 0) ? 10 : -8);
      } else {
        amp = Math.sin(x * 0.15) * 3;
      }
      const y = Math.max(4, Math.min(h - 4, mid + amp));
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function openPolygraphPanel() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('polygraph') || !els.polygraphPanel) return;
    if (!consumePower(15)) return;
    window.RetroAudio.playClick();
    closeAllGadgetPanels();
    els.polygraphPanel.classList.remove('hidden');
    drawPolygraphWave('idle');

    if (els.polygraphVerdict) {
      els.polygraphVerdict.className = 'fp-verdict';
      els.polygraphVerdict.style.color = '';
      els.polygraphVerdict.textContent = 'Selecione uma pergunta pronta para detectar mentiras:';
    }
    if (els.polygraphAnswer) {
      els.polygraphAnswer.textContent = 'Sensores conectados no cidadão. Aguardando pergunta...';
    }
    if (els.polygraphQuestionsList) {
      els.polygraphQuestionsList.innerHTML = '';
      const questions = window.GameData.POLYGRAPH_QUESTIONS || [];
      questions.forEach(q => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'polygraph-q-btn';
        btn.textContent = q.label;
        btn.addEventListener('click', () => {
          btn.classList.add('asked');
          askPolygraphQuestion(q);
        });
        els.polygraphQuestionsList.appendChild(btn);
      });
    }
  }

  function askPolygraphQuestion(q) {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    state.toolsUsedOnCitizen++;

    const isLying = !citizen.isValid;
    window.RetroAudio.playPolygraph(isLying);
    drawPolygraphWave(isLying ? 'lie' : 'truth');

    const pool = isLying ? q.lieReplies : q.truthReplies;
    const reply = pool[Math.floor(Math.random() * pool.length)];
    const pct = isLying ? (91 + Math.floor(Math.random() * 8)) : (86 + Math.floor(Math.random() * 10));

    if (els.polygraphAnswer) els.polygraphAnswer.textContent = `"${reply}"`;
    if (els.polygraphVerdict) {
      els.polygraphVerdict.className = 'fp-verdict ' + (isLying ? 'mismatch' : 'match');
      els.polygraphVerdict.textContent = isLying
        ? `🚨 MENTIRA DETECTADA (${pct}%) — FRAUDADOR!`
        : `✓ VERDADE (${pct}%) — BATIMENTOS ESTÁVEIS`;
    }

    citizen.faceAppearance.expression = isLying ? 'nervous' : 'neutral';
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    showDialogue('CIDADÃO (POLÍGRAFO)', reply, citizen.voicePitch + (isLying ? 25 : 0), { polygraph: isLying ? 'lie' : 'truth' });

    if (isLying) {
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🎙️ POLÍGRAFO ACUSOU MENTIRA (${pct}%)!</strong> Cidadão suando frio — <strong>INDEFERIR</strong>!`, 'match-found');
    } else {
      setStatus(`<strong>🎙️ POLÍGRAFO:</strong> Resposta consistente com a verdade (${pct}%).`, 'no-match');
    }
  }

  // --- CONSOLE DE INVESTIGAÇÃO ENDGAME (20 FERRAMENTAS — SEMANAS 23 A 42+ ∞) ---
  function openEndgameConsole() {
    const citizen = state.currentCitizen;
    if (!citizen || !els.endgamePanel) return;
    const curWeek = (state.dayConfig && state.dayConfig.week) || Math.floor((state.day - 1) / 5) + 1;
    const tools = (window.GameData.ENDGAME_TOOLS || []).filter(t => curWeek >= t.unlockWeek);
    if (tools.length === 0) return;

    window.RetroAudio.playClick();
    closeAllGadgetPanels();
    els.endgamePanel.classList.remove('hidden');
    if (els.endgamePanelTitle) {
      const totalEndgame = (window.GameData.ENDGAME_TOOLS || []).length;
      els.endgamePanelTitle.textContent = `🧪 CONSOLE ENDGAME (${tools.length}/${totalEndgame})`;
    }
    if (els.endgameTerminal) els.endgameTerminal.classList.remove('danger');
    if (els.endgameTermHeader) els.endgameTermHeader.textContent = `CIDADÃO: ${citizen.rg.name.toUpperCase()} — SEMANA ${curWeek}`;
    if (els.endgameTermOutput) els.endgameTermOutput.textContent = 'Selecione uma ferramenta abaixo para rodar a análise forense:';

    if (els.endgameToolsGrid) {
      els.endgameToolsGrid.innerHTML = '';
      tools.forEach(tool => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'endgame-tool-btn';
        btn.title = `${tool.name}: ${tool.rule}`;
        const costTag = tool.powerCost > 0 ? `<span class="endgame-tool-cost">⚡-${tool.powerCost}%</span>` : '<span class="endgame-tool-cost">GRÁTIS</span>';
        btn.innerHTML = `<span>${tool.icon} ${tool.shortName}</span>${costTag}`;
        btn.addEventListener('click', () => runEndgameTool(tool, btn));
        els.endgameToolsGrid.appendChild(btn);
      });
    }
  }

  function runEndgameTool(tool, btnEl) {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    if (tool.powerCost > 0 && !consumePower(tool.powerCost)) return;

    state.toolsUsedOnCitizen++;
    const realHit = citizen.issueType === tool.issueId;
    const egSabotaged = state.silentSabotageTool === 'endgame' && Math.random() < 0.4;
    const isHit = egSabotaged ? !realHit : realHit;

    const finishScan = () => {
      if (state.currentCitizen !== citizen || state.dayEnded) return;
      if (els.endgameTerminal) els.endgameTerminal.classList.toggle('danger', isHit);
      if (els.endgameTermHeader) {
        els.endgameTermHeader.textContent = `${tool.icon} ${tool.name.toUpperCase()} — ${isHit ? 'ANOMALIA DETECTADA!' : 'REGULAR'}`;
      }
      if (els.endgameTermOutput) {
        els.endgameTermOutput.textContent = (isHit ? tool.failMsg : tool.okMsg) + (egSabotaged ? ' (*ruído de calibração...*)' : '');
      }
      if (btnEl) {
        btnEl.classList.remove('checked-ok', 'checked-fail');
        btnEl.classList.add(isHit ? 'checked-fail' : 'checked-ok');
      }

      if (isHit) {
        window.RetroAudio.playDiscrepancy();
        state.detectedDiscrepancy = true;
        els.btnInterrogate.classList.remove('hidden');
        citizen.faceAppearance.expression = 'nervous';
        window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
        setStatus(`<strong>${tool.icon} ${tool.name.toUpperCase()}:</strong> ${tool.failMsg}`, 'match-found');
      } else {
        window.RetroAudio.playMatchOk();
        setStatus(`<strong>${tool.icon} ${tool.name}:</strong> ${tool.okMsg}`, 'no-match');
      }
    };

    if (tool.delayMs) {
      window.RetroAudio.playPhoneRing();
      if (els.endgameTerminal) els.endgameTerminal.classList.remove('danger');
      if (els.endgameTermHeader) els.endgameTermHeader.textContent = `${tool.icon} TRANSMITINDO FAX AO CARTÓRIO CENTRAL...`;
      if (els.endgameTermOutput) els.endgameTermOutput.textContent = 'BEEEEP-CRRRRSHHHH... aguardando resposta do Ministério...';
      setTimeout(finishScan, tool.delayMs);
    } else {
      finishScan();
    }
  }

  // --- RÁDIO DE EMERGÊNCIA AO VIVO (SEMANA 8+) & PACOTE BOMBA (SEMANA 9+) ---
  function getMuseumBonusMult() {
    const total = (state.museumCriminals ? state.museumCriminals.length : 0)
      + (state.museumContraband ? state.museumContraband.length : 0)
      + (state.unlockedEndings ? state.unlockedEndings.length : 0);
    return 1 + Math.floor(total / 5) * 0.05;
  }

  function recordMuseumEntry(kind, entry) {
    if (kind === 'criminal') {
      if (!Array.isArray(state.museumCriminals)) state.museumCriminals = [];
      state.museumCriminals.unshift({ ...entry, day: state.day });
      if (state.museumCriminals.length > 30) state.museumCriminals.pop();
    } else if (kind === 'contraband') {
      if (!Array.isArray(state.museumContraband)) state.museumContraband = [];
      if (!state.museumContraband.some(x => x.name === entry.name)) {
        state.museumContraband.unshift({ ...entry, day: state.day });
      }
    } else if (kind === 'ending') {
      if (!Array.isArray(state.unlockedEndings)) state.unlockedEndings = [];
      if (!state.unlockedEndings.includes(entry)) state.unlockedEndings.push(entry);
    }
  }

  let museumReturnScreen = null;
  let drawerReturnScreen = null;
  let ugNewsReturnScreen = null;
  let bookControlReturnScreen = null;

  function renderBookControlModal() {
    if (!els.bookShipmentBody) return;
    const adv = window.AdvancedSystems || {};
    if (els.bookKeywordsBar) {
      els.bookKeywordsBar.innerHTML = `
        <div>⛔ <strong>PALAVRAS PROIBIDAS:</strong> ${(adv.BOOK_FORBIDDEN_KEYWORDS || []).join(' · ')}</div>
        <div style="color:#ffb3a7;margin-top:2px;">🚫 <strong>SÍMBOLOS PROIBIDOS NA CAPA (PÓS-GAME):</strong> 🦆 Pato · 🔥 Carimbo em Chamas · ✊ Punho · 👁️ Olho · ☠️ Caveira · 💣 Bomba</div>
        <div style="color:#9cf0a8;margin-top:2px;">🏛️ <strong>ELOGIOS AO REGIME (PROPAGANDA GOV):</strong> ${(adv.BOOK_PRO_GOV_KEYWORDS || []).join(' · ')}</div>
      `;
    }
    const pending = (state.bookShipmentsToday || []).filter(b => !b.resolved);
    if (!pending.length) {
      els.bookShipmentBody.innerHTML = '<div style="color:#9cf0a8;font-size:15px;padding:12px 0;">✅ Todas as remessas de livros de hoje já foram auditadas!</div>';
      return;
    }
    const bk = pending[0];
    const sym = bk.coverSymbol || { icon: '📖', name: 'Capa Simples' };
    els.bookShipmentBody.innerHTML = `
      <div style="font-size:13.5px;color:#ffd86b;margin-bottom:6px;"><strong>📦 REMESSA PENDENTE (${pending.length} restante(s)):</strong></div>
      <div style="display:flex;gap:12px;align-items:flex-start;">
        <div class="book-cover-preview" style="background:${bk.coverColor || '#3b2e26'};" title="Símbolo na capa: ${sym.name}">
          <div style="font-size:9px;font-weight:bold;letter-spacing:0.5px;line-height:1.2;">${bk.title.slice(0, 38)}</div>
          <div class="book-cover-symbol">${sym.icon}</div>
          <div style="font-size:8.5px;opacity:0.88;">${bk.author}</div>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:15.5px;font-weight:bold;color:#fff;">📖 ${bk.title}</div>
          <div style="font-size:13px;color:#cbd4be;">Autor: <strong>${bk.author}</strong> · Origem: <strong>${bk.origin}</strong> · Símbolo: <strong>${sym.icon} ${sym.name}</strong></div>
          <div class="book-excerpt-box">${bk.excerpt}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
        <button type="button" id="btn-bk-approve" class="pixel-btn primary" style="font-size:6.5px;padding:5px 7px;">✅ LIBERAR ENTRADA</button>
        <button type="button" id="btn-bk-prop" class="pixel-btn accent" style="font-size:6.5px;padding:5px 7px;">🏛️ USAR NA PROPAGANDA GOV</button>
        <button type="button" id="btn-bk-censor" class="pixel-btn warn-btn" style="font-size:6.5px;padding:5px 7px;">🚫 PROIBIR / APREENDER LIVRO</button>
      </div>
    `;
    const resolveBook = (action) => {
      bk.resolved = true;
      if (action === 'approve') {
        if (bk.kind === 'forbidden') {
          changeFactionRep(-6, 0, 10, 0);
          setStatus(`<strong>📚 LIVRO SUBVERSIVO LIBERADO!</strong> "${bk.keyword}" circulou nas ruas (+10% Oposição/Rebeldes, -6% GOV)!`, 'match-found');
        } else {
          state.bonusToday += 25;
          if (bk.kind === 'pro_gov') changeFactionRep(4, 0, 0, 0);
          window.RetroAudio.playCash();
          setStatus('<strong>📚 LIVRO LIBERADO CORRETAMENTE!</strong> Taxa alfandegária de importação: <strong>+R$ 25</strong>!', 'no-match');
        }
      } else if (action === 'propaganda') {
        if (bk.kind === 'pro_gov') {
          state.bonusToday += 30;
          changeFactionRep(8, 0, -4, 0);
          state.cityChaos = Math.max(0, (state.cityChaos || 15) - 4);
          window.RetroAudio.playCash();
          setStatus(`<strong>🏛️ PROPAGANDA ESTATAL APROVADA!</strong> "${bk.keyword}" virou cartilha oficial (+R$ 30, +8% GOV)!`, 'no-match');
        } else {
          state.finesToday += 20;
          window.RetroAudio.playError();
          setStatus('<strong>🏛️ ERRO DE PROPAGANDA!</strong> Este livro não era elogio ao governo (-R$ 20)!', 'match-found');
        }
      } else if (action === 'censor') {
        if (bk.kind === 'forbidden') {
          const censorMult = (Array.isArray(state.ngMutators) && state.ngMutators.includes('total_censor')) ? 1.5 : 1;
          state.bonusToday += Math.round(30 * censorMult);
          if (state.careerStats) state.careerStats.booksCensored = (state.careerStats.booksCensored || 0) + 1;
          changeFactionRep(6, 0, -5, 0);
          window.RetroAudio.playStamp();
          setStatus(`<strong>🔥 LIVRO SUBVERSIVO APREENDIDO!</strong> Palavra-chave "${bk.keyword}" neutralizada (+R$ 30, +6% GOV)!`, 'no-match');
        } else {
          state.finesToday += 15;
          window.RetroAudio.playError();
          setStatus('<strong>🔥 CENSURA INDEVIDA!</strong> O livro era inocente — multa por excesso de zelo (-R$ 15)!', 'match-found');
        }
      }
      updateGadgetButtons();
      updateHUD();
      renderBookControlModal();
    };
    const bApp = document.getElementById('btn-bk-approve');
    const bProp = document.getElementById('btn-bk-prop');
    const bCen = document.getElementById('btn-bk-censor');
    if (bApp) bApp.addEventListener('click', () => resolveBook('approve'));
    if (bProp) bProp.addEventListener('click', () => resolveBook('propaganda'));
    if (bCen) bCen.addEventListener('click', () => resolveBook('censor'));
  }

  function openBookControlModal() {
    bookControlReturnScreen = document.querySelector('.modal-screen.active');
    renderBookControlModal();
    showScreen(els.screenBookControl);
  }

  let stateWritsReturnScreen = null;
  function renderStateWritsModal() {
    if (!els.stateWritsBody) return;
    const pending = (state.stateWritsToday || []).filter(w => !w.resolved);
    if (!pending.length) {
      els.stateWritsBody.innerHTML = '<div style="color:#9cf0a8;font-size:15px;padding:12px 0;">✅ Todos os mandados oficiais de hoje foram despachados!</div>';
      return;
    }
    const w = pending[0];
    els.stateWritsBody.innerHTML = `
      <div style="font-size:13px;color:#ffd86b;"><strong>📁 MANDADO OFICIAL (${pending.length} restante(s)) · Nº ${w.docNum}</strong></div>
      <div class="writ-paper-box">
        <div style="font-weight:bold;color:#7d1c17;margin-bottom:4px;">${w.typeLabel}</div>
        <div><strong>Alvo / Estabelecimento:</strong> ${w.target}</div>
        <div><strong>Selo Oficial:</strong> <span style="color:${w.isArbitrary ? '#9e2618' : '#265934'};font-weight:bold;">${w.seal}</span></div>
        <div><strong>Assinatura Judicial:</strong> ${w.signature}</div>
        <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #6b6047;"><strong>Justificativa Oficial:</strong> ${w.reason}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
        <button type="button" id="btn-wrt-exec" class="pixel-btn warn-btn" style="font-size:6.5px;padding:5px 7px;">⚖️ EXECUTAR MANDADO</button>
        <button type="button" id="btn-wrt-block" class="pixel-btn primary" style="font-size:6.5px;padding:5px 7px;">🛡️ ANULAR / BARRAR</button>
        <button type="button" id="btn-wrt-bribe" class="pixel-btn accent" style="font-size:6.5px;padding:5px 7px;">💰 ENGAVETAR POR PROPINA (+R$75)</button>
      </div>
    `;
    const resolveWrit = (act) => {
      w.resolved = true;
      if (act === 'exec') {
        if (state.careerStats) state.careerStats.writsExec = (state.careerStats.writsExec || 0) + 1;
        if (!w.isArbitrary) {
          state.bonusToday += 45;
          changeFactionRep(7, -3, -2, 0);
          window.RetroAudio.playStamp();
          setStatus(`<strong>⚖️ MANDADO JUDICIAL EXECUTADO!</strong> Ordem legal cumprida contra ${w.target} (+R$ 45, +7% GOV)!`, 'no-match');
        } else {
          state.bonusToday += 35;
          changeFactionRep(6, 0, 8, 0);
          changeSanity(-10);
          state.cityChaos = Math.min(100, (state.cityChaos || 15) + 10);
          window.RetroAudio.playStamp();
          setStatus(`<strong>⚖️ CONFISCO/SUSPENSÃO ARBITRÁRIA EXECUTADA!</strong> +R$ 35, +6% GOV, mas -10% 🧠 Sanidade e +10% Caos!`, 'match-found');
        }
      } else if (act === 'block') {
        if (w.isArbitrary) {
          state.bonusToday += 35;
          changeSanity(8);
          changeFactionRep(-5, 0, 6, 0);
          window.RetroAudio.playMatchOk();
          setStatus(`<strong>🛡️ MANDADO ARBITRÁRIO BARRADO!</strong> Você salvou ${w.target} de abuso estatal (+R$ 35, +8% 🧠)!`, 'no-match');
        } else {
          state.finesToday += 25;
          changeFactionRep(-6, 0, 0, 0);
          window.RetroAudio.playError();
          setStatus('<strong>🛡️ OBSTRUÇÃO DE JUSTIÇA!</strong> O mandado tinha selo e assinatura válidos (-R$ 25, -6% GOV)!', 'match-found');
        }
      } else if (act === 'bribe') {
        state.money += 75;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 12);
        changeFactionRep(-8, 5, 0, 0);
        window.RetroAudio.playCash();
        setStatus(`<strong>💰 MANDADO ENGAVETADO!</strong> ${w.target} pagou R$ 75 em segredo (+12% Calor Policial)!`, 'match-found');
      }
      updateGadgetButtons();
      updateHUD();
      renderStateWritsModal();
    };
    const bEx = document.getElementById('btn-wrt-exec');
    const bBl = document.getElementById('btn-wrt-block');
    const bBr = document.getElementById('btn-wrt-bribe');
    if (bEx) bEx.addEventListener('click', () => resolveWrit('exec'));
    if (bBl) bBl.addEventListener('click', () => resolveWrit('block'));
    if (bBr) bBr.addEventListener('click', () => resolveWrit('bribe'));
  }

  function openStateWritsModal() {
    stateWritsReturnScreen = document.querySelector('.modal-screen.active');
    renderStateWritsModal();
    showScreen(els.screenStateWrits);
  }

  let artArchiveReturnScreen = null;
  function renderArtArchiveModal() {
    if (!els.artArchiveBody) return;
    const pending = (state.artShipmentsToday || []).filter(a => !a.resolved);
    if (!pending.length) {
      els.artArchiveBody.innerHTML = '<div style="color:#9cf0a8;font-size:15px;padding:12px 0;">✅ Todas as obras de arte da alfândega de hoje já foram avaliadas!</div>';
      return;
    }
    const art = pending[0];
    els.artArchiveBody.innerHTML = `
      <div style="font-size:13px;color:#ffd86b;margin-bottom:6px;"><strong>🏛️ OBRA NA ALFÂNDEGA (${pending.length} restante(s)) · Valor Estimado no Submundo: R$ ${art.estimatedValue}</strong></div>
      <div style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap;">
        <div class="art-gallery-frame">${art.artSvg}</div>
        <div style="flex:1;min-width:210px;font-size:13.5px;line-height:1.4;">
          <div style="font-size:16px;font-weight:bold;color:#fff;">🎨 "${art.title}"</div>
          <div style="color:#cbd4be;">Artista: <strong>${art.artist}</strong> · Estilo: <strong>${art.movement}</strong></div>
          <div style="margin:6px 0;padding:6px 8px;background:${art.isBanned ? '#2b1414' : '#162418'};border:2px solid ${art.isBanned ? '#c93b3b' : '#4fa866'};color:${art.isBanned ? '#ffd2cc' : '#c8f5d2'};">
            <strong>📜 ARQUIVO DE OBRAS PROIBIDAS:</strong><br/>${art.banReason}
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
            <button type="button" id="btn-art-allow" class="pixel-btn primary" style="font-size:6px;padding:5px 7px;">✅ LIBERAR OBRA</button>
            <button type="button" id="btn-art-ban" class="pixel-btn warn-btn" style="font-size:6px;padding:5px 7px;">🚫 BARRAR / APREENDER</button>
            <button type="button" id="btn-art-divert" class="pixel-btn accent" style="font-size:6px;padding:5px 7px;">🕶️ DESVIAR P/ VENDER (+R$${art.estimatedValue})</button>
          </div>
        </div>
      </div>
    `;
    const resolveArt = (act) => {
      art.resolved = true;
      if (act === 'allow') {
        if (!art.isBanned) {
          state.bonusToday += 30;
          window.RetroAudio.playCash();
          setStatus(`<strong>🖼️ OBRA LIBERADA!</strong> "${art.title}" seguiu para a galeria (+R$ 30)!`, 'no-match');
        } else {
          state.finesToday += 20;
          changeSanity(5);
          changeFactionRep(-5, 0, 8, 0);
          window.RetroAudio.playError();
          setStatus(`<strong>🖼️ OBRA PROIBIDA LIBERADA!</strong> Multa de -R$ 20, mas artistas e rebeldes aplaudiram (+8% REB, +5% 🧠)!`, 'match-found');
        }
      } else if (act === 'ban') {
        if (art.isBanned) {
          const censorMult = (Array.isArray(state.ngMutators) && state.ngMutators.includes('total_censor')) ? 1.5 : 1;
          state.bonusToday += Math.round(35 * censorMult);
          changeFactionRep(6, 0, -4, 0);
          window.RetroAudio.playStamp();
          setStatus(`<strong>🚫 OBRA SUBVERSIVA APREENDIDA!</strong> Prêmio do Arquivo de Obras Proibidas (+R$ ${Math.round(35 * censorMult)}, +6% GOV)!`, 'no-match');
        } else {
          state.finesToday += 15;
          window.RetroAudio.playError();
          setStatus('<strong>🚫 ERRO DE CENSURA!</strong> A obra era aprovada pelo Conselho (-R$ 15)!', 'match-found');
        }
      } else if (act === 'divert') {
        if (!Array.isArray(state.blackMarketStash)) state.blackMarketStash = [];
        const artColMult = (Array.isArray(state.rareCollections) && state.rareCollections.includes('art_col')) ? 1.2 : 1;
        if (state.careerStats) state.careerStats.artsDiverted = (state.careerStats.artsDiverted || 0) + 1;
        state.blackMarketStash.push({
          id: art.id,
          icon: '🖼️',
          name: `Obra Desviada: "${art.title}" (${art.artist})`,
          sellMin: Math.round(art.estimatedValue * artColMult),
          sellMax: Math.round(art.estimatedValue * 1.45 * artColMult),
          riskPct: 24,
          heldToday: false,
          heldDays: 0
        });
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 10);
        changeFactionRep(-4, 6, 0, 0);
        window.RetroAudio.playCash();
        saveProgress();
        setStatus(`<strong>🕶️ OBRA DESVIADA PRO MERCADO NEGRO!</strong> "${art.title}" está no seu estoque — segure dias para valorizar +25%/dia e venda na Loja!`, 'match-found');
      }
      updateGadgetButtons();
      updateHUD();
      renderArtArchiveModal();
    };
    const bAl = document.getElementById('btn-art-allow');
    const bBn = document.getElementById('btn-art-ban');
    const bDv = document.getElementById('btn-art-divert');
    if (bAl) bAl.addEventListener('click', () => resolveArt('allow'));
    if (bBn) bBn.addEventListener('click', () => resolveArt('ban'));
    if (bDv) bDv.addEventListener('click', () => resolveArt('divert'));
  }

  function openArtArchiveModal() {
    artArchiveReturnScreen = document.querySelector('.modal-screen.active');
    renderArtArchiveModal();
    showScreen(els.screenArtArchive);
  }

  function applyPamphletReward(pam) {
    if (!pam || pam.claimed) return;
    pam.claimed = true;
    pam.decoded = true;
    if (pam.rewardType === 'money') {
      state.money += pam.rewardVal;
      if (pam.side === 'resistance') state.bmHeat = Math.min(100, (state.bmHeat || 0) + 4);
      window.RetroAudio.playCash();
    } else if (pam.rewardType === 'heat') {
      state.bmHeat = Math.max(0, (state.bmHeat || 0) + pam.rewardVal);
    } else if (pam.rewardType === 'gov') {
      changeFactionRep(pam.rewardVal, 0, 0, 0);
    } else if (pam.rewardType === 'rebel') {
      changeFactionRep(0, 0, pam.rewardVal, 0);
    } else if (pam.rewardType === 'sanity') {
      changeSanity(pam.rewardVal);
    } else if (pam.rewardType === 'clue') {
      state.ministerClues = Math.min(3, (state.ministerClues || 0) + pam.rewardVal);
    } else if (pam.rewardType === 'key') {
      state.criminalVaultKeys = (state.criminalVaultKeys || 0) + pam.rewardVal;
    } else if (pam.rewardType === 'ammo') {
      state.ammo = Math.min(16, (state.ammo || 0) + pam.rewardVal);
    }
    saveProgress();
    updateHUD();
  }

  function pinPosterToWorkspace(pam) {
    if (!pam) return;
    if (!Array.isArray(state.pinnedPosters)) state.pinnedPosters = [];
    const existing = state.pinnedPosters.find(x => x.id === pam.id);
    if (!existing) {
      const vw = Math.max(320, window.innerWidth || 960);
      const vh = Math.max(320, window.innerHeight || 640);
      state.pinnedPosters.push({
        ...pam,
        x: Math.round(Math.min(vw - 140, 120 + (state.pinnedPosters.length * 36) % Math.max(160, vw - 280))),
        y: Math.round(Math.min(vh - 180, 90 + (state.pinnedPosters.length * 28) % Math.max(160, vh - 260))),
        rot: Math.round((Math.random() - 0.5) * 8)
      });
      state.pinnedPosters = state.pinnedPosters.slice(-14);
    }
    window.RetroAudio.playStamp();
    saveProgress();
    renderPinnedPosters();
  }

  function renderPinnedPosters() {
    if (!els.pinnedPostersLayer) return;
    els.pinnedPostersLayer.innerHTML = '';
    const list = state.pinnedPosters || [];
    list.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'pinned-poster-card';
      card.style.left = `${p.x || 120}px`;
      card.style.top = `${p.y || 90}px`;
      card.style.transform = `rotate(${p.rot || 0}deg)`;
      card.title = `${p.header} — "${p.slogan}" (Arraste para colar onde quiser!)`;
      const visual = (window.PosterArt && window.PosterArt.renderPosterVisual)
        ? window.PosterArt.renderPosterVisual(p)
        : '';
      card.innerHTML = `
        <div class="pinned-poster-tape"></div>
        ${visual}
        <div class="pinned-poster-actions">
          <button type="button" class="btn-pin-to-drawer" title="Guardar na Gaveta">🗄️</button>
          <button type="button" class="btn-pin-remove" title="Rasgar/Remover">✕</button>
        </div>
      `;
      let dragging = false;
      let ox = 0; let oy = 0;
      const startDrag = (clientX, clientY) => {
        dragging = true;
        ox = clientX - card.offsetLeft;
        oy = clientY - card.offsetTop;
      };
      const moveDrag = (clientX, clientY) => {
        if (!dragging) return;
        const nx = Math.max(4, Math.min((window.innerWidth || 960) - 90, clientX - ox));
        const ny = Math.max(40, Math.min((window.innerHeight || 640) - 90, clientY - oy));
        card.style.left = `${nx}px`;
        card.style.top = `${ny}px`;
        p.x = Math.round(nx);
        p.y = Math.round(ny);
      };
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        saveProgress();
      };
      card.addEventListener('mousedown', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        e.preventDefault();
        startDrag(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
      window.addEventListener('mouseup', endDrag);
      card.addEventListener('touchstart', (e) => {
        if (e.target.tagName === 'BUTTON' || !e.touches[0]) return;
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      card.addEventListener('touchmove', (e) => {
        if (!dragging || !e.touches[0]) return;
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      card.addEventListener('touchend', endDrag);

      card.querySelector('.btn-pin-to-drawer').addEventListener('click', (e) => {
        e.stopPropagation();
        state.pinnedPosters.splice(idx, 1);
        if (!(state.pamphletDrawer || []).some(x => x.id === p.id)) {
          state.pamphletDrawer = [p, ...(state.pamphletDrawer || [])].slice(0, 30);
        }
        window.RetroAudio.playPaperDrop();
        saveProgress();
        updateHUD();
        renderPinnedPosters();
      });
      card.querySelector('.btn-pin-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        state.pinnedPosters.splice(idx, 1);
        window.RetroAudio.playClick();
        saveProgress();
        renderPinnedPosters();
      });
      els.pinnedPostersLayer.appendChild(card);
    });
  }

  function renderPamphletDrawer() {
    if (!els.pamphletDrawerList) return;
    const list = state.pamphletDrawer || [];
    if (!list.length) {
      els.pamphletDrawerList.innerHTML = '<div style="color:#a8b09c;font-size:14px;">Sua gaveta está vazia. Guarde cartazes e panfletos do Governo ou da Resistência durante o expediente!</div>';
      return;
    }
    els.pamphletDrawerList.innerHTML = '';
    list.forEach((pam, idx) => {
      const card = document.createElement('div');
      card.className = `drawer-pamphlet-item ${pam.side}`;
      const badge = pam.side === 'gov' ? '🏛️ GOVERNO' : '✊ RESISTÊNCIA';
      const thumb = (window.PosterArt && window.PosterArt.renderPosterVisual)
        ? `<div class="drawer-poster-thumb">${window.PosterArt.renderPosterVisual(pam)}</div>`
        : '';
      card.innerHTML = `
        <div style="display:flex;gap:10px;align-items:flex-start;">
          ${thumb}
          <div style="flex:1;min-width:0;">
            <div style="display:flex;justify-content:space-between;font-weight:bold;color:${pam.side === 'gov' ? '#9cf0a8' : '#ff9c8f'};">
              <span>${badge} · ${pam.header}</span>
              <span>DIA ${pam.day}</span>
            </div>
            <div style="margin:3px 0;">"${pam.slogan}"</div>
            <div style="font-size:12px;opacity:0.88;">${pam.body}</div>
            <div class="prop-cipher-box">
              ${pam.decoded
                ? `🔓 <strong>${pam.secretPlain}</strong> — ${pam.secretDesc} ${pam.claimed ? '<em>(Resgatado!)</em>' : ''}`
                : `🔐 CIFRADO (+${pam.cipherShift}): ${pam.encrypted}`}
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">
              <button type="button" class="pixel-btn primary btn-drw-pin" style="font-size:6px;padding:3px 6px;">📌 COLAR NA PAREDE</button>
              ${!pam.claimed ? `<button type="button" class="pixel-btn accent btn-drw-decode" style="font-size:6px;padding:3px 6px;">🔓 DECIFRAR &amp; APLICAR</button>` : ''}
              <button type="button" class="pixel-btn warn-btn btn-drw-del" style="font-size:6px;padding:3px 6px;">🗑️ JOGAR FORA</button>
            </div>
          </div>
        </div>
      `;
      card.querySelector('.btn-drw-pin').addEventListener('click', () => {
        pinPosterToWorkspace(pam);
        showScreen(drawerReturnScreen || null);
        setStatus('<strong>📌 CARTAZ COLADO NA TELA!</strong> Arraste para posicionar onde você quiser!', 'no-match');
      });
      const btnDec = card.querySelector('.btn-drw-decode');
      if (btnDec) {
        btnDec.addEventListener('click', () => {
          applyPamphletReward(pam);
          window.RetroAudio.playMatchOk();
          renderPamphletDrawer();
        });
      }
      card.querySelector('.btn-drw-del').addEventListener('click', () => {
        state.pamphletDrawer.splice(idx, 1);
        window.RetroAudio.playClick();
        saveProgress();
        updateHUD();
        renderPamphletDrawer();
      });
      els.pamphletDrawerList.appendChild(card);
    });
  }

  function openPamphletDrawer() {
    drawerReturnScreen = document.querySelector('.modal-screen.active');
    renderPamphletDrawer();
    showScreen(els.screenPamphletDrawer);
  }

  function openUndergroundNewspaper() {
    ugNewsReturnScreen = document.querySelector('.modal-screen.active');
    if (!state.undergroundNewsToday && window.AdvancedSystems && window.AdvancedSystems.generateUndergroundNewspaper) {
      state.undergroundNewsToday = window.AdvancedSystems.generateUndergroundNewspaper(state.day);
    }
    const ug = state.undergroundNewsToday;
    if (!ug) return;
    if (els.ugEdition) els.ugEdition.textContent = `EDIÇÃO CLANDESTINA #${ug.edition}`;
    if (els.ugDate) els.ugDate.textContent = `DIA ${ug.day}`;
    if (els.ugTitle) els.ugTitle.textContent = ug.outletName;
    if (els.ugMotto) els.ugMotto.textContent = ug.outletMotto;
    if (els.ugHeadline) els.ugHeadline.textContent = ug.headline;
    if (els.ugSubhead) els.ugSubhead.textContent = ug.subhead;
    if (els.ugForeign) els.ugForeign.textContent = ug.foreignLeak;
    if (els.ugTip) els.ugTip.textContent = ug.streetTip;
    if (els.ugLeakBox) {
      els.ugLeakBox.innerHTML = ug.decoded
        ? `<strong>🔓 VAZAMENTO DECIFRADO:</strong> ${ug.leakReward.text}`
        : `🔐 <strong>MENSAGEM NAS ENTRELINHAS:</strong> Há um vazamento oculto nesta edição clandestina. Clique em <strong>🔎 DECIFRAR VAZAMENTO</strong>!`;
    }
    if (els.btnUgDecode) els.btnUgDecode.disabled = Boolean(ug.decoded);
    showScreen(els.screenUndergroundNews);
  }

  function openMuseumModal() {
    museumReturnScreen = document.querySelector('.modal-screen.active');
    showScreen(els.screenMuseum);
    const crims = state.museumCriminals || [];
    const items = state.museumContraband || [];
    const ends = state.unlockedEndings || [];
    const total = crims.length + items.length + ends.length;
    const bonusPct = Math.floor(total / 5) * 5;
    if (els.museumBonusBanner) {
      const pTitle = window.AdvancedSystems ? window.AdvancedSystems.computePlayerTitle(state) : '📋 OFICIAL';
      els.museumBonusBanner.innerHTML = `🏅 <strong>${pTitle}</strong> · 🏆 <strong>${total} relíquias</strong> (+${bonusPct}% prêmios) · ⚡ Recorde Plantão: <strong>${state.bestArcadeStreak || 0}</strong>`;
    }
    if (els.museumContent) {
      const hist = (state.careerHistory || []).slice(-10);
      const maxM = Math.max(100, ...hist.map(h => Math.max(10, h.money)));
      const chartHtml = hist.length
        ? `<div style="display:flex;align-items:flex-end;gap:4px;height:68px;padding:6px;background:#0e140e;border:1px solid #3c5c3c;">` +
          hist.map(h => {
            const pct = Math.max(8, Math.round((Math.max(0, h.money) / maxM) * 100));
            return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;" title="Dia ${h.day}: R$${h.money} (${h.correct} acertos)">
              <div style="width:100%;height:${pct * 0.45}px;background:#78e08f;"></div>
              <span style="font-size:10px;color:#9cc9a8;">D${h.day}</span>
            </div>`;
          }).join('') + `</div>`
        : 'Conclua alguns dias para gerar o gráfico da carreira.';
      els.museumContent.innerHTML = `
        <div class="story-arc-row">
          <strong style="color:#82f0a9;">📊 EVOLUÇÃO DA CARREIRA (ÚLTIMOS ${hist.length} DIAS):</strong>
          ${chartHtml}
        </div>
        <div class="story-arc-row">
          <strong style="color:#ff8c7a;">🔫 MURAL DA VERGONHA (${crims.length} Criminosos Neutralizados):</strong><br/>
          ${crims.length ? crims.slice(0, 10).map(c => `• Dia ${c.day}: <strong>${c.name}</strong> — ${c.method} (${c.crime || 'Perigoso'})`).join('<br/>') : 'Nenhum criminoso abatido/preso ainda.'}
        </div>
        <div class="story-arc-row">
          <strong style="color:#ffd86b;">📦 MUSEU DE CONTRABANDOS (${items.length} Itens Confiscados):</strong><br/>
          ${items.length ? items.slice(0, 15).map(i => `${i.icon || '📦'} ${i.name}`).join(' · ') : 'Nenhum contrabando catalogado ainda.'}
        </div>
        <div class="story-arc-row">
          <strong style="color:#ffd86b;">🏛️ MEMORIAL NACIONAL — BIOGRAFIA OFICIAL vs. CLANDESTINA:</strong><br/>
          • <strong>Oficial:</strong> Dia ${state.day} · Geração #${state.generation || 1} · Bunker Nv.${state.bunkerLevel || 0} · Votos Presidenciais: ${state.presidentialVotes || 0}/100<br/>
          • <strong>Clandestina:</strong> Propinas: ${state.totalBribesAccepted || 0} · Segredos Vendidos: ${state.soldStateSecrets || 0} · Plano de Fuga: ${state.escapePlanStage || 0}/4 · Criogenias: ${state.cryoRejuvenations || 0}
        </div>
        <div class="story-arc-row">
          <strong style="color:#ffd86b;">📖 DIÁRIO SECRETO DO OFICIAL (${(state.diaryLog || []).length} registros):</strong><br/>
          ${(state.diaryLog && state.diaryLog.length) ? state.diaryLog.slice(0, 10).map(l => `• ${l}`).join('<br/>') : 'Sua história no guichê ainda está começando...'}
        </div>
        <div class="story-arc-row">
          <strong style="color:#82f0a9;">🎬 FINAIS DESBLOQUEADOS (${ends.length}):</strong><br/>
          ${ends.length ? ends.join(' · ') : 'Nenhum final atingido ainda.'}
        </div>
      `;
    }
  }

  function triggerIncomingBoothCall() {
    if (state.dayEnded || state.duelActive || !els.incomingCallBanner || !window.GameData.generateIncomingBoothCall) return;
    const call = window.GameData.generateIncomingBoothCall(state.dayConfig);
    state.pendingBoothCall = call;
    window.RetroAudio.playPhoneRing ? window.RetroAudio.playPhoneRing() : window.RetroAudio.playSiren();
    els.incomingCallBanner.classList.remove('hidden');
    if (els.incomingCallText) els.incomingCallText.innerHTML = `<strong>${call.caller}:</strong> <em>(Trimmm! Trimmm!)</em>`;
    if (els.btnCallAnswer) els.btnCallAnswer.textContent = '📞 ATENDER';
    if (els.btnCallIgnore) els.btnCallIgnore.textContent = '📵 IGNORAR';
  }

  function triggerMidShiftDecree() {
    const pool = window.GameData.MID_SHIFT_DECREES || [];
    if (!pool.length) return;
    const dec = pool[Math.floor(Math.random() * pool.length)];
    state.midShiftDecree = dec;
    window.RetroAudio.playSiren();
    if (els.radioAlertBanner) {
      els.radioAlertBanner.textContent = `${dec.title} ${dec.desc}`;
      els.radioAlertBanner.classList.remove('hidden');
    }
    printCitation(`${dec.title} — ${dec.desc}`, 0);
    setStatus(`<strong>${dec.title}</strong> ${dec.desc}`, 'match-found');
  }

  function triggerLiveRadioAlert() {
    window.RetroAudio.playSiren();
    const upcoming = state.queue.find(c => c.isValid);
    if (upcoming) {
      upcoming.isValid = false;
      upcoming.issueType = 'wanted_person';
      upcoming.issueReason = 'Procurado urgente anunciado no Boletim das 12:00';
      upcoming.guardJustified = true;
      state.liveRadioWanted = upcoming.rg.name;
      if (els.radioAlertBanner) {
        els.radioAlertBanner.textContent = `📻 BOLETIM URGENTE (12:00): NOVO PROCURADO NA FILA — "${upcoming.rg.name.toUpperCase()}"! INDEFERIR OU CHAMAR GUARDA!`;
        els.radioAlertBanner.classList.remove('hidden');
        setTimeout(() => els.radioAlertBanner.classList.add('hidden'), 11000);
      }
      renderManualContent();
      setStatus(`<strong>📻 RÁDIO URGENTE (12:00):</strong> "${upcoming.rg.name}" entrou na lista de RESTRITOS!`, 'match-found');
    }
  }

  function stopBombTimer() {
    if (state.bombTimer) {
      clearInterval(state.bombTimer);
      state.bombTimer = null;
    }
  }

  function startBombTimer(bombEl) {
    stopBombTimer();
    state.bombRemainingMs = 7000;
    window.RetroAudio.playDuelAlert();
    state.bombTimer = setInterval(() => {
      state.bombRemainingMs -= 100;
      const txt = document.getElementById('bomb-timer-text');
      if (txt) txt.textContent = `${Math.max(0, state.bombRemainingMs / 1000).toFixed(1)}s`;
      if (state.bombRemainingMs <= 0) {
        stopBombTimer();
        if (bombEl && bombEl.parentNode) bombEl.remove();
        window.RetroAudio.playGunshot();
        window.RetroAudio.playGlassSmash();
        flashMuzzle();
        state.damageToday += 40;
        els.glassCrackOverlay.classList.remove('hidden');
        addBoothScar('scorch');
        addBoothScar('scorch');
        printCitation('EXPLOSÃO NO BALCÃO! Você não desarmou o pacote suspeito a tempo! (-25% Saúde | Conserto: -R$ 40)', 40);
        setStatus('<strong>💥 BOOM!</strong> O pacote explodiu na mesa (-25% Saúde | -R$ 40)!', 'match-found');
        changeHealth(-25);
      }
    }, 100);
  }

  // --- TERMÔMETRO INFRAVERMELHO (DIA 12+ OU LOJA) ---
  function useThermometer() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('thermometer')) return;
    if (tryRecalibrateGadget('thermometer')) return;
    if (!consumePower(15)) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playScale();
    const temp = citizen.temperature || 36.5;
    if (temp > 38.5) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🌡️ FEBRE ALTA (${temp}°C)!</strong> Risco de contaminação! <strong>INDEFERIR</strong> por quarentena!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🌡️ TERMÔMETRO:</strong> ${temp}°C — temperatura normal, sem risco de peste.`, 'no-match');
    }
  }

  // --- TESTE CÍVICO ANTI-ESPIÃO (DIA 22+ / SEMANA 5) ---
  async function runCivicTest() {
    const citizen = state.currentCitizen;
    if (!citizen || state.day < 22 || !state.dayConfig.civicQuestion) return;
    const cq = state.dayConfig.civicQuestion;
    window.RetroAudio.playClick();
    els.btnGadgetCivic.disabled = true;

    showDialogue('OFICIAL (TESTE CÍVICO)', cq.question, 140);
    const reply = await window.AIEngine.generateCivicAnswer(citizen, cq);
    if (state.currentCitizen !== citizen || state.dayEnded) return;

    const isSpy = citizen.issueType === 'spy_infiltrator';
    showDialogue(isSpy ? 'CIDADÃO (SUSPEITO!)' : 'CIDADÃO', reply, citizen.voicePitch, { menacing: isSpy });
    els.btnGadgetCivic.disabled = false;

    if (isSpy) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🕵️ ESPIÃO INFILTRADO!</strong> Errou a pergunta cívica (Correto: ${cq.correctHint})! Pode chamar a <strong>🚨 GUARDA</strong> ou INDEFERIR!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🕵️ TESTE CÍVICO OK:</strong> Respondeu corretamente (${cq.correctHint}).`, 'no-match');
    }
  }

  // --- COBRAR DOCUMENTO FALTANDO (DAR NO BOLSO!) ---
  function askMissingDoc() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playClick();
    els.btnAskDoc.classList.add('hidden');

    if (citizen.forgotTaxInPocket && citizen.pocketTaxDoc) {
      citizen.tax = citizen.pocketTaxDoc;
      citizen.forgotTaxInPocket = false;
      citizen.isValid = true;
      citizen.issueType = null;
      citizen.issueReason = null;

      window.RetroAudio.playPaperDrop();
      showDialogue('CIDADÃO (ALIVIADO)', 'OPA! Tava no outro bolso do casaco! Que susto, oficial — aqui está a Guia PAGA!', citizen.voicePitch);
      setStatus('<strong>DOCUMENTO ENTREGUE!</strong> O cidadão achou a Guia de Taxa (DAR) paga no bolso! Confira e carimbe.', 'no-match');

      // Adiciona a DAR na mesa dinamicamente
      const taxEl = document.createElement('div');
      taxEl.className = 'doc-card doc-tax';
      taxEl.dataset.docType = 'tax';
      taxEl.style.left = '240px';
      taxEl.style.top = '320px';
      taxEl.style.zIndex = ++state.zCounter;
      const bankHtml = week >= 13 && citizen.tax.bank
        ? `<div class="doc-field inspectable" data-inspect-type="tax_bank" data-inspect-label="Banco Emissor da DAR">
             <span class="doc-field-label">Banco Emissor</span>
             <span class="doc-field-value" style="font-size:15px;">${citizen.tax.bank}</span>
           </div>`
        : '';

      taxEl.innerHTML = `
        <div class="doc-header">
          <span>GUIA DE TAXA (DAR)</span>
          <span>${citizen.tax.code}</span>
        </div>
        <div class="tax-body">
          <div class="doc-field inspectable" data-inspect-type="tax_name" data-inspect-label="Nome na Guia de Taxa">
            <span class="doc-field-label">Contribuinte</span>
            <span class="doc-field-value">${citizen.tax.name}</span>
          </div>
          ${bankHtml}
          <div class="doc-field inspectable" data-inspect-type="tax_amount" data-inspect-label="Valor Pago na DAR">
            <span class="doc-field-label">Valor Recolhido</span>
            <span class="doc-field-value">${citizen.tax.amount}</span>
          </div>
          <div class="doc-field">
            <span class="doc-field-label">Situação Bancária</span>
            <span class="tax-status paid inspectable" data-inspect-type="tax_status" data-inspect-label="Status da Guia de Taxa">PAGO ✓</span>
          </div>
        </div>
      `;
      els.deskDocuments.appendChild(taxEl);
      makeDraggable(taxEl);
      bindInspectables(taxEl);
    } else {
      citizen.faceAppearance.expression = 'nervous';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      showDialogue('CIDADÃO (SEM GRAÇA)', citizen.excuse, citizen.voicePitch + 20);
      setStatus('O cidadão NÃO tem a Guia de Taxa obrigatória! Pode <strong>INDEFERIR</strong>.', 'match-found');
    }
  }

  // --- GAVETA DO REVÓLVER & DUELO ARMADO EM TEMPO REAL ---
  function toggleGunDrawer() {
    if (!hasUpgrade('gun_drawer')) return;
    window.RetroAudio.playDrawer();
    els.gunDrawer.classList.toggle('open');
    els.btnToggleDrawer.classList.remove('alert');
  }

  function setGunArmed(armed) {
    if (armed && !hasUpgrade('gun_drawer')) return;
    state.gunArmed = Boolean(armed);
    document.body.classList.toggle('gun-armed', state.gunArmed);
    if (state.gunArmed) setInspectMode(false);
    updateGadgetButtons();
  }

  function startDuel(isTerrorist = false) {
    const citizen = state.currentCitizen;
    if (!citizen || state.duelActive || state.dayEnded) return;

    state.duelActive = true;
    const dogBonusMs = (state.guardDogLevel || 0) > 0 ? (state.guardDogLevel >= 2 ? 1800 : 1200) : 0;
    const boozeBonusMs = state.boozeActiveToday ? 1800 : 0;
    const heirDuelBonusMs = (state.heirTrait && state.heirTrait.id === 'steady_hand') ? 1500 : 0;
    const extraDuelMs = (state.combatTrained ? 1500 : 0) + (Array.isArray(state.dynastyRelics) && state.dynastyRelics.includes('silver_revolver') ? 1000 : 0);
    const totalMs = (isTerrorist ? 6000 : 5200) + (hasUpgrade('tactical_shotgun') ? 1800 : 0) + (hasSkill('gun_master') ? 1200 : 0) + dogBonusMs + boozeBonusMs + heirDuelBonusMs + extraDuelMs + (state.peddlerDuelBonusMs || 0);
    state.duelRemainingMs = totalMs;
    if (mobileMode) setMobileTab('booth');
    stopDistractionTimer();
    closeAllGadgetPanels();

    window.RetroAudio.playDuelAlert();
    window.RetroAudio.setCombatMusic(true);

    citizen.faceAppearance.expression = 'menacing';
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    els.duelOverlay.classList.remove('hidden');
    els.duelTimerBar.style.width = '100%';
    els.btnToggleDrawer.classList.add('alert');
    updateGadgetButtons();

    if (isTerrorist) {
      showDialogue('💣 TERRORISTA DOS BANDIDOS!', 'VOCÊ TRAIU O SUBMUNDO PELO GOVERNO! VOU EXPLODIR ESSA CABINE AGORA!', 90, { menacing: true });
      setStatus('<strong>💣 ATENTADO TERRORISTA!</strong> Ative a <strong>☠️ CÂMARA DE GÁS</strong> ou saque a <strong>🔫 ARMA [G]</strong> e ATIRE AGORA!', 'match-found');
    } else {
      showDialogue('CRIMINOSO ARMADO!', 'NÃO SE MEXE, BUROCRATA! VOU ESTOURAR ESSE GUICHÊ!', 95, { menacing: true });
      setStatus('<strong>🔫 DUELO!</strong> Aperte <strong>[G]</strong>, saque a <strong>ARMA</strong> (ou use <strong>☠️ GÁS</strong>) e neutralize o alvo!', 'match-found');
    }

    if (state.duelTimer) clearInterval(state.duelTimer);
    state.duelTimer = setInterval(() => {
      state.duelRemainingMs -= 80;
      const pct = Math.max(0, (state.duelRemainingMs / totalMs) * 100);
      els.duelTimerBar.style.width = `${pct}%`;

      if (state.duelRemainingMs <= 0) {
        stopDuel();
        if (isTerrorist) {
          addBoothScar('scorch');
          addBoothScar('scorch');
        }
        handleEnemyShootsPlayer();
      }
    }, 80);
  }

  function stopDuel() {
    state.duelActive = false;
    if (state.duelTimer) {
      clearInterval(state.duelTimer);
      state.duelTimer = null;
    }
    els.duelOverlay.classList.add('hidden');
    els.btnToggleDrawer.classList.remove('alert');
    window.RetroAudio.setCombatMusic(false);
  }

  function handleEnemyShootsPlayer() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playGunshot();
    window.RetroAudio.playGlassSmash();
    flashMuzzle();

    const armored = hasUpgrade('armored_glass');
    const guardStaffAwake = Array.isArray(state.hiredStaff) && state.hiredStaff.includes('guard') && Math.random() < 0.75;
    const rawHpLoss = armored ? 15 : 35;
    const hpLoss = guardStaffAwake ? Math.round(rawHpLoss * 0.5) : rawHpLoss;
    const rawBill = armored ? 20 : 45;
    const insCovers = state.hasHealthInsurance && Math.random() < 0.85;
    const bill = insCovers ? Math.round(rawBill * 0.4) : rawBill;
    state.injuredBlur = true;
    document.body.classList.add('injured-blur');
    if (!armored) els.glassCrackOverlay.classList.remove('hidden');
    addBoothScar('bullet');
    addBoothScar('bullet');
    addBoothScar('blood');

    state.damageToday += bill;
    state.processedCount++;
    printCitation(`TIROTEIO NO GUICHÊ! O criminoso atirou antes de você reagir! (-${hpLoss}% Saúde, Hospital: -R$ ${bill})`, bill);
    setStatus(`<strong>VOCÊ LEVOU UM TIRO!</strong> (-${hpLoss}% Saúde | Hospital -R$ ${bill})`, 'match-found');

    clearDesk();
    setGunArmed(false);
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    changeHealth(-hpLoss);

    if (state.health > 0) {
      setTimeout(() => {
        els.citizenStage.classList.add('leaving');
        setTimeout(() => {
          clearCanvas(els.citizenCanvas);
          hideDialogue();
          if (state.dayEndingPending || state.queue.length === 0) finishDay();
          else els.btnCallNext.disabled = false;
        }, 380);
      }, 900);
    }
  }

  function flashMuzzle() {
    els.muzzleFlash.classList.remove('hidden');
    setTimeout(() => els.muzzleFlash.classList.add('hidden'), 110);
  }

  function fireGunAtBooth() {
    if (!state.gunArmed || !state.currentCitizen || state.dayEnded) return;
    const citizen = state.currentCitizen;

    if (state.ammo <= 0) {
      window.RetroAudio.playEmptyClick();
      setStatus('<strong>*CLIQUE SECO* SEM BALAS!</strong> Compre munição na Loja!', 'match-found');
      return;
    }

    state.ammo--;
    window.RetroAudio.playGunshot();
    flashMuzzle();
    setGunArmed(false);
    els.gunDrawer.classList.remove('open');

    const isJustifiedShot = state.duelActive || citizen.willShoot || citizen.isExtortionist || (citizen.xrayFinding && citizen.xrayFinding.illegal);
    stopDuel();
    stopDistractionTimer();

    if (!isJustifiedShot) {
      // Atirou em cidadão inocente/desarmado -> PRISÃO IMEDIATA!
      triggerEnding('arrested');
      return;
    }

    // Criminoso neutralizado em legítima defesa!
    const killBonus = Math.round(((hasUpgrade('tactical_shotgun') ? 50 : 35) + (getCurrentFrontier().killBonus || 0)) * getMuseumBonusMult());
    state.processedCount++;
    state.correctCount++;
    state.bonusToday += killBonus;
    state.killsToday++;
    state.totalKills++;
    recordMuseumEntry('criminal', { name: citizen.rg.name, method: '🔫 Abatido', crime: citizen.issueReason || 'Armado' });
    state.cityChaos = Math.max(0, (state.cityChaos || 15) - 4);
    if (Math.random() < 0.4) state.criminalVaultKeys = (state.criminalVaultKeys || 0) + 1;
    if (state.dayConfig && state.dayConfig.advCfg && state.dayConfig.advCfg.privatizedCosts) state.money -= 8;
    if (state.nationalDecree === 'martial_bonus') state.bonusToday += Math.round(killBonus * 0.3);
    contributeGlobalGoal(1);
    progressWeeklyContract('arrests', 1);
    progressWeeklyContract('correct', 1);
    changeSanity(-4);
    changeFactionRep(5, -12);
    awardTrinket('bullet');
    addBoothScar('bullet', 38 + Math.floor(Math.random() * 26), 34 + Math.floor(Math.random() * 28));
    addBoothScar('blood', 35 + Math.floor(Math.random() * 32), 40 + Math.floor(Math.random() * 30));

    showDialogue('OFICIAL (GUICHÊ 04)', `Ameaça neutralizada em legítima defesa! Alguém chama a limpeza... (+R$ ${killBonus})`, 120);
    setStatus(`<strong>🔫 ALVO NEUTRALIZADO!</strong> Prêmio de legítima defesa: <strong>+R$ ${killBonus}</strong> (+5% GOV / -12% BAND)!`, 'no-match');

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    els.btnAskDoc.classList.add('hidden');
    els.btnReturnDocs.disabled = true;
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) finishDay();
        else els.btnCallNext.disabled = false;
      }, 380);
    }, 950);
  }

  // --- CÂMARA DE GÁS EMBUTIDA NA CABINE (REQUER 🏛️ GOVERNO ≥ 65%) ---
  function activateGasChamber() {
    const citizen = state.currentCitizen;
    if (!citizen || !hasUpgrade('gas_chamber') || state.dayEnded) return;
    if (state.gasCharges <= 0) {
      window.RetroAudio.playEmptyClick();
      setStatus('<strong>☠️ SEM CILINDROS DE GÁS!</strong> Compre refil na Loja no fim do dia!', 'match-found');
      return;
    }

    state.gasCharges--;
    window.RetroAudio.playSiren();
    const isJustifiedGas = state.duelActive || citizen.isRebel || citizen.isExtortionist || citizen.guardJustified || (citizen.xrayFinding && citizen.xrayFinding.illegal);
    stopDuel();
    stopDistractionTimer();
    stopPatienceTimer();
    stopBombTimer();
    setGunArmed(false);
    closeAllGadgetPanels();

    if (els.gasChamberOverlay) {
      els.gasChamberOverlay.classList.remove('hidden');
      setTimeout(() => els.gasChamberOverlay.classList.add('hidden'), 1450);
    }

    if (!isJustifiedGas) {
      setTimeout(() => triggerEnding('arrested'), 700);
      return;
    }

    const gasBonus = 45 + (getCurrentFrontier().killBonus || 0);
    state.processedCount++;
    state.correctCount++;
    state.bonusToday += gasBonus;
    state.killsToday++;
    state.totalKills++;
    contributeGlobalGoal(1);
    progressWeeklyContract('arrests', 1);
    progressWeeklyContract('correct', 1);
    changeSanity(-3);
    changeFactionRep(7, -14);
    unlockAchievement('gas_vip');

    showDialogue('SISTEMA DA CABINE', `*SSSSSHHHHH!* Gás estatal liberado! Rebelde/criminoso neutralizado sem riscar o vidro (+R$ ${gasBonus})!`, 110);
    setStatus(`<strong>☠️ CÂMARA DE GÁS EFETIVA!</strong> Ameaça neutralizada: <strong>+R$ ${gasBonus}</strong> (+7% GOV / -14% BAND)!`, 'no-match');

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    els.btnAskDoc.classList.add('hidden');
    els.btnReturnDocs.disabled = true;
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) finishDay();
        else els.btnCallNext.disabled = false;
      }, 380);
    }, 1250);
  }

  // --- CHAMAR A GUARDA ---
  function callGuard() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;

    window.RetroAudio.playSiren();
    stopDistractionTimer();
    stopPatienceTimer();
    closeAllGadgetPanels();
    setInspectMode(false);
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');

    state.processedCount++;

    if (citizen.guardJustified) {
      state.correctCount++;
      const mutArrestBonus = (Array.isArray(state.ngMutators) && state.ngMutators.includes('armed_queue')) ? 30 : 0;
      const coopArrestMult = state.activeCoopReform === 'double_arrest' ? 2 : 1;
      state.bonusToday += Math.round((20 + mutArrestBonus) * coopArrestMult * getMuseumBonusMult());
      if (citizen.snitchDeal) {
        state.snitchNextHint = citizen.snitchDeal.secretHint;
        state.bonusToday += 10;
      }
      recordMuseumEntry('criminal', { name: citizen.rg.name, method: '🚨 Preso', crime: citizen.issueReason || 'Contrabando' });
      state.cityChaos = Math.max(0, (state.cityChaos || 15) - 3);
      if (Math.random() < 0.4) state.criminalVaultKeys = (state.criminalVaultKeys || 0) + 1;
      if (state.nationalDecree === 'martial_bonus') state.bonusToday += 6;
      changeFactionRep(5, -8);
      contributeGlobalGoal(1);
      progressWeeklyContract('arrests', 1);
      progressWeeklyContract('correct', 1);
      citizen.faceAppearance.expression = 'nervous';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
      showDialogue('GUARDA DO CARTÓRIO', 'Mãos ao alto! Mais um cliente VIP pro porão do Ministério. Bom trabalho, oficial! (+R$ 20)', 110);
      setStatus('<strong>🚨 PRISÃO EFETUADA!</strong> Prêmio de captura <strong>+R$ 20</strong> garantido!', 'no-match');
    } else {
      state.citationsToday++;
      state.finesToday += 15;
      if (citizen.hasPetOrChild) {
        changeSanity(-14);
        printCitation(`ALARME FALSO COM ${citizen.hasPetOrChild.label.toUpperCase()}! Trauma dobrado (-14% Sanidade)!`, 15);
      } else {
        printCitation('ALARME FALSO DA GUARDA: cidadão não portava arma, contrabando nem ameaça violenta.', 15);
      }
      showDialogue('CIDADÃO', 'SOCORRO! EU SÓ QUERIA RENOVAR MEU CADASTRO!', citizen.voicePitch + 40);
      setStatus('<strong>ALARME FALSO!</strong> Multa de <strong>-R$ 15</strong> por acionar a guarda sem justa causa!', 'match-found');
    }

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) {
          finishDay();
        } else {
          els.btnCallNext.disabled = false;
        }
      }, 380);
    }, 1050);
  }

  // --- DRAG AND DROP DE DOCUMENTOS ---
  function makeDraggable(el) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    function onPointerDown(e) {
      if (e.target.closest('button')) return;
      if (state.inspectMode && e.target.closest('.inspectable')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      dragging = true;
      el.classList.add('dragging');
      el.style.zIndex = ++state.zCounter;
      window.RetroAudio.playPaperPick();

      const rect = el.getBoundingClientRect();
      const deskRect = els.deskPanel.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left - deskRect.left;
      origTop = rect.top - deskRect.top;

      el.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const deskRect = els.deskPanel.getBoundingClientRect();

      const maxLeft = Math.max(0, deskRect.width - el.offsetWidth + 40);
      const maxTop = Math.max(0, deskRect.height - el.offsetHeight + 40);
      const minTop = mobileMode ? 0 : 106;
      const nextLeft = Math.max(-20, Math.min(origLeft + dx, maxLeft));
      const nextTop = Math.max(minTop, Math.min(origTop + dy, maxTop));

      el.style.left = `${nextLeft}px`;
      el.style.top = `${nextTop}px`;

      if (el.dataset.docType === 'form' && state.currentCitizen && state.currentCitizen.form.stamp) {
        els.dropzoneReturn.classList.toggle('active-drop', nextLeft < 95);
      }
    }

    function onPointerUp(e) {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      els.dropzoneReturn.classList.remove('active-drop');
      window.RetroAudio.playPaperDrop();
      try { el.releasePointerCapture(e.pointerId); } catch (_) {}

      if (el.dataset.docType === 'form' && state.currentCitizen && state.currentCitizen.form.stamp) {
        const leftPos = parseFloat(el.style.left) || 0;
        if (leftPos < 95) returnDocuments();
      }
    }

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
  }

  // --- MODO CONFERÊNCIA (LUPA) ---
  function setInspectMode(active) {
    state.inspectMode = active;
    document.body.classList.toggle('inspect-mode', active);
    els.btnInspect.classList.toggle('active', active);

    if (!active) {
      clearInspectSelection();
      clearInspectLine();
    } else {
      window.RetroAudio.playClick();
      setStatus('<strong>MODO CONFERÊNCIA:</strong> Clique em dois campos para comparar (ex: Validade + HOJE, Peso + Balança).');
    }
  }

  function clearInspectSelection() {
    if (state.inspectFirst) {
      state.inspectFirst.classList.remove('selected-inspect');
      state.inspectFirst = null;
    }
    document.querySelectorAll('.selected-inspect').forEach(el => el.classList.remove('selected-inspect'));
  }

  function clearInspectLine() {
    els.inspectLine.classList.add('hidden');
  }

  function drawInspectLineBetween(elA, elB) {
    const deskRect = els.deskPanel.getBoundingClientRect();
    const rA = elA.getBoundingClientRect();
    const rB = elB.getBoundingClientRect();

    const ax = (rA.left + rA.width / 2) - deskRect.left;
    const ay = (rA.top + rA.height / 2) - deskRect.top;
    const bx = (rB.left + rB.width / 2) - deskRect.left;
    const by = (rB.top + rB.height / 2) - deskRect.top;

    els.inspectLine.setAttribute('x1', Math.max(0, ax));
    els.inspectLine.setAttribute('y1', ay);
    els.inspectLine.setAttribute('x2', Math.max(0, bx));
    els.inspectLine.setAttribute('y2', by);
    els.inspectLine.classList.remove('hidden');
  }

  function bindInspectables(root) {
    root.querySelectorAll('.inspectable').forEach(el => {
      if (el.dataset.inspectBound) return;
      el.dataset.inspectBound = '1';
      el.addEventListener('click', (e) => {
        if (!state.inspectMode || !state.currentCitizen) return;
        e.stopPropagation();
        handleInspectClick(el);
      });
    });
  }

  function handleInspectClick(el) {
    window.RetroAudio.playClick();
    if (!state.inspectFirst) {
      clearInspectSelection();
      clearInspectLine();
      state.inspectFirst = el;
      el.classList.add('selected-inspect');
      setStatus(`Selecionado: <strong>${el.dataset.inspectLabel || 'Campo'}</strong>. Clique no segundo campo.`);
      return;
    }

    if (state.inspectFirst === el) {
      clearInspectSelection();
      setStatus('Seleção limpa. Clique em dois campos para comparar.');
      return;
    }

    const elA = state.inspectFirst;
    const elB = el;
    elB.classList.add('selected-inspect');

    const result = evaluateDiscrepancyPair(elA.dataset.inspectType, elB.dataset.inspectType, state.currentCitizen);

    if (result.discrepancy) {
      window.RetroAudio.playDiscrepancy();
      drawInspectLineBetween(elA, elB);
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>DIVERGÊNCIA DETECTADA:</strong> ${result.message}`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      clearInspectLine();
      setStatus(`<strong>CONFERIDO:</strong> ${result.message}`, 'no-match');
    }

    state.inspectFirst = null;
    setTimeout(() => {
      if (!state.inspectFirst) {
        elA.classList.remove('selected-inspect');
        elB.classList.remove('selected-inspect');
      }
    }, 900);
  }

  function pairIs(a, b, x, y) {
    return (a === x && b === y) || (a === y && b === x);
  }

  function removeCitizenDisguise() {
    const citizen = state.currentCitizen;
    if (!citizen || !citizen.hasDisguise || citizen.disguiseRemoved) return;
    citizen.disguiseRemoved = true;
    citizen.faceAppearance = { ...citizen.realFaceAppearance };
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    window.RetroAudio.playPaperPick();
    setStatus('<strong>🎩 DISFARCE REMOVIDO!</strong> Óculos/chapéu retirados — agora confira o rosto real com a Foto, Sexo e Procurados!', 'no-match');
    updateGadgetButtons();
  }

  function runAccentAnalyzer() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    if (!consumePower(15)) return;
    checkCircuitBreaker('accent');
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    if (citizen.issueType === 'accent_spy') {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🔊 ANALISADOR DE SOTAQUE:</strong> ${citizen.accentOrigin}! Espião infiltrado!`, 'match-found');
    } else {
      setStatus(`<strong>🔊 ANALISADOR DE SOTAQUE:</strong> ${citizen.accentOrigin} — voz compatível.`, 'no-match');
    }
  }

  function useChemReagent() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded || state.chemReagentLeft <= 0) return;
    state.chemReagentLeft--;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    if (citizen.paperChemFake) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus('<strong>🧪 REAGENTE QUÍMICO:</strong> O papel do RG ficou <strong>ROXO ESCURO</strong> — PAPEL FALSIFICADO!', 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus('<strong>🧪 REAGENTE QUÍMICO:</strong> O papel do RG ficou <strong>AMARELO</strong> — papel moeda oficial autêntico!', 'no-match');
    }
    updateGadgetButtons();
  }

  function useMicroprintLoupe() {
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    state.toolsUsedOnCitizen++;
    window.RetroAudio.playClick();
    if (citizen.microprintCode !== citizen.rg.regNumber) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>🔍 LUPA DE MICROIMPRESSÃO:</strong> Micro-código "${citizen.microprintCode}" DIVERGE do RG "${citizen.rg.regNumber}"!`, 'match-found');
    } else {
      window.RetroAudio.playMatchOk();
      setStatus(`<strong>🔍 LUPA DE MICROIMPRESSÃO:</strong> Micro-código "${citizen.microprintCode}" confere 100% com o RG!`, 'no-match');
    }
  }

  function showShiftHistory() {
    const cur = state.currentCitizen;
    const list = state.shiftRgHistory || [];
    if (!list.length) {
      setStatus('<strong>📋 HISTÓRICO DO TURNO:</strong> Nenhum RG registrado anteriormente hoje ainda.');
      return;
    }
    const isClone = cur && list.some(r => r.reg === cur.rg.regNumber);
    const recent = list.slice(-5).map(r => `${r.reg} (${r.name})`).join(' · ');
    if (isClone) {
      window.RetroAudio.playDiscrepancy();
      state.detectedDiscrepancy = true;
      els.btnInterrogate.classList.remove('hidden');
      setStatus(`<strong>📋 ALERTA DE RG CLONADO!</strong> "${cur.rg.regNumber}" JÁ PASSOU HOJE! Recentes: ${recent}`, 'match-found');
    } else {
      window.RetroAudio.playClick();
      setStatus(`<strong>📋 HISTÓRICO DO TURNO (${list.length}):</strong> ${recent} — RG atual é inédito hoje.`, 'no-match');
    }
  }

  function evaluateDiscrepancyPair(a, b, citizen) {
    const issue = citizen.issueType;

    // 🗂️ Pós-Game (Sem. 15+): Dossiê Individual com Histórico
    if (citizen.individualDossier && (a === 'dossier_history' || b === 'dossier_history')) {
      const dos = citizen.individualDossier;
      return dos.hasAnomaly
        ? { discrepancy: true, message: `🗂️ ANOMALIA NO DOSSIÊ! ${dos.anomalyText}` }
        : { discrepancy: false, message: `🗂️ Histórico do Dossiê (${dos.code}) 100% limpo e coerente.` };
    }

    // 🪪 40 Tipos de Crachás Governamentais (Número, Data e Registro — Sem. 5+)
    if (citizen.govBadge) {
      const b = citizen.govBadge;
      if (pairIs(a, b, 'badge_num', 'badge_dept') || pairIs(a, b, 'badge_num', 'manual_week_rules')) {
        return b.badNum
          ? { discrepancy: true, message: `🪪 CRACHÁ FALSO! Nº "${b.number}" não usa o prefixo oficial "${b.expectedPrefix}-" de ${b.dept}!` }
          : { discrepancy: false, message: `🪪 Prefixo do Crachá (${b.number}) confere com ${b.dept}.` };
      }
      if (pairIs(a, b, 'badge_date', 'today_date')) {
        return b.badDate
          ? { discrepancy: true, message: `🪪 CRACHÁ VENCIDO! Validade (${b.expiry}) já expirou!` }
          : { discrepancy: false, message: `🪪 Validade do Crachá (${b.expiry}) em dia.` };
      }
      if (pairIs(a, b, 'badge_reg', 'rg_regnum') || pairIs(a, b, 'badge_reg', 'badge_dept')) {
        return b.badReg
          ? { discrepancy: true, message: `🪪 REGISTRO FUNCIONAL CLONADO! "${b.regNumber}" não bate com o RG (${citizen.rg.regNumber})!` }
          : { discrepancy: false, message: `🪪 Registro Funcional (${b.regNumber}) compatível.` };
      }
    }

    // 📋 30 Novos Cruzamentos Documentais Progressivos (Semanas 12–41+)
    if (citizen.extraCrossDoc) {
      const ec = citizen.extraCrossDoc;
      if (pairIs(a, b, ec.tA, ec.tB)) {
        return ec.isBad
          ? { discrepancy: true, message: `🚨 FRAUDE DE AUDITORIA: ${ec.reason}` }
          : { discrepancy: false, message: `✅ Conferência avançada (${ec.labelA} vs ${ec.labelB}) 100% compatível.` };
      }
    }

    if (pairIs(a, b, 'form_profession', 'manual_professions')) {
      if (issue === 'banned_profession') {
        return { discrepancy: true, message: `PROFISSÃO PROIBIDA HOJE! "${citizen.job.role}" foi banida no Jornal de hoje!` };
      }
      if (citizen.job && citizen.job.isVipProfession) {
        return { discrepancy: false, message: `⭐ ENTRADA GARANTIDA! "${citizen.job.role}" está na lista VIP de hoje!` };
      }
      return { discrepancy: false, message: `Profissão "${citizen.job ? citizen.job.role : ''}" permitida hoje.` };
    }
    if (pairIs(a, b, 'rg_name', 'form_name')) {
      return (issue === 'name_mismatch' || issue === 'name_typo')
        ? { discrepancy: true, message: `Nomes divergentes: "${citizen.rg.name}" vs "${citizen.form.name}"!` }
        : { discrepancy: false, message: 'Os nomes no RG e no Formulário são idênticos.' };
    }
    if (pairIs(a, b, 'rg_gender', 'face') || pairIs(a, b, 'form_gender', 'face')) {
      const docG = a === 'form_gender' || b === 'form_gender' ? citizen.form.gender : citizen.rg.gender;
      return (issue === 'gender_mismatch' && docG !== citizen.actualGender)
        ? { discrepancy: true, message: `SEXO DIVERGENTE! Documento indica "${docG}", mas o cidadão no guichê é "${citizen.actualGender}"!` }
        : { discrepancy: false, message: `Sexo (${docG}) compatível com o cidadão no guichê.` };
    }
    if (pairIs(a, b, 'rg_gender', 'form_gender')) {
      return (issue === 'gender_mismatch' && citizen.rg.gender !== citizen.form.gender)
        ? { discrepancy: true, message: `SEXO DIVERGENTE! RG diz "${citizen.rg.gender}" mas Formulário diz "${citizen.form.gender}"!` }
        : { discrepancy: false, message: `Sexo confere entre RG (${citizen.rg.gender}) e Formulário (${citizen.form.gender}).` };
    }
    if (pairIs(a, b, 'rg_trait', 'face')) {
      return issue === 'trait_mismatch'
        ? { discrepancy: true, message: `SINAL PARTICULAR FALSO! RG diz "${citizen.rg.trait}", mas o rosto real tem "${citizen.realTrait}"!` }
        : { discrepancy: false, message: `Sinal Particular (${citizen.rg.trait}) compatível com o rosto.` };
    }
    if (pairIs(a, b, 'rg_dob', 'face')) {
      return issue === 'age_appearance_mismatch'
        ? { discrepancy: true, message: 'IDADE vs APARÊNCIA INCOMPATÍVEL! A idade no RG não condiz com o rosto real!' }
        : { discrepancy: false, message: 'Aparência compatível com a data de nascimento.' };
    }
    if (pairIs(a, b, 'rg_reg', 'rg_dob')) {
      return issue === 'rg_checkdigit_bad'
        ? { discrepancy: true, message: `DÍGITO VERIFICADOR INVÁLIDO! RG "${citizen.rg.regNumber}" não bate com a paridade do nascimento (${citizen.rg.dob})!` }
        : { discrepancy: false, message: 'Dígito verificador do RG confere com o ano de nascimento.' };
    }
    if (pairIs(a, b, 'ticket_city', 'rg_city')) {
      return issue === 'ticket_mismatch'
        ? { discrepancy: true, message: `PASSAGEM DIVERGENTE! Passagem diz "${citizen.ticket.city}", RG diz "${citizen.rg.city}"!` }
        : { discrepancy: false, message: 'Cidade da Passagem confere com o RG.' };
    }
    if (pairIs(a, b, 'visa_code', 'manual_week_rules')) {
      return issue === 'forged_visa_code'
        ? { discrepancy: true, message: `CÓDIGO DE VISTO FALSIFICADO! "${citizen.ticket.visaCode}" não é o código oficial de hoje!` }
        : { discrepancy: false, message: 'Código de visto oficial validado.' };
    }
    if (pairIs(a, b, 'travel_stamps', 'today_date')) {
      return issue === 'impossible_travel_stamps'
        ? { discrepancy: true, message: 'CARIMBOS DE VIAGEM IMPOSSÍVEIS! Saída anterior à data de entrada!' }
        : { discrepancy: false, message: 'Cronologia dos carimbos de viagem está correta.' };
    }
    if (pairIs(a, b, 'face', 'manual_week_rules')) {
      return issue === 'contagion_visual'
        ? { discrepancy: true, message: '🦠 SINTOMAS DE CONTÁGIO DETECTADOS! Rosto pálido/olhos vermelhos — REJEITAR POR QUARENTENA!' }
        : { discrepancy: false, message: 'Nenhum sinal visual de contágio no cidadão.' };
    }
    if (pairIs(a, b, 'rg_reg', 'manual_week_rules')) {
      return issue === 'cloned_rg_shift'
        ? { discrepancy: true, message: `🕵️‍♂️ RG CLONADO! Nº "${citizen.rg.regNumber}" já foi usado por outro cidadão hoje!` }
        : { discrepancy: false, message: 'Nº de RG inédito neste expediente.' };
    }
    if (pairIs(a, b, 'form_guarantor', 'manual_wanted')) {
      return issue === 'wanted_guarantor'
        ? { discrepancy: true, message: `📑 FIADOR PROCURADO! "${citizen.guarantorName}" está na lista de RESTRITOS!` }
        : { discrepancy: false, message: `Fiador "${citizen.guarantorName}" tem ficha limpa.` };
    }
    if (pairIs(a, b, 'form_timewindow', 'today_date')) {
      return issue === 'wrong_time_window'
        ? { discrepancy: true, message: '🕒 PASSE FORA DO HORÁRIO! Janela matutina já expirou!' }
        : { discrepancy: false, message: 'Passe dentro do horário permitido.' };
    }
    if (pairIs(a, b, 'rg_uv', 'manual_week_rules') && issue === 'glued_rg_edge') {
      return { discrepancy: true, message: '🔍 EMENDA DE COLA NA BORDA DO RG! Documento adulterado detectado na UV!' };
    }
    if (pairIs(a, b, 'tax_amount', 'manual_week_rules') && issue === 'currency_shortfall') {
      return { discrepancy: true, message: '💱 CÂMBIO INSUFICIENTE! Valor convertido em moeda estrangeira está abaixo da taxa oficial!' };
    }
    if (pairIs(a, b, 'form_ink', 'manual_week_rules')) {
      return issue === 'wrong_ink_color'
        ? { discrepancy: true, message: `🖋️ TINTA ERRADA! Formulário usa tinta "${citizen.inkColor}", mas hoje exige "${state.dayConfig.requiredInkColor}"!` }
        : { discrepancy: false, message: 'Cor da tinta confere com a norma de hoje.' };
    }
    if (pairIs(a, b, 'form_income', 'form_profession')) {
      return issue === 'absurd_income_launder'
        ? { discrepancy: true, message: '💳 LAVAGEM DE DINHEIRO! Renda mensal absurda incompatível com a profissão declarada!' }
        : { discrepancy: false, message: 'Renda mensal compatível com a profissão.' };
    }
    if (pairIs(a, b, 'ticket_city', 'today_date')) {
      return issue === 'impossible_route'
        ? { discrepancy: true, message: `🗺️ ROTA IMPOSSÍVEL! "${citizen.routeNote}" — viagem fisicamente impossível!` }
        : { discrepancy: false, message: 'Tempo e distância da rota são plausíveis.' };
    }
    if (pairIs(a, b, 'rg_blood', 'form_blood')) {
      return issue === 'blood_mismatch'
        ? { discrepancy: true, message: `Tipo sanguíneo divergente: RG (${citizen.rg.bloodType}) vs Form (${citizen.form.bloodType})!` }
        : { discrepancy: false, message: 'Tipo sanguíneo confere.' };
    }
    if (pairIs(a, b, 'form_date', 'today_date')) {
      return issue === 'wrong_form_date'
        ? { discrepancy: true, message: `A data do Formulário (${citizen.form.date}) não é a data de hoje!` }
        : { discrepancy: false, message: 'Data do Formulário está correta.' };
    }
    if (pairIs(a, b, 'form_signature', 'manual_week_rules')) {
      return issue === 'missing_signature'
        ? { discrepancy: true, message: 'O Formulário está SEM ASSINATURA!' }
        : { discrepancy: false, message: 'Assinatura presente no Formulário.' };
    }
    if (pairIs(a, b, 'form_protocol', 'manual_week_rules')) {
      return issue === 'wrong_protocol'
        ? { discrepancy: true, message: `Protocolo (${citizen.form.protocol}) não segue o prefixo oficial da semana!` }
        : { discrepancy: false, message: 'Protocolo segue o padrão da semana.' };
    }
    if (pairIs(a, b, 'vaccine_name', 'manual_week_rules') || pairIs(a, b, 'vaccine_status', 'manual_week_rules')) {
      return issue === 'vaccine_invalid'
        ? { discrepancy: true, message: 'Carteira de Vacinação vencida ou com dose errada!' }
        : { discrepancy: false, message: 'Vacinação em dia com a dose da semana.' };
    }
    if (pairIs(a, b, 'rg_expiry', 'today_date')) {
      if (issue === 'impossible_date') {
        return { discrepancy: true, message: `DATA IMPOSSÍVEL! "${citizen.rg.expiry}" não existe no calendário!` };
      }
      return issue === 'expired_rg'
        ? { discrepancy: true, message: 'O RG está vencido!' }
        : { discrepancy: false, message: 'O RG está dentro da validade.' };
    }
    if (pairIs(a, b, 'rg_sig', 'form_sig')) {
      return issue === 'forged_signature'
        ? { discrepancy: true, message: 'CALIGRAFIA FALSIFICADA! As assinaturas no RG e no Formulário têm traços diferentes!' }
        : { discrepancy: false, message: 'Caligrafia compatível nos dois documentos.' };
    }
    if (pairIs(a, b, 'tax_bank', 'manual_banks')) {
      return issue === 'fake_bank'
        ? { discrepancy: true, message: `BANCO CLANDESTINO! "${citizen.tax.bank}" não é autorizado pelo Ministério!` }
        : { discrepancy: false, message: 'Banco emissor confirmado como oficial.' };
    }
    if (pairIs(a, b, 'dip_country', 'manual_war')) {
      return issue === 'war_country'
        ? { discrepancy: true, message: `PAÍS EM GUERRA! "${citizen.diplomatic.country}" está sob bloqueio militar!` }
        : { discrepancy: false, message: 'País aliado — permissão diplomática válida.' };
    }
    if (pairIs(a, b, 'rg_photo', 'face')) {
      return issue === 'photo_mismatch'
        ? { discrepancy: true, message: 'A foto do RG não corresponde ao rosto no guichê!' }
        : { discrepancy: false, message: 'A foto corresponde ao cidadão.' };
    }
    if (pairIs(a, b, 'rg_city', 'manual_cities')) {
      if (issue === 'invalid_city') {
        return citizen.rg.cityStatus === 'blocked'
          ? { discrepancy: true, message: `CIDADE BLOQUEADA HOJE! "${citizen.rg.city}" está proibida para travessia!` }
          : { discrepancy: true, message: `CIDADE CLANDESTINA! "${citizen.rg.city}" não existe na lista oficial!` };
      }
      return { discrepancy: false, message: `Cidade "${citizen.rg.city}" está LIBERADA para travessia hoje.` };
    }
    if (pairIs(a, b, 'rg_seal', 'manual_seal') || pairIs(a, b, 'rg_uv', 'manual_seal')) {
      if (issue === 'coup_old_seal') {
        return { discrepancy: true, message: 'GOLPE DE ESTADO! RG usa o selo antigo da República em vez do Selo Imperial Dourado (♛)!' };
      }
      return (issue === 'forged_seal' || issue === 'uv_forged')
        ? { discrepancy: true, message: 'Selo ou marca d’água UV falsificados no RG!' }
        : { discrepancy: false, message: 'Selo oficial e marca UV autênticos.' };
    }
    if (pairIs(a, b, 'rg_dob', 'today_date')) {
      return issue === 'underage'
        ? { discrepancy: true, message: 'O solicitante é menor de 18 anos!' }
        : { discrepancy: false, message: 'Solicitante maior de idade.' };
    }
    if (pairIs(a, b, 'rg_weight', 'scale_weight')) {
      return issue === 'weight_mismatch'
        ? { discrepancy: true, message: `Peso na balança (${citizen.actualWeight}kg) diverge do RG (${citizen.rg.weight}kg)!` }
        : { discrepancy: false, message: 'Peso dentro da tolerância.' };
    }
    if (pairIs(a, b, 'rg_height', 'wall_height')) {
      return issue === 'height_mismatch'
        ? { discrepancy: true, message: `Altura na régua (${(citizen.actualHeight / 100).toFixed(2)}m) diverge do RG (${(citizen.rg.height / 100).toFixed(2)}m)!` }
        : { discrepancy: false, message: 'Altura na régua compatível com o RG.' };
    }
    if (pairIs(a, b, 'rg_marital', 'form_purpose')) {
      return (issue === 'logic_contradiction' && citizen.form.purpose === 'PENSÃO CONJUGAL')
        ? { discrepancy: true, message: 'Contradição lógica: RG declara SOLTEIRO mas solicitou PENSÃO CONJUGAL!' }
        : { discrepancy: false, message: 'Estado civil compatível com a finalidade.' };
    }
    if (pairIs(a, b, 'form_cep', 'manual_cities') || pairIs(a, b, 'form_cep', 'rg_city')) {
      return (issue === 'logic_contradiction' && citizen.form.purpose !== 'PENSÃO CONJUGAL')
        ? { discrepancy: true, message: `CEP no Formulário (${citizen.form.cep}) não corresponde à cidade ${citizen.rg.city}!` }
        : { discrepancy: false, message: 'CEP compatível com o município oficial.' };
    }
    if (pairIs(a, b, 'form_income', 'tax_amount')) {
      return issue === 'tax_evasion'
        ? { discrepancy: true, message: `SONEGAÇÃO! Pagou ${citizen.tax.amount}, mas ${state.dayConfig.taxRatePct}% de R$ ${citizen.form.income} é R$ ${citizen.tax.expectedNum},00!` }
        : { discrepancy: false, message: 'Valor de imposto recolhido na DAR está correto.' };
    }
    if (pairIs(a, b, 'rg_regnum', 'record_regnum')) {
      return (issue === 'record_mismatch' && citizen.record && citizen.record.status === 'NADA CONSTA')
        ? { discrepancy: true, message: `Nº de Registro na Certidão (${citizen.record.regNumber}) diverge do RG (${citizen.rg.regNumber})!` }
        : { discrepancy: false, message: 'Número de Registro idêntico nos documentos.' };
    }
    if (pairIs(a, b, 'record_status', 'manual_week_rules')) {
      return (issue === 'record_mismatch' && citizen.record && citizen.record.status !== 'NADA CONSTA')
        ? { discrepancy: true, message: 'Certidão acusa PENDÊNCIA CRIMINAL!' }
        : { discrepancy: false, message: 'Antecedentes criminais limpos (NADA CONSTA).' };
    }
    if (pairIs(a, b, 'rg_name', 'manual_wanted') || pairIs(a, b, 'form_name', 'manual_wanted')) {
      return issue === 'wanted_person'
        ? { discrepancy: true, message: 'CIDADÃO CONSTA NA LISTA DE RESTRITOS!' }
        : { discrepancy: false, message: 'Nome não consta na lista de restritos.' };
    }
    if (pairIs(a, b, 'face', 'manual_wanted_photo') || pairIs(a, b, 'rg_photo', 'manual_wanted_photo')) {
      return issue === 'wanted_by_photo'
        ? { discrepancy: true, message: 'BANDIDO PROCURADO POR FOTO! Ele falsificou o nome, mas o rosto bate com o cartaz do Manual!' }
        : { discrepancy: false, message: 'O rosto não corresponde aos procurados por foto de hoje.' };
    }
    if (pairIs(a, b, 'form_purpose', 'manual_rule_tax')) {
      return issue === 'missing_tax'
        ? { discrepancy: true, message: 'Esta finalidade exige Guia de Taxa (DAR), mas ela não foi apresentada!' }
        : { discrepancy: false, message: 'Exigência de Guia de Taxa está regular.' };
    }
    if (pairIs(a, b, 'tax_status', 'manual_rule_tax')) {
      return issue === 'tax_unpaid'
        ? { discrepancy: true, message: 'A Guia de Taxa (DAR) ainda está PENDENTE!' }
        : { discrepancy: false, message: 'Guia de Taxa devidamente PAGA.' };
    }
    if (pairIs(a, b, 'tax_name', 'rg_name') || pairIs(a, b, 'tax_name', 'form_name')) {
      return issue === 'tax_name_mismatch'
        ? { discrepancy: true, message: 'A Guia de Taxa está em nome de outra pessoa!' }
        : { discrepancy: false, message: 'O nome na Guia de Taxa confere.' };
    }

    return { discrepancy: false, message: 'Nenhuma correlação irregular entre esses campos.' };
  }

  // --- INTERROGAR (+ POLÍGRAFO SE COMPRADO) ---
  function interrogateCitizen() {
    const citizen = state.currentCitizen;
    if (!citizen) return;
    window.RetroAudio.playClick();
    citizen.faceAppearance.expression = 'nervous';
    window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });

    const polyOptions = {};
    if (hasUpgrade('polygraph')) {
      const isLying = !citizen.isValid;
      window.RetroAudio.playPolygraph(isLying);
      polyOptions.polygraph = isLying ? 'lie' : 'truth';
    }

    showDialogue('CIDADÃO (SUANDO FRIO)', citizen.excuse, citizen.voicePitch + 25, polyOptions);
    els.btnInterrogate.classList.add('hidden');
  }

  // --- CARIMBAR FORMULÁRIO (+ TINTA LIMITADA NA SEMANA 22+) ---
  function stampForm(decision) {
    if (!state.currentCitizen) return;
    const stampZone = document.getElementById('form-stamp-zone');
    if (!stampZone) return;

    if (state.day >= 106) {
      if (state.ink <= 0) {
        // Recarga de emergência na mesa para nunca travar o jogador (-R$ 15 -> +4 cargas)
        state.money -= 15;
        state.ink += 4;
        window.RetroAudio.playCash();
        setStatus('<strong>🖋️ TINTA ACABOU!</strong> Recarga de emergência comprada (-R$ 15 → +4 carimbos). Compre refil na Loja!', 'match-found');
      }
      state.ink = Math.max(0, state.ink - 1);
      updateHUD();
    }

    window.RetroAudio.playStamp();
    state.currentCitizen.form.stamp = decision;

    const labelMap = { approve: 'DEFERIDO', deny: 'INDEFERIDO', quarantine: '☣️ QUARENTENA', confiscate: '🚨 CONFISCADO' };
    const label = labelMap[decision] || 'INDEFERIDO';
    const smudgeCls = (state.day >= 106 && state.ink < 3) ? ' stamp-smudged' : '';
    stampZone.innerHTML = `<div class="stamp-mark ${decision}${smudgeCls}">${label}</div>`;

    const formDoc = document.getElementById('active-form-doc');
    if (formDoc) formDoc.style.zIndex = ++state.zCounter;

    els.btnReturnDocs.disabled = false;
    if (els.btnMobileReturn) els.btnMobileReturn.disabled = false;
    setStatus(`Formulário carimbado como <strong>${label}</strong>. Clique em <strong>DEVOLVER</strong> (ou arraste para a esquerda).`);
  }

  // --- DEVOLVER DOCUMENTOS E AVALIAR DECISÃO ---
  function returnDocuments() {
    const citizen = state.currentCitizen;
    if (!citizen || !citizen.form.stamp) return;

    const approved = citizen.form.stamp === 'approve';

    // Se negar um criminoso armado com a gaveta da arma desbloqueada -> DUELO EM TEMPO REAL!
    if (!approved && citizen.willShoot && hasUpgrade('gun_drawer') && !state.duelActive) {
      startDuel();
      return;
    }

    const rawCorrect = citizen.isProtectedWitness
      ? approved
      : ((approved && citizen.isValid) || (!approved && !citizen.isValid));
    const isOppositeDay = hasEvent('opposite_day');
    const isCorrect = isOppositeDay ? !rawCorrect : rawCorrect;

    // 📨 Dupla Assinatura, ☣️ Carimbo Especial, 💍 Anel de Falsificação, 👀 Auditor, 🏆 Relíquia de Ouro
    if (citizen.needsSupervisorSign && !citizen.supervisorSigned) {
      state.finesToday += 20;
      printCitation('FALTOU DUPLA ASSINATURA DO SUPERVISOR! Envie pelo tubo pneumático (📨 SUPERVISOR) antes de devolver (-R$ 20)!', 20);
    }
    if (citizen.requiredSpecialStamp && citizen.form.stamp === citizen.requiredSpecialStamp) {
      state.bonusToday += 20;
    }
    if (!approved && citizen.ringFraudBatch) {
      state.ringCaughtCount = (state.ringCaughtCount || 0) + 1;
      if (state.ringCaughtCount === 2) {
        state.bonusToday += 80;
        printCitation('💍 ANEL DE FALSIFICAÇÃO DESMANTELADO! Você pegou o lote repetido da quadrilha (+R$ 80)!', 0);
      }
    }
    if ((state.auditorWatchingLeft || 0) > 0) {
      state.auditorWatchingLeft--;
      if (!isCorrect && !(Array.isArray(state.illegalBoothMods) && state.illegalBoothMods.includes('false_counter'))) {
        state.finesToday += 35;
        printCitation('👀 AUDITOR NA CABINE FLAGROU SEU ERRO! Multa triplicada (-R$ 35)!', 35);
      }
    }
    if (isCorrect && Array.isArray(state.dynastyRelics) && state.dynastyRelics.includes('gold_stamp')) {
      state.bonusToday += 5;
    }
    if (state.paperStock > 0 && state.paperStock < 90) state.paperStock--;

    state.processedCount++;
    stopDistractionTimer();
    stopPatienceTimer();
    stopBombTimer();
    stopDuel();
    closeAllGadgetPanels();
    setInspectMode(false);
    setGunArmed(false);
    if (!hasUpgrade('turbo_stamp')) els.stampTray.classList.remove('open');
    els.btnReturnDocs.disabled = true;
    els.btnInterrogate.classList.add('hidden');
    els.btnAskDoc.classList.add('hidden');

    // 🥸 10. Cidadão Reincidente Disfarçado: 15% de chance de voltar na mesma fila depois de ser negado!
    if (!approved && !citizen._isRepeater && state.queue.length > 0 && Math.random() < 0.15) {
      const rep = window.CitizenGenerator.generateCitizen(state.dayConfig, { forceFraud: true });
      rep._isRepeater = true;
      rep.hasDisguise = true;
      rep.greeting = 'Eu? Nunca vim aqui antes, oficial! Esse bigode é 100% natural, confia!';
      state.queue.push(rep);
    }

    // Facção Rebelde: se o jogador DEFERIU um agente rebelde conscientemente!
    if (approved && citizen.isRebel) {
      state.rebelRep++;
      state.rebelsHelpedToday++;
      changeFactionRep(-10, 14);
      awardTrinket('rebel_pin');
    }

    // Checa vingança de extorsionário violento se INDEFERIDO sem chamar a guarda (quando ainda não tem arma)
    let extortionAttack = false;
    if (citizen.isExtortionist && !approved) {
      if (state.outlawRep >= 65) {
        printCitation('☠️ PACTO COM OS BANDIDOS: O extorsionário respeitou sua parceria com o submundo e poupou o vidro!', 0);
      } else if (hasUpgrade('armored_glass')) {
        window.RetroAudio.playStamp();
        printCitation('ATAQUE BLOQUEADO: O extorsionário golpeou o guichê, mas seu VIDRO BLINDADO resistiu intacto!', 0);
      } else {
        extortionAttack = true;
        state.damageToday += 30;
        state.glassCracked = true;
        els.glassCrackOverlay.classList.remove('hidden');
        addBoothScar('blood');
        addBoothScar('grime');
        window.RetroAudio.playGlassSmash();
        changeHealth(-20);
        printCitation('ATAQUE VIOLENTO! O extorsionário quebrou o vidro do guichê! (-20% Saúde | Conserto: -R$ 30)', 30);
      }
    }

    const isAuditDay = hasEvent('audit_day');
    const isRushDay = hasEvent('overtime_rush');
    const payPerCorrect = (isAuditDay || isRushDay) ? 15 : 10;

    // Semana 12+ (Dia 56+): Prisão Obrigatória para criminosos graves!
    if (state.day >= 56 && !approved && citizen.guardJustified && !hasEvent('guard_strike')) {
      state.citationsToday++;
      state.finesToday += 25;
      printCitation('OMISSÃO DE CAPTURA! Criminoso grave foi liberado na rua em vez de preso pela 🚨 GUARDA! Multa: -R$ 25.', 25);
    }

    // Semana 19+ (Dia 91+): Fiscal de Conduta da Corregedoria (multa se aprovou sem vistoria!)
    if (approved && citizen.isConductInspector) {
      const skippedLuggage = hasUpgrade('luggage') && citizen.hasLuggage && !state.checkedLuggageOnCitizen;
      if (skippedLuggage || state.toolsUsedOnCitizen < 1) {
        state.citationsToday++;
        state.finesToday += 25;
        printCitation('CORREGEDORIA (VISTORIA INCOMPLETA)! Fiscal disfarçado aprovou seu carimbo, mas multou em -R$ 25 por não inspecionar mala/ferramentas!', 25);
      }
    }

    // Registra no Histórico de RGs do turno (Sem. 27+ — detecção de clones!)
    if (!Array.isArray(state.shiftRgHistory)) state.shiftRgHistory = [];
    state.shiftRgHistory.push({ reg: citizen.rg.regNumber, name: citizen.rg.name });

    // 🔏 Carimbo Duplo, 🦠 Docs Contaminados, 🕵️ Senha Secreta, 💼 Cartel & 🏛️ Privatização
    if (citizen.requiresFiscalStamp && !citizen.fiscalStamped) {
      state.finesToday += 20;
      printCitation('🔏 CARIMBO DUPLO ESQUECIDO! Faltou aplicar o 🔏 VISTO FISCAL antes do carimbo! (-R$ 20)', 20);
    }
    if (citizen.dirtyDocs && !citizen.docsDisinfected) {
      changeHealth(-8);
      printCitation('☣️ DOCUMENTO CONTAMINADO! Você manuseou papel de surto sem borrifar 🧴 ÁLCOOL (-8% ❤️)!', 0);
    }
    if (approved && citizen.hasSecretKeyword) {
      state.bonusToday += 45;
      printCitation('🕵️ SENHA SECRETA RECONHECIDA! Agente aliado passou com sucesso (+R$ 45)!', 0);
    }
    if (state.cartelActiveToday) state.bonusToday += 8;
    if (state.dayConfig && state.dayConfig.advCfg && state.dayConfig.advCfg.privatizedCosts) state.money -= 2;

    // 🚨 Criminoso Perigoso Liberado! (Gera crime hediondo no jornal de amanhã + punição pesada!)
    const dangerousIssues = ['wanted_person', 'wanted_by_photo', 'xray_contraband', 'luggage_contraband', 'internal_contraband', 'hidden_camo_contraband'];
    if (approved && (citizen.guardJustified || citizen.isExtortionist || citizen.willShoot || dangerousIssues.includes(citizen.issueType))) {
      if (!Array.isArray(state.escapedCriminals)) state.escapedCriminals = [];
      state.escapedCriminals.push({
        name: citizen.rg.name,
        issue: citizen.issueType || 'criminal',
        dayEscaped: state.day
      });
      state.cityChaos = Math.min(100, (state.cityChaos || 15) + 14);
      printCitation(`🚨 ALERTA SINISTRO: Você liberou um criminoso perigoso (${citizen.rg.name})! A cidade vai pagar caro esta noite — e você também!`, 0);
    }

    // ⚡ Modo Arcade "Plantão do Caos": fila infinita e 2 erros = fim do plantão!
    if (state.gameMode === 'arcade') {
      if (isCorrect) {
        state.arcadeStreak++;
        if (state.arcadeStreak > (state.bestArcadeStreak || 0)) state.bestArcadeStreak = state.arcadeStreak;
        const extraC = window.CitizenGenerator.generateCitizen(state.dayConfig, { unlockedSet: getUnlockedUpgrades() });
        state.queue.push(extraC);
        renderQueue();
      } else if (state.citationsToday >= 2) {
        saveProgress();
        state.gameMode = 'career';
        alert(`⚡ FIM DO PLANTÃO DO CAOS! Você atingiu ${state.arcadeStreak} atendimentos corretos seguidos (Recorde: ${state.bestArcadeStreak})!`);
        showScreen(els.screenTitle);
        return;
      }
    }

    // 🦠 Contágio Biológico (Sem. 29+): deixar passar infectado adoece a família no fim do dia!
    if (approved && citizen.isContagious) {
      state.contagionBreachedToday = true;
      printCitation('🦠 ALERTA DE SURTO! Você aprovou um cidadão contagioso — sua família correrá risco esta noite!', 0);
    }

    // ⚖️ VIP Intocável (Sem. 12+): dilema cruel sem escolha segura!
    if (citizen.untouchableVip) {
      const vip = citizen.untouchableVip;
      if (!approved) {
        state.money -= 65;
        state.damageToday += 65;
        changeSanity(-12);
        if (vip.faction === 'outlaw') changeHealth(-15);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 12); });
        printCitation(`⚖️ RETALIAÇÃO DE ${vip.role.toUpperCase()}! ${vip.denyPenaltyText}`, 65);
      } else {
        state.finesToday += 55;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 18);
        if (vip.faction === 'gov') changeFactionRep(12, 0, -18, 0);
        else changeFactionRep(-20, 14, 0, 0);
        printCitation(`⚖️ ESCÂNDALO COM ${vip.role.toUpperCase()}! ${vip.approvePenaltyText}`, 55);
      }
    }

    // 🦋 Efeito Borboleta (Sem. 11+): decisão volta 3–5 dias depois!
    if (citizen.butterflyHook) {
      if (!Array.isArray(state.delayedConsequences)) state.delayedConsequences = [];
      const bh = citizen.butterflyHook;
      if (!approved) {
        state.delayedConsequences.push({
          dueDay: state.day + bh.delayDays,
          kind: 'butterfly_minister',
          title: `🦋 EFEITO BORBOLETA: ${bh.citizenName.toUpperCase()} VIROU MINISTRO!`,
          desc: `Lembra de ${bh.citizenName} que você indeferiu há ${bh.delayDays} dias? Agora ele é seu novo chefe e cortou seu salário em 40% por 3 dias!`,
          salaryCutDays: 3
        });
      } else {
        state.delayedConsequences.push({
          dueDay: state.day + bh.delayDays,
          kind: 'butterfly_cartel',
          title: `🦋 EFEITO BORBOLETA: ${bh.citizenName.toUpperCase()} DO CARTEL!`,
          desc: `Você liberou ${bh.citizenName} há ${bh.delayDays} dias — o sindicato exige -R$ 95 de "proteção" ou +25% Calor Policial!`,
          penaltyMoney: 95,
          heatDelta: 15
        });
      }
    }

    // ⚡ Decreto Relâmpago das 14:00 (taxa extra por aprovação)
    if (approved && state.midShiftDecree && state.midShiftDecree.id === 'vip_ban_14h') {
      state.finesToday += 6;
    }

    // 🔥 Refugiado de Guerra (dilema moral na Lei Marcial!)
    if (citizen.isWarRefugee) {
      if (approved) {
        state.finesToday += 10;
        changeSanity(12);
        changeFactionRep(-4, 0, 8, 0);
        printCitation('🔥 REFUGIADO SALVO! Você deixou um civil de guerra passar sem papel completo (-R$ 10 multa, mas +12% Sanidade e +8% ✊ REB)!', 10);
      } else {
        changeSanity(-6);
        changeFactionRep(3, 0, -5, 0);
      }
    }

    if (isCorrect) {
      state.correctCount++;
      progressWeeklyContract('correct', 1);
      changeFactionRep(2, 0);
      if (citizen.isLiveTv) {
        state.bonusToday += 30;
        printCitation('📺 TV AO VIVO: Atendimento impecável elogiado no Jornal Nacional! (+R$ 30)', 0);
      }
      if (approved && Math.random() < 0.07) {
        const giftPool = ['cactus', 'pickle', 'radio'];
        awardTrinket(giftPool[Math.floor(Math.random() * giftPool.length)]);
      }
      if (!extortionAttack) {
        setStatus(approved
          ? `Registro <strong>DEFERIDO</strong> corretamente! (+R$ ${payPerCorrect} no fechamento)`
          : `Fraude <strong>INDEFERIDA</strong> corretamente! (+R$ ${payPerCorrect} no fechamento)`, 'no-match');
      } else {
        setStatus('<strong>VIDRO QUEBRADO!</strong> Da próxima vez, aperte <strong>🚨 GUARDA</strong> ou use o <strong>🔫 REVÓLVER [G]</strong>!', 'match-found');
      }
    } else {
      state.citationsToday++;
      const curWeek = (state.dayConfig && state.dayConfig.week) || 1;
      let fine;
      if (state.day >= 106) {
        // Semana 22+: Multa exponencial (-10 -> -20 -> -40 -> -80)!
        fine = 10 * Math.pow(2, Math.min(3, state.citationsToday - 1));
      } else {
        const freeWarnings = curWeek === 1 ? 2 : (curWeek <= 4 ? 1 : 0);
        const weekBaseFine = 10 + Math.floor((curWeek - 1) / 2) * 5;
        const baseFine = state.citationsToday > freeWarnings ? weekBaseFine : 0;
        fine = isAuditDay ? Math.max(weekBaseFine, baseFine * 2) : baseFine;
      }
      if (citizen.isLiveTv) {
        fine = Math.max(20, fine * 2);
        changeFactionRep(-6, 0);
      }
      if (hasEvent('hyperinflation')) fine = Math.max(20, fine * 2);
      if (hasLaw('law_overtime')) fine = Math.round(fine * 1.3);
      if (state.midShiftDecree && state.midShiftDecree.id === 'double_fines_14h') fine = Math.max(20, fine * 2);
      const eraFineMult = getCurrentEra().fineMult || 1;
      if (eraFineMult !== 1 && fine > 0) fine = Math.max(5, Math.round(fine * eraFineMult));
      state.finesToday += fine;
      changeSanity(state.midShiftDecree && state.midShiftDecree.id === 'vip_ban_14h' ? -12 : -8);
      changeFactionRep(-3, 0);
      const reason = approved
        ? `Registro indevido aprovado: ${citizen.issueReason}.`
        : 'Cidadão com documentação regular foi indeferido.';
      printCitation(reason, fine);
      if (approved && citizen.isRebel) {
        setStatus('<strong>✊ AGENTE REBELDE LIBERADO!</strong> (+1 Reputação Rebelde — o Ministério emitiu advertência!)', 'match-found');
      } else {
        setStatus('<strong>PROTOCOLO VIOLADO!</strong> (-8% Sanidade) Verifique a advertência abaixo.', 'match-found');
      }
    }

    if (approved && citizen.issueType === 'fever_quarantine') {
      changeHealth(-15);
      printCitation('CONTAMINAÇÃO! Você aprovou um cidadão com febre alta em vez de aplicar quarentena (-15% Saúde)!', 0);
    }
    if (approved && citizen.issueType === 'radiation_danger') {
      changeHealth(-15);
      printCitation('RADIAÇÃO! Você aprovou um cidadão radioativo e sofreu exposição severa (-15% Saúde)!', 0);
    }
    if (approved && citizen.issueType === 'saliva_plague') {
      changeHealth(-15);
      printCitation('PESTE ASSINTOMÁTICA! Você aprovou um portador da Peste da Fila 84 (-15% Saúde)!', 0);
    }

    if (state.health <= 0 || state.sanity <= 0) return;

    // Reação final do cidadão
    let farewell;
    if (extortionAttack) {
      farewell = 'EU AVISEI, RATO DE CARTÓRIO! *CRACK!* Aproveita o prejuízo!';
    } else if (citizen.bribe && citizen.bribe.status === 'accepted' && !approved) {
      farewell = 'PEGOU MEU DINHEIRO E INDEFERIU?! O SUBMUNDO VAI LEMBRAR DO SEU NOME!';
    } else {
      const list = approved ? window.GameData.APPROVE_LINES : window.GameData.DENY_LINES;
      farewell = list[Math.floor(Math.random() * list.length)];
    }

    if (!approved) {
      citizen.faceAppearance.expression = 'angry';
      window.PortraitRenderer.draw(els.citizenCanvas, citizen.faceAppearance, { isPhoto: false });
    }
    showDialogue(extortionAttack ? 'EXTORSIONÁRIO' : 'CIDADÃO', farewell, citizen.voicePitch, { menacing: extortionAttack });

    clearDesk();
    state.currentCitizen = null;
    els.boothWindow.classList.remove('extortion-alert');
    updateGadgetButtons();
    updateHUD();

    setTimeout(() => {
      els.citizenStage.classList.add('leaving');
      setTimeout(() => {
        clearCanvas(els.citizenCanvas);
        hideDialogue();
        if (state.dayEndingPending || state.queue.length === 0) {
          finishDay();
        } else {
          els.btnCallNext.disabled = false;
        }
      }, 380);
    }, 950);
  }

  function printCitation(reason, fine) {
    window.RetroAudio.playCitation();
    const slip = document.createElement('div');
    slip.className = 'citation-slip';
    const penaltyText = fine > 0
      ? `DESCONTO / MULTA: -R$ ${fine}`
      : `REGISTRO DE OCORRÊNCIA — SEM MULTA`;
    slip.innerHTML = `
      <div class="cit-title">AVISO DE PROTOCOLO — GUICHÊ ${getMyBoothNumber()}</div>
      <div>${reason}</div>
      <div class="cit-penalty">${penaltyText}</div>
    `;
    els.citationPrinter.prepend(slip);
  }

  // --- GESTÃO DA FAMÍLIA ALEATÓRIA & CRISES BIZARRAS ---
  function ensureFamilyExists() {
    if (!Array.isArray(state.family) || state.family.length === 0) {
      state.family = window.GameData.generateRandomFamily();
    }
  }

  function getCurrentHouseTier() {
    const tiers = window.GameData.HOUSE_TIERS || [];
    return tiers[Math.min(tiers.length - 1, Math.max(0, state.houseLevel || 0))] || {
      level: 0, icon: '🏚️', name: 'Kitnet Alugada', cost: 0, rentMult: 1, foodMult: 1, comfortBonus: 0, dailySanity: 0, desc: ''
    };
  }

  function rollDailyFamilyCrises() {
    ensureFamilyExists();
    const house = getCurrentHouseTier();
    if (house.dailySanity > 0) {
      state.sanity = Math.min(100, state.sanity + house.dailySanity);
    }
    if (house.level >= 3) {
      state.health = Math.min(100, state.health + 8);
    }

    const living = state.family.filter(m => !m.lost);
    // Desgaste natural do dia no apartamento (amenizado pela melhoria da casa!)
    const comfortNet = -7 + (house.comfortBonus || 0);
    living.forEach(m => {
      m.comfort = Math.max(5, Math.min(100, m.comfort + comfortNet));
    });

    state.familyCrisesToday = [];
    if (living.length === 0) return;

    const week = (state.dayConfig && state.dayConfig.week) || 1;
    const baseCrises = week >= 2 ? 2 : 1;
    const numCrises = Math.min(living.length, state.hasSecondFamily ? baseCrises * 2 : baseCrises);
    const chosen = [...living].sort(() => Math.random() - 0.5).slice(0, numCrises);

    chosen.forEach((member, idx) => {
      const crisis = window.GameData.generateFamilyCrisis(member, week);
      state.familyCrisesToday.push(crisis);
      // Enriquece a primeira crise via IA Groq em background!
      if (idx === 0 && window.AIEngine && window.AIEngine.isReady()) {
        window.AIEngine.generateAIFamilyCrisis(member, crisis.cost).then(aiText => {
          if (aiText && !crisis.resolved) {
            crisis.text = `${aiText} (🤖 IA)`;
            renderFamilyPanel();
          }
        });
      }
    });
  }

  function renderFamilyPanel() {
    if (!els.familyMembersList || !els.familyCrisesList) return;
    ensureFamilyExists();

    // 0A. Atualizações da Casa / Compra de Casa Própria
    if (els.houseUpgradeBox) {
      const tiers = window.GameData.HOUSE_TIERS || [];
      const cur = getCurrentHouseTier();
      const next = tiers[cur.level + 1] || null;
      const canBuyHouse = next && state.money >= next.cost;
      els.houseUpgradeBox.innerHTML = `
        <div class="house-current-title">${cur.icon} IMÓVEL ATUAL: ${cur.name.toUpperCase()}</div>
        <div style="color:#cfd9c7;font-size:14.5px;">${cur.desc}</div>
        ${next ? `
          <div style="margin-top:4px;border-top:1px dashed #3f543b;padding-top:5px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-size:14px;"><strong>Próximo: ${next.icon} ${next.name}</strong><br /><span style="color:#a9b8a0;">${next.desc}</span></div>
            <button type="button" id="btn-buy-house" class="pixel-btn primary" style="font-size:7px;padding:6px 8px;white-space:nowrap;" ${!canBuyHouse ? 'disabled' : ''}>COMPRAR R$ ${next.cost}</button>
          </div>
        ` : '<div style="color:#ffe382;font-size:14px;">🏆 Imóvel no nível máximo (Mansão Quitada)!</div>'}
      `;
      const buyBtn = els.houseUpgradeBox.querySelector('#btn-buy-house');
      if (buyBtn && next) {
        buyBtn.addEventListener('click', () => {
          if (state.money < next.cost) return;
          state.money -= next.cost;
          state.endDayBaseNet -= next.cost;
          state.houseLevel = next.level;
          if (next.level >= 2) unlockAchievement('own_house');
          state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 20); });
          state.sanity = Math.min(100, state.sanity + 15);
          window.RetroAudio.playBuy();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🏡 PARABÉNS! Você adquiriu: ${next.icon} ${next.name}!`;
          saveProgress();
          updateHUD();
          renderFamilyPanel();
          renderShop();
        });
      }
    }

    // 0B. Segunda Família Secreta (Apartamento B — duplica contas e crises!)
    if (els.secondFamilyBox) {
      const eligible = state.hasSecondFamily || state.houseLevel >= 2 || (state.escortVisits || 0) >= 1 || state.money >= 220;
      els.secondFamilyBox.classList.toggle('hidden', !eligible);
      if (eligible) {
        if (state.hasSecondFamily) {
          els.secondFamilyBox.innerHTML = `
            <div style="font-family:var(--font-pixel);font-size:7px;color:#ff8cc2;">💍 SEGUNDA FAMÍLIA ATIVA (APARTAMENTO B)</div>
            <div style="font-size:14.5px;">Contas de moradia/comida e crises diárias <strong>DUPLICADAS</strong>! Ignorar a Família 2 arrisca Escândalo Conjugal (-R$ 60 / -20% Sanidade).</div>
          `;
        } else {
          const canStart2nd = state.money >= 150;
          els.secondFamilyBox.innerHTML = `
            <div style="font-family:var(--font-pixel);font-size:7px;color:#ff8cc2;">💍 PROPOSTA OUSADA: SEGUNDA FAMÍLIA SECRETA</div>
            <div style="font-size:14.5px;">Monte um Apartamento B no outro lado da cidade! <strong>DUPLICA</strong> contas e crises — desafio extremo de sobrevivência!</div>
            <button type="button" id="btn-start-second-family" class="pixel-btn warn-btn" style="font-size:7px;padding:6px 8px;margin-top:3px;" ${!canStart2nd ? 'disabled' : ''}>💍 MONTAR 2ª FAMÍLIA (-R$ 150)</button>
          `;
          const btn2nd = els.secondFamilyBox.querySelector('#btn-start-second-family');
          if (btn2nd) {
            btn2nd.addEventListener('click', () => {
              if (state.money < 150 || state.hasSecondFamily) return;
              state.money -= 150;
              state.endDayBaseNet -= 150;
              state.hasSecondFamily = true;
              unlockAchievement('second_family');
              const fam2 = window.GameData.generateRandomFamily(true);
              state.family = [...state.family, ...fam2];
              window.RetroAudio.playSiren();
              els.ledgerTotal.textContent = `R$ ${state.money}`;
              els.enddayStatusMsg.textContent = '💍 LOUCURA TOTAL! Você agora sustenta DUAS FAMÍLIAS em segredo — boa sorte pagando tudo em dobro!';
              saveProgress();
              updateHUD();
              renderFamilyPanel();
              renderShop();
            });
          }
        }
      }
    }

    // 1. Lista de moradores
    els.familyMembersList.innerHTML = '';
    state.family.forEach(m => {
      const row = document.createElement('div');
      row.className = 'family-member-row' + (m.lost ? ' lost' : '');
      const fillClass = m.comfort <= 30 ? 'danger' : (m.comfort <= 60 ? 'warn' : '');
      const statusText = m.lost ? 'PERDIDO' : (m.comfort <= 30 ? 'CRÍTICO!' : (m.comfort <= 60 ? 'MAL' : 'BEM'));
      row.innerHTML = `
        <div>
          <div class="family-member-name">${m.icon} ${m.role} ${m.name}</div>
          <div class="family-member-quirk">${m.quirk}</div>
          ${!m.lost ? `<button type="button" class="pixel-btn btn-fam-chat" style="font-size:5.5px;padding:2px 5px;margin-top:3px;">💬 CONVERSAR</button>` : ''}
        </div>
        <div class="family-bar-wrap">
          <div class="family-bar-track"><div class="family-bar-fill ${fillClass}" style="width:${m.lost ? 0 : m.comfort}%"></div></div>
          <div class="family-status-lbl">${statusText} (${m.lost ? 0 : m.comfort}%)</div>
        </div>
      `;
      const chatBtn = row.querySelector('.btn-fam-chat');
      if (chatBtn) {
        chatBtn.addEventListener('click', () => {
          window.RetroAudio.playClick();
          const line = window.GameData.getFamilyChatLine ? window.GameData.getFamilyChatLine(m) : `${m.name}: "Tudo bem por aqui!"`;
          let bonusNote = '';
          if (!state.familyChattedToday) {
            state.familyChattedToday = true;
            state.sanity = Math.min(100, state.sanity + 3);
            m.comfort = Math.min(100, m.comfort + 3);
            bonusNote = ' <strong style="color:#82f0a9;">(+3% 🧠 Sanidade / +3% Conforto!)</strong>';
            updateHUD();
            renderFamilyPanel();
          }
          if (els.homeFamilyChatBox) {
            els.homeFamilyChatBox.classList.remove('hidden');
            els.homeFamilyChatBox.innerHTML = `${line}${bonusNote}`;
          }
          els.enddayStatusMsg.innerHTML = `💬 ${line}${bonusNote}`;
        });
      }
      els.familyMembersList.appendChild(row);
    });

    // 2. Crises / Imprevistos de hoje
    els.familyCrisesList.innerHTML = '';
    if (state.familyCrisesToday.length === 0) {
      els.familyCrisesList.innerHTML = '<div style="font-size:17px;color:#9ba08d;">Nenhum imprevisto doméstico hoje (milagre!).</div>';
      return;
    }

    state.familyCrisesToday.forEach(crisis => {
      const card = document.createElement('div');
      card.className = 'crisis-item' + (crisis.resolved ? (crisis.paid ? ' resolved-paid' : ' resolved-ignored') : '');
      const member = state.family.find(m => m.id === crisis.memberId);

      if (crisis.resolved) {
        card.innerHTML = `
          <div>${crisis.text}</div>
          <div style="margin-top:5px;font-family:var(--font-pixel);font-size:7px;color:${crisis.paid ? '#82f0a9' : '#ff857a'};">
            ${crisis.paid ? `✓ PAGO (-R$ ${crisis.cost}) · Conforto restaurado!` : '✕ IGNORADO · Morador sofreu consequências!'}
          </div>
        `;
      } else {
        const canAfford = state.money >= crisis.cost;
        card.innerHTML = `
          <div>${crisis.text}</div>
          <div class="crisis-actions">
            <button type="button" class="pixel-btn primary btn-crisis-pay" ${!canAfford ? 'disabled' : ''}>PAGAR (R$ ${crisis.cost})</button>
            <button type="button" class="pixel-btn warn-btn btn-crisis-ignore">IGNORAR</button>
          </div>
        `;
        card.querySelector('.btn-crisis-pay').addEventListener('click', () => {
          if (state.money < crisis.cost) return;
          state.money -= crisis.cost;
          state.endDayBaseNet -= crisis.cost;
          crisis.resolved = true;
          crisis.paid = true;
          if (member) member.comfort = Math.min(100, member.comfort + 28);
          state.sanity = Math.min(100, state.sanity + 5);
          window.RetroAudio.playBuy();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          saveProgress();
          updateHUD();
          renderFamilyPanel();
          renderShop();
        });
        card.querySelector('.btn-crisis-ignore').addEventListener('click', () => {
          crisis.resolved = true;
          crisis.paid = false;
          window.RetroAudio.playDiscrepancy();
          if (member) {
            member.comfort = Math.max(0, member.comfort - 32);
            if (member.isSecond && Math.random() < 0.38) {
              state.money -= 60;
              state.endDayBaseNet -= 60;
              state.sanity = Math.max(5, state.sanity - 20);
              els.ledgerTotal.textContent = `R$ ${state.money}`;
              els.enddayStatusMsg.textContent = '💥 ESCÂNDALO CONJUGAL! A Família 2 ameaçou contar tudo pra Família 1! Taxa de silêncio: -R$ 60 e -20% Sanidade!';
            }
            if (member.comfort <= 0) {
              member.lost = true;
              state.sanity = Math.max(5, state.sanity - 15);
            }
          }
          saveProgress();
          updateHUD();
          renderFamilyPanel();
        });
      }
      els.familyCrisesList.appendChild(card);
    });
  }

  // --- MERCADO NEGRO CLANDESTINO (VENDA, SEGURAR +25%, RISCO DE BATIDA POLICIAL) ---
  function renderBlackMarketStash() {
    if (!els.blackmarketStashSection || !els.blackmarketStashList) return;
    const stash = Array.isArray(state.blackMarketStash) ? state.blackMarketStash : [];
    const heat = state.bmHeat || 0;
    if (els.bmHeatVal) els.bmHeatVal.textContent = `${heat}%`;

    if (stash.length === 0 && heat === 0) {
      els.blackmarketStashSection.classList.add('hidden');
      return;
    }

    els.blackmarketStashSection.classList.remove('hidden');
    els.blackmarketStashList.innerHTML = '';

    if (stash.length === 0) {
      els.blackmarketStashList.innerHTML = '<div style="font-size:15px;color:#c9b8b8;">Estoque vazio no momento — fique atento aos bilhetes clandestinos no guichê!</div>';
      return;
    }

    stash.forEach((item, idx) => {
      const bmSkill = hasSkill('bm_master');
      const effRisk = Math.max(5, Math.min(85, Math.round((item.riskPct + Math.floor(heat * 0.45)) * (bmSkill ? 0.75 : 1))));
      const row = document.createElement('div');
      row.className = 'bm-stash-item';
      row.innerHTML = `
        <div><strong>${item.icon} ${item.name}</strong> <span style="color:#d49d98;">(${item.category})</span></div>
        <div style="font-size:14px;color:#7ef29d;">Revenda: R$ ${Math.round(item.sellMin * (bmSkill ? 1.3 : 1))}–${Math.round(item.sellMax * (bmSkill ? 1.3 : 1))} · <span style="color:#ff857a;">Risco de Batida: ${effRisk}%</span></div>
        <div class="bm-stash-actions">
          <button type="button" class="pixel-btn primary btn-bm-sell" style="font-size:7px;padding:5px 7px;">💰 VENDER AGORA</button>
          <button type="button" class="pixel-btn btn-bm-hold" style="font-size:7px;padding:5px 7px;" ${item.heldToday ? 'disabled' : ''}>${item.heldToday ? '⏳ SEGURADO' : '⏳ +25% AMANHÃ'}</button>
          <button type="button" class="pixel-btn warn-btn btn-bm-dump" style="font-size:7px;padding:5px 7px;">🗑️ DESCARTAR</button>
        </div>
      `;

      row.querySelector('.btn-bm-sell').addEventListener('click', () => {
        state.blackMarketStash.splice(idx, 1);
        const busted = (Math.random() * 100) < effRisk;
        if (busted) {
          const penalty = 65 + Math.floor(heat * 0.6);
          state.money -= penalty;
          state.endDayBaseNet -= penalty;
          state.bmHeat = Math.min(100, heat + 15);
          state.health = Math.max(5, state.health - 10);
          state.sanity = Math.max(5, state.sanity - 12);
          changeFactionRep(-15, -5);
          window.RetroAudio.playSiren();
          els.enddayStatusMsg.textContent = `🚨 BATIDA DA CORREGEDORIA! ${item.name} confiscado! Multa -R$ ${penalty}, -10% Saúde, -12% Sanidade!`;
        } else {
          const baseSale = item.sellMin + Math.floor(Math.random() * (item.sellMax - item.sellMin + 1));
          const salePrice = bmSkill ? Math.round(baseSale * 1.3) : baseSale;
          state.money += salePrice;
          state.endDayBaseNet += salePrice;
          state.bmHeat = Math.min(100, heat + 8);
          changeFactionRep(-3, 6);
          unlockAchievement('bm_baron');
          progressWeeklyContract('bm', 1);
          window.RetroAudio.playCash();
          els.enddayStatusMsg.textContent = `💰 VENDA NO MERCADO NEGRO CONCLUÍDA! ${item.icon} ${item.name} vendido por +R$ ${salePrice} limpos por fora!`;
        }
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress();
        updateHUD();
        renderShop();
      });

      row.querySelector('.btn-bm-hold').addEventListener('click', () => {
        item.heldToday = true;
        window.RetroAudio.playClick();
        els.enddayStatusMsg.textContent = `⏳ Você escondeu ${item.name} no piso falso (+25% valor amanhã, mas aumenta o risco!).`;
        saveProgress();
        renderBlackMarketStash();
      });

      row.querySelector('.btn-bm-dump').addEventListener('click', () => {
        state.blackMarketStash.splice(idx, 1);
        state.bmHeat = Math.max(0, heat - 12);
        window.RetroAudio.playPaperDrop();
        els.enddayStatusMsg.textContent = `🗑️ ${item.name} jogado no esgoto municipal (-12% Calor Policial).`;
        saveProgress();
        renderBlackMarketStash();
      });

      els.blackmarketStashList.appendChild(row);
    });
  }

  // --- BOLSA DE VALORES, CASSINO, AGIOTA, LAVANDERIA & PRESTÍGIO (FIM DO DIA) ---
  function renderEnddayExtras() {
    if (!els.enddayExtrasBody) return;
    els.enddayExtrasBody.innerHTML = '';

    // 0. 🧳 VENDEDOR AMBULANTE ("SEU ZÉ DA MUAMBA" — aparece de tempos em tempos com 3 itens únicos dentre 14.400!)
    if (state.peddlerOffer && Array.isArray(state.peddlerOffer.items)) {
      const pCard = document.createElement('div');
      pCard.className = 'extra-mini-card';
      pCard.style.borderColor = '#ff9f43';
      pCard.style.background = '#261e14';
      pCard.innerHTML = `
        <strong style="color:#ffbe76;">🧳 VENDEDOR AMBULANTE ("SEU ZÉ DA MUAMBA")</strong>
        <div style="font-size:13px;color:#ebd8be;margin:2px 0 6px;">${state.peddlerOffer.greeting}</div>
      `;
      state.peddlerOffer.items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.style.marginTop = '4px';
        row.innerHTML = `
          <span><strong>${item.icon} ${item.name}</strong> <span style="color:#ffd86b;font-size:12px;">[${item.tag}]</span><br/><span style="font-size:12.5px;color:#c9d4be;">${item.desc}</span></span>
          <button type="button" class="pixel-btn primary btn-ped-buy" style="font-size:6px;padding:4px 6px;white-space:nowrap;" ${(item.bought || state.money < item.cost) ? 'disabled' : ''}>${item.bought ? '✓ COMPRADO' : `R$ ${item.cost}`}</button>
        `;
        row.querySelector('.btn-ped-buy').addEventListener('click', () => {
          if (item.bought || state.money < item.cost) return;
          item.bought = true;
          state.money -= item.cost;
          state.endDayBaseNet -= item.cost;
          let msg = `🧳 Comprou ${item.icon} ${item.name}!`;
          if (item.kind === 'salary_boost') {
            state.peddlerSalaryBonus = Math.min(16, (state.peddlerSalaryBonus || 0) + 2);
            msg = `⭐ ${item.name}: +R$ 2 permanentes por cidadão correto! (Total: +R$ ${state.peddlerSalaryBonus})`;
          } else if (item.kind === 'duel_boost') {
            state.peddlerDuelBonusMs = Math.min(2400, (state.peddlerDuelBonusMs || 0) + 400);
            msg = `🔫 ${item.name}: +0,4s permanentes nos duelos!`;
          } else if (item.kind === 'heat_shield') {
            state.bmHeat = Math.max(0, (state.bmHeat || 0) - 20);
            changeFactionRep(8, 0);
            msg = `🧼 ${item.name}: -20% Calor Policial e +8% 🏛️ GOV!`;
          } else if (item.kind === 'cursed_profit') {
            state.money += 110; state.endDayBaseNet += 110;
            state.sanity = Math.max(5, state.sanity - 14);
            state.bmHeat = Math.min(100, (state.bmHeat || 0) + 12);
            msg = `☠️ ITEM MALDITO! +R$ 110 na hora, mas -14% 🧠 Sanidade e +12% Calor!`;
          } else if (item.kind === 'cursed_heal') {
            if (Math.random() < 0.7) {
              state.health = Math.min(100, state.health + 30);
              msg = `💊 FUNCIONOU! ${item.name} recuperou +30% ❤️ Saúde!`;
            } else {
              state.health = Math.max(10, state.health - 12);
              msg = `🤢 ESTAVA VENCIDO! ${item.name} tirou -12% ❤️ Saúde!`;
            }
          } else if (item.kind === 'ammo_gas_pack') {
            state.ammo = Math.min(16, state.ammo + 4);
            state.gasCharges = (state.gasCharges || 0) + 1;
            state.pills = (state.pills || 0) + 1;
            msg = `📦 SUPRIMENTOS DO AMBULANTE: +4 Balas, +1 Gás e +1 Calmante!`;
          } else if (item.kind === 'family_decor') {
            if (!Array.isArray(state.peddlerDecors)) state.peddlerDecors = [];
            if (state.peddlerDecors.length < 6) {
              state.peddlerDecors.push({ icon: item.icon, name: item.name, x: 460 + state.peddlerDecors.length * 36, y: 120 });
            }
            state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 15); });
            msg = `🪴 DECORAÇÃO ADQUIRIDA! ${item.icon} ${item.name} agora enfeita sua mesa (+15% Família)!`;
          } else if (item.kind === 'chaos_relic') {
            recordMuseumEntry('contraband', { icon: item.icon, name: item.name });
            state.cityChaos = Math.max(0, (state.cityChaos || 15) - 14);
            msg = `🖼️ RELÍQUIA NO MUSEU! ${item.icon} ${item.name} catalogada (-14% Caos da cidade)!`;
          }
          window.RetroAudio.playBuy();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = msg;
          saveProgress(); updateHUD(); renderFamilyPanel(); renderShop();
        });
        pCard.appendChild(row);
      });
      els.enddayExtrasBody.appendChild(pCard);
    }

    // 1. Bolsa de Valores de Burocrátia
    const stockCard = document.createElement('div');
    stockCard.className = 'extra-mini-card';
    stockCard.innerHTML = '<strong style="color:#ffd86b;">📈 BOLSA DE VALORES DE BUROCRÁTIA</strong>';
    (window.GameData.STOCK_MARKET_LIST || []).forEach(st => {
      const price = (state.stockPrices && state.stockPrices[st.id]) || st.basePrice;
      const owned = (state.stocks && state.stocks[st.id]) || 0;
      const row = document.createElement('div');
      row.className = 'extra-row';
      row.innerHTML = `
        <span>${st.icon} ${st.name}: <strong>R$ ${price}</strong> (${owned}x)</span>
        <span style="display:flex;gap:4px;">
          <button type="button" class="pixel-btn primary btn-st-buy" style="font-size:6.5px;padding:3px 6px;" ${state.money < price ? 'disabled' : ''}>COMPRAR</button>
          <button type="button" class="pixel-btn warn-btn btn-st-sell" style="font-size:6.5px;padding:3px 6px;" ${owned <= 0 ? 'disabled' : ''}>VENDER</button>
        </span>
      `;
      row.querySelector('.btn-st-buy').addEventListener('click', () => {
        if (state.money < price) return;
        state.money -= price;
        state.endDayBaseNet -= price;
        if (!state.stocks) state.stocks = {};
        state.stocks[st.id] = owned + 1;
        window.RetroAudio.playBuy();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress(); updateHUD(); renderShop();
      });
      row.querySelector('.btn-st-sell').addEventListener('click', () => {
        if (owned <= 0) return;
        state.money += price;
        state.endDayBaseNet += price;
        state.stocks[st.id] = owned - 1;
        unlockAchievement('stock_profit');
        window.RetroAudio.playCash();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress(); updateHUD(); renderShop();
      });
      stockCard.appendChild(row);
    });
    els.enddayExtrasBody.appendChild(stockCard);

    // 2. Cassino Clandestino (Rinha de Pombos)
    const casCard = document.createElement('div');
    casCard.className = 'extra-mini-card';
    casCard.innerHTML = `
      <div class="extra-row">
        <span><strong style="color:#ff9e7d;">🎰 CASSINO DO PORÃO</strong> (45% chance de 2×)</span>
        <span style="display:flex;gap:4px;">
          <button type="button" class="pixel-btn btn-cas-30" style="font-size:6.5px;padding:3px 6px;" ${state.money < 30 ? 'disabled' : ''}>APOSTAR R$30</button>
          <button type="button" class="pixel-btn warn-btn btn-cas-75" style="font-size:6.5px;padding:3px 6px;" ${state.money < 75 ? 'disabled' : ''}>APOSTAR R$75</button>
        </span>
      </div>
    `;
    const playCasino = (bet) => {
      if (state.money < bet) return;
      const win = Math.random() < 0.45;
      if (win) {
        state.money += bet;
        state.endDayBaseNet += bet;
        unlockAchievement('casino_win');
        window.RetroAudio.playCash();
        els.enddayStatusMsg.textContent = `🎰 VITÓRIA NA RINHA DE POMBOS! Você ganhou +R$ ${bet}!`;
      } else {
        state.money -= bet;
        state.endDayBaseNet -= bet;
        window.RetroAudio.playDiscrepancy();
        els.enddayStatusMsg.textContent = `🎰 PERDEU NO CASSINO! Seu pombo fugiu com -R$ ${bet}!`;
      }
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      saveProgress(); updateHUD(); renderShop();
    };
    casCard.querySelector('.btn-cas-30').addEventListener('click', () => playCasino(30));
    casCard.querySelector('.btn-cas-75').addEventListener('click', () => playCasino(75));
    els.enddayExtrasBody.appendChild(casCard);

    // 3. Agiota & Lavanderia de Dinheiro
    const finCard = document.createElement('div');
    finCard.className = 'extra-mini-card';
    finCard.innerHTML = `
      <div class="extra-row">
        <span>🏦 <strong>AGIOTA</strong> (Dívida: <strong style="color:#ff857a;">R$ ${state.loanSharkDebt || 0}</strong>)</span>
        <span style="display:flex;gap:4px;">
          <button type="button" class="pixel-btn btn-loan-take" style="font-size:6.5px;padding:3px 6px;">+R$ 200</button>
          ${state.loanSharkDebt > 0 ? `<button type="button" class="pixel-btn primary btn-loan-pay" style="font-size:6.5px;padding:3px 6px;" ${state.money < state.loanSharkDebt ? 'disabled' : ''}>QUITAR</button>` : ''}
        </span>
      </div>
      <div class="extra-row">
        <span>🧺 <strong>LAVANDERIA</strong> (-30% Calor Policial)</span>
        <button type="button" class="pixel-btn btn-launder" style="font-size:6.5px;padding:3px 6px;" ${(state.money < 25 || (state.bmHeat || 0) <= 0) ? 'disabled' : ''}>LAVAR (-R$ 25)</button>
      </div>
    `;
    finCard.querySelector('.btn-loan-take').addEventListener('click', () => {
      state.money += 200;
      state.endDayBaseNet += 200;
      state.loanSharkDebt = (state.loanSharkDebt || 0) + 230;
      window.RetroAudio.playCash();
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '🏦 Agiota entregou +R$ 200! Cuidado com os juros de 15%/dia!';
      saveProgress(); updateHUD(); renderShop();
    });
    const payLoanBtn = finCard.querySelector('.btn-loan-pay');
    if (payLoanBtn) {
      payLoanBtn.addEventListener('click', () => {
        if (state.money < state.loanSharkDebt) return;
        state.money -= state.loanSharkDebt;
        state.endDayBaseNet -= state.loanSharkDebt;
        state.loanSharkDebt = 0;
        window.RetroAudio.playBuy();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🏦 Dívida com o Agiota 100% quitada! Suas pernas estão salvas.';
        saveProgress(); updateHUD(); renderShop();
      });
    }
    finCard.querySelector('.btn-launder').addEventListener('click', () => {
      if (state.money < 25) return;
      state.money -= 25;
      state.endDayBaseNet -= 25;
      state.bmHeat = Math.max(0, (state.bmHeat || 0) - 30);
      window.RetroAudio.playMatchOk();
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '🧺 Dinheiro lavado na Padaria de Fachada! (-30% Calor Policial)';
      saveProgress(); updateHUD(); renderShop();
    });
    els.enddayExtrasBody.appendChild(finCard);

    // 3B. Delação Premiada & Vazamento de Segredos do Governo
    const intelCard = document.createElement('div');
    intelCard.className = 'extra-mini-card';
    intelCard.innerHTML = `
      <strong style="color:#ff8c5a;">🕵️‍♂️ DELAÇÃO PREMIADA &amp; VAZAMENTOS</strong>
      <div class="extra-row">
        <button type="button" class="pixel-btn primary btn-snitch-bandits" style="font-size:6.5px;padding:4px 6px;">🕵️ DELATAR BANDIDOS (0% Calor / +25% GOV / -30% BAND)</button>
        <button type="button" class="pixel-btn warn-btn btn-leak-gov" style="font-size:6.5px;padding:4px 6px;">📰 VAZAR GOVERNO (+R$ 220 / +20% REB / -25% GOV)</button>
      </div>
    `;
    intelCard.querySelector('.btn-snitch-bandits').addEventListener('click', () => {
      state.bmHeat = 0;
      changeFactionRep(25, -30, -5, 0);
      window.RetroAudio.playSiren();
      els.enddayStatusMsg.textContent = '🕵️ DELAÇÃO PREMIADA! Calor Policial zerado e +25% GOV — mas os Bandidos prometeram vingança (-30% BAND)!';
      saveProgress(); updateHUD(); renderShop();
    });
    intelCard.querySelector('.btn-leak-gov').addEventListener('click', () => {
      state.money += 220;
      state.endDayBaseNet += 220;
      state.bmHeat = Math.min(100, (state.bmHeat || 0) + 20);
      changeFactionRep(-25, 5, 20, 0);
      window.RetroAudio.playCash();
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '📰 SEGREDOS VAZADOS AO JORNAL! Você faturou +R$ 220 e +20% ✊ REB, mas o Governo está furioso (-25% GOV)!';
      saveProgress(); updateHUD(); renderShop();
    });
    els.enddayExtrasBody.appendChild(intelCard);

    // 3C. Contrato Semanal Ativo (Semana 2+)
    if (state.weeklyContract) {
      const c = state.weeklyContract;
      const conCard = document.createElement('div');
      conCard.className = 'extra-mini-card';
      conCard.style.borderColor = c.done ? '#78e08f' : '#d6b45c';
      conCard.innerHTML = `
        <strong style="color:${c.done ? '#82f0a9' : '#ffd86b'};">📜 CONTRATO DA SEMANA ${c.week} ${c.done ? '✓ CONCLUÍDO!' : ''}</strong>
        <div class="extra-row" style="margin-top:3px;">
          <span>${c.title} (${c.progress || 0}/${c.target})</span>
          <strong style="color:#82f0a9;">Prêmio: +R$ ${c.reward}</strong>
        </div>
      `;
      els.enddayExtrasBody.appendChild(conCard);
    }

    // 3D. Mapa de 4 Fronteiras (escolha seu posto para o próximo expediente!)
    const frontiers = window.GameData.FRONTIER_POSTS || [];
    if (frontiers.length) {
      const mapCard = document.createElement('div');
      mapCard.className = 'extra-mini-card';
      const curF = getCurrentFrontier();
      mapCard.innerHTML = `<strong style="color:#8ecae6;">🗺️ MAPA DE FRONTEIRAS (POSTO ATUAL: ${curF.name})</strong>`;
      frontiers.forEach(fp => {
        const active = fp.id === curF.id;
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.innerHTML = `
          <span><strong>${fp.name}</strong> · <span style="font-size:13px;color:#b8c7ab;">${fp.desc}</span></span>
          <button type="button" class="pixel-btn ${active ? 'primary' : ''} btn-fp-sel" style="font-size:6px;padding:3px 6px;" ${active ? 'disabled' : ''}>${active ? 'ATUAL' : 'TRANSFERIR'}</button>
        `;
        row.querySelector('.btn-fp-sel').addEventListener('click', () => {
          state.frontierPost = fp.id;
          window.RetroAudio.playStamp();
          els.enddayStatusMsg.textContent = `🗺️ Transferência aprovada! Amanhã você assume o posto: ${fp.name}!`;
          saveProgress();
          renderEnddayExtras();
        });
        mapCard.appendChild(row);
      });
      els.enddayExtrasBody.appendChild(mapCard);
    }

    // 3E. Árvore de Talentos de Prestígio (permanentes entre carreiras!)
    if ((state.prestigeLevel || 0) >= 1 || (state.skillPoints || 0) > 0) {
      const skCard = document.createElement('div');
      skCard.className = 'extra-mini-card';
      skCard.style.borderColor = '#b39ddb';
      skCard.innerHTML = `<strong style="color:#d4b8ff;">🧬 ÁRVORE DE TALENTOS DE PRESTÍGIO (Pontos disponíveis: ${state.skillPoints || 0})</strong>`;
      (window.GameData.PRESTIGE_SKILLS || []).forEach(sk => {
        const owned = hasSkill(sk.id);
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.innerHTML = `
          <span><strong>${sk.name}</strong> · <span style="font-size:13px;color:#d6d0e6;">${sk.desc}</span></span>
          <button type="button" class="pixel-btn ${owned ? 'primary' : ''} btn-sk-buy" style="font-size:6px;padding:3px 6px;" ${(owned || (state.skillPoints || 0) < sk.cost) ? 'disabled' : ''}>${owned ? '✓ ATIVO' : `DESBLOQUEAR (${sk.cost} PT)`}</button>
        `;
        row.querySelector('.btn-sk-buy').addEventListener('click', () => {
          if (owned || (state.skillPoints || 0) < sk.cost) return;
          state.skillPoints -= sk.cost;
          if (!Array.isArray(state.prestigeSkills)) state.prestigeSkills = [];
          state.prestigeSkills.push(sk.id);
          window.RetroAudio.playBuy();
          els.enddayStatusMsg.textContent = `🧬 TALENTO PERMANENTE DESBLOQUEADO: ${sk.name}!`;
          saveProgress();
          renderEnddayExtras();
        });
        skCard.appendChild(row);
      });
      els.enddayExtrasBody.appendChild(skCard);
    }

    // 3F. Calibração Preventiva (Sem. 15+ / Dia 71+ — evita Sabotagem Silenciosa nas ferramentas!)
    if (state.day >= 71) {
      const calCard = document.createElement('div');
      calCard.className = 'extra-mini-card';
      calCard.style.borderColor = '#78c6e0';
      calCard.innerHTML = `
        <div class="extra-row">
          <span>🔧 <strong>CALIBRAÇÃO PREVENTIVA</strong> (evita máquinas mentirosas amanhã!)</span>
          <button type="button" class="pixel-btn primary btn-calib-pay" style="font-size:6px;padding:3px 6px;" ${(state.calibrationPaid || state.money < 35) ? 'disabled' : ''}>${state.calibrationPaid ? '✓ CALIBRADO' : 'CALIBRAR (-R$ 35)'}</button>
        </div>
      `;
      calCard.querySelector('.btn-calib-pay').addEventListener('click', () => {
        if (state.calibrationPaid || state.money < 35) return;
        state.money -= 35;
        state.endDayBaseNet -= 35;
        state.calibrationPaid = true;
        window.RetroAudio.playBuy();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🔧 Técnico calibrou Raio-X e Console CRT — zero sabotagem silenciosa amanhã!';
        saveProgress(); updateHUD(); renderShop();
      });
      els.enddayExtrasBody.appendChild(calCard);
    }

    // 3G. 🕳️ Porão / Alçapão Secreto embaixo do Guichê (dinheiro 100% imune à Receita & -40% Calor!)
    const baseCard = document.createElement('div');
    baseCard.className = 'extra-mini-card';
    baseCard.style.borderColor = '#8d7b68';
    if (!state.hasSecretBasement) {
      baseCard.innerHTML = `
        <div class="extra-row">
          <span>🕳️ <strong>PORÃO SECRETO</strong> (esconde dinheiro da Receita + -40% Calor!)</span>
          <button type="button" class="pixel-btn primary btn-buy-basement" style="font-size:6px;padding:3px 6px;" ${state.money < 320 ? 'disabled' : ''}>CONSTRUIR (-R$ 320)</button>
        </div>
      `;
      baseCard.querySelector('.btn-buy-basement').addEventListener('click', () => {
        if (state.money < 320) return;
        state.money -= 320;
        state.endDayBaseNet -= 320;
        state.hasSecretBasement = true;
        window.RetroAudio.playBuy();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🕳️ ALÇAPÃO SECRETO CONSTRUÍDO! Agora você pode esconder dinheiro imune à Receita Federal!';
        saveProgress(); updateHUD(); renderShop();
      });
    } else {
      baseCard.innerHTML = `
        <div class="extra-row">
          <span>🕳️ <strong>PORÃO SECRETO</strong> · Cofre Oculto: <strong style="color:#82f0a9;">R$ ${state.basementCash || 0}</strong></span>
          <span style="display:flex;gap:4px;">
            <button type="button" class="pixel-btn primary btn-base-dep" style="font-size:6px;padding:3px 5px;" ${state.money < 50 ? 'disabled' : ''}>+GUARDAR R$50</button>
            <button type="button" class="pixel-btn accent btn-base-wdr" style="font-size:6px;padding:3px 5px;" ${(state.basementCash || 0) < 50 ? 'disabled' : ''}>-SACAR R$50</button>
          </span>
        </div>
      `;
      baseCard.querySelector('.btn-base-dep').addEventListener('click', () => {
        if (state.money < 50) return;
        state.money -= 50;
        state.endDayBaseNet -= 50;
        state.basementCash = (state.basementCash || 0) + 50;
        window.RetroAudio.playClick();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress(); updateHUD(); renderShop();
      });
      baseCard.querySelector('.btn-base-wdr').addEventListener('click', () => {
        if ((state.basementCash || 0) < 50) return;
        state.basementCash -= 50;
        state.money += 50;
        state.endDayBaseNet += 50;
        window.RetroAudio.playCash();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress(); updateHUD(); renderShop();
      });
    }
    els.enddayExtrasBody.appendChild(baseCard);

    // 3H. 📻 Rádio Pirata Clandestina (garante dica REAL de Insider Trading na Bolsa amanhã!)
    const radioCard = document.createElement('div');
    radioCard.className = 'extra-mini-card';
    radioCard.style.borderColor = '#e09f3e';
    const hasTip = Boolean(state.insiderTipStock);
    radioCard.innerHTML = `
      <div class="extra-row">
        <span>📻 <strong>RÁDIO PIRATA</strong> (dica real da Bolsa amanhã + +25% Mercado Negro!)</span>
        <button type="button" class="pixel-btn accent btn-pirate-tune" style="font-size:6px;padding:3px 6px;" ${hasTip ? 'disabled' : ''}>${hasTip ? '✓ SINTONIZADA' : 'SINTONIZAR (+6% Calor)'}</button>
      </div>
    `;
    radioCard.querySelector('.btn-pirate-tune').addEventListener('click', () => {
      if (state.insiderTipStock) return;
      const list = window.GameData.STOCK_MARKET_LIST || [{ id: 'burocoin', name: 'BuroCoin' }];
      const chosen = list[Math.floor(Math.random() * list.length)];
      state.insiderTipStock = chosen.id;
      state.pirateRadioBmBoost = true;
      state.bmHeat = Math.min(100, (state.bmHeat || 0) + (state.hasSecretBasement ? 4 : 6));
      window.RetroAudio.playMatchOk();
      els.enddayStatusMsg.textContent = `📻 RÁDIO PIRATA: Informação quente! Amanhã "${chosen.name}" vai DISPARAR +65% na Bolsa!`;
      saveProgress(); updateHUD(); renderShop();
    });
    els.enddayExtrasBody.appendChild(radioCard);

    // 3I. 🐕 Vira-Lata Caramelo / Cão-Polícia na Cabine
    const dogCard = document.createElement('div');
    dogCard.className = 'extra-mini-card';
    dogCard.style.borderColor = '#d4a359';
    const dogLvl = state.guardDogLevel || 0;
    if (dogLvl === 0) {
      dogCard.innerHTML = `
        <div class="extra-row">
          <span>🐕 <strong>VIRA-LATA CARAMELO</strong> (fareja contrabando + +1,2s em duelos!)</span>
          <button type="button" class="pixel-btn primary btn-dog-buy" style="font-size:6px;padding:3px 6px;" ${state.money < 120 ? 'disabled' : ''}>ADOTAR (-R$ 120)</button>
        </div>
      `;
      dogCard.querySelector('.btn-dog-buy').addEventListener('click', () => {
        if (state.money < 120) return;
        state.money -= 120; state.endDayBaseNet -= 120; state.guardDogLevel = 1; state.dogFedToday = true;
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🐕 Vira-Lata Caramelo adotado! Ele já está debaixo do balcão farejando suspeitos!';
        saveProgress(); updateHUD(); renderShop();
      });
    } else {
      dogCard.innerHTML = `
        <div class="extra-row">
          <span>🐕 <strong>${dogLvl >= 2 ? 'CÃO-POLÍCIA (NV.2)' : 'VIRA-LATA (NV.1)'}</strong> · ${state.dogFedToday ? '<span style="color:#82f0a9;">Alimentado</span>' : '<span style="color:#ff857a;">COM FOME!</span>'}</span>
          <span style="display:flex;gap:4px;">
            ${!state.dogFedToday ? `<button type="button" class="pixel-btn primary btn-dog-feed" style="font-size:6px;padding:3px 5px;" ${state.money < 12 ? 'disabled' : ''}>🦴 RAÇÃO (-R$ 12)</button>` : ''}
            ${dogLvl === 1 ? `<button type="button" class="pixel-btn accent btn-dog-up" style="font-size:6px;padding:3px 5px;" ${state.money < 180 ? 'disabled' : ''}>⭐ TREINAR (-R$ 180)</button>` : ''}
          </span>
        </div>
      `;
      const fBtn = dogCard.querySelector('.btn-dog-feed');
      if (fBtn) fBtn.addEventListener('click', () => {
        if (state.money < 12) return;
        state.money -= 12; state.endDayBaseNet -= 12; state.dogFedToday = true;
        window.RetroAudio.playClick(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        saveProgress(); updateHUD(); renderShop();
      });
      const uBtn = dogCard.querySelector('.btn-dog-up');
      if (uBtn) uBtn.addEventListener('click', () => {
        if (state.money < 180) return;
        state.money -= 180; state.endDayBaseNet -= 180; state.guardDogLevel = 2; state.dogFedToday = true;
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🐕 TREINAMENTO CONCLUÍDO! Seu cachorro virou CÃO-POLÍCIA (+1,8s em duelos)!';
        saveProgress(); updateHUD(); renderShop();
      });
    }
    els.enddayExtrasBody.appendChild(dogCard);

    // 3J. 💊 Consumíveis de Emergência & Vícios (Calmante / Pinga)
    const drugCard = document.createElement('div');
    drugCard.className = 'extra-mini-card';
    drugCard.innerHTML = `
      <div class="extra-row">
        <span>💊 <strong>EMERGÊNCIA NO TURNO</strong> (Vício: <strong style="color:${(state.addiction || 0) >= 60 ? '#ff7c74' : '#c9d4be'};">${state.addiction || 0}%</strong>)</span>
        <span style="display:flex;gap:4px;">
          <button type="button" class="pixel-btn primary btn-buy-pill" style="font-size:6px;padding:3px 5px;" ${state.money < 28 ? 'disabled' : ''}>💊 CALMANTE R$28 (${state.pills || 0})</button>
          <button type="button" class="pixel-btn accent btn-buy-booze" style="font-size:6px;padding:3px 5px;" ${state.money < 25 ? 'disabled' : ''}>🥃 PINGA R$25 (${state.booze || 0})</button>
        </span>
      </div>
    `;
    drugCard.querySelector('.btn-buy-pill').addEventListener('click', () => {
      if (state.money < 28) return;
      state.money -= 28; state.endDayBaseNet -= 28; state.pills = (state.pills || 0) + 1;
      window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      saveProgress(); updateHUD(); renderShop();
    });
    drugCard.querySelector('.btn-buy-booze').addEventListener('click', () => {
      if (state.money < 25) return;
      state.money -= 25; state.endDayBaseNet -= 25; state.booze = (state.booze || 0) + 1;
      window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      saveProgress(); updateHUD(); renderShop();
    });
    els.enddayExtrasBody.appendChild(drugCard);

    // 3K. 🔨 Leilão Clandestino de Contrabandos Confiscados
    if (Array.isArray(state.auctionQueue) && state.auctionQueue.length > 0) {
      const item = state.auctionQueue[0];
      const aucCard = document.createElement('div');
      aucCard.className = 'extra-mini-card';
      aucCard.style.borderColor = '#e69f5c';
      aucCard.innerHTML = `
        <strong style="color:#ffd86b;">🔨 LEILÃO CLANDESTINO (${state.auctionQueue.length} na fila)</strong>
        <div class="extra-row" style="margin-top:3px;">
          <span>${item.icon} <strong>${item.name}</strong> · Lance atual: <strong style="color:#82f0a9;">R$ ${item.bid}</strong></span>
          <span style="display:flex;gap:4px;">
            <button type="button" class="pixel-btn accent btn-auc-push" style="font-size:6px;padding:3px 5px;">📈 PEDIR MAIS</button>
            <button type="button" class="pixel-btn primary btn-auc-sell" style="font-size:6px;padding:3px 5px;">🔨 BATER MARTELO</button>
          </span>
        </div>
      `;
      aucCard.querySelector('.btn-auc-push').addEventListener('click', () => {
        const failChance = 0.22 + (item.round || 0) * 0.18;
        if (Math.random() < failChance) {
          state.auctionQueue.shift();
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 10);
          window.RetroAudio.playSiren();
          els.enddayStatusMsg.textContent = `🔨 LEILÃO MELOU! O comprador fugiu com medo da polícia (+10% Calor)!`;
        } else {
          item.round = (item.round || 0) + 1;
          item.bid = Math.round(item.bid * 1.45);
          window.RetroAudio.playClick();
          els.enddayStatusMsg.textContent = `🔨 LANCE SUBIU! Colecionador maluco ofereceu R$ ${item.bid} por ${item.name}!`;
        }
        saveProgress(); renderShop();
      });
      aucCard.querySelector('.btn-auc-sell').addEventListener('click', () => {
        state.auctionQueue.shift();
        state.money += item.bid; state.endDayBaseNet += item.bid;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 6);
        window.RetroAudio.playCash();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = `🔨 VENDIDO NO LEILÃO! ${item.name} arrematado por +R$ ${item.bid}!`;
        saveProgress(); updateHUD(); renderShop();
      });
      els.enddayExtrasBody.appendChild(aucCard);
    }

    // 3L. 👷 Equipe de Apoio Incompetente (Salário diário real!)
    const staffCard = document.createElement('div');
    staffCard.className = 'extra-mini-card';
    staffCard.innerHTML = '<strong style="color:#9ad1d4;">👷 EQUIPE DE APOIO NO GUICHÊ</strong>';
    (window.GameData.STAFF_CATALOG || []).forEach(st => {
      const hired = Array.isArray(state.hiredStaff) && state.hiredStaff.includes(st.id);
      const row = document.createElement('div');
      row.className = 'extra-row';
      row.innerHTML = `
        <span>${st.icon} <strong>${st.name}</strong> (R$${st.dailyWage}/dia) · <span style="font-size:12.5px;color:#b8c7ab;">${st.desc}</span></span>
        <button type="button" class="pixel-btn ${hired ? 'warn-btn' : 'primary'} btn-st-toggle" style="font-size:6px;padding:3px 6px;">${hired ? 'DEMITIR' : 'CONTRATAR'}</button>
      `;
      row.querySelector('.btn-st-toggle').addEventListener('click', () => {
        if (!Array.isArray(state.hiredStaff)) state.hiredStaff = [];
        if (hired) state.hiredStaff = state.hiredStaff.filter(x => x !== st.id);
        else state.hiredStaff.push(st.id);
        window.RetroAudio.playClick();
        saveProgress(); renderShop();
      });
      staffCard.appendChild(row);
    });
    els.enddayExtrasBody.appendChild(staffCard);

    // 3M. 🏛️ Candidatura a Chefe de Setor (Poder de Veto Diário!)
    if (state.day >= 25 || (state.prestigeLevel || 0) >= 1) {
      const chiefCard = document.createElement('div');
      chiefCard.className = 'extra-mini-card';
      chiefCard.style.borderColor = '#ffd86b';
      if (state.sectorChief) {
        chiefCard.innerHTML = '<div style="color:#ffd86b;font-size:13.5px;">🏛️ <strong>CHEFE DE SETOR ELEITO!</strong> Você tem <strong>1 Veto Executivo por manhã</strong> no Briefing!</div>';
      } else {
        const canRun = state.money >= 450 && (state.govRep || 0) >= 60;
        chiefCard.innerHTML = `
          <div class="extra-row">
            <span>🏛️ <strong>ELEIÇÃO: CHEFE DE SETOR</strong> (1 Veto diário · req. 60% GOV)</span>
            <button type="button" class="pixel-btn primary btn-run-chief" style="font-size:6px;padding:3px 6px;" ${!canRun ? 'disabled' : ''}>CANDIDATAR (-R$ 450)</button>
          </div>
        `;
        chiefCard.querySelector('.btn-run-chief').addEventListener('click', () => {
          if (!canRun) return;
          state.money -= 450; state.endDayBaseNet -= 450; state.sectorChief = true;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🏛️ ELEITO CHEFE DE SETOR! Agora você pode VETAR eventos/decretos ruins toda manhã!';
          saveProgress(); updateHUD(); renderShop();
        });
      }
      els.enddayExtrasBody.appendChild(chiefCard);
    }

    // 3N. ⚖️ Recurso de Multas, 🏥 Médico (Visão Turva), 🔑 Cofres, 💼 Cartel, 🏦 Seguro, 🌙 Turno da Madrugada & 👑 Conselho Supremo
    const advBox = document.createElement('div');
    advBox.className = 'extra-mini-card';
    advBox.style.borderColor = '#7ec8e3';
    const lawLoophole = Array.isArray(state.activeLaws) && state.activeLaws.length >= 2;
    advBox.innerHTML = `
      <strong style="color:#9ad1d4;">⚖️ OPERAÇÕES AVANÇADAS DE PÓS-GAME ${lawLoophole ? '· 🧬 BRECHA JURÍDICA ATIVA (+10%)' : ''}</strong>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
        ${state.finesToday > 0 ? `<button type="button" class="pixel-btn accent btn-adv-appeal" style="font-size:6px;padding:3px 5px;" ${state.money < 20 ? 'disabled' : ''}>⚖️ RECORRER MULTAS R$${state.finesToday} (-R$20)</button>` : ''}
        ${state.injuredBlur ? `<button type="button" class="pixel-btn primary btn-adv-doc" style="font-size:6px;padding:3px 5px;" ${state.money < 40 ? 'disabled' : ''}>🏥 CURAR VISÃO TURVA (-R$40)</button>` : ''}
        ${(state.criminalVaultKeys || 0) > 0 ? `<button type="button" class="pixel-btn accent btn-adv-vault" style="font-size:6px;padding:3px 5px;">🔑 ABRIR COFRE DE CRIMINOSO (${state.criminalVaultKeys})</button>` : ''}
        <button type="button" class="pixel-btn warn-btn btn-adv-cartel" style="font-size:6px;padding:3px 5px;" ${state.cartelActiveToday ? 'disabled' : ''}>${state.cartelActiveToday ? '✓ CARTEL ATIVO' : '💼 CARTEL GUICHÊS (+R$8/pessoa)'}</button>
        <button type="button" class="pixel-btn ${state.hasHealthInsurance ? 'warn-btn' : 'primary'} btn-adv-ins" style="font-size:6px;padding:3px 5px;">${state.hasHealthInsurance ? '🏦 CANCELAR SEGURO' : '🏦 PLANO SAÚDE (R$35/sem)'}</button>
        ${state.day >= 15 ? `<button type="button" class="pixel-btn accent btn-adv-night" style="font-size:6px;padding:3px 5px;">🌙 TURNO DA MADRUGADA (2,5×)</button>` : ''}
      </div>
    `;
    const appealBtn = advBox.querySelector('.btn-adv-appeal');
    if (appealBtn) appealBtn.addEventListener('click', () => {
      if (state.money < 20) return;
      state.money -= 20; state.endDayBaseNet -= 20;
      const winChance = lawLoophole ? 0.65 : 0.55;
      if (Math.random() < winChance) {
        const refund = state.finesToday;
        state.finesToday = 0; state.money += refund; state.endDayBaseNet += refund;
        window.RetroAudio.playCash();
        els.enddayStatusMsg.textContent = `⚖️ RECURSO VENCIDO! Juiz anulou suas multas (+R$ ${refund} devolvidos)!`;
      } else {
        const extra = Math.round(state.finesToday * 0.5);
        state.money -= extra; state.endDayBaseNet -= extra;
        window.RetroAudio.playDiscrepancy();
        els.enddayStatusMsg.textContent = `⚖️ JUIZ DE MAU HUMOR! Recurso negado + multa extra de -R$ ${extra}!`;
      }
      els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderShop();
    });
    const docBtn = advBox.querySelector('.btn-adv-doc');
    if (docBtn) docBtn.addEventListener('click', () => {
      if (state.money < 40) return;
      state.money -= 40; state.endDayBaseNet -= 40; state.injuredBlur = false;
      document.body.classList.remove('injured-blur');
      window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '🏥 Médico curou sua sequela de tiro — visão 100% nítida de novo!';
      saveProgress(); updateHUD(); renderShop();
    });
    const vaultBtn = advBox.querySelector('.btn-adv-vault');
    if (vaultBtn) vaultBtn.addEventListener('click', () => {
      if ((state.criminalVaultKeys || 0) <= 0) return;
      state.criminalVaultKeys--;
      if (Math.random() < 0.65) {
        const loot = 180 + Math.floor(Math.random() * 140);
        state.money += loot; state.endDayBaseNet += loot;
        window.RetroAudio.playCash();
        els.enddayStatusMsg.textContent = `🔑 COFRE ABERTO! Você achou barras de ouro e dinheiro vivo: +R$ ${loot}!`;
      } else {
        state.health = Math.max(10, state.health - 15);
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 20);
        window.RetroAudio.playSiren();
        els.enddayStatusMsg.textContent = '🔑 ARMADILHA NO COFRE! Gás de tinta + alarme policial (-15% ❤️, +20% Calor)!';
      }
      els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderShop();
    });
    advBox.querySelector('.btn-adv-cartel').addEventListener('click', () => {
      state.cartelActiveToday = true;
      window.RetroAudio.playClick();
      els.enddayStatusMsg.textContent = '💼 CARTEL DOS GUICHÊS ATIVO! Amanhã você fatura +R$ 8 ilegais por cidadão (risco de delação!).';
      saveProgress(); renderShop();
    });
    advBox.querySelector('.btn-adv-ins').addEventListener('click', () => {
      state.hasHealthInsurance = !state.hasHealthInsurance;
      window.RetroAudio.playClick();
      saveProgress(); renderShop();
    });
    const nightBtn = advBox.querySelector('.btn-adv-night');
    if (nightBtn) nightBtn.addEventListener('click', () => {
      state.nightShiftMode = true;
      state.sanity = Math.max(10, state.sanity - 15);
      window.RetroAudio.playSiren();
      startDay();
    });
    els.enddayExtrasBody.appendChild(advBox);

    // 3O. 👑 Conselho Supremo de Burocrátia (Decretos Nacionais!) & 📜 Missão Secreta de Facção
    if (state.sectorChief || (state.prestigeLevel || 0) >= 2) {
      const supCard = document.createElement('div');
      supCard.className = 'extra-mini-card';
      supCard.style.borderColor = '#ffd86b';
      supCard.innerHTML = `<strong style="color:#ffd86b;">👑 CONSELHO SUPREMO (DECRETO NACIONAL ATIVO: ${state.nationalDecree || 'Nenhum'})</strong>`;
      (window.AdvancedSystems ? window.AdvancedSystems.NATIONAL_DECREES : []).forEach(dec => {
        const active = state.nationalDecree === dec.id;
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.innerHTML = `<span>${dec.icon} <strong>${dec.name}</strong> · ${dec.desc}</span><button type="button" class="pixel-btn ${active ? 'primary' : ''} btn-dec-pick" style="font-size:5.5px;padding:3px 5px;" ${active ? 'disabled' : ''}>${active ? 'ATIVO' : 'DECRETAR'}</button>`;
        row.querySelector('.btn-dec-pick').addEventListener('click', () => {
          state.nationalDecree = dec.id; window.RetroAudio.playStamp(); saveProgress(); renderShop();
        });
        supCard.appendChild(row);
      });
      els.enddayExtrasBody.appendChild(supCard);
    }

    // 3P. 🚗 Veículo, 🎓 Cursos, 🍽️ Dieta, 🏠 Inquilino, 🏥 Farmácia, 🎰 Loteria, 🧾 Consignado, 💼 Subornar Jornal & 🤖 Estagiário
    const lifeCard = document.createElement('div');
    lifeCard.className = 'extra-mini-card';
    lifeCard.style.borderColor = '#a8d5a2';
    const vehs = (window.AdvancedSystems && window.AdvancedSystems.VEHICLE_TIERS) || [];
    const curVeh = vehs[state.vehicleLevel || 0] || { icon: '🚶', name: 'A Pé' };
    const nextVeh = vehs[(state.vehicleLevel || 0) + 1] || null;
    lifeCard.innerHTML = `
      <strong style="color:#a8d5a2;">🚗 VIDA, FINANÇAS &amp; ESTAGIÁRIO</strong>
      <div class="extra-row" style="margin-top:3px;">
        <span>${curVeh.icon} <strong>${curVeh.name}</strong></span>
        ${nextVeh ? `<button type="button" class="pixel-btn primary btn-veh-up" style="font-size:5.5px;padding:3px 5px;" ${state.money < nextVeh.cost ? 'disabled' : ''}>${nextVeh.icon} ${nextVeh.name} (-R$${nextVeh.cost})</button>` : '<span style="color:#ffd86b;font-size:12px;">MAX</span>'}
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
        <button type="button" class="pixel-btn btn-diet-cycle" style="font-size:5.5px;padding:3px 5px;">🍽️ DIETA: ${(state.dietTier || 'pf').toUpperCase()}</button>
        <button type="button" class="pixel-btn accent btn-lottery-play" style="font-size:5.5px;padding:3px 5px;" ${state.money < 15 ? 'disabled' : ''}>🎰 LOTERIA (-R$15)</button>
        <button type="button" class="pixel-btn primary btn-fam-med" style="font-size:5.5px;padding:3px 5px;" ${state.money < 22 ? 'disabled' : ''}>💊 REMÉDIO FAMÍLIA (-R$22)</button>
        <button type="button" class="pixel-btn btn-gov-loan" style="font-size:5.5px;padding:3px 5px;" ${(state.govLoan || 0) > 0 ? 'disabled' : ''}>🧾 CONSIGNADO (+R$150)</button>
        <button type="button" class="pixel-btn warn-btn btn-bribe-news" style="font-size:5.5px;padding:3px 5px;" ${(state.bribeNewspaperNext || state.money < 75) ? 'disabled' : ''}>${state.bribeNewspaperNext ? '✓ JORNAL PAGO' : '💼 SUBORNAR JORNAL (-R$75)'}</button>
        <button type="button" class="pixel-btn ${state.hasIntern ? 'warn-btn' : 'primary'} btn-intern-toggle" style="font-size:5.5px;padding:3px 5px;">${state.hasIntern ? '🤖 DEMITIR ESTAGIÁRIO' : '🤖 CONTRATAR ESTAGIÁRIO'}</button>
        ${(state.houseLevel || 0) >= 2 ? `<button type="button" class="pixel-btn ${state.hasTenant ? 'warn-btn' : 'primary'} btn-tenant-toggle" style="font-size:5.5px;padding:3px 5px;">${state.hasTenant ? '🏠 DISPENSAR INQUILINO' : '🏠 ALUGAR QUARTO (+R$25/d)'}</button>` : ''}
        <button type="button" class="pixel-btn btn-course-read" style="font-size:5.5px;padding:3px 5px;" ${(Array.isArray(state.courses) && state.courses.includes('speed_read')) || state.money < 140 ? 'disabled' : ''}>🎓 CURSO LEITURA (-R$140)</button>
        <button type="button" class="pixel-btn btn-short-buro" style="font-size:5.5px;padding:3px 5px;" ${state.money < 30 ? 'disabled' : ''}>📉 SHORT BUROCOIN (-R$30)</button>
      </div>
    `;
    const vBtn = lifeCard.querySelector('.btn-veh-up');
    if (vBtn && nextVeh) vBtn.addEventListener('click', () => {
      if (state.money < nextVeh.cost) return;
      state.money -= nextVeh.cost; state.endDayBaseNet -= nextVeh.cost; state.vehicleLevel = nextVeh.level;
      window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderShop();
    });
    lifeCard.querySelector('.btn-diet-cycle').addEventListener('click', () => {
      const order = ['miojo', 'pf', 'banquete'];
      state.dietTier = order[(order.indexOf(state.dietTier || 'pf') + 1) % 3];
      window.RetroAudio.playClick(); saveProgress(); renderShop();
    });
    lifeCard.querySelector('.btn-lottery-play').addEventListener('click', () => {
      if (state.money < 15) return;
      state.money -= 15; state.endDayBaseNet -= 15;
      if (Math.random() < 0.14) {
        state.money += 220; state.endDayBaseNet += 220; window.RetroAudio.playCash();
        els.enddayStatusMsg.textContent = '🎰 JACKPOT NA MEGA-CARIMBO!! Você ganhou +R$ 220!';
      } else {
        window.RetroAudio.playPaperDrop();
        els.enddayStatusMsg.textContent = '🎰 Bilhete raspado: "Tente outra vez, contribuinte!" (-R$ 15)';
      }
      els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderShop();
    });
    lifeCard.querySelector('.btn-fam-med').addEventListener('click', () => {
      if (state.money < 22) return;
      const sickest = state.family.filter(m => !m.lost).sort((a, b) => a.comfort - b.comfort)[0];
      if (!sickest) return;
      state.money -= 22; state.endDayBaseNet -= 22; sickest.comfort = Math.min(100, sickest.comfort + 25);
      window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = `💊 Remédio específico dado para ${sickest.name} (+25% Conforto)!`;
      saveProgress(); updateHUD(); renderFamilyPanel(); renderShop();
    });
    lifeCard.querySelector('.btn-gov-loan').addEventListener('click', () => {
      if ((state.govLoan || 0) > 0) return;
      state.money += 150; state.endDayBaseNet += 150; state.govLoan = 160;
      window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '🧾 Consignado aprovado (+R$ 150! Desconto automático de R$ 25/dia).';
      saveProgress(); updateHUD(); renderShop();
    });
    lifeCard.querySelector('.btn-bribe-news').addEventListener('click', () => {
      if (state.bribeNewspaperNext || state.money < 75) return;
      state.money -= 75; state.endDayBaseNet -= 75; state.bribeNewspaperNext = true;
      window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '💼 Editor do Diário do Carimbo subornado! Próxima manchete grave terá punição cortada pela metade!';
      saveProgress(); updateHUD(); renderShop();
    });
    lifeCard.querySelector('.btn-intern-toggle').addEventListener('click', () => {
      state.hasIntern = !state.hasIntern; window.RetroAudio.playClick(); saveProgress(); renderShop();
    });
    const tenBtn = lifeCard.querySelector('.btn-tenant-toggle');
    if (tenBtn) tenBtn.addEventListener('click', () => {
      state.hasTenant = !state.hasTenant; window.RetroAudio.playClick(); saveProgress(); renderShop();
    });
    lifeCard.querySelector('.btn-course-read').addEventListener('click', () => {
      if (state.money < 140) return;
      state.money -= 140; state.endDayBaseNet -= 140;
      if (!Array.isArray(state.courses)) state.courses = [];
      state.courses.push('speed_read');
      window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayStatusMsg.textContent = '🎓 Curso de Leitura Dinâmica concluído! Relógio do turno 10% mais lento para sempre!';
      saveProgress(); updateHUD(); renderShop();
    });
    lifeCard.querySelector('.btn-short-buro').addEventListener('click', () => {
      if (state.money < 30) return;
      state.money -= 30; state.endDayBaseNet -= 30;
      if (Math.random() < 0.5) {
        state.money += 68; state.endDayBaseNet += 68; window.RetroAudio.playCash();
        els.enddayStatusMsg.textContent = '📉 SHORT VENCEDOR! BuroCoin despencou e você faturou +R$ 68!';
      } else {
        window.RetroAudio.playDiscrepancy();
        els.enddayStatusMsg.textContent = '📉 SHORT PERDIDO! BuroCoin subiu e você perdeu R$ 30!';
      }
      els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderShop();
    });
    els.enddayExtrasBody.appendChild(lifeCard);

    // 4. Modo Prestígio (Dia 50+ / Semana 10+)
    if (state.day >= 50) {
      const presCard = document.createElement('div');
      presCard.className = 'extra-mini-card';
      presCard.style.borderColor = '#ffd86b';
      presCard.innerHTML = `
        <div class="extra-row">
          <span style="color:#ffd86b;">🏆 <strong>MODO PRESTÍGIO (DIRETOR)</strong>: +25% salário + 2 Pontos de Talento!</span>
          <button type="button" class="pixel-btn primary btn-prestige-go" style="font-size:6.5px;padding:4px 7px;">SUBIR DE CARGO</button>
        </div>
      `;
      presCard.querySelector('.btn-prestige-go').addEventListener('click', () => {
        const nextP = (state.prestigeLevel || 0) + 1;
        const savedAch = [...(state.achievements || [])];
        const savedSkills = [...(state.prestigeSkills || [])];
        const nextSkillPts = (state.skillPoints || 0) + 2;
        const savedFrontier = state.frontierPost || 'central';
        const savedGen = state.generation || 1;
        resetCareer();
        state.prestigeLevel = nextP;
        state.achievements = savedAch;
        state.prestigeSkills = savedSkills;
        state.skillPoints = nextSkillPts;
        state.frontierPost = savedFrontier;
        state.generation = savedGen;
        state.money = 100 + nextP * 50;
        unlockAchievement('prestige_1');
        saveProgress();
        openMorningFlow();
      });
      els.enddayExtrasBody.appendChild(presCard);
    }
  }

  function renderEnddayDrama() {
    if (!els.enddayDramaBox) return;
    els.enddayDramaBox.classList.add('hidden');
    els.enddayDramaBox.innerHTML = '';

    // 0A. ⏳ Efeitos Atrasados (🪤 Armadilha da Corregedoria + 🦋 Efeito Borboleta) vencidos hoje!
    const dueIdx = Array.isArray(state.delayedConsequences)
      ? state.delayedConsequences.findIndex(ev => ev && state.day >= ev.dueDay)
      : -1;
    if (dueIdx >= 0) {
      const ev = state.delayedConsequences.splice(dueIdx, 1)[0];
      let extraLog = '';
      if (ev.kind === 'sting_bribe') {
        const confiscate = Math.max(40, Math.round(Math.max(0, state.money) * 0.4));
        state.money -= confiscate;
        state.endDayBaseNet -= confiscate;
        if (ev.loseUpgrade && Array.isArray(state.boughtUpgrades) && state.boughtUpgrades.length > 0) {
          const lost = state.boughtUpgrades.pop();
          extraLog = ` Equipamento apreendido: ${lost.toUpperCase()}!`;
        }
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + (ev.heatDelta || 30));
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        extraLog = ` Confisco: -R$ ${confiscate}!${extraLog}`;
      } else if (ev.salaryCutDays) {
        state.salaryCutDays = (state.salaryCutDays || 0) + ev.salaryCutDays;
      } else if (ev.penaltyMoney) {
        state.money -= ev.penaltyMoney;
        state.endDayBaseNet -= ev.penaltyMoney;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + (ev.heatDelta || 0));
        els.ledgerTotal.textContent = `R$ ${state.money}`;
      }
      window.RetroAudio.playSiren();
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `<strong>${ev.title}</strong> ${ev.desc}${extraLog}`;
      saveProgress();
      return;
    }

    // 0B. 📂 Auditoria Retroativa do Tribunal de Contas (Sem. 14+ / Dia 66+ se houver histórico de sujeira!)
    const hasPastDirt = (state.totalBribesAccepted || 0) > 0 || (state.rebelRep || 0) > 0 || (state.bmHeat || 0) >= 20;
    if (state.day >= 66 && hasPastDirt && Math.random() < 0.22) {
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `
        <strong>📂 AUDITORIA RETROATIVA (FANTASMA DO PASSADO):</strong> O Tribunal descobriu sujeira sua de dias atrás (subornos/mercado negro)! Escolha como apagar o dossiê:
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px;">
          <button type="button" id="btn-retro-bribe" class="pixel-btn primary" style="font-size:6.5px;padding:4px 7px;" ${state.money < 260 ? 'disabled' : ''}>💰 SILÊNCIO (-R$ 260)</button>
          <button type="button" id="btn-retro-gear" class="pixel-btn accent" style="font-size:6.5px;padding:4px 7px;" ${(!state.boughtUpgrades || state.boughtUpgrades.length === 0) ? 'disabled' : ''}>📦 ENTREGAR 1 EQUIPAMENTO</button>
          <button type="button" id="btn-retro-house" class="pixel-btn warn-btn" style="font-size:6.5px;padding:4px 7px;">🏠 SOFRER SANÇÃO (-1 Casa / -30% ❤️🧠)</button>
        </div>
      `;
      els.enddayDramaBox.querySelector('#btn-retro-bribe').addEventListener('click', () => {
        if (state.money < 260) return;
        state.money -= 260;
        state.endDayBaseNet -= 260;
        state.bmHeat = Math.max(0, (state.bmHeat || 0) - 20);
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayDramaBox.innerHTML = '✓ Dossiê queimado por R$ 260. Ninguém viu nada.';
        saveProgress(); updateHUD();
      });
      els.enddayDramaBox.querySelector('#btn-retro-gear').addEventListener('click', () => {
        if (!state.boughtUpgrades || !state.boughtUpgrades.length) return;
        const lost = state.boughtUpgrades.pop();
        els.enddayDramaBox.innerHTML = `📦 Você entregou <strong>${lost.toUpperCase()}</strong> ao Tribunal para abafar o processo!`;
        saveProgress(); renderShop();
      });
      els.enddayDramaBox.querySelector('#btn-retro-house').addEventListener('click', () => {
        if ((state.houseLevel || 0) > 0) state.houseLevel--;
        state.health = Math.max(10, state.health - 30);
        state.sanity = Math.max(10, state.sanity - 30);
        els.enddayDramaBox.innerHTML = '⚖️ Sanção aplicada: imóvel rebaixado e -30% Saúde/Sanidade!';
        saveProgress(); updateHUD(); renderFamilyPanel();
      });
      return;
    }

    // 0C. 🧾 Imposto de Renda do Oficial (Toda Sexta-Feira: fim de semana!)
    if (state.day > 1 && ((state.day - 1) % 5 === 0) && state.money > 40) {
      const taxDue = Math.max(15, Math.round(state.money * 0.18));
      const auditRisk = Math.min(80, 25 + Math.round((state.bmHeat || 0) * 0.5));
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `
        <strong>🧾 IMPOSTO DE RENDA SEMANAL DO OFICIAL:</strong> O Leão quer 18% do seu caixa visível (dinheiro no Porão Secreto é invisível!):
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px;">
          <button type="button" id="btn-ir-pay" class="pixel-btn primary" style="font-size:6.5px;padding:4px 7px;">💰 DECLARAR TUDO (-R$ ${taxDue} / +6% GOV)</button>
          <button type="button" id="btn-ir-evade" class="pixel-btn warn-btn" style="font-size:6.5px;padding:4px 7px;">🕶️ SONEGAR (R$ 0 · Malha Fina ${auditRisk}%)</button>
        </div>
      `;
      els.enddayDramaBox.querySelector('#btn-ir-pay').addEventListener('click', () => {
        state.money -= taxDue; state.endDayBaseNet -= taxDue;
        changeFactionRep(6, 0);
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayDramaBox.innerHTML = `✓ Imposto pago (-R$ ${taxDue}). O Leão rugiu satisfeito (+6% GOV).`;
        saveProgress(); updateHUD();
      });
      els.enddayDramaBox.querySelector('#btn-ir-evade').addEventListener('click', () => {
        if (Math.random() * 100 < auditRisk) {
          const fine = Math.max(30, Math.round(state.money * 0.35));
          state.money -= fine; state.endDayBaseNet -= fine;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 20);
          window.RetroAudio.playSiren();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayDramaBox.innerHTML = `🚨 MALHA FINA! Você foi pego sonegando: multa de <strong>-R$ ${fine}</strong> e +20% Calor!`;
        } else {
          window.RetroAudio.playCash();
          els.enddayDramaBox.innerHTML = '🕶️ SONEGAÇÃO BEM-SUCEDIDA! A Receita acreditou que você vive de miojo (R$ 0 pago)!';
        }
        saveProgress(); updateHUD();
      });
      return;
    }

    // 0. Plebiscito de Leis Permanentes (a cada 5 semanas: Dia 25, 50, 75...)
    const lawsPool = window.GameData.PLEBISCITE_LAWS || [];
    const plebIdx = Math.floor((state.day - 1) / 25);
    const pendingLaw = (state.day >= 25 && state.day % 25 === 0 && lawsPool[plebIdx % lawsPool.length]) || null;
    if (pendingLaw && !hasLaw(pendingLaw.id) && !hasLaw(pendingLaw.pairId)) {
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `
        <strong>📜 PLEBISCITO OFICIAL (SEU VOTO DECIDE A LEI PERMANENTE!):</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="btn-law-a" class="pixel-btn primary" style="font-size:6.5px;padding:5px 7px;">${pendingLaw.title}: ${pendingLaw.desc}</button>
          <button type="button" id="btn-law-b" class="pixel-btn accent" style="font-size:6.5px;padding:5px 7px;">${pendingLaw.pairTitle}: ${pendingLaw.pairDesc}</button>
        </div>
      `;
      const pickLaw = (lawId, title) => {
        if (!Array.isArray(state.activeLaws)) state.activeLaws = [];
        state.activeLaws.push(lawId);
        els.enddayDramaBox.innerHTML = `✅ LEI SANCIONADA PERMANENTEMENTE: <strong>${title}</strong>!`;
        saveProgress();
      };
      els.enddayDramaBox.querySelector('#btn-law-a').addEventListener('click', () => pickLaw(pendingLaw.id, pendingLaw.title));
      els.enddayDramaBox.querySelector('#btn-law-b').addEventListener('click', () => pickLaw(pendingLaw.pairId, pendingLaw.pairTitle));
      return;
    }

    // 1. Auditoria da Receita Federal (a cada 4 semanas com Calor Policial alto!)
    if (state.day % 20 === 0 && (state.bmHeat || 0) >= 35 && state.money > 60) {
      const taxConfiscate = Math.round(state.money * 0.3);
      state.money -= taxConfiscate;
      state.endDayBaseNet -= taxConfiscate;
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `<strong>🕵️ AUDITORIA DA RECEITA FEDERAL!</strong> Dinheiro não lavado detectado (Calor ${state.bmHeat}%) — confisco imediato de <strong>-R$ ${taxConfiscate}</strong>! Use a Lavanderia!`;
      return;
    }

    // 2. Sequestro de Membro da Família (Bandidos furiosos <= 15% a partir do Dia 8!)
    const kidnapTarget = state.day >= 8 && state.outlawRep <= 15 && Math.random() < 0.4
      ? state.family.find(m => !m.lost)
      : null;
    if (kidnapTarget) {
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `
        <strong>🚨 SEQUESTRO!</strong> Os Bandidos sequestraram <strong>${kidnapTarget.icon} ${kidnapTarget.role} ${kidnapTarget.name}</strong>!
        <div style="display:flex;gap:6px;">
          <button type="button" id="btn-ransom-pay" class="pixel-btn primary" style="font-size:7px;padding:5px 8px;" ${state.money < 90 ? 'disabled' : ''}>PAGAR RESGATE (-R$ 90)</button>
          <button type="button" id="btn-ransom-skip" class="pixel-btn warn-btn" style="font-size:7px;padding:5px 8px;">FINGIR QUE NÃO CONHECE</button>
        </div>
      `;
      els.enddayDramaBox.querySelector('#btn-ransom-pay').addEventListener('click', () => {
        if (state.money < 90) return;
        state.money -= 90;
        state.endDayBaseNet -= 90;
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayDramaBox.innerHTML = `✓ Resgate pago! ${kidnapTarget.name} voltou para casa intacto(a).`;
        saveProgress(); updateHUD(); renderShop();
      });
      els.enddayDramaBox.querySelector('#btn-ransom-skip').addEventListener('click', () => {
        kidnapTarget.lost = true;
        kidnapTarget.comfort = 0;
        state.sanity = Math.max(5, state.sanity - 15);
        els.enddayDramaBox.innerHTML = `☠️ Você ignorou o resgate! ${kidnapTarget.name} desapareceu (-15% Sanidade).`;
        saveProgress(); updateHUD(); renderFamilyPanel();
      });
      return;
    }

    // 3. Tribunal Burocrático (quando termina o dia com 4+ advertências!)
    if (state.citationsToday >= 4) {
      els.enddayDramaBox.classList.remove('hidden');
      els.enddayDramaBox.innerHTML = `
        <strong>⚖️ TRIBUNAL BUROCRÁTICO!</strong> Você acumulou ${state.citationsToday} advertências hoje! O Juiz exige explicação:
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="btn-trib-blame" class="pixel-btn" style="font-size:7px;padding:5px 7px;">CULPAR ESTAGIÁRIO (-5% GOV)</button>
          <button type="button" id="btn-trib-bribe" class="pixel-btn warn-btn" style="font-size:7px;padding:5px 7px;" ${state.money < 55 ? 'disabled' : ''}>SUBORNAR JUIZ (-R$ 55)</button>
        </div>
      `;
      els.enddayDramaBox.querySelector('#btn-trib-blame').addEventListener('click', () => {
        changeFactionRep(-5, 0);
        els.enddayDramaBox.innerHTML = '⚖️ O Juiz aceitou culpar o estagiário do Guichê 05! Você escapou da multa extra (-5% GOV).';
      });
      els.enddayDramaBox.querySelector('#btn-trib-bribe').addEventListener('click', () => {
        if (state.money < 55) return;
        state.money -= 55;
        state.endDayBaseNet -= 55;
        changeFactionRep(8, 0);
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayDramaBox.innerHTML = '⚖️ Juiz embolsou R$ 55 e arquivou o processo com elogios (+8% GOV)!';
        saveProgress(); updateHUD(); renderShop();
      });
    }
  }

  // --- LOJA DE EQUIPAMENTOS + CONSUMÍVEIS NO FIM DO DIA ---
  function renderShop() {
    renderBlackMarketStash();
    renderEnddayExtras();
    const nextDay = state.day;
    const unlockedNext = getUnlockedUpgrades(nextDay);
    els.shopItemsList.innerHTML = '';

    // 1. Consumíveis repetíveis (só mostra Munição se já tiver a Gaveta do Revólver!)
    const visibleConsumables = window.GameData.CONSUMABLES_CATALOG.filter(item => {
      if (item.id === 'ammo' && !unlockedNext.has('gun_drawer')) return false;
      if (item.id === 'gas_canister' && !unlockedNext.has('gas_chamber')) return false;
      if (item.id === 'ink' && nextDay < 106) return false;
      if (item.id === 'medkit' && nextDay < 2 && state.health >= 100) return false;
      return true;
    });

    if (visibleConsumables.length > 0) {
      const consHeader = document.createElement('div');
      consHeader.className = 'shop-section-title';
      consHeader.textContent = 'SUPRIMENTOS & RECUPERAÇÃO';
      els.shopItemsList.appendChild(consHeader);
    }

    visibleConsumables.forEach(item => {
      const canAfford = state.money >= item.cost;
      const row = document.createElement('div');
      row.className = 'shop-item';
      row.innerHTML = `
        <div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
        </div>
        <button type="button" class="pixel-btn shop-buy-btn primary" ${!canAfford ? 'disabled' : ''}>
          R$ ${item.cost}
        </button>
      `;
      row.querySelector('.shop-buy-btn').addEventListener('click', () => {
        if (state.money < item.cost) return;
        state.money -= item.cost;
        if (item.id === 'ammo') state.ammo += 3;
        if (item.id === 'gas_canister') state.gasCharges += 2;
        if (item.id === 'ink') state.ink += 12;
        if (item.id === 'medkit') state.health = Math.min(100, state.health + 40);
        if (item.id === 'sedative') state.sanity = Math.min(100, state.sanity + 40);
        window.RetroAudio.playBuy();
        saveProgress();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        updateHUD();
        renderShop();
      });
      els.shopItemsList.appendChild(row);
    });

    // 2. Equipamentos Permanentes (revelação progressiva — sem spoilers de semanas distantes!)
    const eqHeader = document.createElement('div');
    eqHeader.className = 'shop-section-title';
    eqHeader.textContent = 'EQUIPAMENTOS DISPONÍVEIS';
    els.shopItemsList.appendChild(eqHeader);

    const exclusiveRevealDay = {
      radioactive_coffee: 1,
      turbo_stamp: 2,
      armored_glass: 2,
      polygraph: 3,
      desk_pet: 4,
      gas_chamber: 5,
      muzak: 6,
      tactical_shotgun: 8,
      spy_radar: 20
    };

    const visibleShopItems = window.GameData.SHOP_CATALOG.filter(item => {
      if (unlockedNext.has(item.id)) return true;
      if (item.autoDay !== null) return nextDay >= Math.max(2, item.autoDay - 2);
      const minDay = exclusiveRevealDay[item.id] || 1;
      return nextDay >= minDay;
    });

    visibleShopItems.forEach(item => {
      const owned = unlockedNext.has(item.id);
      const govLocked = Boolean(item.reqGovRep && state.govRep < item.reqGovRep);
      const canAfford = state.money >= item.cost && !govLocked;

      const row = document.createElement('div');
      row.className = 'shop-item' + (owned ? ' owned' : '');

      const autoNote = item.autoDay !== null && !owned
        ? `<div class="shop-item-auto">Instalação gratuita no Dia ${item.autoDay} (ou compre já!)</div>`
        : (govLocked ? `<div class="shop-item-auto" style="color:#f07b6e;">🔒 Bloqueado: exige 🏛️ Governo ≥ ${item.reqGovRep}% (atual: ${state.govRep}%)</div>` : '');

      row.innerHTML = `
        <div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-desc">${item.desc}</div>
          ${autoNote}
        </div>
        <button type="button" class="pixel-btn shop-buy-btn ${owned ? '' : 'primary'}" ${owned || !canAfford ? 'disabled' : ''}>
          ${owned ? 'INSTALADO' : (govLocked ? `🏛️ ${item.reqGovRep}%` : `R$ ${item.cost}`)}
        </button>
      `;

      if (!owned) {
        row.querySelector('.shop-buy-btn').addEventListener('click', () => {
          if (state.money < item.cost || govLocked) return;
          state.money -= item.cost;
          state.boughtUpgrades.push(item.id);
          if (item.id === 'gun_drawer' && state.ammo < 3) state.ammo = 3;
          if (item.id === 'gas_chamber' && state.gasCharges < 2) state.gasCharges = 2;
          window.RetroAudio.playBuy();
          saveProgress();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          updateHUD();
          renderShop();
        });
      }

      els.shopItemsList.appendChild(row);
    });
  }

  // --- FINAIS MÚLTIPLOS ---
  function triggerEnding(type) {
    state.dayEnded = true;
    stopDuel();
    stopDistractionTimer();
    window.RetroAudio.setCombatMusic(false);
    if (state.clockInterval) {
      clearInterval(state.clockInterval);
      state.clockInterval = null;
    }

    const endings = {
      arrested: {
        badge: 'FINAL 1 — PRISÃO IMEDIATA',
        title: 'EXCESSO DE ZELO ARMADO',
        desc: 'Você atirou em um cidadão desarmado em pleno Guichê 04! A Guarda te algemou em 12 segundos. Pelo menos na cela não há fila.',
        allowContinue: false
      },
      shot_dead: {
        badge: 'FINAL 2 — ABATIDO EM SERVIÇO',
        title: 'CAÍDO SOBRE O CARIMBO',
        desc: 'Sua saúde chegou a 0%. O Ministério lamentou sua perda por exatos 4 minutos — o tempo de contratar outro oficial mais barato.',
        allowContinue: false
      },
      insane: {
        badge: 'FINAL 3 — COLAPSO NERVOSO',
        title: 'LOUCURA BUROCRÁTICA',
        desc: 'Sua sanidade zerou! Você começou a carimbar "DEFERIDO" na própria testa e foi internado no Anexo Psiquiátrico do Cartório.',
        allowContinue: false
      },
      bankrupt: {
        badge: 'FINAL 4 — FALÊNCIA',
        title: 'DESPEJADO PELO ESTADO',
        desc: 'Seu saldo ficou negativo. O Ministério confiscou seu apartamento, sua cadeira e até seu carimbo.',
        allowContinue: false
      },
      revolution: {
        badge: 'FINAL SECRETO — REVOLUÇÃO!',
        title: 'A ORDEM SEM CARIMBO VENCEU',
        desc: 'Graças aos agentes rebeldes que você deixou passar, a Resistência invadiu o Ministério e queimou 40 toneladas de formulários! Você virou herói da Nova República!',
        allowContinue: true
      },
      corrupt_tycoon: {
        badge: 'FINAL SECRETO — MAGNATA',
        title: 'DONO DO PRÓPRIO CARTÓRIO',
        desc: 'Com tanto dinheiro de "cafés reforçados" e prêmios, você comprou o prédio inteiro do Departamento de Registro Civil!',
        allowContinue: true
      },
      model_officer: {
        badge: 'FINAL CLÁSSICO — EFETIVADO',
        title: 'OFICIAL MODELO DA REPÚBLICA',
        desc: 'Você sobreviveu à primeira semana de auditoria com disciplina impecável! O Ministério te premiou com uma caneta nova e mais trabalho infinito.',
        allowContinue: true
      }
    };

    const end = endings[type] || endings.bankrupt;
    recordMuseumEntry('ending', end.title);
    els.endingBadge.textContent = end.badge;
    els.endingTitle.textContent = end.title;
    els.endingDesc.innerHTML = `<p>${end.desc}</p>`;
    els.endingStats.innerHTML = `
      • <strong>Dia alcançado:</strong> Dia ${state.day} (Semana ${Math.floor((state.day - 1) / 5) + 1}) · <strong>Geração:</strong> #${state.generation || 1}<br />
      • <strong>Saldo final:</strong> R$ ${state.money} · <strong>Saúde:</strong> ${state.health}% · <strong>Sanidade:</strong> ${state.sanity}%<br />
      • <strong>Criminosos abatidos:</strong> ${state.totalKills} · <strong>Subornos aceitos:</strong> ${state.totalBribesAccepted} · <strong>Aliados Rebeldes:</strong> ${state.rebelRep}
    `;
    const livingHeir = Array.isArray(state.family) ? state.family.find(m => !m.lost) : null;
    if (els.btnEndingHeir) {
      const canPass = !end.allowContinue && Boolean(livingHeir);
      els.btnEndingHeir.classList.toggle('hidden', !canPass);
      if (canPass) {
        els.btnEndingHeir.textContent = `👨‍👩‍👧‍👦 PASSAR GUICHÊ PARA ${livingHeir.name.toUpperCase()} (GERAÇÃO #${(state.generation || 1) + 1})`;
      }
    }
    els.btnEndingContinue.classList.toggle('hidden', !end.allowContinue);
    if (!end.allowContinue && !livingHeir) clearSave();
    showScreen(els.screenEnding);
  }

  function setEnddayTab(tab) {
    if (!els.screenEndday) return;
    els.screenEndday.dataset.endtab = tab;
    if (els.enddayMobileTabs) {
      els.enddayMobileTabs.querySelectorAll('.endday-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.endtab === tab);
      });
    }
    const layout = els.screenEndday.querySelector('.endday-layout');
    if (layout) layout.scrollTop = 0;
    if (['nightlife', 'empire', 'clinic', 'finance'].includes(tab)) renderEnddayHubMenus();
  }

  function renderEnddayHubMenus() {
    // 1. 🌃 SAIR À NOITE & 📱 BICOS NOTURNOS
    if (els.nightlifeBody) {
      els.nightlifeBody.innerHTML = '';
      const outCard = document.createElement('div');
      outCard.className = 'extra-mini-card';
      outCard.innerHTML = `
        <strong style="color:#ffd86b;">🌃 SAIR À NOITE ${state.nightOutDoneToday ? '(✓ JÁ SAIU HOJE)' : '(1×/noite)'}</strong>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;">
          <button type="button" class="pixel-btn primary btn-out-bar" style="font-size:6px;padding:4px 6px;" ${(state.nightOutDoneToday || state.money < 18) ? 'disabled' : ''}>🍺 BOTECO (-R$18 · +14%🧠)</button>
          <button type="button" class="pixel-btn accent btn-out-cine" style="font-size:6px;padding:4px 6px;" ${(state.nightOutDoneToday || state.money < 28) ? 'disabled' : ''}>🎭 CINEMA FAMÍLIA (-R$28 · +18%Fam)</button>
          <button type="button" class="pixel-btn warn-btn btn-out-fight" style="font-size:6px;padding:4px 6px;" ${state.nightOutDoneToday ? 'disabled' : ''}>🥊 CLUBE DA LUTA (+R$90 ou -18%❤️)</button>
          <button type="button" class="pixel-btn btn-out-alley" style="font-size:6px;padding:4px 6px;" ${(state.nightOutDoneToday || state.money < 35) ? 'disabled' : ''}>🕵️ BECO 09 (-R$35 · Dica + -10%Calor)</button>
        </div>
      `;
      outCard.querySelector('.btn-out-bar').addEventListener('click', () => {
        if (state.nightOutDoneToday || state.money < 18) return;
        state.nightOutDoneToday = true; state.money -= 18; state.endDayBaseNet -= 18;
        state.sanity = Math.min(100, state.sanity + 14);
        if (Math.random() < 0.2) state.health = Math.max(10, state.health - 8);
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🍺 Noite no Boteco da Esquina! (+14% 🧠 Sanidade e fofocas quentes da repartição!)';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      outCard.querySelector('.btn-out-cine').addEventListener('click', () => {
        if (state.nightOutDoneToday || state.money < 28) return;
        state.nightOutDoneToday = true; state.money -= 28; state.endDayBaseNet -= 28;
        state.sanity = Math.min(100, state.sanity + 10);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 18); });
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🎭 Cinema com a Família! Todos voltaram felizes (+18% Conforto em toda a família + +10% 🧠)!';
        saveProgress(); updateHUD(); renderFamilyPanel(); renderEnddayHubMenus();
      });
      outCard.querySelector('.btn-out-fight').addEventListener('click', () => {
        if (state.nightOutDoneToday) return;
        state.nightOutDoneToday = true;
        if (Math.random() < 0.55) {
          state.money += 90; state.endDayBaseNet += 90; window.RetroAudio.playCash();
          els.enddayStatusMsg.textContent = '🥊 VITÓRIA NO CLUBE DA LUTA! Você nocauteou um fiscal rival e faturou +R$ 90!';
        } else {
          state.health = Math.max(10, state.health - 18); window.RetroAudio.playGlassSmash();
          els.enddayStatusMsg.textContent = '🥊 NOCAUTEADO NO CLUBE DA LUTA! Voltou com o olho roxo (-18% ❤️ Saúde)!';
        }
        els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      outCard.querySelector('.btn-out-alley').addEventListener('click', () => {
        if (state.nightOutDoneToday || state.money < 35) return;
        state.nightOutDoneToday = true; state.money -= 35; state.endDayBaseNet -= 35;
        state.bmHeat = Math.max(0, (state.bmHeat || 0) - 10);
        state.ammo = Math.min(16, state.ammo + 2);
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🕵️ Encontro no Beco 09! Informante deu +2 Balas e apagou -10% do seu Calor Policial!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      els.nightlifeBody.appendChild(outCard);

      const gigCard = document.createElement('div');
      gigCard.className = 'extra-mini-card';
      gigCard.innerHTML = `<strong style="color:#82f0a9;">📱 BICOS NOTURNOS ${state.nightGigDoneToday ? '(✓ JÁ FEZ HOJE)' : '(1×/noite — Dinheiro Rápido!)'}</strong>`;
      (window.AdvancedSystems ? window.AdvancedSystems.NIGHT_GIGS : []).forEach(g => {
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.innerHTML = `<span>${g.icon} <strong>${g.name}</strong> · <span style="font-size:12.5px;color:#c9d4be;">${g.desc}</span></span><button type="button" class="pixel-btn primary btn-do-gig" style="font-size:5.5px;padding:3px 6px;" ${state.nightGigDoneToday ? 'disabled' : ''}>FAZER</button>`;
        row.querySelector('.btn-do-gig').addEventListener('click', () => {
          if (state.nightGigDoneToday) return;
          state.nightGigDoneToday = true;
          state.money += g.pay; state.endDayBaseNet += g.pay;
          if (g.sanDelta) state.sanity = Math.max(5, state.sanity + g.sanDelta);
          if (g.hpDelta) state.health = Math.max(10, state.health + g.hpDelta);
          if (g.heatDelta) state.bmHeat = Math.min(100, (state.bmHeat || 0) + g.heatDelta);
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `${g.icon} Bico "${g.name}" concluído: +R$ ${g.pay}!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        gigCard.appendChild(row);
      });
      els.nightlifeBody.appendChild(gigCard);

      // 🍽️ 8. Clube do Livro / Jantar Secreto em Casa com NPCs
      if (window.AdvancedSystems && window.AdvancedSystems.DINNER_GUESTS) {
        const dinCard = document.createElement('div');
        dinCard.className = 'extra-mini-card';
        dinCard.innerHTML = `
          <strong style="color:#ffd86b;">🍽️ JANTAR SECRETO EM CASA (1×/NOITE)</strong>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${window.AdvancedSystems.DINNER_GUESTS.map(g => `<button type="button" class="pixel-btn small btn-din-guest" data-id="${g.id}" ${(state.dinnerDoneToday || state.money < g.cost) ? 'disabled' : ''} title="${g.desc}">${g.icon} ${g.name} (-R$${g.cost})</button>`).join('')}
          </div>
        `;
        dinCard.querySelectorAll('.btn-din-guest').forEach(btn => {
          btn.addEventListener('click', () => {
            const g = window.AdvancedSystems.DINNER_GUESTS.find(x => x.id === btn.dataset.id);
            if (!g || state.dinnerDoneToday || state.money < g.cost) return;
            state.dinnerDoneToday = true;
            state.money -= g.cost; state.endDayBaseNet -= g.cost;
            if (g.id === 'jorginho') { state.rivalScore = Math.max(0, (state.rivalScore || 0) - 3); changeSanity(5); }
            if (g.id === 'delegado') { state.bmHeat = Math.max(0, (state.bmHeat || 0) - 12); changeFactionRep(5, 0, 0, 0); }
            if (g.id === 'rebelde') { changeFactionRep(0, 0, 10, 0); state.ministerClues = Math.min(3, (state.ministerClues || 0) + 1); }
            if (g.id === 'ambulante') { state.money += 45; state.endDayBaseNet += 45; changeSanity(6); }
            window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = `🍽️ Jantar com ${g.name}: ${g.desc}`;
            saveProgress(); updateHUD(); renderEnddayHubMenus();
          });
        });
        els.nightlifeBody.appendChild(dinCard);
      }
    }

    // 2. 🏢 NEGÓCIOS DE FACHADA & ⚖️ POLÍTICA / FACÇÕES
    if (els.empireBody) {
      els.empireBody.innerHTML = '';
      const bizCard = document.createElement('div');
      bizCard.className = 'extra-mini-card';
      bizCard.innerHTML = '<strong style="color:#ffd86b;">🏢 NEGÓCIOS DE FACHADA (RENDA PASSIVA DIÁRIA!)</strong>';
      (window.AdvancedSystems ? window.AdvancedSystems.BUSINESS_CATALOG : []).forEach(b => {
        const owned = Array.isArray(state.businesses) && state.businesses.includes(b.id);
        const row = document.createElement('div');
        row.className = 'extra-row';
        row.innerHTML = `<span>${b.icon} <strong>${b.name}</strong> · <span style="font-size:12.5px;color:#c9d4be;">${b.desc}</span></span><button type="button" class="pixel-btn primary btn-buy-biz" style="font-size:5.5px;padding:3px 6px;" ${(owned || state.money < b.cost) ? 'disabled' : ''}>${owned ? '✓ SEU' : `R$ ${b.cost}`}</button>`;
        row.querySelector('.btn-buy-biz').addEventListener('click', () => {
          if (owned || state.money < b.cost) return;
          state.money -= b.cost; state.endDayBaseNet -= b.cost;
          if (!Array.isArray(state.businesses)) state.businesses = [];
          state.businesses.push(b.id);
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `${b.icon} ${b.name} comprada! Gerará +R$ ${b.dailyIncome} toda manhã!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        bizCard.appendChild(row);
      });
      els.empireBody.appendChild(bizCard);

      const facCard = document.createElement('div');
      facCard.className = 'extra-mini-card';
      const actUsed = k => Boolean(state.dailyEnddayActions && state.dailyEnddayActions[k]);
      const markAct = k => { if (!state.dailyEnddayActions) state.dailyEnddayActions = {}; state.dailyEnddayActions[k] = true; };
      facCard.innerHTML = `
        <strong style="color:#9ad1d4;">⚖️ LOBBY &amp; FAVORES DAS 4 FACÇÕES (1×/NOITE)</strong>
        <div style="font-size:13px;color:#c9d4be;margin:3px 0;">🏛️ GOV: ${state.govRep}% · ☠️ BAND: ${state.outlawRep}% · ✊ REB: ${state.rebelFactionRep}% · ⛪ SEITA: ${state.cultRep}%</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          <button type="button" class="pixel-btn primary btn-lob-gov" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 40 || actUsed('lob_fac')) ? 'disabled' : ''}>${actUsed('lob_fac') ? '✓ LOBBY FEITO' : '🏛️ DOAR (-R$40 → +12%GOV)'}</button>
          <button type="button" class="pixel-btn warn-btn btn-lob-band" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 40 || actUsed('lob_fac')) ? 'disabled' : ''}>☠️ PROTEÇÃO (-R$40 → +12%BAND)</button>
          <button type="button" class="pixel-btn accent btn-lob-reb" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 40 || actUsed('lob_fac')) ? 'disabled' : ''}>✊ PANFLETOS (-R$40 → +12%REB)</button>
          <button type="button" class="pixel-btn btn-lob-cult" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 40 || actUsed('lob_fac')) ? 'disabled' : ''}>⛪ DÍZIMO (-R$40 → +12%SEITA)</button>
          <button type="button" class="pixel-btn primary btn-fav-gov" style="font-size:5.5px;padding:3px 5px;" ${((state.govRep || 0) < 25 || actUsed('fav_gov')) ? 'disabled' : ''}>${actUsed('fav_gov') ? '✓ FAVOR USADO' : '🧼 FAVOR GOV (-20%GOV → 0% Calor)'}</button>
          <button type="button" class="pixel-btn warn-btn btn-fav-band" style="font-size:5.5px;padding:3px 5px;" ${((state.outlawRep || 0) < 25 || actUsed('fav_band')) ? 'disabled' : ''}>${actUsed('fav_band') ? '✓ FAVOR USADO' : '🥊 FAVOR BAND (-20%BAND → Zera Rival!)'}</button>
        </div>
      `;
      const donateFac = (g, o, r, c, txt) => {
        if (state.money < 40 || actUsed('lob_fac')) return;
        markAct('lob_fac');
        state.money -= 40; state.endDayBaseNet -= 40; changeFactionRep(g, o, r, c);
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = txt; saveProgress(); updateHUD(); renderEnddayHubMenus();
      };
      facCard.querySelector('.btn-lob-gov').addEventListener('click', () => donateFac(12, 0, 0, 0, '🏛️ Doação de campanha feita (+12% GOV)!'));
      facCard.querySelector('.btn-lob-band').addEventListener('click', () => donateFac(0, 12, 0, 0, '☠️ Taxa de proteção paga (+12% BAND)!'));
      facCard.querySelector('.btn-lob-reb').addEventListener('click', () => donateFac(0, 0, 12, 0, '✊ Panfletos financiados (+12% REB)!'));
      facCard.querySelector('.btn-lob-cult').addEventListener('click', () => donateFac(0, 0, 0, 12, '⛪ Dízimo entregue (+12% SEITA)!'));
      facCard.querySelector('.btn-fav-gov').addEventListener('click', () => {
        if ((state.govRep || 0) < 25 || actUsed('fav_gov')) return;
        markAct('fav_gov');
        changeFactionRep(-20, 0, 0, 0); state.bmHeat = 0; window.RetroAudio.playMatchOk();
        els.enddayStatusMsg.textContent = '🧼 Favor Político cobrado: sua ficha na Corregedoria foi ZERADA!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      facCard.querySelector('.btn-fav-band').addEventListener('click', () => {
        if ((state.outlawRep || 0) < 25 || actUsed('fav_band')) return;
        markAct('fav_band');
        changeFactionRep(0, -20, 0, 0); state.rivalScore = 0; window.RetroAudio.playSiren();
        els.enddayStatusMsg.textContent = '🥊 Capangas intimidaram o Jorginho do Guichê 03 — placar dele zerado!';
        saveProgress(); updateHUD(); renderHomeLobbyMail(); renderEnddayHubMenus();
      });
      els.empireBody.appendChild(facCard);

      // === 22. Informantes + 24. Fábrica no Porão + 25. Política + 33. Inquisição + 35. Robô + 37. Falso Ministro + 39. Cooperativa Global ===
      if (window.AdvancedSystems) {
        const deepEmp = document.createElement('div');
        deepEmp.className = 'extra-mini-card';
        const polNames = ['Civil', 'Vereador', 'Deputado (-50% Multas!)'];
        const nextPolCost = state.politicalRank === 0 ? 220 : 480;
        const infHtml = (window.AdvancedSystems.INFORMANT_NETWORK || []).map(inf => {
          const owned = (state.informants || []).includes(inf.id);
          return `<button type="button" class="pixel-btn small btn-hire-inf" data-id="${inf.id}" ${owned || state.money < 90 ? 'disabled' : ''} title="${inf.desc}">${owned ? `✓ ${inf.icon}` : `${inf.icon} ${inf.name} (-R$90 · R$${inf.upkeep}/d)`}</button>`;
        }).join('');
        const inqHtml = state.inquisitionPending
          ? `<div style="margin-top:6px;padding:6px;background:#2b1212;border:2px solid #e04638;">
              <strong style="color:#ff9c8f;">⚖️ TRIBUNAL DE INQUISIÇÃO BUROCRÁTICA (CALOR ALTO!)</strong>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
                ${(window.AdvancedSystems.INQUISITION_DEFENSES || []).map(d => `<button type="button" class="pixel-btn warn-btn btn-inq-def" data-id="${d.id}" style="font-size:6px;padding:3px 5px;" ${state.money < d.cost ? 'disabled' : ''}>${d.label}</button>`).join('')}
              </div>
            </div>`
          : '';
        const minHtml = !state.ministerExposed && (state.ministerClues || 0) >= 3
          ? `<div style="margin-top:6px;padding:6px;background:#1b1526;border:2px solid #b565f2;">
              <strong style="color:#e6c2ff;">🕵️ CONSPIRAÇÃO DO FALSO MINISTRO (3/3 PISTAS!)</strong>
              <div style="display:flex;gap:4px;margin-top:4px;">
                <button type="button" class="pixel-btn primary btn-min-expose" style="font-size:6px;padding:3px 5px;">📰 EXPOR (+R$250 · +30% GOV)</button>
                <button type="button" class="pixel-btn accent btn-min-blackmail" style="font-size:6px;padding:3px 5px;">💰 CHANTAGEAR (+R$450 · Imunidade)</button>
              </div>
            </div>`
          : `<div style="font-size:12px;color:#b8c4ae;margin-top:4px;">🕵️ Pistas do Falso Ministro: <strong>${state.ministerClues || 0}/3</strong> ${state.ministerExposed ? '(RESOLVIDO!)' : '(Contrate Informante da Imprensa!)'}</div>`;
        deepEmp.innerHTML = `
          <strong style="color:#ffd86b;">🏛️ PODER, ESPIONAGEM &amp; SUBMUNDO PROFUNDO</strong>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button type="button" class="pixel-btn accent btn-run-pol" style="font-size:6px;padding:4px 6px;" ${(state.politicalRank >= 2 || state.money < nextPolCost) ? 'disabled' : ''}>🏛️ CARGO: ${polNames[state.politicalRank || 0]} ${state.politicalRank < 2 ? `(Subir -R$${nextPolCost})` : '✓'}</button>
            <button type="button" class="pixel-btn warn-btn btn-doc-fac" style="font-size:6px;padding:4px 6px;" ${(state.hasDocFactory || state.money < 300) ? 'disabled' : ''}>${state.hasDocFactory ? '✓ 🖨️ FÁBRICA NO PORÃO (+R$55/d)' : '🖨️ FÁBRICA RG NO PORÃO (-R$300)'}</button>
            <button type="button" class="pixel-btn btn-sab-robo" style="font-size:6px;padding:4px 6px;" ${(state.roboSabotaged || state.money < 50) ? 'disabled' : ''}>${state.roboSabotaged ? '✓ 🤖 ROBÔ G-05 SABOTADO' : '🤖 SABOTAR ROBÔ G-05 (-R$50)'}</button>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">${infHtml}</div>
          ${minHtml}
          ${inqHtml}
          <div style="margin-top:6px;padding-top:5px;border-top:1px dashed #495241;">
            <strong style="color:#82f0a9;">🌐 PACTO GLOBAL DOS GUICHÊS ONLINE (COOPERATIVA):</strong>
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
              ${(window.AdvancedSystems.COOP_REFORMS_CATALOG || []).map(r => `<button type="button" class="pixel-btn small btn-coop-vote" data-id="${r.id}" title="${r.desc}">${r.icon} ${r.name}</button>`).join('')}
            </div>
          </div>
        `;
        deepEmp.querySelector('.btn-run-pol').addEventListener('click', () => {
          if (state.politicalRank >= 2 || state.money < nextPolCost) return;
          state.money -= nextPolCost; state.endDayBaseNet -= nextPolCost;
          state.politicalRank = (state.politicalRank || 0) + 1;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🏛️ Eleito ${polNames[state.politicalRank]}!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        deepEmp.querySelector('.btn-doc-fac').addEventListener('click', () => {
          if (state.hasDocFactory || state.money < 300) return;
          state.money -= 300; state.endDayBaseNet -= 300; state.hasDocFactory = true;
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🖨️ Fábrica clandestina montada no porão (+R$ 55/dia, +5% Calor)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        deepEmp.querySelector('.btn-sab-robo').addEventListener('click', () => {
          if (state.roboSabotaged || state.money < 50) return;
          state.money -= 50; state.endDayBaseNet -= 50; state.roboSabotaged = true;
          window.RetroAudio.playStamp(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🤖 Você jogou café no circuito do Robô do Guichê 05! Meta reduzida amanhã!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        deepEmp.querySelectorAll('.btn-hire-inf').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            if ((state.informants || []).includes(id) || state.money < 90) return;
            state.money -= 90; state.endDayBaseNet -= 90;
            state.informants = [...(state.informants || []), id];
            window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = '🕵️ Novo Informante recrutado para sua rede!';
            saveProgress(); updateHUD(); renderEnddayHubMenus();
          });
        });
        deepEmp.querySelectorAll('.btn-inq-def').forEach(btn => {
          btn.addEventListener('click', () => {
            const def = (window.AdvancedSystems.INQUISITION_DEFENSES || []).find(x => x.id === btn.dataset.id);
            if (!def || state.money < def.cost) return;
            state.money -= def.cost; state.endDayBaseNet -= def.cost;
            state.inquisitionPending = false;
            const bonus = def.id === 'museum_proof' ? Math.min(0.4, (state.museumCriminals || []).length * 0.05) : 0;
            if (Math.random() < (def.winChance + bonus)) {
              state.bmHeat = 20;
              window.RetroAudio.playMatchOk();
              els.enddayStatusMsg.textContent = '⚖️ ABSOLVIDO NO TRIBUNAL DE INQUISIÇÃO! Calor caiu para 20%!';
            } else {
              state.money -= 100; state.endDayBaseNet -= 100; state.bmHeat = 40;
              window.RetroAudio.playError();
              els.enddayStatusMsg.textContent = '⚖️ CONDENADO A MULTA DE -R$ 100 NO TRIBUNAL!';
            }
            els.ledgerTotal.textContent = `R$ ${state.money}`;
            saveProgress(); updateHUD(); renderEnddayHubMenus();
          });
        });
        const btnExp = deepEmp.querySelector('.btn-min-expose');
        if (btnExp) btnExp.addEventListener('click', () => {
          state.ministerExposed = true; state.money += 250; state.endDayBaseNet += 250; changeFactionRep(30, -10);
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '📰 VOCÊ EXPOE O SÓSIA DO MINISTRO! Herói nacional (+R$ 250, +30% GOV)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        const btnBlk = deepEmp.querySelector('.btn-min-blackmail');
        if (btnBlk) btnBlk.addEventListener('click', () => {
          state.ministerExposed = true; state.money += 450; state.endDayBaseNet += 450; state.politicalRank = 2;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '💰 SÓSIA CHANTAGEADO! +R$ 450 + Imunidade Parlamentar vitalícia!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        deepEmp.querySelectorAll('.btn-coop-vote').forEach(btn => {
          btn.addEventListener('click', () => {
            const ref = btn.dataset.id;
            fetch('/api/account', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'coop_vote', reform: ref })
            }).then(r => r.json()).then(d => {
              if (d && d.coopReforms) state.activeCoopReform = d.coopReforms.activeReform;
              window.RetroAudio.playStamp();
              els.enddayStatusMsg.textContent = `🌐 Voto enviado à Cooperativa Global! Reforma ativa: ${state.activeCoopReform || ref}!`;
            }).catch(() => { state.activeCoopReform = ref; });
          });
        });
        els.empireBody.appendChild(deepEmp);

        // === 1,2,3,4,7,11,12,13,15,16,18,19,20,22,23,24,26: IMPÉRIO, BASTIDORES & PÓS-GAME ===
        const megaEmp = document.createElement('div');
        megaEmp.className = 'extra-mini-card';
        const haiaHtml = state.haiaPending
          ? `<div style="margin-bottom:6px;padding:6px;background:#2b1116;border:2px solid #ff5e5e;">
              <strong style="color:#ff9e9e;">⚖️ TRIBUNAL DE HAIA / AUDITORIA DA ONU!</strong>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
                ${(window.AdvancedSystems.HAIA_DEFENSES || []).map(h => `<button type="button" class="pixel-btn warn-btn btn-haia-def" data-id="${h.id}" style="font-size:6px;padding:3px 5px;" ${(state.money < h.cost || (h.id === 'use_escape' && (state.escapePlanStage || 0) < 4)) ? 'disabled' : ''}>${h.label}</button>`).join('')}
              </div>
            </div>`
          : '';
        megaEmp.innerHTML = `
          ${haiaHtml}
          <strong style="color:#82f0a9;">👑 IMPÉRIO CLANDESTINO, DIRETORIA &amp; PALÁCIO (PÓS-GAME)</strong>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button type="button" class="pixel-btn warn-btn btn-smug-book" style="font-size:6px;padding:4px 5px;" ${(state.smuggleClientsBooked || 0) >= 3 ? 'disabled' : ''}>✈️ AGENDAR CONTRABANDO VIP (+R$90 amanhã · ${state.smuggleClientsBooked || 0}/3)</button>
            <button type="button" class="pixel-btn primary btn-union-up" style="font-size:6px;padding:4px 5px;" ${((state.unionPower || 0) >= 5 || state.money < 95) ? 'disabled' : ''}>✊ SINDICATO NV.${state.unionPower || 0}/5 (-R$95 · +R$12/d)</button>
            <button type="button" class="pixel-btn accent btn-art-gal" style="font-size:6px;padding:4px 5px;" ${(state.hasArtGallery || state.money < 260) ? 'disabled' : ''}>${state.hasArtGallery ? '✓ 🖼️ GALERIA (+R$45/d)' : '🖼️ GALERIA CLANDESTINA (-R$260)'}</button>
            <button type="button" class="pixel-btn accent btn-book-prs" style="font-size:6px;padding:4px 5px;" ${(state.hasBookPress || state.money < 240) ? 'disabled' : ''}>${state.hasBookPress ? '✓ 📚 EDITORA (+R$40/d)' : '📚 EDITORA SUBTERRÂNEA (-R$240)'}</button>
            <button type="button" class="pixel-btn btn-park-lot" style="font-size:6px;padding:4px 5px;" ${(state.hasBorderParking || state.money < 210) ? 'disabled' : ''}>${state.hasBorderParking ? '✓ 🅿️ ESTAC./BANHEIRO (+R$35/d)' : '🅿️ LOTE DA FILA (-R$210)'}</button>
            <button type="button" class="pixel-btn warn-btn btn-sawdust" style="font-size:6px;padding:4px 5px;">${state.bakerySawdust ? '✓ 🥖 PÃO S/ SERRAGEM' : '🥖 PÃO C/ SERRAGEM (+R$35/d +Caos)'}</button>
            <button type="button" class="pixel-btn primary btn-publi" style="font-size:6px;padding:4px 5px;" ${(state.money < 65 || actUsed('publi')) ? 'disabled' : ''}>${actUsed('publi') ? '✓ PUBLI HOJE' : '📰 PUBLI-EDITORIAL (-R$65 · -15% Calor +10% GOV)'}</button>
            <button type="button" class="pixel-btn accent btn-blackmail" style="font-size:6px;padding:4px 5px;" ${((state.ministerClues || 0) <= 0 || actUsed('blackmail')) ? 'disabled' : ''}>${actUsed('blackmail') ? '✓ CHANTAGEADO' : '🗂️ CHANTAGEAR POLÍTICO (Usa 1 Pista · +R$120)'}</button>
            <button type="button" class="pixel-btn btn-chief-pact" style="font-size:6px;padding:4px 5px;" ${(state.chiefBribePact || state.money < 140) ? 'disabled' : ''}>${state.chiefBribePact ? '✓ 🤝 PACTO CHEFE (Blinda Auditor)' : '🤝 PACTO CHEFE SETOR (-R$140)'}</button>
            <button type="button" class="pixel-btn primary btn-hack-robo" style="font-size:6px;padding:4px 5px;" ${(state.roboHackedTomorrow || state.money < 70) ? 'disabled' : ''}>${state.roboHackedTomorrow ? '✓ 💻 ROBÔ HACKEADO (+2 amanhã)' : '💻 HACKEAR ROBÔ G-05 (-R$70)'}</button>
            <button type="button" class="pixel-btn warn-btn btn-sell-sec" style="font-size:6px;padding:4px 5px;" ${actUsed('sell_sec') ? 'disabled' : ''}>${actUsed('sell_sec') ? '✓ SEGREDO VENDIDO' : '🕵️ VENDER SEGREDO DE ESTADO (+R$180 · +18% Calor)'}</button>
            <button type="button" class="pixel-btn btn-arb-hood" style="font-size:6px;padding:4px 5px;" ${actUsed('arb_hood') ? 'disabled' : ''}>${actUsed('arb_hood') ? '✓ MEDIADO HOJE' : '⚖️ MEDIAR BAIRROS (+R$40 · -6% Caos)'}</button>
            <button type="button" class="pixel-btn accent btn-dir-sub" style="font-size:6px;padding:4px 5px;" ${((state.subordinateStaff || 0) >= 3 || state.money < 220) ? 'disabled' : ''}>🏢 GERIR GUICHÊS 01-03 (${state.subordinateStaff || 0}/3 · -R$220)</button>
            <button type="button" class="pixel-btn primary btn-pres-run" style="font-size:6px;padding:4px 5px;" ${(state.money < 120 || actUsed('pres_run') || (state.presidentialVotes || 0) >= 100) ? 'disabled' : ''}>${actUsed('pres_run') ? '✓ COMÍCIO HOJE' : `🗳️ CAMPANHA PRESIDENCIAL (${state.presidentialVotes || 0}/100 · -R$120)`}</button>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${(window.AdvancedSystems.CUSTOM_WEEKLY_LAWS || []).map(l => `<button type="button" class="pixel-btn small btn-cust-law" data-id="${l.id}" ${(state.customLaw === l.id || state.money < l.cost) ? 'disabled' : ''}>${state.customLaw === l.id ? '✓ ' : ''}${l.label} (-R$${l.cost})</button>`).join('')}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${(window.AdvancedSystems.DIPLOMATIC_TREATIES || []).map(t => `<button type="button" class="pixel-btn small btn-dip-tr" data-id="${t.id}" ${(state.activeTreaty === t.id || state.money < t.cost) ? 'disabled' : ''} title="${t.desc}">${state.activeTreaty === t.id ? '✓ ' : ''}${t.icon} ${t.name} (-R$${t.cost})</button>`).join('')}
          </div>
        `;
        const spend = (cost, msg, fn) => {
          if (state.money < cost) return;
          state.money -= cost; state.endDayBaseNet -= cost;
          if (fn) fn();
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = msg;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        };
        megaEmp.querySelector('.btn-smug-book').addEventListener('click', () => {
          state.smuggleClientsBooked = (state.smuggleClientsBooked || 0) + 1;
          window.RetroAudio.playClick(); els.enddayStatusMsg.textContent = '✈️ Passagem clandestina agendada (+R$ 90 garantidos amanhã)!';
          saveProgress(); renderEnddayHubMenus();
        });
        megaEmp.querySelector('.btn-union-up').addEventListener('click', () => spend(95, '✊ Poder do Sindicato dos Guichês ampliado (+R$ 12/dia)!', () => { state.unionPower = (state.unionPower || 0) + 1; }));
        megaEmp.querySelector('.btn-art-gal').addEventListener('click', () => spend(260, '🖼️ Galeria Clandestina aberta no porão (+R$ 45/dia)!', () => { state.hasArtGallery = true; }));
        megaEmp.querySelector('.btn-book-prs').addEventListener('click', () => spend(240, '📚 Editora Subterrânea montada (+R$ 40/dia, +4% REB)!', () => { state.hasBookPress = true; }));
        megaEmp.querySelector('.btn-park-lot').addEventListener('click', () => spend(210, '🅿️ Estacionamento & Banheiro Pago da Fila aberto (+R$ 35/dia)!', () => { state.hasBorderParking = true; }));
        megaEmp.querySelector('.btn-sawdust').addEventListener('click', () => {
          state.bakerySawdust = !state.bakerySawdust;
          els.enddayStatusMsg.textContent = state.bakerySawdust ? '🥖 Pão com serragem ativado (+R$ 35/dia, +4% Caos/dia)!' : '🥖 Qualidade da padaria restaurada!';
          saveProgress(); renderEnddayHubMenus();
        });
        megaEmp.querySelector('.btn-publi').addEventListener('click', () => {
          if (actUsed('publi')) return;
          spend(65, '📰 Publi-Editorial publicado no Diário do Carimbo (-15% Calor, +10% GOV)!', () => {
            markAct('publi');
            state.bmHeat = Math.max(0, (state.bmHeat || 0) - 15); changeFactionRep(10, 0, 0, 0);
          });
        });
        megaEmp.querySelector('.btn-blackmail').addEventListener('click', () => {
          if ((state.ministerClues || 0) <= 0 || actUsed('blackmail')) return;
          markAct('blackmail');
          state.ministerClues--; state.money += 120; state.endDayBaseNet += 120;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🗂️ Político chantageado com dossiê (+R$ 120 no caixa)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        megaEmp.querySelector('.btn-chief-pact').addEventListener('click', () => spend(140, '🤝 Consórcio fechado com Chefe de Setor (blinda Auditoria Relâmpago)!', () => { state.chiefBribePact = true; }));
        megaEmp.querySelector('.btn-hack-robo').addEventListener('click', () => spend(70, '💻 Robô do Guichê 05 hackeado (+2 acertos automáticos amanhã)!', () => { state.roboHackedTomorrow = true; }));
        megaEmp.querySelector('.btn-sell-sec').addEventListener('click', () => {
          if (actUsed('sell_sec')) return;
          markAct('sell_sec');
          state.soldStateSecrets = (state.soldStateSecrets || 0) + 1;
          state.money += 180; state.endDayBaseNet += 180; state.bmHeat = Math.min(100, (state.bmHeat || 0) + 18);
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🕵️ Segredo de Estado vendido ao exterior (+R$ 180, +18% Calor — risco de Haia)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        megaEmp.querySelector('.btn-arb-hood').addEventListener('click', () => {
          if (actUsed('arb_hood')) return;
          markAct('arb_hood');
          state.money += 40; state.endDayBaseNet += 40; state.cityChaos = Math.max(0, (state.cityChaos || 15) - 6);
          window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '⚖️ Mediação popular concluída (+R$ 40, -6% Caos Urbano)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        megaEmp.querySelector('.btn-dir-sub').addEventListener('click', () => spend(220, '🏢 Novo oficial contratado sob sua Diretoria (+R$ 32/dia)!', () => { state.subordinateStaff = (state.subordinateStaff || 0) + 1; }));
        megaEmp.querySelector('.btn-pres-run').addEventListener('click', () => {
          if (actUsed('pres_run') || (state.presidentialVotes || 0) >= 100) return;
          spend(120, '🗳️ Comício presidencial realizado (+25 votos)!', () => {
            markAct('pres_run');
            state.presidentialVotes = Math.min(100, (state.presidentialVotes || 0) + 25);
            if (state.presidentialVotes >= 100) {
              state.politicalRank = 2; state.money += 500; state.endDayBaseNet += 500;
              els.enddayStatusMsg.textContent = '👑 ELEITO PRESIDENTE DE BUROCRÁTIA! (+R$ 500 & Imunidade Suprema!)';
            }
          });
        });
        megaEmp.querySelectorAll('.btn-cust-law').forEach(btn => btn.addEventListener('click', () => {
          const l = window.AdvancedSystems.CUSTOM_WEEKLY_LAWS.find(x => x.id === btn.dataset.id);
          if (l) spend(l.cost, `🏛️ Lei de Lobby aprovada: ${l.label}!`, () => { state.customLaw = l.id; });
        }));
        megaEmp.querySelectorAll('.btn-dip-tr').forEach(btn => btn.addEventListener('click', () => {
          const t = window.AdvancedSystems.DIPLOMATIC_TREATIES.find(x => x.id === btn.dataset.id);
          if (t) spend(t.cost, `${t.icon} Tratado firmado: ${t.name}!`, () => {
            state.activeTreaty = t.id;
            if (t.id === 'peace_accord') state.cityChaos = Math.max(0, (state.cityChaos || 15) - 15);
          });
        }));
        megaEmp.querySelectorAll('.btn-haia-def').forEach(btn => btn.addEventListener('click', () => {
          const h = window.AdvancedSystems.HAIA_DEFENSES.find(x => x.id === btn.dataset.id);
          if (!h || state.money < h.cost) return;
          state.money -= h.cost; state.endDayBaseNet -= h.cost; state.haiaPending = false;
          if (Math.random() < h.winChance) {
            state.bmHeat = 15; window.RetroAudio.playMatchOk();
            els.enddayStatusMsg.textContent = '⚖️ ABSOLVIDO NO TRIBUNAL DE HAIA!';
          } else {
            state.money -= 180; state.endDayBaseNet -= 180; window.RetroAudio.playError();
            els.enddayStatusMsg.textContent = '⚖️ SANÇÃO DA ONU: Multa internacional de -R$ 180!';
          }
          els.ledgerTotal.textContent = `R$ ${state.money}`; saveProgress(); updateHUD(); renderEnddayHubMenus();
        }));
        els.empireBody.appendChild(megaEmp);
      }
    }

    // 3. 🏥 CLÍNICA, TERAPIA & 🛠️ OFICINA DO GUICHÊ
    if (els.clinicBody) {
      els.clinicBody.innerHTML = '';
      const clCard = document.createElement('div');
      clCard.className = 'extra-mini-card';
      const clUsed = k => Boolean(state.dailyEnddayActions && state.dailyEnddayActions[k]);
      const markCl = k => { if (!state.dailyEnddayActions) state.dailyEnddayActions = {}; state.dailyEnddayActions[k] = true; };
      clCard.innerHTML = `
        <strong style="color:#ff9e9e;">🏥 CLÍNICA, TERAPIA &amp; DESINTOXICAÇÃO (1×/NOITE)</strong>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;">
          <button type="button" class="pixel-btn primary btn-cl-check" style="font-size:6px;padding:4px 6px;" ${(state.money < 45 || clUsed('cl_check')) ? 'disabled' : ''}>${clUsed('cl_check') ? '✓ CHECK-UP FEITO' : '🩺 CHECK-UP (-R$45 · +40%❤️ &amp; Cura Visão)'}</button>
          <button type="button" class="pixel-btn accent btn-cl-ther" style="font-size:6px;padding:4px 6px;" ${(state.money < 38 || clUsed('cl_ther')) ? 'disabled' : ''}>${clUsed('cl_ther') ? '✓ TERAPIA FEITA' : '🛋️ TERAPIA FAMÍLIA (-R$38 · +20%Fam)'}</button>
          <button type="button" class="pixel-btn warn-btn btn-cl-detox" style="font-size:6px;padding:4px 6px;" ${(state.money < 35 || (state.addiction || 0) <= 0 || clUsed('cl_detox')) ? 'disabled' : ''}>${clUsed('cl_detox') ? '✓ DESINTOXICADO' : `💉 DESINTOXICAR (-R$35 · Zera Vício ${state.addiction || 0}%)`}</button>
          <button type="button" class="pixel-btn btn-cl-mass" style="font-size:6px;padding:4px 6px;" ${(state.money < 32 || clUsed('cl_mass')) ? 'disabled' : ''}>${clUsed('cl_mass') ? '✓ MASSAGEM FEITA' : '💆 MASSAGEM (-R$32 · +35%🧠)'}</button>
        </div>
      `;
      clCard.querySelector('.btn-cl-check').addEventListener('click', () => {
        if (state.money < 45 || clUsed('cl_check')) return;
        markCl('cl_check');
        state.money -= 45; state.endDayBaseNet -= 45; state.health = Math.min(100, state.health + 40);
        state.injuredBlur = false; document.body.classList.remove('injured-blur');
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🩺 Check-up completo! +40% ❤️ Saúde e sequelas curadas!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      clCard.querySelector('.btn-cl-ther').addEventListener('click', () => {
        if (state.money < 38 || clUsed('cl_ther')) return;
        markCl('cl_ther');
        state.money -= 38; state.endDayBaseNet -= 38;
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 20); });
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🛋️ Terapia Familiar realizada (+20% Conforto geral — casamento salvo)!';
        saveProgress(); updateHUD(); renderFamilyPanel(); renderEnddayHubMenus();
      });
      clCard.querySelector('.btn-cl-detox').addEventListener('click', () => {
        if (state.money < 35 || clUsed('cl_detox')) return;
        markCl('cl_detox');
        state.money -= 35; state.endDayBaseNet -= 35; state.addiction = 0;
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '💉 Desintoxicação concluída! Seu Vício foi zerado (0%)!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      clCard.querySelector('.btn-cl-mass').addEventListener('click', () => {
        if (state.money < 32 || clUsed('cl_mass')) return;
        markCl('cl_mass');
        state.money -= 32; state.endDayBaseNet -= 32; state.sanity = Math.min(100, state.sanity + 35);
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '💆 Massagem clandestina concluída (+35% 🧠 Sanidade)!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      els.clinicBody.appendChild(clCard);

      const wkCard = document.createElement('div');
      wkCard.className = 'extra-mini-card';
      wkCard.innerHTML = `
        <strong style="color:#ffd86b;">🛠️ OFICINA &amp; PREPARO DO GUICHÊ</strong>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;">
          <button type="button" class="pixel-btn primary btn-wk-clean" style="font-size:6px;padding:4px 6px;" ${state.money < 20 ? 'disabled' : ''}>🧽 LIMPAR VIDRO/TIROS (-R$20 · +6%🧠)</button>
          <button type="button" class="pixel-btn accent btn-wk-thermos" style="font-size:6px;padding:4px 6px;" ${(state.thermosCoffeeReady || state.money < 22) ? 'disabled' : ''}>${state.thermosCoffeeReady ? '✓ CAFÉ PRONTO' : '☕ GARRAFA TÉRMICA (-R$22 · +10% Tempo)'}</button>
          <button type="button" class="pixel-btn warn-btn btn-wk-ammo" style="font-size:6px;padding:4px 6px;" ${state.money < 25 ? 'disabled' : ''}>🔫 MUNIÇÃO EXTRA (-R$25 · +3 Balas)</button>
        </div>
      `;
      wkCard.querySelector('.btn-wk-clean').addEventListener('click', () => {
        if (state.money < 20) return;
        state.money -= 20; state.endDayBaseNet -= 20; state.boothScars = [];
        state.sanity = Math.min(100, state.sanity + 6);
        window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🧽 Vidro lavado e marcas de sangue/tiros removidas (+6% 🧠)!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      wkCard.querySelector('.btn-wk-thermos').addEventListener('click', () => {
        if (state.thermosCoffeeReady || state.money < 22) return;
        state.money -= 22; state.endDayBaseNet -= 22; state.thermosCoffeeReady = true;
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '☕ Garrafa térmica preparada! Amanhã o turno será 10% mais lento!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      wkCard.querySelector('.btn-wk-ammo').addEventListener('click', () => {
        if (state.money < 25) return;
        state.money -= 25; state.endDayBaseNet -= 25; state.ammo = Math.min(16, state.ammo + 3);
        window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🔫 +3 Balas adicionadas à gaveta do Guichê 04!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      els.clinicBody.appendChild(wkCard);

      // === 27. Clube de Tiro + 28. Advogado Criminalista + 30. Oficina Ilegal + 21. Conselho de Família ===
      if (window.AdvancedSystems) {
        const proCard = document.createElement('div');
        proCard.className = 'extra-mini-card';
        const modBtns = (window.AdvancedSystems.ILLEGAL_BOOTH_MODS || []).map(m => {
          const owned = (state.illegalBoothMods || []).includes(m.id);
          return `<button type="button" class="pixel-btn warn-btn btn-buy-mod" data-id="${m.id}" style="font-size:6px;padding:4px 5px;" ${owned || state.money < m.cost ? 'disabled' : ''} title="${m.desc}">${owned ? `✓ ${m.icon}` : `${m.icon} ${m.name} (-R$${m.cost})`}</button>`;
        }).join('');
        const famBtns = (window.AdvancedSystems.FAMILY_COUNCIL_EVENTS || []).map(f => {
          const done = (state.familyDecisions || []).includes(f.id);
          return `<button type="button" class="pixel-btn primary btn-fam-dec" data-id="${f.id}" style="font-size:6px;padding:4px 5px;" ${done || state.money < f.cost ? 'disabled' : ''} title="${f.desc}">${done ? `✓ ${f.title}` : `${f.title} (-R$${f.cost})`}</button>`;
        }).join('');
        proCard.innerHTML = `
          <strong style="color:#ffd86b;">🥊 TREINO, ADVOGADO, OFICINA ILEGAL &amp; CONSELHO DE FAMÍLIA</strong>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button type="button" class="pixel-btn accent btn-buy-combat" style="font-size:6px;padding:4px 6px;" ${(state.combatTrained || state.money < 160) ? 'disabled' : ''}>${state.combatTrained ? '✓ 🥊 CLUBE DE TIRO (+1.5s Duelo)' : '🥊 CLUBE DE TIRO (-R$160 · +1.5s Duelo)'}</button>
            <button type="button" class="pixel-btn primary btn-buy-lawyer" style="font-size:6px;padding:4px 6px;" ${(state.hasCriminalLawyer || state.money < 190) ? 'disabled' : ''}>${state.hasCriminalLawyer ? '✓ ⚖️ ADVOGADO RETIDO (-25% Multas)' : '⚖️ ADVOGADO CRIMINALISTA (-R$190)'}</button>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">${modBtns}</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">${famBtns}</div>
        `;
        proCard.querySelector('.btn-buy-combat').addEventListener('click', () => {
          if (state.combatTrained || state.money < 160) return;
          state.money -= 160; state.endDayBaseNet -= 160; state.combatTrained = true;
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🥊 Treino de Combate & Colete concluído (+1,5s permanente nos duelos)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        proCard.querySelector('.btn-buy-lawyer').addEventListener('click', () => {
          if (state.hasCriminalLawyer || state.money < 190) return;
          state.money -= 190; state.endDayBaseNet -= 190; state.hasCriminalLawyer = true;
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '⚖️ Advogado Criminalista retido (-25% multas e -10% Calor/dia)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        proCard.querySelectorAll('.btn-buy-mod').forEach(btn => {
          btn.addEventListener('click', () => {
            const m = (window.AdvancedSystems.ILLEGAL_BOOTH_MODS || []).find(x => x.id === btn.dataset.id);
            if (!m || (state.illegalBoothMods || []).includes(m.id) || state.money < m.cost) return;
            state.money -= m.cost; state.endDayBaseNet -= m.cost;
            state.illegalBoothMods = [...(state.illegalBoothMods || []), m.id];
            window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = `🔧 Modificação ilegal instalada: ${m.icon} ${m.name}!`;
            saveProgress(); updateHUD(); renderEnddayHubMenus();
          });
        });
        proCard.querySelectorAll('.btn-fam-dec').forEach(btn => {
          btn.addEventListener('click', () => {
            const f = (window.AdvancedSystems.FAMILY_COUNCIL_EVENTS || []).find(x => x.id === btn.dataset.id);
            if (!f || (state.familyDecisions || []).includes(f.id) || state.money < f.cost) return;
            state.money -= f.cost; state.endDayBaseNet -= f.cost;
            state.familyDecisions = [...(state.familyDecisions || []), f.id];
            state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + f.comfort); });
            window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = `👨‍👩‍👧‍👦 Decisão de Família aprovada: ${f.title}!`;
            saveProgress(); updateHUD(); renderFamilyPanel(); renderEnddayHubMenus();
          });
        });
        els.clinicBody.appendChild(proCard);

        // === 6. Cofre Residencial + 10. Oficina Tintas + 14. Guarda-Costas + 25. Criogenia + 28. Bunker 4 Níveis ===
        const survCard = document.createElement('div');
        survCard.className = 'extra-mini-card';
        const nextBunker = (window.AdvancedSystems.BUNKER_LEVELS || []).find(b => b.lvl === (state.bunkerLevel || 0) + 1);
        survCard.innerHTML = `
          <strong style="color:#82f0a9;">☢️ BUNKER, CRIOGENIA, SEGURANÇA &amp; OFICINA DE TINTAS</strong>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button type="button" class="pixel-btn primary btn-home-sec" style="font-size:6px;padding:4px 5px;" ${((state.homeSecurityLevel || 0) >= 1 || state.money < 140) ? 'disabled' : ''}>${state.homeSecurityLevel ? '✓ 🔒 COFRE RESIDENCIAL' : '🔒 COFRE EM CASA (-R$140 · Evita Roubo)'}</button>
            <button type="button" class="pixel-btn accent btn-bodyguard" style="font-size:6px;padding:4px 5px;" ${(state.hasBodyguard || state.money < 180) ? 'disabled' : ''}>${state.hasBodyguard ? '✓ 🕶️ GUARDA-COSTAS ATIVO' : '🕶️ GUARDA-COSTAS (-R$180)'}</button>
            <button type="button" class="pixel-btn btn-ink-lab" style="font-size:6px;padding:4px 5px;" ${(state.stampInkLab || state.money < 130) ? 'disabled' : ''}>${state.stampInkLab ? '✓ 🧪 OFICINA TINTAS (20+ tinta/d)' : '🧪 OFICINA CARIMBOS/TINTAS (-R$130)'}</button>
            <button type="button" class="pixel-btn warn-btn btn-cryo" style="font-size:6px;padding:4px 5px;" ${state.money < 380 ? 'disabled' : ''}>❄️ CRIOGENIA IMORTAL (-R$380 · 100% ❤️/🧠 · ${state.cryoRejuvenations || 0}×)</button>
            ${nextBunker ? `<button type="button" class="pixel-btn primary btn-bunker-up" style="font-size:6px;padding:4px 5px;" ${state.money < nextBunker.cost ? 'disabled' : ''} title="${nextBunker.desc}">${nextBunker.icon} ${nextBunker.name} (-R$${nextBunker.cost})</button>` : '<span style="font-size:12px;color:#82f0a9;">✓ ☢️ BUNKER NV.4 MÁXIMO!</span>'}
          </div>
        `;
        const buySurv = (cost, msg, fn) => {
          if (state.money < cost) return;
          state.money -= cost; state.endDayBaseNet -= cost; fn();
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = msg; saveProgress(); updateHUD(); renderEnddayHubMenus();
        };
        survCard.querySelector('.btn-home-sec').addEventListener('click', () => buySurv(140, '🔒 Cofre blindado instalado em casa (protegido contra ladrões)!', () => { state.homeSecurityLevel = 1; }));
        survCard.querySelector('.btn-bodyguard').addEventListener('click', () => buySurv(180, '🕶️ Guarda-Costas particular contratado!', () => { state.hasBodyguard = true; }));
        survCard.querySelector('.btn-ink-lab').addEventListener('click', () => buySurv(130, '🧪 Oficina de Carimbos & Tintas montada (20+ tinta/dia)!', () => { state.stampInkLab = true; }));
        survCard.querySelector('.btn-cryo').addEventListener('click', () => buySurv(380, '❄️ Rejuvenescimento Criogênico concluído (100% ❤️ Saúde & 100% 🧠 Sanidade)!', () => {
          state.cryoRejuvenations = (state.cryoRejuvenations || 0) + 1; state.health = 100; state.sanity = 100;
        }));
        const bBnk = survCard.querySelector('.btn-bunker-up');
        if (bBnk && nextBunker) bBnk.addEventListener('click', () => buySurv(nextBunker.cost, `${nextBunker.icon} ${nextBunker.name} construído!`, () => { state.bunkerLevel = nextBunker.lvl; }));
        els.clinicBody.appendChild(survCard);
      }
    }

    // 4. 📈 PATRIMÔNIO LÍQUIDO & 🎒 INVENTÁRIO PESSOAL
    if (els.financeBody) {
      const bizVal = (window.AdvancedSystems ? window.AdvancedSystems.BUSINESS_CATALOG : [])
        .reduce((a, b) => a + (Array.isArray(state.businesses) && state.businesses.includes(b.id) ? b.cost : 0), 0);
      const stockVal = (window.GameData.STOCK_MARKET_LIST || [])
        .reduce((a, s) => a + ((state.stocks && state.stocks[s.id]) || 0) * ((state.stockPrices && state.stockPrices[s.id]) || s.basePrice), 0);
      const netWorth = state.money + (state.basementCash || 0) + (state.frozenBankCash || 0) + bizVal + stockVal;
      const decors = (state.peddlerDecors || []).map(d => `${d.icon} ${d.name}`).join(' · ') || 'Nenhuma ainda';
      els.financeBody.innerHTML = `
        <div class="extra-mini-card" style="border-color:#ffd86b;">
          <strong style="color:#ffd86b;">📈 RESUMO DO PATRIMÔNIO LÍQUIDO: R$ ${netWorth}</strong>
          <div style="font-size:13.5px;color:#dce6d2;margin-top:4px;line-height:1.45;">
            • Caixa Visível: <strong>R$ ${state.money}</strong> · Porão Secreto: <strong style="color:#82f0a9;">R$ ${state.basementCash || 0}</strong><br/>
            • Banco Congelado: <strong>R$ ${state.frozenBankCash || 0}</strong> (${state.frozenBankDays || 0}d) · Ações: <strong>R$ ${stockVal}</strong><br/>
            • Negócios de Fachada: <strong>R$ ${bizVal}</strong> · Dívidas (Agiota/Consig.): <strong style="color:#ff857a;">R$ ${(state.loanSharkDebt || 0) + (state.govLoan || 0)}</strong>
          </div>
        </div>
        <div class="extra-mini-card">
          <strong style="color:#82f0a9;">🎒 INVENTÁRIO, OFFSHORE, IMÓVEIS &amp; CÂMBIO NEGRO</strong>
          <div style="font-size:13.5px;color:#dce6d2;margin-top:4px;line-height:1.45;">
            • 🏦 Conta Offshore Suíça: <strong style="color:#ffd86b;">R$ ${state.offshoreCash || 0}</strong> (protegida de bloqueios!)<br/>
            • 💊 Calmantes: <strong>${state.pills || 0}</strong> · 🥃 Pingas: <strong>${state.booze || 0}</strong> · 🔑 Chaves: <strong>${state.criminalVaultKeys || 0}</strong> · 🔫 Balas: <strong>${state.ammo || 0}</strong><br/>
            • 🏆 Relíquias de Dinastia: <strong>${(state.dynastyRelics || []).length ? (state.dynastyRelics || []).join(', ') : 'Nenhuma ainda (Geração #2+)'}</strong><br/>
            • 🪴 Decorações da Mesa: ${decors}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
            <button type="button" class="pixel-btn primary btn-off-dep" style="font-size:6px;padding:4px 5px;" ${state.money < 100 ? 'disabled' : ''}>🏦 ENVIAR R$100 OFFSHORE (-10% taxa)</button>
            <button type="button" class="pixel-btn accent btn-off-wdr" style="font-size:6px;padding:4px 5px;" ${(state.offshoreCash || 0) < 50 ? 'disabled' : ''}>💸 SACAR R$50 OFFSHORE</button>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${((window.AdvancedSystems && window.AdvancedSystems.FORECLOSURE_PROPERTIES) || []).map(p => {
              const owned = (state.foreclosureProps || []).includes(p.id);
              return `<button type="button" class="pixel-btn small btn-buy-prop" data-id="${p.id}" ${owned || state.money < p.cost ? 'disabled' : ''}>${owned ? `✓ ${p.icon} +R$${p.dailyRent}/d` : `${p.icon} ${p.name} (-R$${p.cost})`}</button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${((window.AdvancedSystems && window.AdvancedSystems.FOREIGN_CURRENCIES) || []).map(fc => {
              const pr = (state.fxPrices && state.fxPrices[fc.id]) || fc.base;
              const qty = (state.fxWallet && state.fxWallet[fc.id]) || 0;
              return `<button type="button" class="pixel-btn small btn-fx-buy" data-id="${fc.id}" ${state.money < pr ? 'disabled' : ''}>${fc.icon} +1 (${pr}) [${qty}]</button>
                      <button type="button" class="pixel-btn warn-btn btn-fx-sell" data-id="${fc.id}" style="font-size:6px;padding:3px 5px;" ${qty <= 0 ? 'disabled' : ''}>VENDER</button>`;
            }).join('')}
          </div>
        </div>
      `;
      const bDep = els.financeBody.querySelector('.btn-off-dep');
      if (bDep) bDep.addEventListener('click', () => {
        if (state.money < 100) return;
        state.money -= 100; state.endDayBaseNet -= 100; state.offshoreCash = (state.offshoreCash || 0) + 90;
        window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🏦 R$ 90 enviados para sua Conta Offshore Suíça!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      const bWdr = els.financeBody.querySelector('.btn-off-wdr');
      if (bWdr) bWdr.addEventListener('click', () => {
        if ((state.offshoreCash || 0) < 50) return;
        state.offshoreCash -= 50; state.money += 50; state.endDayBaseNet += 50;
        window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '💸 R$ 50 repatriados da Conta Offshore!';
        saveProgress(); updateHUD(); renderEnddayHubMenus();
      });
      els.financeBody.querySelectorAll('.btn-buy-prop').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = (window.AdvancedSystems.FORECLOSURE_PROPERTIES || []).find(x => x.id === btn.dataset.id);
          if (!p || (state.foreclosureProps || []).includes(p.id) || state.money < p.cost) return;
          state.money -= p.cost; state.endDayBaseNet -= p.cost;
          state.foreclosureProps = [...(state.foreclosureProps || []), p.id];
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🏘️ Imóvel arrematado em leilão: ${p.name} (+R$ ${p.dailyRent}/dia)!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
      });
      els.financeBody.querySelectorAll('.btn-fx-buy').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const pr = (state.fxPrices && state.fxPrices[id]) || 30;
          if (state.money < pr) return;
          state.money -= pr; state.endDayBaseNet -= pr;
          if (!state.fxWallet) state.fxWallet = {};
          state.fxWallet[id] = (state.fxWallet[id] || 0) + 1;
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
      });
      els.financeBody.querySelectorAll('.btn-fx-sell').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const pr = (state.fxPrices && state.fxPrices[id]) || 30;
          if (!state.fxWallet || (state.fxWallet[id] || 0) <= 0) return;
          state.fxWallet[id]--; state.money += pr; state.endDayBaseNet += pr;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
      });

      // === 5. Plano de Fuga + 9. Seguro Família + 17. Previdência + 27. Coleções Raras + 29. Mutadores NG+ + 21. Conselho ===
      if (window.AdvancedSystems) {
        const finPlus = document.createElement('div');
        finPlus.className = 'extra-mini-card';
        const nextEsc = (window.AdvancedSystems.ESCAPE_PLAN_STAGES || []).find(s => s.step === (state.escapePlanStage || 0) + 1);
        finPlus.innerHTML = `
          <strong style="color:#ffd86b;">✈️ PLANO DE FUGA, PREVIDÊNCIA, COLEÇÕES &amp; MUTADORES</strong>
          <div style="font-size:12.5px;color:#dce6d2;margin-top:3px;">
            • 🏦 Previdência Privada (+8%/5d): <strong>R$ ${state.pensionFund || 0}</strong> (Trava: ${state.pensionLockDays || 0}d) · ✈️ Plano de Fuga: <strong>${state.escapePlanStage || 0}/4</strong>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${nextEsc ? `<button type="button" class="pixel-btn warn-btn btn-esc-step" style="font-size:6px;padding:4px 5px;" ${state.money < nextEsc.cost ? 'disabled' : ''}>✈️ ETAPA ${nextEsc.step}: ${nextEsc.name} (-R$${nextEsc.cost})</button>` : '<span style="font-size:12px;color:#82f0a9;">✓ ✈️ ROTA DE EXÍLIO PRONTA!</span>'}
            <button type="button" class="pixel-btn primary btn-pen-dep" style="font-size:6px;padding:4px 5px;" ${state.money < 100 ? 'disabled' : ''}>🏦 APLICAR R$100 PREVIDÊNCIA</button>
            <button type="button" class="pixel-btn accent btn-pen-wdr" style="font-size:6px;padding:4px 5px;" ${(state.pensionFund || 0) <= 0 ? 'disabled' : ''}>💸 RESGATAR PREVIDÊNCIA</button>
            <button type="button" class="pixel-btn btn-fam-ins" style="font-size:6px;padding:4px 5px;" ${(state.familyLifeInsurance || state.money < 110) ? 'disabled' : ''}>${state.familyLifeInsurance ? '✓ 🛡️ SEGURO FAMÍLIA VIP' : '🛡️ SEGURO VIDA FAMÍLIA (-R$110)'}</button>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${(window.AdvancedSystems.RARE_COLLECTIONS || []).map(rc => {
              const owned = (state.rareCollections || []).includes(rc.id);
              return `<button type="button" class="pixel-btn small btn-rare-col" data-id="${rc.id}" ${(owned || state.money < rc.cost) ? 'disabled' : ''} title="${rc.desc}">${owned ? `✓ ${rc.icon}` : `${rc.icon} ${rc.name} (-R$${rc.cost})`}</button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            ${(window.AdvancedSystems.NG_PLUS_MUTATORS || []).map(m => {
              const on = (state.ngMutators || []).includes(m.id);
              return `<button type="button" class="pixel-btn small btn-ng-mut" data-id="${m.id}">${on ? '✅ ' : '⬜ '}${m.label}</button>`;
            }).join('')}
          </div>
        `;
        const bEsc = finPlus.querySelector('.btn-esc-step');
        if (bEsc && nextEsc) bEsc.addEventListener('click', () => {
          if (state.money < nextEsc.cost) return;
          state.money -= nextEsc.cost; state.endDayBaseNet -= nextEsc.cost; state.escapePlanStage = nextEsc.step;
          window.RetroAudio.playBuy(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `✈️ Etapa ${nextEsc.step}/4 do Plano de Fuga concluída: ${nextEsc.name}!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        finPlus.querySelector('.btn-pen-dep').addEventListener('click', () => {
          if (state.money < 100) return;
          state.money -= 100; state.endDayBaseNet -= 100; state.pensionFund = (state.pensionFund || 0) + 100; state.pensionLockDays = 10;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🏦 R$ 100 aplicados na Previdência Privada (+8% juros compostos a cada 5 dias)!';
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        finPlus.querySelector('.btn-pen-wdr').addEventListener('click', () => {
          if ((state.pensionFund || 0) <= 0) return;
          const mult = (state.pensionLockDays || 0) > 0 ? 0.85 : 1;
          const out = Math.round(state.pensionFund * mult);
          state.pensionFund = 0; state.money += out; state.endDayBaseNet += out;
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `💸 Previdência resgatada: +R$ ${out}${mult < 1 ? ' (15% multa de saque antecipado)' : ''}!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        });
        finPlus.querySelector('.btn-fam-ins').addEventListener('click', () => {
          if (state.familyLifeInsurance || state.money < 110) return;
          state.money -= 110; state.endDayBaseNet -= 110; state.familyLifeInsurance = true;
          state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 15); });
          window.RetroAudio.playMatchOk(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = '🛡️ Seguro de Vida VIP Familiar contratado (+15% Conforto)!';
          saveProgress(); updateHUD(); renderFamilyPanel(); renderEnddayHubMenus();
        });
        finPlus.querySelectorAll('.btn-rare-col').forEach(btn => btn.addEventListener('click', () => {
          const rc = window.AdvancedSystems.RARE_COLLECTIONS.find(x => x.id === btn.dataset.id);
          if (!rc || (state.rareCollections || []).includes(rc.id) || state.money < rc.cost) return;
          state.money -= rc.cost; state.endDayBaseNet -= rc.cost;
          state.rareCollections = [...(state.rareCollections || []), rc.id];
          window.RetroAudio.playCash(); els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🏆 Coleção rara completada: ${rc.name} (${rc.desc})!`;
          saveProgress(); updateHUD(); renderEnddayHubMenus();
        }));
        finPlus.querySelectorAll('.btn-ng-mut').forEach(btn => btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const cur = state.ngMutators || [];
          state.ngMutators = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
          window.RetroAudio.playClick(); saveProgress(); renderEnddayHubMenus();
        }));
        els.financeBody.appendChild(finPlus);
      }
    }
  }

  function renderHomeLobbyMail() {
    // 📺 22. TV Estatal Interativa + 🏢 21. Assembleia de Condomínio (a cada 10 dias)
    if (els.homeStateTv && window.AdvancedSystems) {
      const progs = window.AdvancedSystems.STATE_TV_PROGRAMS || [];
      const prog = progs[state.day % Math.max(1, progs.length)];
      let condoHtml = '';
      if (state.day >= 10 && state.day % 10 === 0 && !state.condoVotedDay) {
        const cv = window.AdvancedSystems.CONDO_VOTES[Math.floor(state.day / 10) % window.AdvancedSystems.CONDO_VOTES.length];
        condoHtml = `
          <div style="margin-top:6px;padding:6px;background:#241c12;border:2px solid #d49b38;">
            <strong style="color:#ffd86b;">${cv.title}</strong>
            <div style="font-size:12.5px;margin:3px 0;">${cv.desc}</div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              ${cv.options.map((o, idx) => `<button type="button" class="pixel-btn small btn-condo-opt" data-idx="${idx}">${o.label}</button>`).join('')}
            </div>
          </div>
        `;
      }
      els.homeStateTv.innerHTML = prog ? `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="color:#82f0a9;">${prog.title}</strong>
          <button type="button" id="btn-watch-state-tv" class="pixel-btn small" ${state.watchedTvToday ? 'disabled' : ''}>${state.watchedTvToday ? '✅ ASSISTIDO' : '📺 ASSISTIR'}</button>
        </div>
        <div style="font-size:12.5px;margin-top:3px;color:#d6e0cc;">${prog.text}</div>
        ${condoHtml}
      ` : condoHtml;
      const tvBtn = document.getElementById('btn-watch-state-tv');
      if (tvBtn && prog) {
        tvBtn.addEventListener('click', () => {
          if (state.watchedTvToday) return;
          state.watchedTvToday = true;
          changeSanity(prog.effects.sanity || 4);
          if (prog.effects.gov) changeFactionRep(prog.effects.gov, 0);
          window.RetroAudio.playMatchOk();
          els.enddayStatusMsg.textContent = `📺 Você assistiu à TV Estatal (+${prog.effects.sanity}% Sanidade${prog.effects.gov ? `, +${prog.effects.gov}% GOV` : ''})!`;
          updateHUD(); renderHomeLobbyMail();
        });
      }
      els.homeStateTv.querySelectorAll('.btn-condo-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const cv = window.AdvancedSystems.CONDO_VOTES[Math.floor(state.day / 10) % window.AdvancedSystems.CONDO_VOTES.length];
          const opt = cv.options[Number(btn.dataset.idx)];
          if (!opt) return;
          state.condoVotedDay = state.day;
          if (opt.feeDelta) state.condoFeeDelta = (state.condoFeeDelta || 0) + opt.feeDelta;
          if (opt.money) { state.money += opt.money; state.endDayBaseNet += opt.money; }
          if (opt.sanity) changeSanity(opt.sanity);
          if (opt.heat) state.bmHeat = Math.max(0, Math.min(100, (state.bmHeat || 0) + opt.heat));
          window.RetroAudio.playStamp();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🏢 Voto registrado na Assembleia de Condomínio!`;
          saveProgress(); updateHUD(); renderHomeLobbyMail();
        });
      });
    }

    // 📝 23. Mural de Recados Online entre Oficiais (Redis /api/account)
    if (els.homeWallNotes) {
      els.homeWallNotes.innerHTML = `
        <div style="font-family:var(--font-pixel);font-size:7px;color:#ffd86b;margin-bottom:4px;">📝 MURAL DE RECADOS DOS GUICHÊS (ONLINE)</div>
        <div style="display:flex;gap:4px;margin-bottom:5px;">
          <input id="wall-note-input" type="text" maxlength="100" placeholder="Deixe um recado pra outros jogadores..." style="flex:1;background:#101410;color:#f4eedb;border:1px solid #59634c;padding:3px 6px;font-size:12.5px;" />
          <button type="button" id="btn-wall-post" class="pixel-btn primary" style="font-size:6px;padding:3px 6px;">POSTAR</button>
        </div>
        <div id="wall-notes-feed" style="max-height:95px;overflow-y:auto;">Carregando recados...</div>
      `;
      const feedEl = document.getElementById('wall-notes-feed');
      const loadWall = () => {
        fetch('/api/account').then(r => r.json()).then(d => {
          const notes = (d && Array.isArray(d.wallNotes)) ? d.wallNotes : [];
          if (!feedEl) return;
          feedEl.innerHTML = notes.length
            ? notes.slice(0, 8).map(n => `<div class="wall-note-item"><strong>${n.author} (G-${n.booth}):</strong> ${n.text}</div>`).join('')
            : '<div style="font-size:12px;color:#99a38f;">Nenhum recado ainda. Seja o primeiro oficial a escrever na parede!</div>';
        }).catch(() => {
          if (feedEl) feedEl.innerHTML = '<div style="font-size:12px;color:#99a38f;">Mural offline no momento.</div>';
        });
      };
      loadWall();
      const postBtn = document.getElementById('btn-wall-post');
      if (postBtn) {
        postBtn.addEventListener('click', () => {
          const inp = document.getElementById('wall-note-input');
          const txt = (inp && inp.value || '').trim();
          if (txt.length < 3) return;
          postBtn.disabled = true;
          fetch('/api/account', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'wall_post',
              displayName: (authSession && (authSession.displayName || authSession.username)) || 'Oficial Anônimo',
              boothNumber: getMyBoothNumber(),
              text: txt
            })
          }).then(() => {
            if (inp) inp.value = '';
            window.RetroAudio.playStamp();
            loadWall();
          }).finally(() => { postBtn.disabled = false; });
        });
      }
    }

    // 🗺️ MAPA VIVO DE BUROCRÁTIA (reage ao Caos, Facções e Criminosos — intervenção real!)
    if (els.homeCityMap) {
      const chaos = state.cityChaos || 15;
      const districts = window.GameData.CITY_DISTRICTS || [];
      els.homeCityMap.innerHTML = '';
      districts.forEach((dist, idx) => {
        const localHeat = Math.min(100, Math.max(0, chaos + (idx === 2 ? (100 - (state.govRep || 50)) / 3 : 0) + (idx === 1 && state.contagionBreachedToday ? 35 : 0)));
        const inCrisis = localHeat >= 45;
        const statusTxt = inCrisis ? `🔥 CAOS (${Math.round(localHeat)}%)` : `✅ ESTÁVEL (${Math.round(localHeat)}%)`;
        const tile = document.createElement('div');
        tile.className = `city-district-tile ${inCrisis ? 'crisis' : ''}`;
        const calmUsed = Boolean(state.dailyEnddayActions && state.dailyEnddayActions['calm_' + idx]);
        tile.innerHTML = `
          <div><strong>${dist.icon} ${dist.name}</strong></div>
          <div style="color:${inCrisis ? '#ff8b7a' : '#82f0a9'};">${statusTxt}</div>
          ${inCrisis ? `<button type="button" class="pixel-btn primary btn-dist-calm" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 45 || calmUsed) ? 'disabled' : ''}>${calmUsed ? '✓ REFORÇO ENVIADO' : '🚔 ACALMAR (-R$ 45)'}</button>` : ''}
        `;
        const calmBtn = tile.querySelector('.btn-dist-calm');
        if (calmBtn) {
          calmBtn.addEventListener('click', () => {
            if (state.money < 45 || (state.dailyEnddayActions && state.dailyEnddayActions['calm_' + idx])) return;
            if (!state.dailyEnddayActions) state.dailyEnddayActions = {};
            state.dailyEnddayActions['calm_' + idx] = true;
            state.money -= 45;
            state.endDayBaseNet -= 45;
            state.cityChaos = Math.max(0, (state.cityChaos || 15) - 18);
            changeFactionRep(6, -3);
            state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 5); });
            window.RetroAudio.playMatchOk();
            els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = `🚔 Você financiou reforço em ${dist.name}! (-18% Caos Urbano, +6% GOV, +5% Família)`;
            saveProgress(); updateHUD(); renderFamilyPanel(); renderHomeLobbyMail();
          });
        }
        els.homeCityMap.appendChild(tile);
      });
    }

    // ⚔️ RIVALIDADE (GUICHÊ 03) & 🎭 ARCOS DE 5 PERSONAGENS COM MEMÓRIA
    if (els.homeStoryArcs) {
      els.homeStoryArcs.innerHTML = '';
      const rivalCard = document.createElement('div');
      rivalCard.className = 'story-arc-row';
      const myPts = state.correctCount || 0;
      const rPts = state.rivalScore || 0;
      const rivUsed = Boolean(state.dailyEnddayActions && state.dailyEnddayActions.rival_act);
      rivalCard.innerHTML = `
        <div><strong>⚔️ GUICHÊ 03 (Jorginho)</strong> · Você: <strong>${myPts}</strong> vs Ele: <strong>${rPts}</strong> ${rivUsed ? '<span style="color:#ffd86b;">(1×/noite feita)</span>' : ''}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
          <button type="button" class="pixel-btn warn-btn btn-riv-sab" style="font-size:5.5px;padding:3px 5px;" ${(state.money < 25 || rivUsed) ? 'disabled' : ''}>🧴 SABOTAR (-R$ 25)</button>
          <button type="button" class="pixel-btn primary btn-riv-rep" style="font-size:5.5px;padding:3px 5px;" ${rivUsed ? 'disabled' : ''}>🕵️ DENUNCIAR</button>
          <button type="button" class="pixel-btn accent btn-riv-deal" style="font-size:5.5px;padding:3px 5px;" ${rivUsed ? 'disabled' : ''}>🤝 ESQUEMA (+R$ 55)</button>
        </div>
      `;
      rivalCard.querySelector('.btn-riv-sab').addEventListener('click', () => {
        if (state.money < 25 || (state.dailyEnddayActions && state.dailyEnddayActions.rival_act)) return;
        if (!state.dailyEnddayActions) state.dailyEnddayActions = {};
        state.dailyEnddayActions.rival_act = true;
        state.money -= 25; state.endDayBaseNet -= 25;
        state.rivalScore = Math.max(0, (state.rivalScore || 0) - 5);
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 5);
        if (state.storyArcs) state.storyArcs.fiscal_rival = Math.min(3, (state.storyArcs.fiscal_rival || 0) + 1);
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🧴 Você colou o carimbo do Jorginho com supercola! (-5 pts pra ele!)';
        saveProgress(); updateHUD(); renderHomeLobbyMail();
      });
      rivalCard.querySelector('.btn-riv-rep').addEventListener('click', () => {
        if (state.dailyEnddayActions && state.dailyEnddayActions.rival_act) return;
        if (!state.dailyEnddayActions) state.dailyEnddayActions = {};
        state.dailyEnddayActions.rival_act = true;
        state.rivalScore = Math.max(0, (state.rivalScore || 0) - 3);
        changeFactionRep(5, 0);
        if (state.storyArcs) state.storyArcs.ia_agent = Math.min(3, (state.storyArcs.ia_agent || 0) + 1);
        els.enddayStatusMsg.textContent = '🕵️ Você denunciou o Jorginho pro chefe (+5% GOV, -3 pts dele)!';
        saveProgress(); updateHUD(); renderHomeLobbyMail();
      });
      rivalCard.querySelector('.btn-riv-deal').addEventListener('click', () => {
        if (state.dailyEnddayActions && state.dailyEnddayActions.rival_act) return;
        if (!state.dailyEnddayActions) state.dailyEnddayActions = {};
        state.dailyEnddayActions.rival_act = true;
        state.money += 55; state.endDayBaseNet += 55;
        state.bmHeat = Math.min(100, (state.bmHeat || 0) + 10);
        if (state.storyArcs) state.storyArcs.cartel_boss = Math.min(3, (state.storyArcs.cartel_boss || 0) + 1);
        window.RetroAudio.playCash();
        els.ledgerTotal.textContent = `R$ ${state.money}`;
        els.enddayStatusMsg.textContent = '🤝 Esquema em dupla com o Guichê 03! (+R$ 55, +10% Calor)!';
        saveProgress(); updateHUD(); renderHomeLobbyMail();
      });
      els.homeStoryArcs.appendChild(rivalCard);

      (window.GameData.STORY_ARCS_CATALOG || []).forEach(arc => {
        const lvl = (state.storyArcs && state.storyArcs[arc.id]) || 0;
        const claimedKey = `${arc.id}_claimed`;
        const claimed = Boolean(state.storyArcs && state.storyArcs[claimedKey]);
        const row = document.createElement('div');
        row.className = 'story-arc-row';
        const stageTxt = lvl === 0 ? 'Ainda sem histórico relevante.' : (arc.stages[Math.min(2, lvl - 1)] || '');
        row.innerHTML = `
          <div style="display:flex;justify-content:space-between;gap:6px;">
            <span>${arc.icon} <strong>${arc.name}</strong> (Nv.${lvl}/3)</span>
            ${(lvl >= 3 && !claimed) ? `<button type="button" class="pixel-btn primary btn-arc-claim" style="font-size:5.5px;padding:2px 5px;">🎁 RESGATAR DESFECHO</button>` : (claimed ? '<span style="color:#82f0a9;">✓ CONCLUÍDO</span>' : '')}
          </div>
          <div style="font-size:12.5px;color:#b8c2ad;margin-top:2px;">${stageTxt}</div>
        `;
        const cBtn = row.querySelector('.btn-arc-claim');
        if (cBtn) {
          cBtn.addEventListener('click', () => {
            if (!state.storyArcs) state.storyArcs = {};
            state.storyArcs[claimedKey] = true;
            if (arc.id === 'fiscal_rival') { state.money += 90; state.endDayBaseNet += 90; state.bmHeat = Math.max(0, (state.bmHeat || 0) - 10); }
            else if (arc.id === 'rebel_leader') { state.money += 80; state.endDayBaseNet += 80; state.sanity = Math.min(100, state.sanity + 20); }
            else if (arc.id === 'cartel_boss') { state.money += 110; state.endDayBaseNet += 110; changeFactionRep(0, 20); }
            else if (arc.id === 'gossip_neighbor') { state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 20); }); }
            else if (arc.id === 'ia_agent') { state.bmHeat = 0; changeFactionRep(15, 0); }
            window.RetroAudio.playCash();
            els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = `🎭 DESFECHO DE ${arc.name.toUpperCase()} RESGATADO! (${arc.rewardDesc})`;
            saveProgress(); updateHUD(); renderFamilyPanel(); renderHomeLobbyMail();
          });
        }
        els.homeStoryArcs.appendChild(row);
      });
    }

    if (!els.homeMailboxList) return;
    const mail = state.dailyMail;
    if (!mail) {
      els.homeMailboxList.innerHTML = '<div style="font-size:15px;color:#9ba08d;">Caixa de correio vazia hoje.</div>';
      return;
    }
    if (els.homeLobbyNews) {
      els.homeLobbyNews.textContent = mail.news || '📺 TV da sala fora do ar.';
    }
    els.homeMailboxList.innerHTML = '';

    const updateMailTabBadge = () => {
      if (!els.enddayMobileTabs) return;
      const mailBtn = els.enddayMobileTabs.querySelector('[data-endtab="mail"]');
      const unread = (mail.letters || []).filter(l => !l.resolved).length;
      if (mailBtn) mailBtn.textContent = unread > 0 ? `📬 CARTAS (${unread})` : '📬 CARTAS';
    };
    updateMailTabBadge();

    (mail.letters || []).forEach(letter => {
      const card = document.createElement('div');
      card.className = `mail-envelope-card cat-${letter.cat}`;

      if (!letter.opened) {
        card.innerHTML = `
          <div class="mail-header-row">
            <span>${letter.icon} <strong>${letter.sender}</strong></span>
            <span class="mail-badge">${letter.badge}</span>
          </div>
          <button type="button" class="pixel-btn primary btn-open-mail" style="font-size:6.5px;padding:5px 7px;">✉️ ABRIR ENVELOPE</button>
        `;
        card.querySelector('.btn-open-mail').addEventListener('click', () => {
          letter.opened = true;
          window.RetroAudio.playPaperPick();
          renderHomeLobbyMail();
        });
      } else if (letter.resolved) {
        card.innerHTML = `
          <div class="mail-header-row">
            <span>${letter.icon} <strong>${letter.sender}</strong></span>
            <span class="mail-badge">✓ RESOLVIDA</span>
          </div>
          <div style="font-size:13.5px;color:#a8b89a;">${letter.outcomeText || 'Carta arquivada.'}</div>
        `;
      } else {
        card.innerHTML = `
          <div class="mail-header-row">
            <span>${letter.icon} <strong>${letter.sender}</strong></span>
            <span class="mail-badge">${letter.badge}</span>
          </div>
          <div class="mail-body-text">${letter.body}</div>
          <div class="mail-actions-row">
            ${(letter.actions || []).map(a => `<button type="button" class="pixel-btn btn-mail-act" data-act="${a.id}" style="font-size:6px;padding:4px 6px;">${a.label}</button>`).join('')}
          </div>
        `;
        card.querySelectorAll('.btn-mail-act').forEach(btn => {
          btn.addEventListener('click', () => {
            const act = btn.dataset.act;
            letter.resolved = true;
            let outcome = 'Carta rasgada e jogada no lixo.';
            if (act === 'accept') {
              const caught = Math.random() < 0.35;
              state.money += 50;
              state.endDayBaseNet += 50;
              state.sanity = Math.min(100, state.sanity + 12);
              if (caught) {
                state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 12); });
                state.bmHeat = Math.min(100, (state.bmHeat || 0) + 12);
                outcome = '🔥 Encontro quente (+R$ 50, +12% 🧠), mas sua família desconfiou do perfume (-12% conforto, +12% Calor)!';
              } else {
                outcome = '🔥 Noite inesquecível em sigilo absoluto! +R$ 50 e +12% 🧠 Sanidade!';
              }
              window.RetroAudio.playCash();
            } else if (act === 'blackmail') {
              state.money += 45;
              state.endDayBaseNet += 45;
              state.bmHeat = Math.min(100, (state.bmHeat || 0) + 10);
              changeFactionRep(-4, 6);
              outcome = '😈 Você chantageou o remetente com a própria carta! +R$ 45 (+10% Calor)!';
              window.RetroAudio.playCash();
            } else if (act === 'help_rebel') {
              state.money += 40;
              state.endDayBaseNet += 40;
              state.bmHeat = Math.min(100, (state.bmHeat || 0) + 8);
              changeFactionRep(-6, 0, 10, 0);
              outcome = '✊ Você apoiou a célula rebelde! +R$ 40, +10% ✊ REB (+8% Calor).';
              window.RetroAudio.playCash();
            } else if (act === 'report_rebel') {
              changeFactionRep(10, 0, -10, 0);
              outcome = '🏛️ Carta entregue à Polícia Política! +10% 🏛️ GOV, -10% ✊ REB.';
              window.RetroAudio.playMatchOk();
            } else if (act === 'pay_threat') {
              state.money -= 45;
              state.endDayBaseNet -= 45;
              outcome = '💸 Você pagou R$ 45 pela paz da sua família esta noite.';
              window.RetroAudio.playBuy();
            } else if (act === 'ignore_threat') {
              if (Math.random() < 0.55) {
                state.health = Math.max(10, state.health - 15);
                state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 10); });
                outcome = '☠️ Eles não estavam blefando! Jogaram pedra na janela (-15% Saúde, -10% conforto da família)!';
                window.RetroAudio.playGlassSmash();
              } else {
                outcome = '😤 Era blefe! Ninguém apareceu e você economizou R$ 45.';
                window.RetroAudio.playMatchOk();
              }
            } else if (act === 'official_ok') {
              if (Math.random() < 0.45) {
                state.money += 25;
                state.endDayBaseNet += 25;
                outcome = '🏛️ Milagre burocrático: era um estorno de +R$ 25!';
                window.RetroAudio.playCash();
              } else {
                state.money -= 20;
                state.endDayBaseNet -= 20;
                outcome = '🏛️ Taxa burocrática inevitável paga (-R$ 20).';
                window.RetroAudio.playPaperDrop();
              }
            } else if (act === 'official_bribe') {
              state.money -= 30;
              state.endDayBaseNet -= 30;
              state.bmHeat = Math.max(0, (state.bmHeat || 0) - 12);
              outcome = '🧼 Processo arquivado por baixo dos panos (-R$ 30, -12% Calor Policial)!';
              window.RetroAudio.playMatchOk();
            } else if (act === 'weird_try') {
              if (Math.random() < 0.4) {
                state.money += 75;
                state.endDayBaseNet += 75;
                state.sanity = Math.min(100, state.sanity + 8);
                outcome = '🔮 INACREDITÁVEL! A carta bizarra deu certo: +R$ 75 e +8% Sanidade!';
                window.RetroAudio.playCash();
              } else {
                state.money -= 35;
                state.endDayBaseNet -= 35;
                state.sanity = Math.max(10, state.sanity - 8);
                outcome = '🔮 Era golpe puro! Você perdeu -R$ 35 e -8% Sanidade.';
                window.RetroAudio.playDiscrepancy();
              }
            } else {
              window.RetroAudio.playPaperDrop();
            }
            letter.outcomeText = outcome;
            els.ledgerTotal.textContent = `R$ ${state.money}`;
            els.enddayStatusMsg.textContent = outcome;
            saveProgress();
            updateHUD();
            renderFamilyPanel();
            renderHomeLobbyMail();
          });
        });
      }
      els.homeMailboxList.appendChild(card);
    });
  }

  // --- FIM DO DIA (BALANÇO + LOJA) ---
  function finishDay() {
    if (state.dayEnded) return;
    state.dayEnded = true;
    stopDistractionTimer();
    stopPatienceTimer();
    stopBombTimer();
    if (state.clockInterval) {
      clearInterval(state.clockInterval);
      state.clockInterval = null;
    }

    closeAllGadgetPanels();
    setUVMode(false);
    els.btnCallNext.disabled = true;
    els.btnReturnDocs.disabled = true;
    updateGadgetButtons();
    els.boothShutter.classList.add('closed');
    window.RetroAudio.playShutter();

    setTimeout(() => {
      window.RetroAudio.playDayEnd();

      // 🔥 Fim do Desafio Diário Global -> envia score para o Ranking Online!
      if (state.gameMode === 'daily') {
        const dailyScore = Math.max(0, state.correctCount * 100 - state.citationsToday * 75 + state.bonusToday);
        const todayKey = new Date().toISOString().slice(0, 10);
        fetch('/api/account', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'daily_score',
            dateKey: todayKey,
            username: authSession ? authSession.username : '',
            displayName: authSession ? authSession.displayName : 'Oficial Convidado',
            boothNumber: authSession ? authSession.boothNumber : '04',
            score: dailyScore,
            correct: state.correctCount
          })
        }).catch(() => {}).finally(() => {
          state.gameMode = 'career';
          alert(`🔥 DESAFIO DIÁRIO CONCLUÍDO! Acertos: ${state.correctCount} · Erros: ${state.citationsToday} · Pontuação: ${dailyScore} pts!`);
          openLeaderboardModal();
        });
        return;
      }

      // Atualiza placar do Rival (Guichê 03) + progresso automático dos 5 Arcos!
      state.rivalScore = Math.max(2, Math.round((state.dayConfig.minQuota || 5) * (0.85 + Math.random() * 0.35)));
      if (!state.storyArcs) state.storyArcs = { fiscal_rival: 0, rebel_leader: 0, cartel_boss: 0, gossip_neighbor: 0, ia_agent: 0 };
      if (state.correctCount > state.rivalScore) state.storyArcs.fiscal_rival = Math.min(3, (state.storyArcs.fiscal_rival || 0) + 1);
      if (state.rebelsHelpedToday > 0) state.storyArcs.rebel_leader = Math.min(3, (state.storyArcs.rebel_leader || 0) + 1);
      if (state.bribesToday > 0) state.storyArcs.cartel_boss = Math.min(3, (state.storyArcs.cartel_boss || 0) + 1);
      if (state.familyChattedToday) state.storyArcs.gossip_neighbor = Math.min(3, (state.storyArcs.gossip_neighbor || 0) + 1);
      if (state.killsToday > 0 || state.citationsToday === 0) state.storyArcs.ia_agent = Math.min(3, (state.storyArcs.ia_agent || 0) + 1);

      const prevMoney = state.money;
      const isBonusPayDay = hasEvent('audit_day') || hasEvent('overtime_rush');
      const era = getCurrentEra();
      const frontier = getCurrentFrontier();
      const inflationPayMult = 1 + Math.max(0, ((state.dayConfig.week || 1) - 1) * 0.08);
      const weMods = (state.worldEvent && state.worldEvent.mods) || {};
      const basePay = (isBonusPayDay ? 15 : 10)
        * inflationPayMult
        * (state.nightShiftMode ? 2.5 : 1)
        * (state.nationalDecree === 'open_border' ? 1.25 : 1)
        * (weMods.salaryMult || 1)
        * (hasEvent('hyperinflation') ? 2 : 1)
        * (hasLaw('law_overtime') ? 1.3 : 1)
        * (era.salaryMult || 1)
        * (frontier.salaryMult || 1);
      if (weMods.chaosPerDay && (state.bunkerLevel || 0) < 4) state.cityChaos = Math.min(100, (state.cityChaos || 15) + weMods.chaosPerDay);
      if (weMods.sanityDrain && (state.bunkerLevel || 0) < 4) state.sanity = Math.max(5, state.sanity - weMods.sanityDrain);
      if (state.worldEvent && state.worldEvent.daysLeft > 0) state.worldEvent.daysLeft--;
      state.nightShiftMode = false;
      if (state.nationalDecree === 'triple_tax') { state.bonusToday += 80; changeFactionRep(-6, 0); }
      if (state.cartelActiveToday) {
        state.cartelActiveToday = false;
        if (Math.random() < 0.25) {
          state.finesToday += 90;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 25);
        }
      }
      if (state.dayConfig && state.dayConfig.advCfg && state.dayConfig.advCfg.extremeTemp && !state.climatePaidToday) {
        changeSanity(-6);
      }
      // 📊 Boletim Semanal de Eficiência (Notas S/A/B/C/F todo fim de semana!)
      state.weekCorrectSum = (state.weekCorrectSum || 0) + state.correctCount;
      state.weekCitationsSum = (state.weekCitationsSum || 0) + state.citationsToday;
      if (state.day % 5 === 0 && window.AdvancedSystems) {
        const gr = window.AdvancedSystems.computeWeeklyGrade(state.weekCorrectSum, state.weekCitationsSum);
        state.bonusToday += gr.bonus;
        changeFactionRep(gr.gov, 0);
        if (state.hasHealthInsurance) state.finesToday += 35;
        state.weekCorrectSum = 0;
        state.weekCitationsSum = 0;
      }
      const cutMult = (state.salaryCutDays || 0) > 0 ? 0.6 : 1;
      if ((state.salaryCutDays || 0) > 0) state.salaryCutDays--;
      const payRate = Math.round(basePay * cutMult * (state.doubleShiftToday ? 3 : 1) * (1 + (state.prestigeLevel || 0) * 0.25) * ((state.heirTrait && state.heirTrait.id === 'bureaucratic_blood') ? 1.2 : 1)) + (state.peddlerSalaryBonus || 0);
      document.body.classList.remove('double-shift-fatigue');
      state.doubleShiftToday = false;
      // 🏘️ Imóveis Penhorados + 🖨️ Fábrica no Porão + 🕵️ Informantes + 🪙 Câmbio + 🤖 Robô + ⚖️ Advogado/Inquisição
      if (window.AdvancedSystems) {
        (state.foreclosureProps || []).forEach(pid => {
          const p = (window.AdvancedSystems.FORECLOSURE_PROPERTIES || []).find(x => x.id === pid);
          if (p) state.bonusToday += Math.random() < 0.1 ? 0 : p.dailyRent;
        });
        if (state.hasDocFactory) {
          state.bonusToday += 55;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 5);
        }
        (state.informants || []).forEach(iid => {
          const inf = (window.AdvancedSystems.INFORMANT_NETWORK || []).find(x => x.id === iid);
          if (inf) state.finesToday += inf.upkeep;
        });
        (window.AdvancedSystems.FOREIGN_CURRENCIES || []).forEach(fc => {
          const prevP = (state.fxPrices && state.fxPrices[fc.id]) || fc.base;
          if (!state.fxPrices) state.fxPrices = {};
          const warBoost = state.worldEvent && (state.worldEvent.id === 'total_war' || state.worldEvent.id === 'neighbor_war') ? 1.25 : 1;
          state.fxPrices[fc.id] = Math.max(10, Math.round(prevP * (0.72 + Math.random() * 0.6) * warBoost));
        });
        if ((state.familyDecisions || []).includes('uni')) state.bonusToday += 12;
        if (state.hasCriminalLawyer) {
          state.bmHeat = Math.max(0, (state.bmHeat || 0) - 10);
          state.finesToday = Math.round(state.finesToday * 0.75);
        }
        if (state.politicalRank >= 2) state.finesToday = Math.round(state.finesToday * 0.5);
        if ((state.familyDecisions || []).includes('wedding')) state.finesToday = Math.round(state.finesToday * 0.8);
        if (Array.isArray(state.dynastyRelics) && state.dynastyRelics.includes('annotated_manual')) state.finesToday = Math.round(state.finesToday * 0.8);
        if (state.dayConfig && state.dayConfig.week >= 12) {
          const roboTarget = state.roboSabotaged ? 4 : 7;
          if (state.correctCount < roboTarget) state.finesToday += 40;
          state.roboSabotaged = false;
        }
        if ((state.bmHeat || 0) >= 75) state.inquisitionPending = true;
        // === EFEITOS DIÁRIOS DOS 30 SISTEMAS DE GESTÃO & PÓS-GAME ===
        if (state.hasArtGallery) state.bonusToday += 45;
        if (state.hasBookPress) { state.bonusToday += 40; changeFactionRep(-2, 0, 4, 0); }
        if (state.hasBorderParking) state.bonusToday += 35;
        if ((state.subordinateStaff || 0) > 0) state.bonusToday += state.subordinateStaff * 32;
        if ((state.unionPower || 0) > 0) state.bonusToday += state.unionPower * 12;
        if (state.bakerySawdust) { state.bonusToday += 35; state.cityChaos = Math.min(100, (state.cityChaos || 15) + 4); }
        if (state.customLaw === 'mustache_tax') state.bonusToday += 30;
        if (state.customLaw === 'stamp_bonus') state.bonusToday += state.correctCount * 4;
        if (state.customLaw === 'friday_amnesty') state.finesToday = Math.round(state.finesToday * 0.7);
        if (state.activeTreaty === 'visa_deal') state.bonusToday += 35;
        if (state.activeTreaty === 'trade_pact') state.bonusToday += 28;
        if (Array.isArray(state.rareCollections) && state.rareCollections.includes('seals_col')) state.bonusToday += Math.round(state.correctCount * 3);
        if (Array.isArray(state.rareCollections) && state.rareCollections.includes('poster_col')) state.finesToday = Math.round(state.finesToday * 0.85);
        if (Array.isArray(state.ngMutators) && state.ngMutators.includes('hyper_econ')) state.bonusToday += Math.round(state.correctCount * 8);
        if ((state.pensionFund || 0) > 0) {
          if (state.pensionLockDays > 0) state.pensionLockDays--;
          if (state.day % 5 === 0) state.pensionFund = Math.round(state.pensionFund * 1.08);
        }
        // Risco de invasão noturna se rico sem Cofre Residencial ou Guarda-Costas!
        if (state.money >= 600 && (state.homeSecurityLevel || 0) <= 0 && !state.hasBodyguard && Math.random() < 0.14) {
          state.finesToday += 60;
        }
        // Tribunal de Haia / ONU no Pós-Game se acumular abusos/segredos vendidos
        if (state.day >= 65 && ((state.soldStateSecrets || 0) >= 2 || (state.careerStats && state.careerStats.writsExec >= 3)) && Math.random() < 0.25) {
          state.haiaPending = true;
        }
      }
      // 🎲 Resolve Aposta Voluntária de Turno
      if (state.activeShiftBet) {
        const bet = state.activeShiftBet;
        const won = (bet.id === 'zero_errors' && state.citationsToday === 0)
          || (bet.id === 'no_xray' && !state.usedXrayToday)
          || (bet.id === 'fast_quota' && state.processedCount >= 8);
        if (won) {
          state.bonusToday += bet.reward;
          state.diaryLog = state.diaryLog || [];
          state.diaryLog.unshift(`Dia ${state.day}: 🎲 Venceu aposta "${bet.label}" (+R$ ${bet.reward})!`);
        } else {
          state.finesToday += bet.penalty;
        }
        state.activeShiftBet = null;
      }
      state.diaryLog = state.diaryLog || [];
      state.diaryLog.unshift(`Dia ${state.day}: ${state.correctCount} acertos · ${state.citationsToday} erros · Saldo R$ ${state.money}`);
      state.diaryLog = state.diaryLog.slice(0, 30);
      const salary = state.correctCount * payRate;
      if (hasEvent('opposite_day')) unlockAchievement('opposite_win');
      if (state.citationsToday === 0 && state.processedCount >= 3) {
        progressWeeklyContract('perfect', 1);
      }
      const bonus = state.bonusToday;
      const quotaMissed = (state.dayConfig.minQuota > 0 && state.processedCount < state.dayConfig.minQuota) ? 30 : 0;
      const baggageQuotaMissed = (state.dayConfig.baggageQuota > 0 && state.baggageDoneToday < state.dayConfig.baggageQuota) ? 25 : 0;
      const fines = state.finesToday + quotaMissed + baggageQuotaMissed;
      const damage = state.damageToday;
      const house = getCurrentHouseTier();
      const baseRent = state.dayConfig.rentCost || 20;
      const baseFood = state.dayConfig.foodCost || 15;
      const baseHeat = state.dayConfig.heatCost || 0;
      const chaosCostMult = (state.cityChaos || 0) >= 50 ? 1.15 : 1;
      const coopRentMult = state.activeCoopReform === 'tax_cut' ? 0.8 : 1;
      const ownRent = Math.max(0, Math.round(baseRent * (house.rentMult ?? 1) * (hasLaw('law_cheap_rent') ? 0.6 : 1) * chaosCostMult * coopRentMult) + (state.condoFeeDelta || 0));
      const rent = ownRent + (state.hasSecondFamily ? baseRent : 0);
      const diet = (window.AdvancedSystems && window.AdvancedSystems.DIET_TIERS[state.dietTier || 'pf']) || { mult: 1, hpDelta: 0, sanDelta: 0, famDelta: 0 };
      const bunkerFoodMult = (state.bunkerLevel || 0) >= 2 ? 0.7 : 1;
      const food = Math.round(baseFood * (house.foodMult ?? 1) * chaosCostMult * diet.mult * bunkerFoodMult) * (state.hasSecondFamily ? 2 : 1);
      if (diet.hpDelta) state.health = Math.max(10, Math.min(100, state.health + diet.hpDelta));
      if (diet.sanDelta) state.sanity = Math.max(10, Math.min(100, state.sanity + diet.sanDelta));
      if (diet.famDelta) state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(5, Math.min(100, m.comfort + diet.famDelta)); });
      // 📊 Histórico da Carreira p/ Gráfico no Museu + 💍 Risco de Divórcio se cônjuge < 15% conforto
      if (!Array.isArray(state.careerHistory)) state.careerHistory = [];
      state.careerHistory.push({ day: state.day, money: state.money, correct: state.correctCount });
      if (state.careerHistory.length > 20) state.careerHistory.shift();
      const unhappySpouse = state.family.find(m => !m.lost && /cônjuge|espos/i.test(m.role) && m.comfort < 15);
      if (unhappySpouse && state.money > 100 && Math.random() < 0.25) {
        const divCost = Math.round(state.money * 0.4);
        state.money -= divCost;
        unhappySpouse.lost = true;
      }
      const heat = Math.round(baseHeat * (house.foodMult ?? 1)) * (state.hasSecondFamily ? 2 : 1);

      // Semana 14+ (Dia 66+): Contas escolhíveis (Alimentação e Aquecimento/Remédios)!
      const staffWages = (window.GameData.STAFF_CATALOG || []).reduce((acc, s) => acc + (Array.isArray(state.hiredStaff) && state.hiredStaff.includes(s.id) ? s.dailyWage : 0), 0);
      const selectableBills = state.day >= 66;
      state.endDayBaseNet = prevMoney + salary + bonus - fines - damage - rent - staffWages;
      state.pendingFoodCost = food;
      state.pendingHeatCost = heat;

      if (els.chkPayFood) {
        els.chkPayFood.checked = true;
        els.chkPayFood.classList.toggle('hidden', !selectableBills);
      }
      if (els.ledgerHeatRow && els.chkPayHeat) {
        els.ledgerHeatRow.classList.toggle('hidden', !selectableBills);
        els.chkPayHeat.checked = true;
        if (els.ledgerHeat) els.ledgerHeat.textContent = `- R$ ${heat}`;
      }

      const finalMoney = state.endDayBaseNet - food - heat;
      state.money = finalMoney;

      // Troféu de plástico por terminar o dia sem advertências!
      if (state.citationsToday === 0 && state.processedCount >= 3) {
        awardTrinket('trophy');
      }

      // Salva estatísticas de hoje para o Jornal da Manhã de amanhã!
      state.prevStats = {
        killsYesterday: state.killsToday,
        bribesYesterday: state.bribesToday,
        rebelsHelpedYesterday: state.rebelsHelpedToday,
        citationsYesterday: state.citationsToday,
        processedYesterday: state.processedCount
      };

      els.enddayTitle.textContent = `FIM DO DIA ${state.day} (SEM ${state.dayConfig.week})`;
      els.enddaySubtitle.textContent = `FECHAMENTO DE CAIXA — ${window.GameData.formatDate(state.dayConfig.date)}`;
      els.ledgerPrev.textContent = `R$ ${prevMoney}`;
      els.ledgerCorrectCount.textContent = state.correctCount;
      els.ledgerSalary.textContent = `+ R$ ${salary}`;
      els.ledgerBonus.textContent = `+ R$ ${bonus}`;
      els.ledgerFineCount.textContent = state.citationsToday
        + (quotaMissed ? ' + META' : '')
        + (baggageQuotaMissed ? ' + MALAS' : '');
      els.ledgerFines.textContent = `- R$ ${fines}`;
      els.ledgerDamageRow.classList.toggle('hidden', damage === 0);
      els.ledgerDamage.textContent = `- R$ ${damage}`;
      els.ledgerRent.textContent = `- R$ ${rent}`;
      els.ledgerFood.textContent = `- R$ ${food}`;
      els.ledgerTotal.textContent = `R$ ${finalMoney}`;

      if (finalMoney < 0 && !selectableBills) {
        triggerEnding('bankrupt');
        return;
      }

      // Jogo 100% infinito! Sem tela de fim obrigatório no Dia 5 — apenas marcos e bônus contínuos!
      let statusHtml = '<strong>TURNO ENCERRADO:</strong> Contas pagas. Compre equipamentos ao lado antes do próximo expediente!';
      if (quotaMissed > 0) {
        statusHtml = `<strong>⚠ META NÃO BATIDA (-R$ 30):</strong> Você atendeu ${state.processedCount}/${state.dayConfig.minQuota} cidadãos. A inflação segue subindo!`;
      } else if (state.day === 5) {
        statusHtml = '<strong>🏅 SEMANA 1 CONCLUÍDA!</strong> Parabéns — agora a Semana 2 começa com Digitais, Telefone, Régua de Altura e Paciência da Fila!';
      } else if (state.day % 5 === 0) {
        statusHtml = `<strong>🔥 SEMANA ${state.dayConfig.week} CONCLUÍDA!</strong> Prepare-se: a Semana ${state.dayConfig.week + 1} traz NOVAS regras, inflação maior e fila ainda maior!`;
      }

      els.enddayStatusMsg.innerHTML = statusHtml;
      const nextDayLabel = `INICIAR DIA ${state.day + 1}`;
      els.btnNextDay.textContent = nextDayLabel;
      if (els.btnNextDayMobile) els.btnNextDayMobile.textContent = `${nextDayLabel} ▶`;
      els.btnNextDay.classList.remove('hidden');
      els.btnRestartFromEnd.classList.add('hidden');
      if (state.contagionBreachedToday) {
        state.health = Math.max(10, state.health - 12);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 18); });
      }
      state.day++;
      state.familyChattedToday = false;
      state.nightOutDoneToday = false;
      state.nightGigDoneToday = false;
      state.dailyMail = window.GameData.generateDailyMail
        ? window.GameData.generateDailyMail(state.day - 1, state.dayConfig.week || 1)
        : null;
      // 🧳 Vendedor Ambulante aparece de tempos em tempos (a cada 2–4 dias!)
      if (state.day >= (state.nextPeddlerDay || 3) && window.AdvancedSystems && window.AdvancedSystems.generatePeddlerCatalog) {
        state.peddlerOffer = window.AdvancedSystems.generatePeddlerCatalog(state.day - 1, state.dayConfig.week || 1);
        state.nextPeddlerDay = state.day + 2 + Math.floor(Math.random() * 3);
      } else {
        state.peddlerOffer = null;
      }
      if (els.homeFamilyChatBox) els.homeFamilyChatBox.classList.add('hidden');
      rollDailyFamilyCrises();
      saveProgress();

      renderHomeLobbyMail();
      renderEnddayHubMenus();
      renderFamilyPanel();
      renderEnddayDrama();
      renderShop();
      updateHUD();
      setEnddayTab('ledger');
      if (els.enddayMobileTabs) {
        const famBtn = els.enddayMobileTabs.querySelector('[data-endtab="family"]');
        const pendingCrises = (state.familyCrisesToday || []).filter(c => !c.resolved).length;
        if (famBtn) famBtn.textContent = pendingCrises > 0 ? `🏠 FAMÍLIA (${pendingCrises})` : '🏠 FAMÍLIA';
      }
      showScreen(els.screenEndday);
    }, 550);
  }

  function resetCareer() {
    state.day = 1;
    state.money = 50;
    state.health = 100;
    state.sanity = 100;
    state.ammo = 3;
    state.gasCharges = 2;
    state.govRep = 50;
    state.outlawRep = 15;
    state.rebelFactionRep = 10;
    state.cultRep = 10;
    state.activeLaws = [];
    state.extraWarCountries = [];
    state.blackMarketStash = [];
    state.bmHeat = 0;
    state.houseLevel = 0;
    state.escortVisits = 0;
    state.hasSecondFamily = false;
    state.frontierPost = 'central';
    state.weeklyContract = null;
    state.delayedConsequences = [];
    state.midShiftDecree = null;
    state.silentSabotageTool = null;
    state.calibrationPaid = false;
    state.salaryCutDays = 0;
    state.escapedCriminals = [];
    state.loanSharkDebt = 0;
    state.stocks = { carimbo_sa: 0, burocoin: 0, mortadela: 0 };
    state.stockPrices = { carimbo_sa: 40, burocoin: 75, mortadela: 28 };
    state.power = 100;
    state.ink = 12;
    state.boughtUpgrades = [];
    state.trinkets = [];
    state.lastTrinketDay = 0;
    state.boothScars = [];
    state.family = window.GameData.generateRandomFamily();
    state.familyCrisesToday = [];
    state.rebelRep = 0;
    state.totalBribesAccepted = 0;
    state.totalKills = 0;
    state.revolutionTriggered = false;
    state.prevStats = {
      killsYesterday: 0,
      bribesYesterday: 0,
      rebelsHelpedYesterday: 0,
      citationsYesterday: 0,
      processedYesterday: 0
    };
    clearSave();
  }

  // --- MODAL DE CONFIGURAÇÃO DE IA & INTERROGATÓRIO LIVRE ---
  let aiReturnScreen = null;

  function openAiConfigModal() {
    aiReturnScreen = document.querySelector('.modal-screen.active');
    const cfg = window.AIEngine.getConfig();
    els.aiEnabledToggle.checked = Boolean(cfg.enabled);
    els.aiEndpoint.value = cfg.endpoint || '';
    els.aiModel.value = cfg.model || '';
    els.aiTone.value = cfg.tone || 'dark_spicy';
    els.aiApikey.value = cfg.apiKey || '';
    els.aiTestStatus.className = 'ai-test-status';
    els.aiTestStatus.innerHTML = 'Dica: para Ollama local no navegador, inicie com <code>OLLAMA_ORIGINS=*</code>.';
    showScreen(els.screenAiConfig);
  }

  function applyAiFormToEngine() {
    const endpoint = els.aiEndpoint.value.trim();
    const isProxy = endpoint === '/api/ai';
    const isGemini = endpoint.includes('generativelanguage.googleapis.com');
    window.AIEngine.saveConfig({
      enabled: els.aiEnabledToggle.checked,
      provider: isProxy ? 'hiwaifu_proxy' : (isGemini ? 'gemini' : 'openai_compat'),
      endpoint,
      model: els.aiModel.value.trim(),
      tone: els.aiTone.value,
      apiKey: els.aiApikey.value.trim()
    });
    updateGadgetButtons();
  }

  async function handleCitizenChatSubmit(e) {
    e.preventDefault();
    const citizen = state.currentCitizen;
    if (!citizen || state.dayEnded) return;
    const question = (els.citizenChatInput.value || '').trim();
    if (!question) {
      setStatus('Escolha uma das perguntas prontas antes de clicar em <strong>PERGUNTAR</strong>.');
      return;
    }

    els.citizenChatInput.disabled = true;
    els.btnChatSend.disabled = true;
    window.RetroAudio.playClick();

    showDialogue('CIDADÃO', '...', citizen.voicePitch);
    const reply = await window.AIEngine.chatWithCitizen(citizen, question);

    if (state.currentCitizen === citizen && !state.dayEnded) {
      citizen.questionsAskedCount = (citizen.questionsAskedCount || 0) + 1;
      const polyOptions = { menacing: citizen.isExtortionist };
      if (hasUpgrade('polygraph')) {
        const isLying = !citizen.isValid;
        window.RetroAudio.playPolygraph(isLying);
        polyOptions.polygraph = isLying ? 'lie' : 'truth';
      }
      // ⏱️ Interrogatório Sob Pressão (Sem. 23+ / Dia 111+): 2+ perguntas pressionam o suspeito!
      let pressureSuffix = '';
      if (state.day >= 111 && citizen.questionsAskedCount >= 2) {
        if (!citizen.isValid) {
          pressureSuffix = ' *suando frio e gaguejando sob pressão!*';
          if (citizen.willShoot && hasUpgrade('gun_drawer') && !state.duelActive && Math.random() < 0.45) {
            setTimeout(() => { if (state.currentCitizen === citizen && !state.duelActive) startDuel(); }, 900);
          }
        } else {
          state.patiencePct = Math.max(10, (state.patiencePct || 100) - 15);
          pressureSuffix = ' (Impaciente com tantas perguntas!)';
        }
      }
      const tag = window.AIEngine.isReady() ? 'CIDADÃO (🤖 IA)' : 'CIDADÃO';
      showDialogue(tag, reply + pressureSuffix, citizen.voicePitch, polyOptions);
      els.citizenChatInput.disabled = false;
      els.btnChatSend.disabled = false;
    }
  }

  // --- MODO CELULAR CONFORTÁVEL (TOGGLE 📱 + ABAS GUICHÊ/MESA) ---
  let mobileMode = false;
  let mobileActiveTab = 'booth';

  function setMobileTab(tab) {
    mobileActiveTab = tab;
    document.body.classList.toggle('mobile-tab-booth', mobileMode && tab === 'booth');
    document.body.classList.toggle('mobile-tab-desk', mobileMode && tab === 'desk');
    if (els.tabMobileBooth) els.tabMobileBooth.classList.toggle('active', tab === 'booth');
    if (els.tabMobileDesk) els.tabMobileDesk.classList.toggle('active', tab === 'desk');
    if (els.mobileStatusMirror) {
      els.mobileStatusMirror.classList.toggle('hidden', !(mobileMode && tab === 'desk'));
    }
  }

  function requestAppFullscreen(enter) {
    try {
      if (enter) {
        const el = document.documentElement;
        if (!document.fullscreenElement) {
          if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        }
      } else if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    } catch (_) {}
  }

  function setMobileMode(active, savePref = true, triggerFullscreen = false) {
    mobileMode = Boolean(active);
    document.body.classList.toggle('mobile-mode', mobileMode);
    if (els.mobileViewTabs) els.mobileViewTabs.classList.toggle('hidden', !mobileMode);
    if (els.btnMobileMode) {
      els.btnMobileMode.textContent = mobileMode ? '🖥️ PC' : '📱 CEL';
      els.btnMobileMode.classList.toggle('active-mobile', mobileMode);
    }
    setMobileTab(mobileActiveTab);
    updateGadgetButtons();
    if (triggerFullscreen) requestAppFullscreen(mobileMode);
    if (savePref) {
      try { localStorage.setItem('please_register_mobile_mode', mobileMode ? '1' : '0'); } catch (_) {}
    }
  }

  function initMobileMode() {
    let pref = null;
    try { pref = localStorage.getItem('please_register_mobile_mode'); } catch (_) {}
    if (pref === '1') setMobileMode(true, false);
    else if (pref === '0') setMobileMode(false, false);
    else setMobileMode(window.innerWidth <= 820, false);
  }

  // --- EVENT LISTENERS ---
  function initEvents() {
    els.btnNewGame.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    els.btnContinueGame.addEventListener('click', () => {
      window.RetroAudio.playClick();
      const saved = loadSave();
      if (saved) {
        state.day = saved.day;
        state.money = saved.money;
        state.health = saved.health ?? 100;
        state.sanity = saved.sanity ?? 100;
        state.ammo = saved.ammo ?? 3;
        state.gasCharges = saved.gasCharges ?? 2;
        state.govRep = saved.govRep ?? 50;
        state.outlawRep = saved.outlawRep ?? 15;
        state.rebelFactionRep = saved.rebelFactionRep ?? 10;
        state.cultRep = saved.cultRep ?? 10;
        state.activeLaws = Array.isArray(saved.activeLaws) ? saved.activeLaws : [];
        state.extraWarCountries = Array.isArray(saved.extraWarCountries) ? saved.extraWarCountries : [];
        state.blackMarketStash = Array.isArray(saved.blackMarketStash) ? saved.blackMarketStash : [];
        state.bmHeat = saved.bmHeat ?? 0;
        state.houseLevel = saved.houseLevel ?? 0;
        state.escortVisits = saved.escortVisits ?? 0;
        state.hasSecondFamily = Boolean(saved.hasSecondFamily);
        state.prestigeLevel = saved.prestigeLevel ?? 0;
        state.prestigeSkills = Array.isArray(saved.prestigeSkills) ? saved.prestigeSkills : [];
        state.skillPoints = saved.skillPoints ?? 0;
        state.frontierPost = saved.frontierPost || 'central';
        state.generation = saved.generation ?? 1;
        state.weeklyContract = saved.weeklyContract || null;
        state.globalVoted = Boolean(saved.globalVoted);
        state.delayedConsequences = Array.isArray(saved.delayedConsequences) ? saved.delayedConsequences : [];
        state.calibrationPaid = Boolean(saved.calibrationPaid);
        state.salaryCutDays = saved.salaryCutDays ?? 0;
        state.escapedCriminals = Array.isArray(saved.escapedCriminals) ? saved.escapedCriminals : [];
        state.cityChaos = saved.cityChaos ?? 15;
        state.rivalScore = saved.rivalScore ?? 0;
        if (saved.storyArcs) state.storyArcs = saved.storyArcs;
        state.hasSecretBasement = Boolean(saved.hasSecretBasement);
        state.basementCash = saved.basementCash ?? 0;
        state.insiderTipStock = saved.insiderTipStock || null;
        state.pirateRadioBmBoost = Boolean(saved.pirateRadioBmBoost);
        state.museumCriminals = Array.isArray(saved.museumCriminals) ? saved.museumCriminals : [];
        state.museumContraband = Array.isArray(saved.museumContraband) ? saved.museumContraband : [];
        state.unlockedEndings = Array.isArray(saved.unlockedEndings) ? saved.unlockedEndings : [];
        state.bestArcadeStreak = saved.bestArcadeStreak ?? 0;
        state.guardDogLevel = saved.guardDogLevel ?? 0;
        state.dogFedToday = saved.dogFedToday !== false;
        state.pills = saved.pills ?? 0;
        state.booze = saved.booze ?? 0;
        state.addiction = saved.addiction ?? 0;
        state.auctionQueue = Array.isArray(saved.auctionQueue) ? saved.auctionQueue : [];
        state.sectorChief = Boolean(saved.sectorChief);
        state.hiredStaff = Array.isArray(saved.hiredStaff) ? saved.hiredStaff : [];
        state.frozenBankCash = saved.frozenBankCash ?? 0;
        state.frozenBankDays = saved.frozenBankDays ?? 0;
        state.hasHealthInsurance = Boolean(saved.hasHealthInsurance);
        state.injuredBlur = Boolean(saved.injuredBlur);
        state.factionMission = saved.factionMission || null;
        state.criminalVaultKeys = saved.criminalVaultKeys ?? 0;
        state.nationalDecree = saved.nationalDecree || null;
        state.weekCorrectSum = saved.weekCorrectSum ?? 0;
        state.weekCitationsSum = saved.weekCitationsSum ?? 0;
        state.nextPeddlerDay = saved.nextPeddlerDay ?? 3;
        state.peddlerSalaryBonus = saved.peddlerSalaryBonus ?? 0;
        state.peddlerDuelBonusMs = saved.peddlerDuelBonusMs ?? 0;
        state.peddlerDecors = Array.isArray(saved.peddlerDecors) ? saved.peddlerDecors : [];
        if (saved.shortStocks) state.shortStocks = saved.shortStocks;
        state.hasTenant = Boolean(saved.hasTenant);
        state.courses = Array.isArray(saved.courses) ? saved.courses : [];
        state.vehicleLevel = saved.vehicleLevel ?? 0;
        state.dietTier = saved.dietTier || 'pf';
        state.govLoan = saved.govLoan ?? 0;
        state.bribeNewspaperNext = Boolean(saved.bribeNewspaperNext);
        state.hasIntern = Boolean(saved.hasIntern);
        state.careerHistory = Array.isArray(saved.careerHistory) ? saved.careerHistory : [];
        state.businesses = Array.isArray(saved.businesses) ? saved.businesses : [];
        state.thermosCoffeeReady = Boolean(saved.thermosCoffeeReady);
        state.worldEvent = saved.worldEvent || null;
        state.nextWorldEventDay = saved.nextWorldEventDay ?? 4;
        state.lastWorldEventId = saved.lastWorldEventId || null;
        state.heirTrait = saved.heirTrait || null;
        state.diaryLog = Array.isArray(saved.diaryLog) ? saved.diaryLog : [];
        state.wallSafeOpenedWeek = saved.wallSafeOpenedWeek ?? 0;
        state.condoFeeDelta = saved.condoFeeDelta ?? 0;
        state.radioStation = saved.radioStation ?? 0;
        state.regimeCollapsedCount = saved.regimeCollapsedCount ?? 0;
        state.offshoreCash = saved.offshoreCash ?? 0;
        state.informants = Array.isArray(saved.informants) ? saved.informants : [];
        state.hasDocFactory = Boolean(saved.hasDocFactory);
        state.politicalRank = saved.politicalRank ?? 0;
        state.foreclosureProps = Array.isArray(saved.foreclosureProps) ? saved.foreclosureProps : [];
        state.combatTrained = Boolean(saved.combatTrained);
        state.hasCriminalLawyer = Boolean(saved.hasCriminalLawyer);
        if (saved.fxWallet) state.fxWallet = saved.fxWallet;
        if (saved.fxPrices) state.fxPrices = saved.fxPrices;
        state.illegalBoothMods = Array.isArray(saved.illegalBoothMods) ? saved.illegalBoothMods : [];
        state.familyDecisions = Array.isArray(saved.familyDecisions) ? saved.familyDecisions : [];
        state.ministerClues = saved.ministerClues ?? 0;
        state.ministerExposed = Boolean(saved.ministerExposed);
        state.dynastyRelics = Array.isArray(saved.dynastyRelics) ? saved.dynastyRelics : [];
        state.pamphletDrawer = Array.isArray(saved.pamphletDrawer) ? saved.pamphletDrawer : [];
        state.pinnedPosters = Array.isArray(saved.pinnedPosters) ? saved.pinnedPosters : [];
        state.unionPower = saved.unionPower ?? 0;
        state.hasArtGallery = Boolean(saved.hasArtGallery);
        state.hasBookPress = Boolean(saved.hasBookPress);
        state.escapePlanStage = saved.escapePlanStage ?? 0;
        state.homeSecurityLevel = saved.homeSecurityLevel ?? 0;
        state.bakerySawdust = Boolean(saved.bakerySawdust);
        state.familyLifeInsurance = Boolean(saved.familyLifeInsurance);
        state.stampInkLab = Boolean(saved.stampInkLab);
        state.customLaw = saved.customLaw || null;
        state.hasBodyguard = Boolean(saved.hasBodyguard);
        state.chiefBribePact = Boolean(saved.chiefBribePact);
        state.pensionFund = saved.pensionFund ?? 0;
        state.pensionLockDays = saved.pensionLockDays ?? 0;
        state.soldStateSecrets = saved.soldStateSecrets ?? 0;
        state.hasBorderParking = Boolean(saved.hasBorderParking);
        state.presidentialVotes = saved.presidentialVotes ?? 0;
        state.subordinateStaff = saved.subordinateStaff ?? 0;
        state.activeTreaty = saved.activeTreaty || null;
        state.cryoRejuvenations = saved.cryoRejuvenations ?? 0;
        state.rareCollections = Array.isArray(saved.rareCollections) ? saved.rareCollections : [];
        state.bunkerLevel = saved.bunkerLevel ?? 0;
        state.ngMutators = Array.isArray(saved.ngMutators) ? saved.ngMutators : [];
        if (saved.careerStats) state.careerStats = saved.careerStats;
        renderPinnedPosters();
        state.achievements = Array.isArray(saved.achievements) ? saved.achievements : [];
        state.loanSharkDebt = saved.loanSharkDebt ?? 0;
        if (saved.stocks) state.stocks = saved.stocks;
        if (saved.stockPrices) state.stockPrices = saved.stockPrices;
        state.ink = saved.ink ?? 12;
        state.boughtUpgrades = Array.isArray(saved.boughtUpgrades) ? saved.boughtUpgrades : [];
        state.trinkets = Array.isArray(saved.trinkets) ? saved.trinkets : [];
        state.lastTrinketDay = saved.lastTrinketDay ?? 0;
        state.boothScars = Array.isArray(saved.boothScars) ? saved.boothScars : [];
        state.family = Array.isArray(saved.family) && saved.family.length ? saved.family : window.GameData.generateRandomFamily();
        state.rebelRep = saved.rebelRep ?? 0;
        state.totalBribesAccepted = saved.totalBribesAccepted ?? 0;
        state.totalKills = saved.totalKills ?? 0;
        if (saved.prevStats) state.prevStats = saved.prevStats;
      }
      openMorningFlow();
    });

    els.btnNewsContinue.addEventListener('click', () => {
      window.RetroAudio.playClick();
      if (state.newsOpenedInShift) {
        state.newsOpenedInShift = false;
        showScreen(null);
      } else {
        openBriefing();
      }
    });

    if (els.btnOpenNews) {
      els.btnOpenNews.addEventListener('click', () => {
        if (els.screenNewspaper.classList.contains('active') && state.newsOpenedInShift) {
          window.RetroAudio.playClick();
          state.newsOpenedInShift = false;
          showScreen(null);
        } else {
          openNewspaperAnytime();
        }
      });
    }

    if (els.btnDecodeNews) {
      els.btnDecodeNews.addEventListener('click', () => {
        if (!els.newsSecretDecoded) return;
        window.RetroAudio.playMatchOk();
        const isHidden = els.newsSecretDecoded.classList.contains('hidden');
        els.newsSecretDecoded.classList.toggle('hidden', !isHidden);
        els.btnDecodeNews.textContent = isHidden ? '🙈 ESCONDER PISTA' : '🔎 LER NAS ENTRELINHAS';
      });
    }

    els.btnStartDay.addEventListener('click', () => {
      window.RetroAudio.playClick();
      startDay();
    });

    els.btnCallNext.addEventListener('click', callNextCitizen);
    els.btnInspect.addEventListener('click', () => setInspectMode(!state.inspectMode));
    els.btnInterrogate.addEventListener('click', interrogateCitizen);
    els.btnAskDoc.addEventListener('click', askMissingDoc);
    els.btnReturnDocs.addEventListener('click', returnDocuments);

    els.btnToggleDrawer.addEventListener('click', toggleGunDrawer);
    els.btnEquipGun.addEventListener('click', () => setGunArmed(!state.gunArmed));
    els.boothWindow.addEventListener('click', () => {
      if (state.gunArmed) fireGunAtBooth();
    });

    // Lanterna no mouse durante evento de APAGÃO
    els.deskPanel.addEventListener('mousemove', (e) => {
      if (els.blackoutOverlay.classList.contains('hidden')) return;
      const rect = els.deskPanel.getBoundingClientRect();
      els.blackoutOverlay.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      els.blackoutOverlay.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });

    if (els.btnMobileMode) {
      els.btnMobileMode.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileMode(!mobileMode, true, true);
      });
    }
    if (els.tabMobileBooth) {
      els.tabMobileBooth.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileTab('booth');
      });
    }
    if (els.tabMobileDesk) {
      els.tabMobileDesk.addEventListener('click', () => {
        window.RetroAudio.playClick();
        setMobileTab('desk');
      });
    }
    if (els.btnMobileInspect) {
      els.btnMobileInspect.addEventListener('click', () => {
        setInspectMode(!state.inspectMode);
        els.btnMobileInspect.classList.toggle('active', state.inspectMode);
      });
    }
    if (els.btnMobileReturn) {
      els.btnMobileReturn.addEventListener('click', () => {
        returnDocuments();
        if (mobileMode) setMobileTab('booth');
      });
    }
    if (els.btnGadgetGunQuick) {
      els.btnGadgetGunQuick.addEventListener('click', () => {
        window.RetroAudio.playDrawer();
        setGunArmed(!state.gunArmed);
      });
    }
    if (els.btnGadgetPolygraph) {
      els.btnGadgetPolygraph.addEventListener('click', openPolygraphPanel);
    }
    if (els.btnGadgetGas) {
      els.btnGadgetGas.addEventListener('click', activateGasChamber);
    }
    if (els.btnGadgetEndgame) {
      els.btnGadgetEndgame.addEventListener('click', openEndgameConsole);
    }
    if (els.btnCloseEndgame) {
      els.btnCloseEndgame.addEventListener('click', () => {
        window.RetroAudio.playClick();
        if (els.endgamePanel) els.endgamePanel.classList.add('hidden');
      });
    }
    if (els.btnDeskChaosAct) {
      els.btnDeskChaosAct.addEventListener('click', resolveDeskChaos);
    }
    if (els.btnAchievements) {
      els.btnAchievements.addEventListener('click', () => {
        window.RetroAudio.playClick();
        renderAchievementsModal();
        showScreen(els.screenAchievements);
      });
    }
    if (els.btnCloseAchievements) {
      els.btnCloseAchievements.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(null);
      });
    }
    if (els.btnAuthLogin) els.btnAuthLogin.addEventListener('click', () => handleAuth('login'));
    if (els.btnAuthRegister) els.btnAuthRegister.addEventListener('click', () => handleAuth('register'));
    if (els.btnAuthLogout) {
      els.btnAuthLogout.addEventListener('click', () => {
        authSession = null;
        try { localStorage.removeItem(AUTH_KEY); } catch (_) {}
        updateAuthUI(true);
        window.RetroAudio.playClick();
      });
    }
    [els.btnOpenRanking, els.btnOpenRankingTitle, els.btnOpenRankingLogged].forEach(b => {
      if (b) b.addEventListener('click', () => { window.RetroAudio.playClick(); openLeaderboardModal(); });
    });
    if (els.btnRefreshLeaderboard) {
      els.btnRefreshLeaderboard.addEventListener('click', () => { window.RetroAudio.playClick(); openLeaderboardModal(); });
    }
    if (els.btnCloseLeaderboard) {
      els.btnCloseLeaderboard.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(leaderboardReturnScreen === els.screenTitle ? els.screenTitle : null);
      });
    }
    if (els.btnClosePolygraph) {
      els.btnClosePolygraph.addEventListener('click', () => {
        window.RetroAudio.playClick();
        if (els.polygraphPanel) els.polygraphPanel.classList.add('hidden');
      });
    }

    els.btnMusic.addEventListener('click', () => {
      const on = window.RetroAudio.toggleMusic();
      els.btnMusic.textContent = on ? 'MÚS: ON' : 'MÚS: OFF';
    });

    els.btnAudio.addEventListener('click', () => {
      const on = window.RetroAudio.toggle();
      els.btnAudio.textContent = on ? 'SFX: ON' : 'SFX: OFF';
      if (on) window.RetroAudio.playClick();
    });

    if (els.btnEndingHeir) {
      els.btnEndingHeir.addEventListener('click', () => {
        window.RetroAudio.playClick();
        const livingIdx = Array.isArray(state.family) ? state.family.findIndex(m => !m.lost) : -1;
        if (livingIdx >= 0) {
          state.family.splice(livingIdx, 1);
        }
        if (state.family.length < 2) {
          const fresh = window.GameData.generateRandomFamily();
          if (fresh && fresh.length) state.family.push(fresh[0]);
        }
        state.generation = (state.generation || 1) + 1;
        if (window.AdvancedSystems && window.AdvancedSystems.HEIR_TRAITS) {
          const traits = window.AdvancedSystems.HEIR_TRAITS;
          state.heirTrait = traits[Math.floor(Math.random() * traits.length)];
          const relics = window.AdvancedSystems.DYNASTY_RELICS || [];
          const nextRelic = relics.find(r => !(state.dynastyRelics || []).includes(r.id));
          if (nextRelic) {
            state.dynastyRelics = [...(state.dynastyRelics || []), nextRelic.id];
          }
          state.diaryLog = state.diaryLog || [];
          state.diaryLog.unshift(`Dia ${state.day}: 👑 Geração #${state.generation} assumiu com ${state.heirTrait.icon} ${state.heirTrait.name}${nextRelic ? ` + Relíquia ${nextRelic.icon} ${nextRelic.name}` : ''}!`);
        }
        state.money = Math.max(80, Math.floor(Math.max(0, state.money) * 0.5));
        state.health = 100;
        state.sanity = 100;
        state.ammo = Math.max(3, state.ammo);
        state.loanSharkDebt = 0;
        state.bmHeat = Math.floor((state.bmHeat || 0) * 0.4);
        state.day = Math.max(1, state.day - 2);
        state.dayEnded = false;
        saveProgress();
        openMorningFlow();
      });
    }

    els.btnEndingContinue.addEventListener('click', () => {
      window.RetroAudio.playClick();
      openMorningFlow();
    });

    els.btnEndingRestart.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    // Configuração de IA e Chat livre
    if (els.btnTitleAi) els.btnTitleAi.addEventListener('click', () => { window.RetroAudio.playClick(); openAiConfigModal(); });
    if (els.btnAiConfig) els.btnAiConfig.addEventListener('click', () => { window.RetroAudio.playClick(); openAiConfigModal(); });
    if (els.btnAiClose) els.btnAiClose.addEventListener('click', () => { window.RetroAudio.playClick(); showScreen(aiReturnScreen); });
    if (els.btnAiSave) els.btnAiSave.addEventListener('click', () => {
      window.RetroAudio.playMatchOk();
      applyAiFormToEngine();
      showScreen(aiReturnScreen);
    });
    if (els.btnAiTest) els.btnAiTest.addEventListener('click', async () => {
      applyAiFormToEngine();
      els.aiTestStatus.className = 'ai-test-status';
      els.aiTestStatus.textContent = 'Testando conexão com o agente de IA...';
      try {
        const res = await window.AIEngine.testConnection();
        els.aiTestStatus.className = 'ai-test-status ok';
        els.aiTestStatus.textContent = `✓ CONECTADO (${res.ms}ms): "${res.reply}"`;
      } catch (err) {
        els.aiTestStatus.className = 'ai-test-status err';
        els.aiTestStatus.textContent = `✕ FALHA: ${err.message}`;
      }
    });
    document.querySelectorAll('.ai-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        const p = window.AIEngine.PRESETS[key];
        if (!p) return;
        window.RetroAudio.playClick();
        els.aiEndpoint.value = p.endpoint;
        els.aiModel.value = p.model;
        window.AIEngine.saveConfig({ preset: key, provider: p.provider });
      });
    });
    if (els.citizenChatForm) {
      els.citizenChatForm.addEventListener('submit', handleCitizenChatSubmit);
    }

    els.btnGadgetLuggage.addEventListener('click', openLuggageInspector);
    if (els.btnGadgetBelt) els.btnGadgetBelt.addEventListener('click', openBaggageBelt);
    if (els.btnBeltFalseBottom) {
      els.btnBeltFalseBottom.addEventListener('click', () => {
        const bag = state.currentBeltBag;
        if (!bag || bag.falseBottomChecked) return;
        bag.falseBottomChecked = true;
        els.beltFalseBottomWrap.classList.add('hidden');
        if (bag.falseBottomItem) {
          bag.items.push(bag.falseBottomItem);
          window.RetroAudio.playDiscrepancy();
          openBaggageBelt();
          setStatus(`<strong>🔒 FUNDO FALSO ABERTO:</strong> CONTRABANDO ESCONDIDO (${bag.falseBottomItem.name})! Clique em <strong>🚨 CONFISCAR</strong>!`, 'match-found');
        } else {
          window.RetroAudio.playMatchOk();
          setStatus('<strong>🔒 FUNDO FALSO VAZIO:</strong> Nenhum objeto escondido embaixo.', 'no-match');
        }
      });
    }
    if (els.btnBeltApprove) els.btnBeltApprove.addEventListener('click', () => resolveBeltBag(false));
    if (els.btnBeltConfiscate) els.btnBeltConfiscate.addEventListener('click', () => resolveBeltBag(true));
    els.btnCloseLuggage.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.luggagePanel.classList.add('hidden');
    });

    els.btnGadgetXray.addEventListener('click', openXRayScanner);
    els.btnCloseXray.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.xrayOverlay.classList.add('hidden');
    });

    els.btnGadgetUv.addEventListener('click', toggleUVLamp);
    els.btnGadgetScale.addEventListener('click', useFloorScale);
    els.btnGadgetFp.addEventListener('click', openFingerprintScanner);
    els.btnCloseFp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.fpPanel.classList.add('hidden');
    });
    if (els.btnGadgetPhone) els.btnGadgetPhone.addEventListener('click', callEmployerPhone);
    if (els.btnClosePhone) els.btnClosePhone.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.phonePanel.classList.add('hidden');
    });
    if (els.btnGadgetThermo) els.btnGadgetThermo.addEventListener('click', useThermometer);
    if (els.btnGadgetCivic) els.btnGadgetCivic.addEventListener('click', runCivicTest);
    if (els.btnGadgetDisguise) els.btnGadgetDisguise.addEventListener('click', removeCitizenDisguise);
    if (els.btnGadgetAccent) els.btnGadgetAccent.addEventListener('click', runAccentAnalyzer);
    if (els.btnGadgetChem) els.btnGadgetChem.addEventListener('click', useChemReagent);
    if (els.btnGadgetLoupe) els.btnGadgetLoupe.addEventListener('click', useMicroprintLoupe);
    if (els.btnHoldBarricade) {
      els.btnHoldBarricade.addEventListener('click', () => {
        barricadeClicks++;
        window.RetroAudio.playStamp();
        els.btnHoldBarricade.textContent = `🛡️ SEGURAR BARRICADA (${barricadeClicks}/5)`;
        if (barricadeClicks >= 5) {
          if (barricadeTimer) clearTimeout(barricadeTimer);
          els.barricadeOverlay.classList.add('hidden');
          state.cityChaos = 55;
          state.bonusToday += 45;
          setStatus('<strong>🛡️ REVOLTA CONTIDA!</strong> Você segurou a barricada (+R$ 45 bônus e Caos reduzido para 55%)!', 'no-match');
          updateHUD();
        }
      });
    }
    if (els.btnLeftHanded) {
      els.btnLeftHanded.addEventListener('click', () => {
        document.body.classList.toggle('left-handed');
        window.RetroAudio.playClick();
      });
    }
    if (els.deskPostit) {
      try { els.deskPostit.value = localStorage.getItem('pr_postit_note') || ''; } catch (_) {}
      els.deskPostit.addEventListener('input', () => {
        try { localStorage.setItem('pr_postit_note', els.deskPostit.value); } catch (_) {}
      });
    }
    if (els.btnRedeemPromo && els.homePromoInput) {
      els.btnRedeemPromo.addEventListener('click', () => {
        const code = (els.homePromoInput.value || '').trim().toUpperCase();
        const expected = (state.dayConfig && state.dayConfig.promoCode) || 'CARIMBO-84';
        if (state.redeemedPromoDay === state.day) {
          els.enddayStatusMsg.textContent = '🎁 Você já resgatou o código secreto de hoje!';
          return;
        }
        if (code === expected || code === 'CARIMBO-84') {
          state.redeemedPromoDay = state.day;
          state.money += 35; state.endDayBaseNet += 35;
          state.sanity = Math.min(100, state.sanity + 8);
          els.homePromoInput.value = '';
          window.RetroAudio.playCash();
          els.ledgerTotal.textContent = `R$ ${state.money}`;
          els.enddayStatusMsg.textContent = `🎁 CÓDIGO "${code}" RESGATADO! +R$ 35 e +8% 🧠 Sanidade!`;
          saveProgress(); updateHUD();
        } else {
          window.RetroAudio.playDiscrepancy();
          els.enddayStatusMsg.textContent = `🎁 Código inválido! Confira o código secreto na seção do Jornal de hoje.`;
        }
      });
    }
    if (els.btnGadgetZoom) {
      els.btnGadgetZoom.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c) return;
        state.toolsUsedOnCitizen++;
        window.RetroAudio.playClick();
        if (c.hasProsthetic) {
          state.detectedDiscrepancy = true;
          els.btnInterrogate.classList.remove('hidden');
          window.RetroAudio.playDiscrepancy();
          setStatus('<strong>📸 CLOSE-UP (ZOOM):</strong> PRÓTESE DE BORRACHA E MAQUIAGEM PESADA DETECTADA NO ROSTO!', 'match-found');
        } else {
          setStatus('<strong>📸 CLOSE-UP (ZOOM):</strong> Pele e orelhas naturais — sem próteses ou disfarce facial.', 'no-match');
        }
      });
    }
    if (els.btnDelegateIntern) {
      els.btnDelegateIntern.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || state.internUsedToday || state.dayEnded) return;
        state.internUsedToday = true;
        const internRight = Math.random() < 0.65;
        const chosenStamp = internRight ? (c.isValid ? 'approved' : 'denied') : (c.isValid ? 'denied' : 'approved');
        c.form.stamp = chosenStamp;
        window.RetroAudio.playStamp();
        setStatus(`<strong>🤖 ESTAGIÁRIO ATENDEU:</strong> Ele carimbou ${chosenStamp === 'approved' ? 'DEFERIDO' : 'INDEFERIDO'} por você — torça pra ele ter acertado!`, 'no-match');
        updateGadgetButtons();
        returnDocuments();
      });
    }
    if (els.btnGadgetHistory) els.btnGadgetHistory.addEventListener('click', showShiftHistory);
    if (els.btnGadgetMirror) {
      els.btnGadgetMirror.addEventListener('click', () => {
        const next = state.queue[0];
        window.RetroAudio.playClick();
        if (!next) {
          setStatus('<strong>🪞 ESPELHO RETROVISOR:</strong> Corredor vazio atrás do cidadão.');
        } else if (next.willShoot || next.isExtortionist) {
          setStatus(`<strong>🪞 ESPELHO RETROVISOR:</strong> ⚠ Comparsa armado (${next.rg.name}) logo atrás na fila! Prepare o Revólver!`, 'match-found');
        } else if (next.isAuditorTrap || next.isConductInspector) {
          setStatus('<strong>🪞 ESPELHO RETROVISOR:</strong> 🕵️ Fiscal da Corregedoria observando seu guichê no corredor!', 'match-found');
        } else {
          setStatus(`<strong>🪞 ESPELHO RETROVISOR:</strong> Próximo da fila (${next.rg.name}) parece apenas bocejando.`, 'no-match');
        }
      });
    }
    if (els.btnGadgetDisinfect) {
      els.btnGadgetDisinfect.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || !c.dirtyDocs || c.docsDisinfected) return;
        c.docsDisinfected = true;
        window.RetroAudio.playMatchOk();
        setStatus('<strong>🧴 DOCUMENTOS DESINFETADOS!</strong> Álcool borrifado — seguro para manusear!', 'no-match');
        updateGadgetButtons();
      });
    }
    if (els.btnGadgetClimate) {
      els.btnGadgetClimate.addEventListener('click', () => {
        if (state.climatePaidToday || state.money < 15) return;
        state.money -= 15;
        state.climatePaidToday = true;
        window.RetroAudio.playBuy();
        setStatus('<strong>🔥 CABINE CLIMATIZADA!</strong> Temperatura controlada (-R$ 15, sem perda de Sanidade hoje)!', 'no-match');
        updateGadgetButtons(); updateHUD();
      });
    }
    if (els.btnGadgetFiscalStamp) {
      els.btnGadgetFiscalStamp.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || !c.requiresFiscalStamp || c.fiscalStamped) return;
        c.fiscalStamped = true;
        window.RetroAudio.playStamp();
        setStatus('<strong>🔏 VISTO FISCAL APLICADO!</strong> Agora você pode aplicar DEFERIDO ou INDEFERIDO!', 'no-match');
        updateGadgetButtons();
      });
    }
    if (els.btnUsePills) {
      els.btnUsePills.addEventListener('click', () => {
        if ((state.pills || 0) <= 0 || state.dayEnded) return;
        state.pills--;
        state.addiction = Math.min(100, (state.addiction || 0) + 18);
        changeSanity(22);
        window.RetroAudio.playMatchOk();
        setStatus(`<strong>💊 CALMANTE TARJA PRETA:</strong> +22% 🧠 Sanidade imediata! (Vício: ${state.addiction}%)`, 'no-match');
        updateGadgetButtons(); updateHUD();
      });
    }
    if (els.btnUseBooze) {
      els.btnUseBooze.addEventListener('click', () => {
        if ((state.booze || 0) <= 0 || state.dayEnded) return;
        state.booze--;
        state.boozeActiveToday = true;
        state.addiction = Math.min(100, (state.addiction || 0) + 20);
        changeSanity(10);
        changeHealth(-5);
        window.RetroAudio.playClick();
        setStatus(`<strong>🥃 PINGA DO BALCÃO:</strong> Coragem líquida! +1,8s nos duelos hoje e +10% 🧠 (-5% ❤️, Vício: ${state.addiction}%)`, 'no-match');
        updateGadgetButtons(); updateHUD();
      });
    }
    if (els.btnBriefingVeto) {
      els.btnBriefingVeto.addEventListener('click', () => {
        if (!state.sectorChief || state.dailyVetoUsed || !state.dayConfig) return;
        state.dailyVetoUsed = true;
        state.dayConfig.activeEvents = [];
        state.dayConfig.decrees = [];
        els.btnBriefingVeto.disabled = true;
        els.btnBriefingVeto.textContent = '✓ VETO EXECUTIVO APLICADO!';
        window.RetroAudio.playStamp();
        els.briefingNote.textContent = '🏛️ PODER DE CHEFE DE SETOR: Eventos e Decretos chatos de hoje foram VETADOS!';
      });
    }
    if (els.btnOpenMuseum) els.btnOpenMuseum.addEventListener('click', () => { window.RetroAudio.playClick(); openMuseumModal(); });
    if (els.btnOpenMuseumTitle) els.btnOpenMuseumTitle.addEventListener('click', () => { window.RetroAudio.playClick(); openMuseumModal(); });
    if (els.btnCloseMuseum) els.btnCloseMuseum.addEventListener('click', () => { window.RetroAudio.playClick(); showScreen(museumReturnScreen); });
    if (els.btnModeDaily) {
      els.btnModeDaily.addEventListener('click', () => {
        window.RetroAudio.playClick();
        state.gameMode = 'daily';
        startDay();
      });
    }
    if (els.btnModeArcade) {
      els.btnModeArcade.addEventListener('click', () => {
        window.RetroAudio.playClick();
        state.gameMode = 'arcade';
        startDay();
      });
    }
    if (els.btnCallAnswer) {
      els.btnCallAnswer.addEventListener('click', () => {
        const call = state.pendingBoothCall;
        if (!call) return;
        if (!call.answered) {
          call.answered = true;
          if (els.incomingCallText) els.incomingCallText.innerHTML = `<strong>${call.caller}:</strong> ${call.text}`;
          els.btnCallAnswer.textContent = call.acceptLabel;
          if (els.btnCallIgnore) els.btnCallIgnore.textContent = call.ignoreLabel;
          window.RetroAudio.playClick();
          return;
        }
        // Executa efeito REAL da ligação!
        if (call.kind === 'insider') {
          state.insiderTipStock = call.tipStockId;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 5);
          setStatus(`<strong>📈 DICA DE INSIDER ANOTADA!</strong> Amanhã "${call.tipStockName}" vai disparar na Bolsa!`, 'no-match');
        } else if (call.kind === 'minister_favor') {
          state.money += call.reward;
          state.bonusToday += call.reward;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 15);
          changeFactionRep(12, 0);
          window.RetroAudio.playCash();
          setStatus(`<strong>💰 FAVOR AO MINISTRO FEITO!</strong> +R$ ${call.reward} e +12% GOV (+15% Calor)!`, 'no-match');
        } else if (call.kind === 'family_sos') {
          state.money -= call.cost;
          state.family.forEach(m => { if (!m.lost) m.comfort = Math.min(100, m.comfort + 8); });
          setStatus(`<strong>💸 EMERGÊNCIA FAMILIAR RESOLVIDA!</strong> -R$ ${call.cost}, família segura (+8% Conforto)!`, 'no-match');
        } else if (call.kind === 'prank_call') {
          changeSanity(4);
          setStatus('<strong>😂 TROTE OBSCENO!</strong> Pelo menos deu pra rir um pouco (+4% 🧠 Sanidade)!', 'no-match');
        }
        state.pendingBoothCall = null;
        if (els.incomingCallBanner) els.incomingCallBanner.classList.add('hidden');
        updateHUD();
      });
    }
    if (els.btnCallIgnore) {
      els.btnCallIgnore.addEventListener('click', () => {
        const call = state.pendingBoothCall;
        if (call && call.answered) {
          if (call.kind === 'minister_favor') changeFactionRep(8, 0);
          if (call.kind === 'family_sos') state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 15); });
        }
        state.pendingBoothCall = null;
        if (els.incomingCallBanner) els.incomingCallBanner.classList.add('hidden');
        window.RetroAudio.playClick();
      });
    }
    if (els.btnXrayLayer2) {
      els.btnXrayLayer2.addEventListener('click', () => {
        const citizen = state.currentCitizen;
        if (!citizen || !citizen.internalXray || !consumePower(20)) return;
        els.btnXrayLayer2.disabled = true;
        window.RetroAudio.playXRay();
        els.xrayReadout.textContent = citizen.internalXray.label;
        els.xrayReadout.classList.toggle('danger', Boolean(citizen.internalXray.illegal));
        if (citizen.internalXray.illegal) {
          window.RetroAudio.playDiscrepancy();
          state.detectedDiscrepancy = true;
          els.btnInterrogate.classList.remove('hidden');
          setStatus(`<strong>🩻 RAIO-X CAMADA 2:</strong> ${citizen.internalXray.label}`, 'match-found');
        } else {
          setStatus(`<strong>🩻 RAIO-X CAMADA 2:</strong> ${citizen.internalXray.label}`, 'no-match');
        }
      });
    }
    if (els.btnGadgetCrank) els.btnGadgetCrank.addEventListener('click', crankGenerator);
    els.btnGadgetGuard.addEventListener('click', callGuard);

    els.btnHelp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      const helpList = document.getElementById('help-list');
      if (helpList) {
        const items = [
          '<strong>PRÓXIMO!</strong> chama o cidadão ao guichê. Arraste os documentos pela mesa para comparar.',
          '<strong>CONFERIR [Espaço]</strong> cruza dois campos suspeitos (ex.: Validade + Calendário HOJE, Nome no RG + Formulário).',
          'Consulte o <strong>📘 MANUAL [M]</strong> para conferir as normas vigentes de hoje.',
          'Abra os <strong>CARIMBOS [C]</strong>, carimbe <strong>DEFERIDO</strong> ou <strong>INDEFERIDO</strong> e clique em <strong>DEVOLVER</strong>.'
        ];
        if (state.day >= 2) items.push('<strong>🚨 GUARDA:</strong> Acione contra extorsionários violentos ou contrabando grave.');
        if (hasUpgrade('gun_drawer')) items.push('<strong>🔫 GAVETA [G]:</strong> Se um criminoso puxar a arma, abra a gaveta, saque o revólver e clique nele antes do tempo acabar!');
        if (hasUpgrade('uv')) items.push('<strong>🔦 LUZ UV [U]:</strong> Revela marcas d’água ocultas no RG e segredos em tinta invisível nos bilhetes.');
        if (hasUpgrade('luggage')) items.push('<strong>💼 MALA:</strong> Quando aparecer o selo <em>COM MALA</em>, vasculhe a bagagem por contrabando.');
        if (hasUpgrade('phone')) items.push('<strong>☎️ LIGAR:</strong> Ligue para o local de trabalho declarado para checar se o cidadão trabalha lá mesmo.');
        helpList.innerHTML = items.map(t => `<li>${t}</li>`).join('');
      }
      showScreen(els.screenHelp);
    });

    els.btnCloseHelp.addEventListener('click', () => {
      window.RetroAudio.playClick();
      showScreen(null);
    });

    els.btnToggleManual.addEventListener('click', () => {
      window.RetroAudio.playPaperPick();
      els.manualBook.classList.toggle('hidden');
      if (!els.manualBook.classList.contains('hidden')) renderManualContent();
    });

    els.btnCloseManual.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.manualBook.classList.add('hidden');
    });

    document.querySelectorAll('.manual-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        window.RetroAudio.playPaperPick();
        state.manualTab = btn.dataset.tab;
        renderManualContent();
      });
    });

    els.btnToggleStamps.addEventListener('click', () => {
      window.RetroAudio.playClick();
      els.stampTray.classList.toggle('open');
    });

    els.btnStampApprove.addEventListener('click', () => stampForm('approve'));
    els.btnStampDeny.addEventListener('click', () => stampForm('deny'));
    if (els.btnStampQuarantine) els.btnStampQuarantine.addEventListener('click', () => stampForm('quarantine'));
    if (els.btnStampConfiscate) els.btnStampConfiscate.addEventListener('click', () => stampForm('confiscate'));

    // 📨 1. Tubo Pneumático do Supervisor + 🚗 7. Cancela + 📡 13. RFID + 🔥 16. Selo Térmico + ⚰️ 14. Óbito + ⚡ 30. Choque
    if (els.btnPneumaticTube) {
      els.btnPneumaticTube.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || !c.needsSupervisorSign || c.supervisorSigned) return;
        els.btnPneumaticTube.disabled = true;
        window.RetroAudio.playPaperDrop();
        setStatus('<strong>📨 TUBO PNEUMÁTICO:</strong> Enviado ao Supervisor... aguardando assinatura (2s)...');
        setTimeout(() => {
          if (state.currentCitizen === c && !state.dayEnded) {
            c.supervisorSigned = true;
            window.RetroAudio.playStamp();
            setStatus('<strong>📨 SUPERVISOR ASSINOU!</strong> Dupla assinatura concluída — já pode carimbar e devolver!', 'no-match');
            updateGadgetButtons();
          }
        }, 2000);
      });
    }
    if (els.btnGateCam) {
      els.btnGateCam.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || !c.vehicleInfo) return;
        const v = c.vehicleInfo;
        const bad = v.docPlate !== v.camPlate || v.heavyTrunk;
        if (bad) state.detectedDiscrepancy = true;
        window.RetroAudio.playClick();
        setStatus(`<strong>🚗 CÂMERA DA CANCELA:</strong> Placa no doc: <strong>${v.docPlate}</strong> · Placa no carro: <strong>${v.camPlate}</strong>${v.heavyTrunk ? ' · ⚠ PORTA-MALAS SUSPEITAMENTE PESADO!' : ''}`, bad ? 'match-found' : 'no-match');
      });
    }
    if (els.btnRfidReader) {
      els.btnRfidReader.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c) return;
        const r = c.rfidStatus;
        const bad = Boolean(r && !r.valid);
        if (bad) state.detectedDiscrepancy = true;
        window.RetroAudio.playClick();
        setStatus(bad ? `<strong>📡 LEITOR RFID:</strong> CHIP CLONADO! Chip registra "${r.chipName}" (diferente do RG)!` : '<strong>📡 LEITOR RFID:</strong> Chip interno 100% compatível com o passaporte.', bad ? 'match-found' : 'no-match');
      });
    }
    if (els.btnThermalSeal) {
      els.btnThermalSeal.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c) return;
        const t = c.thermalSeal;
        const bad = Boolean(t && !t.valid);
        if (bad) state.detectedDiscrepancy = true;
        window.RetroAudio.playClick();
        setStatus(bad ? '<strong>🔥 TESTE TÉRMICO:</strong> Tinta derreteu e revelou selo FALSIFICADO!' : '<strong>🔥 TESTE TÉRMICO:</strong> Selo resistiu ao calor — documento autêntico.', bad ? 'match-found' : 'no-match');
      });
    }
    if (els.btnDeathRegistry) {
      els.btnDeathRegistry.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c) return;
        const dead = Boolean(c.deathCertActive);
        if (dead) state.detectedDiscrepancy = true;
        window.RetroAudio.playClick();
        setStatus(dead ? '<strong>⚰️ CARTÓRIO DE ÓBITOS:</strong> ALERTA! Este cidadão consta como FALECIDO há 2 anos — roubo de identidade!' : '<strong>⚰️ CARTÓRIO DE ÓBITOS:</strong> Cidadão ativo e vivo no registro civil.', dead ? 'match-found' : 'no-match');
      });
    }
    if (els.btnBoothShock) {
      els.btnBoothShock.addEventListener('click', () => {
        const c = state.currentCitizen;
        if (!c || state.dayEnded) return;
        window.RetroAudio.playSiren();
        if (state.duelActive || c.isExtortionist || c.willShoot) {
          stopDuel();
          state.bonusToday += 25;
          changeFactionRep(2, -4);
          setStatus('<strong>⚡ CHOQUE NO BALCÃO!</strong> Criminoso atordoado instantaneamente — duelo cancelado (+R$ 25)!', 'no-match');
          c.willShoot = false;
        } else {
          state.finesToday += 20;
          state.bmHeat = Math.min(100, (state.bmHeat || 0) + 8);
          setStatus('<strong>⚡ CHOQUE EM INOCENTE!</strong> Você eletrocutou um cidadão comum (-R$ 20, +8% Calor)!', 'match-found');
        }
        updateHUD();
      });
    }

    // 🛠️ 20 Novos Equipamentos Físicos na Barra do Guichê (Semanas 13–32+)
    if (window.AdvancedSystems && window.AdvancedSystems.EXTRA_PHYSICAL_GADGETS) {
      window.AdvancedSystems.EXTRA_PHYSICAL_GADGETS.forEach(g => {
        const btn = document.getElementById(g.btnId);
        if (!btn) return;
        btn.addEventListener('click', () => {
          if (state.dayEnded) return;
          const c = state.currentCitizen;
          const bad = Boolean(c && !c.isValid);
          window.RetroAudio.playClick();
          switch (g.id) {
            case 'grams':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>⚖️ BALANÇA DE GRAMAS:</strong> Envelope/RG 4,2g acima do padrão — objeto/chip oculto!' : '<strong>⚖️ BALANÇA DE GRAMAS:</strong> Peso exato dentro da norma estatal.', bad ? 'match-found' : 'no-match');
              break;
            case 'magnet':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>🧲 ÍMÃ INDUSTRIAL:</strong> CLACK! Lâmina ou escuta metálica detectada nos papéis!' : '<strong>🧲 ÍMÃ INDUSTRIAL:</strong> Nenhum metal oculto encontrado.', bad ? 'match-found' : 'no-match');
              break;
            case 'breath':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>🍺 BAFÔMETRO:</strong> 1,4 mg/L de álcool! Cidadão completamente embriagado!' : '<strong>🍺 BAFÔMETRO:</strong> 0,0 mg/L — cidadão sóbrio.', bad ? 'match-found' : 'no-match');
              break;
            case 'infra':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>🔴 INFRAVERMELHO:</strong> Manchas de sangue lavado e código rebelde revelados!' : '<strong>🔴 INFRAVERMELHO:</strong> Papel limpo sem marcas térmicas ocultas.', bad ? 'match-found' : 'no-match');
              break;
            case 'caliper':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>📏 PAQUÍMETRO:</strong> Espessura dupla (0,9mm) — página falsificada colada por cima!' : '<strong>📏 PAQUÍMETRO:</strong> Espessura oficial (0,4mm) confere.', bad ? 'match-found' : 'no-match');
              break;
            case 'tape':
              state.bmHeat = Math.max(0, (state.bmHeat || 0) - 5);
              setStatus('<strong>📼 GRAVADOR K7:</strong> Depoimento gravado como prova na Corregedoria (-5% Calor Policial)!', 'no-match');
              break;
            case 'barcode':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>║▌ SCANNER CÓD. BARRAS:</strong> BEEP DE ERRO! Código não existe no banco central!' : '<strong>║▌ SCANNER CÓD. BARRAS:</strong> BEEP OK! Protocolo autenticado.', bad ? 'match-found' : 'no-match');
              break;
            case 'exhaust':
              changeHealth(6);
              setStatus('<strong>💨 EXAUSTOR LIGADO:</strong> Fumaça e cheiro tóxico drenados da cabine (+6% ❤️ Saúde)!', 'no-match');
              break;
            case 'polaroid':
              state.bonusToday += 15;
              window.RetroAudio.playCash();
              setStatus('<strong>📷 POLAROID:</strong> Foto instantânea tirada e enviada pro arquivo da Imprensa (+R$ 15)!', 'no-match');
              break;
            case 'bell':
              state.bonusToday += 10;
              setStatus('<strong>🔔 CAMPAINHA DE PRESSA:</strong> “ANDA LOGO AÍ NA FILA!” (+R$ 10 bônus de agilidade)!', 'no-match');
              break;
            case 'extinguisher':
              stopDeskChaos();
              setStatus('<strong>🧯 EXTINTOR ACIONADO:</strong> Qualquer foco de incêndio/caos na mesa foi apagado!', 'no-match');
              break;
            case 'shredder':
              state.bmHeat = Math.max(0, (state.bmHeat || 0) - 8);
              setStatus('<strong>✂️ TRITURADOR DE PAPEL:</strong> Provas comprometedoras viraram confete (-8% Calor Policial)!', 'no-match');
              break;
            case 'jammer':
              if (bad) state.detectedDiscrepancy = true;
              setStatus('<strong>📵 JAMMER ATIVADO:</strong> Sinais de espiões e pedidos de reforço bloqueados na cabine!', 'no-match');
              break;
            case 'oximeter':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>🩺 OXÍMETRO DE BALCÃO:</strong> Tremor extremo na mão e saturação anormal — suspeito em pânico!' : '<strong>🩺 OXÍMETRO DE BALCÃO:</strong> Sinais vitais calmos e regulares.', bad ? 'match-found' : 'no-match');
              break;
            case 'microscope':
              if (bad) state.detectedDiscrepancy = true;
              setStatus(bad ? '<strong>🔬 MICROSCÓPIO:</strong> Fibras sintéticas baratas — falsificação de gráfica clandestina!' : '<strong>🔬 MICROSCÓPIO:</strong> Micro-perfurações e fibras 100% oficiais.', bad ? 'match-found' : 'no-match');
              break;
            case 'handcuffs':
              if (c && (c.willShoot || c.isExtortionist || state.duelActive)) {
                stopDuel();
                c.willShoot = false;
                state.bonusToday += 20;
                window.RetroAudio.playSiren();
                setStatus('<strong>⛓️ ALGEMADO NA GRADE!</strong> Suspeito imobilizado antes de atacar (+R$ 20)!', 'no-match');
              } else {
                setStatus('<strong>⛓️ ALGEMAS:</strong> Cidadão não ofereceu resistência armada — guardadas.', 'no-match');
              }
              break;
            case 'guard_radio':
              if (c) c.willShoot = false;
              setStatus('<strong>📻 RÁDIO DA GUARDA:</strong> Escolta posicionada atrás do suspeito — duelo armado neutralizado!', 'no-match');
              break;
            case 'spray':
              if (els.boothProtestLayer) els.boothProtestLayer.innerHTML = '';
              changeSanity(3);
              setStatus('<strong>🧽 SPRAY LIMPA-VIDROS:</strong> Ovos, tomates e manchas removidos do vidro (+3% 🧠 Sanidade)!', 'no-match');
              break;
            case 'battery':
              state.batteryUsedToday = true;
              state.power = Math.min(100, (state.power || 0) + 45);
              setStatus('<strong>🔋 BATERIA AUXILIAR:</strong> +45% ⚡ Energia restaurada instantaneamente!', 'no-match');
              break;
            case 'energy_coffee':
              state.energyCoffeeUsedToday = true;
              changeSanity(10);
              document.body.classList.remove('double-shift-fatigue');
              setStatus('<strong>⚡ CAFÉ TURBINADO:</strong> Foco burocrático máximo! Visão limpa e +10% 🧠 Sanidade!', 'no-match');
              break;
          }
          updateGadgetButtons();
          updateHUD();
        });
      });
    }

    // 🗄️ Gaveta de Panfletos & 🗞️ Jornal Clandestino Independente
    if (els.btnPamphletDrawer) {
      els.btnPamphletDrawer.addEventListener('click', () => {
        window.RetroAudio.playClick();
        openPamphletDrawer();
      });
    }
    if (els.btnClosePamphletDrawer) {
      els.btnClosePamphletDrawer.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(drawerReturnScreen || null);
      });
    }
    if (els.btnUndergroundNews) {
      els.btnUndergroundNews.addEventListener('click', () => {
        window.RetroAudio.playPaperDrop();
        openUndergroundNewspaper();
      });
    }
    if (els.btnCloseUgNews) {
      els.btnCloseUgNews.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(ugNewsReturnScreen || null);
      });
    }
    if (els.btnUgDecode) {
      els.btnUgDecode.addEventListener('click', () => {
        const ug = state.undergroundNewsToday;
        if (!ug || ug.decoded) return;
        ug.decoded = true;
        if (ug.leakReward.type === 'clue') state.ministerClues = Math.min(3, (state.ministerClues || 0) + 1);
        if (ug.leakReward.type === 'sanity') changeSanity(8);
        if (ug.leakReward.type === 'money') { state.money += 25; window.RetroAudio.playCash(); }
        if (ug.leakReward.type === 'heat') state.bmHeat = Math.max(0, (state.bmHeat || 0) - 7);
        window.RetroAudio.playMatchOk();
        if (els.ugLeakBox) els.ugLeakBox.innerHTML = `<strong>🔓 VAZAMENTO DECIFRADO:</strong> ${ug.leakReward.text}`;
        els.btnUgDecode.disabled = true;
        saveProgress();
        updateHUD();
      });
    }
    if (els.btnUgBurn) {
      els.btnUgBurn.addEventListener('click', () => {
        state.bmHeat = Math.max(0, (state.bmHeat || 0) - 3);
        window.RetroAudio.playStamp();
        updateHUD();
        showScreen(ugNewsReturnScreen || null);
        setStatus('<strong>🔥 JORNAL CLANDESTINO QUEIMADO!</strong> Nenhuma prova restou (-3% Calor Policial).', 'no-match');
      });
    }
    if (els.btnBookControl) {
      els.btnBookControl.addEventListener('click', () => {
        window.RetroAudio.playPaperDrop();
        openBookControlModal();
      });
    }
    if (els.btnCloseBookControl) {
      els.btnCloseBookControl.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(bookControlReturnScreen || null);
      });
    }
    if (els.btnStateWrits) {
      els.btnStateWrits.addEventListener('click', () => {
        window.RetroAudio.playPaperDrop();
        openStateWritsModal();
      });
    }
    if (els.btnCloseStateWrits) {
      els.btnCloseStateWrits.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(stateWritsReturnScreen || null);
      });
    }
    if (els.btnArtArchive) {
      els.btnArtArchive.addEventListener('click', () => {
        window.RetroAudio.playPaperDrop();
        openArtArchiveModal();
      });
    }
    if (els.btnCloseArtArchive) {
      els.btnCloseArtArchive.addEventListener('click', () => {
        window.RetroAudio.playClick();
        showScreen(artArchiveReturnScreen || null);
      });
    }

    // 📻 30. Trocar Estação de Rádio (Estatal / Pirata / Jazz)
    if (els.btnRadioStation) {
      const stationLabels = ['📻 EST', '📻 PIR', '📻 JAZ'];
      els.btnRadioStation.addEventListener('click', () => {
        state.radioStation = ((state.radioStation || 0) + 1) % 3;
        els.btnRadioStation.textContent = stationLabels[state.radioStation];
        if (window.RetroAudio && window.RetroAudio.setRadioStation) {
          window.RetroAudio.setRadioStation(state.radioStation);
        }
        window.RetroAudio.playClick();
      });
    }

    // ☕ 4. Caneca de Café Interativa na Mesa (3 goles/dia, +3% Sanidade cada)
    if (els.deskCoffeeMug) {
      els.deskCoffeeMug.addEventListener('click', () => {
        if ((state.coffeeSipsLeft || 0) <= 0 || state.dayEnded) return;
        state.coffeeSipsLeft--;
        changeSanity(3);
        window.RetroAudio.playMatchOk();
        setStatus(`<strong>☕ GOLE DE CAFÉ QUENTE!</strong> +3% 🧠 Sanidade (${state.coffeeSipsLeft} goles restantes hoje).`, 'no-match');
        updateHUD();
      });
    }

    // 📢 9. Megafone para Apartar Briga na Fila
    if (els.btnMegaphone) {
      els.btnMegaphone.addEventListener('click', () => {
        if (!state.queueFightActive) return;
        state.queueFightActive = false;
        els.btnMegaphone.classList.add('hidden');
        state.bonusToday += 15;
        changeFactionRep(3, 0);
        window.RetroAudio.playStamp();
        setStatus('<strong>📢 “SILÊNCIO NA FILA OU TODO MUNDO É INDEFERIDO!”</strong> Confusão encerrada (+R$ 15, +3% GOV)!', 'no-match');
        updateHUD();
      });
    }

    // 🔐 18. Cofre de Emergência na Parede (Código Semanal no Manual!)
    if (els.btnWallSafe) {
      els.btnWallSafe.addEventListener('click', () => {
        const week = (state.dayConfig && state.dayConfig.week) || 1;
        if (state.wallSafeOpenedWeek === week) {
          setStatus('<strong>🔐 COFRE VAZIO!</strong> Você já coletou o kit de emergência desta semana.', 'match-found');
          return;
        }
        const expected = window.AdvancedSystems ? window.AdvancedSystems.getSafeCodeForWeek(week) : '4219';
        const typed = window.prompt(`🔐 COFRE DE EMERGÊNCIA (SEMANA ${week})\nDigite a senha de 4 dígitos (dica: está no 📘 MANUAL!):`, '');
        if (!typed) return;
        if (typed.trim() === expected) {
          state.wallSafeOpenedWeek = week;
          state.ammo = Math.min(12, (state.ammo || 0) + 3);
          changeHealth(20);
          changeSanity(10);
          window.RetroAudio.playCash();
          setStatus('<strong>🔐 COFRE ABERTO!</strong> Você pegou +3 munições, +20% ❤️ Saúde e +10% 🧠 Sanidade!', 'no-match');
          updateHUD();
        } else {
          window.RetroAudio.playError();
          setStatus('<strong>🔐 SENHA INCORRETA!</strong> Abra o 📘 MANUAL [M] para consultar o código oficial desta semana.', 'match-found');
        }
      });
    }

    const recalcBills = () => {
      const payFood = !els.chkPayFood || els.chkPayFood.checked;
      const payHeat = !els.chkPayHeat || els.chkPayHeat.checked;
      state.money = state.endDayBaseNet - (payFood ? state.pendingFoodCost : 0) - (payHeat ? state.pendingHeatCost : 0);
      els.ledgerTotal.textContent = `R$ ${state.money}`;
      updateHUD();
      renderShop();
    };
    if (els.chkPayFood) els.chkPayFood.addEventListener('change', recalcBills);
    if (els.chkPayHeat) els.chkPayHeat.addEventListener('change', recalcBills);

    if (els.enddayMobileTabs) {
      els.enddayMobileTabs.querySelectorAll('.endday-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          window.RetroAudio.playClick();
          setEnddayTab(btn.dataset.endtab || 'ledger');
        });
      });
    }

    if (els.btnNextDayMobile) {
      els.btnNextDayMobile.addEventListener('click', () => {
        els.btnNextDay.click();
      });
    }

    els.btnNextDay.addEventListener('click', () => {
      window.RetroAudio.playClick();
      if (state.money < 0) {
        triggerEnding('bankrupt');
        return;
      }
      // Crises familiares deixadas sem resposta contam como ignoradas!
      state.familyCrisesToday.forEach(c => {
        if (!c.resolved) {
          c.resolved = true;
          c.paid = false;
          const m = state.family.find(x => x.id === c.memberId);
          if (m && !m.lost) {
            m.comfort = Math.max(0, m.comfort - 25);
            if (m.comfort <= 0) m.lost = true;
          }
        }
      });
      if (els.chkPayFood && !els.chkPayFood.classList.contains('hidden') && !els.chkPayFood.checked) {
        state.health = Math.max(5, state.health - 15);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 15); });
      }
      if (els.chkPayHeat && els.ledgerHeatRow && !els.ledgerHeatRow.classList.contains('hidden') && !els.chkPayHeat.checked) {
        state.sanity = Math.max(5, state.sanity - 15);
        state.family.forEach(m => { if (!m.lost) m.comfort = Math.max(0, m.comfort - 15); });
      }
      saveProgress();
      openMorningFlow();
    });

    els.btnRestartFromEnd.addEventListener('click', () => {
      window.RetroAudio.playClick();
      resetCareer();
      openMorningFlow();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.key === 'n' || e.key === 'N' || e.key === 'Escape') && els.screenNewspaper.classList.contains('active') && state.newsOpenedInShift) {
        state.newsOpenedInShift = false;
        showScreen(null);
        return;
      }
      const anyModalOpen = document.querySelector('.modal-screen.active');
      if (anyModalOpen) return;
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setInspectMode(!state.inspectMode);
      } else if (e.key === 'n' || e.key === 'N') {
        openNewspaperAnytime();
      } else if (e.key === 'm' || e.key === 'M') {
        els.btnToggleManual.click();
      } else if (e.key === 'c' || e.key === 'C') {
        els.btnToggleStamps.click();
      } else if (e.key === 'u' || e.key === 'U') {
        toggleUVLamp();
      } else if (e.key === 'g' || e.key === 'G') {
        toggleGunDrawer();
      } else if (hasUpgrade('turbo_stamp') && e.key === '1') {
        stampForm('approve');
      } else if (hasUpgrade('turbo_stamp') && e.key === '2') {
        stampForm('deny');
      }
    });

    bindInspectables(document);
  }

  function init() {
    loadAuthSession();
    updateAuthUI(true);
    initEvents();
    initMobileMode();
    if (window.AIEngine && window.AIEngine.probeLocalProxy) {
      window.AIEngine.probeLocalProxy(() => updateGadgetButtons());
    }
    const params = new URLSearchParams(window.location.search);
    const paramDay = parseInt(params.get('day'), 10);
    if (!isNaN(paramDay) && paramDay >= 1) {
      state.day = paramDay;
      const paramMoney = parseInt(params.get('money'), 10);
      if (!isNaN(paramMoney)) state.money = paramMoney;
      openMorningFlow();
      updateHUD();
      return;
    }

    const saved = loadSave();
    if (saved && saved.day > 1) {
      els.savedDayNum.textContent = saved.day;
      els.btnContinueGame.classList.remove('hidden');
    }
    updateHUD();
  }

  init();
})();
