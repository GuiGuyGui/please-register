// Serverless API para Login, Cadastro, Cloud Save (PC <-> Celular) e Ranking Global
// Suporta automaticamente Vercel KV / Upstash Redis via KV_REST_API_URL + KV_REST_API_TOKEN
// (ou UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN).
const crypto = require('crypto');

// Detecta automaticamente qualquer variável Vercel KV / Upstash Redis (com ou sem prefixo customizado!)
function findRedisCredentials() {
  const directUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const directToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  if (directUrl && directToken) return { url: directUrl, token: directToken };

  const keys = Object.keys(process.env);
  const urlKey = keys.find(k => /(_KV_REST_API_URL|_REDIS_REST_URL)$/i.test(k) && process.env[k]);
  if (urlKey) {
    const tokenKey = urlKey.replace(/_URL$/i, '_TOKEN');
    if (process.env[tokenKey]) {
      return { url: process.env[urlKey], token: process.env[tokenKey] };
    }
  }
  return { url: '', token: '' };
}

// Fallback em memória (útil apenas em testes locais sem Redis configurado)
const memUsers = new Map();
const memBooths = new Set();
const memGifts = new Map();
const memGlobal = { votes: { minister: 0, syndicate: 0, rebels: 0 }, arrests: 0 };
const memDaily = new Map();
const memWallNotes = [];

async function getWallNotes() {
  if (!hasCloudDb()) return memWallNotes.slice(0, 15);
  const items = await redisCmd(['LRANGE', 'pr:wall:notes', '0', '14']);
  if (!Array.isArray(items)) return [];
  return items.map(x => { try { return JSON.parse(x); } catch (_) { return null; } }).filter(Boolean);
}

async function pushWallNote(note) {
  if (!hasCloudDb()) {
    memWallNotes.unshift(note);
    if (memWallNotes.length > 20) memWallNotes.pop();
    return;
  }
  await redisCmd(['LPUSH', 'pr:wall:notes', JSON.stringify(note)]);
  await redisCmd(['LTRIM', 'pr:wall:notes', '0', '19']);
}

function todayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

async function getDailyLeaderboard(dateKey = todayDateKey()) {
  const key = `pr:daily:${dateKey}`;
  let rawMap = {};
  if (!hasCloudDb()) {
    rawMap = memDaily.get(key) || {};
  } else {
    const res = await redisCmd(['HGETALL', key]);
    if (Array.isArray(res)) {
      for (let i = 0; i < res.length; i += 2) {
        try { rawMap[res[i]] = JSON.parse(res[i + 1]); } catch (_) {}
      }
    }
  }
  return Object.values(rawMap)
    .sort((a, b) => (b.score - a.score) || (b.correct - a.correct))
    .slice(0, 15);
}

async function getGlobalPolitics() {
  if (!hasCloudDb()) {
    return {
      votes: { ...memGlobal.votes },
      arrests: memGlobal.arrests,
      goal: 500
    };
  }
  const [vMin, vSyn, vReb, arr] = await Promise.all([
    redisCmd(['HGET', 'pr:global:votes', 'minister']),
    redisCmd(['HGET', 'pr:global:votes', 'syndicate']),
    redisCmd(['HGET', 'pr:global:votes', 'rebels']),
    redisCmd(['GET', 'pr:global:arrests'])
  ]);
  return {
    votes: {
      minister: Number(vMin || 0),
      syndicate: Number(vSyn || 0),
      rebels: Number(vReb || 0)
    },
    arrests: Number(arr || 0),
    goal: 500
  };
}

async function pushGift(targetUsername, gift) {
  const key = `pr:gifts:${targetUsername}`;
  if (!hasCloudDb()) {
    const arr = memGifts.get(key) || [];
    arr.push(gift);
    memGifts.set(key, arr);
    return;
  }
  await redisCmd(['RPUSH', key, JSON.stringify(gift)]);
}

async function popAllGifts(username) {
  const key = `pr:gifts:${username}`;
  if (!hasCloudDb()) {
    const arr = memGifts.get(key) || [];
    memGifts.delete(key);
    return arr;
  }
  const items = await redisCmd(['LRANGE', key, '0', '-1']);
  if (Array.isArray(items) && items.length > 0) {
    await redisCmd(['DEL', key]);
    return items.map(x => { try { return JSON.parse(x); } catch (_) { return null; } }).filter(Boolean);
  }
  return [];
}

