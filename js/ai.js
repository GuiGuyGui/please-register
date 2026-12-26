// Agente de IA Universal para PLEASE, REGISTER!
// Suporta: Google Gemini API, OpenAI / OpenRouter / Custom, Ollama Local e LM Studio Local
// Arquitetura Híbrida: regras determinísticas no JS + criatividade infinita via IA com fallback offline
window.AIEngine = (() => {
  const CFG_KEY = 'please_register_ai_config_v1';

  const PRESETS = {
    hiwaifu: {
      provider: 'hiwaifu_proxy',
      endpoint: '/api/ai',
      model: 'hiwaifu-auto',
      needsKey: false
    },
    gemini: {
      provider: 'gemini',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
      model: 'gemini-2.0-flash',
      needsKey: true
    },
    openai: {
      provider: 'openai_compat',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini',
      needsKey: true
    },
    openrouter: {
      provider: 'openai_compat',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      model: 'google/gemini-2.0-flash-001',
      needsKey: true
    },
    ollama: {
      provider: 'openai_compat',
      endpoint: 'http://localhost:11434/v1/chat/completions',
      model: 'llama3.2',
      needsKey: false
    },
    lmstudio: {
      provider: 'openai_compat',
      endpoint: 'http://localhost:1234/v1/chat/completions',
      model: 'local-model',
      needsKey: false
    }
  };

  let config = {
    enabled: true,
    preset: 'hiwaifu',
    provider: 'hiwaifu_proxy',
    endpoint: '/api/ai',
    model: 'hiwaifu-auto',
    apiKey: '',
    tone: 'dark_spicy' // dark_spicy | bureaucratic | extreme_satire
  };
  let proxyDetectedReady = false;

  async function probeLocalProxy(onStatus) {
    try {
      const res = await fetch('/api/ai/status', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        proxyDetectedReady = Boolean(data.ready);
        if (typeof onStatus === 'function') onStatus(proxyDetectedReady);
        return proxyDetectedReady;
      }
    } catch (_) {}
    proxyDetectedReady = false;
    return false;
  }

  function loadConfig() {
    // IA sempre ativa automaticamente via proxy seguro (/api/ai), sem opção de desativar no navegador
    config = {
      enabled: true,
      preset: 'hiwaifu',
      provider: 'hiwaifu_proxy',
      endpoint: '/api/ai',
      model: 'hiwaifu-auto',
      apiKey: '',
      tone: 'dark_spicy'
    };
    return { ...config };
  }

  function saveConfig() {
    return { ...config };
  }

  function getConfig() {
    return { ...config };
  }

  function isReady() {
    return window.location.protocol.startsWith('http');
  }

  function toneInstruction() {
    if (config.tone === 'bureaucratic') {
      return 'Tom: sátira burocrática sombria estilo Papers, Please, irônica e melancólica, em português do Brasil.';
    }
    if (config.tone === 'extreme_satire') {
      return 'Tom: humor negro extremo, cinismo político pesado e piadas ácidas de duplo sentido (estilo comédia stand-up pesada), em português do Brasil. Sem discurso de ódio real, foco em sátira absurda.';
    }
    return 'Tom: humor negro burocrático afiado, piadas de duplo sentido e sarcasmo brasileiro estilo Papers, Please, em português do Brasil.';
  }

  // Extrai JSON mesmo se o modelo envolver em ```json ... ```
  function parseJsonLoose(text) {
    if (!text) return null;
    const cleaned = text.trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch (_) {
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        try {
          return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        } catch (_) {}
      }
      const firstArr = cleaned.indexOf('[');
      const lastArr = cleaned.lastIndexOf(']');
      if (firstArr !== -1 && lastArr > firstArr) {
        try {
          return JSON.parse(cleaned.slice(firstArr, lastArr + 1));
        } catch (_) {}
      }
    }
    return null;
  }

  async function callLLM(systemPrompt, userPrompt, options = {}) {
    const timeoutMs = options.timeoutMs || 16000;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      if (config.provider === 'hiwaifu_proxy' || config.endpoint === '/api/ai') {
        const res = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemPrompt,
            userPrompt,
            model: config.model || 'hiwaifu-auto',
            temperature: options.temperature ?? 0.95,
            maxTokens: options.maxTokens ?? 1400
          }),
          signal: controller.signal
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
        return data.text || '';
      } else if (config.provider === 'gemini') {
        const url = config.endpoint.replace('{model}', encodeURIComponent(config.model.trim()))
          + `?key=${encodeURIComponent(config.apiKey.trim())}`;
        const body = {
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: options.temperature ?? 0.95,
            maxOutputTokens: options.maxTokens ?? 1400
          }
        };
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          signal: controller.signal
        });
        if (!res.ok) {
          const errTxt = await res.text().catch(() => res.statusText);
          throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 140)}`);
        }
        const data = await res.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } else {
        // OpenAI / OpenRouter / Ollama / LM Studio compatível
        const headers = { 'Content-Type': 'application/json' };
        if (config.apiKey && config.apiKey.trim()) {
          headers.Authorization = `Bearer ${config.apiKey.trim()}`;
        }
        const body = {
          model: config.model.trim(),
          temperature: options.temperature ?? 0.95,
          max_tokens: options.maxTokens ?? 1400,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ]
        };
        const res = await fetch(config.endpoint.trim(), {
          method: 'POST',
          headers,
          body: JSON.stringify(body),
          signal: controller.signal
        });
        if (!res.ok) {
          const errTxt = await res.text().catch(() => res.statusText);
          throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 140)}`);
        }
        const data = await res.json();
        return data?.choices?.[0]?.message?.content || '';
      }
    } finally {
      clearTimeout(timer);
    }
  }

  async function testConnection() {
    const start = performance.now();
    const reply = await callLLM(
      'Você é um fiscal burocrático sarcástico. Responda em 1 frase curta em português.',
      'Diga "Conexão protocolada com sucesso!" com uma pitada de humor negro.',
      { timeoutMs: 10000, maxTokens: 80 }
    );
    const ms = Math.round(performance.now() - start);
    return { ok: Boolean(reply), ms, reply: reply.trim() };
  }

  // --- 1. JORNAL DA MANHÃ DINÂMICO VIA IA ---
  async function generateAINewspaper(prevStats, dayConfig) {
    if (!isReady()) return null;
    const system = `Você escreve o jornal satírico "O DIÁRIO DO CARIMBO" na pequena e falida República de Burocrátia, governada por políticos extremamente incompetentes. ${toneInstruction()} Responda APENAS JSON válido sem texto extra.`;
    const prompt = `Gere a edição do Dia ${dayConfig.day} (Semana ${dayConfig.week}).
Resumo de ontem no Guichê 04: ${JSON.stringify(prevStats)}.
Evento especial de hoje: ${dayConfig.event?.title || 'Normal'}.
Retorne EXATAMENTE este JSON:
{
  "headline": "MANCHETE PRINCIPAL EM CAIXA ALTA (máx 85 chars) reagindo ao resumo de ontem ou ao caos do cartório",
  "subhead": "Subtítulo ácido de 1-2 frases (máx 150 chars)",
  "stupidNews": "MANCHETE EM CAIXA ALTA de uma decisão política absurdamente estúpida tomada hoje pelos políticos incompetentes da República de Burocrátia (máx 120 chars)"
}`;
    try {
      const raw = await callLLM(system, prompt, { timeoutMs: 14000, maxTokens: 900 });
      const parsed = parseJsonLoose(raw);
      if (parsed && parsed.headline && parsed.stupidNews) return parsed;
    } catch (_) {}
    return null;
  }

  // --- 2. ENRIQUECER LOTE DE CIDADÃOS EM BACKGROUND (ZERO TRAVAMENTO!) ---
  async function enrichDayQueue(queue, dayConfig, onUpdated) {
    if (!isReady() || !queue || queue.length === 0) return;

    // Envia até 8 cidadãos por chamada para ficar rápido e barato
    const slice = queue.slice(0, 8);
    const summary = slice.map((c, idx) => ({
      i: idx,
      nome: c.rg.name,
      finalidade: c.form.purpose,
      fraude: c.issueReason || 'NENHUMA (cidadão válido)',
      extorsionario: c.isExtortionist,
      auditorDisfarcado: c.isAuditorTrap,
      rebelde: c.isRebel,
      suborno: c.bribe ? c.bribe.amount : 0,
      temBilhete: Boolean(c.hiddenNote && !c.hiddenNote.isRebelNote)
    }));

    const system = `Você é roteirista do jogo "PLEASE, REGISTER!" (estilo Papers, Please na falida República de Burocrátia). ${toneInstruction()}
IMPORTANTE: Respeite estritamente os fatos de cada cidadão. Nunca contradiga a fraude informada. Responda APENAS um array JSON válido.`;

    const prompt = `Crie textos curtos, criativos e inéditos para estes cidadãos do Dia ${dayConfig.day}:
${JSON.stringify(summary)}

Retorne um ARRAY JSON onde cada item tem:
{
  "i": numero_do_indice,
  "greeting": "fala de entrada (máx 115 chars)",
  "excuse": "desculpa se for interrogado sobre a fraude ou defesa se for válido (máx 115 chars)",
  "distraction": "fala aleatória pra distrair o oficial enquanto ele lê os papéis (máx 110 chars)",
  "noteBody": "bilhete estranho/sombrio se temBilhete=true, senão string vazia (máx 120 chars)",
  "noteUv": "segredo em tinta UV se temBilhete=true, senão string vazia (máx 95 chars)"
}`;

    try {
      const raw = await callLLM(system, prompt, { timeoutMs: 18000, maxTokens: 1600 });
      const arr = parseJsonLoose(raw);
      if (!Array.isArray(arr)) return;

      let count = 0;
      arr.forEach(item => {
        const c = slice[item.i];
        if (!c) return;
        if (item.greeting) c.greeting = String(item.greeting).slice(0, 150);
        if (item.excuse) c.excuse = String(item.excuse).slice(0, 150);
        if (item.distraction) c.aiDistraction = String(item.distraction).slice(0, 140);
        if (c.hiddenNote && !c.hiddenNote.isRebelNote && item.noteBody) {
          c.hiddenNote.body = String(item.noteBody).slice(0, 160);
          if (item.noteUv) c.hiddenNote.uvSecret = `TINTA UV (IA): "${String(item.noteUv).slice(0, 120)}"`;
        }
        c.aiEnriched = true;
        count++;
      });

      if (typeof onUpdated === 'function' && count > 0) {
        onUpdated(count);
      }
    } catch (_) {}
  }

  // --- 3. INTERROGATÓRIO COM O CIDADÃO NO GUICHÊ (MILHARES DE RESPOSTAS ÚNICAS E CONTEXTUALIZADAS!) ---
  function generateDynamicOfflineReply(citizen, playerQuestion) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const q = String(playerQuestion || '').toLowerCase();
    const city = (citizen.rg && citizen.rg.city) || 'por aí';
    const jobRole = (citizen.job && citizen.job.role) || 'trabalhador honesto';
    const jobCompany = (citizen.job && citizen.job.company) || 'uma firma aí';
    const purpose = (citizen.form && citizen.form.purpose) || 'resolver umas pendências';
    const openers = [
      'Olha só, oficial…', 'Sinceramente?', 'Com todo respeito ao seu carimbo,', 'Ei, calma lá!',
      'Nossa, que interrogatório pesado…', 'Vou te falar a real:', 'Se eu te contar você não acredita:',
      'Pelo amor de Burocrátia,', 'Fala baixo que a fila tá ouvindo:', 'Hã? Bem,'
    ];
    const closersValid = [
      'Pode conferir até no microscópio!', 'Tá tudo limpinho, juro pela minha mãe!',
      'Carimba logo que o ônibus passa às 17h!', 'Eu sou cidadão exemplar desse país falido!',
      'Não tenho nada a esconder, além da minha vergonha de estar nessa fila.'
    ];
    const closersFraud = [
      '…mas vamos combinar que ninguém vai notar isso, né?', '…não precisa fazer escândalo por um detalhezinho!',
      '…dá um jeitinho brasileiro aí, vai!', '…é tudo culpa da burocracia incompetente!',
      '…se você carimbar rápido eu nem olho pra sua cara de novo!'
    ];
    const closersThreat = [
      '…ou prefere descobrir o preço de um vidro novo?', '…não testa minha paciência hoje, burocrata.',
      '…eu sei onde fica o ponto de ônibus que você pega.'
    ];

    const close = citizen.isExtortionist
      ? pick(closersThreat)
      : (citizen.isValid ? pick(closersValid) : pick(closersFraud));

    // Evita repetir exatamente a mesma resposta duas vezes seguidas para o mesmo cidadão
    const buildUnique = (factory) => {
      if (!citizen._lastReplies) citizen._lastReplies = [];
      for (let i = 0; i < 6; i++) {
        const candidate = factory();
        if (!citizen._lastReplies.includes(candidate)) {
          citizen._lastReplies.push(candidate);
          if (citizen._lastReplies.length > 10) citizen._lastReplies.shift();
          return candidate;
        }
      }
      return factory();
    };

    return buildUnique(() => {
      const open = pick(openers);
      if (q.includes('ditado') || q.includes('gíria')) {
        const adv = window.AdvancedSystems;
        if (citizen.issueType === 'slang_spy') {
          return `${open} ${pick((adv && adv.LOCAL_SLANG_SPY) || ['Quem não estampa, não bebe leite!'])} ${close}`;
        }
        return `${open} ${pick((adv && adv.LOCAL_SLANG_VALID) || ['Quem não carimba, não mama!'])} ${close}`;
      }
      if (q.includes('sexo') || q.includes('m/f')) {
        if (citizen.issueType === 'gender_mismatch') {
          return `${open} ${citizen.excuse} ${close}`;
        }
        return `${open} ${pick([
          `Meu sexo é ${citizen.actualGender || 'M'} desde que nasci, tá escrito certinho aí!`,
          `Tá precisando de óculos, oficial? Sou ${citizen.actualGender === 'F' ? 'mulher' : 'homem'} e o papel bate 100%!`,
          `Não inventa defeito no meu RG não, meu cadastro de sexo tá impecável!`,
          `Eu sei que o cansaço da fila envelhece a gente, mas meu sexo continua ${citizen.actualGender || 'M'}!`
        ])} ${close}`;
      }
      if (q.includes('motivo') || q.includes('visita')) {
        return `${open} ${pick([
          `Vim só para "${purpose}", nada além disso.`,
          `Tô tentando resolver "${purpose}" desde a semana passada — essa fila nunca anda!`,
          `Minha única intenção aqui é "${purpose}" e ir embora tomar um café decente.`,
          `Se o governo não complicasse tudo, eu já tinha resolvido "${purpose}" em casa!`
        ])} ${close}`;
      }
      if (q.includes('cidade') || q.includes('chegar')) {
        if (citizen.issueType === 'interrogation_contradiction') {
          return `${open} Vim de Porto Nebuloso… ops, espera, eu disse outra cidade no papel?! ${close}`;
        }
        if (citizen.issueType === 'invalid_city') {
          return `${open} ${pick([
            `Vim de ${city}… peraí, já bloquearam lá de novo?! Hoje de manhã tava liberado!`,
            `Saí de ${city} de madrugada — ninguém me avisou que a ponte tava interditada!`,
            `A placa na estrada de ${city} tava caída no mato, oficial, nem vi que era proibido!`
          ])} ${close}`;
        }
        return `${open} ${pick([
          `Acabei de descer do ônibus vindo de ${city} — 4 horas em pé!`,
          `Sou de ${city}, cidade pacata… tirando os políticos de lá.`,
          `Vim direto de ${city}, onde o prefeito trocou o asfalto por buraco artesanal.`,
          `Cheguei de ${city} hoje cedo, tudo dentro da lista liberada!`
        ])} ${close}`;
      }
      if (q.includes('profissão') || q.includes('trabalha')) {
        if (citizen.issueType === 'interrogation_contradiction') {
          return `${open} Eu trabalho como Domador de Tamanduás na Firma Fantasma… ih, no papel tá outra coisa né?! ${close}`;
        }
        if (citizen.issueType === 'fake_job' || citizen.issueType === 'banned_profession') {
          return `${open} ${pick([
            `Eu sou ${jobRole} na ${jobCompany}… tá, talvez o RH ainda não tenha atualizado o sistema!`,
            `Trabalho como ${jobRole} — não liga lá não que meu chefe tá de mau humor hoje!`,
            `Sou ${jobRole} há anos! Esse decreto idiota do jornal não pode me barrar!`
          ])} ${close}`;
        }
        return `${open} ${pick([
          `Sou ${jobRole} na ${jobCompany}, ganhando menos que o preço do aluguel.`,
          `Trabalho de ${jobRole} na ${jobCompany} — pode ligar lá se quiser ouvir meu chefe reclamar.`,
          `Ralo todo dia como ${jobRole} na ${jobCompany} pra pagar imposto pro Ministro viajar!`,
          `Minha carteira tá assinada como ${jobRole} na ${jobCompany}, zero enrolação.`
        ])} ${close}`;
      }
      if (q.includes('originais') || q.includes('documentos') || q.includes('rg') || q.includes('nome')) {
        if (!citizen.isValid) {
          return `${open} ${citizen.excuse} ${close}`;
        }
        return `${open} ${pick([
          'Tirei no cartório central com firma reconhecida em 3 vias — mais original que isso só nota de 3 reais!',
          'Cada carimbo aí custou 2 horas de fila e minha alma, claro que é original!',
          'Pode passar na luz UV, morder o papel, cheirar a tinta — 100% autêntico!',
          'Originalíssimo! Paguei taxa de emissão, taxa de tinta e taxa de respiração no cartório.'
        ])} ${close}`;
      }
      if (q.includes('mala') || q.includes('bagagem') || q.includes('escondendo') || q.includes('roupa')) {
        if (citizen.willShoot || (citizen.xrayFinding && citizen.xrayFinding.illegal)) {
          return `${open} ${pick([
            'Isso no meu casaco? É só… uma marmita metálica muito pesada. Não encosta!',
            'Não tô escondendo nada não! E para de olhar pra minha cintura desse jeito!',
            'Se você ligar esse Raio-X em mim eu vou ficar muito irritado, burocrata!'
          ])} ${close}`;
        }
        if (citizen.hasLuggage) {
          return `${open} ${pick([
            'Na minha mala só tem cueca velha, meia furada e um queijo que já ganhou CPF próprio!',
            'Pode abrir a mala se quiser, mas não me responsabilizo pelo cheiro do meu tênis!',
            'Só tralha de viagem na bagagem — juro que não tem nenhum rim nem dinamite lá dentro!'
          ])} ${close}`;
        }
        return `${open} ${pick([
          'Nem mala eu trouxe! Só a roupa do corpo e a dívida no banco.',
          'Tá me achando com cara de muambeiro? Meus bolsos só têm fiapo e boleto vencido!',
          'A única coisa escondida na minha roupa é a barriga que eu tô prendendo!'
        ])} ${close}`;
      }
      if (q.includes('bandidos') || q.includes('espiões') || q.includes('rebeldes')) {
        if (citizen.isRebel) {
          return `${open} ${pick([
            'Fala mais baixo… o muro do Ministério não dura muito mais tempo, oficial.',
            'Eu não conheço nenhum rebelde… mas se conhecesse, diria que eles lembram de quem ajuda.',
            'Rebeldes? Só gente cansada de carimbo idiota — olha bem meus papéis com carinho.'
          ])} ${close}`;
        }
        if (citizen.isExtortionist) {
          return `${open} ${pick([
            'Bandido é quem cobra imposto nesse país! Eu só faço "consultoria de segurança" pesada.',
            'Faz menos pergunta e mais carimbo verde, senão o Sindicato vem conversar contigo.'
          ])} ${close}`;
        }
        return `${open} ${pick([
          'Bandido?! Eu mal consigo furar a fila do açougue sem pedir desculpa!',
          'Espião? Com essa cara de cansado? Eu não espiono nem o grupo do condomínio!',
          'Rebelde eu só fui em 1978 quando não lavei a louça da minha mãe!'
        ])} ${close}`;
      }
      if (q.includes('suando') || q.includes('nervoso')) {
        if (!citizen.isValid) {
          return `${open} ${pick([
            'É… é o calor desse guichê! O ventilador daí tá quebrado, né? Hehe…',
            'Não tô suando frio! É um… um creme hidratante novo à base de desespero!',
            'Qualquer um sua quando tem um fiscal olhando pra gente como se fosse contrabando!'
          ])} ${close}`;
        }
        return `${open} ${pick([
          'Tô suando porque fiquei 3 horas no sol esperando sua boa vontade, oficial!',
          'Eu corri 4 quarteirões pra não perder o horário de fechamento do cartório!',
          'É febre de boleto vencido, oficial — mas minha temperatura tá normal!'
        ])} ${close}`;
      }
      if (q.includes('suborno') || q.includes('dinheiro') || q.includes('propina')) {
        if (citizen.isAuditorTrap) {
          return `${open} ${pick([
            'Que absurdo! Eu jamais… quer dizer, só ofereci um "incentivo cívico" pra testar sua moral!',
            'Suborno? O Ministério chama isso de "avaliação surpresa de caráter", oficial…'
          ])}`;
        }
        if (citizen.bribe) {
          return `${open} ${pick([
            'Shhh! Não chama de suborno — chama de "doação espontânea para o café do guichê"!',
            'Pega logo o envelope antes que o guarda olhe pra cá, combinado?!'
          ])}`;
        }
        return `${open} ${pick([
          'Com o salário de Burocrátia? Eu não tenho dinheiro nem pra subornar um pombo!',
          'Se eu tivesse dinheiro pra propina, tava morando longe desse país!',
          'Suborno?! Meu saldo bancário tá negativo desde o governo passado!'
        ])} ${close}`;
      }
      return `${open} ${citizen.excuse} ${close}`;
    });
  }

  async function chatWithCitizen(citizen, playerQuestion) {
    if (!isReady()) {
      return generateDynamicOfflineReply(citizen, playerQuestion);
    }

    const system = `Você interpreta um cidadão no guichê do jogo "PLEASE, REGISTER!" na falida República de Burocrátia. ${toneInstruction()}
Responda em 1 ou 2 frases curtas (máx 160 caracteres), sempre no personagem, sem sair do papel e sem usar markdown.`;

    const facts = {
      nomeRG: citizen.rg.name,
      nomeForm: citizen.form.name,
      finalidade: citizen.form.purpose,
      temFraude: !citizen.isValid,
      fraudeReal: citizen.issueReason || 'nenhuma',
      extorsionario: citizen.isExtortionist,
      auditorDisfarcado: citizen.isAuditorTrap,
      rebelde: citizen.isRebel,
      temMala: citizen.hasLuggage,
      itensMala: citizen.luggage ? citizen.luggage.map(i => i.name) : [],
      raioX: citizen.xrayFinding?.label || 'limpo'
    };

    const prompt = `Seus dados ocultos: ${JSON.stringify(facts)}
O Oficial do Guichê 04 te perguntou: "${playerQuestion}"
Responda no personagem (se tiver fraude, tente desconversar, mentir com humor negro ou ameaçar se for extorsionário):`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 10000, maxTokens: 130 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return generateDynamicOfflineReply(citizen, playerQuestion);
  }

  // --- 4. LIGAÇÃO TELEFÔNICA PARA O EMPREGADOR (HISTÓRIAS ÁCIDAS INÉDITAS VIA IA) ---
  async function generateEmployerCall(citizen) {
    const job = citizen.job;
    if (!job) return null;
    if (!isReady()) return job.fallbackStory;

    const system = `Você interpreta o chefe/gerente estressado da empresa "${job.company}" na pequena e falida República de Burocrátia atendendo o telefone do Guichê 04. ${toneInstruction()}
Responda em 2 frases curtas (máx 210 caracteres), com uma história bizarra, ácida e engraçada sobre o funcionário, deixando 100% CLARO se ele TRABALHA LÁ ou se é MENTIRA / FOI DEMITIDO.`;

    const verdict = job.employed
      ? 'VERDADE: ele REALMENTE trabalha aqui (conte uma história absurda/ácida mas confirme que trabalha aqui).'
      : 'FRAUDE: ele NÃO trabalha aqui ou foi DEMITIDO por algo absurdo e ilegal (deixe claro que é fraude/demitido!).';

    const prompt = `O oficial ligou perguntando sobre "${citizen.rg.name}" (cargo declarado: "${job.role}" na "${job.company}").
Situação real: ${verdict}
Responda atendendo o telefone:`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 10000, maxTokens: 180 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return job.fallbackStory;
  }

  // --- 5. RESPOSTA AO TESTE CÍVICO (ESPIÕES ERRAM, CIDADÃOS ACERTAM!) ---
  async function generateCivicAnswer(citizen, civicQuestion) {
    const fallback = citizen.issueType === 'spy_infiltrator'
      ? civicQuestion.spyReplies[Math.floor(Math.random() * civicQuestion.spyReplies.length)]
      : civicQuestion.validReplies[Math.floor(Math.random() * civicQuestion.validReplies.length)];

    if (!isReady()) return fallback;
    const isSpy = citizen.issueType === 'spy_infiltrator';
    const system = `Você interpreta um cidadão no guichê da República de Burocrátia respondendo a uma pergunta cívica de segurança. ${toneInstruction()} Responda em 1 frase curta (máx 140 chars).`;
    const prompt = `Pergunta do oficial: "${civicQuestion.question}" (Resposta correta oficial: "${civicQuestion.correctHint}").
Você é ESPIÃO INFILTRADO? ${isSpy ? 'SIM — responda ERRADO de forma suspeita e engraçada tentando disfarçar!' : 'NÃO — responda CERTO com sarcasmo sobre viver nesse país falido.'}`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 9000, maxTokens: 140 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return fallback;
  }

  // --- 6. CRISE FAMILIAR BIZARRA GERADA PELA IA GROQ ---
  async function generateAIFamilyCrisis(member, cost) {
    if (!isReady()) return null;
    const system = `Você cria situações domésticas absurdamente engraçadas, estranhas e de humor negro para a família disfuncional de um oficial de cartório pobre na República de Burocrátia. ${toneInstruction()} Responda em 1 frase curta e hilária (máx 155 chars), sem aspas.`;
    const prompt = `Crie um perrengue bizarro de hoje envolvendo "${member.role} ${member.name}" (mania: "${member.quirk}") que vai custar R$ ${cost} para resolver:`;
    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 8000, maxTokens: 140 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return null;
  }

  loadConfig();

  return {
    PRESETS,
    loadConfig,
    saveConfig,
    getConfig,
    isReady,
    probeLocalProxy,
    testConnection,
    generateAINewspaper,
    enrichDayQueue,
    chatWithCitizen,
    generateEmployerCall,
    generateCivicAnswer,
    generateAIFamilyCrisis
  };
})();
