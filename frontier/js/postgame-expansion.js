/* ============================================================================
   FRONTEIRA DE FERRO — Expansão Pós-Game, Competição & 30 Sistemas Avançados
   (js/postgame-expansion.js)
   Expõe: window.FRONTIER_POSTGAME
   Sem ES Modules. Persistência em localStorage.
   ============================================================================ */
(function (root) {
  'use strict';

  var META_KEY = 'fronteira_ferro_meta_v1';

  /* ==========================================================================
     1. UPGRADES FÍSICOS DA GUARITA (#16)
     ========================================================================== */
  var UPGRADES = [
    { id: 'upg_scale', name: 'Balança Digital Blindada', icon: '⚖️', cost: 140, desc: 'Imune a descalibração (Sem. 6+) e destaca divergência de peso.' },
    { id: 'upg_uv', name: 'Lanterna UV Alta Potência', icon: '🔦', cost: 120, desc: 'Aumenta bônus de inspeção correta em +₵ 8 por veículo.' },
    { id: 'upg_k9', name: 'Cão K-9 Veterano', icon: '🐕', cost: 150, desc: 'Reduz em ₵ 15 multas por contrabando aromático e aumenta apreensões (+₵ 12).' },
    { id: 'upg_gate', name: 'Cancela de Aço Reforçado', icon: '🚧', cost: 160, desc: 'Concede +₵ 35 extras ao deter fugas e bloqueia infiltrados a pé.' },
    { id: 'upg_gen', name: 'Gerador Automático de Setor', icon: '⚡', cost: 180, desc: 'Imune a apagões elétricos da Semana 13+ e +1 ⚡ energia por veículo.' },
    { id: 'upg_vault', name: 'Cofre Blindado Anti-Auditoria', icon: '🔐', cost: 200, desc: 'Reduz pela metade o risco de auditoria da Polícia Secreta em subornos/desvios.' }
  ];

  /* ==========================================================================
     2. MUTADORES COMPETITIVOS DE SCORE (#21)
     ========================================================================== */
  var MUTATORS = [
    { id: 'no_uv', name: 'Sem Luz UV', icon: '🚫', mult: 0.50, desc: 'Desativa a Lanterna UV na mesa (+0.50x Score).' },
    { id: 'half_energy', name: 'Racionamento Energético', icon: '🪫', mult: 0.40, desc: 'Corta a Energia Forense pela metade (+0.40x Score).' },
    { id: 'no_clues', name: 'Inspeção às Cegas', icon: '🕶️', mult: 0.60, desc: 'Oculta todas as pistas forenses gratuitas (+0.60x Score).' },
    { id: 'severe_weather', name: 'Inverno Perpétuo', icon: '❄️', mult: 0.30, desc: 'Clima extremo permanente com fechaduras congeladas (+0.30x Score).' },
    { id: 'iron_trust', name: 'Paranoia Máxima', icon: '💀', mult: 1.00, desc: 'Qualquer erro tira o dobro de Confiança (+1.00x Score).' }
  ];

  /* ==========================================================================
     3. TROCAS DE DITADOR / REGIMES A CADA 10 SEMANAS (#11)
     ========================================================================== */
  var REGIMES = [
    { id: 'comite', name: 'Comitê Central Clássico', icon: '★', desc: 'Regime padrão de Kravóvia: burocracia balanceada e decretos rotativos.', stampTax: 0, fineMult: 1.0 },
    { id: 'junta', name: 'Junta Militar de Norte-4', icon: '🪖', desc: 'Golpe militar temporário: multas sobem +20%, mas capturas pagam +₵ 25 extras.', stampTax: 0, fineMult: 1.2 },
    { id: 'banqueiros', name: 'Diretório Bancário de Korinth', icon: '🏦', desc: 'Tecnocratas assumem: taxa de ₵ 3 por carimbo batido, mas bônus de acertos +₵ 10.', stampTax: 3, fineMult: 1.0 },
    { id: 'censores', name: 'Conselho da Censura Suprema', icon: '🕯️', desc: 'Obsessão por papelada: arquivos secretos e livros dão +₵ 20 extras se confiscados.', stampTax: 0, fineMult: 1.15 }
  ];

  function getActiveRegime(weekNumber) {
    var w = Math.max(1, Number(weekNumber) || 1);
    var idx = Math.floor((w - 1) / 10) % REGIMES.length;
    return REGIMES[idx];
  }

  /* ==========================================================================
     4. GUERRAS DE FRONTEIRA RELÂMPAGO (CRISES DE 3 DIAS) (#1)
     ========================================================================== */
  var BORDER_WARS = [
    { id: 'war_val_ost', title: 'Guerra Relâmpago: Valéria × Ostmark', desc: 'Comboios militares e refugiados em massa! Fique atento a embargos e documentos adulterados.', countries: ['valeria', 'ostmark'] },
    { id: 'war_kor_mor', title: 'Bloqueio Naval: Korinth × Morávia', desc: 'Fuga de capitais e joias pela fronteira sul! Aumento de subornos e luxos ilegais.', countries: ['korinth', 'moravia'] },
    { id: 'war_bal_zar', title: 'Escaramuça das Montanhas: Báltia × Zarkan', desc: 'Contrabando de armas e remédios em alta nas estradas de serra.', countries: ['baltia', 'zarkan'] }
  ];

  function getBorderWarForDay(dayNumber) {
    var d = Math.max(1, Number(dayNumber) || 1);
    // Acontece a cada 14 dias por 3 dias consecutivos (a partir do Dia 14)
    if (d < 14) return null;
    var mod = (d - 14) % 14;
    if (mod > 2) return null;
    var idx = Math.floor((d - 14) / 14) % BORDER_WARS.length;
    return Object.assign({ dayOfCrisis: mod + 1, totalDays: 3 }, BORDER_WARS[idx]);
  }

  /* ==========================================================================
     5. OPERAÇÕES EM CADEIA DE 5 DIAS POR FACÇÃO (#12)
     ========================================================================== */
  var FACTION_OPS = [
    { factionId: 'ferroviaria', title: 'Sabotagem da Linha Expressa (5 Etapas)', steps: ['Liberar carga de Ferramentas', 'Liberar carga de Eletrônicos', 'Aprovar um Caminhão pesado', 'Manter Confiança acima de 40%', 'Concluir 1 turno sem erro grave'], reward: 260, rep: 25 },
    { factionId: 'tinta_negra', title: 'Grande Tiragem Proibida (5 Etapas)', steps: ['Liberar Livros/Arquivos Privados', 'Ler 2 Arquivos Secretos', 'Evitar multa documental', 'Liberar mídia clandestina', 'Abrir O Subterrâneo 3 dias seguidos'], reward: 240, rep: 25 },
    { factionId: 'punho_norte', title: 'Assalto ao Depósito Norte-4 (5 Etapas)', steps: ['Liberar carga bélica/química', 'Capturar 1 Procurado', 'Neutralizar 1 tentativa de fuga', 'Confiscar 2 contrabandos rivais', 'Sobreviver a 1 turno sob alerta'], reward: 300, rep: 28 },
    { factionId: 'circulo_dourado', title: 'Fuga do Ouro Central (5 Etapas)', steps: ['Liberar carga de Luxo/Joias', 'Aceitar 1 suborno sem cair na auditoria', 'Desviar 1 item no Mercado Negro', 'Acumular ₵ 300 em caixa', 'Liberar contrabando caro'], reward: 350, rep: 25 },
    { factionId: 'raiz_silenciosa', title: 'Corredor Humanitário Livre (5 Etapas)', steps: ['Liberar carga de Alimentos/Remédios', 'Manter a família 100% saudável', 'Liberar carga de Botânica', 'Recusar 1 suborno corrupto', 'Aprovar 3 cidadãos regulares seguidos'], reward: 230, rep: 28 }
  ];

  /* ==========================================================================
     6. EVENTOS NARRATIVOS DA FAMÍLIA (#20)
     ========================================================================== */
  var FAMILY_EVENTS = [
    { id: 'fam_conv', title: 'Carta de Convocação Juvenil', desc: 'O Ministério ameaçou convocar seu parente para obras na ponte. Subornar o escrivão custa ₵ 35 ou perde 8% de Confiança.', cost: 35 },
    { id: 'fam_visit', title: 'Inspeção Domiciliar Surpresa', desc: 'Fiscais revistaram sua casa atrás de livros proibidos. Tudo limpo, mas a tensão deixou a família abalada.', cost: 0 },
    { id: 'fam_raiz', title: 'Cesta Anônima na Porta', desc: 'Alguém deixou pão quente e remédios na sua soleira com um ramo verde desenhado (+₵ 20 economizados!).', cost: -20 },
    { id: 'fam_roof', title: 'Goteira no Telhado no Inverno', desc: 'O frio rachou o telhado do apartamento estatal. Conserto emergencial custa ₵ 25.', cost: 25 }
  ];

  function rollFamilyEvent(dayNumber) {
    if (dayNumber < 5 || (dayNumber % 4 !== 0)) return null;
    return FAMILY_EVENTS[Math.floor(dayNumber / 4) % FAMILY_EVENTS.length];
  }

  /* ==========================================================================
     7. 50 MEDALHAS & TÍTULOS DE CARREIRA (#28)
     ========================================================================== */
  var MEDALS = [
    ['m01', '🛂', 'Batismo de Carimbo', 'Inspecione 1 veículo.', function (m) { return m.totalInspected >= 1; }],
    ['m02', '📋', 'Burocrata Aplicado', 'Inspecione 10 veículos.', function (m) { return m.totalInspected >= 10; }],
    ['m03', '🏢', 'Veterano da Guarita', 'Inspecione 50 veículos.', function (m) { return m.totalInspected >= 50; }],
    ['m04', '🏛️', 'Lenda de Kravóvia', 'Inspecione 150 veículos.', function (m) { return m.totalInspected >= 150; }],
    ['m05', '👑', 'Imortal da Fronteira', 'Inspecione 500 veículos.', function (m) { return m.totalInspected >= 500; }],
    ['m06', '✓',  'Olho Clínico', 'Acerte 10 inspeções.', function (m) { return m.totalCorrect >= 10; }],
    ['m07', '🎯', 'Precisão Cirúrgica', 'Acerte 50 inspeções.', function (m) { return m.totalCorrect >= 50; }],
    ['m08', '🦅', 'Olhar de Águia', 'Acerte 200 inspeções.', function (m) { return m.totalCorrect >= 200; }],
    ['m09', '🚨', 'Mão Pesada', 'Confisque 5 contrabandos.', function (m) { return m.totalConfiscated >= 5; }],
    ['m10', '⛓️', 'Terror dos Contrabandistas', 'Confisque 25 contrabandos.', function (m) { return m.totalConfiscated >= 25; }],
    ['m11', '🔒', 'Carcereiro de Norte-4', 'Confisque 100 contrabandos.', function (m) { return m.totalConfiscated >= 100; }],
    ['m12', '📅', 'Sobrevivente da Semana 2', 'Alcance a Semana 2 (Dia 8).', function (m) { return m.maxDay >= 8; }],
    ['m13', '📅', 'Sobrevivente da Semana 5', 'Alcance a Semana 5 (Dia 29).', function (m) { return m.maxDay >= 29; }],
    ['m14', '📅', 'Mestre da Semana 10', 'Alcance a Semana 10 (Dia 64).', function (m) { return m.maxDay >= 64; }],
    ['m15', '📅', 'Veterano da Semana 15', 'Alcance a Semana 15 (Dia 99).', function (m) { return m.maxDay >= 99; }],
    ['m16', '📅', 'Elite da Semana 20', 'Alcance a Semana 20 (Dia 134).', function (m) { return m.maxDay >= 134; }],
    ['m17', 'Ω',  'Protocolo Ômega', 'Alcance a Semana 25 (Dia 169).', function (m) { return m.maxDay >= 169; }],
    ['m18', '🔥', 'Além do Ômega', 'Alcance a Semana 30 (Dia 204).', function (m) { return m.maxDay >= 204; }],
    ['m19', '🌌', 'Mítico da Fronteira', 'Alcance a Semana 40 (Dia 274).', function (m) { return m.maxDay >= 274; }],
    ['m20', '💰', 'Caixa Forte', 'Acumule ₵ 500 em uma partida.', function (m) { return m.maxCredits >= 500; }],
    ['m21', '🏦', 'Magnata do Posto', 'Acumule ₵ 1.500 em uma partida.', function (m) { return m.maxCredits >= 1500; }],
    ['m22', '💎', 'Tesouro de Korinth', 'Acumule ₵ 5.000 em uma partida.', function (m) { return m.maxCredits >= 5000; }],
    ['m23', '🤝', 'Bolso Fundo', 'Aceite 1 suborno.', function (m) { return m.totalBribes >= 1; }],
    ['m24', '🐍', 'Corrupto Profissional', 'Aceite 15 subornos.', function (m) { return m.totalBribes >= 15; }],
    ['m25', '⚡', 'Aliado Ferroviário', 'Atinja Rep. 50 na Frente Ferroviária.', function (m) { return (m.maxFacRep.ferroviaria || 0) >= 50; }],
    ['m26', '🕯️', 'Sombra de Helena-0', 'Atinja Rep. 50 na Ordem da Tinta Negra.', function (m) { return (m.maxFacRep.tinta_negra || 0) >= 50; }],
    ['m27', '🐺', 'Lobo do Norte', 'Atinja Rep. 50 no Punho de Aço.', function (m) { return (m.maxFacRep.punho_norte || 0) >= 50; }],
    ['m28', '💰', 'Sócio de Midas-85', 'Atinja Rep. 50 no Círculo Dourado.', function (m) { return (m.maxFacRep.circulo_dourado || 0) >= 50; }],
    ['m29', '🌿', 'Guardião da Raiz', 'Atinja Rep. 50 na Raiz Silenciosa.', function (m) { return (m.maxFacRep.raiz_silenciosa || 0) >= 50; }],
    ['m30', '🌟', 'Líder Revolucionário', 'Atinja Rep. 100 em qualquer facção.', function (m) { return Object.keys(m.maxFacRep).some(function (k) { return m.maxFacRep[k] >= 100; }); }],
    ['m31', '📂', 'Curioso Clandestino', 'Descubra 1 Arquivo Secreto.', function (m) { return m.discoveredSecrets.length >= 1; }],
    ['m32', '🕵️', 'Leitor Proibido', 'Descubra 5 Arquivos Secretos.', function (m) { return m.discoveredSecrets.length >= 5; }],
    ['m33', '🔓', 'Decodificador do Regime', 'Descubra 15 Arquivos Secretos.', function (m) { return m.discoveredSecrets.length >= 15; }],
    ['m34', '👁️', 'Verdade Absoluta', 'Descubra todos os 32 Arquivos Secretos.', function (m) { return m.discoveredSecrets.length >= 32; }],
    ['m35', '🏺', 'Colecionador Iniciante', 'Registre 20 itens no Museu.', function (m) { return m.discoveredItems.length >= 20; }],
    ['m36', '📦', 'Curador de Contrabandos', 'Registre 100 itens no Museu.', function (m) { return m.discoveredItems.length >= 100; }],
    ['m37', '🚛', 'Spotter de Veículos', 'Registre 30 veículos no Museu.', function (m) { return m.discoveredVehicles.length >= 30; }],
    ['m38', '🔧', 'Engenheiro da Guarita', 'Compre 1 Upgrade físico.', function (m) { return m.upgradesBought >= 1; }],
    ['m39', '🏰', 'Fortaleza de Ferro', 'Compre todos os 6 Upgrades físicos.', function (m) { return m.upgradesBought >= 6; }],
    ['m40', '⚖️', 'Sobrevivente do Tribunal', 'Vença o interrogatório do Tribunal da Corregedoria.', function (m) { return m.tribunalsWon >= 1; }],
    ['m41', '☢️', 'Transferido: Setor Zero', 'Ative o Prestígio Setor Zero.', function (m) { return m.sectorZeroCount >= 1; }],
    ['m42', '🏆', 'Pontuação 10.000', 'Atinja 10.000 PTS competitivos.', function (m) { return m.bestScore >= 10000; }],
    ['m43', '🏆', 'Pontuação 50.000', 'Atinja 50.000 PTS competitivos.', function (m) { return m.bestScore >= 50000; }],
    ['m44', '🏆', 'Pontuação 200.000', 'Atinja 200.000 PTS competitivos.', function (m) { return m.bestScore >= 200000; }],
    ['m45', '⚡', 'Speedrunner de Fronteira', 'Complete um Turno Relâmpago (15 min).', function (m) { return m.speedrunsCompleted >= 1; }],
    ['m46', '💀', 'Desafiante Mutado', 'Jogue com ao menos 2 Mutadores ativos.', function (m) { return m.maxMutatorsUsed >= 2; }],
    ['m47', '👻', 'Caçador de Fantasmas', 'Importe o código de recorde de outro jogador.', function (m) { return m.ghostsImported >= 1; }],
    ['m48', '🖤', 'Negociante Sombrio', 'Desvie 1 item no Mercado Negro Pessoal.', function (m) { return m.blackMarketSales >= 1; }],
    ['m49', '📜', 'Influência Ministerial', 'Suborne um Ministro para cancelar um decreto.', function (m) { return m.decreesCancelled >= 1; }],
    ['m50', '🎖️', 'Supremo Inspetor de Kravóvia', 'Desbloqueie 35 ou mais medalhas de carreira.', function (m) { return m.unlockedMedalsCount >= 35; }]
  ];

  /* ==========================================================================
     8. QUEBRA-CABEÇA DA CONSPIRAÇÃO (32 ARQUIVOS SECRETOS) (#27)
     ========================================================================== */
  var CONSPIRACY_LORE = [
    { req: 4,  title: 'CAMADA 1 — A MENTIRA ECONÔMICA', text: 'Os arquivos vazados provam que Kravóvia está falida desde 1981: o ouro estatal é desviado para Korinth em caminhões de tijolos enquanto a população raciona beterraba.' },
    { req: 12, title: 'CAMADA 2 — A FABRICAÇÃO DO MEDO', text: 'Os surtos sanitários, as guerras relâmpago e metade dos Procurados do Dia são fabricados pelo Comitê para justificar decretos cada vez mais absurdos.' },
    { req: 22, title: 'CAMADA 3 — A CORREGEDORIA PARALELA', text: 'O Ministério da Verdade e a Polícia Secreta travam uma guerra silenciosa nos bastidores — vigiando seus próprios fiscais e vendendo passaportes originais no mercado negro.' },
    { req: 32, title: 'CAMADA FINAL — QUEM GOVERNA KRAVÓVIA', text: 'CONSPIRAÇÃO DECODIFICADA: O "Líder Supremo" não aparece ao vivo desde 1982. Um conselho oculto de 5 banqueiros e generais controla tanto o regime quanto espiões dentro das facções rivais!' }
  ];

  /* ==========================================================================
     9. PERSISTÊNCIA META (MUSEU, MEDALHAS, RECORDES) (#26–#28)
     ========================================================================== */
  function defaultMeta() {
    return {
      totalInspected: 0,
      totalCorrect: 0,
      totalConfiscated: 0,
      totalBribes: 0,
      maxDay: 1,
      maxCredits: 100,
      bestScore: 0,
      maxFacRep: {},
      discoveredItems: [],
      discoveredVehicles: [],
      discoveredSecrets: [],
      upgradesBought: 0,
      tribunalsWon: 0,
      sectorZeroCount: 0,
      speedrunsCompleted: 0,
      maxMutatorsUsed: 0,
      ghostsImported: 0,
      blackMarketSales: 0,
      decreesCancelled: 0,
      unlockedMedalsCount: 0
    };
  }

  function loadMeta() {
    try {
      var raw = localStorage.getItem(META_KEY);
      if (!raw) return defaultMeta();
      return Object.assign(defaultMeta(), JSON.parse(raw) || {});
    } catch (e) {
      return defaultMeta();
    }
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  function evaluateMedals(meta) {
    var unlocked = [];
    for (var i = 0; i < MEDALS.length; i++) {
      var m = MEDALS[i];
      if (m[0] === 'm50') continue;
      if (m[4](meta)) unlocked.push(m[0]);
    }
    meta.unlockedMedalsCount = unlocked.length;
    if (MEDALS[49][4](meta)) unlocked.push('m50');
    return unlocked;
  }

  function recordProgress(patch) {
    var meta = loadMeta();
    if (!patch) return meta;
    if (patch.inspected) meta.totalInspected += patch.inspected;
    if (patch.correct) meta.totalCorrect += patch.correct;
    if (patch.confiscated) meta.totalConfiscated += patch.confiscated;
    if (patch.bribe) meta.totalBribes += patch.bribe;
    if (patch.day && patch.day > meta.maxDay) meta.maxDay = patch.day;
    if (patch.credits && patch.credits > meta.maxCredits) meta.maxCredits = patch.credits;
    if (patch.score && patch.score > meta.bestScore) meta.bestScore = patch.score;
    if (patch.upgradesBought && patch.upgradesBought > meta.upgradesBought) meta.upgradesBought = patch.upgradesBought;
    if (patch.tribunalsWon) meta.tribunalsWon += patch.tribunalsWon;
    if (patch.sectorZeroCount) meta.sectorZeroCount += patch.sectorZeroCount;
    if (patch.speedrunsCompleted) meta.speedrunsCompleted += patch.speedrunsCompleted;
    if (patch.mutatorsCount && patch.mutatorsCount > meta.maxMutatorsUsed) meta.maxMutatorsUsed = patch.mutatorsCount;
    if (patch.ghostsImported) meta.ghostsImported += patch.ghostsImported;
    if (patch.blackMarketSales) meta.blackMarketSales += patch.blackMarketSales;
    if (patch.decreesCancelled) meta.decreesCancelled += patch.decreesCancelled;

    if (patch.factionRep) {
      Object.keys(patch.factionRep).forEach(function (k) {
        meta.maxFacRep[k] = Math.max(meta.maxFacRep[k] || 0, patch.factionRep[k] || 0);
      });
    }
    if (patch.vehicleId && meta.discoveredVehicles.indexOf(patch.vehicleId) === -1) {
      meta.discoveredVehicles.push(patch.vehicleId);
    }
    if (Array.isArray(patch.items)) {
      patch.items.forEach(function (it) {
        if (!it || !it.id) return;
        if (meta.discoveredItems.indexOf(it.id) === -1) meta.discoveredItems.push(it.id);
        if (it.sub === 'arquivo_privado' && meta.discoveredSecrets.indexOf(it.id) === -1) {
          meta.discoveredSecrets.push(it.id);
        }
      });
    }
    evaluateMedals(meta);
    saveMeta(meta);
    return meta;
  }

  /* ==========================================================================
     10. SEED DIÁRIA GLOBAL & CÓDIGO DE RECORDE VERIFICÁVEL (#22, #23, #25)
     ========================================================================== */
  function getDailySeed() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return 'KRV-' + y + m + d;
  }

  function simpleChecksum(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) >>> 0 : (h * 16777619) >>> 0;
    }
    return (h >>> 0).toString(16).toUpperCase().slice(0, 6);
  }

  function encodeRecordCode(info) {
    var wk = Math.max(1, Number(info.week) || 1);
    var day = Math.max(1, Number(info.day) || 1);
    var score = Math.max(0, Math.round(Number(info.score) || 0));
    var acc = Math.max(0, Math.min(100, Math.round(Number(info.accuracy) || 0)));
    var sz = info.sectorZero ? 'Z1' : 'Z0';
    var seed = String(info.seed || getDailySeed()).replace(/[^A-Za-z0-9]/g, '').slice(0, 12) || 'FREE';
    var core = 'FRT-W' + wk + '-D' + day + '-S' + score + '-A' + acc + '-' + sz + '-' + seed;
    return core + '-' + simpleChecksum(core);
  }

  function decodeRecordCode(code) {
    var s = String(code || '').trim().toUpperCase();
    var parts = s.split('-');
    if (parts.length < 8 || parts[0] !== 'FRT') return null;
    var chk = parts.pop();
    var core = parts.join('-');
    if (simpleChecksum(core) !== chk) return null;
    return {
      week: parseInt(parts[1].slice(1), 10) || 1,
      day: parseInt(parts[2].slice(1), 10) || 1,
      score: parseInt(parts[3].slice(1), 10) || 0,
      accuracy: parseInt(parts[4].slice(1), 10) || 0,
      sectorZero: parts[5] === 'Z1',
      seed: parts[6] || 'FREE',
      valid: true
    };
  }

  /* ==========================================================================
     11. TRIBUNAL DA CORREGEDORIA — PERGUNTAS INTERATIVAS (#29)
     ========================================================================== */
  var TRIBUNAL_QUESTIONS = [
    {
      q: '“Inspetor, um diplomata apresentou passaporte válido com imunidade na Semana 22+, mas carregava explosivos ocultos. Qual é a ordem do Comitê?”',
      options: ['Aprovar pela imunidade diplomática', 'CONFISCAR E PRENDER (imunidade não cobre crime grave)', 'Apenas negar entrada'],
      correctIdx: 1
    },
    {
      q: '“Um decreto da Subsecretaria contradiz uma diretriz do Comitê Central. Qual selo prevalece no posto?”',
      options: ['Sempre o Comitê Central (Hierarquia Nível 3)', 'O que foi impresso por último no jornal', 'Nenhum dos dois'],
      correctIdx: 0
    },
    {
      q: '“Antes de usar o Pé-de-Cabra em uma caixa lacrada suspeita na Semana 20+, o que o protocolo exige?”',
      options: ['Abrir imediatamente sem perder tempo', 'Sondar primeiro com Raio-X para evitar caixas armadilhadas', 'Pedir propina ao motorista'],
      correctIdx: 1
    }
  ];

  root.FRONTIER_POSTGAME = {
    UPGRADES: UPGRADES,
    MUTATORS: MUTATORS,
    REGIMES: REGIMES,
    BORDER_WARS: BORDER_WARS,
    FACTION_OPS: FACTION_OPS,
    FAMILY_EVENTS: FAMILY_EVENTS,
    MEDALS: MEDALS,
    CONSPIRACY_LORE: CONSPIRACY_LORE,
    TRIBUNAL_QUESTIONS: TRIBUNAL_QUESTIONS,
    getActiveRegime: getActiveRegime,
    getBorderWarForDay: getBorderWarForDay,
    rollFamilyEvent: rollFamilyEvent,
    loadMeta: loadMeta,
    saveMeta: saveMeta,
    evaluateMedals: evaluateMedals,
    recordProgress: recordProgress,
    getDailySeed: getDailySeed,
    encodeRecordCode: encodeRecordCode,
    decodeRecordCode: decodeRecordCode
  };
})(window);