function formatBooth(num) {
  return String(num).padStart(2, '0');
}

async function allocateUniqueBooth() {
  for (let attempt = 0; attempt < 40; attempt++) {
    const candidate = Math.floor(Math.random() * 999) + 1;
    const key = formatBooth(candidate);
    if (!hasCloudDb()) {
      if (!memBooths.has(key)) {
        memBooths.add(key);
        return key;
      }
    } else {
      const added = await redisCmd(['SADD', 'pr:booths', key]);
      if (added === 1) return key;
    }
  }
  // Fallback garantido acima de 999 se todos 1..999 forem ocupados
  const fallback = String(1000 + Math.floor(Math.random() * 8999));
  if (hasCloudDb()) await redisCmd(['SADD', 'pr:booths', fallback]);
  else memBooths.add(fallback);
  return fallback;
}

function hasCloudDb() {
  const { url, token } = findRedisCredentials();
  return Boolean(url && token);
}

async function redisCmd(args) {
  const { url, token } = findRedisCredentials();
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(args)
  });
  if (!resp.ok) {
    const txt = await resp.text().catch(() => '');
    throw new Error(`Redis error ${resp.status}: ${txt}`);
  }
  const data = await resp.json();
  return data.result;
}

function normalizeUser(u) {
  return String(u || '').trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 20);
}

function hashPassword(password, salt) {
  return crypto.createHash('sha256').update(`${salt}:${password}`).digest('hex');
}

async function getUserRecord(username) {
  if (!hasCloudDb()) return memUsers.get(username) || null;
  const raw = await redisCmd(['HGET', 'pr:users', username]);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (_) { return null; }
}

async function saveUserRecord(username, record) {
  if (!hasCloudDb()) {
    memUsers.set(username, record);
    return;
  }
  await redisCmd(['HSET', 'pr:users', username, JSON.stringify(record)]);
}

async function getLeaderboard() {
  let records = [];
  if (!hasCloudDb()) {
    records = Array.from(memUsers.values());
  } else {
    const all = await redisCmd(['HVALS', 'pr:users']);
    if (Array.isArray(all)) {
      records = all.map(r => {
        try { return JSON.parse(r); } catch (_) { return null; }
      }).filter(Boolean);
    }
  }

  return records
    .map(r => {
      const s = r.save || {};
      const day = Number(s.day || 1);
      const prestige = Number(s.prestigeLevel || 0);
      const money = Number(s.money || 50);
      const bestDay = Math.max(day, Number(r.bestDay || 1));
      const bestPrestige = Math.max(prestige, Number(r.bestPrestige || 0));
      const achCount = Array.isArray(s.achievements) ? s.achievements.length : 0;
      return {
        usernameKey: r.username,
        username: r.displayName || r.username,
        boothNumber: r.boothNumber || '04',
        prestige: bestPrestige,
        helpsGiven: Number(r.helpsGiven || 0),
        day: bestDay,
        week: Math.floor((bestDay - 1) / 5) + 1,
        money,
        achCount,
        updatedAt: r.updatedAt || ''
      };
    })
    .sort((a, b) => (b.prestige - a.prestige) || (b.day - a.day) || (b.money - a.money))
    .slice(0, 30);
}

const memCoopReforms = { tax_cut: 3, double_arrest: 2, free_ink: 2 };

