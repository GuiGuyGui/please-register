// Vercel Serverless Function — Status da IA (/api/ai/status)
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    ready: Boolean(process.env.GROQ_API_KEY),
    provider: 'groq_vercel',
    models: ['openai/gpt-oss-120b', 'openai/gpt-oss-20b']
  });
}
