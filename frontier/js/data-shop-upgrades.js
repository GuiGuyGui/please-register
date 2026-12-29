/* ============================================================================
   FRONTEIRA DE FERRO — Almoxarifado & Upgrades da Guarita (js/data-shop-upgrades.js)
   42 melhorias compráveis em 6 categorias (Cabine, Inspetor, Laboratório,
   Burocracia, Família e Mercado Negro), com efeitos mecânicos reais e persistência.
   Expõe: window.FRONTIER_SHOP
   Sem ES Modules.
   ============================================================================ */
(function (root) {
  'use strict';

  var CATEGORIES = [
    { id: 'cabine',      name: '🏠 Cabine & Guarita' },
    { id: 'inspetor',    name: '☕ Performance do Inspetor' },
    { id: 'laboratorio', name: '🔬 Ferramentas & Mesa' },
    { id: 'burocracia',  name: '📚 Burocracia & Contatos' },
    { id: 'familia',     name: '🏡 Família & Sobrevivência' },
    { id: 'clandestino', name: '🖤 Mercado Negro' }
  ];

  // Formato: [id, cat, icon, name, cost, desc, effectsObj]
  var RAW_UPGRADES = [
    // 1. CABINE & GUARITA (7)
    ['sh_cab_heater',   'cabine', '🔥', 'Aquecedor de Cabine a Carvão', 65,  'Mantém as mãos firmes no frio: +1 ⚡ Energia Forense por veículo.', { extraEnergy: 1 }],
    ['sh_cab_lamp',     'cabine', '💡', 'Luminária Industrial de Mesa', 80,  'Iluminação nítida nos papéis: +₵ 6 por inspeção correta.', { correctBonus: 6 }],
    ['sh_cab_scale',    'cabine', '⚖️', 'Balança Digital Blindada',     140, 'Calibra automaticamente a balança instável (Sem. 6+) e +₵ 5 em acertos.', { autoCalibrateScale: true, correctBonus: 5 }],
    ['sh_cab_gate',     'cabine', '🚧', 'Cancela de Aço Reforçado',     160, 'Trava instantânea: +₵ 35 extras ao deter tentativas de fuga.', { fleeStopBonus: 35 }],
    ['sh_cab_gen',      'cabine', '⚡', 'Gerador Automático de Setor',  180, 'Imune a apagões elétricos (Sem. 13+) e +1 ⚡ Energia Forense.', { immuneBlackout: true, extraEnergy: 1 }],
    ['sh_cab_vault',    'cabine', '🔐', 'Cofre Blindado Sob a Mesa',    210, 'Esconde reservas com segurança: reduz risco de auditoria e +₵ 12/dia.', { antiAudit: true, dailyIncome: 12 }],
    ['sh_cab_armor',    'cabine', '🛡️', 'Vidro Blindado & Arame Duplo', 260, 'Guarita fortificada: protege +2% de Confiança em erros graves.', { loyaltyShield: 2 }],

    // 2. PERFORMANCE DO INSPETOR (7)
    ['sh_ins_coffee',   'inspetor', '☕', 'Garrafa Térmica de Café Forte', 50,  'Mantém o foco no turno: +1 ⚡ Energia Forense por veículo.', { extraEnergy: 1 }],
    ['sh_ins_glasses',  'inspetor', '👓', 'Óculos de Leitura Bifocais',    75,  'Flagra letras miúdas: +₵ 5 em acertos e -5% em multas.', { correctBonus: 5, fineDiscountPct: 5 }],
    ['sh_ins_stamp',    'inspetor', '🖋️', 'Carimbo Ergonômico de Bronze',  95,  'Despacho ágil e impecável: +₵ 7 em cada inspeção correta.', { correctBonus: 7 }],
    ['sh_ins_coat',     'inspetor', '🧥', 'Casaco Térmico de Pele',        110, 'Economiza aquecimento (-₵ 6/dia na família) e +1 ⚡ Energia.', { familyDiscount: 6, extraEnergy: 1 }],
    ['sh_ins_watch',    'inspetor', '⏱️', 'Relógio Cronômetro de Bolso',   135, 'Concede +15s na paciência de Oficiais e +30s no toque de recolher Ômega.', { patienceBonusSec: 15, shiftTimeBonusSec: 30 }],
    ['sh_ins_notebook', 'inspetor', '📓', 'Caderno de Bolso de Suspeitos', 155, 'Anotações de rostos e placas: +₵ 25 extras ao capturar Procurados.', { wantedBonus: 25 }],
    ['sh_ins_uniform',  'inspetor', '🎖️', 'Farda de Gala Condecorada',     220, 'Impõe respeito ministerial: +2% Confiança extra em turnos exemplares.', { exemplarLoyaltyBonus: 2 }],

    // 3. FERRAMENTAS & MESA (7)
    ['sh_lab_crowbar',  'laboratorio', '🪛', 'Pé-de-Cabra de Titânio',       90,  'Abertura limpa: reduz em -₵ 6 a taxa ao arrombar caixas legítimas.', { crateFeeDiscount: 6 }],
    ['sh_lab_uv',       'laboratorio', '🔦', 'Lâmpada UV de Alta Potência',  100, 'Brilho cirúrgico: +₵ 8 extras em apreensões/confiscos.', { seizureBonus: 8 }],
    ['sh_lab_k9food',   'laboratorio', '🐕', 'Ração Premium para o Cão K-9', 125, 'Cão mais atento: +₵ 12 em confiscos e +1 ⚡ Energia.', { seizureBonus: 12, extraEnergy: 1 }],
    ['sh_lab_xray',     'laboratorio', '☢️', 'Tubos Raio-X Alta Definição',  145, 'Reduz em ₵ 20 o prejuízo de caixas armadilhadas e +₵ 8 em confiscos.', { trapReduction: 20, seizureBonus: 8 }],
    ['sh_lab_battery',  'laboratorio', '🔋', 'Bateria Portátil de Bancada',  170, 'Energia extra dedicada: +2 ⚡ de Energia Forense por veículo!', { extraEnergy: 2 }],
    ['sh_lab_maint',    'laboratorio', '🧰', 'Kit de Manutenção Forense',    190, 'Reduz em -₵ 3 o custo de manutenção por exame (Sem. 21+).', { maintDiscount: 3 }],
    ['sh_lab_chem',     'laboratorio', '🧪', 'Analisador Químico Portátil',  250, 'Precisão laboratorial: +₵ 15 em confiscos de contrabando.', { seizureBonus: 15 }],

    // 4. BUROCRACIA & CONTATOS (7)
    ['sh_bur_gazette',  'burocracia', '📰', 'Assinatura VIP Diário Oficial', 70,  'Antecipa brechas legais: reduz em 6% todas as multas.', { fineDiscountPct: 6 }],
    ['sh_bur_registry', 'burocracia', '☎️', 'Linha Direta com o Cartório',   115, 'Conferência rápida: +₵ 6 em acertos e -4% em multas.', { correctBonus: 6, fineDiscountPct: 4 }],
    ['sh_bur_intern',   'burocracia', '🧑‍💼', 'Estagiário de Guarita',        120, 'Avisa automaticamente no log quando há documento vencido no veículo!', { hasIntern: true }],
    ['sh_bur_informer', 'burocracia', '🕵️', 'Rede de Informantes da Estrada',165, 'Dicas quentes: +₵ 20 em Procurados e +₵ 10 em confiscos.', { wantedBonus: 20, seizureBonus: 10 }],
    ['sh_bur_internal', 'burocracia', '🏛️', 'Contatos na Corregedoria',      230, 'Amortece sanções: protege +2% de Confiança e -8% em multas.', { loyaltyShield: 2, fineDiscountPct: 8 }],
    ['sh_bur_customs',  'burocracia', '📜', 'Selo de Isenção Aduaneira',     275, 'Consultoria paralela: gera +₵ 18 de renda passiva todo fim de dia.', { dailyIncome: 18 }],
    ['sh_bur_lawyer',   'burocracia', '⚖️', 'Advogado do Comitê Central',    340, 'Defesa implacável: -10% em todas as multas e +2% escudo de Confiança.', { fineDiscountPct: 10, loyaltyShield: 2 }],

    // 5. FAMÍLIA & SOBREVIVÊNCIA (7)
    ['sh_fam_stove',    'familia', '🍲', 'Fogão a Lenha Eficiente',       85,  'Economiza carvão: -₵ 7 nos custos familiares todo fim de dia.', { familyDiscount: 7 }],
    ['sh_fam_pantry',   'familia', '🥫', 'Despensa de Conservas',         95,  'Estoque de comida: -₵ 8 nos custos familiares por dia.', { familyDiscount: 8 }],
    ['sh_fam_medkit',   'familia', '💊', 'Kit Médico Doméstico',          120, 'Previne crises: -₵ 10 nos custos familiares e remédios por dia.', { familyDiscount: 10 }],
    ['sh_fam_windows',  'familia', '🪟', 'Isolamento Térmico nas Janelas',150, 'Apartamento aquecido: -₵ 12 nos custos familiares por dia.', { familyDiscount: 12 }],
    ['sh_fam_garden',   'familia', '🌿', 'Horta Clandestina na Varanda',  185, 'Gera +₵ 12/dia e reduz despesas familiares em -₵ 8/dia.', { dailyIncome: 12, familyDiscount: 8 }],
    ['sh_fam_radio',    'familia', '📻', 'Rádio Doméstico & Biblioteca',  210, 'Família tranquila aumenta seu foco: +1 ⚡ Energia e +₵ 6 em acertos.', { extraEnergy: 1, correctBonus: 6 }],
    ['sh_fam_deed',     'familia', '🏡', 'Escritura de Imóvel Próprio',   380, 'Corta -₵ 25/dia das despesas familiares (quase zera o aluguel!).', { familyDiscount: 25 }],

    // 6. MERCADO NEGRO & CONTRAMEDIDAS (7)
    ['sh_blk_drawer',   'clandestino', '🗄️', 'Fundo Falso na Gaveta',         110, 'Negociação discreta: +15% no valor de qualquer suborno aceito.', { bribeBonusPct: 15 }],
    ['sh_blk_beacon',   'clandestino', '🕯️', 'Sinalizador da Resistência',    130, 'Contratos de O Subterrâneo pagam +₵ 20 extras.', { proposalBonus: 20 }],
    ['sh_blk_gloves',   'clandestino', '🧤', 'Luvas Sem Digitais',            150, 'Menos rastros: -₵ 5 na taxa de caixas e +₵ 10 em confiscos.', { crateFeeDiscount: 5, seizureBonus: 10 }],
    ['sh_blk_account',  'clandestino', '🏦', 'Conta Cifrada em Korinth',      200, 'Juros no exterior: +₵ 22 de renda clandestina todo fim de dia.', { dailyIncome: 22 }],
    ['sh_blk_broker',   'clandestino', '💼', 'Intermediário do Círculo',      240, '+20% em subornos aceitos e +₵ 25 extras em contratos clandestinos.', { bribeBonusPct: 20, proposalBonus: 25 }],
    ['sh_blk_jammer',   'clandestino', '📡', 'Embaralhador de Escutas',       290, 'Bloqueia grampos sob a mesa: +3% escudo de Confiança.', { loyaltyShield: 3 }],
    ['sh_blk_master',   'clandestino', '🗝️', 'Chave Mestra da Fronteira',     420, 'Item Supremo: +2 ⚡ Energia, +₵ 15 em acertos e +₵ 30/dia!', { extraEnergy: 2, correctBonus: 15, dailyIncome: 30 }]
  ];

  var ITEMS = RAW_UPGRADES.map(function (r) {
    return {
      id: r[0],
      category: r[1],
      icon: r[2],
      name: r[3],
      cost: r[4],
      desc: r[5],
      effects: r[6] || {}
    };
  });

  function computeBonuses(ownedMap) {
    var owned = ownedMap || {};
    var b = {
      ownedCount: 0,
      extraEnergy: 0,
      correctBonus: 0,
      seizureBonus: 0,
      wantedBonus: 0,
      fleeStopBonus: 0,
      crateFeeDiscount: 0,
      fineDiscountPct: 0,
      loyaltyShield: 0,
      dailyIncome: 0,
      familyDiscount: 0,
      bribeBonusPct: 0,
      proposalBonus: 0,
      maintDiscount: 0,
      trapReduction: 0,
      patienceBonusSec: 0,
      shiftTimeBonusSec: 0,
      exemplarLoyaltyBonus: 0,
      autoCalibrateScale: false,
      immuneBlackout: false,
      antiAudit: false,
      hasIntern: false
    };

    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      if (!owned[it.id]) continue;
      b.ownedCount++;
      var ef = it.effects;
      Object.keys(ef).forEach(function (k) {
        if (typeof ef[k] === 'boolean') {
          if (ef[k]) b[k] = true;
        } else if (typeof b[k] === 'number') {
          b[k] += Number(ef[k]) || 0;
        }
      });
    }
    b.fineDiscountPct = Math.min(50, b.fineDiscountPct);
    b.extraEnergy = Math.min(10, b.extraEnergy);
    return b;
  }

  root.FRONTIER_SHOP = {
    CATEGORIES: CATEGORIES,
    ITEMS: ITEMS,
    computeBonuses: computeBonuses
  };
})(window);
