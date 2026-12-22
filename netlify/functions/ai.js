// Netlify Function — Proxy Groq API para PLEASE, REGISTER!
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];

function stripThinkTags(text) {
  return String(text || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ready: Boolean(process.env.GROQ_API_KEY),
        provider: 'groq_netlify',
        models: GROQ_MODELS
      })
    };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  if (!apiKey) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: 'GROQ_API_KEY não configurada nas variáveis de ambiente da Netlify.' })
    };
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_) {}

  const { systemPrompt = '', userPrompt = '', model = '', temperature = 0.9, maxTokens = 1200 } = body;
  const effectiveMaxTokens = Math.max(Number(maxTokens) || 1200, 1200);

  const models = [];
  if (model && model !== 'auto' && model !== 'hiwaifu-auto') models.push(model);
  for (const m of GROQ_MODELS) {
    if (!models.includes(m)) models.push(m);
  }

  let lastErr = 'Nenhum modelo respondeu';
  for (const modelName of models) {
    try {
      const resp = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: modelName,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: Number(temperature) || 0.9,
          max_tokens: effectiveMaxTokens
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        const cleaned = stripThinkTags(data?.choices?.[0]?.message?.content || '');
        if (cleaned) {
          return { statusCode: 200, headers, body: JSON.stringify({ text: cleaned, model: modelName }) };
        }
      } else {
        const errTxt = (await resp.text().catch(() => resp.statusText)).slice(0, 180);
        lastErr = `HTTP ${resp.status} (${modelName}): ${errTxt}`;
      }
    } catch (err) {
      lastErr = `${modelName}: ${err.message}`;
    }
  }

  return { statusCode: 502, headers, body: JSON.stringify({ error: lastErr }) };
};
