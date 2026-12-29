/* ============================================================================
   FRONTEIRA DE FERRO — Motor de Propagandas Políticas Satíricas (1985–1986)
   República Suprema de Kravóvia vs. Resistência & Vizinhos Estrangeiros
   JavaScript vanilla (sem ES modules) — expõe globalmente: window.FRONTIER_PROPAGANDA
   Equilíbrio rigoroso: EXATAMENTE 50% Pró-Regime / 50% Contra o Regime
   ============================================================================ */
(function () {
  'use strict';

  // ==========================================================================
  // 1. PRNG DETERMINÍSTICO & UTILITÁRIOS DE CONCORDÂNCIA PT-BR
  // ==========================================================================
  var autoCounter = 0;
  var sideToggleCounter = 0;

  function hashSeed(val) {
    var s = String(val == null ? 'KRV-PROP-1985' : val);
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1985;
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

  function pickIndex(rng, len) {
    return Math.floor(rng() * len) % len;
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function formatIntBR(num) {
    return String(Math.floor(Number(num) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function pad6(n) {
    var s = String(Math.abs(Math.floor(n)));
    while (s.length < 6) s = '0' + s;
    return s;
  }

  // Motor de concordância gramatical rigorosa em Português do Brasil.
  // Tokens suportados:
  //   {def} / {Def}     -> "o aquecedor da guarita" / "O aquecedor da guarita"
  //   {indef} / {Indef} -> "um aquecedor da guarita"
  //   {bare} / {Bare}   -> "aquecedor da guarita"
  //   {de}              -> "de aquecedor da guarita"
  //   {do} / {Do}       -> "do/da/dos/das ..."
  //   {no} / {No}       -> "no/na/nos/nas ..."
  //   {ao} / {Ao}       -> "ao/à/aos/às ..."
  //   {pelo} / {Pelo}   -> "pelo/pela/pelos/pelas ..."
  //   {pron} / {Pron}   -> "ele/ela/eles/elas"
  //   {dem} / {Dem}     -> "esse/essa/esses/essas"
  //   {n:sing|plur}     -> flexão verbal ou nominal de número
  //   {gn:mS|fS|mP|fP}  -> flexão de gênero e número
  function fillEntity(tpl, ent) {
    if (!tpl || !ent) return String(tpl || '');
    var g = ent.g === 'f' ? 'f' : 'm';
    var n = ent.n === 'p' ? 'p' : 's';
    var art = ent.art || (g === 'f' ? (n === 'p' ? 'as' : 'a') : (n === 'p' ? 'os' : 'o'));
    var indefArt = ent.indefArt || (g === 'f' ? (n === 'p' ? 'umas' : 'uma') : (n === 'p' ? 'uns' : 'um'));
    var t = ent.t || '';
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
      .replace(/\{Do\}/g, capitalize(doStr))
      .replace(/\{do\}/g, doStr)
      .replace(/\{No\}/g, capitalize(noStr))
      .replace(/\{no\}/g, noStr)
      .replace(/\{Ao\}/g, capitalize(aoStr))
      .replace(/\{ao\}/g, aoStr)
      .replace(/\{Pelo\}/g, capitalize(peloStr))
      .replace(/\{pelo\}/g, peloStr)
      .replace(/\{Pron\}/g, capitalize(pron))
      .replace(/\{pron\}/g, pron)
      .replace(/\{Dem\}/g, capitalize(dem))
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
  // 2. METADADOS DE LADOS, TONS E FORMATOS (SIMETRIA EXATA 50% / 50%)
  //    Cada lado tem:
  //      4 formatos × 3 remetentes/formato × 2 rodapés/formato = 24 envelopes
  //      4 tons × 10 templates × 12 entidades × 10 twists × 8 slogans = 38.400 núcleos
  //    Total por lado: 24 × 38.400 = 921.600 variações únicas
  //    TOTAL GERAL: 1.843.200 variações (50,0% PRÓ / 50,0% CONTRA)
  // ==========================================================================
  var TONES = ['chantagem', 'influencia', 'zombaria', 'ameaca'];

  var SIDE_LABELS = {
    pro: '★ A FAVOR DE KRAVÓVIA',
    anti: '✊ CONTRA O REGIME'
  };

  var TONE_LABELS = {
    chantagem: 'CHANTAGEM',
    influencia: 'INFLUÊNCIA',
    zombaria: 'ZOMBARIA ÁCIDA',
    ameaca: 'AMEAÇA CÍNICA'
  };

  var FORMATS = {
    pro: [
      {
        id: 'cartaz',
        label: 'CARTAZ OFICIAL',
        senders: [
          'Ministério da Felicidade Compulsória',
          'Diretoria Suprema de Obediência Estética',
          'Comissariado de Entusiasmo Voluntário'
        ],
        footers: [
          'Arrancar este cartaz reduz sua cota de aquecimento em 40% por tempo indeterminado.',
          'Colado com resina estatal que só descola mediante confissão assinada em três vias.'
        ]
      },
      {
        id: 'alto_falante',
        label: 'ALTO-FALANTE DA GUARITA',
        senders: [
          'Torre Sonora Setor 4 — Fronteira de Ferro',
          'Voz Amplificada do Comitê de Fronteira',
          'Serviço de Despertar Cívico 24h'
        ],
        footers: [
          'Volume travado em 112 decibéis para impedir que pensamentos individuais se organizem.',
          'Caso o alto-falante falhe, aplauda o silêncio até a chegada da patrulha técnica.'
        ]
      },
      {
        id: 'radio_estatal',
        label: 'RÁDIO OFICIAL DE KRAVÓVIA',
        senders: [
          'Rádio Estatal 88.4 AM — A Frequência Única',
          'Estúdio Blindado do Palácio Cinzento',
          'Rede Nacional de Notícias Aprovadas'
        ],
        footers: [
          'Girar o dial para fora da frequência oficial dispara o alarme do síndico do prédio.',
          'Transmissão compulsória em rádios, elevadores públicos e obturações metálicas.'
        ]
      },
      {
        id: 'panfleto_partido',
        label: 'BOLETIM DO COMITÊ',
        senders: [
          'Comitê Central do Partido Único',
          'Secretaria de Moral e Delação Premiada',
          'Departamento de Burocracia Preventiva'
        ],
        footers: [
          'Devolva este boletim assinado, lido e com duas lágrimas visíveis de gratidão cívica.',
          'Proibido usar este impresso para embrulhar peixe, queijo ou qualquer esperança pessoal.'
        ]
      }
    ],
    anti: [
      {
        id: 'panfleto_rebelde',
        label: 'PANFLETO CLANDESTINO',
        senders: [
          'Frente Clandestina do Alho-Poró',
          'Célula Subterrânea dos Carimbos Tortos',
          'Movimento Livre de Kravograd'
        ],
        footers: [
          'Leia, ria baixinho e engula este papel se ouvir botas pesadas no corredor.',
          'Impresso em mimeógrafo confiscado da própria sala do Subsecretário de Censura.'
        ]
      },
      {
        id: 'radio_pirata',
        label: 'RÁDIO PIRATA',
        senders: [
          'Rádio Pirata 99.7 FM — A Voz do Porão',
          'Interferência Clandestina "Bigode Falso"',
          'Transmissor Móvel da Kombi Enferrujada'
        ],
        footers: [
          'Trocamos de frequência a cada 4 minutos — e de porão antes que o chá esfrie.',
          'Se o sinal chiar, não é estática: é o censor estadual tentando copiar nossas piadas.'
        ]
      },
      {
        id: 'pichacao',
        label: 'PICHAÇÃO NA FRONTEIRA',
        senders: [
          'Pichação fresca no muro da guarita',
          'Recado a carvão atrás do posto de controle',
          'Grafite clandestino na placa de boas-vindas'
        ],
        footers: [
          'O pintor oficial foi chamado para apagar isto, mas também está sem tinta desde 1983.',
          'Raspe esta frase e três maiores surgirão na mesma parede antes do turno da manhã.'
        ]
      },
      {
        id: 'folheto_estrangeiro',
        label: 'FOLHETO ESTRANGEIRO',
        senders: [
          'Agência de Turismo Subversivo de Valéria do Sul',
          'Consórcio Comercial da Zona Livre de Korinth',
          'Balão de Propaganda da República de Morávia'
        ],
        footers: [
          'Lançado de balão meteorológico; troque este cupom por café de verdade em Korinth.',
          'Visto turístico gratuito para qualquer inspetor que ainda lembre o sabor da manteiga.'
        ]
      }
    ]
  };

  // ==========================================================================
  // 3. BANCOS COMBINATÓRIOS — LADO PRÓ-REGIME (4 TONS)
  //    Cada tom: 10 templates × 12 entidades × 10 twists × 8 slogans = 9.600
  // ==========================================================================
  var CONTENT = {
    pro: {
      // ----------------------------------------------------------------------
      // PRÓ-REGIME — CHANTAGEM (Emocional, alimentar, familiar e burocrática)
      // ----------------------------------------------------------------------
      chantagem: {
        templates: [
          {
            hl: 'DENUNCIE UM PRIMO HOJE E SALVE {Def}!',
            lead: 'O Comitê adora premiar a lealdade familiar: basta um bilhetinho anônimo sobre parentes reclamões para manter {def} longe do corte trimestral.'
          },
          {
            hl: 'QUE PENA SERIA PERDER {Def} BEM NO INVERNO...',
            lead: 'Ninguém está obrigando você a delatar o vizinho, camarada; apenas notamos que {def} {n:depende|dependem} muito do seu entusiasmo na fila.'
          },
          {
            hl: 'INSPETOR: CARIMBE COM RIGOR OU DÊ ADEUS {Ao}!',
            lead: 'Cada documento suspeito deixado passar sem punição aproxima {def} de uma redistribuição emergencial para um colega mais obediente.'
          },
          {
            hl: 'SUA LEALDADE VALE OURO — OU PELO MENOS {Def}!',
            lead: 'Quem aplaude o discurso do Líder sem olhar no relógio garante a renovação automática {do} até o próximo decreto surpresa.'
          },
          {
            hl: 'NINGUÉM QUER MEXER {No}... MAS VOCÊ AJUDA?',
            lead: 'Os fiscais do bairro adoram burocracia limpa: colabore apontando conversas suspeitas e {def} {n:continuará|continuarão} exatamente onde {n:está|estão}.'
          },
          {
            hl: 'TROQUE UMA DÚVIDA DO VIZINHO {Pelo}!',
            lead: 'A promoção patriótica do mês é irresistível: entregue quem zomba das filas e mantenha {def} com selo verde de bom comportamento.'
          },
          {
            hl: 'A PÁTRIA CONFIA EM VOCÊ — E SEGURA {Def}!',
            lead: 'Chamamos de incentivo recíproco: você demonstra amor espontâneo ao Partido e nós evitamos carimbar "cancelado" {no}.'
          },
          {
            hl: 'CUIDE DA FRONTEIRA SE QUISER VER {Def} EM JANEIRO!',
            lead: 'O Departamento de Benefícios revisa prontuários toda sexta-feira e costuma ser muito sensível quanto {ao} de funcionários distraídos.'
          },
          {
            hl: 'UM SORRISO CÍVICO AGORA PRESERVA {Def} AMANHÃ!',
            lead: 'Não confunda carinho estatal com ameaça: estamos só lembrando que {def} {n:costuma|costumam} encolher quando falta fervor patriótico.'
          },
          {
            hl: 'SEJA BOM CIDADÃO — PENSE {No}!',
            lead: 'Antes de hesitar na guarita ou resmungar do frio, reflita com calma sobre quanto você sentiria falta {do} na semana que vem.'
          }
        ],
        entities: [
          {
            t: 'cota mensal de sabão', g: 'f', n: 's',
            def: 'a sua cota mensal de sabão', doStr: 'da sua cota mensal de sabão',
            noStr: 'na sua cota mensal de sabão', aoStr: 'à sua cota mensal de sabão',
            peloStr: 'pela sua cota mensal de sabão'
          },
          {
            t: 'aquecedor da sua sala', g: 'm', n: 's',
            def: 'o aquecedor da sua sala', doStr: 'do aquecedor da sua sala',
            noStr: 'no aquecedor da sua sala', aoStr: 'ao aquecedor da sua sala',
            peloStr: 'pelo aquecedor da sua sala'
          },
          {
            t: 'carnê de batatas da sua família', g: 'm', n: 's',
            def: 'o carnê de batatas da sua família', doStr: 'do carnê de batatas da sua família',
            noStr: 'no carnê de batatas da sua família', aoStr: 'ao carnê de batatas da sua família',
            peloStr: 'pelo carnê de batatas da sua família'
          },
          {
            t: 'aposentadoria da sua avó', g: 'f', n: 's',
            def: 'a aposentadoria da sua avó', doStr: 'da aposentadoria da sua avó',
            noStr: 'na aposentadoria da sua avó', aoStr: 'à aposentadoria da sua avó',
            peloStr: 'pela aposentadoria da sua avó'
          },
          {
            t: 'dois litros de leite em pó do mês', g: 'm', n: 'p',
            def: 'os seus dois litros de leite em pó do mês', doStr: 'dos seus dois litros de leite em pó do mês',
            noStr: 'nos seus dois litros de leite em pó do mês', aoStr: 'aos seus dois litros de leite em pó do mês',
            peloStr: 'pelos seus dois litros de leite em pó do mês'
          },
          {
            t: 'direito a uma janela sem tábuas', g: 'm', n: 's',
            def: 'o seu direito a uma janela sem tábuas', doStr: 'do seu direito a uma janela sem tábuas',
            noStr: 'no seu direito a uma janela sem tábuas', aoStr: 'ao seu direito a uma janela sem tábuas',
            peloStr: 'pelo seu direito a uma janela sem tábuas'
          },
          {
            t: 'vaga escolar do seu sobrinho', g: 'f', n: 's',
            def: 'a vaga escolar do seu sobrinho', doStr: 'da vaga escolar do seu sobrinho',
            noStr: 'na vaga escolar do seu sobrinho', aoStr: 'à vaga escolar do seu sobrinho',
            peloStr: 'pela vaga escolar do seu sobrinho'
          },
          {
            t: 'botas de inverno sem furos', g: 'f', n: 'p',
            def: 'as suas botas de inverno sem furos', doStr: 'das suas botas de inverno sem furos',
            noStr: 'nas suas botas de inverno sem furos', aoStr: 'às suas botas de inverno sem furos',
            peloStr: 'pelas suas botas de inverno sem furos'
          },
          {
            t: 'vale-carvão de dezembro', g: 'm', n: 's',
            def: 'o seu vale-carvão de dezembro', doStr: 'do seu vale-carvão de dezembro',
            noStr: 'no seu vale-carvão de dezembro', aoStr: 'ao seu vale-carvão de dezembro',
            peloStr: 'pelo seu vale-carvão de dezembro'
          },
          {
            t: 'ficha limpa do seu cunhado', g: 'f', n: 's',
            def: 'a ficha limpa do seu cunhado', doStr: 'da ficha limpa do seu cunhado',
            noStr: 'na ficha limpa do seu cunhado', aoStr: 'à ficha limpa do seu cunhado',
            peloStr: 'pela ficha limpa do seu cunhado'
          },
          {
            t: 'água morna das quartas-feiras', g: 'f', n: 's',
            def: 'a sua água morna das quartas-feiras', doStr: 'da sua água morna das quartas-feiras',
            noStr: 'na sua água morna das quartas-feiras', aoStr: 'à sua água morna das quartas-feiras',
            peloStr: 'pela sua água morna das quartas-feiras'
          },
          {
            t: 'créditos do seu salário na fronteira', g: 'm', n: 'p',
            def: 'os créditos do seu salário na fronteira', doStr: 'dos créditos do seu salário na fronteira',
            noStr: 'nos créditos do seu salário na fronteira', aoStr: 'aos créditos do seu salário na fronteira',
            peloStr: 'pelos créditos do seu salário na fronteira'
          }
        ],
        twists: [
          'Lembre-se: seu vizinho do terceiro andar já preencheu duas fichas de delação hoje e está sorrindo demais.',
          'Em caso de dúvida moral, consulte o bolso vazio e escolha o lado que assina o carnê de racionamento.',
          'O Partido nunca pune ninguém — apenas transfere confortos básicos para quem tem uma caligrafia mais obediente.',
          'Bônus especial: quem entregar dois parentes antes do almoço ganha um cupom de beterraba sem fila.',
          'Se achar a troca injusta, preencha o Formulário 88-B e aguarde resposta de pé no frio de Stalinsk.',
          'Seu tio de Ferrovila já mandou dizer que prefere continuar morando onde há teto; faça sua parte.',
          'Os inspetores que batem a meta de multas ganham um cobertor extra — e os outros ganham caráter.',
          'A gratidão não é obrigatória, apenas fortemente vinculada ao seu acesso contínuo à sopa quente.',
          'Nada une mais uma família krava do que saber exatamente quem denunciou quem antes da ceia.',
          'Seja sensato: o frio deste ano promete testar tanto a sua fibra moral quanto a grossura do seu casaco.'
        ],
        slogans: [
          'QUEM AMA A PÁTRIA DELATA EM HORÁRIO COMERCIAL!',
          'OBEDIÊNCIA EM DIA, BARRIGA QUASE CHEIA!',
          'UM PARENTE ENTREGUE HOJE É UM COBERTOR AMANHÃ!',
          'CARIMBE CERTO E DURMA COM AS DUAS PAREDES DO QUARTO!',
          'SUA GRATIDÃO COMPULSÓRIA AQUECE KRAVÓVIA!',
          'FAÇA SUA PARTE: O COMITÊ JÁ FEZ A LISTA!',
          'LEALDADE NÃO TEM PREÇO — MAS TEM DESCONTO NO CARVÃO!',
          'AME O ESTADO COMO ELE VIGIA A SUA COZINHA!'
        ]
      },

      // ----------------------------------------------------------------------
      // PRÓ-REGIME — INFLUÊNCIA (Lavagem cerebral cínica e rebranding absurdo)
      // ----------------------------------------------------------------------
      influencia: {
        templates: [
          {
            hl: 'ESQUEÇA OS BOATOS: {Def} {n:É|SÃO} DISCIPLINA PURA!',
            lead: 'A propaganda estrangeira tenta enganar você, mas {def} {n:foi|foram} cuidadosamente projetad{gn:o|a|os|as} para forjar cidadãos invencíveis.'
          },
          {
            hl: 'CIÊNCIA OFICIAL COMPROVA: {Def} {n:FAZ|FAZEM} BEM À ALMA!',
            lead: 'Um estudo conduzido por três generais e um carpinteiro concluiu que {def} {n:eleva|elevam} o patriotismo em 340%.'
          },
          {
            hl: 'AGRADEÇA {Ao}: CONFORTO É COISA DE VIZINHO FRACO!',
            lead: 'Enquanto povos mimados apodrecem no luxo, o kravo autêntico abraça {def} com lágrimas de orgulho estoico.'
          },
          {
            hl: 'NÃO CHAME DE PROBLEMA — {Def} {n:É|SÃO} ESTRATÉGIA!',
            lead: 'O Ministério da Verdade esclarece que {def} não {n:representa|representam} falha alguma, mas sim uma vitória antecipada do 4º Plano Quinquenal.'
          },
          {
            hl: 'QUEM RECLAMA {Do} NÃO ENTENDEU A GLÓRIA!',
            lead: 'Basta mudar o ângulo de visão: {def} {n:economiza|economizam} energia nacional e {n:mantém|mantêm} a população em alerta cívico permanente.'
          },
          {
            hl: 'ORGULHO NACIONAL: {Def} {n:INSPIRA|INSPIRAM} O MUNDO!',
            lead: 'Delegações estrangeiras olham com inveja para {def}, incapazes de replicar tamanha austeridade coordenada pelo Estado.'
          },
          {
            hl: 'DESDE 1985, {Def} {n:VIROU|VIRARAM} PATRIMÔNIO MORAL!',
            lead: 'O Palácio Cinzento oficializou que {def} {n:deve|devem} ser celebrad{gn:o|a|os|as} como prova viva da nossa superioridade espiritual.'
          },
          {
            hl: 'MÉTODOS MODERNOS: {Def} {n:DISPENSARÁ|DISPENSARÃO} FÉRIAS!',
            lead: 'Segundo o Comitê de Saúde Cívica, quem convive diariamente com {def} desenvolve imunidade total contra ideias capitalistas.'
          },
          {
            hl: 'SEJA GRATO {Pelo} — O LÍDER PENSOU EM TUDO!',
            lead: 'Cada detalhe {do} foi calculado no ábaco oficial para que nenhum cidadão desperdice tempo com lazer improdutivo.'
          },
          {
            hl: 'A NOVA TENDÊNCIA DE KRAVOGRAD: AMAR {Def}!',
            lead: 'Os cidadãos mais avançados já se gabam {do}, transformando necessidade crônica em elegância revolucionária.'
          }
        ],
        entities: [
          { t: 'jejum involuntário de quinta-feira', g: 'm', n: 's' },
          { t: 'apagão educativo das dezoito horas', g: 'm', n: 's' },
          { t: 'filas de quatro horas na neblina', g: 'f', n: 'p' },
          { t: 'sabor metálico da água encanada', g: 'm', n: 's' },
          { t: 'goteiras sincronizadas do conjunto habitacional', g: 'f', n: 'p' },
          { t: 'frio de menos vinte graus na guarita', g: 'm', n: 's' },
          { t: 'atraso trimestral do pagamento estatal', g: 'm', n: 's' },
          { t: 'meias remendadas pela quarta vez', g: 'f', n: 'p' },
          { t: 'pão estatal com densidade de tijolo', g: 'm', n: 's' },
          { t: 'censura prévia das cartas de amor', g: 'f', n: 's' },
          { t: 'ônibus públicos sem freio nem banco', g: 'm', n: 'p' },
          { t: 'cheiro permanente de repolho cozido nos corredores', g: 'm', n: 's' }
        ],
        twists: [
          'Fome não existe em Kravóvia: trata-se apenas de patriotismo em forma de disciplina abdominal avançada.',
          'Em Valéria eles têm sol e manteiga, mas sofrem de um terrível excesso de escolhas que confunde o cérebro.',
          'Especialistas aprovados pelo Partido garantem que tremer de frio queima calorias subversivas sem custo ao Estado.',
          'Se você sentir vontade de reclamar, respire fundo e repita dez vezes: "O cimento cinzento me abraça".',
          'Nenhuma democracia decadente conseguiu atingir nosso índice recorde de resignação silenciosa em tempo hábil.',
          'A felicidade verdadeira não vem de ter comida na geladeira, e sim de ver a geladeira perfeitamente limpa e vazia.',
          'Lembre-se: quando falta luz, sobra escuridão para meditar sobre os discursos de seis horas do Generalíssimo.',
          'Cidadãos felizes não perguntam por que a ponte balança; eles simplesmente agradecem a emoção gratuita.',
          'Austeridade não é pobreza — é minimalismo estatal com trilha sonora de marcha militar.',
          'Repita até acreditar: se dói, é porque está construindo o futuro brilhante de 1999.'
        ],
        slogans: [
          'MENOS CONFORTO, MAIS CARÁTER — VIVA KRAVÓVIA!',
          'SOFRIMENTO ORGANIZADO É O LUXO DOS FORTES!',
          'PENSA QUE É CRISE? É GINÁSTICA REVOLUCIONÁRIA!',
          'CINZA É A COR MAIS ALEGRE DO CALENDÁRIO OFICIAL!',
          'FELICIDADE É OBEDECER ANTES DE ENTENDER!',
          'SE O ESTADO DISSE QUE ESTÁ QUENTE, TIRE O CASACO!',
          'FOME É SÓ O ESTÔMAGO APLAUDINDO O PLANO QUINQUENAL!',
          'DESCONFIE DO CONFORTO — CONFIE NO CARIMBO!'
        ]
      },

      // ----------------------------------------------------------------------
      // PRÓ-REGIME — ZOMBARIA (Escárnio brutal contra vizinhos e rebeldes)
      // ----------------------------------------------------------------------
      zombaria: {
        templates: [
          {
            hl: 'QUE DÓ: ELES TÊM {Def}, MAS ZERO ESTÁTUAS DE 90 METROS!',
            lead: 'Os vizinhos se acham modernos exibindo {def}, sem perceber que não possuem sequer um monumento de bronze que dê sombra em três bairros.'
          },
          {
            hl: 'TROCARIA NOSSA FILA DE CIMENTO {Pelo}?!',
            lead: 'Só um cérebro amolecido pela propaganda externa cairia na piada {do}, quando aqui temos carimbos de chumbo de primeira linha.'
          },
          {
            hl: 'RIA ALTO {Do}: DECADÊNCIA SEM CARIMBO!',
            lead: 'Nosso serviço de inteligência mal conseguiu conter a gargalhada ao examinar {def} — falta seriedade, falta cinza e falta disciplina.'
          },
          {
            hl: 'OLHE QUE PATÉTICO: {Def} SEM PERMISSÃO EM TRÊS VIAS!',
            lead: 'Lá fora tudo é bagunça infantil: {def} {n:circula|circulam} livremente, provando que nossos rivais não sabem organizar nem um formulário.'
          },
          {
            hl: 'OS INIMIGOS APOSTAM {No} — COITADOS!',
            lead: 'Enquanto Kravóvia ergue muros de concreto eterno, os coitados do outro lado se contentam com {def} e juram que isso é civilização.'
          },
          {
            hl: 'PIADA DO DIA NA FRONTEIRA: {Def}!',
            lead: 'Até os guardas mais sisudos da guarita precisaram secar as lágrimas de tanto rir {do} — que vergonha alheia geopolítica.'
          },
          {
            hl: 'DEIXE {Def} PARA OS FRACOS — AQUI É AÇO E NABO!',
            lead: 'Dizem que {def} {n:impressiona|impressionam} turistas ingênuos, mas qualquer kravo raiz sabe que nada bate uma boa marcha na lama.'
          },
          {
            hl: 'IMAGINA SE ORGULHAR {Do} EM PLENO 1985!',
            lead: 'Que humilhação histórica: nossos vizinhos gastam fortunas com {def} enquanto não têm nem um Ministério da Postura de Sobrancelhas.'
          },
          {
            hl: 'ANÁLISE OFICIAL: {Def} {n:NÃO PASSA|NÃO PASSAM} DE CIRCO!',
            lead: 'O Comitê de Cultura comparou nosso hino de quarenta minutos com {def} e declarou vitória técnica por nocaute moral.'
          },
          {
            hl: 'SE {Def} {n:FOSSE|FOSSEM} {gn:BOM|BOA|BONS|BOAS} MESMO, TERIA FILA DE TRÊS HORAS!',
            lead: 'Todo mundo sabe que qualidade real exige espera na chuva — logo, {def} {n:é|são} obviamente uma farsa burguesa mal disfarçada.'
          }
        ],
        entities: [
          { t: 'quarenta tipos de queijo de Morávia', g: 'm', n: 'p' },
          { t: 'aquecedores automáticos da Zona Livre de Korinth', g: 'm', n: 'p' },
          { t: 'eleições com mais de um candidato em Valéria', g: 'f', n: 'p' },
          { t: 'praias ensolaradas e suspeitas de Porto Valéria', g: 'f', n: 'p' },
          { t: 'supermercados barulhentos de Ostmark', g: 'm', n: 'p' },
          { t: 'panfletos mal grampeados da Resistência', g: 'm', n: 'p' },
          { t: 'rádio pirata movido a pilha usada', g: 'm', n: 's' },
          { t: 'desertores que choram por café sem serragem', g: 'm', n: 'p' },
          { t: 'carros importados com pintura brilhante demais', g: 'm', n: 'p' },
          { t: 'revistas coloridas contrabandeadas de Baía Franca', g: 'f', n: 'p' },
          { t: 'sindicatos tagarelas do Protetorado de Báltia', g: 'm', n: 'p' },
          { t: 'café espumoso servido em xícara minúscula em Korinthia', g: 'm', n: 's' }
        ],
        twists: [
          'Em Valéria ninguém precisa esperar seis meses por um par de sapatos — que vida vazia e sem emoção!',
          'Os rebeldes acham que vão derrubar um Estado de concreto armado com piadas escritas a giz no muro do banheiro.',
          'Pobres cidadãos de Korinth: passam tanta vergonha escolhendo o que comer no jantar que nem sobra tempo para aplaudir um marechal.',
          'Em Ostmark os trens chegam no horário exato, privando a população do prazer comunitário de congelar na plataforma.',
          'Dizem que os desertores sentem falta de casa assim que descobrem que lá fora ninguém decide a cor da cortina deles.',
          'Um país sem toque de recolher nem sirene matinal nem merece ser chamado de nação — é só um condomínio desorganizado.',
          'A Resistência prometeu libertar Kravóvia na terça passada, mas atrasou porque acabou a tinta do mimeógrafo roubado.',
          'Lá fora os jornais criticam o presidente sem serem presos; imagina a confusão mental de não saber o que pensar!',
          'Enquanto Morávia fabrica queijos cheirosos, Kravóvia fabrica carimbos que pesam quatro quilos e intimidam a mesa.',
          'Nossos vizinhos riem das nossas botas furadas porque nunca sentiram a ventilação patriótica nos dedos do pé.'
        ],
        slogans: [
          'KRAVÓVIA: MENOS QUEIJO, MUITO MAIS ESTÁTUA!',
          'RIA DOS CAPITALISTAS ANTES QUE ELES OFEREÇAM CAFÉ!',
          'RESISTÊNCIA DE PORÃO NÃO DERRUBA CIMENTO ARMADO!',
          'LIBERDADE É CAOS — CARIMBO É PAZ!',
          'ELES TÊM LUXO; NÓS TEMOS 14 MINISTÉRIOS PARA PROIBIR LUXO!',
          'ZOMBE DO EXTERIOR: É GRÁTIS E AQUECE O PEITO!',
          'UM BIGODE SUPREMO VALE MAIS QUE MIL ELEIÇÕES!',
          'SE É DIVERTIDO E COLORIDO, COM CERTEZA É DECADENTE!'
        ]
      },

      // ----------------------------------------------------------------------
      // PRÓ-REGIME — AMEAÇA (Intimidação sorridente e vigilância cínica)
      // ----------------------------------------------------------------------
      ameaca: {
        templates: [
          {
            hl: 'SORRIA! JÁ ARQUIVAMOS {Def} NO SEU PRONTUÁRIO!',
            lead: 'Não precisa ficar tenso, cidadão: nossa equipe técnica registrou {def} em carbono triplo apenas para acompanhar sua evolução moral.'
          },
          {
            hl: 'AVISO AMIGÁVEL: {Def} AGORA {n:DÁ|DÃO} DIREITO A PASSEIO!',
            lead: 'Quem insistir em praticar {def} ganhará passagem só de ida em caminhão blindado para uma temporada educativa nas minas do norte.'
          },
          {
            hl: 'ATENÇÃO NA GUARITA: {Def} {n:ESTÁ|ESTÃO} SOB OBSERVAÇÃO!',
            lead: 'Mesmo quando a câmera parece desligada e cheia de teia de aranha, o Estado enxerga {def} com olhos de falcão burocrático.'
          },
          {
            hl: 'CONTINUAM REGISTRANDO {Def}? QUE CORAGEM...',
            lead: 'Admiramos o espírito aventureiro de quem ainda testa os limites do Comitê com {def}, mas a cela do subsolo já está quentinha.'
          },
          {
            hl: 'LEMBRETE CARINHOSO SOBRE {Def}!',
            lead: 'As paredes têm ouvidos, os ouvidos têm blocos de notas e os blocos de notas adoram detalhes sobre {def}.'
          },
          {
            hl: 'NÃO SE ASSUSTE SE A VAN CINZA PARAR POR CAUSA {Do}!',
            lead: 'É apenas o Serviço de Reeducação Espontânea passando para conversar cinco minutinhos — ou cinco anos — sobre {def}.'
          },
          {
            hl: 'A NOVA PORTARIA CLASSIFICOU {Def} COMO SABOTAGEM!',
            lead: 'A partir de hoje às 06h00, {def} {n:passa|passam} a ter o mesmo peso penal que explodir uma ponte ou elogiar Valéria.'
          },
          {
            hl: 'CUIDADO: {Def} {n:FAZ|FAZEM} O TELEFONE DO SÍNDICO TOCAR!',
            lead: 'Nosso sistema de vizinhança solidária garante que {def} {n:chegue|cheguem} à mesa do Comissário antes mesmo do seu café esfriar.'
          },
          {
            hl: 'RECOMENDAMOS PARAR COM {Def} ANTES DO ANOITECER!',
            lead: 'Os agentes do turno noturno odeiam subir escadas, mas fazem questão absoluta de buscar quem insiste {no}.'
          },
          {
            hl: 'UM PASSO EM FALSO {No} E VOCÊ VIRA ESTATÍSTICA!',
            lead: 'A República Suprema perdoa quase tudo — exceto preguiça, sarcasmo e, especialmente, {def} fora do horário permitido.'
          }
        ],
        entities: [
          { t: 'bocejos suspeitos durante o hino nacional', g: 'm', n: 'p' },
          { t: 'suspiros de alívio perto da cancela da fronteira', g: 'm', n: 'p' },
          { t: 'piadas sussurradas na fila da padaria', g: 'f', n: 'p' },
          { t: 'olhares irônicos para o retrato do Líder', g: 'm', n: 'p' },
          { t: 'comentários desanimados sobre o preço do nabo', g: 'm', n: 'p' },
          { t: 'elogios indevidos ao clima de Valéria do Sul', g: 'm', n: 'p' },
          { t: 'atraso de três segundos no aplauso oficial', g: 'm', n: 's' },
          { t: 'rascunho de reclamação no verso do guardanapo', g: 'm', n: 's' },
          { t: 'sonhos não declarados com férias na praia', g: 'm', n: 'p' },
          { t: 'conversas em voz baixa atrás da guarita', g: 'f', n: 'p' },
          { t: 'sorriso com aparência duvidosa de sarcasmo', g: 'm', n: 's' },
          { t: 'perguntas indiscretas sobre o sumiço do vizinho', g: 'f', n: 'p' }
        ],
        twists: [
          'Sorria na fila! Câmeras imaginárias podem estar funcionando perfeitamente hoje.',
          'Nosso interrogatório é 100% acolhedor: servimos água morna e fazemos a mesma pergunta até você concordar com a resposta.',
          'Se ouvir batidas na porta às três da manhã, fique tranquilo: provavelmente é só o leiteiro armado do Comitê.',
          'O silêncio obsequioso evita dores de cabeça, processos retroativos e mudanças abruptas de endereço postal.',
          'Ninguém desaparece em Kravóvia — alguns cidadãos apenas aceitam promoções repentinas para o subsolo do Oblast Sul.',
          'Atenção, inspetor: há sempre três substitutos famintos esperando você errar um único carimbo na guarita.',
          'Sua liberdade de expressão está garantida dentro do limite seguro de zero palavras contra o governo.',
          'A ficha criminal de quem colabora demora meses para ser aberta; a dos outros já vem pré-carimbada de fábrica.',
          'Evite pensar alto perto de encanamentos, postes, pombos ou colegas muito simpáticos.',
          'Respire devagar, abaixe os olhos e lembre-se de que a parede atrás de você talvez seja apenas tinta sobre microfone.'
        ],
        slogans: [
          'SORRIA COM SINCERIDADE — ESTAMOS CRONOMETRANDO!',
          'OLHOS NO CARIMBO, MÃOS À VISTA, OPINIÕES NO BOLSO!',
          'QUEM NÃO DEVE NÃO TREME — MAS TREMA POR RESPEITO!',
          'A GUARITA VIGIA A FRONTEIRA; NÓS VIGIAMOS A GUARITA!',
          'APLAUSO FROUXO É CONFISSÃO DE CULPA!',
          'SUA TRANQUILIDADE TERMINA ONDE COMEÇA SUA CURIOSIDADE!',
          'OBEDEÇA PRIMEIRO, PERGUNTE NUNCA!',
          'KRAVÓVIA TE AMA — E SABE ONDE VOCÊ GUARDA OS CHINELOS!'
        ]
      }
    },

    // ========================================================================
    // 4. BANCOS COMBINATÓRIOS — LADO CONTRA O REGIME (4 TONS)
    //    Cada tom: 10 templates × 12 entidades × 10 twists × 8 slogans = 9.600
    // ========================================================================
    anti: {
      // ----------------------------------------------------------------------
      // CONTRA O REGIME — CHANTAGEM (Extorsão cínica sobre podres do posto)
      // ----------------------------------------------------------------------
      chantagem: {
        templates: [
          {
            hl: 'SABEMOS SOBRE {Def}, INSPETOR — DEIXE O CAMINHÃO PASSAR!',
            lead: 'Que sujeira deliciosa encontramos na semana passada: temos testemunhas, data e hora exata {do}, prontinhas para ir parar no correio do Comissário.'
          },
          {
            hl: 'BELO UNIFORME! PENA QUE TEMOS PROVAS {Do}...',
            lead: 'Você posa de carimbador incorruptível na frente dos oficiais, mas basta um envelope nosso revelar {def} para o seu turno virar temporada na cela.'
          },
          {
            hl: 'UM CARIMBO VERDE HOJE ESCONDE {Def} PARA SEMPRE!',
            lead: 'Negócio simples entre pessoas práticas: faça vista grossa para nossa carga noturna e ninguém no Palácio Cinzento ouvirá falar {do}.'
          },
          {
            hl: 'GUARDAMOS SEU SEGREDO A SETE CHAVES: {Def}!',
            lead: 'Mantemos com carinho um dossiê completo sobre {def}; seria uma tragédia se esse papelzinho caísse por acidente na mesa do Inspetor-Chefe.'
          },
          {
            hl: 'CARIMBE "APROVADO" OU EXPLICAMOS {Def} NA RÁDIO PIRATA!',
            lead: 'Imagine toda Kravograd sintonizando às 20h para ouvir a história hilária {do} com direito a sonoplastia e nome completo.'
          },
          {
            hl: 'NÓS VIMOS TUDO: {Def} {n:VALE|VALEM} UMA CANCELA ABERTA!',
            lead: 'Não adianta suar frio atrás do vidro da guarita: fotografamos {def} com lente importada de Ostmark e a nitidez ficou espetacular.'
          },
          {
            hl: 'INSPETOR, QUANTO VALE O SILÊNCIO SOBRE {Def}?',
            lead: 'Não queremos seus créditos desvalorizados — basta deixar dois furgões da Resistência cruzarem sem revista e arquivamos {def} no fundo do rio.'
          },
          {
            hl: 'VOCÊ TEM DOIS MINUTOS ANTES QUE {Def} {n:VIRE|VIREM} CARTAZ!',
            lead: 'Já mandamos rodar quinhentos folhetos detalhando {def}; um único gesto cooperativo seu na fronteira cancela a distribuição no bairro.'
          },
          {
            hl: 'QUE COISA FEIA, CAMARADA: LOGO VOCÊ ENVOLVIDO {No}!',
            lead: 'Se o Tribunal de Pureza Moral descobrir {def}, nem a sua coleção de carimbos novos vai salvar seu pescoço do interrogatório.'
          },
          {
            hl: 'AJUDE A RESISTÊNCIA — E NÓS ESQUECEMOS {Def}!',
            lead: 'Todo mundo tem um deslize na ditadura, inspetor; o seu se chama "{bare}", e o preço da nossa amnésia é bem mais barato que a prisão.'
          }
        ],
        entities: [
          { t: 'suborno em queijo que você aceitou na quinta-feira', g: 'm', n: 's' },
          { t: 'caixa de café de Korinth escondida no seu armário', g: 'f', n: 's' },
          { t: 'dois passaportes vencidos carimbados de olhos fechados', g: 'm', n: 'p' },
          { t: 'foto sua roncando sobre o manual de decretos', g: 'f', n: 's' },
          { t: 'recibo do rádio estrangeiro no seu porta-malas', g: 'm', n: 's' },
          { t: 'garrafa de vinho de Valéria atrás da lixeira da guarita', g: 'f', n: 's' },
          { t: 'bilhete comprometedor trocado com a contrabandista ruiva', g: 'm', n: 's' },
          { t: 'carimbo falsificado que sumiu da gaveta do supervisor', g: 'm', n: 's' },
          { t: 'moedas estrangeiras costuradas no forro do seu casaco', g: 'f', n: 'p' },
          { t: 'piada proibida rabiscada no verso do relatório oficial', g: 'f', n: 's' },
          { t: 'caminhão de batatas que você liberou sem pesagem', g: 'm', n: 's' },
          { t: 'retrato do Líder que você usa para nivelar a mesa bamba', g: 'm', n: 's' }
        ],
        twists: [
          'Os negativos das fotos já estão guardados em três porões diferentes — e um deles fica embaixo do prédio do seu chefe.',
          'Não leve para o lado pessoal: em um país onde o governo chantageia com sabão, nós chantageamos com estilo.',
          'Pense bem: a Resistência paga em silêncio e café quente; o Partido paga em suspeita e transferência para o gelo.',
          'Nosso fotógrafo clandestino manda elogios pela sua expressão de pânico quando a luz da guarita piscou.',
          'Se tentar nos denunciar, o mesmo agente que abrir sua carta vai receber uma cópia autenticada do seu dossiê.',
          'Feche os olhos por trinta segundos quando passar o furgão azul e prometemos nunca contar para sua sogra.',
          'Até o porteiro do Ministério da Censura já perguntou se a fofoca da semana é sobre você — depende só do seu carimbo.',
          'A vantagem de cooperar conosco é simples: nós realmente cumprimos o trato quando recebemos o favor.',
          'Não precisa tremer: rasgue a multa, levante a cancela e continue fingindo que é o funcionário do mês.',
          'Se preferir bancar o herói estatal, leve escova de dentes para o turno de amanhã — você vai precisar.'
        ],
        slogans: [
          'CARIMBO VERDE PARA NÓS, FICHA LIMPA PARA VOCÊ!',
          'UM FAVOR NA GUARITA EVITA FAMA NA RÁDIO PIRATA!',
          'QUEM TEM TELHADO DE VIDRO NÃO CONFISCA PEDRA!',
          'COOPERE COM O PORÃO — NÓS TEMOS FILME FOTOGRÁFICO!',
          'LEVANTAR A CANCELA É MAIS LEVE QUE EXPLICAR O SUBORNO!',
          'SEU SEGREDO DURA EXATAMENTE O TEMPO DA SUA COLABORAÇÃO!',
          'FAÇA VISTA GROSSA HOJE E DURMA EM CASA AMANHÃ!',
          'CORRUPTO CONTRA CORRUPTO, PELO MENOS A GENTE TEM HUMOR!'
        ]
      },

      // ----------------------------------------------------------------------
      // CONTRA O REGIME — INFLUÊNCIA (Aliciamento e tentação estrangeira/rebelde)
      // ----------------------------------------------------------------------
      influencia: {
        templates: [
          {
            hl: 'A 500 METROS DAQUI {n:EXISTE|EXISTEM} {Bare} — E NINGUÉM VAI PRESO!',
            lead: 'Enquanto o alto-falante jura que o mundo acabou, basta cruzar a fronteira para encontrar {def} sem precisar beijar estátua alguma.'
          },
          {
            hl: 'EM KORINTH, {Def} {n:FUNCIONA|FUNCIONAM} SEM DECRETO!',
            lead: 'Parece ficção científica para quem nasceu em Kravograd, mas lá fora {def} não {n:exige|exigem} fila, senha nem atestado de patriotismo.'
          },
          {
            hl: 'ACORDE, CAMARADA: VOCÊ MERECE {Def}!',
            lead: 'O Partido passou quarenta anos convencendo você de que {def} {n:é|são} luxo perigoso, só porque os ministros querem tudo para eles.'
          },
          {
            hl: 'DESERTE ANTES DA NEVASCA — LÁ FORA HÁ {Bare}!',
            lead: 'Pense na loucura: em Valéria do Sul as pessoas desfrutam {do} numa terça-feira comum e ainda escolhem o que querem ouvir no rádio.'
          },
          {
            hl: 'JÁ ESQUECEU COMO É VIVER COM {Def}?',
            lead: 'Seus avós lembram, os turistas de Morávia exibem, e só o Palácio Cinzento finge que {def} {n:faz|fazem} mal à saúde cívica.'
          },
          {
            hl: 'TROQUE O CINZA ETERNO {Pelo}!',
            lead: 'A Resistência e os vizinhos livres oferecem algo escandaloso: um país onde {def} {n:chega|chegam} sem precisar denunciar ninguém.'
          },
          {
            hl: 'O QUE O CENSOR ESCONDE? {Def} DO OUTRO LADO!',
            lead: 'Eles constroem muros altos não para impedir invasores, mas para evitar que você veja {def} brilhando a dois quilômetros daqui.'
          },
          {
            hl: 'IMAGINE ACORDAR NUM PAÍS COM {Def}!',
            lead: 'Sem sirene às cinco da manhã, sem discurso de quatro horas e com {def} à disposição de quem trabalha — dá para acreditar?'
          },
          {
            hl: 'POR QUE CONGELAR AQUI SE EM VALÉRIA TÊM {Bare}?',
            lead: 'Você passa o turno inteiro protegendo a miséria dos chefes enquanto qualquer aprendiz além da cancela aproveita {def}.'
          },
          {
            hl: 'A REVOLUÇÃO COMEÇA QUANDO VOCÊ EXIGE {Def}!',
            lead: 'Não é ganância capitalista querer dignidade básica: quem proíbe {def} só tem medo de ver o povo feliz demais para obedecer.'
          }
        ],
        entities: [
          { t: 'pão macio que não quebra os dentes', g: 'm', n: 's' },
          { t: 'aquecedor que esquenta sem precisar rezar', g: 'm', n: 's' },
          { t: 'café de verdade sem pó de serragem', g: 'm', n: 's' },
          { t: 'ponte nova que aguenta um caminhão inteiro', g: 'f', n: 's' },
          { t: 'carros com quatro pneus do mesmo tamanho', g: 'm', n: 'p' },
          { t: 'salário que compra mais do que três nabos', g: 'm', n: 's' },
          { t: 'jornais onde a previsão do tempo não é segredo', g: 'm', n: 'p' },
          { t: 'sabonete que faz espuma em vez de faísca', g: 'm', n: 's' },
          { t: 'eletricidade firme depois das oito da noite', g: 'f', n: 's' },
          { t: 'rádios com música além de marchas militares', g: 'm', n: 'p' },
          { t: 'prateleiras cheias o ano inteiro sem racionamento', g: 'f', n: 'p' },
          { t: 'manteiga amarela sem formulário de aprovação', g: 'f', n: 's' }
        ],
        twists: [
          'Detalhe curioso: os filhos dos próprios Ministros de Kravóvia já estudam em Korinth e comem lá o que proíbem aqui.',
          'Em Porto Valéria até os gatos de rua têm uma rotina mais digna do que um funcionário exemplar do nosso Posto 4.',
          'Da próxima vez que o alto-falante elogiar o racionamento, pergunte qual foi o prato principal no banquete do Palácio Cinzento.',
          'Em Ostmark o cidadão reclama do governo em voz alta no bar — e volta para casa pela mesma porta por onde saiu.',
          'Nenhuma ditadura sobrevive ao momento em que um guarda percebe que merece mais do que sopa rala e medalha de lata.',
          'Em Morávia existem vinte sabores de geleia; aqui existem vinte tipos de multa por pensar em geleia.',
          'Traga sua família para o lado certo da história — o lado onde o inverno não entra pela fresta da parede oficial.',
          'O único motivo para o muro ter arame farpado virado para dentro é que eles sabem exatamente para onde todo mundo quer ir.',
          'Se o regime fosse realmente o paraíso na Terra, não precisaria de metralhadora para convencer os moradores a ficar.',
          'Você não precisa virar herói hoje: basta parar de acreditar em quem te chama de patriota enquanto esvazia seu prato.'
        ],
        slogans: [
          'EM KORINTH O AQUECEDOR FUNCIONA E NINGUÉM PRENDE BATATA!',
          'DESERTE DO CINZA — O SOL NÃO COBRA CARIMBO!',
          'TROQUE O MEDO POR CAFÉ QUENTE!',
          'SE O MURO É PARA TE PROTEGER, POR QUE AS ARMAS APONTAM PARA DENTRO?',
          'OUTRO LADO DA FRONTEIRA: MESMO PLANETA, SÉCULO DIFERENTE!',
          'ABRA OS OLHOS ANTES QUE TRIBUTEM AS PÁLPEBRAS!',
          'DIGNIDADE NÃO É CONTRABANDO — É DIREITO!',
          'JUNTE-SE A QUEM AINDA LEMBRA O GOSTO DO PÃO FRESCO!'
        ]
      },

      // ----------------------------------------------------------------------
      // CONTRA O REGIME — ZOMBARIA (Escárnio brutal de líderes, obras e leis)
      // ----------------------------------------------------------------------
      zombaria: {
        templates: [
          {
            hl: 'PARABÉNS AO PALÁCIO: {Def} {n:VIROU|VIRARAM} PIADA MUNDIAL!',
            lead: 'O Ministério da Verdade tentou disfarçar com três comunicados urgentes, mas {def} já {n:faz|fazem} até os diplomatas de Ostmark chorarem de rir.'
          },
          {
            hl: 'SÓ EM KRAVÓVIA {Def} {n:É|SÃO} VENDID{gn:O|A|OS|AS} COMO MILAGRE!',
            lead: 'A Voz de Kravóvia publicou capa triunfal elogiando {def}, provando que a única indústria que funciona aqui é a de cara de pau.'
          },
          {
            hl: 'O GOVERNO JUROU QUE {Def} {n:FOI|FORAM} UM SUCESSO!',
            lead: 'Segundo a nota oficial, {def} {n:superou|superaram} todas as metas — principalmente a meta de humilhar a engenharia humana diante do planeta.'
          },
          {
            hl: 'ATÉ O CENSOR RIU ESCONDIDO {Do}!',
            lead: 'Dizem que precisaram trocar dois datilógrafos no Palácio Cinzento porque ninguém conseguia digitar o elogio {ao} sem ter crise de riso.'
          },
          {
            hl: 'DESASTRE? NÃO! CHAMAM {Def} DE "VITÓRIA ALTERNATIVA"!',
            lead: 'No dicionário mágico do Partido, {def} não {n:passa|passam} de um triunfo incompreendido por quem tem a mania burguesa de usar os olhos.'
          },
          {
            hl: 'MAIS UMA OBRA-PRIMA DO LÍDER: {Def}!',
            lead: 'Gastaram o orçamento de três safras de trigo {no}, e o resultado ficou tão ridículo que nem os espiões estrangeiros tiveram coragem de copiar.'
          },
          {
            hl: 'RESPEITEM {Def} — CUSTOU SEIS ANOS DE IMPOSTO!',
            lead: 'Você ficou sem sabão, sem carvão e sem feriado para financiar {def}, então pelo menos tenha a educação de aplaudir essa vergonha.'
          },
          {
            hl: 'URGENTE: PROIBIRAM RIR {Do} EM LOCAL PÚBLICO!',
            lead: 'Um decreto da madrugada estabeleceu multa pesada para quem apontar para {def} e perguntar se o projeto foi feito por um bode vendado.'
          },
          {
            hl: 'HISTÓRICO: {Def} {n:BATEU|BATERAM} O RECORDE DE ABSURDO!',
            lead: 'Se existisse Olimpíada de Incompetência com Pompa Militar, Kravóvia levaria ouro, prata e bronze só apresentando {def}.'
          },
          {
            hl: 'EXPLIQUE {Def} PARA UMA CRIANÇA SEM CORAR!',
            lead: 'Nem o propagandista mais bem pago da rádio estatal consegue defender {def} sem beber três copos de água morna e desviar o olhar.'
          }
        ],
        entities: [
          { t: 'ponte recém-inaugurada que virou transporte submarino', g: 'f', n: 's' },
          { t: 'bigode oficial com orçamento próprio de defesa', g: 'm', n: 's' },
          { t: '4º Plano Quinquenal que já dura doze anos', g: 'm', n: 's' },
          { t: 'estátua de 90 metros que inclinou na direção de Valéria', g: 'f', n: 's' },
          { t: 'Ministério da Verdade que errou o ano no calendário', g: 'm', n: 's' },
          { t: 'trator estatal que só anda de ré e em ladeira', g: 'm', n: 's' },
          { t: 'racionamento de sal anunciado como dieta olímpica', g: 'm', n: 's' },
          { t: 'hino nacional com quarenta e sete estrofes obrigatórias', g: 'm', n: 's' },
          { t: 'foguete espacial montado com lata de sardinha', g: 'm', n: 's' },
          { t: 'usina hidrelétrica erguida num rio seco há dez anos', g: 'f', n: 's' },
          { t: 'inflação oficial de zero por cento que triplicou o pão', g: 'f', n: 's' },
          { t: 'eleição histórica vencida pelo Líder com 148% dos votos', g: 'f', n: 's' }
        ],
        twists: [
          'Nosso Ministério da Verdade garantiu que a ponte não caiu: ela apenas aderiu espontaneamente à navegação subaquática.',
          'Se o Generalíssimo decretar que a neve é quente, o jornal de amanhã sai com receita de sorvete de cascalho.',
          'A única coisa que cresce mais rápido do que a fila do pão em Kravóvia é o número de medalhas no peito de quem nunca foi à guerra.',
          'Em Kravograd o futuro é sempre garantido — o difícil mesmo é prever o que vai acontecer com o passado na edição de amanhã.',
          'Os engenheiros do regime conseguiram um feito inédito: construir um carro estatal que já sai da fábrica precisando ser empurrado.',
          'O Partido prometeu erradicar a pobreza até 1985; como não conseguiu, proibiu a palavra "pobreza" e declarou missão cumprida.',
          'Perguntaram ao Ministro da Economia por que faltam sapatos, e ele respondeu que o povo kravo desenvolveu cascos patrióticos.',
          'Nosso exército tem dez mil carimbos novos, oito mil bandeiras e três caminhões que dividem a mesma bateria.',
          'Quando o ditador tosse no microfone, três compositores estatais correm para registrar a melodia como sinfonia nacional.',
          'A burocracia daqui é tão lenta que até o apocalipse teria que esperar senha na fila do protocolo.'
        ],
        slogans: [
          'KRAVÓVIA: ONDE A REALIDADE É CONTRAVENÇÃO!',
          'RIR DO TIRANO É O ÚNICO AQUECEDOR QUE FUNCIONA!',
          'A PONTE CAIU? NÃO — FOI PROMOVIDA A SUBMARINO!',
          '148% DOS ELEITORES CONCORDAM: O ÁBACO ESTÁ QUEBRADO!',
          'GRANDES ESTÁTUAS, PEQUENOS CÉREBROS NO PALÁCIO!',
          'SE O DECRETO É ESTÚPIDO, É PORQUE É ORIGINAL DE FÁBRICA!',
          'CINCO ANOS DE PLANO, DOZE ANOS DE DESCULPA!',
          'O REI ESTÁ NU — E AINDA COBROU IMPOSTO SOBRE A ROUPA!'
        ]
      },

      // ----------------------------------------------------------------------
      // CONTRA O REGIME — AMEAÇA (Ultimato irônico e aviso da Resistência)
      // ----------------------------------------------------------------------
      ameaca: {
        templates: [
          {
            hl: 'CUIDADO COM {Def}, CAMARADA CARIMBADOR!',
            lead: 'O inverno é comprido, a neblina é densa e a Resistência anda reparando com carinho excessivo {no} desde a madrugada de terça.'
          },
          {
            hl: 'ANOTE NA AGENDA: {Def} {n:VAI|VÃO} AMANHECER {n:DIFERENTE|DIFERENTES}!',
            lead: 'Cada vez que um capacho do regime aperta demais o cinto do povo, nossos mecânicos noturnos fazem uma visitinha cortês {ao}.'
          },
          {
            hl: 'CONTINUE BAJULANDO O PARTIDO E TESTE {Def}!',
            lead: 'Os generais dormem em mansões aquecidas em Kravograd, mas é você quem precisa confiar {no} no meio da noite congelante.'
          },
          {
            hl: 'ULTIMATO AMIGÁVEL: REVISE {Def} ANTES DO PRÓXIMO TURNO!',
            lead: 'Não queremos estragar o seu fim de semana, mas descobrimos exatamente como transformar {def} numa dor de cabeça épica para o posto.'
          },
          {
            hl: 'A RESISTÊNCIA JÁ MEDIU {Def} COM FITA MÉTRICA!',
            lead: 'Acha que o uniforme cinza te protege de tudo? Pergunte ao guarda anterior o que aconteceu quando subestimou nossos planos para {def}.'
          },
          {
            hl: 'QUEM BATE O CARIMBO VERMELHO DEMAIS ARRISCA {Def}!',
            lead: 'Fica o aviso bem-humorado de quem conhece cada atalho da cerca: sua crueldade burocrática está deixando {def} na nossa lista VIP.'
          },
          {
            hl: 'QUE {n:FRÁGIL|FRÁGEIS} {n:PARECE|PARECEM} {Def} NESSA NEBLINA...',
            lead: 'Seria uma chateação terrível se um vento misterioso — acompanhado de três chaves de fenda — resolvesse rearrumar {def} às 02h00.'
          },
          {
            hl: 'PODE CHAMAR A PATRULHA — JÁ PASSAMOS {Pelo}!',
            lead: 'Enquanto os oficiais jogam xadrez bêbados no quartel, deixamos um cartão de visitas inesquecível bem {no}.'
          },
          {
            hl: 'OS DIAS DO REGIME ESTÃO CONTADOS — E {Def} {n:ESTÁ|ESTÃO} NA MIRA!',
            lead: 'Quando o muro cair, os ministros fogem de helicóptero; quem sobrar segurando o carimbo vai ter que explicar {def} para a multidão.'
          },
          {
            hl: 'PEQUENA DICA DE SOBREVIVÊNCIA: VIGIE {Def}!',
            lead: 'Você inspeciona malas o dia inteiro procurando contrabando, mas esqueceu completamente de olhar o que anda acontecendo com {def}.'
          }
        ],
        entities: [
          { t: 'tranca enferrujada da sua guarita', g: 'f', n: 's' },
          { t: 'cadeado frouxo do depósito de confiscos', g: 'm', n: 's' },
          { t: 'fio desencapado do alto-falante oficial', g: 'm', n: 's' },
          { t: 'pneus carecas da viatura do Comissário', g: 'm', n: 'p' },
          { t: 'chaminé entupida do posto de controle', g: 'f', n: 's' },
          { t: 'lista de delatores trancada na sua gaveta', g: 'f', n: 's' },
          { t: 'tanque quase vazio do gerador estatal', g: 'm', n: 's' },
          { t: 'cancela velha que trava toda vez que venta', g: 'f', n: 's' },
          { t: 'carimbo vermelho que você adora bater com força', g: 'm', n: 's' },
          { t: 'placa dourada pregada na parede do gabinete', g: 'f', n: 's' },
          { t: 'estoque secreto de charutos do Inspetor-Chefe', g: 'm', n: 's' },
          { t: 'arquivo morto onde você esconde as multas', g: 'm', n: 's' }
        ],
        twists: [
          'Sua guarita tem tranca velha e o inverno é longo, camarada carimbador — escolha seus inimigos com mais carinho.',
          'Não precisa chamar reforços: metade dos mecânicos do quartel já janta conosco no porão às sextas-feiras.',
          'Se a luz da guarita piscar três vezes hoje à noite, não é queda de tensão — somos nós dando boa-noite.',
          'Você conhece os nomes de quem passa pela fronteira; nós conhecemos o caminho que você faz até a padaria.',
          'Carimbar com arrogância gasta tinta e paciência — e a nossa paciência acabou junto com o carvão de novembro.',
          'A história costuma ser muito irônica com quem obedeceu ordens estúpidas com entusiasmo excessivo.',
          'Relaxe: não somos selvagens como o Partido — só gostamos de lembrar que até o muro mais grosso tem rachadura.',
          'Quando o vento uivar na guarita, lembre-se de que o Generalíssimo não vai descer do palácio para segurar sua porta.',
          'Deixe passar quem só quer viver em paz, ou descubra quão criativos ficamos com barbante, graxa e pólvora úmida.',
          'O relógio está correndo, inspetor: de que lado da cancela você quer estar quando a música parar?'
        ],
        slogans: [
          'TRANCA VELHA, INVERNO LONGO — PENSE BEM, CARIMBADOR!',
          'A RESISTÊNCIA VÊ ATÉ ONDE O FAROL DA GUARITA NÃO ALCANÇA!',
          'QUEM SERVE TIRANO COM ZELO HERDA A CONTA DO BANQUETE!',
          'CUIDADO AO CARIMBAR: O TINTEIRO PODE MUDAR DE LADO!',
          'NEM TODO RATO NO PORÃO ESTÁ PROCURANDO QUEIJO!',
          'O MURO É ALTO, MAS A RACHADURA É NOSSA!',
          'SEJA ESPERTO HOJE PARA NÃO VIRAR NOTA DE RODAPÉ AMANHÃ!',
          'NÓS NÃO TEMOS TANQUES — TEMOS TEMPO, CHAVE-MESTRA E MEMÓRIA!'
        ]
      }
    }
  };

  // ==========================================================================
  // 5. CÁLCULO EXATO DE VARIAÇÕES (GARANTINDO 50% PRÓ / 50% CONTRA)
  // ==========================================================================
  function countSideVariations(side) {
    var formats = FORMATS[side];
    var envelopeCount = 0;
    for (var i = 0; i < formats.length; i++) {
      envelopeCount += formats[i].senders.length * formats[i].footers.length;
    }
    var toneCoreTotal = 0;
    for (var t = 0; t < TONES.length; t++) {
      var bucket = CONTENT[side][TONES[t]];
      toneCoreTotal +=
        bucket.templates.length *
        bucket.entities.length *
        bucket.twists.length *
        bucket.slogans.length;
    }
    return envelopeCount * toneCoreTotal;
  }

  var PRO_COUNT = countSideVariations('pro');
  var ANTI_COUNT = countSideVariations('anti');
  var TOTAL_COUNT = PRO_COUNT + ANTI_COUNT;

  function getVariationCount() {
    var proPct = TOTAL_COUNT ? Math.round((PRO_COUNT / TOTAL_COUNT) * 100) : 50;
    var antiPct = 100 - proPct;
    return {
      total: TOTAL_COUNT,
      proRegime: PRO_COUNT,
      antiRegime: ANTI_COUNT,
      proPercent: proPct,
      antiPercent: antiPct,
      formattedTotal: formatIntBR(TOTAL_COUNT),
      formattedPro: formatIntBR(PRO_COUNT),
      formattedAnti: formatIntBR(ANTI_COUNT)
    };
  }

  // ==========================================================================
  // 6. GERADOR PRINCIPAL — generate / generatePair / generateBatch
  // ==========================================================================
  function resolveSide(requestedSide, rng, hasExplicitSeed) {
    if (requestedSide === 'pro' || requestedSide === 'anti') {
      return requestedSide;
    }
    if (hasExplicitSeed) {
      return rng() < 0.5 ? 'pro' : 'anti';
    }
    sideToggleCounter = (sideToggleCounter + 1) >>> 0;
    return (sideToggleCounter % 2 === 1) ? 'pro' : 'anti';
  }

  function resolveTone(requestedTone, rng) {
    if (
      requestedTone === 'chantagem' ||
      requestedTone === 'influencia' ||
      requestedTone === 'zombaria' ||
      requestedTone === 'ameaca'
    ) {
      return requestedTone;
    }
    return TONES[pickIndex(rng, TONES.length)];
  }

  function generate(options) {
    var opts = options && typeof options === 'object' ? options : {};
    var hasExplicitSeed = opts.seed !== undefined && opts.seed !== null;
    var rawSeed = hasExplicitSeed
      ? opts.seed
      : (Date.now() ^ ((++autoCounter) * 2654435761) ^ Math.floor(Math.random() * 1000000000));

    var rng = createRng('PROP|' + String(rawSeed) + '|' + String(opts.side || 'any') + '|' + String(opts.tone || 'any'));
    var side = resolveSide(opts.side, rng, hasExplicitSeed);
    var tone = resolveTone(opts.tone, rng);

    var fmtList = FORMATS[side];
    var fmtIdx = pickIndex(rng, fmtList.length);
    var fmt = fmtList[fmtIdx];
    var senderIdx = pickIndex(rng, fmt.senders.length);
    var footerIdx = pickIndex(rng, fmt.footers.length);

    var bucket = CONTENT[side][tone];
    var tplIdx = pickIndex(rng, bucket.templates.length);
    var entIdx = pickIndex(rng, bucket.entities.length);
    var twistIdx = pickIndex(rng, bucket.twists.length);
    var sloganIdx = pickIndex(rng, bucket.slogans.length);

    var tpl = bucket.templates[tplIdx];
    var ent = bucket.entities[entIdx];
    var twist = bucket.twists[twistIdx];
    var slogan = bucket.slogans[sloganIdx];

    var headline = fillEntity(tpl.hl, ent).toUpperCase();
    var lead = fillEntity(tpl.lead, ent);
    var body = lead + ' ' + twist;

    // Índice combinatório determinístico único dentro do lado (1..921600)
    var toneIndex = TONES.indexOf(tone);
    var envStride = fmt.senders.length * fmt.footers.length;
    var envOffset = fmtIdx * envStride + senderIdx * fmt.footers.length + footerIdx;
    var coreIndex =
      (((tplIdx * bucket.entities.length + entIdx) * bucket.twists.length + twistIdx) *
        bucket.slogans.length) +
      sloganIdx;
    var corePerTone =
      bucket.templates.length *
      bucket.entities.length *
      bucket.twists.length *
      bucket.slogans.length;
    var comboNumber = ((toneIndex * corePerTone + coreIndex) * (fmtList.length * envStride) + envOffset) + 1;

    var sideTag = side === 'pro' ? 'PRO' : 'ANTI';
    var id = 'PROP-' + sideTag + '-' + pad6(comboNumber);

    return {
      id: id,
      side: side,
      sideLabel: SIDE_LABELS[side],
      tone: tone,
      toneLabel: TONE_LABELS[tone],
      format: fmt.id,
      formatLabel: fmt.label,
      sender: fmt.senders[senderIdx],
      headline: headline,
      body: body,
      slogan: slogan,
      footer: fmt.footers[footerIdx]
    };
  }

  function generatePair(seed) {
    var base = (seed !== undefined && seed !== null)
      ? Number(seed)
      : Math.floor(Math.random() * 900000) + 10000;
    if (isNaN(base)) base = hashSeed(seed) % 900000;
    return {
      pro: generate({ side: 'pro', seed: base }),
      anti: generate({ side: 'anti', seed: base + 777 })
    };
  }

  function generateBatch(count, options) {
    var n = Math.max(0, Math.floor(Number(count) || 0));
    var opts = options && typeof options === 'object' ? options : {};
    var hasExplicitSeed = opts.seed !== undefined && opts.seed !== null;
    var baseSeed = hasExplicitSeed
      ? hashSeed(opts.seed)
      : hashSeed('BATCH|' + Date.now() + '|' + Math.random());

    var rng = createRng('BATCH-ORDER|' + baseSeed);
    var sides = [];

    if (opts.side === 'pro' || opts.side === 'anti') {
      for (var i = 0; i < n; i++) sides.push(opts.side);
    } else {
      var halfPro = Math.floor(n / 2);
      var halfAnti = Math.floor(n / 2);
      if (n % 2 === 1) {
        if (rng() < 0.5) halfPro++;
        else halfAnti++;
      }
      for (var p = 0; p < halfPro; p++) sides.push('pro');
      for (var a = 0; a < halfAnti; a++) sides.push('anti');
      // Embaralha Fisher-Yates para alternância natural mantendo exatamente 50/50
      for (var s = sides.length - 1; s > 0; s--) {
        var j = pickIndex(rng, s + 1);
        var tmp = sides[s];
        sides[s] = sides[j];
        sides[j] = tmp;
      }
    }

    var out = [];
    for (var k = 0; k < n; k++) {
      out.push(generate({
        side: sides[k],
        tone: opts.tone || 'any',
        seed: baseSeed + k * 7919 + 17
      }));
    }
    return out;
  }

  // ==========================================================================
  // 7. EXPORTAÇÃO GLOBAL (SEM ES MODULES)
  // ==========================================================================
  var API = {
    getVariationCount: getVariationCount,
    generate: generate,
    generatePair: generatePair,
    generateBatch: generateBatch
  };

  if (typeof window !== 'undefined') {
    window.FRONTIER_PROPAGANDA = API;
  } else if (typeof globalThis !== 'undefined') {
    globalThis.FRONTIER_PROPAGANDA = API;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
})();
