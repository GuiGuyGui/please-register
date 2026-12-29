/* ============================================================================
   FRONTEIRA DE FERRO — O SUBTERRÂNEO: Jornal Clandestino da Resistência
   (js/data-resistance-paper.js)
   - 5 Facções Rivais que disputam a derrubada da ditadura de Kravóvia
   - Centenas de informações sigilosas/vazamentos censurados pelo regime
   - Propagandas clandestinas anti-governo
   - Propostas reais de liberação de contrabando integradas à jogabilidade
   Expõe: window.FRONTIER_RESISTANCE_PAPER
   Sem ES Modules.
   ============================================================================ */
(function (root) {
  'use strict';

  function hashStr(s) {
    var h = 2166136261 >>> 0;
    s = String(s || 'SUB');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) >>> 0 : (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    var a = hashStr(seed) || 1;
    var r = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.pick = function (arr) { return arr && arr.length ? arr[Math.floor(r() * arr.length)] : null; };
    r.int = function (lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); };
    r.shuffle = function (arr) {
      var cp = arr.slice();
      for (var i = cp.length - 1; i > 0; i--) {
        var j = Math.floor(r() * (i + 1));
        var tmp = cp[i]; cp[i] = cp[j]; cp[j] = tmp;
      }
      return cp;
    };
    return r;
  }

  /* ==========================================================================
     1. AS 5 FACÇÕES RIVAIS DA RESISTÊNCIA
     ========================================================================== */
  var FACTIONS = [
    {
      id: 'ferroviaria',
      name: 'Frente Ferroviária Livre',
      shortName: 'Frente Ferroviária',
      icon: '⚡',
      color: '#d97706',
      leader: 'Maquinista “Valk”',
      rivalId: 'circulo_dourado',
      ideology: 'Operários sabotadores, ferroviários e sindicalistas clandestinos. Querem paralisar os trilhos e sufocar a logística do Comitê Central.',
      motto: '“SEM TRILHOS, O TIRANO NÃO CHEGA AO PALÁCIO.”',
      preferredCategories: ['ferramentas', 'eletronicos'],
      preferredLabel: 'Ferramentas, Peças & Eletrônicos'
    },
    {
      id: 'tinta_negra',
      name: 'Ordem da Tinta Negra',
      shortName: 'Tinta Negra',
      icon: '🕯️',
      color: '#7c3aed',
      leader: 'Tipógrafa “Helena-0”',
      rivalId: 'punho_norte',
      ideology: 'Jornalistas banidos, professores e artistas censurados. Lutam com prensas escondidas, rádios piratas e vazamento de arquivos secretos.',
      motto: '“A VERDADE MANCHA MAIS QUE A TINTA DO CARIMBO.”',
      preferredCategories: ['livros', 'cultura'],
      preferredLabel: 'Livros, Arquivos Privados, Mídia & Cultura'
    },
    {
      id: 'punho_norte',
      name: 'Punho de Aço do Norte',
      shortName: 'Punho de Aço',
      icon: '🐺',
      color: '#dc2626',
      leader: 'Coronel Desertor “Korsakov”',
      rivalId: 'tinta_negra',
      ideology: 'Ex-militares desertores e guerrilheiros das montanhas de Norte-4. Acreditam que apenas um golpe armado derruba a ditadura.',
      motto: '“CONTRA BLINDADOS, SÓ PÓLVORA E CORAGEM.”',
      preferredCategories: ['armas', 'quimicos'],
      preferredLabel: 'Armas, Lâminas, Explosivos & Químicos'
    },
    {
      id: 'circulo_dourado',
      name: 'Círculo Dourado de Korinth',
      shortName: 'Círculo Dourado',
      icon: '💰',
      color: '#ca8a04',
      leader: 'Banqueiro Exilado “Midas-85”',
      rivalId: 'ferroviaria',
      ideology: 'Contrabandistas de elite e comerciantes do mercado negro. Querem falir a moeda estatal e comprar generais para implodir o regime por dentro.',
      motto: '“TODO DITADOR TEM UM PREÇO — NÓS TEMOS O TROCO.”',
      preferredCategories: ['luxo', 'eletronicos'],
      preferredLabel: 'Joias, Moeda Estrangeira, Luxo & Contrabando Caro'
    },
    {
      id: 'raiz_silenciosa',
      name: 'Raiz Silenciosa',
      shortName: 'Raiz Silenciosa',
      icon: '🌿',
      color: '#16a34a',
      leader: 'Dra. “Nadia Semente”',
      rivalId: 'punho_norte',
      ideology: 'Médicos clandestinos, camponeses e botânicos rebeldes. Desviam remédios, sementes e alimentos proibidos para salvar civis da fome e das pragas.',
      motto: '“QUEM ALIMENTA O POVO DERRUBA O MEDO.”',
      preferredCategories: ['quimicos', 'alimentos', 'legumes', 'botanica'],
      preferredLabel: 'Remédios, Alimentos, Sementes & Botânica'
    }
  ];

  function getFactionById(id) {
    for (var i = 0; i < FACTIONS.length; i++) {
      if (FACTIONS[i].id === id) return FACTIONS[i];
    }
    return FACTIONS[0];
  }

  /* ==========================================================================
     2. CENTENAS DE INFORMAÇÕES SIGILOSAS / VAZAMENTOS CENSURADOS
     ========================================================================== */
  var INTEL_TOPICS = [
    'O Ministério da Economia falsificou os números da colheita de beterrabas: 78% dos silos de Kravograd estão vazios e cheios de areia para enganar satélites.',
    'O bunker pessoal do Líder Supremo sob o Palácio Cinzento consome mais eletricidade por noite do que todo o bairro operário de Ferrovila em um mês.',
    'Três caminhões blindados saíram do Banco Central às 3h da manhã rumo a Korinth carregando barras de ouro rotuladas como “tijolos de barro”.',
    'A prisão política de Norte-4 superlotou em 340%; o regime começou a usar galpões frigoríficos desativados como celas temporárias.',
    'O Ministro da Verdade mantém uma biblioteca secreta com 4.000 livros estrangeiros proibidos — os mesmos que manda queimar na praça.',
    'O racionamento de carne foi decretado não por escassez climática, mas porque 60% do rebanho foi trocado por blindados velhos de Ostmark.',
    'Interceptamos um telex interno: a Corregedoria envia fiscais disfarçados em sedãs cinzas nos postos de fronteira a partir das semanas avançadas.',
    'As “rachaduras patrióticas” na Ponte do Rio Cinzento já causaram o desabamento parcial do pilar oeste; o governo pintou o concreto de cinza pra esconder.',
    'A água encanada de Stalinsk está contaminada com solvente da Fábrica Estatal Nº 9; o Ministério proibiu médicos de registrar intoxicação nos prontuários.',
    'O novo lote de carimbos oficiais do Partido foi impresso em Valéria porque a única gráfica estatal quebrou há quatro meses.',
    'Vinte e dois oficiais da Militsiya pediram transferência secreta para a fronteira sul por medo de um expurgo no comando da capital.',
    'O famoso “Discurso ao Vivo” do Líder Supremo na terça-feira era na verdade uma gravação de 1982 com aplausos sintéticos adicionados em estúdio.',
    'O Departamento Postal abre 9 em cada 10 cartas particulares e vende selos raros apreendidos no mercado negro de Báltia.',
    'Um carregamento inteiro de antibióticos importados foi desviado para o hospital exclusivo do Comitê Central enquanto clínicas civis usam vinagre.',
    'As câmeras de vigilância instaladas nos postes da fronteira são carcaças vazias com um LED vermelho — mas os microfones sob as mesas funcionam.',
    'O General-Chefe da Fronteira possui passaporte falso de Korinth e uma mansão registrada em nome de um primo fictício.',
    'Os decretos de “Austeridade Cotidiana” servem para confiscar cobre, pregos e cimento da população e construir a muralha privada do Comitê.',
    'A estação de rádio estatal perdeu a antena principal na tempestade e está transmitindo marchas militares de um toca-fitas ligado num megafone.',
    'Registros vazados confirmam que 14% dos “Procurados do Dia” são na verdade ex-contadores do próprio Partido que descobriram desvios de verba.',
    'O combustível vendido nos postos civis está sendo batizado com 30% de querosene agrícola; apenas a frota militar recebe traçador puro K-7.',
    'O Ministério da Cultura confiscou 800 discos de vinil este mês — metade apareceu tocando na festa particular do Vice-Comissário em Valkovo.',
    'Um túnel de contrabando sob o Setor 2 desabou ontem; o regime culpou “terremoto capitalista” no jornal matinal.',
    'As multas aplicadas aos inspetores de fronteira vão direto para um fundo secreto chamado “Caixa de Concreto”, usado em viagens diplomáticas de luxo.',
    'Documentos roubados mostram que o surto sanitário começou dentro de um laboratório estatal em Zarkan, não em fazendas estrangeiras.',
    'O censo oficial de 1985 contou estátuas, cavalos e retratos do Líder como “cidadãos ativos” para esconder a fuga em massa pela fronteira.',
    'Três juízes do Tribunal Supremo foram afastados esta semana após questionarem por que o decreto de terça proibia legumes que o próprio Estado distribui.',
    'A fábrica de uniformes estatais reduziu a espessura do tecido pela metade no inverno para economizar algodão e cumprir a meta no papel.',
    'O telex central do Ministério da Fronteira fica sem operador entre 2h e 4h da madrugada porque o único técnico dorme em cima da mesa.',
    'Espiões de Ostmark compraram a planta completa do Posto Sul por apenas 300 créditos e duas caixas de café verdadeiro.',
    'O “Programa de Modernização da Frota” que bane veículos pré-1970 foi criado depois que o cunhado do Ministro comprou uma concessionária de caminhões novos.',
    'Um dossiê médico vazado revela que o Líder Supremo toma diariamente calmantes importados proibidos pelo próprio Decreto DEC-107/G.',
    'Os trens noturnos da Linha 3 não carregam carvão para aquecimento civil — transportam móveis de mogno para o palácio de verão em Valkovo.',
    'O Ministério da Verdade mantém uma sala secreta onde 14 datilógrafos inventam cartas de “cidadãos agradecidos” publicadas no jornal matinal.',
    'A balança rodoviária do Setor 1 foi adulterada de propósito em +180 kg para arrecadar mais multas e fechar a meta trimestral da Alfândega.',
    'Dois subsecretários fugiram ontem para Báltia vestidos de entregadores de leite; o governo anunciou que estão em “retiro espiritual patriótico”.',
    'Relatórios de engenharia provam que 40% dos postes de iluminação de Kravograd são ocos e sem fiação — instalados apenas para a foto oficial.',
    'O imposto de guerra cobrado nas semanas avançadas vai 80% para pagar dívidas de jogo do Alto Comando em cassinos clandestinos de Korinth.',
    'A Polícia Secreta catalogou 12.000 piadas sobre o Líder em fichas perfuradas; os censores que riem durante a leitura são rebaixados à fronteira.',
    'Uma gravação vazada mostra o Ministro da Agricultura perguntando ao assessor se beterraba nasce em árvore ou em arbusto.',
    'O “Fundo de Emergência Familiar” recolhido dos salários dos guardas foi gasto comprando 300 retratos gigantes pintados a óleo.',
    'Os cães K-9 da capital recebem ração importada de primeira enquanto as escolas públicas servem sopa de casca de batata.',
    'Um caminhão carregado de “formulários do censo” tombou em Ferrovila e espalhou 400 garrafas de uísque escocês no asfalto.',
    'O Departamento de Censura proibiu a palavra “buraco” nos relatórios rodoviários; agora deve-se escrever “depressão topográfica patriótica”.',
    'Documentos da Chancelaria confirmam que o embargo contra Morávia começou após um poeta morávio rimar “Kravóvia” com “fobia”.',
    'A fábrica de carimbos oficiais está usando borracha de pneus velhos de trator; por isso metade dos selos parece falsificada sob lupa.',
    'Três oficiais da Corregedoria foram flagrados vendendo Credenciais do Partido falsas por 250 créditos atrás da estação ferroviária.',
    'O novo satélite meteorológico anunciado em primeira página é na verdade um balão meteorológico de 1968 pintado com tinta prateada.',
    'A reserva estratégica de grãos de Oblast Sul foi vendida em segredo para Ostmark; os sacos empilhados no armazém contêm serragem.',
    'Um memorando interno admite que os apagões da Semana 13+ acontecem porque o Comitê desvia a energia da fronteira para aquecer suas piscinas.',
    'O Ministro das Comunicações proibiu rádios de ondas curtas depois que a população sintonizou uma transmissão de humor de Valéria.',
    'A lista de “inimigos do povo” inclui um padeiro de 74 anos que assou um pão involuntariamente parecido com o perfil do Líder.',
    'Relatórios da alfândega provam que 90% dos itens de luxo confiscados desaparecem antes de chegar ao cofre central do Ministério.',
    'O projeto secreto “Decreto do Oxigênio” propõe cobrar taxa extra de cidadãos que corram ou pratiquem esportes sem autorização.',
    'Um engenheiro desertor revelou que as sirenes de alarme da fronteira tocam mais alto nos bairros operários para manter todos acordados.',
    'O Banco Central imprimiu notas de 50 créditos com erro de ortografia em “Suprema” e ameaçou prender quem apontar o erro.',
    'As “manobras militares” que fecham Kravograd são na verdade escoltas para retirar caixotes de antiguidades do Museu Nacional.',
    'Uma auditoria sigilosa descobriu que o Ministro dos Transportes não possui CNH válida há onze anos.',
    'O código de criptografia do Telex Estatal não é trocado desde 1981 porque o único oficial que sabia a senha foi exilado em Zarkan.',
    'Metade das ambulâncias oficiais de Kravograd foi convertida em transporte VIP para levar oficiais do Partido a banquetes privados.',
    'Um documento roubado do cofre da Polícia Secreta mostra que eles vigiam até os próprios fiscais da Corregedoria com fiscais secretos.'
  ];

  var INTEL_SOURCES = [
    'Fonte: Arquivista anônimo do 4º andar do Ministério',
    'Fonte: Telex interceptado na linha secreta KRV-09',
    'Fonte: Desertores da guarda noturna de Norte-4',
    'Fonte: Recibo encontrado no lixo incinerado do Comitê',
    'Fonte: Gravação em fita cassete escondida num pneu',
    'Fonte: Enfermeira clandestina do Hospital Central',
    'Fonte: Maquinista da linha expressa Kravograd–Stalinsk',
    'Fonte: Ex-censor demitido por rir durante o expediente',
    'Fonte: Dossiê fotográfico vazado pela Tinta Negra',
    'Fonte: Informante infiltrado na Alfândega Pesada'
  ];

  var INTEL_IMPACTS = [
    'O jornal estatal "A Voz de Kravóvia" recebeu ordem expressa de negar qualquer rumor e prender quem comentar o assunto.',
    'A população de Ferrovila já começou a estocar velas e sal após o vazamento circular em panfletos.',
    'O Comitê Central reagiu aumentando as patrulhas na fronteira e prometendo novos decretos absurdos até sexta.',
    'Funcionários de baixo escalão estão copiando o relatório à mão para distribuir nos refeitórios estatais.',
    'O Ministério da Verdade classificou esta informação como “alucinação coletiva” — prova absoluta de que é 100% real.',
    'Guarnições do interior receberam munição contada por medo de motim caso a notícia chegue aos quartéis.'
  ];

  /* ==========================================================================
     3. GUERRA INTERNA ENTRE AS 5 FACÇÕES RIVAIS (MANCHETES & INTRIGA)
     ========================================================================== */
  var RIVALRY_EVENTS = [
    '{f1} acusa {f2} de vazar rotas clandestinas para a Militsiya em troca de passagem livre no Setor 2.',
    'Agentes da {f1} interceptaram um carregamento de fundos da {f2} perto de Valkovo; clima de ruptura total.',
    'Panfleto assinado pela {f1} chama os líderes da {f2} de “burgueses disfarçados de revolucionários”.',
    '{f1} recusou-se a dividir frequências de rádio pirata com a {f2} após disputa pelo comando da greve geral.',
    'Enquanto {f1} planeja sabotagem silenciosa, {f2} ameaça explodir a ponte sem avisar os civis — guerra aberta nos bastidores!',
    '{f1} ofereceu recompensa em ouro clandestino por informações sobre informantes duplos dentro da {f2}.',
    'Reunião secreta entre {f1} e {f2} no porão de Ferrovila terminou em cadeirada e três mesas quebradas.',
    '{f1} roubou duas prensas portáteis que pertenciam à {f2}, alegando que “eles só imprimiam poesia enquanto o povo passa fome”.'
  ];

  /* ==========================================================================
     4. PROPAGANDAS CLANDESTINAS ANTI-GOVERNO (POR FACÇÃO)
     ========================================================================== */
  var ANTI_GOV_PROPAGANDA = [
    { title: 'DESLIGUE O MEDO, QUEBRE O CARIMBO!', body: 'Eles te dão um salário que não compra carvão e te mandam prender o vizinho que traz batata. Quem é o verdadeiro inimigo?' },
    { title: 'A ÚNICA COISA QUE CRESCEU 400% FOI A MENTIRA!', body: 'Enquanto o jornal oficial celebra colheitas invisíveis, os filhos dos ministros jantam faisão importado de Korinth.' },
    { title: 'INSPETOR: VOCÊ É GUARDA OU REFÉM?', body: 'Amanhã, quando você errar um carimbo, o Partido não vai lembrar dos seus anos de serviço. Ajude quem realmente quer derrubar esse muro.' },
    { title: 'GREVE DE BRAÇOS CRUZADOS NO SETOR 4!', body: 'Atrasem os relatórios, borrem a tinta, deixem o remédio passar! Cada pequena sabotagem racha o concreto do Comitê.' },
    { title: 'O REI ESTÁ NU — E DE FARDA CINZA!', body: 'O regime treme diante de um livro, de uma carta de família e de um rádio velho. Um governo tão forte assim não teria medo de papel.' },
    { title: 'NÃO EXISTE PÁTRIA ONDE EXISTE CENSURA!', body: 'Confiscar cartas pessoais e álbuns de família não protege Kravóvia — só alimenta o arquivo da Polícia Secreta.' },
    { title: 'CADA SUBORNO DO COMITÊ SAI DO SEU PRATO!', body: 'O ouro de Kravóvia está cruzando a fronteira nos carros oficiais enquanto você revista o porta-malas de operários famintos.' },
    { title: 'A CANCELA PODE ABRIR PARA A LIBERDADE!', body: 'Cinco facções, um único objetivo: derrubar a República Suprema antes do próximo inverno. Escolha de que lado da história você quer estar.' }
  ];

  /* ==========================================================================
     5. TEMPLATES DE PROPOSTAS DE CONTRABANDO (INTEGRADAS À JOGABILIDADE)
     ========================================================================== */
  var PROPOSAL_TEMPLATES = [
    {
      factionId: 'ferroviaria',
      title: 'Operação Trilho Solto',
      brief: 'Precisamos de ferramentas, peças mecânicas ou eletrônicos para sabotar os desvios de trem do Exército. Deixe passar 1 veículo com essa carga!',
      matchType: 'category',
      matchValues: ['ferramentas', 'eletronicos'],
      matchLabel: 'Carga de Ferramentas ou Eletrônicos',
      rewardCredits: 95,
      repGain: 15,
      rivalRepLoss: 6
    },
    {
      factionId: 'tinta_negra',
      title: 'Operação Prensa Fantasma',
      brief: 'Nossos mensageiros estão levando livros proibidos, arquivos privados ou mídia clandestina. Carimbe APROVADO em 1 veículo com esse material!',
      matchType: 'category',
      matchValues: ['livros', 'cultura'],
      matchLabel: 'Livros, Arquivos Privados ou Cultura',
      rewardCredits: 90,
      repGain: 16,
      rivalRepLoss: 6
    },
    {
      factionId: 'punho_norte',
      title: 'Operação Garra de Ferro',
      brief: 'Nossa guerrilha em Norte-4 precisa de armamento, lâminas ou precursores químicos. Deixe cruzar 1 veículo carregando armas, químicos ou contrabando oculto!',
      matchType: 'category_or_illegal',
      matchValues: ['armas', 'quimicos'],
      matchLabel: 'Armas, Químicos ou Contrabando Oculto',
      rewardCredits: 145,
      repGain: 18,
      rivalRepLoss: 8
    },
    {
      factionId: 'circulo_dourado',
      title: 'Operação Ouro Cinza',
      brief: 'Estamos movendo joias, moeda estrangeira e artigos de luxo para subornar dois generais na capital. Libere 1 veículo com itens de Luxo ou qualquer contrabando!',
      matchType: 'category_or_illegal',
      matchValues: ['luxo', 'eletronicos'],
      matchLabel: 'Luxo, Moeda/Joias ou Contrabando',
      rewardCredits: 160,
      repGain: 15,
      rivalRepLoss: 7
    },
    {
      factionId: 'raiz_silenciosa',
      title: 'Operação Colheita Oculta',
      brief: 'Clínicas clandestinas estão sem remédios e famílias estão sem comida. Deixe passar 1 veículo com Alimentos, Legumes, Botânica ou Químicos/Remédios!',
      matchType: 'category',
      matchValues: ['alimentos', 'legumes', 'botanica', 'quimicos'],
      matchLabel: 'Alimentos, Legumes, Botânica ou Remédios',
      rewardCredits: 85,
      repGain: 17,
      rivalRepLoss: 5
    }
  ];

  /* ==========================================================================
     6. VERIFICAÇÃO REAL DE CONTRATO NO VEÍCULO (USADO POR game.js)
     ========================================================================== */
  function encounterMatchesProposal(encounter, proposal) {
    if (!encounter || !proposal) return false;
    var comps = (encounter.vehicle && encounter.vehicle.compartments) || [];
    var hasContraband = encounter.expectedAction === 'confiscate';
    var vals = proposal.matchValues || [];

    for (var i = 0; i < comps.length; i++) {
      var items = comps[i].items || [];
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        if (vals.indexOf(it.category) !== -1) {
          // Para ajudar a facção, o veículo precisa carregar a categoria pedida (especialmente se for irregular/contrabando ou sob decreto!)
          return true;
        }
        if (proposal.matchType === 'category_or_illegal' && (it.contraband || it.alwaysIllegal || !it.declared)) {
          return true;
        }
      }
    }
    if (proposal.matchType === 'category_or_illegal' && hasContraband) return true;
    return false;
  }

  /* ==========================================================================
     7. GERADOR DE EDIÇÃO CLANDESTINA DO DIA
     ========================================================================== */
  function generateEdition(dayNumber, extraSeed) {
    var d = Math.max(1, parseInt(dayNumber, 10) || 1);
    var seed = 'RES-PAPER-' + d + '-' + (extraSeed || 0);
    var rng = makeRng(seed);

    // 5 vazamentos sigilosos únicos nesta edição (combinando tópico + fonte + impacto)
    var pickedTopics = rng.shuffle(INTEL_TOPICS).slice(0, 5);
    var intelItems = pickedTopics.map(function (topic, idx) {
      var fac = FACTIONS[(d + idx) % FACTIONS.length];
      return {
        id: 'INTEL-' + d + '-' + (idx + 1),
        classification: idx === 0 ? 'ULTRA-SECRETO • VAZAMENTO #1' : 'SIGILOSO • ARQUIVO CENSURADO',
        factionId: fac.id,
        factionName: fac.shortName,
        factionIcon: fac.icon,
        factionColor: fac.color,
        body: topic,
        source: rng.pick(INTEL_SOURCES),
        impact: rng.pick(INTEL_IMPACTS)
      };
    });

    // 2 notícias de rivalidade entre facções
    var facShuffled = rng.shuffle(FACTIONS);
    var rivalries = [0, 2].map(function (offset) {
      var f1 = facShuffled[offset % facShuffled.length];
      var f2 = getFactionById(f1.rivalId);
      var tpl = rng.pick(RIVALRY_EVENTS);
      return {
        f1: f1,
        f2: f2,
        text: tpl.replace('{f1}', f1.icon + ' ' + f1.name).replace('{f2}', f2.icon + ' ' + f2.name)
      };
    });

    // 2 propagandas anti-governo
    var propagandas = rng.shuffle(ANTI_GOV_PROPAGANDA).slice(0, 2);

    // 3 propostas ativas de contrabando (de 3 facções diferentes a cada edição!)
    var proposals = rng.shuffle(PROPOSAL_TEMPLATES).slice(0, 3).map(function (tpl, idx) {
      var fac = getFactionById(tpl.factionId);
      var bonusJitter = rng.int(-10, 25);
      var finalCredits = Math.max(70, Math.round((tpl.rewardCredits + bonusJitter) / 5) * 5);
      return Object.assign({}, tpl, {
        proposalId: 'PROP-' + d + '-' + (extraSeed || 0) + '-' + tpl.factionId + '-' + idx,
        factionName: fac.name,
        factionShort: fac.shortName,
        factionIcon: fac.icon,
        factionColor: fac.color,
        leader: fac.leader,
        rivalId: fac.rivalId,
        rivalName: getFactionById(fac.rivalId).shortName,
        rewardCredits: finalCredits
      });
    });

    return {
      paperName: 'O SUBTERRÂNEO',
      subtitle: 'EDIÇÃO CLANDESTINA MIMEOGRAFADA • PROIBIDA PELA CENSURA DE KRAVÓVIA',
      editionNumber: 70 + d + (extraSeed || 0),
      day: d,
      factions: FACTIONS,
      intelItems: intelItems,
      rivalries: rivalries,
      propagandas: propagandas,
      proposals: proposals
    };
  }

  function getStats() {
    var intelCombos = INTEL_TOPICS.length * INTEL_SOURCES.length * INTEL_IMPACTS.length;
    return {
      factionsCount: FACTIONS.length,
      intelTopicsCount: INTEL_TOPICS.length,
      intelCombinations: intelCombos,
      propagandaCount: ANTI_GOV_PROPAGANDA.length,
      proposalTypesCount: PROPOSAL_TEMPLATES.length
    };
  }

  root.FRONTIER_RESISTANCE_PAPER = {
    FACTIONS: FACTIONS,
    getFactionById: getFactionById,
    generateEdition: generateEdition,
    encounterMatchesProposal: encounterMatchesProposal,
    getStats: getStats
  };
})(window);
