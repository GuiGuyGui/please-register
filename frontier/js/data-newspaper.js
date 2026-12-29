/* ============================================================================
   A VOZ DE KRAVÓVIA — Motor Combinatório de Jornal Satírico (1985–1986)
   Órgão Oficial de Desinformação da República Suprema de Kravóvia
   Expõe globalmente: window.FRONTIER_NEWSPAPER (sem ES modules)
   ============================================================================ */
(function () {
  'use strict';

  // ==========================================================================
  // 1. PRNG DETERMINÍSTICO & UTILITÁRIOS DE FORMATAÇÃO / CONCORDÂNCIA PT-BR
  // ==========================================================================
  function hashSeed(str) {
    var s = String(str == null ? 'KRV-1985' : str);
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1337;
  }

  function createRng(seed) {
    var a = hashSeed(seed);
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(rng, arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(rng() * arr.length) % arr.length];
  }

  function pickDistinct(rng, arr, count) {
    var pool = (arr || []).slice();
    var out = [];
    var n = Math.min(count, pool.length);
    for (var i = 0; i < n; i++) {
      var idx = Math.floor(rng() * pool.length) % pool.length;
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatIntBR(num) {
    return String(Math.floor(Number(num) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function getDateStrForDay(dayConfig) {
    if (dayConfig && typeof dayConfig.dateStr === 'string' && dayConfig.dateStr.trim()) {
      return dayConfig.dateStr.trim();
    }
    var dayNum = Math.max(1, Number(dayConfig && dayConfig.day) || 1);
    var base = new Date(1985, 10, 12); // 12/11/1985 — inverno cinzento de Kravóvia
    base.setDate(base.getDate() + (dayNum - 1));
    var months = [
      'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
      'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
    ];
    return pad2(base.getDate()) + ' DE ' + months[base.getMonth()] + ' DE ' + base.getFullYear();
  }

  // Motor de concordância gramatical rigorosa em Português do Brasil.
  // Suporta tokens:
  //   {def} / {Def}     -> "os espelhos de banheiro" / "Os espelhos de banheiro"
  //   {indef} / {Indef} -> "uns espelhos de banheiro" / "Um fiscal de filas"
  //   {bare} / {Bare}   -> "espelhos de banheiro" / "Espelhos de banheiro"
  //   {de}              -> "de espelhos de banheiro"
  //   {do}              -> "dos espelhos de banheiro" (do/da/dos/das)
  //   {no}              -> "nos espelhos de banheiro" (no/na/nos/nas)
  //   {ao}              -> "aos espelhos de banheiro" (ao/à/aos/às)
  //   {pelo}            -> "pelos espelhos de banheiro" (pelo/pela/pelos/pelas)
  //   {pron} / {Pron}   -> "ele"/"ela"/"eles"/"elas"
  //   {dem}             -> "esse"/"essa"/"esses"/"essas"
  //   {n:sing|plur}     -> seleciona flexão verbal/nominal por número
  //   {gn:mS|fS|mP|fP}  -> seleciona flexão por gênero e número
  function fillEntity(tpl, ent) {
    if (!tpl || !ent) return String(tpl || '');
    var g = ent.g === 'f' ? 'f' : 'm';
    var n = ent.n === 'p' ? 'p' : 's';
    var art = ent.art || (g === 'f' ? (n === 'p' ? 'as' : 'a') : (n === 'p' ? 'os' : 'o'));
    var indefArt = ent.indefArt || (g === 'f' ? (n === 'p' ? 'umas' : 'uma') : (n === 'p' ? 'uns' : 'um'));
    var t = ent.t || ent.name || '';
    var defStr = ent.def || (art + ' ' + t);
    var indefStr = ent.indef || (indefArt + ' ' + t);
    var deArt = g === 'f' ? (n === 'p' ? 'das' : 'da') : (n === 'p' ? 'dos' : 'do');
    var emArt = g === 'f' ? (n === 'p' ? 'nas' : 'na') : (n === 'p' ? 'nos' : 'no');
    var aArt = g === 'f' ? (n === 'p' ? 'às' : 'à') : (n === 'p' ? 'aos' : 'ao');
    var porArt = g === 'f' ? (n === 'p' ? 'pelas' : 'pela') : (n === 'p' ? 'pelos' : 'pelo');
    var pron = g === 'f' ? (n === 'p' ? 'elas' : 'ela') : (n === 'p' ? 'eles' : 'ele');
    var dem = g === 'f' ? (n === 'p' ? 'essas' : 'essa') : (n === 'p' ? 'esses' : 'esse');
    var deBare = ent.de || ('de ' + t);
    var doStr = ent.doStr || (deArt + ' ' + t);
    var noStr = ent.noStr || (emArt + ' ' + t);
    var aoStr = ent.aoStr || (aArt + ' ' + t);
    var peloStr = ent.peloStr || (porArt + ' ' + t);

    var out = String(tpl)
      .replace(/\{Def\}/g, capitalize(defStr))
      .replace(/\{def\}/g, defStr)
      .replace(/\{Indef\}/g, capitalize(indefStr))
      .replace(/\{indef\}/g, indefStr)
      .replace(/\{Bare\}/g, capitalize(t))
      .replace(/\{bare\}/g, t)
      .replace(/\{de\}/g, deBare)
      .replace(/\{do\}/g, doStr)
      .replace(/\{no\}/g, noStr)
      .replace(/\{ao\}/g, aoStr)
      .replace(/\{pelo\}/g, peloStr)
      .replace(/\{Pron\}/g, capitalize(pron))
      .replace(/\{pron\}/g, pron)
      .replace(/\{dem\}/g, dem);

    out = out.replace(/\{n:([^|}]*)\|([^}]*)\}/g, function (_, sForm, pForm) {
      return n === 'p' ? pForm : sForm;
    });

    out = out.replace(/\{gn:([^|}]*)\|([^|}]*)\|([^|}]*)\|([^}]*)\}/g, function (_, mS, fS, mP, fP) {
      if (g === 'm' && n === 's') return mS;
      if (g === 'f' && n === 's') return fS;
      if (g === 'm' && n === 'p') return mP;
      return fP;
    });

    return out;
  }

  // ==========================================================================
  // 2. BANCOS DE DADOS — CABEÇALHO DO JORNAL
  // ==========================================================================
  var PAPER_MOTTOS = [
    '“A Verdade Oficial desde 1943 — e, retroativamente, desde 1912.”',
    '“Leitura voluntária obrigatória sob pena de multa por desinteresse cívico.”',
    '“Todas as notícias aprovadas antes mesmo de acontecerem.”',
    '“Premiado 42 vezes seguidas pelo próprio editor como o melhor jornal do país.”',
    '“Se não saiu na Voz de Kravóvia, você provavelmente alucinou.”',
    '“Impresso em papel 100% reciclado de processos arquivados por falta de testemunhas.”',
    '“Informação tão pura que dispensa fatos desde o 3º Plano Quinquenal.”',
    '“O único jornal do mundo cujos erros de impressão viram decretos no dia seguinte.”',
    '“Vendido em todas as bancas autorizadas — e nas demais também, por precaução.”',
    '“Notícias 100% livres de realidade estrangeira ou pessimismo meteorológico.”'
  ];

  var PAPER_PRICES = [
    'PREÇO: ₵ 2 (ou 1 denúncia de vizinho)',
    'PREÇO: ₵ 2 (troco em balas de beterraba)',
    'PREÇO: ₵ 2 (gratuito para delatores premiados)',
    'PREÇO: ₵ 2 (proibido usar para embrulhar peixe)',
    'PREÇO: ₵ 2 (inflação oficial: 0%, papel menor)',
    'PREÇO: ₵ 2 (assinatura compulsória descontada na fonte)'
  ];

  // ==========================================================================
  // 3. SEÇÃO 1 — MANCHETE PRINCIPAL: DECISÃO ESTÚPIDA DO GOVERNO
  //    28 Ministérios × 30 Decisões × 34 Alvos × 26 Justificativas = 742.560
  // ==========================================================================
  var KICKERS = [
    'DECRETO DE EMERGÊNCIA #85-B',
    'PORTARIA SURPRESA DA MADRUGADA',
    'ATO INSTITUCIONAL DE UTILIDADE DUVIDOSA',
    'RESOLUÇÃO IRREVOGÁVEL (ATÉ SEGUNDA ORDEM)',
    'COMUNICADO OFICIAL DO PALÁCIO CINZENTO',
    'MEDIDA PROVISÓRIA ETERNA Nº 404',
    'ORDEM EXECUTIVA DE ALTO ENTUSIASMO',
    'CIRCULAR URGENTE EM SETE VIAS',
    'DIRETIVA SUPREMA DE RACIONALIZAÇÃO',
    'LEI RELÂMPAGO APROVADA POR ACLAMAÇÃO ARMADA',
    'EDITAL DE DISCIPLINA DOMÉSTICA',
    'DESPACHO HISTÓRICO DO COMITÊ CENTRAL'
  ];

  var MINISTRIES = [
    { t: 'Ministério da Felicidade Compulsória', g: 'm', n: 's', art: 'o' },
    { t: 'Secretaria Suprema do Entusiasmo Cívico', g: 'f', n: 's', art: 'a' },
    { t: 'Departamento Nacional de Postura e Sobrancelhas', g: 'm', n: 's', art: 'o' },
    { t: 'Comissariado de Combate ao Ócio e à Gravidade', g: 'm', n: 's', art: 'o' },
    { t: 'Diretoria Geral de Filas Intermináveis', g: 'f', n: 's', art: 'a' },
    { t: 'Ministério da Verdade Retroativa', g: 'm', n: 's', art: 'o' },
    { t: 'Instituto Estatal de Aplausos Sincronizados', g: 'm', n: 's', art: 'o' },
    { t: 'Conselho Superior de Cores Cinzentas', g: 'm', n: 's', art: 'o' },
    { t: 'Superintendência de Suspiros e Murmúrios', g: 'f', n: 's', art: 'a' },
    { t: 'Ministério da Agricultura Imaginária', g: 'm', n: 's', art: 'o' },
    { t: 'Agência Central de Carimbos Redundantes', g: 'f', n: 's', art: 'a' },
    { t: 'Comitê de Racionamento de Oxigênio Ocioso', g: 'm', n: 's', art: 'o' },
    { t: 'Secretaria Extraordinária de Bocejos Suspeitos', g: 'f', n: 's', art: 'a' },
    { t: 'Gabinete de Estatísticas Otimistas à Força', g: 'm', n: 's', art: 'o' },
    { t: 'Ministério da Pureza Ideológica de Utensílios', g: 'm', n: 's', art: 'o' },
    { t: 'Diretoria Federal de Espionagem Doméstica', g: 'f', n: 's', art: 'a' },
    { t: 'Conselho Supremo de Silêncio Voluntário', g: 'm', n: 's', art: 'o' },
    { t: 'Departamento de Reeducação de Móveis e Objetos', g: 'm', n: 's', art: 'o' },
    { t: 'Ministério de Obras Inacabadas e Estátuas Pesadas', g: 'm', n: 's', art: 'o' },
    { t: 'Inspetoria Geral de Sonhos Não Declarados', g: 'f', n: 's', art: 'a' },
    { t: 'Secretaria Nacional de Otimismo Sob Escolta', g: 'f', n: 's', art: 'a' },
    { t: 'Comissariado de Muros, Cancelas e Arame Farpado', g: 'm', n: 's', art: 'o' },
    { t: 'Tribunal Administrativo de Olhares Tortos', g: 'm', n: 's', art: 'o' },
    { t: 'Ministério de Energia Eólica por Sopro Popular', g: 'm', n: 's', art: 'o' },
    { t: 'Junta Suprema de Gramática Patriótica', g: 'f', n: 's', art: 'a' },
    { t: 'Departamento Estatal de Sorrisos Padronizados', g: 'm', n: 's', art: 'o' },
    { t: 'Comitê Central de Decretos de Madrugada', g: 'm', n: 's', art: 'o' },
    { t: 'Ministério da Previdência Póstuma e Burocracia Eterna', g: 'm', n: 's', art: 'o' }
  ];

  var DECISIONS = [
    {
      hl: 'proíbe {def} às terças, quintas e dias de garoa fina',
      lead: 'A partir das 06h, cidadãos flagrados com {def} fora dos dias pares deverão justificar a ousadia em formulário de catorze páginas.',
      rule: 'A norma determina que {def} {n:permaneça|permaneçam} trancad{gn:o|a|os|as} em armário estatal sempre que o calendário ou o barômetro não colaborarem.'
    },
    {
      hl: 'exige registro em cinco vias e foto 3x4 para {def}',
      lead: 'Quem possuir {def} sem carnê autenticado em cartório será enquadrado por acumulação clandestina de bem-estar.',
      rule: 'Cada exemplar precisará passar por vistoria fotográfica em fundo cinza e receber assinatura do síndico, do carteiro e de um parente disposto a testemunhar.'
    },
    {
      hl: 'estatiza imediatamente {def} em todo o território nacional',
      lead: 'Em discurso emocionado, o governo esclareceu que {def} agora {n:pertence|pertencem} ao povo — isto é, ao depósito trancado do Partido.',
      rule: 'Os antigos donos poderão continuar olhando para {def} uma vez por semestre, mediante agendamento prévio e taxa de contemplação.'
    },
    {
      hl: 'cria imposto patriótico de 380% sobre {def}',
      lead: 'A nova tarifa foi batizada de "Contribuição Voluntária de Gratidão" e incide mesmo sobre quem apenas sonhou em adquirir {def}.',
      rule: 'O pagamento poderá ser feito em créditos estatais, sacas de nabo ou três domingos consecutivos limpando a neve da estátua do Líder.'
    },
    {
      hl: 'decreta toque de recolher noturno exclusivo para {def}',
      lead: 'Depois das 19h, {def} não {n:pode|podem} permanecer à vista nem em cômodos voltados para a rua.',
      rule: 'Patrulhas equipadas com binóculos obsoletos vão bater de porta em porta para checar se {def} {n:está|estão} devidamente cobert{gn:o|a|os|as} por um pano cinzento.'
    },
    {
      hl: 'obriga a pintura {do} na cor "Cinza-Obediência nº 4"',
      lead: 'Tonalidades alegres ou naturais foram classificadas como provocação visual contra a sobriedade do Estado.',
      rule: 'A tinta oficial será vendida com exclusividade nas repartições públicas, embora o estoque só chegue previsto para o outono de 1989.'
    },
    {
      hl: 'substitui {def} por tijolos numerados com o rosto do Líder',
      lead: 'Segundo técnicos nomeados por parentesco, o tijolo oferece durabilidade superior e zero risco de decadência burguesa.',
      rule: 'A troca será gratuita e irreversível; cidadãos que reclamarem da praticidade do tijolo receberão um segundo tijolo, mais pesado.'
    },
    {
      hl: 'proíbe mencionar {def} em voz alta num raio de dois quilômetros da fronteira',
      lead: 'A restrição linguística visa impedir que espiões vizinhos descubram o nível real de desespero logístico de Kravóvia.',
      rule: 'Nos diálogos cotidianos, {def} {n:deve|devem} ser referid{gn:o|a|os|as} apenas pelo código oficial "Objeto Não-Subversivo Tipo Q".'
    },
    {
      hl: 'exige atestado psiquiátrico semanal para possuir {def}',
      lead: 'O governo suspeita que o apego excessivo {ao} revele sintomas precoces de individualismo crônico.',
      rule: 'O laudo deve ser emitido por médico aprovado pelo Comitê e renovado toda segunda-feira antes das sete da manhã, em jejum de opiniões.'
    },
    {
      hl: 'declara {def} propriedade emprestada do Estado mediante aluguel diário',
      lead: 'Mesmo itens comprados antes da revolução passam a gerar boleto retroativo com juros corrigidos pelo humor do tesoureiro.',
      rule: 'Em caso de atraso superior a vinte minutos, o cobrador está autorizado a levar {def} junto com a porta da frente como garantia.'
    },
    {
      hl: 'manda gravar selo de chumbo e número de série {no}',
      lead: 'O carimbo metálico pesa quase meio quilo, mas o governo garante que isso melhora o equilíbrio moral do consumidor.',
      rule: 'Qualquer tentativa de raspar o número de série ou lustrar o selo será julgada como sabotagem industrial de primeiro grau.'
    },
    {
      hl: 'limita o uso {do} a quatro minutos cronometrados por mês',
      lead: 'Um fiscal de bairro equipado com ampulheta quebrada vai monitorar o consumo doméstico em turnos aleatórios.',
      rule: 'Os segundos não utilizados não acumulam para o mês seguinte e são automaticamente doados ao gabinete do Ministro.'
    },
    {
      hl: 'obriga cidadãos a saudar militarmente {def} antes e depois do uso',
      lead: 'A continência precisa durar três segundos exatos e ser acompanhada de um sorriso que não pareça irônico.',
      rule: 'Vizinhos foram incentivados a observar pelas frestas e denunciar qualquer saudação frouxa, apressada ou com o braço esquerdo.'
    },
    {
      hl: 'classifica {def} como equipamento de espionagem de nível intermediário',
      lead: 'A nova tabela de segurança nacional colocou {def} exatamente entre transmissores clandestinos e pombos-correio alfabetizados.',
      rule: 'Quem transportar {def} no porta-malas sem licença de contraespionagem terá o veículo desmontado peça por peça até sobrar apenas o volante.'
    },
    {
      hl: 'cria fila obrigatória de sete horas para recadastrar {def}',
      lead: 'O guichê funcionará das 11h15 às 11h40 nas quartas-feiras bissextas, exigindo comprovante de residência carimbado a seco.',
      rule: 'Para evitar desânimo, alto-falantes tocarão discursos de 1968 em loop enquanto os cidadãos declaram a origem {do}.'
    },
    {
      hl: 'determina que {def} só {n:pode|podem} circular com guia de trânsito assinada pelo síndico',
      lead: 'Mover {def} da sala para a cozinha sem preencher o manifesto doméstico agora constitui contrabando interno.',
      rule: 'A guia vence a cada 48 horas e exige reconhecimento de firma em dois bairros diferentes que não possuem linha de ônibus entre si.'
    },
    {
      hl: 'proíbe exportar, emprestar ou olhar com carinho para {def}',
      lead: 'A demonstração de afeto material foi reclassificada como desvio emocional incompatível com a austeridade revolucionária.',
      rule: 'O cidadão só poderá manter {def} em casa se assinar um termo jurando não sentir nenhum prazer ou alívio ao utilizá-l{gn:o|a|os|as}.'
    },
    {
      hl: 'confisca metade {do} do país para financiar nova estátua de concreto do Líder',
      lead: 'O monumento terá 94 metros de altura e apontará firmemente para o único supermercado vazio da capital.',
      rule: 'O comitê de arrecadação garantiu que a metade restante {do} será mais do que suficiente, desde que ninguém precise realmente del{gn:e|a|es|as}.'
    },
    {
      hl: 'obriga a entrega voluntária {do} sob supervisão de dois soldados armados',
      lead: 'A campanha "Doe Com Alegria ou Entregue Com Escolta" pretende bater recorde histórico de generosidade compulsória ainda hoje.',
      rule: 'Cada contribuinte receberá um diploma em papel pardo agradecendo pelo sacrifício espontâneo e informando que não haverá devolução.'
    },
    {
      hl: 'cria pedágio doméstico cobrado toda vez que alguém encosta {no}',
      lead: 'Um pequeno cofre lacrado pelo governo será instalado em cada residência para registrar o contato físico com {def}.',
      rule: 'Quem tentar usar luvas, pinças ou a ajuda de um animal doméstico para driblar o pedágio responderá por fraude tributária agravada.'
    },
    {
      hl: 'decreta quarentena ideológica de 90 dias para {def}',
      lead: 'Durante o isolamento, {def} {n:passará|passarão} por sessões de palestras gravadas para eliminar eventuais vícios ocidentais.',
      rule: 'Ao fim do trimestre, o Estado devolverá {def} mediante taxa de hospedagem — ou enviará uma carta explicando que {pron} {n:evaporou|evaporaram} por patriotismo.'
    },
    {
      hl: 'proíbe {def} com brilho, maciez ou dignidade acima da média estatal',
      lead: 'Uma comissão munida de réguas e lixas grosas percorrerá os bairros para padronizar o desconforto em todo o território.',
      rule: 'Tudo o que parecer agradável demais será prontamente raspado, amassado ou rebaixado à categoria de luxo contrarrevolucionário.'
    },
    {
      hl: 'exige curso preparatório de 40 horas para manusear {def} sem subversão',
      lead: 'As aulas ocorrerão de madrugada no porão da prefeitura e incluem prova oral sobre a biografia autorizada do Ministro.',
      rule: 'Reprovados no exame prático com {def} deverão repetir o módulo e entregar uma redação de mil palavras pedindo desculpas ao asfalto.'
    },
    {
      hl: 'transfere a guarda {do} para o Comitê de Bairro entre 18h e 06h',
      lead: 'Todas as noites, moradores deverão formar fila no pátio para depositar {def} sob a vigilância de um vigia sonolento.',
      rule: 'O governo esclareceu que eventuais sumiços durante a madrugada serão contabilizados como "redistribuição espontânea entre camaradas".'
    },
    {
      hl: 'substitui o nome oficial {do} por "Unidade Cívica de Utilidade Duvidosa"',
      lead: 'Dicionários antigos deverão ter as páginas arrancadas à mão até sexta-feira para adequação à nova ortografia patriótica.',
      rule: 'Quem insistir em chamar {def} pelo nome tradicional em mercados ou repartições terá de pagar multa por nostalgia semântica.'
    },
    {
      hl: 'obriga cada família a declarar no censo quantas vezes pensou {no} este ano',
      lead: 'O formulário inclui campos para arrependimento, grau de inveja dos vizinhos e juramento de desinteresse futuro.',
      rule: 'Cidadãos que responderem "zero" serão investigados por mentira estatística; quem responder acima de "três" será investigado por obsessão.'
    },
    {
      hl: 'impõe vistoria semanal com detector de sarcasmo sobre {def}',
      lead: 'Embora o aparelho seja apenas uma torradeira ligada a uma antena de rádio, os fiscais asseguram 100% de precisão ideológica.',
      rule: 'Sempre que a torradeira apitar ou soltar fumaça, {def} {n:será|serão} confiscad{gn:o|a|os|as} e o proprietário perderá o direito de piscar durante audiências.'
    },
    {
      hl: 'proíbe o uso simultâneo {do} por mais de um cidadão não-parente',
      lead: 'O governo teme que o compartilhamento {do} crie laços de solidariedade fora da supervisão do Partido Único.',
      rule: 'Reuniões domésticas envolvendo {def} exigem presença de um observador oficial, que também terá direito à melhor cadeira da casa.'
    },
    {
      hl: 'institui o "Dia Nacional Sem {Bare}" — que ocorrerá seis vezes por semana',
      lead: 'No sétimo dia, o uso continuará desaconselhado por razões morais, embora tecnicamente tolerado entre 03h00 e 03h15.',
      rule: 'A celebração cívica visa fortalecer o caráter da população através da abstinência planejada e da confusão de calendário.'
    },
    {
      hl: 'transforma {def} em privilégio exclusivo de generais e primos do Ministro',
      lead: 'A medida democratiza a escassez ao garantir que o cidadão comum não perca tempo escolhendo entre opções inexistentes.',
      rule: 'Para o restante da população, o regime disponibilizará um pôster colorido mostrando autoridades desfrutando {do} com serenidade.'
    }
  ];

  var TARGETS = [
    { t: 'guarda-chuvas dobráveis', g: 'm', n: 'p', art: 'os' },
    { t: 'espelhos de banheiro', g: 'm', n: 'p', art: 'os' },
    { t: 'calçados do pé esquerdo', g: 'm', n: 'p', art: 'os' },
    { t: 'travesseiros com enchimento macio', g: 'm', n: 'p', art: 'os' },
    { t: 'relógios de pulso com ponteiro de segundos', g: 'm', n: 'p', art: 'os' },
    { t: 'xícaras com asa intacta', g: 'f', n: 'p', art: 'as' },
    { t: 'cadarços acima de 40 centímetros', g: 'm', n: 'p', art: 'os' },
    { t: 'cortinas com estampa floral', g: 'f', n: 'p', art: 'as' },
    { t: 'colheres de sobremesa', g: 'f', n: 'p', art: 'as' },
    { t: 'escovas de dente com mais de vinte cerdas', g: 'f', n: 'p', art: 'as' },
    { t: 'meias que formam par idêntico', g: 'f', n: 'p', art: 'as' },
    { t: 'cadeiras com quatro pernas niveladas', g: 'f', n: 'p', art: 'as' },
    { t: 'lápis apontados nos dois lados', g: 'm', n: 'p', art: 'os' },
    { t: 'sabonetes com cheiro diferente de enxofre', g: 'm', n: 'p', art: 'os' },
    { t: 'garrafas térmicas que realmente conservam calor', g: 'f', n: 'p', art: 'as' },
    { t: 'abridores de lata manuais', g: 'm', n: 'p', art: 'os' },
    { t: 'colchões sem mola exposta', g: 'm', n: 'p', art: 'os' },
    { t: 'pentes de plástico flexível', g: 'm', n: 'p', art: 'os' },
    { t: 'borrachas escolares capazes de apagar erros', g: 'f', n: 'p', art: 'as' },
    { t: 'cabides de arame torto', g: 'm', n: 'p', art: 'os' },
    { t: 'lanternas com pilha funcional', g: 'f', n: 'p', art: 'as' },
    { t: 'botões sobressalentes de casaco', g: 'm', n: 'p', art: 'os' },
    { t: 'tapetes de entrada com a palavra "Bem-Vindo"', g: 'm', n: 'p', art: 'os' },
    { t: 'chaleiras que apitam em tom otimista', g: 'f', n: 'p', art: 'as' },
    { t: 'tesouras sem ponta enferrujada', g: 'f', n: 'p', art: 'as' },
    { t: 'óculos de leitura sem lente trincada', g: 'm', n: 'p', art: 'os' },
    { t: 'sacolas de feira sem furo no fundo', g: 'f', n: 'p', art: 'as' },
    { t: 'papel higiênico de folha dupla', g: 'm', n: 's', art: 'o' },
    { t: 'água morna em torneiras residenciais', g: 'f', n: 's', art: 'a' },
    { t: 'sal de cozinha refinado', g: 'm', n: 's', art: 'o' },
    { t: 'açúcar cristal não-estatal', g: 'm', n: 's', art: 'o' },
    { t: 'pão amanhecido com menos de três dias', g: 'm', n: 's', art: 'o' },
    { t: 'manteiga sem gosto de graxa industrial', g: 'f', n: 's', art: 'a' },
    { t: 'café moído sem serragem patriótica', g: 'm', n: 's', art: 'o' }
  ];

  var JUSTIFICATIONS = [
    'após um relatório secreto de duas páginas (ambas em branco) concluir que {def} {n:estimula|estimulam} pensamentos individuais perigosos',
    'depois que um espião de Valéria do Sul foi acusado de usar {def} para medir o desânimo da população na fila do pão',
    'porque o horóscopo privado do Supremo Líder alertou contra excessos de conforto doméstico nesta quinzena',
    'em resposta direta a boatos de que cidadãos estariam sorrindo sem autorização prévia ao utilizar {def}',
    'para provar à Federação de Ostmark que Kravóvia não depende de luxos decadentes como {def}',
    'após um general tropeçar durante o almoço e culpar imediatamente {def} por sabotagem estrutural',
    'com base numa pesquisa unânime feita com três parentes do Ministro em uma sala sem janelas',
    'porque agentes da contraespionagem suspeitam que {def} {n:pode|podem} armazenar sinais de rádio ou saudade',
    'para conter uma onda invisível de otimismo desregulado detectada nos conjuntos habitacionais',
    'após a descoberta chocante de que cidadãos usavam {def} sem antes pensar no Plano Quinquenal',
    'porque o orçamento anual do órgão precisava justificar a compra de quatro mil carimbos novos',
    'em represália diplomática contra a República de Morávia, que ousou elogiar {def} numa transmissão de rádio',
    'segundo cálculos rigorosos feitos no guardanapo de um banquete oficial de seis horas',
    'para evitar que a Zona Livre de Korinth inunde nossa fronteira com conforto psicológico não tributado',
    'após uma denúncia anônima assinada pelo próprio subsecretário com letra levemente inclinada',
    'porque os especialistas oficiais concluíram que {def} {n:atrapalha|atrapalham} a aerodinâmica do patriotismo nacional',
    'como forma criativa de distrair a população enquanto o preço da sopa estatal dobra sem aviso',
    'depois que um computador estatal de 1963 soltou fumaça e imprimiu apenas a palavra "PROIBIR"',
    'para preservar a estética cinzenta e o mau humor produtivo que tornam Kravóvia invejada no bloco',
    'porque a posse indiscriminada {do} reduziu em 14% o tempo médio que cada cidadão dedica a esperar em filas',
    'após o Conselho de Censura notar que {def} {n:tem|têm} uma aura vagamente irônica sob luz fluorescente',
    'em cumprimento a uma promessa que o Supremo Líder fez dormindo e ninguém teve coragem de contestar',
    'para combater o contrabando silencioso promovido por comerciantes de Báltia e Zarkán',
    'porque o laboratório agrário estatal confundiu {def} com uma praga capitalista de laboratório',
    'como etapa indispensável para atingir a meta de zero comodidade antes do inverno de 1986',
    'sob a justificativa científica de que tudo aquilo que o povo aprecia demais provavelmente faz mal ao regime'
  ];

  var PUBLIC_REACTIONS = [
    'Na Praça Central, uma multidão espontânea — trazida em ônibus lacrados sob escolta — aplaudiu a medida por 43 minutos ininterruptos até dois cidadãos desmaiarem de gratidão.',
    'Entrevistados na saída da repartição, moradores declararam em coro perfeitamente ensaiado que nunca gostaram mesmo de ter dignidade.',
    'O sindicato único emitiu nota celebrando o decreto antes mesmo de lê-lo, elogiando em especial os parágrafos que ainda nem foram redigidos.',
    'A população reagiu com emoção indisfarçável, especialmente depois que o carro de som lembrou que silêncio prolongado conta como protesto.',
    'Em Kravograd, filas de adesão voluntária dobraram o quarteirão assim que os guardas anunciaram que quem não aderisse entraria em outra fila bem pior.',
    'Os jornais estrangeiros tentaram ridicularizar o decreto, o que apenas confirmou às autoridades que a estupidez da medida atingiu padrão internacional.',
    'Escolas primárias suspenderam a aula de matemática para que as crianças desenhassem a nova norma com giz cinza sobre papel igualmente cinza.',
    'Cidadãos que inicialmente pareceram confusos foram rapidamente esclarecidos por uma palestra de quatro horas na delegacia do bairro.',
    'Um levantamento relâmpago apontou 103% de aprovação popular, com margem de erro de menos três cidadãos que pediram licença para ir ao banheiro.',
    'Nas fábricas de Ferrovila, os operários saudaram a novidade batendo chaves inglesas no ritmo exato exigido pelo supervisor armado.',
    'Pelas janelas dos blocos habitacionais, moradores acenaram lenços cinzentos em sinal de euforia contida e obediência preventiva.',
    'A associação de aposentados agradeceu o decreto com lágrimas nos olhos — provavelmente causadas pela fumaça da usina, mas registradas como emoção cívica.',
    'Comerciantes locais comemoraram o fechamento imediato de suas próprias prateleiras, chamando a ruína de "alívio logístico".',
    'Em Stalinsk, a notícia foi recebida com tanto entusiasmo que um cidadão tentou aplaudir com os pés e acabou autuado por coreografia subversiva.',
    'O coro oficial do rádio estatal já gravou uma marchinha de sete minutos exaltando a medida e ameaçando quem errar o refrão.',
    'Especialistas internacionais ficaram sem palavras; os especialistas nacionais também, mas por recomendação médica do censor.'
  ];

  var PENALTIES = [
    'Infratores estarão sujeitos a multa de ₵ 450, confisco do casaco e três semanas de escuta obrigatória dos discursos do Ministro da Infraestrutura.',
    'Quem descumprir a norma perderá o direito à fila preferencial do pão e deverá escrever "AMO A BUROCRACIA" mil vezes no verso de formulários usados.',
    'A penalidade prevê apreensão imediata, rebaixamento no ranking de vizinho confiável e transferência das férias para uma pedreira em Norte-4.',
    'Reincidentes terão o nome lido em voz de reprovação no rádio das seis da manhã e pagarão taxa extra pelo desgaste da garganta do locutor.',
    'Os desobedientes responderão por sabotagem cotidiana, com pena variando entre 18 meses de silêncio e um jantar obrigatório com o auditor fiscal.',
    'Quem for flagrado em desacordo perderá 40 créditos estatais, dois cupons de sabão e o direito de reclamar da chuva pelos próximos cinco anos.',
    'A fiscalização anuncia tolerância zero: na primeira infração há advertência com cassetete; na segunda, o cidadão passa a morar no arquivo morto.',
    'Desobedecer ao decreto implica confisco do item, multa dobrada e obrigação de elogiar o transporte público durante assembleias de bairro.',
    'A pena mínima consiste em 90 horas de serviço comunitário contando tijolos em muros já concluídos, sem direito a calculadora.',
    'Qualquer tentativa de recurso administrativo resultará em abertura automática de outro processo por excesso de esperança jurídica.',
    'Infratores deverão custear o próprio papel do auto de infração e agradecer formalmente ao guarda pela atenção dispensada.',
    'A multa será descontada direto do salário — ou, na ausência deste, das economias imaginárias dos netos do infrator.',
    'Quem tentar esconder o objeto sob o assoalho terá o piso removido pela prefeitura e cobrado como reforma urbanística.',
    'Transgressores serão enviados ao Centro de Reciclagem de Entusiasmo para aprender a sorrir enquanto carregam sacos de cimento úmido.',
    'O descumprimento resulta em suspensão imediata do fornecimento de água fria — o único tipo que ainda existia no prédio.',
    'Os culpados terão sua foto exposta no mural "Cidadão Sem Noção" da praça até aprenderem a concordar preventivamente com o governo.',
    'A sentença padrão inclui confisco, multa salgada e assinatura obrigatória do boletim de poesias burocráticas do Comitê Central.',
    'Infratores serão obrigados a ceder sua senha na fila do açougue para um funcionário do alto escalão que nem gosta de carne.'
  ];

  var MINISTER_QUOTES = [
    {
      name: 'Ministro Boris K. Murogov',
      title: 'Titular da Pasta de Racionalização Severa',
      quote: '“O cidadão não precisa entender o decreto; precisa apenas obedecê-lo com o peito estufado e os bolsos vazios.”'
    },
    {
      name: 'Subsecretária Olga V. Carimbova',
      title: 'Diretora de Trâmites Circulares',
      quote: '“Se a regra parece absurda, é porque o povo ainda não atingiu o nível intelectual necessário para apreciar o desconforto planejado.”'
    },
    {
      name: 'Comissário Viktor P. Cinzentov',
      title: 'Chefe Supremo do Otimismo Estatístico',
      quote: '“Proibir é um ato de amor. Hoje tiramos uma comodidade inútil; amanhã, quem sabe, devolvemos a saudade dela tributada em 12%.”'
    },
    {
      name: 'General-Burocrata Dmitri S. Trancado',
      title: 'Presidente da Comissão de Vigilância Doméstica',
      quote: '“Testei a medida no meu palácio por quatro segundos e sobrevivi perfeitamente, portanto o povo não tem desculpa.”'
    },
    {
      name: 'Ministro Anatoli G. Zero',
      title: 'Responsável pelo Abastecimento Teórico',
      quote: '“Não existe escassez quando você proíbe o desejo. Resolvemos o problema pela raiz — e confiscamos a raiz também.”'
    },
    {
      name: 'Inspetora-Mor Katarina R. Tarja',
      title: 'Guardiã da Pureza Semântica',
      quote: '“Nossa equipe trabalhou duro das 14h às 14h20 para garantir que ninguém encontre brechas, conforto ou sentido prático nesta lei.”'
    },
    {
      name: 'Chanceler Sergei M. Sombra',
      title: 'Conselheiro de Paranóia Preventiva',
      quote: '“Preferimos parecer completamente insanos hoje do que arriscar que um único cidadão sorria sem guia de autorização amanhã.”'
    },
    {
      name: 'Diretor Pavel N. Guichê',
      title: 'Arquiteto-Chefe das Filas Nacionais',
      quote: '“Uma população ocupada preenchendo formulários em cinco vias simplesmente não tem tempo livre para conspirar contra o almoço dos ministros.”'
    },
    {
      name: 'Secretária Svetlana B. Frio',
      title: 'Coordenadora do Inverno Permanente',
      quote: '“Qualquer semelhança entre este decreto e um delírio febril é mera coincidência — e também será investigada.”'
    },
    {
      name: 'Marechal-Contador Yuri T. Chumbo',
      title: 'Auditor de Consciências e Balanças',
      quote: '“A matemática é clara: quanto menos o povo tem, menos precisa proteger contra ladrões estrangeiros. Estamos prestando um serviço de segurança.”'
    },
    {
      name: 'Ministro Oleg D. Vazio',
      title: 'Ministro Sem Pasta (Mas Com Três Carimbos)',
      quote: '“Assinei o texto de olhos fechados para demonstrar confiança absoluta na sabedoria aleatória do nosso aparelho estatal.”'
    },
    {
      name: 'Comissária Irina L. Aplauso',
      title: 'Regente da Euforia Compulsória',
      quote: '“Quem achar a medida exagerada está convidado a participar de nosso debate aberto, realizado no porão sem saída do Ministério.”'
    },
    {
      name: 'Conselheiro Marek Z. Pó',
      title: 'Perito em Sacrifícios Alheios',
      quote: '“É um pequeno sacrifício para o povo, mas uma vitória gigantesca para a minha coleção pessoal de portarias absurdas.”'
    },
    {
      name: 'Superintendente Fedor H. Lacre',
      title: 'Chefe da Repartição de Portas Fechadas',
      quote: '“A democracia decadente do Ocidente perde tempo ouvindo cidadãos; aqui economizamos horas simplesmente decidindo no cara ou coroa com moeda de duas caras.”'
    },
    {
      name: 'Ministra Tatiana K. Nevoeiro',
      title: 'Titular de Transparência Opaca',
      quote: '“Tudo foi explicado com clareza cristalina nos anexos secretos que ninguém tem permissão para consultar.”'
    },
    {
      name: 'Auditor-Chefe Roman V. Multa',
      title: 'Coordenador de Arrecadação Criativa',
      quote: '“A grande beleza deste decreto é que ele é impossível de cumprir na íntegra, garantindo receita estável de multas até 1998.”'
    },
    {
      name: 'Secretário Nikolai A. Gelo',
      title: 'Diretor de Conforto Negativo',
      quote: '“Nossos avós sobreviveram sem isso e viviam reclamando menos — principalmente porque ninguém perguntava.”'
    },
    {
      name: 'Comissário Bogdan E. Megafone',
      title: 'Porta-Voz Oficial da Verdade Alternativa',
      quote: '“Se alguém disser que o governo enlouqueceu, lembre-o de que a sanidade mental em Kravóvia é definida por maioria absoluta no nosso gabinete.”'
    },
    {
      name: 'Diretora Greta S. Cassetete',
      title: 'Chefe de Harmonização Social',
      quote: '“A adesão tem sido tão emocionante que quase não precisamos usar a segunda metade dos avisos sonoros de advertência.”'
    },
    {
      name: 'Ministro Leopold F. Sobra',
      title: 'Encarregado da Escassez Estratégica',
      quote: '“Não somos contra o bem-estar do povo; apenas acreditamos que o bem-estar rende muito mais quando estocado no cofre do Estado.”'
    },
    {
      name: 'Subcomissário Ivan J. Repete',
      title: 'Chefe de Duplicação de Formulários',
      quote: '“Se um carimbo resolve, seis carimbos em três prédios diferentes constroem caráter e geram empregos para meus sobrinhos.”'
    },
    {
      name: 'Conselheira Vera M. Silêncio',
      title: 'Presidente do Comitê de Críticas Proibidas',
      quote: '“Recebemos zero reclamações até agora, o que prova o sucesso retumbante da norma — e a eficiência exemplar da nossa caixa de sugestões ligada ao incinerador.”'
    }
  ];

  var STUPIDITY_TIERS = [
    { min: 84, max: 88, label: 'Delírio Burocrático Clássico' },
    { min: 89, max: 92, label: 'Insanidade Institucional Certificada' },
    { min: 93, max: 96, label: 'Nível Histórico' },
    { min: 97, max: 99, label: 'Obra-Prima da Incompetência' },
    { min: 100, max: 104, label: 'Transcendeu a Lógica Humana' }
  ];

  // ==========================================================================
  // 4. SEÇÃO 2 — REPORTAGEM ESTRANHA: "CRÔNICAS BIZARRAS DE KRAVÓVIA"
  //    26 Cidades × 28 Personagens × 30 Eventos × 22 Desfechos = 480.480
  // ==========================================================================
  var CITIES = [
    { name: 'Kravograd', em: 'em Kravograd' },
    { name: 'Ferrovila', em: 'em Ferrovila' },
    { name: 'Stalinsk', em: 'em Stalinsk' },
    { name: 'Norte-4', em: 'em Norte-4' },
    { name: 'Valkovo', em: 'em Valkovo' },
    { name: 'Oblast Sul', em: 'no Oblast Sul' },
    { name: 'Setor Cinza-7', em: 'no Setor Cinza-7' },
    { name: 'Bloco Habitacional 99-B', em: 'no Bloco Habitacional 99-B' },
    { name: 'Vila da Chaminé nº 3', em: 'na Vila da Chaminé nº 3' },
    { name: 'Porto de Escória', em: 'em Porto de Escória' },
    { name: 'Bairro das Filas', em: 'no Bairro das Filas' },
    { name: 'Distrito Termelétrico Sul', em: 'no Distrito Termelétrico Sul' },
    { name: 'Estrada de Barro km 44', em: 'na Estrada de Barro km 44' },
    { name: 'Colônia Agrária da Beterraba', em: 'na Colônia Agrária da Beterraba' },
    { name: 'Estação Sem Trilhos', em: 'na Estação Sem Trilhos' },
    { name: 'Subúrbio das Sirenes', em: 'no Subúrbio das Sirenes' },
    { name: 'Complexo Pó-de-Ferro', em: 'no Complexo Pó-de-Ferro' },
    { name: 'Alojamento Provisório de 1954', em: 'no Alojamento Provisório de 1954' },
    { name: 'Praça dos Três Semáforos Quebrados', em: 'na Praça dos Três Semáforos Quebrados' },
    { name: 'Vila dos Burocratas Cansados', em: 'na Vila dos Burocratas Cansados' },
    { name: 'Condomínio Sem Elevador Bloco Z', em: 'no Condomínio Sem Elevador Bloco Z' },
    { name: 'Zona Industrial do Vapor Ácido', em: 'na Zona Industrial do Vapor Ácido' },
    { name: 'Assentamento da Neve Cinzenta', em: 'no Assentamento da Neve Cinzenta' },
    { name: 'Entreposto do Carvão Úmido', em: 'no Entreposto do Carvão Úmido' },
    { name: 'Bairro do Alto-Falante Quebrado', em: 'no Bairro do Alto-Falante Quebrado' },
    { name: 'Vilarejo de São Ninguém', em: 'no Vilarejo de São Ninguém' }
  ];

  var CHARACTERS = [
    { t: 'fiscal de filas aposentado', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'operária premiada da fábrica de botões cinzentos', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'último meteorologista sincero do país', g: 'm', n: 's', art: 'o', indefArt: 'o' },
    { t: 'funcionário encarregado de carimbar folhas em branco', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'senhora de 82 anos especialista em sopa de pedra', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'dois irmãos gêmeos que dividem a mesma bota esquerda', g: 'm', n: 'p', art: 'os', indefArt: 'os', indef: 'dois irmãos gêmeos que dividem a mesma bota esquerda' },
    { t: 'porteiro que conhece todos os segredos do prédio', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'datilógrafa que perdeu a tecla "N" em 1977', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'motorista de ônibus cuja linha só dá voltas na mesma rotatória', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'três contadores estatais com a mesma úlcera', g: 'm', n: 'p', art: 'os', indefArt: 'os', indef: 'três contadores estatais com a mesma úlcera' },
    { t: 'zelador do único elevador que só desce', g: 'm', n: 's', art: 'o', indefArt: 'o' },
    { t: 'professora de história obrigada a rasgar o livro toda terça', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'barbeiro autorizado a executar apenas um corte desde 1962', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'dupla de bombeiros equipada apenas com baldes furados', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'carteiro sonâmbulo que entrega cartas no endereço errado com pontualidade', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'inspetora sanitária alérgica a beterraba', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'técnico de rádio que só capta estática motivacional', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'quatro vizinhos que dividem a mesma lâmpada de 25 watts', g: 'm', n: 'p', art: 'os', indefArt: 'os', indef: 'quatro vizinhos que dividem a mesma lâmpada de 25 watts' },
    { t: 'cozinheira do refeitório estatal de comida indescritível', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'relógio-vivo humano contratado para gritar as horas na praça', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'bibliotecária de uma sala com apenas um livro (em branco)', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'mecânico de tratores que nunca viu uma peça nova', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'síndica faixa-preta em denúncias anônimas', g: 'f', n: 's', art: 'a', indefArt: 'uma' },
    { t: 'soldado raso esquecido numa guarita desativada desde 1971', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'duas costureiras de uniformes propositalmente desconfortáveis', g: 'f', n: 'p', art: 'as', indefArt: 'as', indef: 'duas costureiras de uniformes propositalmente desconfortáveis' },
    { t: 'veterinário municipal especializado em pombos desconfiados', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'músico da banda oficial que só toca triângulo em dó menor', g: 'm', n: 's', art: 'o', indefArt: 'um' },
    { t: 'dentista comunitário que usa alicate de eletricista', g: 'm', n: 's', art: 'o', indefArt: 'um' }
  ];

  var SURREAL_EVENTS = [
    {
      hl: '{n:tenta|tentam} registrar um pombo como dependente no racionamento de pão',
      body: '{Indef} {n:compareceu|compareceram} à repartição central segurando uma ave mal-humorada dentro de um envelope pardo, jurando que o bicho já mora na janela desde 1981 e merece meio pão amanhecido.'
    },
    {
      hl: '{n:descobre|descobrem} que a fila em que {n:esperava|esperavam} há três dias não levava a lugar nenhum',
      body: '{Indef} {n:passou|passaram} 72 horas sob garoa fina aguardando atendimento, até notar que o primeiro da fila era apenas uma estátua de concreto do Ministro da Economia.'
    },
    {
      hl: '{n:quebra|quebram} acidentalmente o alto-falante da praça e {n:provoca|provocam} choro de alívio',
      body: 'Ao tentar espantar uma vespa com um rodo estatal, {def} {n:derrubou|derrubaram} o megafone que tocava marchas patrióticas desde 1979. Dezenas de vizinhos abriram as janelas para saborear cinco minutos de silêncio ilegal.'
    },
    {
      hl: '{n:atravessa|atravessam} a rua sem preencher formulário e {n:choca|chocam} autoridades',
      body: 'Testemunhas ficaram boquiabertas quando {indef} simplesmente {n:cruzou|cruzaram} a avenida em linha reta sem apresentar guia de deslocamento peatonal, gerando pânico imediato na delegacia local.'
    },
    {
      hl: '{n:encontra|encontram} uma batata com o rosto exato do Supremo Líder',
      body: 'Durante o preparo do jantar, {indef} {n:descascou|descascaram} um tubérculo enrugado e autoritário que parecia encarar a cozinha com profunda desaprovação ideológica.'
    },
    {
      hl: '{n:tenta|tentam} pagar o aluguel usando apenas elogios impressos ao regime',
      body: 'Alegando que o próprio jornal estatal afirma que "patriotismo vale mais que dinheiro", {def} {n:entregou|entregaram} ao cobrador doze páginas de adjetivos exaltados em papel de embrulho.'
    },
    {
      hl: '{n:consegue|conseguem} fazer uma torneira soltar água limpa e {n:aciona|acionam} alarme químico',
      body: 'Acostumados ao líquido marrom tradicional, os moradores entraram em pânico quando {indef} {n:abriu|abriram} o registro e {n:viu|viram} jorrar um fluido transparente, sem cheiro de ferrugem nem sabor de carvão.'
    },
    {
      hl: '{n:recebe|recebem} carta de 1964 avisando que seu pedido de urgência está em análise',
      body: 'Com 21 anos de atraso, {indef} {n:recebeu|receberam} um telegrama carimbado como "PRIORIDADE MÁXIMA", informando que o processo precisava de mais uma assinatura que já faleceu em 1978.'
    },
    {
      hl: '{n:ensina|ensinam} um ganso a bater continência toda vez que passa um caminhão do Partido',
      body: 'O episódio começou como piada de quintal, mas {indef} {n:acabou|acabaram} criando uma pequena multidão quando o animal também passou a exigir documentos dos gatos da vizinhança.'
    },
    {
      hl: '{n:constrói|constroem} fila falsa na frente de uma parede vazia só para ver o que acontece',
      body: 'Em menos de vinte minutos, o experimento sociológico {do} reuniu 140 cidadãos ansiosos, três brigas por senha e um fiscal cobrando taxa de organização.'
    },
    {
      hl: '{n:descobre|descobrem} que o cadastro estatal classifica {n:sua profissão|suas profissões} como "Trator Médio"',
      body: 'Ao tentar renovar o passe do refeitório, {indef} {n:soube|souberam} que um erro de digitação de 1958 obriga-{gn:o|a|os|as} a pagar pedágio rodoviário e passar por revisão de óleo semestral.'
    },
    {
      hl: '{n:sobrevive|sobrevivem} a uma refeição completa na cantina municipal sem desmaiar',
      body: 'Médicos estatais foram chamados às pressas depois que {indef} {n:ingeriu|ingeriram} o ensopado cinza da terça-feira e {n:continuou|continuaram} respirando normalmente, desafiando todas as estatísticas hospitalares.'
    },
    {
      hl: '{n:tenta|tentam} denunciar o próprio eco no tribunal administrativo',
      body: 'Convencid{gn:o|a|os|as} de que havia um dissidente repetindo suas palavras com tom sarcástico dentro do corredor úmido, {def} {n:exigiu|exigiram} a prisão preventiva das paredes do prédio.'
    },
    {
      hl: '{n:acha|acham} um par de sapatos de 1984 que ainda possui sola intacta',
      body: 'O achado arqueológico aconteceu num bueiro, deixando {def} sem saber se devia calçar o tesouro ou entregá-lo ao Museu Nacional de Milagres Industriais.'
    },
    {
      hl: '{n:adormece|adormecem} durante discurso de cinco horas e {n:ronca|roncam} no compasso do hino',
      body: 'A façanha involuntária {do} confundiu os guardas da primeira fileira, que não souberam decidir entre aplicar multa por desinteresse ou conceder medalha de mérito musical.'
    },
    {
      hl: '{n:confunde|confundem} um tanque estacionado com o ônibus das 07h15',
      body: 'Sob a neblina espessa, {indef} {n:bateu|bateram} impacientemente na escotilha blindada pedindo passagem para o centro e reclamando que o trocador estava usando capacete.'
    },
    {
      hl: '{n:reclama|reclamam} do frio e {n:recebe|recebem} um termômetro pintado à mão marcando 28°C',
      body: 'Após protocolar pedido de aquecimento no prédio, {def} {n:ganhou|ganharam} do síndico um pedaço de papelão desenhado com um sol sorridente e ordens para "parar de tremer por birra".'
    },
    {
      hl: '{n:encontra|encontram} um relógio público que anda para trás desde a última eleição',
      body: 'Ao notar que o ponteiro recuava cinco minutos por hora, {indef} {n:tentou|tentaram} convencer o chefe de que já havia chegado ontem no expediente de amanhã.'
    },
    {
      hl: '{n:tenta|tentam} cultivar um tomate escondido na gaveta de meias',
      body: 'A pequena plantação clandestina {do} sobreviveu quatro semanas à base de lâmpada de abajur até que o cheiro de legume fresco levantou suspeitas no corredor inteiro.'
    },
    {
      hl: '{n:cai|caem} num buraco oficial que já tinha placa de "Obra Concluída"',
      body: 'A cratera de três metros, inaugurada com fita vermelha na semana passada, engoliu {def} durante a manhã e obrigou a prefeitura a rebatizá-la de "Piscina Cívica Seca".'
    },
    {
      hl: '{n:descobre|descobrem} que sua janela dá de frente para um pôster gigante imitando o horizonte',
      body: 'Quando o vento rasgou a lona colada na parede vizinha, {indef} {n:percebeu|perceberam} que a "floresta verdejante" vista desde 1980 era na verdade a lateral enferrujada de uma caldeira.'
    },
    {
      hl: '{n:inicia|iniciam} abaixo-assinado pedindo um segundo semáforo para fazer companhia ao quebrado',
      body: '{gn:Comovido|Comovida|Comovidos|Comovidas} com a solidão do poste apagado na esquina, {indef} {n:recolheu|recolheram} onze assinaturas — nove delas falsas e duas feitas com medo de represália.'
    },
    {
      hl: '{n:tenta|tentam} devolver um rádio estatal que só transmite o mesmo discurso de 1973',
      body: 'Mesmo fora da tomada e sem pilhas, o aparelho trazido {pelo} continuou elogiando a colheita de beterrabas em volume médio, assustando o balconista da loja.'
    },
    {
      hl: '{n:recebe|recebem} duas multas simultâneas: por andar depressa demais e por vadiagem',
      body: 'Ao correr para não perder o toque de recolher e parar um segundo para amarrar o sapato, {indef} {n:alcançou|alcançaram} a façanha rara de violar dois artigos opostos no mesmo quarteirão.'
    },
    {
      hl: '{n:consegue|conseguem} carimbar o próprio pedido de carimbo num loop infinito de guichês',
      body: 'Durante seis horas, {indef} {n:circulou|circularam} entre a Sala 4 e a Sala 5, onde cada funcionário exigia autorização prévia da outra sala para sequer dizer "bom dia".'
    },
    {
      hl: '{n:tenta|tentam} vender ar puro engarrafado trazido de uma colina fora da cidade',
      body: 'A iniciativa empreendedora {do} atraiu fila imediata de moradores tossindo, mas irritou a fiscalização por "concorrência desleal com a fuligem estatal".'
    },
    {
      hl: '{n:descobre|descobrem} que {n:seu nome constava|seus nomes constavam} como {gn:falecido|falecida|falecidos|falecidas} desde 1982 para melhorar a estatística',
      body: 'Ao insistir que ainda {n:respirava|respiravam}, {def} {n:ouviu|ouviram} do escrivão que a situação era "burocraticamente inconveniente" e exigiria atestado de existência assinado por três testemunhas vivas.'
    },
    {
      hl: '{n:leva|levam} um gato de rua ao comício e o bicho dorme em cima da bandeira oficial',
      body: 'Apesar dos esforços frenéticos {do} para acordar o felino, o animal roncou audivelmente durante toda a leitura do orçamento, ganhando simpatia clandestina da plateia.'
    },
    {
      hl: '{n:tenta|tentam} abrir uma lata de sardinha estatal e {n:entorta|entortam} três pés-de-cabra',
      body: 'A embalagem blindada resistiu a martelo, serra e desaforos, levando {def} a suspeitar de que a fábrica usou aço de blindado para proteger duas espinhas e um pouco de salmoura.'
    },
    {
      hl: '{n:espirra|espirram} durante o juramento matinal e {n:gera|geram} investigação de três dias',
      body: 'Os fiscais do pátio precisaram analisar a acústica do espirro {do} para determinar se houve alergia comum ou tentativa cifrada de interromper o entusiasmo coletivo.'
    }
  ];

  var OFFICIAL_OUTCOMES = [
    'A Polícia Secreta chegou em quatro minutos, confiscou o episódio como segredo de Estado e avisou às testemunhas que nada aconteceu — e que não deve voltar a acontecer.',
    'Por precaução, {def} {n:foi|foram} {gn:condecorado|condecorada|condecorados|condecoradas} às 09h e {gn:detido|detida|detidos|detidas} às 09h15, mantendo equilibradas as metas trimestrais da delegacia.',
    'Uma comissão de dezessete especialistas investigou o caso durante seis horas e concluiu que a culpa é do clima estrangeiro e da falta de entusiasmo cívico no bairro.',
    'O Departamento de Verdade Retroativa já atualizou os arquivos para garantir que, oficialmente, {def} nunca {n:esteve|estiveram} lá e o dia foi completamente normal.',
    'Em nota seca, a prefeitura anunciou que o problema foi resolvido com sucesso mediante a proibição de comentar o assunto perto de padarias.',
    'Como medida educativa, toda a rua foi obrigada a participar de um seminário noturno de cinco horas intitulado "Como Evitar Realidades Constrangedoras".',
    'O caso foi arquivado por falta de papel no tribunal — mas não sem antes aplicar uma multa preventiva de ₵ 120 pelo incômodo.',
    'A emissora estatal transformou o incidente em documentário edificante, dublando os gritos de confusão com aplausos gravados de 1969.',
    'Para evitar precedentes, {def} {n:recebeu|receberam} um folheto explicando 42 maneiras corretas de fingir que tudo funciona perfeitamente em Kravóvia.',
    'O Ministério do Interior elogiou a rapidez com que os vizinhos fingiram não conhecer {def} assim que a sirene virou a esquina.',
    'Um porta-voz explicou que o episódio demonstra a criatividade do povo kravoviano, motivo pelo qual será imediatamente tributado a partir de amanhã.',
    'Os envolvidos foram convidados a passar um fim de semana prolongado (até 1988) refletindo sobre disciplina num resort sem colchões em Norte-4.',
    'No fim da tarde, um trator estatal passou pelo local para recolher evidências, calçadas soltas e qualquer senso de humor remanescente.',
    'O síndico do bloco foi promovido no mesmo dia por ter redigido a denúncia antes mesmo de descobrir do que se tratava a confusão.',
    'A corregedoria abriu inquérito contra a gravidade, o vento e {def}, prometendo punir quem der menos trabalho no papel.',
    'Para encerrar a polêmica, o Comitê Central declarou o ocorrido "patrimônio folclórico restrito", cujo acesso é proibido a civis.',
    'Dois fiscais confiscaram as anotações dos repórteres e devolveram apenas a parte em que o clima é descrito como "agradável e patriótico".',
    'Ao ser {gn:interrogado|interrogada|interrogados|interrogadas}, {def} {n:pediu|pediram} desculpas por existir em horário comercial e {n:prometeu|prometeram} melhorar até o próximo censo.',
    'O relatório final atribuiu o ocorrido a "interferência moral de Valéria do Sul", encerrando a investigação antes da hora do café.',
    'Como recompensa pelo silêncio exemplar, os moradores da quadra receberam autorização para continuar pagando os mesmos impostos sem desconto.',
    'A redação tentou contato com {def} na manhã seguinte, mas o porteiro informou que {pron} {n:viajou|viajaram} de surpresa para um endereço sem CEP.',
    'O governador regional aproveitou a repercussão para inaugurar uma placa comemorativa no local, que caiu na cabeça do fotógrafo cinco minutos depois.'
  ];

  // ==========================================================================
  // 5. SEÇÃO 3 — ECONOMIA & RACIONAMENTO: "MILAGRE ESTATÍSTICO"
  //    24 Bens × 22 Mentiras × 24 Substitutos × 18 Slogans = 228.096
  // ==========================================================================
  var SCARCE_GOODS = [
    { t: 'manteiga com sal', g: 'f', n: 's', art: 'a' },
    { t: 'sabão em pedra', g: 'm', n: 's', art: 'o' },
    { t: 'café de verdade', g: 'm', n: 's', art: 'o' },
    { t: 'lâmpadas de 40 watts', g: 'f', n: 'p', art: 'as' },
    { t: 'carne bovina identificável', g: 'f', n: 's', art: 'a' },
    { t: 'papel higiênico', g: 'm', n: 's', art: 'o' },
    { t: 'açúcar refinado', g: 'm', n: 's', art: 'o' },
    { t: 'leite não diluído em água de chuva', g: 'm', n: 's', art: 'o' },
    { t: 'sapatos do pé direito', g: 'm', n: 'p', art: 'os' },
    { t: 'óleo de cozinha', g: 'm', n: 's', art: 'o' },
    { t: 'farinha de trigo sem gorgulho', g: 'f', n: 's', art: 'a' },
    { t: 'fósforos que acendem na primeira tentativa', g: 'm', n: 'p', art: 'os' },
    { t: 'creme dental', g: 'm', n: 's', art: 'o' },
    { t: 'arroz branco', g: 'm', n: 's', art: 'o' },
    { t: 'queijo fresco', g: 'm', n: 's', art: 'o' },
    { t: 'pilhas de rádio', g: 'f', n: 'p', art: 'as' },
    { t: 'óleo diesel limpo', g: 'm', n: 's', art: 'o' },
    { t: 'lenha seca', g: 'f', n: 's', art: 'a' },
    { t: 'meias de lã', g: 'f', n: 'p', art: 'as' },
    { t: 'comprimidos para dor de cabeça', g: 'm', n: 'p', art: 'os' },
    { t: 'botões de camisa', g: 'm', n: 'p', art: 'os' },
    { t: 'sal grosso', g: 'm', n: 's', art: 'o' },
    { t: 'chá preto importado', g: 'm', n: 's', art: 'o' },
    { t: 'gás de cozinha', g: 'm', n: 's', art: 'o' }
  ];

  var STAT_LIES = [
    '{n:registrou|registraram} um superávit histórico de +412%, desde que os armazéns vazios sejam somados às promessas de 1995',
    '{n:atingiu|atingiram} 100% de abastecimento nos gráficos impressos em papel couché no gabinete do Ministro',
    '{n:bateu|bateram} recorde absoluto de produção — com uma ligeira queda de 99,8% apenas na etapa da entrega ao consumidor',
    '{n:cresceu|cresceram} 640% em comparação a um mês completamente inventado do inverno de 1941',
    '{n:superou|superaram} a meta quinquenal em apenas três tardes após o governo redefinir a palavra "quilo" como "40 gramas"',
    '{n:alcançou|alcançaram} abundância tão escandalosa que os mercados decidiram deixar as prateleiras vazias para não constranger os vizinhos',
    '{n:registrou|registraram} alta de +285% segundo o novo método contábil que multiplica o estoque real pela força de vontade do povo',
    '{n:entrou|entraram} em fase de prosperidade invisível, perceptível apenas por cidadãos com grau máximo de lealdade ideológica',
    '{n:teve|tiveram} queda zero na oferta, visto que dividir zero por qualquer número continua perfeitamente estável',
    '{n:bateu|bateram} todas as projeções otimistas depois que os auditores apagaram a coluna das perdas com corretivo industrial',
    '{n:aumentou|aumentaram} 330% em volume teórico graças à descoberta de três caixas esquecidas atrás do arquivo de 1974',
    '{n:garantiu|garantiram} autossuficiência completa — desde que cada família aceite dividir uma unidade imaginária com o quarteirão inteiro',
    '{n:marcou|marcaram} avanço de +510% no boletim do rádio, embora os caminhões de entrega ainda estejam esperando o invento da gasolina',
    '{n:alcançou|alcançaram} excedente estratégico tão vasto que foi integralmente armazenado no estômago e nos porões do alto escalão',
    '{n:triplicou|triplicaram} nas planilhas oficiais assim que o Ministério passou a contar cada embalagem vazia como duas cheias',
    '{n:apresentou|apresentaram} desempenho milagroso de +190%, resultado possível graças à prisão dos dois economistas que sabiam subtrair',
    '{n:chegou|chegaram} a níveis de fartura sem precedentes no único supermercado cenográfico reservado a visitantes estrangeiros',
    '{n:estabilizou|estabilizaram} a economia nacional ao comprovar que o povo kravoviano consegue viver perfeitamente de memórias',
    '{n:elevou|elevaram} o padrão de vida em +400% em valores nominais, após o banco central acrescentar três zeros à caneta nas notas antigas',
    '{n:surpreendeu|surpreenderam} analistas de Ostmark com crescimento de +720% no papel e -94% na realidade concreta',
    '{n:cumpriu|cumpriram} 148% da cota semestral antes do prazo ao substituir a pesagem física por aplausos estimativos',
    '{n:consolidou|consolidaram} o milagre econômico kravoviano, eliminando qualquer fila — porque ninguém mais perde tempo esperando na porta do armazém'
  ];

  var SUBSTITUTES = [
    'serragem fina temperada com caldo de beterraba',
    'um cartão-postal em preto e branco exibindo a foto do produto',
    'argila úmida recolhida nas margens do Rio Cinzento',
    'dez minutos de palmas ritmadas antes das refeições',
    'água morna enriquecida com duas gotas de otimismo oficial',
    'papelão prensado com aroma sintético de nostalgia',
    'casca de batata ralada e rebatizada de "Iguaria do Povo nº 2"',
    'um vale-promessa resgatável no bicentenário da República',
    'cinza peneirada da usina termelétrica de Ferrovila',
    'folhas secas de repolho cozidas por seis horas em silêncio',
    'um manual ilustrado explicando por que querer coisas é burguês',
    'farelo de carvão com pitada generosa de patriotismo',
    'gordura vegetal de origem deliberadamente classificada como secreta',
    'uma palestra motivacional transmitida pelo poste da esquina',
    'pedrinhas lisas para mastigar e enganar a sensação de vazio',
    'sabugos de milho reaproveitados da safra lendária de 1979',
    'um cupom colorido que pode ser trocado por outro cupom menor',
    'borra de chá reutilizada pela sétima vez consecutiva',
    'gelatina incolor feita a partir de cola de carimbo excedente',
    'um pôster do Ministro sorrindo diante de uma mesa farta',
    'areia lavada com instruções de uso em três idiomas proibidos',
    'raiz de nabo fibrosa com dureza certificada para construção civil',
    'ar fresco inalado profundamente três vezes ao dia sob supervisão',
    'um recorte deste jornal, que além de informar tem alto teor de fibras'
  ];

  var ECON_SLOGANS = [
    'Inflação oficial: -12% (proibido conferir preços na prateleira)',
    'PIB de Kravóvia: +999% em unidades de orgulho',
    'Fome erradicada por decreto às 08h14 desta manhã',
    'Salário mínimo reajustado em 0% — mas impresso em fonte maior',
    'Desemprego: 0% (trabalhar sem receber conta como emprego)',
    'Cesta básica reduzida em 40% para melhorar a silhueta nacional',
    'Dívida externa quitada mediante recusa formal de atender o telefone',
    'Poder de compra estável: ontem não comprava nada, hoje também não',
    'Câmbio oficial: ₵ 1 = 10 dólares (proibido perguntar onde trocar)',
    'Racionamento rebatizado de "Dieta Olímpica do Partido"',
    'Prateleiras vazias celebradas como triunfo do minimalismo estatal',
    'Reserva de ouro garantida por 14 toneladas de tijolos pintados',
    'Juros populares congelados em 0% para empréstimos que não existem',
    'Balança comercial positiva: exportamos promessas, importamos silêncio',
    'Custo de vida caiu 30% após remoção da palavra "vida" do índice',
    'Meta de produção atingida com folga graças ao arredondamento criativo',
    'Consumo de luxo caiu a zero — exceto no estacionamento do Ministério',
    'Economia blindada contra crises: não dá para cair do porão'
  ];

  // ==========================================================================
  // 6. SEÇÃO 4 — BOLETIM DE LIBERAÇÕES TEMPORÁRIAS & PROIBIÇÕES RELÂMPAGO
  // ==========================================================================
  var AMNESTY_QUIPS = [
    'Num raríssimo ataque de indulgência burocrática (ou erro de digitação no despacho), o Ministério liberou temporariamente a passagem:',
    'Atenção, inspetores e viajantes: o Comitê Central piscou! Durante uma janela curtíssima, está aberta uma anistia temporária:',
    'Aproveite antes que o Ministro acorde de mau humor: por prazo estritamente contado, o posto fronteiriço concederá passagem livre para:',
    'Sob pretexto de "distensão tática" (na verdade, um parente do general precisava receber uma encomenda), entrou em vigor a liberação temporária:'
  ];

  var FLASH_BAN_QUIPS = [
    'ALARME NA CANCELA! Sem aviso prévio e sob alegação de emergência absoluta, o governo baixou PROIBIÇÃO RELÂMPAGO hoje:',
    'Os carimbos ainda estão quentes: numa guinada paranóica da madrugada, o regime decretou BLOQUEIO RELÂMPAGO com efeito imediato:',
    'Esqueça o que valia ontem: por ordem expressa do Palácio Cinzento, entra em PROIBIÇÃO RELÂMPAGO a partir deste turno:',
    'Quem tentou cruzar com calma se deu mal — o Ministério acabou de disparar PROIBIÇÃO RELÂMPAGO na Fronteira de Ferro:'
  ];

  var CALM_POLICY_LEADS = [
    'Nenhuma anistia temporária ou proibição relâmpago foi protocolada até o fechamento desta edição — o que, em Kravóvia, significa apenas que o Ministro ainda não tomou o primeiro café.',
    'Dia suspeitamente estável nos decretos voláteis: sem anistias relâmpago nem suspensões de última hora. Aplique os decretos fixos do mural com o rigor frio de sempre.',
    'O telex do Palácio Cinzento permaneceu calado esta madrugada. Sem liberações temporárias hoje — tudo que era proibido ontem continua proibido com juros morais hoje.',
    'Calmaria administrativa incomum na Fronteira de Ferro: zero anistias temporárias e zero proibições relâmpago publicadas. Mantenha o olho vivo no mural porque a tranquilidade nunca dura.'
  ];

  function extractPolicyLabel(entry) {
    if (!entry) return 'Item não especificado';
    if (typeof entry === 'string') return entry;
    return entry.shortLabel || entry.title || entry.name || entry.itemName || entry.label || entry.targetName || entry.categoryName || entry.category || entry.sub || entry.id || 'Mercadoria especial';
  }

  function extractExpiryText(entry, currentDay) {
    if (!entry || typeof entry !== 'object') return 'Prazo indeterminado (até o Ministro mudar de ideia)';
    if (entry.expiryLabel) return String(entry.expiryLabel);
    if (entry.expiresAt) return 'Expira em ' + entry.expiresAt;
    if (entry.expiresDay != null) {
      var diff = Number(entry.expiresDay) - currentDay;
      if (diff <= 0) return 'EXPIRA HOJE (Dia ' + entry.expiresDay + ')!';
      if (diff === 1) return 'Válido só até AMANHÃ (Dia ' + entry.expiresDay + ')!';
      return 'Válido até o Dia ' + entry.expiresDay + ' (restam ' + diff + ' dias)';
    }
    if (entry.untilDay != null) {
      var d2 = Number(entry.untilDay) - currentDay;
      if (d2 <= 0) return 'ÚLTIMO DIA DE VIGÊNCIA (Dia ' + entry.untilDay + ')!';
      return 'Em vigor até o Dia ' + entry.untilDay;
    }
    if (entry.remainingDays != null) {
      var rem = Number(entry.remainingDays);
      if (rem <= 1) return 'EXPIRA AO FIM DESTE TURNO!';
      return 'Expira em ' + rem + ' dias';
    }
    if (entry.durationDays != null) {
      return 'Duração provisória de ' + entry.durationDays + ' dia(s)';
    }
    return 'Validade temporária sujeita a revogação brusca';
  }

  function buildTempPolicyNotice(dayConfig, rng) {
    var cfg = dayConfig || {};
    var currentDay = Math.max(1, Number(cfg.day) || 1);
    var rawAmnesties = Array.isArray(cfg.tempAmnesties) ? cfg.tempAmnesties : [];
    var rawFlashBans = Array.isArray(cfg.tempFlashBans) ? cfg.tempFlashBans : [];
    var rawTimed = Array.isArray(cfg.timedItemsSample) ? cfg.timedItemsSample : [];

    var amnesties = rawAmnesties.map(function (a) {
      var title = extractPolicyLabel(a);
      var exp = extractExpiryText(a, currentDay);
      var reason = (a && typeof a === 'object' && (a.reason || a.description)) ? String(a.reason || a.description) : 'Liberação provisória autorizada pela burocracia fronteiriça.';
      return {
        badge: 'LIBERADO TEMPORARIAMENTE',
        title: title,
        expiryText: exp,
        text: title + ' — ' + reason + ' (' + exp + ').'
      };
    });

    var flashBans = rawFlashBans.map(function (b) {
      var title = extractPolicyLabel(b);
      var exp = extractExpiryText(b, currentDay);
      var reason = (b && typeof b === 'object' && (b.reason || b.description)) ? String(b.reason || b.description) : 'Confisco ou recusa imediata determinada de surpresa pelo Comitê.';
      var exc = (b && typeof b === 'object' && b.permitException) ? ' Exceção apenas com permissão: ' + String(b.permitException).toUpperCase() + '.' : ' SEM EXCEÇÃO DE PERMISSÃO.';
      return {
        badge: 'PROIBIÇÃO RELÂMPAGO',
        title: title,
        expiryText: exp,
        text: title + ' — ' + reason + exc + ' (' + exp + ').'
      };
    });

    var timedItems = rawTimed.map(function (it) {
      var isObj = it && typeof it === 'object';
      var name = extractPolicyLabel(it);
      var icon = (isObj && it.icon) ? it.icon : '📦';
      var statusRaw = isObj ? String(it.status || it.mode || it.type || '').toLowerCase() : '';
      var isAllowed = isObj && (
        it.isAmnesty === true ||
        it.temporaryAllowed === true ||
        statusRaw === 'amnesty' ||
        statusRaw === 'allowed' ||
        statusRaw === 'liberado' ||
        statusRaw === 'temp_allowed'
      );
      var isBanned = !isAllowed && (
        !isObj ||
        it.isFlashBan === true ||
        it.temporaryBanned === true ||
        statusRaw === 'banned' ||
        statusRaw === 'flash_ban' ||
        statusRaw === 'proibido' ||
        statusRaw === 'temp_banned' ||
        true
      );
      var exp = extractExpiryText(it, currentDay);
      var note = (isObj && (it.note || it.reason || it.description)) ? String(it.note || it.reason || it.description) : '';
      return {
        status: isAllowed ? 'allowed' : 'banned',
        badge: isAllowed ? 'LIBERAÇÃO COM PRAZO' : 'BLOQUEIO COM PRAZO',
        icon: icon,
        name: name,
        expiryText: exp,
        text: icon + ' ' + name + (note ? ': ' + note : '') + ' [' + exp + ']'
      };
    });

    var hasActive = amnesties.length > 0 || flashBans.length > 0 || timedItems.length > 0;
    var headline = '';
    var lead = '';
    var parts = [];

    if (amnesties.length && flashBans.length) {
      headline = 'FRONTEIRA EM CHICOTE: ANISTIA RELÂMPAGO E NOVOS BLOQUEIOS NO MESMO TURNO';
      lead = 'Para manter os inspetores permanentemente confusos, o governo liberou e proibiu mercadorias na mesma canetada.';
    } else if (amnesties.length) {
      headline = 'BRECHA NA CANCELA: GOVERNO CONCEDE LIBERAÇÃO TEMPORÁRIA COM DATA DE VALIDADE';
      lead = pick(rng, AMNESTY_QUIPS);
    } else if (flashBans.length) {
      headline = 'ALERTA NA GUARITA: PROIBIÇÃO RELÂMPAGO ENTRA EM VIGOR SEM AVISO PRÉVIO';
      lead = pick(rng, FLASH_BAN_QUIPS);
    } else if (timedItems.length) {
      headline = 'ITENS SOB CRONÔMETRO: CONFIRA OS PRAZOS DE LIBERAÇÃO E BLOQUEIO DE HOJE';
      lead = 'Mercadorias selecionadas estão operando sob regime temporário neste turno — confira a validade antes de bater o carimbo!';
    } else {
      headline = 'EXPEDIENTE DE FRONTEIRA: SEM ANISTIAS TEMPORÁRIAS HOJE (OBEDEÇA AO MURAL)';
      lead = pick(rng, CALM_POLICY_LEADS);
    }

    if (amnesties.length) {
      parts.push('LIBERAÇÕES TEMPORÁRIAS: ' + amnesties.map(function (a) { return a.text; }).join(' | '));
    }
    if (flashBans.length) {
      parts.push('PROIBIÇÕES RELÂMPAGO: ' + flashBans.map(function (b) { return b.text; }).join(' | '));
    }
    if (timedItems.length) {
      parts.push('ITENS COM PRAZO ATIVO: ' + timedItems.map(function (ti) { return ti.text; }).join(' | '));
    }
    if (!parts.length) {
      parts.push('Todos os decretos regulares do Dia ' + currentDay + ' continuam em vigor absoluto. Em caso de dúvida, desconfie do motorista — e do segundo carimbo também.');
    }

    var summaryLine = hasActive
      ? (amnesties.length + ' liberação(ões) temporária(s) • ' + flashBans.length + ' proibição(ões) relâmpago • ' + timedItems.length + ' item(ns) cronometrado(s)')
      : 'Nenhuma regra relâmpago ativa hoje — vigoram integralmente os decretos fixos do mural.';

    return {
      columnTitle: 'BOLETIM DE FRONTEIRA • DECRETOS VOLÁTEIS',
      headline: headline,
      lead: lead,
      hasActivePolicies: hasActive,
      amnesties: amnesties,
      flashBans: flashBans,
      timedItems: timedItems,
      summaryLine: summaryLine,
      body: lead + '\n\n' + parts.join('\n\n')
    };
  }

  // ==========================================================================
  // 7. SEÇÃO 5 — CARTA DO LEITOR "ESPONTÂNEO" (COM TARJA DE CENSURA)
  //    22 Remetentes × 24 Cartas × 22 Notas do Censor = 11.616
  // ==========================================================================
  var LETTER_SENDERS = [
    { t: 'Anatoli V., operário voluntário compulsório do Bloco 14', g: 'm', n: 's' },
    { t: 'Sra. Greta K., viúva preventiva de Ferrovila', g: 'f', n: 's' },
    { t: 'Mikhail S., cidadão exemplar nº 48.201-B (Kravograd)', g: 'm', n: 's' },
    { t: 'Elena R., moradora do 9º andar sem elevador (Stalinsk)', g: 'f', n: 's' },
    { t: 'Piotr D., colecionador de senhas vencidas (Setor Cinza-7)', g: 'm', n: 's' },
    { t: 'Olga M., dona de casa equipada com meio sabonete (Valkovo)', g: 'f', n: 's' },
    { t: 'Viktor B., motorista de caminhão movido a esperança (Oblast Sul)', g: 'm', n: 's' },
    { t: 'Hana Z., professora de entusiasmo aplicado (Norte-4)', g: 'f', n: 's' },
    { t: 'Boris L., aposentado desde os 79 anos (Bairro das Filas)', g: 'm', n: 's' },
    { t: 'Tatiana P., consumidora teórica de carne bovina (Kravograd)', g: 'f', n: 's' },
    { t: 'Kamil W., vizinho oficialmente satisfeito (Bloco 99-B)', g: 'm', n: 's' },
    { t: 'Nadia F., leitora assinante sob supervisão (Porto de Escória)', g: 'f', n: 's' },
    { t: 'Igor T., encanador de torneiras decorativas (Ferrovila)', g: 'm', n: 's' },
    { t: 'Marta C., campeã regional de espera em guichê (Stalinsk)', g: 'f', n: 's' },
    { t: 'Sergei K., entusiasta compulsório do inverno (Vila da Chaminé)', g: 'm', n: 's' },
    { t: 'Vera H., costureira de bandeiras desbotadas (Kravograd)', g: 'f', n: 's' },
    { t: 'Tomas G., ex-otimista em recuperação (Distrito Sul)', g: 'm', n: 's' },
    { t: 'Daria N., mãe de três dependentes não cadastrados (Norte-4)', g: 'f', n: 's' },
    { t: 'Oleg J., fiscal de paredes úmidas (Subúrbio das Sirenes)', g: 'm', n: 's' },
    { t: 'Klara V., entusiasta da sopa transparente (Valkovo)', g: 'f', n: 's' },
    { t: 'Andrei P., cidadão sem opinião registrada (Oblast Sul)', g: 'm', n: 's' },
    { t: 'Lina B., remetente espontânea de endereço provisório (Kravograd)', g: 'f', n: 's' }
  ];

  var LETTER_BODIES = [
    '“Caro Editor, escrevo para agradecer o fornecimento pontual de [CENSURADO PELO DEP. DE ALEGRIA]. Aqui no prédio estamos tão felizes que nem notamos que o telhado [REMOVIDO POR PESSIMISMO ARQUITETÔNICO] ontem à noite. Viva o Plano!”',
    '“Gostaria de perguntar respeitosamente por que o pão estatal agora tem a densidade de um tijolo e [TRECHO SUBSTITUÍDO POR: UM SABOR INESQUECÍVEL DE VITÓRIA!]. Aguardo resposta sem visitas noturnas.”',
    '“Nossa família está emocionada com o novo decreto. Em casa até choramos quando soubemos que [CENSURADO POR EXCESSO DE REALIDADE], mas depois da palestra do guarda concordamos que frio demais é coisa da nossa cabeça.”',
    '“Venho denunciar meu vizinho do 402: ontem ouvi música alegre vindo do rádio dele e suspeito que ele esteja escondendo [TARJADO A PEDIDO DA POLÍCIA SECRETA] e talvez até um queijo de verdade!”',
    '“Há três meses tento tirar segunda via do meu documento, mas na Sala 8 disseram que eu preciso provar que [CENSURADO PELO DEP. DE ALEGRIA]. Como posso assinar este papel se o próprio formulário diz que eu não existo?”',
    '“Agradeço imensamente à companhia elétrica pelos quatro minutos diários de luz. Foi tempo suficiente para encontrar minha cama e [REMOVIDO: CRÍTICA NÃO AUTORIZADA À ESCURIDÃO PATRIÓTICA].”',
    '“Parabéns ao Ministério da Economia! Antes eu tinha dinheiro e não havia nada para comprar; agora [CENSURADO POR MATEMÁTICA SUBVERSIVA], o que trouxe uma paz espiritual imensa à nossa despensa vazia.”',
    '“Senhor Editor, encontrei um rato desmaiado de fome dentro do armazém municipal. Isso não prova que [SUBSTITUÍDO POR: A LIMPEZA DO ESTADO É IMPECÁVEL!]? Por favor, não publiquem meu sobrenome.”',
    '“Estou escrevendo esta carta voluntariamente, com minha própria mão direita, enquanto dois cavalheiros muito educados de sobretudo cinza me lembram que [CENSURADO PELO DEP. DE ALEGRIA] é o melhor país da galáxia.”',
    '“Por que o ônibus da linha 7 nunca passa no ponto, mas o jornal afirma que o transporte [TARJADO POR DERROTISMO VIÁRIO]? Pergunto apenas para ajustar o horário da minha caminhada de nove quilômetros na neve.”',
    '“Quero elogiar o novo substituto estatal de café! Depois do terceiro gole perdi o paladar, a memória de terça-feira e [REMOVIDO PELO COMITÊ SANITÁRIO], ficando muito mais focad{gn:o|a|os|as} nas metas do turno.”',
    '“Ontem meu filho perguntou o que era uma banana. {gn:Como bom pai patriota|Como boa mãe patriota|Como bons pais patriotas|Como boas mães patriotas}, expliquei que [CENSURADO PELO DEP. DE ALEGRIA] é apenas propaganda decadente de Valéria do Sul e servi mais um copo de água morna.”',
    '“Solicito um esclarecimento técnico: se a inflação é negativa, por que o preço da batata [TRECHO REMOVIDO: EXCESSO DE CURIOSIDADE FINANCEIRA]? Juro que pergunto com o maior entusiasmo cívico possível.”',
    '“Aquece o coração ver a nova estátua de 80 metros do Líder sendo inaugurada exatamente enquanto a caldeira do hospital [CENSURADO POR FALTA DE ESPÍRITO MONUMENTAL]. Prioridades impecáveis!”',
    '“Venho informar que perdi meu cupom de sabão na enxurrada que o boletim oficial chamou de [SUBSTITUÍDO POR: BRISA SECA DE VERÃO]. Posso tomar banho apenas lendo o editorial de segunda?”',
    '“Fui parad{gn:o|a|os|as} por um guarda porque minha expressão facial parecia ‘insuficientemente radiante’. Prometo treinar o sorriso no espelho — assim que [CENSURADO PELO DEP. DE ALEGRIA] devolverem o espelho que confiscaram.”',
    '“Parabéns aos médicos do posto municipal! Entrei com dor de dente e saí sem o dente, sem o casaco e [REMOVIDO POR INGRATIDÃO HOSPITALAR]. Atendimento realmente inesquecível!”',
    '“É verdade que o governo vai tributar suspiros acima de dois segundos? Meu sogro tem asma e estamos preocupados com [TARJADO: DÚVIDA TRIBUTÁRIA INCONVENIENTE]. Desde já, adoramos pagar impostos.”',
    '“Acompanho A Voz de Kravóvia todos os dias. Gosto especialmente quando vocês desmentem aquilo que [CENSURADO PELO DEP. DE ALEGRIA] acabou de acontecer bem na frente da minha janela.”',
    '“Quero agradecer ao Inspetor da Fronteira que confiscou o presunto do meu cunhado de Ostmark. Ele ficou furioso, mas nós sabemos que [SUBSTITUÍDO POR: GORDURA ESTRANGEIRA CORROMPE A ALMA!].”',
    '“Escrevo do escuro para aplaudir o racionamento de lâmpadas. Sem enxergar o prato do jantar, a ração oficial [CENSURADO PELO DEP. DE ALEGRIA] parece quase comestível!”',
    '“Se o Supremo Líder inventou a agricultura, a siderurgia e o tempo bom, por que hoje cedo [REMOVIDO POR HERESIA METEOROLÓGICA]? Assino abaixo tremendo de frio — quer dizer, de emoção patriótica.”',
    '“Sugiro ao Comitê que crie uma fila para entrar na fila principal, pois ultimamente as pessoas estão chegando cedo demais e [TARJADO PELO DEPARTAMENTO DE ORDEM]. Obrigado pela atenção!”',
    '“Gostaria de corrigir uma carta anterior minha em que reclamei do aquecimento. Após uma conversa esclarecedora no porão da delegacia, percebi que [CENSURADO PELO DEP. DE ALEGRIA] e nunca estive tão quentinh{gn:o|a|os|as}!”'
  ];

  var CENSOR_NOTES = [
    'Nota do Censor: {gn:O|A|Os|As} remetente já foi encaminhad{gn:o|a|os|as} ao Spa de Reeducação de Norte-4 para tratar sua falta crônica de entusiasmo.',
    'Nota da Redação: Corrigimos os erros de ortografia e de opinião {gn:do leitor|da leitora|dos leitores|das leitoras}. {Pron} nos agradece antecipadamente.',
    'Nota do Censor: Agradecemos a carta! Uma viatura simpática já saiu para entregar a resposta pessoalmente às 03h da manhã.',
    'Nota da Redação: O trecho removido continha 14% de realidade bruta, muito acima do limite sanitário permitido em Kravóvia.',
    'Nota do Censor: Curiosamente, {gn:este leitor|esta leitora|estes leitores|estas leitoras} nunca existiu — e agora existe menos ainda.',
    'Nota da Redação: {gn:O|A|Os|As} remetente ganhou uma assinatura vitalícia do nosso jornal e 18 meses de férias educativas nas minas de sal.',
    'Nota do Censor: Parabéns {gn:ao cidadão|à cidadã|aos cidadãos|às cidadãs} pela sinceridade! Ela serviu de prova material no processo nº 85/991.',
    'Nota da Redação: Informamos que o vizinho mencionado também enviou uma carta denunciando {gn:o|a|os|as} remetente. Ambos foram premiados com a mesma cela.',
    'Nota do Censor: A tarja preta foi aplicada com tinta 100% nacional para preservar a saúde mental dos demais leitores.',
    'Nota da Redação: Caso {gn:o leitor|a leitora|os leitores|as leitoras} ainda tenha dúvidas, recomendamos não colocá-las no papel nem em voz alta.',
    'Nota do Censor: Editamos apenas as frases que poderiam fazer um estrangeiro pensar que não estamos radiantes.',
    'Nota da Redação: Em respeito à privacidade {gn:do|da|dos|das} remetente, confiscamos seu endereço, sua máquina de escrever e seus móveis.',
    'Nota do Censor: Carta aprovada por unanimidade após a remoção de 78% das palavras originais.',
    'Nota da Redação: O Departamento de Alegria informa que {gn:o|a|os|as} remetente já está sorrindo continuamente sob supervisão médica.',
    'Nota do Censor: Lembrete amigo — toda carta enviada à redação automaticamente autoriza revista domiciliar gratuita.',
    'Nota da Redação: A resposta oficial do Ministério é "NÃO", seguida de uma taxa administrativa de ₵ 80 pelo papel do selo.',
    'Nota do Censor: Apreciamos o senso de humor {gn:do leitor|da leitora|dos leitores|das leitoras}; {pron} poderá testá-lo com a plateia entusiasmada da Pedreira Sul.',
    'Nota da Redação: O texto original era longo demais, então mantivemos apenas os adjetivos compatíveis com o orçamento.',
    'Nota do Censor: Para sua segurança, não tente ler o que está sob a tarja preta contra a luz da janela.',
    'Nota da Redação: {gn:O|A|Os|As} remetente ligou há pouco (com voz trêmula de alegria) pedindo para retirar a pergunta e dobrar os elogios.',
    'Nota do Censor: Arquivado na pasta "Cidadãos Que Pensam Demais Depois do Jantar".',
    'Nota da Redação: Nossa coluna é 100% democrática — qualquer cidadão pode escrever o que quisermos publicar.'
  ];

  // ==========================================================================
  // 8. SEÇÃO 6A — PREVISÃO DO TEMPO MENTIROSA (CONTRADIZ dayConfig.weather!)
  // ==========================================================================
  var WEATHER_LIES = {
    cinza: [
      {
        headline: 'CÉU AZUL-TURQUESA E LUMINOSIDADE DE CARIBE EM TODO O PAÍS!',
        forecast: 'O tom chumbo sobre Kravograd é na verdade excesso de brilho solar filtrado pelo patriotismo atmosférico. Óculos escuros recomendados (mas proibidos sem licença).',
        fakeTemp: '27°C (sensação oficial: 31°C)',
        advisory: 'Quem descrever o céu como "cinza" será autuado por daltonismo contrarrevolucionário.'
      },
      {
        headline: 'ARCO-ÍRIS TRIPLO SOBRE AS CHAMINÉS DE FERROVILA!',
        forecast: 'A névoa metálica que paira sobre as praças foi oficialmente reclassificada como "bruma dourada de prosperidade industrial". Dia perfeito para piqueniques imaginários.',
        fakeTemp: '25°C sem nuvens',
        advisory: 'Tosse persistente ao ar livre deve ser reportada como alergia a ideias ocidentais.'
      },
      {
        headline: 'SOL RADIANTE AQUECE AS FILAS DO PÃO NESTA MANHÃ!',
        forecast: 'Embora a luz natural não ultrapasse o nível de um porão às 18h, os instrumentos do Ministério garantem visibilidade paradisíaca até o horizonte.',
        fakeTemp: '28°C tropicais',
        advisory: 'Desligue as lâmpadas domésticas em homenagem ao sol invisível.'
      },
      {
        headline: 'DIA PRIMAVERIL SEM UM ÚNICO FIAPO DE FULIGEM NO AR!',
        forecast: 'As partículas cinzentas que caem sobre os casacos são pólen de flores patrióticas produzidas diretamente pela siderúrgica central.',
        fakeTemp: '24°C amenos',
        advisory: 'Evite olhar para cima por mais de cinco segundos sem sorrir.'
      },
      {
        headline: 'BRISA LITORÂNEA SOPRA SOBRE AS PLANÍCIES DE KRAVÓVIA!',
        forecast: 'Mesmo estando a 600 quilômetros do mar e sob céu de concreto molhado, o boletim confirma brisa salgada e clima de balneário.',
        fakeTemp: '26°C ensolarados',
        advisory: 'Agasalhos pesados serão vistos como boicote à narrativa climática.'
      },
      {
        headline: 'RECORDES DE CLARIDADE OFUSCAM ATÉ OS HOLOFOTES DA FRONTEIRA!',
        forecast: 'A escuridão diurna observada pelos motoristas resulta apenas do contraste extremo com o futuro luminoso da República.',
        fakeTemp: '29°C secos',
        advisory: 'Não acredite nos seus olhos; consulte sempre a tabela do rádio estatal.'
      }
    ],
    neblina: [
      {
        headline: 'VISIBILIDADE CRISTALINA DE 45 QUILÔMETROS EM TODA A FRONTEIRA!',
        forecast: 'O ar nunca esteve tão transparente. Se você não consegue enxergar o próprio para-choque ou a mão estendida à frente do rosto, o problema é falta de visão política.',
        fakeTemp: '23°C límpidos',
        advisory: 'Motoristas que baterem no poste invisível pagarão pelo poste e pela mentira.'
      },
      {
        headline: 'CÉU COMPLETAMENTE LIMPO PERMITE VER ATÉ A CAPITAL A OLHO NU!',
        forecast: 'A parede branca impenetrável que engoliu o posto fronteiriço é mera ilusão óptica espalhada por rádios clandestinos de Morávia.',
        fakeTemp: '22°C cristalinos',
        advisory: 'O uso de farol de neblina está sob investigação por derrotismo luminoso.'
      },
      {
        headline: 'ATMOSFERA TRANSPARENTE BATE RECORDE HISTÓRICO DE NITIDEZ!',
        forecast: 'Meteorologistas oficiais olharam pela janela fechada do subsolo e asseguraram que não há vestígio de cerração em todo o território.',
        fakeTemp: '25°C claros',
        advisory: 'Se um caminhão surgir do nada a um metro da cancela, finja que você já o via há meia hora.'
      },
      {
        headline: 'BRILHO SOLAR PENETRA CADA ESQUINA SEM NENHUMA NÉVOA!',
        forecast: 'A umidade branca que encharca os formulários na mesa do inspetor foi declarada "aroma fresco de montanha" por portaria urgente.',
        fakeTemp: '24°C secos',
        advisory: 'Cidadãos perdidos na própria calçada serão multados por turismo não autorizado.'
      },
      {
        headline: 'HORIZONTE DESIMPEDIDO PROMETE TARDE PERFEITA PARA DESFILES!',
        forecast: 'Embora ninguém consiga distinguir um ônibus de uma vaca a três metros de distância, o céu oficial permanece azul-cobalto sem interferências.',
        fakeTemp: '26°C radiantes',
        advisory: 'Ouvir vozes saindo do branco absoluto é normal; apenas peça o passaporte.'
      },
      {
        headline: 'ZERO NEBLINA CONFIRMADO PELO INSTITUTO DE CEGUEIRA SELETIVA!',
        forecast: 'As nuvens baixas que invadiram a guarita são na verdade algodão doce atmosférico enviado pelo sucesso do setor agrícola.',
        fakeTemp: '21°C ensolarados',
        advisory: 'Proibido comentar que "não dá para ver nada" perto de fiscais.'
      }
    ],
    chuva: [
      {
        headline: 'SECA ENSOLARADA E TARDE SECA DE DESERTO EM KRAVÓVIA!',
        forecast: 'Os 40 centímetros de água barrenta correndo pela avenida não são chuva: trata-se de irrigação gratuita e generosa do Ministério da Agricultura.',
        fakeTemp: '30°C sem chuva',
        advisory: 'Guarda-chuvas abertos serão confiscados como propaganda pessimista.'
      },
      {
        headline: 'ZERO POR CENTO DE CHANCE DE CHUVA DURANTE TODO O EXPEDIENTE!',
        forecast: 'Os trovões ensurdecedores e o dilúvio horizontal sobre a fronteira são efeitos sonoros de celebração em homenagem ao 42º aniversário do Comitê.',
        fakeTemp: '29°C ensolarados',
        advisory: 'Quem chegar encharcado ao trabalho deverá justificar onde arrumou tanta água.'
      },
      {
        headline: 'SOL DE RACHAR MAMONA SECA O ASFALTO EM MINUTOS!',
        forecast: 'Seus sapatos estão cheios de água apenas por excesso de suor patriótico. O pluviômetro oficial (guardado dentro de uma gaveta) registrou 0,0 mm.',
        fakeTemp: '32°C áridos',
        advisory: 'Barcos improvisados na Praça Central serão tributados como iates de luxo.'
      },
      {
        headline: 'DIA DE PRAIA: NENHUMA GOTA PREVISTA ATÉ O FIM DO MÊS!',
        forecast: 'A tempestade torrencial que arrancou a placa do posto é oficialmente classificada como "orvalho entusiasmado de baixíssima intensidade".',
        fakeTemp: '28°C tropicais',
        advisory: 'A tinta borrada nos documentos molhados continua valendo multa por rasura.'
      },
      {
        headline: 'CLIMA SECO FAVORECERÁ SECAGEM DE ROUPAS AO AR LIVRE!',
        forecast: 'Basta pendurar o casaco sob o aguaceiro bíblico e acreditar firmemente no boletim das 07h; a umidade desaparecerá por força de decreto.',
        fakeTemp: '27°C estáveis',
        advisory: 'Goteiras no teto da guarita agora contam como benefício hídrico no salário.'
      },
      {
        headline: 'ESTIAGEM DE VERÃO EXIGE ECONOMIA DE ÁGUA EM TODO O PAÍS!',
        forecast: 'Enquanto bueiros transbordam pela cidade, o governo pede que ninguém desperdice a poça dentro da própria sala.',
        fakeTemp: '31°C ensolarados',
        advisory: 'Proibido nadar até o ponto de ônibus sem touca cinza regulamentar.'
      }
    ],
    noturno: [
      {
        headline: 'MEIO-DIA RADIANTE ÀS 02H15 DA MADRUGADA POR DECRETO SOLAR!',
        forecast: 'O Conselho Supremo revogou temporariamente a noite para elevar a produtividade dos turnos. O breu lá fora é apenas uma sombra passageira de um pássaro muito grande.',
        fakeTemp: '26°C ao sol',
        advisory: 'Bocejar no turno noturno viola o Artigo 14 da Lei de Luminosidade Compulsória.'
      },
      {
        headline: 'SOL A PINO ILUMINA O POSTO FRONTEIRIÇO DURANTE TODA A MADRUGADA!',
        forecast: 'Caso os holofotes apaguem e você só veja estrelas no céu negro, lembre-se: a astronomia kravoviana provou que a lua é apenas o sol trabalhando em modo econômico.',
        fakeTemp: '24°C diurnos',
        advisory: 'Dormir durante a madrugada sem salvo-conduto está sujeito a desconto no pão.'
      },
      {
        headline: 'MANHÃ CLARA E CHEIA DE PÁSSAROS CANTANDO ÀS TRÊS DA MATINA!',
        forecast: 'Os uivos ouvidos perto do arame farpado são sabiás patrióticos saudando o amanhecer antecipado pelo fuso horário ideológico do Partido.',
        fakeTemp: '25°C luminosos',
        advisory: 'Lanternas só devem ser acesas para admirar a eficiência da escuridão.'
      },
      {
        headline: 'CLARIDADE SOLAR RECORDISTA ENCERRA A ERA DAS TREVAS EM KRAVÓVIA!',
        forecast: 'O Ministério de Energia informa que os postes apagados da rodovia foram desligados porque o brilho moral da fronteira já ilumina suficientemente o asfalto.',
        fakeTemp: '27°C claros',
        advisory: 'Tropeçar no escuro configura descuido voluntário com patrimônio corporal do Estado.'
      },
      {
        headline: 'TARDE ENSOLARADA PROLONGADA ATÉ O AMANHECER!',
        forecast: 'Para evitar gastos com lâmpadas, o relógio oficial da capital permanecerá fixo às 14h00 até que o sol real apareça e pare de envergonhar o boletim.',
        fakeTemp: '28°C agradáveis',
        advisory: 'Morcegos sobrevoando a cabine são oficialmente classificados como andorinhas noturnas.'
      },
      {
        headline: 'DIA PERFEITO PARA BRONZEAR-SE SOB A LUA NOVA!',
        forecast: 'Graças ao novo calendário solar do Comitê, a escuridão total desta noite oferece excelente absorção de vitamina D burocrática.',
        fakeTemp: '23°C radiantes',
        advisory: 'Qualquer sombra se movendo perto da cancela provavelmente só quer elogiar seu turno.'
      }
    ],
    neve: [
      {
        headline: 'CALOR TROPICAL DE 33°C ATINGE KRAVÓVIA — USE ROUPAS LEVES!',
        forecast: 'Os dois metros de gelo bloqueando as portas não são neve: trata-se de confete climático branco lançado pela natureza em aplauso ao Plano Quinquenal.',
        fakeTemp: '33°C (verão pleno)',
        advisory: 'Quem bater os dentes de frio será multado por derrotismo térmico.'
      },
      {
        headline: 'ONDA DE CALOR AMAZÔNICO DERRETE RECORDES EM TODA A FRONTEIRA!',
        forecast: 'A nevasca uivante de -18°C foi desmentida categoricamente pelo gabinete aquecido do Ministro, que olhou para a lareira e confirmou tempo abafado.',
        fakeTemp: '34°C escaldantes',
        advisory: 'Dedo roxo por congelamento é sinal oficial de alta circulação patriótica.'
      },
      {
        headline: 'VERÃO ANTECIPADO DISPENSA AQUECIMENTO E LENHA EM TODOS OS BLOCOS!',
        forecast: 'Os pingentes de gelo pendurados no bigode dos guardas são apenas enfeites sazonais. A caldeira municipal permanecerá desligada por excesso de calor ambiente.',
        fakeTemp: '31°C abafados',
        advisory: 'Fogueiras improvisadas no pátio serão tributadas como churrasco burguês.'
      },
      {
        headline: 'BRISA QUENTE DO SUL TRANSFORMA KRAVÓVIA EM RESORT DE VERÃO!',
        forecast: 'A tempestade branca que soterrou três tratores foi renomeada para "poeira refrescante de alto verão" para não assustar os gráficos da colheita.',
        fakeTemp: '30°C tropicais',
        advisory: 'Proibido congelar em serviço sem entregar o turno ao substituto.'
      },
      {
        headline: 'SOL ESCALDANTE RECOMENDA SOMBRA E ÁGUA FRESCA NA GUARITA!',
        forecast: 'O fato de a água do balde ter virado um bloco de granito sólido prova apenas que nossa água estatal tem consistência superior à dos países vizinhos.',
        fakeTemp: '35°C de verão',
        advisory: 'Casacos de pele grossa serão confiscados para evitar insolação ideológica.'
      },
      {
        headline: 'TERMOSTATO OFICIAL CRAVA PRIMAVERA QUENTE NO MEIO DA NEVASCA!',
        forecast: 'Especialistas explicaram que o frio extremo sentido pela população é meramente psicológico — e o psicólogo estatal só atende em julho.',
        fakeTemp: '29°C amenos',
        advisory: 'Se o carimbo congelar no papel, bata com mais convicção revolucionária.'
      }
    ]
  };

  // ==========================================================================
  // 9. SEÇÃO 6B — CLASSIFICADOS BIZARROS (56 MANUAIS + 4.032 COMBINATÓRIOS)
  //    Trios únicos: C(56, 2) × 4.032 = 1.540 × 4.032 = 6.209.280 trios!
  // ==========================================================================
  var CLASSIFIEDS_HANDCRAFTED = [
    { category: 'TROCO', title: 'Sapatos com personalidade', text: 'Troco dois sapatos do pé esquerdo (nº 41 e nº 44) por qualquer coisa que não me faça andar em círculos. Tratar no Bloco 12.' },
    { category: 'VENDO', title: 'Rádio de uma nota só', text: 'Vendo rádio estatal 1976 em perfeito estado: só pega a estação oficial e não desliga nem com martelada. Preço simbólico.' },
    { category: 'EMPREGO', title: 'Procura-se aplaudidor resistente', text: 'Repartição contrata cidadão com palmas firmes para comícios de 6 horas. Exige-se sorriso indolor e zero histórico de câimbra.' },
    { category: 'ALUGA-SE', title: 'Quarto com vista exclusiva', text: 'Aluga-se cômodo de 3m² sem janela, sem pia e com goteira ritmada. Ideal para quem aprecia minimalismo forçado.' },
    { category: 'PERDIDO', title: 'Entusiasmo extraviado', text: 'Perdi meu entusiasmo cívico perto da fila do açougue na terça. Gratifica-se quem devolver antes da visita do inspetor.' },
    { category: 'VENDO', title: 'Relógio pessimista', text: 'Vendo relógio de parede que atrasa 20 minutos por hora — excelente para prolongar o almoço sem infringir o ponto.' },
    { category: 'TROCO', title: 'Enciclopédia atualizada', text: 'Troco coleção de 12 volumes de História de Kravóvia (84% das páginas arrancadas por decretos recentes) por meia dúzia de ovos.' },
    { category: 'SERVIÇOS', title: 'Guarda de fila profissional', text: 'Fico na sua fila por até 14 horas seguidas! Experiência em filas de pão, carimbo, sabão e filas que ninguém sabe para que servem.' },
    { category: 'CORAÇÃO SOLITÁRIO', title: 'Romance sob vigilância', text: 'Operário de 38 anos, dono de um casaco quase inteiro e dois cupons de batata, busca companheira que não tenha parentes na Polícia Secreta.' },
    { category: 'VENDO', title: 'Casaco de inverno leve', text: 'Vendo sobretudo estatal 1983: pesa 9 quilos, esquenta 0 graus e serve como escudo improvisado contra granizo.' },
    { category: 'PROCURA-SE', title: 'Testemunha de existência', text: 'Preciso de três cidadãos vivos dispostos a jurar no cartório que eu não morri em 1981. Pago com sopa rala e gratidão eterna.' },
    { category: 'ALUGA-SE', title: 'Vaga em fila nobre', text: 'Repasso 4º lugar na fila de requerimento de lâmpada (iniciada em outubro). Motivo: desisti de enxergar à noite.' },
    { category: 'VENDO', title: 'Automóvel de colecionador', text: 'Vendo sedã Krav-62: motor não pega, portas não abrem, mas buzina funciona maravilhosamente quando empurrado ladeira abaixo.' },
    { category: 'TROCO', title: 'Pombo discreto', text: 'Troco pombo doméstico muito silencioso (nunca trabalhou para Valéria, juro!) por duas velas de cera e um maço de fósforos.' },
    { category: 'EMPREGO', title: 'Vaga para otimista júnior', text: 'Departamento Estatístico busca jovem que não saiba dividir nem fazer cara de espanto diante de gráficos impossíveis.' },
    { category: 'ACHADOS', title: 'Dignidade na calçada', text: 'Encontrada pequena porção de dignidade perto da Sala de Protocolos. Não reclamada em 24h será incinerada conforme regulamento.' },
    { category: 'SERVIÇOS', title: 'Aulas de rosto neutro', text: 'Ensino em 3 aulas a manter expressão perfeitamente indecifrável diante de guardas, síndicos e parentes delatores.' },
    { category: 'VENDO', title: 'Panela blindada', text: 'Vendo panela estatal de ferro fundido: queima a comida em 12 segundos mas sobrevive a queda do 8º andar.' },
    { category: 'CORAÇÃO SOLITÁRIO', title: 'Viúva bem relacionada', text: 'Senhora discreta com acesso a um aquecedor que funciona às quintas procura cavalheiro que saiba consertar torneira sem inundar o andar.' },
    { category: 'TROCO', title: 'Retrato oficial emoldurado', text: 'Troco retrato sorridente do Ministro (obrigatório em salas acima de 6m²) por um igual, porém um pouco menos julgador.' },
    { category: 'PROCURA-SE', title: 'Botão cinza nº 4', text: 'Perdi um botão do uniforme na cancela. Quem achar, por favor devolva — já levei duas advertências por "assimetria rebelde".' },
    { category: 'VENDO', title: 'Lâmpada decorativa', text: 'Vendo lâmpada queimada de 1979. Não ilumina nada, mas engana perfeitamente a vistoria do síndico.' },
    { category: 'ALUGA-SE', title: 'Porão silencioso', text: 'Alugo porão úmido ideal para guardar beterrabas ou suspirar longe das paredes finas do Bloco 99-B.' },
    { category: 'SERVIÇOS', title: 'Caligrafia burocrática', text: 'Preencho formulários de 18 páginas com letra tão ilegível que o fiscal aprova só para não ter trabalho de ler.' },
    { category: 'TROCO', title: 'Bota de inverno tamanho 46', text: 'Troco bota gigante onde cabem dois pés pequenos e um cachorro quente (frio) por par de meias sem ventilação involuntária.' },
    { category: 'VENDO', title: 'Manual de jardinagem', text: 'Vendo livro "Como Cultivar Nabo em Asfalto Úmido" — 4 páginas, sendo 3 de elogios ao Comitê Agrário.' },
    { category: 'EMPREGO', title: 'Carimbador substituto', text: 'Precisa-se de braço direito musculoso para bater 800 carimbos por hora em pedidos que serão negados na sala ao lado.' },
    { category: 'CORAÇÃO SOLITÁRIO', title: 'Amor sem burocracia', text: 'Contador de 44 anos busca alma gêmea para dividir aluguel, cobertor e a culpa caso a auditoria bata na porta.' },
    { category: 'PERDIDO', title: 'Gato ideologicamente confuso', text: 'Sumiu gato malhado chamado "Comitê". Responde apenas ao barulho de lata abrindo e desconfia de uniformes.' },
    { category: 'VENDO', title: 'Televisor de uma cena', text: 'Vendo TV branco-e-preto com a imagem do apresentador queimada permanentemente na tela. Funciona mesmo fora da tomada!' },
    { category: 'TROCO', title: 'Cupom de carne lendário', text: 'Troco três cupons oficiais de bife (válidos no dia em que houver vaca) por uma lata real de sardinha amassada.' },
    { category: 'SERVIÇOS', title: 'Desentupidor filosófico', text: 'Desentupo pias, ralos e processos travados desde 1982. Aceito pagamento em nabos, sabão ou segredos do síndico.' },
    { category: 'VENDO', title: 'Cadeira quase nivelada', text: 'Vendo cadeira de madeira com três pernas originais e um livro proibido calçando a quarta (livro vai embrulhado).' },
    { category: 'PROCURA-SE', title: 'Bateria com sinal de vida', text: 'Compro pilha usada que ainda faça um relógio andar pelo menos até sexta-feira. Dispenso pilhas recheadas de gesso.' },
    { category: 'ALUGA-SE', title: 'Espaço em varal coletivo', text: 'Subloco 60 centímetros de arame no terraço em dias sem neve (aproximadamente 4 dias por ano). Exige fiador.' },
    { category: 'VENDO', title: 'Termômetro otimista', text: 'Vendo termômetro estatal travado em 26°C. Ótimo para exibir na janela e evitar multas por pessimismo climático.' },
    { category: 'TROCO', title: 'Chaleira que assobia em ré menor', text: 'Troco chaleira melancólica (já quase me rendeu processo por tristeza sonora) por caneca de lata silenciosa.' },
    { category: 'EMPREGO', title: 'Motorista de carro de som', text: 'Vaga para dirigir furgão tocando o mesmo discurso em volume máximo. Protetor auricular não fornecido por ser considerado desrespeito.' },
    { category: 'SERVIÇOS', title: 'Tradução de decretos', text: 'Traduzo portarias de 12 páginas do Ministério para a frase real de três palavras: "Agora está proibido". Preço justo.' },
    { category: 'CORAÇÃO SOLITÁRIO', title: 'Encontro à luz de vela', text: 'Bibliotecária romântica (porque cortaram a luz há 10 dias) procura cavalheiro com isqueiro funcional e conversas seguras.' },
    { category: 'VENDO', title: 'Mala sem fundo falso', text: 'Vendo mala de papelão prensado 100% honesta: o fundo simplesmente caiu sozinho ontem. Excelente para revistas rápidas na fronteira.' },
    { category: 'TROCO', title: 'Par de óculos de grau aleatório', text: 'Troco óculos encontrados no ônibus (deixam tudo em dobro, inclusive o salário!) por gorro de lã sem traças.' },
    { category: 'ACHADOS', title: 'Carimbo suspeito', text: 'Encontrado carimbo "APROVADO SEM LER" no banheiro da prefeitura. Devolvo ao dono mediante troca por aprovação de um papelzinho meu.' },
    { category: 'VENDO', title: 'Sabonete multiuso', text: 'Vendo barra de sabão estatal 1984: não faz espuma, mas afia facas e serve perfeitamente como peso de papel.' },
    { category: 'PROCURA-SE', title: 'Parente no Ministério', text: 'Procuro primo distante trabalhando em qualquer guichê público para reatar laços familiares imediatamente. Trago bolo de beterraba.' },
    { category: 'ALUGA-SE', title: 'Canto perto do cano quente', text: 'Alugo 1m² encostado na tubulação da caldeira (quente às terças pares). Proibido roncar ou comentar economia.' },
    { category: 'SERVIÇOS', title: 'Aplauso sob encomenda', text: 'Grupo familiar de cinco pessoas comparece a inaugurações de buracos e estátuas. Aplauso vigoroso com lágrimas opcionais.' },
    { category: 'VENDO', title: 'Pneu careca filosófico', text: 'Vendo pneu tão liso que reflete o céu cinzento. Ideal para balanço infantil ou decoração de quintal industrial.' },
    { category: 'TROCO', title: 'Disco de marchas animadas', text: 'Troco vinil "Sucessos do 4º Plano Quinquenal" (riscado exatamente na parte mais longa) por qualquer coisa que não faça barulho.' },
    { category: 'EMPREGO', title: 'Fiscal de sombras', text: 'Prefeitura contrata inspetor para verificar se os postes quebrados continuam fazendo sombra no ângulo regulamentar.' },
    { category: 'VENDO', title: 'Guarda-chuva esqueleto', text: 'Vendo estrutura metálica de guarda-chuva (tecido fugiu na ventania). Ótimo para apontar problemas que ninguém vai resolver.' },
    { category: 'CORAÇÃO SOLITÁRIO', title: 'Parceria pragmática', text: 'Cidadão calmo com ficha quase limpa procura parceira para entrar na fila em dupla e revezar a ida ao banheiro.' },
    { category: 'TROCO', title: 'Lata de conserva misteriosa', text: 'Troco lata sem rótulo de 1978 (pode ser ervilha, pode ser graxa) por dois pães duros ou um abridor que não quebre.' },
    { category: 'SERVIÇOS', title: 'Remoção de sarcasmo', text: 'Reviso suas cartas, requerimentos e desculpas médicas removendo qualquer ironia acidental antes da entrega ao censor.' },
    { category: 'VENDO', title: 'Despertador implacável', text: 'Vendo despertador soviético cujo toque parece sirene de ataque aéreo. Acorda você, o prédio inteiro e o cachorro do bairro vizinho.' },
    { category: 'AVISO ÚTIL', title: 'Curso de paciência infinita', text: 'Aulas gratuitas todas as manhãs no Guichê 3 da Alfândega. Traga banquinho, casaco grosso e nenhuma expectativa de atendimento.' }
  ];

  // Gerador combinatório de classificados de Permuta & Mercado Cinzento:
  // 16 ofertas × 18 itens × 14 condições/contatos = 4.032 anúncios únicos!
  var CLASSIFIED_COMBO_OFFERS = [
    { cat: 'TROCO', verb: 'Troco urgentemente', titlePrefix: 'Permuta urgente:' },
    { cat: 'VENDO', verb: 'Vendo sem garantia', titlePrefix: 'Oportunidade:' },
    { cat: 'TROCO', verb: 'Permuto discretamente', titlePrefix: 'Troca discreta:' },
    { cat: 'VENDO', verb: 'Passo adiante hoje', titlePrefix: 'Desapego cívico:' },
    { cat: 'PROCURA-SE', verb: 'Procuro desesperadamente', titlePrefix: 'Busca urgente:' },
    { cat: 'TROCO', verb: 'Aceito trocar', titlePrefix: 'Negócio de bairro:' },
    { cat: 'VENDO', verb: 'Liquido por mudança súbita', titlePrefix: 'Liquidação:' },
    { cat: 'TROCO', verb: 'Ofereço em troca justa', titlePrefix: 'Escambo oficial:' },
    { cat: 'ALUGA-SE', verb: 'Alugo por hora', titlePrefix: 'Locação rara:' },
    { cat: 'VENDO', verb: 'Despacho a preço de amigo', titlePrefix: 'Oferta única:' },
    { cat: 'PROCURA-SE', verb: 'Compro sem fazer perguntas', titlePrefix: 'Compra sigilosa:' },
    { cat: 'TROCO', verb: 'Negocio sem nota', titlePrefix: 'Permuta rápida:' },
    { cat: 'VENDO', verb: 'Cedo mediante gratidão', titlePrefix: 'Cessão rara:' },
    { cat: 'TROCO', verb: 'Entrego em mãos', titlePrefix: 'Troca direta:' },
    { cat: 'ALUGA-SE', verb: 'Empresto com caução', titlePrefix: 'Empréstimo:' },
    { cat: 'VENDO', verb: 'Repasso antes da vistoria', titlePrefix: 'Última chance:' }
  ];

  var CLASSIFIED_COMBO_ITEMS = [
    { short: 'fogareiro fumacento', full: 'um fogareiro a querosene que faz mais fumaça que a usina' },
    { short: 'lata de carne duvidosa', full: 'três latas de carne estatal sem data de fabricação legível' },
    { short: 'bicicleta sem freio', full: 'uma bicicleta de ferro maciço sem freio mas com campainha patriótica' },
    { short: 'casaco de três mangas', full: 'um casaco da cooperativa com erro de fábrica e bolso costurado por fora' },
    { short: 'rádio com chiado fixo', full: 'um rádio de mesa que só sintoniza discursos de 1974 e estática' },
    { short: 'pilha de formulários', full: 'um lote de 40 formulários em branco já pré-carimbados como "INDEFERIDO"' },
    { short: 'meio saco de carvão', full: 'meio saco de carvão úmido com excelente potencial decorativo' },
    { short: 'par de galochas furadas', full: 'um par de galochas resistentes que deixam a água sair tão rápido quanto entra' },
    { short: 'aquecedor a fé', full: 'um aquecedor elétrico que não esquenta a sala, mas acende uma luzinha laranja acolhedora' },
    { short: 'garrafa térmica gelada', full: 'uma garrafa térmica que transforma chá fervendo em água fria em seis minutos' },
    { short: 'ferro de passar pesado', full: 'um ferro de passar de 7 quilos que amassa a roupa definitivamente' },
    { short: 'cadeado sem chave', full: 'um cadeado reforçado (fechado permanentemente, mas impõe respeito na porta)' },
    { short: 'espelho embaçado', full: 'um espelho ligeiramente ondulado que faz o inspetor parecer mais simpático' },
    { short: 'coleção de nabos raros', full: 'um caixote de nabos de inverno duros o bastante para calçar caminhão' },
    { short: 'lâmpada piscante', full: 'uma lâmpada de 15 watts que pisca em código Morse involuntário' },
    { short: 'travesseiro de serragem', full: 'um travesseiro ortopédico recheado com serragem de pinho e esperança' },
    { short: 'maleta de burocrata', full: 'uma pasta executiva vazia, porém pesada o bastante para fingir importância' },
    { short: 'bússola que aponta ao Palácio', full: 'uma bússola patriótica que sempre aponta para o gabinete do Ministro em vez do Norte' }
  ];

  var CLASSIFIED_COMBO_TERMS = [
    'Aceito meia barra de sabão ou dois cupons de pão. Tratar atrás da banca sem olhar para os lados.',
    'Troco por qualquer alimento que não tenha gosto de papelão. Dispenso curiosos e fiscais.',
    'Pagamento em créditos estatais ou três horas guardando meu lugar na fila do posto.',
    'Interessados devem assobiar o hino em tom baixo perto do poste quebrado da Praça Sul.',
    'Não aceito devolução, recibo nem perguntas sobre a procedência. Tratar com Sr. Boris.',
    'Negocio também por par de meias secas ou vela com pavio acima de dois centímetros.',
    'Retirar após as 18h no Bloco 14 — bata duas vezes e finja que veio cobrar o condomínio.',
    'Aberto a propostas envolvendo café real, fósforos funcionais ou boas notícias (estas últimas em falta).',
    'Exijo discrição absoluta: minha esposa e o síndico acham que isso foi confiscado ano passado.',
    'Aceito permuta por dicionário antigo com as páginas proibidas ainda coladas discretamente.',
    'Tratar pessoalmente na Estação Sem Trilhos — estarei usando casaco cinza (igual a todo mundo).',
    'Preço negociável se o comprador trouxer uma caneta que escreva sem precisar esquentar no isqueiro.',
    'Levo até a esquina desde que não haja blitz de peso ou revista de bolsa no quarteirão.',
    'Motivo: vou passar uma temporada involuntária em Norte-4 e não cabe na mochila.'
  ];

  // ==========================================================================
  // 10. SEÇÃO 6C — HORÓSCOPO ESTATAL UNIFICADO
  // ==========================================================================
  var HOROSCOPE_PREDICTIONS = [
    'Os astros alinhados ao Comitê Central indicam um dia excelente para trabalhar dobrado, não fazer perguntas e agradecer pelo frio moderado.',
    'Marte em conjunção com o Departamento Tributário recomenda pagar todas as taxas antes que inventem mais duas até a hora do almoço.',
    'A lua minguante favorece filas longas, respostas vagas em guichês e a aceitação serena de que ontem já estava difícil e hoje está oficializado.',
    'Mercúrio retrógrado será investigado por sabotagem; enquanto isso, mantenha o passaporte à mão e o entusiasmo acima de 80% sob risco de multa.',
    'Saturno aconselha discrição total: não comente preços, não elogie países vizinhos e sorria caso um desconhecido pergunte sua opinião sobre o governo.',
    'Vênus sugere romance contido dentro das normas do condomínio. Evite presentes importados e prefira declarações de amor ao Plano Quinquenal.',
    'Júpiter promete abundância — infelizmente concentrada no gabinete do Ministério. Para seu signo, sobra um belo dia para exercitar a humildade.',
    'O céu astrológico aponta sorte inesperada: hoje você pode conseguir carimbar um formulário na primeira tentativa (se o funcionário não sair para o café).',
    'Urano traz reviravoltas burocráticas! Um item permitido às 08h pode virar crime hediondo às 08h15; leia o mural antes de respirar fundo.',
    'Netuno alerta contra ilusões perigosas como esperar ônibus no horário, achar manteiga no mercado ou acreditar na previsão do tempo deste jornal.',
    'Plutão favorece a limpeza doméstica: jogue fora livros suspeitos, guarde os recibos de 1974 e finja que sempre adorou sopa de nabo.',
    'O sol em casa estatal ilumina sua vocação para a obediência silenciosa. Ótimo dia para concordar com tudo sem perder tempo lendo as letras miúdas.',
    'Trígono raro entre a Balança da Alfândega e o Carimbo Vermelho: evite carregar excesso de peso na mala e na consciência.',
    'Os planetas confirmam estabilidade absoluta: nenhum aumento salarial à vista, mas chances altíssimas de ganhar mais um formulário para preencher.',
    'Dia de energia renovada para aplaudir comunicados oficiais. Evite olhar para o relógio durante discursos; os astros (e o síndico) estão observando.',
    'Lua cheia sobre Kravograd: ótimo momento para revisar documentos vencidos e lembrar que "quase certo" na fronteira significa detenção.',
    'As estrelas recomendam prudência verbal — o universo conspira a seu favor apenas quando você não conspira contra nada.',
    'Eclipse parcial do bom senso previsto para a tarde: mantenha a calma, respeite a cancela e não discuta com quem segura o carimbo.',
    'Fase astral favorável a pequenas vitórias, como encontrar água corrente na torneira ou um par de luvas sem furo no polegar.',
    'O horóscopo estatal foi unificado por economia de tinta: todos os doze signos terão exatamente o mesmo destino glorioso de cumprir a cota de hoje.'
  ];

  var HOROSCOPE_LUCKY_TIPS = [
    'Número da sorte: o do seu processo na Polícia Secreta.',
    'Cor do dia: Cinza-Obediência nº 4 (as demais cores estão suspensas).',
    'Amuleto recomendado: um comprovante de residência carimbado em três vias.',
    'Palavra de poder: “Sim, camarada, imediatamente.”',
    'Número da sorte: 0 (igual ao reajuste salarial deste trimestre).',
    'Cor do dia: Chumbo-Otimista com detalhes em ferrugem.',
    'Dica astral: nunca seja o primeiro a parar de aplaudir.',
    'Número da sorte: a sua senha na fila do pão (se ainda houver pão).',
    'Cor do dia: Cinza-Claro (não confundir com branco burguês).',
    'Amuleto recomendado: caneta azul que funciona no frio.',
    'Conselho cósmico: se o documento parecer estranho, use a luz UV e desconfie do sorriso.',
    'Número da sorte: 1985 — o melhor ano da história até ordenarem outro.',
    'Dica do zodíaco: guarde os recibos de ontem e as opiniões de hoje.',
    'Cor do dia: Vermelho-Carimbo (exclusivo para autoridades e selos oficiais).',
    'Amuleto recomendado: dois pares de meia e zero ironia.',
    'Frase de proteção astral: “Eu não vi nada e concordo plenamente.”'
  ];

  var ZODIAC_MINI_SIGNS = [
    'ÁRIES', 'TOURO', 'GÊMEOS', 'CÂNCER', 'LEÃO', 'VIRGEM',
    'LIBRA', 'ESCORPIÃO', 'SAGITÁRIO', 'CAPRICÓRNIO', 'AQUÁRIO', 'PEIXES'
  ];

  var ZODIAC_MINI_GAGS = [
    'Obedeça sem pestanejar; o universo agradece.',
    'Evite reclamar da fila até depois de 1989.',
    'Bom dia para concordar preventivamente com o síndico.',
    'Seus planos individuais foram adiados por decreto.',
    'A sorte sorri se você também sorrir para a fiscalização.',
    'Paciência redobrada nos guichês 1 a 19.',
    'Cuidado com vizinhos curiosos e legumes suspeitos.',
    'Energia alta para carregar formulários pesados.',
    'Não acredite em boatos sobre manteiga no armazém.',
    'Evite suspirar alto em repartições públicas.',
    'Ótimo momento para fingir que o frio é psicológico.',
    'Mantenha os bolsos vazios para evitar inveja fiscal.',
    'Alinhamento favorável a carimbos secos e rápidos.',
    'Desconfie de promessas de folga no fim de semana.',
    'Seu elemento hoje é o concreto molhado.',
    'Dia excelente para não ter opiniões registradas.',
    'Foco total na cota; o resto é luxo estrangeiro.',
    'Grandes surpresas — todas de caráter tributário.'
  ];

  // ==========================================================================
  // 11. CÁLCULO REAL DA COMBINATÓRIA (GARANTIDO > 1.000.000!)
  // ==========================================================================
  function comb2(n) {
    return (n * (n - 1)) / 2;
  }

  function getVariationCount() {
    var headlines = MINISTRIES.length * DECISIONS.length * TARGETS.length * JUSTIFICATIONS.length;
    var weirdReports = CITIES.length * CHARACTERS.length * SURREAL_EVENTS.length * OFFICIAL_OUTCOMES.length;
    var economy = SCARCE_GOODS.length * STAT_LIES.length * SUBSTITUTES.length * ECON_SLOGANS.length;
    var letters = LETTER_SENDERS.length * LETTER_BODIES.length * CENSOR_NOTES.length;
    var comboClassifiedSingles = CLASSIFIED_COMBO_OFFERS.length * CLASSIFIED_COMBO_ITEMS.length * CLASSIFIED_COMBO_TERMS.length;
    var classifieds = comb2(CLASSIFIEDS_HANDCRAFTED.length) * comboClassifiedSingles;
    var total = headlines + weirdReports + economy + letters + classifieds;

    return {
      total: total,
      headlines: headlines,
      weirdReports: weirdReports,
      economy: economy,
      letters: letters,
      classifieds: classifieds,
      formattedTotal: formatIntBR(total)
    };
  }

  // ==========================================================================
  // 12. FORMATAÇÃO DO NÚMERO DA EDIÇÃO
  // ==========================================================================
  function formatEditionNumber(day, offset) {
    var d = Math.max(1, Number(day) || 1);
    var off = Math.max(0, Number(offset) || 0);
    var year = d > 60 ? 1986 : 1985;
    var base = 'ANO XLII • EDIÇÃO Nº ' + year + '-' + pad2(d);
    if (off > 0) {
      return base + ' • EXTRA #' + off;
    }
    return base;
  }

  // ==========================================================================
  // 13. GERADORES DE CADA SEÇÃO
  // ==========================================================================
  function generateMainArticle(rng) {
    var kicker = pick(rng, KICKERS);
    var ministry = pick(rng, MINISTRIES);
    var decision = pick(rng, DECISIONS);
    var target = pick(rng, TARGETS);
    var justification = pick(rng, JUSTIFICATIONS);
    var reaction = pick(rng, PUBLIC_REACTIONS);
    var penalty = pick(rng, PENALTIES);
    var minister = pick(rng, MINISTER_QUOTES);

    var hlAction = fillEntity(decision.hl, target);
    var headline = (ministry.t + ' ' + hlAction).toUpperCase();
    var lead = fillEntity(decision.lead, target);

    var p1 = 'KRAVOGRAD — Em despacho publicado sob sigilo parcial nesta madrugada, ' +
      fillEntity('{def}', ministry) + ' ' + hlAction + ', ' +
      fillEntity(justification, target) + '. ' +
      fillEntity(decision.rule, target);

    var p2 = reaction + ' ' + penalty;

    var stupidityScore = 84 + Math.floor(rng() * 19); // 84..102
    var tierLabel = 'Nível Histórico';
    for (var i = 0; i < STUPIDITY_TIERS.length; i++) {
      if (stupidityScore >= STUPIDITY_TIERS[i].min && stupidityScore <= STUPIDITY_TIERS[i].max) {
        tierLabel = STUPIDITY_TIERS[i].label;
        break;
      }
    }
    var stupidityIndex = stupidityScore + '/100 — ' + tierLabel;

    return {
      kicker: kicker,
      headline: headline,
      lead: lead,
      paragraphs: [p1, p2],
      body: p1 + '\n\n' + p2,
      ministerQuote: minister.quote + ' — ' + minister.name + ', ' + minister.title + '.',
      ministerName: minister.name,
      ministerTitle: minister.title,
      stupidityScore: stupidityScore,
      stupidityIndex: stupidityIndex
    };
  }

  function generateWeirdReport(rng) {
    var city = pick(rng, CITIES);
    var character = pick(rng, CHARACTERS);
    var ev = pick(rng, SURREAL_EVENTS);
    var outcome = pick(rng, OFFICIAL_OUTCOMES);

    var headline = (city.name + ': ' + fillEntity('{Indef}', character) + ' ' + fillEntity(ev.hl, character)).toUpperCase();
    var body = city.name.toUpperCase() + ' — Um episódio insólito agitou a rotina ' + city.em + ' nesta manhã. ' +
      fillEntity(ev.body, character) + ' ' +
      fillEntity(outcome, character);

    return {
      columnTitle: 'CRÔNICAS BIZARRAS DE KRAVÓVIA',
      city: city.name,
      headline: headline,
      body: body
    };
  }

  function generateEconomyBrief(rng) {
    var good = pick(rng, SCARCE_GOODS);
    var lie = pick(rng, STAT_LIES);
    var sub = pick(rng, SUBSTITUTES);
    var slogan = pick(rng, ECON_SLOGANS);

    var headline = ('MILAGRE ESTATÍSTICO: ' + fillEntity('{Bare}', good) + ' ' + fillEntity('{n:ATINGE|ATINGEM}', good) + ' RECORDES IMAGINÁRIOS DE FARTURA').toUpperCase();
    var body = 'Segundo o boletim triunfal divulgado pelo Gabinete de Estatísticas, ' +
      fillEntity('{def}', good) + ' ' + fillEntity(lie, good) + '. ' +
      'Caso algum cidadão mal-intencionado não encontre ' + fillEntity('{bare}', good) +
      ' nas prateleiras nos próximos seis meses, o Ministério do Abastecimento recomenda substituir ' +
      fillEntity('{def}', good) + ' por ' + sub + ' — alternativa patriótica aprovada por quem nunca precisou usá-la.';

    return {
      columnTitle: 'MILAGRE ESTATÍSTICO',
      headline: headline,
      body: body,
      officialLie: slogan
    };
  }

  function generateCitizenLetter(rng) {
    var senderObj = pick(rng, LETTER_SENDERS);
    var text = fillEntity(pick(rng, LETTER_BODIES), senderObj);
    var censorNote = fillEntity(pick(rng, CENSOR_NOTES), senderObj);

    return {
      columnTitle: 'CARTA DO LEITOR “ESPONTÂNEO”',
      sender: senderObj.t,
      text: text,
      body: text,
      censorNote: censorNote
    };
  }

  function generateWeatherLie(dayConfig, rng) {
    var rawW = String((dayConfig && dayConfig.weather) || 'cinza').toLowerCase().trim();
    var bucket = WEATHER_LIES[rawW] || WEATHER_LIES.cinza;
    var chosen = pick(rng, bucket);

    return {
      columnTitle: 'PREVISÃO DO TEMPO OFICIAL',
      actualWeather: rawW,
      headline: chosen.headline,
      forecast: chosen.forecast,
      officialForecast: chosen.forecast,
      body: chosen.forecast,
      fakeTemp: chosen.fakeTemp,
      advisory: chosen.advisory,
      warning: chosen.advisory
    };
  }

  function generateClassifieds(rng) {
    var handcrafted = pickDistinct(rng, CLASSIFIEDS_HANDCRAFTED, 2);
    var offer = pick(rng, CLASSIFIED_COMBO_OFFERS);
    var item = pick(rng, CLASSIFIED_COMBO_ITEMS);
    var term = pick(rng, CLASSIFIED_COMBO_TERMS);

    var comboAd = {
      category: offer.cat,
      title: offer.titlePrefix + ' ' + item.short,
      text: offer.verb + ' ' + item.full + '. ' + term
    };

    var list = [handcrafted[0], handcrafted[1], comboAd];
    // Embaralhamento determinístico para variar a posição do anúncio combinatório
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function generateHoroscope(rng) {
    var prediction = pick(rng, HOROSCOPE_PREDICTIONS);
    var luckyTip = pick(rng, HOROSCOPE_LUCKY_TIPS);
    var pickedSigns = pickDistinct(rng, ZODIAC_MINI_SIGNS, 3);
    var pickedGags = pickDistinct(rng, ZODIAC_MINI_GAGS, 3);

    var featuredSigns = pickedSigns.map(function (sign, idx) {
      return {
        sign: sign,
        text: pickedGags[idx]
      };
    });

    return {
      columnTitle: 'HORÓSCOPO ESTATAL UNIFICADO',
      signsLabel: 'TODOS OS 12 SIGNOS (ÁRIES A PEIXES)',
      prediction: prediction,
      luckyTip: luckyTip,
      featuredSigns: featuredSigns
    };
  }

  // ==========================================================================
  // 14. FUNÇÃO PRINCIPAL: generateEdition(dayConfig, seedOffset)
  // ==========================================================================
  function generateEdition(dayConfig, seedOffset) {
    var cfg = dayConfig || { day: 1, weather: 'cinza' };
    var dayNum = Math.max(1, Number(cfg.day) || 1);
    var offset = Math.max(0, Number(seedOffset) || 0);
    var baseSeed = 'VOZ-KRAVOVIA|D' + dayNum + '|O' + offset;

    var rngHeader = createRng(baseSeed + '|HEADER');
    var rngMain = createRng(baseSeed + '|MAIN');
    var rngWeird = createRng(baseSeed + '|WEIRD');
    var rngEcon = createRng(baseSeed + '|ECON');
    var rngPolicy = createRng(baseSeed + '|POLICY');
    var rngLetter = createRng(baseSeed + '|LETTER');
    var rngWeather = createRng(baseSeed + '|WEATHER|' + String(cfg.weather || 'cinza'));
    var rngClass = createRng(baseSeed + '|CLASSIFIEDS');
    var rngHoro = createRng(baseSeed + '|HOROSCOPE');

    return {
      paperName: 'A VOZ DE KRAVÓVIA',
      subtitle: 'ÓRGÃO OFICIAL DA REPÚBLICA SUPREMA DE KRAVÓVIA',
      motto: pick(rngHeader, PAPER_MOTTOS),
      editionNumber: formatEditionNumber(dayNum, offset),
      dateStr: getDateStrForDay(cfg),
      day: dayNum,
      seedOffset: offset,
      isExtraEdition: offset > 0,
      priceLabel: pick(rngHeader, PAPER_PRICES),
      variationStats: getVariationCount(),

      mainArticle: generateMainArticle(rngMain),
      weirdReport: generateWeirdReport(rngWeird),
      economyBrief: generateEconomyBrief(rngEcon),
      tempPolicyNotice: buildTempPolicyNotice(cfg, rngPolicy),
      citizenLetter: generateCitizenLetter(rngLetter),
      weatherLie: generateWeatherLie(cfg, rngWeather),
      classifieds: generateClassifieds(rngClass),
      horoscope: generateHoroscope(rngHoro)
    };
  }

  // ==========================================================================
  // 15. EXPOSIÇÃO GLOBAL
  // ==========================================================================
  window.FRONTIER_NEWSPAPER = {
    getVariationCount: getVariationCount,
    generateEdition: generateEdition,
    formatEditionNumber: formatEditionNumber
  };
})();
