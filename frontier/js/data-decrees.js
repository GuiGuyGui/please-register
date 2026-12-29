// Decretos, Permissões Especiais e Campanha de 10 Dias — República Suprema de Kravóvia
// Gerado para "Fronteira de Ferro" (sem módulos ES; globals em window.*)

(function () {
  window.FRONTIER_PERMITS = {
    sanitario: {
      id: "sanitario",
      name: "Alvará Fitossanitário",
      ministry: "Ministério da Pureza Biológica e Agrária",
      description: "Autoriza o transporte controlado de cargas orgânicas, alimentos perecíveis, plantas e animais sob decreto sanitário.",
      color: "#4e9a51"
    },
    noturno: {
      id: "noturno",
      name: "Salvo-Conduto Noturno",
      ministry: "Comando do Toque de Recolher",
      description: "Permite circulação de motocicletas, veículos rápidos e trânsito durante turnos noturnos ou sob alerta tático.",
      color: "#3d6b9e"
    },
    partido: {
      id: "partido",
      name: "Credencial do Partido Único",
      ministry: "Comitê Central da República Suprema",
      description: "Concede isenção ideológica para bens culturais, luxos, veículos de cor restrita e materiais políticos sob custódia oficial.",
      color: "#b83232"
    },
    alfandega: {
      id: "alfandega",
      name: "Guia Alfandegária Pesada",
      ministry: "Diretoria de Pesos, Metais e Comércio Exterior",
      description: "Autoriza caminhões de grande porte, excesso de peso na balança, peças industriais e cargas metálicas comerciais.",
      color: "#c9972e"
    },
    diplomatico: {
      id: "diplomatico",
      name: "Imunidade Diplomática Provisória",
      ministry: "Chancelaria de Assuntos Externos",
      description: "Isenta cidadãos e veículos oriundos de países sob embargo temporário, desde que não portem contrabando absoluto.",
      color: "#7c4da8"
    },
    imprensa: {
      id: "imprensa",
      name: "Licença de Imprensa Estatal",
      ministry: "Departamento de Censura e Verdade Única",
      description: "Autoriza jornalistas credenciados a transportar câmeras, gravadores, livros, mapas e periódicos para análise oficial.",
      color: "#5b7d87"
    }
  };

  window.FRONTIER_DECREES = [
    // =========================================================================
    // 1. PROIBIÇÕES POR CATEGORIA (12 decretos)
    // =========================================================================
    {
      id: "dec_ban_legumes",
      code: "DEC-101/A",
      title: "Embargo de Hortifrúti Estrangeiro",
      shortLabel: "PROIBIDO: Legumes, Frutas & Raízes (exc. Sanitário)",
      description: "O Ministério Agrário detectou pragas capitalistas em tubérculos externos. Confisque qualquer legume, fruta ou raiz sem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "legumes" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_animais",
      code: "DEC-102/B",
      title: "Quarentena Zoológica Total",
      shortLabel: "PROIBIDO: Animais & Criaturas (exc. Sanitário)",
      description: "Foco de febre desconhecida nas fronteiras vizinhas. Nenhum animal vivo ou criatura pode cruzar sem Alvará Fitossanitário.",
      severity: "deny",
      type: "ban_category",
      params: { category: "animais" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_livros",
      code: "DEC-103/C",
      title: "Operação Mente Limpa",
      shortLabel: "PROIBIDO: Livros, Imprensa & Mídia (exc. Imprensa)",
      description: "Leitura excessiva reduz a obediência cívica. Confisque livros, jornais, discos e mapas salvo portadores de Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "livros" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_alimentos",
      code: "DEC-104/D",
      title: "Proteção da Dieta Estatal",
      shortLabel: "PROIBIDO: Alimentos & Bebidas (exc. Sanitário)",
      description: "O cidadão só deve consumir a ração oficial. Alimentos, bebidas e especiarias externas exigem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "alimentos" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_eletronicos",
      code: "DEC-105/E",
      title: "Silêncio Eletromagnético",
      shortLabel: "PROIBIDO: Eletrônicos & Comunicação (exc. Imprensa)",
      description: "Espiões estão modulando sinais perto da fronteira. Todo equipamento eletrônico ou de comunicação está suspenso sem Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "eletronicos" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_armas_total",
      code: "DEC-106/F",
      title: "Desarmamento Civil Absoluto",
      shortLabel: "PROIBIDO: Qualquer Arma ou Lâmina (SEM EXCEÇÃO)",
      description: "Nem canivetes, nem armas de pressão, nem fogos de artifício. Qualquer item da categoria Armas resulta em confisco imediato.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "armas" },
      permitException: null
    },
    {
      id: "dec_ban_quimicos",
      code: "DEC-107/G",
      title: "Bloqueio Químico e Farmacêutico",
      shortLabel: "PROIBIDO: Remédios & Químicos (exc. Sanitário)",
      description: "Substâncias químicas e medicamentos não fiscalizados ameaçam a saúde do Partido. Exija Alvará Fitossanitário ou confisque.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "quimicos" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_luxo",
      code: "DEC-108/H",
      title: "Decreto Contra Ostentação Burguesa",
      shortLabel: "PROIBIDO: Moeda, Joias & Luxo (exc. Partido)",
      description: "Enquanto o povo raciona carvão, ninguém passa com joias, perfumes ou divisas estrangeiras sem Credencial do Partido.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "luxo" },
      permitException: "partido"
    },
    {
      id: "dec_ban_ferramentas",
      code: "DEC-109/I",
      title: "Restrição de Maquinário e Peças",
      shortLabel: "PROIBIDO: Ferramentas & Peças (exc. Alfândega)",
      description: "Oficinas clandestinas estão modificando veículos para fuga. Ferramentas e peças automotivas exigem Guia Alfandegária Pesada.",
      severity: "deny",
      type: "ban_category",
      params: { category: "ferramentas" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_cultura",
      code: "DEC-110/J",
      title: "Purificação Cultural da Fronteira",
      shortLabel: "PROIBIDO: Vestuário, Símbolos & Arte (exc. Partido)",
      description: "Moda estrangeira, obras de arte e artigos religiosos corrompem a estética cinzenta nacional. Apenas portadores da Credencial do Partido passam.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "cultura" },
      permitException: "partido"
    },
    {
      id: "dec_ban_botanica",
      code: "DEC-111/K",
      title: "Selo Verde Fechado",
      shortLabel: "PROIBIDO: Sementes, Plantas & Fungos (exc. Sanitário)",
      description: "Sementes estrangeiras humilham nossas safras estatais e fungos podem conter toxinas. Exija Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_category",
      params: { category: "botanica" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_legumes_estrito",
      code: "DEC-112/L",
      title: "Autossuficiência Total de Tubérculos",
      shortLabel: "PROIBIDO: Legumes & Frutas (SEM EXCEÇÃO)",
      description: "O Líder declarou que a colheita nacional foi perfeita — portanto nenhuma fruta ou legume estrangeiro pode entrar sob qualquer pretexto.",
      severity: "deny",
      type: "ban_category",
      params: { category: "legumes" },
      permitException: null
    },

    // =========================================================================
    // 2. PROIBIÇÕES ULTRA-ESPECÍFICAS POR SUBCATEGORIA (36 decretos)
    // =========================================================================
    {
      id: "dec_ban_sub_raiz",
      code: "DEC-201/R",
      title: "Alerta de Praga Subterrânea",
      shortLabel: "PROIBIDO: Raízes e Tubérculos (SEM EXCEÇÃO)",
      description: "Besouro estrangeiro detectado em batatas e nabos. Barre ou confisque toda carga de raízes e tubérculos.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "raiz" },
      permitException: null
    },
    {
      id: "dec_ban_sub_hortalica",
      code: "DEC-202/H",
      title: "Interdição de Folhosas Verdes",
      shortLabel: "PROIBIDO: Hortaliças (exc. Sanitário)",
      description: "Contrabandistas escondem microfilmes dentro de repolhos e abóboras. Hortaliças exigem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "hortalica" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_fruta",
      code: "DEC-203/F",
      title: "Embargo de Frutas Tropicais e Doces",
      shortLabel: "PROIBIDO: Frutas Importadas (SEM EXCEÇÃO)",
      description: "Frutas frescas foram declaradas luxo injustificável durante o racionamento de inverno.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "fruta" },
      permitException: null
    },
    {
      id: "dec_ban_sub_ave",
      code: "DEC-204/A",
      title: "Vigilância Contra Peste Aviária",
      shortLabel: "PROIBIDO: Aves Vivas (exc. Sanitário)",
      description: "Galinhas, patos, falcões e demais aves estão proibidos de cruzar a barreira sem Alvará Fitossanitário.",
      severity: "deny",
      type: "ban_sub",
      params: { sub: "ave" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_mamifero",
      code: "DEC-205/M",
      title: "Controle de Rebanho Clandestino",
      shortLabel: "PROIBIDO: Mamíferos Vivos (exc. Sanitário)",
      description: "Gado, leitões e animais domésticos não registrados violam o monopólio pecuário estatal.",
      severity: "deny",
      type: "ban_sub",
      params: { sub: "mamifero" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_reptil",
      code: "DEC-206/P",
      title: "Pânico Ofídico na Capital",
      shortLabel: "PROIBIDO: Répteis e Anfíbios (SEM EXCEÇÃO)",
      description: "Um deputado encontrou uma iguana no gabinete e entrou em choque. Confisque qualquer réptil ou anfíbio imediatamente.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "reptil" },
      permitException: null
    },
    {
      id: "dec_ban_sub_inseto",
      code: "DEC-207/I",
      title: "Barreira Entomológica",
      shortLabel: "PROIBIDO: Insetos e Aracnídeos (SEM EXCEÇÃO)",
      description: "Suspeita de guerra biológica por meio de colmeias e escorpiões. Nenhum inseto ou aracnídeo está autorizado.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "inseto" },
      permitException: null
    },
    {
      id: "dec_ban_sub_aquatico",
      code: "DEC-208/Q",
      title: "Interdição de Pescados Vivos",
      shortLabel: "PROIBIDO: Animais Aquáticos (exc. Sanitário)",
      description: "Tanques de peixes e crustáceos vêm sendo usados para camuflar metais no fundo. Exija Alvará Fitossanitário.",
      severity: "deny",
      type: "ban_sub",
      params: { sub: "aquatico" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_livro_politico",
      code: "DEC-209/L",
      title: "Expurgo de Textos Políticos",
      shortLabel: "PROIBIDO: Livros Políticos (exc. Partido)",
      description: "Qualquer texto político — até biografias ou constituições antigas — só atravessa sob custódia da Credencial do Partido.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "livro_politico" },
      permitException: "partido"
    },
    {
      id: "dec_ban_sub_literatura",
      code: "DEC-210/T",
      title: "Censura de Ficção Estrangeira",
      shortLabel: "PROIBIDO: Literatura e Romances (exc. Imprensa)",
      description: "Romances, poesias e quadrinhos estrangeiros alimentam sonhos perigosos. Confisque sem Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "literatura" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_sub_jornal",
      code: "DEC-211/J",
      title: "Bloqueio de Periódicos Externos",
      shortLabel: "PROIBIDO: Jornais e Revistas (exc. Imprensa)",
      description: "Notícias de fora causam confusão moral. Apenas jornalistas com Licença de Imprensa podem portar jornais e revistas.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "jornal" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_sub_musica",
      code: "DEC-212/V",
      title: "Lei do Silêncio Harmônico",
      shortLabel: "PROIBIDO: Vinis, Fitas e Filmes (SEM EXCEÇÃO)",
      description: "Ritmos ocidentais e filmes não censurados estão temporariamente banidos de todas as passagens fronteiriças.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "musica" },
      permitException: null
    },
    {
      id: "dec_ban_sub_mapa",
      code: "DEC-213/X",
      title: "Sigilo Cartográfico Nacional",
      shortLabel: "PROIBIDO: Mapas e Atlas (exc. Partido)",
      description: "O inimigo não precisa saber onde ficam nossas estradas esburacadas. Confisque mapas e atlas sem Credencial do Partido.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "mapa" },
      permitException: "partido"
    },
    {
      id: "dec_ban_sub_alcool",
      code: "DEC-214/B",
      title: "Lei Seca da Fronteira",
      shortLabel: "PROIBIDO: Bebidas Alcoólicas (SEM EXCEÇÃO)",
      description: "Excesso de embriaguez nas fábricas derrubou a produção de parafusos. Toda bebida alcoólica deve ser confiscada na hora.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "alcool" },
      permitException: null
    },
    {
      id: "dec_ban_sub_laticinio",
      code: "DEC-215/C",
      title: "Embargo de Laticínios Privados",
      shortLabel: "PROIBIDO: Queijos e Laticínios (exc. Sanitário)",
      description: "Manteiga e queijos artesanais geram aglomerações ilegais nos mercados. Exija Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "laticinio" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_carne",
      code: "DEC-216/K",
      title: "Cordon Sanitário de Carnes",
      shortLabel: "PROIBIDO: Carnes e Embutidos (exc. Sanitário)",
      description: "Surto suspeito em matadouros vizinhos. Salames, presuntos e conservas de carne exigem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "carne" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_cafe_cha",
      code: "DEC-217/E",
      title: "Racionamento de Estimulantes Quentes",
      shortLabel: "PROIBIDO: Café, Chá e Cacau (exc. Alfândega)",
      description: "O café estrangeiro virou moeda paralela. Confisque sacas de café, chá e cacau sem Guia Alfandegária Pesada.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "cafe_cha" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_sub_doce",
      code: "DEC-218/D",
      title: "Campanha Contra Indulgência Açucarada",
      shortLabel: "PROIBIDO: Doces, Chocolates e Mel (SEM EXCEÇÃO)",
      description: "O Ministério da Saúde declarou que açúcar refinado enfraquece os dentes e a fibra revolucionária.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "doce" },
      permitException: null
    },
    {
      id: "dec_ban_sub_especiaria",
      code: "DEC-219/S",
      title: "Interdição de Condimentos Aromáticos",
      shortLabel: "PROIBIDO: Especiarias e Temperos (SEM EXCEÇÃO)",
      description: "Contrabandistas espalham pimenta e canela para despistar os cães da guarda. Toda especiaria está suspensa hoje.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "especiaria" },
      permitException: null
    },
    {
      id: "dec_ban_sub_radio",
      code: "DEC-220/R",
      title: "Fechamento das Ondas Curtas",
      shortLabel: "PROIBIDO: Rádios e Transmissores (exc. Imprensa)",
      description: "Emissoras hostis aumentaram a potência hoje. Confisque rádios, antenas e gravadores sem Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "radio" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_sub_camera",
      code: "DEC-221/O",
      title: "Proibição de Registro Fotográfico",
      shortLabel: "PROIBIDO: Câmeras e Lentes (exc. Imprensa)",
      description: "Comboios secretos passam pela estrada hoje. Câmeras, lentes e filmadoras são proibidas sem Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "camera" },
      permitException: "imprensa"
    },
    {
      id: "dec_ban_sub_peca_eletronica",
      code: "DEC-222/P",
      title: "Embargo de Microeletrônica",
      shortLabel: "PROIBIDO: Peças Eletrônicas e Chips (exc. Alfândega)",
      description: "Válvulas, chips, baterias e computadores pessoais exigem Guia Alfandegária Pesada sob pena de apreensão.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "peca_eletronica" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_sub_lamina",
      code: "DEC-223/N",
      title: "Tolerância Zero a Lâminas",
      shortLabel: "PROIBIDO: Facas, Cutelos e Lâminas (SEM EXCEÇÃO)",
      description: "Após incidentes em tabernas da fronteira, até canivetes simples e cutelos de açougue devem ser confiscados.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "lamina" },
      permitException: null
    },
    {
      id: "dec_ban_sub_remedio",
      code: "DEC-224/U",
      title: "Monopólio Farmacêutico Estatal",
      shortLabel: "PROIBIDO: Remédios Estrangeiros (exc. Sanitário)",
      description: "Nenhuma caixa de medicamento importado entra sem Alvará Fitossanitário carimbado pelo Ministério.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "remedio" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_quimico_perigoso",
      code: "DEC-225/Q",
      title: "Alerta de Precursores Explosivos",
      shortLabel: "PROIBIDO: Químicos Industriais (exc. Alfândega)",
      description: "Ácidos, nitratos, solventes e pesticidas estão sob vigilância contra sabotadores. Exija Guia Alfandegária Pesada.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "quimico_perigoso" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_sub_moeda",
      code: "DEC-226/M",
      title: "Controle Cambial de Emergência",
      shortLabel: "PROIBIDO: Moeda Estrangeira e Ouro (exc. Diplomático)",
      description: "O Rublo Kravoviano está 'fortíssimo' — portanto moedas estrangeiras e lingotes estão proibidos salvo Imunidade Diplomática.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "moeda" },
      permitException: "diplomatico"
    },
    {
      id: "dec_ban_sub_joia",
      code: "DEC-227/G",
      title: "Confisco de Gemas e Metais Nobres",
      shortLabel: "PROIBIDO: Joias e Relógios de Luxo (exc. Partido)",
      description: "Aristocratas fugitivos estão escondendo diamantes e relógios nos carros. Apenas a Credencial do Partido autoriza passagem.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "joia" },
      permitException: "partido"
    },
    {
      id: "dec_ban_sub_perfume",
      code: "DEC-228/Z",
      title: "Banimento de Cosméticos Ocidentais",
      shortLabel: "PROIBIDO: Perfumes e Cosméticos (SEM EXCEÇÃO)",
      description: "O único perfume aprovado pela República é o aroma honesto de suor operário e graxa de trator.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "perfume" },
      permitException: null
    },
    {
      id: "dec_ban_sub_peca_carro",
      code: "DEC-229/W",
      title: "Tarifa Punitiva de Autopeças",
      shortLabel: "PROIBIDO: Peças de Carro e Pneus (exc. Alfândega)",
      description: "Pneus novos e amortecedores reforçados são usados por contrabandistas. Exija Guia Alfandegária Pesada.",
      severity: "deny",
      type: "ban_sub",
      params: { sub: "peca_carro" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_sub_religioso",
      code: "DEC-230/Y",
      title: "Diretriz do Ateísmo Cívico",
      shortLabel: "PROIBIDO: Artigos Religiosos (SEM EXCEÇÃO)",
      description: "Bíblias, crucifixos, ícones e velas votivas foram classificados como propaganda metafísica não autorizada.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "religioso" },
      permitException: null
    },
    {
      id: "dec_ban_sub_roupa_estrangeira",
      code: "DEC-231/V",
      title: "Campanha da Uniformidade Têxtil",
      shortLabel: "PROIBIDO: Roupas Estrangeiras/Jeans (SEM EXCEÇÃO)",
      description: "Calças jeans, jaquetas de couro e tênis importados minam a sobriedade das ruas. Confisco imediato.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "roupa_estrangeira" },
      permitException: null
    },
    {
      id: "dec_ban_sub_arte",
      code: "DEC-232/A",
      title: "Retenção de Patrimônio Artístico",
      shortLabel: "PROIBIDO: Obras de Arte e Instrumentos (exc. Partido)",
      description: "Telas, esculturas, relíquias e instrumentos musicais exigem Credencial do Partido para cruzar a fronteira.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "arte" },
      permitException: "partido"
    },
    {
      id: "dec_ban_sub_semente",
      code: "DEC-233/S",
      title: "Proteção da Genética Estatal",
      shortLabel: "PROIBIDO: Sementes e Bulbos (exc. Sanitário)",
      description: "Sementes não certificadas podem introduzir ervas daninhas imperialistas. Exija Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "semente" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_planta",
      code: "DEC-234/B",
      title: "Quarentena Botânica de Mudas",
      shortLabel: "PROIBIDO: Plantas, Mudas e Ervas (exc. Sanitário)",
      description: "Vasos de terra escondem tanto pragas quanto joias. Nenhuma planta ou erva seca entra sem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "planta" },
      permitException: "sanitario"
    },
    {
      id: "dec_ban_sub_fungo",
      code: "DEC-235/F",
      title: "Interdição Micológica",
      shortLabel: "PROIBIDO: Cogumelos e Fungos (SEM EXCEÇÃO)",
      description: "Fiscais não sabem distinguir champignon de cogumelo alucinógeno, então todos os fungos estão banidos hoje.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "fungo" },
      permitException: null
    },
    {
      id: "dec_ban_sub_tabaco",
      code: "DEC-236/T",
      title: "Repressão ao Contrabando de Fumo",
      shortLabel: "PROIBIDO: Cigarros, Charutos e Tabaco (SEM EXCEÇÃO)",
      description: "A receita de impostos do tabaco despencou esta semana. Confisque todo charuto, cigarro estrangeiro e fumo solto.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "tabaco" },
      permitException: null
    },

    // =========================================================================
    // 3. RESTRIÇÕES DE VEÍCULOS E CORES (9 decretos)
    // =========================================================================
    {
      id: "dec_veh_moto",
      code: "DEC-301/V",
      title: "Bloqueio de Motocicletas Mensageiras",
      shortLabel: "VEÍCULO: Motos proibidas (exc. Salvo-Conduto Noturno)",
      description: "Mensageiros rebeldes usam motos para furar bloqueios. Negue entrada a motocicletas sem Salvo-Conduto Noturno.",
      severity: "deny",
      type: "ban_vehicle_type",
      params: { vehicleType: "moto" },
      permitException: "noturno"
    },
    {
      id: "dec_veh_caminhao",
      code: "DEC-302/V",
      title: "Restrição de Caminhões Pesados",
      shortLabel: "VEÍCULO: Caminhões exigem Guia Alfandegária",
      description: "As pontes da rodovia estão cedendo após obras 'exemplares'. Caminhões só cruzam com Guia Alfandegária Pesada.",
      severity: "deny",
      type: "ban_vehicle_type",
      params: { vehicleType: "caminhao" },
      permitException: "alfandega"
    },
    {
      id: "dec_veh_van",
      code: "DEC-303/V",
      title: "Suspeita Contra Furgões Fechados",
      shortLabel: "VEÍCULO: Vans/Furgões exigem Guia Alfandegária",
      description: "Vans fechadas vêm transportando fugitivos e prensas clandestinas. Exija Guia Alfandegária Pesada ou negue passagem.",
      severity: "deny",
      type: "ban_vehicle_type",
      params: { vehicleType: "van" },
      permitException: "alfandega"
    },
    {
      id: "dec_veh_pickup",
      code: "DEC-304/V",
      title: "Interdição de Picapes Rurais",
      shortLabel: "VEÍCULO: Picapes exigem Alvará Sanitário",
      description: "Picapes da zona rural estão trazendo animais e grãos sem guia. Exija Alvará Fitossanitário para autorizar.",
      severity: "deny",
      type: "ban_vehicle_type",
      params: { vehicleType: "pickup" },
      permitException: "sanitario"
    },
    {
      id: "dec_color_vermelho",
      code: "DEC-305/C",
      title: "Monopólio Cromático do Vermelho",
      shortLabel: "COR: Veículos VERMELHOS barrados (exc. Partido)",
      description: "O vermelho vivo é cor exclusiva da bandeira e dos oficiais do regime. Veículos vermelhos civis exigem Credencial do Partido.",
      severity: "deny",
      type: "ban_color",
      params: { color: "vermelho" },
      permitException: "partido"
    },
    {
      id: "dec_color_amarelo",
      code: "DEC-306/C",
      title: "Alerta Contra Táxis e Veículos Amarelos",
      shortLabel: "COR: Veículos AMARELOS barrados (exc. Noturno)",
      description: "A inteligência relatou um comboio infiltrado usando pintura amarela. Negue entrada salvo Salvo-Conduto Noturno.",
      severity: "deny",
      type: "ban_color",
      params: { color: "amarelo" },
      permitException: "noturno"
    },
    {
      id: "dec_color_preto",
      code: "DEC-307/C",
      title: "Controle de Sedãs e Carros Pretos",
      shortLabel: "COR: Veículos PRETOS exigem Credencial do Partido",
      description: "Carros pretos imitam a frota da Polícia Secreta e causam confusão nas barreiras. Exija Credencial do Partido.",
      severity: "deny",
      type: "ban_color",
      params: { color: "preto" },
      permitException: "partido"
    },
    {
      id: "dec_color_azul",
      code: "DEC-308/C",
      title: "Suspeita Sobre Pintura Azul-Valéria",
      shortLabel: "COR: Veículos AZUIS barrados (exc. Diplomático)",
      description: "A cor azul foi associada a panfletos pró-Valéria distribuídos ontem. Barre veículos azuis sem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_color",
      params: { color: "azul" },
      permitException: "diplomatico"
    },
    {
      id: "dec_color_verde",
      code: "DEC-309/C",
      title: "Restrição a Veículos Verde-Oliva",
      shortLabel: "COR: Veículos VERDES barrados (exc. Alfândega)",
      description: "Pintura verde-militar civil confunde os atiradores das torres de vigia. Exija Guia Alfandegária ou negue passagem.",
      severity: "deny",
      type: "ban_color",
      params: { color: "verde" },
      permitException: "alfandega"
    },

    // =========================================================================
    // 4. EMBARGOS DIPLOMÁTICOS POR PAÍS (6 decretos)
    // =========================================================================
    {
      id: "dec_country_valeria",
      code: "DEC-401/P",
      title: "Embargo Total Contra Valéria",
      shortLabel: "EMBARGO: País VALÉRIA (exc. Diplomático)",
      description: "Valéria insultou o bigode do Líder Supremo em rede internacional. Negue entrada a viajantes de Valéria sem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_country",
      params: { country: "valeria" },
      permitException: "diplomatico"
    },
    {
      id: "dec_country_ostmark",
      code: "DEC-402/P",
      title: "Fechamento de Fronteira com Ostmark",
      shortLabel: "EMBARGO: País OSTMARK (exc. Diplomático)",
      description: "Disputa militar sobre três metros de pântano na fronteira oeste. Cidadãos de Ostmark estão barrados sem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_country",
      params: { country: "ostmark" },
      permitException: "diplomatico"
    },
    {
      id: "dec_country_korinth",
      code: "DEC-403/P",
      title: "Sanção Comercial Contra Korinth",
      shortLabel: "EMBARGO: País KORINTH (exc. Diplomático)",
      description: "Korinth recusou comprar nossos tratores defeituosos. Recuse entrada a cidadãos de Korinth sem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_country",
      params: { country: "korinth" },
      permitException: "diplomatico"
    },
    {
      id: "dec_country_baltia",
      code: "DEC-404/P",
      title: "Bloqueio Nórdico a Báltia",
      shortLabel: "EMBARGO: País BÁLTIA (exc. Diplomático)",
      description: "Suspeita de espionagem marítima vinda de Báltia. Apenas portadores de Imunidade Diplomática podem cruzar.",
      severity: "deny",
      type: "ban_country",
      params: { country: "baltia" },
      permitException: "diplomatico"
    },
    {
      id: "dec_country_zarkan",
      code: "DEC-405/P",
      title: "Quarentena das Montanhas de Zarkan",
      shortLabel: "EMBARGO: País ZARKAN (SEM EXCEÇÃO)",
      description: "Tráfico intenso de narcóticos e armas pelas trilhas de Zarkan. Entrada suspensa para qualquer viajante vindo de Zarkan.",
      severity: "deny",
      type: "ban_country",
      params: { country: "zarkan" },
      permitException: null
    },
    {
      id: "dec_country_moravia",
      code: "DEC-406/P",
      title: "Represália Contra Morávia",
      shortLabel: "EMBARGO: País MORÁVIA (exc. Diplomático)",
      description: "Morávia concedeu asilo a poetas dissidentes. Negue passagem a viajantes morávios sem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_country",
      params: { country: "moravia" },
      permitException: "diplomatico"
    },

    // =========================================================================
    // 5. LIMITES DE BALANÇA & RESTRIÇÕES FÍSICAS DE CARGA (6 decretos)
    // =========================================================================
    {
      id: "dec_max_weight_2500",
      code: "DEC-501/W",
      title: "Limite de Ponte: 2.500 kg",
      shortLabel: "BALANÇA: Máx. 2500 kg (exc. Alfândega)",
      description: "A ponte do Rio Cinzento apresenta rachaduras 'patrióticas'. Veículos acima de 2.500 kg na balança exigem Guia Alfandegária Pesada.",
      severity: "deny",
      type: "max_weight",
      params: { maxWeight: 2500 },
      permitException: "alfandega"
    },
    {
      id: "dec_max_weight_1800",
      code: "DEC-502/W",
      title: "Restrição Severa de Carga: 1.800 kg",
      shortLabel: "BALANÇA: Máx. 1800 kg (exc. Alfândega)",
      description: "O asfalto derreteu ou congelou — depende do boletim oficial. Acima de 1.800 kg totais na balança, exija Guia Alfandegária.",
      severity: "deny",
      type: "max_weight",
      params: { maxWeight: 1800 },
      permitException: "alfandega"
    },
    {
      id: "dec_max_weight_1400",
      code: "DEC-503/W",
      title: "Apenas Tráfego Leve: 1.400 kg",
      shortLabel: "BALANÇA: Máx. 1400 kg (SEM EXCEÇÃO)",
      description: "Estado de sítio logístico! Nenhum veículo com peso total acima de 1.400 kg na balança pode cruzar o posto hoje.",
      severity: "deny",
      type: "max_weight",
      params: { maxWeight: 1400 },
      permitException: null
    },
    {
      id: "dec_max_weight_3200",
      code: "DEC-504/W",
      title: "Teto de Comboio Rodoviário: 3.200 kg",
      shortLabel: "BALANÇA: Máx. 3200 kg (SEM EXCEÇÃO)",
      description: "Veículos superpesados acima de 3.200 kg sobrecarregam o solo minado ao redor do posto. Negue entrada imediatamente.",
      severity: "deny",
      type: "max_weight",
      params: { maxWeight: 3200 },
      permitException: null
    },
    {
      id: "dec_ban_organic",
      code: "DEC-505/O",
      title: "Protocolo Estéril Anti-Orgânico",
      shortLabel: "CARGA: Itens ORGÂNICOS proibidos (exc. Sanitário)",
      description: "Alerta biológico máximo: qualquer carga de origem orgânica (alimentos, plantas, animais, couro ou madeira) exige Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_organic",
      params: {},
      permitException: "sanitario"
    },
    {
      id: "dec_ban_metal",
      code: "DEC-506/M",
      title: "Requisição de Metais Estratégicos",
      shortLabel: "CARGA: Itens METÁLICOS proibidos (exc. Alfândega)",
      description: "As fundições do Estado precisam de aço. Qualquer carga metálica não-oficial sem Guia Alfandegária Pesada deve ser confiscada.",
      severity: "confiscate",
      type: "ban_metal",
      params: {},
      permitException: "alfandega"
    },

    // =========================================================================
    // 6. ARQUIVOS PARTICULARES, DOCUMENTOS, VEÍCULO, CARGA & ESTADO DE SÍTIO (21 decretos)
    // =========================================================================
    {
      id: "dec_ban_private_files",
      code: "DEC-601/P",
      title: "Confisco de Arquivos Particulares e Privados",
      shortLabel: "PROIBIDO: Arquivos Particulares/Privados (exc. Imprensa)",
      description: "Nenhuma memória pertence ao indivíduo. Confisque cartas pessoais, diários, escrituras, álbuns familiares e dossiês privados sem Licença de Imprensa.",
      severity: "confiscate",
      type: "ban_sub",
      params: { sub: "arquivo_privado" },
      permitException: "imprensa"
    },
    {
      id: "dec_max_stay_7d",
      code: "DEC-602/D",
      title: "Lei do Visto Relâmpago (Máx. 7 Dias)",
      shortLabel: "PASSAPORTE: Permanência máx. 7 dias (exc. Diplomático)",
      description: "Estadias prolongadas favorecem conspirações. Confira a Permanência no Passaporte: acima de 7 dias, negue entrada salvo Imunidade Diplomática.",
      severity: "deny",
      type: "max_stay_days",
      params: { maxDays: 7 },
      permitException: "diplomatico"
    },
    {
      id: "dec_ban_purpose_turismo",
      code: "DEC-603/D",
      title: "Embargo ao Turismo e Visitas Privadas",
      shortLabel: "PASSAPORTE: Motivo Turismo / Visita Familiar proibido",
      description: "Fronteira fechada para lazer burguês. Verifique o Motivo no Passaporte: bloqueie viagens de 'Turismo' ou 'Visita familiar' sem Credencial do Partido.",
      severity: "deny",
      type: "ban_purpose",
      params: { purpose: ["Turismo", "Visita familiar"] },
      permitException: "partido"
    },
    {
      id: "dec_ban_dest_kravograd",
      code: "DEC-604/D",
      title: "Zona de Exclusão Urbana: Kravograd",
      shortLabel: "MANIFESTO: Destino KRAVOGRAD fechado (exc. Partido)",
      description: "A capital realiza desfile blindado obrigatório. Confira Origem → Destino no Manifesto: negue passagem com destino a Kravograd sem Credencial do Partido.",
      severity: "deny",
      type: "ban_destination_city",
      params: { city: "Kravograd" },
      permitException: "partido"
    },
    {
      id: "dec_require_permit_noturno",
      code: "DEC-605/D",
      title: "Salvo-Conduto Universal Obrigatório",
      shortLabel: "PERMISSÃO: Salvo-Conduto Noturno exigido de TODOS",
      description: "Alerta de segurança no setor! Todo motorista deve apresentar Salvo-Conduto Noturno válido e com selo UV autêntico sobre a mesa.",
      severity: "deny",
      type: "require_permit",
      params: { permit: "noturno" },
      permitException: null
    },
    {
      id: "dec_ban_cnh_b2",
      code: "DEC-606/D",
      title: "Suspensão Temporária da CNH B2",
      shortLabel: "CNH: Categoria B2 suspensa hoje (exc. Noturno)",
      description: "Após greve de entregadores, veículos que exigem CNH B2 (vans/utilitários) estão suspensos hoje. Confira a CNH azul e exija Salvo-Conduto Noturno.",
      severity: "deny",
      type: "ban_license_class",
      params: { licenseClass: "B2" },
      permitException: "noturno"
    },
    {
      id: "dec_min_passport_6m",
      code: "DEC-607/D",
      title: "Margem Mínima de Validade (6 Meses)",
      shortLabel: "PASSAPORTE: Validade mínima de 6 meses (180 dias)",
      description: "Não basta estar válido hoje: compare a Validade do Passaporte com a Data Atual. Menos de 6 meses restantes resulta em negação imediata.",
      severity: "deny",
      type: "min_passport_validity",
      params: { minDays: 180 },
      permitException: "diplomatico"
    },
    {
      id: "dec_ban_surname_kv",
      code: "DEC-608/D",
      title: "Expurgo Alfabético Preventivo (K / V)",
      shortLabel: "PASSAPORTE: Sobrenomes com inicial K ou V barrados",
      description: "Diretriz sigilosa do Comitê Central: cidadãos cujo sobrenome comece com a letra K ou V estão sob investigação. Confira o Nome Completo (exc. Diplomático).",
      severity: "deny",
      type: "ban_name_initial",
      params: { initials: ["K", "V"] },
      permitException: "diplomatico"
    },
    {
      id: "dec_plate_odd_ban",
      code: "DEC-609/V",
      title: "Rodízio Patriótico de Placas (Ímpares)",
      shortLabel: "PLACA: Finais ÍMPARES (1,3,5,7,9) proibidos (exc. Noturno)",
      description: "Racionamento asfáltico! Confira o último dígito da placa real do veículo: placas terminadas em número ímpar exigem Salvo-Conduto Noturno.",
      severity: "deny",
      type: "ban_plate_parity",
      params: { parity: "odd" },
      permitException: "noturno"
    },
    {
      id: "dec_min_year_1970",
      code: "DEC-610/V",
      title: "Decreto Anti-Sucata (Pré-1970)",
      shortLabel: "CRLV: Veículos anteriores a 1970 proibidos (exc. Alfândega)",
      description: "Modernização compulsória da frota! Verifique o Ano de Fabricação no CRLV: veículos fabricados antes de 1970 exigem Guia Alfandegária.",
      severity: "deny",
      type: "min_vehicle_year",
      params: { minYear: 1970 },
      permitException: "alfandega"
    },
    {
      id: "dec_min_cargo_150",
      code: "DEC-611/V",
      title: "Proibido Rodar Vazio (Mín. 150 kg)",
      shortLabel: "BALANÇA: Vans/Caminhões com carga < 150 kg barrados",
      description: "Desperdício de diesel estatal! Furgões e caminhões com menos de 150 kg de carga real (Balança − Tara / Manifesto) devem ser negados sem Guia Alfandegária.",
      severity: "deny",
      type: "min_cargo_weight",
      params: { minCargoWeight: 150 },
      permitException: "alfandega"
    },
    {
      id: "dec_veh_especial",
      code: "DEC-612/V",
      title: "Bloqueio de Frota Especial e Ônibus",
      shortLabel: "VEÍCULO: Ônibus e Especiais bloqueados (exc. Diplomático)",
      description: "Alerta contra infiltração disfarçada! Ônibus, tratores, blindados, ambulâncias e veículos especiais exigem Imunidade Diplomática.",
      severity: "deny",
      type: "ban_vehicle_type",
      params: { vehicleType: ["onibus", "especial"] },
      permitException: "diplomatico"
    },
    {
      id: "dec_only_sober_colors",
      code: "DEC-613/V",
      title: "Padrão Cromático Único do Partido",
      shortLabel: "COR: Apenas Cinza, Branco, Preto ou Marrom (exc. Partido)",
      description: "Cores vivas distraem os guardas. Apenas veículos Cinza, Branco, Preto ou Marrom podem cruzar sem Credencial do Partido.",
      severity: "deny",
      type: "allow_only_colors",
      params: { colors: ["cinza", "branco", "preto", "marrom"] },
      permitException: "partido"
    },
    {
      id: "dec_ban_cotidiano",
      code: "DEC-614/C",
      title: "Decreto de Austeridade Cotidiana",
      shortLabel: "PROIBIDO: Itens de Uso Cotidiano (exc. Alfândega)",
      description: "Racionamento civil total! Qualquer item da categoria Cotidiano (cimento, cordas, lonas, baldes, utensílios) exige Guia Alfandegária Pesada.",
      severity: "deny",
      type: "ban_category",
      params: { category: "cotidiano" },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_smell_forte",
      code: "DEC-615/C",
      title: "Tolerância Zero a Odores Suspeitos",
      shortLabel: "K-9: Cargas com odor Químico/Álcool/Fumo/Pólvora proibidas",
      description: "Use o Cão K-9 e inspecione a carga! Qualquer item com odor químico, alcoólico, de fumo ou pólvora deve ser confiscado sem Alvará Fitossanitário.",
      severity: "confiscate",
      type: "ban_smell",
      params: { smell: ["quimico", "alcool", "fumo", "polvora"] },
      permitException: "sanitario"
    },
    {
      id: "dec_max_items_3",
      code: "DEC-616/C",
      title: "Racionamento de Volumes (Máx. 3 Itens)",
      shortLabel: "CARGA: Máximo de 3 volumes totais no veículo (exc. Alfândega)",
      description: "Conte os volumes no Manifesto e nos compartimentos! Veículos carregando mais de 3 itens/volumes no total exigem Guia Alfandegária Pesada.",
      severity: "deny",
      type: "max_item_count",
      params: { maxItems: 3 },
      permitException: "alfandega"
    },
    {
      id: "dec_ban_mixed_cargo",
      code: "DEC-617/C",
      title: "Separação Logística (Proibida Carga Mista)",
      shortLabel: "CARGA: Apenas 1 categoria de mercadoria por veículo",
      description: "Misturar mercadorias confunde os censores. Verifique as categorias nos compartimentos: mais de 1 categoria diferente no mesmo veículo exige Guia Alfandegária.",
      severity: "deny",
      type: "ban_mixed_categories",
      params: {},
      permitException: "alfandega"
    },
    {
      id: "dec_martial_escalate",
      code: "DEC-618/S",
      title: "Lei Marcial de Tolerância Zero",
      shortLabel: "ESTADO DE SÍTIO: Toda infração (NEGAR) vira CONFISCAR!",
      description: "Decreto Supremo de Rigor Máximo! Qualquer irregularidade que normalmente exigiria apenas REJEITAR hoje exige CONFISCAR/PRENDER imediatamente.",
      severity: "confiscate",
      type: "escalate_deny_to_confiscate",
      params: {},
      permitException: null,
      minDay: 4
    },
    {
      id: "dec_bribe_arrest",
      code: "DEC-619/S",
      title: "Protocolo Anti-Corrupção Sumário",
      shortLabel: "SUBORNO: Motorista que oferecer propina = CONFISCAR!",
      description: "Armadilha da Corregedoria! Se o motorista oferecer suborno no balcão, CONFISQUE e prenda-o imediatamente — mesmo que papéis e carga estejam regulares.",
      severity: "confiscate",
      type: "bribe_instant_arrest",
      params: {},
      permitException: null,
      minDay: 3
    },
    {
      id: "dec_mandatory_forensic_doc",
      code: "DEC-620/F",
      title: "Vistoria Forense Documental Compulsória",
      shortLabel: "FORENSE: Use ao menos 1 ferramenta Documental em estrangeiros",
      description: "Auditoria obrigatória da Semana 5+: antes de carimbar qualquer motorista estrangeiro, execute ao menos 1 exame da disciplina Forense Documental na Bancada (Tecla F).",
      severity: "deny",
      type: "mandatory_forensic_discipline",
      params: { discipline: "doc_forensics" },
      permitException: null,
      minDay: 29
    },
    {
      id: "dec_weather_protocol",
      code: "DEC-621/W",
      title: "Protocolo de Clima Severo na Pista",
      shortLabel: "CLIMA SEVERO: Sem motos + peso máx. reduzido em 30%",
      description: "Em dias de neblina, chuva, neve, tempestade ou turno noturno, motocicletas estão proibidas e o limite de peso do veículo cai 30% na balança (exc. Noturno).",
      severity: "deny",
      type: "weather_restriction",
      params: { weightFactor: 0.7 },
      permitException: "noturno"
    }
  ];

  // ===========================================================================
  // CAMPANHA PROGRESSIVA DE 10 DIAS — POSTO FRONTEIRIÇO DE KRAVÓVIA
  // ===========================================================================
  window.FRONTIER_DAYS = [
    {
      day: 1,
      title: "Dia 1 — Batismo de Carimbo",
      headline: "NOVO INSPETOR ASSUME O POSTO DE FERRO EM MEIO À LEI SECA",
      briefing: "Bem-vindo ao Posto Sul da República Suprema de Kravóvia, camarada. Hoje o serviço é simples: confira os documentos, compare o manifesto com a carga do veículo e aplique os dois decretos vigentes. Lembre-se: armas, drogas e símbolos rebeldes são SEMPRE ilegais.",
      quota: 5,
      weather: "cinza",
      fixedDecreeIds: ["dec_ban_legumes", "dec_ban_sub_alcool"],
      randomDecreeCount: 0,
      enableWanted: false,
      enableBribes: false,
      enableFlee: false,
      tip: "Abra o porta-malas e compare cada item encontrado com o Manifesto de Carga e com os Decretos no mural."
    },
    {
      day: 2,
      title: "Dia 2 — O Cheiro do Dinheiro",
      headline: "QUARENTENA ZOOLÓGICA E BOATOS DE SUBORNO NA FRONTEIRA",
      briefing: "Um surto misterioso levou o Ministério a decretar quarentena animal. Além disso, motoristas desesperados começaram a oferecer notas por baixo do passaporte. Aceitar propina enche seu bolso, mas se a Auditoria descobrir, você perde o pescoço.",
      quota: 6,
      weather: "neblina",
      fixedDecreeIds: ["dec_ban_animais"],
      randomDecreeCount: 1,
      enableWanted: false,
      enableBribes: true,
      enableFlee: false,
      tip: "Fique atento às exceções! Um Alvará Fitossanitário válido libera cargas bloqueadas por decretos sanitários."
    },
    {
      day: 3,
      title: "Dia 3 — Tinta, Sangue e Valéria",
      headline: "EMBARGO A VALÉRIA E CARTAZES DE PROCURADOS NO MURAL",
      briefing: "Tensões diplomáticas explodiram com Valéria e o Departamento de Censura proibiu livros sem licença. A Polícia Secreta também pregou fotos de fugitivos procurados no seu mural — confira sempre o rosto e o nome do motorista antes de carimbar!",
      quota: 6,
      weather: "chuva",
      fixedDecreeIds: ["dec_ban_livros", "dec_country_valeria"],
      randomDecreeCount: 1,
      enableWanted: true,
      enableBribes: true,
      enableFlee: false,
      tip: "Se o motorista constar na lista de Procurados, detenha-o imediatamente — mesmo que os documentos pareçam em ordem."
    },
    {
      day: 4,
      title: "Dia 4 — Peso na Consciência",
      headline: "PONTE AVARIADA IMPÕE LIMITE NA BALANÇA; FUGAS REPORTADAS",
      briefing: "A balança do posto entrou em operação obrigatória: compare o peso real do veículo com o peso declarado e com o limite do decreto. Atenção redobrada: contrabandistas encurralados agora podem pisar fundo e tentar furar a cancela!",
      quota: 7,
      weather: "cinza",
      fixedDecreeIds: ["dec_max_weight_2500", "dec_ban_sub_radio"],
      randomDecreeCount: 1,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Uma diferença grande entre o peso na balança e o peso declarado quase sempre denuncia fundo falso ou carga oculta."
    },
    {
      day: 5,
      title: "Dia 5 — Turno das Sombras",
      headline: "TOQUE DE RECOLHER: MOTOS RESTRITAS NO POSTO NOTURNO",
      briefing: "Você foi escalado para o turno da noite. Os holofotes falham na garoa e mensageiros rebeldes tentam cruzar em motocicletas rápidas. Use a lanterna e o olfato — carnes proibidas e pólvora se denunciam no escuro.",
      quota: 7,
      weather: "noturno",
      fixedDecreeIds: ["dec_ban_sub_carne", "dec_veh_moto"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Verifique a permissão Salvo-Conduto Noturno antes de liberar qualquer motocicleta hoje."
    },
    {
      day: 6,
      title: "Dia 6 — Frequência Inimiga",
      headline: "SILÊNCIO ELETROMAGNÉTICO E EMBARGO A VEÍCULOS VERMELHOS",
      briefing: "A contraespionagem detectou transmissões ilegais perto do posto. Todo eletrônico exige Licença de Imprensa, e o Comitê Central proibiu carros civis pintados de vermelho sem Credencial do Partido. A chuva pesada dificulta a conferência visual.",
      quota: 8,
      weather: "chuva",
      fixedDecreeIds: ["dec_ban_eletronicos", "dec_color_vermelho"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Use o detector de metais em cargas aparentemente inocentes — peças eletrônicas e transmissores denunciam-se fácil."
    },
    {
      day: 7,
      title: "Dia 7 — Nevasca de Ouro",
      headline: "FUGA DE CAPITAIS E FECHAMENTO DA FRONTEIRA COM OSTMARK",
      briefing: "A primeira grande nevasca chegou junto com rumores de confisco bancário. Oligarcas tentam escapar com joias e divisas, enquanto Ostmark entrou em embargo diplomático. Não deixe o frio entorpecer sua vigilância.",
      quota: 8,
      weather: "neve",
      fixedDecreeIds: ["dec_ban_luxo", "dec_country_ostmark"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Joias e moeda estrangeira pesam pouco, mas quase sempre aparecem sem constar no manifesto de carga."
    },
    {
      day: 8,
      title: "Dia 8 — Protocolo Biológico",
      headline: "ALERTA ORGÂNICO GERAL E RESTRIÇÃO DE CAMINHÕES",
      briefing: "Cinco decretos simultâneos hoje, camarada. O Ministério ordenou bloqueio a qualquer item orgânico sem Alvará Fitossanitário, restrição total a caminhões sem Guia Alfandegária e caça rigorosa a literatura política.",
      quota: 9,
      weather: "neblina",
      fixedDecreeIds: ["dec_ban_organic", "dec_veh_caminhao", "dec_ban_sub_livro_politico"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Leia os cinco decretos com calma antes do primeiro veículo chegar — um único item orgânico esquecido gera penalidade."
    },
    {
      day: 9,
      title: "Dia 9 — Aço e Paranóia",
      headline: "REQUISIÇÃO DE METAIS E SANÇÃO CONTRA KORINTH NA MADRUGADA",
      briefing: "As fábricas de blindados exigem sucata e o regime vê traidores em cada esquina. Cargas metálicas exigem Guia Alfandegária, a balança está travada em 1.800 kg e cidadãos de Korinth estão sob embargo neste turno noturno tenso.",
      quota: 9,
      weather: "noturno",
      fixedDecreeIds: ["dec_ban_metal", "dec_max_weight_1800", "dec_country_korinth"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Mesmo itens comuns como latas, panelas e ferramentas contam como metálicos sob o Decreto de Requisição de Metais!"
    },
    {
      day: 10,
      title: "Dia 10 — Estado de Sítio Total",
      headline: "FRONTEIRA DE FERRO EM ALERTA MÁXIMO SOB TEMPESTADE DE NEVE",
      briefing: "O décimo dia decidirá seu destino na República Suprema de Kravóvia. Rumores de levante armado sacodem a capital. Químicos, arte, vestuário estrangeiro e qualquer veículo acima de 1.400 kg estão sob cerco total. Sobreviva ao turno sem falhar.",
      quota: 10,
      weather: "neve",
      fixedDecreeIds: ["dec_ban_quimicos", "dec_ban_cultura", "dec_max_weight_1400"],
      randomDecreeCount: 2,
      enableWanted: true,
      enableBribes: true,
      enableFlee: true,
      tip: "Mantenha a calma sob a nevasca: cheque país, cor, tipo de veículo, peso na balança, procurados, manifesto e todos os 5 decretos."
    }
  ];
})();
