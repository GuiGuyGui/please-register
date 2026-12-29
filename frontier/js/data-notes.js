/* ============================================================================
   FRONTEIRA DE FERRO — Motor Combinatório de Bilhetes, Panfletos & Presentes
   (js/data-notes.js)
   Mais de 10.000.000+ variações de bilhetes colocados na mesa com os documentos:
   - Propagandas de serviços duvidosos
   - Propostas estranhas & duvidosas
   - Humor negro & extremamente ácido
   - Ameaças veladas & recados sinistros
   - Bilhetes engraçados & absurdos
   - Presentes físicos em troca de liberação de acesso (jogáveis!)
   - FRENTE e VERSO interativos (com mensagens escondidas e tinta UV no verso!)
   Expõe: window.FRONTIER_NOTES
   Sem ES Modules.
   ============================================================================ */
(function (root) {
  'use strict';

  function pick(arr) {
    if (!arr || !arr.length) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ==========================================================================
     1. TIPOS DE BILHETES & CABEÇALHOS (FRENTE)
     ========================================================================== */
  var NOTE_TYPES = [
    { id: 'dubious_ad',  label: 'PANFLETO DUVIDOSO', icon: '🧻', color: '#b45309' },
    { id: 'gift_offer',  label: 'BILHETE + PRESENTE', icon: '🎁', color: '#15803d' },
    { id: 'dark_humor',  label: 'BILHETE ÁCIDO',     icon: '💀', color: '#7f1d1d' },
    { id: 'weird_prop',  label: 'PROPOSTA ESTRANHA', icon: '🤨', color: '#6d28d9' },
    { id: 'threat',      label: 'RECADO SINISTRO',   icon: '🔪', color: '#991b1b' },
    { id: 'funny',       label: 'BILHETE ABSURDO',   icon: '🤡', color: '#0369a1' }
  ];

  var FRONT_HEADERS = {
    dubious_ad: [
      'CLÍNICA ESTÉTICA DE PORÃO DO DR. BORIS',
      'DESPACHANTE FANTASMA — CARIMBOS EM 5 MIN',
      'FUNERÁRIA ESPERANÇA & FILHOS (PROMOÇÃO!)',
      'ESCOLA DE NATAÇÃO NOTURNA RIO CINZENTO',
      'OFICINA DO TIO IVAN — FUNDOS FALSOS SOB MEDIDA',
      'BANCO CLANDESTINO DO BAIRRO 7 — EMPRÉSTIMO SEM CPF',
      'CONSULTÓRIO DENTÁRIO & FUNILARIA AUTOMOTIVA',
      'ADVOCACIA IMAGINÁRIA & HABEAS CORPUS ORAL',
      'LAVANDERIA DE DINHEIRO & TINTURARIA FINA',
      'FARMÁCIA ALTERNATIVA — REMÉDIOS SEM RÓTULO',
      'CURSO RELÂMPAGO DE SOTAQUE KRAVOVIANO',
      'TÁXI SEM PLACA — VIAGENS SEM PERGUNTAS'
    ],
    gift_offer: [
      'UM PEQUENO AGRADO PARA O SR. INSPETOR',
      'LEMBRANCINHA DA COOPERATIVA (USO PESSOAL)',
      'PRESENTE PARA AQUECER SUA FAMÍLIA HOJE',
      'CORTESIA DE UM VIAJANTE AGRADECIDO',
      'ENCOMENDA ESPECIAL PARA A SUA GUARITA',
      'MIMOS IMPORTADOS DE KORINTH (SEM NOTA)',
      'CAIXINHA DE GRATIDÃO ANTECIPADA',
      'PACOTINHO AMARRADO COM FITA VERMELHA',
      'OFERECIMENTO DISCRETO DO MOTORISTA',
      'BRINDE PATRIÓTICO DE BOA VIZINHANÇA'
    ],
    dark_humor: [
      'BOLETIM EXTRAOFICIAL DA FILA',
      'TESTAMENTO RÁPIDO EM GUARDANAPO',
      'AVISO DO SINDICATO DOS DESAPARECIDOS',
      'CARTA ABERTA AO INVERNO DE KRAVÓVIA',
      'CLASSIFICADO DO CEMITÉRIO MUNICIPAL',
      'RECIBO DE CARVÃO QUE NÃO ACENDE',
      'MANUAL DE SOBREVIVÊNCIA DO SETOR 4',
      'POEMA TRISTE ESCRITO NO FRIO',
      'ATESTADO DE ÓBITO PREVENTIVO',
      'DIÁRIO DE QUEM ESPEROU 18 HORAS NA CANCELA'
    ],
    weird_prop: [
      'PROPOSTA COMERCIAL ALTAMENTE QUESTIONÁVEL',
      'CONTRATO ESCRITO A LÁPIS MORDIDO',
      'CONVITE PARA SOCIEDADE NOTURNA',
      'OFERTA DE TROCA INUSITADA',
      'BILHETE PERFUMADO DE CHEIRO SUSPEITO',
      'PEDIDO CONFIDENCIAL NO GUARDANAPO',
      'ACORDO DE CAVALHEIROS SEM TESTEMUNHAS',
      'CARTA DOBRADA EM FORMATO DE BARQUINHO',
      'MEMORANDO DE UM PARENTE DISTANTE',
      'SUGESTÃO DE NEGÓCIO DE RISCO DUVIDOSO'
    ],
    threat: [
      'AVISO SEM REMETENTE',
      'RECADO CORTADO DE JORNAL VELHO',
      'BILHETE MANCHADO DE GRAXA E TINTA',
      'LEMBRETE AMIGÁVEL DA MÁFIA DE KORINTH',
      'NOTA DE QUEM SABE ONDE VOCÊ MORA',
      'AVISO DO TURNO DA MADRUGADA',
      'ULTIMATO EM PAPEL DE PÃO',
      'CARTA SELADA COM CERA PRETA',
      'RECADO ENFIADO DEBAIXO DO VIDRO',
      'CONSELHO MÉDICO NÃO SOLICITADO'
    ],
    funny: [
      'RECEITA DE SOPA DE PEDRA E FÉ',
      'LISTA DE COMPRAS DA MINHA SOGRA',
      'RECLAMAÇÃO FORMAL SOBRE O CAFÉ DA ESTRADA',
      'HORÓSCOPO PROIBIDO DE KRAVÓVIA',
      'BILHETE DO MEU CACHORRO (ASSINADO COM PATA)',
      'JUSTIFICATIVA DE ATRASO PARA O PATRÃO',
      'MAPA DESENHADO POR UM BÊBADO',
      'DESABAFO DE MOTORISTA SEM TERCEIRA MARCHA',
      'ANÚNCIO DE VENDA DE LADA SEM FREIO',
      'POESIA HORRÍVEL SOBRE BETERRABAS'
    ]
  };

  var FRONT_BODIES = {
    dubious_ad: [
      'Troque de rosto, de nome e de passado em 40 minutos! Anestesia opcional (a base de vodca caseira de batata).',
      'Seu passaporte venceu em 1974? Nosso carimbo de borracha de chinelo passa em 6 de cada 10 guaritas mal iluminadas!',
      'Enterros expressos com 30% de desconto para quem espirrou durante o hino ou olhou torto para o Comissário!',
      'Aprenda a atravessar o Rio Cinzento a nado no inverno! Taxa de sucesso recorde de 38% (não devolvemos o pagamento).',
      'Instalamos fundo falso no seu carro, no seu pneu e até na sua marmita! Garantia válida até o primeiro Raio-X.',
      'Extraímos dentes do siso e desamassamos para-lamas com o mesmo alicate esterilizado no diesel estatal!',
      'Emprestamos créditos a juros simbólicos de 400% ao mês. Em caso de atraso, aceitamos um rim ou a sogra.',
      'Lavamos dinheiro sujo, passaporte manchado e consciência pesada. Devolvemos tudo cheirando a sabão de coco.',
      'Remédios milagrosos sem rótulo! Cura gripe, saudade do capitalismo e excesso de sinceridade em dose única.',
      'Alugamos crianças figurantes para você dizer que é viagem em família na fronteira (não inclui alimentação).'
    ],
    gift_offer: [
      'Inspetor, deixei um presente especial junto dos meus papéis. Se o senhor carimbar APROVADO sem complicar, é todo seu!',
      'Sei que o salário da guarita não paga nem o carvão. Aceite essa lembrança e deixe meu veículo cruzar em paz.',
      'Trouxe isso de longe pensando na sua família! Um carimbo verde rápido e ninguém sai prejudicado hoje.',
      'Dizem que o senhor tem bom gosto... aceite este agrado modesto e faça vista grossa nessa passagem.',
      'Entre trabalhadores cansados a gente se entende: fique com este presente e abra a cancela rapidinho.',
      'O Estado nunca vai te dar um presente desses! Pegue pra você e finja que meus papéis estão impecáveis.'
    ],
    dark_humor: [
      'Meu vizinho reclamou que o inverno estava frio demais; o governo resolveu o problema mandando ele quebrar pedra no Norte até suar.',
      'Estatística oficial: a expectativa de vida em Kravóvia subiu para 95 anos depois que proibiram morrer sem formulário em três vias.',
      'A fila da fronteira estava tão longa que o motorista da frente envelheceu, se aposentou e o filho dele assumiu o volante.',
      'No hospital estatal o médico me disse duas notícias: a boa é que o remédio chegou; a ruim é que só o Ministro pode tomar.',
      'A ponte do Rio Cinzento já matou mais caminhões que a guerra, mas continua ganhando prêmio de “Engenharia Heroica”.',
      'Se você achar um dedo humano na lata de carne estatal, não reclame — é proteína extra fora da cota!',
      'O cemitério de Kravograd fechou para reformas; quem falecer esta semana precisa aguardar na fila em pé.',
      'Meu primo foi preso por pensar mal do regime. O pior é que ele nem sabe ler, só tinha cara de quem pensa.'
    ],
    weird_prop: [
      'Se você deixar passar meu carro hoje, eu prometo te contar qual vizinho seu anda roubando seu jornal todo domingo.',
      'Troco 12 quilos de queijo de procedência misteriosa por 1 carimbo verde e um abraço sem fazer perguntas.',
      'Preciso cruzar rápido porque estou fugindo da minha ex-esposa — ela trabalha no Departamento de Censura e sabe onde eu durmo.',
      'Quer ser sócio de uma criação clandestina de pombos-correio? A gente só precisa de 1 posto de fronteira distraído.',
      'Se o senhor aprovar sem abrir o porta-malas, eu nunca conto pra ninguém que vi o senhor cochilando às 14h.',
      'Posso pagar a taxa em galinhas vivas, três dentes de ouro do meu avô ou uma assinatura vitalícia de rádio pirata?',
      'Se o senhor me der passagem livre, juro que coloco seu nome no meu testamento — deixo 40 dívidas e um fusca sem motor.',
      'Tem um sujeito no carro de trás oferecendo 50 créditos por fora; eu ofereço 15 e a fofoca completa sobre ele!'
    ],
    threat: [
      'Um passarinho nos contou que seu aquecedor quebra fácil no inverno... seria uma pena se faltasse carvão na sua rua.',
      'Muita gente que carimbou vermelho demais acabou transferida para vigiar o gelo em Norte-4. Pense na sua saúde.',
      'Bonita família a sua no Bloco C, apartamento 12. Que tal ser um inspetor mais... flexível hoje?',
      'Não bancar o herói é o segredo para chegar vivo à Semana 20. Só um conselho amigável de quem observa.',
      'Se esse carregamento não chegar em Kravograd até meia-noite, o próximo pacote na sua porta não vai ter laço de fita.',
      'O último fiscal que gostava demais do Pé-de-Cabra agora trabalha contando tijolos sem luva no Ártico.',
      'Você sabe quanto custa comprar a sua transferência para o turno da madrugada eterna? Menos que um pneu novo.',
      'Olhe bem para o espelho hoje à noite: heróis ganham medalha de lata, espertos continuam respirando.'
    ],
    funny: [
      'Receita patriótica: ferva 3 litros de água, jogue 1 pedra limpa, adicione sal a gosto e imagine que é costela assada.',
      'Se o senhor achar um gato dormindo no motor, o nome dele é Comissário — não acorde ele senão ele arranha o passaporte.',
      'Minha sogra mandou avisar que se eu voltar barrado de novo, ela mesma vem amanhã dirigir o caminhão por cima da cancela.',
      'Horóscopo de hoje para todos os signos: você vai pegar fila, pagar multa e fingir que gostou do discurso do Líder.',
      'Vendo carro 1968 único dono: motor fumaça mais que fábrica estatal, buzina toca o hino sem parar. Tratar no guichê.',
      'O café do posto anterior era tão grosso que a colher ficou em pé e pediu asilo político em Valéria.',
      'Desculpe a letra tremida: escrevi este bilhete enquanto desviava de 14 crateras patrióticas na rodovia sul.',
      'Se o cão K-9 latir pra minha mala, não é droga — é minha meia de viagem de quatro dias atrás (arma química natural).'
    ]
  };

  var FRONT_FOOTERS = [
    'Procure pelo sujeito de chapéu torto atrás do posto de carvão.',
    'Não rasgue perto dos microfones embaixo da sua mesa.',
    'Válido apenas enquanto o Comissário estiver almoçando.',
    'Atendimento de segunda a sexta, exceto em dias de expurgo.',
    'Apresente este papel amassado para ganhar 5% de desconto.',
    'Sem garantia, sem nota fiscal e sem testemunhas.',
    'P.S.: Não conte para a minha esposa que eu estive aqui.',
    'Impresso ilegalmente no verso de um formulário do censo.',
    'Se perguntar quem deu, diga que caiu do céu com a neblina.',
    'Queime, mastigue ou enfie na bota após a leitura.',
    'Aprovado por 9 em cada 10 contrabandistas ainda em liberdade.',
    'Pague em créditos, ouro ou dois quilos de café verdadeiro.'
  ];

  /* ==========================================================================
     2. MENSAGENS ESCONDIDAS NO VERSO (QUASE SEMPRE PRESENTES!)
     ========================================================================== */
  var BACK_PREFIXES = [
    '(Escrito às pressas a lápis no verso:)',
    '(Rascunho manuscrito quase apagado atrás do papel:)',
    '(Anotação tremida escondida no verso:)',
    '(Rabisco feito com carvão na parte de trás:)',
    '(Bilhete secreto colado no verso:)',
    '(Caligrafia apressada no rodapé traseiro:)',
    '(Recado riscado duas vezes, mas ainda legível:)',
    '(Mensagem escondida sob a dobra traseira:)'
  ];

  var BACK_HIDDEN_SECRETS = [
    '“Não confie no carro que vem depois de mim — o motorista trocou de placa atrás da curva.”',
    '“Se o meu documento estiver vencido, juro que foi culpa do despachante bêbado — tenha piedade!”',
    '“Ouvi no rádio pirata que o Ministro vai cortar o salário da guarita na semana que vem.”',
    '“Olha bem debaixo do meu tapete não... quer dizer, nem precisa olhar, tá tudo limpo!”',
    '“A tinta do carimbo oficial deste mês está falhando — teste a Luz UV duas vezes!”',
    '“Eu só entreguei esse panfleto porque um estranho me pagou 5 créditos na fila.”',
    '“Cuidado: há um fiscal da Corregedoria rodando de carro cinza nessa estrada hoje.”',
    '“Se você virar esse papel de cabeça pra baixo continua não fazendo sentido, mas obrigado por ler.”',
    '“Entre nós: o café da sua guarita cheira a pneu queimado lá de fora.”',
    '“A senha do bar clandestino de Ferrovila hoje à noite é ‘BETERRABA ARMADA’.”',
    '“Se você me prender hoje, avisa no Bloco 4 pra não esperarem o jantar.”',
    '“Escondi um poema horrível aqui atrás só pra ver se você realmente vira os bilhetes.”',
    '“Fica esperto: o cachorro K-9 adora mortadela, mas odeia cheiro de solvente.”',
    '“Dizem que quem sobrevive até a Semana 25 ganha um aperto de mão e mais trabalho.”',
    '“NÃO LEIA ISTO EM VOZ ALTA: o Líder Supremo usa peruca importada de Korinth.”',
    '“Se estiver precisando de dinheiro extra, o Círculo Dourado paga bem melhor que o Estado.”',
    '“A ponte do Rio Cinzento balançou tanto ontem que caiu o estepe do caminhão da frente.”',
    '“Parabéns! Você virou o bilhete e ganhou absolutamente nada — igual no fim do mês em Kravóvia.”',
    '“Sério mesmo: se eu fosse você, comprava o Gerador Automático antes dos apagões começarem.”',
    '“Tem gente jurando que o censo contou até o cachorro K-9 como eleitor do Partido.”'
  ];

  var BACK_SIGNATURES = [
    '— Um amigo anônimo da fila',
    '— Alguém que já perdeu a esperança',
    '— Assinado: Cidadão Nº 48.291 (ainda vivo)',
    '— Não me procure, eu já fugi',
    '— O sujeito do Lada fumacento',
    '— Um ex-inspetor que sobreviveu',
    '— Beijos da censura postal',
    '— Sem assinatura (por motivos óbvios)',
    '— Seu admirador secreto do Setor 4',
    '— Queime isto antes da auditoria!'
  ];

  var UV_BACK_SECRETS = [
    'TINTA UV OCULTA: “CONTA SECRETA DO MINISTRO EM KORINTH: #8841-OURO”',
    'TINTA UV OCULTA: “ALERTA: CARRO SUSPEITO NA FILA DE HOJE — CONFIRA O CHASSI!”',
    'TINTA UV OCULTA: “A RESISTÊNCIA ESTÁ DE OLHO NO SEU CARIMBO...”',
    'TINTA UV OCULTA: “DICA DO INFORMANTE: NUNCA ABRA CAIXAS SEM RAIO-X NA SEM. 20+!”',
    'TINTA UV OCULTA: “SÓ QUERIA TESTAR SE SUA LANTERNA UV ESTAVA FUNCIONANDO. PARABÉNS!”',
    'TINTA UV OCULTA: “CONTRABANDO DE ELITE USA PEÇAS SEPARADAS EM 3 COMPARTIMENTOS.”',
    'TINTA UV OCULTA: “CORREGEDORIA DISFARÇADA ATIVA NAS SEMANAS AVANÇADAS — CUIDADO COM SUBORNOS!”',
    'TINTA UV OCULTA: “OS 32 ARQUIVOS SECRETOS REVELAM QUEM REALMENTE MANDA EM KRAVÓVIA.”'
  ];

  /* ==========================================================================
     3. PRESENTES FÍSICOS EM TROCA DE LIBERAÇÃO DE ACESSO
     ========================================================================== */
  var GIFTS = [
    { id: 'gift_coffee',   icon: '☕', name: 'Pacote de Café Verdadeiro',       effectType: 'energy',  value: 2,  label: '+2 ⚡ Energia agora' },
    { id: 'gift_wine',     icon: '🍷', name: 'Garrafa de Vinho de Korinth',     effectType: 'credits', value: 45, label: '+₵ 45 (revenda)' },
    { id: 'gift_coal',     icon: '🪨', name: 'Saco de Carvão Premium',          effectType: 'family_warm', value: 30, label: 'Aquece família + ₵ 30' },
    { id: 'gift_meat',     icon: '🥫', name: 'Latas de Carne Importada',        effectType: 'family_food', value: 35, label: 'Alimenta família + ₵ 35' },
    { id: 'gift_meds',     icon: '💊', name: 'Caixa de Antibióticos Suíços',    effectType: 'family_cure', value: 40, label: 'Cura família + ₵ 40' },
    { id: 'gift_watch',    icon: '⌚', name: 'Relógio de Bolso Dourado',        effectType: 'credits', value: 75, label: '+₵ 75 no bolso' },
    { id: 'gift_coat',     icon: '🧥', name: 'Casaco de Lã Estrangeiro',        effectType: 'credits', value: 55, label: '+₵ 55 (mercado paralelo)' },
    { id: 'gift_chocolate',icon: '🍫', name: 'Barra de Chocolate Belga Real',   effectType: 'energy',  value: 3,  label: '+3 ⚡ Energia agora' }
  ];

  /* ==========================================================================
     4. GERADOR DE BILHETE (FRENTE + VERSO + TINTA UV + PRESENTE OPCIONAL)
     ========================================================================== */
  function generateNote(caseData) {
    var isIrregular = caseData && caseData.expectedAction !== 'approve';
    // Se o caso é irregular, aumenta chance de presente ou proposta duvidosa!
    var typeObj;
    var r = Math.random();
    if (isIrregular && r < 0.34) {
      typeObj = NOTE_TYPES[1]; // gift_offer
    } else {
      typeObj = pick(NOTE_TYPES);
    }

    var tid = typeObj.id;
    var header = pick(FRONT_HEADERS[tid]);
    var body = pick(FRONT_BODIES[tid]);
    var footer = pick(FRONT_FOOTERS);

    // ~88% dos bilhetes têm mensagem escondida escrita no verso!
    var hasBackMessage = Math.random() < 0.88;
    var backText = hasBackMessage
      ? (pick(BACK_PREFIXES) + '\n' + pick(BACK_HIDDEN_SECRETS) + '\n' + pick(BACK_SIGNATURES))
      : '(Verso em branco — apenas uma mancha suspeita de gordura e tinta de carimbo.)';

    // ~55% dos bilhetes têm uma camada extra secreta de tinta UV no verso!
    var hasUvBack = Math.random() < 0.55;
    var uvBackSecret = hasUvBack ? pick(UV_BACK_SECRETS) : null;

    var gift = (tid === 'gift_offer') ? Object.assign({}, pick(GIFTS), { accepted: false, refused: false }) : null;

    return {
      id: 'NOTE-' + Math.floor(100000 + Math.random() * 899999),
      type: tid,
      label: typeObj.label,
      icon: typeObj.icon,
      color: typeObj.color,
      header: header,
      body: body,
      footer: footer,
      hasBackMessage: hasBackMessage,
      backText: backText,
      uvBackSecret: uvBackSecret,
      gift: gift,
      flipped: false
    };
  }

  function getStats() {
    var frontTotal = 0;
    Object.keys(FRONT_HEADERS).forEach(function (k) {
      frontTotal += FRONT_HEADERS[k].length * FRONT_BODIES[k].length * FRONT_FOOTERS.length;
    });
    var backTotal = BACK_PREFIXES.length * BACK_HIDDEN_SECRETS.length * BACK_SIGNATURES.length;
    var totalVariations = frontTotal * backTotal * (UV_BACK_SECRETS.length + 1);
    return {
      frontCombinations: frontTotal,
      backCombinations: backTotal,
      uvSecrets: UV_BACK_SECRETS.length,
      giftsCount: GIFTS.length,
      totalVariations: totalVariations
    };
  }

  root.FRONTIER_NOTES = {
    NOTE_TYPES: NOTE_TYPES,
    GIFTS: GIFTS,
    generateNote: generateNote,
    getStats: getStats
  };
})(window);
