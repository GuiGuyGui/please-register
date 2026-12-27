// Dados burocráticos, humor negro pesado, duplo sentido, armadilhas, distrações e semanas infinitas
window.GameData = (() => {
  const FIRST_NAMES_M = [
    'Carlos', 'Marcos', 'Roberto', 'Antônio', 'Sérgio', 'Paulo',
    'Jorge', 'Renato', 'Eduardo', 'Geraldo', 'Fábio', 'Nelson',
    'Osvaldo', 'Mário', 'Cláudio', 'Valdir', 'Anselmo', 'Ezequiel',
    'Jacinto', 'Amando', 'Oscar', 'Tomás', 'Ademar', 'Alcebíades',
    'Altair', 'Arnaldo', 'Benedito', 'Bráulio', 'Cícero', 'Célio',
    'Damião', 'Dário', 'Edmilson', 'Eliseu', 'Ernesto', 'Evaldo',
    'Firmino', 'Flávio', 'Gerson', 'Gilmar', 'Heitor', 'Humberto',
    'Inácio', 'Ismael', 'Jair', 'Juvenal', 'Laércio', 'Lázaro',
    'Lindomar', 'Luciano', 'Maurício', 'Moacir', 'Nivaldo', 'Odair',
    'Olavo', 'Otávio', 'Raimundo', 'Sebastião', 'Severino', 'Ubirajara'
  ];

  const FIRST_NAMES_F = [
    'Helena', 'Sônia', 'Cláudia', 'Beatriz', 'Luciana', 'Fernanda',
    'Márcia', 'Patrícia', 'Valéria', 'Tereza', 'Simone', 'Regina',
    'Célia', 'Denise', 'Irene', 'Marlene', 'Odete', 'Zuleide',
    'Paula', 'Cuca', 'Soraia', 'Adelaide', 'Alzira', 'Amélia',
    'Aparecida', 'Arlete', 'Berenice', 'Carmem', 'Clarice', 'Cleide',
    'Creuza', 'Dalva', 'Dirce', 'Dolores', 'Edite', 'Eliane',
    'Elvira', 'Eunice', 'Fátima', 'Geni', 'Gilda', 'Glória',
    'Hilda', 'Iolanda', 'Iracema', 'Ivone', 'Jandira', 'Jurema',
    'Leila', 'Lourdes', 'Lúcia', 'Margarida', 'Neide', 'Neuza',
    'Nilza', 'Norma', 'Ofélia', 'Roseli', 'Solange', 'Vanda'
  ];

  const FIRST_NAMES = [...FIRST_NAMES_M, ...FIRST_NAMES_F];

  const LAST_NAMES = [
    'Almeida', 'Borges', 'Cardoso', 'Duarte', 'Esteves', 'Ferreira',
    'Gomes', 'Henriques', 'Lacerda', 'Mendes', 'Nogueira', 'Oliveira',
    'Pereira', 'Queiroz', 'Ribeiro', 'Siqueira', 'Teixeira', 'Vasconcelos',
    'Campos', 'Barbosa', 'Cavalcanti', 'Machado', 'Pinto', 'Santana',
    'Carvalho', 'Moraes', 'Peixoto', 'Vargas', 'Rego', 'Leite',
    'Aguiar', 'Alencar', 'Amaral', 'Andrade', 'Antunes', 'Araújo',
    'Azevedo', 'Barreto', 'Bastos', 'Batista', 'Bezerra', 'Bittencourt',
    'Brandão', 'Brito', 'Cabral', 'Camargo', 'Castro', 'Chaves',
    'Coelho', 'Correia', 'Costa', 'Coutinho', 'Cunha', 'Dantas',
    'Dias', 'Diniz', 'Farias', 'Figueiredo', 'Fonseca', 'Fontes',
    'Franco', 'Freitas', 'Furtado', 'Gadelha', 'Galvão', 'Garcia',
    'Gouveia', 'Guedes', 'Guimarães', 'Lemos', 'Lima', 'Lopes',
    'Macedo', 'Magalhães', 'Maia', 'Marques', 'Martins', 'Matos',
    'Medeiros', 'Meireles'
  ];

  // Cidades inventadas e bizarras do Passaporte (rotacionam diariamente entre LIBERADAS e BLOQUEADAS a partir da Semana 2!)
  const VALID_CITIES = [
    { name: 'Buraco do Imposto', uf: 'BI', cep: '101-BI' },
    { name: 'Vila do Carimbo Torto', uf: 'CT', cep: '204-CT' },
    { name: 'Porto da Fila Infinita', uf: 'PF', cep: '318-PF' },
    { name: 'Alto do Boleto Vencido', uf: 'BV', cep: '422-BV' },
    { name: 'Brejo da Propina', uf: 'BP', cep: '509-BP' },
    { name: 'Curral do Protocolo', uf: 'CP', cep: '615-CP' },
    { name: 'Serra do Café Frio', uf: 'CF', cep: '702-CF' },
    { name: 'Vala do Estagiário', uf: 'VE', cep: '811-VE' },
    { name: 'Pântano do Atestado', uf: 'PA', cep: '904-PA' },
    { name: 'Ilha do Suborno', uf: 'IS', cep: '119-IS' },
    { name: 'Beco da Sonegação', uf: 'BS', cep: '233-BS' },
    { name: 'Lagoa da Dentadura', uf: 'LD', cep: '347-LD' },
    { name: 'Morro do Despachante', uf: 'MD', cep: '458-MD' },
    { name: 'Encruzilhada do INSS', uf: 'EI', cep: '562-EI' },
    { name: 'Pindamonhangaba do Subsolo', uf: 'PS', cep: '674-PS' },
    { name: 'Nova Burocrátia do Sul', uf: 'NB', cep: '789-NB' }
  ];

  const MARITAL_STATUSES = ['SOLTEIRO', 'CASADO', 'VIÚVO'];

  const VALID_BANKS = [
    'Banco Estatal de Burocrátia',
    'Caixa Econômica do Carimbo',
    'Tesouro Central (Ag. 04)'
  ];

  const FAKE_BANKS = [
    'Banco do Beco Escuro',
    'Crediário Fantasma S/A',
    'Agiota Express 24h'
  ];

  const IMPOSSIBLE_DATES = [
    '31/02/1987', '30/02/1988', '31/04/1987', '31/06/1988', '31/09/1987', '31/11/1988'
  ];

  // --- 20 FERRAMENTAS DE ANÁLISE & INVESTIGAÇÃO ENDGAME (SEMANAS 23 A 42+ ∞) ---
  const ENDGAME_TOOLS = [
    {
      id: 'iris', unlockWeek: 23, icon: '👁️', name: 'Scanner de Íris', shortName: 'ÍRIS',
      issueId: 'iris_mismatch', powerCost: 10,
      rule: 'Compare a íris ao vivo com o RG — pega olhos de vidro, lentes roubadas e clones!',
      okMsg: 'Padrão biométrico de íris 99,4% compatível com o RG.',
      failMsg: 'ALERTA: ÍRIS DIVERGENTE! Lente de contato roubada / olho de vidro detectado!',
      reason: 'Íris divergente no Scanner Biométrico',
      excuse: 'Troquei minha lente de contato com meu cunhado no ônibus, oficial!'
    },
    {
      id: 'dental', unlockWeek: 24, icon: '🦷', name: 'Ficha Odontológica', shortName: 'DENTES',
      issueId: 'dental_mismatch', powerCost: 5,
      rule: 'Confira a arcada dentária — dentes de ouro ou faltando devem bater com o prontuário!',
      okMsg: 'Arcada dentária compatível (3 cáries estatais e 1 dente torto conferem).',
      failMsg: 'DIVERGÊNCIA ODONTOLÓGICA! Ficha diz 2 dentes de ouro, mas cidadão usa dentadura falsa!',
      reason: 'Arcada dentária não bate com a Ficha Odontológica',
      excuse: 'Empenhei meus dentes de ouro pra pagar a DAR de ontem!'
    },
    {
      id: 'breathalyzer', unlockWeek: 25, icon: '🍺', name: 'Bafômetro Estatal', shortName: 'BAFÔMETRO',
      issueId: 'drunk_breath', powerCost: 8,
      rule: 'Teor alcoólico > 0,2 mg/L = INDEFERIDO (Lei Seca Burocrática)!',
      okMsg: 'Leitura: 0,00 mg/L — apenas cheiro de café estatal frio e desespero.',
      failMsg: 'ALERTA: 1,42 mg/L! Cidadão completamente embriagado de cachaça clandestina!',
      reason: 'Reprovado no Bafômetro Estatal (embriaguez severa)',
      excuse: 'Isso não é álcool, é meu enxaguante bucal de 51 graus!'
    },
    {
      id: 'geiger', unlockWeek: 26, icon: '☢️', name: 'Contador Geiger', shortName: 'GEIGER',
      issueId: 'radiation_danger', powerCost: 10,
      rule: 'Radiação > 2,0 mSv = Zona Proibida / contrabando nuclear (aprovar tira -15% Saúde)!',
      okMsg: '0,12 mSv — nível normal de radiação da sopa da cantina.',
      failMsg: 'CRACK-CRACK-BEEP! 9,8 mSv! Cidadão brilhando no escuro com urânio no bolso!',
      reason: 'Nível letal de radiação no Contador Geiger',
      excuse: 'Eu só dei um mergulho no rio atrás da usina estatal!'
    },
    {
      id: 'voice', unlockWeek: 27, icon: '🎙️', name: 'Espectrograma de Voz', shortName: 'VOZ',
      issueId: 'voice_mismatch', powerCost: 10,
      rule: 'Compare a frequência de voz ao vivo com a assinatura vocal do Passaporte!',
      okMsg: 'Frequência vocal (172 Hz) bate com o registro oficial.',
      failMsg: 'FRAUDE VOCAL! Imitador usando modulador barato escondido no colarinho!',
      reason: 'Frequência de voz incompatível no Espectrograma',
      excuse: 'Peguei um resfriado terrível esperando 9 horas nessa fila!'
    },
    {
      id: 'microscope', unlockWeek: 28, icon: '🔬', name: 'Microscópio de Fibra', shortName: 'FIBRA',
      issueId: 'fake_paper_fiber', powerCost: 8,
      rule: 'Verifique a fibra do papel — RG falso usa papel higiênico prensado de porão!',
      okMsg: 'Microfibra estatal confirmada (algodão + poeira de cartório 1984).',
      failMsg: 'PAPEL FALSIFICADO! Fibra de papel higiênico reciclado com cola escolar!',
      reason: 'Documento impresso em papel falsificado (Microscópio)',
      excuse: 'O cartório oficial estava sem papel e imprimiu no guardanapo!'
    },
    {
      id: 'doc_scale', unlockWeek: 29, icon: '⚖️', name: 'Balança de Passaporte', shortName: 'PESO DOC',
      issueId: 'heavy_passport', powerCost: 5,
      rule: 'Passaporte oficial pesa 42g (±2g) — mais pesado = microchip/lâmina oculta na capa!',
      okMsg: 'Peso do documento: 42,1g — dentro do padrão oficial.',
      failMsg: 'PESO ANORMAL: 69,4g! Há um microchip espião e uma lâmina costurados na capa!',
      reason: 'Passaporte adulterado com objeto oculto na capa (peso irregular)',
      excuse: 'Deixei uma foto pesada da minha sogra colada dentro da capa!'
    },
    {
      id: 'acid_ink', unlockWeek: 30, icon: '🧪', name: 'Reagente Químico', shortName: 'REAGENTE',
      issueId: 'acid_ink_fail', powerCost: 5,
      rule: 'Gota de reagente na tinta: tinta oficial fica PRETA; tinta pirata derrete em ROXO!',
      okMsg: 'Reação estável: tinta permaneceu preta e intacta.',
      failMsg: 'REAÇÃO ROXA! A tinta do RG derreteu na hora — falsificação de gráfica pirata!',
      reason: 'Tinta falsificada derreteu no Teste Químico',
      excuse: 'Esse seu ácido derreteria até a Constituição, oficial!'
    },
    {
      id: 'barcode', unlockWeek: 31, icon: '🧮', name: 'Leitor Código de Barras', shortName: 'CÓDIGO',
      issueId: 'barcode_mismatch', powerCost: 8,
      rule: 'Escaneie o código de barras do RG para conferir se decodifica o mesmo cidadão!',
      okMsg: 'Código decodificado: OK — confere com Nome e Registro.',
      failMsg: 'ERRO DE DECODIFICAÇÃO! Código de barras pertence a "JUREMA DA PADARIA"!',
      reason: 'Código de barras do RG pertence a outra pessoa',
      excuse: 'A máquina do cartório misturou meu código com o da moça do pão!'
    },
    {
      id: 'stamps', unlockWeek: 32, icon: '📅', name: 'Carimbos de Fronteira', shortName: 'ROTAS',
      issueId: 'impossible_stamps', powerCost: 5,
      rule: 'Confira o histórico de carimbos de viagem — rotas impossíveis ou cidades inimigas = FRAUDE!',
      okMsg: 'Histórico de travessias coerente e dentro do território aliado.',
      failMsg: 'ROTA IMPOSSÍVEL! Carimbo de "Cidade Fantasma 404" às 07:55 e "Subsolo" às 07:58!',
      reason: 'Histórico de carimbos de fronteira impossível/ilegal',
      excuse: 'Eu corro muito rápido quando o ônibus estatal passa no ponto!'
    },
    {
      id: 'wiretap', unlockWeek: 33, icon: '📻', name: 'Interceptador de Rádio', shortName: 'ESCUTA',
      issueId: 'hidden_wiretap', powerCost: 12,
      rule: 'Varre frequências no bolso do cidadão — código Morse ou transmissor oculto = ESPIÃO!',
      okMsg: 'Silêncio de rádio — nenhuma transmissão clandestina detectada.',
      failMsg: 'BIP-BIP-BIP! Transmissor oculto no sapato enviando coordenadas do Guichê 04!',
      reason: 'Transmissor espião oculto detectado na Rádio-Escuta',
      excuse: 'É só meu marca-passo sintonizando a rádio AM do bairro!'
    },
    {
      id: 'terminal', unlockWeek: 34, icon: '💻', name: 'Terminal MS-DOS (CPF)', shortName: 'MS-DOS',
      issueId: 'dead_in_db', powerCost: 12,
      rule: 'Consulta o Banco de Dados Central — rejeite quem consta como FALECIDO (RG de defunto)!',
      okMsg: 'C:\\MINISTERIO> STATUS: VIVO (INFELIZMENTE) · DÍVIDA ATIVA: REGULAR.',
      failMsg: 'C:\\MINISTERIO> ERRO FATAL: CIDADÃO CONSTA COMO FALECIDO DESDE 1979!',
      reason: 'Cidadão consta como FALECIDO no Terminal do Ministério (RG de defunto)',
      excuse: 'Eu melhorei depois do velório, oficial! Milagre burocrático!'
    },
    {
      id: 'sniffer_dog', unlockWeek: 35, icon: '🐕', name: 'Cão Farejador "Imposto Jr."', shortName: 'CÃO',
      issueId: 'sniffer_dog_alert', powerCost: 0,
      rule: 'Libera o cão farejador — late ferozmente para drogas/explosivos (ignora mortadela!).',
      okMsg: 'Imposto Jr. cheirou, abanou o rabo e só roubou um farelo de mortadela. Limpo!',
      failMsg: 'AU! AU! GRRRR! Imposto Jr. travou no bolso do cidadão — contrabando químico pesado!',
      reason: 'Contrabando ilícito farejado pelo cão Imposto Jr.',
      excuse: 'Esse cachorro tá viciado em cheirar minha cueca, tira ele daqui!'
    },
    {
      id: 'rorschach', unlockWeek: 36, icon: '🧠', name: 'Teste de Rorschach', shortName: 'MANCHA',
      issueId: 'psychopath_rorschach', powerCost: 5,
      rule: 'Mostre a mancha de tinta — quem vê explosões/massacres é ameaça psicológica (INDEFERIR)!',
      okMsg: 'Cidadão respondeu: "Vejo uma borboleta triste pagando boleto." Normal.',
      failMsg: 'Cidadão sorriu e disse: "Vejo o Guichê 04 em chamas e o Ministro sem cabeça!"',
      reason: 'Reprovado no Teste de Rorschach (tendência violenta extrema)',
      excuse: 'Arte é subjetiva, oficial! Você que não entende expressionismo!'
    },
    {
      id: 'tattoo', unlockWeek: 37, icon: '📸', name: 'Scanner de Tatuagens', shortName: 'TATTOO',
      issueId: 'gang_tattoo', powerCost: 8,
      rule: 'Inspecione marcas no pulso/pescoço — tatuagem da Ordem Sem Carimbo ou máfia = INDEFERIR!',
      okMsg: 'Apenas uma tatuagem borrada dizendo "Mãe" e um código de barras de mercado.',
      failMsg: 'MARCA DE FACÇÃO! Tatuagem secreta da "Máfia do Carimbo Quebrado" no pescoço!',
      reason: 'Tatuagem de facção criminosa/rebelde identificada',
      excuse: 'Fiz bêbado no carnaval de 1982, achei que era uma âncora!'
    },
    {
      id: 'spouse_audit', unlockWeek: 38, icon: '🧾', name: 'Auditoria de Cônjuge', shortName: 'CÔNJUGE',
      issueId: 'spouse_name_lie', powerCost: 5,
      rule: 'Confere se o cidadão sabe o nome e dados do próprio cônjuge/família registrados!',
      okMsg: 'Cidadão acertou o nome do cônjuge e reclamou da sogra com precisão.',
      failMsg: 'IMPOSTOR! Disse que é casado com "Maria... ou era Cláudia? Ah, esqueci!"',
      reason: 'Falhou na Auditoria Familiar (não sabe o nome do próprio cônjuge)',
      excuse: 'A gente só se chama de "ei você" há 12 anos, perdi o costume!'
    },
    {
      id: 'metal_wand', unlockWeek: 39, icon: '🧲', name: 'Detector de Metais', shortName: 'METAL',
      issueId: 'metal_detector_hit', powerCost: 8,
      rule: 'Passa a varinha metálica — apito agudo na bota/casaco = faca, chave de cela ou moeda falsa!',
      okMsg: 'Varredura limpa (apenas 1 fivela de cinto enferrujada).',
      failMsg: 'BEEEEEEP! Metal denso na bota esquerda: faca de açougueiro e molde de moedas!',
      reason: 'Objeto metálico proibido detectado sob a roupa',
      excuse: 'É só minha placa de titânio... no formato exato de uma peixeira!'
    },
    {
      id: 'curfew', unlockWeek: 40, icon: '🕰️', name: 'Toque de Recolher', shortName: 'HORÁRIO',
      issueId: 'curfew_violation', powerCost: 0,
      rule: 'Confere a licença de horário do cidadão contra o relógio do turno — fora da janela = INDEFERIR!',
      okMsg: 'Janela de circulação válida para o horário atual do expediente.',
      failMsg: 'VIOLAÇÃO DE TOQUE DE RECOLHER! Passe só permite trânsito entre 02:00 e 04:00!',
      reason: 'Violação de janela horária / Toque de Recolher',
      excuse: 'Meu relógio de pulso parou em 1981 por falta de pilha!'
    },
    {
      id: 'thermal', unlockWeek: 41, icon: '🔦', name: 'Lente Térmica Facial', shortName: 'TÉRMICO',
      issueId: 'latex_mask_thermal', powerCost: 12,
      rule: 'Mapa de calor do rosto — rosto frio (22°C) indica MÁSCARA DE LÁTEX de impostor!',
      okMsg: 'Mapa térmico facial normal (36,6°C uniforme na pele).',
      failMsg: 'ALERTA TÉRMICO: ROSTO A 21,4°C! Cidadão está usando MÁSCARA DE LÁTEX!',
      reason: 'Máscara de látex detectada pela Lente Térmica Facial',
      excuse: 'É só meu creme hidratante industrial de parafina, oficial!'
    },
    {
      id: 'central_fax', unlockWeek: 42, icon: '📡', name: 'Fax do Cartório Central', shortName: 'FAX',
      issueId: 'revoked_fax', powerCost: 10, delayMs: 2200,
      rule: 'Envia o RG por Fax pro Ministério — confirma se o documento foi REVOGADO/ROUBADO ontem!',
      okMsg: 'FAX RECEBIDO: Registro ATIVO e sem queixa de furto no Cartório Central.',
      failMsg: 'FAX URGENTE: DOCUMENTO REVOGADO E DADO COMO ROUBADO ONTEM À NOITE!',
      reason: 'Documento REVOGADO/ROUBADO conforme Fax do Cartório Central',
      excuse: 'Fui eu mesmo que roubei... digo, perdi e achei de volta!'
    },
    {
      id: 'blood_drop', unlockWeek: 43, icon: '🩸', name: 'Coleta de Sangue (Fura-Dedo)', shortName: 'SANGUE',
      issueId: 'blood_drop_lie', powerCost: 5,
      rule: 'Testa uma gota de sangue ao vivo — pega quem falsificou o tipo sanguíneo nos DOIS papéis!',
      okMsg: 'Teste rápido: tipo sanguíneo real bate exatamente com os documentos.',
      failMsg: 'FRAUDE SANGUÍNEA! Sangue real é AB-, mas ambos os papéis foram fraudados como O+!',
      reason: 'Tipo sanguíneo real diverge dos documentos (Coleta Ao Vivo)',
      excuse: 'Meu sangue muda de tipo quando fico nervoso na fila!'
    },
    {
      id: 'eeg_helmet', unlockWeek: 44, icon: '🧠', name: 'Eletroencefalograma (EEG)', shortName: 'EEG',
      issueId: 'brainwash_eeg', powerCost: 12,
      rule: 'Mede ondas cerebrais — ondas em loop entregam lavagem cerebral / agente programado!',
      okMsg: 'Ondas cerebrais normais (apenas estresse crônico e vontade de dormir).',
      failMsg: 'ALERTA NEURAL! Ondas em loop hipnótico — agente submetido a lavagem cerebral!',
      reason: 'Padrão cerebral de lavagem cerebral / hipnose detectado no EEG',
      excuse: 'É só a música de elevador da fila que ficou presa na minha cabeça!'
    },
    {
      id: 'shoe_sole', unlockWeek: 45, icon: '👟', name: 'Scanner de Sola de Sapato', shortName: 'SOLA',
      issueId: 'mud_shoe_origin', powerCost: 5,
      rule: 'Analisa barro/solo na sola — lama tóxica denuncia passagem por cidade bloqueada/zona de guerra!',
      okMsg: 'Resíduos comuns de asfalto esburacado da capital.',
      failMsg: 'LAMA DE ZONA PROIBIDA! Solo radioativo exclusivo de cidade sob bloqueio militar!',
      reason: 'Resíduos de solo de zona proibida na sola do sapato',
      excuse: 'Comprei esse sapato usado no brechó da esquina ontem!'
    },
    {
      id: 'pupil_flash', unlockWeek: 46, icon: '📸', name: 'Reflexo Pupilar', shortName: 'PUPILA',
      issueId: 'dilated_pupil_drug', powerCost: 5,
      rule: 'Dispara luz no olho — pupilas totalmente dilatadas e sem reação = entorpecente ilegal!',
      okMsg: 'Contração pupilar normal (só olhos vermelhos de sono).',
      failMsg: 'PUPILAS TRAVADAS! Uso pesado de "Pó de Carimbo Azul" detectado!',
      reason: 'Pupilas sem reflexo — uso de entorpecente proibido',
      excuse: 'Eu tomei colírio vencido de 1976 antes de sair de casa!'
    },
    {
      id: 'hair_dna', unlockWeek: 47, icon: '🧬', name: 'Teste de DNA (Fio de Cabelo)', shortName: 'DNA',
      issueId: 'dna_hair_mismatch', powerCost: 12,
      rule: 'Arranca 1 fio de cabelo e compara com o banco genético do RG — pega sósias perfeitos!',
      okMsg: 'Sequência de DNA 99,9% compatível com o registro civil.',
      failMsg: 'DNA INCOMPATÍVEL! Este cidadão é geneticamente outra pessoa (ou usa peruca roubada)!',
      reason: 'DNA do fio de cabelo incompatível com o banco genético do RG',
      excuse: 'Ai! Você arrancou cabelo da minha peruca importada!'
    },
    {
      id: 'ration_card', unlockWeek: 48, icon: '💳', name: 'Cartão de Racionamento', shortName: 'RAÇÃO',
      issueId: 'ration_card_fraud', powerCost: 5,
      rule: 'Passa o cartão estatal na leitora — pega quem está fraudando fila dupla de racionamento!',
      okMsg: 'Cota mensal regular — nenhuma duplicidade encontrada.',
      failMsg: 'FRAUDE DE COTA! Este cidadão já sacou 6 cestas básicas hoje em outros guichês!',
      reason: 'Fraude de duplicidade no Cartão de Racionamento',
      excuse: 'Eu tenho um metabolismo muito acelerado, oficial!'
    },
    {
      id: 'stethoscope', unlockWeek: 49, icon: '🔊', name: 'Estetoscópio de Guichê', shortName: 'PULSO',
      issueId: 'racing_heartbeat', powerCost: 0,
      rule: 'Escuta batimentos cardíacos — acima de 155 bpm indica pânico extremo ou carga oculta!',
      okMsg: '78 bpm — batimento normal de cidadão resignado.',
      failMsg: 'TUM-TUM-TUM! 178 BPM + ruído metálico de relógio sob a camisa!',
      reason: 'Batimento extremo (178 bpm) com anomalia sob a roupa',
      excuse: 'É paixão à primeira vista por você, oficial!'
    },
    {
      id: 'gunpowder', unlockWeek: 50, icon: '🧪', name: 'Swab de Pólvora nas Mãos', shortName: 'PÓLVORA',
      issueId: 'gunpowder_swab', powerCost: 5,
      rule: 'Passa algodão reagente nos dedos — se ficar AZUL, disparou arma de fogo nas últimas 24h!',
      okMsg: 'Algodão limpo (apenas gordura de pastel e tinta de caneta).',
      failMsg: 'REAGENTE AZUL VIVO! Resíduo fresco de pólvora nos dedos — atirou hoje mesmo!',
      reason: 'Resíduo fresco de pólvora detectado nas mãos (Swab)',
      excuse: 'Eu só soltei uns rojões pra comemorar o aumento do imposto!'
    },
    {
      id: 'e_nose', unlockWeek: 51, icon: '👃', name: 'Nariz Eletrônico (Olfativo)', shortName: 'ODOR',
      issueId: 'smell_contraband', powerCost: 8,
      rule: 'Identifica moléculas de enxofre, explosivos ou contrabando químico escondido!',
      okMsg: 'Aroma padrão: suor frio, naftalina e café queimado.',
      failMsg: 'ALERTA QUÍMICO! Cheiro forte de nitroglicerina e enxofre vindo do casaco!',
      reason: 'Traços olfativos de explosivo/contrabando no Nariz Eletrônico',
      excuse: 'É meu perfume novo "Eau de Cartório", paguei caro!'
    },
    {
      id: 'caliper', unlockWeek: 52, icon: '📏', name: 'Paquímetro Craniano', shortName: 'CRÂNIO',
      issueId: 'skull_ratio_impostor', powerCost: 5,
      rule: 'Mede proporção exata de orelhas e distância ocular contra a foto do RG (pega sósias!).',
      okMsg: 'Proporção craniana e distância ocular conferem (erro < 1mm).',
      failMsg: 'SÓSIA DETECTADO! Orelhas 14mm mais baixas que na foto do RG!',
      reason: 'Proporção craniana incompatível com a foto do RG (sósia)',
      excuse: 'Minhas orelhas cresceram de tanto ouvir discurso político!'
    },
    {
      id: 'shoe_xray', unlockWeek: 53, icon: '🔦', name: 'Raio-X de Calçados', shortName: 'SAPATO',
      issueId: 'hollow_heel_contraband', powerCost: 10,
      rule: 'Escaneia saltos e solas ocas — pega microfilmes, notas falsas e cápsulas de veneno!',
      okMsg: 'Calçado sólido — apenas uma palmilha rasgada.',
      failMsg: 'SALTO OCO! Microfilme secreto e 4 cápsulas de veneno escondidos no sapato!',
      reason: 'Contrabando oculto em salto oco no Raio-X de Calçados',
      excuse: 'É meu compartimento secreto de balinhas de hortelã!'
    },
    {
      id: 'pager_tap', unlockWeek: 54, icon: '📱', name: 'Grampeador de Pager (1984)', shortName: 'PAGER',
      issueId: 'pager_intercept', powerCost: 10,
      rule: 'Intercepta as últimas mensagens do bipe do cidadão — ordens de sabotagem = PRISÃO!',
      okMsg: 'Último bipe: "NAO ESQUECE O PAO E O REMEDIO DA SOGRA."',
      failMsg: 'BIPE INTERCEPTADO: "DESTRUA O GUICHE 04 ASSIM QUE PASSAR. ASS: CHEFE."',
      reason: 'Mensagem terrorista/criminosa interceptada no Pager',
      excuse: 'É número errado! Alguém clonou meu bipe!'
    },
    {
      id: 'payslip_audit', unlockWeek: 55, icon: '🧾', name: 'Auditoria de Holerite', shortName: 'HOLERITE',
      issueId: 'illicit_wealth', powerCost: 5,
      rule: 'Compara salário declarado com bens/relógio de ouro — enriquecimento ilícito = INDEFERIR!',
      okMsg: 'Salário de miséria compatível com o casaco remendado.',
      failMsg: 'ENRIQUECIMENTO ILÍCITO! Declara salário mínimo mas usa relógio de ouro maciço!',
      reason: 'Incompatibilidade patrimonial / enriquecimento ilícito no Holerite',
      excuse: 'Ganhei esse relógio de ouro num bingo da igreja!'
    },
    {
      id: 'micro_mirror', unlockWeek: 56, icon: '🪞', name: 'Espelho de Microexpressões', shortName: 'TIQUE',
      issueId: 'microexpression_tell', powerCost: 5,
      rule: 'Analisa tiques involuntários ao tocar nos papéis — pânico subconsciente entrega fraudadores!',
      okMsg: 'Expressão estável (apenas tédio profundo de fila).',
      failMsg: 'TIQUE DE PÂNICO! Olho esquerdo tremeu 9x quando você encostou no RG!',
      reason: 'Microexpressões de fraude/pânico severo detectadas',
      excuse: 'Entrou poeira burocrática no meu olho!'
    },
    {
      id: 'key_check', unlockWeek: 57, icon: '🔒', name: 'Inspeção de Molho de Chaves', shortName: 'CHAVES',
      issueId: 'master_keys_hit', powerCost: 0,
      rule: 'Inspeciona chaves no bolso — chave mestra de cela ou do cofre do Ministério = PRISÃO!',
      okMsg: 'Chave enferrujada de kitnet e um abridor de garrafa.',
      failMsg: 'CHAVE MESTRA DO COFRE ESTATAL + GAZUA DE CELA encontradas no bolso!',
      reason: 'Posse de chave mestra estatal e gazua no molho de chaves',
      excuse: 'Achei essas chaves na rua e ia devolver pro Ministro!'
    },
    {
      id: 'graphology', unlockWeek: 58, icon: '🖋️', name: 'Grafologia Ao Vivo', shortName: 'PRESSÃO',
      issueId: 'live_pen_pressure', powerCost: 5,
      rule: 'Pede assinatura ao vivo no sensor — pressão e velocidade devem bater com o RG!',
      okMsg: 'Curva de pressão e velocidade da caneta 96% compatíveis.',
      failMsg: 'FALSIFICAÇÃO MOTORA! Tremor artificial e velocidade 4x mais lenta que no RG!',
      reason: 'Reprovado na Grafologia Ao Vivo (pressão/velocidade incompatíveis)',
      excuse: 'Minha mão tá congelada desse ar-condicionado quebrado!'
    },
    {
      id: 'saliva_lab', unlockWeek: 59, icon: '🧫', name: 'Cultura Rápida de Saliva', shortName: 'SALIVA',
      issueId: 'saliva_plague', powerCost: 10,
      rule: 'Detecta portador assintomático da Peste Burocrática (sem febre, mas contamina -15% Saúde)!',
      okMsg: 'Amostra negativa para Peste Burocrática.',
      failMsg: 'POSITIVO ASSINTOMÁTICO! Portador letal da Peste da Fila 84 (Quarentena imediata)!',
      reason: 'Portador assintomático de peste contagiosa (Cultura de Saliva)',
      excuse: 'Eu nem tô tossindo! Só cuspi verde hoje de manhã!'
    },
    {
      id: 'microtext', unlockWeek: 60, icon: '📜', name: 'Lupa de Microtexto 20x', shortName: 'MICROTXT',
      issueId: 'microtext_typo', powerCost: 5,
      rule: 'Lê microletras na borda do selo — falsificações escondem erros bobos na impressão!',
      okMsg: 'Microtexto legível: "REPÚBLICA DE BUROCRÁTIA · OFICIAL 1984".',
      failMsg: 'ERRO NO MICROTEXTO! Está escrito "REPUBLIKA DO PRIMO ZÉ — IMPRESSO NO PORÃO"!',
      reason: 'Microtexto falsificado descoberto na Lupa 20x',
      excuse: 'A gráfica oficial contratou um estagiário míope!'
    },
    {
      id: 'bus_ticket', unlockWeek: 61, icon: '🗺️', name: 'Bilhete de Ônibus / Pedágio', shortName: 'ÔNIBUS',
      issueId: 'bus_ticket_impossible', powerCost: 0,
      rule: 'Confere se o horário do bilhete de viagem bate com a distância da cidade do Passaporte!',
      okMsg: 'Horário de embarque e pedágio compatíveis com a rota.',
      failMsg: 'ROTA FISICAMENTE IMPOSSÍVEL! Embarcou a 900km de distância há 12 minutos!',
      reason: 'Bilhete de viagem com tempo/distância fisicamente impossível',
      excuse: 'O motorista estatal pegou um atalho bem rápido!'
    },
    {
      id: 'balance_walk', unlockWeek: 62, icon: '⚖️', name: 'Teste de Equilíbrio (Linha)', shortName: 'LINHA',
      issueId: 'balance_walk_fail', powerCost: 0,
      rule: 'Manda dar 3 passos em linha reta — tropeços entregam sedação ou peso ilegal escondido!',
      okMsg: 'Caminhou em linha reta sem derrubar nada suspeito.',
      failMsg: 'DESEQUILÍBRIO SEVERO! Tombou pro lado direito — carregando 12kg de chumbo oculto!',
      reason: 'Reprovado no Teste de Equilíbrio (carga oculta / dopagem)',
      excuse: 'O piso desse corredor que está inclinado pra esquerda!'
    },
    // --- TERCEIRO PACOTE DE 20 FERRAMENTAS FORENSES (SEMANAS 63 A 82+ ∞) ---
    {
      id: 'heat_ink', unlockWeek: 63, icon: '🔥', name: 'Teste de Calor (Tinta Simpática)', shortName: 'CALOR',
      issueId: 'sympathetic_ink_hit', powerCost: 5,
      rule: 'Aquece o papel para revelar anotações secretas invisíveis até para a Luz UV!',
      okMsg: 'Papel aquecido — nenhuma escrita oculta em tinta simpática detectada.',
      failMsg: 'ALERTA: TINTA SIMPÁTICA REVELADA! Mensagem secreta de sabotagem surgiu com o calor!',
      reason: 'Mensagem clandestina em tinta simpática revelada pelo Teste de Calor',
      excuse: 'Era só uma receita de bolo de limão invisível da minha tia, oficial!'
    },
    {
      id: 'neodymium_magnet', unlockWeek: 64, icon: '🧲', name: 'Imã de Neodímio', shortName: 'IMÃ',
      issueId: 'magnet_fail_paper', powerCost: 0,
      rule: 'Testa o fio metálico de segurança do RG e detecta micro-lâminas na gola!',
      okMsg: 'Fio metálico oficial do RG respondeu ao imã e nenhuma lâmina oculta na gola.',
      failMsg: 'ALERTA MAGNÉTICO! RG sem fio de segurança + micro-lâmina grudou no imã sob a gola!',
      reason: 'RG sem fio metálico / lâmina oculta detectada pelo Imã de Neodímio',
      excuse: 'Essa lâmina na gola é só pra cortar etiqueta de roupa nova!'
    },
    {
      id: 'steam_seal', unlockWeek: 65, icon: '💧', name: 'Teste de Vapor no Selo', shortName: 'VAPOR',
      issueId: 'steam_seal_bleed', powerCost: 5,
      rule: 'Selo original muda para verde-esmeralda no vapor; selo pirata borra a tinta inteira!',
      okMsg: 'Selo oficial reagiu ao vapor ficando verde-esmeralda nítido.',
      failMsg: 'SELO PIRATA! A tinta derreteu inteira no vapor formando um borrão barato!',
      reason: 'Selo falsificado derreteu no Teste de Vapor',
      excuse: 'O cartório tava economizando tinta à prova d’água esse mês!'
    },
    {
      id: 'passport_thickness', unlockWeek: 66, icon: '📏', name: 'Medidor de Espessura (Passaporte)', shortName: 'ESPESS.',
      issueId: 'thick_hollow_passport', powerCost: 0,
      rule: 'Passaportes com páginas coladas ou compartimentos ocos passam de 4,2 mm!',
      okMsg: 'Espessura medida: 2,8 mm — dentro do padrão oficial da República.',
      failMsg: 'ESPESSURA ANORMAL: 6,4 mm! Páginas coladas escondendo compartimento oco!',
      reason: 'Passaporte adulterado com compartimento oco (>4,2 mm)',
      excuse: 'É que meu passaporte engordou com a umidade da fronteira!'
    },
    {
      id: 'hologram_tilt', unlockWeek: 67, icon: '🔦', name: 'Inclinação de Holograma', shortName: 'HOLOGR.',
      issueId: 'static_hologram_fake', powerCost: 0,
      rule: 'Inclina o RG em 2 ângulos — holograma real alterna entre ★ e ✔; falso fica estático!',
      okMsg: 'Holograma alternou perfeitamente entre ★ e ✔ nos dois ângulos.',
      failMsg: 'HOLOGRAMA FALSO! Adesivo brilhante colado — imagem completamente estática!',
      reason: 'Holograma falsificado (adesivo estático no RG)',
      excuse: 'Você que não inclinou o documento com carinho o suficiente, oficial!'
    },
    {
      id: 'dental_transmitter', unlockWeek: 68, icon: '🦷', name: 'Scanner de Obturação Dentária', shortName: 'DENTE',
      issueId: 'dental_radio_bug', powerCost: 10,
      rule: 'Detecta micro-transmissores de rádio escondidos em obturações metálicas de espiões!',
      okMsg: 'Arcada dentária normal — apenas cáries burocráticas sem sinal de rádio.',
      failMsg: 'ALERTA DE ESPIONAGEM! Micro-transmissor ativo detectado no molar esquerdo!',
      reason: 'Micro-transmissor de espião escondido em obturação dentária',
      excuse: 'Meu dentista disse que esse fio no dente era só pra pegar rádio FM!'
    },
    {
      id: 'blink_reflex', unlockWeek: 69, icon: '👁️', name: 'Teste de Reflexo de Pisca', shortName: 'PISCA',
      issueId: 'no_blink_synthetic', powerCost: 5,
      rule: 'Cidadãos sob hipnose, droga sintética ou infiltrados não piscam normalmente sob a luz!',
      okMsg: 'Frequência de piscadas normal (16/min) e reflexo ocular saudável.',
      failMsg: 'ANOMALIA OCULAR! 0 piscadas em 15 segundos — cidadão sob hipnose/droga sintética!',
      reason: 'Reflexo de pisca ausente (hipnose / droga sintética)',
      excuse: 'Eu só estava jogando campeonato de quem pisca por último com você!'
    },
    {
      id: 'ultrasonic_pulse', unlockWeek: 70, icon: '👂', name: 'Pulso Ultrassônico', shortName: 'ULTRAS.',
      issueId: 'ultrasonic_reaction', powerCost: 10,
      rule: 'Apito agudo faz animais contrabandeados se mexerem e espiões levarem a mão ao ponto eletrônico!',
      okMsg: 'Nenhuma reação anômala ao pulso ultrassônico de 19 kHz.',
      failMsg: 'REAÇÃO POSITIVA! Ponto eletrônico chiou no ouvido e algo vivo guinchou no casaco!',
      reason: 'Reação ao Pulso Ultrassônico (ponto eletrônico / animal contrabandeado)',
      excuse: 'Esse guincho no meu casaco foi só minha barriga roncando em agudo!'
    },
    {
      id: 'hand_callus', unlockWeek: 71, icon: '🖐️', name: 'Inspeção de Calosidade nas Mãos', shortName: 'MÃOS',
      issueId: 'fake_profession_hands', powerCost: 0,
      rule: 'Compara calosidades das mãos com o trabalho declarado — pega falsos operários!',
      okMsg: 'Aspecto das mãos perfeitamente compatível com a profissão declarada.',
      failMsg: 'MENTIRA PROFISSIONAL! Declarou trabalho braçal pesado, mas tem mãos de seda com manicure!',
      reason: 'Mãos incompatíveis com a profissão declarada (identidade falsa)',
      excuse: 'Eu uso luva de veludo hidratante pra carregar saco de cimento, oficial!'
    },
    {
      id: 'synthetic_sweat', unlockWeek: 72, icon: '💧', name: 'Teste de Suor / Toxina na Pele', shortName: 'SUOR',
      issueId: 'toxic_skin_carrier', powerCost: 10,
      rule: 'Detecta suor sintético, venenos de contato e contaminados da Fronteira Nuclear!',
      okMsg: 'Ph do suor normal (5,5) — apenas estresse comum de fila de cartório.',
      failMsg: 'CONTAMINAÇÃO TÓXICA! Vestígios de veneno sintético letal detectados na epiderme!',
      reason: 'Portador de veneno/toxina sintética na pele',
      excuse: 'É só meu desodorante importado da Fronteira Nuclear, cheira bem né?!'
    },
    {
      id: 'shoe_cavity', unlockWeek: 73, icon: '👟', name: 'Inspeção de Sapatos & Saltos Ocos', shortName: 'SALTO',
      issueId: 'hollow_shoe_microfilm', powerCost: 5,
      rule: 'Manda tirar o calçado para pegar microfilmes, lâminas e notas escondidas no salto!',
      okMsg: 'Sapatos gastos de andar na fila — nenhum compartimento secreto.',
      failMsg: 'SALTO OCO ENCONTRADO! Microfilmes secretos e 2 lâminas escondidos sob a palmilha!',
      reason: 'Microfilmes e lâminas escondidos em salto oco do sapato',
      excuse: 'O sapateiro colocou esse microfilme ali só pra dar mais amortecimento!'
    },
    {
      id: 'counterfeit_bill', unlockWeek: 74, icon: '💵', name: 'Detector de Nota Falsa', shortName: 'NOTAS',
      issueId: 'counterfeit_currency_hit', powerCost: 5,
      rule: 'Escaneia cédulas do cidadão — pega falsificadores de moeda de Burocrátia!',
      okMsg: 'Cédulas autênticas com marca d’água oficial do Banco de Burocrátia.',
      failMsg: 'MOEDA FALSA! Maço de notas de R$ 37 impressas em papel sulfite comum!',
      reason: 'Portando maço de cédulas falsificadas',
      excuse: 'Eu juro que recebi essas notas falsas de troco na padaria da esquina!'
    },
    {
      id: 'wire_sweep', unlockWeek: 75, icon: '📻', name: 'Varredura de Microfone Oculto', shortName: 'ESCUTA',
      issueId: 'hidden_wire_mic', powerCost: 10,
      rule: 'Detecta gravadores escondidos de jornalistas infiltrados ou da Corregedoria!',
      okMsg: 'Varredura limpa — nenhum gravador ou microfone oculto no cidadão.',
      failMsg: 'MICROFONE OCULTO DETECTADO! Gravador ativo colado no botão da camisa!',
      reason: 'Cidadão portando microfone/escuta clandestina no guichê',
      excuse: 'Tô só gravando um podcast sobre o atendimento maravilhoso do Guichê 04!'
    },
    {
      id: 'hotel_voucher', unlockWeek: 76, icon: '🏨', name: 'Conferência de Comprovante de Hotel', shortName: 'HOTEL',
      issueId: 'fake_hotel_voucher', powerCost: 5,
      rule: 'Confere se o hotel e o número do quarto existem — pega reservas inventadas!',
      okMsg: 'Reserva confirmada na Pousada do Carimbo (Quarto 204 — real).',
      failMsg: 'RESERVA FALSA! "Quarto 909" em uma pousada térrea que faliu em 1979!',
      reason: 'Comprovante de hospedagem falso / hotel inexistente',
      excuse: 'Eles me disseram que o 9º andar da pousada térrea fica no subsolo!'
    },
    {
      id: 'rg_memory_reverse', unlockWeek: 77, icon: '🔢', name: 'Memória do RG (3 Dígitos Invertidos)', shortName: 'MEMÓR.',
      issueId: 'stolen_rg_memory_fail', powerCost: 0,
      rule: 'Pede os 3 últimos dígitos do RG de trás pra frente — quem roubou o RG trava e erra!',
      okMsg: 'Recitou os 3 últimos dígitos invertidos sem hesitar.',
      failMsg: 'TRAVOU E ERROU OS DÍGITOS! Tentou espiar o papel — RG claramente roubado!',
      reason: 'Falhou no teste de memória do próprio RG (documento roubado)',
      excuse: 'Sou péssimo em matemática reversa quando tô com fome, oficial!'
    },
    {
      id: 'word_association', unlockWeek: 78, icon: '🧠', name: 'Associação Rápida de Palavras', shortName: 'ASSOC.',
      issueId: 'freudian_slip_guilty', powerCost: 0,
      rule: 'Solta palavras-gatilho ("Sindicato", "Explosivo") para arrancar um ato falho do culpado!',
      okMsg: 'Associações normais: "Fronteira → Fila", "Carimbo → Sono".',
      failMsg: 'ATO FALHO GRAVE! Você disse "Mala" e ele gritou "NÃO OLHA O FUNDO FALSO!"',
      reason: 'Ato falho incriminador no Teste de Associação de Palavras',
      excuse: 'Foi um reflexo poético! Eu escrevo poemas sobre fundos falsos!'
    },
    {
      id: 'obituary_check', unlockWeek: 79, icon: '⚰️', name: 'Conferência de Obituário (Procuração)', shortName: 'ÓBITO',
      issueId: 'dead_witness_fraud', powerCost: 5,
      rule: 'Cruza a testemunha da procuração com o obituário — pega assinaturas de mortos!',
      okMsg: 'Testemunha da procuração consta viva e regular no registro civil.',
      failMsg: 'TESTEMUNHA MORTA! O signatário da procuração faleceu há 6 anos segundo o obituário!',
      reason: 'Procuração assinada por testemunha já falecida',
      excuse: 'Ele assinou por sessão espírita autenticada em cartório, oficial!'
    },
    {
      id: 'debt_warrant', unlockWeek: 80, icon: '⚖️', name: 'Mandado de Impedimento (Caloteiros)', shortName: 'CALOTE',
      issueId: 'debt_travel_ban', powerCost: 5,
      rule: 'Consulta lista judicial de grandes devedores proibidos de cruzar a fronteira!',
      okMsg: 'Nenhum mandado judicial de impedimento de saída encontrado.',
      failMsg: 'IMPEDIMENTO JUDICIAL! Deve 48 meses de imposto e pensão — proibido de passar!',
      reason: 'Mandado judicial de impedimento de saída por dívidas graves',
      excuse: 'Eu ia pagar tudo semana que vem… assim que ganhasse na Mega-Carimbo!'
    },
    {
      id: 'stamp_timezone', unlockWeek: 81, icon: '🕒', name: 'Fuso Horário do Carimbo de Origem', shortName: 'FUSO',
      issueId: 'future_stamp_time', powerCost: 0,
      rule: 'Carimbo de saída da cidade anterior com horário no FUTURO = adulteração!',
      okMsg: 'Horário do carimbo de origem consistente com o relógio do guichê.',
      failMsg: 'HORÁRIO IMPOSSÍVEL! Carimbo de saída marca 23:50 de HOJE (no futuro)!',
      reason: 'Carimbo de origem com horário futuro impossível (adulterado)',
      excuse: 'É que o ônibus veio tão rápido que dobrou o espaço-tempo, oficial!'
    },
    {
      id: 'family_dna_blood', unlockWeek: 82, icon: '🧬', name: 'Compatibilidade Sanguínea Familiar', shortName: 'SANG.F',
      issueId: 'impossible_family_blood', powerCost: 10,
      rule: 'Confere se o tipo sanguíneo declarado do dependente é biologicamente possível!',
      okMsg: 'Compatibilidade sanguínea familiar 100% consistente.',
      failMsg: 'INCOMPATIBILIDADE BIOLÓGICA! Pais tipo O declarando filho tipo AB — sequestro/fraude!',
      reason: 'Incompatibilidade sanguínea familiar (falsa filiação / fraude)',
      excuse: 'É que o sangue dele mudou de tipo depois que tomou suco de beterraba!'
    },
    // --- QUARTO PACOTE DE 20 FERRAMENTAS FORENSES (SEMANAS 83 A 102+ ∞ — 80 FERRAMENTAS CRT!) ---
    {
      id: 'gait_mat', unlockWeek: 83, icon: '🦶', name: 'Tapete de Pressão (Marcha)', shortName: 'MARCHA',
      issueId: 'gait_prosthesis_stash', powerCost: 5,
      rule: 'Mede o padrão de pisada ao chegar — pega prótese oca ou peso escondido em uma bota!',
      okMsg: 'Distribuição de peso 50%/50% normal nas duas pisadas.',
      failMsg: 'DESVIO DE CARGA! Pé esquerdo 9 kg mais pesado — prótese oca cheia de contrabando!',
      reason: 'Anomalia de carga no Tapete de Pressão (prótese/bota com contrabando)',
      excuse: 'É só meu calo no dedão esquerdo que tá muito pesado hoje, oficial!'
    },
    {
      id: 'nail_swab', unlockWeek: 84, icon: '💅', name: 'Lupa de Resíduos Sob Unhas', shortName: 'UNHAS',
      issueId: 'nail_residue_crime', powerCost: 5,
      rule: 'Examina resíduos sob as unhas — revela pólvora, tinta de falsificação ou ácido!',
      okMsg: 'Apenas sujeira normal de quem esperou 4 horas no corredor.',
      failMsg: 'RESÍDUO POSITIVO! Traços de pólvora fresca e tinta de falsificação sob as unhas!',
      reason: 'Resíduos de pólvora / tinta clandestina detectados sob as unhas',
      excuse: 'Eu tava só acendendo fogos de artifício pro aniversário da minha avó!'
    },
    {
      id: 'cortisol_air', unlockWeek: 85, icon: '👃', name: 'Sensor de Adrenalina / Cortisol', shortName: 'ADREN.',
      issueId: 'adrenaline_attack_spike', powerCost: 10,
      rule: 'Mede cortisol/adrenalina no ar — dispara quando o suspeito está prestes a atacar!',
      okMsg: 'Nível químico no ar normal (apenas cheiro de café requentado).',
      failMsg: 'PICO EXTREMO DE ADRENALINA! Suspeito em modo de ataque/fuga iminente!',
      reason: 'Pico extremo de adrenalina química (ameaça de ataque/fuga)',
      excuse: 'Tô agitado assim porque tomei 6 cafés esperando você chamar a senha!'
    },
    {
      id: 'voice_modulator', unlockWeek: 86, icon: '🗣️', name: 'Detector de Modulador Vocal', shortName: 'MODUL.',
      issueId: 'throat_voice_modulator', powerCost: 10,
      rule: 'Pega espiões usando modulador vocal colado na garganta para fingir outra voz!',
      okMsg: 'Harmônicos vocais 100% naturais sem interferência eletrônica.',
      failMsg: 'MODULADOR DETECTADO! Vibração eletrônica artificial no colarinho alterando a voz!',
      reason: 'Modulador vocal clandestino detectado na garganta (espião)',
      excuse: 'É um aparelho ortopédico pro meu gogó não passar frio!'
    },
    {
      id: 'hand_thermo', unlockWeek: 87, icon: '🌡️', name: 'Termografia das Mãos', shortName: 'MÃO.T',
      issueId: 'silicone_gloves_fake_fp', powerCost: 5,
      rule: 'Mãos geladas em dia quente entregam luvas de silicone com digitais falsas!',
      okMsg: 'Temperatura palmar 35,8°C — pele humana real sem luvas.',
      failMsg: 'TEMPERATURA 21°C! Luva de silicone ultrafina sobre os dedos simulando digitais!',
      reason: 'Luvas de silicone detectadas por Termografia (digitais falsas)',
      excuse: 'Eu tenho má circulação crônica desde o governo passado, oficial!'
    },
    {
      id: 'paper_fiber', unlockWeek: 88, icon: '🧬', name: 'Teste de Fibra do Papel (Algodão)', shortName: 'FIBRA',
      issueId: 'cheap_cellulose_rg', powerCost: 5,
      rule: 'Papel oficial da República tem 75% algodão; falsificações são 100% celulose barata!',
      okMsg: 'Composição confirmada: 75% algodão / 25% linho estatal.',
      failMsg: 'PAPEL PIRATA! 100% celulose de caderno escolar recortado à tesoura!',
      reason: 'RG impresso em papel celulose barato (falsificação grosseira)',
      excuse: 'O cartório da minha cidade tá sem verba e imprimiu em folha de caderno!'
    },
    {
      id: 'print_batch', unlockWeek: 89, icon: '🔢', name: 'Consulta de Lote da Gráfica', shortName: 'LOTE',
      issueId: 'stolen_print_batch', powerCost: 5,
      rule: 'Confere o código de lote do RG contra lotes furtados da Casa da Moeda!',
      okMsg: 'Lote gráfico regular e autorizado pelo Ministério.',
      failMsg: 'LOTE ROUBADO! Série #84-X99 foi furtada no assalto à Gráfica Estatal!',
      reason: 'RG pertence a lote em branco furtado da Casa da Moeda',
      excuse: 'Comprei esse RG em promoção na feira de domingo, não sabia que era roubado!'
    },
    {
      id: 'font_align', unlockWeek: 90, icon: '📐', name: 'Micro-Alinhamento Tipográfico', shortName: 'FONTE',
      issueId: 'font_misalignment_fake', powerCost: 0,
      rule: 'Detecta desvio de 0,3 mm na fonte usada por falsificadores caseiros!',
      okMsg: 'Tipografia oficial alinhada com precisão de 0,01 mm.',
      failMsg: 'DESVIO TIPOGRÁFICO! Letra "A" deslocada 0,4 mm — impresso em máquina clandestina!',
      reason: 'Desvio tipográfico de impressão clandestina no RG',
      excuse: 'A impressora do Ministério deve ter dado um soluço na hora do meu nome!'
    },
    {
      id: 'staple_scan', unlockWeek: 91, icon: '📎', name: 'Scanner de Grampos & Clipes', shortName: 'GRAMPO',
      issueId: 'microchip_staple_hit', powerCost: 10,
      rule: 'Grampos segurando formulários podem esconder micro-antenas ou chips contrabandeados!',
      okMsg: 'Grampo metálico comum enferrujado — sem circuitos.',
      failMsg: 'MICRO-CHIP NO GRAMPO! Cartão de memória criptografado soldado no clipe do papel!',
      reason: 'Micro-chip de espionagem oculto no grampo do formulário',
      excuse: 'Achei esse grampo bonito no chão e usei pra prender minhas folhas!'
    },
    {
      id: 'ink_age', unlockWeek: 92, icon: '📅', name: 'Datação Química da Tinta', shortName: 'TINTA.D',
      issueId: 'wet_fresh_ink_fraud', powerCost: 10,
      rule: 'O RG diz ter sido emitido em 1980, mas a tinta secou há menos de 15 minutos!',
      okMsg: 'Oxidação da tinta compatível com a data de emissão impressa.',
      failMsg: 'TINTA FRESCA! Documento "de 1980" foi impresso há exatos 12 minutos!',
      reason: 'Datação química revelou tinta fresca em documento supostamente antigo',
      excuse: 'Eu passei verniz de caneta por cima pra deixar meu RG brilhando!'
    },
    {
      id: 'glasses_cam', unlockWeek: 93, icon: '👓', name: 'Scanner de Óculos (Micro-Câmera)', shortName: 'ÓCUL.C',
      issueId: 'spy_glasses_camera', powerCost: 10,
      rule: 'Detecta micro-câmeras espiãs na armação filmando os códigos internos do guichê!',
      okMsg: 'Sem lentes eletrônicas ou câmeras na armação.',
      failMsg: 'CÂMERA ESPIÃ ATIVA! Micro-lente gravando sua mesa escondida na haste dos óculos!',
      reason: 'Micro-câmera espiã embutida na armação dos óculos',
      excuse: 'É só um espelhinho pra eu ver se meu cabelo tá bonito no reflexo!'
    },
    {
      id: 'watch_scan', unlockWeek: 94, icon: '⌚', name: 'Inspeção de Relógio de Pulso', shortName: 'RELÓG.',
      issueId: 'watch_detonator_hit', powerCost: 10,
      rule: 'Escaneia relógios pesados demais contendo detonadores ou cápsulas escondidas!',
      okMsg: 'Relógio comum atrasado 14 minutos — mecanismo normal.',
      failMsg: 'DETONADOR NO RELÓGIO! Circuito temporizador + cápsula oculta sob o mostrador!',
      reason: 'Detonador / cápsula clandestina escondida no relógio de pulso',
      excuse: 'É um relógio suíço multifunção — o botão vermelho é só alarme do almoço!'
    },
    {
      id: 'coat_lining', unlockWeek: 95, icon: '🧥', name: 'Detector de Forro Costurado', shortName: 'FORRO',
      issueId: 'coat_lining_smuggle', powerCost: 5,
      rule: 'Escaneia costuras desalinhadas no casaco onde escondem mapas, notas ou passaportes!',
      okMsg: 'Forro rasgado e velho — nada costurado por dentro.',
      failMsg: 'COSTURA RECENTE! Mapas militares e 3 passaportes costurados no forro do casaco!',
      reason: 'Documentos e mapas clandestinos costurados no forro do casaco',
      excuse: 'Usei esses mapas como enchimento térmico contra o vento frio!'
    },
    {
      id: 'cane_xray', unlockWeek: 96, icon: '☂️', name: 'Raio-X de Bengala / Guarda-Chuva', shortName: 'BENG.',
      issueId: 'hollow_cane_weapon', powerCost: 10,
      rule: 'Revela lâminas, dardos ou micro-armas escondidas dentro do cabo oco!',
      okMsg: 'Nenhum objeto tubular oco ou arma branca disfarçada.',
      failMsg: 'ARMA OCULTA NO CABO! Lâmina de 35 cm e dardos escondidos dentro do guarda-chuva!',
      reason: 'Lâmina / arma oculta dentro de bengala ou guarda-chuva oco',
      excuse: 'É um guarda-chuva tático pra me defender da chuva ácida de Burocrátia!'
    },
    {
      id: 'bag_density', unlockWeek: 97, icon: '🎒', name: 'Medidor de Densidade da Bagagem', shortName: 'DENS.',
      issueId: 'dense_c4_gold_bag', powerCost: 5,
      rule: 'Mochila minúscula pesando 24 kg entrega barras de ouro, chumbo ou explosivo C4!',
      okMsg: 'Densidade da bagagem normal para roupas e papelada.',
      failMsg: 'DENSIDADE ABSURDA! Mochila pequena pesando 24 kg — barras contrabandeadas / C4!',
      reason: 'Densidade anormal na bagagem (ouro contrabandeado / explosivo plástico)',
      excuse: 'Eu só trouxe meu travesseiro ortopédico de concreto armado!'
    },
    {
      id: 'faction_rf', unlockWeek: 98, icon: '📡', name: 'Rastreio de Frequência de Facção', shortName: 'FREQ.F',
      issueId: 'faction_rf_beacon', powerCost: 10,
      rule: 'Detecta receptores sintonizados no canal secreto dos Rebeldes ou do Sindicato!',
      okMsg: 'Nenhum sinal de rádio de facção detectado próximo ao cidadão.',
      failMsg: 'SINAL CODIFICADO! Receptor no bolso sintonizado na frequência do Sindicato/Rebeldes!',
      reason: 'Receptor ativo na frequência clandestina de facção criminosa',
      excuse: 'Tava só tentando sintonizar o jogo do Campeonato Burocrático!'
    },
    {
      id: 'exterior_plate', unlockWeek: 99, icon: '🚕', name: 'Câmera Externa (Placa do Veículo)', shortName: 'PLACA',
      issueId: 'stolen_car_arrival', powerCost: 5,
      rule: 'Confere pela câmera externa se o carro que deixou o cidadão tem placa clonada/roubada!',
      okMsg: 'Cidadão chegou de ônibus municipal regular (placa conferida).',
      failMsg: 'VEÍCULO ROUBADO! Chegou num sedã com placa clonada procurado por assalto!',
      reason: 'Chegou à fronteira em veículo com placa clonada/roubada',
      excuse: 'Eu só peguei carona por aplicativo clandestino, não olhei a placa!'
    },
    {
      id: 'hometown_quiz', unlockWeek: 100, icon: '🧠', name: 'Teste de Memória da Cidade Natal', shortName: 'CIDADE',
      issueId: 'fake_hometown_impostor', powerCost: 0,
      rule: 'Pergunta um detalhe óbvio da cidade natal declarada — impostores travam na hora!',
      okMsg: 'Respondeu rindo o nome da praça e do prefeito corrupto local.',
      failMsg: 'TRAVOU COMPLETAMENTE! Não soube nem o nome da avenida principal da "própria" cidade!',
      reason: 'Impostor não conhece detalhes básicos da cidade natal declarada',
      excuse: 'Eu nunca saí de casa lá, oficial — só ficava olhando pra parede!'
    },
    {
      id: 'aged_fugitive', unlockWeek: 101, icon: '📸', name: 'Comparação Fugitivo Envelhecido', shortName: 'FUG.74',
      issueId: 'aged_fugitive_match', powerCost: 10,
      rule: 'Cruza o rosto atual com retratos antigos de fugitivos de 1974 que fizeram plástica!',
      okMsg: 'Estrutura óssea sem correspondência no arquivo de fugitivos de 1974.',
      failMsg: 'CORRESPONDÊNCIA 98%! É o fugitivo "Fantasma de 74" após plástica no nariz!',
      reason: 'Fugitivo antigo de 1974 identificado após cirurgia plástica',
      excuse: 'Em 1974 eu ainda nem tinha esse nariz, oficial — pura coincidência!'
    },
    {
      id: 'infrared_wash', unlockWeek: 102, icon: '🔴', name: 'Varredura Infravermelha (RG Lavado)', shortName: 'INFRA',
      issueId: 'bleached_washed_rg', powerCost: 10,
      rule: 'Luz Infravermelha revela nomes e carimbos apagados com alvejante por baixo do texto!',
      okMsg: 'Nenhuma camada apagada ou rasura química sob a tinta atual.',
      failMsg: 'RG LAVADO COM ALVEJANTE! Carimbo "PROCURADO" antigo apareceu sob a luz infravermelha!',
      reason: 'RG lavado quimicamente com alvejante para apagar registro anterior',
      excuse: 'Deixei meu RG cair na máquina de lavar com água sanitária sem querer!'
    }
  ];

  // --- PAÍSES VIZINHOS FALIDOS (SEMANA 21+ — ALIADOS VS EM GUERRA) ---
  const FOREIGN_COUNTRIES = [
    'Ducado da Fila Infinita',
    'Império do Carimbo Torto',
    'República do Boleto Vencido',
    'Principado da Tinta Seca',
    'Baronato do Café Frio'
  ];

  // --- ERAS POLÍTICAS (A CADA 10 SEMANAS), 4 FRONTEIRAS, TALENTOS DE PRESTÍGIO & CONTRATOS ---
  const POLITICAL_ERAS = [
    { id: 'classic', name: 'Era da Burocracia Clássica', icon: '🏛️', desc: 'Regras tradicionais da República de Burocrátia.', salaryMult: 1, fineMult: 1, queueBonus: 0 },
    { id: 'nuclear', name: 'Era da Paranóia Nuclear', icon: '☢️', desc: 'Tensão atômica: +15% salário, atenção dobrada a saúde e radiação!', salaryMult: 1.15, fineMult: 1.1, queueBonus: 1 },
    { id: 'privatized', name: 'Era da Privatização Total', icon: '💼', desc: 'Tudo é lucro: +40% salário por acerto, MAS +40% nas multas!', salaryMult: 1.4, fineMult: 1.4, queueBonus: 0 },
    { id: 'dictatorship', name: 'Era da Ditadura do Carimbo', icon: '🎖️', desc: 'Fila +2 cidadãos/dia, mas +R$ 15 extra por prisão/abate!', salaryMult: 1.2, fineMult: 1.25, queueBonus: 2 },
    { id: 'anarchy', name: 'Era da Anarquia Fiscal', icon: '🔥', desc: 'Caos econômico: subornos +50% e salários +30%!', salaryMult: 1.3, fineMult: 1.2, queueBonus: 1 }
  ];

  function getPoliticalEra(week) {
    const idx = Math.floor((Math.max(1, week) - 1) / 10);
    const base = POLITICAL_ERAS[idx % POLITICAL_ERAS.length];
    const cycle = Math.floor(idx / POLITICAL_ERAS.length) + 1;
    return {
      ...base,
      displayName: cycle > 1 ? `${base.name} (Ciclo ${cycle})` : base.name
    };
  }

  const FRONTIER_POSTS = [
    { id: 'central', icon: '🏙️', name: 'Posto Central', desc: 'Equilibrado — burocracia clássica e política.', salaryMult: 1, killBonus: 0, beltBonus: 0 },
    { id: 'nuclear', icon: '☢️', name: 'Zona Nuclear', desc: '+20% salário fixo em área de alto risco biológico.', salaryMult: 1.2, killBonus: 5, beltBonus: 0 },
    { id: 'airport', icon: '✈️', name: 'Aeroporto Internacional', desc: '+R$ 5 extras por cada mala triada na esteira!', salaryMult: 1.1, killBonus: 0, beltBonus: 5 },
    { id: 'underworld', icon: '🕳️', name: 'Fronteira do Submundo', desc: '+R$ 25 extras por criminoso neutralizado / suborno!', salaryMult: 1.15, killBonus: 25, beltBonus: 0 }
  ];

  const PRESTIGE_SKILLS = [
    { id: 'slow_clock', icon: '⏱️', name: 'Burocrata Zen', desc: 'Relógio do turno 15% mais lento permanentemente.' },
    { id: 'bm_master', icon: '🕶️', name: 'Barão das Sombras', desc: '+30% lucro no Mercado Negro e -25% risco de batida.' },
    { id: 'gun_master', icon: '🔫', name: 'Pistoleiro Estatal', desc: '+1,2s extras em duelos + 2 balas grátis toda manhã.' },
    { id: 'pol_master', icon: '🏛️', name: 'Articulador Político', desc: 'Ganhos de reputação com todas as 4 facções +50% maiores.' }
  ];

  const WEEKLY_CONTRACTS = [
    { id: 'c_process', type: 'correct', target: 20, reward: 160, title: '📋 Meta de Excelência: 20 cadastros corretos na semana (+R$ 160)' },
    { id: 'c_arrests', type: 'neutralize', target: 3, reward: 210, title: '🚨 Caça-Criminosos: neutralize 3 ameaças com Guarda/Arma/Gás (+R$ 210)' },
    { id: 'c_perfect', type: 'perfect_days', target: 2, reward: 190, title: '🏅 Rigor Absoluto: feche 2 dias com ZERO advertências (+R$ 190)' },
    { id: 'c_bm', type: 'bm_sell', target: 1, reward: 150, title: '🕶️ Contrato do Submundo: conclua 1 venda no Mercado Negro (+R$ 150)' }
  ];

  // --- PLEBISCITO DE LEIS PERMANENTES (A CADA 5 SEMANAS) ---
  const PLEBISCITE_LAWS = [
    {
      id: 'law_overtime',
      title: '📜 LEI DA HORA EXTRA BRUTAL',
      desc: '+30% no salário por cadastro correto, MAS +30% nas multas por erro!',
      pairTitle: '📜 LEI DO ALUGUEL POPULAR',
      pairId: 'law_cheap_rent',
      pairDesc: '-40% no aluguel permanente, MAS +2 cidadãos extras na fila todo dia!'
    },
    {
      id: 'law_iron_fist',
      title: '📜 LEI DA MÃO DE FERRO',
      desc: '+R$ 20 de bônus extra por cada prisão/abate, MAS -10% ☠️ Bandidos todo início de semana!',
      pairTitle: '📜 LEI DA VISTA GROSSA',
      pairId: 'law_blind_eye',
      pairDesc: '+40% nos valores de suborno, MAS -8% 🏛️ Governo todo início de semana!'
    }
  ];

  // --- BOLSA DE VALORES DE BUROCRÁTIA, NPCS RECORRENTES & CONQUISTAS ---
  const STOCK_MARKET_LIST = [
    { id: 'carimbo_sa', name: 'Carimbo S/A', icon: '🏷️', basePrice: 40 },
    { id: 'burocoin', name: 'BuroCoin (Cripto)', icon: '🪙', basePrice: 75 },
    { id: 'mortadela', name: 'Mortadela Futures', icon: '🥪', basePrice: 28 }
  ];

  const RECURRING_NPCS = [
    {
      id: 'jorginho',
      name: 'Jorginho do Carimbo',
      gender: 'M',
      greetings: [
        'E aí, amigão do Guichê 04! Voltei! Desenhei esse RG novo com giz de cera — ficou idêntico, né?!',
        'Oi, chefe! Eu sei que você me barrou semana passada, mas hoje eu trouxe meu RG laminado com fita durex!',
        'Jorginho na área! Prometo que dessa vez eu não escrevi o nome do país errado... acho!'
      ],
      excuse: 'Poxa, amigo! Eu passei a madrugada inteira pintando o selo verde com canetinha!'
    },
    {
      id: 'creuza',
      name: 'Dona Creuza da Fila',
      gender: 'F',
      greetings: [
        'Meu filho, eu tô voltando aqui toda semana só pra ver sua carinha cansada! Aprova a velhinha vai!',
        'Oi, querido! Trouxe bolo de fubá vencido em 1981 e um RG que eu achei no quintal!',
        'Dona Creuza voltou! Se me indeferir de novo eu vou sentar na sua mesa e contar a história da minha vesícula!'
      ],
      excuse: 'Ai meu Deus, na minha idade a gente confunde mesmo o nome do marido com o do prefeito!'
    }
  ];

  const ACHIEVEMENTS_CATALOG = [
    { id: 'survive_w1', icon: '📅', name: 'Sobrevivente da Semana 1', desc: 'Chegue ao Dia 6 sem falir ou enlouquecer.' },
    { id: 'own_house', icon: '🏡', name: 'Adeus Aluguel!', desc: 'Compre sua Casa Própria no fim do dia.' },
    { id: 'second_family', icon: '💍', name: 'Mestre da Logística Conjugal', desc: 'Monte uma Segunda Família secreta no Apartamento B.' },
    { id: 'bm_baron', icon: '🕶️', name: 'Barão do Mercado Negro', desc: 'Lucre vendendo mercadoria clandestina de bilhetes.' },
    { id: 'gas_vip', icon: '☠️', name: 'Cabine Selada', desc: 'Desbloqueie e use a Câmara de Gás Embutida.' },
    { id: 'rat_slayer', icon: '🐀', name: 'Dedetizador do Guichê', desc: 'Espante um rato comedor de documentos na mesa.' },
    { id: 'intern_hero', icon: '👔', name: 'Babá de Estagiário', desc: 'Salve o estagiário do Guichê 05 de aprovar um criminoso.' },
    { id: 'election_rig', icon: '🗳️', name: 'Democracia Criativa', desc: 'Participe de uma Urna Eleitoral no guichê.' },
    { id: 'stock_profit', icon: '📈', name: 'Lobo de Burocrátia', desc: 'Venda ações na Bolsa de Valores de Burocrátia.' },
    { id: 'casino_win', icon: '🎰', name: 'Sortudo da Rinha', desc: 'Ganhe uma aposta no Cassino Clandestino do Porão.' },
    { id: 'opposite_win', icon: '🔀', name: 'Cérebro Invertido', desc: 'Sobreviva a um Dia do Tudo Ao Contrário.' },
    { id: 'prestige_1', icon: '🏆', name: 'Diretor da Fronteira', desc: 'Ative o Modo Prestígio após a Semana 10.' }
  ];

  // --- SISTEMA IMOBILIÁRIO (ATUALIZAÇÕES DA CASA & COMPRA DE CASA PRÓPRIA) ---
  const HOUSE_TIERS = [
    {
      level: 0,
      icon: '🏚️',
      name: 'Kitnet Alugada com Goteira',
      cost: 0,
      rentMult: 1,
      foodMult: 1,
      comfortBonus: 0,
      dailySanity: 0,
      desc: 'Aluguel integral todo dia. A parede mofa só de olhar.'
    },
    {
      level: 1,
      icon: '🛋️',
      name: 'Kitnet Reformada (Sofá & Chuveiro)',
      cost: 220,
      rentMult: 0.85,
      foodMult: 1,
      comfortBonus: 8,
      dailySanity: 5,
      desc: '-15% no aluguel, +8% Conforto diário na família e +5% Sanidade por noite!'
    },
    {
      level: 2,
      icon: '🏡',
      name: 'Casa Própria (Escriturada!)',
      cost: 480,
      rentMult: 0,
      foodMult: 0.9,
      comfortBonus: 12,
      dailySanity: 8,
      desc: 'ALUGUEL ZERO PARA SEMPRE! -10% comida, +12% Conforto diário e +8% Sanidade!'
    },
    {
      level: 3,
      icon: '🏰',
      name: 'Mansão do Burocrata (Piscina & Muro)',
      cost: 850,
      rentMult: 0,
      foodMult: 0.7,
      comfortBonus: 18,
      dailySanity: 12,
      desc: 'Aluguel ZERO, -30% comida/aquecimento, +18% Conforto diário e +12% Saúde/Sanidade!'
    }
  ];

  // --- CONVITES DE ACOMPANHANTES VIP (CURA SAÚDE + SANIDADE MENTAL!) ---
  const ESCORT_PROFILES = [
    { name: 'Madame Valéria', club: 'Boate "Carimbo Quente"', cost: 40, health: 20, sanity: 28, line: 'Vem relaxar depois das 17h, oficial... aqui ninguém pede RG nem protocolo!' },
    { name: 'Lola da Zona B', club: 'Suíte VIP "Sem Fila"', cost: 50, health: 24, sanity: 34, line: 'Tô te esperando com vinho caro e massagem especial pra tirar esse estresse do guichê!' },
    { name: 'Gigi & Amiga', club: 'Clube Noturno "Deferido"', cost: 65, health: 30, sanity: 42, line: 'Pacote duplo pra quem aguentou o expediente inteiro sem surtar. Sigilo 100%!' },
    { name: 'Soraia Secreta', club: 'Motel Estrela Solitária', cost: 45, health: 22, sanity: 30, line: 'Deixa o carimbo em casa hoje — eu cuido da sua saúde física e mental todinha!' }
  ];

  function generateEscortInvite() {
    const p = ESCORT_PROFILES[Math.floor(Math.random() * ESCORT_PROFILES.length)];
    return { ...p, accepted: false };
  }

  // --- FAMÍLIA ALEATÓRIA & MILHÕES DE SITUAÇÕES BIZARRAS ENTRE OS DIAS ---
  const FAMILY_ARCHETYPES = [
    { role: 'Sogra', icon: '👵', gender: 'F', quirk: 'Julga seu salário em voz alta' },
    { role: 'Cunhado Encostado', icon: '🛋️', gender: 'M', quirk: 'Aposta o gás da casa todo mês' },
    { role: 'Tia-Avó', icon: '🧓', gender: 'F', quirk: 'Frita objetos não-comestíveis' },
    { role: 'Avô Conspiracionista', icon: '🕵️', gender: 'M', quirk: 'Acha que o carimbo espiona ele' },
    { role: 'Filho Prodígio', icon: '🧒', gender: 'M', quirk: 'Faz experimentos ilegais na escola' },
    { role: 'Filha Rebelde', icon: '👧', gender: 'F', quirk: 'Picha o muro do Ministério' },
    { role: 'Prima Mística', icon: '🔮', gender: 'F', quirk: 'Cobra taxa de limpeza astral' },
    { role: 'Cônjuge Estressado(a)', icon: '😤', gender: 'F', quirk: 'Exige mínimo de dignidade' },
    { role: 'Tio Desempregado', icon: '🍺', gender: 'M', quirk: 'Dorme na banheira desde 1981' },
    { role: 'Cachorro "Imposto"', icon: '🐕', gender: 'M', fixedName: 'Imposto', quirk: 'Come boletos e sapatos' },
    { role: 'Papagaio "Protocolo"', icon: '🦜', gender: 'M', fixedName: 'Protocolo', quirk: 'Xinga o Ministro na janela' }
  ];

  // Gerador combinatório: 12 ações × 12 objetos × 10 complicações × 10 pedidos = 14.400 × 11 arquétipos × 120 nomes = > 19 milhões de combinações!
  const CRISIS_ACTIONS = [
    'tentou fritar', 'apostou numa rinha de pombos', 'engoliu sem mastigar',
    'vendeu no crediário pro vizinho', 'enfiou no ralo do banheiro', 'usou como travesseiro',
    'tentou subornar o síndico com', 'trocou num beco escuro por', 'escondeu dentro do colchão',
    'queimou sem querer', 'tentou consertar com chiclete', 'jogou pela janela em cima de um guarda'
  ];

  const CRISIS_OBJECTS = [
    'a dentadura reserva', 'o botijão de gás', 'o carnê do aluguel',
    'um pepino gigante suspeito', 'o rádio estatal chiado', 'o último par de meias secas',
    'a panela de pressão herdada', 'um gato de rua raivoso', 'as notas de R$ 37 da feira',
    'o chuveiro elétrico faiscando', 'o retrato oficial do Presidente', 'uma caixa de calmantes vencidos'
  ];

  const CRISIS_COMPLICATIONS = [
    'e o síndico ameaçou chamar a polícia', 'e agora o apartamento cheira a enxofre',
    'e acordou o prédio inteiro às 3h da manhã', 'e quebrou dois dentes no processo',
    'e a vizinha filmou tudo pra ouvidoria', 'e causou um curto-circuito no andar',
    'e começou a chorar em posição fetal', 'e o porteiro cobrou taxa de silêncio',
    'e o médico disse que só dinheiro resolve', 'e jurou fazer greve de fome no sofá'
  ];

  const CRISIS_SOLUTIONS = [
    'precisa de remédio importado urgente', 'exige dinheiro pra comprar outro novo',
    'precisa de uma "taxa de abafamento" pro síndico', 'quer um chá calmante caríssimo',
    'precisa de consulta no veterinário clandestino', 'exige conserto imediato antes que desabe',
    'precisa de advogado de porta de cadeia', 'quer um cobertor elétrico urgente',
    'precisa de pomada radioativa da farmácia', 'exige um banquete de mortadela pra se acalmar'
  ];

  function generateRandomFamily(isSecond = false) {
    const count = isSecond ? (2 + Math.floor(Math.random() * 2)) : (3 + Math.floor(Math.random() * 3));
    const shuffled = [...FAMILY_ARCHETYPES].sort(() => Math.random() - 0.5).slice(0, count);
    return shuffled.map((arch, idx) => {
      const name = arch.fixedName || (arch.gender === 'F'
        ? FIRST_NAMES_F[Math.floor(Math.random() * FIRST_NAMES_F.length)]
        : FIRST_NAMES_M[Math.floor(Math.random() * FIRST_NAMES_M.length)]);
      const rolePrefix = isSecond ? `${arch.role} (Fam. 2)` : arch.role;
      return {
        id: `fam_${isSecond ? '2_' : ''}${idx}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        role: rolePrefix,
        name,
        icon: arch.icon,
        quirk: isSecond ? `Apartamento B · ${arch.quirk}` : arch.quirk,
        comfort: 75 + Math.floor(Math.random() * 20),
        lost: false,
        isSecond
      };
    });
  }

  function generateFamilyCrisis(member, week) {
    const act = CRISIS_ACTIONS[Math.floor(Math.random() * CRISIS_ACTIONS.length)];
    const obj = CRISIS_OBJECTS[Math.floor(Math.random() * CRISIS_OBJECTS.length)];
    const comp = CRISIS_COMPLICATIONS[Math.floor(Math.random() * CRISIS_COMPLICATIONS.length)];
    const sol = CRISIS_SOLUTIONS[Math.floor(Math.random() * CRISIS_SOLUTIONS.length)];
    const cost = 18 + Math.floor(Math.random() * 4) * 12 + (week - 1) * 8;
    return {
      memberId: member.id,
      memberLabel: `${member.icon} ${member.role} ${member.name}`,
      text: `${member.role} ${member.name} ${act} ${obj} ${comp} — e agora ${sol}!`,
      cost,
      resolved: false
    };
  }

  const CIVIC_QUESTIONS = [
    {
      question: 'Qual é o lema oficial da República de Burocrátia?',
      correctHint: 'GLÓRIA AO REGISTRO',
      validReplies: ['"Glória ao Registro!" Tá tatuado até na minha carteira de trabalho.', 'Glória ao Registro! Repito isso todo dia antes de pagar imposto.'],
      spyReplies: ['É... "Glória ao... Carimbo Livre"? Espera, deixa eu colar da mão!', '"Viva a Anarquia Fiscal!" — ops, digo, Glória ao... Documento?']
    },
    {
      question: 'Qual é a cor oficial do Selo da República?',
      correctHint: 'VERDE (★)',
      validReplies: ['Verde com estrela! Igual a cor da esperança que já morreu.', 'Verde! Todo mundo sabe que selo roxo é de gráfica clandestina.'],
      spyReplies: ['Roxo com brilho! Muito mais estiloso, né? ...Por que tá pegando o telefone?', 'Azul piscina? Ou era magenta? Eu quase não olho pro meu RG!']
    },
    {
      question: 'Qual nota bizarra o Ministro da Economia imprimiu este mês?',
      correctHint: 'NOTA DE R$ 37',
      validReplies: ['A maldita nota de R$ 37! Ninguém tem troco pra essa aberração.', 'Nota de R$ 37 — recebi meu salário inteiro nisso!'],
      spyReplies: ['Nota de R$ 100 em ouro puro! ...Não? O que vocês usam aqui mesmo?', 'Dólar burocrático de R$ 12? Juro que moro aqui há anos!']
    }
  ];

  const INVALID_CITIES = [
    { name: 'Cidade Fantasma 404', uf: 'XX' },
    { name: 'Gráfica do Porão', uf: 'GP' },
    { name: 'República do Pepino', uf: 'RP' },
    { name: 'Buraco Negro Fiscal', uf: 'BN' },
    { name: 'Distrito do Nada', uf: 'DN' },
    { name: 'Subsolo do Zé', uf: 'SZ' },
    { name: 'Vila da Fraude Feliz', uf: 'VF' },
    { name: 'Curralinho Clandestino', uf: 'CC' }
  ];

  const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'];

  const VACCINES = [
    'ANTITETÂNICA BUROCRÁTICA',
    'FEBRE DO CARIMBO',
    'GRIPE DO SUBSOLO',
    'PESTE DA FILA 84'
  ];

  // --- PROFISSÕES E EMPREGADORES BIZARROS (REGISTRO SEMANA 2+ / TELEFONE SEMANA 8+) ---
  const EMPLOYERS = [
    { role: 'Embalador de Presunto', company: 'Açougue & Clínica Estética do Zé', phone: '555-0192' },
    { role: 'Atendente Noturno', company: 'Funerária Sorriso Eterno', phone: '555-0666' },
    { role: 'Recepcionista', company: 'Motel Estrela Solitária', phone: '555-0169' },
    { role: 'Operador de Forno', company: 'Crematório Express 24h', phone: '555-0404' },
    { role: 'Cobrador Amigável', company: 'Financeira Quebra-Osso Ltda', phone: '555-0138' },
    { role: 'Cortador de Papel', company: 'Gráfica Estatal da Inflação', phone: '555-0137' },
    { role: 'Estagiário Sênior', company: 'Ministério do Nada', phone: '555-0000' },
    { role: 'Faxineiro de Subsolo', company: 'Hospital Municipal "Boa Sorte"', phone: '555-0911' },
    { role: 'Degustador de Sopa', company: 'Cantina Radioativa Central', phone: '555-0235' },
    { role: 'Vigia de Cemitério', company: 'Jardim do Sossego (Lotado)', phone: '555-0777' },
    { role: 'Domador de Pombos', company: 'Correio Aéreo Clandestino', phone: '555-0314' },
    { role: 'Sommelier de Mortadela', company: 'Empório do Vale-Refeição', phone: '555-0288' },
    { role: 'Técnico em Carimbos', company: 'Oficina do Tinteiro Torto', phone: '555-0144' },
    { role: 'Motorista de Kombi', company: 'Lotação Fantasma da Zona B', phone: '555-0512' },
    { role: 'Fiscal de Fila', company: 'Sindicato do Cansaço Eterno', phone: '555-0888' },
    { role: 'Consultor de Boletos', company: 'Despachante Beco Escuro', phone: '555-0999' }
  ];

  // Gerador combinatório de +21.500 razões estúpidas e ácidas para proibição / entrada garantida de profissões!
  // 16 causas × 16 eventos absurdos × 14 desfechos × 6 tags = 21.504 razões únicas!
  const PROF_REASON_TRIGGERS = [
    'porque o Ministro sonhou ontem que', 'após o Presidente descobrir bêbado que',
    'por ordem da primeira-dama depois que', 'devido a um estudo secreto de 5 minutos provando que',
    'porque o horóscopo estatal alertou que', 'depois de um escândalo no motel revelando que',
    'porque a sogra do Governador jurou que', 'segundo um gráfico desenhado no guardanapo onde',
    'após uma votação de 14 segundos no Senado concluindo que', 'porque faltou café na cantina e alguém gritou que',
    'por pressão do sindicato dos pombos alegando que', 'porque um vidente quântico cobrou R$ 37 pra dizer que',
    'após o cachorro do Ministro latir duas vezes confirmando que', 'porque o estagiário trocou a pasta e escreveu que',
    'por motivo de "segurança estética nacional", já que', 'porque um decreto de 1912 esquecido no banheiro dizia que'
  ];
  const PROF_BAN_CORES = [
    'essa categoria anda respirando ar demais nas filas', 'eles sabem demais sobre o gosto estranho da sopa estatal',
    'estão escondendo notas de R$ 37 dentro dos sapatos', 'olharam feio para a estátua tortinha do Presidente',
    'recusaram aplaudir o aumento de 400% dos deputados', 'cheiram suspeitamente a competência e dignidade',
    'podem contaminar o cartório com bom senso', 'foram vistos rindo durante o hino da burocracia',
    'tentaram pagar imposto usando bom humor em vez de lágrimas', 'estão treinando ratos para carimbar formulários',
    'espalharam o boato de que o aluguel está caro', 'têm cara de quem não gosta de esperar 9 horas em pé',
    'usaram caneta azul em vez de preta no banheiro público', 'ameaçaram abrir uma padaria sem 14 alvarás',
    'estão fazendo concorrência desleal aos políticos', 'causaram inveja no chefe do almoxarifado'
  ];
  const PROF_VIP_CORES = [
    'essa categoria prometeu votar duas vezes no Ministro', 'eles forneceram mortadela grátis para o congresso',
    'o Presidente precisa de favores urgentes dessa profissão', 'eles nunca perguntam de onde vem o dinheiro do cofre',
    'conseguiram consertar a privada do palácio com chiclete', 'aceitaram receber o salário em carimbos vencidos',
    'são os únicos que ainda aguentam o cheiro do subsolo', 'doaram 3 caixas de calmantes pro gabinete presidencial',
    'prometeram não contar o que viram no motel na terça-feira', 'pagaram a "taxa de simpatia" em notas novinhas',
    'ganharam o sorteio da rifa oficial do Ministério', 'elogiarem a peruca nova do Secretário da Fazenda',
    'trouxeram café quente que não brilha no escuro', 'foram declarados "patrimônio duvidoso da nação"',
    'deram desconto de 90% pra sogra do Prefeito', 'sabem esconder qualquer problema embaixo do tapete'
  ];
  const PROF_REASON_ENDINGS = [
    '— cumpra sem questionar!', '— quem reclamar leva multa dupla!', '— ordem irrecorrível até meia-noite!',
    '— aprovado por unanimidade no bar da esquina!', '— Glória ao Registro e à falta de noção!',
    '— o Ministério não aceita choro nem recurso!', '— decreto assinado com tinta de pastel!',
    '— válido enquanto o Ministro lembrar disso!', '— sujeito a mudança se chover!',
    '— a lógica está oficialmente suspensa hoje!', '— parabéns aos envolvidos!',
    '— leia duas vezes antes de carimbar!', '— fonte: vozes da cabeça do governo.',
    '— rigor absoluto no Guichê!'
  ];
  const PROF_REASON_TAGS = ['', ' (OFICIAL)', ' (URGENTE)', ' (IRRECORRÍVEL)', ' (DECRETO BÊBADO)', ' (SIGILO ZERO)'];

  function generateProfessionReason(isBan, seed) {
    const p = (arr, mult) => arr[Math.abs(seed * mult + Math.floor(Math.random() * arr.length)) % arr.length];
    const cores = isBan ? PROF_BAN_CORES : PROF_VIP_CORES;
    return `${p(PROF_REASON_TRIGGERS, 3)} ${p(cores, 7)} ${p(PROF_REASON_ENDINGS, 11)}${p(PROF_REASON_TAGS, 5)}`;
  }

  function getDailyProfessionDecree(dayNumber) {
    const total = EMPLOYERS.length;
    const offset = (dayNumber * 5 + 3) % total;
    const bannedRoles = [
      EMPLOYERS[offset % total].role,
      EMPLOYERS[(offset + 4) % total].role
    ];
    const vipRoles = [
      EMPLOYERS[(offset + 8) % total].role,
      EMPLOYERS[(offset + 12) % total].role
    ];
    return {
      bannedRoles,
      vipRoles,
      banReason: generateProfessionReason(true, dayNumber),
      vipReason: generateProfessionReason(false, dayNumber + 17)
    };
  }

  const PHONE_STORIES_VALID = [
    'Alô? {name}?! Trabalha aqui sim! Ontem quase perdeu três dedos na máquina e mesmo assim bateu o ponto pra não perder o vale-mortadela. Pode aprovar!',
    'Ah, o(a) {name}! Infelizmente ainda é nosso funcionário(a). Dormiu no depósito de caixões semana passada, mas entrega tudo no prazo. Confirmado!',
    'Sim, {name} trabalha aqui na {company}! Inclusive se puder devolver ele(a) rápido, tem um cliente reclamando de um "cheiro estranho" no quarto 12.',
    'Confirmado! {name} é nosso melhor funcionário — o único que sobreviveu ao almoço de terça-feira sem ir pro pronto-socorro.',
    'Trabalha aqui sim! {name} é discreto(a), nunca pergunta de onde vem a carne e aceita receber em notas de R$ 37. Tudo certo!'
  ];

  const PHONE_STORIES_FAKE = [
    'QUEM?! {name}?! Foi demitido(a) ontem por tentar leiloar o rim do gerente durante o expediente! NÃO trabalha mais aqui!',
    '{name} na {company}?! Nunca pisou aqui! A última pessoa com esse nome que apareceu tentou roubar nossos carimbos e o extintor!',
    'Ha! {name}?! Mandamos embora semana passada depois que descobrimos o que ele(a) fazia com os pepinos no estoque. Demitido(a) por justa causa!',
    'NEGATIVO! {name} foi chutado(a) daqui depois de vender "atestados de óbito falsos" pros próprios clientes. Fraude pura!',
    'Que piada! {name} não trabalha aqui desde 1981 — saiu correndo levando o caixa e a dentadura do contador. Pode indeferir!'
  ];

  const PURPOSES = [
    { id: 'renovacao', label: 'RENOVAÇÃO DE CADASTRO', needsTax: false },
    { id: 'endereco', label: 'MUDANÇA DE ENDEREÇO', needsTax: false },
    { id: 'existencia', label: 'ATESTADO DE EXISTÊNCIA', needsTax: false },
    { id: 'respirar', label: 'LICENÇA PARA RESPIRAR (ZONA B)', needsTax: false },
    { id: 'obito_prev', label: 'CERTIDÃO DE ÓBITO PREVENTIVA', needsTax: false },
    { id: 'alvara_cama', label: 'ALVARÁ DE BARULHO NOTURNO', needsTax: false },
    { id: 'posse_pau', label: 'REGISTRO DE PAU DE SELFIE (1984)', needsTax: false },
    { id: 'pensao', label: 'PENSÃO CONJUGAL', needsTax: false, requiresMarried: true },
    { id: 'firma', label: 'ABERTURA DE FIRMA', needsTax: true },
    { id: 'certidao', label: 'CERTIDÃO OFICIAL', needsTax: true }
  ];

  // Gerador combinatório de +24.000 finalidades bizarras de registro (20 × 20 × 15 × 4 = 24.000!)
  const WEIRD_PURPOSE_PREFIXES = [
    'LICENÇA PARA', 'ALVARÁ DE', 'ATESTADO DE', 'CERTIDÃO PREVENTIVA DE',
    'PERMISSÃO ESPECIAL PARA', 'REGISTRO OFICIAL DE', 'AUTORIZAÇÃO PROVISÓRIA DE', 'DECLARAÇÃO JURADA DE',
    'PROTOCOLO URGENTE DE', 'HABITE-SE PARA', 'ISENÇÃO DE IMPOSTO SOBRE', 'REQUERIMENTO DE',
    'CADASTRO DE POSSE DE', 'PASSAPORTE INTERNO PARA', 'GUIA DE TRANSPORTE DE', 'TERMO DE RESPONSABILIDADE POR',
    'CONCESSÃO ESTADUAL DE', 'PEDIDO DE ANISTIA PARA', 'CREDENCIAL VIP DE', 'LAUDO TÉCNICO DE'
  ];

  const WEIRD_PURPOSE_TOPICS = [
    'RESPIRAR NA ZONA B', 'BARULHO NOTURNO NA CAMA', 'CHORAR EM VIA PÚBLICA', 'CRIAR POMBOS ESPIÕES',
    'FRITAR PEPINOS SUSPEITOS', 'EXISTÊNCIA DUVIDOSA', 'DORMIR NA BANHEIRA', 'FUGIR DO SÍNDICO',
    'VENDER MORTADELA CLANDESTINA', 'RECLAMAR DO MINISTRO', 'USAR DENTADURA EMPRESTADA', 'ESCONDER NOTAS DE R$ 37',
    'TOMAR CAFÉ RADIOATIVO', 'MENTIR NO CARNÊ', 'CORRER DO AGIOTA', 'CARREGAR MALA SUSPEITA',
    'APOSTAS EM RINHA DE BARATAS', 'TRABALHAR SEM SALÁRIO', 'OLHAR FEIO PRO GUARDA', 'SONEGAR COM CARINHO'
  ];

  const WEIRD_PURPOSE_MODIFIERS = [
    '(SETOR 4-B)', '(APÓS AS 22H)', '(SEM TESTEMUNHAS)', '(COM 3 FIADORES)', '(USO RECREATIVO)',
    '(MODO SIGILOSO)', '(ATÉ 1989)', '(EM JEJUM)', '(SEM NOTA FISCAL)', '(RISCO MODERADO)',
    '(ZONA TÓXICA)', '(CATEGORIA VIP)', '(TEMPO INDETERMINADO)', '(COM DESCONTO)', '(USO PESSOAL)'
  ];

  const WEIRD_PURPOSE_SUFFIXES = ['', ' · VIA 1', ' · URGENTE', ' · PROVISÓRIO'];

  function generateWeirdPurpose() {
    const p = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return {
      id: 'weird',
      label: `${p(WEIRD_PURPOSE_PREFIXES)} ${p(WEIRD_PURPOSE_TOPICS)} ${p(WEIRD_PURPOSE_MODIFIERS)}${p(WEIRD_PURPOSE_SUFFIXES)}`,
      needsTax: false
    };
  }

  const WANTED_LIST = [
    'Osvaldo Queiroz',
    'Valéria Lacerda',
    'Nelson Siqueira',
    'Anselmo Vargas'
  ];

  // --- CATÁLOGO DE FERRAMENTAS & UPGRADES (PREÇOS SALGADOS) ---
  const SHOP_CATALOG = [
    {
      id: 'xray',
      name: '☢️ Scanner Raio-X',
      cost: 180,
      autoDay: 11,
      desc: 'Instalado na Semana 3 (Dia 11) ou compre já! Vê tudo por baixo da roupa — armas, dinamite ou "próteses" curiosas.'
    },
    {
      id: 'gun_drawer',
      name: '🔫 Gaveta do Revólver',
      cost: 160,
      autoDay: 11,
      desc: 'Instalado na Semana 3 (Dia 11) ou compre já! Gaveta secreta com Revólver Cal. 38 (3 balas) contra criminosos armados.'
    },
    {
      id: 'uv',
      name: '🔦 Lâmpada UV',
      cost: 145,
      autoDay: 16,
      desc: 'Instalado na Semana 4 (Dia 16) ou compre já! Revela marcas d’água ocultas no RG e tinta invisível nos bilhetes!'
    },
    {
      id: 'scale',
      name: '⚖️ Balança de Piso',
      cost: 120,
      autoDay: 21,
      desc: 'Instalado na Semana 5 (Dia 21) ou compre já! Pesa o cidadão no guichê e compara com o RG.'
    },
    {
      id: 'luggage',
      name: '💼 Inspeção de Mala',
      cost: 95,
      autoDay: 26,
      desc: 'Instalado na Semana 6 (Dia 26) ou compre já! Vasculha malas de cidadãos em busca de contrabando e itens.'
    },
    {
      id: 'fingerprint',
      name: '🧬 Leitor de Digitais',
      cost: 220,
      autoDay: 31,
      desc: 'Instalado na Semana 7 (Dia 31) ou compre já! Compara a digital ao vivo com o RG para pegar impostores.'
    },
    {
      id: 'phone',
      name: '☎️ Telefone de Verificação',
      cost: 135,
      autoDay: 36,
      desc: 'Instalado na Semana 8 (Dia 36) ou compre já! Liga para o trabalho declarado no Formulário para confirmar o emprego.'
    },
    {
      id: 'height_ruler',
      name: '📐 Régua de Altura (Parede)',
      cost: 155,
      autoDay: 41,
      desc: 'Instalado na Semana 9 (Dia 41) ou compre já! Compara a altura na parede com a Altura do RG.'
    },
    {
      id: 'thermometer',
      name: '🌡️ Termômetro Infravermelho',
      cost: 210,
      autoDay: 46,
      desc: 'Instalado na Semana 10 (Dia 46) ou compre já! Mede temperatura (>38,5°C = Quarentena obrigatória!).'
    },
    {
      id: 'polygraph',
      name: '🎙️ Polígrafo de Interrogatório',
      cost: 250,
      autoDay: 51,
      desc: 'Instalado na Semana 11 (Dia 51) ou compre já! Painel com perguntas prontas e agulha detectora de mentiras!'
    },
    {
      id: 'muzak',
      name: '🎶 Som Ambiente Estatal',
      cost: 240,
      autoDay: null,
      desc: 'Toca música de elevador horrível na fila, reduzindo em 45% a perda de paciência dos cidadãos.'
    },
    {
      id: 'spy_radar',
      name: '📡 Escuta do Serviço Secreto',
      cost: 310,
      autoDay: null,
      desc: 'Pisca um alerta no botão 🕵️ CÍVICO sempre que um possível espião infiltrado entra no guichê!'
    },
    {
      id: 'radioactive_coffee',
      name: '☕ Café Radioativo',
      cost: 130,
      autoDay: null,
      desc: 'Reduz em 35% a velocidade do relógio do expediente. Seu coração bate a 200bpm, mas rende mais.'
    },
    {
      id: 'turbo_stamp',
      name: '⚡ Carimbador Turbo',
      cost: 190,
      autoDay: null,
      desc: 'Mantém a bandeja aberta e libera atalhos [1] DEFERIDO / [2] INDEFERIDO.'
    },
    {
      id: 'desk_pet',
      name: '🐕 Mascote "Imposto" (Alerta)',
      cost: 290,
      autoDay: null,
      desc: 'Cãozinho de mesa que rosna (*GRRRR!*) avisando quando um fraudador ou espião entra no guichê!'
    },
    {
      id: 'armored_glass',
      name: '🛡️ Vidro Blindado',
      cost: 280,
      autoDay: null,
      desc: 'Proteção total contra mafiosos violentos. Reduz dano de tiros e impede quebra do vidro.'
    },
    {
      id: 'gas_chamber',
      name: '☠️ Câmara de Gás na Cabine',
      cost: 340,
      autoDay: null,
      reqGovRep: 65,
      desc: 'EXIGE 🏛️ GOVERNO ≥ 65%. Tranca a cabine e libera gás verde contra terroristas, rebeldes e criminosos armados (2 cargas inclusas)!'
    },
    {
      id: 'tactical_shotgun',
      name: '🔫 Escopeta Tática Estatal',
      cost: 390,
      autoDay: null,
      reqGovRep: 80,
      desc: 'EXIGE 🏛️ GOVERNO ≥ 80%. Substitui o .38: +1,8s extras em duelos/atentados e bônus de +R$ 50 por ameaça neutralizada!'
    }
  ];

  // --- CONSUMÍVEIS REPETÍVEIS DA LOJA ---
  const CONSUMABLES_CATALOG = [
    { id: 'ammo', name: '🔫 Munição (+3 Balas)', cost: 45, desc: 'Recarrega o Revólver / Escopeta da gaveta.' },
    { id: 'gas_canister', name: '🧪 Cilindro de Gás (+2 Cargas)', cost: 65, desc: 'Recarrega a Câmara de Gás Embutida da cabine.' },
    { id: 'ink', name: '🖋️ Refil de Tinta (+12 Carimbos)', cost: 40, desc: 'Recarrega a almofada dos carimbos (Semana 22+).' },
    { id: 'medkit', name: '🩹 Kit Médico (+40 Saúde)', cost: 55, desc: 'Tapa buracos de bala e arranhões de vidro.' },
    { id: 'sedative', name: '💊 Calmante Estatal (+40 Sanidade)', cost: 45, desc: 'Faz você esquecer o que viu na mala do último cidadão.' }
  ];

  // --- EVENTOS SURPRESA DO DIA (CAOS ESTATAL) ---
  const DAILY_EVENTS = {
    normal: {
      id: 'normal',
      badge: '',
      title: 'EXPEDIENTE PADRÃO',
      desc: 'Nenhuma catástrofe extra anunciada hoje (além das habituais).'
    },
    blackout: {
      id: 'blackout',
      badge: '🌑 APAGÃO',
      title: '🌑 APAGÃO NO CARTÓRIO!',
      desc: 'A luz da mesa caiu! Mova o cursor (lanterna) ou ligue a Luz UV para enxergar os documentos.'
    },
    guard_strike: {
      id: 'guard_strike',
      badge: '🪧 GREVE DA GUARDA',
      title: '🪧 GREVE DA GUARDA!',
      desc: 'A Guarda cruzou os braços! O botão 🚨 está fora do ar — se um criminoso sacar a arma, use o REVÓLVER [G]!'
    },
    audit_day: {
      id: 'audit_day',
      badge: '📋 VISITA DO MINISTRO',
      title: '📋 VISITA DO MINISTRO!',
      desc: 'Auditoria ao vivo: cada cadastro correto paga +R$ 15, mas multas por erro custam O DOBRO!'
    },
    overtime_rush: {
      id: 'overtime_rush',
      badge: '🔥 MUTIRÃO',
      title: '🔥 MUTIRÃO DA BUROCRACIA!',
      desc: '+3 cidadãos extras na fila hoje, mas o Ministério paga +R$ 5 de bônus extra por cadastro correto!'
    },
    opposite_day: {
      id: 'opposite_day',
      badge: '🔀 AO CONTRÁRIO!',
      title: '🔀 DECRETO BÊBADO: DIA DO TUDO AO CONTRÁRIO!',
      desc: 'HOJE AS REGRAS ESTÃO INVERTIDAS! Carimbe DEFERIDO em quem tem FRAUDE e INDEFERIDO em quem está VÁLIDO!'
    },
    hyperinflation: {
      id: 'hyperinflation',
      badge: '💸 CARIMBO-DÓLAR 2×',
      title: '💸 HIPERINFLAÇÃO: TROCA PARA CARIMBO-DÓLAR!',
      desc: 'O Banco Central aboliu a nota de R$ 37 hoje! Salários e multas estão DOBRADOS (2×) durante todo o turno!'
    }
  };

  function rollDailyEvent(dayNumber) {
    if (dayNumber <= 1) return DAILY_EVENTS.normal;
    if (dayNumber === 3) return DAILY_EVENTS.guard_strike;
    if (dayNumber >= 86 && dayNumber % 7 === 0) return DAILY_EVENTS.opposite_day;
    if (dayNumber >= 66 && dayNumber % 9 === 0) return DAILY_EVENTS.hyperinflation;
    const roll = Math.random();
    if (roll < 0.34) return DAILY_EVENTS.normal;
    if (roll < 0.52) return DAILY_EVENTS.blackout;
    if (roll < 0.7) return DAILY_EVENTS.guard_strike;
    if (roll < 0.85) return DAILY_EVENTS.audit_day;
    return DAILY_EVENTS.overtime_rush;
  }

  function rollSecondEvent(dayNumber, primaryId) {
    if (dayNumber < 76) return null; // Semana 16+: Duplo Evento!
    const pool = [DAILY_EVENTS.blackout, DAILY_EVENTS.guard_strike, DAILY_EVENTS.audit_day, DAILY_EVENTS.overtime_rush]
      .filter(e => e.id !== primaryId);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // --- PERGUNTAS PRONTAS DO POLÍGRAFO (SEMANA 11+ OU LOJA) ---
  const POLYGRAPH_QUESTIONS = [
    {
      id: 'origin',
      label: '1. Seus documentos são 100% originais?',
      truthReplies: [
        'Com certeza, oficial! Enfrentei 14 horas de fila no cartório só pra tirar isso.',
        'Sim! O papel tá até cheirando a mofo estatal original.'
      ],
      lieReplies: [
        'Cl-claro que são! ...Quer dizer, meu primo trabalha numa gráfica, mas não tem nada a ver!',
        'Óbvio! Por que esse ponteiro tá pulando desse jeito? Essa máquina tá com defeito!'
      ]
    },
    {
      id: 'intent',
      label: '2. Qual é sua real intenção em Burocrátia?',
      truthReplies: [
        'Só pagar imposto, sofrer em silêncio e voltar pra casa vivo.',
        'Resolver esse registro antes que inventem mais uma taxa amanhã.'
      ],
      lieReplies: [
        'Turismo... é... visitar os buracos da estrada! Juro que não vou aplicar golpe nenhum!',
        'Vim só "visitar um amigo"... que por acaso imprime notas de R$ 37 no porão.'
      ]
    },
    {
      id: 'hiding',
      label: '3. Você está escondendo algo ilegal?',
      truthReplies: [
        'Só a vontade de chorar e uma marmita azeda de ontem.',
        'Nada! Nem troco pro ônibus eu tenho escondido.'
      ],
      lieReplies: [
        'Eu?! Jamais! Esse suor escorrendo é só... alergia a carimbo!',
        'Depende do que o senhor considera "ilegal"... mas juro que não é meu!'
      ]
    },
    {
      id: 'identity',
      label: '4. Você é mesmo a pessoa deste documento?',
      truthReplies: [
        'Infelizmente sim, nasci com essa cara cansada mesmo.',
        'Sou eu! Pode conferir até as cicatrizes da fila do INSS.'
      ],
      lieReplies: [
        'S-sim! Eu só... mudei o corte de cabelo, a altura e a voz desde ontem!',
        'Com certeza! E se eu errar minha própria data de nascimento é por nervosismo!'
      ]
    },
    {
      id: 'bribe_rebels',
      label: '5. Tem ligação com fraudadores ou rebeldes?',
      truthReplies: [
        'Deus me livre! Mal tenho energia pra reclamar do síndico.',
        'Nenhuma! Sou um cidadão obediente e sem esperança.'
      ],
      lieReplies: [
        'Rebeldes? Que absurdo! *cof* Viva a... digo, Glória ao Registro!',
        'Nunca ouvi falar! Por que a agulha quase rasgou o papel?!'
      ]
    }
  ];

  // --- COLECIONÁVEIS / OBJETOS ANIMADOS PARA COLOCAR NA MESA ---
  const DESK_TRINKETS = [
    { id: 'flower_pot', icon: '🪴', name: 'Vasinho de Flor', quip: 'Única coisa viva no Guichê 04 — balança feliz mesmo com gás tóxico.' },
    { id: 'photo_frame', icon: '🖼️', name: 'Porta-Retratos da Família', quip: 'Foto dos seus parentes no apartamento. Lembre-se por quem você sofre!' },
    { id: 'duck', icon: '🦆', name: 'Pato de Borracha', quip: '*QUACK!* Ele julga cada carimbo que você dá.' },
    { id: 'trophy', icon: '🏆', name: 'Troféu de Plástico', quip: 'Prêmio "Oficial do Dia" (já veio rachado do almoxarifado).' },
    { id: 'cactus', icon: '🌵', name: 'Cacto Burocrático', quip: 'Sobrevive sem água, luz ou aumento — igual a você.' },
    { id: 'rebel_pin', icon: '✊', name: 'Broche Rebelde', quip: 'Lembrança da Ordem Sem Carimbo. Esconda se o Ministro aparecer!' },
    { id: 'bullet', icon: '🔫', name: 'Cápsula .38 Dourada', quip: 'Recordação do seu primeiro tiroteio no Guichê 04.' },
    { id: 'candle', icon: '🕯️', name: 'Vela Preta Usada', quip: 'Afasta auditoria surpresa... mas deixa cheiro de enxofre.' },
    { id: 'skull', icon: '💀', name: 'Mini Crânio do Tio Valdir', quip: 'Confiscado na mala. Excelente peso de papel!' },
    { id: 'pickle', icon: '🥒', name: 'Pote de Pepino', quip: 'Presente suspeito de um cidadão que ficou feliz demais.' },
    { id: 'radio', icon: '📻', name: 'Rádio Estatal Chiado', quip: '*chiado* "...economia cresce -42% e o Presidente comemora..."' },
    { id: 'medal', icon: '🏅', name: 'Medalha de Latão', quip: 'Honraria da República de Burocrátia. Enferruja só de olhar.' }
  ];

  // --- NOTÍCIAS ALEATÓRIAS DE POLÍTICOS INCOMPETENTES (REPÚBLICA DE BUROCRÁTIA) ---
  const STUPID_POLITICS_NEWS = [
    'PRESIDENTE INAUGURA PONTE SEM RIO E PROMETE "CAVAR O RIO NO PRÓXIMO MANDATO".',
    'MINISTRO DA ECONOMIA IMPRIME NOTAS DE R$ 37 PARA "CONFUNDIR A INFLAÇÃO".',
    'PARLAMENTO APROVA IMPOSTO SOBRE RESPIRAÇÃO EM AMBIENTES FECHADOS (COBRANÇA POR PULMÃO).',
    'PREFEITO MANDA PINTAR BURACOS DA ESTRADA DE VERDE PARA PARECEREM JARDINS.',
    'GOVERNO VENDE O ÚLTIMO NAVIO DA MARINHA PARA COMPRAR 400 MIL CARIMBOS SEM TINTA.',
    'MINISTÉRIO DA SAÚDE RECOMENDA "NÃO ADOECER" APÓS FECHAR O ÚLTIMO HOSPITAL DO PAÍS.',
    'SENADO VOTA 14 HORAS E DECIDE MUDAR A TERÇA-FEIRA PARA QUINTA-FEIRA "POR ECONOMIA DE ENERGIA".',
    'BANCO CENTRAL PERDE A CHAVE DO COFRE E DECLARA FERIADO BANCÁRIO DE 6 MESES.',
    'GOVERNO CRIA MINISTÉRIO DO COMBATE À BUROCRACIA COM 12 FORMULÁRIOS PARA ABRIR RECLAMAÇÃO.',
    'DEPUTADOS APROVAM AUMENTO DE 400% NO PRÓPRIO SALÁRIO PARA "DAR EXEMPLO DE PROSPERIDADE".',
    'EXÉRCITO DE BUROCRÁTIA COMPRA SUBMARINO QUE NÃO PODE MOLHAR POR FALTA DE VERBA.',
    'GOVERNO PROÍBE POBREZA POR DECRETO; QUEM CONTINUAR POBRE LEVA MULTA DE R$ 500.',
    'PRESIDENTE PROÍBE A GRAVIDADE ACIMA DO 3º ANDAR PARA ECONOMIZAR EM ELEVADORES.',
    'APÓS APAGÃO NACIONAL, MINISTRO SUGERE QUE A POPULAÇÃO "DURMA MAIS CEDO E PARE DE CHORAR".',
    'PREFEITURA ASFALTA O RIO PRINCIPAL PARA "RESOLVER O TRÂNSITO E AS ENCHENTES DE UMA VEZ".',
    'CHANCELER DECLARA GUERRA A UM PAÍS QUE NÃO EXISTE E PERDE POR W.O. NO MESMO DIA.'
  ];

  // --- GERADOR DE +100.000 REPORTAGENS ICÔNICAS, BURRAS, LOCAIS & MENSAGENS ESCONDIDAS ---
  // 1) Política Estúpida: 16 × 14 × 14 × 12 = 37.632 reportagens únicas
  const POL_ACTORS = [
    'Presidente de Burocrátia', 'Ministro da Economia', 'Secretário do Carimbo', 'Prefeito da Capital',
    'Senado Federal', 'Deputado da Base', 'Ministro da Saúde', 'Chanceler do Tesouro',
    'Comitê de Obras Inacabadas', 'Diretor da Gráfica Estatal', 'Ministro dos Transportes', 'Vereador do Bairro 04',
    'Conselho de Taxas Criativas', 'Ministro da Energia', 'Chefe da Ouvidoria Surda', 'Assessor Especial do Nada'
  ];
  const POL_VERBS = [
    'inaugura com festa', 'aprova imposto urgente sobre', 'proíbe por decreto imediato', 'vende em leilão secreto',
    'substitui toda a frota por', 'contrata 400 parentes para cuidar de', 'declara feriado nacional para celebrar',
    'gasta R$ 90 milhões tentando consertar com fita isolante', 'promete entregar até 2099', 'confunde no discurso ao vivo',
    'instala pedágio obrigatório dentro de', 'tenta privatizar no crediário', 'manda pintar de verde-bandeira', 'exige 14 vias autenticadas para'
  ];
  const POL_TARGETS = [
    'uma ponte sem rio', 'a gravidade acima do 3º andar', 'o oxigênio respirado em filas', 'notas oficiais de R$ 37',
    'o buraco principal da avenida', 'um submarino que não pode molhar', 'o estoque de carimbos sem tinta',
    'a terça-feira (agora chamada quinta)', 'o café radioativo da cantina', 'os pombos do pátio central',
    'a fila de 12 quilômetros do INSS', 'o último hospital sem telhado', 'a dentadura reserva do tesoureiro',
    'a chuva que cai sem autorização prévia'
  ];
  const POL_EXCUSES = [
    'para "confundir a inflação internacional".', 'alegando que "o povo gosta de emoção".',
    'e imediatamente aumenta o próprio salário em 400%.', 'enquanto culpa a oposição pelo sol quente.',
    'sob aplausos de 3 assessores pagos em mortadela.', 'mas perde a chave do cofre durante a cerimônia.',
    'e promete criar um ministério só para estudar o erro.', 'garantindo que "pior do que tá, ainda dá pra ficar".',
    'antes de fugir pela porta dos fundos do palácio.', 'e manda multar quem rir da coletiva de imprensa.',
    'citando um gráfico desenhado de cabeça para baixo.', 'e declara vitória absoluta contra a lógica.'
  ];

  // 2) Plantão da Nossa Cidade: 16 × 14 × 14 × 12 = 37.632 notícias locais únicas
  const CITY_LOCATIONS = [
    'Bairro do Guichê 04', 'Vila do Carimbo Torto', 'Buraco do Imposto', 'Porto da Fila Infinita',
    'Praça do Boleto Vencido', 'Subsolo do Cartório Central', 'Beco da Sonegação', 'Lagoa da Dentadura',
    'Morro do Despachante', 'Encruzilhada do INSS', 'Brejo da Propina', 'Serra do Café Frio',
    'Vala do Estagiário', 'Pântano do Atestado', 'Ilha do Suborno', 'Avenida das 14 Vias'
  ];
  const CITY_EVENTS = [
    'acorda coberto de formulários vencidos após explosão de arquivo',
    'registra engarrafamento de 8 horas causado por um pato de borracha',
    'fica sem luz depois que o síndico ligou 14 chuveiros no mesmo fio',
    'inaugura semáforo que só fica vermelho "por disciplina cívica"',
    'descobre túnel clandestino ligando a padaria à gráfica de selos',
    'sofre invasão de pombos treinados para roubar notas de R$ 37',
    'tem o asfalto recém-pintado derretido pela primeira garoa do mês',
    'organiza campeonato de quem aguenta mais horas em pé sem desmaiar',
    'interdita o bueiro principal após acharem um sofá e um despachante lá dentro',
    'comemora 12 dias seguidos sem nenhum prédio municipal cair inteiro',
    'registra fila tão grande que o último cidadão já está em outro país',
    'sofre falta de água e prefeitura sugere "tomar banho de carimbo"',
    'elege um cachorro vira-lata como fiscal honorário do ponto de ônibus',
    'descobre que o relógio da praça está atrasado desde 1974'
  ];
  const CITY_REACTIONS = [
    'Moradores protestam batendo boletos na janela', 'A Guarda apareceu, pediu propina e foi almoçar',
    'Comerciantes aproveitaram para dobrar o preço do pastel', 'O prefeito disse que "é tudo culpa do clima"',
    'Vizinhos culparam o oficial do Guichê 04 sem motivo', 'Um advogado porta-de-cadeia já abriu filial no local',
    'Ninguém se surpreendeu e todos voltaram para a fila', 'O jornal local tentou entrevistar alguém, mas cobraram taxa',
    'Uma tia-avó tentou resolver fritando o problema na frigideira', 'A ouvidoria prometeu responder até a próxima encarnação',
    'Um fiscal multou o buraco por falta de alvará', 'Turistas estrangeiros acharam que era atração temática',
    'O sindicato decretou pausa de 3 dias para café frio', 'A Defesa Civil distribuiu guarda-chuvas furados'
  ];
  const CITY_OUTCOMES = [
    'e o caos segue dentro da normalidade estatal.', 'enquanto a taxa municipal subiu R$ 15 só por precaução.',
    'e ninguém sabe onde foi parar o orçamento da obra.', 'mas o trânsito só piorou depois da "solução".',
    'gerando mais 4 formulários obrigatórios para quem mora lá.', 'e a prefeitura pediu aplausos pela agilidade.',
    'transformando o local no novo ponto turístico da miséria.', 'até que alguém roube a placa de inauguração.',
    'e os moradores agora cobram pedágio do próprio carteiro.', 'com previsão de conserto para nunca.',
    'deixando o Ministro orgulhoso da eficiência nacional.', 'e o cachorro local foi promovido a chefe de setor.'
  ];

  // 3) Bizarrices & Coluna Social: 14 × 14 × 14 × 10 = 27.440 notas engraçadas únicas
  const ODD_SUBJECTS = [
    'Aposentado de 89 anos', 'Estagiário não-remunerado', 'Dono de motel clandestino', 'Cartomante quântica do beco',
    'Agiota com coração mole', 'Cunhado profissional', 'Mágico demitido do circo', 'Fiscal disfarçado de samambaia',
    'Padeiro suspeito da esquina', 'Colecionador de dentaduras', 'Sonegador campeão estadual', 'Síndico autoritário',
    'Motoqueiro sem placa', 'Vendedor de pepinos importados'
  ];
  const ODD_ACTIONS = [
    'tenta pagar o aluguel usando', 'é flagrado tentando cruzar a fronteira carregando',
    'abre processo contra o governo exigindo', 'inventa esquema milionário envolvendo',
    'causa tumulto no cartório ao tentar registrar', 'vende no crediário para o vizinho',
    'esquece no balcão do Guichê 04', 'tenta subornar a Guarda oferecendo',
    'ganha prêmio municipal por cozinhar', 'foge pela janela do banheiro levando',
    'troca toda a herança da família por', 'monta curso online ensinando a falsificar',
    'é barrado no Raio-X por esconder na calça', 'aparece no jornal chorando porque perdeu'
  ];
  const ODD_OBJECTS = [
    '14 quilos de mortadela duvidosa', 'um carimbo falsificado feito de batata', 'um atestado de óbito preventivo',
    'uma coleção de notas de R$ 37', 'um pepino gigante com suspeita de contrabando', 'o retrato oficial do Ministro de ponta-cabeça',
    'uma panela de pressão cheia de boletos', 'um papagaio que xinga autoridades', 'três passaportes escritos a lápis',
    'um manual de normas rasgado', 'um frasco de tinta invisível vencida', 'um revólver de plástico enferrujado',
    'um carnê de 1972 com juros de 9000%', 'uma mala com fundo falso cheia de meias furadas'
  ];
  const ODD_ENDINGS = [
    'e jura que "foi apenas um mal-entendido".', '— advogado pede absolvição por "excesso de criatividade".',
    'e promete voltar amanhã na fila do Guichê 04!', 'mas conseguiu desconto pagando em dinheiro vivo.',
    'deixando até o polígrafo sem palavras.', 'e virou exemplo no boletim do Ministério.',
    '— vizinhos dizem que já esperavam por isso.', 'antes de ser expulso pelo cão farejador.',
    'e agora vende o curso "Como Sobreviver em Burocrátia".', 'provando que o fundo do poço tem porão.'
  ];

  // 4) Mensagens Escondidas nos Classificados para o Oficial do Guichê 04!
  const SECRET_PAPER_MESSAGES = [
    {
      disguise: 'CLASSIFICADOS: Vende-se Gaita Usada, Lâmpada Quebrada, Óculos, Rádio, Inox, Armário... (leia as iniciais!)',
      decoded: '🕵️ MENSAGEM OCULTA DA RESISTÊNCIA: "GLÓRIA" É MENTIRA — hoje há agentes infiltrados na fila. Escolha bem de que lado você está!'
    },
    {
      disguise: 'ERRATA Nº 04: Onde se lê "Café fresquinho", leia-se "Olhe bem atrás dos cartões de serviço hoje".',
      decoded: '🤫 RECADO ANÔNIMO: Quando escorregar um cartão de serviço na sua mesa, clique em VIRAR e acenda a Luz UV!'
    },
    {
      disguise: 'AVISO DO SÍNDICO (PÁG. 7): "Gato preto no corredor 04. Não confie em quem sorri oferecendo café caro."',
      decoded: '⚠️ ALERTA DE INFORMANTE: Auditores disfarçados do Ministério estão testando subornos falsos. Olho vivo!'
    },
    {
      disguise: 'PALAVRAS CRUZADAS — 4 VERTICAL: "Equipamento verde que resolve rebeldes sem gastar bala (6 letras)."',
      decoded: '🏛️ DICA INTERNA DO MINISTÉRIO: Chegue a 65% de reputação com o Governo para liberar a Câmara de Gás na cabine!'
    },
    {
      disguise: 'CORREIO ELEGANTE: "Para o(a) oficial cansado(a) do Guichê 04: seus carimbos mexem comigo. Ass: Fila B."',
      decoded: '💋 ADMIRADOR(A) SECRETO(A): Alguém da fila está apaixonado(a) pelo seu jeito autoritário de carimbar INDEFERIDO!'
    },
    {
      disguise: 'HORÓSCOPO DE BUROCRÁTIA: "Seu signo indica explosões próximas se a barra de Bandidos ficar muito baixa."',
      decoded: '💣 AVISO DO SUBMUNDO: Se sua reputação com os Bandidos cair abaixo de 22%, prepare-se para atentados terroristas na cabine!'
    },
    {
      disguise: 'ACHADOS E PERDIDOS: "Perdeu-se 1 letra no sobrenome de alguém da fila. Gratifica-se quem ler devagar."',
      decoded: '🔍 DICA DE VETERANO: Armadilhas de 1 letra trocada no sobrenome passam batido se você não usar a Lupa [Espaço]!'
    },
    {
      disguise: 'NOTA DE RODAPÉ: "O Ministro mandou trocar as cidades liberadas enquanto dormíamos. Boa sorte, Guichê 04."',
      decoded: '🛂 ALERTA DE FRONTEIRA: Sempre confira a aba CIDADES no Manual antes de carimbar — a lista muda todo santo dia!'
    }
  ];

  // --- JORNAL DA MANHÃ ("O DIÁRIO DO CARIMBO") ---
  function generateNewspaper(prevStats, dayConfig) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    let headline = 'REPÚBLICA DE BUROCRÁTIA EM CRISE: FILA DO CARTÓRIO JÁ É VISÍVEL DO ESPAÇO!';
    let subhead = 'Nosso pequeno país acumula 14 crises simultâneas enquanto cidadãos acampam com colchões no Guichê 04.';

    if (prevStats.escapedCrimeReport) {
      headline = prevStats.escapedCrimeReport.headline;
      subhead = prevStats.escapedCrimeReport.subhead;
    } else if (dayConfig && dayConfig.worldEvent) {
      const we = dayConfig.worldEvent;
      const dayIdx = (we.totalDays - we.daysLeft) + 1;
      headline = we.justStarted
        ? we.headline
        : `🌍 [DIA ${dayIdx}/${we.totalDays}] ${we.icon} ${we.name} CONTINUA ABALANDO BUROCRÁTIA!`;
      subhead = `${we.subhead} (${we.effectText} · Faltam ${we.daysLeft} dia(s)!)`;
    } else if (prevStats.killsYesterday > 0) {
      headline = 'OFICIAL DO GUICHÊ 04 ABATE CRIMINOSO E VOLTA A CARIMBAR NO MESMO MINUTO!';
      subhead = `Ministério elogia a "pontaria burocrática" após ${prevStats.killsYesterday} abate(s). Faxineiro pede adicional de insalubridade e é demitido.`;
    } else if (prevStats.rebelsHelpedYesterday > 0) {
      headline = 'A ORDEM SEM CARIMBO AGE NA CAPITAL — SUSPEITA DE CÚMPLICE NO GUICHÊ 04!';
      subhead = 'Panfletos rebeldes celebram passagem livre de agentes secretos. Polícia promete investigar "assim que achar a caneta".';
    } else if (prevStats.bribesYesterday > 0) {
      headline = 'MISTÉRIO: OFICIAL DE REGISTRO PAGA CONTAS EM DIA COM "SALÁRIO DE FOME"';
      subhead = 'Vizinhos desconfiam de "cafés reforçados" recebidos por baixo do balcão no Guichê 04.';
    } else if (prevStats.citationsYesterday === 0 && prevStats.processedYesterday >= 4) {
      headline = 'EFICIÊNCIA ASSUSTADORA NO GUICHÊ 04 DEIXA CHEFES DESCONFIADOS';
      subhead = 'Zero infrações ontem! Sindicato acusa o oficial de "estar sóbrio demais para o serviço público".';
    } else if (prevStats.citationsYesterday >= 3) {
      headline = 'CAOS NO GUICHÊ 04: IMPRESSORA DE ADVERTÊNCIAS PEGA FOGO DE TANTO TRABALHAR';
      subhead = 'Técnicos recomendaram que o oficial leia os documentos antes de bater o carimbo com os olhos fechados.';
    }

    const stupidNews = `${pick(POL_ACTORS)} ${pick(POL_VERBS)} ${pick(POL_TARGETS)} ${pick(POL_EXCUSES)}`;
    const cityNews = `📍 ${pick(CITY_LOCATIONS)} ${pick(CITY_EVENTS)}. ${pick(CITY_REACTIONS)}, ${pick(CITY_OUTCOMES)}`;
    const oddNews = `${pick(ODD_SUBJECTS)} ${pick(ODD_ACTIONS)} ${pick(ODD_OBJECTS)} ${pick(ODD_ENDINGS)}`;
    const secretMsg = (dayConfig.day === 1 || Math.random() < 0.55) ? pick(SECRET_PAPER_MESSAGES) : null;

    const eventForecast = dayConfig.event && dayConfig.event.id !== 'normal'
      ? `ALERTA DE HOJE: ${dayConfig.event.title} ${dayConfig.event.desc}`
      : 'PREVISÃO DO TEMPO: Chuva ácida leve e 98% de chance de dor de cabeça na fila.';

    const profNote = dayConfig.professionDecree
      ? `⛔ PROIBIDOS HOJE: ${dayConfig.professionDecree.bannedRoles.join(' & ')} (${dayConfig.professionDecree.banReason}) | ⭐ ENTRADA GARANTIDA: ${dayConfig.professionDecree.vipRoles.join(' & ')} (${dayConfig.professionDecree.vipReason})`
      : '';

    return {
      dateStr: formatDate(dayConfig.date),
      edition: `EDIÇÃO Nº ${1400 + dayConfig.day}`,
      headline,
      subhead,
      stupidNews,
      cityNews,
      oddNews,
      profNote,
      secretMsg,
      eventForecast
    };
  }

  // --- ITENS DE MALA ---
  const NORMAL_LUGGAGE_ITEMS = [
    { icon: '🥒', name: 'Pepino Gigante', desc: '"É pra salada, oficial! Para de me olhar assim!"' },
    { icon: '🧴', name: 'Óleo de Peroba', desc: 'Para dar brilho na madeira... e na cara de pau.' },
    { icon: '🧦', name: 'Meia Dura de Pé', desc: 'Fica em pé sozinha. Melhor não acender a Luz UV nela.' },
    { icon: '🥪', name: 'Pão c/ Mortadela', desc: 'Embrulhado num obituário de 1979.' },
    { icon: '💊', name: 'Pílula Azul Estatal', desc: '"É pra pressão alta... lá embaixo."' },
    { icon: '🦷', name: 'Dentadura Reserva', desc: 'Com etiqueta "NÃO É DO MEU SOGRO (JÁ ENTERREI)".' },
    { icon: '🔑', name: 'Algemas de Pelúcia', desc: '"Uso estritamente recreativo, não consta como arma."' },
    { icon: '🦆', name: 'Pato de Borracha', desc: 'Olha fixamente para sua alma e sabe o que você fez.' },
    { icon: '📖', name: 'Guia do Bom Contribuinte', desc: 'Cap. 1: "Como sorrir enquanto leva ferro do Estado".' },
    { icon: '🍌', name: 'Banana Nanica', desc: '"É só meu lanche... embora minha esposa reclame do tamanho."' },
    { icon: '🕯️', name: 'Vela Preta Usada', desc: '"Fiz um trabalho pro meu chefe cair da escada. Funcionou."' },
    { icon: '🦴', name: 'Osso Suspeito', desc: '"É do churrasco! O cachorro do vizinho sumiu por coincidência."' }
  ];

  const CONTRABAND_LUGGAGE_ITEMS = [
    { icon: '🔫', name: 'Revólver Cal. 38', desc: 'CONTRABANDO! "Não é o que parece, só tô feliz em te ver!"', danger: true },
    { icon: '🧨', name: 'Dinamite Caseira', desc: 'CONTRABANDO! Pavio curto — igual a paciência na fila.', danger: true },
    { icon: '🔖', name: 'Carimbo Falsificado', desc: 'CONTRABANDO! Molde ilegal de DEFERIDO ainda quente.', danger: false },
    { icon: '📘', name: 'Passaportes Roubados', desc: 'CONTRABANDO! Cinco identidades e três viúvas diferentes.', danger: false },
    { icon: '📜', name: 'Panfletos Subversivos', desc: 'CONTRABANDO! "O ESTADO METE A MÃO E NEM PAGA O JANTAR!"', danger: false },
    { icon: '💀', name: 'Crânio Humano', desc: 'CONTRABANDO! "É meu tio Valdir, trouxe pra provar que ele não vem mais."', danger: true },
    { icon: '🧪', name: 'Frasco de Veneno', desc: 'CONTRABANDO! Rótulo: "Sopa especial da sogra — 1 gota resolve".', danger: true }
  ];

  // --- BILHETES ESTRANHOS ---
  const NOTE_OPENERS = [
    'NÃO OLHE PARA O TETO DO GUICHÊ 04:',
    'BILHETE ENFIADO NA FENDA DO BALCÃO:',
    'RECADO DO ANTIGO OFICIAL (DESAPARECIDO):',
    'SINDICATO DA FILA INFORMA:',
    'CONFISSÃO ANÔNIMA (CHEIRO DE UÍSQUE BARATO):',
    'RASCUNHO NUM GUARDANAPO DE MOTEL:',
    'MEMORANDO CONFIDENCIAL DO SUBSOLO:',
    'AVISO MANCHADO DE ALGO QUE ESPERO SER KETCHUP:'
  ];

  const NOTE_BODIES = [
    'O oficial anterior era ótimo com a mão na hora de carimbar. Pena que foi "aposentado" num saco de cimento.',
    'O Estado é igual amante egoísta: entra sem avisar, tira tudo que você tem e ainda cobra taxa de limpeza.',
    'CUIDADO: O Ministério mandou AUDITORES DISFARÇADOS oferecendo suborno na fila. Se embolsar, já era!',
    'Disseram que o guichê 04 tem fama de ser duro e grosso... estou falando do vidro, claro.',
    'Se a impressora de advertências começar a gemer, não se empolgue — ela só quer engolir seu salário.',
    'Estou vendendo um rim seminovo e meio pulmão. Aceito carimbo DEFERIDO ou um abraço demorado.',
    'O Ministério prometeu aliviar pra gente esse mês. Realmente: agora só dói quando a gente respira.',
    'Presta atenção nas letras dos nomes! Tem gente trocando UMA letrinha achando que oficial não sabe ler.',
    'A fila lá fora está tão apertada que já fiz três amigos íntimos e possivelmente um herdeiro.',
    'Minha sogra sumiu ontem. Vim só perguntar se o cartório dá prêmio ou se tenho que devolver a pá.',
    'Atenção: o cidadão de óculos atrás de mim disse que adora quando o oficial "mete o carimbo com força".',
    'Preenchi minha Certidão de Óbito Preventiva hoje — assim o governo para de me cobrar imposto no caixão.',
    'Descobri que o imposto de renda é igual exame de próstata: todo ano chega, ninguém gosta e sempre entra fundo.',
    'Se alguém te oferecer "uma gorjeta por baixo do pano", confira se não é um fiscal com distintivo no bolso.'
  ];

  const NOTE_UV_SECRETS = [
    'TINTA UV: "NÃO LIGUE A LUZ UV NO SOFÁ DA SALA DE DESCANSO. SÉRIO."',
    'TINTA UV: "Os auditores disfarçados sempre têm documentos 100% válidos — eles só querem testar sua ganância!"',
    'TINTA UV: "O chefe do Guichê 03 morreu sentado em março. Ninguém avisou porque a produtividade dele subiu."',
    'TINTA UV: "Cuidado com o cidadão calmo demais — às vezes o revólver tá calado no Raio-X."',
    'TINTA UV: "Os preços da Loja subiram porque o Ministro comprou um iate chamado ‘Imposto Sobre Você’."',
    'TINTA UV: "A cada nova semana o Ministério inventa mais uma regra só pra ver se você enlouquece."'
  ];

  function generateHiddenNote() {
    const opener = NOTE_OPENERS[Math.floor(Math.random() * NOTE_OPENERS.length)];
    const body = NOTE_BODIES[Math.floor(Math.random() * NOTE_BODIES.length)];
    const uvSecret = NOTE_UV_SECRETS[Math.floor(Math.random() * NOTE_UV_SECRETS.length)];
    return { title: opener, body, uvSecret };
  }

  // --- DIÁLOGOS DE ENTRADA, SUBORNO, EXTORSÃO E DISTRAÇÕES AO VIVO ---
  const GREETINGS = [
    'Bom dia, oficial. Pode pegar firme no meu papel que eu gosto de serviço bem feito.',
    'Esperei quatro horas nessa fila. Um velho atrás de mim morreu e ninguém tirou ele pra não perder o lugar.',
    'Vim provar pro Estado que ainda estou vivo, embora por dentro já tenha virado farelo.',
    'Oi, bonitão do guichê... o senhor costuma liberar rápido ou gosta de deixar a gente esperando duro na fila?',
    'Trouxe tudo certinho. Se eu infartar aqui no balcão, o senhor carimba antes de eu esfriar?',
    'Dizem que o seu carimbo é pesado e entra fundo no papel... vamos ver se é verdade.',
    'Bom dia! Vim atualizar meu cadastro antes que o governo venda meus órgãos no carnê.',
    'Olá, engrenagem humana nº 04. Prometo que não vou chorar no balcão — sei que dá multa.',
    'Meu marido disse que aqui no Guichê 04 vocês adoram dar uma boa revistada... tô pronta.',
    'Vim tirar minha Certidão de Óbito Preventiva. Com esse plano de saúde estatal, é questão de horas.'
  ];

  // Falas aleatórias que interrompem o jogador enquanto ele confere os papéis!
  const DISTRACTION_LINES = [
    '*TOC TOC no vidro* Ei, oficial! Tá dormindo aí ou tá apaixonado pela minha foto 3×4?',
    'Nossa, que calor nesse cartório... se eu tirar o casaco o senhor me multa ou me aplaude?',
    'Sabe o que meu primo fazia quando demoravam no guichê? Ele começava a gemer alto até liberarem.',
    'Ei, você viu aquela mancha no teto? Parece meu ex-marido depois que caiu da escada.',
    'Anda logo com esse carimbo! Meu pão com mortadela já tá criando consciência própria na bolsa.',
    'Você tem mãos muito bonitas, oficial... devem fazer maravilhas batendo esse carimbo o dia inteiro.',
    '*tosse seca suspeita* Relaxa, não é contagioso... acho. Meu médico também sumiu semana passada.',
    'Se você olhar pro meu RG por mais dez segundos, vou começar a cobrar ingresso.',
    'A fila lá atrás tá enorme! Já tem gente vendendo terreno e fazendo churrasco no corredor.',
    'Psiu... sabia que o Ministério desconta do seu salário cada vez que você pisca devagar?',
    'Meu horóscopo disse que hoje alguém de uniforme ia me deixar na mão. Não estraga minha semana!',
    'Que cheiro é esse? É café radioativo ou a esperança dos contribuintes queimando?'
  ];

  const BRIBE_LINES = [
    'Psiu... enfia esse maço grosso no bolso e faz vista grossa. Só nós dois vamos sentir o prazer desse acordo.',
    'Olha, oficial... com esse seu salário você mal compra pão amanhecido. Pega essa grana e libera logo.',
    'Deixei um pacote bem recheado na sua mesa. Passa o carimbo verde que eu saio satisfeito e você sai rico.',
    'Vamos fazer um negócio por baixo do balcão? Prometo ser rápido e discreto... ninguém vai ouvir nada.',
    'Toma esse "café reforçado". Se o Ministério perguntar, diz que foi doação pro fundo de sanidade.'
  ];

  const AUDITOR_TRAP_LINES = [
    'Ei, oficial... tá difícil pagar os upgrades da loja, né? Toma esse envelope aqui "por fora"...',
    'Ninguém tá olhando, campeão. Embolsa essa graninha aqui e me dá um tratamento VIP!',
    'Que cara de cansado! Aceita esse pequeno agrado de um cidadão "totalmente comum"...'
  ];

  const EXTORTION_LINES = [
    'Escuta aqui, rato de carimbo. Sei o endereço da sua mãe e o horário que você dorme. CARIMBA DEFERIDO AGORA.',
    'Belo apartamento na Rua das Cinzas... seria uma pena você acordar defumado hoje à noite. Aprova JÁ.',
    'Se você encostar no carimbo vermelho, eu vou enfiar esse balcão inteiro onde a Luz UV não alcança.',
    'Não me obrigue a puxar o "presente" quente debaixo do meu casaco. Carimba verde e fica inteiro.',
    'O Chefe mandou liberar sem olhar a mala. O último oficial que recusou agora serve de peso de papel no rio.'
  ];

  const EXCUSES = {
    expired_rg: [
      'Venceu?! Igual minha vida amorosa desde 1979! Dá uma força aí, oficial...',
      'O cartório de renovação pegou fogo com o escrivão dentro! Não tive como renovar!'
    ],
    name_mismatch: [
      'É que eu uso nome artístico à noite... se é que o senhor me entende.',
      'O escrivão estava bêbado e apaixonado quando preencheu isso, não me culpe!'
    ],
    name_typo: [
      'Ué, é só UMA letrinha diferente! Você é oficial de registro ou professor de português?!',
      'Meu dedo escorregou na caneta porque eu tava nervoso olhando pra você!'
    ],
    photo_mismatch: [
      'Fiz uma harmonização facial no açougue da esquina! Ficou natural, né?',
      'Esse RG é do meu primo! Ele não precisa mais... foi pescar de sapato de concreto.'
    ],
    gender_mismatch: [
      'O digitador do cartório trocou M por F porque estava olhando o futebol na TV!',
      'É que eu peguei o RG emprestado da minha irmã gêmea… quer dizer, do meu irmão!',
      'Na fila tava frio, oficial, minha aparência muda com a umidade relativa do ar!',
      'O Ministério errou meu sexo no cadastro e cobrou R$ 400 pra corrigir — deixei assim mesmo!',
      'Você está duvidando do meu bigode ou da competência do cartório, oficial?!'
    ],
    invalid_city: [
      'É um município pequeno, apertado e quente... mas juro que existe no meu coração!',
      'A prefeitura apagou minha cidade do mapa pra não ter que construir esgoto!'
    ],
    missing_tax: [
      'Mais taxa?! O governo já me tirou até a cueca e agora quer cobrar aluguel da pele!',
      'Posso pagar de outra forma, oficial? Tipo... em parcelas emocionais?'
    ],
    tax_unpaid: [
      'Tá pendente porque o caixa do banco riu do meu saldo e eu chorei até fechar o expediente.',
      'Eu ia pagar depois! Juro pela alma da minha sogra — e olha que ela ainda tá viva!'
    ],
    tax_name_mismatch: [
      'Peguei a guia do meu vizinho! Ele viajou sem passagem de volta... dentro de uma mala.',
      'O dinheiro não tem cheiro nem nome, oficial! Só carimba logo que eu tô com pressa!'
    ],
    forged_seal: [
      'Selo falso?! O cara do beco jurou que era original e ainda me cobrou caro!',
      'É edição artesanal de luxo! Feito com tinta de batata e lágrimas de contribuinte!'
    ],
    underage: [
      'Tenho 16 anos, mas já pago boleto e tenho gastrite de quem tem 55!',
      'Meus pais disseram que se eu não trouxer esse registro, vão me trocar por um botijão de gás!'
    ],
    wanted_person: [
      'Lista de restritos?! Só porque eu "aliviei" o cofre do Ministro enquanto ele tava no motel?!',
      'Isso é inveja! Tira o dedo desse botão da Guarda senão eu conto o que você faz no expediente!'
    ],
    wanted_by_photo: [
      'Aquele rosto no cartaz de procurados?! É meu irmão gêmeo malvado! Eu juro que meu nome é outro!',
      'Vocês estão comparando FOTO agora?! Droga, gastei R$ 200 nesse nome falso à toa!'
    ],
    trait_mismatch: [
      'Meu sinal particular sumiu porque passei pomada de sebo de carneiro ontem!',
      'Tirei os óculos / fiz a barba hoje cedo, oficial — não me acusa de fraude por isso!'
    ],
    rg_checkdigit_bad: [
      'Dígito verificador?! Quem inventou essa matemática demoníaca no cartório?!',
      'O estagiário errou o último número do meu RG, mas juro que nasci mesmo!'
    ],
    age_appearance_mismatch: [
      'Tenho 22 anos sim! É que morar em Burocrátia envelhece 40 anos por trimestre!',
      'Tô bem conservado pros meus 68 anos porque só bebo água da pia do Ministério!'
    ],
    ticket_mismatch: [
      'O motorista do ônibus errou a cidade na passagem — ele tava dirigindo com os pés!',
      'Eu peguei baldeação clandestina no meio da estrada, por isso a passagem tá diferente!'
    ],
    fake_flight: [
      'Essa linha 999 existiu ontem à noite, juro! A rodoviária que apagou do quadro!',
      'Vim de carona num caminhão de galinha e imprimi essa passagem no bar!'
    ],
    hidden_camo_contraband: [
      'Não rasga meu ursinho de pelúcia!! Tá bom, tá bom, tem pó estranho lá dentro!',
      'Essa garrafa de vinho era presente pra minha sogra… juro que não sabia da dinamite dentro!'
    ],
    forged_visa_code: [
      'Esse código de visto veio direto da gráfica do beco — quer dizer, da embaixada!',
      'Trocaram uma letra no meu visto? Isso é preconceito ortográfico!'
    ],
    impossible_travel_stamps: [
      'Saí antes de entrar porque o fuso horário da fronteira é uma bagunça!',
      'O carimbador da outra fronteira tava bêbado e carimbou a data ao contrário!'
    ],
    internal_contraband: [
      'Essa cápsula no meu estômago é… é um remédio de azia muito grande e metálico!',
      'AI! Desliga esse Raio-X profundo que tá esquentando o chip que eu engoli!'
    ],
    interrogation_contradiction: [
      'Opa… eu disse outra cidade? É que eu tenho memória de peixe dourado, oficial!',
      'Me confundi na resposta porque você faz umas perguntas muito difíceis!'
    ],
    accent_spy: [
      'Meu sotaque estrangeiro?! É que eu assisti muita novela dublada quando era criança!',
      'Não sou espião! Só engoli um dicionário de outro país hoje cedo!'
    ],
    fake_paper_chem: [
      'Ficou roxo com o reagente?! É… é que eu lavei meu RG com amaciante de lavanda!',
      'Esse papel não é falso! É papel higiênico reciclado certificado pelo cartório!'
    ],
    microprint_mismatch: [
      'Você tem uma LUPA agora?! Ninguém nunca leu aquelas letrinhas microscópicas!',
      'A impressora do cartório deu soluço na microimpressão, juro!'
    ],
    cloned_rg_shift: [
      'Mesmo número de RG de alguém que passou agora há pouco?! Coincidência cósmica, oficial!',
      'Droga, o falsificador vendeu o mesmo RG clonado pra fila inteira de novo!'
    ],
    contagion_visual: [
      '*COF COF* Não é contágio não, oficial! É só alergia a boleto vencido!',
      'Meus olhos vermelhos são de chorar na fila — juro que não tô infectado! *ATCHIM!*'
    ],
    wanted_guarantor: [
      'Meu fiador tá na lista de procurados?! Puxa, ele parecia tão honesto vendendo terreno na lua!',
      'Não conheço o passado do meu fiador — só paguei R$ 20 pra ele assinar!'
    ],
    currency_shortfall: [
      'A cotação mudou de novo?! Esse câmbio de Burocrátia oscila mais que humor de sogra!',
      'Paguei em moeda estrangeira mesmo, oficial — dá desconto de turista!'
    ],
    wrong_time_window: [
      'Meu passe era matutino e já passou do meio-dia? A culpa é da sua fila lerda!',
      'Relógio é uma construção social do Ministério, carimba logo!'
    ],
    glued_rg_edge: [
      'Cola na borda do RG?! É… é que meu cachorro mordeu e eu remendei com fita!',
      'Não é emenda falsa não, é restauração artesanal de patrimônio!'
    ],
    signal_jammer: [
      'Meu bolso tá interferindo no seu telefone? Deve ser meu marca-passo… de plutônio!',
      'Jammer?! Isso é só um radinho de pilha muito potente!'
    ],
    second_passport_luggage: [
      'Outro passaporte na mala?! É… é lembrancinha de viagem, eu coleciono identidades!',
      'Esse segundo RG é do meu "eu" de férias — não complica!'
    ],
    slang_spy: [
      'Eu sou 100% nativo de Burocrátia! Só errei o ditado porque estudei fora!',
      'Gíria local?! Ninguém fala assim no meu bairro… quer dizer, no nosso bairro!'
    ],
    prosthetic_disguise: [
      'Isso no meu rosto não é prótese de borracha! É… é alergia severa à fila!',
      'Dá zoom não, oficial! Minha orelha caiu porque o vento tá muito forte!'
    ],
    fake_kinship: [
      'Somos casados sim! Só não temos o mesmo sobrenome nem o mesmo endereço nem nos conhecemos!',
      'É meu irmão gêmeo de mães diferentes e idades diferentes, qual o problema?!'
    ],
    absurd_income_launder: [
      'Ganho R$ 45.000 como estagiário porque eu faço um café MUITO bom, oficial!',
      'Não é lavagem de dinheiro! É… hora extra de final de semana!'
    ],
    heavy_envelope_fraud: [
      'Meu envelope tá pesando 2 quilos porque usei papel reciclado reforçado!',
      'Não rasga o envelope não!! Tá, tem um chip contrabandeado colado ali dentro!'
    ],
    wrong_ink_color: [
      'Caneta da cor errada?! Só tinha essa caneta mordida na padaria!',
      'Desde quando a República fiscaliza a cor da tinta da minha caneta?!'
    ],
    impossible_route: [
      'Fiz 1.200 km em 40 minutos porque o motorista do ônibus tava atrasado pro churrasco!',
      'A rodoviária errou a quilometragem na passagem, juro!'
    ],
    nuclear_bag_rad: [
      'Minha mala tá apitando no Contador Geiger?! É só… banana radioativa da fronteira!',
      'Esse brilho verde saindo do zíper é LED decorativo, oficial!'
    ],
    banned_profession: [
      'Minha profissão foi proibida hoje?! Eu acabei de bater o ponto e já virei ilegal?!',
      'Que motivo idiota do jornal! Eu só trabalho nisso pra pagar o aluguel do síndico!'
    ],
    coup_old_seal: [
      'Teve golpe de Estado hoje de manhã?! Eu dormi numa República e acordei num Império?!',
      'Ninguém me avisou que o selo verde virou crime! Acabei de tirar esse RG ontem!'
    ],
    luggage_contraband: [
      'Isso na minha mala?! Nunca vi! Alguém enfiou aí atrás enquanto eu tava distraído na fila!',
      'Não é contrabando, é um brinquedo de adulto... tá bom, um brinquedo bem explosivo!'
    ],
    xray_contraband: [
      'Isso duro e comprido no meu Raio-X?! A-ah... é só minha prótese de ferro, oficial!',
      'Você tá olhando por baixo da minha roupa sem nem pagar um drinque?! Que audácia!'
    ],
    weight_mismatch: [
      'Engordei 18 quilos de puro ódio e mortadela esperando nessa fila infernal!',
      'Sua balança é gordofóbica! Ou talvez seja o chumbo que eu comi no almoço!'
    ],
    fingerprint_mismatch: [
      'Queimei as digitais tentando cozinhar miojo sem água! Acontece nas melhores famílias!',
      'Esse seu leitor tá engordurado de pastel, oficial! Passa um pano nisso!'
    ],
    uv_forged: [
      'Brilhou "FEITO NO PORÃO"?! Mas era um porão muito aconchegante, juro!',
      'Apaga essa Luz UV! Você não quer ver o que mais vai brilhar na minha camisa!'
    ],
    blood_mismatch: [
      'Tipo sanguíneo diferente?! Eu troquei de sangue na última transfusão clandestina!',
      'Sangue é tudo vermelho, oficial! Para de frescura e carimba!'
    ],
    wrong_form_date: [
      'Data errada no formulário?! Eu tô nessa fila desde a semana passada, perdi a noção do tempo!',
      'Preenchi ontem à noite no escuro... e com as duas mãos ocupadas!'
    ],
    missing_signature: [
      'Esqueci de assinar?! Eu posso assinar com um beijo ou prefere caneta mesmo?',
      'Minha mão tava tremendo de tanto café estatal, nem saiu tinta!'
    ],
    wrong_protocol: [
      'Prefixo do protocolo errado?! Vocês mudam esse código toda semana só pra ferrar o cidadão!',
      'Peguei o formulário velho do lixo pra economizar papel, qual o problema?!'
    ],
    vaccine_invalid: [
      'Vacina vencida?! Eu sou imune a tudo, sobrevivi até à cantina do Ministério!',
      'Tenho medo de agulha! Só aceito picada se for... deixa pra lá, carimba logo!'
    ],
    fake_job: [
      'Demitido?! Meu chefe sempre foi invejoso! Só porque eu peguei "emprestado" o cofre da firma!',
      'Eu ainda trabalho lá em espírito! O RH só esqueceu de me avisar que fui chutado!'
    ],
    height_mismatch: [
      'Encolhi 20 centímetros carregando o peso dos impostos nas costas!',
      'Tô sem minha bota de salto plataforma hoje, oficial! Dá um desconto!'
    ],
    fever_quarantine: [
      '40 graus de febre?! É só tesão acumulado de esperar 4 horas nessa fila!',
      'Não é peste não, oficial... é só meu corpo cozinhando lentamente de estresse!'
    ],
    logic_contradiction: [
      'Solteiro pedindo pensão conjugal?! Eu sou casado com a solidão — conta, né?!',
      'CEP errado?! A prefeitura mudou o número da minha rua enquanto eu dormia!'
    ],
    spy_infiltrator: [
      'Espião?! Eu amo a República de... qual era o nome desse buraco mesmo?!',
      'Vocês burocratas são paranoicos! Eu só não leio o jornal porque me dá azia!'
    ],
    tax_evasion: [
      'Paguei menos imposto?! O contador disse que arredondar pra baixo é tradição nacional!',
      '10% ou 20%... o governo rouba tudo mesmo, achei que ninguém sabia fazer conta aqui!'
    ],
    record_mismatch: [
      'Pendência criminal?! Foi só um pequeno furto de 400 carimbos oficiais, coisa boba!',
      'Número do RG diferente na Certidão?! O escrivão digitou com os pés!'
    ],
    forged_signature: [
      'Caligrafia diferente?! Eu assinei com a mão esquerda porque a direita tá ocupada!',
      'Minha letra muda conforme o meu humor — e hoje eu tô péssimo!'
    ],
    impossible_date: [
      '31 de fevereiro não existe?! O governo muda até os dias da semana, achei que tinham criado!',
      'Foi erro da gráfica do cartório! Eu juro que nasci num dia que existe!'
    ],
    fake_bank: [
      'Banco do Beco não é oficial?! Mas a taxa de juros deles era tão amigável (400% ao dia)!',
      'O caixa me deu recibo e um aperto de mão firme, achei que valia!'
    ],
    war_country: [
      'Estamos em guerra?! Eu só vim comprar pão — lá no meu Ducado acabou até a farinha!',
      'Guerra? Os dois presidentes brigaram ontem no bar e ninguém me avisou!'
    ],
    decree_violation: [
      'Decreto novo dessa semana?! O governo inventa regra mais rápido que eu troco de cueca!',
      'Ninguém lê esse boletim maldito! Libera só dessa vez, vai!'
    ]
  };

  const APPROVE_LINES = [
    'Glória ao Registro! Adorei o jeito firme que você carimbou, oficial.',
    'Obrigado! Agora posso continuar pagando impostos até virar adubo estatal.',
    'Que alívio! Fazia meses que ninguém me liberava tão gostoso assim.',
    'Excelente! Prometo não mencionar sua cara de cansado na ouvidoria.'
  ];

  const DENY_LINES = [
    'Maldito burocrata! Espero que seu carimbo seque e seu café esfrie pra sempre!',
    'Ninguém nunca me deixou tão na mão assim desde o meu casamento!',
    'Vou voltar amanhã com um advogado mais feio e mais chato que eu!',
    'Que absurdo! Você nega tudo, deve ser muito mal-amado nesse guichê!'
  ];

  // --- GERADOR DE +50.000 COMENTÁRIOS ÚNICOS DOS CIDADÃOS (HUMOR ÁCIDO & DUPLO SENTIDO!) ---
  // Saudações: 20 × 20 × 20 × 4 = 32.000 falas únicas!
  const GREET_OPENINGS = [
    'Bom dia, oficial!', 'E aí, chefe do carimbo!', 'Finalmente cheguei na frente!', 'Nossa, que guichê apertadinho...',
    'Oi, bonitão(ona) atrás do vidro!', 'Glória ao Registro, né?', 'Uf... quase desmaiei nessa fila!', 'Com licença, autoridade!',
    'Olha só essa cara de quem não dorme desde 1982...', 'Boa tarde — ou já é amanhã?', 'Ei, não me olha com essa cara não!', 'Cheguei! Pode me atender todinho(a)?',
    'Salve, guardião(ã) da burocracia!', 'Oi! Me disseram que você tem mão pesada...', 'Tô suando frio aqui fora!', 'Finalmente um rosto simpático nesse hospício!',
    'Atenção, oficial: eu tô com pressa!', 'Oi, querido(a)! Vim resolver minhas pendências.', 'Caramba, que fila dos infernos!', 'Opa! Vim entregar meus papéis quentinhos!'
  ];
  const GREET_MIDDLES = [
    'Fiquei quatro horas espremido lá fora e ninguém nem pagou um drinque',
    'Dizem que você adora meter o carimbo com força sem perguntar o nome',
    'Minha esposa jurou que se eu demorar mais, ela troca a fechadura e o marido',
    'Tô segurando esse documento duro na mão há tanto tempo que já deu câimbra',
    'O sujeito atrás de mim ficou encostando um volume estranho nas minhas costas',
    'Tomei três cafés da cantina e agora tô enxergando o futuro em preto e branco',
    'Se você for gentil comigo, eu prometo não chorar em cima do seu balcão',
    'Me falaram que no Guichê 04 a revista é tão profunda que dá até saudade',
    'Trouxe tudo certinho, lavadinho e depilado — quer dizer, autenticado',
    'A última vez que alguém me examinou desse jeito, eu paguei R$ 80 no motel',
    'O governo cobrou imposto até pelo meu suspiro antes de entrar aqui',
    'Prometo que eu não mordo... a menos que você carimbe vermelho sem carinho',
    'Tô tão quebrado que se me virarem de ponta-cabeça só cai boleto vencido',
    'Minha sogra mandou avisar que se você me barrar, ela vem morar aqui no guichê',
    'Escutei uns barulhos estranhos saindo desse posto e fiquei curioso(a)',
    'Juro que esse suor todo é só emoção de ficar cara a cara com a lei',
    'Me disseram pra abrir tudo pro oficial, mas vou começar só pelos papéis',
    'Essa sua lupa aí aumenta tudo mesmo ou só o meu nervosismo?',
    'Tô precisando de uma liberação urgente antes que o agiota me ache',
    'Vim só carimbar rapidinho, sem compromisso e sem envolvimento emocional'
  ];
  const GREET_ENDINGS = [
    '— então pega leve comigo hoje, vai!', '— pode olhar à vontade, não tenho vergonha!',
    '— só não demora senão eu desmaio no vidro!', '— carimba gostoso que eu saio feliz!',
    '— e não repara na foto, eu tava de ressaca!', '— se achar defeito, finge que foi miragem!',
    '— juro que sou cidadão de bem (na maioria das terças)!', '— promete que vai ser rápido e indolor?',
    '— tô nas suas mãos habilidosas agora!', '— pelo amor de Deus, libera logo!',
    '— e cuidado onde você aponta essa luzinha aí!', '— hoje eu tô obediente, faço tudo que mandar!',
    '— meu advogado tá esperando na esquina com o motor ligado!', '— só me deixa passar antes que chova imposto!',
    '— adorei o clima de interrogatório, me deu até arrepio!', '— não conta pro meu chefe que eu fugi pra cá!',
    '— se me aprovar, rezo pelo seu aumento!', '— olha bem no meu olho e diz que tá tudo certo!',
    '— eu aguento firme, pode começar a vistoria!', '— Glória ao Registro e piedade pro meu bolso!'
  ];
  const GREET_TAGS = ['', ' 😉', ' 😅', ' 👀'];

  // Distrações no meio da análise: 16 × 16 × 16 × 4 = 16.384 falas únicas!
  const DIST_OPENINGS = [
    'Ei, oficial...', 'Psst!', 'Desculpa atrapalhar, mas...', 'Olha só...', 'Posso perguntar uma coisa?',
    'Nossa...', 'Caramba!', 'Sabe o que eu tava reparando?', 'Sem querer ser chato(a), mas...', 'Ei, psiu!',
    'Falando sério agora...', 'Você não acha estranho?', 'Entre nós dois...', 'Tô começando a ficar preocupado(a)...',
    'Gente do céu...', 'Peraí, oficial!'
  ];
  const DIST_BODIES = [
    'você sempre olha tão fixamente assim antes de dar o veredito',
    'esse barulho de carimbo batendo forte me dá uns pensamentos estranhos',
    'o cara da fila disse que você aceita "agrado" por baixo da mesa',
    'eu juro que esse cheiro de enxofre não tá saindo de mim',
    'minha tia jurou que o Ministro é na verdade três guaxinins num terno',
    'se você demorar mais dois minutos eu vou começar a pagar aluguel aqui na frente',
    'tô sentindo que essa sua conferência tá ficando íntima demais',
    'você já pensou em largar tudo e abrir uma barraca de pastel clandestino?',
    'esse vidro aí aguenta mesmo ou já quebrou na semana passada?',
    'eu podia jurar que vi um rato usando gravata ali atrás da sua cadeira',
    'por que tem um cheiro leve de pólvora e café queimado nesse guichê?',
    'se eu sorrir bonito você esquece qualquer errinho de digitação?',
    'me disseram que quem fica muito tempo nessa cabine começa a ouvir vozes',
    'tá olhando tanto pra minha foto por quê? Quer levar pra casa?',
    'meu vizinho tentou passar ontem com um pepino gigante e nunca mais voltou',
    'você tem cara de quem precisa de umas férias... ou de um calmante bem forte'
  ];
  const DIST_PUNCHLINES = [
    '— anda logo que meu ônibus só passa em 1986!', '— não precisa ficar vermelho(a), eu não conto!',
    '— relaxa, eu só tô puxando assunto pra disfarçar o pânico.', '— continua aí, tô adorando ver você trabalhar!',
    '— qualquer coisa eu pago um café reforçado depois das 17h!', '— só não aperta aquele botão vermelho sem querer!',
    '— tá me deixando ansioso(a) com todo esse suspense!', '— juro que não tô tentando te distrair... ou tô?',
    '— minha pressão já tá igual à inflação de Burocrátia!', '— carimba logo antes que inventem outra taxa!',
    '— você trabalha com tanta paixão que chega a dar medo.', '— promete que não vai chamar a Guarda por besteira?',
    '— se eu reprovar, minha sogra vai me usar de tapete!', '— nossa, esse silêncio burocrático é bem tenso...',
    '— vai fundo, oficial, tô completamente aberto(a) à inspeção!', '— olha o relógio, hein! O povo lá atrás tá bufando!'
  ];

  function generateGreeting() {
    const p = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return `${p(GREET_OPENINGS)} ${p(GREET_MIDDLES)} ${p(GREET_ENDINGS)}${p(GREET_TAGS)}`;
  }

  function generateDistraction() {
    const p = (arr) => arr[Math.floor(Math.random() * arr.length)];
    return `${p(DIST_OPENINGS)} ${p(DIST_BODIES)} ${p(DIST_PUNCHLINES)}${p(GREET_TAGS)}`;
  }

  // --- MERCADO NEGRO CLANDESTINO POR MEIO DOS BILHETES (ÓRGÃOS, DROGAS, CONTRABANDO PESADO) ---
  const BLACK_MARKET_CATALOG = [
    {
      id: 'bm_kidney', category: 'ÓRGÃOS', icon: '🫀',
      name: 'Rim "Semi-Novo" no Cooler',
      desc: 'Ainda geladinho no isopor da cantina. Comprador VIP paga fortunas sem fazer perguntas.',
      buyCost: 65, sellMin: 145, sellMax: 215, riskPct: 32
    },
    {
      id: 'bm_liver', category: 'ÓRGÃOS', icon: '🥩',
      name: 'Fígado de Estagiário (Pouco Usado)',
      desc: 'Quase zero álcool (só café estatal). Clínica clandestina do Beco 09 paga à vista.',
      buyCost: 55, sellMin: 120, sellMax: 180, riskPct: 28
    },
    {
      id: 'bm_cornea', category: 'ÓRGÃOS', icon: '👁️',
      name: 'Par de Córneas de Fiscal Aposentado',
      desc: 'Excelente para passar em Scanner de Íris. Alta demanda entre espiões.',
      buyCost: 80, sellMin: 185, sellMax: 270, riskPct: 36
    },
    {
      id: 'bm_blue_powder', category: 'DROGAS', icon: '🧪',
      name: 'Pó de Carimbo Azul (Puro 98%)',
      desc: 'Mistura ilícita que deixa burocratas acordados por 72h. Cartel da Fila paga muito bem.',
      buyCost: 45, sellMin: 105, sellMax: 165, riskPct: 30
    },
    {
      id: 'bm_pills', category: 'DROGAS', icon: '💊',
      name: 'Lote de Calmantes Tarja Preta Roubados',
      desc: 'Desviados do caminhão do Ministério da Saúde. Vende igual água no fim do mês.',
      buyCost: 40, sellMin: 95, sellMax: 145, riskPct: 24
    },
    {
      id: 'bm_syrup', category: 'DROGAS', icon: '☢️',
      name: 'Xarope Radioativo da Fronteira',
      desc: 'Brilha no escuro e cura qualquer gripe (mas faz cair o cabelo). Lucro absurdo.',
      buyCost: 70, sellMin: 160, sellMax: 245, riskPct: 35
    },
    {
      id: 'bm_passports', category: 'DOCUMENTOS', icon: '🛂',
      name: 'Pacote com 5 Passaportes em Branco',
      desc: 'Desviados da Gráfica Estatal. A Ordem Sem Carimbo paga ouro por cada lote.',
      buyCost: 90, sellMin: 210, sellMax: 310, riskPct: 40
    },
    {
      id: 'bm_notes37', category: 'DINHEIRO', icon: '💵',
      name: 'Maleta de Notas de R$ 37 "Quentes"',
      desc: 'Impressas na madrugada com chapa oficial roubada. Risco brutal de batida policial.',
      buyCost: 110, sellMin: 250, sellMax: 370, riskPct: 44
    },
    {
      id: 'bm_minister_stamp', category: 'CONTRABANDO', icon: '👑',
      name: 'Carimbo Pessoal Roubado do Ministro',
      desc: 'Peça de colecionador no submundo! Se a Corregedoria achar isso com você, o estrago é gigante.',
      buyCost: 130, sellMin: 300, sellMax: 440, riskPct: 48
    },
    {
      id: 'bm_dossier', category: 'CHANTAGEM', icon: '📁',
      name: 'Dossiê Íntimo do Prefeito no Motel',
      desc: 'Fotos comprometedoras + recibo de pepinos. Vale uma fortuna na mão da oposição.',
      buyCost: 75, sellMin: 175, sellMax: 260, riskPct: 34
    }
  ];

  const BM_BROKERS = [
    'Zé do Bisturi (Subsolo 03)', 'Sindicato dos Rins S/A', 'Dona Neide do Beco Escuro',
    'Cartel da Nota de R$ 37', 'Cirurgião Sem CRM', 'Agiota Fantasma',
    'Despachante do Submundo', 'Máfia do Carimbo Quebrado'
  ];

  function generateBlackMarketOffer(week = 1) {
    const p = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const base = p(BLACK_MARKET_CATALOG);
    const scale = 1 + Math.min(1.5, (week - 1) * 0.08);
    const buyCost = Math.round(base.buyCost * scale);
    const sellMin = Math.round(base.sellMin * scale);
    const sellMax = Math.round(base.sellMax * scale);
    return {
      uid: `bm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      id: base.id,
      category: base.category,
      icon: base.icon,
      name: base.name,
      desc: base.desc,
      broker: p(BM_BROKERS),
      buyCost,
      sellMin,
      sellMax,
      riskPct: base.riskPct,
      status: 'pending'
    };
  }

  // --- DECRETOS SEMANAIS INFINITOS (SEMANA 5, 6, 7, ... ∞) ---
  // Determinístico por número da semana para consistência durante toda a semana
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
          label: `EMBARGO (Sem. ${w}): Cidadãos de <strong>${city.name} - ${city.uf}</strong> estão temporariamente PROIBIDOS.`
        };
      },
      (w) => ({
        id: `no_hats_${w}`,
        type: 'no_hat',
        value: true,
        label: `DECRETO (Sem. ${w}): <strong>PROIBIDO CHAPÉU</strong> no guichê — qualquer cidadão de chapéu deve ser INDEFERIDO.`
      }),
      (w) => ({
        id: `no_shades_${w}`,
        type: 'no_shades',
        value: true,
        label: `DECRETO (Sem. ${w}): <strong>PROIBIDO ÓCULOS ESCUROS</strong> no guichê — suspeitos de óculos escuros devem ser INDEFERIDOS.`
      }),
      (w) => ({
        id: `max_weight_${w}`,
        type: 'max_weight',
        value: 88,
        label: `DECRETO (Sem. ${w}): <strong>LIMITE DE PESO</strong> — acima de <strong>88 kg</strong> na balança (ou RG) está suspenso por risco ao piso.`
      }),
      (w) => ({
        id: `even_protocol_${w}`,
        type: 'even_protocol',
        value: true,
        label: `DECRETO (Sem. ${w}): Apenas protocolos terminados em <strong>NÚMERO PAR</strong> são aceitos (ímpares = INDEFERIDO).`
      }),
      (w) => ({
        id: `tax_all_${w}`,
        type: 'tax_all',
        value: true,
        label: `CONFISCO (Sem. ${w}): <strong>TODAS as finalidades</strong> agora exigem Guia de Taxa (DAR) PAGA!`
      })
    ];

    // A cada semana a partir da 5, empilha um novo decreto!
    for (let w = 5; w <= weekNumber; w++) {
      const fn = pool[(w - 5) % pool.length];
      decrees.push(fn(w));
    }
    return decrees;
  }

  function getWeekProtocolPrefix(weekNumber) {
    const prefixes = ['BR', 'RG', 'OK', 'SP', 'AX', 'ZT', 'MX', 'KP'];
    return prefixes[(weekNumber - 1) % prefixes.length];
  }

  function getWeekVaccine(weekNumber) {
    return VACCINES[(weekNumber - 1) % VACCINES.length];
  }

  // Rotação diária determinística das cidades estranhas do Passaporte (Semana 2+ / Dia 6+)
  // A cada dia, algumas cidades ficam LIBERADAS e outras BLOQUEADAS para travessia!
  function getDailyPassportCities(dayNumber) {
    const total = VALID_CITIES.length;
    const step = 5; // coprimo com 16 -> embaralhamento determinístico limpo
    const offset = (dayNumber * 3 + 7) % total;
    const ordered = [];
    for (let i = 0; i < total; i++) {
      ordered.push(VALID_CITIES[(offset + i * step) % total]);
    }
    const allowedCount = 6 + (dayNumber % 2); // 6 ou 7 cidades liberadas
    const blockedCount = 5 + ((dayNumber + 1) % 2); // 5 ou 6 cidades bloqueadas
    return {
      allowedCities: ordered.slice(0, allowedCount),
      blockedCities: ordered.slice(allowedCount, allowedCount + blockedCount)
    };
  }

  // --- CONFIGURAÇÃO DINÂMICA POR DIA E SEMANA (CURVA INCLINADA + ESCALA INFINITA) ---
  function getDayConfig(dayNumber) {
    const week = Math.floor((dayNumber - 1) / 5) + 1;
    const dayInWeek = ((dayNumber - 1) % 5) + 1;
    const protocolPrefix = getWeekProtocolPrefix(week);
    const requiredVaccine = getWeekVaccine(week);
    const decrees = getWeeklyDecrees(week);
    const { allowedCities, blockedCities } = week >= 2
      ? getDailyPassportCities(dayNumber)
      : { allowedCities: VALID_CITIES, blockedCities: [] };
    const professionDecree = week >= 2 ? getDailyProfessionDecree(dayNumber) : null;
    // Golpe de Estado Semanal (a cada 4 semanas a partir da Semana 11: 11, 15, 19, 23...)
    const coupActive = week >= 11 && ((week - 11) % 4 === 0);
    const era = getPoliticalEra(week);
    const regimeName = coupActive ? 'IMPÉRIO DO CARIMBO SUPREMO (GOLPE!)' : `REPÚBLICA DE BUROCRÁTIA · ${era.icon} ${era.displayName}`;

    // Fila com curva de dificuldade inclinada! (Sem 1: 6-10; Sem 2: 11-13; Sem 3: 14-16; Sem 4: 17-19...)
    const event = rollDailyEvent(dayNumber);
    const secondEvent = rollSecondEvent(dayNumber, event.id);
    const activeEvents = [event, secondEvent].filter(e => e && e.id !== 'normal');
    const extraQueue = activeEvents.some(e => e.id === 'overtime_rush') ? 3 : 0;
    const infiniteExtra = week > 10 ? Math.floor((week - 10) / 3) : 0;
    const citizenCount = week === 1
      ? 5 + dayInWeek + extraQueue
      : Math.min(32, 7 + (week - 1) * 3 + Math.min(3, dayInWeek)) + infiniteExtra + extraQueue;

    // Data fictícia avançando continuamente
    const totalDays = dayNumber - 1;
    const d = ((21 + totalDays) % 28) + 1;
    const mOffset = Math.floor((21 + totalDays) / 28);
    const m = ((11 + mOffset) % 12) + 1;
    const y = 1984 + Math.floor((11 + mOffset) / 12);

    // --- PROGRESSÃO SEMANAL ESPAÇADA (1 GRANDE CAMADA POR SEMANA — SEM PRESSA NA SEMANA 1!) ---
    const rules = [
      '<strong>[SEMANA 1]</strong> <strong>RG + Formulário:</strong> Confira apenas se o <strong>RG está na validade</strong> e se o <strong>Nome é 100% idêntico</strong> (cuidado com erro de 1 letra!).'
    ];
    const allowedIssues = ['expired_rg', 'name_mismatch', 'name_typo'];

    if (dayNumber >= 2) {
      rules.push('<strong>[DIA 2+]</strong> <strong>⚧ SEXO (M/F):</strong> Conferência obrigatória! Verifique se o <strong>Sexo no RG</strong> bate com o cidadão no guichê e com o <strong>Formulário</strong>!');
      allowedIssues.push('gender_mismatch');
    }

    if (week >= 2) {
      rules.push('<strong>[SEMANA 2+]</strong> Confira <strong>Foto vs Rosto</strong> e <strong>🛂 Cidades do Passaporte</strong> (Manual → Cidades: rotacionam todo dia entre Liberadas e Bloqueadas!).');
      if (professionDecree) {
        rules.push(`<strong>[SEMANA 2+]</strong> <strong>💼 PROFISSÕES HOJE:</strong> ⛔ PROIBIDAS: <strong>${professionDecree.bannedRoles.join(', ')}</strong> · ⭐ ENTRADA GARANTIDA: <strong>${professionDecree.vipRoles.join(', ')}</strong> (veja o motivo idiota no Jornal!).`);
      }
      allowedIssues.push('photo_mismatch', 'invalid_city', 'banned_profession');
    }
    if (week >= 3) {
      rules.push('<strong>[SEMANA 3+]</strong> <strong>Abertura de Firma / Certidão</strong> exigem <strong>Guia de Taxa (DAR) PAGA</strong>. Instalados: <strong>☢️ RAIO-X</strong> e <strong>🔫 REVÓLVER [G]</strong>!');
      allowedIssues.push('missing_tax', 'tax_unpaid', 'tax_name_mismatch', 'xray_contraband');
    }
    if (week >= 4) {
      rules.push('<strong>[SEMANA 4+]</strong> Confira <strong>Selo Verde (★)</strong> + <strong>🔦 LUZ UV [U]</strong> (marca oficial) + <strong>Maior de 18 anos</strong>.');
      allowedIssues.push('forged_seal', 'uv_forged', 'underage');
    }
    if (week >= 5) {
      rules.push('<strong>[SEMANA 5+]</strong> Consulte <strong>RESTRITOS</strong> no Manual e use a <strong>⚖️ BALANÇA</strong> (tolerância ±5kg).');
      allowedIssues.push('wanted_person', 'weight_mismatch');
    }
    const baggageQuota = week >= 6
      ? (week <= 14 ? 3 + (week - 6) * 2 : 19 + Math.floor((week - 14) / 4))
      : 0;
    if (week >= 6) {
      rules.push(`<strong>[SEMANA 6+]</strong> <strong>💼 MALAS &amp; ESTEIRA (${baggageQuota} malas):</strong> Inspecione malas dos cidadãos e cumpra a cota de <strong>${baggageQuota} bagagens</strong> na <strong>🚚 ESTEIRA</strong> (+R$ 8 cada; faltar na cota = -R$ 25)!`);
      allowedIssues.push('luggage_contraband');
    }
    if (week >= 7) {
      rules.push('<strong>[SEMANA 7+]</strong> Confira <strong>🧬 DIGITAIS</strong>, <strong>Tipo Sanguíneo</strong> (RG vs Formulário) e <strong>Data do Formulário</strong> (deve ser HOJE).');
      allowedIssues.push('fingerprint_mismatch', 'blood_mismatch', 'wrong_form_date');
    }
    if (week >= 8) {
      rules.push('<strong>[SEMANA 8+]</strong> Use o <strong>☎️ TELEFONE</strong> para ligar no trabalho declarado e confirmar se o cidadão ainda trabalha lá!');
      allowedIssues.push('fake_job');
    }
    if (week >= 9) {
      rules.push(`<strong>[SEMANA 9+]</strong> Confira a <strong>📐 ALTURA</strong> na régua da parede (±10cm), <strong>Assinatura</strong>, Protocolo <strong>"${protocolPrefix}-"</strong> e cuidado com <strong>👮 POLICIAIS CORRUPTOS</strong> exigindo propina pra Guarda trabalhar!`);
      allowedIssues.push('height_mismatch', 'missing_signature', 'wrong_protocol');
    }
    if (week >= 10) {
      rules.push(`<strong>[SEMANA 10+]</strong> Use o <strong>🌡️ TERMÔMETRO</strong> (&gt;38,5°C), <strong>Carteira de Vacinação</strong> (${requiredVaccine}) e confira <strong>📸 PROCURADOS POR FOTO</strong> no Manual (bandidos agora falsificam o nome!).`);
      allowedIssues.push('fever_quarantine', 'vaccine_invalid', 'wanted_by_photo');
    }
    if (week >= 11) {
      rules.push('<strong>[SEMANA 11+]</strong> <strong>🎙️ POLÍGRAFO (Perguntas Prontas):</strong> Use as perguntas do polígrafo para pegar mentirosos com documentos aparentemente limpos + <strong>📑 Contradições Lógicas</strong> (Solteiro/Pensão e CEP)!');
      allowedIssues.push('polygraph_liar', 'logic_contradiction');
    }
    if (coupActive) {
      rules.unshift('<strong>[🎖️ GOLPE DE ESTADO!]</strong> O General tomou o poder! Apenas RGs com o <strong>SELO IMPERIAL DOURADO (♛)</strong> são aceitos esta semana — selos antigos = INDEFERIDO!');
      allowedIssues.push('coup_old_seal');
    }

    // --- SEMANAS AVANÇADAS (SEMANA 12 A 16+ — ESCALADA INFINITA!) ---
    if (week >= 12) {
      const cq = CIVIC_QUESTIONS[(week - 1) % CIVIC_QUESTIONS.length];
      rules.push(`<strong>[SEMANA 12+]</strong> <strong>🕵️ TESTE CÍVICO:</strong> Espiões infiltrados erram a pergunta da semana ("${cq.question}" → <strong>${cq.correctHint}</strong>) + <strong>⛓️ PRISÃO OBRIGATÓRIA</strong> para criminosos graves!`);
      allowedIssues.push('spy_infiltrator');
    }

    const taxRate = week >= 13 ? (week % 2 === 0 ? 0.1 : 0.2) : 0;
    const taxRatePct = Math.round(taxRate * 100);
    if (week >= 13) {
      rules.push(`<strong>[SEMANA 13+]</strong> <strong>🧾 IMPOSTO (${taxRatePct}%):</strong> Confira se a DAR paga <strong>${taxRatePct}% da Renda</strong> + rejeite <strong>📅 Datas Impossíveis</strong> e <strong>🏦 Bancos Clandestinos</strong>!`);
      allowedIssues.push('tax_evasion', 'impossible_date', 'fake_bank');
    }
    if (week >= 14) {
      rules.push('<strong>[SEMANA 14+]</strong> <strong>📑 ANTECEDENTES CRIMINAIS</strong> (NADA CONSTA + Nº RG) + <strong>🧾 Contas Escolhíveis</strong> no fim do dia!');
      allowedIssues.push('record_mismatch');
    }
    if (week >= 15) {
      rules.push('<strong>[SEMANA 15+]</strong> <strong>📻 RÁDIO AO VIVO (12:00)</strong> + <strong>🔧 Falha/Superaquecimento</strong> de equipamentos!');
    }
    if (week >= 16) {
      rules.push('<strong>[SEMANA 16+]</strong> <strong>💣 PACOTES-BOMBA</strong> na mesa + <strong>✍️ Caligrafia</strong> (assinatura desenhada) + <strong>🌀 Modo Pesadelo</strong> (2 eventos)!');
      allowedIssues.push('forged_signature');
    }

    // Anistia Pegadinha (Semana 14+ dias pares) + Meta Mínima (Semana 2+) + Inflação
    let amnesty = null;
    if (week >= 14 && dayNumber % 2 === 0) {
      amnesty = {
        id: 'amnesty_1983',
        label: '🃏 ANISTIA DE HOJE: RGs vencidos em <strong>1983</strong> estão temporariamente LIBERADOS (NÃO indefira por isso!)'
      };
      rules.unshift(`<strong>[ANISTIA PEGADINHA]</strong> ${amnesty.label}`);
    }

    const minQuota = week >= 2 ? Math.max(5, Math.floor(citizenCount * 0.55)) : 0;
    if (minQuota > 0) {
      rules.push(`<strong>[META MÍNIMA]</strong> Atenda pelo menos <strong>${minQuota} cidadãos</strong> antes das 17:00 (ou leve multa de -R$ 30 por baixa produtividade!).`);
    }

    // Inflação semanal inclinada da República de Burocrátia
    const rentCost = 20 + (week - 1) * 9;
    const foodCost = 15 + (week - 1) * 7;
    const heatCost = week >= 14 ? 18 + (week - 14) * 5 : 0;

    // --- SEMANAS EXTREME (SEMANA 17 A 22+ ∞) ---
    if (week >= 14) {
      rules.push('<strong>[SEMANA 14+]</strong> <strong>🎩 DISFARCES:</strong> Cidadãos de chapéu/óculos escuros podem estar disfarçados — clique em <strong>🎩 TIRAR DISFARCE</strong>!');
    }
    if (week >= 15) {
      rules.push('<strong>[SEMANA 15+]</strong> <strong>🩹 SINAIS PARTICULARES:</strong> Confira se o <em>Sinal Particular</em> no RG (barba/óculos/chapéu) existe de verdade no rosto!');
      allowedIssues.push('trait_mismatch');
    }
    if (week >= 16) {
      rules.push('<strong>[SEMANA 16+]</strong> <strong>🧮 DÍGITO DO RG:</strong> Nascidos em ano PAR devem ter Nº do RG terminado em dígito PAR (e ÍMPAR → ÍMPAR)!');
      allowedIssues.push('rg_checkdigit_bad');
    }
    if (week >= 17) {
      rules.push('<strong>[SEMANA 17+]</strong> <strong>🔒 FUNDO FALSO + 👴 IDADE vs APARÊNCIA:</strong> Cheque Fundo Falso na Esteira e rejeite jovens com RG de idoso (ou vice-versa)!');
      allowedIssues.push('age_appearance_mismatch');
    }
    const validVisaCodes = ['BRC', 'CAR', 'IMP', 'REP', 'DOC'];
    const validVisaCodeToday = validVisaCodes[(week + dayNumber) % validVisaCodes.length];
    if (week >= 18) {
      rules.push('<strong>[SEMANA 18+]</strong> <strong>🎫 PASSAGEM (CRUZAMENTO TRIPLO) + 📻 VOO/ÔNIBUS + 📞 COMPARSA:</strong> A cidade da Passagem deve bater com o RG e clique em <strong>📻 CHECAR LINHA</strong>!');
      allowedIssues.push('ticket_mismatch', 'fake_flight');
    }
    if (week >= 19) {
      rules.push('<strong>[SEMANA 19+]</strong> <strong>🔪 ITENS CAMUFLADOS NA MALA + 🕵️‍♂️ CORREGEDORIA:</strong> Desmonte objetos suspeitos na mala (ursinho/garrafa/rádio) — mas quebrar item inocente gera multa!');
      allowedIssues.push('hidden_camo_contraband');
    }
    if (week >= 20) {
      rules.push(`<strong>[SEMANA 20+]</strong> <strong>📄 CÓD. VISTO (${validVisaCodeToday}) + ⚡ RACIONAMENTO:</strong> Passagens devem conter o código de visto oficial <strong>"${validVisaCodeToday}"</strong> + gire a ⚡ Manivela!`);
      allowedIssues.push('forged_visa_code');
    }

    const warCountries = week >= 21
      ? [FOREIGN_COUNTRIES[week % FOREIGN_COUNTRIES.length], FOREIGN_COUNTRIES[(week + 2) % FOREIGN_COUNTRIES.length]]
      : [];
    if (week >= 21) {
      rules.push(`<strong>[SEMANA 21+]</strong> <strong>🌍 PAÍSES EM GUERRA + 📅 CARIMBOS DE VIAGEM:</strong> Rejeite <strong>${warCountries.join('</strong>/<strong>')}</strong> e carimbos com data de saída anterior à entrada!`);
      allowedIssues.push('war_country', 'impossible_travel_stamps');
    }
    if (week >= 22) {
      rules.push('<strong>[SEMANA 22+]</strong> <strong>🩻 RAIO-X CAMADA 2 (INTERNO) + 🖋️ TINTA + MULTA 2×:</strong> Use Camada 2 no Raio-X para pegar cápsulas/chips internos!');
      allowedIssues.push('internal_contraband');
    }
    if (week >= 23) {
      rules.push('<strong>[SEMANA 23+]</strong> <strong>🧠 MENTIRA CRUZADA + ⏱️ PRESSÃO:</strong> Golpistas se contradizem nas perguntas prontas; 2+ perguntas pressionam o suspeito!');
      allowedIssues.push('interrogation_contradiction');
    }
    if (week >= 24) {
      rules.push('<strong>[SEMANA 24+]</strong> <strong>🔊 SOTAQUE:</strong> Use o <strong>🔊 SOTAQUE</strong> no painel para detectar espiões com fala estrangeira!');
      allowedIssues.push('accent_spy');
    }
    if (week >= 25) {
      rules.push('<strong>[SEMANA 25+]</strong> <strong>🧪 REAGENTE QUÍMICO (3/dia):</strong> Papel oficial fica AMARELO; papel falsificado fica ROXO!');
      allowedIssues.push('fake_paper_chem');
    }
    if (week >= 26) {
      rules.push('<strong>[SEMANA 26+]</strong> <strong>🔍 LUPA DE MICROIMPRESSÃO:</strong> Confira se o micro-código escondido no RG bate com o Nº de Registro!');
      allowedIssues.push('microprint_mismatch');
    }
    if (week >= 27) {
      rules.push('<strong>[SEMANA 27+]</strong> <strong>🕵️‍♂️ RG CLONADO NO TURNO:</strong> Confira o <strong>📋 HISTÓRICO</strong> — impostores copiam o Nº de RG de quem passou antes!');
      allowedIssues.push('cloned_rg_shift');
    }
    if (week >= 28) {
      rules.push('<strong>[SEMANA 28+]</strong> <strong>🧮 BALANÇA COMBINADA:</strong> Com mala, a balança soma <em>Cidadão + Mala</em> — desconte o peso da mala na etiqueta!');
    }
    if (week >= 29) {
      rules.push('<strong>[SEMANA 29+]</strong> <strong>🦠 SURTO CONTAGIOSO:</strong> Rejeite cidadãos com sintomas visuais (olhos vermelhos/tosse) ou sua família adoece amanhã!');
      allowedIssues.push('contagion_visual');
    }
    const circuitBreakerActive = week >= 30 && dayNumber % 2 === 0;
    if (circuitBreakerActive) {
      rules.unshift('<strong>[SEMANA 30+ ⚡ DISJUNTOR!]</strong> Apagão parcial: apenas <strong>2 equipamentos eletrônicos</strong> podem ficar ativos ao mesmo tempo hoje!');
    }
    const conditionalExceptionActive = week >= 31;
    if (conditionalExceptionActive) {
      rules.unshift('<strong>[SEMANA 31+ 🔄 EXCEÇÃO CONDICIONAL]</strong> Cidades bloqueadas são proibidas — <strong>EXCETO</strong> se o cidadão tiver <strong>⭐ Profissão VIP</strong> (NÃO indefira essa exceção!).');
    }
    const advCfg = window.AdvancedSystems ? window.AdvancedSystems.getWeeklyAdvancedConfig(week, dayNumber) : {};
    if (week >= 15 && advCfg.embargoedItem) {
      rules.push(`<strong>[SEMANA 15+ 🌍 EMBARGO]</strong> Item comum proibido esta semana na mala: <strong>${advCfg.embargoedItem.icon} ${advCfg.embargoedItem.name}</strong>!`);
    }
    if (week >= 16 && advCfg.safeBombWire) {
      rules.push(`<strong>[SEMANA 16+ 💣 FIO DA BOMBA]</strong> Em pacotes-bomba esta semana, corte SEMPRE o <strong>${advCfg.safeBombWire.label}</strong>!`);
    }
    if (week >= 32) {
      rules.push('<strong>[SEMANA 32+ 🔏 CARIMBO DUPLO]</strong> Formulários marcados com <em>EXIGE VISTO FISCAL</em> precisam do carimbo <strong>🔏 VISTO</strong> ANTES do Deferido/Indeferido!');
    }
    if (week >= 33) {
      rules.push('<strong>[SEMANA 33+ 📑 FIADOR]</strong> Confira se o <strong>Fiador</strong> no Formulário não está na lista de RESTRITOS!');
      allowedIssues.push('wanted_guarantor');
    }
    if (week >= 34 && advCfg.currencyToday) {
      rules.push(`<strong>[SEMANA 34+ 💱 CÂMBIO]</strong> Taxas em <strong>${advCfg.currencyToday.code}</strong> (${advCfg.currencyToday.name}: ${advCfg.currencyToday.mult}×) precisam cobrir o valor real!`);
      allowedIssues.push('currency_shortfall');
    }
    if (week >= 35) {
      rules.push('<strong>[SEMANA 35+ 🕒 JANELA DE HORÁRIO]</strong> Passes MATUTINOS só valem até 12:00; VESPERTINOS só após 13:00!');
      allowedIssues.push('wrong_time_window');
    }
    if (advCfg.legalizedBribeWeek) {
      rules.push('<strong>[SEMANA 36+ 🧾 PROPINA OFICIAL]</strong> Subornos com <em>NOTA FISCAL OFICIAL</em> são obrigatórios e dão +GOV!');
    }
    if (week >= 37) {
      rules.push('<strong>[SEMANA 37+ 🔍 EMENDA NA UV]</strong> Passe a <strong>Luz UV [U]</strong> no RG para pegar bordas coladas/adulteradas!');
      allowedIssues.push('glued_rg_edge');
    }
    if (week >= 38 && advCfg.secretKeyword) {
      rules.push(`<strong>[SEMANA 38+ 🕵️ SENHA SECRETA]</strong> Agentes aliados falam: <em>"${advCfg.secretKeyword}"</em> (+R$ 45 se aprovar!).`);
    }
    if (week >= 39) {
      rules.push('<strong>[SEMANA 39+ 📡 JAMMER]</strong> Espiões embaralham o Telefone/Console — clique em <strong>📡 NEUTRALIZAR</strong> ou chame a Guarda!');
      allowedIssues.push('signal_jammer');
    }
    if (week >= 40) {
      rules.push('<strong>[SEMANA 40+ 🎭 2º PASSAPORTE]</strong> 2º passaporte escondido na mala = espionagem imediata!');
      allowedIssues.push('second_passport_luggage');
    }
    if (week >= 41) {
      rules.push('<strong>[SEMANA 41+ 🗣️ GÍRIA LOCAL]</strong> Use a pergunta #10 (ditado local) para desmascarar espiões estrangeiros!');
      allowedIssues.push('slang_spy');
    }
    if (advCfg.privatizedCosts) {
      rules.push('<strong>[SEMANA 42+ 🏛️ PRIVATIZADO]</strong> Guichê privatizado: cada carimbada custa -R$ 2 e cada tiro -R$ 8!');
    }
    const requiredInkColor = week >= 19 ? (dayNumber % 2 === 0 ? 'AZUL' : 'PRETA') : null;
    if (week >= 15) {
      rules.push('<strong>[SEMANA 15+ 📸 CLOSE-UP &amp; 🧬 DUPLAS]</strong> Use <strong>📸 ZOOM</strong> para pegar próteses/maquiagem falsa e confira parentesco em duplas!');
      allowedIssues.push('prosthetic_disguise', 'fake_kinship');
    }
    if (week >= 16) {
      rules.push('<strong>[SEMANA 16+ 💳 RENDA ABSURDA]</strong> Rejeite profissões humildes declarando R$ 45.000/mês (lavagem de dinheiro)!');
      allowedIssues.push('absurd_income_launder');
    }
    if (week >= 18) {
      rules.push('<strong>[SEMANA 18+ 📦 ENVELOPE PESADO]</strong> Envelopes suspeitos na mesa podem esconder contrabando!');
      allowedIssues.push('heavy_envelope_fraud');
    }
    if (requiredInkColor) {
      rules.push(`<strong>[SEMANA 19+ 🖋️ COR DA TINTA]</strong> Hoje apenas formulários em tinta <strong>${requiredInkColor}</strong> são válidos!`);
      allowedIssues.push('wrong_ink_color');
    }
    if (week >= 20) {
      rules.push('<strong>[SEMANA 20+ 🗺️ ROTA IMPOSSÍVEL]</strong> Rejeite passagens com distância/tempo fisicamente impossíveis!');
      allowedIssues.push('impossible_route');
    }
    if (era && era.id === 'nuclear') {
      rules.push('<strong>[ERA NUCLEAR ☢️ BAGAGENS]</strong> Passe o Geiger nas malas — bagagens radioativas são proibidas!');
      allowedIssues.push('nuclear_bag_rad');
    }
    const promoCode = `CARIMBO-${10 + ((dayNumber * 17 + week * 13) % 89)}`;

    // --- 20 FERRAMENTAS ENDGAME SUPREMO (SEMANAS 23 A 42+ ∞) ---
    ENDGAME_TOOLS.forEach(tool => {
      if (week >= tool.unlockWeek) {
        rules.push(`<strong>[SEMANA ${tool.unlockWeek}+]</strong> <strong>${tool.icon} ${tool.name}:</strong> ${tool.rule}`);
        allowedIssues.push(tool.issueId);
      }
    });

    if (decrees.length > 0) {
      decrees.forEach(dec => rules.push(`<strong>[DECRETO]</strong> ${dec.label}`));
      allowedIssues.push('decree_violation');
    }

    let intro = `Semana ${week} · Dia ${dayNumber} — A fila lá fora cresceu para ${citizenCount} cidadãos. Mantenha o foco apesar das distrações e armadilhas!`;
    if (dayNumber === 1) {
      intro = 'Semana 1 · Dia 1 — Bem-vindo ao Guichê 04! Nesta primeira semana, foque apenas em conferir Validade do RG e Nome idêntico.';
    } else if (week === 1) {
      intro = `Semana 1 · Dia ${dayNumber} — Continue treinando Validade do RG e Nome exato (cuidado com erros de 1 letra e subornos!).`;
    } else if (dayInWeek === 1) {
      intro = `NOVA SEMANA (SEMANA ${week})! O Ministério adicionou uma NOVA verificação obrigatória e a fila aumentou para ${citizenCount} pessoas!`;
    }

    const note = week === 1
      ? 'Armadilha: Cuidado com nomes com 1 letra trocada e Auditores Disfarçados oferecendo suborno!'
      : `Semana ${week}: ${citizenCount} cidadãos na fila. Todas as normas das semanas anteriores continuam acumuladas!`;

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
      professionDecree,
      coupActive,
      era,
      regimeName,
      warCountries,
      validVisaCodeToday,
      circuitBreakerActive,
      conditionalExceptionActive,
      advCfg,
      requiredInkColor,
      promoCode,
      decrees,
      event,
      secondEvent,
      activeEvents,
      fraudRate: Math.min(0.84, 0.44 + (week - 1) * 0.07 + dayInWeek * 0.025),
      bribeRate: Math.min(0.52, 0.26 + week * 0.04),
      auditorTrapRate: dayNumber >= 2 ? Math.min(0.30, 0.10 + week * 0.03) : 0.08,
      extortionRate: dayNumber >= 2 ? Math.min(0.48, 0.22 + (week - 1) * 0.05) : 0
    };
  }

  // --- CARTÕES / PANFLETOS DE SERVIÇOS COM MENSAGEM ESCONDIDA ATRÁS (> 43.000 COMBINAÇÕES DE VERSO!) ---
  const SERVICE_CATEGORIES = [
    { icon: '💋', theme: 'pink', title: 'ACOMPANHANTES "NOITE SEM CARIMBO"', tag: 'SIGILO ABSOLUTO · 24H', phone: '555-6969' },
    { icon: '🏠', theme: 'blue', title: 'IMOBILIÁRIA "CATIVEIRO PREMIUM"', tag: 'KITNETS SEM JANELA', phone: '555-0142' },
    { icon: '⚖️', theme: 'gold', title: 'DR. MALAQUIAS — ADVOGADO', tag: 'PORTA DE CADEIA & HABEAS', phone: '555-0190' },
    { icon: '🗂️', theme: 'green', title: 'DESPACHANTE FANTASMA 24H', tag: 'SUMIMOS COM MULTAS', phone: '555-0404' },
    { icon: '🥩', theme: 'red', title: 'CLÍNICA ESTÉTICA & AÇOUGUE DO ZÉ', tag: 'BOTOX E PICANHA', phone: '555-0192' },
    { icon: '💰', theme: 'gold', title: 'AGIOTA EXPRESS "QUEBRA-OSSO"', tag: 'CRÉDITO SEM CONSULTA', phone: '555-0138' },
    { icon: '⚰️', theme: 'purple', title: 'FUNERÁRIA "SORRISO ETERNO"', tag: 'PLANO FAMILIAR VIP', phone: '555-0666' },
    { icon: '🕵️', theme: 'blue', title: 'DETETIVE "OLHO NO BURACO"', tag: 'INVESTIGAÇÃO CONJUGAL', phone: '555-0007' },
    { icon: '🔮', theme: 'purple', title: 'MÃE DINÁ QUÂNTICA & COACH', tag: 'TRAGO SEU EX EM 3 DIAS', phone: '555-0777' },
    { icon: '🏩', theme: 'pink', title: 'MOTEL "ESTRELA SOLITÁRIA"', tag: 'PERNOITE COM ESPELHO', phone: '555-0169' },
    { icon: '🔑', theme: 'green', title: 'CHAVEIRO & ARROMBAMENTOS LTDA', tag: 'ABRIMOS ATÉ COFRE', phone: '555-0155' },
    { icon: '🖨️', theme: 'red', title: 'GRÁFICA DO PORÃO OFICIAL*', tag: 'SELOS E CARIMBOS', phone: '555-0137' },
    { icon: '🩺', theme: 'blue', title: 'CLÍNICA DE ATESTADOS MÁGICOS', tag: 'FOLGA GARANTIDA', phone: '555-0911' },
    { icon: '📉', theme: 'gold', title: 'CURSO DE SONEGAÇÃO AVANÇADA', tag: 'PAGUE ZERO AO ESTADO', phone: '555-0037' },
    { icon: '🦷', theme: 'green', title: 'BORRACHARIA & DENTISTA POPULAR', tag: 'CALIBRAMOS SUA ARCADA', phone: '555-0244' },
    { icon: '🫀', theme: 'red', title: 'CONSÓRCIO DE RINS & GELADEIRAS', tag: 'TROQUE HOJE MESMO', phone: '555-0235' }
  ];

  const SERVICE_SLOGANS = [
    'Atendimento discreto até no horário do expediente!',
    'Aceitamos notas de R$ 37, cheques sem fundo e favores!',
    'Desconto especial de 40% para funcionários do Guichê 04!',
    'Qualidade duvidosa, mas satisfação quase garantida!',
    'Não fazemos perguntas — e esperamos que você também não!',
    'Mais rápido que a Guarda, mais barato que o Ministro!',
    'Traga seu carimbo e ganhe um brinde suspeito na hora!',
    'Aberto de madrugada no beco atrás do Ministério!',
    'O único serviço que o governo ainda não conseguiu taxar!',
    'Recomendado por 9 em cada 10 cidadãos com ficha suja!'
  ];

  const SERVICE_PROMOS = [
    '🎁 PROMOÇÃO: Na 3ª visita o café é por nossa conta!',
    '🔥 SÓ HOJE: Pague em 12x no carnê ou com 1 documento!',
    '⭐ VIP: Apresente este panfleto e entre pela porta dos fundos.',
    '💸 DESCONTO: 50% OFF pra quem trabalha atrás do vidro!',
    '🤫 CORTESIA: Primeira consulta sem testemunhas!',
    '🚨 URGENTE: Vagas limitadas antes da próxima batida policial!',
    '🍷 BRINDE: Vinho estatal vencido em 1979 incluso!',
    '🎟️ CUPOM: Vale 1 favor sem recibo e sem nota fiscal.',
    '⚡ EXPRESS: Resolvemos em 15 minutos ou devolvemos seu medo!',
    '🏆 GARANTIA: Se der cadeia, o advogado vai junto!'
  ];

  const BACK_OPENINGS = [
    { tone: 'ousada', badge: '🔥 PROPOSTA OUSADA', text: 'Ei, bonitão(ona) do Guichê 04... vi você carimbando com firmeza e' },
    { tone: 'ousada', badge: '🔥 PROPOSTA OUSADA', text: 'Psst... depois das 17:00 eu passo aí atrás do balcão porque' },
    { tone: 'ousada', badge: '🔥 PROPOSTA OUSADA', text: 'Não mostra pro guarda! Se você me liberar hoje, prometo que' },
    { tone: 'ousada', badge: '🔥 PROPOSTA OUSADA', text: 'Fiquei 2 horas na fila só admirando seu uniforme apertado e' },
    { tone: 'absurda', badge: '😂 ABSURDO', text: 'Confissão urgente: eu não precisava de registro nenhum, mas' },
    { tone: 'absurda', badge: '😂 ABSURDO', text: 'Atenção oficial: o pombo da janela é espião do síndico e' },
    { tone: 'absurda', badge: '😂 ABSURDO', text: 'Escrevi isso às 3h da manhã no banheiro do cartório porque' },
    { tone: 'absurda', badge: '😂 ABSURDO', text: 'Minha sogra mandou te avisar no verso deste cartão que' },
    { tone: 'ameaca', badge: '☠️ AMEAÇA', text: 'Escuta bem, ratinho de cartório: nós sabemos onde você mora e' },
    { tone: 'ameaca', badge: '☠️ AMEAÇA', text: 'Não se faça de santo! Temos fotos do que você fez no expediente e' },
    { tone: 'ameaca', badge: '☠️ AMEAÇA', text: 'Último aviso amigável da firma: se o próximo amigo nosso for barrado,' },
    { tone: 'ameaca', badge: '☠️ AMEAÇA', text: 'Seu nome já está no caderninho preto do submundo, então' },
    { tone: 'esquema', badge: '🤫 ESQUEMA', text: 'Negócio sigiloso entre adultos cansados de pagar aluguel:' },
    { tone: 'esquema', badge: '🤫 ESQUEMA', text: 'Quer triplicar seu salário de miséria até sexta-feira?' },
    { tone: 'esquema', badge: '🤫 ESQUEMA', text: 'Um contato no Ministério me garantiu que você é "flexível" e' },
    { tone: 'esquema', badge: '🤫 ESQUEMA', text: 'Esquece o manual de normas por um segundo:' }
  ];

  const BACK_CORES = [
    'quero testar se você tem essa mesma energia fora do guichê',
    'tenho uma suíte reservada com espelho no teto e zero burocracia',
    'preciso de alguém que saiba usar as mãos tão bem quanto esse carimbo',
    'tô te devendo uma massagem "relaxante" que nenhum RH aprovaria',
    'meu advogado jurou que suborno com carinho não dá processo',
    'escondi um queijo vencido de 1978 embaixo da cadeira do Ministro',
    'descobri que o café estatal é feito com água de radiador e lágrimas',
    'tentei alugar um cativeiro de 4m² e o corretor pediu 3 fiadores',
    'vamos riscar o vidro do seu guichê e mandar a conta pro seu sogro',
    'o pessoal do beco vai aparecer na sua porta cobrando "taxa de proteção"',
    'sua coleção de carimbos vai acordar nadando no esgoto municipal',
    'vamos vazar pro jornal que você aceita propina em vale-mortadela',
    'pago R$ 500 por fora pra você "perder" a pasta do meu processo',
    'temos um carregamento de pepinos suspeitos chegando na terça-feira',
    'posso arrumar um atestado médico de 90 dias com assinatura do prefeito',
    'se você fingir que não viu nada, eu quito seu aluguel do mês inteiro'
  ];

  const BACK_PUNCHLINES = [
    '— me liga hoje à noite usando o codinome "CARIMBO QUENTE".',
    '— traz o uniforme, mas deixa a gravata em casa. 😉',
    '— prometo que vai ser bem melhor do que atender essa fila infernal!',
    '— se topar, pisca duas vezes pro vidro antes de chamar o próximo.',
    '— juro que não conto pra sua família no apartamento!',
    '— mas por favor, lava a mão antes porque esse balcão tá nojento.',
    '— se recusar, vou espalhar que você gosta de pagar imposto.',
    '— não diga que eu não avisei quando a sirene tocar!',
    '— rasga esse cartão depois de ler (ou engole logo de uma vez).',
    '— o pagamento cai em notas de R$ 37 fresquinhas do porão.',
    '— responda pelo telefone público da esquina às 23:45.',
    '— lembre-se: ninguém aqui é santo em Burocrátia.',
    '— assinado com tinta de batom barato e desespero.',
    '— PS: adorei o vasinho... quer dizer, o jeito que você olha pro RG!'
  ];

  const BACK_SIGNATURES = [
    '— Sua Admiradora Secreta da Fila',
    '— "A Gerência" do Beco 09',
    '— Dr. Malaquias (OAB Cassada)',
    '— Fã nº 1 do Guichê 04',
    '— Sindicato dos Sonegadores',
    '— Corretor Clandestino',
    '— Uma Vizinha Solitária',
    '— O Primo da Gráfica',
    '— Cliente Insatisfeito(a)',
    '— Agente Sem Carimbo',
    '— Acompanhante VIP #12',
    '— Anônimo Armado'
  ];

  const BACK_UV_SECRETS = [
    'UV: "SALA 69 DO MOTEL ESTRELA — SENHA: DEFERIDO"',
    'UV: "A CÂMERA DO CORREDOR ESTÁ DESLIGADA HOJE ÀS 16H"',
    'UV: "NÃO CONFIE NO PRÓXIMO CIDADÃO DE CHAPÉU"',
    'UV: "O MINISTRO TAMBÉM É CLIENTE VIP DESTE SERVIÇO"',
    'UV: "SE ESTIVER LENDO ISSO NA LUZ UV, VOCÊ É CURIOSO DEMAIS!"',
    'UV: "DEIXEI UM ENVELOPE ATRÁS DA LIXEIRA DO BANHEIRO"'
  ];

  // --- PROPOSTAS INTERATIVAS NO VERSO DOS BILHETES (451.584+ VARIAÇÕES DE HUMOR ÁCIDO, LUCROS E RISCOS FUTUROS!) ---
  const FLYER_PROP_SCHEMES = [
    { id: 'organ_broker', badge: '🫀 PROPOSTA CLANDESTINA', tone: 'crime', acceptLabel: '✅ ACEITAR ESQUEMA', cashMin: 80, cashMax: 150, riskPct: 45, heat: 18, repGov: -10, repOutlaw: 10 },
    { id: 'fake_diploma', badge: '📜 FALSIFICAÇÃO EXPRESSA', tone: 'crime', acceptLabel: '✅ FECHAR NEGÓCIO', cashMin: 55, cashMax: 110, riskPct: 35, heat: 12, repGov: -8, repOutlaw: 6 },
    { id: 'tax_launder', badge: '🧺 LAVAGEM DE VERBA', tone: 'crime', acceptLabel: '✅ LAVAR POR FORA', cashMin: 70, cashMax: 135, riskPct: 40, heat: 15, repGov: -10, repOutlaw: 8 },
    { id: 'rebel_smuggle', badge: '✊ MISSÃO REBELDE', tone: 'rebel', acceptLabel: '✊ ACEITAR MISSÃO', cashMin: 50, cashMax: 95, riskPct: 35, heat: 14, repGov: -12, repRebel: 14 },
    { id: 'syndicate_hit', badge: '☠️ CONTRATO DO SUBMUNDO', tone: 'threat', acceptLabel: '☠️ ACEITAR CONTRATO', cashMin: 95, cashMax: 170, riskPct: 52, heat: 22, repGov: -14, repOutlaw: 14 },
    { id: 'spicy_deal', badge: '💋 PROPOSTA INDECENTE', tone: 'flirt', acceptLabel: '🔥 TOPAR ENCONTRO', cashMin: 40, cashMax: 90, riskPct: 32, heat: 8, sanityGain: 14, healthGain: 8 },
    { id: 'cult_ritual', badge: '⛪ CONVITE DA SEITA', tone: 'weird', acceptLabel: '🕯️ PARTICIPAR', cashMin: 45, cashMax: 85, riskPct: 30, heat: 6, sanityGain: 10, repCult: 14 },
    { id: 'crypto_scam', badge: '📉 PIRÂMIDE BUROCOIN', tone: 'weird', acceptLabel: '💸 INVESTIR AGORA', cashMin: 60, cashMax: 180, riskPct: 58, heat: 5 },
    { id: 'politician_coverup', badge: '🏛️ QUEIMA DE ARQUIVO', tone: 'crime', acceptLabel: '🔥 SUMIR COM PAPEL', cashMin: 85, cashMax: 160, riskPct: 42, heat: 16, repGov: 10, repRebel: -12 },
    { id: 'illegal_bet', badge: '🐓 APOSTA CLANDESTINA', tone: 'crime', acceptLabel: '🎲 APOSTAR', cashMin: 65, cashMax: 145, riskPct: 50, heat: 8 },
    { id: 'stolen_cargo', badge: '📦 CARGA "CAÍDA"', tone: 'crime', acceptLabel: '📦 RECEBER CARGA', cashMin: 45, cashMax: 95, riskPct: 34, heat: 12, ammoGain: 2 },
    { id: 'desperate_help', badge: '🆘 PEDIDO DE AJUDA', tone: 'help', acceptLabel: '🤝 AJUDAR PESSOA', cashMin: 20, cashMax: 65, riskPct: 28, heat: 4, sanityGain: 10, repRebel: 6 }
  ];

  const FLYER_PROP_OPENERS = [
    'Fala baixo, oficial — vi no seu olhar que esse salário de miséria não paga nem o miojo:',
    'Ei, carimbador! Esquece o código penal por 5 minutos e escuta essa oportunidade única:',
    'Entre nós dois (e as baratas do seu balcão), tenho um negócio que o Ministro faria sorrindo:',
    'Shhh! Não mostra pra câmera do teto — se você tiver coragem, sai daqui hoje com o bolso estufado:',
    'Olha, eu sei que você parece um santo atrás desse vidro, mas todo mundo tem um preço em Burocrátia:',
    'Proposta relâmpago antes que a sirene toque e o fiscal apareça:',
    'Já que o governo te rouba todo dia no imposto, que tal dar o troco hoje à noite?',
    'Recebi seu nome de um contato confiável no esgoto da prefeitura — presta atenção:',
    'Se você não tiver medo da Corregedoria nem da sua sogra, lê isso com carinho:',
    'Ninguém vai ficar sabendo (a menos que você conte bêbado no boteco):',
    'Tenho uma proposta tão indecente que até o diabo pediu segunda via autenticada:',
    'Esquece a ética por um segundo — ética não paga aluguel nem remédio:',
    'Ouvi dizer que no Guichê 04 tudo tem jeito se o envelope for gordo o suficiente:',
    'Você não me conhece, mas eu conheço o tamanho da sua dívida — topa resolver hoje?'
  ];

  const FLYER_PROP_CORES = [
    'preciso "desaparecer" com três processos de um deputado bêbado antes das 18h',
    'temos um lote de diplomas de Medicina impressos em papel de pão prontos pra carimbo',
    'um cliente VIP paga em dinheiro vivo por uma "inspeção corporal sem uniforme" hoje à noite',
    'o caminhão de munição e café do Ministério "tombou" magicamente na frente da minha garagem',
    'precisamos lavar a verba da ponte invisível usando o CNPJ da sua tia avó',
    'um milionário excêntrico quer comprar um rim seminovo (não precisa ser o seu!)',
    'a Resistência precisa passar uma caixa de panfletos explosivos sem passar no Raio-X',
    'o Sindicato paga caro pelo endereço residencial daquele fiscal chato do Guichê 02',
    'abrimos uma cota secreta na pirâmide de BuroCoin — 300% de lucro ou cadeia garantida',
    'a Seita do Grande Protocolo paga cachê pra você abençoar uns passaportes à meia-noite',
    'organizamos uma rinha clandestina de pombos-correio atrás do cartório — entra na banca',
    'meu primo fugiu da cadeia com o cofre do prefeito e precisa de um álibi carimbado',
    'preciso que você finja que não viu o contrabando no fundo falso do próximo caminhão',
    'uma viúva milionária quer te contratar pra dar uma "advertência severa" particular no apê 808',
    'estamos vendendo atestados de óbito em branco pra sonegadores fugirem do imposto',
    'um político quer alugar seu carimbo por 20 minutos pra aprovar o próprio aumento salarial'
  ];

  const FLYER_PROP_TWISTS = [
    '— lucro alto na hora, mas pode dar dor de cabeça feia em 2 a 4 dias!',
    '— juro que é 100% seguro (disse o cara que já foi preso 4 vezes).',
    '— se der errado, eu nego até a morte que te conheço!',
    '— paga em notas limpas… ou quase limpas, ignora a mancha vermelha.',
    '— se aceitar, sua consciência chora, mas seu bolso canta ópera!',
    '— cuidado: a Corregedoria anda grampeando até o micro-ondas do prédio.',
    '— se sua família descobrir, diga que ganhou no bingo da igreja.',
    '— é pegar ou largar antes que eu ofereça pro idiota do Guichê 03!',
    '— chance real de lucro absurdo ou de uma intimação surpresa na próxima semana!',
    '— não diga que não avisei quando baterem na sua porta às 6 da manhã!',
    '— assinado com tinta de contrabando e zero responsabilidade criminal.',
    '— pode dar tudo certo… ou virar manchete no Diário do Carimbo!',
    '— se der merda, a culpa é do estagiário!',
    '— risco extremo, humor duvidoso e pagamento garantido (talvez).'
  ];

  const FLYER_FUTURE_TROUBLES = [
    { kind: 'flyer_audit', title: '🕵️ CORREGEDORIA RASTREOU SEU BILHETE!', desc: 'Aquele esquema que você aceitou no verso do panfleto vazou! Confisco de -R$ 115 e +20% Calor Policial!', penaltyMoney: 115, heatDelta: 20 },
    { kind: 'flyer_blackmail', title: '😈 CHANTAGEM DO VERSO DO BILHETE!', desc: 'O contato daquele panfleto guardou sua assinatura e exigiu -R$ 95 de silêncio!', penaltyMoney: 95, heatDelta: 12 },
    { kind: 'flyer_scandal', title: '📰 ESCÂNDALO NO JORNAL POR CAUSA DO BILHETE!', desc: 'Descobriram sua parceria suspeita daquela proposta! Salário cortado em 40% por 2 dias!', salaryCutDays: 2 },
    { kind: 'flyer_revenge', title: '💥 CONTA COBRADA DO ESQUEMA ANTIGO!', desc: 'O negócio do panfleto azedou e sobrou pra você: -R$ 130 de prejuízo e +18% Calor!', penaltyMoney: 130, heatDelta: 18 }
  ];

  function generateServiceFlyer() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const cat = pick(SERVICE_CATEGORIES);
    const slogan = pick(SERVICE_SLOGANS);
    const promo = pick(SERVICE_PROMOS);
    const sig = pick(BACK_SIGNATURES);

    // 72% das vezes: PROPOSTA INTERATIVA (aceitar/ignorar) com 451.584+ variações!
    // 28% das vezes: comentário aleatório/sátira sem proposta (como pedido!)
    const isInteractiveProposal = Math.random() < 0.72;
    if (isInteractiveProposal) {
      const scheme = pick(FLYER_PROP_SCHEMES);
      const opener = pick(FLYER_PROP_OPENERS);
      const core = pick(FLYER_PROP_CORES);
      const twist = pick(FLYER_PROP_TWISTS);
      const reward = scheme.cashMin + Math.floor(Math.random() * (scheme.cashMax - scheme.cashMin + 1));
      const futureTrouble = pick(FLYER_FUTURE_TROUBLES);
      return {
        icon: cat.icon,
        theme: cat.theme,
        title: cat.title,
        tag: cat.tag,
        phone: cat.phone,
        slogan,
        promo,
        backTone: scheme.tone,
        backBadge: scheme.badge,
        backMessage: `${opener} ${core} ${twist}`,
        backSignature: sig,
        uvSecret: pick(BACK_UV_SECRETS),
        proposal: {
          schemeId: scheme.id,
          acceptLabel: scheme.acceptLabel,
          reward,
          riskPct: scheme.riskPct,
          heat: scheme.heat || 0,
          repGov: scheme.repGov || 0,
          repOutlaw: scheme.repOutlaw || 0,
          repRebel: scheme.repRebel || 0,
          repCult: scheme.repCult || 0,
          sanityGain: scheme.sanityGain || 0,
          healthGain: scheme.healthGain || 0,
          ammoGain: scheme.ammoGain || 0,
          futureTrouble,
          status: 'pending'
        }
      };
    }

    const open = pick(BACK_OPENINGS);
    const core = pick(BACK_CORES);
    const punch = pick(BACK_PUNCHLINES);
    return {
      icon: cat.icon,
      theme: cat.theme,
      title: cat.title,
      tag: cat.tag,
      phone: cat.phone,
      slogan,
      promo,
      backTone: open.tone,
      backBadge: open.badge,
      backMessage: `${open.text} ${core} ${punch}`,
      backSignature: sig,
      uvSecret: pick(BACK_UV_SECRETS),
      proposal: null
    };
  }

  // --- PÓS-GAME EXTREMO (7 SISTEMAS CRUEIS: CONTRATOS-ARMADILHA, DECRETO 14:00, VIPS INTOCÁVEIS, BORBOLETA, AUDITORIA) ---
  const ROUTINE_CONTRACT_POOL = [
    {
      title: 'VALE-COXINHA DO MINISTÉRIO',
      surface: 'Assine este recibo simples para receber +R$ 25 de bônus alimentar hoje!',
      reward: 25,
      trapText: 'CLÁUSULA 49-B (MICROTEXTO): O signatário assume pessoalmente dívida estatal de R$ 480 junto ao Agiota Oficial.',
      trapType: 'debt',
      trapValue: 480
    },
    {
      title: 'TERMO DE CIÊNCIA DE CARIMBO',
      surface: 'Protocolo rotineiro de atualização de tinta. Assine para ganhar +R$ 20 de adicional.',
      reward: 20,
      trapText: 'CLÁUSULA OCULTA (UV): Autoriza o confisco imediato de R$ 240 da conta do servidor para o fundo de viagens do Ministro.',
      trapType: 'cash',
      trapValue: 240
    },
    {
      title: 'RECIBO DE CADEIRA ERGONÔMICA',
      surface: 'Confirme o recebimento da almofada nova do Guichê (+R$ 30 de bônus de produtividade).',
      reward: 30,
      trapText: 'CLÁUSULA SECRETA (UV): Em caso de assinatura, o servidor cede 1 nível do seu imóvel atual para o Estado.',
      trapType: 'house',
      trapValue: 1
    },
    {
      title: 'DECLARAÇÃO DE FUNCIONÁRIO DO MÊS',
      surface: 'Assine a homenagem simbólica da repartição e leve +R$ 35 no fechamento!',
      reward: 35,
      trapText: 'ANEXO PENAL (UV): O signatário declara-se o único responsável pelo sumiço de processos (+40% Calor Policial!).',
      trapType: 'heat',
      trapValue: 40
    }
  ];

  function generateRoutineContract(week) {
    const base = ROUTINE_CONTRACT_POOL[Math.floor(Math.random() * ROUTINE_CONTRACT_POOL.length)];
    const isTrap = Math.random() < (week >= 18 ? 0.72 : 0.62);
    return {
      ...base,
      isTrap,
      inspected: false,
      status: 'pending',
      finePrint: isTrap ? base.trapText : 'CLÁUSULA ÚNICA: Benefício legítimo sem pegadinhas. Pode assinar com tranquilidade!'
    };
  }

  const MID_SHIFT_DECREES = [
    {
      id: 'double_fines_14h',
      title: '⚡ DECRETO RELÂMPAGO (14:00): TOLERÂNCIA ZERO!',
      desc: 'Qualquer erro ou advertência até as 17:00 agora aplica MULTA EM DOBRO (2×)!'
    },
    {
      id: 'sting_surge_14h',
      title: '⚡ DECRETO RELÂMPAGO (14:00): OPERAÇÃO MÃOS LIMPAS!',
      desc: 'Corregedoria na cola! Aceitar QUALQUER suborno até as 17:00 dispara confisco imediato!'
    },
    {
      id: 'vip_ban_14h',
      title: '⚡ DECRETO RELÂMPAGO (14:00): QUARENTENA DE URGÊNCIA!',
      desc: 'Toda aprovação até as 17:00 sofre taxa extraordinária de -R$ 6 e qualquer erro tira -12% Sanidade!'
    }
  ];

  const UNTOUCHABLE_VIPS = [
    {
      role: 'Sobrinho do Ministro',
      faction: 'gov',
      line: 'Sabe com quem está falando? Meu tio assina seu holerite! Carimba DEFERIDO logo nesse papel torto!',
      denyPenaltyText: 'O Ministro cortou -R$ 65 do seu caixa e intimidou sua família (-12% conforto)!',
      approvePenaltyText: 'Escândalo no jornal! Você cedeu ao nepotismo: -R$ 55 multa, -18% ✊ REB e +18% Calor!'
    },
    {
      role: 'Advogado do Sindicato do Crime',
      faction: 'outlaw',
      line: 'Meus documentos estão vencidos mesmo, e daí? Se você me barrar, a gente visita seu apartamento hoje à noite.',
      denyPenaltyText: 'Capangas riscaram sua porta e quebraram sua janela (-R$ 60, -15% Saúde e -12% conforto da família)!',
      approvePenaltyText: 'A Corregedoria viu você soltar o chefão: -R$ 55 multa, -20% 🏛️ GOV e +22% Calor!'
    },
    {
      role: 'Cunhado do General',
      faction: 'gov',
      line: 'Ordem direta do Quartel! Não interessa se a foto é do meu cachorro — DEFERE AGORA!',
      denyPenaltyText: 'O Quartel confiscou -R$ 70 de "taxa patriótica" e cortou 15% da sua Sanidade!',
      approvePenaltyText: 'Imprensa vazou o favorecimento militar: -R$ 50 multa, -18% ☠️ BAND e +16% Calor!'
    }
  ];

  // --- LOBBY DE CASA & CORRESPONDÊNCIA (50.000+ VARIAÇÕES DE CARTAS — +4.000 PROPOSTAS INDECENTES!) ---
  const MAIL_INDECENT_SENDERS = [
    'A Viúva do 4º Andar', 'Deputado Anônimo (Selo VIP)', 'Sua Vizinha de Roupão', 'O Encanador Musculoso da Rua 7',
    'Ex-Cliente do Guichê 04', 'Dona Neide da Padaria', 'Coronel Aposentado Solitário', 'Clube Secreto "Carimbo Quente"',
    'A Massagista do Subsolo', 'Primo de Terceiro Grau Sem Noção', 'Fiscal Noturna da Alfândega', 'Apresentadora do Telejornal Local',
    'O Síndico de Samba-Canção', 'Herdeira Entediada da Mansão', 'Motorista do Ônibus 402', 'Carteiro que Sempre Demora na Porta'
  ];
  const MAIL_INDECENT_OPENERS = [
    'Passei hoje pelo seu guichê e não consegui tirar da cabeça o jeito firme que você segura aquele carimbo...',
    'Notei pela janela da área de serviço que você anda muito tenso(a) depois do expediente...',
    'Se você achar que meu passaporte estava quente, espere até ver o que eu escondi no envelope perfumado...',
    'Sei que somos pessoas sérias da República, mas depois das 22h o regulamento não cobre o que tenho em mente...',
    'Deixei a chave debaixo do tapete e uma garrafa de vinho barato esperando por uma "inspeção corporal completa"...',
    'Me disseram que você adora revistar bagagens suspeitas — que tal começar pela minha hoje à noite?',
    'A burocracia te estressa, mas prometo te fazer esquecer até o número do seu CPF em 15 minutos...',
    'Não conte pra sua família nem pro Ministério, mas estou disposto(a) a pagar caro por uma "hora extra privada"...',
    'Sonhei que você me carimbava DEFERIDO em lugares que não cabem no formulário oficial...',
    'A luz do seu apartamento acendeu e meu coração bateu mais forte que sirene de contrabando...'
  ];
  const MAIL_INDECENT_OFFERS = [
    'Te pago R$ 55 por fora só para "conferir minha documentação" à luz de velas (sem roupa de serviço).',
    'Venha tomar um "café reforçado" no meu quarto — garanto +18% de Sanidade e zero burocracia.',
    'Topa um encontro secreto no motel da fronteira? Pago tudo e ainda deixo um mimo de R$ 40 no seu bolso.',
    'Quero contratar seus serviços de "revista íntima domiciliar" hoje à noite por R$ 65 em notas limpas.',
    'Mande um sinal na janela se quiser trocar o uniforme por uma noite inesquecível de "auditoria particular".',
    'Tenho uma coleção de algemas da alfândega e duas taças esperando — apareça depois da meia-noite!',
    'Se aceitar meu convite indecente, prometo silêncio absoluto e um envelope extra de R$ 50 na cabeceira.',
    'Preciso de alguém com autoridade para me dar uma "advertência severa" hoje às 23h no apê 609.'
  ];
  const MAIL_INDECENT_CLOSERS = [
    'PS: Não use o uniforme… ou melhor, use SÓ o quepe.',
    'PS: Borrifei perfume barato neste papel — desculpe se arder o olho.',
    'PS: Se sua família perguntar, diga que é plantão extra no Cartório.',
    'PS: Rasgue esta carta depois de ler (ou guarde debaixo do travesseiro).',
    'PS: Já passei óleo de peroba na fechadura pra não fazer barulho.'
  ];
  // 16 x 10 x 8 x 5 = 6.400 modelos únicos só de propostas indecentes!

  const MAIL_REBEL_LINES = [
    'Companheiro do Guichê: amanhã há agentes infiltrados na fila. Fique atento aos bilhetes dobrados e ajude a causa!',
    'A Resistência agradece cada rachadura no sistema. Envie este recibo assinado e depositamos R$ 40 no seu fundo secreto.',
    'INFORME CLANDESTINO: o Ministério planeja aumentar o aluguel na próxima semana. Se apoiar os Rebeldes, protegemos sua rua.',
    'Nossos espiões viram a Guarda rondando seu prédio. Queime os papéis comprometedores e ganhe +8% de reputação conosco!',
    'Código da noite: "O carimbo seco quebra o muro". Aceite nossa encomenda de panfletos e leve +R$ 50 (cuidado com o Calor!).'
  ];

  const MAIL_THREAT_LINES = [
    'RECORTES DE JORNAL: "Sabemos onde você mora. Mande R$ 45 pelo esgoto da esquina ou amanhã o vidro do guichê não vai ser o único quebrado."',
    'ASSINADO — O SINDICATO: "Você barrou o primo errado esta semana. Pague R$ 55 de taxa de paz ou sua família perde o sono."',
    'BILHETE COM CHEIRO DE PÓLVORA: "A próxima bala não vai errar. Deixe R$ 50 no corredor ou aguente a cobrança."',
    'MENSAGEM RASPADA COM FACA: "Se continuar bancando o certinho pro Governo, vamos visitar seu apartamento de madrugada."'
  ];

  const MAIL_OFFICIAL_LINES = [
    'MINISTÉRIO DA BUROCRACIA: "Notificação de rotina — encontramos um centavo sobrando no seu cofre. Taxa administrativa: -R$ 25."',
    'DEPARTAMENTO DE RECURSOS DESUMANOS: "Parabéns por continuar vivo! Tome um vale-sobrevivência de +R$ 30."',
    'CORREGEDORIA INTERNA: "Seu nome apareceu em uma lista anônima. Pague R$ 35 de taxa de arquivamento para reduzir -12% Calor."',
    'PREFEITURA DE BUROCRÁTIA: "Aviso de multa por respirar alto no hall do prédio (-R$ 20) — ou conteste e perca -8% Sanidade."'
  ];

  const MAIL_WEIRD_LINES = [
    'PRÍNCIPE DE BUROCRÁTIA DO SUL: "Preciso transferir 10 milhões de Carimbo-Dólares! Mande R$ 30 de taxa hoje para receber sua parte!"',
    'SEITA DO GRANDE PROTOCOLO: "O carimbo sagrado te escolheu! Venha ao culto da meia-noite (+12% Sanidade, +10% ⛪ SEITA)!"',
    'CORRENTE AMALDIÇOADA DE 1979: "Repasse esta carta pagando R$ 15 de selo ou terá azar horrível amanhã!"',
    'TIO-AVÔ DESCONHECIDO: "Deixei uma caixa misteriosa na portaria — pode ter dinheiro vivo ou uma conta de hospital!"'
  ];

  const HOME_LOBBY_NEWS = [
    '📺 TV DA SALA: Ministro inaugura ponte que não liga nada a lugar nenhum e promete pedágio duplo.',
    '🗞️ FOFOCA DO PRÉDIO: O síndico instalou catraca na escada de incêndio "para combater o sedentarismo".',
    '📻 RÁDIO DO VIZINHO: Pão francês subiu 40% após o governo tributar a casquinha separadamente do miolo.',
    '📺 PLANTÃO LOCAL: Polícia prende pombo suspeito de entregar bilhetes do Mercado Negro no centro.',
    '🗞️ MURAL DO ELEVADOR: "Proibido chorar no corredor após as 22h — multa de R$ 15 no condomínio."',
    '📻 BOLETIM METEOROLÓGICO: Previsão de chuva ácida leve com chance de boletos caindo do céu.',
    '📺 TELEJORNAL: Governo anuncia plano econômico revolucionário baseado em jogar cara ou coroa.'
  ];

  const FAMILY_CHAT_LINES = [
    'Me conta: lá no guichê aparece muita gente tentando passar com foto do cachorro?',
    'A água do chuveiro hoje saiu morna… quer dizer, marrom, mas pelo menos não congelou!',
    'Ouvi o vizinho falando que você anda famoso(a) no bairro por causa dos carimbos.',
    'Se a gente conseguir melhorar essa casa, prometo que nunca mais reclamo da goteira na sala.',
    'Guardei um pedaço de bolo seco pra você — não está bom, mas foi feito com carinho burocrático.',
    'Hoje passou um cara estranho perguntando seu nome na portaria… eu disse que você não mora mais aqui!',
    'Você parece cansado(a). Respira fundo um pouco antes do próximo expediente, tá?'
  ];

  function generateDailyMail(day, week) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const count = day === 1 ? 1 : (week >= 8 ? 3 : 2);
    const letters = [];
    const cats = ['indecent', 'rebel', 'threat', 'official', 'weird'];
    for (let i = 0; i < count; i++) {
      // Garante variedade sem repetir categoria na mesma noite
      const cat = i === 0 && Math.random() < 0.38 ? 'indecent' : pick(cats);
      const id = `mail_${day}_${i}_${Math.random().toString(36).slice(2, 6)}`;
      if (cat === 'indecent') {
        const sender = pick(MAIL_INDECENT_SENDERS);
        const body = `${pick(MAIL_INDECENT_OPENERS)} ${pick(MAIL_INDECENT_OFFERS)} ${pick(MAIL_INDECENT_CLOSERS)}`;
        letters.push({
          id, cat, icon: '💋', badge: 'PROPOSTA INDECENTE', sender, body, opened: false, resolved: false,
          actions: [
            { id: 'accept', label: '🔥 ACEITAR (+R$ 50 / +12% 🧠 / risco)' },
            { id: 'blackmail', label: '😈 CHANTAGEAR (+R$ 45 / +10% Calor)' },
            { id: 'burn', label: '🗑️ RASGAR' }
          ]
        });
      } else if (cat === 'rebel') {
        letters.push({
          id, cat, icon: '✊', badge: 'CARTA REBELDE', sender: 'Resistência Clandestina', body: pick(MAIL_REBEL_LINES), opened: false, resolved: false,
          actions: [
            { id: 'help_rebel', label: '✊ APOIAR (+R$ 40 / +10% REB / +8% Calor)' },
            { id: 'report_rebel', label: '🏛️ DENUNCIAR (+10% GOV / -10% REB)' },
            { id: 'burn', label: '🔥 QUEIMAR' }
          ]
        });
      } else if (cat === 'threat') {
        letters.push({
          id, cat, icon: '☠️', badge: 'AMEAÇA ANÔNIMA', sender: 'Remetente Sem Selo', body: pick(MAIL_THREAT_LINES), opened: false, resolved: false,
          actions: [
            { id: 'pay_threat', label: '💸 PAGAR (-R$ 45 / Paz)' },
            { id: 'ignore_threat', label: '😤 IGNORAR (Risco -15% ❤️/Família)' }
          ]
        });
      } else if (cat === 'official') {
        letters.push({
          id, cat, icon: '🏛️', badge: 'NOTIFICAÇÃO OFICIAL', sender: 'Ministério de Burocrátia', body: pick(MAIL_OFFICIAL_LINES), opened: false, resolved: false,
          actions: [
            { id: 'official_ok', label: '✅ RESOLVER (+R$ 20 ou -R$ 20)' },
            { id: 'official_bribe', label: '🧼 ARQUIVAR (-R$ 30 / -12% Calor)' }
          ]
        });
      } else {
        letters.push({
          id, cat, icon: '🔮', badge: 'CARTA BIZARRA', sender: 'Caixa Postal 666', body: pick(MAIL_WEIRD_LINES), opened: false, resolved: false,
          actions: [
            { id: 'weird_try', label: '🎲 ARRISCAR (Sorte ou Golpe!)' },
            { id: 'burn', label: '🗑️ JOGAR FORA' }
          ]
        });
      }
    }
    return {
      news: pick(HOME_LOBBY_NEWS),
      letters
    };
  }

  function getFamilyChatLine(member) {
    const base = FAMILY_CHAT_LINES[Math.floor(Math.random() * FAMILY_CHAT_LINES.length)];
    return `${member.icon} ${member.name} (${member.role}): "${base}"`;
  }

  // --- CONSEQUÊNCIAS PESADAS DE CRIMINOSOS LIBERADOS (CRIMES HEDIONDOS + PUNIÇÃO BRUTAL!) ---
  const HEINOUS_CRIME_TEMPLATES = [
    {
      headline: (n) => `🚨 TRAGÉDIA NA MADRUGADA: "${n.toUpperCase()}" INCENDEIA HOSPITAL MUNICIPAL APÓS PASSAR PELO GUICHÊ 04!`,
      subhead: (n) => `${n}, liberado ontem com seu carimbo verde, trancou a ala inteira e ateou fogo! Deixou um bilhete no local: "Obrigado ao otário do Guichê 04!"`
    },
    {
      headline: (n) => `🚨 MASSACRE NO CARTÓRIO VIZINHO: "${n.toUpperCase()}" EXECUTA 7 FISCAIS COM ARMA QUE VOCÊ DEIXOU PASSAR!`,
      subhead: (n) => `A perícia confirmou: ${n} cruzou seu guichê armado ontem! A Corregedoria abriu processo criminal por cumplicidade direta contra você.`
    },
    {
      headline: (n) => `🚨 HORROR NA ZONA NORTE: "${n.toUpperCase()}" ENVENENA CAIXA D'ÁGUA DO BAIRRO E FAZ 40 VÍTIMAS!`,
      subhead: (n) => `O contrabando tóxico que ${n} carregava ontem contaminou todo o seu quarteirão — sua própria família passou a noite em pânico!`
    },
    {
      headline: (n) => `🚨 ATENTADO A BOMBA NA ESTAÇÃO CENTRAL: "${n.toUpperCase()}" DETONA EXPLOSIVOS LIBERADOS NO GUICHÊ 04!`,
      subhead: (n) => `Escombros, sirenes e fúria popular: câmeras mostraram você carimbando "DEFERIDO" para ${n} horas antes da explosão!`
    },
    {
      headline: (n) => `🚨 SEQUESTRO EM SÉRIE & CATIVEIRO: "${n.toUpperCase()}" DESAPARECE COM ÔNIBUS INTEIRO DE PASSAGEIROS!`,
      subhead: (n) => `Procurado de alta periculosidade, ${n} riu da sua cara ao sair do cartório ontem. Ministério cobra indenização brutal do seu bolso!`
    },
    {
      headline: (n) => `🚨 ESCÂNDALO MACABRO: "${n.toUpperCase()}" MONTA AÇOUGUE CLANDESTINO DE ÓRGÃOS NO PORÃO DA PREFEITURA!`,
      subhead: (n) => `As malas suspeitas que você ignorou ontem continham bisturis e gelo seco. Polícia federal rastreou a assinatura do seu carimbo!`
    },
    {
      headline: (n) => `🚨 CHACINA NO BAILE BENEFICENTE: "${n.toUpperCase()}" INVADE FESTA E ROUBA COFRE DO ORFANATO!`,
      subhead: (n) => `Sobreviventes pedem a cabeça do "oficial cego do Guichê 04" que deu passagem livre ao psicopata ${n}!`
    }
  ];

  function generateEscapedCriminalAftermath(criminal) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const tpl = pick(HEINOUS_CRIME_TEMPLATES);
    const name = (criminal && criminal.name) || 'Criminoso Desconhecido';
    const fine = 90 + Math.floor(Math.random() * 55); // -R$ 90 a -R$ 144!
    const sanityLoss = 18 + Math.floor(Math.random() * 8); // -18% a -25% Sanidade!
    const heatGain = 22 + Math.floor(Math.random() * 8); // +22% a +29% Calor Policial!
    const govLoss = 15 + Math.floor(Math.random() * 6);
    const familyPanic = 12 + Math.floor(Math.random() * 6);
    return {
      name,
      headline: tpl.headline(name),
      subhead: `${tpl.subhead(name)} [PUNIÇÃO: -R$ ${fine} · -${sanityLoss}% 🧠 · +${heatGain}% Calor · -${familyPanic}% Família]`,
      fine,
      sanityLoss,
      heatGain,
      govLoss,
      familyPanic
    };
  }

  // --- SITUAÇÕES BIZARRAS, HUMOR ÁCIDO EXTREMO & DUPLO SENTIDO NO GUICHÊ (15.000+ COMBINAÇÕES!) ---
  const BIZARRE_OPENERS = [
    '😳 CENA BIZARRA NO VIDRO:', '🔥 CONSTRANGIMENTO AO VIVO:', '💀 HUMOR ÁCIDO DO GUICHÊ:',
    '🤡 SÓ EM BUROCRÁTIA:', '🍆 DUPLO SENTIDO PESADO:', '🚨 ABSURDO DO EXPEDIENTE:'
  ];
  const BIZARRE_SCENES = [
    'O cidadão tenta enfiar um "salame artesanal de 40cm" pela fresta do vidro piscando os dois olhos',
    'Um pombo gordo entra pela abertura, faz cocô exatamente na testa da foto do RG e sai rindo',
    'O cidadão abre o sobretudo, mostra 18 relógios falsos e pergunta se você quer "segurar o ponteiro duro dele"',
    'O alto-falante do Ministério vaza por engano o áudio do Ministro no motel gemendo "CARIMBA MAIS FORTE!"',
    'Uma senhora de 82 anos pergunta se você aceita "pagamento em carinho bruto" pra pular a taxa da DAR',
    'O fiscal bêbado do Guichê 03 grita no microfone perguntando se você gosta de "carimbo grande ou bem molhadinho"',
    'O cidadão lambe o próprio formulário inteiro pra "autenticar com DNA" antes de deslizar pra sua mão',
    'Um anão de terno passa correndo atrás da fila gritando que o aluguel subiu de novo e morde a canela do guarda',
    'O cidadão confessa sem ninguém perguntar que "adora quando uma autoridade manda ele abrir tudo no balcão"',
    'Alguém joga uma calcinha fluorescente pela fresta com o número de um deputado escrito à caneta Bic',
    'O cidadão começa a massagear os próprios mamilos olhando pro seu carimbo e diz "pode indeferir com força, chefe"',
    'O ventilador do teto cospe uma barata voadora que pousa no seu café — e o cidadão pede um gole',
    'Um padre suspeito sussurra na fresta: "Filho, meu pecado é grande e grosso… tô falando desse maço de notas!"',
    'O cidadão espirra tão forte que a dentadura dele atravessa a fresta e morde a ponta do seu formulário'
  ];
  const BIZARRE_PUNCHLINES = [
    '— Você finge demência e continua trabalhando (-2% 🧠).',
    '— A fila inteira aplaude e um bêbado chora de emoção.',
    '— Sua fé na humanidade despenca pra níveis negativos.',
    '— O guarda finge que tá mexendo no rádio pra não ter que intervir.',
    '— Você anota mentalmente pra pedir aumento (e sabe que vão rir da sua cara).',
    '— Pelo menos quebrou a monotonia dessa repartição infernal!',
    '— O cidadão pisca pra você e diz "semana que vem eu trago o grosso… o processo grosso!".',
    '— Você sente vontade de carimbar "INDEFERIDO" na própria testa.'
  ];
  const BIZARRE_EXTRAS = [
    '(+R$ 5 de adicional de insalubridade moral!)',
    '(-3% 🧠 Sanidade pelo trauma visual)',
    '(+2% 🧠 Sanidade de tanto rir do absurdo)',
    '(Nenhum dano, apenas vergonha alheia severa)'
  ];
  // 6 x 14 x 8 x 4 = 2.688 cenas base x variações de cidadão/profissão -> 15.000+ situações!

  function generateBizarreBoothSituation(citizen) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const extraIdx = Math.floor(Math.random() * BIZARRE_EXTRAS.length);
    return {
      text: `<strong>${pick(BIZARRE_OPENERS)}</strong> ${pick(BIZARRE_SCENES)} ${pick(BIZARRE_PUNCHLINES)} <em>${BIZARRE_EXTRAS[extraIdx]}</em>`,
      bonusMoney: extraIdx === 0 ? 5 : 0,
      sanityDelta: extraIdx === 1 ? -3 : (extraIdx === 2 ? 2 : 0)
    };
  }

  // --- ARCOS DE 5 PERSONAGENS FIXOS COM MEMÓRIA, MAPA VIVO, LIGAÇÕES SURPRESA & PRNG DIÁRIO ---
  const STORY_ARCS_CATALOG = [
    {
      id: 'fiscal_rival',
      icon: '🧑‍💼',
      name: 'Jorginho (Guichê 03)',
      role: 'Rival Puxa-Saco',
      rewardDesc: '+R$ 90 & -10% Calor ao completar Arco (Nv.3)',
      stages: [
        'Jorginho passou rindo da sua fila e disse que já ganhou estrela dourada do chefe.',
        'Jorginho está nervoso: descobriu que você anda superando a meta dele!',
        'DESFECHO: Jorginho foi transferido pro arquivo morto e você herdou o bônus dele (+R$ 90)!'
      ]
    },
    {
      id: 'rebel_leader',
      icon: '✊',
      name: 'Comandante Vanda',
      role: 'Líder da Resistência',
      rewardDesc: '+R$ 80 & +20% Sanidade ao completar Arco (Nv.3)',
      stages: [
        'Vanda deixou um recado: "Estamos observando como você trata os perseguidos."',
        'Vanda confia em você e avisou que a célula secreta protege sua rua à noite.',
        'DESFECHO: A Resistência nomeou você Aliado Vitalício (+R$ 80 & +20% 🧠 Sanidade)!'
      ]
    },
    {
      id: 'cartel_boss',
      icon: '🕶️',
      name: 'Dom Bigode',
      role: 'Chefão do Cartel',
      rewardDesc: 'Pacto do Cartel (+R$ 110 & respeito dos bandidos) no Nv.3',
      stages: [
        'Dom Bigode elogiou sua "flexibilidade burocrática" com os negócios do porto.',
        'Dom Bigode mandou um charuto caro — seus capangas agora respeitam o Guichê 04.',
        'DESFECHO: Dom Bigode te deu imunidade no submundo (+R$ 110 e +20% ☠️ BAND)!'
      ]
    },
    {
      id: 'gossip_neighbor',
      icon: '👵',
      name: 'Dona Cleide (Apê 402)',
      role: 'Vizinha Fofoqueira',
      rewardDesc: '+20% Conforto em toda família no Nv.3',
      stages: [
        'Dona Cleide fica no olho mágico anotando a hora que você chega do cartório.',
        'Dona Cleide virou sua aliada e começou a avisar quando o síndico ou a polícia chegam!',
        'DESFECHO: Dona Cleide cozinha sopa pra sua família toda noite (+20% Conforto geral)!'
      ]
    },
    {
      id: 'ia_agent',
      icon: '🕵️',
      name: 'Inspetor Sombra',
      role: 'Corregedoria Secreta',
      rewardDesc: 'Zera Calor Policial (0%) & +15% GOV no Nv.3',
      stages: [
        'Inspetor Sombra abriu uma pasta com o seu nome na mesa da Corregedoria.',
        'Inspetor Sombra ficou impressionado com seu índice de prisões e suspendeu a investigação.',
        'DESFECHO: Inspetor Sombra arquivou sua ficha permanentemente (0% Calor & +15% 🏛️ GOV)!'
      ]
    }
  ];

  const CITY_DISTRICTS = [
    { id: 'center', icon: '🏛️', name: 'Centro Burocrático' },
    { id: 'north', icon: '🏘️', name: 'Zona Norte (Seu Bairro)' },
    { id: 'port', icon: '⚓', name: 'Porto Clandestino' },
    { id: 'slum', icon: '🔥', name: 'Vila do Cartório' }
  ];

  function generateIncomingBoothCall(dayConfig) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const stocks = STOCK_MARKET_LIST || [{ id: 'burocoin', name: 'BuroCoin' }];
    const tipStock = pick(stocks);
    const pool = [
      {
        kind: 'insider',
        caller: '📞 CONTATO ANÔNIMO DA BOLSA',
        text: `Fala baixo! Amanhã a ação "${tipStock.name}" vai DISPARAR +65% na Bolsa! Compra tudo no fim do dia!`,
        tipStockId: tipStock.id,
        tipStockName: tipStock.name,
        acceptLabel: '📈 ANOTAR DICA (+5% Calor)',
        ignoreLabel: '📵 DESLIGAR'
      },
      {
        kind: 'minister_favor',
        caller: '📞 GABINETE DO MINISTRO',
        text: 'Oficial! Preciso que você "perca" um processo meu que tá na sua gaveta. Pago R$ 70 por fora agora mesmo!',
        reward: 70,
        acceptLabel: '💰 ACEITAR FAVOR (+R$ 70 / +15% Calor)',
        ignoreLabel: '⚖️ RECUSAR (+8% GOV)'
      },
      {
        kind: 'family_sos',
        caller: '📞 TELEFONE DA SUA CASA',
        text: 'Socorro! O encanamento estourou e o síndico quer cortar a luz agora! Manda R$ 30 pelo motoboy!',
        cost: 30,
        acceptLabel: '💸 MANDAR R$ 30 (Salva Família)',
        ignoreLabel: '😤 DEIXAR RESOLVEREM (-15% Família)'
      },
      {
        kind: 'prank_call',
        caller: '📞 TROTE OBSCENO DO BAIRRO',
        text: '"Alô, é do Guichê 04? Eu tô sem roupa segurando um carimbo gigante… quer que eu defira seu protocolo?"',
        acceptLabel: '😂 RIR DO TROTE (+4% 🧠 Sanidade)',
        ignoreLabel: '📵 BATER O FONE'
      }
    ];
    return pick(pool);
  }

  // PRNG determinístico (Mulberry32) para o Desafio Diário Global gerar a EXATA mesma fila para todos!
  function withSeededRandom(seedStr, fn) {
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    let a = h >>> 0;
    const origRand = Math.random;
    Math.random = function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    try {
      return fn();
    } finally {
      Math.random = origRand;
    }
  }

  // --- EQUIPE DE APOIO INCOMPETENTE, LEILÃO CLANDESTINO & GRUPO DOS GUICHÊS ---
  const STAFF_CATALOG = [
    { id: 'janitor', icon: '🧹', name: 'Faxineiro Zé Rodo', dailyWage: 12, desc: 'Limpa ovos/sujeira do vidro sozinho e dá +4% Sanidade/dia.' },
    { id: 'guard', icon: '🛡️', name: 'Segurança Dorminhoco', dailyWage: 18, desc: 'Reduz dano de tiros/extorsão em 50% (75% acordado, 25% dormindo!).' },
    { id: 'runner', icon: '🏃', name: 'Boy do Cartório', dailyWage: 15, desc: 'Traz +25% Energia e +4 Tinta automaticamente às 12:00!' }
  ];

  function generateBoothRadioMessage(nextCitizen, curCitizen) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const target = nextCitizen || curCitizen;
    // 65% das vezes dá uma DICA REAL útil sobre a fila; 35% fofoca ácida dos colegas!
    if (target && Math.random() < 0.65) {
      if (target.willShoot || target.isExtortionist) {
        return `💬 [GUICHÊ 02 — RÁDIO]: "Ei Guichê 04! O sujeito ${target.rg.name} passou aqui espumando de raiva — acho que tá ARMADO!"`;
      }
      if (target.isAuditorTrap || target.isConductInspector) {
        return '💬 [GUICHÊ 01 — RÁDIO]: "ALERTA GERAL! Tem fiscal da Corregedoria disfarçado na fila agora — NÃO aceitem suborno!"';
      }
      if (!target.isValid) {
        return `💬 [GUICHÊ 05 — RÁDIO]: "Fica esperto com ${target.rg.name} — os papéis dele tavam cheirando a fraude daqui!"`;
      }
      if (target.bribe) {
        return `💬 [GUICHÊ 03 — Jorginho]: "Haha, mandei um malandro com envelope gordo aí pro Guichê 04 — boa sorte!"`;
      }
    }
    return pick([
      '💬 [GUICHÊ 01 — RÁDIO]: "Alguém viu minha marmita? Só sobrou o pote e um carimbo INDEFERIDO dentro."',
      '💬 [GUICHÊ 02 — RÁDIO]: "O Ministro passou de cueca no corredor falando que cortou o orçamento da água."',
      '💬 [GUICHÊ 03 — Jorginho]: "Já atendi 40 hoje… quer dizer, 4, mas eu conto cada dedo do cidadão!"',
      '💬 [GUICHÊ 05 — RÁDIO]: "Se o ar-condicionado pingar verde, não bebe não — da última vez cresci um terceiro mamilo."'
    ]);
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
    ENDGAME_TOOLS,
    HOUSE_TIERS,
    POLITICAL_ERAS,
    getPoliticalEra,
    FRONTIER_POSTS,
    PRESTIGE_SKILLS,
    WEEKLY_CONTRACTS,
    PLEBISCITE_LAWS,
    STOCK_MARKET_LIST,
    RECURRING_NPCS,
    ACHIEVEMENTS_CATALOG,
    generateEscortInvite,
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
    generateWeirdPurpose,
    WANTED_LIST,
    SHOP_CATALOG,
    CONSUMABLES_CATALOG,
    DESK_TRINKETS,
    POLYGRAPH_QUESTIONS,
    STUPID_POLITICS_NEWS,
    DAILY_EVENTS,
    NORMAL_LUGGAGE_ITEMS,
    CONTRABAND_LUGGAGE_ITEMS,
    GREETINGS,
    DISTRACTION_LINES,
    generateGreeting,
    generateDistraction,
    generateBlackMarketOffer,
    BRIBE_LINES,
    AUDITOR_TRAP_LINES,
    EXTORTION_LINES,
    EXCUSES,
    APPROVE_LINES,
    DENY_LINES,
    generateHiddenNote,
    generateServiceFlyer,
    generateRoutineContract,
    MID_SHIFT_DECREES,
    UNTOUCHABLE_VIPS,
    generateDailyMail,
    getFamilyChatLine,
    generateEscapedCriminalAftermath,
    generateBizarreBoothSituation,
    STORY_ARCS_CATALOG,
    CITY_DISTRICTS,
    generateIncomingBoothCall,
    withSeededRandom,
    STAFF_CATALOG,
    generateBoothRadioMessage,
    generateNewspaper,
    getDayConfig,
    formatDate
  };
})();
