// Vercel Serverless Function — Proxy Groq API para PLEASE, REGISTER!
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];

function stripThinkTags(text) {
  return String(text || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    return res.status(200).json({
      ready: Boolean(process.env.GROQ_API_KEY),
      provider: 'groq_vercel',
      models: GROQ_MODELS
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'GROQ_API_KEY não configurada nas variáveis de ambiente do site.' });
  }

  const { systemPrompt = '', userPrompt = '', model = '', temperature = 0.9, maxTokens = 1200 } = req.body || {};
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
          return res.status(200).json({ text: cleaned, model: modelName });
        }
      } else {
        const errTxt = (await resp.text().catch(() => resp.statusText)).slice(0, 180);
        lastErr = `HTTP ${resp.status} (${modelName}): ${errTxt}`;
      }
    } catch (err) {
      lastErr = `${modelName}: ${err.message}`;
    }
  }

  return res.status(502).json({ error: lastErr });
}
