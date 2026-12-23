// Bestiário Progressivo & Sistema de Falsos Positivos — PLEASE, REGISTER: OCULT
// Organiza 40+ criaturas folclóricas, analog horror, sci-fi e RPG em 12 arquétipos detectáveis em 3 níveis
window.SpeciesCatalog = (() => {
  const SPECIES = [
    // ==================== NÍVEL 1 (NOITES 1–4: VISUAL, LANTERNA & FALA) ====================
    {
      id: 'alternate',
      name: 'Alternate / Visitante',
      aliases: ['Alternate (Mandela)', 'Visitante', 'Monstro de From', 'SCP-939'],
      tier: 1,
      minDay: 1,
      icon: '👁️',
      category: 'Terror Analógico',
      issueType: 'uncanny_anomaly',
      forcedAnomalies: ['black_eyes', 'wide_smile', 'asymmetric_eyes', 'gigantism', 'no_mouth'],
      repeatPrevLine: true,
      symptoms: 'Proporções erradas, gigantismo, olhos negros/assimétricos, sorriso largo demais ou repete exatamente a fala do sujeito anterior.',
      counterTool: 'Olho nu + 🔍 CONFERIR (Foto vs Rosto)',
      aiHint: 'Você é um Alternate / Visitante tentando imitar um humano. Fale de forma levemente rígida ou educada demais, tentando convencer o operador a abrir a porta.'
    },
    {
      id: 'skin_stealer',
      name: 'Ladrão de Pele / Skinwalker',
      aliases: ['Skin-Stealer (Backrooms)', 'Skinwalker', 'Ennard', 'Fleshgait'],
      tier: 1,
      minDay: 1,
      icon: '🪡',
      category: 'Folclore / Creepypasta',
      issueType: 'flashlight_anomaly',
      forcedFlashlight: ['skin_stitches', 'black_veins', 'hidden_eyes'],
      symptoms: 'Veste a pele de vítimas reais. Sob a Lanterna [F], revela costuras cirúrgicas na testa/maxilar, veias de icor ou olhos sob a pele.',
      counterTool: '🔦 LANTERNA [F]',
      aiHint: 'Você é um Ladrão de Pele / Skinwalker vestindo o corpo de outra pessoa. Fique desconfortável quando iluminam seu rosto ou perguntam sobre sua pele.'
    },
    {
      id: 'boto',
      name: 'Boto-cor-de-rosa',
      aliases: ['Boto Encantado (Folclore Brasileiro)'],
      tier: 1,
      minDay: 1,
      icon: '🎩',
      category: 'Folclore Brasileiro',
      issueType: 'flashlight_anomaly',
      forcedFlashlight: ['boto_blowhole'],
      forceHat: true,
      forceGender: 'M',
      symptoms: 'Homem elegante que SEMPRE usa chapéu. Ao passar a Lanterna [F] na testa/topo da cabeça, revela o respiradouro aquático escondido sob a aba!',
      counterTool: '🔦 LANTERNA [F] (topo da cabeça / chapéu)',
      aiHint: 'Você é o Boto-cor-de-rosa disfarçado de homem sedutor de chapéu. Tente elogiar o operador e mude de assunto se mencionarem seu chapéu ou a água.'
    },
    {
      id: 'deep_one',
      name: 'Profundo / Selkie / Rusalka',
      aliases: ['Híbrido de Innsmouth', 'Selkie', 'Rusalka', 'Sereia'],
      tier: 1,
      minDay: 1,
      icon: '🐟',
      category: 'Mitos de Cthulhu / Folclore',
      issueType: 'flashlight_anomaly',
      forcedFlashlight: ['neck_gills', 'tentacles', 'mouth_tentacles'],
      symptoms: 'Entidades aquáticas/anfíbias. Sob a Lanterna [F], exibem fendas branquiais sangrentas no pescoço ou tentáculos ocultos sob a gola.',
      counterTool: '🔦 LANTERNA [F] (pescoço / gola)',
      aiHint: 'Você é um Profundo de Innsmouth / criatura aquática. Sua voz soa úmida; você sente falta do mar e odeia luz forte no pescoço.'
    },
    {
      id: 'mimic_insect',
      name: 'Mímico / Barata Gigante',
      aliases: ['Elder Mimic (Vita Carnis)', 'Barata Gigante (Mimic)', 'Jorōgumo', 'SCP-3199'],
      tier: 1,
      minDay: 2,
      icon: '🪲',
      category: 'Terror Analógico / Sci-Fi',
      issueType: 'uncanny_anomaly',
      forcedAnomalies: ['fangs', 'split_pupils', 'altered_skin_green', 'third_eye'],
      symptoms: 'Predadores de carne ou insetoides dobrados em sobretudo. Olhos reptilianos, presas afiadas, pele esverdeada ou estalos estranhos na fala.',
      counterTool: 'Olho nu + 🔦 LANTERNA [F]',
      aiHint: 'Você é um Mímico / predador insetoide tentando fingir postura humana. Sua fala tem pequenos estalos secos e fome mal disfarçada.'
    },

    // ==================== NÍVEL 2 (NOITES 3–10: FERRAMENTAS DE CONTENÇÃO) ====================
    {
      id: 'vampire',
      name: 'Vampiro / Strigoi / Aswang',
      aliases: ['Vampiro', 'Strigoi', 'Aswang', 'Manananggal', 'Ghoul (Al-Ghul)'],
      tier: 2,
      minDay: 11,
      icon: '🧛',
      category: 'Folclore Mundial',
      issueType: 'mirror_anomaly',
      mirrorType: 'no_reflection',
      coldTemp: true,
      symptoms: 'NÃO aparece no Espelho/Câmera [E]! Costuma apresentar 0 BPM no Pulso [P], zero vapor no Bafo [B] e temperatura cadavérica.',
      counterTool: '🪞 ESPELHO [E] + 🩺 PULSO [P]',
      aiHint: 'Você é um Vampiro / Strigoi noturno. Evite olhar para o espelho da cabine e dê desculpas sobre estar com frio por causa da névoa.'
    },
    {
      id: 'synthetic',
      name: 'Sintético / Replicante / Synth',
      aliases: ['Replicante (Blade Runner)', 'Sintético (Alien)', 'Anfitrião (Westworld)', 'Synth Gen-3 (Fallout)'],
      tier: 2,
      minDay: 31,
      icon: '🤖',
      category: 'Ficção Científica',
      issueType: 'blood_test_anomaly',
      bloodTestType: 'synthetic_fluid',
      forcedFlashlight: ['synthetic_eye'],
      symptoms: 'Quase idêntico a um humano por fora, mas o Teste de Sangue [T] revela fluido branco/azul artificial (e a Lanterna mostra brilho sintético nos olhos).',
      counterTool: '🩸 SANGUE/FERRO [T] + 🔦 LANTERNA [F]',
      aiHint: 'Você é um Sintético / Replicante infiltrado — talvez você nem tenha certeza se não é humano. Fale de forma lógica e reaja com confusão se citarem seu sangue.'
    },
    {
      id: 'parasite',
      name: 'Parasita / Woodcrawler',
      aliases: ['Woodcrawler (Gemini)', 'Parasyte (Kiseijuu)', 'Genestealer (40k)', 'Impostor'],
      tier: 2,
      minDay: 16,
      icon: '🪱',
      category: 'Analog Horror / Sci-Fi',
      issueType: 'xray_contraband',
      forcedXray: ['parasite', 'no_bones', 'extra_hearts'],
      symptoms: 'Hospedeiro aparentemente normal por fora, mas o Scanner Raio-X revela parasita enrolado na coluna, múltiplos corações ou ausência de esqueleto.',
      counterTool: '☢️ RAIO-X + 🔊 SOM [S]',
      aiHint: 'Você é um parasita alienígena controlando um corpo humano como marionete. Sua fala soa ligeiramente atrasada e você evita o Raio-X.'
    },
    {
      id: 'changeling',
      name: 'Fada / Changeling / Observador',
      aliases: ['Changeling (Celta)', 'Fada / Observador (The Watchers)', 'Doppler'],
      tier: 2,
      minDay: 31,
      icon: '🧚',
      category: 'Folclore Celta',
      issueType: 'blood_test_anomaly',
      bloodTestType: 'cold_iron_burn',
      symptoms: 'Frio e literal demais no interrogatório. No Teste de Sangue/Ferro [T], QUEIMA violentamente ao encostar no Ferro Frio!',
      counterTool: '🩸 SANGUE/FERRO [T] (Teste de Ferro Frio)',
      aiHint: 'Você é um Changeling / Fada antiga. Você evita mentir diretamente (dá respostas literais e evasivas) e tem pavor de tocar em ferro frio.'
    },

    // ==================== NÍVEL 3 (NOITES 5+: ALTA PARANOIA & CRUZAMENTO) ====================
    {
      id: 'kitsune_demon',
      name: 'Kitsune / Kumiho / Rakshasa',
      aliases: ['Kitsune', 'Kumiho', 'Tanuki', 'Rakshasa', 'Eles Vivem', 'Sonâmbulo', 'Nyarlathotep'],
      tier: 3,
      minDay: 11,
      icon: '🦊',
      category: 'Folclore Asiático / Oculto',
      issueType: 'mirror_anomaly',
      mirrorType: 'random_shadow', // kitsune_tails | demon_horns | they_live_skull
      dogAlerts: true,
      symptoms: 'Disfarce humano perfeito! Mas o Espelho/Sombra [E] revela caudas de raposa, chifres demoníacos ou rosto cadavérico — e o Cão "Radar" rosna!',
      counterTool: '🪞 ESPELHO [E] + 🐕 CÃO RADAR',
      aiHint: 'Você é uma Kitsune / Kumiho / Rakshasa sob disfarce humano carismático. Seja sedutor(a) ou polido(a), mas fique furioso(a) se o cachorro rosnar ou olharem sua sombra.'
    },
    {
      id: 'the_thing',
      name: 'A Coisa / Oblex / Kandra',
      aliases: ['A Coisa (The Thing)', 'Oblex (D&D)', 'Kandra (Mistborn)', 'Metamorfo / Leviatã', 'SCP-001', 'Skrull / Zygon'],
      tier: 3,
      minDay: 31,
      icon: '🧬',
      category: 'Sci-Fi / RPG / Horror',
      issueType: 'blood_test_anomaly',
      bloodTestType: 'heat_flee',
      dogAlerts: true,
      symptoms: 'Cópia celular perfeita: passa no espelho e no termômetro! Só é revelado no Teste de Sangue Aquecido [T], quando o sangue FOGE do fio quente!',
      counterTool: '🩸 SANGUE/FERRO [T] (Fio Aquecido)',
      aiHint: 'Você é A Coisa / Oblex / Kandra — possui as memórias da vítima e age com total naturalidade, mas entra em pânico se aproximarem fogo ou fio quente do seu sangue.'
    },
    {
      id: 'doppelganger_pod',
      name: 'Doppelgänger / Pessoa-Vagem',
      aliases: ['Doppelgänger', 'Pessoa-Vagem (Body Snatchers)', 'Tethered (Nós)', 'El Cuco (The Outsider)', 'Falsa Hidra'],
      tier: 3,
      minDay: 21,
      icon: '👥',
      category: 'Folclore / Cinema',
      issueType: 'fake_job',
      symptoms: 'Zero falhas físicas! Desmascarado ao ligar pela ☎️ LINHA INTERNA (o original já está em casa!) ou falhar no 🧠 TESTE DE EMPATIA.',
      counterTool: '☎️ LIGAR + 🧠 EMPATIA',
      aiHint: 'Você é um Doppelgänger / Pessoa-Vagem sem emoções genuínas. Afirme friamente que você é o original e que quem atendeu o telefone deve estar confuso.'
    },

    // ==================== 10 NOVAS ENTIDADES ADICIONAIS ====================
    {
      id: 'corpo_seco',
      name: 'Corpo-Seco (Folclore Brasileiro)',
      aliases: ['Corpo-Seco', 'Cadáver Rejeitado', 'Múmia da Névoa'],
      tier: 2,
      minDay: 11,
      icon: '🦴',
      category: 'Folclore Brasileiro',
      issueType: 'weight_mismatch',
      coldTemp: true,
      symptoms: 'Cadáver ressecado rejeitado pela terra. Pesa absurdamente pouco na Balança (~32kg), marca 0 BPM, 🦟 Moscas enxameiam e Câmera Térmica fica azul-gelo!',
      counterTool: '⚖️ PESAR + 🩺 PULSO [P] + 🦟 MOSCAS',
      aiHint: 'Você é um Corpo-Seco ressecado que a terra rejeitou. Sua voz é seca e rangente; reclame de frio e negue ser leve demais.'
    },
    {
      id: 'werewolf_capelobo',
      name: 'Lobisomem / Capelobo',
      aliases: ['Lobisomem', 'Capelobo (Folclore Brasileiro)', 'Besta Metamorfa'],
      tier: 2,
      minDay: 11,
      icon: '🐺',
      category: 'Folclore Brasileiro / Mundial',
      issueType: 'hands_anomaly',
      forcedHands: 'retracted_claws',
      dogAlerts: true,
      symptoms: 'Metamorfo bestial: 🖐️ Mãos mostram garras recolhidas, 🦷 Boca tem fileira dupla, queima no 🧂 Sal & Prata e o 🐕 Cão Radar rosna!',
      counterTool: '🖐️ MÃOS [H] + 🧂 SAL [K] + 🐕 CÃO RADAR',
      aiHint: 'Você é um Lobisomem / Capelobo contendo a transformação. Fale com impaciência feroz e odeie o cheiro de prata e o cachorro.'
    },
    {
      id: 'fungus_host',
      name: 'Hospedeiro de Fungo (Cordyceps)',
      aliases: ['Infectado Fúngico', 'Cordyceps Humano', 'Portador de Esporos'],
      tier: 1,
      minDay: 1,
      icon: '🍄',
      category: 'Terror Biológico',
      issueType: 'flashlight_anomaly',
      forcedFlashlight: ['fungal_collar', 'disease_spores'],
      symptoms: 'Controlado por fungos: 🪴 Planta murcha, 🔦 Lanterna revela fungos bioluminescentes no colarinho, 💨 Bafo solta esporos negros e 🔊 Ultrassom causa espasmo!',
      counterTool: '🔦 LANTERNA [F] + 🪴 PLANTA + 💨 BAFO [B]',
      aiHint: 'Você é um hospedeiro controlado por fungos. Sua fala tem pequenos estalos úmidos e você deseja apenas entrar num lugar úmido e fechado.'
    },
    {
      id: 'living_hive',
      name: 'Colmeia Ambulante / Enxame',
      aliases: ['Colmeia Humana', 'Pele de Enxame', 'Hospedeiro Oco'],
      tier: 2,
      minDay: 16,
      icon: '🐝',
      category: 'Terror Corporal',
      issueType: 'xray_contraband',
      forcedXray: ['no_bones', 'parasite'],
      symptoms: 'Corpo oco cheio de insetos: 🦟 Moscas enxameiam, 🩺 Pulso caótico/duplo, ☢️ Raio-X sem ossos e 🔦 Lanterna mostra parasita subcutâneo!',
      counterTool: '☢️ RAIO-X + 🩺 PULSO [P] + 🦟 MOSCAS',
      aiHint: 'Você é um enxame de insetos falando em uníssono através de uma pele humana. Use ocasionalmente "nós" em vez de "eu".'
    },
    {
      id: 'wax_mannequin',
      name: 'Manequim / Boneco de Cera Vivo',
      aliases: ['Boneco de Cera', 'Manequim Vivo', 'Autômato'],
      tier: 1,
      minDay: 2,
      icon: '🎭',
      category: 'Uncanny Valley',
      issueType: 'flash_no_blink',
      symptoms: 'Rosto artificialmente liso: 📸 Flash não pisca, 🩺 0 BPM, 💨 zero vapor no vidro, 🦷 dentes brancos perfeitos e pavor de calor/isqueiro!',
      counterTool: '📸 FLASH [V] + 🩺 PULSO [P] + 💨 BAFO [B]',
      aiHint: 'Você é um Manequim de Cera vivo tentando agir como humano. Fale de forma rígida, sem piscar, e entre em pânico se mencionarem fogo ou calor.'
    },
    {
      id: 'signal_entity',
      name: 'Entidade de Sinal / Eco de Estática',
      aliases: ['Eco de Rádio', 'Entidade de Estática', 'Transmissão Viva'],
      tier: 3,
      minDay: 41,
      icon: '📺',
      category: 'Terror Analógico',
      issueType: 'voice_anomaly',
      symptoms: 'Nascida de transmissões corrompidas: 🧲 EMF explode no máximo, 🎙️ Espectrograma de Voz artificial/metálico e 📸 Flash sem piscada!',
      counterTool: '🎙️ VOZ [O] + 🧲 EMF + 📸 FLASH [V]',
      aiHint: 'Você é uma Entidade de Sinal de TV/rádio num corpo humano. Intercale sua fala com palavras cortadas como se mudasse de estação.'
    },
    {
      id: 'shadow_person',
      name: 'Homem-Sombra (Shadow Person)',
      aliases: ['Homem-Sombra', 'Vulto Dimensional', 'Sombra Viva'],
      tier: 3,
      minDay: 31,
      icon: '👤',
      category: 'Sobrenatural / Oculto',
      issueType: 'shadow_lag',
      symptoms: 'Vulto vestindo forma humana: 🔥 Isqueiro mostra sombra atrasada erguendo os braços, 🕯️ Vela fica azul e 🪞 Espelho distorce!',
      counterTool: '🔥 SOMBRA + 🕯️ VELA + 🪞 ESPELHO [E]',
      aiHint: 'Você é um Homem-Sombra tentando parecer sólido sob a luz. Evite luz forte e fique irritado se comentarem sobre a sombra atrás de você.'
    },
    {
      id: 'time_anachronism',
      name: 'Anacronismo / Viajante Temporal',
      aliases: ['Fora do Tempo', 'Paradoxo da Névoa', 'Viajante Perdido'],
      tier: 3,
      minDay: 46,
      icon: '⏳',
      category: 'Terror Cósmico / Temporal',
      issueType: 'time_fail',
      symptoms: 'Arrancado de outra década pela névoa: falha no 🕰️ Teste Temporal (erra o ano), ☢️ Geiger dispara por radiação temporal!',
      counterTool: '🕰️ TEMPO + ☢️ GEIGER',
      aiHint: 'Você é um viajante preso fora do tempo. Você acha genuinamente que ainda está em 1954 e não entende tecnologias de 1984.'
    },
    {
      id: 'occult_siren',
      name: 'Sereia / Encantador Ocultista',
      aliases: ['Sereia Terrestre', 'Hipnotizador da Névoa', 'Bruxo do Canto'],
      tier: 2,
      minDay: 26,
      icon: '🧜',
      category: 'Folclore / Ocultismo',
      issueType: 'water_reaction',
      alwaysDarkMagic: true,
      symptoms: 'Sempre entrega ⛧ Pergaminho de Magia Obscura na mesa! Revela escamas no 💧 Teste de Água e falha na 🎵 Caixa de Música!',
      counterTool: '💧 ÁGUA + 🎵 MÚSICA + 🔥 QUEIMAR FEITIÇO',
      aiHint: 'Você é uma Sereia / Encantador tentando hipnotizar o operador com palavras suaves para que ele carimbe HUMANO.'
    },
    {
      id: 'fake_doctor',
      name: 'Falso Médico / Usurpador',
      aliases: ['Falso Médico', 'Infiltrador da Corregedoria', 'Impostor de Jaleco'],
      tier: 2,
      minDay: 6,
      icon: '🩺',
      category: 'Terror Psicológico',
      issueType: 'forged_medical',
      symptoms: 'Exige entrada rápida apresentando um 📋 Laudo Médico FALSIFICADO — desmascarado ao passar 🔦 LUZ UV [U] no Laudo!',
      counterTool: '🔦 LUZ UV [U] (no Laudo Médico) + 🔍 CONFERIR',
      aiHint: 'Você é um impostor fingindo ser médico/autoridade do Comando. Use tom autoritário dizendo que seu laudo dispensa qualquer revista.'
    }
  ];

  // --- FALSOS POSITIVOS (HUMANOS IMPERFEITOS COM LAUDO MÉDICO OFICIAL!) ---
  const FALSE_POSITIVES = [
    {
      id: 'fp_hypothermia',
      label: 'Hipotermia Severa / Anemia',
      doctorNote: 'PACIENTE HUMANO — HIPOTERMIA SEVERA (32°C–34°C) POR EXPOSIÇÃO À NÉVOA. REFLEXO NO ESPELHO NORMAL.',
      code: 'LAUDO-MED-01',
      tempRange: [32.1, 33.8]
    },
    {
      id: 'fp_prosthesis',
      label: 'Prótese Metálica / Marca-Passo',
      doctorNote: 'PACIENTE HUMANO — PORTADOR DE PLACA METÁLICA / MARCA-PASSO CARDÍACO (APARECE NO RAIO-X). SANGUE HUMANO.',
      code: 'LAUDO-CIR-02',
      xrayType: 'weird_benign'
    },
    {
      id: 'fp_vitiligo',
      label: 'Vitiligo / Cicatriz Cirúrgica Antiga',
      doctorNote: 'PACIENTE HUMANO — MANCHAS DE VITILIGO E CICATRIZ ANTIGA VISÍVEIS SOB LANTERNA. SEM ESPOROS OU ICOR.',
      code: 'LAUDO-DER-03',
      flashlightType: 'benign_vitiligo'
    },
    {
      id: 'fp_cataract',
      label: 'Catarata / Cegueira Parcial',
      doctorNote: 'PACIENTE HUMANO — CATARATA BILATERAL E TREMOR POR ESTRESSE. NÃO É ALTERNATE NEM SINTÉTICO.',
      code: 'LAUDO-OFT-04'
    }
  ];

  function getUnlockedSpecies(dayNumber) {
    return SPECIES.filter(s => dayNumber >= s.minDay);
  }

  function getSpeciesById(id) {
    return SPECIES.find(s => s.id === id) || null;
  }

  function pickSpeciesForDay(dayNumber, unlockedToolsSet) {
    const eligible = SPECIES.filter(s => {
      if (dayNumber < s.minDay) return false;
      if (s.issueType === 'mirror_anomaly' && !unlockedToolsSet.has('mirror')) return false;
      if (s.issueType === 'blood_test_anomaly' && !unlockedToolsSet.has('blood_test')) return false;
      if (s.issueType === 'xray_contraband' && !unlockedToolsSet.has('xray')) return false;
      if (s.issueType === 'fake_job' && !unlockedToolsSet.has('phone')) return false;
      return true;
    });
    if (!eligible.length) return SPECIES[0];
    return eligible[Math.floor(Math.random() * eligible.length)];
  }

  function pickFalsePositive() {
    return FALSE_POSITIVES[Math.floor(Math.random() * FALSE_POSITIVES.length)];
  }

  return {
    SPECIES,
    FALSE_POSITIVES,
    getUnlockedSpecies,
    getSpeciesById,
    pickSpeciesForDay,
    pickFalsePositive
  };
})();
