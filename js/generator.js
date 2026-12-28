// Gerador procedural de cidadãos, documentos semanais, armadilhas (typo, auditor disfarçado, decretos)
window.CitizenGenerator = (() => {
  const {
    FIRST_NAMES,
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
    RECURRING_NPCS,
    BLOOD_TYPES,
    VACCINES,
    EMPLOYERS,
    PHONE_STORIES_VALID,
    PHONE_STORIES_FAKE,
    PURPOSES,
    generateWeirdPurpose,
    WANTED_LIST,
    NORMAL_LUGGAGE_ITEMS,
    CONTRABAND_LUGGAGE_ITEMS,
    GREETINGS,
    generateGreeting,
    generateBlackMarketOffer,
    BRIBE_LINES,
    AUDITOR_TRAP_LINES,
    EXTORTION_LINES,
    EXCUSES,
    generateHiddenNote,
    generateServiceFlyer,
    generateEscortInvite
  } = window.GameData;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randomName(excludeList = []) {
    for (let i = 0; i < 40; i++) {
      const first = pick(FIRST_NAMES);
      const last1 = pick(LAST_NAMES);
      // 65% de chance de sobrenome composto -> 120 * 80 * 79 + 120 * 80 = 768.000 variações!
      let full = `${first} ${last1}`;
      if (Math.random() < 0.65) {
        let last2 = pick(LAST_NAMES);
        if (last2 === last1) last2 = LAST_NAMES[(LAST_NAMES.indexOf(last1) + 1) % LAST_NAMES.length];
        full = `${first} ${last1} ${last2}`;
      }
      if (!excludeList.includes(full)) return full;
    }
    return 'Carlos Almeida Borges';
  }

  // Armadilha sutil: troca apenas 1 letra no nome para pegar quem lê rápido
  function introduceSubtleTypo(name) {
    const swaps = [
      ['i', 'l'], ['s', 'z'], ['m', 'n'], ['e', 'a'], ['o', 'u'], ['r', 'n']
    ];
    const parts = name.split(' ');
    const last = parts[parts.length - 1];
    for (const [from, to] of swaps) {
      const idx = last.toLowerCase().indexOf(from, 1);
      if (idx > 0) {
        const mutated = last.slice(0, idx) + to + last.slice(idx + 1);
        parts[parts.length - 1] = mutated;
        return parts.join(' ');
      }
    }
    parts[parts.length - 1] = last.slice(0, -1) + (last.endsWith('a') ? 'o' : 'a');
    return parts.join(' ');
  }

  function randomRegNumber() {
    return `${randInt(10, 99)}.${randInt(100, 999)}.${randInt(100, 999)}-${randInt(0, 9)}`;
  }

  function makeProtocol(prefix, mustBeEven = false, forceOdd = false) {
    let num = randInt(1000, 9998);
    if (mustBeEven && num % 2 !== 0) num += 1;
    if (forceOdd && num % 2 === 0) num += 1;
    return `${prefix}-${num}`;
  }

  function formatDate(d, m, y) {
    return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
  }

  function generateLuggage(hasContraband) {
    const normals = shuffle(NORMAL_LUGGAGE_ITEMS).slice(0, hasContraband ? 3 : 4)
      .map(item => ({ ...item, isContraband: false }));
    if (hasContraband) {
      normals.push({ ...pick(CONTRABAND_LUGGAGE_ITEMS), isContraband: true });
    }
    return shuffle(normals);
  }

  function generateWantedPhotos(dayConfig) {
    if (!dayConfig || (dayConfig.week || 1) < 10) return [];
    const crimes = ['ROUBO DE CARIMBOS', 'FALSIFICAÇÃO GRAVE', 'EXTORSÃO ARMADA', 'ESPIONAGEM FISCAL', 'CONTRABANDO VIP'];
    const list = [];
    for (let i = 0; i < 3; i++) {
      const gender = i % 2 === 0 ? 'M' : 'F';
      const app = window.PortraitRenderer.generateAppearance(gender, { isMobster: i === 0 });
      app.expression = 'neutral';
      list.push({
        id: `wp_${dayConfig.day}_${i}`,
        alias: `PROCURADO #${i + 1}`,
        crime: pick(crimes),
        appearance: app
      });
    }
    return list;
  }

  function generateCitizen(dayConfig, options = {}) {
    const today = dayConfig.date;
    const week = dayConfig.week || 1;
    const unlockedSet = options.unlockedSet || new Set();
    const decrees = dayConfig.decrees || [];

    const hasDecree = (type) => decrees.find(d => d.type === type);

    const fairIssues = dayConfig.allowedIssues.filter(issue => {
      if (issue === 'luggage_contraband' && !unlockedSet.has('luggage')) return false;
      if (issue === 'xray_contraband' && !unlockedSet.has('xray')) return false;
      if (issue === 'uv_forged' && !unlockedSet.has('uv')) return false;
      if (issue === 'weight_mismatch' && !unlockedSet.has('scale')) return false;
      if (issue === 'fingerprint_mismatch' && !unlockedSet.has('fingerprint')) return false;
      if (issue === 'fake_job' && !unlockedSet.has('phone')) return false;
      if (issue === 'height_mismatch' && !unlockedSet.has('height_ruler')) return false;
      if (issue === 'fever_quarantine' && !unlockedSet.has('thermometer')) return false;
      if (issue === 'polygraph_liar' && !unlockedSet.has('polygraph')) return false;
      if (issue === 'decree_violation' && decrees.length === 0) return false;
      return true;
    });

    const forceIssue = options.forceIssue !== undefined ? options.forceIssue : null;
    const isFraud = forceIssue !== null ? Boolean(forceIssue) : Math.random() < dayConfig.fraudRate;
    const issueType = isFraud
      ? (typeof forceIssue === 'string' ? forceIssue : pick(fairIssues.length ? fairIssues : ['expired_rg']))
      : null;

    // Armadilha: Auditor Disfarçado do Ministério (cidadão VÁLIDO que oferece propina falsa!)
    const isAuditorTrap = !isFraud && (options.forceAuditorTrap || Math.random() < (dayConfig.auditorTrapRate || 0));

    // Extorsão violenta (apenas em cidadãos inválidos a partir da Semana 2)
    const isExtortionist = options.forceExtortion
      ? true
      : (isFraud && week >= 2 && Math.random() < (dayConfig.extortionRate || 0));

    // Facção Rebelde ("A Ordem Sem Carimbo") — agente infiltrado com falha proposital pedindo passagem!
    const isRebel = !isExtortionist && !isAuditorTrap && isFraud && week >= 2
      && (options.forceRebel || Math.random() < 0.16);

    // Criminoso armado disposto a atirar no duelo em tempo real
    const willShoot = isExtortionist || (issueType === 'xray_contraband' && Math.random() < 0.75);

    // Suborno normal (em inválidos não-extorsionários e não-rebeldes) OU falso (no Auditor Disfarçado!)
    const hasBribe = isAuditorTrap
      || (!isExtortionist && !isRebel && isFraud && (options.forceBribe || Math.random() < (dayConfig.bribeRate || 0.25)));

    let realName = randomName(WANTED_LIST);
    let recurringNpc = null;
    if (options.forceRecurringNpc && RECURRING_NPCS && RECURRING_NPCS.length) {
      recurringNpc = pick(RECURRING_NPCS);
      realName = recurringNpc.name;
    } else if (issueType === 'wanted_person') {
      realName = pick(WANTED_LIST);
    }

    const firstWord = realName.split(' ')[0];
    const gender = FIRST_NAMES_F.includes(firstWord) ? 'F' : 'M';
    let rgGender = gender;
    let formGender = gender;
    if (issueType === 'gender_mismatch') {
      const opp = gender === 'M' ? 'F' : 'M';
      if (Math.random() < 0.65) {
        rgGender = opp;
      } else {
        formGender = opp;
      }
    }

    let faceAppearance = window.PortraitRenderer.generateAppearance(gender, { isMobster: isExtortionist });
    if (issueType === 'gender_mismatch' && rgGender !== gender) {
      // Garante traço visual claro para a conferência de sexo ser 100% justa
      if (gender === 'M' && !faceAppearance.facialHair) {
        faceAppearance.facialHair = pick(['mustache', 'beard', 'stubble']);
      } else if (gender === 'F') {
        faceAppearance.facialHair = null;
      }
    }
    let wantedPhotoMatch = null;
    if (issueType === 'wanted_by_photo' && Array.isArray(dayConfig.wantedPhotos) && dayConfig.wantedPhotos.length > 0) {
      wantedPhotoMatch = pick(dayConfig.wantedPhotos);
      faceAppearance = { ...wantedPhotoMatch.appearance, expression: 'neutral' };
    }

    // 👮 Policial Corrupto da Delegacia (Semana 9+ / Dia 41+): exige propina para a Guarda continuar trabalhando!
    let corruptCop = null;
    if (!isFraud && !isAuditorTrap && week >= 9 && (options.forceCorruptCop || Math.random() < 0.16)) {
      const demand = pick([35, 45, 55, 65]) + Math.min(40, (week - 9) * 3);
      corruptCop = {
        badge: `DEL-${randInt(100, 999)}`,
        demand,
        status: 'pending',
        line: pick([
          `Inspeção de rotina da Delegacia! Pra Guarda continuar atendendo seu botão hoje, passa R$ ${demand} pro nosso "cafézinho".`,
          `Tudo bonito no guichê, hein? Passa R$ ${demand} de "taxa de proteção policial" ou eu mando a Guarda cruzar os braços hoje!`,
          `Fiscalização da Polícia! Me dá R$ ${demand} agora pra eu não inventar uma multa por "poeira no carimbo" e cancelar sua Guarda!`
        ])
      };
      faceAppearance.hat = { base: '#1e2c3a', band: '#d4a644' };
      faceAppearance.hatStyle = 'cap';
      faceAppearance.coat = { base: '#213040', dark: '#131d26', accent: '#3c556e' };
    }

    // Respeita decretos de chapéu / óculos escuros para cidadãos válidos
    if (hasDecree('no_hat')) faceAppearance.hat = null;
    if (hasDecree('no_shades') && faceAppearance.glassesType === 'shades') faceAppearance.glassesType = 'none';

    const photoAppearance = issueType === 'photo_mismatch'
      ? window.PortraitRenderer.generateMismatchedAppearance(faceAppearance)
      : { ...faceAppearance, expression: 'neutral' };

    // Cidade no Passaporte (Semana 2+ rotaciona diariamente entre LIBERADAS e BLOQUEADAS para travessia!)
    const bannedCityDecree = hasDecree('banned_city');
    const dailyAllowed = (dayConfig.allowedCities && dayConfig.allowedCities.length) ? dayConfig.allowedCities : VALID_CITIES;
    const dailyBlocked = (dayConfig.blockedCities && dayConfig.blockedCities.length) ? dayConfig.blockedCities : [];
    const allowedValidCities = bannedCityDecree
      ? dailyAllowed.filter(c => `${c.name} - ${c.uf}` !== bannedCityDecree.value)
      : dailyAllowed;

    let cityObj;
    let cityStatus = 'allowed';
    if (issueType === 'invalid_city') {
      if (dailyBlocked.length > 0 && Math.random() < 0.65) {
        cityObj = pick(dailyBlocked);
        cityStatus = 'blocked';
      } else {
        cityObj = pick(INVALID_CITIES);
        cityStatus = 'fake';
      }
    } else {
      cityObj = pick(allowedValidCities.length ? allowedValidCities : VALID_CITIES);
    }
    let cityText = `${cityObj.name} - ${cityObj.uf}`;

    // Nascimento e validade (+ Anistia Pegadinha da Semana 10+: RG vencido em 1983 é VÁLIDO!)
    const dobYear = issueType === 'underage' ? randInt(1968, 1971) : randInt(1938, 1965);
    const dobText = formatDate(randInt(1, 28), randInt(1, 12), dobYear);

    const hasAmnesty1983 = Boolean(dayConfig.amnesty && dayConfig.amnesty.id === 'amnesty_1983');
    let expYear;
    if (issueType === 'expired_rg') {
      expYear = hasAmnesty1983 ? randInt(1980, 1982) : randInt(1981, 1983);
    } else if (!isFraud && hasAmnesty1983 && Math.random() < 0.35) {
      // Pegadinha da Anistia: cidadão VÁLIDO com RG de 1983!
      expYear = 1983;
    } else {
      expYear = randInt(1986, 1990);
    }
    const expiryText = issueType === 'impossible_date'
      ? pick(IMPOSSIBLE_DATES)
      : formatDate(randInt(1, 28), randInt(1, 12), expYear);

    // Assinatura visual (Semana 11+)
    const rgSigSeed = randInt(0, 4);
    const formSigSeed = issueType === 'forged_signature' ? (rgSigSeed + 2) % 5 : rgSigSeed;

    const sealValid = issueType !== 'forged_seal' && issueType !== 'coup_old_seal';
    const isImperialSeal = Boolean(dayConfig.coupActive && issueType !== 'coup_old_seal' && issueType !== 'forged_seal');
    const uvValid = issueType !== 'uv_forged' && issueType !== 'forged_seal';

    // Peso (respeitando decreto max_weight para válidos)
    const maxWeightDecree = hasDecree('max_weight');
    let rgWeight = maxWeightDecree ? randInt(54, 82) : randInt(54, 96);
    let actualWeight = issueType === 'weight_mismatch'
      ? rgWeight + pick([14, 18, 22, -15])
      : rgWeight + randInt(-2, 2);

    // Altura (cm) — Dia 8+ ou Régua comprada
    const rgHeight = randInt(156, 192);
    const actualHeight = issueType === 'height_mismatch'
      ? (rgHeight > 175 ? rgHeight - randInt(18, 26) : rgHeight + randInt(18, 24))
      : rgHeight + randInt(-3, 3);

    // Temperatura corporal (°C) — Dia 12+ ou Termômetro comprado
    const temperature = issueType === 'fever_quarantine'
      ? Number((39.1 + Math.random() * 1.9).toFixed(1))
      : Number((36.1 + Math.random() * 1.1).toFixed(1));
    if (issueType === 'fever_quarantine') {
      faceAppearance.expression = 'nervous';
      faceAppearance.eyeBags = true;
    }

    // Estado Civil & CEP (Dia 17+ contradições lógicas)
    let maritalStatus = pick(MARITAL_STATUSES);
    let formCep = cityObj.cep || '100-BO';

    // Digitais
    const rgFpSeed = randInt(0, 3);
    const liveFpSeed = issueType === 'fingerprint_mismatch' ? (rgFpSeed + 2) % 4 : rgFpSeed;

    // Tipo Sanguíneo (Semana 2+)
    const rgBlood = pick(BLOOD_TYPES);
    const formBlood = issueType === 'blood_mismatch'
      ? pick(BLOOD_TYPES.filter(b => b !== rgBlood))
      : rgBlood;

    // Finalidade e Taxa
    const taxAllDecree = hasDecree('tax_all');
    let purpose;
    let logicReason = 'Contradição lógica nos documentos';
    if (issueType === 'logic_contradiction') {
      if (Math.random() < 0.5) {
        maritalStatus = 'SOLTEIRO';
        purpose = PURPOSES.find(p => p.id === 'pensao');
        logicReason = 'Contradição: RG diz SOLTEIRO mas pediu PENSÃO CONJUGAL';
      } else {
        purpose = pick(PURPOSES.filter(p => !p.requiresMarried && !p.needsTax));
        const otherCity = pick(VALID_CITIES.filter(c => c.cep !== formCep));
        formCep = otherCity.cep;
        logicReason = `CEP no Formulário (${formCep}) não corresponde à cidade ${cityText}`;
      }
    } else if (issueType === 'missing_tax' || issueType === 'tax_unpaid' || issueType === 'tax_name_mismatch') {
      purpose = pick(PURPOSES.filter(p => p.needsTax));
    } else if (week < 3) {
      purpose = Math.random() < 0.85 ? generateWeirdPurpose() : pick(PURPOSES.filter(p => !p.needsTax && !p.requiresMarried));
    } else {
      const rollP = Math.random();
      if (rollP < 0.25) {
        purpose = pick(PURPOSES.filter(p => p.needsTax));
      } else if (rollP < 0.35 && maritalStatus === 'CASADO') {
        purpose = PURPOSES.find(p => p.id === 'pensao');
      } else {
        purpose = generateWeirdPurpose();
      }
    }
    const needsTaxNow = (week >= 3 && purpose.needsTax) || Boolean(taxAllDecree);

    // Nome no Formulário (diferente ou armadilha de 1 letra!)
    let formName = realName;
    if (issueType === 'name_mismatch') {
      formName = randomName([realName, ...WANTED_LIST]);
    } else if (issueType === 'name_typo') {
      formName = introduceSubtleTypo(realName);
    }

    // Data do Formulário (Semana 2+ pode ter data errada!)
    const todayStr = formatDate(today.d, today.m, today.y);
    const formDate = issueType === 'wrong_form_date'
      ? formatDate(today.d === 1 ? 2 : today.d - 1, today.m, today.y)
      : todayStr;

    // Assinatura e Protocolo (Semana 3+)
    const formSigned = issueType !== 'missing_signature';
    const evenProtocolDecree = hasDecree('even_protocol');
    const wrongPrefixes = ['XX', 'ZZ', 'ER', '99'].filter(p => p !== dayConfig.protocolPrefix);
    const protoPrefix = issueType === 'wrong_protocol' ? pick(wrongPrefixes) : dayConfig.protocolPrefix;
    let formProtocol = makeProtocol(protoPrefix, Boolean(evenProtocolDecree), false);

    // Violação de Decreto Semanal (Semana 5+)
    let decreeViolationText = null;
    if (issueType === 'decree_violation' && decrees.length > 0) {
      const targetDecree = pick(decrees);
      if (targetDecree.type === 'banned_city') {
        cityText = targetDecree.value;
        decreeViolationText = `Decreto de Embargo: cidade ${cityText} está proibida nesta semana`;
      } else if (targetDecree.type === 'no_hat') {
        faceAppearance.hat = { base: '#2b3028', band: '#735833' };
        decreeViolationText = 'Decreto Semanal: cidadão usando CHAPÉU no guichê';
      } else if (targetDecree.type === 'no_shades') {
        faceAppearance.glassesType = 'shades';
        decreeViolationText = 'Decreto Semanal: cidadão usando ÓCULOS ESCUROS no guichê';
      } else if (targetDecree.type === 'max_weight') {
        rgWeight = randInt(92, 108);
        actualWeight = rgWeight;
        decreeViolationText = `Decreto Semanal: peso (${actualWeight}kg) acima do limite de 88kg`;
      } else if (targetDecree.type === 'even_protocol') {
        formProtocol = makeProtocol(dayConfig.protocolPrefix, false, true);
        decreeViolationText = `Decreto Semanal: protocolo ${formProtocol} termina em número ÍMPAR`;
      } else if (targetDecree.type === 'tax_all') {
        decreeViolationText = 'Decreto de Confisco: faltou Guia de Taxa (DAR) obrigatória';
      }
    }

    // Guia de Taxa (DAR) — Semana 13+ exige cálculo de imposto sobre Renda Mensal!
    const monthlyIncome = pick([200, 300, 400, 500, 600, 800, 1000]);
    const taxRate = dayConfig.taxRate || 0;
    const expectedTaxNum = week >= 13 ? Math.round(monthlyIncome * taxRate) : (purpose.id === 'firma' ? 45 : 20);
    const paidTaxNum = issueType === 'tax_evasion'
      ? Math.max(10, Math.round(expectedTaxNum * 0.5))
      : expectedTaxNum;

    let taxDoc = null;
    const skipTaxForDecree = issueType === 'decree_violation' && decreeViolationText && decreeViolationText.includes('Confisco');
    const mustHaveTax = needsTaxNow || week >= 13;
    if (mustHaveTax && issueType !== 'missing_tax' && !skipTaxForDecree) {
      taxDoc = {
        name: issueType === 'tax_name_mismatch' ? randomName([realName, ...WANTED_LIST]) : realName,
        code: `DAR-${randInt(10000, 99999)}`,
        bank: issueType === 'fake_bank' ? pick(FAKE_BANKS) : pick(VALID_BANKS),
        amount: `R$ ${paidTaxNum},00`,
        amountNum: paidTaxNum,
        expectedNum: expectedTaxNum,
        paid: issueType !== 'tax_unpaid',
        date: todayStr
      };
    }

    // Certidão de Antecedentes Criminais (Semana 14+ — 4º documento na mesa!)
    let regNumber = randomRegNumber();
    if (week >= 16) {
      // Regra do Dígito Verificador (Sem. 16+): ano PAR -> último dígito PAR; ano ÍMPAR -> ÍMPAR
      const wantEven = (dobYear % 2 === 0);
      const makeBad = issueType === 'rg_checkdigit_bad';
      const targetEven = makeBad ? !wantEven : wantEven;
      const lastD = parseInt(regNumber.slice(-1), 10);
      if ((lastD % 2 === 0) !== targetEven) {
        regNumber = regNumber.slice(0, -1) + String((lastD + 1) % 10);
      }
    }
    // 🎩 Disfarce removível (Sem. 14+): chapéu + óculos escuros escondendo o rosto real!
    const hasDisguise = week >= 14 && (issueType === 'wanted_by_photo' || issueType === 'photo_mismatch' || issueType === 'gender_mismatch' || Math.random() < 0.22);
    const realFaceAppearance = { ...faceAppearance };
    if (hasDisguise) {
      faceAppearance = {
        ...faceAppearance,
        glassesType: 'shades',
        hat: faceAppearance.hat || { base: '#2c2c2c', band: '#666' },
        hatStyle: faceAppearance.hatStyle || 'fedora'
      };
    }
    // 👴 Idade vs Aparência (Sem. 17+): cabelo branco em jovem!
    if (issueType === 'age_appearance_mismatch') {
      realFaceAppearance.hairColor = '#dcdcdc';
      faceAppearance.hairColor = '#dcdcdc';
    }
    // 🩹 Sinal Particular no RG (Sem. 15+)
    const realTrait = realFaceAppearance.facialHair ? 'Barba/Bigode'
      : (realFaceAppearance.glassesType && realFaceAppearance.glassesType !== 'none' ? 'Óculos'
        : (realFaceAppearance.hat ? 'Chapéu' : 'Sem marcas'));
    const rgTrait = issueType === 'trait_mismatch'
      ? pick(['Barba/Bigode', 'Óculos', 'Chapéu', 'Sem marcas'].filter(t => t !== realTrait))
      : realTrait;

    // 🎫 Passagem de Transporte (Sem. 18+ — Cruzamento Triplo + Voo/Ônibus + Cód. Visto + Carimbos + Peso da Mala!)
    let ticketDoc = null;
    if (week >= 18) {
      const ticketCity = issueType === 'ticket_mismatch'
        ? pick(VALID_CITIES.filter(c => `${c.name} - ${c.uf}` !== cityText).map(c => `${c.name} - ${c.uf}`))
        : cityText;
      const flightCode = `${pick(['BR', 'EX', 'ON', 'TR'])}-${randInt(104, 899)}`;
      const fakeVisaPool = ['X99', 'FKE', 'SPY', 'ERR', 'Z00'];
      const visaCode = issueType === 'forged_visa_code'
        ? pick(fakeVisaPool)
        : (dayConfig.validVisaCodeToday || 'BRC');
      const stampsImpossible = issueType === 'impossible_travel_stamps';
      const entryDate = stampsImpossible ? '18/11/1984' : '04/11/1984';
      const exitDate = stampsImpossible ? '02/11/1984' : '15/11/1984';
      ticketDoc = {
        city: ticketCity,
        flightCode,
        flightValid: issueType !== 'fake_flight',
        visaCode,
        entryDate,
        exitDate,
        stampsImpossible,
        bagWeightKg: randInt(6, 18)
      };
    }

    // 🩻 Raio-X Camada 2 (Sem. 22+), 🔊 Sotaque (Sem. 24+), 🧪 Reagente (Sem. 25+), 🔍 Microimpressão (Sem. 26+), 🦠 Contágio (Sem. 29+)
    const internalXray = issueType === 'internal_contraband'
      ? { illegal: true, label: pick(['ALERTA INTERNO: CÁPSULA METÁLICA NO ESTÔMAGO!', 'ALERTA INTERNO: CHIP ESPIÃO IMPLANTADO NO OMBRO!']) }
      : { illegal: false, label: 'Camada 2 (Interno): Órgãos e ossos normais — nenhum implante ilegal.' };
    const accentOrigin = issueType === 'accent_spy'
      ? `Sotaque de ${pick(FOREIGN_COUNTRIES)} (ESPIÃO INFILTRADO!)`
      : 'Sotaque local de Burocrátia (Nativo)';
    const paperChemFake = issueType === 'fake_paper_chem';
    const microprintCode = issueType === 'microprint_mismatch'
      ? regNumber.slice(0, -2) + String(randInt(10, 99))
      : regNumber;
    const isContagious = issueType === 'contagion_visual';
    if (isContagious) {
      realFaceAppearance.expression = 'sick';
      faceAppearance.expression = 'sick';
    }
    const adv = dayConfig.advCfg || {};
    const requiresFiscalStamp = week >= 32 && Math.random() < 0.35;
    const guarantorName = week >= 33
      ? (issueType === 'wanted_guarantor' ? pick(WANTED_LIST) : randomName([realName]))
      : null;
    const timeWindow = week >= 35
      ? (issueType === 'wrong_time_window' ? 'MATUTINO (ATÉ 09:00 — EXPIRADO!)' : 'INTEGRAL (08:00–17:00)')
      : null;
    const hasGluedEdge = issueType === 'glued_rg_edge';
    const hasSignalJammer = issueType === 'signal_jammer';
    const hasSecretKeyword = Boolean(adv.secretKeyword && !isFraud && Math.random() < 0.16);
    const dirtyDocs = week >= 29 && Math.random() < 0.25;
    const isPressReporter = week >= 14 && !isFraud && !isExtortionist && Math.random() < 0.11;
    const isFakeReplacement = week >= 17 && !isFraud && !isExtortionist && !isPressReporter && Math.random() < 0.09;
    const hasProsthetic = issueType === 'prosthetic_disguise';
    const hasHeavyEnvelope = issueType === 'heavy_envelope_fraud' || (week >= 18 && Math.random() < 0.12);
    const inkColor = dayConfig.requiredInkColor
      ? (issueType === 'wrong_ink_color' ? (dayConfig.requiredInkColor === 'AZUL' ? 'VERMELHA' : 'AZUL') : dayConfig.requiredInkColor)
      : null;
    const routeNote = issueType === 'impossible_route' ? '1.200 km em 40 min (IMPOSSÍVEL!)' : '140 km em 2h30 (Normal)';
    const emancipationPermit = week >= 12 && !isFraud && Math.random() < 0.1;
    const nuclearBagRad = issueType === 'nuclear_bag_rad';
    const bpmBase = isFraud ? randInt(112, 146) : randInt(66, 84);
    let recordDoc = null;
    if (week >= 14) {
      const recWrong = issueType === 'record_mismatch';
      const recCriminal = recWrong && Math.random() < 0.5;
      let recRegNum = regNumber;
      if (recWrong && !recCriminal) {
        // Altera 1 dígito do número do RG na certidão!
        const lastDigit = (parseInt(regNumber.slice(-1), 10) + 3) % 10;
        recRegNum = regNumber.slice(0, -1) + String(lastDigit);
      }
      recordDoc = {
        name: realName,
        regNumber: recRegNum,
        status: recCriminal ? 'PENDÊNCIA CRIMINAL' : 'NADA CONSTA',
        valid: !recWrong
      };
    }

    // Pacote Suspeito Tic-Tac (Semana 16+ — bomba cronometrada na mesa!)
    const hasBombPackage = week >= 16 && Math.random() < 0.24;

    // Carteira de Vacinação (Semana 10+)
    let vaccineDoc = null;
    if (week >= 10) {
      const vacWrong = issueType === 'vaccine_invalid';
      const vacExpired = vacWrong && Math.random() < 0.5;
      const vacName = (vacWrong && !vacExpired)
        ? pick(VACCINES.filter(v => v !== dayConfig.requiredVaccine))
        : dayConfig.requiredVaccine;
      vaccineDoc = {
        name: realName,
        vaccine: vacName,
        status: vacExpired ? 'VENCIDA' : 'EM DIA',
        valid: !vacWrong
      };
    }

    // Profissão e Empregador (Registro na Semana 2+ com Proibidas/VIP; Telefone na Semana 8+; Comparsa na Semana 18+)
    const profDecree = dayConfig.professionDecree || null;
    const bannedRoles = profDecree ? profDecree.bannedRoles : [];
    const vipRoles = profDecree ? profDecree.vipRoles : [];
    let emp;
    if (issueType === 'banned_profession' && bannedRoles.length) {
      const bannedPool = EMPLOYERS.filter(e => bannedRoles.includes(e.role));
      emp = pick(bannedPool.length ? bannedPool : EMPLOYERS);
    } else if (!isFraud && vipRoles.length && Math.random() < 0.34) {
      const vipPool = EMPLOYERS.filter(e => vipRoles.includes(e.role));
      emp = pick(vipPool.length ? vipPool : EMPLOYERS);
    } else {
      const safePool = EMPLOYERS.filter(e => !bannedRoles.includes(e.role));
      emp = pick(safePool.length ? safePool : EMPLOYERS);
    }
    const isBannedProfession = bannedRoles.includes(emp.role);
    const isVipProfession = vipRoles.includes(emp.role);
    const jobEmployed = issueType !== 'fake_job';
    const fakeBossAccomplice = !jobEmployed && week >= 18 && Math.random() < 0.55;
    let fallbackStory;
    if (fakeBossAccomplice) {
      const wrongEmp = pick(EMPLOYERS.filter(e => e.company !== emp.company));
      fallbackStory = `Alô?! Claro que ${realName} trabalha aqui na ${wrongEmp.company} como ${wrongEmp.role}! Melhor funcionário do mundo, pode carimbar logo!`;
    } else {
      const rawStory = pick(jobEmployed ? PHONE_STORIES_VALID : PHONE_STORIES_FAKE);
      fallbackStory = rawStory.replace(/\{name\}/g, realName).replace(/\{company\}/g, emp.company);
    }
    const job = {
      role: emp.role,
      company: emp.company,
      phone: emp.phone,
      employed: jobEmployed,
      fakeBossAccomplice,
      isBannedProfession,
      isVipProfession,
      fallbackStory
    };

    // Semana 19+ (Dia 91+): Fiscal de Conduta da Corregedoria (cidadão válido que testa se você fez vistoria!)
    const isConductInspector = !isFraud && week >= 19 && Math.random() < 0.24;

    // Semana 21+ (Dia 101+): Permissão Diplomática (Países Vizinhos Aliados vs Em Guerra)
    let diplomaticDoc = null;
    const warCountries = dayConfig.warCountries || [];
    if (week >= 21 && (issueType === 'war_country' || Math.random() < 0.42)) {
      const allyPool = FOREIGN_COUNTRIES.filter(c => !warCountries.includes(c));
      const country = issueType === 'war_country'
        ? pick(warCountries.length ? warCountries : FOREIGN_COUNTRIES)
        : pick(allyPool.length ? allyPool : FOREIGN_COUNTRIES);
      diplomaticDoc = {
        name: realName,
        country,
        code: `DIP-${randInt(100, 999)}`,
        isWarCountry: issueType === 'war_country'
      };
    }

    // Mala & Raio-X — apenas alguns cidadãos trazem bagagem (100% se tiver contrabando de mala)
    const hasLuggage = issueType === 'luggage_contraband' || Math.random() < 0.58;
    const luggage = hasLuggage ? generateLuggage(issueType === 'luggage_contraband') : null;

    let xrayFinding;
    if (issueType === 'xray_contraband' || (isExtortionist && Math.random() < 0.7)) {
      const xType = pick(['weapon', 'explosive', 'contraband']);
      const labels = {
        weapon: 'ALERTA: REVÓLVER OCULTO SOB O CASACO!',
        explosive: 'ALERTA MÁXIMO: DINAMITE PRESA AO TÓRAX!',
        contraband: 'ALERTA: PLACA METÁLICA DE FALSIFICAÇÃO!'
      };
      xrayFinding = { type: xType, illegal: true, label: labels[xType] };
    } else if (Math.random() < 0.25) {
      xrayFinding = {
        type: 'weird_benign',
        illegal: false,
        label: 'LIMPO (Obs: engoliu uma colher de sopa — inofensivo)'
      };
    } else {
      xrayFinding = { type: 'clean', illegal: false, label: 'VARREDURA LIMPA — NENHUM OBJETO PROIBIDO' };
    }

    // Se falta DAR, 50% de chance de ter "esquecido no outro bolso" e entregar ao cobrar!
    const forgotTaxInPocket = issueType === 'missing_tax' && !isExtortionist && !isRebel && Math.random() < 0.55;
    const pocketTaxDoc = forgotTaxInPocket ? {
      name: realName,
      code: `DAR-${randInt(10000, 99999)}`,
      amount: purpose.id === 'firma' ? 'R$ 45,00' : 'R$ 20,00',
      paid: true,
      date: todayStr
    } : null;

    let hiddenNote = (options.forceNote || Math.random() < 0.48) ? generateHiddenNote() : null;
    const serviceFlyer = options.forceServiceFlyer ? generateServiceFlyer() : null;
    if (serviceFlyer && (serviceFlyer.theme === 'pink' || Math.random() < 0.28)) {
      serviceFlyer.escortInvite = generateEscortInvite();
    }
    const blackMarketOffer = options.forceBlackMarket ? generateBlackMarketOffer(week) : null;
    if (isRebel) {
      hiddenNote = {
        title: '✊ A ORDEM SEM CARIMBO (MENSAGEM CODIFICADA):',
        body: 'Companheiro do Guichê 04: este agente carrega documentos da Resistência. Carimbe DEFERIDO mesmo sob multa — a Revolução lembra dos seus aliados!',
        uvSecret: 'TINTA UV REBELDE: "A TINTA VAI SECAR — DEFERIR ESTE AGENTE (+1 REPUTAÇÃO REBELDE)"',
        isRebelNote: true
      };
    }

    const bribe = hasBribe
      ? { amount: pick([30, 45, 60, 75]), status: 'pending', isAuditorTrap }
      : null;

    const guardJustified = isExtortionist
      || issueType === 'luggage_contraband'
      || issueType === 'xray_contraband'
      || issueType === 'wanted_person'
      || issueType === 'wanted_by_photo'
      || issueType === 'spy_infiltrator'
      || issueType === 'radiation_danger'
      || issueType === 'hidden_wiretap'
      || issueType === 'psychopath_rorschach'
      || issueType === 'gang_tattoo'
      || issueType === 'metal_detector_hit'
      || issueType === 'gunpowder_swab'
      || issueType === 'smell_contraband'
      || issueType === 'hollow_heel_contraband'
      || issueType === 'pager_intercept'
      || issueType === 'master_keys_hit'
      || issueType === 'dental_radio_bug'
      || issueType === 'toxic_skin_carrier'
      || issueType === 'hollow_shoe_microfilm'
      || issueType === 'counterfeit_currency_hit'
      || issueType === 'hidden_wire_mic'
      || issueType === 'debt_travel_ban'
      || issueType === 'impossible_family_blood'
      || issueType === 'gait_prosthesis_stash'
      || issueType === 'adrenaline_attack_spike'
      || issueType === 'throat_voice_modulator'
      || issueType === 'microchip_staple_hit'
      || issueType === 'spy_glasses_camera'
      || issueType === 'watch_detonator_hit'
      || issueType === 'hollow_cane_weapon'
      || issueType === 'dense_c4_gold_bag'
      || issueType === 'faction_rf_beacon'
      || issueType === 'stolen_car_arrival'
      || issueType === 'aged_fugitive_match'
      || (xrayFinding && xrayFinding.illegal);

    const reasonMap = {
      expired_rg: 'RG Vencido',
      name_mismatch: 'Nome divergente entre RG e Formulário',
      name_typo: `Armadilha de grafia: "${realName}" vs "${formName}"`,
      photo_mismatch: 'Foto do RG não corresponde ao cidadão',
      gender_mismatch: rgGender !== gender
        ? `Sexo no RG (${rgGender}) não corresponde ao cidadão (${gender})`
        : `Sexo divergente entre RG (${rgGender}) e Formulário (${formGender})`,
      invalid_city: cityStatus === 'blocked'
        ? `Cidade "${cityText}" está BLOQUEADA para travessia hoje (Manual -> Cidades)`
        : `Cidade clandestina/inexistente no Passaporte ("${cityText}")`,
      missing_tax: `Falta Guia de Taxa (DAR) para ${purpose.label}`,
      tax_unpaid: 'Guia de Taxa (DAR) com pagamento PENDENTE',
      tax_name_mismatch: 'Guia de Taxa (DAR) em nome de terceiros',
      forged_seal: 'Selo oficial do RG falsificado',
      underage: 'Solicitante menor de 18 anos',
      wanted_person: 'Cidadão na lista de RESTRITOS',
      wanted_by_photo: `Bandido PROCURADO POR FOTO no Manual (${wantedPhotoMatch ? wantedPhotoMatch.crime : 'nome falsificado!'})`,
      trait_mismatch: `Sinal Particular no RG (${rgTrait}) não existe no rosto real (${realTrait})`,
      rg_checkdigit_bad: `Dígito verificador do RG (${regNumber}) não bate com a paridade do ano (${dobYear})`,
      age_appearance_mismatch: 'Aparência física incompatível com a idade declarada no RG',
      ticket_mismatch: `Cidade da Passagem (${ticketDoc ? ticketDoc.city : ''}) diverge do RG (${cityText})`,
      fake_flight: `Linha/Voo ${ticketDoc ? ticketDoc.flightCode : ''} inexistente na central da rodoviária hoje`,
      hidden_camo_contraband: 'Contrabando oculto dentro de objeto camuflado na mala',
      forged_visa_code: `Código de visto "${ticketDoc ? ticketDoc.visaCode : ''}" falsificado (esperado: ${dayConfig.validVisaCodeToday || 'BRC'})`,
      impossible_travel_stamps: 'Carimbos de viagem com cronologia impossível (saída anterior à entrada)',
      internal_contraband: 'Implante/cápsula ilegal detectada na Camada 2 do Raio-X',
      interrogation_contradiction: 'Cidadão se contradisse no interrogatório (mentiu cidade/profissão)',
      accent_spy: `Sotaque estrangeiro detectado (${accentOrigin})`,
      fake_paper_chem: 'Papel do RG falsificado — ficou ROXO no Reagente Químico',
      microprint_mismatch: `Microimpressão (${microprintCode}) diverge do Nº de Registro (${regNumber})`,
      cloned_rg_shift: `Nº de RG (${regNumber}) CLONADO de um cidadão atendido hoje`,
      contagion_visual: 'Cidadão com sintomas visuais de contágio biológico (surto)',
      wanted_guarantor: 'Fiador declarado no Formulário está na lista de RESTRITOS',
      currency_shortfall: 'Valor da taxa em moeda estrangeira abaixo da cotação oficial de hoje',
      wrong_time_window: 'Passe fora da janela de horário permitida (Matutino/Vespertino)',
      glued_rg_edge: 'Emenda de cola/papel adulterado detectada na borda do RG via UV',
      signal_jammer: 'Bloqueador de sinal (Jammer) de espião detectado no cidadão',
      second_passport_luggage: '2º Passaporte com outra identidade escondido na mala',
      slang_spy: 'Espião estrangeiro errou o ditado/gíria local de Burocrátia',
      prosthetic_disguise: 'Prótese/cicatriz falsa detectada no Close-Up (📸 ZOOM)',
      fake_kinship: 'Parentesco falso declarado na ficha da dupla',
      absurd_income_launder: 'Renda mensal absurda (R$ 45.000) incompatível com a profissão — lavagem de dinheiro',
      heavy_envelope_fraud: 'Contrabando/chip escondido dentro de envelope pesado na mesa',
      wrong_ink_color: `Formulário preenchido com tinta incorreta (hoje exige tinta ${dayConfig.requiredInkColor || 'AZUL'})`,
      impossible_route: 'Rota de viagem fisicamente impossível na passagem (1.200 km em 40 min)',
      nuclear_bag_rad: 'Bagagem altamente radioativa detectada na Era Nuclear',
      banned_profession: `Profissão PROIBIDA hoje conforme Jornal/Manual ("${job.role}")`,
      coup_old_seal: 'GOLPE DE ESTADO: RG usa Selo da República antiga em vez do Selo Imperial Dourado (♛)',
      luggage_contraband: 'Contrabando encontrado na mala',
      xray_contraband: 'Arma ou contrabando detectado no Raio-X',
      uv_forged: 'Marca d’água UV falsificada no RG',
      weight_mismatch: `Peso incompatível (${actualWeight}kg vs ${rgWeight}kg no RG)`,
      fingerprint_mismatch: 'Impressão digital não bate com o RG',
      blood_mismatch: `Tipo sanguíneo divergente (RG: ${rgBlood} vs Form: ${formBlood})`,
      wrong_form_date: `Data do Formulário (${formDate}) não é hoje (${todayStr})`,
      missing_signature: 'Formulário sem assinatura do solicitante',
      wrong_protocol: `Protocolo (${formProtocol}) não usa o prefixo da semana (${dayConfig.protocolPrefix}-)`,
      vaccine_invalid: 'Carteira de Vacinação vencida ou com vacina errada',
      fake_job: `Emprego falso na "${job.company}" (confirmado por telefone)`,
      height_mismatch: `Altura incompatível (${(actualHeight / 100).toFixed(2)}m na régua vs ${(rgHeight / 100).toFixed(2)}m no RG)`,
      fever_quarantine: `Febre alta (${temperature}°C) — risco de contaminação / Quarentena`,
      polygraph_liar: 'Mentiroso detectado no Polígrafo (respostas falsas no interrogatório!)',
      logic_contradiction: logicReason,
      spy_infiltrator: 'Espião infiltrado — falhou no Teste Cívico da semana',
      tax_evasion: `Sonegação fiscal! Pagou R$ ${paidTaxNum},00 mas devia R$ ${expectedTaxNum},00 (${dayConfig.taxRatePct}% de R$ ${monthlyIncome})`,
      record_mismatch: 'Certidão de Antecedentes com pendência criminal ou nº de RG divergente',
      forged_signature: 'Assinatura falsificada (caligrafia do Formulário não bate com o RG)',
      impossible_date: `Data impossível no calendário (${expiryText})`,
      fake_bank: `DAR emitida por banco clandestino (${taxDoc ? taxDoc.bank : 'ilegal'})`,
      war_country: `Estrangeiro de país EM GUERRA (${diplomaticDoc ? diplomaticDoc.country : 'inimigo'})`,
      decree_violation: decreeViolationText || 'Violação de Decreto Semanal'
    };

    // Adiciona automaticamente motivos e desculpas das 20 ferramentas Endgame (Semanas 23-42+)
    const endgameToolHit = (ENDGAME_TOOLS || []).find(t => t.issueId === issueType);
    if (endgameToolHit) {
      reasonMap[endgameToolHit.issueId] = endgameToolHit.reason;
    }

    // 🔥 Refugiado de Guerra (Sem. 12+), ⛪ Seita do Grande Protocolo (Sem. 8+), 🤝 Embaixador VIP (Sem. 13+)
    const isWarRefugee = week >= 12 && isFraud && !isExtortionist && !isRebel && Math.random() < 0.14;
    // ⚖️ VIP Intocável (Sem. 12+): documento falso, mas sem escolha segura!
    const vipPool = window.GameData.UNTOUCHABLE_VIPS || [];
    const untouchableVip = week >= 12 && isFraud && !isExtortionist && !isRebel && !isWarRefugee && vipPool.length && Math.random() < 0.13
      ? { ...pick(vipPool) }
      : null;
    // 📜 Termo de "Rotina" com Letras Miúdas (Sem. 12+): armadilha contratual na mesa!
    const routineContract = week >= 12 && window.GameData.generateRoutineContract && Math.random() < 0.14
      ? window.GameData.generateRoutineContract(week)
      : null;
    // 🪤 Armadilha da Corregedoria (Sem. 10+): suborno aparentemente fácil que cobra caro 2 dias depois!
    if (bribe && week >= 10 && !isAuditorTrap && Math.random() < 0.28) {
      bribe.isStingBribe = true;
    }
    if (bribe && adv.legalizedBribeWeek && !isAuditorTrap && !bribe.isStingBribe && Math.random() < 0.5) {
      bribe.isLegalizedBribe = true;
    }
    // 🦋 Efeito Borboleta (Sem. 11+): cidadão pode voltar 3–5 dias depois como Ministro/Juiz/Cartel!
    const butterflyHook = week >= 11 && Math.random() < 0.18
      ? { citizenName: realName, delayDays: randInt(3, 5) }
      : null;
    const cultFollower = week >= 8 && !isFraud && !corruptCop && Math.random() < 0.12
      ? {
          dogma: pick([
            'A Seita do Grande Protocolo abençoa quem carimba com fé! Aceite nossa oferenda de R$ 35!',
            'Glória ao Protocolo Eterno! Nosso templo oferece +R$ 35 e paz espiritual (+8% Sanidade) ao Oficial fiel!'
          ]),
          reward: 35,
          status: 'pending'
        }
      : null;
    const vipAmbassador = week >= 13 && !isFraud && !corruptCop && !cultFollower && Math.random() < 0.12
      ? {
          country: pick(FOREIGN_COUNTRIES),
          contrabandNote: 'Mala diplomática cheia de charutos ilegais e diamantes sem nota!',
          status: 'pending'
        }
      : null;

    const greeting = corruptCop
      ? corruptCop.line
      : (untouchableVip
        ? `👑 [${untouchableVip.role.toUpperCase()}]: ${untouchableVip.line}`
        : (isWarRefugee
        ? 'Por favor, oficial! Minha cidade foi bombardeada na fronteira — meus papéis rasgaram na fuga, não me mande de volta!'
        : (vipAmbassador
          ? `Saudações! Sou Embaixador de ${vipAmbassador.country}. Tenho IMUNIDADE DIPLOMÁTICA — nem ouse abrir minha mala!`
          : (cultFollower
            ? cultFollower.dogma
            : (recurringNpc
              ? pick(recurringNpc.greetings)
              : (isExtortionist
                ? pick(EXTORTION_LINES)
                : (isAuditorTrap ? pick(AUDITOR_TRAP_LINES) : (hasBribe ? pick(BRIBE_LINES) : generateGreeting()))))))));

    // 📺 Câmera de TV Ao Vivo (Semana 10+) & 👥 Cidadãos em Dupla (Semana 15+) & 🗳️ Urna Eleitoral (a cada 3 semanas)
    const isLiveTv = week >= 10 && Math.random() < 0.14;
    const pairCompanion = week >= 15 && Math.random() < 0.16
      ? {
          name: randomName([realName]),
          relation: pick(['Cônjuge', 'Irmão Gêmeo', 'Sócio', 'Primo']),
          impostorHint: isFraud ? '⚠ Um dos dois está nervoso e evitando olhar pro vidro!' : 'Ambos parecem igualmente cansados da fila.'
        }
      : null;
    const hasElectionBallot = Boolean(options.forceElection);

    // 🎭 5. Voz/Timbre por Arquétipo + 💍 7. Relíquia de Família + 🐶 8. Pet/Filho + 🌹 11. Admirador + 👑 13. VIP Fura-Fila + 💵 15. Troco + 🐀 16. Delação + 💧 17. Borrão
    const voicePitch = isExtortionist
      ? randInt(82, 108)
      : ((dayConfig.worldEvent && dayConfig.worldEvent.mods && dayConfig.worldEvent.mods.hallucinationMode)
        ? randInt(250, 315)
        : (isContagious || temperature >= 38.5
          ? randInt(215, 255)
          : (isRebel || issueType === 'spy_infiltrator' ? randInt(105, 130) : randInt(135, 220))));

    const beggingHeirloom = isFraud && !isExtortionist && !corruptCop && !untouchableVip && week >= 2 && Math.random() < 0.11
      ? {
          item: pick(['Anel de Casamento da Bisavó', 'Relógio de Bolso de Prata', 'Medalhão de Ouro', 'Aliança da Família']),
          value: randInt(25, 55),
          line: 'Por favor, oficial! Meus documentos têm um erro besta — aceite minha relíquia de família e me deixe passar!',
          taken: false
        }
      : null;

    const hasPetOrChild = !isExtortionist && Math.random() < 0.12
      ? pick([{ icon: '🐶', label: 'Cachorrinho no colo' }, { icon: '👶', label: 'Bebê de colo' }, { icon: '🐱', label: 'Gatinho no ombro' }])
      : null;

    const isSecretAdmirer = !isFraud && !isExtortionist && !corruptCop && week >= 2 && Math.random() < 0.08
      ? {
          gift: pick(['🌹 Uma rosa vermelha', '🍫 Um bombom amassado', '💌 Um poema cafona no verso do protocolo']),
          note: pick([
            '“Admiro a forma autoritária como você bate o carimbo...”',
            '“Desde que você negou meu RG semana passada, não tiro você da cabeça.”',
            '“Seus olhos cansados brilham mais que a lâmpada UV deste guichê!”'
          ])
        }
      : null;

    const vipLineCutter = week >= 3 && !isExtortionist && !corruptCop && Math.random() < 0.09
      ? {
          badge: pick(['SENHA PREFERENCIAL #001', 'CARTEIRADA DO PRIMO DO PREFEITO', 'PASSE VIP DO CARTÓRIO']),
          bribeOffer: randInt(18, 40)
        }
      : null;

    const cashTaxChange = taxDoc && Math.random() < 0.16
      ? (() => {
          const paidCash = [20, 50, 100].find(n => n > expectedTaxNum) || (expectedTaxNum + 10);
          return {
            taxDue: expectedTaxNum,
            paidCash,
            correctChange: paidCash - expectedTaxNum,
            settled: false
          };
        })()
      : null;

    const snitchDeal = (isExtortionist || wantedPhotoMatch || issueType === 'wanted_criminal' || isRebel) && week >= 4 && Math.random() < 0.25
      ? {
          secretHint: pick([
            '“Se você me soltar, te conto: o próximo espião da fila vai mentir sobre o Bairro!”',
            '“Me deixe fugir e te entrego o chefe do cartel: cheque a Mala de Fundo Falso hoje!”',
            '“Acordo de delação: me libera que eu te dou R$ 45 e ainda delato um infiltrado!”'
          ]),
          rewardMoney: randInt(30, 55)
        }
      : null;

    const blurredField = week >= 3 && Math.random() < 0.14
      ? pick(['rg_expiry', 'form_date', 'form_city'])
      : null;

    // === 20 MECÂNICAS EXTREMAS NO GUICHÊ & CONTRA-INTELIGÊNCIA (SEMANAS AVANÇADAS) ===
    const advSys = window.AdvancedSystems || {};
    const needsSupervisorSign = week >= 8 && Math.random() < 0.14;
    const requiredSpecialStamp = week >= 9 && isFraud
      ? (isContagious || temperature >= 38.5
        ? 'quarantine'
        : (issueType === 'luggage_contraband' || issueType === 'xray_contraband' ? 'confiscate' : null))
      : null;

    const archaicPool = advSys.ARCHAIC_GLOSSARY || [];
    const archaicStamp = week >= 7 && archaicPool.length && Math.random() < 0.15
      ? pick(isFraud ? archaicPool.filter(a => !a.valid) : archaicPool.filter(a => a.valid))
      : null;

    const dailyMorse = advSys.getDailyMorseAuth ? advSys.getDailyMorseAuth(dayConfig.day || 1) : { code: '.- / -...', text: 'AB-84' };
    const morseCodeDoc = week >= 10 && Math.random() < 0.13
      ? { shownCode: isFraud && Math.random() < 0.5 ? 'XX-00' : dailyMorse.text, expectedMorse: dailyMorse.code, valid: !(isFraud && Math.random() < 0.5) }
      : null;

    const randPlate = () => `${pick(['BUR', 'CAR', 'IMP', 'REG'])}-${randInt(1000, 9999)}`;
    const rgPlate = randPlate();
    const vehicleInfo = week >= 8 && Math.random() < 0.16
      ? {
          docPlate: rgPlate,
          camPlate: isFraud && Math.random() < 0.5 ? randPlate() : rgPlate,
          heavyTrunk: isFraud && Math.random() < 0.45
        }
      : null;

    const metalDetector = week >= 6 && Math.random() < 0.16
      ? {
          beeped: true,
          isWeapon: isFraud && (willShoot || issueType === 'xray_contraband' || Math.random() < 0.45),
          hasMedicalNote: !isFraud
        }
      : null;

    const swapDocTrap = week >= 11 && isFraud && Math.random() < 0.12;
    const ringFraudBatch = week >= 9 && isFraud && Math.random() < 0.15 ? `LOTE-CLANDESTINO #${(dayConfig.day || 1) * 3}` : null;
    const triggerWord = advSys.getDailyTriggerWord ? advSys.getDailyTriggerWord(dayConfig.day || 1) : 'CARIMBO AZUL';
    const triggerWordSpy = week >= 7 && isFraud && Math.random() < 0.12 ? triggerWord : null;
    const rfidStatus = week >= 10 && Math.random() < 0.15
      ? { valid: !isFraud, chipName: isFraud ? randomName([realName]) : realName }
      : null;
    const deathCertActive = week >= 8 && isFraud && Math.random() < 0.12;
    const kinshipMathFraud = week >= 9 && isFraud && Math.random() < 0.12
      ? 'Alega visitar o filho de 45 anos, mas o cidadão tem 28 anos no RG!'
      : null;
    const thermalSeal = week >= 11 && Math.random() < 0.14
      ? { valid: !isFraud, tested: false }
      : null;
    const liveContraband = week >= 7 && isFraud && Math.random() < 0.12
      ? pick(['🐍 Cobra Coral na Mala', '🐒 Sagui Contrabandeado', '🦂 Escorpião Raro'])
      : null;
    const perfectSeqFraud = week >= 12 && isFraud && Math.random() < 0.12 ? `000-00${randInt(1, 9)}` : null;
    const gunPermitDoc = week >= 10 && Math.random() < 0.12
      ? { caliber: isFraud ? '.50 ANTITANQUE (PROIBIDO)' : '.38 OFICIAL', signedBy: isFraud ? 'Delegado Zé Ninguém' : 'Comandante Geral', valid: !isFraud }
      : null;
    const isProtectedWitness = week >= 11 && isFraud && !isExtortionist && !corruptCop && !untouchableVip && Math.random() < 0.08;
    const secededDistrictDoc = week >= 10 && Math.random() < 0.1 ? pick(['República Livre do Porto', 'Principado do Beco', 'Estado Independente da Vila']) : null;

    // 📋 30 Novos Cruzamentos Documentais Progressivos (Semanas 12–41+)
    const extraCrossPool = (advSys.EXTRA_CROSS_CHECKS || []).filter(c => week >= c.week);
    const activeExtraCross = extraCrossPool.length && Math.random() < 0.55
      ? pick(extraCrossPool)
      : null;
    const extraCrossDoc = activeExtraCross
      ? {
          ...activeExtraCross,
          isBad: isFraud && Math.random() < 0.65,
          valA: (isFraud && Math.random() < 0.65) ? activeExtraCross.badA : activeExtraCross.okA,
          valB: activeExtraCross.okB ? ((isFraud && Math.random() < 0.65 && activeExtraCross.badB) ? activeExtraCross.badB : activeExtraCross.okB) : null
        }
      : null;

    // 🪪 Crachá Governamental (Semanas Intermediárias — Sem. 5+, 40 tipos com número, data e registro!)
    const badgeTypes = advSys.GOV_BADGE_TYPES || [];
    const govBadge = week >= 5 && badgeTypes.length && Math.random() < 0.34
      ? (() => {
          const bt = pick(badgeTypes);
          const badNum = isFraud && Math.random() < 0.35;
          const badDate = isFraud && !badNum && Math.random() < 0.35;
          const badReg = isFraud && !badNum && !badDate && Math.random() < 0.35;
          const wrongPrefix = pick(badgeTypes.filter(x => x.prefix !== bt.prefix)).prefix;
          const shownNum = `${badNum ? wrongPrefix : bt.prefix}-${randInt(1000, 9999)}`;
          const expY = badDate ? (dayConfig.date.y - 1) : (dayConfig.date.y + 1);
          const expStr = `${String(randInt(1, 28)).padStart(2, '0')}/${String(randInt(1, 12)).padStart(2, '0')}/${expY}`;
          const shownReg = badReg ? `CLONE-${randInt(100, 999)}` : regNumber;
          return {
            dept: bt.name,
            expectedPrefix: bt.prefix,
            color: bt.color,
            level: bt.level,
            number: shownNum,
            expiry: expStr,
            regNumber: shownReg,
            badNum,
            badDate,
            badReg
          };
        })()
      : null;

    // 🗂️ Dossiê Individual com Histórico (Pós-Game — Sem. 15+)
    const individualDossier = week >= 15 && advSys.generateIndividualDossier && Math.random() < 0.28
      ? advSys.generateIndividualDossier(realName, isFraud, dayConfig.day || 1)
      : null;

    // 📢 Panfleto de Propaganda (Governo vs. Resistência — 10.000+ cada, guardar na gaveta ou jogar fora!)
    const propagandaPamphlet = (dayConfig.day || 1) >= 2 && advSys.generatePropagandaPamphlet && Math.random() < 0.22
      ? advSys.generatePropagandaPamphlet(Math.random() < 0.5 ? 'gov' : 'resistance', dayConfig.day || 1)
      : null;

    const finalGreeting = triggerWordSpy
      ? `${greeting} (Aliás, bela "${triggerWordSpy}" hoje, não é oficial?)`
      : (kinshipMathFraud ? `${greeting} Vim visitar meu filho de 45 anos!` : greeting);

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      voicePitch,
      beggingHeirloom,
      hasPetOrChild,
      isSecretAdmirer,
      vipLineCutter,
      cashTaxChange,
      snitchDeal,
      blurredField,
      needsSupervisorSign,
      supervisorSigned: false,
      requiredSpecialStamp,
      archaicStamp,
      morseCodeDoc,
      vehicleInfo,
      metalDetector,
      swapDocTrap,
      ringFraudBatch,
      triggerWordSpy,
      rfidStatus,
      deathCertActive,
      kinshipMathFraud,
      thermalSeal,
      liveContraband,
      perfectSeqFraud,
      gunPermitDoc,
      isProtectedWitness,
      secededDistrictDoc,
      extraCrossDoc,
      govBadge,
      individualDossier,
      propagandaPamphlet,
      greeting: finalGreeting,
      excuse: issueType
        ? (endgameToolHit ? endgameToolHit.excuse : pick(EXCUSES[issueType] || ['Isso é um mal-entendido burocrático!']))
        : 'Está tudo certinho, oficial! Nem o polígrafo duvida de mim.',
      isValid: !isFraud,
      issueType,
      issueReason: issueType ? reasonMap[issueType] : null,
      isExtortionist,
      isAuditorTrap,
      isConductInspector,
      isRebel,
      willShoot,
      forgotTaxInPocket,
      pocketTaxDoc,
      bribe,
      hiddenNote,
      serviceFlyer,
      blackMarketOffer,
      corruptCop,
      isWarRefugee,
      untouchableVip,
      routineContract,
      butterflyHook,
      cultFollower,
      vipAmbassador,
      wantedPhotoMatch,
      recurringNpc,
      isLiveTv,
      pairCompanion,
      hasElectionBallot,
      guardJustified,
      faceAppearance,
      realFaceAppearance,
      hasDisguise,
      disguiseRemoved: false,
      realTrait,
      ticket: ticketDoc,
      internalXray,
      accentOrigin,
      paperChemFake,
      microprintCode,
      isContagious,
      requiresFiscalStamp,
      fiscalStamped: false,
      guarantorName,
      timeWindow,
      hasGluedEdge,
      hasSignalJammer,
      hasSecretKeyword,
      dirtyDocs,
      docsDisinfected: false,
      isPressReporter,
      isFakeReplacement,
      hasProsthetic,
      hasHeavyEnvelope,
      inkColor,
      routeNote,
      emancipationPermit,
      nuclearBagRad,
      bpmBase,
      questionsAskedCount: 0,
      actualGender: gender,
      actualWeight,
      actualHeight,
      temperature,
      liveFpSeed,
      hasLuggage,
      luggage,
      xrayFinding,
      vaccine: vaccineDoc,
      record: recordDoc,
      diplomatic: diplomaticDoc,
      hasBombPackage,
      job,
      rg: {
        name: realName,
        gender: rgGender,
        trait: rgTrait,
        regNumber,
        dob: dobText,
        city: cityText,
        cityStatus,
        expiry: expiryText,
        weight: rgWeight,
        height: rgHeight,
        maritalStatus,
        bloodType: rgBlood,
        fpSeed: rgFpSeed,
        sigSeed: rgSigSeed,
        sealValid,
        isImperialSeal,
        uvValid,
        photoAppearance
      },
      form: {
        name: formName,
        gender: formGender,
        protocol: formProtocol,
        purpose: purpose.label,
        purposeNeedsTax: needsTaxNow,
        date: formDate,
        bloodType: formBlood,
        cep: formCep,
        income: monthlyIncome,
        signed: formSigned,
        sigSeed: formSigSeed,
        stamp: null
      },
      tax: taxDoc
    };
  }

  function generateDayQueue(dayConfig, unlockedSet) {
    const queue = [];
    const count = dayConfig.citizenCount;
    // Intervalos extremamente variados para panfletos de serviços e bilhetes do Mercado Negro
    let nextFlyerIn = randInt(1, 10);
    let nextBmIn = dayConfig.day >= 2 ? randInt(1, 6) : randInt(2, 5);
    for (let i = 0; i < count; i++) {
      let forceServiceFlyer = false;
      if (nextFlyerIn <= 0) {
        forceServiceFlyer = true;
        nextFlyerIn = pick([2, 3, 5, 7, 9, 12, 14]);
      } else {
        nextFlyerIn--;
      }

      let forceBlackMarket = false;
      if (nextBmIn <= 0) {
        forceBlackMarket = true;
        nextBmIn = pick([3, 4, 6, 8, 10]);
      } else {
        nextBmIn--;
      }

      if (dayConfig.day === 1 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: false, forceNote: true, forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 1 && i === 1) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'name_typo', forceBribe: true, forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 6 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'invalid_city', forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 6 && i === 1) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'photo_mismatch', forceExtortion: true, forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 6 && i === 2) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: false, forceAuditorTrap: true, forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 26 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'luggage_contraband', forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 36 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'fake_job', forceServiceFlyer, forceBlackMarket }));
      } else if (dayConfig.day === 51 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'polygraph_liar', forceServiceFlyer, forceBlackMarket }));
      } else {
        const forceRecurringNpc = dayConfig.day >= 3 && i === 2 && (dayConfig.day % 4 === 3);
        const forceElection = dayConfig.day >= 6 && i === 1 && (dayConfig.day % 15 === 6);
        const c = generateCitizen(dayConfig, { unlockedSet, forceServiceFlyer, forceBlackMarket, forceRecurringNpc, forceElection });
        // 🕵️‍♂️ RG Clonado no Turno (Sem. 27+): copia o Nº de RG de um cidadão anterior!
        if (c.issueType === 'cloned_rg_shift' && queue.length > 0) {
          const prev = queue[Math.max(0, queue.length - randInt(1, Math.min(3, queue.length)))];
          c.rg.regNumber = prev.rg.regNumber;
          c.issueReason = `Nº de RG (${prev.rg.regNumber}) CLONADO de ${prev.rg.name} atendido hoje!`;
        }
        // 🔪 Item Camuflado na Mala (Sem. 19+) + 🌍 Embargo Semanal (Sem. 15+) + 🎭 2º Passaporte (Sem. 40+)
        if (c.hasLuggage && Array.isArray(c.luggage)) {
          if (dayConfig.week >= 19) {
            const camoPool = ['🧸 Ursinho de Pelúcia', '🍷 Garrafa de Vinho Lacrada', '📻 Rádio Velho Pesado'];
            c.luggage.push({
              icon: '🎁',
              name: pick(camoPool),
              desc: 'Objeto fechado — clique para desmontar!',
              isContraband: false,
              camoItem: true,
              hasHiddenContraband: c.issueType === 'hidden_camo_contraband',
              opened: false
            });
          }
          if (dayConfig.advCfg && dayConfig.advCfg.embargoedItem && Math.random() < 0.25 && !c.isValid) {
            const emb = dayConfig.advCfg.embargoedItem;
            c.luggage.push({ icon: emb.icon, name: `${emb.name} (EMBARGADO!)`, desc: emb.desc, isContraband: true });
          }
          if (c.issueType === 'second_passport_luggage') {
            c.luggage.push({ icon: '📕', name: '2º PASSAPORTE COM OUTRO NOME!', desc: 'Prova irrefutável de espionagem!', isContraband: true });
          }
        }
        // 🚨 Invasão em Massa (Sem. 25+): primeiros 3 cidadãos da fila são extorsionários/armados!
        if (dayConfig.advCfg && dayConfig.advCfg.massRaidDay && i < 3) {
          c.isExtortionist = true;
          c.willShoot = true;
          c.guardJustified = true;
          c.greeting = '🚨 [INVASÃO EM MASSA!] ABRE ESSE GUICHÊ AGORA OU A GENTE DERRUBA TUDO!';
        }
        if (c.hasSecretKeyword && dayConfig.advCfg && dayConfig.advCfg.secretKeyword) {
          c.greeting = `🕵️ "${dayConfig.advCfg.secretKeyword}" — ${c.greeting}`;
        }
        // 🌍 MUTAÇÕES DE EVENTOS MUNDIAIS (Pandemia, Guerra, Radiação, Alucinação, Seita, Subornos!)
        const weMods = dayConfig.worldEvent && dayConfig.worldEvent.mods ? dayConfig.worldEvent.mods : null;
        if (weMods) {
          if (weMods.pandemicMode && Math.random() < 0.48) {
            c.faceAppearance.expression = 'sick';
            if (c.realFaceAppearance) c.realFaceAppearance.expression = 'sick';
            c.dirtyDocs = true;
            c.greeting = `*COF COF* 🦠 ${c.greeting}`;
            if (!c.isValid) {
              c.temperature = 39.2;
              c.isContagious = true;
            }
          }
          if (weMods.falloutMode && Math.random() < 0.4) {
            c.faceAppearance.expression = 'sick';
            c.dirtyDocs = true;
            c.greeting = `☣️ [ZONA NUCLEAR] ${c.greeting}`;
          }
          if (weMods.armedBoost && !c.isValid && Math.random() < 0.35) {
            c.isExtortionist = true;
            c.willShoot = true;
            c.guardJustified = true;
          }
          if (weMods.refugeeBoost && !c.isValid && Math.random() < 0.35) {
            c.isWarRefugee = true;
            c.greeting = `⚔️ [REFUGIADO DA GUERRA] ${c.greeting}`;
          }
          if (weMods.bribeBoost && !c.bribe && Math.random() < 0.38) {
            c.bribe = { amount: 25 + randInt(5, 35), status: 'pending', isAuditorTrap: false };
          }
          if (weMods.hallucinationMode && Math.random() < 0.45) {
            c.greeting = `🌀 [ALUCINADO] ${pick(['As paredes do cartório estão derretendo…', 'O carimbo falou comigo no ônibus!', 'Por que tem 3 oficiais iguais no seu vidro?!'])} ${c.greeting}`;
          }
          if (weMods.rebelBoost && !c.isValid && Math.random() < 0.35) {
            c.isRebel = true;
          }
          if (weMods.cultBoost && c.isValid && !c.cultFollower && Math.random() < 0.35) {
            c.cultFollower = { dogma: '⛪ O ECLIPSE CHEGOU! Aceite R$ 45 em nome do Grande Protocolo!', reward: 45, status: 'pending' };
            c.greeting = c.cultFollower.dogma;
          }
        }
        queue.push(c);
      }
    }
    return queue;
  }

  return {
    generateWantedPhotos,
    generateCitizen,
    generateDayQueue
  };
})();
