// ============================================================================
// PLEASE, REGISTER! ↔ FRONTEIRA DE FERRO — PONTE UNIFICADA DE CONTA, MOEDA E ARTE
// Compartilha conta logada, nº de guichê exclusivo, saldo único (R$) na nuvem
// e aplica o renderizador pixel-art de cidadãos (../js/portrait.js) na Fronteira.
// ============================================================================

(function () {
  var AUTH_KEY = 'pr_auth_session_v1';
  var SHARED_SAVE_KEY = 'pr_save_v1';
  var FRONTIER_LEGACY_KEY = 'fronteira_ferro_save_v1';
  var cloudSyncTimer = null;
  var portraitCache = {};

  function getAuthSession() {
    try {
      var raw = localStorage.getItem(AUTH_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function getBoothNumber() {
    var auth = getAuthSession();
    return (auth && auth.boothNumber) ? String(auth.boothNumber) : '04';
  }

  function getSharedSave() {
    try {
      var raw = localStorage.getItem(SHARED_SAVE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function syncCloud(payload) {
    var auth = getAuthSession();
    if (!auth || !auth.token || !auth.username) return;
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(function () {
      fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save',
          username: auth.username,
          token: auth.token,
          save: payload
        })
      }).catch(function () {});
    }, 500);
  }

  function saveUnifiedFrontier(frontierData) {
    if (!frontierData || typeof frontierData !== 'object') return;
    try {
      localStorage.setItem(FRONTIER_LEGACY_KEY, JSON.stringify(frontierData));
    } catch (e) {}

    var shared = getSharedSave() || { day: 1, money: 50 };
    shared.money = Number(frontierData.credits != null ? frontierData.credits : (shared.money || 50));
    shared.frontier = frontierData;
    try {
      localStorage.setItem(SHARED_SAVE_KEY, JSON.stringify(shared));
    } catch (e) {}
    syncCloud(shared);
    updateAccountBanner(shared.money);
  }

  function loadUnifiedFrontier() {
    var shared = getSharedSave();
    var legacy = null;
    try {
      var rawL = localStorage.getItem(FRONTIER_LEGACY_KEY);
      if (rawL) legacy = JSON.parse(rawL);
    } catch (e) {}

    var base = (shared && shared.frontier && shared.frontier.day >= 1)
      ? Object.assign({}, shared.frontier)
      : (legacy && legacy.day >= 1 ? Object.assign({}, legacy) : null);

    var sharedMoney = (shared && typeof shared.money === 'number') ? shared.money : null;
    if (base && sharedMoney !== null) {
      base.credits = sharedMoney;
    }
    return base;
  }

  function getSharedMoneyFallback(defaultVal) {
    var shared = getSharedSave();
    if (shared && typeof shared.money === 'number') return shared.money;
    return defaultVal != null ? defaultVal : 50;
  }

  function updateAccountBanner(moneyVal) {
    var auth = getAuthSession();
    var bNum = getBoothNumber();
    var bal = (typeof moneyVal === 'number') ? moneyVal : getSharedMoneyFallback(50);

    var sub = document.querySelector('.ministry-sub');
    if (sub) {
      sub.textContent = 'DIRETORIA GERAL DE CONTROLE FRONTEIRIÇO • GUICHÊ ' + bNum;
    }
    var banner = document.getElementById('pr-frontier-account-bar');
    if (banner) {
      var who = auth && (auth.displayName || auth.username)
        ? ('👤 ' + (auth.displayName || auth.username).toUpperCase() + ' · GUICHÊ #' + bNum)
        : ('👤 CONVIDADO · GUICHÊ #' + bNum + ' (Entre no Cartório p/ salvar na nuvem)');
      banner.innerHTML =
        '<span>' + who + '</span>' +
        '<span style="color:#ffd86b;font-weight:bold;">💰 SALDO UNIFICADO: R$ ' + bal + '</span>' +
        '<a href="../index.html" class="btn btn-secondary" style="padding:4px 10px;font-size:11px;text-decoration:none;">← VOLTAR AO CARTÓRIO (GUICHÊ ' + bNum + ')</a>';
    }
    document.title = 'FRONTEIRA DE FERRO — Kravóvia · Guichê ' + bNum;
  }

  // PRNG determinístico para que o mesmo cidadão tenha sempre o mesmo rosto pixel-art
  function hashSeed(str) {
    var s = String(str || 'KRV-1');
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function renderPixelPortraitHTML(personOrSeed, opts) {
    if (!window.PortraitRenderer || typeof window.PortraitRenderer.draw !== 'function') return null;
    try {
      var seedStr = 'CIT-1';
      var gender = 'M';
      var nervous = false;
      var uniform = false;

      if (personOrSeed && typeof personOrSeed === 'object') {
        seedStr = personOrSeed.portraitSeed || personOrSeed.seed || personOrSeed.name || personOrSeed.holderName || 'CIT-1';
        if (personOrSeed.gender) gender = String(personOrSeed.gender).toUpperCase().charAt(0) === 'F' ? 'F' : 'M';
        if (personOrSeed.nervous) nervous = true;
        if (personOrSeed.isOfficial) uniform = true;
      } else if (personOrSeed != null) {
        seedStr = String(personOrSeed);
      }
      if (opts && typeof opts === 'object') {
        if (opts.gender) gender = String(opts.gender).toUpperCase().charAt(0) === 'F' ? 'F' : 'M';
        if (opts.nervous !== undefined) nervous = Boolean(opts.nervous);
        if (opts.uniform !== undefined) uniform = Boolean(opts.uniform);
      }

      var cacheKey = seedStr + '|' + gender + '|' + (nervous ? 1 : 0) + '|' + (uniform ? 1 : 0);
      if (portraitCache[cacheKey]) return portraitCache[cacheKey];

      var origRand = Math.random;
      var appearance;
      try {
        Math.random = mulberry32(hashSeed(seedStr));
        appearance = window.PortraitRenderer.generateAppearance(gender, { isMobster: false });
      } finally {
        Math.random = origRand;
      }

      if (nervous) appearance.expression = 'nervous';
      if (uniform) {
        appearance.coat = { base: '#2b3b2c', dark: '#182219', accent: '#4d664f' };
        appearance.hat = { base: '#232e24', band: '#b8943a' };
        appearance.hatStyle = 'cap';
      }

      var canvas = document.createElement('canvas');
      canvas.width = 80;
      canvas.height = 80;
      window.PortraitRenderer.draw(canvas, appearance, { isPhoto: false });
      var dataUrl = canvas.toDataURL('image/png');
      var html = '<img src="' + dataUrl + '" alt="Cidadão de Kravóvia" class="pr-pixel-portrait" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block;" />';
      portraitCache[cacheKey] = html;
      return html;
    } catch (e) {
      return null;
    }
  }

  window.PRBridge = {
    getAuthSession: getAuthSession,
    getBoothNumber: getBoothNumber,
    getSharedMoneyFallback: getSharedMoneyFallback,
    saveUnifiedFrontier: saveUnifiedFrontier,
    loadUnifiedFrontier: loadUnifiedFrontier,
    updateAccountBanner: updateAccountBanner,
    renderPixelPortraitHTML: renderPixelPortraitHTML
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { updateAccountBanner(); });
  } else {
    updateAccountBanner();
  }
})();
