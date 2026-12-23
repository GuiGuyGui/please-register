// Dados de Terror Psicológico / Analog Horror — PLEASE, REGISTER: OCULT (Setor de Contenção 04)
window.GameData = (() => {
  const FIRST_NAMES_M = [
    'Carlos', 'Marcos', 'Roberto', 'Antônio', 'Sérgio', 'Paulo',
    'Jorge', 'Renato', 'Eduardo', 'Geraldo', 'Fábio', 'Nelson',
    'Osvaldo', 'Mário', 'Cláudio', 'Valdir', 'Anselmo', 'Ezequiel',
    'Tomás', 'Ademar', 'Altair', 'Arnaldo', 'Benedito', 'Cícero',
    'Damião', 'Dário', 'Eliseu', 'Ernesto', 'Flávio', 'Gerson',
    'Heitor', 'Humberto', 'Inácio', 'Ismael', 'Juvenal', 'Lázaro',
    'Luciano', 'Maurício', 'Nivaldo', 'Odair', 'Olavo', 'Otávio',
    'Raimundo', 'Sebastião', 'Severino', 'Vicente', 'Henrique', 'Gabriel'
  ];

  const FIRST_NAMES_F = [
    'Helena', 'Sônia', 'Cláudia', 'Beatriz', 'Luciana', 'Fernanda',
    'Márcia', 'Patrícia', 'Valéria', 'Tereza', 'Simone', 'Regina',
    'Célia', 'Denise', 'Irene', 'Marlene', 'Odete', 'Adelaide',
    'Alzira', 'Amélia', 'Aparecida', 'Arlete', 'Berenice', 'Carmem',
    'Clarice', 'Dalva', 'Dirce', 'Dolores', 'Edite', 'Eliane',
    'Elvira', 'Eunice', 'Fátima', 'Gilda', 'Glória', 'Hilda',
    'Iolanda', 'Iracema', 'Ivone', 'Leila', 'Lourdes', 'Lúcia',
    'Margarida', 'Norma', 'Ofélia', 'Roseli', 'Solange', 'Vanda'
  ];

  const FIRST_NAMES = [...FIRST_NAMES_M, ...FIRST_NAMES_F];

  const LAST_NAMES = [
    'Almeida', 'Borges', 'Cardoso', 'Duarte', 'Esteves', 'Ferreira',
    'Gomes', 'Henriques', 'Lacerda', 'Mendes', 'Nogueira', 'Oliveira',
    'Pereira', 'Queiroz', 'Ribeiro', 'Siqueira', 'Teixeira', 'Vasconcelos',
    'Campos', 'Barbosa', 'Cavalcanti', 'Machado', 'Santana', 'Carvalho',
    'Moraes', 'Peixoto', 'Vargas', 'Leite', 'Aguiar', 'Alencar',
    'Amaral', 'Andrade', 'Antunes', 'Araújo', 'Azevedo', 'Barreto',
    'Bastos', 'Batista', 'Bezerra', 'Bittencourt', 'Brandão', 'Brito',
    'Cabral', 'Camargo', 'Castro', 'Chaves', 'Coelho', 'Correia',
    'Costa', 'Cunha', 'Dantas', 'Dias', 'Diniz', 'Farias',
    'Figueiredo', 'Fonseca', 'Franco', 'Freitas', 'Galvão', 'Garcia',
    'Guedes', 'Guimarães', 'Lemos', 'Lima', 'Lopes', 'Macedo',
    'Magalhães', 'Maia', 'Marques', 'Martins', 'Matos', 'Medeiros'
  ];

  // Setores de Quarentena (rotacionam diariamente entre SEGUROS e CONTAMINADOS a partir da Fase 2)
  const VALID_CITIES = [
    { name: 'Setor Norte-01', uf: 'ZN', cep: '101-ZN' },
    { name: 'Abrigo Vila Cinza', uf: 'VC', cep: '204-VC' },
    { name: 'Estação Subsolo-B', uf: 'SB', cep: '318-SB' },
    { name: 'Colônia do Farol', uf: 'CF', cep: '422-CF' },
    { name: 'Posto Serra Fria', uf: 'SF', cep: '509-SF' },
    { name: 'Complexo Pinheiros', uf: 'CP', cep: '615-CP' },
    { name: 'Túnel Leste-07', uf: 'TL', cep: '702-TL' },
    { name: 'Bunker Santa Clara', uf: 'SC', cep: '811-SC' },
    { name: 'Pavilho do Observatório', uf: 'PO', cep: '904-PO' },
    { name: 'Base Represa Seca', uf: 'RS', cep: '119-RS' },
    { name: 'Ala Médica Delta', uf: 'MD', cep: '233-MD' },
    { name: 'Vila das Antenas', uf: 'VA', cep: '347-VA' },
    { name: 'Guarnição KM-14', uf: 'GK', cep: '458-GK' },
    { name: 'Refúgio São Lázaro', uf: 'SL', cep: '562-SL' },
    { name: 'Usina Termo-03', uf: 'UT', cep: '674-UT' },
    { name: 'Perímetro Sul-09', uf: 'PS', cep: '789-PS' }
  ];

  const INVALID_CITIES = [
    { name: 'Zona Morta-00', uf: 'XX' },
    { name: 'A Névoa Sem Fim', uf: 'NF' },
    { name: 'Setor Apagado', uf: 'SA' },
    { name: 'Fossa do Eco', uf: 'FE' },
    { name: 'Vila Que Não Existe', uf: 'VN' },
    { name: 'Subsolo Sem Fundo', uf: 'SF' },
    { name: 'Marco Zero (Selado)', uf: 'MZ' },
    { name: 'Corredor Sem Portas', uf: 'CP' }
  ];

  const MARITAL_STATUSES = ['SOLTEIRO', 'CASADO', 'VIÚVO'];

  const VALID_BANKS = [
    'Laboratório Central — Ala 04',
    'Unidade de Triagem Biomédica',
    'Comando de Contenção Nacional'
  ];

  const FAKE_BANKS = [
    'Clínica do Subsolo Sem Nome',
    'Instituto da Névoa S/A',
    'Emissor Corrompido [ERR-66]'
  ];

  const IMPOSSIBLE_DATES = [
    '31/02/1987', '30/02/1988', '31/04/1987', '31/06/1988', '31/09/1987', '31/11/1988'
  ];

  const FOREIGN_COUNTRIES = [
    'Zona Externa Alfa',
    'Distrito Costeiro-02',
    'Território do Vale Negro',
    'Protetorado do Norte',
    'Enclave da Fronteira'
  ];

  // --- SOBREVIVENTES NO ABRIGO (OCORRÊNCIAS NOTURNAS) ---
  const FAMILY_ARCHETYPES = [
    { role: 'Enfermeira', icon: '🩺', gender: 'F', quirk: 'Ouve passos atrás da tubulação de ar' },
    { role: 'Técnico de Rádio', icon: '📻', gender: 'M', quirk: 'Sintoniza vozes chamando pelo seu nome' },
    { role: 'Vigia Noturno', icon: '🔦', gender: 'M', quirk: 'Recusa-se a olhar para espelhos' },
    { role: 'Arquivista', icon: '🗂️', gender: 'F', quirk: 'Anota todos os rostos que já entraram' },
    { role: 'Garoto Órfão', icon: '🧒', gender: 'M', quirk: 'Desenha figuras sem rosto nas paredes' },
    { role: 'Engenheira', icon: '🔧', gender: 'F', quirk: 'Mantém o gerador vivo à força' },
    { role: 'Ex-Médico', icon: '🧪', gender: 'M', quirk: 'Fervendo amostras de sangue às 3h da manhã' },
    { role: 'Irmã Mais Nova', icon: '👧', gender: 'F', quirk: 'Pergunta se quem bateu na porta era real' },
    { role: 'Cão de Guarda "Radar"', icon: '🐕', gender: 'M', fixedName: 'Radar', quirk: 'Rosna para cantos vazios do bunker' }
  ];

  const CRISIS_ACTIONS = [
    'ouviu batidas rítmicas vindo de dentro de',
    'encontrou marcas de unhas recentes ao redor de',
    'teve uma crise de pânico após encarar',
    'descobriu um resíduo negro vazando de',
    'quebrou por acidente ao tentar bloquear',
    'acordou sonâmbulo(a) tentando abrir',
    'encontrou uma fita VHS sem rótulo presa em',
    'cortou a mão tentando selar'
  ];

  const CRISIS_OBJECTS = [
    'o duto de ventilação principal',
    'a escotilha de emergência do corredor B',
    'o filtro de água potável',
    'o gerador reserva do abrigo',
    'o rádio de ondas curtas',
    'o armário de medicamentos selados',
    'a janela blindada do dormitório',
    'o painel de disjuntores do setor'
  ];

  const CRISIS_COMPLICATIONS = [
    'e as luzes piscaram por dez minutos seguidos',
    'e o abrigo inteiro ficou gelado de repente',
    'e ninguém conseguiu dormir no dormitório',
    'e o alarme de pressão disparou sem explicação',
    'e a voz de alguém morto ecoou pelo interfone',
    'e a vedação ameaça ceder antes do amanhecer'
  ];

  const CRISIS_SOLUTIONS = [
    'precisa de peças e selante biológico urgente',
    'exige sedativos e curativos estéreis',
    'precisa de reforço imediato na tranca metálica',
    'requer cartuchos novos para o filtro de ar',
    'precisa de bateria auxiliar para manter a luz acesa',
    'exige descontaminação química antes que se espalhe'
  ];

  function generateRandomFamily() {
    const count = 3 + Math.floor(Math.random() * 2); // 3 a 4 sobreviventes
    const shuffled = [...FAMILY_ARCHETYPES].sort(() => Math.random() - 0.5).slice(0, count);
    return shuffled.map((arch, idx) => {
      const name = arch.fixedName || (arch.gender === 'F'
        ? FIRST_NAMES_F[Math.floor(Math.random() * FIRST_NAMES_F.length)]
        : FIRST_NAMES_M[Math.floor(Math.random() * FIRST_NAMES_M.length)]);
      return {
        id: `fam_${idx}_${Date.now()}`,
        role: arch.role,
        name,
        icon: arch.icon,
        quirk: arch.quirk,
        comfort: 75 + Math.floor(Math.random() * 20),
        lost: false
      };
    });
  }

  function generateFamilyCrisis(member, week) {
    const act = CRISIS_ACTIONS[Math.floor(Math.random() * CRISIS_ACTIONS.length)];
    const obj = CRISIS_OBJECTS[Math.floor(Math.random() * CRISIS_OBJECTS.length)];
    const comp = CRISIS_COMPLICATIONS[Math.floor(Math.random() * CRISIS_COMPLICATIONS.length)];
    const sol = CRISIS_SOLUTIONS[Math.floor(Math.random() * CRISIS_SOLUTIONS.length)];
    const cost = 18 + Math.floor(Math.random() * 4) * 10 + (week - 1) * 7;
    return {
      memberId: member.id,
      memberLabel: `${member.icon} ${member.role} ${member.name}`,
      text: `${member.role} ${member.name} ${act} ${obj} ${comp} — ${sol}.`,
      cost,
      resolved: false
    };
  }

  // --- TESTE DE EMPATIA / HUMANIDADE (VOIGHT) ---
  const CIVIC_QUESTIONS = [
    {
      question: 'Qual é a sensação de cortar o dedo numa folha de papel?',
      correctHint: 'ARDE / DÓI AGUDO',
      validReplies: [
        'Arde pra caramba... parece um corte minúsculo mas dói o dia inteiro.',
        'É uma dor fina e irritante que arde cada vez que você lava a mão.'
      ],
      spyReplies: [
        'O líquido vermelho vaza. É agradável observar a membrana romper... digo, dói.',
        'Um corte no invólucro externo não gera sinal nervoso relevante. Próxima pergunta.'
      ]
    },
    {
      question: 'O que acontece quando você olha diretamente para o sol sem piscar?',
      correctHint: 'ARDE OS OLHOS / CEGA / LACRIMEJA',
      validReplies: [
        'Os olhos ardem na hora, lacrimejam e fica aquela mancha clara na vista.',
        'Não dá pra aguentar nem dois segundos, machuca a vista e faz lacrimejar.'
      ],
      spyReplies: [
        'A estrela fornece calor agradável às minhas três retinas... quer dizer, olhos normais.',
        'Nada acontece. Eu posso encarar qualquer fonte de luz sem piscar por horas.'
      ]
    },
    {
      question: 'Por que seres humanos choram quando perdem alguém que amam?',
      correctHint: 'TRISTEZA / LUTO / DOR EMOCIONAL',
      validReplies: [
        'Porque dói por dentro, dá um nó na garganta que não passa.',
        'É tristeza, saudade... às vezes nem dá pra segurar as lágrimas.'
      ],
      spyReplies: [
        'Para lubrificar os globos oculares enquanto procuram um novo hospedeiro... certo?',
        'É um vazamento salino defeituoso. Eu nunca precisei ativar essa função.'
      ]
    }
  ];

  const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'];

  const VACCINES = [
    'SORO ANTI-ESPOROS V4',
    'IMUNIZANTE NEURAL-84',
    'PROFILAXIA DA NÉVOA',
    'ANTÍDOTO PARASITÁRIO B'
  ];

  // --- CONTATOS DE EMERGÊNCIA / FAMILIARES (TELEFONE DE VERIFICAÇÃO) ---
  const EMPLOYERS = [
    { role: 'Cônjuge / Familiar', company: 'Residência Bloco A-12', phone: 'RAMAL-104' },
    { role: 'Supervisor de Turno', company: 'Estação de Rádio Norte', phone: 'RAMAL-208' },
    { role: 'Médico Responsável', company: 'Ala de Triagem Interna', phone: 'RAMAL-312' },
    { role: 'Vizinho de Bunker', company: 'Dormitório Subsolo-03', phone: 'RAMAL-419' },
    { role: 'Chefe de Segurança', company: 'Guarnição do Perímetro', phone: 'RAMAL-501' },
    { role: 'Irmão(ã) Registrado(a)', company: 'Abrigo Setor 02', phone: 'RAMAL-615' },
    { role: 'Coordenador', company: 'Usina Termo-03', phone: 'RAMAL-722' },
    { role: 'Parente Próximo', company: 'Refúgio Santa Clara', phone: 'RAMAL-809' }
  ];

  const PHONE_STORIES_VALID = [
    'Alô?! Graças a Deus! Sim, {name} saiu daqui faz duas horas pra buscar suprimentos! Por favor, deixa entrar, está congelando lá fora!',
    'Confirmado! {name} estava no meu turno hoje cedo e tinha autorização pra atravessar o Setor 04. É humano, eu conheço há anos!',
    'Sim, {name} é da nossa unidade em {company}. Estávamos esperando notícias — se estiver inteiro(a), pode liberar a entrada.',
    'É {name} mesmo! Combinamos a senha antes de sair. Se a voz estiver tremendo é só de medo da névoa, pode aprovar!'
  ];

  const PHONE_STORIES_FAKE = [
    'Espera... você disse {name}?! IMPOSSÍVEL! {name} está dormindo AQUI DO MEU LADO AGORA! NÃO ABRA ESSA ESCOTILHA!',
    'QUEM?! {name}?! ...{name} morreu no incidente da semana passada! Nós enterramos o corpo! O QUE ESTÁ AÍ NA SUA PORTA?!',
    'Não, não, NÃO! {name} já entrou no abrigo há três horas e está sentado(a) no refeitório! Isso aí na escotilha NÃO É HUMANO!',
    'Desliga e aciona contenção! A última transmissão de {name} veio de dentro da Zona Morta ontem à noite — ninguém volta de lá vivo!'
  ];

  const PURPOSES = [
    { id: 'renovacao', label: 'ABRIGO NOTURNO', needsTax: false },
    { id: 'endereco', label: 'TRANSFERÊNCIA DE SETOR', needsTax: false },
    { id: 'existencia', label: 'RETORNO DE PATRULHA', needsTax: false },
    { id: 'respirar', label: 'BUSCA POR FAMILIARES', needsTax: false },
    { id: 'obito_prev', label: 'ATENDIMENTO MÉDICO', needsTax: false },
    { id: 'alvara_cama', label: 'ENTREGA DE RÁDIO', needsTax: false },
    { id: 'pensao', label: 'REENCONTRO CONJUGAL', needsTax: false, requiresMarried: true },
    { id: 'firma', label: 'ACESSO À ALA RESTRITA', needsTax: true },
    { id: 'certidao', label: 'AUTORIZAÇÃO DE LABORATÓRIO', needsTax: true }
  ];

  const WANTED_LIST = [
    'Osvaldo Queiroz',
    'Valéria Lacerda',
    'Nelson Siqueira',
    'Anselmo Vargas'
  ];

  // --- CATÁLOGO DE EQUIPAMENTOS DE CONTENÇÃO (NOITES 1-3 DIÁRIO; NOITE 4+ POR SEMANA!) ---
  const SHOP_CATALOG = [
    {
      id: 'flash',
      name: '📸 Flash Fotográfico [V]',
      cost: 85,
      autoDay: 2,
      desc: 'Noite 2: Dispara um flash intenso no rosto. Humanos piscam; Alternates, Visitantes e Pessoas-Vagem não piscam.'
    },
    {
      id: 'pulse',
      name: '🩺 Estetoscópio / Pulso [P]',
      cost: 95,
      autoDay: 3,
      desc: 'Noite 3: Mede e reproduz o batimento cardíaco real. Vampiros/Sintéticos marcam 0 BPM; Parasitas têm batimento duplo.'
    },
    {
      id: 'gun_drawer',
      name: '🔫 Cofre da Pistola de Prata',
      cost: 160,
      autoDay: 3,
      desc: 'Noite 3: Libera pistola de contenção (3 balas) sob a mesa para neutralizar entidades em ruptura antes que quebrem o vidro.'
    },
    {
      id: 'uv',
      name: '🔦 Lâmpada UV Forense [U]',
      cost: 145,
      autoDay: 6,
      desc: 'Semana 2 (Noite 6): Revela selos oficiais, vestígios de icor, Laudos Médicos falsos e tinta invisível.'
    },
    {
      id: 'breath',
      name: '💨 Teste de Respiração [B]',
      cost: 100,
      autoDay: 6,
      desc: 'Semana 2 (Noite 6): Humanos embaçam o vidro frio com vapor; Vampiros, Sintéticos e Cadáveres não soltam vapor (ou soltam icor).'
    },
    {
      id: 'mirror',
      name: '🪞 Espelho de Contenção [E]',
      cost: 115,
      autoDay: 11,
      desc: 'Semana 3 (Noite 11): Exibe o reflexo/sombra atrás do sujeito. Revela Vampiros sem reflexo, Kitsunes, Demônios e Eles Vivem.'
    },
    {
      id: 'dental',
      name: '🦷 Inspeção Dentária / Bucal',
      cost: 110,
      autoDay: 11,
      desc: 'Semana 3 (Noite 11): Revela fileira dupla de dentes, dentes brancos artificiais (Visitantes) ou língua bifurcada.'
    },
    {
      id: 'scale',
      name: '⚖️ Balança de Piso',
      cost: 120,
      autoDay: 11,
      desc: 'Semana 3 (Noite 11): Mede a massa real do sujeito na escotilha contra o Passe.'
    },
    {
      id: 'xray',
      name: '☢️ Scanner Anatômico (Raio-X)',
      cost: 180,
      autoDay: 16,
      desc: 'Semana 4 (Noite 16): Exibe a estrutura interna — ausência de ossos, 3 corações, parasitas e garras.'
    },
    {
      id: 'fingerprint',
      name: '🧬 Scanner Biométrico',
      cost: 220,
      autoDay: 16,
      desc: 'Semana 4 (Noite 16): Compara a digital no vidro com o arquivo oficial.'
    },
    {
      id: 'eye_track',
      name: '👁️ Rastreamento Ocular',
      cost: 135,
      autoDay: 16,
      desc: 'Semana 4 (Noite 16): Ponto luminoso testa se os olhos acompanham suavemente (Woodcrawlers/Alternates travam ou divergem!).'
    },
    {
      id: 'phone',
      name: '☎️ Linha Interna de Verificação',
      cost: 135,
      autoDay: 21,
      desc: 'Semana 5 (Noite 21): Liga para o familiar registrado — descobre se o original já está dentro do abrigo!'
    },
    {
      id: 'salt',
      name: '🧂 Dispensador Sal & Prata [K]',
      cost: 130,
      autoDay: 21,
      desc: 'Semana 5 (Noite 21): Borrifa névoa de sal grosso/prata na fresta — queima Demônios, Profundos, Oblex e Aswang!'
    },
    {
      id: 'height_ruler',
      name: '📐 Régua Antropométrica',
      cost: 155,
      autoDay: 21,
      desc: 'Semana 5 (Noite 21): Marcações na parede da escotilha para conferir a estatura exata do sujeito.'
    },
    {
      id: 'ultrasound',
      name: '🔊 Emissor Ultrassônico [S]',
      cost: 140,
      autoDay: 26,
      desc: 'Semana 6 (Noite 26): Frequência aguda que provoca espasmos em Parasitas, Insetoides e Vampiros.'
    },
    {
      id: 'water_tray',
      name: '💧 Teste de Água na Bandeja',
      cost: 125,
      autoDay: 26,
      desc: 'Semana 6 (Noite 26): Molhar os dedos revela escamas aquáticas (Profundos/Boto) ou pele dissolvendo (Oblex/Skin-Stealer).'
    },
    {
      id: 'luggage',
      name: '💼 Scanner de Pertences',
      cost: 95,
      autoDay: 26,
      desc: 'Semana 6 (Noite 26): Vasculha bolsas e pertences em busca de restos biológicos e artefatos anômalos.'
    },
    {
      id: 'blood_test',
      name: '🩸 Kit Sangue & Ferro Frio [T]',
      cost: 155,
      autoDay: 31,
      desc: 'Semana 7 (Noite 31): Testa Ferro Frio (Fadas), Fluido Branco (Sintéticos) e Fio Quente (sangue d’A Coisa foge do calor!).'
    },
    {
      id: 'lighter',
      name: '🔥 Isqueiro / Sombra Projetada',
      cost: 130,
      autoDay: 31,
      desc: 'Semana 7 (Noite 31): Projeta sombra na parede — Doppelgängers, Tethered e Fadas têm sombra atrasada ou em pose errada!'
    },
    {
      id: 'thermal_cam',
      name: '📷 Câmera Térmica Infravermelha',
      cost: 195,
      autoDay: 36,
      desc: 'Semana 8 (Noite 36): Mapa visual de calor corporal — mostra corpos gelados ou parasita incandescente no crânio!'
    },
    {
      id: 'thermometer',
      name: '🌡️ Termômetro Infravermelho',
      cost: 210,
      autoDay: 36,
      desc: 'Semana 8 (Noite 36): Mede temperatura exata (<34°C ou >38,5°C = Quarentena / Não-Humano!).'
    },
    {
      id: 'voice_spec',
      name: '🎙️ Espectrograma de Voz [O]',
      cost: 165,
      autoDay: 41,
      desc: 'Semana 9 (Noite 41): Detecta gravações roubadas e ecos metálicos (SCP-939, Wendigo, Skinwalker).'
    },
    {
      id: 'music_box',
      name: '🎵 Caixa de Música Antiga',
      cost: 145,
      autoDay: 41,
      desc: 'Semana 9 (Noite 41): Testa memória cultural — entidades antigas e Falsa Hidra entram em transe ou distorcem a melodia!'
    },
    {
      id: 'rorschach',
      name: '🖼️ Cartão de Rorschach [R]',
      cost: 170,
      autoDay: 46,
      desc: 'Semana 10 (Noite 46): Avalia empatia visual — Pessoas-Vagem, Replicantes e Changelings respondem com frieza clínica.'
    },
    {
      id: 'time_test',
      name: '🕰️ Teste de Percepção Temporal',
      cost: 150,
      autoDay: 46,
      desc: 'Semana 10 (Noite 46): Entidades presas fora do tempo (Fadas, Monstros de From, SCPs) erram o ano ou não entendem "ontem".'
    },
    {
      id: 'geiger',
      name: '☢️ Contador Geiger (Radiação)',
      cost: 185,
      autoDay: 51,
      desc: 'Semana 11 (Noite 51): Detecta radiação anômala em entidades alienígenas, SCP-001 e visitantes da Zona Morta.'
    },
    {
      id: 'emf',
      name: '🧲 Detector Eletromagnético (EMF)',
      cost: 185,
      autoDay: 51,
      desc: 'Semana 11 (Noite 51): Detecta campos magnéticos artificiais em Sintéticos, Ennard e espectros.'
    },
    {
      id: 'living_plant',
      name: '🪴 Planta Sensível (Mesa)',
      cost: 140,
      autoDay: null,
      desc: 'Sensor vivo na escotilha: murcha instantaneamente diante de entidades de morte, parasitas, esporos ou podridão!'
    },
    {
      id: 'spirit_candle',
      name: '🕯️ Vela de Contenção',
      cost: 150,
      autoDay: null,
      desc: 'Fica acesa na fresta: a chama fica AZUL GELADA diante de seres sobrenaturais/folclóricos!'
    },
    {
      id: 'fly_jar',
      name: '🦟 Caixa de Moscas Necrófagas',
      cost: 160,
      autoDay: null,
      desc: 'Sensor vivo: moscas enxameiam furiosamente contra o vidro diante de cadáveres reanimados (Vampiros, Ghouls, Aswang, Skin-Stealers)!'
    },
    {
      id: 'guard_dog',
      name: '🐕 Cão de Guarda "Radar"',
      cost: 175,
      autoDay: null,
      desc: 'Fica de vigília na escotilha e rosna automaticamente quando fareja entidades metamorfas ou folclóricas.'
    },
    {
      id: 'muzak',
      name: '📻 Ruído Branco Estabilizador',
      cost: 240,
      autoDay: null,
      desc: 'Frequência calmante no corredor externo que reduz em 45% a agitação dos sujeitos esperando na névoa.'
    },
    {
      id: 'spy_radar',
      name: '📡 Sensor de Anomalia Vocal',
      cost: 310,
      autoDay: null,
      desc: 'Pisca alerta no botão 🧠 EMPATIA quando detecta micro-distorções não-humanas na fala do sujeito.'
    },
    {
      id: 'radioactive_coffee',
      name: '☕ Estimulante de Turno',
      cost: 130,
      autoDay: null,
      desc: 'Reduz em 30% a velocidade do relógio noturno, dando mais tempo para examinar cada rosto e documento.'
    },
    {
      id: 'turbo_stamp',
      name: '⚡ Carimbador Rápido',
      cost: 190,
      autoDay: null,
      desc: 'Mantém a bandeja sempre aberta e habilita atalhos [1] HUMANO / [2] ANOMALIA.'
    },
    {
      id: 'polygraph',
      name: '🎙️ Analisador de Estresse Vocal',
      cost: 250,
      autoDay: null,
      desc: 'Ao CONFRONTAR, mede micro-tremores e revela se o sujeito está mentindo ou simulando emoções.'
    },
    {
      id: 'armored_glass',
      name: '🛡️ Vidro Reforçado Grau-4',
      cost: 280,
      autoDay: null,
      desc: 'Impede que entidades quebrem o vidro da escotilha e reduz drasticamente o dano em ataques.'
    }
  ];

  // --- MERCADOR ANÔMALO DA NÉVOA (VENDE ARTEFATOS OCULTOS QUE AJUDAM A DETECTAR MONSTROS!) ---
  const ANOMALOUS_ITEMS = [
    {
      id: 'living_eye',
      icon: '👁️',
      name: 'Olho de Vidro Vivo',
      cost: 65,
      desc: 'Sussurra alerta automático quando o sujeito esconde anomalias no rosto, mãos ou sob a Lanterna [F].'
    },
    {
      id: 'silver_bell',
      icon: '🔔',
      name: 'Sino de Prata Rachado',
      cost: 75,
      desc: 'Toca um tinido metálico ao chamar criaturas folclóricas (Vampiro, Boto, Kitsune, Fada, Lobisomem, Demônio).'
    },
    {
      id: 'obsidian_shard',
      icon: '🪞',
      name: 'Fragmento de Espelho Negro',
      cost: 85,
      desc: 'Escurece na mesa quando o sujeito não tem reflexo, não pisca no Flash ou tem sombra atrasada.'
    },
    {
      id: 'boiling_vial',
      icon: '🧪',
      name: 'Frasco de Sangue Fervente',
      cost: 90,
      desc: 'Ferve violentamente na presença de Parasitas, A Coisa, Sintéticos ou anatomia anômala no Raio-X.'
    },
    {
      id: 'ward_charm',
      icon: '📿',
      name: 'Amuleto Contra Feitiços',
      cost: 60,
      desc: 'Imuniza sua mente contra ⛧ Pergaminhos de Magia Obscura (zero dreno de sanidade!) e reduz medo de bilhetes.'
    },
    {
      id: 'whisper_radio',
      icon: '📻',
      name: 'Rádio da Zona Morta',
      cost: 95,
      desc: 'Intercepta sussurros revelando infiltradores mentais/temporais (Doppelgänger, Pessoa-Vagem, Eco de Sinal, Anacronismo).'
    }
  ];

  const VENDOR_GREETINGS = [
    'Psst, operador... não quero entrar no abrigo. Vim vender coisas que encontrei na névoa — artefatos que enxergam o que seus aparelhos não veem.',
    'Boa noite, vigia do Posto 04. Trouxe relíquias anômalas direto da Zona Morta. Escolha o que puder pagar... antes que eles sintam o cheiro.',
    'Guarde o carimbo, amigo. Hoje sou só um mercador passando pela neblina. Quer algo que entregue monstros só de olhar para eles?'
  ];

  const CONSUMABLES_CATALOG = [
    { id: 'ammo', name: '🔫 Munição de Prata (+3 Balas)', cost: 45, desc: 'Recarrega a Pistola de Contenção no cofre.' },
    { id: 'ink', name: '🖋️ Tinta de Selagem (+12 Usos)', cost: 40, desc: 'Recarrega os carimbos de triagem (Fase 22+).' },
    { id: 'medkit', name: '🩹 Kit Traumático (+40 Saúde)', cost: 55, desc: 'Trata lacerações, contaminação e ferimentos de ruptura.' },
    { id: 'sedative', name: '💊 Estabilizador Neural (+40 Sanidade)', cost: 45, desc: 'Silencia as vozes na cabeça e limpa alucinações do turno.' }
  ];

  // --- EVENTOS ANÔMALOS DA NOITE ---
  const DAILY_EVENTS = {
    normal: {
      id: 'normal',
      badge: '',
      title: 'NÍVEL DE NÉVOA ESTÁVEL',
      desc: 'Atividade anômala dentro dos parâmetros esperados. Mantenha a vigilância.'
    },
    blackout: {
      id: 'blackout',
      badge: '🌑 FALHA DE ENERGIA',
      title: '🌑 APAGÃO NO SETOR 04!',
      desc: 'O gerador principal falhou! Use o cursor como lanterna ou ligue a Luz UV para ler os documentos.'
    },
    guard_strike: {
      id: 'guard_strike',
      badge: '🔇 RÁDIO CORTADO',
      title: '🔇 COMUNICAÇÃO INTERROMPIDA!',
      desc: 'O Esquadrão de Contenção está isolado em outro setor! O botão 🚨 está inoperante — use a PISTOLA [G] se houver ruptura!'
    },
    audit_day: {
      id: 'audit_day',
      badge: '👁️ ALERTA VERMELHO',
      title: '👁️ INSPEÇÃO DO COMANDO CENTRAL!',
      desc: 'Protocolo rigoroso: cada triagem correta paga +R$ 15, mas qualquer falha custa O DOBRO!'
    },
    overtime_rush: {
      id: 'overtime_rush',
      badge: '🌫️ ONDA DE NÉVOA',
      title: '🌫️ ONDA DE REFUGIADOS!',
      desc: '+3 sujeitos surgiram na névoa hoje. O Comando paga +R$ 5 de bônus extra por triagem correta.'
    }
  };

  function rollDailyEvent(dayNumber) {
    if (dayNumber <= 1) return DAILY_EVENTS.normal;
    if (dayNumber === 3) return DAILY_EVENTS.guard_strike;
    const roll = Math.random();
    if (roll < 0.34) return DAILY_EVENTS.normal;
    if (roll < 0.52) return DAILY_EVENTS.blackout;
    if (roll < 0.7) return DAILY_EVENTS.guard_strike;
    if (roll < 0.85) return DAILY_EVENTS.audit_day;
    return DAILY_EVENTS.overtime_rush;
  }

  function rollSecondEvent(dayNumber, primaryId) {
    if (dayNumber < 76) return null;
    const pool = [DAILY_EVENTS.blackout, DAILY_EVENTS.guard_strike, DAILY_EVENTS.audit_day, DAILY_EVENTS.overtime_rush]
      .filter(e => e.id !== primaryId);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // --- RELÍQUIAS / OBJETOS COLECIONÁVEIS NA MESA (TAMANHOS VARIADOS + GAVETA) ---
  const DESK_TRINKETS = [
    { id: 'duck', icon: '📼', name: 'Fita VHS Sem Rótulo', size: 'lg', style: 'vhs', quip: 'Quando você chega perto, dá pra ouvir respiração saindo da fita.' },
    { id: 'trophy', icon: '🎖️', name: 'Insígnia Setor 04', size: 'sm', style: 'metal', quip: 'Concedida por uma noite inteira sem deixar nenhuma anomalia passar.' },
    { id: 'cactus', icon: '🕯️', name: 'Vela de Sebo', size: 'md', style: 'candle', quip: 'A chama nunca treme, mesmo quando a névoa entra pela fresta.' },
    { id: 'rebel_pin', icon: '👁️', name: 'Selo dos Despertos', size: 'sm', style: 'occult', quip: 'Símbolo da facção que acredita que os Simulacros são o próximo estágio.' },
    { id: 'bullet', icon: '🔫', name: 'Cápsula de Prata', size: 'sm', style: 'metal', quip: 'Lembrança da primeira entidade neutralizada diante do vidro.' },
    { id: 'candle', icon: '🧿', name: 'Olho de Vidro', size: 'sm', style: 'occult', quip: 'Você juraria que ele olhou para a escotilha quando você virou o rosto.' },
    { id: 'skull', icon: '🦴', name: 'Fragmento Ósseo', size: 'md', style: 'bone', quip: 'Confiscado nos pertences de um sujeito. Tem juntas demais.' },
    { id: 'pickle', icon: '🧪', name: 'Frasco de Icor Selado', size: 'md', style: 'ichor', quip: 'Líquido negro que se move lentamente na direção da sua mão.' },
    { id: 'radio', icon: '📻', name: 'Rádio de Ondas Curtas', size: 'lg', style: 'radio', quip: '*estática* "...não olhe para o espelho do banheiro... não é você..."' },
    { id: 'medal', icon: '🗝️', name: 'Chave do Posto 03', size: 'sm', style: 'metal', quip: 'Encontrada no bolso do operador anterior. Ele nunca saiu do prédio.' }
  ];

  // --- OCORRÊNCIAS INTERCEPTADAS / ANALOG HORROR LOGS ---
  const STUPID_POLITICS_NEWS = [
    'CÂMERA EXTERNA 02 REGISTROU QUATRO PESSOAS COM O MESMO ROSTO CAMINHANDO EM CÍRCULOS NA NÉVOA.',
    'TRANSMISSÃO EAS: SE VOCÊ OUVIR SUA PRÓPRIA VOZ PEDINDO AJUDA DO LADO DE FORA, NÃO RESPONDA.',
    'POSTO 03 DEIXOU DE REPORTAR ÀS 02:14. ÚLTIMA MENSAGEM: "ELES APRENDERAM A SORRIR".',
    'RELATÓRIO MÉDICO: AUTÓPSIA DO SUJEITO #409 REVELOU TRÊS CORAÇÕES E NENHUM OSSO NO TÓRAX.',
    'AVISO DO COMANDO: NÃO OLHE DIRETAMENTE PARA AS PUPILAS DOS SUJEITOS POR MAIS DE DEZ SEGUNDOS.',
    'VIZINHOS DO BLOCO B RELATAM QUE TODOS OS RELÓGIOS PARARAM ÀS 03:33 DURANTE A NÉVOA.',
    'GRAVAÇÃO RECUPERADA: UM SIMULACRO IMITOU A VOZ DO COMANDANTE POR 40 MINUTOS NO RÁDIO.',
    'LEMBRETE DE CONTENÇÃO: HUMANOS TÊM TEMPERATURA ENTRE 36°C E 37,5°C. NADA VIVO FICA A 18°C.',
    'MORADORES DO SETOR NORTE AFIRMAM QUE O CÉU ESTEVE COMPLETAMENTE SEM ESTRELAS POR 11 NOITES.',
    'ALERTA BIOLÓGICO: LÍQUIDO NEGRO ENCONTRADO NOS DUTOS DE AR DO SUBSOLO — REFORCE OS FILTROS.',
    'OPERADOR DO POSTO 01 FOI AFASTADO APÓS JURAR QUE SEU REFLEXO NO VIDRO PISCOU SOZINHO.',
    'ARQUIVO CONFIDENCIAL: AS ENTIDADES COPIAM DOCUMENTOS, MAS FREQUENTEMENTE ERRAM UMA LETRA OU A ALTURA.'
  ];

  function generateNewspaper(prevStats, dayConfig) {
    let headline = 'ATIVIDADE ANÔMALA DETECTADA NO PERÍMETRO — PROTOCOLO DE TRIAGEM EM VIGOR';
    let subhead = 'A névoa avançou sobre os setores externos. Apenas humanos verificados podem cruzar a escotilha do Posto 04.';

    if (prevStats.shelterDeathsYesterday > 0) {
      headline = `MASSACRE NO ABRIGO 04: ${prevStats.shelterDeathsYesterday} SOBREVIVENTE(S) MORTO(S) APÓS BRECHA NA TRIAGEM!`;
      subhead = 'Uma anomalia liberada pelo Posto 04 atacou o dormitório durante a madrugada. O operador foi formalmente responsabilizado pelo Comando.';
    } else if (prevStats.killsYesterday > 0) {
      headline = `RUPTURA CONTIDA NO POSTO 04: ${prevStats.killsYesterday} ENTIDADE(S) NEUTRALIZADA(S)`;
      subhead = 'Equipe de limpeza recolheu restos biológicos diante do vidro. O cheiro metálico ainda permanece no corredor.';
    } else if (prevStats.rebelsHelpedYesterday > 0) {
      headline = 'AVISO INTERNO: SUSPEITA DE SIMPATIZANTE DOS "DESPERTOS" NO SETOR 04';
      subhead = 'Sinais anômalos foram detectados dentro do abrigo após a última noite. O Comando monitora o seu posto.';
    } else if (prevStats.bribesYesterday > 0) {
      headline = 'IRREGULARIDADE EM TRIAGEM: OBJETOS NÃO DECLARADOS ENCONTRADOS NO POSTO';
      subhead = 'O Comando lembra que aceitar ofertas de sujeitos na escotilha compromete toda a contenção.';
    } else if (prevStats.citationsYesterday === 0 && prevStats.processedYesterday >= 4) {
      headline = 'ZERO BRECHAS DE CONTENÇÃO NO POSTO 04 — ABRIGO SEGURO ATÉ O AMANHECER';
      subhead = 'Todos os sobreviventes acordaram intactos. Porém, o número de silhuetas na névoa dobrou esta noite.';
    } else if (prevStats.citationsYesterday >= 3) {
      headline = 'ALERTA CRÍTICO: MÚLTIPLAS FALHAS DE TRIAGEM NO POSTO 04';
      subhead = 'Gritos foram ouvidos no corredor de acesso durante a madrugada. Revise os protocolos antes de abrir a escotilha.';
    }

    const stupidNews = STUPID_POLITICS_NEWS[Math.floor(Math.random() * STUPID_POLITICS_NEWS.length)];
    const eventForecast = dayConfig.event && dayConfig.event.id !== 'normal'
      ? `ALERTA DESTA NOITE: ${dayConfig.event.title} ${dayConfig.event.desc}`
      : 'CONDIÇÃO EXTERNA: Névoa densa, visibilidade < 4 metros e estática constante no rádio.';

    return {
      dateStr: formatDate(dayConfig.date),
      edition: `TRANSMISSÃO EAS Nº ${400 + dayConfig.day}`,
      headline,
      subhead,
      stupidNews,
      eventForecast
    };
  }

  // --- PERTENCES NORMAIS VS ARTEFATOS ANÔMALOS ---
  const NORMAL_LUGGAGE_ITEMS = [
    { icon: '🔦', name: 'Lanterna Sem Pilha', desc: 'Carcaça arranhada, apenas equipamento comum de sobrevivente.' },
    { icon: '🥫', name: 'Lata de Sopa Fria', desc: 'Rótulo rasgado de 1983. Comida de emergência.' },
    { icon: '🧣', name: 'Cachecol Úmido', desc: 'Cheira a chuva fria e fumaça de gerador.' },
    { icon: '📷', name: 'Foto de Família', desc: 'Um retrato amassado de pessoas reais sorrindo.' },
    { icon: '💊', name: 'Analgésico Comum', desc: 'Cartela quase vazia para dor de cabeça.' },
    { icon: '🔑', name: 'Molho de Chaves', desc: 'Chaves de uma casa que provavelmente ficou na Zona Morta.' },
    { icon: '📻', name: 'Rádio Portátil', desc: 'Sintonizado na frequência oficial de emergência.' },
    { icon: '🧤', name: 'Luvas de Lã', desc: 'Manchadas de barro do perímetro externo.' },
    { icon: '📓', name: 'Diário Pessoal', desc: 'Anotações apressadas de datas e suprimentos.' },
    { icon: '🧭', name: 'Bússola Antiga', desc: 'O ponteiro treme um pouco, mas aponta para o norte.' }
  ];

  const CONTRABAND_LUGGAGE_ITEMS = [
    { icon: '🦷', name: 'Saco de Dentes Humanos', desc: 'ANOMALIA! Dezenas de dentes recém-arrancados, ainda úmidos.', danger: true },
    { icon: '🧪', name: 'Frasco de Icor Negro', desc: 'ANOMALIA! Líquido biológico que reage à voz humana.', danger: true },
    { icon: '🎭', name: 'Pele Facial Descartada', desc: 'ANOMALIA! Uma máscara orgânica perfeitamente moldada.', danger: true },
    { icon: '📼', name: 'Fita VHS Que Sangra', desc: 'ANOMALIA! Etiqueta escrita "NÃO ASSISTA — POSTO 03".', danger: false },
    { icon: '👁️', name: 'Amuleto Ocular Pulsante', desc: 'ANOMALIA! A pupila dentro do vidro acompanha o seu dedo.', danger: true },
    { icon: '🦴', name: 'Mão com Sete Dedos', desc: 'ANOMALIA! Resto biológico preservado em sal grosso.', danger: true },
    { icon: '📜', name: 'Símbolos dos Despertos', desc: 'ANOMALIA! Panfletos de culto para abrir os portões do abrigo.', danger: false }
  ];

  // --- BILHETES ENCONTRADOS NOS DOCUMENTOS ---
  const NOTE_OPENERS = [
    'BILHETE ESCRITO ÀS PRESSAS:',
    'RECADO DO OPERADOR ANTERIOR (POSTO 04):',
    'FRAGMENTO DE RELATÓRIO RASGADO:',
    'AVISO PASSADO POR BAIXO DO VIDRO:',
    'ANOTAÇÃO EM PAPEL MANCHADO DE ICOR:',
    'MEMORANDO DE CONTENÇÃO CONFIDENCIAL:'
  ];

  const NOTE_BODIES = [
    'Olhe bem para os olhos deles. Os Simulacros quase sempre erram as pupilas ou o tamanho do sorriso.',
    'Não confie se alguém oferecer créditos extras "por fora". O Comando infiltra fiscais testando a integridade do posto.',
    'Se a foto do passe estiver normal mas o rosto diante de você parecer errado... NÃO É HUMANO.',
    'Eles copiam documentos reais, mas às vezes trocam uma única letra no sobrenome.',
    'Quando o telefone tocar e o familiar disser que a pessoa já está em casa... acione contenção imediatamente.',
    'O operador anterior deixou entrar uma mulher que não piscou por quatro minutos. Nunca encontramos o corpo dele.',
    'Se a temperatura corporal der abaixo de 30°C, o que está parado na escotilha já morreu há dias.',
    'Não deixe o medo te paralizar: alguns humanos estão apavorados e suando, mas ainda são humanos.'
  ];

  const NOTE_UV_SECRETS = [
    'TINTA UV: "ELES ESTÃO APRENDENDO A IMITAR O CHORO HUMANO. NÃO TENHA PIEDADE."',
    'TINTA UV: "Os fiscais disfarçados do Comando têm documentos 100% humanos — eles só testam se você aceita suborno."',
    'TINTA UV: "No Raio-X, ausência de ossos ou corações extras = EXPURGO IMEDIATO."',
    'TINTA UV: "Se a luz apagar, mantenha a pistola destravada."',
    'TINTA UV: "O Posto 03 não caiu por falta de armas. Caiu porque o operador acreditou na voz da própria mãe."'
  ];

  const NOTE_FUNNY_BODIES = [
    'Pelo amor de Deus, se o meu cunhado Geraldo aparecer nessa fila, carimba ANOMALIA mesmo se ele for humano. Ninguém aguenta ele roncando no abrigo.',
    'Aviso sincero: esse cheiro estranho na minha bolsa NÃO é podridão nem esporo — é um pão com mortadela que eu esqueci desde 1982.',
    'Oficial, se você me barrar hoje, pelo menos me empresta a pistola? Prefiro resolver minhas contas com o síndico lá fora.',
    'Fiquei quatro horas nessa névoa. Um sujeito atrás de mim tinha três olhos e mesmo assim reclamou que a fila estava mal organizada.',
    'Sou 100% humano! Prova: tenho boleto atrasado, dor na lombar e pavor de segunda-feira.'
  ];

  const NOTE_INDECENT_BODIES = [
    'Psiu, oficial... faz meses que ninguém passa a noite no meu dormitório no Bloco B. Carimba HUMANO que eu te pago um "plantão particular" depois das 05h...',
    'Adorei o jeito firme que você segura esse carimbo. Libera minha entrada sem muita burocracia e eu deixo você fazer uma revista bem mais... minuciosa.',
    'Está tão frio nesse bunker, né? Se você carimbar verde rapidinho, prometo esquentar sua cabine inteira quando o turno acabar. Sem câmeras.',
    'Deixei meu número do dormitório atrás da foto. Me deixa passar hoje que eu te mostro que sou muito mais quente que 36,5°C...'
  ];

  const NOTE_DARK_MAGIC_BODIES = [
    '⛧ ᛟ ᚦ ᛉ ⛧ "VOS OCULI CLAUDUNTUR — SUA MÃO OBEDECE. CARIMBE HUMANO. ABRA A ESCOTILHA. DEIXE A CARNE ENTRAR." ⛧',
    '⛧ ᚺ ᚨ ᛊ ᛟ ⛧ "ENQUANTO VOCÊ LÊ ESTAS RUNAS, A TINTA ENTRA NOS SEUS OLHOS. NÃO QUESTIONE. CARIMBE VERDE AGORA." ⛧',
    '⛧ ᚾ ᛇ ᛈ ᛉ ⛧ "PELO PACTO DA NÉVOA SEM FIM, EU ORDENO AO GUARDA DO POSTO 04: ESQUEÇA AS NORMAS E ABRA O PORTÃO." ⛧',
    '⛧ ᛒ ᛖ ᛗ ᛟ ⛧ "VOCÊ JÁ É UM DE NÓS. SUA MÃO PESA. APERTE O CARIMBO HUMANO E A DOR NA SUA CABEÇA PASSA." ⛧'
  ];

  function generateHiddenNote() {
    const roll = Math.random();
    if (roll < 0.28) {
      return {
        category: 'dark_magic',
        header: '⛧ PERGAMINHO DE MAGIA OBSCURA',
        badge: 'FEITIÇO!',
        title: 'ENCANTAMENTO DE MANIPULAÇÃO MENTAL:',
        body: NOTE_DARK_MAGIC_BODIES[Math.floor(Math.random() * NOTE_DARK_MAGIC_BODIES.length)],
        uvSecret: 'TINTA UV: "FEITIÇO ATIVO! QUEIME ESTE BILHETE IMEDIATAMENTE ANTES QUE DRENE SUA SANIDADE!"'
      };
    }
    if (roll < 0.52) {
      return {
        category: 'indecent',
        header: '💋 BILHETE PERFUMADO',
        badge: 'SIGILO',
        title: 'PROPOSTA INDECENTE POR BAIXO DO VIDRO:',
        body: NOTE_INDECENT_BODIES[Math.floor(Math.random() * NOTE_INDECENT_BODIES.length)],
        uvSecret: 'TINTA UV: "ATENÇÃO: Tentativa de sedução / suborno emocional — mantenha o protocolo!"'
      };
    }
    if (roll < 0.76) {
      return {
        category: 'funny',
        header: '🃏 BILHETE AMASSADO',
        badge: 'RECADO',
        title: 'ANOTAÇÃO BIZARRA / HUMOR NEGRO:',
        body: NOTE_FUNNY_BODIES[Math.floor(Math.random() * NOTE_FUNNY_BODIES.length)],
        uvSecret: NOTE_UV_SECRETS[Math.floor(Math.random() * NOTE_UV_SECRETS.length)]
      };
    }
    const opener = NOTE_OPENERS[Math.floor(Math.random() * NOTE_OPENERS.length)];
    const body = NOTE_BODIES[Math.floor(Math.random() * NOTE_BODIES.length)];
    const uvSecret = NOTE_UV_SECRETS[Math.floor(Math.random() * NOTE_UV_SECRETS.length)];
    return {
      category: 'strange',
      header: '🗒️ BILHETE ESCONDIDO',
      badge: '???',
      title: opener,
      body,
      uvSecret
    };
  }

  // --- DIÁLOGOS DE ENTRADA, SUBORNO, AMEAÇA E DISTRAÇÕES ---
  const GREETINGS = [
    'Por favor, oficial... está escuro demais lá fora. Só confira meus papéis e me deixe entrar.',
    'Eu corri três quilômetros na névoa. Tinha alguma coisa atrás de mim imitando a voz do meu irmão.',
    'Boa noite. Aqui está meu passe. Prometo que sou eu mesmo... pode verificar tudo.',
    'Minhas mãos não param de tremer, desculpe. O abrigo ainda tem espaço, certo?',
    'Por favor, não demore... a luz do corredor lá fora acabou de apagar.',
    'Trouxe todos os documentos em ordem. Só quero passar a noite longe daquela neblina.',
    'Oi... você está me olhando estranho. Tem alguma coisa no meu rosto?',
    'Fiquei esperando na fila por horas. A pessoa atrás de mim não respirou nenhuma vez.'
  ];

  const DISTRACTION_LINES = [
    '*batida lenta no vidro* ...Ei. Você tem certeza de que está sozinho aí dentro?',
    'Por que você está olhando tanto para a minha foto? Eu não mudei tanto assim... mudei?',
    '*respiração pesada no interfone* ...Abre logo. Está ficando muito frio aqui fora.',
    'Você ouviu isso? Parece que alguém está arranhando a porta atrás de você.',
    'Meus olhos estão normais, não estão? Diga que estão normais.',
    'Por que a luz desse posto fica piscando desse jeito? Me dá arrepios.',
    '*silêncio desconfortável* ...Você parece muito com o operador que estava aqui ontem.',
    'Depressa... alguma coisa na fila acabou de se virar para olhar pra mim.'
  ];

  const BRIBE_LINES = [
    'Escuta... eu tenho créditos de emergência aqui. Só carimba HUMANO e me deixa passar, por favor!',
    'Olha, meu documento tem um errinho bobo, mas eu sou humano! Fica com esses créditos e libera a trava!',
    'Não me mande de volta pra névoa! Toma tudo que eu tenho, só abra a porta do abrigo!'
  ];

  const AUDITOR_TRAP_LINES = [
    'Oficial, estou exausto... aceita esses créditos extras para acelerar minha entrada sem tanta burocracia?',
    'Ninguém está vigiando o posto agora. Fica com esse envelope e carimba rápido pra mim.',
    'Sei que o turno noturno paga pouco. Aceita um "agrado" de um sobrevivente agradecido?'
  ];

  const EXTORTION_LINES = [
    'Não ouse apertar esse botão de contenção... eu sei exatamente quantos ossos cabem atrás desse vidro.',
    'Carimbe HUMANO agora. Ou eu vou mostrar o que há por baixo desse rosto.',
    'Você não pode me manter do lado de fora para sempre. Eu já estive dentro desse abrigo antes.',
    'Se você encostar no carimbo vermelho, esse vidro fino não vai segurar minha forma real.'
  ];

  const EXCUSES = {
    geiger_high: [
      'Radiação alta?! Eu passei perto da Usina Termo-03 fugindo da névoa! Não sou de fora!',
      'Seu contador Geiger deve estar quebrado! Eu não estou brilhando no escuro!'
    ],
    emf_high: [
      'Campo magnético?! Eu só carrego um rádio velho no bolso! Não sou máquina!',
      'Pare de apontar esse ímã para minha cabeça... está embaralhando minhas memórias.'
    ],
    eye_track_fail: [
      'Meus olhos não seguiram a luz? É difícil mover os dois ao mesmo tempo nesse corpo...',
      'Eu tenho estrabismo severo desde criança! Não é motivo pra me barrar!'
    ],
    music_box_trance: [
      'Desligue essa música... ela me lembra de antes da névoa existir... *som distorcido*',
      'Eu não conheço essa canção humana. Mas conheço o silêncio debaixo da terra.'
    ],
    water_reaction: [
      'Escamas?! É só pele seca brilhando na água fria! Tire minha mão daí!',
      'Minha pele não está dissolvendo! É só... maquiagem barata!'
    ],
    shadow_lag: [
      'Minha sombra se mexeu depois de mim?! É a lâmpada piscando, só isso!',
      'Não olhe para a minha sombra na parede. Ela não gosta de ser observada.'
    ],
    dental_anomaly: [
      'Dentes demais?! Eu só cuido muito bem da minha higiene bucal... e preciso mastigar bem.',
      'Feche esse espelho! Todos os humanos têm duas fileiras de dentes, não têm?'
    ],
    time_fail: [
      '1984? Não... eu tenho certeza de que ainda é 1954. O sol não nasce desde então.',
      'Ontem? Esse conceito linear de vocês é tão confuso...'
    ],
    thermal_anomaly: [
      'Sua câmera térmica está descalibrada! O calor na minha testa é só dor de cabeça!',
      'Sem calor no corpo? Está congelando lá fora na névoa, é perfeitamente normal!'
    ],
    breath_anomaly: [
      'Não embaçou?! É que eu estava prendendo a respiração de nervoso! Deixe-me tentar de novo!',
      'Esse resíduo escuro no vidro?! Só... tosse seca da névoa! Não é nada!'
    ],
    salt_reaction: [
      'AI! ISSO QUEIMA! Que tipo de ácido você jogou na minha cara?! ...Sal?! Eu tenho alergia severa a sal!',
      'Recuar? Eu só não gosto de spray no rosto! Pare com isso agora!'
    ],
    voice_anomaly: [
      'Eco metálico?! É o seu interfone velho de 1984 dando interferência!',
      'Essa voz é minha... eu peguei ela emprestada — digo, eu nasci com ela!'
    ],
    rorschach_fail: [
      'O que eu deveria ter dito? "Borboleta"? Anotado. Na próxima eu digo borboleta.',
      'É apenas tinta simétrica sobre papel. Por que humanos inventam sentimentos para manchas?'
    ],
    hands_anomaly: [
      'Minhas mãos? Eu... eu cavei um abrigo no barro ontem à noite! E sempre tive esses dedos!',
      'Não encoste nos meus pulsos! Essa pele só está solta porque perdi muito peso na névoa!'
    ],
    pulse_anomaly: [
      'Sem batimento?! O seu aparelho está quebrado! Eu sinto o meu coração batendo aqui dentro... acho.',
      'Dois corações?! É só ansiedade! Estou com o peito disparado de medo lá fora!'
    ],
    flash_no_blink: [
      'Eu... eu esqueci de piscar. Humanos piscam quando veem luz forte? Vou lembrar na próxima vez.',
      'Meus olhos estão ressecados da névoa! Não é crime não piscar!'
    ],
    ultrasound_reaction: [
      'DESLIGUE ESSE SOM AGORA! Ele está rasgando o que vive atrás dos meus olhos!',
      'Que apito infernal! Isso não é justo, humanos não deveriam usar essas frequências!'
    ],
    forged_medical: [
      'O médico da minha ala assinou esse laudo no escuro! Como assim o selo UV é falso?!',
      'Eu só queria passar sem que me testassem... eu juro que sou humano!'
    ],
    mirror_anomaly: [
      'O seu espelho está embaçado pela névoa! Isso na sombra atrás de mim não é real!',
      'Espelhos nunca gostaram de mim... olhe para os meus documentos, não para o vidro!'
    ],
    blood_test_anomaly: [
      'TIRE ESSE FERRO DE PERTO DE MIM! ...Isso queima! Não me obrigue a perder a compostura!',
      'Meu sangue... por que ele se mexeu?! Deve ser algum produto químico na sua placa!',
      'Fluido branco?! Eu... eu achei que fosse humano. Meus exames diziam que eu era humano!'
    ],
    flashlight_anomaly: [
      'APAGUE ESSA LANTERNA! A luz queima... digo, machuca minha pele! É só uma alergia da névoa!',
      'Não olhe para o meu pescoço! Isso debaixo da gola... faz parte de mim agora. Deixe-me entrar!',
      'As costuras? ...Eu só precisei ajustar esse rosto porque o antigo rasgou.'
    ],
    uncanny_anomaly: [
      'Meu rosto? ...Ah. Às vezes a pele não encaixa direito quando faz frio. Mas eu sou humano. Juro.',
      'Meus olhos sempre foram assim! ...Não foram? Deixe-me entrar, por favor.'
    ],
    expired_rg: [
      'Meu passe venceu porque fiquei preso no subsolo por meses! Eu sou humano!',
      'Não havia nenhum posto aberto para renovar! Vai me deixar morrer na névoa por uma data?'
    ],
    name_mismatch: [
      'Esse... esse não é o meu nome? Acho que troquei a ficha no escuro!',
      'Espera, eu me lembro do meu nome... eu tenho certeza de que era esse!'
    ],
    name_typo: [
      'É só uma letra diferente! Minhas mãos estavam congelando quando escrevi!',
      'Um erro de grafia não faz de mim um monstro! Olha pra mim!'
    ],
    photo_mismatch: [
      'A névoa muda a aparência das pessoas... não é? Essa sou eu sim!',
      'Eu... eu peguei o passe do meu primo porque perdi o meu na fuga!'
    ],
    invalid_city: [
      'O setor estava seguro quando eu saí! Eu juro que não fui contaminado!',
      'Eu atravessei o perímetro correndo, não encostei em nada lá dentro!'
    ],
    missing_tax: [
      'Eu perdi minha autorização de laboratório na corrida! Não me mande de volta!',
      'Ninguém me disse que precisava de guia assinada a essa hora da noite!'
    ],
    tax_unpaid: [
      'A liberação médica ainda estava pendente quando o alarme tocou!',
      'O médico sumiu antes de assinar a liberação! Eu estou limpo!'
    ],
    tax_name_mismatch: [
      'Peguei a guia de outra pessoa na mesa do posto anterior por engano!',
      'Os nomes se misturaram na evacuação, juro que o exame é meu!'
    ],
    forged_seal: [
      'O selo borrou com a umidade da névoa! Não é falsificado!',
      'Comprei esse passe de um contrabandista para tentar entrar no abrigo!'
    ],
    underage: [
      'Eu tenho idade suficiente! Não me deixe lá fora sozinho no escuro!',
      'Menti na data porque ninguém deixa menores entrarem sem responsável!'
    ],
    wanted_person: [
      'Lista de Simulacros?! Não! Eles copiaram o MEU rosto! EU SOU O ORIGINAL!',
      'Isso é um engano! A coisa na lista é o que estava me perseguindo na névoa!'
    ],
    luggage_contraband: [
      'Eu não sei como isso foi parar na minha bolsa! Alguém colocou lá na fila!',
      'Não encoste nisso... achei no chão e achei que podia valer alguma coisa.'
    ],
    xray_contraband: [
      'O seu scanner está quebrado! Eu tenho ossos normais... um coração normal... olhe de novo!',
      'Isso dentro de mim... não dói mais. Ele disse que só quer um lugar quente.'
    ],
    weight_mismatch: [
      'A balança deve estar desregulada! Perdi muito peso fugindo pela zona externa!',
      'Estou usando roupas pesadas por causa do frio... nada de estranho aqui!'
    ],
    fingerprint_mismatch: [
      'Queimei as pontas dos dedos no gerador semana passada! Por isso não bate!',
      'O vidro do seu leitor está sujo de névoa! Teste de novo!'
    ],
    uv_forged: [
      'Essa mancha brilhando na Luz UV?! É só... graxa de motor! Não é icor!',
      'Apague essa luz roxa! Ela queima... quero dizer, incomoda meus olhos!'
    ],
    blood_mismatch: [
      'O escrivão anotou meu tipo sanguíneo errado! Meu sangue é vermelho e quente, juro!',
      'Eu nunca sei de cabeça meu tipo sanguíneo, deve ter sido erro de digitação!'
    ],
    wrong_form_date: [
      'Perdi completamente a noção dos dias lá fora na neblina! Achei que ainda fosse ontem!',
      'Preenchi essa ficha antes do apagão, por isso a data está errada!'
    ],
    missing_signature: [
      'Esqueci de assinar porque minha mão não parava de tremer!',
      'Me devolva a caneta, eu assino agora mesmo!'
    ],
    wrong_protocol: [
      'Essa era a única ficha que restou no posto abandonado!',
      'Vocês mudam esse código toda semana, ninguém lá fora fica sabendo!'
    ],
    vaccine_invalid: [
      'O soro acabou no meu setor! Eu não respirei os esporos, estou bem!',
      'Tomei a dose sim, só esqueceram de atualizar a carteira!'
    ],
    fake_job: [
      'O quê?! Eles disseram que eu já estou lá dentro?! ...Não acredite neles! O que está lá dentro é o impostor!',
      'A linha telefônica está com interferência da névoa! Você falou com a pessoa errada!'
    ],
    height_mismatch: [
      'Estou curvado de cansaço! A régua na parede está torta!',
      'Minhas botas têm sola grossa... ou talvez eu tenha esticado um pouco...'
    ],
    fever_quarantine: [
      'Minha temperatura está estranha?! É só hipotermia da névoa... meu coração ainda bate, eu acho!',
      'Estou queimando por dentro, mas não é infecção! Por favor, não me tranque lá fora!'
    ],
    logic_contradiction: [
      'Eu me confundi nos campos... minha cabeça está cheia de estática desde ontem.',
      'O código do setor mudou depois que a zona foi evacuada!'
    ],
    spy_infiltrator: [
      'Eu respondi corretamente... não respondi? Humanos gostam de respostas precisas.',
      'Essa pergunta não faz sentido. Deixe-me entrar no abrigo agora.'
    ],
    tax_evasion: [
      'A cota de suprimentos estava errada na folha, eu entreguei tudo que tinha!',
      'Não sobrou mais nada comigo, os cálculos do posto anterior estavam confusos!'
    ],
    record_mismatch: [
      'Meu histórico está limpo! Esse registro alterado deve ser de um Simulacro com meu nome!',
      'O terminal do setor norte estava corrompido quando imprimiu essa folha!'
    ],
    forged_signature: [
      'Minha letra mudou depois que machuquei o pulso! Mas sou eu mesmo!',
      'É difícil segurar a caneta com tantos... dedos frios.'
    ],
    impossible_date: [
      '31 de fevereiro?! ...Eu tinha certeza de que esse dia existia no calendário humano.',
      'Foi erro de impressão do terminal! Eu nasci num dia normal!'
    ],
    fake_bank: [
      'Era o único laboratório funcionando perto da névoa!',
      'O selo parecia oficial no escuro, eu juro!'
    ],
    war_country: [
      'Meu distrito foi selado por engano! Eu escapei antes da névoa chegar!',
      'Não há nada errado comigo, só preciso de abrigo por uma noite!'
    ],
    decree_violation: [
      'Eu não ouvi a transmissão de emergência! Não sabia dessa nova diretiva!',
      'Por favor, abra uma exceção só esta noite!'
    ]
  };

  const APPROVE_LINES = [
    'Obrigado... muito obrigado. Eu achei que não ia sobreviver lá fora.',
    'Finalmente... luz e calor. Que alívio.',
    'Obrigado, oficial. Boa sorte com o resto da fila.',
    '...Obrigado por me deixar entrar. O abrigo parece tão acolhedor.'
  ];

  const DENY_LINES = [
    'NÃO! Por favor, não me deixe voltar pra névoa! EU SOU HUMANO!',
    'Você cometeu um erro... você vai ouvir minha voz batendo na porta mais tarde.',
    'Por favor! Tem alguma coisa se aproximando atrás de mim!',
    '...Você olhou fundo demais nos meus olhos, oficial.'
  ];

  // --- DIRETIVAS SEMANAIS INFINITAS (FASE 5+) ---
  function getWeeklyDecrees(weekNumber) {
    const decrees = [];
    if (weekNumber < 5) return decrees;

    const pool = [
      (w) => {
        const city = VALID_CITIES[(w * 2) % VALID_CITIES.length];
        return {
          id: `quarantine_${w}`,
          type: 'banned_city',
          value: `${city.name} - ${city.uf}`,
          label: `BLOQUEIO (Fase ${w}): Setor <strong>${city.name} - ${city.uf}</strong> foi tomado pela névoa — NEGAR TODOS.`
        };
      },
      (w) => ({
        id: `no_hats_${w}`,
        type: 'no_hat',
        value: true,
        label: `DIRETIVA (Fase ${w}): <strong>PROIBIDO CHAPÉU / CAPUZ</strong> — sujeitos escondendo a testa devem ser classificados como ANOMALIA.`
      }),
      (w) => ({
        id: `no_shades_${w}`,
        type: 'no_shades',
        value: true,
        label: `DIRETIVA (Fase ${w}): <strong>PROIBIDO ÓCULOS ESCUROS</strong> — olhos ocultos impedem verificação humana (marcar ANOMALIA).`
      }),
      (w) => ({
        id: `max_weight_${w}`,
        type: 'max_weight',
        value: 88,
        label: `DIRETIVA (Fase ${w}): <strong>LIMITE DE MASSA</strong> — acima de <strong>88 kg</strong> indica biomassa anômala (NEGAR).`
      }),
      (w) => ({
        id: `even_protocol_${w}`,
        type: 'even_protocol',
        value: true,
        label: `DIRETIVA (Fase ${w}): Apenas códigos terminados em <strong>NÚMERO PAR</strong> são autênticos (ímpares = ANOMALIA).`
      }),
      (w) => ({
        id: `tax_all_${w}`,
        type: 'tax_all',
        value: true,
        label: `LOCKDOWN (Fase ${w}): <strong>TODOS os acessos</strong> exigem Autorização Biomédica (DAR) APROVADA.`
      })
    ];

    for (let w = 5; w <= weekNumber; w++) {
      const fn = pool[(w - 5) % pool.length];
      decrees.push(fn(w));
    }
    return decrees;
  }

  function getWeekProtocolPrefix(weekNumber) {
    const prefixes = ['SC', 'CT', 'OC', 'ZN', 'AX', 'ZT', 'MX', 'KP'];
    return prefixes[(weekNumber - 1) % prefixes.length];
  }

  function getWeekVaccine(weekNumber) {
    return VACCINES[(weekNumber - 1) % VACCINES.length];
  }

  function getDailyPassportCities(dayNumber) {
    const total = VALID_CITIES.length;
    const step = 5;
    const offset = (dayNumber * 3 + 7) % total;
    const ordered = [];
    for (let i = 0; i < total; i++) {
      ordered.push(VALID_CITIES[(offset + i * step) % total]);
    }
    const allowedCount = 6 + (dayNumber % 2);
    const blockedCount = 5 + ((dayNumber + 1) % 2);
    return {
      allowedCities: ordered.slice(0, allowedCount),
      blockedCities: ordered.slice(allowedCount, allowedCount + blockedCount)
    };
  }

  // --- CONFIGURAÇÃO POR NOITE E FASE ---
  function getDayConfig(dayNumber) {
    const week = Math.floor((dayNumber - 1) / 5) + 1;
    const dayInWeek = ((dayNumber - 1) % 5) + 1;
    const protocolPrefix = getWeekProtocolPrefix(week);
    const requiredVaccine = getWeekVaccine(week);
    const decrees = getWeeklyDecrees(week);
    const { allowedCities, blockedCities } = week >= 2
      ? getDailyPassportCities(dayNumber)
      : { allowedCities: VALID_CITIES, blockedCities: [] };

    const event = rollDailyEvent(dayNumber);
    const secondEvent = rollSecondEvent(dayNumber, event.id);
    const activeEvents = [event, secondEvent].filter(e => e && e.id !== 'normal');
    const extraQueue = activeEvents.some(e => e.id === 'overtime_rush') ? 3 : 0;
    const citizenCount = week === 1
      ? 5 + dayInWeek + extraQueue
      : Math.min(32, 7 + (week - 1) * 3 + Math.min(3, dayInWeek) + extraQueue);

    const totalDays = dayNumber - 1;
    const d = ((21 + totalDays) % 28) + 1;
    const mOffset = Math.floor((21 + totalDays) / 28);
    const m = ((9 + mOffset) % 12) + 1; // Outubro de 1984
    const y = 1984 + Math.floor((9 + mOffset) / 12);

    const rules = [
      '<strong>Passe + Ficha</strong> obrigatórios: Passe na validade, Nome 100% idêntico e <strong>Rosto sem anomalias físicas</strong> (olhos pretos, sorriso largo, 3º olho, icor).',
      'Use a <strong>🔦 LANTERNA [F]</strong> (tentáculos, esporos, brânquias, costuras, Boto) e <strong>🖐️ MÃOS [H]</strong> (dedos extras, terra de cova, garras, pulsos costurados).'
    ];
    const allowedIssues = ['uncanny_anomaly', 'flashlight_anomaly', 'hands_anomaly', 'expired_rg', 'name_mismatch', 'name_typo'];

    // --- PROGRESSÃO: NOITES 1-3 DIÁRIO; A PARTIR DA NOITE 4, NOVAS INSPEÇÕES POR SEMANA! ---
    if (dayNumber >= 2) {
      rules.push('<strong>[NOITE 2+]</strong> Compare <strong>Foto vs Rosto</strong> e use <strong>📸 FLASH [V]</strong> (Alternates/Vagens não piscam!). Acione <strong>🚨 CONTER</strong> em ameaças.');
      allowedIssues.push('photo_mismatch', 'flash_no_blink');
    }
    if (dayNumber >= 3) {
      rules.push('<strong>[NOITE 3+]</strong> <strong>Ala Restrita / Lab</strong> exigem <strong>DAR APROVADA</strong>. Use <strong>🩺 PULSO [P]</strong> (0 BPM / duplo) e <strong>🔫 PISTOLA [G]</strong>.');
      allowedIssues.push('missing_tax', 'tax_unpaid', 'tax_name_mismatch', 'pulse_anomaly');
    }

    // SEMANA 2 (NOITE 6+)
    if (week >= 2) {
      rules.push('<strong>[SEMANA 2+]</strong> Use <strong>🔦 LUZ UV [U]</strong> (Selo Verde + Laudos Falsos) + <strong>💨 BAFO [B]</strong> (vapor humano) + <strong>Maior de 18 anos</strong> + <strong>SETORES</strong> (Manual) + Tipo Sanguíneo + Data de Hoje.');
      allowedIssues.push('forged_seal', 'uv_forged', 'underage', 'breath_anomaly', 'invalid_city', 'blood_mismatch', 'wrong_form_date', 'forged_medical');
    }
    // SEMANA 3 (NOITE 11+)
    if (week >= 3) {
      rules.push('<strong>[SEMANA 3+]</strong> Use <strong>🪞 ESPELHO [E]</strong> (Vampiros/Kitsunes/Demônios), <strong>🦷 BOCA</strong> (Inspeção Dentária), <strong>⚖️ PESAR</strong> e consulte <strong>SIMULACROS</strong> no Protocolo!');
      allowedIssues.push('mirror_anomaly', 'dental_anomaly', 'weight_mismatch', 'wanted_person');
    }
    // SEMANA 4 (NOITE 16+)
    if (week >= 4) {
      rules.push(`<strong>[SEMANA 4+]</strong> Use <strong>☢️ RAIO-X</strong> (ossos/parasitas), <strong>🧬 DIGITAL</strong>, <strong>👁️ OLHOS</strong> (Rastreamento Ocular) e <strong>Carteira de Profilaxia</strong> (${requiredVaccine}).`);
      allowedIssues.push('xray_contraband', 'fingerprint_mismatch', 'eye_track_fail', 'vaccine_invalid');
    }
    // SEMANA 5 (NOITE 21+)
    if (week >= 5) {
      rules.push(`<strong>[SEMANA 5+]</strong> Use <strong>☎️ LIGAR</strong> (Linha Interna), <strong>🧂 SAL &amp; PRATA [K]</strong>, <strong>📐 ALTURA</strong> na parede + Contradições Lógicas (CEP/Estado Civil).`);
      allowedIssues.push('fake_job', 'salt_reaction', 'height_mismatch', 'logic_contradiction');
    }

    const baggageQuota = week >= 6 ? Math.min(18, 3 + (week - 6) * 2) : 0;
    const taxRate = week >= 6 ? (week % 2 === 0 ? 0.1 : 0.2) : 0;
    const taxRatePct = Math.round(taxRate * 100);
    // SEMANA 6 (NOITE 26+)
    if (week >= 6) {
      rules.push(`<strong>[SEMANA 6+]</strong> Use <strong>🔊 SOM [S]</strong>, <strong>💧 ÁGUA</strong> (escamas/pele dissolvendo), <strong>💼 PERTENCES &amp; 📦 ESTEIRA (${baggageQuota})</strong>, Assinatura, Prefixo <strong>"${protocolPrefix}-"</strong> e Cota DAR (${taxRatePct}%).`);
      allowedIssues.push('ultrasound_reaction', 'water_reaction', 'luggage_contraband', 'missing_signature', 'wrong_protocol', 'tax_evasion');
    }
    // SEMANA 7 (NOITE 31+)
    if (week >= 7) {
      rules.push('<strong>[SEMANA 7+]</strong> Use <strong>🩸 SANGUE &amp; FERRO [T]</strong> (Fadas/Sintéticos/A Coisa), <strong>🔥 SOMBRA</strong> (Isqueiro) e <strong>📑 REGISTRO DE TRIAGEM</strong> (NADA CONSTA).');
      allowedIssues.push('blood_test_anomaly', 'shadow_lag', 'record_mismatch');
    }
    // SEMANA 8 (NOITE 36+)
    if (week >= 8) {
      rules.push('<strong>[SEMANA 8+]</strong> Use <strong>📷 TÉRMICA</strong> (Mapa de Calor), <strong>🌡️ TEMP</strong> (&lt;34°C ou &gt;38,5°C) e atenção ao <strong>📻 RÁDIO AO VIVO</strong> às 12:00!');
      allowedIssues.push('thermal_anomaly', 'fever_quarantine');
    }
    // SEMANA 9 (NOITE 41+)
    if (week >= 9) {
      rules.push('<strong>[SEMANA 9+]</strong> Use <strong>🎙️ VOZ [O]</strong> (Espectrograma), <strong>🎵 MÚSICA</strong> (Caixa de Música) e desarme <strong>💣 RECIPIENTES PULSANTES</strong> na mesa!');
      allowedIssues.push('voice_anomaly', 'music_box_trance');
    }
    // SEMANA 10 (NOITE 46+)
    if (week >= 10) {
      rules.push('<strong>[SEMANA 10+]</strong> Use <strong>🖼️ RORSCHACH [R]</strong> (frieza emocional) e <strong>🕰️ TEMPO</strong> (Percepção Temporal — entidades erram o ano!).');
      allowedIssues.push('rorschach_fail', 'time_fail');
    }
    // SEMANA 11 (NOITE 51+)
    if (week >= 11) {
      rules.push('<strong>[SEMANA 11+]</strong> Use <strong>☢️ GEIGER</strong> (Radiação), <strong>🧲 EMF</strong> (Campos Magnéticos) e compare <strong>✍️ CALIGRAFIA</strong>!');
      allowedIssues.push('geiger_high', 'emf_high', 'forged_signature');
    }
    // SEMANA 12 (NOITE 56+)
    if (week >= 12) {
      const cq = CIVIC_QUESTIONS[(week - 1) % CIVIC_QUESTIONS.length];
      rules.push(`<strong>[SEMANA 12+]</strong> Use <strong>🧠 EMPATIA</strong> ("${cq.question}" → <strong>${cq.correctHint}</strong>) + <strong>⛓️ EXPURGO OBRIGATÓRIO</strong> em entidades hostis!`);
      allowedIssues.push('spy_infiltrator');
    }

    let amnesty = null;
    if (week >= 10 && dayNumber % 2 === 0) {
      amnesty = {
        id: 'amnesty_1983',
        label: '🃏 EXCEÇÃO DE EMERGÊNCIA: Passes vencidos em <strong>1983</strong> estão temporariamente ACEITOS (NÃO rejeite por isso!).'
      };
      rules.unshift(`<strong>[EXCEÇÃO ATIVA]</strong> ${amnesty.label}`);
    }

    const minQuota = week >= 2 ? Math.min(18, Math.max(5, Math.floor(citizenCount * 0.6))) : 0;
    if (minQuota > 0) {
      rules.push(`<strong>[COTA NOTURNA]</strong> Realize pelo menos <strong>${minQuota} triagens</strong> antes do fim do turno (ou penalidade de -R$ 30).`);
    }

    const rentCost = 20 + (week - 1) * 9;
    const foodCost = 15 + (week - 1) * 7;
    const heatCost = week >= 14 ? 18 + (week - 14) * 5 : 0;

    if (week >= 13) {
      rules.push('<strong>[FASE 13+]</strong> <strong>📅 DATAS IMPOSSÍVEIS &amp; 🏥 EMISSORES:</strong> Rejeite datas inexistentes (ex: 31/02) e DARs de emissores falsos.');
      allowedIssues.push('impossible_date', 'fake_bank');
    }
    if (week >= 14) {
      rules.push('<strong>[FASE 14+]</strong> <strong>🧾 RACIONAMENTO:</strong> No fim da noite, decida quais recursos pagar (cortar rações/filtros drena Saúde/Sanidade).');
    }
    if (week >= 15) {
      rules.push('<strong>[FASE 15+]</strong> <strong>🔧 INTERFERÊNCIA:</strong> Equipamentos podem travar com a estática — clique para recalibrar!');
    }
    if (week >= 16) {
      rules.push('<strong>[FASE 16+ ∞]</strong> <strong>🌀 PESADELO DE CONTENÇÃO:</strong> Dois eventos simultâneos + instabilidade acelerada na escotilha!');
    }
    if (week >= 17) {
      rules.push('<strong>[FASE 17+]</strong> <strong>🔒 FUNDO FALSO:</strong> Na Esteira, verifique o <em>Fundo Falso</em> — artefatos orgânicos podem estar escondidos!');
    }
    if (week >= 18) {
      rules.push('<strong>[FASE 18+]</strong> <strong>📞 VOZ IMITADA NO TELEFONE:</strong> Entidades imitam contatos no ramal — confira se o local/função realmente bate!');
    }
    if (week >= 19) {
      rules.push('<strong>[FASE 19+]</strong> <strong>🕵️‍♂️ AUDITORIA DE CONTENÇÃO:</strong> Inspetores humanos testam se você usou as ferramentas antes de liberar!');
    }
    if (week >= 20) {
      rules.push('<strong>[FASE 20+]</strong> <strong>⚡ RACIONAMENTO DO GERADOR:</strong> Equipamentos consomem energia — gire a <strong>⚡ MANIVELA</strong> para recarregar!');
    }

    const warCountries = week >= 21
      ? [FOREIGN_COUNTRIES[week % FOREIGN_COUNTRIES.length], FOREIGN_COUNTRIES[(week + 2) % FOREIGN_COUNTRIES.length]]
      : [];
    if (week >= 21) {
      rules.push(`<strong>[FASE 21+]</strong> <strong>🌍 ZONAS PERDIDAS:</strong> Sujeitos vindos de <strong>${warCountries.join('</strong> e <strong>')}</strong> estão sob quarentena total (ANOMALIA ou CONTER)!`);
      allowedIssues.push('war_country');
    }
    if (week >= 22) {
      rules.push('<strong>[FASE 22+ ∞]</strong> <strong>🖋️ TINTA LIMITADA &amp; PENALIDADE EXPONENCIAL:</strong> Carimbos gastam tinta e cada falha dobra a multa!');
    }

    if (decrees.length > 0) {
      decrees.forEach(dec => rules.push(`<strong>[DIRETIVA]</strong> ${dec.label}`));
      allowedIssues.push('decree_violation');
    }

    let intro = `Fase ${week} · Noite ${dayNumber} — ${citizenCount} silhuetas aguardam na névoa. Nem todas são humanas.`;
    if (dayNumber === 1) {
      intro = 'Semana 1 · Noite 1 — Bem-vindo ao Posto 04. Use Olho Nu, 🔦 LANTERNA [F] e 🖐️ MÃOS [H] para descobrir quem não é humano.';
    } else if (dayNumber === 2) {
      intro = 'NOITE 2 — INSTALAÇÃO: 📸 Flash Fotográfico [V] + 🚨 Esquadrão de Contenção! Entidades hostis já circulam na névoa.';
    } else if (dayNumber === 3) {
      intro = 'NOITE 3 — INSTALAÇÃO: 🩺 Estetoscópio / Pulso [P] + 🔫 Cofre da Pistola de Prata [G]! A partir de agora, novas inspeções entram a cada SEMANA.';
    } else if (dayNumber === 4 || dayNumber === 5) {
      intro = `Semana 1 · Noite ${dayNumber} — Consolide seu treinamento e junte créditos na Loja antes da Semana 2!`;
    } else if (dayInWeek === 1) {
      intro = `NOVA SEMANA (SEMANA ${week})! Novos equipamentos de contenção foram instalados no Posto 04 e ${citizenCount} silhuetas aguardam na névoa!`;
    }

    const note = week === 1
      ? 'Atenção: Observe anomalias sutis no rosto (olhos, sorriso, testa, pele) e erros de 1 letra nos nomes!'
      : `Fase ${week}: ${citizenCount} sujeitos na fila. Todos os protocolos das fases anteriores permanecem ativos!`;

    return {
      day: dayNumber,
      week,
      dayInWeek,
      date: { d, m, y },
      intro,
      rules,
      note,
      allowedIssues,
      citizenCount,
      protocolPrefix,
      requiredVaccine,
      civicQuestion: CIVIC_QUESTIONS[(week - 1) % CIVIC_QUESTIONS.length],
      taxRate,
      taxRatePct,
      amnesty,
      minQuota,
      baggageQuota,
      rentCost,
      foodCost,
      heatCost,
      allowedCities,
      blockedCities,
      warCountries,
      decrees,
      event,
      secondEvent,
      activeEvents,
      fraudRate: Math.min(0.84, 0.46 + (week - 1) * 0.07 + dayInWeek * 0.025),
      bribeRate: Math.min(0.45, 0.22 + week * 0.03),
      auditorTrapRate: dayNumber >= 2 ? Math.min(0.26, 0.08 + week * 0.025) : 0.06,
      extortionRate: dayNumber >= 2 ? Math.min(0.46, 0.20 + (week - 1) * 0.05) : 0
    };
  }

  function formatDate(dObj) {
    const dd = String(dObj.d).padStart(2, '0');
    const mm = String(dObj.m).padStart(2, '0');
    return `${dd}/${mm}/${dObj.y}`;
  }

  return {
    FIRST_NAMES,
    FIRST_NAMES_M,
    FIRST_NAMES_F,
    LAST_NAMES,
    VALID_CITIES,
    INVALID_CITIES,
    MARITAL_STATUSES,
    VALID_BANKS,
    FAKE_BANKS,
    IMPOSSIBLE_DATES,
    FOREIGN_COUNTRIES,
    FAMILY_ARCHETYPES,
    generateRandomFamily,
    generateFamilyCrisis,
    CIVIC_QUESTIONS,
    BLOOD_TYPES,
    VACCINES,
    EMPLOYERS,
    PHONE_STORIES_VALID,
    PHONE_STORIES_FAKE,
    PURPOSES,
    WANTED_LIST,
    SHOP_CATALOG,
    ANOMALOUS_ITEMS,
    VENDOR_GREETINGS,
    CONSUMABLES_CATALOG,
    DESK_TRINKETS,
    STUPID_POLITICS_NEWS,
    DAILY_EVENTS,
    NORMAL_LUGGAGE_ITEMS,
    CONTRABAND_LUGGAGE_ITEMS,
    GREETINGS,
    DISTRACTION_LINES,
    BRIBE_LINES,
    AUDITOR_TRAP_LINES,
    EXTORTION_LINES,
    EXCUSES,
    APPROVE_LINES,
    DENY_LINES,
    generateHiddenNote,
    generateNewspaper,
    getDayConfig,
    formatDate
  };
})();