async function getCoopReforms() {
  if (!hasCloudDb()) {
    const entries = Object.entries(memCoopReforms).sort((a, b) => b[1] - a[1]);
    return { votes: { ...memCoopReforms }, activeReform: entries[0][0] };
  }
  const raw = await redisCmd(['HGETALL', 'pr:coop:reforms']);
  const votes = { tax_cut: 0, double_arrest: 0, free_ink: 0 };
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length; i += 2) {
      if (raw[i] in votes) votes[raw[i]] = Number(raw[i + 1] || 0);
    }
  }
  const entries = Object.entries(votes).sort((a, b) => b[1] - a[1]);
  return { votes, activeReform: entries[0][0] };
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const [leaderboard, globalPolitics, dailyLeaderboard, wallNotes, coopReforms] = await Promise.all([
        getLeaderboard(),
        getGlobalPolitics(),
        getDailyLeaderboard(),
        getWallNotes(),
        getCoopReforms()
      ]);
      return res.status(200).json({ ok: true, cloud: hasCloudDb(), leaderboard, globalPolitics, dailyDate: todayDateKey(), dailyLeaderboard, wallNotes, coopReforms });
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const action = body.action;
    const rawUser = String(body.username || '').trim();
    const username = normalizeUser(rawUser);
    const password = String(body.password || '');

    if (action === 'register') {
      if (username.length < 3) {
        return res.status(400).json({ error: 'Usuário deve ter pelo menos 3 letras/números.' });
      }
      if (password.length < 4) {
        return res.status(400).json({ error: 'Senha deve ter pelo menos 4 caracteres.' });
      }
      const existing = await getUserRecord(username);
      if (existing) {
        return res.status(409).json({ error: 'Este nome de oficial já existe! Escolha outro ou faça Login.' });
      }
      const salt = crypto.randomBytes(8).toString('hex');
      const passHash = hashPassword(password, salt);
      const token = crypto.randomBytes(24).toString('hex');
      const boothNumber = await allocateUniqueBooth();
      const initialSave = body.save && typeof body.save === 'object' ? body.save : null;
      const record = {
        username,
        displayName: rawUser.slice(0, 20) || username,
        boothNumber,
        salt,
        passHash,
        token,
        save: initialSave,
        bestDay: initialSave ? Number(initialSave.day || 1) : 1,
        bestPrestige: initialSave ? Number(initialSave.prestigeLevel || 0) : 0,
        updatedAt: new Date().toISOString()
      };
      await saveUserRecord(username, record);
      return res.status(200).json({
        ok: true,
        cloud: hasCloudDb(),
        username: record.username,
        displayName: record.displayName,
        boothNumber: record.boothNumber,
        token,
        save: record.save
      });
    }

    if (action === 'login') {
      if (!username || !password) {
        return res.status(400).json({ error: 'Informe usuário e senha.' });
      }
      const record = await getUserRecord(username);
      if (!record) {
        return res.status(401).json({ error: 'Conta não encontrada. Clique em CADASTRAR para criar!' });
      }
      const checkHash = hashPassword(password, record.salt);
      if (checkHash !== record.passHash) {
        return res.status(401).json({ error: 'Senha incorreta!' });
      }
      if (!record.boothNumber) {
        record.boothNumber = await allocateUniqueBooth();
        await saveUserRecord(username, record);
      }
      return res.status(200).json({
        ok: true,
        cloud: hasCloudDb(),
        username: record.username,
        displayName: record.displayName,
        boothNumber: record.boothNumber,
        token: record.token,
        save: record.save || null
      });
    }

    if (action === 'save') {
      const token = String(body.token || '');
      if (!username || !token || !body.save) {
        return res.status(400).json({ error: 'Dados incompletos para salvar.' });
      }
      const record = await getUserRecord(username);
      if (!record || record.token !== token) {
        return res.status(401).json({ error: 'Sessão inválida.' });
      }
      record.save = body.save;
      record.bestDay = Math.max(Number(record.bestDay || 1), Number(body.save.day || 1));
      record.bestPrestige = Math.max(Number(record.bestPrestige || 0), Number(body.save.prestigeLevel || 0));
      record.updatedAt = new Date().toISOString();
      await saveUserRecord(username, record);
      return res.status(200).json({ ok: true, cloud: hasCloudDb() });
    }

    if (action === 'send_help') {
      const token = String(body.token || '');
      const targetUser = normalizeUser(body.targetUsername);
      const giftType = String(body.giftType || 'money');
      const allowedGifts = ['money', 'supplies', 'clean_heat', 'meds', 'prank_drunk', 'prank_inspector'];
      const isPrank = giftType === 'prank_drunk' || giftType === 'prank_inspector';
      if (!username || !token || !targetUser || !allowedGifts.includes(giftType)) {
        return res.status(400).json({ error: 'Dados inválidos para envio.' });
      }
      if (targetUser === username) {
        return res.status(400).json({ error: 'Você não pode enviar para si mesmo!' });
      }
      const sender = await getUserRecord(username);
      if (!sender || sender.token !== token) {
        return res.status(401).json({ error: 'Sessão inválida.' });
      }
      const senderPrestige = Math.max(Number(sender.bestPrestige || 0), Number((sender.save && sender.save.prestigeLevel) || 0));
      if (!isPrank && senderPrestige < 1) {
        return res.status(403).json({ error: 'Exige cargo de Prestígio (★P1+) para enviar ajuda VIP!' });
      }
      const target = await getUserRecord(targetUser);
      if (!target) {
        return res.status(404).json({ error: 'Jogador destinatário não encontrado.' });
      }
      const gift = {
        id: crypto.randomBytes(6).toString('hex'),
        fromName: sender.displayName || sender.username,
        fromBooth: sender.boothNumber || '04',
        fromPrestige: senderPrestige,
        giftType,
        sentAt: new Date().toISOString()
      };
      await pushGift(targetUser, gift);
      sender.helpsGiven = Number(sender.helpsGiven || 0) + 1;
      await saveUserRecord(username, sender);
      return res.status(200).json({ ok: true, helpsGiven: sender.helpsGiven });
    }

    if (action === 'claim_gifts') {
      const token = String(body.token || '');
      if (!username || !token) return res.status(400).json({ error: 'Dados incompletos.' });
      const record = await getUserRecord(username);
      if (!record || record.token !== token) return res.status(401).json({ error: 'Sessão inválida.' });
      const gifts = await popAllGifts(username);
      return res.status(200).json({ ok: true, gifts });
    }

    if (action === 'global_vote') {
      const choice = String(body.choice || '');
      if (!['minister', 'syndicate', 'rebels'].includes(choice)) {
        return res.status(400).json({ error: 'Candidato inválido.' });
      }
      if (!hasCloudDb()) {
        memGlobal.votes[choice] = (memGlobal.votes[choice] || 0) + 1;
      } else {
        await redisCmd(['HINCRBY', 'pr:global:votes', choice, 1]);
      }
      const globalPolitics = await getGlobalPolitics();
      return res.status(200).json({ ok: true, globalPolitics });
    }

    if (action === 'daily_score') {
      const dateKey = String(body.dateKey || todayDateKey()).slice(0, 10);
      const score = Math.max(0, Math.min(99999, Number(body.score || 0)));
      const correct = Math.max(0, Number(body.correct || 0));
      const playerName = String(body.displayName || username || 'Anônimo').slice(0, 20);
      const playerKey = username || (`anon_${playerName.toLowerCase().replace(/[^a-z0-9]/g, '')}`);
      const booth = String(body.boothNumber || '04').slice(0, 6);
      const entry = { username: playerName, boothNumber: booth, score, correct, updatedAt: new Date().toISOString() };
      const key = `pr:daily:${dateKey}`;
      if (!hasCloudDb()) {
        const cur = memDaily.get(key) || {};
        if (!cur[playerKey] || score >= cur[playerKey].score) cur[playerKey] = entry;
        memDaily.set(key, cur);
      } else {
        const prev = await redisCmd(['HGET', key, playerKey]);
        let prevScore = -1;
        try { prevScore = JSON.parse(prev).score; } catch (_) {}
        if (score >= prevScore) {
          await redisCmd(['HSET', key, playerKey, JSON.stringify(entry)]);
        }
      }
      const dailyLeaderboard = await getDailyLeaderboard(dateKey);
      return res.status(200).json({ ok: true, dailyDate: dateKey, dailyLeaderboard });
    }

    if (action === 'wall_post') {
      const text = String(body.text || '').trim().slice(0, 110);
      if (text.length < 3) return res.status(400).json({ error: 'Escreva um recado com pelo menos 3 caracteres.' });
      const note = {
        author: String(body.displayName || username || 'Anônimo').slice(0, 20),
        booth: String(body.boothNumber || '04').slice(0, 6),
        text,
        at: new Date().toISOString()
      };
      await pushWallNote(note);
      const wallNotes = await getWallNotes();
      return res.status(200).json({ ok: true, wallNotes });
    }

    if (action === 'coop_vote') {
      const reform = String(body.reform || '');
      if (!['tax_cut', 'double_arrest', 'free_ink'].includes(reform)) {
        return res.status(400).json({ error: 'Reforma global inválida.' });
      }
      if (!hasCloudDb()) {
        memCoopReforms[reform] = (memCoopReforms[reform] || 0) + 1;
      } else {
        await redisCmd(['HINCRBY', 'pr:coop:reforms', reform, 1]);
      }
      const coopReforms = await getCoopReforms();
      return res.status(200).json({ ok: true, coopReforms });
    }

    if (action === 'global_contrib') {
      const amount = Math.max(1, Math.min(5, Number(body.amount || 1)));
      if (!hasCloudDb()) {
        memGlobal.arrests += amount;
      } else {
        await redisCmd(['INCRBY', 'pr:global:arrests', amount]);
      }
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: 'Ação inválida.' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Erro interno no servidor de contas.' });
  }
};
