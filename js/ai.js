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
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        config = { ...config, ...parsed };
      }
    } catch (_) {}
    return { ...config };
  }

  function saveConfig(next) {
    config = { ...config, ...next };
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(config));
    } catch (_) {}
    return { ...config };
  }

  function getConfig() {
    return { ...config };
  }

  function isReady() {
    if (!config.enabled) return false;
    if (config.provider === 'hiwaifu_proxy' || config.endpoint === '/api/ai') {
      return proxyDetectedReady || window.location.protocol.startsWith('http');
    }
    if (config.provider === 'gemini' && !config.apiKey.trim()) return false;
    const presetInfo = PRESETS[config.preset];
    if (presetInfo && presetInfo.needsKey && !config.apiKey.trim()) return false;
    return Boolean(config.endpoint && config.model);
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

  // --- 3. INTERROGATÓRIO LIVRE COM O CIDADÃO NO GUICHÊ ---
  async function chatWithCitizen(citizen, playerQuestion) {
    if (!isReady()) {
      // Fallback inteligente offline se a IA estiver desligada
      const q = playerQuestion.toLowerCase();
      if (q.includes('mala') || q.includes('bagagem')) {
        return citizen.hasLuggage
          ? 'Minha mala só tem coisas pessoais, oficial... juro que não morde!'
          : 'Que mala?! Eu vim de mãos abanando, tá vendo não?';
      }
      if (q.includes('arma') || q.includes('revólver') || q.includes('raio')) {
        return citizen.willShoot
          ? 'Cuida da sua vida, burocrata... ou vai descobrir de perto o calibre.'
          : 'Arma?! A única coisa perigosa aqui é minha pressão alta nessa fila!';
      }
      if (q.includes('nome') || q.includes('rg') || q.includes('data') || q.includes('validade')) {
        return citizen.excuse;
      }
      if (q.includes('suborno') || q.includes('dinheiro') || q.includes('propina')) {
        return citizen.isAuditorTrap
          ? 'Que isso, oficial... só estou testando sua "generosidade" cívica.'
          : (citizen.bribe ? 'Fala baixo! Pega o envelope e carimba verde logo.' : 'Eu lá tenho dinheiro pra subornar alguém nesse país falido?!');
      }
      return citizen.excuse;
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
    return citizen.excuse;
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
