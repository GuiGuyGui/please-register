// Catálogo Estendido de Mercadorias, Contrabandos e Políticas Temporárias — República Suprema de Kravóvia
// Gerado para "Fronteira de Ferro" (sem módulos ES; anexa diretamente em window.FRONTIER_ITEMS)

(function () {
  if (!window.FRONTIER_ITEMS) {
    window.FRONTIER_ITEMS = [];
  }

  // Garante campos de política temporária nos itens pré-existentes
  for (var ei = 0; ei < window.FRONTIER_ITEMS.length; ei++) {
    var existingItem = window.FRONTIER_ITEMS[ei];
    if (typeof existingItem.tempPolicy === "undefined") {
      existingItem.tempPolicy = "none";
      existingItem.tempWindowDays = null;
      existingItem.tempReason = null;
    }
  }

  // Janelas de dias para políticas temporárias ao longo da campanha de 10 dias
  var TEMP_WINDOWS = [
    [1, 3], [1, 4], [2, 4], [2, 5],
    [3, 5], [3, 6], [4, 6], [4, 7],
    [5, 7], [5, 8], [6, 8], [6, 9],
    [7, 9], [7, 10], [8, 10], [1, 2]
  ];

  // Motivos criativos por categoria para permissões temporárias (timed_allow) e proibições temporárias (timed_ban)
  var TEMP_REASONS = {
    legumes: {
      allow: [
        "Anistia Agrária de Inverno (liberado apenas Dias {a}–{b})",
        "Cota Emergencial de Abastecimento (liberado apenas Dias {a}–{b})",
        "Indulto do Comitê de Hortifrúti (liberado apenas Dias {a}–{b})",
        "Janela de Colheita Cooperativa (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Quarentena Relâmpago de Pragas (proibido Dias {a}–{b})",
        "Embargo Sazonal do Ministério Agrário (proibido Dias {a}–{b})",
        "Bloqueio de Estoque Estatal de Raízes (proibido Dias {a}–{b})",
        "Interdição por Geada Sanitária (proibido Dias {a}–{b})"
      ]
    },
    animais: {
      allow: [
        "Passe Temporário de Feira Pecuária (liberado apenas Dias {a}–{b})",
        "Anistia Veterinária de Fronteira (liberado apenas Dias {a}–{b})",
        "Cota de Repovoamento Rural (liberado apenas Dias {a}–{b})",
        "Janela de Troca Zootécnica (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Quarentena Epizoótica Relâmpago (proibido Dias {a}–{b})",
        "Bloqueio Sanitário de Fauna Externa (proibido Dias {a}–{b})",
        "Cordão Veterinário de Emergência (proibido Dias {a}–{b})",
        "Embargo Temporário de Criatórios (proibido Dias {a}–{b})"
      ]
    },
    livros: {
      allow: [
        "Semana Oficial de Revisão Literária (liberado apenas Dias {a}–{b})",
        "Janela de Troca Acadêmica Controlada (liberado apenas Dias {a}–{b})",
        "Anistia da Biblioteca Central (liberado apenas Dias {a}–{b})",
        "Cota de Intercâmbio Editorial (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Apagão Editorial Preventivo (proibido Dias {a}–{b})",
        "Retenção Temporária pela Censura (proibido Dias {a}–{b})",
        "Embargo de Imprensa Pré-Congresso (proibido Dias {a}–{b})",
        "Operação Folha Limpa (proibido Dias {a}–{b})"
      ]
    },
    alimentos: {
      allow: [
        "Cota Especial de Ano Novo (liberado apenas Dias {a}–{b})",
        "Anistia de Racionamento Invernal (liberado apenas Dias {a}–{b})",
        "Liberação Temporária de Despensa (liberado apenas Dias {a}–{b})",
        "Indulto da Comissão de Abastecimento (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Bloqueio de Estoque Estatal (proibido Dias {a}–{b})",
        "Tarifa Punitiva de Alimentos Externos (proibido Dias {a}–{b})",
        "Quarentena Bromatológica Relâmpago (proibido Dias {a}–{b})",
        "Embargo de Comestíveis Não-Estatais (proibido Dias {a}–{b})"
      ]
    },
    eletronicos: {
      allow: [
        "Janela de Homologação Técnica (liberado apenas Dias {a}–{b})",
        "Anistia de Reposição Radiofônica (liberado apenas Dias {a}–{b})",
        "Cota de Modernização Industrial (liberado apenas Dias {a}–{b})",
        "Passe do Comitê de Telecomunicações (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Silêncio de Frequência Preventivo (proibido Dias {a}–{b})",
        "Embargo Temporário de Circuitos (proibido Dias {a}–{b})",
        "Alerta de Escuta na Fronteira (proibido Dias {a}–{b})",
        "Bloqueio Eletromagnético Sazonal (proibido Dias {a}–{b})"
      ]
    },
    armas: {
      allow: [
        "Licença Sazonal de Caça Estatal (liberado apenas Dias {a}–{b})",
        "Janela de Abastecimento de Guardas (liberado apenas Dias {a}–{b})",
        "Anistia de Ferramental Balístico Civil (liberado apenas Dias {a}–{b})",
        "Cota Temporária de Clube de Tiro (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Toque de Desarmamento Relâmpago (proibido Dias {a}–{b})",
        "Embargo Tático de Lâminas e Munição (proibido Dias {a}–{b})",
        "Alerta Vermelho do Comando de Fronteira (proibido Dias {a}–{b})",
        "Retenção Preventiva de Artefatos (proibido Dias {a}–{b})"
      ]
    },
    quimicos: {
      allow: [
        "Corredor Humanitário de Farmácia (liberado apenas Dias {a}–{b})",
        "Cota Emergencial Hospitalar (liberado apenas Dias {a}–{b})",
        "Janela de Reagentes Industriais (liberado apenas Dias {a}–{b})",
        "Anistia Sanitária do Ministério da Saúde (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Bloqueio Sanitário de Substâncias (proibido Dias {a}–{b})",
        "Embargo de Precursores Químicos (proibido Dias {a}–{b})",
        "Auditoria Toxicológica Relâmpago (proibido Dias {a}–{b})",
        "Retenção Laboratorial de Emergência (proibido Dias {a}–{b})"
      ]
    },
    luxo: {
      allow: [
        "Anistia Cambial do Banco Central (liberado apenas Dias {a}–{b})",
        "Cota Diplomática de Presentes (liberado apenas Dias {a}–{b})",
        "Janela de Leilão Oficial do Partido (liberado apenas Dias {a}–{b})",
        "Liberação Temporária de Espólios (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Congelamento de Divisas Estrangeiras (proibido Dias {a}–{b})",
        "Campanha Relâmpago de Austeridade (proibido Dias {a}–{b})",
        "Embargo Temporário de Artigos Burgueses (proibido Dias {a}–{b})",
        "Bloqueio Fiscal de Metais Nobres (proibido Dias {a}–{b})"
      ]
    },
    ferramentas: {
      allow: [
        "Mutirão Nacional de Manutenção (liberado apenas Dias {a}–{b})",
        "Cota Emergencial de Peças Mecânicas (liberado apenas Dias {a}–{b})",
        "Anistia de Oficinas Cooperativas (liberado apenas Dias {a}–{b})",
        "Janela de Reparo da Frota Civil (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Retenção de Metalurgia Estratégica (proibido Dias {a}–{b})",
        "Embargo de Peças sob Racionamento (proibido Dias {a}–{b})",
        "Auditoria de Ferramentas Pesadas (proibido Dias {a}–{b})",
        "Bloqueio Temporário de Autopeças (proibido Dias {a}–{b})"
      ]
    },
    cultura: {
      allow: [
        "Festival Estatal de Intercâmbio (liberado apenas Dias {a}–{b})",
        "Anistia Cultural de Fronteira (liberado apenas Dias {a}–{b})",
        "Janela de Acervo do Museu Supremo (liberado apenas Dias {a}–{b})",
        "Cota de Vestuário de Inverno (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Patrulha Ideológica Relâmpago (proibido Dias {a}–{b})",
        "Embargo Temporário de Moda Ocidental (proibido Dias {a}–{b})",
        "Retenção Temporária de Artefatos (proibido Dias {a}–{b})",
        "Operação Sobriedade Cívica (proibido Dias {a}–{b})"
      ]
    },
    botanica: {
      allow: [
        "Janela de Plantio de Primavera (liberado apenas Dias {a}–{b})",
        "Indulto do Comitê Botânico (liberado apenas Dias {a}–{b})",
        "Cota Sazonal de Reflorestamento (liberado apenas Dias {a}–{b})",
        "Anistia de Viveiros Cooperativos (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Quarentena Fitossanitária Relâmpago (proibido Dias {a}–{b})",
        "Embargo de Esporos e Mudas Externas (proibido Dias {a}–{b})",
        "Bloqueio de Tabaco Não-Tributado (proibido Dias {a}–{b})",
        "Interdição Botânica Preventiva (proibido Dias {a}–{b})"
      ]
    },
    cotidiano: {
      allow: [
        "Anistia de Mudanças Familiares (liberado apenas Dias {a}–{b})",
        "Cota de Abastecimento Doméstico (liberado apenas Dias {a}–{b})",
        "Janela de Logística Civil (liberado apenas Dias {a}–{b})",
        "Passe de Remessa Comunitária (liberado apenas Dias {a}–{b})"
      ],
      ban: [
        "Racionamento Relâmpago de Suprimentos (proibido Dias {a}–{b})",
        "Bloqueio Preventivo de Carga Bruta (proibido Dias {a}–{b})",
        "Auditoria de Materiais de Obra (proibido Dias {a}–{b})",
        "Retenção Temporária de Estoque Civil (proibido Dias {a}–{b})"
      ]
    }
  };

  // Hash determinístico FNV-1a 32-bit para atribuir políticas temporárias consistentes
  function hashId(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) : (h * 16777619) | 0;
    }
    return h >>> 0;
  }

  function pickAdj(adjArr, g) {
    if (!adjArr) return "";
    if (g === "fs") return adjArr[1];
    if (g === "mp") return adjArr[2];
    if (g === "fp") return adjArr[3];
    return adjArr[0];
  }

  function assignTempPolicy(item) {
    if (item.alwaysIllegal) {
      item.tempPolicy = "none";
      item.tempWindowDays = null;
      item.tempReason = null;
      return;
    }
    var h = hashId(item.id);
    var bucket = h % 1000;
    var catReasons = TEMP_REASONS[item.category] || TEMP_REASONS.cotidiano;
    var win = TEMP_WINDOWS[(h >>> 10) % TEMP_WINDOWS.length];
    var rIdx = (h >>> 15) % 4;

    if (bucket < 205) {
      // ~18% do catálogo total: liberado apenas na janela de dias
      item.tempPolicy = "timed_allow";
      item.tempWindowDays = [win[0], win[1]];
      item.tempReason = catReasons.allow[rIdx]
        .replace("{a}", win[0])
        .replace("{b}", win[1]);
    } else if (bucket < 364) {
      // ~14% do catálogo total: proibido apenas na janela de dias
      item.tempPolicy = "timed_ban";
      item.tempWindowDays = [win[0], win[1]];
      item.tempReason = catReasons.ban[rIdx]
        .replace("{a}", win[0])
        .replace("{b}", win[1]);
    } else {
      item.tempPolicy = "none";
      item.tempWindowDays = null;
      item.tempReason = null;
    }
  }

  // ===========================================================================
  // MATRIZES ARTESANAIS POR CATEGORIA E SUBCATEGORIA (12 categorias, ~2.238 itens)
  // ===========================================================================
  var MATRICES = [
    // =========================================================================
    // 1. LEGUMES, FRUTAS & RAÍZES (192 itens)
    // =========================================================================
    {
      prefix: "xleg_rz",
      category: "legumes",
      sub: "raiz",
      icon: "🥔",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["batata_asterix", "Batata-Asterix", 9.5, "Casca rosada polida demais para as terras argilosas do regime.", { g: "fs", icon: "🥔" }],
        ["beterraba_dourada", "Beterraba-Dourada", 8.2, "Raiz amarela suspeita de simpatia por cores não-oficiais.", { g: "fs", icon: "🫜" }],
        ["cenoura_roxa", "Cenoura-Roxa Imperial", 6.4, "Variedade antiga banida das cantinas por excesso de extravagância.", { g: "fs", icon: "🥕" }],
        ["nabo_sueco", "Nabo-Sueco Rutabaga", 10.8, "Raiz maciça usada tanto em sopas quanto para calçar rodas de caminhão.", { g: "ms", icon: "🧅" }],
        ["rabanete_daikon", "Rabanete-Daikon Branco", 7.6, "Comprido e pálido; fiscais costumam medir com régua para ver se não é bastão.", { g: "ms", icon: "🥕" }],
        ["tupinambo", "Tupinambo das Estepes", 8.0, "Tubérculo nodoso que brota até nos pátios de concreto da capital.", { g: "ms", icon: "🥔" }],
        ["salsifi_negro", "Salsifi-Negro", 5.8, "Raiz fina de casca escura cobiçada por cozinheiros clandestinos.", { g: "ms", icon: "🥕" }],
        ["raiz_bardana", "Raiz-de-Bardana", 6.1, "Fibrosa e terrosa; usada em chás caseiros fora da tabela do Ministério.", { g: "fs", icon: "🫚" }],
        ["chalota_cinza", "Cebola-Chalota Cinza", 4.9, "Pequena e perfumada; provoca desconfiança imediata na cozinha estatal.", { g: "fs", icon: "🧅", smell: "comida" }],
        ["alho_negro", "Alho-Negro Maturado", 3.2, "Dentes escuros e adocicados de cheiro complexo difícil de classificar.", { g: "ms", icon: "🧄", smell: "comida" }],
        ["batata_zona4", "Batata Irradiada da Zona 4", 11.4, "Brilho esverdeado sutil sob luz fria; colhida em perímetro militar interditado.", { g: "fs", icon: "🥔", alwaysIllegal: true, smell: "quimico" }]
      ],
      variants: [
        ["guia", "Saco de {n} sem Guia Agrária", 1.2, "Amarrado com barbante de cânhamo e barro fresco nas costuras."],
        ["ostmark", "Caixote de {n} da Fronteira de Ostmark", 1.35, "Madeira marcada a ferro com carimbo aduaneiro semileível."],
        ["salmoura", "Barril de {n} em Salmoura Caseira", 1.5, "Cheiro ácido de vinagre e louro escapando pela tampa mal vedada.", { smell: "comida" }],
        ["inverno", "Fardo de {n} para Estoque de Inverno", 1.4, "Conservado em palha seca para aguentar três meses de neve."],
        ["lata", "{n} {a} em Lata de Flandres", 0.7, "Recipiente soldado sem rótulo oficial; ressoa oco ao toque do cassetete.", { adj: ["Desidratado", "Desidratada", "Desidratados", "Desidratadas"], metal: true, smell: "metal" }],
        ["moravia", "Lote de {n} da Feira de Morávia", 1.1, "Embrulhado em papel pardo com anotações a lápis em dialeto vizinho."]
      ]
    },
    {
      prefix: "xleg_ht",
      category: "legumes",
      sub: "hortalica",
      icon: "🥬",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["couve_bruxelas", "Couve-de-Bruxelas", 5.6, "Bolinhas verdes compactas que rolam pelo assoalho se a caixa tombar.", { g: "fs", icon: "🥬" }],
        ["repolho_chines", "Repolho-Chinês", 8.4, "Folhas tenras demais para o padrão rústico da agricultura coletiva.", { g: "ms", icon: "🥬" }],
        ["acelga_vermelha", "Acelga-Vermelha", 4.8, "Talos rubros que lembram flâmulas do Partido, mas sem autorização.", { g: "fs", icon: "🥬" }],
        ["rucula_brava", "Rúcula-Brava", 3.1, "Folhas picantes colhidas nos barrancos perto do posto sul.", { g: "fs", icon: "🥬" }],
        ["agriao_riacho", "Agrião-de-Riacho", 3.4, "Goteja água gelada sobre os formulários se deixado no balcão.", { g: "ms", icon: "🥬" }],
        ["chicoria_amarga", "Chicória-Amarga", 4.5, "Tão amarga quanto o café servido no turno da madrugada.", { g: "fs", icon: "🥬" }],
        ["erva_doce", "Bulbo de Erva-Doce", 5.2, "Aroma anisado que confunde cães treinados para farejar álcool.", { g: "ms", icon: "🧅", smell: "comida" }],
        ["abobora_pescoco", "Abóbora-Pescoço", 12.6, "Curva e pesada; exige batida de inspeção para descartar cavidades ocas.", { g: "fs", icon: "🎃" }],
        ["maxixe_campo", "Maxixe-Espinhoso", 4.9, "Casca áspera que espeta quem enfia a mão sem olhar no cesto.", { g: "ms", icon: "🥒" }],
        ["jilo_amargo", "Jiló-Verde", 5.3, "Pequenos frutos verdes rejeitados até pelos inspetores famintos.", { g: "ms", icon: "🫑" }],
        ["pimenta_dedo", "Pimenta-Dedo-de-Moça", 3.6, "Ardência capaz de encerrar qualquer interrogatório em segundos.", { g: "fs", icon: "🌶️", smell: "comida" }]
      ],
      variants: [
        ["valeria", "Engradado de {n} de Valéria", 1.25, "Ripas pregadas às pressas e odor de orvalho estrangeiro."],
        ["cesto", "Cesto de {n} sem Carimbo Sanitário", 0.95, "Vime trançado à mão com folhas frescas escondendo o fundo."],
        ["jornal", "Maço de {n} em Jornal Estrangeiro", 0.75, "O embrulho traz colunas políticas suspeitas meio rasgadas.", { smell: "papel" }],
        ["cooperativa", "Caixote de {n} da Cooperativa do Sul", 1.3, "Etiqueta desbotada indicando pesagem feita há quatro dias."],
        ["umido", "Saco de {n} com Folhas Úmidas", 1.1, "Pano molhado por cima para retardar a murcha na fila da alfândega."],
        ["estufa", "Caixa de {n} de Estufa Clandestina", 1.05, "Verde vibrante demais para o mês mais gelado de Kravóvia."]
      ]
    },
    {
      prefix: "xleg_fr",
      category: "legumes",
      sub: "fruta",
      icon: "🍎",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["maca_verde", "Maçã-Verde Ácida", 8.8, "Brilho ceroso suspeito que não existe nos pomares estatais.", { g: "fs", icon: "🍏" }],
        ["pera_williams", "Pera-Williams", 7.9, "Polpa macia e doce, contrabandeada para sobremesas de alto escalão.", { g: "fs", icon: "🍐" }],
        ["tangerina_cravo", "Tangerina-Cravo", 9.2, "Perfume cítrico que denuncia a carga antes mesmo de abrir o porta-malas.", { g: "fs", icon: "🍊" }],
        ["toranja_rosa", "Toranja-Rosa", 10.4, "Fruta graúda e amarga, raridade absoluta ao norte da fronteira.", { g: "fs", icon: "🍊" }],
        ["marmelo_ouro", "Marmelo-Dourado", 8.5, "Casca penugenta e aroma intenso usado em compotas sem tributo.", { g: "ms", icon: "🍐" }],
        ["damasco_veludo", "Damasco-Aveludado", 6.2, "Fruta delicada da costa sul que amassa só com o olhar severo do fiscal.", { g: "ms", icon: "🍑" }],
        ["nectarina_sul", "Nectarina-do-Sul", 7.0, "Casca lisa e avermelhada vinda de fazendas fora do plano quinquenal.", { g: "fs", icon: "🍑" }],
        ["framboesa_bosque", "Framboesa-do-Bosque", 3.5, "Frutinhas frágeis que mancham luvas brancas de carmim vivo.", { g: "fs", icon: "🍓" }],
        ["amora_silvestre", "Amora-Silvestre", 4.1, "Colhida à mão nas cercas vivas perto da zona neutra.", { g: "fs", icon: "🫐" }],
        ["groselha_negra", "Groselha-Negra", 4.6, "Base predileta para licores caseiros destilados em porões.", { g: "fs", icon: "🫐" }]
      ],
      variants: [
        ["korinth", "Caixote de {n} de Korinth", 1.25, "Madeira leve com selo portuário quase apagado pela maresia."],
        ["banquete", "Bandeja de {n} para Banquete Privado", 0.8, "Arrumação simétrica demais para um simples viajante comum."],
        ["rasgada", "Cesto de {n} com Etiqueta Rasgada", 0.95, "Alguém arrancou o nome do produtor antes de chegar à barreira."],
        ["palha", "Lote de {n} em Palha de Proteção", 1.15, "Camadas alternadas de palha seca que pedem revista paciente."],
        ["baltia", "Caixa Térmica de {n} de Báltia", 1.35, "Isolamento improvisado com serragem e gelo derretendo."],
        ["engradado", "Engradado de {n} da Safra Tardia", 1.2, "Frutos colhidos no último dia antes da geada fechar as estradas."]
      ]
    },

    // =========================================================================
    // 2. ANIMAIS & CRIATURAS (186 itens)
    // =========================================================================
    {
      prefix: "xani_av",
      category: "animais",
      sub: "ave",
      icon: "🐦",
      smell: "animal",
      metal: false,
      organic: true,
      bases: [
        ["faisao_dourado", "Faisão-Dourado", 4.2, "Plumagem vistosa demais para um país de paredes cinzentas.", { g: "ms", icon: "🦚" }],
        ["perdiz_cinzenta", "Perdiz-Cinzenta", 3.1, "Ave arisca capturada nos campos de trigo da fronteira oeste.", { g: "fs", icon: "🐦" }],
        ["galinha_angola", "Galinha-d'Angola", 4.6, "Grita 'tô fraco' em uníssono, mas enfrenta qualquer guarda de frente.", { g: "fs", icon: "🐔" }],
        ["cisne_negro", "Cisne-Negro", 9.8, "Bico vermelho e temperamento hostil digno de um comissário.", { g: "ms", icon: "🦢" }],
        ["corvo_cinzento", "Corvo-Cinzento Treinado", 2.4, "Observa o carimbo do inspetor com inteligência desconcertante.", { g: "ms", icon: "🐦‍⬛" }],
        ["calopsita_topete", "Calopsita-de-Topete", 1.3, "Assobia uma melodia estrangeira sempre que alguém bate a porta.", { g: "fs", icon: "🦜" }],
        ["periquito_verde", "Periquito-Verde", 1.1, "Bando barulhento que tenta bicar os dedos através das grades.", { g: "ms", icon: "🦜" }],
        ["garca_branca", "Garça-Branca", 5.2, "Pernas longas dobradas de modo desconfortável no compartimento.", { g: "fs", icon: "🦢" }]
      ],
      variants: [
        ["arame", "Gaiola de Arame com {n}", 1.25, "Arame galvanizado que dispara o detector de metais da guarita.", { metal: true }],
        ["ripas", "Caixa de Ripas com {n}", 1.15, "Frestas estreitas por onde escapam penas e protestos estridentes."],
        ["moravia", "{n} em Transporte de Morávia", 1.05, "Recipiente com restos de milho e carimbo ferroviário antigo."],
        ["anilha", "{n} sem Anilha Estatal", 1.0, "Nenhuma identificação veterinária do Departamento Pecuário."],
        ["pano", "{n} sob Pano Preto no Porta-Malas", 1.1, "Cobertura improvisada para manter o animal em silêncio no escuro."],
        ["criador", "{n} de Criador Clandestino", 1.2, "O motorista insiste que é apenas 'bicho de estimação da tia'."]
      ]
    },
    {
      prefix: "xani_mm",
      category: "animais",
      sub: "mamifero",
      icon: "🐇",
      smell: "animal",
      metal: false,
      organic: true,
      bases: [
        ["lebre_artica", "Lebre-Ártica", 5.4, "Pelagem branca impecável que some na neve em dois saltos.", { g: "fs", icon: "🐇" }],
        ["texugo_europeu", "Texugo-Europeu", 13.5, "Garras grossas e humor péssimo; rosna para lanternas e cassetetes.", { g: "ms", icon: "🦡" }],
        ["marta_zibelina", "Marta-Zibelina", 3.2, "Pelo valiosíssimo disputado por peleiros clandestinos de Báltia.", { g: "fs", icon: "🦦" }],
        ["lontra_fluvial", "Lontra-Fluvial", 8.6, "Cheiro forte de rio e peixe cru impregnando todo o veículo.", { g: "fs", icon: "🦦" }],
        ["esquilo_vermelho", "Esquilo-Vermelho", 1.4, "Rói a madeira da caixa com determinação quase revolucionária.", { g: "ms", icon: "🐿️" }],
        ["lince_neves", "Filhote de Lince-das-Neves", 11.2, "Predador protegido traficado por redes internacionais; prisão imediata.", { g: "ms", icon: "🐆", alwaysIllegal: true }],
        ["leitao_javali", "Leitão-de-Javali", 18.0, "Pelos eriçados e focinho incansável remexendo a lona.", { g: "ms", icon: "🐗" }],
        ["bode_alpino", "Bode-Alpino", 34.0, "Chifres curvos e olhar desafiador que ignora qualquer autoridade.", { g: "ms", icon: "🐐" }]
      ],
      variants: [
        ["ventilada", "Caixa Ventilada com {n}", 1.2, "Furos feitos a broca e palha úmida cobrindo o fundo."],
        ["metalica", "Gaiola Metálica com {n}", 1.35, "Barras de ferro soldadas à mão com cadeado enferrujado.", { metal: true }],
        ["sedado", "{n} {a} em Cesto de Vime", 1.0, "Respiração lenta e pupilas dilatadas por tranquilizante caseiro.", { adj: ["Sedado", "Sedada", "Sedados", "Sedadas"] }],
        ["veterinaria", "{n} sem Guia Veterinária", 1.05, "O condutor alega que o veterinário municipal faltou ao expediente."],
        ["zarkan", "{n} das Trilhas de Zarkan", 1.15, "Lama seca de montanha presa às patas e cheiro de pinheiro."],
        ["fazenda", "{n} {a} a Fazenda Privada", 1.1, "Destinatário riscado no recibo manuscrito.", { adj: ["Destinado", "Destinada", "Destinados", "Destinadas"] }]
      ]
    },
    {
      prefix: "xani_rp",
      category: "animais",
      sub: "reptil",
      icon: "🦎",
      smell: "animal",
      metal: false,
      organic: true,
      bases: [
        ["vibora_cornuda", "Víbora-Cornuda Viva", 2.2, "Serpente altamente peçonhenta traficada para laboratório clandestino.", { g: "fs", icon: "🐍", alwaysIllegal: true }],
        ["cobra_milho", "Cobra-do-Milho", 2.6, "Escamas alaranjadas que assustam qualquer guarda desavisado.", { g: "fs", icon: "🐍" }],
        ["lagartixa_leopardo", "Lagartixa-Leopardo", 1.2, "Réptil manchado que exige bolsa térmica para sobreviver ao inverno.", { g: "fs", icon: "🦎" }],
        ["dragao_barbudo", "Dragão-Barbudo", 2.4, "Infla a garganta espinhosa sempre que o inspetor acende a lanterna.", { g: "ms", icon: "🦎" }],
        ["tritao_cristado", "Tritão-Cristado", 1.1, "Anfíbio raro mantido em musgo encharcado fora da reserva estatal.", { g: "ms", icon: "🦎" }]
      ],
      variants: [
        ["terrario", "Terrário de Vidro com {n}", 1.6, "Fita adesiva reforçando a tampa para evitar fugas na cabine."],
        ["termica", "Caixa Térmica com {n}", 1.4, "Garrafa de água morna enrolada em meia velha dentro do isopor."],
        ["saco", "Saco de Pano com {n}", 0.9, "O volume se mexe lentamente quando o inspetor cutuca com a prancheta."],
        ["pote", "Pote Perfurado com {n}", 1.1, "Tampa de metal furada com prego e papel toalha úmido no fundo.", { metal: true }],
        ["baltia", "{n} de Colecionador de Báltia", 1.25, "Recibo estrangeiro rasurado com valor em divisas fortes."],
        ["bagagem", "{n} {a} em Bagagem de Mão", 1.0, "Escondido entre suéteres de lã para conservar o calor corporal.", { adj: ["Oculto", "Oculta", "Ocultos", "Ocultas"] }]
      ]
    },
    {
      prefix: "xani_in",
      category: "animais",
      sub: "inseto",
      icon: "🪲",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["louva_deus", "Louva-a-Deus Orquídea", 0.6, "Inseto exótico camuflado em pétalas artificiais.", { g: "ms", icon: "🦗" }],
        ["escaravelho_ouro", "Escaravelho-Dourado", 0.7, "Carapaça metálica brilhante cobiçada por colecionadores burgueses.", { g: "ms", icon: "🪲" }],
        ["casulo_morfo", "Casulo de Borboleta-Azul", 0.5, "Crisálidas delicadas penduradas em gravetos de balsa.", { g: "ms", icon: "🦋" }],
        ["formiga_rainha", "Colônia de Formigas-Rainhas", 0.8, "Praga agrícola em potencial se o vidro trincar no posto.", { g: "fs", icon: "🐜" }],
        ["vespa_gigante", "Ninho de Vespas-Gigantes", 1.6, "Zumbido grave capaz de esvaziar a guarita em quatro segundos.", { g: "ms", icon: "🐝", smell: "animal" }]
      ],
      variants: [
        ["tubo", "Tubo de Ensaio com {n}", 0.8, "Algodão umedecido na boca do vidro mantendo a ventilação."],
        ["acrilico", "Caixa Acrílica com {n}", 1.1, "Visor transparente arranhado revelando movimento constante."],
        ["frasco", "Frasco Térmico com {n}", 1.2, "Embalado em jornal amassado para absorver impactos da estrada."],
        ["estojo", "Estojo Entomológico com {n}", 1.3, "Compartimentos numerados à mão em tinta nanquim."],
        ["postal", "Encomenda Postal com {n}", 0.95, "Declarado cinicamente como 'amostra de sementes secas'.", { smell: "papel" }],
        ["lote", "Lote Clandestino de {n}", 1.4, "Vários recipientes amarrados com elástico sob o banco traseiro."]
      ]
    },
    {
      prefix: "xani_aq",
      category: "animais",
      sub: "aquatico",
      icon: "🐟",
      smell: "animal",
      metal: false,
      organic: true,
      bases: [
        ["carpa_koi", "Carpa-Koi Ornamental", 4.5, "Escamas laranja e brancas reservadas aos lagos privados da elite.", { g: "fs", icon: "🐟" }],
        ["enguia_doce", "Enguia-de-Água-Doce", 5.2, "Escorregadia e teimosa; escapa das mãos de qualquer fiscal novato.", { g: "fs", icon: "🐟" }],
        ["esturjao_jovem", "Esturjão-Jovem de Caviar", 7.8, "Peixe pré-histórico de criadouro clandestino; vale ouro no mercado negro.", { g: "ms", icon: "🐟" }],
        ["lagosta_azul", "Lagosta-Azul Viva", 4.0, "Garras presas por elásticos grossos batendo contra a parede do balde.", { g: "fs", icon: "🦞" }],
        ["axolote_albino", "Axolote-Albino", 1.9, "Anfíbio rosado sorridente que desperta suspeita de experimento genético.", { g: "ms", icon: "🦎" }]
      ],
      variants: [
        ["oxigenado", "Saco Oxigenado com {n}", 1.15, "Bolsa plástica inflada com ar comprimido e nó duplo."],
        ["balde", "Balde Térmico com {n}", 1.4, "Água gelada espirrando a cada solavanco do motor."],
        ["tanque", "Tanque Portátil com {n}", 1.75, "Bomba de ar a pilha zumbindo fracamente no porta-malas.", { metal: true }],
        ["isopor", "Caixa de Isopor com {n}", 1.3, "Vedada com fita crepe larga e etiqueta 'FRÁGIL — LÍQUIDO'."],
        ["vidro", "Recipiente de Vidro com {n}", 1.25, "Tão pesado quanto um extintor cheio de água turva."],
        ["korinth", "Lote de {n} da Costa de Korinth", 1.5, "Cheiro intenso de salmoura marítima e algas frescas."]
      ]
    },

    // =========================================================================
    // 3. LIVROS, IMPRENSA & MÍDIA (186 itens)
    // =========================================================================
    {
      prefix: "xliv_po",
      category: "livros",
      sub: "livro_politico",
      icon: "📕",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["manifesto_sindicato", "Manifesto dos Sindicatos Livres", 2.4, "Texto proibido convocando paralisações nas siderúrgicas estatais.", { g: "ms", icon: "📕", alwaysIllegal: true }],
        ["caderno_samizdat", "Caderno Samizdat Datilografado", 1.6, "Cópias em papel carbono de discursos dissidentes clandestinos.", { g: "ms", icon: "📓", alwaysIllegal: true }],
        ["tratado_eleicoes", "Tratado sobre Eleições Plurais", 3.1, "Teoria política ocidental considerada nociva à harmonia do Partido Único.", { g: "ms", icon: "📘" }],
        ["historia_kravovia", "Crônica Não-Oficial de Kravóvia", 3.4, "Relata fatos de 1968 que foram oficialmente declarados inexistentes.", { g: "fs", icon: "📕" }],
        ["manual_greve", "Manual de Organização Operária", 2.1, "Instruções práticas sobre comitês de fábrica fora do controle estatal.", { g: "ms", icon: "📙" }],
        ["memorias_exilado", "Memórias de um Exilado em Valéria", 2.6, "Relato amargo de um ex-ministro caído em desgraça.", { g: "fp", icon: "📗" }],
        ["dossie_economia", "Dossiê de Crítica Econômica", 2.9, "Gráficos contestando o recorde oficial da safra de beterrabas.", { g: "ms", icon: "📊" }],
        ["ensaios_moravia", "Ensaios Filosóficos de Morávia", 2.8, "Páginas densas sobre liberdade individual e dúvidas perigosas.", { g: "mp", icon: "📘" }]
      ],
      variants: [
        ["brochura", "Brochura de {n}", 0.85, "Capa mole disfarçada com sobrecapa de manual de jardinagem."],
        ["bolso", "Edição de Bolso de {n}", 0.55, "Letra minúscula feita para caber no forro interno do casaco."],
        ["pilha", "Pilha sem Capa de {n}", 1.8, "Folhas soltas presas por elástico para dificultar a identificação."],
        ["anotado", "Exemplar Anotado de {n}", 0.95, "Margens repletas de sublinhados vermelhos e iniciais suspeitas."],
        ["microfilme", "Microfilme de {n}", 0.3, "Carretel minúsculo escondido em embalagem de pastilhas.", { metal: true }],
        ["traducao", "Tradução Clandestina de {n}", 1.05, "Impressão caseira em mimeógrafo com cheiro fresco de álcool.", { smell: "alcool" }]
      ]
    },
    {
      prefix: "xliv_lt",
      category: "livros",
      sub: "literatura",
      icon: "📚",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["romance_policial", "Romance Policial Ocidental", 1.8, "Detetives cínicos resolvendo crimes sem pedir autorização ao Comitê.", { g: "ms", icon: "📘" }],
        ["poesia_simbolista", "Antologia de Poesia Simbolista", 1.4, "Versos melancólicos demais para o otimismo obrigatório da República.", { g: "fs", icon: "📙" }],
        ["ficcao_espacial", "Novela de Ficção Científica", 1.7, "Fala de impérios galácticos autoritários — qualquer semelhança é crime.", { g: "fs", icon: "📘" }],
        ["teatro_absurdo", "Peça de Teatro do Absurdo", 1.3, "Censores ainda debatem se é sátira ao regime ou apenas confusão.", { g: "fs", icon: "📗" }],
        ["contos_montanha", "Contos Populares das Montanhas", 2.0, "Lendas antigas de Zarkan com finais pouco patrióticos.", { g: "mp", icon: "📙" }],
        ["quadrinhos_cor", "Almanaque de Quadrinhos Coloridos", 1.5, "Super-heróis capitalistas salvando bancos em papel brilhante.", { g: "ms", icon: "📚" }],
        ["enciclopedia_ext", "Volume de Enciclopédia Estrangeira", 3.8, "Pesado o suficiente para servir de prensa ou arma contundente.", { g: "ms", icon: "📚" }]
      ],
      variants: [
        ["caixa", "Caixa de Papelão com {n}", 2.1, "Cheiro de porão antigo e umidade acumulada na lombada."],
        ["capadura", "Edição Capa Dura de {n}", 1.2, "Letras douradas gastas pelo manuseio em sebos de fronteira."],
        ["usado", "Exemplar Usado de {n}", 0.85, "Dedicação arrancada da primeira página com lâmina de barbear."],
        ["valeria", "Lote de {n} de Valéria", 1.65, "Etiqueta de livraria estrangeira parcialmente coberta por fita."],
        ["encadernada", "Coleção Encadernada de {n}", 2.3, "Vários tomos presos com correia de couro ressecado."],
        ["oco", "Exemplar Recortado de {n}", 0.9, "Páginas centrais suspeitamente espessas e coladas nas bordas."]
      ]
    },
    {
      prefix: "xliv_jr",
      category: "livros",
      sub: "jornal",
      icon: "📰",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["gazeta_valeria", "Gazeta Semanal de Valéria", 1.5, "Traz manchetes ácidas sobre as filas de pão na capital.", { g: "fs", icon: "📰" }],
        ["revista_moda", "Revista de Moda de Korinth", 1.8, "Fotografias coloridas de roupas consideradas decadentistas.", { g: "fs", icon: "📰" }],
        ["boletim_bolsa", "Boletim Financeiro de Báltia", 1.2, "Cotações de moedas livres e rumores sobre a dívida externa.", { g: "ms", icon: "📰" }],
        ["panfleto_urbano", "Panfleto da Resistência Urbana", 1.1, "Convoca boicote às paradas oficiais; contrabando subversivo grave.", { g: "ms", icon: "🗞️", alwaysIllegal: true }],
        ["catalogo_autos", "Catálogo de Automóveis Ocidentais", 2.1, "Carros cromados que fazem o sedã estatal parecer uma carroça.", { g: "ms", icon: "📰" }],
        ["semanario_satira", "Semanário Satírico de Morávia", 1.4, "Charges irreverentes envolvendo bigodes e medalhas de latão.", { g: "ms", icon: "🗞️" }]
      ],
      variants: [
        ["maco", "Maço Amarrado de {n}", 1.5, "Cinquenta exemplares prensados sob o estepe do porta-malas."],
        ["pilha", "Pilha Dobrada de {n}", 1.2, "Tinta fresca manchando os dedos de preto durante a conferência."],
        ["recente", "Edição Recente de {n}", 0.7, "Data de ontem — cruzou a fronteira em velocidade suspeita."],
        ["recortes", "Pasta de Recortes de {n}", 0.85, "Artigos selecionados e colados em ordem cronológica rigorosa."],
        ["lacrado", "Pacote Lacrado de {n}", 1.7, "Papel kraft grosso sem remetente nem destinatário declarado."],
        ["tapete", "Fardo de {n} sob o Tapete", 1.35, "Achatado para passar despercebido em revistas apressadas."]
      ]
    },
    {
      prefix: "xliv_ms",
      category: "livros",
      sub: "musica",
      icon: "💿",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["vinil_jazz", "Disco de Vinil de Jazz", 0.9, "Improvisação musical considerada incompatível com a disciplina coletiva.", { g: "ms", icon: "💿" }],
        ["vinil_rock", "LP de Rock Psicodélico", 0.95, "Capa psicodélica que dá enxaqueca aos censores do Ministério.", { g: "ms", icon: "💿" }],
        ["k7_punk", "Fita Cassete de Punk Subterrâneo", 0.45, "Gravação ruidosa de garagem sem registro fonográfico.", { g: "fs", icon: "📼" }],
        ["partitura_proib", "Partitura de Sinfonia Exilada", 0.8, "Obra de compositor que fugiu para Báltia em 1979.", { g: "fs", icon: "🎼", smell: "papel" }],
        ["rolo_pirata", "Fita de Rolo de Rádio Pirata", 1.3, "Horas de transmissões clandestinas gravadas na madrugada.", { g: "fs", icon: "📼" }]
      ],
      variants: [
        ["estojo", "Estojo Rígido com {n}", 1.25, "Fecho metálico pequeno e forro de feltro desbotado.", { metal: true }],
        ["semrotulo", "Capa Sem Rótulo de {n}", 0.95, "Papelão branco anônimo para despistar olhares curiosos."],
        ["importado", "Lote Importado de {n}", 2.2, "Dez unidades embaladas em plástico bolha estrangeiro."],
        ["caseira", "Cópia Caseira de {n}", 0.85, "Etiqueta escrita à mão com caneta azul borrada."],
        ["caixa", "Caixa de Papelão com {n}", 2.6, "Pesada e compacta, declarada como 'material de escritório'."],
        ["rara", "Coleção Rara de {n}", 1.8, "Peças de colecionador que rendem meses de salário no mercado negro."]
      ]
    },
    {
      prefix: "xliv_mp",
      category: "livros",
      sub: "mapa",
      icon: "🗺️",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["carta_militar", "Carta Topográfica Militar", 0.9, "Indica casamatas, radares e pontos cegos da fronteira; espionagem pura.", { g: "fs", icon: "🗺️", alwaysIllegal: true }],
        ["mapa_ostmark", "Mapa Rodoviário de Ostmark", 0.7, "Mostra estradas secundárias de terra sem postos de controle.", { g: "ms", icon: "🗺️" }],
        ["planta_ferrovia", "Planta da Malha Ferroviária", 1.1, "Esquema técnico de desvios, pontes e horários de cargueiros.", { g: "fs", icon: "🗺️" }],
        ["carta_nautica", "Carta Náutica do Mar de Báltia", 1.0, "Profundidades costeiras e enseadas livres de patrulha.", { g: "fs", icon: "🗺️" }],
        ["atlas_zarkan", "Atlas de Trilhas de Zarkan", 1.4, "Passagens estreitas entre penhascos usadas por pastores e fugitivos.", { g: "ms", icon: "🗺️" }]
      ],
      variants: [
        ["tubo", "Tubo de Papelão com {n}", 1.3, "Tampas de folha-de-flandres e cordão para pendurar no ombro.", { metal: true }],
        ["dobrada", "Cópia Dobrada de {n}", 0.75, "Vincos gastos indicando uso frequente no porta-luvas."],
        ["heliografica", "Impressão Heliográfica de {n}", 1.15, "Cheiro forte de amônia típico de copiadoras de engenharia.", { smell: "quimico" }],
        ["couro", "Pasta de Couro com {n}", 1.5, "Zíper metálico e anotações de coordenadas a lápis.", { metal: true }],
        ["anotada", "Edição Anotada de {n}", 0.95, "Círculos vermelhos marcando pontes e vilarejos fronteiriços."],
        ["plastificado", "Mapa Plastificado: {n}", 1.1, "Resistente à chuva e à lama das trilhas noturnas."]
      ]
    },

    // =========================================================================
    // 4. ALIMENTOS, BEBIDAS & ESPECIARIAS (186 itens)
    // =========================================================================
    {
      prefix: "xali_al",
      category: "alimentos",
      sub: "alcool",
      icon: "🍾",
      smell: "alcool",
      metal: false,
      organic: false,
      bases: [
        ["vodca_centeio", "Vodca de Centeio", 3.2, "Destilado cristalino forte o bastante para limpar carburadores.", { g: "fs", icon: "🍾" }],
        ["conhaque_velho", "Conhaque Envelhecido", 2.9, "Âmbar escuro cobiçado pelos generais nos banquetes de inverno.", { g: "ms", icon: "🥃" }],
        ["absinto_verde", "Absinto Verde Forte", 2.6, "Teor alcoólico brutal e cor esmeralda suspeitamente brilhante.", { g: "ms", icon: "🍾" }],
        ["licor_cereja", "Licor de Cereja Negra", 2.8, "Doce e espesso, popular nas tabernas clandestinas da capital.", { g: "ms", icon: "🍷" }],
        ["vinho_korinth", "Vinho Tinto de Korinth", 3.4, "Safra ensolarada impossível de replicar sob a neblina kravoviana.", { g: "ms", icon: "🍷" }],
        ["aguardente_metanol", "Aguardente Clandestina com Metanol", 3.6, "Destilação tóxica ilegal responsável por dezenas de internações.", { g: "fs", icon: "☠️", alwaysIllegal: true, smell: "quimico" }]
      ],
      variants: [
        ["semselo", "Garrafa de {n} sem Selo Fiscal", 0.85, "Lacrada com cera caseira para burlar o monopólio de bebidas."],
        ["engradado", "Engradado de {n} de Contrabando", 3.2, "Doze unidades tinindo suavemente entre divisórias de papelão."],
        ["cantil", "Cantil Metálico com {n}", 0.65, "Frasco achatado de aço inox feito para o bolso do sobretudo.", { metal: true }],
        ["garrafao", "Garrafão Empalhado de {n}", 2.4, "Cinco litros envolvidos em trançado grosso de vime."],
        ["miniaturas", "Caixa de Miniaturas de {n}", 1.1, "Frascos diminutos que parecem presentes diplomáticos."],
        ["barrilzinho", "Barrilzinho de Carvalho com {n}", 3.8, "Aros de ferro rebitados e torneira de latão na base.", { metal: true }]
      ]
    },
    {
      prefix: "xali_la",
      category: "alimentos",
      sub: "laticinio",
      icon: "🧀",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["queijo_defumado", "Queijo Defumado das Montanhas", 4.6, "Casca marrom firme e cheiro intenso de lenha queimada.", { g: "ms", icon: "🧀" }],
        ["queijo_azul", "Queijo Azul Maturado", 3.4, "Veios mofados que fazem inspetores inexperientes acharem que estragou.", { g: "ms", icon: "🧀" }],
        ["manteiga_salgada", "Manteiga Artesanal Salgada", 3.8, "Artigo de luxo absoluto nos meses de racionamento lácteo.", { g: "fs", icon: "🧈" }],
        ["leite_condensado", "Leite Condensado Importado", 4.2, "Doce e calórico, moeda de troca comum nos quartéis.", { g: "ms", icon: "🥫" }],
        ["coalhada_ovelha", "Coalhada Seca de Ovelha", 3.5, "Conservada em azeite e ervas das aldeias de Zarkan.", { g: "fs", icon: "🥛" }]
      ],
      variants: [
        ["peca", "Peça Embalada de {n}", 1.0, "Envolta em cera vermelha grossa para suportar dias na estrada."],
        ["termica", "Caixa Térmica com {n}", 1.45, "Cheiro lácteo ácido escapando pelas frestas da tampa."],
        ["lata", "Lata Soldada de {n}", 1.15, "Sem rótulo impresso; só um número de lote gravado a punção.", { metal: true }],
        ["barro", "Pote de Barro com {n}", 1.35, "Tampa de cortiça amarrada com pano xadrez."],
        ["ostmark", "Fardo de {n} de Ostmark", 1.7, "Embalagens em idioma vizinho empilhadas sob cobertores."],
        ["roda", "Lote Artesanal de {n}", 1.6, "Produção de fazenda familiar não cadastrada na cooperativa."]
      ]
    },
    {
      prefix: "xali_ca",
      category: "alimentos",
      sub: "carne",
      icon: "🥩",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["presunto_curado", "Presunto Curado Inteiro", 7.8, "Perna defumada pesada capaz de enlouquecer o cão da guarita.", { g: "ms", icon: "🍖" }],
        ["salame_pimenta", "Salame Apimentado", 3.6, "Coberto por pimenta quebrada e envolto em tripa natural.", { g: "ms", icon: "🥓" }],
        ["bacon_defumado", "Manta de Bacon Defumado", 5.2, "Gordura branca e carne escura de fazenda clandestina.", { g: "fs", icon: "🥓" }],
        ["charque_salgado", "Charque Salgado", 6.0, "Duro como sola de bota, dura dois anos sem refrigeração.", { g: "ms", icon: "🥩" }],
        ["linguica_javali", "Linguiça Defumada de Javali", 4.4, "Aroma rústico e picante de caça das florestas de Morávia.", { g: "fs", icon: "🌭" }]
      ],
      variants: [
        ["pendurada", "Peça Amarrada de {n}", 1.05, "Cordão ensebado e etiqueta de açougue sem registro sanitário."],
        ["lona", "Saco de Lona com {n}", 1.25, "Manchas de gordura visíveis pelo lado de fora do tecido."],
        ["madeira", "Caixa de Madeira com {n}", 1.55, "Sal grosso espalhado no fundo para evitar deterioração."],
        ["vacuo", "Lote a Vácuo de {n}", 1.15, "Plástico espesso de empacotadora estrangeira moderna."],
        ["pardo", "Pacote de Papel Pardo com {n}", 0.9, "Embrulho de balcão ainda morno do defumador."],
        ["banha", "Lata em Banha de {n}", 1.4, "Conservação tradicional em lata pesada de ferro estanhado.", { metal: true }]
      ]
    },
    {
      prefix: "xali_cf",
      category: "alimentos",
      sub: "cafe_cha",
      icon: "☕",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["cafe_arabica", "Café Arábica em Grãos", 3.4, "Café de verdade — não a cevada torrada servida nos ministérios.", { g: "ms", icon: "☕" }],
        ["cafe_soluvel", "Café Solúvel Ocidental", 2.2, "Vidros importados que valem um favor em qualquer repartição.", { g: "ms", icon: "☕" }],
        ["cha_preto", "Chá Preto Aromatizado", 2.5, "Folhas secas com bergamota de aroma aristocrático.", { g: "ms", icon: "🫖" }],
        ["cha_verde", "Chá Verde de Folha Inteira", 2.1, "Enrolado em pequenas pérolas que se abrem na água quente.", { g: "ms", icon: "🍵" }],
        ["cacau_puro", "Cacau em Pó Puro", 3.0, "Pó fino e escuro que sempre exige teste rápido para descartar narcóticos.", { g: "ms", icon: "🍫" }]
      ],
      variants: [
        ["lata", "Lata Hermética de {n}", 1.15, "Tampa de pressão metálica; cheiro forte ao abrir.", { metal: true }],
        ["estopa", "Saco de Estopa com {n}", 1.85, "Carimbo de porto distante e grãos soltos nas costuras."],
        ["aluminizado", "Pacote Aluminizado de {n}", 0.85, "Embalagem brilhante que reflete no raio-X do posto.", { metal: true }],
        ["decorada", "Caixa Decorada de {n}", 1.05, "Ilustrações de navios e palmeiras consideradas exóticas demais."],
        ["vidro", "Pote de Vidro com {n}", 1.2, "Tampa de rosca com vedação de borracha vermelha."],
        ["valeria", "Fardo de {n} de Valéria", 1.65, "Doze embalagens unidas com fita plástica azul."]
      ]
    },
    {
      prefix: "xali_dc",
      category: "alimentos",
      sub: "doce",
      icon: "🍫",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["chocolate_avela", "Chocolate ao Leite com Avelã", 2.6, "Tabletes grossos capazes de derreter a rigidez de qualquer burocrata.", { g: "ms", icon: "🍫" }],
        ["caramelo_manteiga", "Caramelos de Manteiga", 2.4, "Embrulhados em celofane barulhento que denuncia o pacote.", { g: "mp", icon: "🍬" }],
        ["geleia_framboesa", "Geleia de Framboesa Silvestre", 3.5, "Cor rubi brilhante e açúcar demais para a cartilha nutricional estatal.", { g: "fs", icon: "🍯" }],
        ["mel_favo", "Mel Silvestre em Favo", 4.1, "Cera dourada mergulhada em mel espesso de apiário não registrado.", { g: "ms", icon: "🍯" }],
        ["biscoito_baltia", "Biscoitos Amanteigados de Báltia", 2.9, "Massa delicada que vira farelo se o fiscal sacudir a caixa.", { g: "mp", icon: "🍪" }]
      ],
      variants: [
        ["presente", "Caixa de Presente com {n}", 1.1, "Laço de cetim amassado sob malas pesadas."],
        ["estampada", "Lata Estampada de {n}", 1.25, "Lata colecionável frequentemente reaproveitada para guardar dinheiro.", { metal: true }],
        ["pote", "Pote Lacrado de {n}", 1.2, "Vidro espesso com rótulo escrito em caligrafia elegante."],
        ["importado", "Engradado Importado de {n}", 2.2, "Carga claramente comercial disfarçada de 'lembrancinha familiar'."],
        ["familiar", "Pacote Familiar de {n}", 1.35, "Embalagem econômica de supermercado estrangeiro."],
        ["diplomatico", "Estojo Selecionado de {n}", 0.95, "Papel de seda dourado envolvendo cada unidade."]
      ]
    },
    {
      prefix: "xali_es",
      category: "alimentos",
      sub: "especiaria",
      icon: "🌶️",
      smell: "comida",
      metal: false,
      organic: true,
      bases: [
        ["acafrao_fios", "Açafrão em Fios", 0.6, "Mais caro por grama do que prata; usado como reserva de valor.", { g: "ms", icon: "🌼" }],
        ["pimenta_reino", "Pimenta-do-Reino em Grãos", 2.4, "Faz espirrar tanto o inspetor quanto o cão farejador.", { g: "fs", icon: "🌶️" }],
        ["noz_moscada", "Noz-Moscada Inteira", 1.8, "Sementes aromáticas duras que chacoalham como munição solta.", { g: "fs", icon: "🌰" }],
        ["canela_casca", "Canela em Casca", 1.6, "Rolos secos de aroma doce incompatível com o cheiro de diesel do posto.", { g: "fs", icon: "🪵" }],
        ["paprica_moravia", "Páprica Defumada de Morávia", 2.8, "Pó vermelho vivo que mancha a mesa inteira ao menor sopro.", { g: "fs", icon: "🌶️" }]
      ],
      variants: [
        ["frasco", "Frasco de Vidro com {n}", 0.9, "Rolha de cortiça selada com cera para segurar o aroma."],
        ["tecido", "Saco de Tecido com {n}", 1.25, "Pano cru tingido pelo óleo natural da especiaria."],
        ["lata", "Lata de Tempero com {n}", 1.05, "Recipiente metálico com tampa dosadora enferrujada.", { metal: true }],
        ["granel", "Pacote a Granel de {n}", 1.6, "Peso considerável sem nota de importação comercial."],
        ["caixa", "Caixa de Especiarias: {n}", 1.4, "Divisórias internas de madeira perfumada."],
        ["comercial", "Lote Comercial de {n}", 2.3, "Quantidade suficiente para abastecer vinte restaurantes clandestinos."]
      ]
    },

    // =========================================================================
    // 5. ELETRÔNICOS & COMUNICAÇÃO (186 itens)
    // =========================================================================
    {
      prefix: "xele_rd",
      category: "eletronicos",
      sub: "radio",
      icon: "📻",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["ondas_curtas", "Rádio de Ondas Curtas", 3.4, "Capta emissoras estrangeiras proibidas em toda a faixa noturna.", { g: "ms", icon: "📻" }],
        ["transceptor_vhf", "Transceptor VHF Portátil", 2.8, "Permite comunicação bilateral além do alcance dos postos de escuta.", { g: "ms", icon: "📻" }],
        ["escuta_tel", "Grampo Telefônico Miniatura", 0.5, "Dispositivo de espionagem pronto para linha governamental; prisão certa.", { g: "ms", icon: "🎙️", alwaysIllegal: true }],
        ["bloqueador_rf", "Bloqueador de Frequência Estatal", 4.6, "Interrompe rádios das patrulhas de fronteira; contrabando gravíssimo.", { g: "ms", icon: "📡", alwaysIllegal: true }],
        ["antena_telesc", "Antena Telescópica de Longo Alcance", 1.9, "Se estende por três metros quando puxada — suspeita imediata.", { g: "fs", icon: "📡" }],
        ["walkie_par", "Par de Walkie-Talkies Civis", 1.6, "Alcance curto, mas ótimo para coordenar travessias noturnas.", { g: "ms", icon: "📻" }],
        ["microfone_lap", "Microfone Direcional de Longo Alcance", 1.4, "Capta conversas através de vidros fechados a cinquenta metros.", { g: "ms", icon: "🎙️" }],
        ["decod_morse", "Decodificador de Código Morse", 2.3, "Converte bipes de rádio em texto impresso automaticamente.", { g: "ms", icon: "📟" }],
        ["radio_relogio", "Rádio-Relógio Digital Estrangeiro", 1.5, "Dígitos vermelhos brilhantes considerados luxo eletrônico decadente.", { g: "ms", icon: "⏰" }],
        ["scanner_pol", "Scanner de Frequência Policial", 2.2, "Monitora canais cifrados da guarda de fronteira; confisco e detenção.", { g: "ms", icon: "📡", alwaysIllegal: true }],
        ["tocafitas_port", "Toca-Fitas Portátil com Fones", 0.9, "Permite ouvir músicas proibidas caminhando pelas ruas da capital.", { g: "ms", icon: "🎧" }]
      ],
      variants: [
        ["original", "{n} na Caixa Original", 1.2, "Manual em três idiomas estrangeiros e isopor intacto."],
        ["semserie", "{n} Sem Número de Série", 1.0, "A plaqueta metálica traseira foi raspada com lima grossa."],
        ["valeria", "{n} de Fabricação de Valéria", 1.1, "Etiqueta de voltagem incompatível com a rede oficial kravoviana."],
        ["desmontado", "{n} {a} em Espuma", 0.95, "Peças separadas para parecer sucata inofensiva no raio-X.", { adj: ["Desmontado", "Desmontada", "Desmontados", "Desmontadas"] }],
        ["bateria", "{n} com Bateria Extra", 1.3, "Células alcalinas importadas presas com fita isolante preta."],
        ["usado", "{n} {a} com Arranhões", 1.05, "Sinais claros de uso em campo e poeira nos conectores.", { adj: ["Usado", "Usada", "Usados", "Usadas"] }]
      ]
    },
    {
      prefix: "xele_cm",
      category: "eletronicos",
      sub: "camera",
      icon: "📷",
      smell: "nenhum",
      metal: true,
      organic: false,
      bases: [
        ["camera_reflex", "Câmera Reflex 35mm", 1.4, "Lente nítida capaz de registrar instalações militares à distância.", { g: "fs", icon: "📷" }],
        ["camera_espia", "Microcâmera Espiã de Isqueiro", 0.4, "Tira fotos secretas de documentos em segundos; espionagem ativa.", { g: "fs", icon: "📸", alwaysIllegal: true }],
        ["filmadora_s8", "Filmadora Super-8 Portátil", 2.6, "Motor mecânico barulhento para documentários não-autorizados.", { g: "fs", icon: "📹" }],
        ["teleobjetiva", "Lente Teleobjetiva 300mm", 1.9, "Tubo óptico pesado que parece um lança-foguetes no banco traseiro.", { g: "fs", icon: "🔭" }],
        ["flash_comp", "Flash Eletrônico Compacto", 0.7, "Zumbido agudo ao carregar o capacitor; ideal para fotos noturnas.", { g: "ms", icon: "⚡" }],
        ["projetor_sl", "Projetor Portátil de Slides", 4.4, "Usado em reuniões secretas para exibir fotografias proibidas.", { g: "ms", icon: "📽️" }],
        ["filme_35", "Rolos de Filme 35mm Alta Sensibilidade", 0.6, "Filme fotográfico noturno cobiçado por repórteres clandestinos.", { g: "mp", icon: "🎞️", metal: false }],
        ["visor_noturno", "Binóculo Óptico de Longo Alcance", 1.8, "Lentes tratadas para observação de torres de vigia na neblina.", { g: "ms", icon: "🔭" }],
        ["ampliador_ft", "Cabeçote de Ampliador Fotográfico", 3.6, "Peça central para montar um laboratório secreto no banheiro.", { g: "ms", icon: "📷" }],
        ["camera_inst", "Câmera Instantânea Ocidental", 1.2, "Revela fotos na hora sem passar por nenhum laboratório estatal.", { g: "fs", icon: "📸" }]
      ],
      variants: [
        ["couro", "Estojo de Couro com {n}", 1.25, "Alça gasta e compartimento oculto no fundo do estojo."],
        ["acolchoada", "Caixa Acolchoada com {n}", 1.4, "Espuma recortada sob medida indicando equipamento profissional."],
        ["baltia", "{n} com Lacre de Báltia", 1.1, "Etiqueta alfandegária estrangeira que não vale nada por aqui."],
        ["imprensa", "{n} de Imprensa Estrangeira", 1.15, "Adesivo meio arrancado de uma agência de notícias ocidental."],
        ["cobertor", "{n} {a} em Cobertor", 1.05, "Tentativa amadora de abafar ruídos e esconder o formato.", { adj: ["Enrolado", "Enrolada", "Enrolados", "Enroladas"] }],
        ["acessorios", "{n} com Filtros e Cabos", 1.35, "Conjunto completo pronto para operação imediata."]
      ]
    },
    {
      prefix: "xele_pc",
      category: "eletronicos",
      sub: "peca_eletronica",
      icon: "🔌",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["valvula_vacuo", "Válvulas Eletrônicas a Vácuo", 1.2, "Vidro frágil essencial para consertar transmissores antigos.", { g: "fp", icon: "💡" }],
        ["microchip_8b", "Microprocessadores de 8 Bits", 0.5, "Tecnologia ocidental sob embargo militar rígido.", { g: "mp", icon: "💾" }],
        ["transistor_si", "Cartela de Transistores de Silício", 0.4, "Centenas de componentes minúsculos presos em fita numerada.", { g: "fs", icon: "🔌" }],
        ["placa_virgem", "Placas de Circuito Impresso Virgens", 1.6, "Fibra cobreada pronta para corrosão ácida em oficina secreta.", { g: "fp", icon: "🖥️" }],
        ["oscilador_qz", "Cristais Osciladores de Quartzo", 0.4, "Permitem sintonizar frequências exatas fora da banda civil.", { g: "mp", icon: "💎" }],
        ["fita_dados", "Carretel de Fita Magnética de Dados", 1.8, "Armazena registros computacionais impossíveis de ler na guarita.", { g: "ms", icon: "📼", metal: false }],
        ["calc_cientif", "Calculadora Científica Programável", 0.7, "Faz contas balísticas e financeiras que assustam os fiscais.", { g: "fs", icon: "🧮" }],
        ["multimetro", "Multímetro Analógico de Precisão", 1.3, "Ponteiros delicados e cabos vermelho e preto para testes elétricos.", { g: "ms", icon: "📟" }],
        ["fonte_banc", "Fonte Estabilizada de Bancada", 5.2, "Transformador pesado de cobre escondido sob ferramentas comuns.", { g: "fs", icon: "🔋" }],
        ["disquete_525", "Disquetes 5,25 Polegadas", 0.8, "Discos magnéticos flexíveis com etiquetas em inglês.", { g: "mp", icon: "💾", metal: false }]
      ],
      variants: [
        ["antiestatico", "Lote Anti-Estático de {n}", 1.1, "Sacos prateados selados a quente de fabricante estrangeiro."],
        ["papelao", "Caixa de Papelão com {n}", 1.35, "Embalagem anônima recheada de flocos de isopor."],
        ["tecnico", "Pacote Técnico de {n}", 1.0, "Acompanha esquemas elétricos rabiscados em papel milimetrado.", { smell: "papel" }],
        ["reposicao", "Kit de Reposição: {n}", 1.15, "Declarado como 'peças para televisor quebrado da família'."],
        ["industrial", "Estoque Industrial de {n}", 2.1, "Volume alto demais para uso doméstico legítimo."],
        ["semnota", "Encomenda sem Nota de {n}", 1.25, "Remetente ilegível e carimbo postal borrado."]
      ]
    },

    // =========================================================================
    // 6. ARMAS, LÂMINAS & EXPLOSIVOS (186 itens)
    // =========================================================================
    {
      prefix: "xarm_fg",
      category: "armas",
      sub: "arma_fogo",
      icon: "🔫",
      smell: "polvora",
      metal: true,
      organic: false,
      bases: [
        ["pistola_9mm", "Pistola Semiautomática 9mm", 1.4, "Arma de fogo curta pronta para combate; contrabando armado absoluto.", { g: "fs", icon: "🔫", alwaysIllegal: true }],
        ["revolver_38", "Revólver Calibre .38 Raspado", 1.3, "Numeração apagada a esmeril; destino provável é crime ou sabotagem.", { g: "ms", icon: "🔫", alwaysIllegal: true }],
        ["submetralha", "Submetralhadora Dobrável", 3.8, "Arma automática compacta desviada de arsenais de Zarkan.", { g: "fs", icon: "🔫", alwaysIllegal: true }],
        ["espingarda_ser", "Espingarda de Cano Serrado", 2.9, "Modificada para ocultamento sob casacos pesados; ilegalidade absoluta.", { g: "fs", icon: "🔫", alwaysIllegal: true }],
        ["carabina_ar", "Carabina de Pressão 4,5mm", 3.2, "Arma esportiva de mola; legal salvo sob decreto de desarmamento.", { g: "fs", icon: "🔫", smell: "metal" }],
        ["pistola_sinal", "Pistola Sinalizadora Náutica", 1.1, "Dispara foguetes luminosos de socorro, mas impõe respeito se apontada.", { g: "fs", icon: "🔫" }],
        ["espingarda_ant", "Espingarda de Caça Antiga Desmuniciada", 4.1, "Relíquia de família com coronha entalhada e cano bloqueado.", { g: "fs", icon: "🔫", smell: "metal" }],
        ["besta_caca", "Besta Mecânica de Caça", 3.5, "Arco de aço silencioso de alto poder de perfuração.", { g: "fs", icon: "🏹", smell: "metal" }],
        ["pistola_pressao", "Pistola de Pressão a Gás CO2", 1.2, "Imita o peso de uma arma real e causa pânico imediato na revista.", { g: "fs", icon: "🔫", smell: "metal" }]
      ],
      variants: [
        ["maleta", "{n} em Maleta Forrada", 1.45, "Espuma preta moldada exatamente ao contorno metálico."],
        ["oleado", "{n} {a} em Pano Oleado", 1.05, "Cheiro intenso de óleo lubrificante e graxa protetora.", { adj: ["Enrolado", "Enrolada", "Enrolados", "Enroladas"] }],
        ["coronha", "{n} com Coronha de Nogueira", 1.15, "Acabamento esmerado que denuncia origem fora das fábricas estatais."],
        ["zarkan", "{n} de Procedência de Zarkan", 1.1, "Marcas de punção montanhesa riscadas perto do gatilho."],
        ["ferramentas", "{n} em Caixa de Ferramentas", 1.6, "Misturada entre chaves inglesas para confundir a silhueta."],
        ["lubrificado", "{n} {a} para Transporte", 1.0, "Mecanismo limpo e pronto para montagem rápida.", { adj: ["Lubrificado", "Lubrificada", "Lubrificados", "Lubrificadas"] }]
      ]
    },
    {
      prefix: "xarm_lm",
      category: "armas",
      sub: "lamina",
      icon: "🗡️",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["adaga_stiletto", "Adaga Stiletto Retrátil", 0.6, "Lâmina de mola proibida em todo o território nacional.", { g: "fs", icon: "🗡️", alwaysIllegal: true }],
        ["faca_acougue", "Faca de Açougueiro Afiada", 0.9, "Lâmina larga de trinta centímetros com fio recém-passado na pedra.", { g: "fs", icon: "🔪" }],
        ["canivete_multi", "Canivete Multifunção de Aço", 0.4, "Compacto, útil no campo e suspeito em dias de alerta tático.", { g: "ms", icon: "🔪" }],
        ["machadinha", "Machadinha de Acampamento", 1.7, "Cabo de freixo e lâmina capaz de abrir portas ou lenha.", { g: "fs", icon: "🪓" }],
        ["facao_mato", "Facão de Cortar Mato", 1.3, "Aço carbono longo demais para ficar solto sob o banco do motorista.", { g: "ms", icon: "🔪" }],
        ["sabre_cerim", "Sabre Cerimonial Decorativo", 2.1, "Punho dourado de desfile antigo; ainda assim tem ponta metálica.", { g: "ms", icon: "⚔️" }],
        ["baioneta_col", "Baioneta de Coleção Sem Fio", 1.1, "Peça histórica de 1943 vendida em feiras de antiguidades.", { g: "fs", icon: "🗡️" }],
        ["foice_curva", "Foice Curva de Colheita", 1.5, "Símbolo louvado nos cartazes, mas perigosa dentro de um sedã.", { g: "fs", icon: "🪓" }],
        ["navalha_barb", "Navalha Dobrável de Barbeiro", 0.3, "Aço finíssimo guardado em estojo de baquelite.", { g: "fs", icon: "🪒" }]
      ],
      variants: [
        ["bainha", "Bainha de Couro com {n}", 1.15, "Costura reforçada e passador para cinto tático."],
        ["madeira", "Caixa de Madeira com {n}", 1.45, "Forrada de feltro verde-oliva com fecho de latão."],
        ["comercial", "Lote Comercial de {n}", 2.8, "Meia dúzia de peças idênticas envoltas em papel oleado."],
        ["temperado", "{n} de Aço Temperado", 1.05, "Brilho azulado no metal indicando forja de alta qualidade."],
        ["jornal", "{n} {a} em Jornal Velho", 0.95, "Improviso suspeito de quem não queria carregar bainha.", { adj: ["Embrulhado", "Embrulhada", "Embrulhados", "Embrulhadas"] }],
        ["ostmark", "{n} de Cutelaria de Ostmark", 1.1, "Selo de cuteleiro estrangeiro gravado próximo ao cabo."]
      ]
    },
    {
      prefix: "xarm_ex",
      category: "armas",
      sub: "explosivo",
      icon: "💣",
      smell: "polvora",
      metal: false,
      organic: false,
      bases: [
        ["dinamite_ind", "Banana de Dinamite Industrial", 2.2, "Nitroglicerina transpirando no papel encerado; evacue ou prenda já!", { g: "fs", icon: "🧨", alwaysIllegal: true }],
        ["granada_frag", "Granada de Fragmentação", 1.4, "Pino de segurança frouxo e corpo serrilhado de ferro fundido.", { g: "fs", icon: "💣", alwaysIllegal: true, metal: true }],
        ["explosivo_c4", "Bloco de Explosivo Plástico", 2.6, "Massa cinzenta maleável de uso militar; ameaça direta ao posto.", { g: "ms", icon: "💣", alwaysIllegal: true, smell: "quimico" }],
        ["detonador_el", "Espoletas de Detonação Elétrica", 0.8, "Fios coloridos prontos para acionar cargas de sabotagem.", { g: "fp", icon: "⚡", alwaysIllegal: true, metal: true }],
        ["sinal_fumaca", "Sinalizador de Fumaça Laranja", 1.1, "Tubo civil de resgate capaz de cegar toda a barreira em segundos.", { g: "ms", icon: "🧨", metal: true }],
        ["fogos_festa", "Pacote de Fogos de Artifício", 2.4, "Rojões coloridos que parecem tiros se estourarem na madrugada.", { g: "ms", icon: "🎆" }],
        ["espoleta_festa", "Cartela de Estalinhos e Biribas", 0.7, "Pólvora mínima para festas infantis, mas ainda dispara o faro canino.", { g: "fs", icon: "🧨" }]
      ],
      variants: [
        ["caixa", "Caixa de Madeira com {n}", 1.5, "Serragem seca amortecendo cada unidade contra impactos."],
        ["tubo", "Tubo Impermeável com {n}", 1.2, "Tampa rosqueada vedada com borracha contra umidade."],
        ["serragem", "Embalagem Reforçada de {n}", 1.35, "Etiqueta arrancada deixando só o aviso de material inflamável."],
        ["mochila", "Mochila Forrada com {n}", 1.4, "Compartimento acolchoado suspeitamente rígido no fundo."],
        ["semguia", "Lote sem Guia de {n}", 1.85, "Quantidade acima do permitido sem escolta militar."],
        ["malote", "Malote Blindado com {n}", 1.7, "Caixa metálica pesada fechada com cadeado duplo.", { metal: true }]
      ]
    },
    {
      prefix: "xarm_mn",
      category: "armas",
      sub: "municao",
      icon: "💥",
      smell: "polvora",
      metal: true,
      organic: false,
      bases: [
        ["cartucho_762", "Cartuchos 7,62mm Militares", 3.4, "Munição de fuzil de guerra desviada; contrabando bélico imediato.", { g: "mp", icon: "💥", alwaysIllegal: true }],
        ["pente_9mm", "Pentes Carregados de 9mm", 2.1, "Prontos para encaixar em pistola; ilegalidade absoluta.", { g: "mp", icon: "💥", alwaysIllegal: true }],
        ["chumbinho_45", "Chumbinhos 4,5mm de Pressão", 0.9, "Pequenos projéteis de chumbo para tiro ao alvo recreativo.", { g: "mp", icon: "🔘", smell: "metal" }],
        ["festim_teatro", "Cartuchos de Festim para Teatro", 1.2, "Fazem estrondo convincente sem projétil, mas assustam qualquer guarda.", { g: "mp", icon: "💥" }],
        ["esfera_aco", "Esferas de Aço para Estilingue", 1.6, "Bolinhas polidas que estilhaçam vidros de guaritas com facilidade.", { g: "fp", icon: "⚪", smell: "metal" }],
        ["capsula_co2", "Ampolas de Gás CO2 Comprimido", 1.4, "Cilindros prateados para armas de pressão ou sifões de cozinha.", { g: "fp", icon: "🧯", smell: "metal" }]
      ],
      variants: [
        ["metalica", "Caixa Metálica de {n}", 1.45, "Pintura verde-oliva lascada e alça dobrável na tampa."],
        ["lacrado", "Pacote Lacrado de {n}", 1.1, "Papel parafinado intacto de fábrica estrangeira."],
        ["lona", "Saco de Lona com {n}", 1.25, "Peso desproporcional ao volume e ruído metálico inconfundível."],
        ["estojo", "Estojo de Transporte de {n}", 1.3, "Divisórias plásticas organizando cada unidade em fileiras."],
        ["korinth", "Lote de {n} de Korinth", 1.55, "Inscrições técnicas em alfabeto estrangeiro."],
        ["reserva", "Reserva Embalada de {n}", 1.2, "Escondida junto ao macaco hidráulico no fundo do porta-malas."]
      ]
    },

    // =========================================================================
    // 7. REMÉDIOS, QUÍMICOS & SUBSTÂNCIAS (186 itens)
    // =========================================================================
    {
      prefix: "xqim_rm",
      category: "quimicos",
      sub: "remedio",
      icon: "💊",
      smell: "quimico",
      metal: false,
      organic: false,
      bases: [
        ["penicilina", "Ampolas de Penicilina", 1.2, "Antibiótico escasso nos hospitais públicos da província.", { g: "fp", icon: "💉" }],
        ["insulina", "Frascos de Insulina Refrigerada", 1.1, "Exige gelo constante; o atraso na fila coloca vidas em risco.", { g: "mp", icon: "💉" }],
        ["analgesico", "Cartelas de Analgésico Forte", 0.8, "Alivia dores crônicas e também a enxaqueca de turnos de 14 horas.", { g: "fp", icon: "💊" }],
        ["xarope_tosse", "Vidros de Xarope Expectorante", 2.2, "Cheiro forte de mentol e açúcar queimado.", { g: "mp", icon: "🧴" }],
        ["pomada_anti", "Bisnagas de Pomada Antisséptica", 0.9, "Tubo metálico dobrado usado para ferimentos de inverno.", { g: "fp", icon: "🧴", metal: true }],
        ["soro_fisio", "Bolsas de Soro Fisiológico", 4.5, "Líquido transparente que precisa ser conferido contra álcool disfarçado.", { g: "fp", icon: "💧", smell: "nenhum" }],
        ["vitamina_c", "Potes de Complexo Vitamínico", 1.4, "Suplemento raro num país onde frutas cítricas são suspeitas.", { g: "mp", icon: "💊" }],
        ["iodo_past", "Comprimidos de Iodo Profilático", 0.7, "Guardados em frasco âmbar por moradores próximos à usina estatal.", { g: "mp", icon: "💊" }],
        ["sulfamida", "Sachês de Sulfamida em Pó", 0.9, "Pó branco farmacêutico que sempre exige verificação rigorosa.", { g: "mp", icon: "🧪" }],
        ["colirio_est", "Frascos de Colírio Estéril", 0.6, "Pequenos conta-gotas lacrados de farmácia estrangeira.", { g: "mp", icon: "💧" }],
        ["atadura_gess", "Rolos de Atadura Gessada", 3.6, "Pó branco soltando pelas bordas do papel impermeável.", { g: "mp", icon: "🩹", smell: "nenhum" }],
        ["vacina_vet", "Frascos de Vacina Veterinária", 1.6, "Rótulo com silhueta de gado e data de validade apertada.", { g: "mp", icon: "💉" }],
        ["termometro", "Estojo de Termômetros de Mercúrio", 0.8, "Vidros finos com metal líquido tóxico caso se quebrem.", { g: "ms", icon: "🌡️", metal: true }],
        ["agua_boricada", "Garrafas de Água Boricada", 2.4, "Solução antisséptica básica de uso doméstico e hospitalar.", { g: "fp", icon: "🧴" }],
        ["tintura_arnica", "Frascos de Tintura de Arnica", 1.5, "Cheiro alcoólico forte de remédio natural para contusões.", { g: "mp", icon: "🧴", smell: "alcool" }],
        ["carvao_ativ", "Potes de Carvão Ativado Medicinal", 1.3, "Cápsulas pretas contra intoxicação alimentar nas estradas.", { g: "mp", icon: "💊", smell: "nenhum" }]
      ],
      variants: [
        ["farmaceutica", "Caixa Farmacêutica com {n}", 1.25, "Cruz vermelha desbotada impressa na lateral de papelão."],
        ["termica", "Maleta Térmica com {n}", 1.5, "Placas de gelo químico mantendo a temperatura estável."],
        ["valeria", "Lote de {n} de Valéria", 1.35, "Bulas inteiras em idioma estrangeiro sem tradução oficial."],
        ["hospitalar", "Pacote Hospitalar de {n}", 1.8, "Quantidade grande destinada a clínica rural sem guia estatal."],
        ["semreceita", "Encomenda sem Receita de {n}", 0.95, "O condutor jura que são para a avó doente na capital."],
        ["baltia", "Estoque de {n} de Báltia", 1.4, "Selos sanitários nórdicos impecáveis e lacres inviolados."]
      ]
    },
    {
      prefix: "xqim_pr",
      category: "quimicos",
      sub: "quimico_perigoso",
      icon: "🧪",
      smell: "quimico",
      metal: false,
      organic: false,
      bases: [
        ["cianeto_pot", "Frasco de Cianeto de Potássio", 0.9, "Veneno fulminante de uso em assassinatos políticos; prisão imediata.", { g: "ms", icon: "☠️", alwaysIllegal: true }],
        ["gas_lacrim", "Cilindro de Gás Lacrimogêneo Militar", 2.4, "Artefato químico desviado das tropas de choque; contrabando grave.", { g: "ms", icon: "☣️", alwaysIllegal: true, metal: true }],
        ["arsenico_br", "Pote de Arsênico Branco Puro", 1.1, "Substância letal sem justificativa civil; detenção obrigatória.", { g: "ms", icon: "☠️", alwaysIllegal: true }],
        ["acido_mur", "Galão de Ácido Muriático", 6.2, "Vapores corrosivos que ardem os olhos ao aproximar o rosto.", { g: "ms", icon: "🧪" }],
        ["amonia_ind", "Frasco de Amônia Industrial", 4.0, "Odor sufocante capaz de nocautear o olfato do cão por uma hora.", { g: "ms", icon: "🧪" }],
        ["acetona_solv", "Lata de Acetona Pura", 3.8, "Solvente altamente inflamável usado em oficinas ou laboratórios.", { g: "fs", icon: "🛢️", metal: true }],
        ["soda_caust", "Balde de Soda Cáustica em Escamas", 5.5, "Corrói pele e metal em contato com água da chuva.", { g: "ms", icon: "🪣" }],
        ["formol_lab", "Garrafa de Formol 10%", 3.2, "Cheiro inconfundível de necrotério e laboratório universitário.", { g: "fs", icon: "🧪" }],
        ["agua_oxig", "Bidão de Peróxido Concentrado", 5.8, "Alvejante industrial que exige cuidado extremo perto de calor.", { g: "ms", icon: "🧪" }],
        ["cloro_pisc", "Cloro Granulado Industrial", 6.5, "Pó branco de cheiro forte que irrita a garganta instantaneamente.", { g: "ms", icon: "☣️" }]
      ],
      variants: [
        ["lacrado", "Recipiente Lacrado: {n}", 1.1, "Vedação dupla de cera industrial para conter vapores."],
        ["madeira", "Caixa de Madeira com {n}", 1.4, "Acolchoado com vermiculita absorvente em caso de vazamento."],
        ["semrotulo", "{n} sem Rótulo de Risco", 1.0, "O símbolo de caveira foi raspado com canivete antes da viagem."],
        ["ostmark", "{n} de Laboratório de Ostmark", 1.2, "Frasco âmbar técnico com código químico em alemão antigo."],
        ["industrial", "Lote Industrial de {n}", 1.9, "Carga pesada sem certificado de transporte de produtos perigosos."],
        ["tambor", "Tambor Protegido com {n}", 1.65, "Revestimento externo de chapa metálica amassada.", { metal: true }]
      ]
    },
    {
      prefix: "xqim_dr",
      category: "quimicos",
      sub: "droga",
      icon: "💉",
      smell: "quimico",
      metal: false,
      organic: true,
      bases: [
        ["opio_bruto", "Pasta de Ópio Bruto de Zarkan", 1.6, "Resina escura e adocicada contrabandeada das montanhas; crime severo.", { g: "fs", icon: "🌿", alwaysIllegal: true, smell: "terra" }],
        ["morfina_desv", "Ampolas de Morfina Desviada", 1.1, "Lote furtado de hospital militar com numeração raspada.", { g: "fp", icon: "💉", alwaysIllegal: true, organic: false }],
        ["anfetamina_cl", "Pílulas de Anfetamina Clandestina", 0.9, "Estimulante sintético proibido vendido em boates subterrâneas.", { g: "fp", icon: "💊", alwaysIllegal: true, organic: false }],
        ["resina_haxixe", "Tabletes de Resina de Haxixe", 1.8, "Blocos prensados de aroma resinoso forte escondidos na lataria.", { g: "mp", icon: "🧱", alwaysIllegal: true, smell: "terra" }],
        ["tintura_laud", "Frascos de Láudano Concentrado", 1.4, "Narcótico líquido de alto risco traficado em vidros de xarope.", { g: "mp", icon: "🧪", alwaysIllegal: true, smell: "alcool" }]
      ],
      variants: [
        ["embalsamado", "Pacote Embalsamado de {n}", 1.15, "Envolto em camadas de plástico e graxa para enganar o cão farejador."],
        ["fundofalso", "Fundo Falso com {n}", 1.3, "Compartimento colado sob a forração do porta-malas."],
        ["latacafe", "Lata de Café Oca com {n}", 1.4, "Pó de café verdadeiro no topo tentando mascarar o odor interno.", { metal: true, smell: "comida" }],
        ["impermeavel", "Embrulho Impermeável de {n}", 1.05, "Fita isolante preta apertada em formato de tijolo compacto."],
        ["camuflado", "Estojo Camuflado de {n}", 1.2, "Disfarçado dentro de um kit comum de costura."],
        ["oculta", "Carga Oculta de {n}", 1.5, "Escondida no vão interno da porta lateral do veículo."]
      ]
    },

    // =========================================================================
    // 8. MOEDA, JOIAS & LUXO (186 itens)
    // =========================================================================
    {
      prefix: "xlux_md",
      category: "luxo",
      sub: "moeda",
      icon: "💵",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["dinar_falso", "Maço de Dinares Kravovianos Falsificados", 0.9, "Notas impressas fora da Casa da Moeda; sabotagem econômica grave.", { g: "ms", icon: "💵", alwaysIllegal: true }],
        ["ouro_tesouro", "Barra de Ouro Desviada do Tesouro Estatal", 4.5, "Brasão da República meio derretido a maçarico; crime contra o Estado.", { g: "fs", icon: "🪙", alwaysIllegal: true, metal: true, smell: "metal" }],
        ["marcos_val", "Maço de Marcos de Valéria", 0.6, "Divisa forte muito mais estável do que a moeda oficial kravoviana.", { g: "ms", icon: "💵" }],
        ["coroas_balt", "Rolos de Coroas de Báltia", 1.4, "Moedas metálicas pesadas enroladas em papel bancário.", { g: "mp", icon: "🪙", metal: true, smell: "metal" }],
        ["florins_kor", "Envelope de Florins de Korinth", 0.5, "Cédulas novas cheirando a tinta de banco estrangeiro.", { g: "ms", icon: "💶" }],
        ["moedas_prata", "Saco de Moedas Antigas de Prata", 2.8, "Prata cunhada antes da revolução; tinido inconfundível.", { g: "ms", icon: "🪙", metal: true, smell: "metal" }],
        ["titulo_port", "Títulos Bancários ao Portador", 0.4, "Papéis negociáveis em bancos livres sem nome de titular.", { g: "mp", icon: "📜" }],
        ["cheque_viag", "Talão de Cheques de Viagem", 0.3, "Emitidos em capital ocidental com marca d'água refinada.", { g: "ms", icon: "💳" }],
        ["lingote_prata", "Lingote de Prata Comercial", 3.2, "Barra polida de pureza 999 sem guia de exportação.", { g: "ms", icon: "🪙", metal: true, smell: "metal" }],
        ["selos_raros", "Álbum de Selos Postais Raros", 1.1, "Pequenos quadrados de papel que valem um apartamento inteiro.", { g: "ms", icon: "📮" }]
      ],
      variants: [
        ["envelope", "Envelope Pardo com {n}", 0.95, "Lacrado com cola reforçada e escondido dentro de uma revista."],
        ["veludo", "Estojo de Veludo com {n}", 1.15, "Forro bordô macio indicando cuidado de colecionador."],
        ["cofre", "Cofre Portátil com {n}", 2.2, "Caixa de aço com fechadura de segredo numérico.", { metal: true }],
        ["executiva", "Pasta Executiva com {n}", 1.6, "Couro preto impecável de alguém acostumado a atravessar sem fila."],
        ["lacrado", "Pacote Lacrado com {n}", 1.1, "Envolto em papel carbono para tentar bloquear o raio-X."],
        ["bolsa", "Bolsa de Couro com {n}", 1.3, "Guardada debaixo do banco do passageiro com fecho preso."]
      ]
    },
    {
      prefix: "xlux_jo",
      category: "luxo",
      sub: "joia",
      icon: "💎",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["relogio_bolso", "Relógio de Bolso em Ouro", 0.4, "Tique-taque suíço preciso e tampa gravada com brasão antigo.", { g: "ms", icon: "⌚" }],
        ["colar_perolas", "Colar de Pérolas Cultivadas", 0.3, "Brilho suave que destoa do uniforme áspero dos fiscais.", { g: "ms", icon: "📿", metal: false, smell: "nenhum" }],
        ["anel_safira", "Anel de Safira Azul", 0.2, "Pedra lapidada que reflete a luz amarela da guarita.", { g: "ms", icon: "💍" }],
        ["broche_esmer", "Broche de Esmeralda Antigo", 0.3, "Joia aristocrática de antes do regime que nunca foi entregue ao fisco.", { g: "ms", icon: "💎" }],
        ["pulseira_ouro", "Pulseira de Ouro 18k", 0.3, "Elos maciços pesados demais para ser simples bijuteria.", { g: "fs", icon: "💍" }],
        ["abotoadura_pl", "Par de Abotoaduras de Platina", 0.2, "Detalhe discreto que denuncia trajes de gala clandestinos.", { g: "ms", icon: "💎" }],
        ["camafeu_ant", "Camafeu Entalhado em Madrepérola", 0.3, "Perfil clássico esculpido à mão com moldura dourada.", { g: "ms", icon: "🏺" }],
        ["tiara_crist", "Tiara de Cristal Lapidado", 0.6, "Brilha como lustre de palácio dentro da mala cinzenta.", { g: "fs", icon: "👑" }],
        ["brinco_rubi", "Par de Brincos de Rubi", 0.2, "Duas pedras vermelho-sangue envoltas em algodão limpo.", { g: "ms", icon: "💎" }],
        ["cigarreira_pr", "Cigarreira de Prata Gravada", 0.5, "Iniciais entrelaçadas na tampa e mola interna intacta.", { g: "fs", icon: "🚬" }],
        ["relogio_suico", "Relógio de Pulso Mecânico Importado", 0.3, "Mostrador luminoso e pulseira de aço escovado de alta precisão.", { g: "ms", icon: "⌚" }]
      ],
      variants: [
        ["caixinha", "Caixinha de Veludo com {n}", 1.3, "Dobradiça delicada e nome de joalheria estrangeira no forro."],
        ["joalheria", "Estojo de Joalheria: {n}", 1.5, "Certificado de autenticidade dobrado sob a almofadinha."],
        ["semdecl", "{n} sem Declaração de Valor", 1.0, "O viajante alega ser 'bijuteria barata de feira'."],
        ["lenco", "{n} {a} em Lenço de Seda", 0.9, "Escondido no bolso interno de um casaco de inverno.", { adj: ["Embrulhado", "Embrulhada", "Embrulhados", "Embrulhadas"] }],
        ["heranca", "{n} de Herança de Morávia", 1.1, "Peça antiga com sinais sutis de uso familiar."],
        ["lote", "Lote de Joalheria: {n}", 2.4, "Várias unidades idênticas destinadas ao comércio clandestino."]
      ]
    },
    {
      prefix: "xlux_pf",
      category: "luxo",
      sub: "perfume",
      icon: "🧴",
      smell: "alcool",
      metal: false,
      organic: false,
      bases: [
        ["perf_jasmim", "Perfume de Jasmim Importado", 0.6, "Aroma floral opulento que domina a cabine por vinte minutos.", { g: "ms", icon: "🧴" }],
        ["col_lavanda", "Água de Colônia de Lavanda", 0.9, "Frasco elegante de vidro jateado vindo de Korinth.", { g: "fs", icon: "🧴" }],
        ["oleo_rosas", "Óleo Essencial de Rosas", 0.4, "Concentrado caríssimo usado na perfumaria fina do exterior.", { g: "ms", icon: "🌹", smell: "quimico" }],
        ["creme_facial", "Creme Facial de Luxo", 0.7, "Pote de porcelana com promessas burguesas de juventude eterna.", { g: "ms", icon: "🧴", smell: "quimico" }],
        ["batom_imp", "Estojo de Batons Importados", 0.5, "Tons vibrantes reprovados pela cartilha de sobriedade do Partido.", { g: "ms", icon: "💄", smell: "quimico" }],
        ["po_compacto", "Pó Compacto com Espelho", 0.4, "Estojo dourado que costuma esconder bilhetes sob o espelho.", { g: "ms", icon: "🪞", metal: true, smell: "nenhum" }],
        ["sab_glicer", "Sabonetes Perfumados de Korinth", 1.4, "Cheiram a verão mediterrâneo em pleno inverno cinzento.", { g: "mp", icon: "🧼", smell: "quimico" }],
        ["locao_barba", "Loção Pós-Barba Ocidental", 0.8, "Frasco pesado de vidro verde com teor alcoólico elevado.", { g: "fs", icon: "🧴" }],
        ["sais_banho", "Sais de Banho Aromáticos", 1.5, "Cristais coloridos que sempre levantam suspeita no teste químico.", { g: "mp", icon: "🧂", smell: "quimico" }],
        ["esmalte_cor", "Esmaltes Coloridos Importados", 1.1, "Cheiro intenso de solvente e cores berrantes.", { g: "mp", icon: "💅", smell: "quimico" }]
      ],
      variants: [
        ["presente", "Caixa Presenteável de {n}", 1.2, "Papel celofane lacrado e laço dourado sem amassados."],
        ["lapidado", "Frasco Lapidado de {n}", 1.15, "Vidro espesso que brilha sob o holofote do posto."],
        ["comercial", "Lote Comercial de {n}", 2.6, "Duas dúzias de unidades prontas para revenda ilegal."],
        ["viagem", "Nécessaire de Viagem com {n}", 1.35, "Zíper plástico recheado de cosméticos estrangeiros."],
        ["dutyfree", "Sacola Duty-Free com {n}", 1.1, "Recibo de aeroporto estrangeiro ainda grampeado na alça."],
        ["valeria", "Encomenda de {n} de Valéria", 1.45, "Embrulhada em espuma protetora contra o frio da estrada."]
      ]
    },

    // =========================================================================
    // 9. FERRAMENTAS & PEÇAS (186 itens)
    // =========================================================================
    {
      prefix: "xfer_fr",
      category: "ferramentas",
      sub: "ferramenta",
      icon: "🔧",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["chave_grifo", "Chave de Grifo Pesada", 3.4, "Aço forjado capaz de soltar tubulações ou amassar latarias.", { g: "fs", icon: "🔧" }],
        ["serrote_aco", "Serrote de Aço Carbono", 1.8, "Dentes bem travados que cortam madeira de barreira em minutos.", { g: "ms", icon: "🪚" }],
        ["martelo_bola", "Martelo de Bola Industrial", 2.1, "Cabeça maciça usada por funileiros e mecânicos veteranos.", { g: "ms", icon: "🔨" }],
        ["alicate_pres", "Alicate de Pressão", 1.2, "Trava firme em parafusos espanados e arames grossos.", { g: "ms", icon: "🔧" }],
        ["plaina_man", "Plaina Manual de Carpinteiro", 2.6, "Base de ferro fundido e lâmina afiada de marcenaria.", { g: "fs", icon: "🛠️" }],
        ["paquimetro", "Paquímetro de Precisão", 0.7, "Instrumento de medição milimétrica raro fora das usinas estatais.", { g: "ms", icon: "📏" }],
        ["macarico_p", "Maçarico Portátil de Solda", 3.8, "Cilindro pressurizado e bico de latão capaz de cortar cadeados.", { g: "ms", icon: "🔥", smell: "quimico" }],
        ["furadeira_m", "Furadeira Manual de Manivela", 2.4, "Perfura madeira e metal sem fazer barulho elétrico.", { g: "fs", icon: "🛠️" }],
        ["jogo_limas", "Jogo de Limas de Aço", 1.5, "Clássico indispensável para limar grades ou números de série.", { g: "ms", icon: "🛠️" }],
        ["nivel_bolha", "Nível de Bolha em Alumínio", 1.1, "Régua metálica oca frequentemente examinada por suspeita de esconderijo.", { g: "ms", icon: "📏" }],
        ["torquimetro", "Torquímetro de Estalo", 2.3, "Ferramenta calibrada de oficina mecânica de alto padrão.", { g: "ms", icon: "🔧" }],
        ["chave_roda", "Chave de Roda em Cruz", 2.9, "Equipamento comum de estrada, mas pesadíssimo nas mãos erradas.", { g: "fs", icon: "🔧" }]
      ],
      variants: [
        ["metalica", "Caixa Metálica com {n}", 1.5, "Pintura vermelha descascada e alça barulhenta."],
        ["lona", "Lona Enrolada com {n}", 1.1, "Compartimentos costurados à mão e cheiro de oficina."],
        ["oficina", "Lote de Oficina: {n}", 2.2, "Várias peças novas para abastecer mecânica privada."],
        ["ostmark", "{n} de Aço de Ostmark", 1.05, "Acabamento muito superior às ferramentas das fábricas estatais."],
        ["graxa", "{n} {a} com Graxa", 1.0, "Sujo de óleo preto que mancha as luvas da inspeção.", { adj: ["Usado", "Usada", "Usados", "Usadas"] }],
        ["ferragem", "Estoque de Ferragem: {n}", 1.85, "Embalado em papel oleado com etiqueta de distribuidor."]
      ]
    },
    {
      prefix: "xfer_pc",
      category: "ferramentas",
      sub: "peca_carro",
      icon: "⚙️",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["carburador", "Carburador de Corpo Duplo", 3.8, "Peça rara que faz velhos sedãs kravovianos finalmente pegarem no frio.", { g: "ms", icon: "⚙️" }],
        ["alternador", "Alternador Automotivo 12V", 5.6, "Enrolamento de cobre cobiçado em todo o mercado paralelo.", { g: "ms", icon: "⚙️" }],
        ["velas_ign", "Jogo de Velas de Ignição", 1.2, "Porcelana branca intacta e eletrodos importados.", { g: "ms", icon: "🔌" }],
        ["bomba_comb", "Bomba de Combustível Mecânica", 2.1, "Cheiro residual de gasolina indicando retirada recente.", { g: "fs", icon: "⚙️", smell: "quimico" }],
        ["pistao_mot", "Conjunto de Pistões com Anéis", 4.9, "Alumínio usinado em caixa engraxada para retífica de motor.", { g: "ms", icon: "⚙️" }],
        ["disco_freio", "Par de Discos de Freio", 11.4, "Ferro fundido pesadíssimo que faz a balança gemer.", { g: "ms", icon: "🛞" }],
        ["correia_d", "Kit de Correias Dentadas", 1.4, "Borracha reforçada que dura o triplo das correias oficiais.", { g: "ms", icon: "⚙️", metal: false, smell: "quimico" }],
        ["radiador_c", "Radiador de Cobre Recondicionado", 8.2, "Colmeia metálica cheia de frestas onde cabem envelopes dobrados.", { g: "ms", icon: "⚙️" }],
        ["farol_hal", "Par de Faróis Halógenos", 2.6, "Vidro espesso com luz muito mais forte do que a regulamentar.", { g: "ms", icon: "💡" }],
        ["amortecedor", "Par de Amortecedores Hidráulicos", 6.8, "Tubos pressurizados que precisam ser pesados para evitar fundo oco.", { g: "ms", icon: "⚙️" }],
        ["rolamento", "Rolamentos de Roda de Aço", 3.2, "Esferas de aço lubrificadas de precisão industrial.", { g: "mp", icon: "⚙️" }],
        ["bico_injetor", "Jogo de Bicos Injetores Diesel", 1.9, "Componentes vitais para caminhões pesados de fronteira.", { g: "ms", icon: "⚙️" }]
      ],
      variants: [
        ["engraxada", "Caixa Engraxada de {n}", 1.2, "Papelão escurecido por óleo protetor contra ferrugem."],
        ["sobressalente", "Peça Sobressalente: {n}", 1.0, "O motorista alega que sempre viaja prevenido contra panes."],
        ["autopecas", "Lote de Autopeças: {n}", 2.1, "Quantidade incompatível com a manutenção de um único carro."],
        ["baltia", "{n} de Importação de Báltia", 1.15, "Código de fábrica ocidental gravado no metal."],
        ["parafinado", "{n} em Papel Parafinado", 1.05, "Embalagem impermeável de depósito militar desativado."],
        ["encomenda", "Encomenda de Oficina: {n}", 1.35, "Recibo rabiscado em papel de pão sem carimbo fiscal."]
      ]
    },
    {
      prefix: "xfer_ar",
      category: "ferramentas",
      sub: "ferramenta_arrombamento",
      icon: "🗝️",
      smell: "metal",
      metal: true,
      organic: false,
      bases: [
        ["kit_gazua", "Jogo Profissional de Gazuas", 0.6, "Hastes de aço flexível para abrir fechaduras estatais; prisão imediata.", { g: "ms", icon: "🗝️", alwaysIllegal: true }],
        ["corta_arame", "Tesourão Corta-Arame de Fronteira", 4.4, "Lâminas reforçadas feitas para romper cercas da zona de exclusão.", { g: "ms", icon: "✂️", alwaysIllegal: true }],
        ["pe_cabra", "Pé-de-Cabra de Obra", 3.2, "Barra de aço curvada comum em demolições, mas suspeita à noite.", { g: "ms", icon: "🔧" }],
        ["escada_corda", "Escada de Corda Dobrável", 3.9, "Degraus de madeira leve e ganchos metálicos de ancoragem.", { g: "fs", icon: "🪜", organic: true }]
      ],
      variants: [
        ["estojo", "Estojo de Lona com {n}", 1.15, "Costura reforçada e fivela preta sem brilho."],
        ["mochila", "Mochila Escura com {n}", 1.3, "Tecido impermeável gasto por uso em trilhas noturnas."],
        ["trancada", "Caixa Trancada com {n}", 1.5, "O viajante fingiu não encontrar a chave por três minutos."],
        ["enrolado", "Pacote Enrolado com {n}", 1.05, "Amarrado em pano escuro para não tilintar no trajeto."],
        ["oculto", "Ferramental Oculto: {n}", 1.1, "Escondido atrás do revestimento plástico do porta-malas."],
        ["campo", "Kit de Campo: {n}", 1.25, "Acompanha luvas grossas de couro sem digitais."]
      ]
    },
    {
      prefix: "xfer_fl",
      category: "ferramentas",
      sub: "falsificacao",
      icon: "🖋️",
      smell: "quimico",
      metal: false,
      organic: false,
      bases: [
        ["carimbo_falso", "Carimbo Falsificado da Alfândega", 0.5, "Réplica quase perfeita do selo de entrada do posto; crime gravíssimo.", { g: "ms", icon: "🖋️", alwaysIllegal: true, metal: true }],
        ["passap_virgem", "Cadernetas de Passaporte em Branco", 0.8, "Papel de segurança roubado da gráfica oficial; prisão imediata.", { g: "fp", icon: "🛂", alwaysIllegal: true, smell: "papel" }],
        ["placa_clonada", "Placas Diplomáticas Clonadas", 2.6, "Chapas estampadas com códigos falsos de embaixada.", { g: "fp", icon: "🚗", alwaysIllegal: true, metal: true, smell: "metal" }]
      ],
      variants: [
        ["maleta", "Maleta com Fundo Falso: {n}", 1.6, "Compartimento secreto aberto por pino oculto na dobradiça.", { metal: true }],
        ["envelope", "Envelope Lacrado com {n}", 1.0, "Sem endereço externo e com selo de cera anônimo."],
        ["ferramentas", "Caixa de Ferramentas com {n}", 1.8, "Misturado sob estopas sujas de óleo para despistar."],
        ["contrabando", "Pacote de Contrabando: {n}", 1.15, "Envolto em papel alumínio contra inspeções rápidas.", { metal: true }],
        ["tecnico", "Estojo Técnico com {n}", 1.35, "Inclui lupa de relojoeiro e pinças finas."],
        ["clandestina", "Encomenda Clandestina: {n}", 1.25, "O motorista empalideceu assim que o lacre foi cortado."]
      ]
    },

    // =========================================================================
    // 10. VESTUÁRIO, SÍMBOLOS & ARTE (186 itens)
    // =========================================================================
    {
      prefix: "xcul_rp",
      category: "cultura",
      sub: "roupa_estrangeira",
      icon: "🧥",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["calca_jeans", "Calça Jeans Azul Ocidental", 1.1, "Brim índigo rebitado que é símbolo máximo de rebeldia juvenil.", { g: "fs", icon: "👖" }],
        ["jaqueta_couro", "Jaqueta de Couro Importada", 2.4, "Zíperes prateados e corte rebelde desaprovado pelo Partido.", { g: "fs", icon: "🧥", metal: true }],
        ["tenis_corrida", "Par de Tênis de Corrida Coloridos", 1.3, "Solado de borracha leve e listras chamativas demais.", { g: "ms", icon: "👟" }],
        ["camiseta_rock", "Camiseta Estampada de Banda Rock", 0.4, "Logotipo estridente em inglês proibido nas universidades.", { g: "fs", icon: "👕" }],
        ["casaco_pele", "Casaco de Pele Importado", 3.6, "Luxo ostentoso capaz de atrair olhares hostis na rua.", { g: "ms", icon: "🧥", organic: true }],
        ["oculos_aviad", "Óculos de Sol Modelo Aviador", 0.3, "Lentes espelhadas consideradas arrogantes por fiscais de fronteira.", { g: "mp", icon: "🕶️", metal: true }],
        ["bota_couro", "Par de Botas de Couro Estrangeiras", 2.2, "Acabamento impecável com salto pregado de Korinth.", { g: "ms", icon: "👢", organic: true }],
        ["vestido_seda", "Vestido de Seda Estampado", 0.7, "Tecido fino e cores vivas ausentes das lojas estatais.", { g: "ms", icon: "👗" }],
        ["blusa_nylon", "Blusa de Nylon Brilhante", 0.5, "Brilho sintético moderno muito disputado no mercado negro.", { g: "fs", icon: "👚" }],
        ["bone_beiseb", "Boné de Beisebol com Logotipo", 0.3, "Aba curva com inscrição esportiva de país capitalista.", { g: "ms", icon: "🧢" }],
        ["gravata_seda", "Gravata de Seda Italiana", 0.2, "Estampa geométrica sofisticada para jantares secretos.", { g: "fs", icon: "👔" }]
      ],
      variants: [
        ["mala", "Mala de Roupas com {n}", 1.8, "Etiquetas estrangeiras cortadas às pressas com tesoura."],
        ["fardo", "Fardo Prensado de {n}", 3.2, "Volume comercial apertado com cintas de plástico."],
        ["etiqueta", "Pacote com Etiqueta de {n}", 1.2, "Ainda com preço marcado em divisas estrangeiras."],
        ["plastico", "Saco Plástico com {n}", 1.05, "Cheiro de loja nova impossível de achar em Kravóvia."],
        ["boutique", "Lote de Boutique: {n}", 2.4, "Tamanhos variados dobrados em papel de seda."],
        ["valeria", "Encomenda de {n} de Valéria", 1.5, "Declarada como 'roupas usadas de parente'."]
      ]
    },
    {
      prefix: "xcul_ar",
      category: "cultura",
      sub: "arte",
      icon: "🖼️",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["tela_oleo", "Pintura a Óleo Abstrata", 3.4, "Manchas coloridas que o Comissário de Cultura chama de 'decadência'.", { g: "fs", icon: "🖼️", smell: "quimico" }],
        ["escult_bronze", "Estatueta de Bronze Antiga", 6.2, "Patina esverdeada de século passado sem guia do Museu Supremo.", { g: "fs", icon: "🗿", metal: true, smell: "metal" }],
        ["violino_art", "Violino Artesanal em Estojo", 2.8, "Madeira envernizada de sonoridade rica — e caixa oca tentadora.", { g: "ms", icon: "🎻", organic: true }],
        ["acordeao", "Acordeão Cromado de Morávia", 7.5, "Fole intacto capaz de ocultar papéis dobrados entre as pregas.", { g: "ms", icon: "🪗", metal: true }],
        ["vaso_porcel", "Vaso de Porcelana Pintada à Mão", 3.1, "Frágil e caríssimo; qualquer batida do fiscal gera suores frios.", { g: "ms", icon: "🏺" }],
        ["gravura_cob", "Gravura Original em Cobre", 2.2, "Chapa gravada à ponta seca com tiragem numerada.", { g: "fs", icon: "🖼️", metal: true }],
        ["mascara_tea", "Máscara Teatral Entalhada", 1.4, "Expressão irônica que parece zombar do regulamento de fronteira.", { g: "fs", icon: "🎭", organic: true }],
        ["tapete_or", "Tapete Oriental Enrolado", 12.8, "Lã trançada pesada; clássico esconderijo para pessoas ou armas.", { g: "ms", icon: "🧶", organic: true }],
        ["flauta_prat", "Flauta Transversal Prateada", 0.9, "Tubo metálico desmontável em três seções brilhantes.", { g: "fs", icon: "🎺", metal: true }],
        ["litografia", "Litografia Assinada em Moldura", 2.6, "Artista dissidente cujo nome foi apagado dos catálogos estatais.", { g: "fs", icon: "🖼️", smell: "papel" }]
      ],
      variants: [
        ["acolchoada", "Caixa Acolchoada com {n}", 1.45, "Ripas de pinho e palha protegendo contra solavancos."],
        ["museu", "Embalagem de Galeria: {n}", 1.35, "Etiqueta de exposição estrangeira colada no verso."],
        ["semguia", "{n} sem Guia de Patrimônio", 1.05, "Falta o carimbo obrigatório do Departamento de Belas Artes."],
        ["feltro", "{n} {a} em Feltro Grosso", 1.15, "Amarrado com tiras de algodão cru para evitar riscos.", { adj: ["Embrulhado", "Embrulhada", "Embrulhados", "Embrulhadas"] }],
        ["privado", "Acervo Privado: {n}", 1.2, "O portador garante que 'sempre ficou na sala de jantar'."],
        ["leilao", "Peça de Leilão: {n}", 1.3, "Número de lote colado discretamente na base."]
      ]
    },
    {
      prefix: "xcul_rl",
      category: "cultura",
      sub: "religioso",
      icon: "🕯️",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["icone_mad", "Ícone Ortodoxo em Madeira Dourada", 1.8, "Folha de ouro gasta por gerações e olhar solene.", { g: "ms", icon: "🖼️", organic: true }],
        ["terco_oliv", "Terço de Contas de Oliveira", 0.3, "Contas polidas pelo uso silencioso em cultos domésticos.", { g: "ms", icon: "📿", organic: true }],
        ["biblia_bol", "Bíblia de Bolso Encadernada", 0.6, "Papel fino impresso em edição minúscula fora da censura.", { g: "fs", icon: "📖", smell: "papel" }],
        ["castical_lt", "Castiçal Ritual de Latão", 2.4, "Sete braços polidos cobertos por restos de cera antiga.", { g: "ms", icon: "🕯️", metal: true, smell: "metal" }],
        ["incensario", "Incensário Litúrgico de Bronze", 1.6, "Correntes tinindo e cheiro doce de mirra queimada.", { g: "ms", icon: "⚱️", metal: true }],
        ["medalha_st", "Medalhinhas Devocionais de Metal", 0.9, "Centenas de peças metálicas gravadas sem autorização civil.", { g: "fp", icon: "🏅", metal: true }],
        ["cruz_ent", "Crucifixo de Madeira Entalhada", 1.1, "Esculpido à mão nas aldeias serranas de Morávia.", { g: "ms", icon: "✝️", organic: true }]
      ],
      variants: [
        ["forrada", "Caixa Forrada com {n}", 1.3, "Tecido roxo desbotado envolvendo a peça com reverência."],
        ["discreto", "Pacote Discreto com {n}", 1.0, "Escondido no fundo da mala sob toalhas comuns."],
        ["linho", "Envoltório de Linho com {n}", 1.1, "Pano bordado à mão com iniciais antigas."],
        ["moravia", "Lote de {n} de Morávia", 1.75, "Quantidade sugerindo distribuição para uma paróquia inteira."],
        ["reliquia", "Relíquia Familiar: {n}", 1.05, "O viajante implora para que o objeto não seja riscado."],
        ["encomenda", "Encomenda Privada: {n}", 1.2, "Sem nota fiscal nem licença do Ministério da Cultura."]
      ]
    },
    {
      prefix: "xcul_rb",
      category: "cultura",
      sub: "simbolo_rebelde",
      icon: "✊",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["band_resist", "Bandeira da Frente Livre de Kravóvia", 1.2, "Emblema proibido da resistência; posse resulta em detenção imediata.", { g: "fs", icon: "🏴", alwaysIllegal: true }],
        ["brac_diss", "Braçadeiras da Milícia Estudantil", 0.8, "Tecido costurado à mão com insígnia clandestina de protesto.", { g: "fp", icon: "✊", alwaysIllegal: true }],
        ["estencil_p", "Estêncil Metálico de Pichação Rebelde", 1.5, "Chapa vazada com o lema 'ABAIXO O MURO' pronta para spray.", { g: "ms", icon: "🎨", alwaysIllegal: true, metal: true, smell: "quimico" }]
      ],
      variants: [
        ["oculto", "Fardo Oculto de {n}", 1.3, "Costurado dentro do forro de um colchão dobrado."],
        ["mochila", "Mochila Secreta com {n}", 1.2, "Fundo duplo preso por velcro grosso."],
        ["enrolado", "Pacote Enrolado de {n}", 1.0, "Preso sob o para-lama interno com arame."],
        ["semrem", "Caixa Sem Remetente com {n}", 1.4, "Endereçada apenas a um codinome no bairro operário."],
        ["subversivo", "Lote Subversivo: {n}", 1.7, "Material suficiente para um protesto inteiro na praça central."],
        ["clandestina", "Carga Clandestina: {n}", 1.5, "Apenas olhar para isso já dá trabalho no relatório da Polícia Secreta."]
      ]
    },

    // =========================================================================
    // 11. SEMENTES, PLANTAS & FUNGOS (186 itens)
    // =========================================================================
    {
      prefix: "xbot_sm",
      category: "botanica",
      sub: "semente",
      icon: "🌱",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["sem_girassol", "Sementes de Girassol Gigante", 4.5, "Grãos listrados de alto rendimento fora da genética estatal.", { g: "fp", icon: "🌻" }],
        ["sem_trigo", "Sementes de Trigo Híbrido", 8.2, "Variedade estrangeira resistente à geada que envergonha o trigo local.", { g: "fp", icon: "🌾" }],
        ["bulbo_tulipa", "Bulbos de Tulipa de Báltia", 3.4, "Flores ornamentais consideradas desperdício burguês de solo.", { g: "mp", icon: "🌷" }],
        ["sem_linho", "Sementes de Linho Industrial", 6.0, "Oleaginosas pesadas sem guia do Comissariado Têxtil.", { g: "fp", icon: "🌾" }],
        ["sem_papoula", "Sementes de Papoula-do-Ópio", 2.8, "Variedade narcótica proibida; cultivo gera pena severa.", { g: "fp", icon: "🌺", alwaysIllegal: true }],
        ["sem_cevada", "Sementes de Cevada Cervejeira", 7.4, "Destinadas a cervejarias caseiras sem licença fiscal.", { g: "fp", icon: "🌾" }],
        ["sem_alfafa", "Sementes de Alfafa Forrageira", 5.8, "Saco denso que esconde muito bem objetos pequenos no centro.", { g: "fp", icon: "🌱" }],
        ["bulbo_lirio", "Bulbos de Lírio Oriental", 2.9, "Embalados em turfa escura que suja toda a mesa de revista.", { g: "mp", icon: "💐" }],
        ["sem_mostarda", "Sementes de Mostarda Branca", 4.1, "Pequenas esferas amarelas que rolam para longe se o saco rasgar.", { g: "fp", icon: "🌱", smell: "comida" }]
      ],
      variants: [
        ["pardo", "Saco de Papel Pardo com {n}", 1.15, "Costura reforçada e poeira fina escapando pelos cantos."],
        ["lata", "Lata Selada com {n}", 1.25, "Proteção metálica contra ratos e umidade da estrada.", { metal: true }],
        ["envelopes", "Envelopes Agrários de {n}", 0.65, "Dezenas de saquinhos ilustrados em idioma estrangeiro.", { smell: "papel" }],
        ["seca", "Caixa Seca com {n}", 1.4, "Forrada de jornal antigo para segurar a umidade."],
        ["semcert", "Lote sem Certificado de {n}", 1.5, "Sem teste de germinação nem carimbo fitossanitário."],
        ["plantio", "Estoque de Plantio: {n}", 1.8, "Quantidade para semear hectares inteiros fora da cooperativa."]
      ]
    },
    {
      prefix: "xbot_pl",
      category: "botanica",
      sub: "planta",
      icon: "🪴",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["muda_macieira", "Muda Enxertada de Macieira", 4.2, "Raízes envoltas em barro úmido prontas para pomar privado.", { g: "fs", icon: "🌳" }],
        ["orquidea_rara", "Orquídea Rara em Vaso", 2.1, "Pétalas pintadas de valor absurdo entre colecionadores.", { g: "fs", icon: "🌺" }],
        ["bonsai_pinh", "Bonsai de Pinheiro Anão", 3.6, "Árvore em miniatura cultivada em bandeja cerâmica importada.", { g: "ms", icon: "🪴" }],
        ["erva_beladona", "Ramos Secos de Beladona", 1.4, "Planta venenosa de uso em poções e extratos suspeitos.", { g: "mp", icon: "🌿", smell: "quimico" }],
        ["muda_videira", "Mudas de Videira de Korinth", 4.8, "Cepa nobre para vinhos clandestinos nas colinas do sul.", { g: "fp", icon: "🍇" }],
        ["samambaia", "Vaso de Samambaia Ornamental", 3.8, "Folhagem densa onde facilmente se enfia um pacote pequeno.", { g: "ms", icon: "🌿" }],
        ["camomila_sec", "Maço Seco de Camomila", 1.6, "Aroma calmante que quase dá sono ao fiscal no fim do expediente.", { g: "ms", icon: "🌼", smell: "comida" }],
        ["cacto_exot", "Cacto Exótico em Vaso de Barro", 2.9, "Espinhos longos que desencorajam qualquer revista manual apressada.", { g: "ms", icon: "🌵" }],
        ["eucalipto", "Feixe de Folhas de Eucalipto", 2.4, "Cheiro balsâmico forte capaz de mascarar outros odores no carro.", { g: "ms", icon: "🌿", smell: "quimico" }]
      ],
      variants: [
        ["umido", "Caixote Úmido com {n}", 1.35, "Madeira encharcada deixando trilha molhada no pátio."],
        ["estopa", "Vaso em Estopa: {n}", 1.15, "Terra compacta pesada demais para o tamanho do recipiente."],
        ["viveiro", "Embalagem de Viveiro: {n}", 1.2, "Etiqueta plástica de produtor privado de Valéria."],
        ["botanico", "Lote Botânico: {n}", 1.7, "Seis unidades alinhadas em bandeja de transporte."],
        ["estufa", "Transporte de Estufa: {n}", 1.25, "Coberto por plástico transparente embaçado de vapor."],
        ["semguia", "{n} sem Guia Fitossanitária", 1.05, "Risco de trazer insetos invasores para as lavouras estatais."]
      ]
    },
    {
      prefix: "xbot_fg",
      category: "botanica",
      sub: "fungo",
      icon: "🍄",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["porcini_seco", "Cogumelos Porcini Secos", 1.8, "Aroma florestal profundo usado em molhos de restaurantes privados.", { g: "mp", icon: "🍄", smell: "comida" }],
        ["trufa_negra", "Trufas Negras Frescas", 0.9, "Iguaria subterrânea mais cara do que joias em Báltia.", { g: "fp", icon: "🍄", smell: "comida" }],
        ["shiitake", "Cogumelos Shiitake Desidratados", 1.5, "Chapéus escuros importados em pacotes sem tradução.", { g: "mp", icon: "🍄", smell: "comida" }],
        ["cantarelo", "Cantarelos Dourados da Floresta", 2.4, "Colhidos de madrugada nos bosques úmidos de Morávia.", { g: "mp", icon: "🍄" }],
        ["psilocibina", "Cogumelos Alucinógenos Secos", 0.7, "Fungo psicoativo proibido; contrabando entorpecente imediato.", { g: "mp", icon: "🍄", alwaysIllegal: true, smell: "quimico" }],
        ["levedura_art", "Cultura Viva de Levedura Artesanal", 1.2, "Pote borbulhando lentamente para fermentação clandestina.", { g: "fs", icon: "🧪", smell: "alcool" }]
      ],
      variants: [
        ["cesto", "Cesto Ventilado de {n}", 1.1, "Forrado com folhas de samambaia úmidas."],
        ["hermetico", "Pote Hermético de {n}", 1.25, "Vidro grosso segurando o odor característico."],
        ["refrigerada", "Caixa Refrigerada de {n}", 1.55, "Mantida fria com bolsas de gelo improvisadas."],
        ["linho", "Saco de Linho com {n}", 0.95, "Tecido respirável manchado de esporos escuros."],
        ["florestal", "Lote Florestal de {n}", 1.65, "Colheita farta sem licença de extração."],
        ["moravia", "Embalagem de {n} de Morávia", 1.2, "Etiqueta manuscrita com data de colheita de dois dias atrás."]
      ]
    },
    {
      prefix: "xbot_tb",
      category: "botanica",
      sub: "tabaco",
      icon: "🚬",
      smell: "terra",
      metal: false,
      organic: true,
      bases: [
        ["cig_mentol", "Cigarros Mentolados Ocidentais", 1.4, "Maços brilhantes que viram moeda de suborno em qualquer fila.", { g: "mp", icon: "🚬" }],
        ["charuto_rob", "Charutos Enrolados à Mão", 1.6, "Aroma intenso de tabaco curado reservado à nomenklatura.", { g: "mp", icon: "🚬" }],
        ["fumo_cachim", "Fumo Aromático para Cachimbo", 1.2, "Mistura adocicada de baunilha e mel fora do monopólio estatal.", { g: "ms", icon: "🍂", smell: "comida" }],
        ["tabaco_folh", "Folhas Secas de Tabaco Virgínia", 4.8, "Fardo marrom perfumado para enrolar milhares de cigarros.", { g: "fp", icon: "🍂" }],
        ["rape_perf", "Rapé Perfumado em Caixinha", 0.5, "Pó fino de tabaco que sempre confunde inspeções apressadas.", { g: "ms", icon: "🍂" }],
        ["cigarrilha", "Cigarrilhas de Cravo Importadas", 1.1, "Fumaça doce característica impossível de disfarçar.", { g: "fp", icon: "🚬", smell: "comida" }],
        ["papel_seda", "Papel de Seda para Fumo", 0.9, "Milhares de livretos finos para produção artesanal de cigarros.", { g: "ms", icon: "📄", smell: "papel", organic: false }]
      ],
      variants: [
        ["semselo", "Pacote sem Selo de {n}", 1.15, "Zero imposto pago à Receita da República Suprema."],
        ["cedro", "Caixa de Cedro com {n}", 1.4, "Madeira aromática com fecho pequeno de latão.", { metal: true }],
        ["prensado", "Fardo Prensado de {n}", 2.2, "Compactado ao extremo para caber sob o banco traseiro."],
        ["lata", "Lata de Metal com {n}", 1.3, "Vedada a vácuo para preservar a umidade das folhas.", { metal: true }],
        ["korinth", "Encomenda de {n} de Korinth", 1.45, "Embalagens estrangeiras com advertências em outro alfabeto."],
        ["cartucho", "Cartucho Comercial de {n}", 1.7, "Dez pacotes fechados em celofane transparente."]
      ]
    },

    // =========================================================================
    // 12. ITENS COMUNS & VIAGEM (186 itens)
    // =========================================================================
    {
      prefix: "xcot_cm",
      category: "cotidiano",
      sub: "comum",
      icon: "🧳",
      smell: "nenhum",
      metal: false,
      organic: false,
      bases: [
        ["garrafa_term", "Garrafa Térmica de Aço Inox", 1.6, "Fundo duplo legítimo para café — ou ilegítimo para rolos de filme.", { g: "fs", icon: "🫖", metal: true }],
        ["guarda_chuva", "Guarda-Chuva Preto de Cabo Curvo", 0.9, "Acessório comum na garoa kravoviana, desde que não tenha ponteira oca.", { g: "ms", icon: "☂️", metal: true }],
        ["bota_neve", "Par de Botas de Borracha para Neve", 2.4, "Solado grosso enlameado que range no piso da cabine.", { g: "ms", icon: "🥾", smell: "quimico" }],
        ["cobertor_la", "Cobertor Grosso de Lã Cinzenta", 3.8, "Aspero e quente, padrão de qualquer viagem de inverno.", { g: "ms", icon: "🧶", organic: true }],
        ["lampiao_q", "Lampião a Querosene de Metal", 2.2, "Indispensável nas aldeias onde a energia estatal cai toda noite.", { g: "ms", icon: "🏮", metal: true, smell: "quimico" }],
        ["panelas_esm", "Jogo de Panelas Esmaltadas", 5.4, "Barulho estrondoso de lataria toda vez que o veículo freia.", { g: "ms", icon: "🍳", metal: true }],
        ["sabao_barra", "Caixote de Sabão em Barra Caseiro", 6.2, "Cheiro forte de sebo e soda; limpa tudo menos ficha política.", { g: "ms", icon: "🧼", smell: "quimico" }],
        ["velas_paraf", "Velas de Parafina Branca", 2.8, "Estoque básico contra os apagões programados da semana.", { g: "fp", icon: "🕯️" }],
        ["caderno_esc", "Pilha de Cadernos Escolares Pautados", 3.5, "Folhas recicladas cinzentas com o hino impresso na contracapa.", { g: "fs", icon: "📓", smell: "papel" }],
        ["maq_costura", "Máquina de Costura Portátil a Manivela", 11.2, "Ferro fundido pesadíssimo que testa os braços do inspetor.", { g: "fs", icon: "🧵", metal: true }],
        ["ferro_pass", "Ferro de Passar Elétrico Pesado", 2.6, "Base de aço maciça com cabo revestido de tecido trançado.", { g: "ms", icon: "🔌", metal: true }],
        ["mochila_lon", "Mochila de Lona Impermeável", 1.8, "Vários bolsos externos cheios de fivelas enferrujadas.", { g: "fs", icon: "🎒" }],
        ["bule_porc", "Bule de Porcelana Branca", 1.4, "Pequena rachadura na alça e tampa solta chacoalhando.", { g: "ms", icon: "🫖" }],
        ["tesoura_alf", "Tesoura de Alfaiate em Aço", 0.8, "Lâminas longas para cortar tecidos grossos de inverno.", { g: "fs", icon: "✂️", metal: true }],
        ["rolo_barban", "Novelos de Barbante de Sisal", 2.5, "Corda rústica que cheira a armazém de grãos.", { g: "mp", icon: "🧶", organic: true, smell: "terra" }],
        ["baralho_cm", "Maços de Baralho Comum", 0.6, "Cartas plastificadas para passar as horas nas filas da fronteira.", { g: "mp", icon: "🃏", smell: "papel" }],
        ["tab_xadrez", "Tabuleiro de Xadrez em Madeira", 2.1, "Peças torneadas guardadas dentro da caixa dobrável.", { g: "ms", icon: "♟️", organic: true }],
        ["toalha_alg", "Fardo de Toalhas de Algodão", 4.6, "Tecido branco grosso usado em pensões de estrada.", { g: "ms", icon: "🧻", organic: true }],
        ["balde_zinco", "Baldes de Zinco Galvanizado", 4.9, "Empilhados um no outro fazendo eco metálico alto.", { g: "mp", icon: "🪣", metal: true, smell: "metal" }],
        ["garrafao_vz", "Garrafões Vazios de Vidro Grosso", 7.2, "O condutor jura que vai buscar água mineral na vila vizinha.", { g: "mp", icon: "🍾" }],
        ["escova_bot", "Caixote de Escovas de Engraxar Botas", 3.1, "Cerdas duras e latas de graxa preta espalhando cheiro forte.", { g: "ms", icon: "👞", smell: "quimico" }]
      ],
      variants: [
        ["mudanca", "Caixa de Mudança com {n}", 1.35, "Papelão reuso amarrado com barbante e fita parda."],
        ["domestico", "Pacote Doméstico: {n}", 1.0, "Pertences simples de cidadão tentando sobreviver ao inverno."],
        ["bazar", "Lote de Bazar: {n}", 1.9, "Múltiplas unidades para venda em feira municipal."],
        ["bagagem", "Bagagem de Viagem: {n}", 1.1, "Mala de fibra gasta cheia de adesivos antigos de trem."],
        ["familiar", "Encomenda Familiar: {n}", 1.15, "Bilhete carinhoso amarrado na alça pedindo notícias."],
        ["cooperativa", "Estoque de Cooperativa: {n}", 2.2, "Carimbo borrado de almoxarifado rural."]
      ]
    },
    {
      prefix: "xcot_es",
      category: "cotidiano",
      sub: "estatal",
      icon: "🏛️",
      smell: "papel",
      metal: false,
      organic: false,
      bases: [
        ["farda_clonada", "Farda da Guarda de Fronteira Sem Registro", 3.4, "Uniforme militar oficial fora de custódia; tentativa clara de infiltração.", { g: "fs", icon: "🪖", alwaysIllegal: true, smell: "nenhum" }],
        ["cad_senhas", "Caderno Roubado de Senhas da Guarita", 0.7, "Códigos internos de turno e sinais noturnos; traição de Estado.", { g: "ms", icon: "🔐", alwaysIllegal: true }],
        ["busto_gesso", "Busto de Gesso do Líder Supremo", 6.5, "Pesado e frágil; deixar cair no chão rende processo disciplinar.", { g: "ms", icon: "🗿", smell: "terra" }],
        ["talao_racion", "Talões Oficiais de Racionamento", 2.4, "Blocos numerados de cupons de pão e querosene em trânsito.", { g: "mp", icon: "🎟️" }],
        ["brac_fiscal", "Braçadeiras de Fiscal Municipal", 1.1, "Tecido vermelho com insígnia bordada de autoridade local.", { g: "fp", icon: "🎗️", smell: "nenhum" }],
        ["cartilha_def", "Cartilhas de Defesa Civil Estatal", 4.2, "Instruções ilustradas sobre abrigos e obediência em emergências.", { g: "fp", icon: "📋" }],
        ["sirene_man", "Sirene Manual de Alarme Civil", 5.8, "Manivela de ferro que produz uivo ensurdecedor se girada.", { g: "fs", icon: "📢", metal: true, smell: "metal" }],
        ["chapa_fabr", "Chapas de Identificação de Fábrica Estatal", 7.4, "Placas esmaltadas com lema sobre produção recorde de aço.", { g: "fp", icon: "🪧", metal: true, smell: "metal" }],
        ["bandeirola", "Bandeirolas Vermelhas de Desfile Cívico", 2.9, "Centenas de triângulos de pano prontos para a parada anual.", { g: "fp", icon: "🚩", smell: "nenhum" }],
        ["carimbo_coop", "Carimbos Oficiais de Cooperativa Agrícola", 1.6, "Cabo de madeira e borracha oficial para guias de colheita.", { g: "mp", icon: "🖋️", organic: true }]
      ],
      variants: [
        ["partido", "Caixa Lacrada do Partido: {n}", 1.3, "Selo de chumbo oficial exigindo respeito absoluto durante a revista.", { metal: true }],
        ["ministerial", "Remessa Ministerial: {n}", 1.45, "Guia em três vias assinada por um subsecretário apressado."],
        ["malote", "Malote Oficial com {n}", 1.2, "Lona grossa verde-cinza com ilhoses metálicos.", { metal: true }],
        ["reparticao", "Lote de Repartição: {n}", 1.6, "Destinado a um posto burocrático no interior da província."],
        ["estatal", "Encomenda Estatal: {n}", 1.15, "Etiqueta vermelha 'PRIORIDADE ADMINISTRATIVA'."],
        ["arquivo", "Arquivo em Trânsito: {n}", 1.35, "Pasta numerada com carimbos de quatro departamentos diferentes."]
      ]
    }
  ];

  // ===========================================================================
  // EXPANSÃO E DEDUPLICAÇÃO SEGURA CONTRA window.FRONTIER_ITEMS EXISTENTE
  // ===========================================================================
  var usedIds = Object.create(null);
  var usedNames = Object.create(null);

  for (var k = 0; k < window.FRONTIER_ITEMS.length; k++) {
    usedIds[window.FRONTIER_ITEMS[k].id] = true;
    usedNames[window.FRONTIER_ITEMS[k].name.toLowerCase()] = true;
  }

  var addedCount = 0;

  for (var m = 0; m < MATRICES.length; m++) {
    var mat = MATRICES[m];
    for (var b = 0; b < mat.bases.length; b++) {
      var base = mat.bases[b];
      var bSlug = base[0];
      var bName = base[1];
      var bWeight = base[2];
      var bDesc = base[3];
      var bOpts = base[4] || {};
      var gender = bOpts.g || "ms";

      for (var v = 0; v < mat.variants.length; v++) {
        var vr = mat.variants[v];
        var vSlug = vr[0];
        var vTpl = vr[1];
        var vMult = vr[2];
        var vDesc = vr[3];
        var vOpts = vr[4] || {};

        var itemId = mat.prefix + "_" + bSlug + "_" + vSlug;
        var adj = pickAdj(vOpts.adj, gender);
        var itemName = vTpl.replace("{n}", bName).replace("{a}", adj).replace(/\s+/g, " ").trim();
        var nameKey = itemName.toLowerCase();

        if (usedIds[itemId] || usedNames[nameKey]) {
          continue;
        }

        var weight = Math.round(bWeight * vMult * 10) / 10;
        if (weight < 0.2) weight = 0.2;

        var alwaysIllegal = Boolean(
          typeof vOpts.alwaysIllegal !== "undefined"
            ? vOpts.alwaysIllegal
            : (typeof bOpts.alwaysIllegal !== "undefined" ? bOpts.alwaysIllegal : mat.alwaysIllegal)
        );

        var smell = vOpts.smell || bOpts.smell || mat.smell || "nenhum";
        var metal = Boolean(
          typeof vOpts.metal !== "undefined"
            ? vOpts.metal
            : (typeof bOpts.metal !== "undefined" ? bOpts.metal : mat.metal)
        );
        var organic = Boolean(
          typeof vOpts.organic !== "undefined"
            ? vOpts.organic
            : (typeof bOpts.organic !== "undefined" ? bOpts.organic : mat.organic)
        );
        var icon = vOpts.icon || bOpts.icon || mat.icon || "📦";
        var sub = bOpts.sub || mat.sub;

        var item = {
          id: itemId,
          name: itemName,
          category: mat.category,
          sub: sub,
          weight: weight,
          alwaysIllegal: alwaysIllegal,
          smell: smell,
          metal: metal,
          organic: organic,
          icon: icon,
          desc: bDesc + " " + vDesc
        };

        assignTempPolicy(item);

        usedIds[itemId] = true;
        usedNames[nameKey] = true;
        window.FRONTIER_ITEMS.push(item);
        addedCount++;
      }
    }
  }

  window.FRONTIER_ITEMS_EXTENDED_COUNT = addedCount;
})();
