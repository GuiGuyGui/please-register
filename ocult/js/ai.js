// Agente de IA para PLEASE, REGISTER: OCULT (Terror Psicológico / Analog Horror)
// Arquitetura Híbrida: regras determinísticas no JS + diálogos perturbadores via IA Groq com fallback offline
window.AIEngine = (() => {
  const PRESETS = {
    hiwaifu: {
      provider: 'hiwaifu_proxy',
      endpoint: '/api/ai',
      model: 'hiwaifu-auto',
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
    tone: 'analog_horror'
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
    return 'Tom: terror psicológico sombrio, analog horror, uncanny valley e tensão clínica estilo SCP / Papers Please / That\'s Not My Neighbor, em português do Brasil. Sem humor pastelão — seja inquietante, frio e atmosférico.';
  }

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
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt,
          userPrompt,
          model: config.model || 'hiwaifu-auto',
          temperature: options.temperature ?? 0.85,
          maxTokens: options.maxTokens ?? 1200
        }),
        signal: controller.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      return data.text || '';
    } finally {
      clearTimeout(timer);
    }
  }

  // --- 1. TRANSMISSÃO EAS DINÂMICA VIA IA ---
  async function generateAINewspaper(prevStats, dayConfig) {
    if (!isReady()) return null;
    const system = `Você redige transmissões de emergência (EAS) do Departamento de Contenção Biológica do Setor 04 em 1984. ${toneInstruction()} Responda APENAS JSON válido sem texto extra.`;
    const prompt = `Gere a transmissão EAS da Noite ${dayConfig.day} (Fase ${dayConfig.week}).
Resumo da noite anterior no Posto 04: ${JSON.stringify(prevStats)}.
Evento desta noite: ${dayConfig.event?.title || 'Normal'}.
Retorne EXATAMENTE este JSON:
{
  "headline": "MANCHETE DE ALERTA EM CAIXA ALTA (máx 85 chars) reagindo à noite anterior",
  "subhead": "Subtítulo tenso de 1-2 frases sobre o abrigo e a névoa (máx 150 chars)",
  "stupidNews": "REGISTRO INTERCEPTADO EM CAIXA ALTA de uma ocorrência paranormal/analog horror no perímetro (máx 120 chars)"
}`;
    try {
      const raw = await callLLM(system, prompt, { timeoutMs: 14000, maxTokens: 900 });
      const parsed = parseJsonLoose(raw);
      if (parsed && parsed.headline && parsed.stupidNews) return parsed;
    } catch (_) {}
    return null;
  }

  // --- 2. ENRIQUECER FILA DE SUJEITOS EM BACKGROUND ---
  async function enrichDayQueue(queue, dayConfig, onUpdated) {
    if (!isReady() || !queue || queue.length === 0) return;

    const slice = queue.slice(0, 8);
    const summary = slice.map((c, idx) => ({
      i: idx,
      nome: c.rg.name,
      finalidade: c.form.purpose,
      ehHumano: c.isValid,
      anomalia: c.issueReason || 'HUMANO LEGÍTIMO',
      hostil: c.isExtortionist,
      fiscalDisfarcado: c.isAuditorTrap,
      cultoDespertos: c.isRebel,
      temBilhete: Boolean(c.hiddenNote && !c.hiddenNote.isRebelNote)
    }));

    const system = `Você é roteirista do jogo de terror psicológico "PLEASE, REGISTER: OCULT" (triagem de humanos vs simulacros/entidades na névoa). ${toneInstruction()}
IMPORTANTE: Respeite estritamente se cada sujeito é humano ou anomalia. Humanos parecem assustados/cansados; não-humanos soam sutilmente errados, frios ou desesperados para entrar. Responda APENAS um array JSON válido.`;

    const prompt = `Crie falas curtas e perturbadoras para estes sujeitos da Noite ${dayConfig.day}:
${JSON.stringify(summary)}

Retorne um ARRAY JSON onde cada item tem:
{
  "i": numero_do_indice,
  "greeting": "fala ao chegar na escotilha (máx 115 chars)",
  "excuse": "reação ao ser confrontado sobre a anomalia ou defesa se for humano (máx 115 chars)",
  "distraction": "fala inquietante enquanto o operador checa os papéis (máx 110 chars)",
  "noteBody": "bilhete sinistro se temBilhete=true, senão string vazia (máx 120 chars)",
  "noteUv": "segredo em tinta UV se temBilhete=true, senão string vazia (máx 95 chars)"
}`;

    try {
      const raw = await callLLM(system, prompt, { timeoutMs: 18000, maxTokens: 1500 });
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
          if (item.noteUv) c.hiddenNote.uvSecret = `TINTA UV: "${String(item.noteUv).slice(0, 120)}"`;
        }
        c.aiEnriched = true;
        count++;
      });

      if (typeof onUpdated === 'function' && count > 0) {
        onUpdated(count);
      }
    } catch (_) {}
  }

  // --- 3. INTERROGATÓRIO LIVRE PELO INTERFONE ---
  async function chatWithCitizen(citizen, playerQuestion) {
    if (!isReady()) {
      const q = playerQuestion.toLowerCase();
      if (q.includes('humano') || q.includes('quem é') || q.includes('você é')) {
        return citizen.isValid
          ? 'Claro que sou humano! Minhas mãos estão tremendo de frio, olha os meus documentos!'
          : 'Sim... eu sou perfeitamente humano. Tenho pele, sangue e o número correto de ossos.';
      }
      if (q.includes('olho') || q.includes('rosto') || q.includes('sorriso') || q.includes('lanterna') || q.includes('tentáculo') || q.includes('doença') || q.includes('mancha') || q.includes('pescoço') || q.includes('costura')) {
        return (citizen.issueType === 'uncanny_anomaly' || citizen.issueType === 'flashlight_anomaly')
          ? 'Apague essa luz... por favor, não olhe tão de perto. Eu consigo manter essa forma se você me deixar entrar.'
          : 'Estou sem dormir há três noites fugindo da névoa, é só cansaço e sujeira.';
      }
      if (q.includes('mala') || q.includes('pertence') || q.includes('bolsa')) {
        return citizen.hasLuggage
          ? 'Só alguns pertences que consegui pegar antes de correr para o abrigo.'
          : 'Não trouxe nada comigo, saí correndo de mãos vazias.';
      }
      if (q.includes('arma') || q.includes('raio') || q.includes('osso')) {
        return citizen.willShoot
          ? 'O vidro entre nós é mais fino do que você pensa, operador.'
          : 'Pode passar o scanner se quiser, não escondo nada.';
      }
      return citizen.excuse;
    }

    const system = `Você interpreta um sujeito diante da escotilha no jogo de terror "PLEASE, REGISTER: OCULT". ${toneInstruction()}
Responda em 1 ou 2 frases curtas (máx 160 caracteres), sempre no personagem, sem sair do papel e sem usar markdown.`;

    const facts = {
      nomePasse: citizen.rg.name,
      nomeFicha: citizen.form.name,
      finalidade: citizen.form.purpose,
      ehHumano: citizen.isValid,
      especie: citizen.species ? citizen.species.name : 'Humano',
      diretrizEspecie: citizen.species ? citizen.species.aiHint : (citizen.falsePositive ? `Humano legítimo com condição médica: ${citizen.falsePositive.label}` : 'Humano assustado com a névoa'),
      anomaliaReal: citizen.issueReason || 'nenhuma (humano legítimo)',
      espelho: citizen.mirrorFinding?.label || 'normal',
      sangueFerro: citizen.bloodTestFinding?.label || 'normal',
      hostil: citizen.isExtortionist,
      fiscalDisfarcado: citizen.isAuditorTrap,
      cultoDespertos: citizen.isRebel,
      temPertences: citizen.hasLuggage,
      itensPertences: citizen.luggage ? citizen.luggage.map(i => i.name) : [],
      lanternaOculta: citizen.flashlightFinding?.label || 'pele normal',
      raioX: citizen.xrayFinding?.label || 'anatomia humana normal'
    };

    const prompt = `Seus fatos ocultos: ${JSON.stringify(facts)}
O Operador do Posto 04 perguntou pelo interfone: "${playerQuestion}"
Responda no personagem (se for não-humano, tente fingir ser humano mas deixe escapar algo sutilmente inquietante ou frio; se for humano, responda com medo real da névoa):`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 10000, maxTokens: 130 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return citizen.excuse;
  }

  // --- 4. LIGAÇÃO PARA CONTATO DE EMERGÊNCIA / FAMILIAR ---
  async function generateEmployerCall(citizen) {
    const job = citizen.job;
    if (!job) return null;
    if (!isReady()) return job.fallbackStory;

    const system = `Você interpreta um familiar ou colega (${job.role} em "${job.company}") atendendo o telefone interno do abrigo em 1984 durante um surto de Simulacros. ${toneInstruction()}
Responda em 2 frases curtas (máx 210 caracteres), deixando 100% CLARO se a pessoa é REAL e estava fora, OU se é um IMPOSTOR/SIMULACRO (ex: a pessoa verdadeira já está em casa ou morreu!).`;

    const verdict = job.employed
      ? 'HUMANO VERDADEIRO: confirme com alívio que a pessoa realmente saiu e precisa entrar.'
      : 'SIMULACRO / IMPOSTOR: reaja em pânico — diga que a pessoa verdadeira já está dentro do abrigo ao seu lado OU morreu recentemente!';

    const prompt = `O operador ligou confirmando a identidade de "${citizen.rg.name}" (contato: ${job.role} em "${job.company}").
Situação real: ${verdict}
Responda atendendo o telefone:`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 10000, maxTokens: 180 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return job.fallbackStory;
  }

  // --- 5. RESPOSTA AO TESTE DE EMPATIA / HUMANIDADE ---
  async function generateCivicAnswer(citizen, civicQuestion) {
    const fallback = citizen.issueType === 'spy_infiltrator'
      ? civicQuestion.spyReplies[Math.floor(Math.random() * civicQuestion.spyReplies.length)]
      : civicQuestion.validReplies[Math.floor(Math.random() * civicQuestion.validReplies.length)];

    if (!isReady()) return fallback;
    const isEntity = citizen.issueType === 'spy_infiltrator';
    const system = `Você interpreta um sujeito passando por um Teste de Humanidade/Empatia num posto de contenção. ${toneInstruction()} Responda em 1 frase curta (máx 145 chars).`;
    const prompt = `Pergunta do operador: "${civicQuestion.question}" (Resposta humana esperada: "${civicQuestion.correctHint}").
Você é uma ENTIDADE NÃO-HUMANA? ${isEntity ? 'SIM — responda de forma perturbadoramente literal, fria ou anatomicamente errada!' : 'NÃO — responda como um ser humano real e assustado.'}`;

    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 9000, maxTokens: 140 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return fallback;
  }

  // --- 6. OCORRÊNCIA NO ABRIGO VIA IA ---
  async function generateAIFamilyCrisis(member, cost) {
    if (!isReady()) return null;
    const system = `Você escreve incidentes tensos de terror psicológico dentro de um bunker de sobreviventes cercado pela névoa. ${toneInstruction()} Responda em 1 frase curta e sombria (máx 155 chars), sem aspas.`;
    const prompt = `Crie um incidente noturno envolvendo "${member.role} ${member.name}" (traço: "${member.quirk}") que custa R$ ${cost} em suprimentos para resolver:`;
    try {
      const reply = await callLLM(system, prompt, { timeoutMs: 8000, maxTokens: 140 });
      if (reply && reply.trim()) return reply.trim().replace(/^["']|["']$/g, '');
    } catch (_) {}
    return null;
  }

  return {
    PRESETS,
    loadConfig,
    saveConfig,
    getConfig,
    isReady,
    probeLocalProxy,
    generateAINewspaper,
    enrichDayQueue,
    chatWithCitizen,
    generateEmployerCall,
    generateCivicAnswer,
    generateAIFamilyCrisis
  };
})();
