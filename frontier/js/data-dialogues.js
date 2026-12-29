/* ============================================================================
   FRONTEIRA DE FERRO — Motor Combinatório de Falas dos Cidadãos (js/data-dialogues.js)
   Mais de 2.500.000+ combinações naturais para todas as situações do posto:
   - Duplo sentido malicioso/ambíguo
   - Humor extremamente ácido (sátira burocrática de Kravóvia)
   - Frases engraçadas e absurdas
   - Respostas altamente duvidosas e suspeitas
   Expõe: window.FRONTIER_DIALOGUES
   Sem ES Modules.
   ============================================================================ */
(function (root) {
  'use strict';

  function pick(arr) {
    if (!arr || !arr.length) return '';
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function fillTemplate(str, vars) {
    if (!str) return '';
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return vars && vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : '';
    });
  }

  /* ==========================================================================
     1. ABERTURAS / TREJEITOS POR PERFIL (usadas em múltiplas situações)
     ========================================================================== */
  var OPENERS_CLEAN = [
    'Bom dia, inspetor.',
    'Saudações à República de concreto.',
    'Com licença, senhor fiscal.',
    '(Bate continência meio torta)',
    '(Limpa o suor da testa com o lenço)',
    '(Pigarreia educadamente)',
    'Glória a Kravóvia e ao seu carimbo.',
    'Olá, doutor da guarita.',
    '(Sorri amarelo pelo vidro)',
    'Salve, guardião do arame farpado.',
    '(Entrega os papéis com as duas mãos)',
    'Pois não, autoridade máxima do asfalto.',
    '(Ajeita o chapéu gasto)',
    'Tudo na santa paz do Comitê Central.',
    'Veja bem, meu caro inspetor,',
    'Olha só, camarada,',
    '(Respira fundo no frio da fronteira)',
    'Sem querer atrapalhar seu café frio,'
  ];

  var OPENERS_SUSPECT = [
    '(Olhando nervosamente para o retrovisor)',
    '(Suando frio apesar dos 4 graus lá fora)',
    '(Tentando esconder um sorriso culpado)',
    '(Tamborilando os dedos no volante)',
    'Escuta aqui, chefia...',
    'Olha, entre nós dois...',
    '(Piscando rápido demais)',
    'Sem pânico, inspetor...',
    '(Engolindo em seco)',
    'Calma lá, meu consagrado...',
    '(Abaixando a voz perto da janela)',
    'Antes que você tire conclusões precipitadas,',
    '(Passando a mão na nuca)',
    'Não me olhe com essa cara de auditoria,',
    'Vou ser quase cem por cento sincero:',
    '(Fingindo bocejar de tédio)',
    'Pelo amor do Líder Supremo,',
    'Olha, eu juro pela minha mãe — ou pela sua —'
  ];

  var OPENERS_ACID = [
    '(Revirando os olhos)',
    'Ah, sim, claro...',
    'Maravilha, mais burocracia.',
    '(Suspirando como quem paga imposto desde 1950)',
    'Com todo respeito à sua farda amarrotada,',
    'Se o Ministério mandou, quem sou eu pra pensar, né?',
    'Que emoção viver numa ditadura organizada!',
    '(Rindo sem humor algum)',
    'Adoro quando o Estado se preocupa tanto comigo.',
    'Olha o tamanho do poder que um carimbo dá...',
    'Fantástico, só faltava essa hoje.',
    'Como diz o jornal, está tudo ótimo —',
    '(Balançando a cabeça em descrença)',
    'É incrível como aqui tudo demora o dobro:',
    'Parabéns pelo entusiasmo cívico, mas',
    'Não sei se rio ou se choro, inspetor:'
  ];

  /* ==========================================================================
     2. COMPLEMENTOS DE DUPLO SENTIDO, HUMOR ÁCIDO, ENGRAÇADOS E DUVIDOSOS
     ========================================================================== */
  var TWISTS_DUPLO_SENTIDO = [
    'Pode enfiar a mão bem fundo aí atrás, só avise antes que eu me assuste.',
    'O negócio é duro, comprido e esquenta quando a gente mexe demais, mas é 100% legal.',
    'Se você apertar com jeitinho na entrada, vai ver que desliza sem fazer barulho.',
    'Minha mulher disse que eu nunca levo nada grande o suficiente, mas hoje o porta-malas tá lotado.',
    'Não repare na umidade lá dentro — viagem longa sempre deixa tudo meio melado.',
    'Já me revistaram em três postos hoje e todos saíram satisfeitos, viu?',
    'É bem apertado pra entrar, mas com um pouco de lubrificante administrativo passa liso.',
    'Se o senhor quiser dar uma apalpada rápida pra conferir a firmeza, fique à vontade.',
    'Dizem que o meu pacote chama atenção, mas é só o jeito que eu amarrei.',
    'Não se assuste com o tamanho do volume — a embalagem sempre engana os curiosos.',
    'Eu gosto de despacho rápido, mas se quiser caprichar na revista eu aguento.',
    'Quando eu abro o fundo, todo mundo arregala o olho, mas é puro trabalho manual.',
    'Prometo que não morde, só dá uma vibradinha quando você encosta no lugar certo.',
    'O pessoal da alfândega adora mexer nas minhas caixas, deve ser o charme.',
    'Tá tudo bem embalado no plástico, porque prevenção nunca é demais numa fronteira dessas.',
    'Se o senhor mexer devagarinho no fecho, ele cede na hora sem precisar forçar.',
    'Fica tranquilo: eu só meto a cara onde o carimbo permite.',
    'Dizem que é proibido sentir prazer na inspeção, mas o senhor tá se esforçando demais!'
  ];

  var TWISTS_ACID = [
    'Afinal, em Kravóvia até o ar que a gente respira precisa de três vias autenticadas.',
    'Pelo menos na fila da fronteira ninguém tenta me vender a safra imaginária de beterrabas.',
    'Relaxa, seu salário estatal não paga nem a tinta do carimbo que você tá gastando.',
    'Se eficiência desse cadeia, esse posto inteiro já tava em liberdade condicional.',
    'O jornal disse que a economia cresceu 400%, pena que só cresceu o tamanho dos buracos na estrada.',
    'A cada decreto novo eu perco dois neurônios e ganho uma multa diferente.',
    'Dizem que a democracia é ruim, mas pelo menos lá ninguém prende gente por causa de um tomate.',
    'Fique tranquilo, se eu fosse espião teria escolhido um país com aquecimento central.',
    'O Ministério da Verdade jurou que hoje ia fazer sol — e olha eu aqui congelando.',
    'Com esse nível de paranoia, já já vão exigir passaporte pro estepe do carro.',
    'A única coisa que funciona rápido em Kravóvia é a multa descontada no contracheque.',
    'Meu vizinho sumiu semana passada porque espirrou durante o hino; eu nem respiro direito.',
    'Se eu soubesse que precisava de doutorado em burocracia pra dirigir, tinha comprado um burro.',
    'Dizem que o muro é pra proteger a gente — curioso que as metralhadoras apontam pra dentro.',
    'Não se preocupe, o Partido já confiscou minha alegria em 1978, não sobrou nada ilegal.',
    'Se a ponte cair com meu carro, pelo menos o relatório vai dizer que foi um triunfo da engenharia.',
    'A fila estava tão longa que meu passaporte quase venceu entre a placa e a guarita.',
    'Pelo ritmo de hoje, o senhor vai se aposentar antes de terminar de ler meu manifesto.'
  ];

  var TWISTS_DUVIDOSO = [
    'Aquele barulho de coisa batendo no porta-malas é só... um melão muito agitado.',
    'Se você achar algo estranho, provavelmente caiu do caminhão da frente e entrou no meu tanque.',
    'Meu primo me pediu pra entregar isso sem perguntar o que era — e eu respeito a família.',
    'Esse cheiro forte? É perfume francês barato, não tem nada a ver com solvente industrial.',
    'As marcas de solda nova no assoalho são... reforço contra lombada.',
    'Não ligue se o documento estiver meio morno, acabei de passar ferro na camisa com ele no bolso.',
    'A assinatura tá tremida porque eu assinei em cima de um trator em movimento.',
    'O sujeito que me vendeu esse carro jurou que a placa era original de fábrica!',
    'Eu nem sabia que existia um compartimento ali — deve ser brinde da concessionária.',
    'Se a balança der mais peso, é porque eu almocei feijoada reforçada antes de sair.',
    'Esse pó branco na borda da caixa? Farinha de mandioca importada, juro!',
    'Meu nome mudou um pouquinho de um papel pro outro porque o escrivão era míope.',
    'A validade venceu ontem? Que coincidência maluca, o calendário lá de casa tá atrasado!',
    'Eu parei num bar na estrada e um desconhecido simpático disse que ia "cuidar" da minha carga.',
    'Se tocar um bip dentro da mala, é só meu despertador de corda... modelo digital.',
    'Não sei por que o cachorro tá olhando pra mim assim — talvez eu tenha pisado em presunto.',
    'A foto não parece comigo porque eu cortei o bigode, emagreci 20 quilos e mudei de nariz.',
    'Esse selo brilhando diferente é edição limitada comemorativa, o senhor não recebeu o memorando?'
  ];

  var TWISTS_ENGRACADO = [
    'Minha sogra tá esperando em {dest} e se eu atrasar ela vai achar que eu fugi pro exterior.',
    'O rádio do meu carro só pega a estação estatal e uma receita de sopa de repolho em loop.',
    'Eu já tomei quatro cafés hoje e ainda tô menos nervoso que o fiscal do turno passado.',
    'Meu cachorro comeu a primeira via do recibo, então trouxe a segunda mastigada só nas pontas.',
    'Se eu ficar preso hoje, avisa lá em casa pra desligarem o forno da batata.',
    'Vim dirigindo só com a terceira marcha funcionando e a fé no motor a gasolina batizada.',
    'O pneu tá tão careca que dá pra ver o futuro da República refletido na borracha.',
    'Eu juro que tentei ler os decretos de hoje, mas adormeci no parágrafo 47.',
    'Se o senhor me der uma multa hoje, vou ter que pagar em repolho e promessa.',
    'Meu GPS é um mapa rasgado de 1962 onde metade das cidades mudou de nome três vezes.',
    'Trouxe até marmita pra fila, porque da última vez fiz aniversário dentro do carro.',
    'Esse {vehicle} tem mais quilometragem que discurso do Ministro da Economia.',
    'Se o motor morrer agora, a gente vai ter que empurrar junto — espírito coletivo!',
    'Eu só quero entregar isso, tomar um chá morno e fingir que nunca vi essa guarita.',
    'Pelo menos aqui tem luz na guarita; no meu bairro a energia é sorteada na loteria.',
    'Prometo que se o senhor me liberar rápido, eu falo bem do seu bigode pro bairro inteiro.',
    'Dizem que rir é proibido na fronteira, então vou fazer cara de estátua triste.',
    'Se o senhor carimbar forte assim, vai acordar os funcionários do turno da noite.'
  ];

  /* ==========================================================================
     3. FECHOS / REMATES FINAIS (combináveis com quase todas as respostas)
     ========================================================================== */
  var CLOSERS_ALL = [
    'Vai carimbar ou vai me pedir em casamento primeiro?',
    'Fica a dica, inspetor.',
    'Mas quem manda aqui é o senhor, né?',
    'Só não demore muito que o frio tá congelando meus pecados.',
    'Se quiser conferir de novo, eu não tenho pra onde correr mesmo.',
    'A República agradece a sua desconfiança profissional.',
    'Não que eu esteja escondendo nada, claro... imagina!',
    'Pode anotar aí no seu caderninho cinza.',
    'Daqui a pouco vão cobrar imposto até por piscar na guarita.',
    'É rir pra não chorar, camarada.',
    'Enfim, faça seu trabalho que eu finjo que não tô com pressa.',
    'Se eu falar mais alguma coisa, capaz de criarem um decreto novo amanhã.',
    'Mas relaxa: até relógio quebrado acerta duas vezes por dia.',
    'Confia no processo... ou não confia, já que esse é seu emprego.',
    'Prometo não contar pra ninguém o quanto o senhor gosta de revistar caixas.',
    'Se der tudo certo, nunca mais nos vemos — amém!',
    'Agora seja bonzinho com esse carimbo aí.',
    'E antes que pergunte: não, eu não li as letras miúdas do Diário Oficial.'
  ];

  var CLOSERS_TENSE = [
    'Vamos acabar logo com isso, por favor.',
    'Não precisa chamar ninguém, tá tudo sob controle!',
    'Olha que eu conheço gente importante lá em cima...',
    'Você tá procurando pelo em ovo!',
    'Ninguém merece esse interrogatório de filme de espionagem.',
    'Se o senhor me prender sem prova, vai dar um trabalhão preencher a papelada!',
    'Pense bem antes de estragar o dia de nós dois.',
    'Eu só quero seguir meu caminho em paz!',
    'Para de olhar pros meus papéis como se eles fossem confessar um crime.',
    'Tá me deixando nervoso sem motivo nenhum!',
    'Aposto que o guarda do outro posto já tinha me liberado faz tempo.',
    'Isso aqui tá parecendo inquisição com carimbo de madeira!'
  ];

  /* ==========================================================================
     4. NÚCLEOS SITUACIONAIS (18 situações completas!)
     ========================================================================== */
  var CORES = {
    greeting_clean: [
      'Aqui estão meus papéis em dia — passaporte, CNH, CRLV e manifesto, tudo cheirando a cartório.',
      'Estou seguindo para {dest} a serviço de {purpose}, sem um grama fora da lei.',
      'Pode conferir tudo com calma: sou um {occupation} honesto e até lavei o para-brisa.',
      'Trouxe cada documento dobradinho pra facilitar sua vida na guarita.',
      'Vim de {origin} e estou pronto pra passar pela sua lupa implacável.',
      'Nada de truques hoje, inspetor: papelada limpa e consciência quase tranquila.',
      'Dirigindo esse {vehicle} com orgulho estatal e zero contrabando — pode conferir.',
      'Já decorei o ritual: documentos na mesa, mãos à vista e zero piadas políticas.',
      'Prometo não reclamar da fila se o senhor não inventar taxa nova.',
      'Estou em {purpose} por {stay}, com tudo registrado no livro do Partido.',
      'Pode olhar à vontade: a única coisa ilegal aqui é a feiura da minha foto no passaporte.',
      'Cheguei inteiro de {origin}, apesar das crateras patrióticas na rodovia.',
      'Documentos entregues! Se achar erro aí, a culpa é da máquina de escrever do governo.',
      'Estou mais regular que relógio de quartel — pode mandar ver na inspeção.',
      'Trouxe tudo certinho pra não dar motivo pro seu carimbo vermelho trabalhar.',
      'Mais um dia de estrada para {dest}; espero que o café da guarita esteja menos pior que ontem.'
    ],

    greeting_suspect: [
      'Toma os papéis aí rapidinho... tô num aperto danado e preciso cruzar antes do almoço.',
      'Já passei por essa fronteira mil vezes, nem precisa ficar fuçando tudo hoje!',
      'Tudo absolutamente normal no {vehicle}, juro! Nem vale a pena abrir o porta-malas.',
      'Se o senhor carimbar sem fazer cena, a fila anda e ninguém perde tempo.',
      'Olha, tá tudo "mais ou menos" em ordem — detalhes burocráticos a gente releva, né?',
      'Não repara se eu estiver suando, o aquecedor desse {vehicle} travou no máximo... no inverno.',
      'Vim de {origin} sem parar em lugar nenhum — não sei por que o motor tá tão quente.',
      'Os papéis estão aí; se algum número parecer torto, é ilusão de ótica da neblina.',
      'Estou levando só coisinha boba para {dest}, nada que mereça Raio-X ou cachorro.',
      'Hoje eu tô sem paciência pra teatro estatal — carimba logo esse passaporte!',
      'Olha, o último fiscal nem olhou a carga e ficou super feliz com a minha educação.',
      'Prometo que não tem nada vivo, metálico ou explosivo aí atrás... quase certeza.',
      'Meu relógio tá correndo e meu patrão em {dest} não gosta de atrasos nem de perguntas.',
      'Não encosta muito na lataria que a tinta... digo, a sujeira ainda tá fresca.',
      'Entrega os papéis, bate o verde e finge que a gente nunca se esbarrou, combinado?',
      'É uma viagem totalmente rotineira de {purpose}, não há absolutamente nada pra ver aqui!'
    ],

    destino_normal: [
      'Saí de {origin} rumo a {dest}, motivo {purpose}, ficando {stay}.',
      'Minha rota é simples: {origin} direto pra {dest}, pra resolver {purpose} durante {stay}.',
      'Vou pra {dest} cumprir {purpose} — fico {stay} e depois volto pra {origin}.',
      'Estou cruzando de {origin} até {dest} por causa de {purpose}; estadia prevista de {stay}.',
      'O plano é ir até {dest} fazer {purpose}, ficar {stay} e sobreviver à comida de rodoviária.',
      'Vim de {origin} só pra {purpose} em {dest}; não passo de {stay}.',
      'Destino final {dest}, saída de {origin}, motivo oficial {purpose} ({stay}).',
      'Tô indo pra {dest} a trabalho de {purpose}; {stay} já é mais que suficiente lá.',
      'Cruzo de {origin} pra {dest} em {purpose}, rapidinho — só {stay}.',
      'Se a estrada ajudar, chego em {dest} ainda hoje para {purpose} por {stay}.',
      'Rota declarada no papel: {origin} → {dest}, tudo por {purpose} ({stay}).',
      'Vou passar {stay} em {dest} tratando de {purpose}, como manda o figurino.'
    ],

    destino_wanted: [
      'É... venho do interior de {origin}, indo ver uns parentes distantes em {dest}. Nada importante!',
      'Saí de... espera, de {origin}! Vou pra {dest} ficar {stay}, viagem super discreta.',
      'Por que quer saber tanto da minha rota? Vou pra {dest} cuidar da minha vida!',
      'Não tenho endereço fixo em {dest}, vou dormir na casa de um... conhecido. Coisa rápida.',
      'Estou só de passagem para {dest}, ninguém lá me conhece — quer dizer, só minha família!',
      'Vim por estradas secundárias desde {origin} pra evitar trânsito, só isso!',
      'Vou pra {dest} fazer {purpose} e sumir do mapa... digo, descansar {stay}!',
      'Se perguntarem por mim em {origin}, eu nunca estive lá — brincadeira de mau gosto, né?',
      'Minha viagem para {dest} é estritamente particular, sem fotos e sem autógrafos.',
      'A rota tá no papel! {dest}, {stay}, fim de papo!'
    ],

    destino_bio_nervous: [
      'Venho de {origin}... quer dizer, sim, de {origin}! Indo pra {dest}... tô só tonto do café.',
      'Meu pulso tá acelerado? É que eu corri pra pegar o carro em {origin} vindo pra {dest}!',
      'Vou pra {dest} por {stay}... ou eram sete? Olha no papel, minha cabeça tá girando!',
      'É {purpose} em {dest}, juro! Só tô tremendo porque o volante desse {vehicle} vibra demais.',
      'Não tô mentindo sobre {dest}, eu só fico assim quando alguém me faz perguntas com cara séria!',
      'Saí de {origin} de madrugada e não dormi nada — por isso minha voz tá falhando.',
      'Vou pra {dest} resolver {purpose}; minhas pupilas estão dilatadas por causa do farol alto!',
      'Tô calmo! Super calmo! {origin} pra {dest}, {stay}, perfeitamente normal!'
    ],

    destino_intel: [
      'Rota direta de {origin} para {dest}. Não fiz paradas não autorizadas e não devo explicações extras.',
      'Estou indo a {dest} em {purpose}. Qualquer detalhe além do formulário é sigilo profissional.',
      'Saí de {origin} no horário exato e chego em {dest} sem desvios. Próxima pergunta.',
      'Não converso sobre minha agenda em {dest} com guardas de posto secundário.',
      'Origem {origin}, destino {dest}, estadia {stay}. O resto não consta na sua jurisdição.',
      'Viagem de rotina para {dest}. E não, não estou carregando nenhum transmissor, pare de imaginar coisas.',
      'A rota está no manifesto. Se duvida, ligue pro telex — se é que o fio não foi roubado.',
      'Vou para {dest} cumprir {purpose}. Quanto menos você souber, melhor dorme à noite.'
    ],

    carga_clean: [
      'Levo apenas {cargo}, tudo listado linha por linha no manifesto.',
      'A carga é só {cargo} — pode abrir, cheirar e pesar à vontade.',
      'Está tudo declarado: {cargo}. Nem um parafuso a mais nem a menos.',
      'Transporto {cargo}, embalado direitinho e dentro do peso.',
      'No compartimento só tem {cargo}; se achar ouro aí dentro, a gente divide meio a meio!',
      'Carga honesta: {cargo}. Trabalho de {occupation} não dá margem pra aventura.',
      'Só {cargo}, inspetor. Pode olhar cada cantinho sem medo de surpresa.',
      'Conferi antes de sair: {cargo}, exatamente o que consta na folha.',
      'Estou carregando {cargo} — coisa chata e legalizada, do jeito que o Ministério gosta.',
      'É apenas {cargo}. Se o cachorro latir pra isso, tá precisando de férias.'
    ],

    carga_hidden: [
      'Só levo {cargo}! O peso extra na balança deve ser lama acumulada no chassi.',
      'Apenas {cargo}, juro! Essas caixas lacradas vieram direto da fábrica, nem sei o que tem dentro.',
      'No manifesto diz {cargo} e é só isso! Não precisa ficar enfiando pé-de-cabra em tudo.',
      'Carrego {cargo}. Se o fundo parece mais alto, é o isolamento térmico original do {vehicle}!',
      'Só {cargo}! Aquele volume estranho atrás do banco é só... meu travesseiro ortopédico de chumbo.',
      'Tudo declarado: {cargo}. Se eu abrir essas caixas, perco a garantia da cooperativa!',
      'Apenas {cargo}, chefia. Não tem fundo falso nenhum — esse barulho oco é eco da lataria.',
      'Estou levando {cargo} e nada mais! Quem te contou que tinha algo escondido tá com inveja.',
      'Só {cargo}! Se o cão K-9 surtar, é porque eu derramei caldo de carne no tapete ontem.',
      'É {cargo}, palavra de honra! E se aparecer algo fora da lista, foi o frentista que colocou lá!'
    ],

    carga_private_files: [
      'São só uns papéis velhos de família e {cargo} — desde quando carta da minha tia ameaça o Estado?',
      'Levo {cargo} e umas pastas particulares. Não tem segredo militar, só boleto atrasado e foto feia!',
      'Esses envelopes privados são assunto meu! O Partido agora quer ler até meu diário?',
      'Além de {cargo}, são só correspondências pessoais — juro que não falo mal do Líder em nenhuma!',
      'Pasta particular não é crime, inspetor... espera, criaram um decreto pra isso HOJE?!',
      'São só recibos privados e lembranças de família junto com {cargo}. Vai confiscar minha infância também?',
      'Não abre esse envelope particular! Tem poemas horríveis que escrevi na adolescência!',
      'É {cargo} e um arquivo pessoal trancado — todo cidadão tem direito a vergonhas privadas!'
    ],

    carga_mech: [
      'Levo só {cargo}. Se o {vehicle} parece estranho, saiu da oficina do meu cunhado ontem à noite!',
      'Apenas {cargo}! Não precisa ficar batendo na lataria nem medindo a tinta, é carro velho!',
      'Tudo normal com {cargo}. Esse cheiro de combustível diferente é aditivo econômico caseiro.',
      'Só {cargo}, inspetor! Não mexe nos pneus nem no tanque que tá tudo balanceado no limite!',
      'Carrego {cargo}. O motor faz esse ronco grosso porque tirei o silencioso — só isso!',
      'É só {cargo}! Se a solda no assoalho brilha, foi pra tapar ferrugem de 1971!',
      'Não encosta o medidor no meu {vehicle}! Eu paguei caro nessa pintura... digo, nessa lavagem!',
      'Só {cargo} — pare de olhar embaixo do carro como se fosse mecânico da polícia!'
    ],

    carga_decree: [
      'Estou levando {cargo}. Como assim proibiram isso hoje?! Ontem era obrigatório comprar!',
      'Carrego {cargo}! Ninguém me avisou no posto anterior que o Ministério acordou de mau humor!',
      'É só {cargo}! Vocês mudam os decretos mais rápido do que eu troco de meia!',
      'Levo {cargo}. Esse decreto saiu no jornal de hoje? Eu nem tive dinheiro pra comprar o jornal!',
      'Mas {cargo} estava liberado semana passada! Que país é esse que proíbe tudo de surpresa?',
      'Transporto {cargo} — juro que quando saí de {origin} isso ainda não era crime federal!',
      'É {cargo}, inspetor. Se eu soubesse desse decreto maluco, tinha deixado metade no acostamento.',
      'Carrego {cargo}. O Ministério proíbe tudo, daqui a pouco vão proibir até respirar no acostamento!'
    ],

    documento_clean: [
      'Passaporte, CNH, CRLV e manifesto todos em dia — placa, cor e categoria batendo certinho.',
      'Pode conferir cada linha e passar a Luz UV: meus documentos são mais autênticos que dívida.',
      'Tudo renovado no cartório oficial; o selo brilha que é uma beleza sob luz ultravioleta.',
      'Minha CNH autoriza esse {vehicle}, a placa confere e a validade ainda tem chão.',
      'Papelada impecável! Até o escrivão ficou emocionado quando carimbou.',
      'Nome, data, placa e cor conferem 100%. Se tiver erro, eu como o passaporte aqui mesmo.',
      'Tudo dentro da validade e sem rasura — não dou mole pra fiscalização.',
      'Pode passar lupa, UV e o que inventarem: não tenho nada adulterado aí.'
    ],

    documento_forged: [
      'Tirei esse documento no posto regional semana passada! A tinta oficial deles é que tá aguada!',
      'O selo não brilha na UV? Deve ser porque o cartório economizou na tinta fluorescente!',
      'Essa impressão saiu meio torta direto do Ministério — o senhor sabe como as máquinas estatais são.',
      'Não precisa passar luz roxa nos meus papéis, isso desbota o carimbo!',
      'O carimbo tá borrado porque peguei chuva correndo do cartório até o carro, juro!',
      'É originalíssimo! Paguei 200 créditos pro despachante... digo, de taxa oficial!',
      'A marca d’água sumiu? Deve ser defeito do lote de papel de 1984!',
      'O senhor tá vendo fraude onde só tem incompetência gráfica do governo!'
    ],

    documento_cnh_err: [
      'Essa CNH? Ah... peguei a do meu cunhado por engano na mesa da cozinha! A gente é quase idêntico!',
      'Eu dirijo {vehicle} há dez anos na cooperativa! Só falta o carimbo da classe {licenseClass} na CNH!',
      'Qual a diferença entre dirigir moto e caminhão? Os dois têm acelerador e freio, né?',
      'O examinador disse que eu já sabia dirigir classe {licenseClass}, só esqueceu de marcar o X!',
      'Troquei de carteira com meu irmão sem querer — o nome é diferente, mas o sangue é o mesmo!',
      'Classe {licenseClass} é pura burocracia! Eu estaciono esse {vehicle} de olho fechado!',
      'Eu ia atualizar a CNH na segunda-feira, mas a fila dava três voltas no quarteirão!',
      'Ninguém nunca me cobrou a categoria {licenseClass} antes, o senhor tá sendo muito exigente!'
    ],

    documento_expired_or_mismatch: [
      'Venceu?! Eu jurava que a gente ainda tava no mês passado — o tempo voa numa ditadura!',
      'A placa tá diferente no CRLV? Devem ter trocado a chapa na oficina sem me avisar!',
      'A cor no papel não bate? É que o sol desbotou o carro... de vermelho pra azul!',
      'O despachante jurou que estava tudo renovado! Nunca mais confio em primo advogado.',
      'Esqueci de renovar por uns diazinhos, inspetor... não vai me barrar por causa de um calendário!',
      'O ano do carro tá velho demais? Ele é clássico, não sucata!',
      'O escrivão digitou errado com certeza — naquele cartório ninguém enxerga sem óculos.',
      'Eu saí de casa correndo e peguei o documento antigo na gaveta; acontece nas melhores famílias!'
    ],

    pressionar_clean: [
      'Não tenho nada a esconder, inspetor! Sou só um {occupation} honesto tentando ganhar o pão.',
      'Pode revistar até o cinzeiro se quiser — minha consciência tá mais limpa que prato de racionamento.',
      'Calma, senhor fiscal! Coopero com tudo, mas não precisa me tratar como chefe da máfia.',
      'Se o senhor achar alguma coisa ilegal nesse {vehicle}, eu mesmo me algemo!',
      'Estou 100% dentro da lei; pressão psicológica comigo só funciona com boleto atrasado.',
      'Pode chamar o cão, o Raio-X e o Ministro — vai sair todo mundo de mão abanando.',
      'Eu respeito o seu trabalho, mas tô começando a achar que o senhor só quer companhia pra conversar.',
      'Respira fundo, guarda: eu sou o cidadão mais sem graça que vai passar aqui hoje.'
    ],

    pressionar_deny: [
      'Tá bom, tá bom! Foi só um deslize burocrático, não precisa fazer escândalo!',
      'Por favor, inspetor, dirigi seis horas nesse frio — faz vista grossa só dessa vez!',
      'Admito que pode ter um detalhe fora do decreto, mas eu não sou nenhum bandido!',
      'Se não puder passar, eu dou meia-volta direitinho, só não carimba o vermelho de prisão!',
      'Um errinho bobo no papel e o senhor já olha como se eu tivesse roubado o cofre central!',
      'Pelo amor de Deus, minha família depende dessa entrega em {dest}!',
      'Eu nem sabia dessa regra nova — me deixa voltar pra {origin} em paz!',
      'Ok, talvez eu tenha pisado na bola na papelada... mas quem nunca, né?'
    ],

    pressionar_criminal: [
      'Ei! Olha bem como fala comigo! Você não tem prova nenhuma!',
      'N-não sei do que tá falando! Alguém plantou isso no meu {vehicle} no posto de gasolina!',
      'Escuta aqui, inspetor... nós dois sabemos que o salário da guarita não paga o aluguel. Vamos conversar?',
      'Afaste-se do meu carro! Eu não vou apodrecer na prisão de Norte-4!',
      'Você tá cavando a própria cova mexendo com a minha carga!',
      'Isso é armação política! Eu exijo falar com meu advogado — quer dizer, com o Comissário!',
      'Se você bater esse carimbo vermelho, vai descobrir quem manda de verdade nessa fronteira!',
      'Chega de perguntas! Ou você libera essa cancela ou eu perco a paciência!'
    ],

    bribe_offer_light: [
      '(Deslizando notas dobradas por baixo do passaporte) Que tal ₵ {amount} pra gente esquecer esse detalhezinho?',
      '(Sussurrando) Deixo ₵ {amount} pro seu cafezinho quente se o senhor fingir que não viu essa data...',
      '(Piscando discretamente) ₵ {amount} em espécie agora mesmo — faz bem pro bolso e economiza papelada.',
      '(Empurrando um envelope fino) Toma ₵ {amount} de "taxa de agilização particular". Todo mundo sai feliz.',
      '(Baixando o tom) ₵ {amount} limpinhos na sua mão e o senhor carimba o verde. Que tal?',
      '(Sorriso cúmplice) O Estado não precisa saber de tudo... ₵ {amount} resolvem esse mal-entendido agora.'
    ],

    bribe_offer_heavy: [
      '(Sussurrando tenso) Inspetor, ₵ {amount} em notas limpas debaixo da prancheta. Carimba APROVADO e nunca nos vimos.',
      '(Olhando pros lados) Escuta: ₵ {amount} agora no seu bolso. É mais do que você ganha em uma semana aqui no frio!',
      '(Empurrando um maço amarrado) ₵ {amount} pra fechar os olhos e abrir a cancela. Não banque o mártir do Partido!',
      '(Voz baixa e firme) Tenho ₵ {amount} aqui só pra você esquecer o que viu nesse compartimento.',
      '(Disfarçando atrás do manifesto) ₵ {amount} vivos! Pega logo antes que a câmera do poste volte a funcionar.',
      '(Suando) ₵ {amount} e eu desapareço em 10 segundos. Pensa na sua família lá em casa!'
    ],

    bribe_accept: [
      'Sábia decisão, camarada! É assim que a economia real funciona em Kravóvia.',
      'Adoro um funcionário público com visão empreendedora. Obrigado pela compreensão!',
      'Dinheiro bem gasto! Prometo que não conto pro Ministério nem sob tortura.',
      'Viu como tudo se resolve sem estresse? Bom descanso pro seu carimbo vermelho!',
      'Você tem futuro, inspetor — só não gaste tudo na mesma taverna hoje à noite.',
      'Excelente negócio! Agora abre essa cancela antes que o vento leve minhas notas.'
    ],

    bribe_refuse: [
      'Vai se arrepender de bancar o escoteiro do regime!',
      'Olha só o santinho da fronteira! Quero ver pagar o aquecimento com essa lealdade!',
      'Certo, certo, guardei o dinheiro! Não precisa fazer teatro nem chamar a cavalaria!',
      'Que desperdício de boas notas... o Partido vai te dar uma medalha de lata por isso!',
      'Tá recusando ₵ {amount}?! Ou você é maluco ou o Comissário tá atrás da cortina!',
      'Beleza, herói nacional! Quero ver se o Estado te agradece quando o frio apertar!'
    ],

    flee_shout: [
      'NINGUÉM VAI ME PRENDER! SAI DA FRENTE DA CANCELA!',
      'PISANDO FUNDO! TENTA ME PEGAR COM ESSA BICICLETA ESTATAL!',
      'MALDITOS BUROCRATAS! VOU FURAR ESSE BLOQUEIO AGORA!',
      'ESQUECE O CARIMBO — NOS VEMOS NO INFERNO OU EM VALÉRIA!',
      'ADEUS, OTÁRIO! SEGURA MEU MANIFESTO DE LEMBRANÇA!',
      'NÃO VOU PRA PRISÃO DE NORTE-4 NEM MORTO! SEGURA ESSA FUMAÇA!'
    ],

    tool_uv: [
      'Epa! Essa luz roxa dá câncer na papelada, sabia?',
      'Cuidado com essa lanterna UV aí — se apontar pro banco de trás vai revelar coisas que ninguém quer ver!',
      'Que show de boate chique! Só faltou a música pra essa luz ultravioleta.',
      'Pode iluminar à vontade, o selo brilha mais que o futuro prometido no jornal.',
      'Essa luzinha roxa faz parte do orçamento militar ou comprou na feira?',
      'Não aponta isso pros meus olhos que eu fico cego e bato na cancela!'
    ],

    tool_xray: [
      'Ei! Esse Raio-X vai deixar minha marmita radioativa!',
      'Se o Raio-X achar algum osso meu fora do lugar, já me dá o atestado médico também!',
      'Calma com essa radiação toda, eu ainda quero ter filhos normais!',
      'O que apareceu na telinha? Se for um formato esquisito, é só minha caixa de ferramentas... juro!',
      'Adoro pagar imposto pra tomar dose gratuita de radiação na guarita.',
      'Passa o Raio-X direito, mas se fritar a bateria do meu {vehicle} você vai empurrar!'
    ],

    tool_k9: [
      'Que cachorrão lindo! Ei, tira o focinho daí que ele vai achar meu sanduíche de mortadela!',
      'Se esse cachorro latir pra mim, é inveja do meu perfume!',
      'Cuidado, inspetor, esse cão parece que tá com fome — e eu tô cheirando a presunto.',
      'O K-9 farejou tudo? Ótimo, agora dá um biscoito pro coitado que ele trabalha mais que o Ministro.',
      'Ei! Esse bicho tá arranhando a lataria do meu {vehicle}! O Estado paga funilaria?',
      'N-não liga pro cachorro! Ele sempre fica agitado perto de... temperos exóticos!'
    ],

    tool_crowbar: [
      'EI! Vai devagar com esse pé-de-cabra! Isso aí não é lataria do governo, é meu!',
      'Se você quebrar minha caixa à toa, eu vou mandar a conta pro Ministério!',
      'Olha a delicadeza do sujeito abrindo mercadoria com um pé-de-cabra de um metro!',
      'Espera aí! Não precisa arrombar isso, eu... eu perdi a chave, só isso!',
      'Nossa, que brutalidade! Parece até o cobrador de impostos lá do bairro.',
      'Se sair algum bicho daí de dentro, a culpa é sua por ter aberto!'
    ],

    tool_forensic: [
      'Uau, abriu a maleta de cientista maluco! Isso aqui é fronteira ou laboratório da NASA?',
      'Tanta engenhoca forense só pra olhar um {vehicle} velho? Me sinto até famoso!',
      'Quanto mais aparelho você liga, mais demora pra eu chegar em {dest}...',
      'Ei, essa maquininha aí tá calibrada ou foi feita na mesma fábrica dos nossos rádios?',
      'Para de bancar o Sherlock Holmes de Kravóvia e olha logo o que precisa!',
      'Se esse teste der positivo pra alguma coisa, eu culpo a água encanada de {origin}!'
    ],

    incriminating: [
      'Espere, inspetor! Antes de preencher qualquer relatório, podemos conversar como adultos...',
      'Opa... como é que ISSO foi parar aí dentro?! Eu juro que nunca vi esse troço na vida!',
      'Calma lá! Tudo tem uma explicação perfeitamente duvidosa — me deixa explicar!',
      'Ai, meu santo concreto... não precisa fazer essa cara, a gente resolve isso agora!',
      'Espera! Isso aí pertence ao meu... cunhado! Ele pediu pra eu guardar sem olhar!',
      'Ok, ok, parece muito ruim... mas prometo que na minha cabeça fazia sentido!'
    ],

    verdict_approve: [
      'Até que enfim! Glória ao seu carimbo verde e até nunca mais!',
      'Obrigado, inspetor! Vou falar bem de você — ou pelo menos não vou te denunciar.',
      'Passagem liberada! Se precisar de alguma coisa em {dest}, finge que não me conhece.',
      'Maravilha! Sobrevivi a mais uma auditoria sem perder um rim.',
      'Valeu, chefia! Bom resto de turno aí no congelador.',
      'Ufa! Achei que hoje eu ia dormir no xadrez de Norte-4!'
    ],

    verdict_deny: [
      'Tudo bem, tô dando meia-volta! Mas que burocracia infernal, hein?',
      'Barrado por causa disso?! Vou voltar pra {origin} xingando até o último poste!',
      'Pelo menos não fui preso... já considero uma vitória em Kravóvia.',
      'Ótimo, perdi o dia inteiro na fila pra ganhar um carimbo cinza na cara!',
      'Tá certo, inspetor! Amanhã eu volto com três vias extras e um advogado imaginário.',
      'Que desperdício de gasolina! O senhor destruiu minha agenda semanal!'
    ],

    verdict_confiscate: [
      'NÃO! ME SOLTA! EU EXIJO MEUS DIREITOS — SE É QUE AINDA EXISTE ISSO AQUI!',
      'MALDITO SEJA ESSE POSTO! VOCÊ ACABOU COM A MINHA VIDA!',
      'TIRA A MÃO DO MEU {vehicle}! EU SOU INOCENTE — OU QUASE!',
      'SEU DEDO-DURO DE FARDA! O PARTIDO VAI TE JOGAR FORA QUANDO NÃO PRECISAR MAIS!',
      'PRISÃO?! POR CAUSA DISSO?! ESSE PAÍS É UM MANICÔMIO COM CANCELA!',
      'VOCÊ NÃO SABE COM QUEM SE METEU, INSPETOR! LEMBRA DO MEU ROSTO!'
    ]
  };

  /* ==========================================================================
     5. MOTOR DE COMPOSIÇÃO (GARANTIA DE > 2.500.000 COMBINAÇÕES ÚNICAS)
     ========================================================================== */
  function buildVars(caseData, extra) {
    var d = (caseData && caseData.driver) || {};
    var v = (caseData && caseData.vehicle) || {};
    var declaredList = (caseData && caseData.documents && caseData.documents.manifest && caseData.documents.manifest.declaredItems) || [];
    var cargo = declaredList.length
      ? declaredList.map(function (x) { return x.name; }).slice(0, 3).join(', ')
      : 'bagagem pessoal sem valor comercial';
    var origin = caseData
      ? ((caseData.originCity || d.city || 'interior') + (caseData.originCountry && caseData.originCountry.name ? ', ' + caseData.originCountry.name : ''))
      : 'Valéria';

    return Object.assign({
      name: d.name || 'Cidadão',
      occupation: (d.occupation || 'motorista').toLowerCase(),
      dest: (caseData && caseData.destinationCity) || 'Kravograd',
      origin: origin,
      purpose: (caseData && caseData.purpose) || 'Trânsito',
      stay: (caseData && caseData.stayDuration) || '3 dias',
      vehicle: v.name || 'veículo',
      licenseClass: v.licenseClass || 'C2',
      cargo: cargo,
      amount: (caseData && caseData.bribe && caseData.bribe.amount) || 50
    }, extra || {});
  }

  function pickTwist(styleHint) {
    var roll = Math.random();
    if (styleHint === 'duplo') return pick(TWISTS_DUPLO_SENTIDO);
    if (styleHint === 'acido') return pick(TWISTS_ACID);
    if (styleHint === 'duvidoso') return pick(TWISTS_DUVIDOSO);
    if (styleHint === 'engracado') return pick(TWISTS_ENGRACADO);

    // Distribuição equilibrada entre duplo sentido, humor ácido, duvidoso e engraçado
    if (roll < 0.27) return pick(TWISTS_DUPLO_SENTIDO);
    if (roll < 0.56) return pick(TWISTS_ACID);
    if (roll < 0.80) return pick(TWISTS_DUVIDOSO);
    return pick(TWISTS_ENGRACADO);
  }

  function compose(situationKey, caseData, opts) {
    opts = opts || {};
    var vars = buildVars(caseData, opts.vars);
    var coreList = CORES[situationKey] || CORES.greeting_clean;
    var core = pick(coreList);

    // Situações de impacto curto (fuga, veredito, suborno aceito/recusado) usam 2-3 blocos para ritmo ágil
    if (situationKey === 'flee_shout') {
      return fillTemplate(core, vars);
    }

    if (situationKey === 'bribe_offer_light' || situationKey === 'bribe_offer_heavy') {
      var bTwist = Math.random() < 0.55 ? pick(TWISTS_DUPLO_SENTIDO) : pick(TWISTS_DUVIDOSO);
      return fillTemplate(core + ' ' + bTwist, vars);
    }

    if (situationKey === 'bribe_accept' || situationKey === 'bribe_refuse' ||
        situationKey === 'verdict_approve' || situationKey === 'verdict_deny' || situationKey === 'verdict_confiscate') {
      var endCloser = (situationKey === 'verdict_confiscate' || situationKey === 'bribe_refuse')
        ? pick(CLOSERS_TENSE)
        : pick(CLOSERS_ALL);
      return fillTemplate(core + ' ' + endCloser, vars);
    }

    if (situationKey.indexOf('tool_') === 0 || situationKey === 'incriminating') {
      var tOpener = opts.tense ? pick(OPENERS_SUSPECT) : pick(OPENERS_ACID);
      var tTwist = pickTwist(opts.style);
      return fillTemplate(tOpener + ' ' + core + ' ' + tTwist, vars);
    }

    // Interrogações & Saudações: 4 blocos completos (Abertura + Núcleo + Twist + Fecho)
    var openerPool = opts.tense
      ? (Math.random() < 0.65 ? OPENERS_SUSPECT : OPENERS_ACID)
      : (Math.random() < 0.55 ? OPENERS_CLEAN : OPENERS_ACID);
    var opener = pick(openerPool);
    var twist = pickTwist(opts.style);
    var closer = opts.tense && Math.random() < 0.55 ? pick(CLOSERS_TENSE) : pick(CLOSERS_ALL);

    return fillTemplate(opener + ' ' + core + ' ' + twist + ' ' + closer, vars);
  }

  /* ==========================================================================
     6. ESTATÍSTICAS COMBINATÓRIAS EXATAS (AUDITÁVEIS)
     ========================================================================== */
  function getStats() {
    var totalOpeners = OPENERS_CLEAN.length + OPENERS_SUSPECT.length + OPENERS_ACID.length;
    var totalTwists = TWISTS_DUPLO_SENTIDO.length + TWISTS_ACID.length + TWISTS_DUVIDOSO.length + TWISTS_ENGRACADO.length;
    var totalClosers = CLOSERS_ALL.length + CLOSERS_TENSE.length;
    var situationKeys = Object.keys(CORES);
    var totalCores = 0;
    var totalVariations = 0;

    for (var i = 0; i < situationKeys.length; i++) {
      var k = situationKeys[i];
      var n = CORES[k].length;
      totalCores += n;
      if (k === 'flee_shout') {
        totalVariations += n;
      } else if (k === 'bribe_offer_light' || k === 'bribe_offer_heavy') {
        totalVariations += n * (TWISTS_DUPLO_SENTIDO.length + TWISTS_DUVIDOSO.length);
      } else if (k === 'bribe_accept' || k === 'bribe_refuse' || k.indexOf('verdict_') === 0) {
        totalVariations += n * totalClosers;
      } else if (k.indexOf('tool_') === 0 || k === 'incriminating') {
        totalVariations += n * (OPENERS_SUSPECT.length + OPENERS_ACID.length) * totalTwists;
      } else {
        totalVariations += n * totalOpeners * totalTwists * totalClosers;
      }
    }

    return {
      situations: situationKeys.length,
      totalCores: totalCores,
      totalOpeners: totalOpeners,
      totalTwists: totalTwists,
      totalClosers: totalClosers,
      totalVariations: totalVariations
    };
  }

  root.FRONTIER_DIALOGUES = {
    compose: compose,
    getStats: getStats,
    CORES: CORES
  };
})(window);
