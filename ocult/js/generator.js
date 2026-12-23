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
    BLOOD_TYPES,
    VACCINES,
    EMPLOYERS,
    PHONE_STORIES_VALID,
    PHONE_STORIES_FAKE,
    PURPOSES,
    WANTED_LIST,
    NORMAL_LUGGAGE_ITEMS,
    CONTRABAND_LUGGAGE_ITEMS,
    GREETINGS,
    BRIBE_LINES,
    AUDITOR_TRAP_LINES,
    EXTORTION_LINES,
    EXCUSES,
    generateHiddenNote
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

  function generateCitizen(dayConfig, options = {}) {
    const today = dayConfig.date;
    const week = dayConfig.week || 1;
    const unlockedSet = options.unlockedSet || new Set();
    const decrees = dayConfig.decrees || [];

    const hasDecree = (type) => decrees.find(d => d.type === type);

    const fairIssues = dayConfig.allowedIssues.filter(issue => {
      if (issue === 'geiger_high' && !unlockedSet.has('geiger')) return false;
      if (issue === 'emf_high' && !unlockedSet.has('emf')) return false;
      if (issue === 'eye_track_fail' && !unlockedSet.has('eye_track')) return false;
      if (issue === 'music_box_trance' && !unlockedSet.has('music_box')) return false;
      if (issue === 'water_reaction' && !unlockedSet.has('water_tray')) return false;
      if (issue === 'shadow_lag' && !unlockedSet.has('lighter')) return false;
      if (issue === 'dental_anomaly' && !unlockedSet.has('dental')) return false;
      if (issue === 'time_fail' && !unlockedSet.has('time_test')) return false;
      if (issue === 'thermal_anomaly' && !unlockedSet.has('thermal_cam')) return false;
      if (issue === 'breath_anomaly' && !unlockedSet.has('breath')) return false;
      if (issue === 'salt_reaction' && !unlockedSet.has('salt')) return false;
      if (issue === 'voice_anomaly' && !unlockedSet.has('voice_spec')) return false;
      if (issue === 'rorschach_fail' && !unlockedSet.has('rorschach')) return false;
      if (issue === 'pulse_anomaly' && !unlockedSet.has('pulse')) return false;
      if (issue === 'flash_no_blink' && !unlockedSet.has('flash')) return false;
      if (issue === 'ultrasound_reaction' && !unlockedSet.has('ultrasound')) return false;
      if (issue === 'forged_medical' && !unlockedSet.has('uv')) return false;
      if (issue === 'mirror_anomaly' && !unlockedSet.has('mirror')) return false;
      if (issue === 'blood_test_anomaly' && !unlockedSet.has('blood_test')) return false;
      if (issue === 'luggage_contraband' && !unlockedSet.has('luggage')) return false;
      if (issue === 'xray_contraband' && !unlockedSet.has('xray')) return false;
      if (issue === 'uv_forged' && !unlockedSet.has('uv')) return false;
      if (issue === 'weight_mismatch' && !unlockedSet.has('scale')) return false;
      if (issue === 'fingerprint_mismatch' && !unlockedSet.has('fingerprint')) return false;
      if (issue === 'fake_job' && !unlockedSet.has('phone')) return false;
      if (issue === 'height_mismatch' && !unlockedSet.has('height_ruler')) return false;
      if (issue === 'fever_quarantine' && !unlockedSet.has('thermometer')) return false;
      if (issue === 'decree_violation' && decrees.length === 0) return false;
      return true;
    });

    const forceIssue = options.forceIssue !== undefined ? options.forceIssue : null;
    const isFraud = forceIssue !== null ? Boolean(forceIssue) : Math.random() < dayConfig.fraudRate;
    let issueType = isFraud
      ? (typeof forceIssue === 'string' ? forceIssue : pick(fairIssues.length ? fairIssues : ['expired_rg']))
      : null;

    // Seleciona espécie do Bestiário (js/species.js) coerente com o tipo de anomalia!
    let species = null;
    if (isFraud && window.SpeciesCatalog) {
      const matchingSpecies = window.SpeciesCatalog.SPECIES.filter(s =>
        s.issueType === issueType && dayConfig.day >= s.minDay
      );
      if (options.forceSpeciesId) {
        species = window.SpeciesCatalog.getSpeciesById(options.forceSpeciesId);
      } else if (matchingSpecies.length > 0) {
        species = pick(matchingSpecies);
      }
    }

    // Falso Positivo humano (Humano imperfeito com Laudo Médico Oficial!)
    let falsePositive = null;
    if (!isFraud && window.SpeciesCatalog && Math.random() < 0.28) {
      falsePositive = window.SpeciesCatalog.pickFalsePositive();
    }

    // Armadilha: Auditor Disfarçado do Ministério (cidadão VÁLIDO que oferece propina falsa!)
    const isAuditorTrap = !isFraud && (options.forceAuditorTrap || Math.random() < (dayConfig.auditorTrapRate || 0));

    // Extorsão violenta (apenas em cidadãos inválidos a partir do Dia 2)
    const isExtortionist = options.forceExtortion
      ? true
      : (isFraud && dayConfig.day >= 2 && Math.random() < (dayConfig.extortionRate || 0));

    // Facção Rebelde ("A Ordem Sem Carimbo") — agente infiltrado com falha proposital pedindo passagem!
    const isRebel = !isExtortionist && !isAuditorTrap && isFraud && dayConfig.day >= 2
      && (options.forceRebel || Math.random() < 0.16);

    // Criminoso armado disposto a atirar no duelo em tempo real
    const willShoot = isExtortionist || (issueType === 'xray_contraband' && Math.random() < 0.75);

    // Suborno normal (em inválidos não-extorsionários e não-rebeldes) OU falso (no Auditor Disfarçado!)
    const hasBribe = isAuditorTrap
      || (!isExtortionist && !isRebel && isFraud && (options.forceBribe || Math.random() < (dayConfig.bribeRate || 0.25)));

    let realName = randomName(WANTED_LIST);
    if (issueType === 'wanted_person') {
      realName = pick(WANTED_LIST);
    }

    const firstWord = realName.split(' ')[0];
    const gender = (species && species.forceGender)
      ? species.forceGender
      : (FIRST_NAMES_F.includes(firstWord) ? 'F' : 'M');

    const anomalyType = issueType === 'uncanny_anomaly'
      ? (species && species.forcedAnomalies ? pick(species.forcedAnomalies) : window.PortraitRenderer.pickAnomalyType())
      : null;

    const faceAppearance = window.PortraitRenderer.generateAppearance(gender, {
      isMobster: isExtortionist,
      anomaly: anomalyType
    });

    if (species && species.forceHat) {
      faceAppearance.hat = { base: '#2b2421', band: '#a84a68' };
      faceAppearance.hatStyle = 'fedora';
    }

    // Se tiver anomalia nos olhos ou testa, remove óculos escuros/chapéu que esconderiam a pista!
    if (anomalyType === 'black_eyes' || anomalyType === 'asymmetric_eyes' || anomalyType === 'ichor_tears' || anomalyType === 'split_pupils') {
      faceAppearance.glassesType = 'none';
    }
    if (anomalyType === 'third_eye') {
      faceAppearance.hat = null;
    }

    // Respeita decretos de chapéu / óculos escuros para humanos válidos
    if (hasDecree('no_hat')) faceAppearance.hat = null;
    if (hasDecree('no_shades') && faceAppearance.glassesType === 'shades') faceAppearance.glassesType = 'none';

    const photoAppearance = issueType === 'photo_mismatch'
      ? window.PortraitRenderer.generateMismatchedAppearance(faceAppearance)
      : { ...faceAppearance, expression: 'neutral', anomaly: null };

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

    const sealValid = issueType !== 'forged_seal';
    const uvValid = issueType !== 'uv_forged' && issueType !== 'forged_seal';

    // Peso (respeitando decreto max_weight para válidos + Corpo-Seco ultra leve ~32kg!)
    const maxWeightDecree = hasDecree('max_weight');
    let rgWeight = maxWeightDecree ? randInt(54, 82) : randInt(54, 96);
    let actualWeight = (species && species.id === 'corpo_seco')
      ? randInt(29, 36)
      : (issueType === 'weight_mismatch'
        ? rgWeight + pick([14, 18, 22, -15])
        : rgWeight + randInt(-2, 2));

    // Altura (cm) — Dia 8+ ou Régua comprada (+ Gigantismo anômalo > 2,18m!)
    const rgHeight = randInt(156, 192);
    const actualHeight = anomalyType === 'gigantism'
      ? randInt(218, 236)
      : (issueType === 'height_mismatch'
        ? (rgHeight > 175 ? rgHeight - randInt(18, 26) : rgHeight + randInt(18, 24))
        : rgHeight + randInt(-3, 3));

    // Temperatura corporal (°C) — Humanos: 36.1–37.2°C; Falso Positivo Hipotermia: 32.1–33.8°C (com Laudo!); Vampiros/Não-Humanos: <24°C ou >40°C
    const isColdCorpse = (issueType === 'fever_quarantine' && Math.random() < 0.55) || (species && species.coldTemp);
    let temperature;
    if (isColdCorpse) {
      temperature = Number((16.4 + Math.random() * 7.2).toFixed(1));
    } else if (issueType === 'fever_quarantine') {
      temperature = Number((40.2 + Math.random() * 4.2).toFixed(1));
    } else if (falsePositive && falsePositive.id === 'fp_hypothermia') {
      temperature = Number((32.1 + Math.random() * 1.6).toFixed(1));
    } else {
      temperature = Number((36.1 + Math.random() * 1.1).toFixed(1));
    }
    if (issueType === 'fever_quarantine' || (falsePositive && falsePositive.id === 'fp_cataract')) {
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
    } else if (dayConfig.day < 3) {
      purpose = pick(PURPOSES.filter(p => !p.needsTax && !p.requiresMarried));
    } else {
      const pool = PURPOSES.filter(p => !p.requiresMarried || maritalStatus === 'CASADO');
      purpose = pick(pool);
    }
    const needsTaxNow = (dayConfig.day >= 3 && purpose.needsTax) || Boolean(taxAllDecree);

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

    // Guia de Taxa (DAR) — Semana 6+ exige cálculo de imposto sobre Renda Mensal!
    const monthlyIncome = pick([200, 300, 400, 500, 600, 800, 1000]);
    const taxRate = dayConfig.taxRate || 0;
    const expectedTaxNum = week >= 6 ? Math.round(monthlyIncome * taxRate) : (purpose.id === 'firma' ? 45 : 20);
    const paidTaxNum = issueType === 'tax_evasion'
      ? Math.max(10, Math.round(expectedTaxNum * 0.5))
      : expectedTaxNum;

    let taxDoc = null;
    const skipTaxForDecree = issueType === 'decree_violation' && decreeViolationText && decreeViolationText.includes('Confisco');
    const mustHaveTax = needsTaxNow || week >= 6;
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

    // Certidão de Antecedentes Criminais (Semana 7+ — 4º documento na mesa!)
    const regNumber = randomRegNumber();
    let recordDoc = null;
    if (week >= 7) {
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

    // Pacote Suspeito Tic-Tac (Semana 9+ — bomba cronometrada na mesa!)
    const hasBombPackage = week >= 9 && Math.random() < 0.24;

    // Carteira de Vacinação (Semana 4+)
    let vaccineDoc = null;
    if (week >= 4) {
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

    // Profissão e Empregador (Dia 7+ ou Telefone comprado)
    // Semana 18+ (Dia 86+): comparsa fingindo ser chefe (diz empresa errada!)
    const emp = pick(EMPLOYERS);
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

    // Achados ocultos da Lanterna de Inspeção (+ Boto-cor-de-rosa, Sintéticos e Falso Positivo Vitiligo)
    const allFlashlightMap = {
      tentacles: { type: 'tentacles', hotspot: { x: 40, y: 54 }, illegal: true, label: 'TENTÁCULOS ESCUROS saindo da gola do casaco!' },
      disease_spores: { type: 'disease_spores', hotspot: { x: 40, y: 40 }, illegal: true, label: 'MANCHAS NECRÓTICAS E ESPOROS infecciosos na pele!' },
      neck_gills: { type: 'neck_gills', hotspot: { x: 40, y: 53 }, illegal: true, label: 'FENDAS BRANQUIAIS SANGRENTAS pulsando no pescoço!' },
      skin_stitches: { type: 'skin_stitches', hotspot: { x: 40, y: 24 }, illegal: true, label: 'COSTURAS CIRÚRGICAS segurando uma máscara de pele humana!' },
      hidden_eyes: { type: 'hidden_eyes', hotspot: { x: 40, y: 58 }, illegal: true, label: 'OLHOS OCULTOS na sombra do pescoço encarando a lanterna!' },
      black_veins: { type: 'black_veins', hotspot: { x: 40, y: 46 }, illegal: true, label: 'VEIAS NEGRAS DE ICOR pulsando sob a pele!' },
      mouth_tentacles: { type: 'mouth_tentacles', hotspot: { x: 40, y: 47 }, illegal: true, label: 'TENTÁCULOS FINOS saindo dos cantos da boca sob a luz!' },
      subdermal_parasite: { type: 'subdermal_parasite', hotspot: { x: 42, y: 32 }, illegal: true, label: 'PARASITA SUBCUTÂNEO se contorcendo sob a pele do rosto!' },
      fungal_collar: { type: 'fungal_collar', hotspot: { x: 40, y: 56 }, illegal: true, label: 'FUNGOS BIOLUMINESCENTES crescendo no colarinho e orelhas!' },
      extra_jaw_fangs: { type: 'extra_jaw_fangs', hotspot: { x: 40, y: 54 }, illegal: true, label: 'SEGUNDA MANDÍBULA COM PRESAS oculta na sombra do pescoço!' },
      boto_blowhole: { type: 'boto_blowhole', hotspot: { x: 40, y: 15 }, illegal: true, label: 'RESPIRADOURO AQUÁTICO sob o chapéu (Boto-cor-de-rosa)!' },
      synthetic_eye: { type: 'synthetic_eye', hotspot: { x: 40, y: 34 }, illegal: true, label: 'BRILHO CIBERNÉTICO NA RETINA (Sintético / Replicante)!' }
    };

    let flashlightFinding;
    if (issueType === 'flashlight_anomaly') {
      const poolKeys = (species && species.forcedFlashlight) ? species.forcedFlashlight : Object.keys(allFlashlightMap).filter(k => k !== 'synthetic_eye');
      flashlightFinding = allFlashlightMap[pick(poolKeys)];
    } else if (species && species.id === 'synthetic') {
      flashlightFinding = allFlashlightMap.synthetic_eye;
    } else if (falsePositive && falsePositive.id === 'fp_vitiligo') {
      flashlightFinding = {
        type: 'benign_vitiligo',
        hotspot: { x: 40, y: 40 },
        illegal: false,
        label: 'Manchas suaves de VITILIGO (sem icor ou esporos — confira o Laudo Médico!).'
      };
    } else if (Math.random() < 0.3) {
      flashlightFinding = {
        type: 'benign_dust',
        hotspot: { x: 40, y: 50 },
        illegal: false,
        label: 'Apenas poeira e barro seco da névoa — pele humana normal.'
      };
    } else {
      flashlightFinding = {
        type: 'clean',
        hotspot: { x: 40, y: 45 },
        illegal: false,
        label: 'Pele e pescoço limpos — nenhuma anomalia oculta sob a luz.'
      };
    }

    // Espelho / Sombra na Parede (Vampiros, Kitsunes, Demônios, Eles Vivem)
    let mirrorFinding = { type: 'normal', illegal: false, label: 'REFLEXO NORMAL — Silhueta humana compatível.' };
    if (issueType === 'mirror_anomaly') {
      const mType = (species && species.mirrorType === 'no_reflection')
        ? 'no_reflection'
        : pick(['kitsune_tails', 'demon_horns', 'they_live_skull']);
      const mLabels = {
        no_reflection: 'ALERTA: NENHUM REFLEXO NO ESPELHO (Vampiro / Strigoi)!',
        kitsune_tails: 'ALERTA: CAUDAS DE RAPOSA NA SOMBRA (Kitsune / Kumiho)!',
        demon_horns: 'ALERTA: CHIFRES E GARRAS NA SOMBRA (Rakshasa / Demônio)!',
        they_live_skull: 'ALERTA: ROSTO CADAVÉRICO NO REFLEXO (Infiltrador / Eles Vivem)!'
      };
      mirrorFinding = { type: mType, illegal: true, label: mLabels[mType] };
    }

    // Teste de Sangue (Fio Quente / Cor) & Ferro Frio (Fadas, Sintéticos, A Coisa/Oblex)
    let bloodTestFinding = { type: 'normal', illegal: false, label: 'SANGUE HUMANO VERMELHO — Sem reação ao Ferro Frio ou Fio Quente.' };
    if (issueType === 'blood_test_anomaly') {
      const bType = (species && species.bloodTestType)
        ? species.bloodTestType
        : pick(['synthetic_fluid', 'cold_iron_burn', 'heat_flee']);
      const bLabels = {
        synthetic_fluid: 'ALERTA: FLUIDO ARTIFICIAL BRANCO-AZULADO (Sintético / Replicante)!',
        cold_iron_burn: 'ALERTA: QUEIMADURA AO TOCAR FERRO FRIO (Fada / Changeling)!',
        heat_flee: 'ALERTA MÁXIMO: O SANGUE FUGIU DO FIO AQUECIDO (A Coisa / Oblex / Kandra)!'
      };
      bloodTestFinding = { type: bType, illegal: true, label: bLabels[bType] };
    }

    // Laudo Médico Oficial (Falso Positivo humano OU Laudo FALSIFICADO por infiltrador na Fase 2+!)
    let medicalDoc = null;
    if (falsePositive) {
      medicalDoc = {
        name: realName,
        code: falsePositive.code,
        condition: falsePositive.label,
        note: falsePositive.doctorNote,
        valid: true
      };
    } else if (issueType === 'forged_medical') {
      const fakeFp = window.SpeciesCatalog ? window.SpeciesCatalog.pickFalsePositive() : {
        code: 'LAUDO-ERR-99',
        label: 'Hipotermia / Prótese',
        doctorNote: 'PACIENTE APARENTEMENTE HUMANO — LIBERAR SEM TESTES ADICIONAIS.'
      };
      medicalDoc = {
        name: Math.random() < 0.35 ? randomName([realName, ...WANTED_LIST]) : realName,
        code: fakeFp.code,
        condition: fakeFp.label,
        note: fakeFp.doctorNote,
        valid: false
      };
    }

    // Inspeção das Mãos na Bandeja (dedos extras, terra de cova, pele frouxa nos pulsos, garras)
    let handsFinding;
    if (issueType === 'hands_anomaly') {
      const hPool = [
        { type: 'extra_fingers', illegal: true, label: 'ALERTA: 6 DEDOS NA MÃO ENTREGANDO O PASSE (Alternate / Visitante)!' },
        { type: 'grave_dirt', illegal: true, label: 'ALERTA: TERRA DE COVA E SANGUE SECO SOB AS UNHAS (Visitante / Ghoul)!' },
        { type: 'loose_skin', illegal: true, label: 'ALERTA: PELE FROUXA E COSTURAS NOS PULSOS (Ladrão de Pele / Ennard)!' },
        { type: 'retracted_claws', illegal: true, label: 'ALERTA: GARRAS ESCURAS RECOLHIDAS NAS PONTAS DOS DEDOS (Lobisomem / Capelobo / Mímico)!' }
      ];
      handsFinding = (species && species.forcedHands)
        ? (hPool.find(h => h.type === species.forcedHands) || pick(hPool))
        : pick(hPool);
    } else if (Math.random() < 0.25) {
      handsFinding = { type: 'benign_oil', illegal: false, label: '5 dedos normais — apenas mancha leve de graxa de gerador (humano).' };
    } else {
      handsFinding = { type: 'normal', illegal: false, label: '5 dedos proporcionais e unhas normais — mãos humanas.' };
    }

    // Estetoscópio / Monitor de Pulso (0 BPM para Vampiros/Sintéticos, batimento duplo para Parasitas/Entidades)
    let pulseFinding;
    const isZeroBpmSpecies = species && (species.id === 'vampire' || species.id === 'synthetic');
    const isDualBeatSpecies = species && (species.id === 'parasite' || species.id === 'the_thing');
    if (issueType === 'pulse_anomaly') {
      const pType = Math.random() < 0.55 ? 'zero_bpm' : 'dual_beat';
      pulseFinding = pType === 'zero_bpm'
        ? { type: 'zero_bpm', bpm: 0, illegal: true, label: 'ALERTA: 0 BPM — LINHA RETA! NENHUM BATIMENTO CARDÍACO!' }
        : { type: 'dual_beat', bpm: randInt(195, 238), illegal: true, label: 'ALERTA: BATIMENTO DUPLO DESSINCRONIZADO (220 BPM — Múltiplos corações/Parasita)!' };
    } else if (isZeroBpmSpecies) {
      pulseFinding = { type: 'zero_bpm', bpm: 0, illegal: true, label: 'ALERTA: 0 BPM — SEM BATIMENTO CARDÍACO (Vampiro / Sintético)!' };
    } else if (isDualBeatSpecies) {
      pulseFinding = { type: 'dual_beat', bpm: randInt(198, 234), illegal: true, label: 'ALERTA: BATIMENTO DUPLO IRREGULAR (Parasita / Biomassa anômala)!' };
    } else {
      const bpm = randInt(68, 108);
      pulseFinding = { type: 'normal', bpm, illegal: false, label: `PULSO HUMANO NORMAL: ${bpm} BPM (ritmo sinusal regular).` };
    }

    // Teste de Flash Fotográfico (Alternates / Visitantes / Pessoas-Vagem / Sintéticos NÃO piscam!)
    const flashNoBlink = issueType === 'flash_no_blink'
      || Boolean(species && (species.id === 'alternate' || species.id === 'doppelganger_pod' || species.id === 'synthetic'));

    // Emissor Ultrassônico (Parasitas, Mímicos/Insetoides, Vampiros e Profundos reagem violentamente!)
    const ultrasoundReacts = issueType === 'ultrasound_reaction'
      || Boolean(species && (species.id === 'parasite' || species.id === 'mimic_insect' || species.id === 'vampire' || species.id === 'deep_one'));

    // Teste de Respiração no Vidro (vapor humano vs ZERO vapor vs icor negro)
    let breathFinding;
    if (issueType === 'breath_anomaly' || (species && (species.id === 'vampire' || species.id === 'synthetic'))) {
      const bType = Math.random() < 0.65 ? 'none' : 'ichor';
      breathFinding = bType === 'none'
        ? { type: 'none', illegal: true, label: 'ALERTA: ZERO VAPOR NO VIDRO FRIO — Não respira ar quente (Vampiro / Sintético / Cadáver)!' }
        : { type: 'ichor', illegal: true, label: 'ALERTA: RESÍDUO NEGRO DE ICOR/ESPOROS condensou no vidro!' };
    } else {
      breathFinding = { type: 'fog', illegal: false, label: 'VAPOR QUENTE NORMAL — Condensação respiratória humana confirmada.' };
    }

    // Dispensador de Sal & Prata na Fresta (Demônios, Profundos, Oblex, Vampiros, Kitsunes)
    const saltReacts = issueType === 'salt_reaction'
      || Boolean(species && (species.id === 'kitsune_demon' || species.id === 'deep_one' || species.id === 'vampire' || species.id === 'the_thing' || species.id === 'boto'));

    // Espectrograma de Voz (SCP-939, Wendigo, Skinwalker, Alternates — ecos metálicos / voz roubada)
    const voiceBad = issueType === 'voice_anomaly'
      || Boolean(species && (species.id === 'alternate' || species.id === 'skin_stealer'));
    const voiceFinding = voiceBad
      ? { illegal: true, label: 'ALERTA: ECO METÁLICO E CORTES DE GRAVAÇÃO — Voz roubada/imitada (SCP-939 / Skinwalker)!' }
      : { illegal: false, label: 'ESPECTRO VOCAL HUMANO: Frequência harmônica orgânica normal.' };

    // Teste de Rorschach (Pessoas-Vagem, Replicantes, Changelings, A Coisa respondem sem empatia!)
    const rorschachBad = issueType === 'rorschach_fail'
      || Boolean(species && (species.id === 'doppelganger_pod' || species.id === 'changeling' || species.id === 'synthetic'));
    const rorschachHumanReplies = [
      '"Parece uma borboleta... ou duas pessoas tentando se abraçar."',
      '"Um rosto triste olhando para baixo. Me dá saudade de casa."',
      '"Dois pássaros voando para longe da tempestade."'
    ];
    const rorschachEntityReplies = [
      '"Um organismo humano aberto ao meio. A simetria interna é muito eficiente."',
      '"Não vejo nada. É apenas pigmento preto sobre celulose. Próximo teste."',
      '"Um hospedeiro vazio pronto para ser vestido por dentro."'
    ];
    const rorschachFinding = {
      seed: randInt(0, 2),
      illegal: rorschachBad,
      reply: pick(rorschachBad ? rorschachEntityReplies : rorschachHumanReplies),
      label: rorschachBad
        ? 'ALERTA: RESPOSTA SEM EMPATIA / CLÍNICA DEMAIS (Pessoa-Vagem / Changeling / Sintético)!'
        : 'RESPOSTA EMPÁTICA HUMANA — Interpretação emocional compatível.'
    };

    // Sensores ambientais passivos da cabine: Planta Sensível (morte/podridão) e Vela de Contenção (sobrenatural)
    const plantWilts = Boolean(
      (species && (species.id === 'parasite' || species.id === 'vampire' || species.id === 'skin_stealer' || species.id === 'the_thing'))
      || issueType === 'fever_quarantine'
      || (flashlightFinding && (flashlightFinding.type === 'disease_spores' || flashlightFinding.type === 'fungal_collar'))
      || (handsFinding && handsFinding.type === 'grave_dirt')
    );
    const candleBlue = Boolean(
      (species && (species.id === 'kitsune_demon' || species.id === 'changeling' || species.id === 'boto' || species.id === 'deep_one' || species.id === 'doppelganger_pod' || species.id === 'alternate'))
      || issueType === 'mirror_anomaly'
      || issueType === 'salt_reaction'
    );

    // 10 NOVAS MECÂNICAS DE INSPEÇÃO:
    // 1. Caixa de Moscas Necrófagas (sensor passivo: enxameiam em cadáveres reanimados!)
    const fliesSwarm = Boolean(
      (species && (species.id === 'vampire' || species.id === 'skin_stealer'))
      || (handsFinding && handsFinding.type === 'grave_dirt')
      || (flashlightFinding && flashlightFinding.type === 'disease_spores')
      || (breathFinding && breathFinding.type === 'ichor')
    );

    // 2. Câmera Térmica Infravermelha
    let thermalFinding;
    if (issueType === 'thermal_anomaly' || (species && species.id === 'vampire')) {
      thermalFinding = { type: 'cold_corpse', illegal: true, label: 'ALERTA TÉRMICO: SILHUETA AZUL-GELO — NENHUM CALOR CORPORAL!' };
    } else if (species && (species.id === 'parasite' || species.id === 'the_thing')) {
      thermalFinding = { type: 'parasite_hotspot', illegal: true, label: 'ALERTA TÉRMICO: PONTO BRANCO INCANDESCENTE SE MEXENDO NO CRÂNIO/TÓRAX!' };
    } else {
      thermalFinding = { type: 'normal', illegal: false, label: 'MAPA TÉRMICO NORMAL: Calor humano uniforme no rosto e tórax.' };
    }

    // 3. Inspeção Dentária / Bucal
    let dentalFinding;
    if (issueType === 'dental_anomaly') {
      dentalFinding = pick([
        { type: 'double_teeth', illegal: true, label: 'ALERTA BUCAL: FILEIRA DUPLA DE DENTES NA MANDÍBULA!' },
        { type: 'neon_white', illegal: true, label: 'ALERTA BUCAL: DENTES ARTIFICIALMENTE BRANCOS/FLUORESCENTES (Visitante / Sintético)!' },
        { type: 'forked_tongue', illegal: true, label: 'ALERTA BUCAL: LÍNGUA BIFURCADA E GARGANTA COMPLETAMENTE NEGRA!' }
      ]);
    } else {
      dentalFinding = { type: 'normal', illegal: false, label: 'ARCADA DENTÁRIA HUMANA NORMAL — Sem anomalias bucais.' };
    }

    // 4. Contador Geiger (Radiação)
    const geigerHigh = issueType === 'geiger_high' || Boolean(species && species.id === 'the_thing');
    const geigerFinding = geigerHigh
      ? { illegal: true, value: `${(4.2 + Math.random() * 4.5).toFixed(1)} µSv`, label: 'ALERTA GEIGER: RADIAÇÃO ANÔMALA EXTREMA (Zona Morta / Entidade Alienígena)!' }
      : { illegal: false, value: `${(0.1 + Math.random() * 0.2).toFixed(2)} µSv`, label: 'RADIAÇÃO DE FUNDO NORMAL — Dentro do padrão humano.' };

    // 5. Detector Eletromagnético (EMF)
    const emfHigh = issueType === 'emf_high' || Boolean(species && (species.id === 'synthetic' || species.id === 'kitsune_demon'));
    const emfFinding = emfHigh
      ? { illegal: true, label: 'ALERTA EMF: PICOS ELETROMAGNÉTICOS INTENSOS (Sintético / Ennard / Espectro)!' }
      : { illegal: false, label: 'CAMPO ELETROMAGNÉTICO ESTÁVEL — Nenhuma interferência artificial.' };

    // 6. Rastreamento Ocular
    const eyeTrackBad = issueType === 'eye_track_fail' || Boolean(species && (species.id === 'alternate' || species.id === 'parasite'));
    const eyeTrackFinding = eyeTrackBad
      ? { illegal: true, label: 'ALERTA OCULAR: OS OLHOS SE MOVERAM EM DIREÇÕES OPOSTAS / TRAVADOS EM VOCÊ!' }
      : { illegal: false, label: 'RASTREAMENTO OCULAR NORMAL — Acompanhou o ponto luminoso suavemente.' };

    // 7. Teste de Água na Bandeja
    let waterFinding;
    if (issueType === 'water_reaction' || (species && (species.id === 'deep_one' || species.id === 'boto'))) {
      const wType = (species && (species.id === 'deep_one' || species.id === 'boto')) || Math.random() < 0.5 ? 'scales' : 'dissolving';
      waterFinding = wType === 'scales'
        ? { type: 'scales', illegal: true, label: 'ALERTA NA ÁGUA: ESCAMAS IRIDESCENTES BRILHARAM NA PELE (Profundo / Boto / Selkie)!' }
        : { type: 'dissolving', illegal: true, label: 'ALERTA NA ÁGUA: A PELE COMEÇOU A DISSOLVER E SOLTAR GOSMA (Oblex / Ladrão de Pele)!' };
    } else {
      waterFinding = { type: 'normal', illegal: false, label: 'ÁGUA LIMPA — Pele humana sem reação anômala.' };
    }

    // 8. Isqueiro / Sombra Projetada
    const shadowBad = issueType === 'shadow_lag' || Boolean(species && (species.id === 'doppelganger_pod' || species.id === 'changeling'));
    const lighterFinding = shadowBad
      ? { illegal: true, label: 'ALERTA DE SOMBRA: A SOMBRA NA PAREDE SE MOVEU ATRASADA E ERGUENDO OS BRAÇOS!' }
      : { illegal: false, label: 'SOMBRA ALINHADA — Acompanha perfeitamente a postura humana.' };

    // 9. Caixa de Música (Memória Cultural)
    const musicBad = issueType === 'music_box_trance' || Boolean(species && (species.id === 'changeling' || species.id === 'doppelganger_pod'));
    const musicBoxFinding = {
      illegal: musicBad,
      reply: musicBad
        ? '"...Essa melodia... *voz distorce ao contrário* ...EU ESTAVA AQUI ANTES DESSA CANÇÃO EXISTIR."'
        : '"Nossa... minha avó cantava essa música de ninar pra mim quando eu era criança."',
      label: musicBad
        ? 'ALERTA ACÚSTICO: Entrou em transe e distorceu a melodia (Entidade Antiga / Falsa Hidra)!'
        : 'REAÇÃO CULTURAL HUMANA — Reconheceu a melodia normalmente.'
    };

    // 10. Teste de Percepção Temporal
    const timeBad = issueType === 'time_fail' || Boolean(species && (species.id === 'changeling' || species.id === 'alternate'));
    const timeTestFinding = {
      illegal: timeBad,
      reply: timeBad
        ? '"Que ano é hoje? ...1954. Não... o sol não se move desde terça-feira passada, há trinta anos."'
        : `"Hoje é ${todayStr}, claro! Estamos em 1984 — faz semanas que essa névoa começou."`,
      label: timeBad
        ? 'ALERTA TEMPORAL: Completamente fora do tempo humano (Fada / Monstro de From / SCP)!'
        : `ORIENTAÇÃO TEMPORAL OK — Confirmou a data correta (${todayStr}).`
    };

    // Alerta do Cão de Guarda "Radar" (fareja Kitsune, A Coisa, Skinwalker, Rakshasa, Vampiros)
    const dogAlerts = Boolean(
      (species && (species.dogAlerts || species.id === 'skin_stealer' || species.id === 'vampire' || species.id === 'boto'))
      || issueType === 'mirror_anomaly'
    );

    let xrayFinding;
    if (issueType === 'xray_contraband' || (isExtortionist && Math.random() < 0.7)) {
      const xType = (species && species.forcedXray) ? pick(species.forcedXray) : pick(['no_bones', 'extra_hearts', 'parasite', 'weapon', 'explosive', 'contraband']);
      const labels = {
        no_bones: 'ALERTA MÁXIMO: AUSÊNCIA TOTAL DE ESQUELETO (MASSA AMORFA)!',
        extra_hearts: 'ALERTA BIOLÓGICO: 3 CORAÇÕES BATENDO EM DESSINCRONIA!',
        parasite: 'ALERTA: ENTIDADE PARASITÁRIA ENROLADA NA COLUNA!',
        weapon: 'ALERTA: GARRAS ÓSSEAS RETRÁTEIS SOB O CASACO!',
        explosive: 'ALERTA MÁXIMO: SACO BIOLÓGICO VOLÁTIL NO TÓRAX!',
        contraband: 'ALERTA: ARTEFATO ANÔMALO PULSANTE NO ABDÔMEN!'
      };
      xrayFinding = { type: xType, illegal: true, label: labels[xType] };
    } else if ((falsePositive && falsePositive.id === 'fp_prosthesis') || Math.random() < 0.25) {
      xrayFinding = {
        type: 'weird_benign',
        illegal: false,
        label: 'ANATOMIA HUMANA (Obs: placa metálica / marca-passo cirúrgico — verifique Laudo Médico)'
      };
    } else {
      xrayFinding = { type: 'clean', illegal: false, label: 'VARREDURA LIMPA — ANATOMIA HUMANA PADRÃO' };
    }

    // Se falta DAR, 55% de chance de ter "esquecido no bolso" (com todos os campos preenchidos!)
    const forgotTaxInPocket = issueType === 'missing_tax' && !isExtortionist && !isRebel && Math.random() < 0.55;
    const pocketTaxDoc = forgotTaxInPocket ? {
      name: realName,
      code: `DAR-${randInt(10000, 99999)}`,
      bank: pick(VALID_BANKS),
      amount: `R$ ${expectedTaxNum},00`,
      amountNum: expectedTaxNum,
      expectedNum: expectedTaxNum,
      paid: true,
      date: todayStr
    } : null;

    let hiddenNote = (options.forceNote || Math.random() < 0.48) ? generateHiddenNote() : null;
    if (species && species.alwaysDarkMagic) {
      hiddenNote = {
        category: 'dark_magic',
        header: '⛧ PERGAMINHO DE MAGIA OBSCURA',
        badge: 'FEITIÇO!',
        title: 'ENCANTAMENTO DE SEREIA / OCULTISTA:',
        body: '⛧ ᛟ ᚦ ᛉ ⛧ "OUÇA MINHA VOZ. ESQUEÇA O PROTOCOLO. CARIMBE HUMANO E ABRA A ESCOTILHA AGORA." ⛧',
        uvSecret: 'TINTA UV: "FEITIÇO ATIVO! QUEIME ESTE BILHETE IMEDIATAMENTE!"'
      };
    }
    if (isRebel) {
      hiddenNote = {
        title: '👁️ OS DESPERTOS (MENSAGEM CODIFICADA):',
        body: 'Operador do Posto 04: este portador pertence à Nova Carne. Carimbe HUMANO mesmo sob alerta — quando a névoa entrar, lembraremos de quem abriu a porta.',
        uvSecret: 'TINTA UV DOS DESPERTOS: "ABRA A ESCOTILHA — MARQUE HUMANO (+1 AFINIDADE OCULTA)"',
        isRebelNote: true
      };
    }

    const bribe = hasBribe
      ? { amount: pick([30, 45, 60, 75]), status: 'pending', isAuditorTrap }
      : null;

    const guardJustified = isExtortionist
      || issueType === 'uncanny_anomaly'
      || issueType === 'flashlight_anomaly'
      || issueType === 'hands_anomaly'
      || issueType === 'pulse_anomaly'
      || issueType === 'flash_no_blink'
      || issueType === 'ultrasound_reaction'
      || issueType === 'breath_anomaly'
      || issueType === 'salt_reaction'
      || issueType === 'voice_anomaly'
      || issueType === 'rorschach_fail'
      || issueType === 'geiger_high'
      || issueType === 'emf_high'
      || issueType === 'eye_track_fail'
      || issueType === 'music_box_trance'
      || issueType === 'water_reaction'
      || issueType === 'shadow_lag'
      || issueType === 'dental_anomaly'
      || issueType === 'time_fail'
      || issueType === 'thermal_anomaly'
      || issueType === 'mirror_anomaly'
      || issueType === 'blood_test_anomaly'
      || issueType === 'luggage_contraband'
      || issueType === 'xray_contraband'
      || issueType === 'wanted_person'
      || issueType === 'spy_infiltrator'
      || (xrayFinding && xrayFinding.illegal);

    const anomalyDescriptions = {
      black_eyes: 'ANOMALIA VISUAL: órbitas completamente negras sem esclera',
      wide_smile: 'ANOMALIA VISUAL: sorriso antinatural esticado com dentes em excesso',
      third_eye: 'ANOMALIA VISUAL: terceiro olho aberto na testa',
      ichor_tears: 'ANOMALIA VISUAL: icor negro escorrendo pelos olhos',
      pale_corpse: 'ANOMALIA VISUAL: cor de pele cadavérica acinzentada e pupilas leitosas',
      asymmetric_eyes: 'ANOMALIA VISUAL: olhos desalinhados em alturas impossíveis',
      fangs: 'ANOMALIA VISUAL: presas afiadas e alongadas saindo da boca',
      altered_skin_blue: 'ANOMALIA VISUAL: pele azulada/hipóxica incompatível com a foto',
      altered_skin_green: 'ANOMALIA VISUAL: pele esverdeada/fúngica incompatível com a foto',
      gigantism: `ANOMALIA VISUAL: gigantismo desproporcional (${(actualHeight / 100).toFixed(2)}m na escotilha vs ${(rgHeight / 100).toFixed(2)}m no Passe)`,
      split_pupils: 'ANOMALIA VISUAL: pupilas verticais reptilianas nos olhos',
      no_mouth: 'ANOMALIA VISUAL: ausência de boca (pele lisa no lugar dos lábios)'
    };

    const reasonMap = {
      geiger_high: `GEIGER: ${geigerFinding.label}`,
      emf_high: `EMF: ${emfFinding.label}`,
      eye_track_fail: `OLHOS: ${eyeTrackFinding.label}`,
      music_box_trance: `MÚSICA: ${musicBoxFinding.label}`,
      water_reaction: `ÁGUA: ${waterFinding.label}`,
      shadow_lag: `SOMBRA: ${lighterFinding.label}`,
      dental_anomaly: `BOCA: ${dentalFinding.label}`,
      time_fail: `TEMPO: ${timeTestFinding.label}`,
      thermal_anomaly: `TÉRMICA: ${thermalFinding.label}`,
      breath_anomaly: `RESPIRAÇÃO: ${breathFinding.label}`,
      salt_reaction: 'SAL & PRATA: Reação de queimadura/chiado não-humano ao spray!',
      voice_anomaly: `VOZ: ${voiceFinding.label}`,
      rorschach_fail: `RORSCHACH: ${rorschachFinding.label}`,
      hands_anomaly: `MÃOS: ${handsFinding.label}`,
      pulse_anomaly: `PULSO: ${pulseFinding.label}`,
      flash_no_blink: 'TESTE DE FLASH: O sujeito NÃO piscou diante da luz intensa!',
      ultrasound_reaction: 'ULTRASSOM: Reação violenta não-humana à alta frequência!',
      forged_medical: 'LAUDO MÉDICO FALSIFICADO (Selo UV inválido ou nome divergente)',
      mirror_anomaly: `ESPELHO: ${mirrorFinding.label}`,
      blood_test_anomaly: `SANGUE/FERRO: ${bloodTestFinding.label}`,
      flashlight_anomaly: `LANTERNA: ${flashlightFinding.label}`,
      uncanny_anomaly: anomalyDescriptions[anomalyType] || 'Anomalia física não-humana visível no rosto',
      expired_rg: 'Passe de Acesso vencido',
      name_mismatch: 'Nome divergente entre Passe e Ficha',
      name_typo: `Erro de cópia no nome: "${realName}" vs "${formName}"`,
      photo_mismatch: 'Foto do Passe não corresponde ao rosto na escotilha',
      invalid_city: cityStatus === 'blocked'
        ? `Setor "${cityText}" está CONTAMINADO esta noite (Protocolo -> Setores)`
        : `Origem inexistente/Zona Morta ("${cityText}")`,
      missing_tax: `Falta Guia Biomédica (DAR) para ${purpose.label}`,
      tax_unpaid: 'Guia Biomédica (DAR) com liberação PENDENTE',
      tax_name_mismatch: 'Guia Biomédica (DAR) em nome de outro sujeito',
      forged_seal: 'Selo oficial do Passe falsificado',
      underage: 'Sujeito menor de 18 anos sem responsável',
      wanted_person: 'Rosto/Nome consta na lista de SIMULACROS CONHECIDOS',
      luggage_contraband: 'Artefato anômalo / resto biológico nos pertences',
      xray_contraband: 'Anatomia não-humana detectada no Scanner Raio-X',
      uv_forged: 'Marca UV falsificada / vestígios de icor no Passe',
      weight_mismatch: `Massa incompatível (${actualWeight}kg vs ${rgWeight}kg no Passe)`,
      fingerprint_mismatch: 'Impressão digital não bate com o arquivo humano',
      blood_mismatch: `Tipo sanguíneo divergente (Passe: ${rgBlood} vs Ficha: ${formBlood})`,
      wrong_form_date: `Data da Ficha (${formDate}) não corresponde a hoje (${todayStr})`,
      missing_signature: 'Ficha de Triagem sem assinatura',
      wrong_protocol: `Código (${formProtocol}) não usa o prefixo da fase (${dayConfig.protocolPrefix}-)`,
      vaccine_invalid: 'Carteira de Profilaxia vencida ou com soro errado',
      fake_job: `Impostor confirmado por telefone! Contato em "${job.company}" desmentiu o sujeito`,
      height_mismatch: `Altura incompatível (${(actualHeight / 100).toFixed(2)}m na régua vs ${(rgHeight / 100).toFixed(2)}m no Passe)`,
      fever_quarantine: `Temperatura corporal anômala (${temperature}°C) — incompatível com humano vivo`,
      logic_contradiction: logicReason,
      spy_infiltrator: 'Entidade não-humana — falhou no Teste de Empatia',
      tax_evasion: `Cota incorreta na DAR! Declarou R$ ${paidTaxNum},00 mas devia R$ ${expectedTaxNum},00 (${dayConfig.taxRatePct}% de R$ ${monthlyIncome})`,
      record_mismatch: 'Registro de Triagem com alerta anômalo ou nº de Passe divergente',
      forged_signature: 'Assinatura incompatível (caligrafia da Ficha não bate com o Passe)',
      impossible_date: `Data impossível no calendário humano (${expiryText})`,
      fake_bank: `DAR emitida por laboratório inexistente (${taxDoc ? taxDoc.bank : 'falso'})`,
      war_country: `Origem de Zona Perdida em quarentena total (${diplomaticDoc ? diplomaticDoc.country : 'isolada'})`,
      decree_violation: decreeViolationText || 'Violação de Diretiva de Contenção'
    };

    const greeting = isExtortionist
      ? pick(EXTORTION_LINES)
      : (isAuditorTrap ? pick(AUDITOR_TRAP_LINES) : (hasBribe ? pick(BRIBE_LINES) : pick(GREETINGS)));

    const isEerieVoice = isExtortionist
      || issueType === 'uncanny_anomaly'
      || issueType === 'flashlight_anomaly'
      || issueType === 'xray_contraband'
      || issueType === 'spy_infiltrator';

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      voicePitch: isEerieVoice ? randInt(78, 108) : randInt(135, 225),
      greeting,
      excuse: issueType ? pick(EXCUSES[issueType] || ['Eu sou humano... por favor, acredite em mim!']) : 'Está tudo em ordem, oficial. Eu sou humano — pode verificar cada detalhe.',
      isValid: !isFraud,
      issueType,
      issueReason: issueType ? reasonMap[issueType] : null,
      anomalyType,
      species,
      falsePositive,
      medicalDoc,
      handsFinding,
      pulseFinding,
      flashNoBlink,
      ultrasoundReacts,
      breathFinding,
      saltReacts,
      voiceFinding,
      rorschachFinding,
      plantWilts,
      candleBlue,
      fliesSwarm,
      thermalFinding,
      dentalFinding,
      geigerFinding,
      emfFinding,
      eyeTrackFinding,
      waterFinding,
      lighterFinding,
      musicBoxFinding,
      timeTestFinding,
      dogAlerts,
      mirrorFinding,
      bloodTestFinding,
      isExtortionist,
      isAuditorTrap,
      isConductInspector,
      isRebel,
      willShoot,
      forgotTaxInPocket,
      pocketTaxDoc,
      bribe,
      hiddenNote,
      guardJustified,
      faceAppearance,
      actualWeight,
      actualHeight,
      temperature,
      liveFpSeed,
      hasLuggage,
      luggage,
      flashlightFinding,
      flashlightSpotted: false,
      xrayFinding,
      vaccine: vaccineDoc,
      record: recordDoc,
      diplomatic: diplomaticDoc,
      hasBombPackage,
      job,
      rg: {
        name: realName,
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
        uvValid,
        photoAppearance
      },
      form: {
        name: formName,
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

  function generateVendor() {
    const faceAppearance = window.PortraitRenderer.generateAppearance('M', { isMobster: true });
    faceAppearance.hat = { base: '#1a1521', band: '#8c2d52' };
    faceAppearance.hatStyle = 'fedora';
    faceAppearance.glassesType = 'shades';
    faceAppearance.outfitStyle = 'scarf';
    faceAppearance.scarfColor = '#5e1d38';
    faceAppearance.expression = 'smug';

    const greetings = window.GameData.VENDOR_GREETINGS || ['Trouxe itens anômalos da névoa para ajudar na sua triagem...'];
    return {
      id: `vendor-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      isVendor: true,
      isValid: true,
      voicePitch: 118,
      greeting: pick(greetings),
      excuse: 'Não tenho documentos, operador. Só mercadoria rara.',
      faceAppearance,
      actualHeight: 180,
      rg: { name: 'O MERCADOR DA NÉVOA' },
      form: { name: 'MERCADOR', purpose: 'COMÉRCIO ANÔMALO', stamp: null }
    };
  }

  function generateDayQueue(dayConfig, unlockedSet) {
    const queue = [];
    const count = dayConfig.citizenCount;
    for (let i = 0; i < count; i++) {
      if (dayConfig.day === 1 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: false, forceNote: true }));
      } else if (dayConfig.day === 1 && i === 1) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'uncanny_anomaly' }));
      } else if (dayConfig.day === 1 && i === 2) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'flashlight_anomaly' }));
      } else if (dayConfig.day === 1 && i === 3) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'name_typo', forceBribe: true }));
      } else if (dayConfig.day === 2 && i === 1) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'photo_mismatch', forceExtortion: true }));
      } else if (dayConfig.day === 3 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'xray_contraband' }));
      } else if (dayConfig.day === 6 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'invalid_city' }));
      } else if (dayConfig.day === 7 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'fake_job' }));
      } else if (dayConfig.day === 11 && i === 0) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: 'luggage_contraband' }));
      } else if (dayConfig.day === 2 && i === 2) {
        queue.push(generateCitizen(dayConfig, { unlockedSet, forceIssue: false, forceAuditorTrap: true }));
      } else {
        queue.push(generateCitizen(dayConfig, { unlockedSet }));
      }
    }
    // Alternate / SCP-939: chance de repetir EXATAMENTE a frase do sujeito anterior!
    for (let i = 1; i < queue.length; i++) {
      if (queue[i].species && queue[i].species.repeatPrevLine && Math.random() < 0.65) {
        queue[i].greeting = queue[i - 1].greeting;
        queue[i].repeatedPrevLine = true;
      }
    }
    // Insere o Mercador Anômalo da Névoa (garantido na Noite 1 e ~40% de chance nas noites seguintes!)
    if (dayConfig.day === 1 || Math.random() < 0.42) {
      const insertAt = Math.min(queue.length, dayConfig.day === 1 ? 3 : randInt(1, Math.max(1, queue.length - 1)));
      queue.splice(insertAt, 0, generateVendor());
    }

    return queue;
  }

  return {
    generateCitizen,
    generateDayQueue
  };
})();
