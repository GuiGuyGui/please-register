/* =====================================================================
 * FRONTEIRA DE FERRO — MINI-GAMES FORENSES (PARTE A: ferramentas 1–21)
 * Semanas 2 (Forense Documental), 3 (Inspeção Mecânica), 4 (Ciências & Física)
 * Expõe: window.FRONTIER_FORENSIC_GAMES_A
 * Contrato: cada entrada { id, mechanicType, instructions, referenceTitle,
 *   referenceLines[], mount(containerEl, ctx) -> cleanupFn }
 * Sem ES modules. Determinístico por rawCase.id + tool.id.
 * ===================================================================== */
(function (root) {
  'use strict';

  var HAS_DOM = typeof document !== 'undefined' && !!document.createElement;
  var W = 640, H = 360;

  /* ------------------------------------------------------------------
   * PRNG determinístico
   * ------------------------------------------------------------------ */
  function hashStr(str) {
    var h = 2166136261 >>> 0;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) >>> 0 : (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function makeRng(seedStr) {
    var a = hashStr(seedStr) || 1;
    var rng = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    rng.int = function (lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); };
    rng.float = function (lo, hi, dec) { var v = lo + rng() * (hi - lo); var p = Math.pow(10, dec == null ? 2 : dec); return Math.round(v * p) / p; };
    rng.pick = function (arr) { return arr && arr.length ? arr[Math.floor(rng() * arr.length)] : undefined; };
    rng.chance = function (p) { return rng() < p; };
    return rng;
  }

  /* ------------------------------------------------------------------
   * Utilidades
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function num(v, def) { var n = Number(v); return isFinite(n) && n > 0 ? n : def; }
  function fmt(n, d) { return Number(n).toFixed(d == null ? 1 : d).replace('.', ','); }
  function dist(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }

  function makeEl(tag, cls, attrs, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        if (k === 'style') e.style.cssText = attrs[k];
        else e.setAttribute(k, attrs[k]);
      }
    }
    if (html != null) e.innerHTML = html;
    return e;
  }

  function digitsOf(str) { return String(str || '').replace(/\D/g, ''); }

  /* ------------------------------------------------------------------
   * Leitura defensiva dos dados do caso
   * ------------------------------------------------------------------ */
  function readInfo(ctx) {
    ctx = ctx || {};
    var enc = ctx.encounter || {};
    var raw = ctx.rawCase || {};
    var drv = enc.driver || raw.driver || {};
    var veh = enc.vehicle || {};
    var rv = raw.vehicle || {};
    var docs = enc.documents || raw.documents || {};
    var passport = docs.passport || {};
    var registration = docs.registration || {};
    var license = docs.license || {};
    var manifest = docs.manifest || {};
    var comps = Array.isArray(raw.compartments) ? raw.compartments : (Array.isArray(enc.compartments) ? enc.compartments : []);
    var items = [];
    comps.forEach(function (c) {
      if (!c || !Array.isArray(c.items)) return;
      c.items.forEach(function (it) { if (it) items.push({ item: it, comp: c }); });
    });
    var typeRaw = String(veh.type || rv.type || registration.vehicleType || 'carro').toLowerCase();
    var kind = 'car';
    if (/moto/.test(typeRaw)) kind = 'moto';
    else if (/caminh|onibus|ônibus|truck|bus/.test(typeRaw)) kind = 'truck';
    else if (/furg|van|diplom|milit|ambul/.test(typeRaw)) kind = 'van';
    var caseId = raw.id || enc.id || enc.caseId || (passport.id || 'caso') ;
    return {
      caseId: String(caseId),
      name: drv.name || passport.holderName || registration.ownerName || 'TITULAR NÃO IDENTIFICADO',
      countryId: drv.countryId || passport.countryId || '',
      countryName: passport.countryName || drv.countryName || drv.countryId || '—',
      plate: veh.plate || registration.plate || 'KRV-0000',
      model: veh.name || rv.name || registration.vehicleModel || 'Veículo',
      colorName: veh.colorName || registration.colorName || 'Cinza',
      colorHex: veh.colorHex || '#6b6a5a',
      year: rv.year || registration.year || 1979,
      type: typeRaw,
      kind: kind,
      bodyStyle: rv.bodyStyle || registration.bodyStyle || 'sedan',
      scaleWeight: num(veh.scaleWeight, 0),
      declaredWeight: num(veh.declaredTotalWeight, 0),
      passport: passport,
      registration: registration,
      license: license,
      manifest: manifest,
      origin: enc.originCity || passport.city || '—',
      comps: comps,
      items: items,
      portraitSeed: passport.portraitSeed || drv.portraitSeed || drv.seed || null,
      driver: drv
    };
  }

  /* ------------------------------------------------------------------
   * Estilos (injetados uma vez)
   * ------------------------------------------------------------------ */
  var CSS = [
    '.fga-root{font-family:"Courier New",Courier,monospace;color:#e8dfc8;width:100%;user-select:none;-webkit-user-select:none;}',
    '.fga-stage{position:relative;width:100%;aspect-ratio:16/9;background:#1a1917;overflow:hidden;border:2px solid #3a3833;border-radius:6px;box-shadow:inset 0 0 40px rgba(0,0,0,.8);touch-action:none;}',
    '.fga-stage svg.fga-bg{position:absolute;left:0;top:0;width:100%;height:100%;}',
    '.fga-abs{position:absolute;box-sizing:border-box;}',
    '.fga-panel{margin-top:6px;background:#06140a;color:#5dff8a;border:2px solid #1f3a26;border-radius:5px;padding:6px 10px;min-height:58px;font-size:12px;line-height:1.45;text-shadow:0 0 4px rgba(93,255,138,.55);box-shadow:inset 0 0 18px rgba(0,0,0,.9);}',
    '.fga-panel .fga-row{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed rgba(93,255,138,.15);}',
    '.fga-panel .fga-row b{color:#b8ffcb;font-weight:normal;}',
    '.fga-panel .fga-warn{color:#ffd36b;text-shadow:0 0 4px rgba(255,211,107,.5);}',
    '.fga-panel .fga-dim{color:#2f8a4a;}',
    '.fga-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px;}',
    '.fga-btn{background:linear-gradient(#3b3631,#221f1b);color:#e8dfc8;border:1px solid #6b6255;border-radius:4px;padding:5px 10px;font-family:inherit;font-size:12px;cursor:pointer;letter-spacing:.5px;touch-action:none;}',
    '.fga-btn:hover{border-color:#c9b98f;}',
    '.fga-btn.fga-on{background:linear-gradient(#5a4a22,#2e2610);border-color:#e0b84a;color:#ffe9a8;}',
    '.fga-btn:disabled{opacity:.4;cursor:default;}',
    '.fga-range{flex:1;min-width:160px;accent-color:#c9a24a;}',
    '.fga-label{font-size:11px;color:#c9bfa5;letter-spacing:1px;}',
    '.fga-paper{background:#e8dfc8;color:#1a1917;border:1px solid #9c8f70;box-shadow:2px 3px 8px rgba(0,0,0,.6);}',
    '.fga-tag{position:absolute;font-size:10px;letter-spacing:1px;color:#c9bfa5;text-transform:uppercase;pointer-events:none;}',
    '.fga-drag{cursor:grab;touch-action:none;z-index:5;}',
    '.fga-drag:active{cursor:grabbing;}',
    '.fga-lens{border-radius:50%;border:6px solid #2b2824;box-shadow:0 0 0 2px #8a7b5c,0 6px 16px rgba(0,0,0,.7),inset 0 0 18px rgba(255,255,255,.25);overflow:hidden;background:rgba(232,223,200,.97);}',
    '.fga-hot{cursor:pointer;border-radius:50%;border:2px dashed rgba(232,223,200,.6);background:rgba(232,223,200,.08);}',
    '.fga-hot:hover{background:rgba(232,223,200,.2);}',
    '.fga-hot.fga-done{border-style:solid;border-color:#5dff8a;}',
    '.fga-micro{font-size:4px;letter-spacing:0;white-space:nowrap;overflow:hidden;color:#5b3a2a;opacity:.85;}',
    '.fga-telex{background:#efe6cf;color:#1a1917;font-size:12px;white-space:pre;overflow:hidden;padding:6px 8px;border-left:6px dotted #b7aa8a;border-right:6px dotted #b7aa8a;}',
    '.fga-key{width:34px;height:30px;padding:0;font-size:14px;}',
    '.fga-bubble{position:absolute;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffd0f4,#d0209a);opacity:.85;animation:fgaBub 1.2s ease-in infinite;pointer-events:none;}',
    '@keyframes fgaBub{0%{transform:translateY(0) scale(.4);opacity:0}30%{opacity:.9}100%{transform:translateY(-14px) scale(1);opacity:0}}',
    '@keyframes fgaBlink{50%{opacity:.25}}',
    '.fga-blink{animation:fgaBlink .8s steps(2) infinite;}',
    '.fga-canvas{position:absolute;left:0;top:0;width:100%;height:100%;}'
  ].join('\n');

  function injectStyles() {
    if (!HAS_DOM) return;
    if (document.getElementById('fg-styles-a')) return;
    var st = document.createElement('style');
    st.id = 'fg-styles-a';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------------
   * KIT — estrutura comum de cada mini-game
   * ------------------------------------------------------------------ */
  function kit(container, ctx, toolId) {
    injectStyles();
    ctx = ctx || {};
    var cleanups = [];
    var dead = false;
    var info = readInfo(ctx);
    var gt = ctx.groundTruth;
    var K = {
      ctx: ctx,
      info: info,
      isDefect: !!(gt && (gt.found || gt.alertLevel === 'critical')),
      isHint: !!(gt && gt.alertLevel === 'hint'),
      rng: makeRng(info.caseId + '|' + ((ctx.tool && ctx.tool.id) || toolId)),
      maxPct: 0
    };
    if (K.isDefect) K.isHint = false;

    var rootEl = makeEl('div', 'fga-root fga-' + toolId);
    var stage = makeEl('div', 'fga-stage');
    var controls = makeEl('div', 'fga-controls');
    var panel = makeEl('div', 'fga-panel');
    rootEl.appendChild(stage);
    rootEl.appendChild(controls);
    rootEl.appendChild(panel);
    if (container) { container.innerHTML = ''; container.appendChild(rootEl); }
    K.root = rootEl; K.stage = stage; K.controls = controls; K.panel = panel;

    K.on = function (target, ev, fn, opt) {
      if (!target || !target.addEventListener) return;
      target.addEventListener(ev, fn, opt);
      cleanups.push(function () { target.removeEventListener(ev, fn, opt); });
    };
    K.timeout = function (fn, ms) {
      var t = setTimeout(function () { if (!dead) fn(); }, ms);
      cleanups.push(function () { clearTimeout(t); });
      return t;
    };
    K.interval = function (fn, ms) {
      var t = setInterval(function () { if (!dead) fn(); }, ms);
      cleanups.push(function () { clearInterval(t); });
      return t;
    };
    K.loop = function (fn) {
      var id = 0, last = 0;
      var raf = root.requestAnimationFrame ? function (f) { return root.requestAnimationFrame(f); } : function (f) { return setTimeout(function () { f(Date.now()); }, 16); };
      var caf = root.cancelAnimationFrame ? function (i) { root.cancelAnimationFrame(i); } : function (i) { clearTimeout(i); };
      function step(ts) {
        if (dead) return;
        var dt = last ? Math.min(0.1, (ts - last) / 1000) : 0.016;
        last = ts;
        if (fn(dt, ts) === false) return;
        id = raf(step);
      }
      id = raf(step);
      cleanups.push(function () { caf(id); });
    };
    K.add = function (fn) { cleanups.push(fn); };
    K.sfx = function (name, arg) {
      var a = ctx.audio;
      try { if (a && typeof a[name] === 'function') a[name](arg); } catch (e) { /* áudio opcional */ }
    };
    K.mark = function (pct, msg) {
      pct = clamp(Math.round(pct), 0, 100);
      if (pct < K.maxPct) pct = K.maxPct;
      K.maxPct = pct;
      try { if (typeof ctx.markProgress === 'function') ctx.markProgress(pct, msg || ''); } catch (e) { /* noop */ }
    };
    K.track = function (total, labelFn) {
      var done = {};
      var count = 0;
      return {
        hit: function (key, msg) {
          if (done[key]) return false;
          done[key] = true; count++;
          var pct = Math.round(count / total * 100);
          K.mark(pct, msg || ((labelFn ? labelFn(count, total) : ('Etapas: ' + count + '/' + total))));
          return true;
        },
        has: function (key) { return !!done[key]; },
        count: function () { return count; }
      };
    };
    var revealed = {};
    K.reveal = function (type, payload) {
      if (revealed[type]) return;
      if (!(K.isDefect || K.isHint)) return;
      revealed[type] = true;
      try { if (typeof ctx.onSpecialReveal === 'function') ctx.onSpecialReveal(type, payload || {}); } catch (e) { /* noop */ }
    };
    K.toLocal = function (ev) {
      var r = stage.getBoundingClientRect();
      var w = r.width || W, h = r.height || H;
      return { x: (ev.clientX - r.left) / w * W, y: (ev.clientY - r.top) / h * H };
    };
    K.place = function (el, x, y, w, h) {
      if (x != null) el.style.left = (x / W * 100) + '%';
      if (y != null) el.style.top = (y / H * 100) + '%';
      if (w != null) el.style.width = (w / W * 100) + '%';
      if (h != null) el.style.height = (h / H * 100) + '%';
      return el;
    };
    K.abs = function (cls, x, y, w, h, html, parent) {
      var e = makeEl('div', 'fga-abs ' + (cls || ''), null, html);
      K.place(e, x, y, w, h);
      (parent || stage).appendChild(e);
      return e;
    };
    K.bg = function (svgInner) {
      var holder = makeEl('div', 'fga-abs', { style: 'left:0;top:0;width:100%;height:100%;pointer-events:none;' },
        '<svg class="fga-bg" viewBox="0 0 640 360" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + svgInner + '</svg>');
      stage.appendChild(holder);
      return holder;
    };
    K.button = function (label, onClick, cls) {
      var b = makeEl('button', 'fga-btn ' + (cls || ''), { type: 'button' }, label);
      controls.appendChild(b);
      if (onClick) K.on(b, 'click', function (ev) { ev.preventDefault(); onClick(ev, b); });
      return b;
    };
    K.slider = function (label, min, max, value, step, onInput) {
      var lab = makeEl('span', 'fga-label', null, esc(label));
      var r = makeEl('input', 'fga-range', { type: 'range', min: min, max: max, value: value, step: step || 1 });
      controls.appendChild(lab);
      controls.appendChild(r);
      K.on(r, 'input', function () { onInput(Number(r.value), r); });
      return r;
    };
    K.readout = function (rows, note) {
      var html = '';
      (rows || []).forEach(function (r) {
        if (typeof r === 'string') { html += '<div>' + r + '</div>'; return; }
        html += '<div class="fga-row"><span>' + esc(r[0]) + '</span><b' + (r[2] ? ' class="fga-warn"' : '') + '>' + esc(r[1]) + '</b></div>';
      });
      if (note) html += '<div class="fga-dim">' + note + '</div>';
      panel.innerHTML = html;
    };
    /* Arrastar com pointer events (mouse/toque). Posição = centro do elemento em coords 640x360 */
    K.drag = function (el, o) {
      o = o || {};
      var st = { x: o.x || 0, y: o.y || 0 };
      var w = o.w || 40, h = o.h || 40;
      var minX = o.minX != null ? o.minX : 0, maxX = o.maxX != null ? o.maxX : W;
      var minY = o.minY != null ? o.minY : 0, maxY = o.maxY != null ? o.maxY : H;
      var active = false, offX = 0, offY = 0, pid = null;
      el.classList.add('fga-drag');
      el.style.touchAction = 'none';
      function apply() {
        K.place(el, st.x - w / 2, st.y - h / 2, w, h);
      }
      function set(x, y, silent) {
        st.x = o.lockX ? st.x : clamp(x, minX, maxX);
        st.y = o.lockY ? st.y : clamp(y, minY, maxY);
        if (o.constrain) { var c = o.constrain(st.x, st.y); if (c) { st.x = c.x; st.y = c.y; } }
        apply();
        if (!silent && o.onMove) o.onMove(st.x, st.y);
      }
      K.on(el, 'pointerdown', function (ev) {
        ev.preventDefault();
        active = true; pid = ev.pointerId;
        try { el.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
        var p = K.toLocal(ev);
        offX = p.x - st.x; offY = p.y - st.y;
        if (o.onDown) o.onDown(st.x, st.y);
      });
      K.on(el, 'pointermove', function (ev) {
        if (!active || (pid != null && ev.pointerId !== pid)) return;
        var p = K.toLocal(ev);
        set(p.x - offX, p.y - offY);
      });
      function up(ev) {
        if (!active) return;
        active = false;
        try { el.releasePointerCapture(ev.pointerId); } catch (e) { /* noop */ }
        if (o.onUp) o.onUp(st.x, st.y);
      }
      K.on(el, 'pointerup', up);
      K.on(el, 'pointercancel', up);
      apply();
      return { set: set, get: function () { return { x: st.x, y: st.y }; }, isActive: function () { return active; } };
    };
    /* Segurar (press & hold) */
    K.hold = function (el, onStart, onEnd) {
      var down = false;
      el.style.touchAction = 'none';
      K.on(el, 'pointerdown', function (ev) { ev.preventDefault(); down = true; try { el.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ } onStart && onStart(); });
      function end() { if (!down) return; down = false; onEnd && onEnd(); }
      K.on(el, 'pointerup', end);
      K.on(el, 'pointercancel', end);
      K.on(el, 'lostpointercapture', end);
      return { isDown: function () { return down; } };
    };
    K.cleanup = function () {
      if (dead) return;
      dead = true;
      for (var i = cleanups.length - 1; i >= 0; i--) { try { cleanups[i](); } catch (e) { /* noop */ } }
      cleanups.length = 0;
      if (rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
    };
    K.mark(0, 'Aguardando manuseio do instrumento…');
    return K;
  }

  /* ------------------------------------------------------------------
   * Silhueta de veículo (SVG 640x360) — usada por várias mecânicas
   * ------------------------------------------------------------------ */
  function vehicleGeom(kind) {
    if (kind === 'moto') {
      return { wheels: [{ x: 220, y: 262, r: 42 }, { x: 440, y: 262, r: 42 }], body: { x: 210, y: 160, w: 240, h: 90 },
        engine: { x: 300, y: 210, w: 70, h: 45 }, cargo: { x: 380, y: 150, w: 80, h: 50 } };
    }
    if (kind === 'truck') {
      return { wheels: [{ x: 150, y: 262, r: 30 }, { x: 340, y: 262, r: 30 }, { x: 408, y: 262, r: 30 }, { x: 510, y: 262, r: 30 }],
        body: { x: 90, y: 88, w: 480, h: 160 }, engine: { x: 98, y: 180, w: 90, h: 60 }, cargo: { x: 215, y: 95, w: 345, h: 135 } };
    }
    if (kind === 'van') {
      return { wheels: [{ x: 190, y: 262, r: 32 }, { x: 450, y: 262, r: 32 }], body: { x: 110, y: 108, w: 420, h: 145 },
        engine: { x: 115, y: 185, w: 80, h: 55 }, cargo: { x: 280, y: 118, w: 240, h: 120 } };
    }
    return { wheels: [{ x: 200, y: 262, r: 32 }, { x: 440, y: 262, r: 32 }], body: { x: 120, y: 160, w: 400, h: 92 },
      engine: { x: 125, y: 175, w: 95, h: 55 }, cargo: { x: 430, y: 170, w: 85, h: 60 } };
  }

  function vehicleSVG(info, opts) {
    opts = opts || {};
    var kind = info.kind;
    var col = opts.mono ? (opts.mono) : (info.colorHex || '#6b6a5a');
    var stroke = opts.stroke || '#0d0c0b';
    var g = vehicleGeom(kind);
    var s = '';
    s += '<rect x="0" y="292" width="640" height="68" fill="#2a2724"/><line x1="0" y1="293" x2="640" y2="293" stroke="#4a4540" stroke-width="2"/>';
    if (kind === 'moto') {
      s += '<path d="M220 262 L300 190 L400 190 L440 262 M300 190 L280 160 L250 156 M400 190 L420 150" stroke="' + stroke + '" stroke-width="7" fill="none"/>';
      s += '<path d="M290 175 L410 175 L420 200 L300 205 Z" fill="' + col + '" stroke="' + stroke + '" stroke-width="3"/>';
      s += '<rect x="300" y="208" width="70" height="42" rx="6" fill="#3a3733" stroke="' + stroke + '" stroke-width="3"/>';
      s += '<rect x="380" y="150" width="80" height="45" rx="4" fill="' + col + '" stroke="' + stroke + '" stroke-width="3" opacity=".9"/>';
    } else if (kind === 'truck') {
      s += '<path d="M90 250 L90 150 L120 120 L200 120 L200 250 Z" fill="' + col + '" stroke="' + stroke + '" stroke-width="4"/>';
      s += '<rect x="118" y="132" width="70" height="40" fill="#9fb4b8" stroke="' + stroke + '" stroke-width="3" opacity=".75"/>';
      s += '<rect x="210" y="88" width="360" height="150" fill="' + col + '" stroke="' + stroke + '" stroke-width="4" opacity=".92"/>';
      for (var i = 1; i < 8; i++) s += '<line x1="' + (210 + i * 45) + '" y1="92" x2="' + (210 + i * 45) + '" y2="234" stroke="' + stroke + '" stroke-opacity=".35" stroke-width="2"/>';
      s += '<rect x="88" y="238" width="490" height="16" fill="#26231f" stroke="' + stroke + '" stroke-width="3"/>';
    } else if (kind === 'van') {
      s += '<path d="M110 252 L110 150 L150 108 L530 108 L530 252 Z" fill="' + col + '" stroke="' + stroke + '" stroke-width="4"/>';
      s += '<path d="M150 120 L200 120 L200 165 L122 165 Z" fill="#9fb4b8" stroke="' + stroke + '" stroke-width="3" opacity=".75"/>';
      s += '<line x1="270" y1="112" x2="270" y2="250" stroke="' + stroke + '" stroke-width="3"/>';
      s += '<line x1="420" y1="112" x2="420" y2="250" stroke="' + stroke + '" stroke-width="2" stroke-opacity=".5"/>';
    } else {
      s += '<path d="M120 252 L120 196 L170 168 L230 122 L400 122 L460 168 L520 180 L520 252 Z" fill="' + col + '" stroke="' + stroke + '" stroke-width="4"/>';
      s += '<path d="M240 132 L315 132 L315 166 L195 166 Z M325 132 L395 132 L440 166 L325 166 Z" fill="#9fb4b8" stroke="' + stroke + '" stroke-width="3" opacity=".75"/>';
      s += '<line x1="320" y1="168" x2="320" y2="248" stroke="' + stroke + '" stroke-width="2" stroke-opacity=".6"/>';
    }
    g.wheels.forEach(function (w) {
      s += '<circle cx="' + w.x + '" cy="' + w.y + '" r="' + w.r + '" fill="#141312" stroke="#000" stroke-width="3"/>';
      s += '<circle cx="' + w.x + '" cy="' + w.y + '" r="' + Math.round(w.r * 0.45) + '" fill="#6d6a64" stroke="#2b2925" stroke-width="2"/>';
    });
    if (!opts.noPlate) {
      s += '<rect x="' + (kind === 'truck' ? 520 : 470) + '" y="226" width="64" height="16" fill="#e8dfc8" stroke="#000"/>';
      s += '<text x="' + (kind === 'truck' ? 552 : 502) + '" y="238" font-size="10" font-family="Courier New" text-anchor="middle" fill="#111">' + esc(info.plate).slice(0, 9) + '</text>';
    }
    return s;
  }

  /* Assinatura procedural (path SVG) a partir do nome */
  function signaturePath(name, variant) {
    variant = variant || {};
    var r = makeRng('sig|' + name + '|' + (variant.seed || ''));
    var slant = variant.slant != null ? variant.slant : 0;
    var loop = variant.loop != null ? variant.loop : 1;
    var x = 14, base = 46;
    var d = 'M' + x + ' ' + base;
    var letters = String(name || 'X').replace(/[^A-Za-zÀ-ú ]/g, '').slice(0, 16);
    for (var i = 0; i < letters.length; i++) {
      var ch = letters.charCodeAt(i);
      if (letters[i] === ' ') { x += 10; d += ' M' + x + ' ' + base; continue; }
      var tall = (ch % 3 === 0) ? 30 * loop : 14 + (ch % 7) * loop;
      var w = 9 + (ch % 5);
      var jit = (r() - 0.5) * 3;
      var sx = slant * tall * 0.02;
      d += ' C' + (x + 2 + sx) + ' ' + (base - tall + jit) + ' ' + (x + w + sx) + ' ' + (base - tall + jit) + ' ' + (x + w * 0.6) + ' ' + (base - 2);
      if (ch % 4 === 0) d += ' C' + (x + w * 0.2) + ' ' + (base + 8 * loop) + ' ' + (x + w) + ' ' + (base + 10 * loop) + ' ' + (x + w + 2) + ' ' + base;
      x += w;
    }
    d += ' C' + (x + 10) + ' ' + (base + 4) + ' ' + (x + 30) + ' ' + (base - 6) + ' ' + (x + 50) + ' ' + (base - 2);
    return d;
  }

  var MICRO_OK = 'REPUBLICA•SUPREMA•KRAVOVIA•1985•';
  var MICRO_FAKE = 'REPUBLICA•FALS0•KRAV0VIA•9985•';
  var MICRO_HINT = 'REPUBL1CA•SUPREMA•KRAVOVlA•1985•';

  var G = {};


  /* ==================================================================
   * HELPERS GENÉRICOS DE MECÂNICA
   * ================================================================== */
  function noDom() { return function () {}; }
  function def(id, mechanicType, instructions, refTitle, refLines, mount) {
    G[id] = {
      id: id, mechanicType: mechanicType, instructions: instructions,
      referenceTitle: refTitle, referenceLines: refLines,
      mount: function (el, ctx) { if (!HAS_DOM) return noDom(); return mount(el, ctx || {}); }
    };
  }
  function last3(str) { var d = digitsOf(str); while (d.length < 3) d = '0' + d; return d.slice(-3); }
  function chassisOf(info, rng) {
    var reg = info.registration || {};
    var c = digitsOf(reg.chassis || reg.vin || reg.id || '') + digitsOf(info.plate);
    while (c.length < 10) c += String(rng.int(0, 9));
    return c.slice(0, 10);
  }

  /* ==================================================================
   * SEMANA 2 — FORENSE DOCUMENTAL
   * ================================================================== */

  /* 1. LUPA DE MICROIMPRESSÃO */
  def('micro_lens', 'Comparação Óptica com Lupa Arrastável',
    'Arraste a lupa sobre as 3 tarjas finas do documento. Leia o microtexto ampliado e compare com o padrão oficial.',
    'PADRÃO ESTATAL KRV-85 — MICROIMPRESSÃO',
    ['Microtexto oficial: REPUBLICA•SUPREMA•KRAVOVIA•1985•', 'Letras sem números trocados (0≠O, 1≠I)', 'Ano gravado: 1985', 'Todas as 3 tarjas devem ser idênticas'],
    function (el, ctx) {
      var K = kit(el, ctx, 'micro_lens'), I = K.info;
      var badRow = K.rng.int(0, 2);
      K.bg('<rect x="0" y="0" width="640" height="360" fill="#2b2620"/>');
      var doc = K.abs('fga-paper', 70, 30, 500, 300, '<div style="padding:10px 16px;font-size:13px;line-height:1.6">' +
        '<b style="letter-spacing:2px">REPÚBLICA SUPREMA DE KRAVÓVIA — PASSAPORTE</b><br>Titular: ' + esc(I.name) +
        '<br>Nº ' + esc(I.passport.id || '—') + '<br>Nacionalidade: ' + esc(I.countryName) + '</div>');
      var rowsY = [150, 205, 260];
      var texts = rowsY.map(function (y, i) {
        var t = MICRO_OK;
        if (i === badRow && K.isDefect) t = MICRO_FAKE;
        else if (i === badRow && K.isHint) t = MICRO_HINT;
        K.abs('', 90, y - 2, 460, 4, '', null).style.cssText += 'background:repeating-linear-gradient(90deg,#5b3a2a 0 2px,transparent 2px 3px);opacity:.7;';
        K.abs('fga-tag', 92, y - 18, 200, 12, 'TARJA ' + (i + 1));
        return t;
      });
      var tr = K.track(3, function (c) { return 'Tarjas examinadas: ' + c + '/3'; });
      var lens = K.abs('fga-lens', 0, 0, 120, 120, '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:13px;font-weight:bold;color:#5b3a2a;text-align:center;padding:6px;word-break:break-all"></div>');
      var inner = lens.firstChild;
      K.drag(lens, { x: 560, y: 80, w: 120, h: 120, onMove: function (x, y) {
        var hit = -1;
        rowsY.forEach(function (ry, i) { if (Math.abs(y - ry) < 22 && x > 100 && x < 560) hit = i; });
        if (hit < 0) { inner.innerHTML = '<span style="color:#8a7b5c">— papel —</span>'; return; }
        var t = texts[hit];
        var off = Math.floor(clamp((x - 100) / 460, 0, 1) * 12);
        inner.textContent = (t + t).slice(off, off + 18);
        K.readout([['Tarja sob a lente', 'Nº ' + (hit + 1)], ['Leitura ampliada (4x)', t]], 'Compare letra a letra com o padrão oficial.');
        if (tr.hit(hit)) K.sfx('playClick');
      } });
      K.readout([['Instrumento', 'Lupa de bancada 4x'], ['Estado', 'Arraste a lente até as tarjas']]);
      return K.cleanup;
    });

  /* 2. MEDIDOR DE GRAMATURA & FIBRAS */
  def('paper_gauge', 'Micrômetro de Rosca + Contra-Luz de Fibras',
    'Gire o micrômetro até a ponta encostar na folha e anote a gramatura. Depois acenda o contra-luz e conte as fibras de segurança.',
    'PADRÃO ESTATAL KRV-85 — PAPEL-MOEDA DOCUMENTAL',
    ['Gramatura oficial: 88 a 96 g/m²', 'Fibras: exatamente 3, cor carmim, onduladas', 'Fibras azuis ou retas = papel comercial', 'Papel sem fibras = cópia caseira'],
    function (el, ctx) {
      var K = kit(el, ctx, 'paper_gauge');
      var mode = K.rng.int(0, 2); // 0 gramatura, 1 fibras, 2 ambos
      var gsm = (K.isDefect && mode !== 1) ? K.rng.pick([58, 61, 128, 134]) : K.rng.int(89, 95);
      var fibers = 'ok';
      if (K.isDefect && mode !== 0) fibers = K.rng.pick(['none', 'blue']);
      if (K.isHint) gsm = K.rng.pick([86, 97]);
      var contact = K.rng.int(62, 78);
      K.bg('<rect width="640" height="360" fill="#23201c"/><rect x="60" y="150" width="520" height="14" fill="#e8dfc8" stroke="#9c8f70"/>' +
        '<text x="64" y="186" fill="#c9bfa5" font-size="11" font-family="Courier New">AMOSTRA: PÁGINA 3 DO PASSAPORTE</text>');
      var spindle = K.abs('', 300, 20, 40, 120, '');
      spindle.style.cssText += 'background:linear-gradient(90deg,#555,#bbb,#555);border:2px solid #111;border-radius:3px;';
      var gauge = K.abs('fga-panel', 400, 20, 200, 60, '');
      gauge.style.marginTop = '0';
      var light = K.abs('', 60, 120, 520, 75, '');
      light.style.cssText += 'display:none;background:radial-gradient(ellipse,#fff7d8,#e8dfc8 60%,#c9b98f);border:1px solid #9c8f70;';
      var fsvg = '<svg viewBox="0 0 520 75" width="100%" height="100%">';
      if (fibers === 'ok') for (var i = 0; i < 3; i++) fsvg += '<path d="M' + (60 + i * 160) + ' 20 q20 15 40 0 t40 0 t40 0" stroke="#b0182a" stroke-width="2" fill="none"/>';
      if (fibers === 'blue') for (var j = 0; j < 4; j++) fsvg += '<line x1="' + (40 + j * 120) + '" y1="' + (15 + j * 10) + '" x2="' + (120 + j * 120) + '" y2="' + (25 + j * 10) + '" stroke="#2a4fb0" stroke-width="2"/>';
      fsvg += '</svg>';
      light.innerHTML = fsvg;
      var measured = false, lit = false;
      function upd() { K.mark((measured ? 50 : 0) + (lit ? 50 : 0), measured && lit ? 'Medições concluídas' : 'Medições: ' + ((measured ? 1 : 0) + (lit ? 1 : 0)) + '/2'); }
      K.slider('ROSCA DO MICRÔMETRO', 0, 100, 0, 1, function (v) {
        K.place(spindle, 300, 20 + v * 0.3, 40, 120);
        if (v >= contact) {
          spindle.style.borderColor = '#e0b84a';
          gauge.innerHTML = '<div class="fga-row"><span>Espessura</span><b>' + fmt(gsm * 0.00105, 3) + ' mm</b></div><div class="fga-row"><span>Gramatura</span><b>' + gsm + ' g/m²</b></div>';
          if (!measured) { measured = true; K.sfx('playClick'); upd(); }
        } else { spindle.style.borderColor = '#111'; gauge.innerHTML = '<span class="fga-dim">Ponta solta… gire mais</span>'; }
      });
      K.button('💡 CONTRA-LUZ', function (e, b) {
        var on = light.style.display === 'none';
        light.style.display = on ? 'block' : 'none';
        b.classList.toggle('fga-on', on);
        K.sfx('playUV');
        if (on && !lit) { lit = true; upd(); }
        K.readout([['Contra-luz', on ? 'ACESA' : 'apagada'], ['Fibras visíveis', on ? (fibers === 'none' ? 'nenhuma' : (fibers === 'blue' ? '4 retas azuladas' : '3 onduladas carmim')) : '—']]);
      });
      gauge.innerHTML = '<span class="fga-dim">Ponta solta… gire a rosca</span>';
      K.readout([['Instrumento', 'Micrômetro Krasnaya 0–25 mm'], ['Tarefa', 'Medir + contra-luz']]);
      return K.cleanup;
    });

  /* 3. REAGENTE QUÍMICO DE TINTA */
  def('ink_reagent', 'Teste Químico com Cotonete de Solvente',
    'Arraste o cotonete embebido em reagente e solte-o sobre pelo menos 3 campos do documento. Observe a reação da tinta.',
    'PADRÃO ESTATAL KRV-85 — TINTA FERROGÁLICA',
    ['Tinta oficial reage virando SÉPIA estável', 'Borbulhar ou tom MAGENTA = solvente recente', 'Traço fantasma por baixo = rasura química', 'Teste no mínimo 3 campos'],
    function (el, ctx) {
      var K = kit(el, ctx, 'ink_reagent'), I = K.info;
      var p = I.passport;
      var fields = [['TITULAR', I.name], ['EMISSÃO', p.issueDate || '02/03/1983'], ['VALIDADE', p.expiryDate || '02/03/1988'], ['ÓRGÃO', 'MIN. INTERIOR / ' + (p.countryCode || 'KRV')]];
      var bad = K.isDefect ? K.rng.int(1, 2) : -1;
      K.bg('<rect width="640" height="360" fill="#2b2620"/>');
      K.abs('fga-paper', 40, 20, 440, 320, '');
      var boxes = fields.map(function (f, i) {
        var b = K.abs('', 60, 50 + i * 70, 400, 52, '<div style="font-size:10px;color:#6a5e48">' + f[0] + '</div><div class="v" style="font-size:16px;color:#1d2a52;font-weight:bold">' + esc(f[1]) + '</div>');
        b.style.borderBottom = '1px dashed #9c8f70';
        return b;
      });
      var tr = K.track(3, function (c) { return 'Campos testados: ' + c + '/3'; });
      var tested = {};
      var swab = K.abs('', 0, 0, 30, 90, '<svg viewBox="0 0 30 90" width="100%" height="100%"><rect x="13" y="20" width="4" height="70" fill="#e8e2d0" stroke="#666"/><ellipse cx="15" cy="14" rx="9" ry="13" fill="#f4d9ef" stroke="#a04a8a"/></svg>');
      var d = K.drag(swab, { x: 560, y: 180, w: 30, h: 90, onUp: function (x, y) {
        var tipY = y - 35;
        boxes.forEach(function (b, i) {
          var by = 50 + i * 70;
          if (x > 60 && x < 460 && tipY > by && tipY < by + 52 && !tested[i]) {
            tested[i] = true;
            var v = b.querySelector('.v');
            K.sfx('playPaper');
            if (i === bad) {
              for (var k = 0; k < 6; k++) { var bb = makeEl('div', 'fga-bubble', { style: 'left:' + (20 + k * 50) + 'px;top:28px;width:8px;height:8px;animation-delay:' + (k * 0.15) + 's' }); b.appendChild(bb); }
              K.timeout(function () { v.style.color = '#d0209a'; v.style.textShadow = '0 0 6px #ff5fd0'; v.innerHTML += ' <span style="color:#8a7b5c;text-decoration:line-through;font-size:12px;opacity:.7">' + esc(i === 1 ? '11/09/1979' : '04/04/1984') + '</span>'; }, 900);
            } else {
              K.timeout(function () { v.style.color = '#6b4a24'; }, 700);
            }
            tr.hit(i);
            K.readout([['Campo testado', fields[i][0]], ['Reação', 'aguarde 1 s e observe a cor…']]);
          }
        });
        d.set(560, 180, true);
      } });
      K.readout([['Reagente', 'Solvente oxálico Nº 4'], ['Uso', 'solte o cotonete sobre o campo']]);
      return K.cleanup;
    });

  /* 4. TELEX DO ARQUIVO CENTRAL */
  def('central_telex', 'Consulta por Telex + Comparação de Ficha',
    'Digite no teclado os 3 últimos dígitos do passaporte para autenticar. Leia a fita impressa e compare com os documentos do viajante.',
    'ARQUIVO CENTRAL DE KRAVOGRAD — PROTOCOLO TELEX',
    ['Situação válida: REGULAR', 'ROUBADO / CANCELADO / ÓBITO = documento inválido', 'Nome, placa e modelo devem coincidir com os papéis', 'Autenticação: 3 últimos dígitos do passaporte'],
    function (el, ctx) {
      var K = kit(el, ctx, 'central_telex'), I = K.info;
      var code = last3(I.passport.id || I.plate);
      var status = 'REGULAR', name = I.name, model = I.model, plate = I.plate;
      if (K.isDefect) {
        var v = K.rng.int(0, 3);
        if (v === 0) status = 'DOCUMENTO ROUBADO EM 1984';
        else if (v === 1) status = 'CANCELADO PELO MIN. INTERIOR';
        else if (v === 2) status = 'TITULAR FALECIDO (ÓBITO 1982)';
        else { var ln = (window.FRONTIER_WORLD && window.FRONTIER_WORLD.lastNames) || ['Volkov', 'Petrov']; name = String(I.name).split(' ')[0] + ' ' + K.rng.pick(ln); }
      }
      K.bg('<rect width="640" height="360" fill="#1e1c19"/>');
      K.abs('fga-paper', 20, 20, 250, 150, '<div style="padding:8px;font-size:12px;line-height:1.5"><b>PAPÉIS DO VIAJANTE</b><br>Titular: ' + esc(I.name) + '<br>Passaporte: <b>' + esc(I.passport.id || '—') + '</b><br>Placa: ' + esc(I.plate) + '<br>Modelo: ' + esc(I.model) + '</div>');
      var tape = K.abs('fga-telex', 290, 20, 330, 320, '');
      var disp = K.abs('fga-panel', 20, 185, 250, 40, '');
      disp.style.marginTop = '0';
      var typed = '';
      var keypad = K.abs('', 20, 235, 250, 110, '');
      var printed = false;
      function show() { disp.innerHTML = 'CÓDIGO: <b>' + (typed + '___').slice(0, 3) + '</b>'; }
      function print() {
        printed = true;
        var lines = ['>>> ARQUIVO CENTRAL KRV <<<', 'CONSULTA: ' + (I.passport.id || '—'), '------------------------', 'NOME....: ' + name, 'PLACA...: ' + plate, 'MODELO..: ' + model, 'SITUAÇÃO: ' + status, '------------------------', 'FIM DA TRANSMISSÃO'];
        var full = lines.join('\n'), i = 0;
        K.interval(function () {
          if (i > full.length) return;
          tape.textContent = full.slice(0, i); i += 2;
          if (i % 8 === 0) K.sfx('playClick');
          K.mark(40 + Math.round(i / full.length * 60), 'Recebendo fita…');
        }, 30);
      }
      for (var n = 0; n < 10; n++) (function (dg) {
        var b = makeEl('button', 'fga-btn fga-key', { type: 'button' }, String(dg));
        b.style.margin = '2px';
        keypad.appendChild(b);
        K.on(b, 'click', function () {
          if (printed) return;
          K.sfx('playClick');
          typed += dg; show();
          if (typed.length === 3) {
            if (typed === code) { disp.innerHTML = 'AUTENTICADO ✓'; K.mark(40, 'Autenticado'); print(); }
            else { disp.innerHTML = '<span class="fga-warn">CÓDIGO RECUSADO</span>'; typed = ''; K.timeout(show, 700); }
          }
        });
      })(n);
      show();
      tape.textContent = '(aguardando autenticação…)';
      return K.cleanup;
    });

  /* 5. COMPARADOR DE CALIGRAFIA */
  def('handwriting_check', 'Sobreposição de Assinaturas na Mesa de Luz',
    'Arraste as duas tiras translúcidas (CNH e Manifesto) e sobreponha-as à assinatura de referência do passaporte. Compare traço, inclinação e laços.',
    'PERÍCIA GRAFOTÉCNICA KRV-85',
    ['Inclinação idêntica (± 5°)', 'Laços inferiores na mesma altura', 'Comprimento total equivalente', 'Variações leves de tremor são naturais'],
    function (el, ctx) {
      var K = kit(el, ctx, 'handwriting_check'), I = K.info;
      var badStrip = K.isDefect ? K.rng.int(0, 1) : -1;
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="40" y="110" width="560" height="140" fill="#f7f0d8" opacity=".95"/>' +
        '<g opacity=".25">' + Array.apply(null, Array(12)).map(function (_, i) { return '<line x1="' + (40 + i * 48) + '" y1="110" x2="' + (40 + i * 48) + '" y2="250" stroke="#000"/>'; }).join('') + '</g>');
      var base = K.abs('', 170, 145, 300, 70, '<svg viewBox="0 0 300 70" width="100%" height="100%"><path d="' + signaturePath(I.name, {}) + '" stroke="#1d2a52" stroke-width="2.4" fill="none"/></svg>');
      K.abs('fga-tag', 46, 116, 300, 12, 'REFERÊNCIA — PASSAPORTE');
      var aligned = {};
      var tr = K.track(2, function (c) { return 'Tiras sobrepostas: ' + c + '/2'; });
      ['CNH', 'MANIFESTO'].forEach(function (lbl, i) {
        var variant = i === badStrip ? { seed: 'x', slant: 18, loop: 1.7 } : { seed: '', slant: 0, loop: 1 };
        var col = i === 0 ? '#b0182a' : '#1d7a3a';
        var s = K.abs('', 0, 0, 300, 70, '<div style="position:absolute;top:2px;left:4px;font-size:9px;color:' + col + '">' + lbl + '</div><svg viewBox="0 0 300 70" width="100%" height="100%"><path d="' + signaturePath(I.name, variant) + '" stroke="' + col + '" stroke-width="2" fill="none" opacity=".8"/></svg>');
        s.style.cssText += 'background:rgba(220,235,255,.18);border:1px solid rgba(255,255,255,.4);';
        K.drag(s, { x: 150 + i * 340, y: 300, w: 300, h: 70, onMove: function (x, y) {
          if (dist(x, y, 320, 180) < 14) { if (tr.hit(i)) K.sfx('playPaper'); }
        } });
      });
      K.readout([['Mesa de luz', 'LIGADA'], ['Dica', 'Alinhe cada tira exatamente sobre a referência']]);
      return K.cleanup;
    });

  /* 6. LEITOR DE RELEVO DE FOTO */
  def('photo_seam', 'Luz Rasante + Espátula na Foto 3x4',
    'Mova a luz rasante de 0° a 180° observando as sombras nas bordas da foto. Depois arraste a espátula até o canto inferior direito da foto.',
    'PADRÃO ESTATAL KRV-85 — FIXAÇÃO DE FOTO',
    ['Foto oficial é prensada a quente: sem degrau', 'Sombra uniforme em qualquer ângulo', 'Degrau grosso / brilho de cola = foto trocada', 'Canto não pode descolar'],
    function (el, ctx) {
      var K = kit(el, ctx, 'photo_seam'), I = K.info;
      var seamAngle = K.rng.int(40, 140);
      K.bg('<rect width="640" height="360" fill="#25221e"/>');
      K.abs('fga-paper', 90, 30, 460, 300, '<div style="padding:10px;font-size:12px">PASSAPORTE — ' + esc(I.name) + '</div>');
      var portrait = '';
      try { if (window.FRONTIER_WORLD && window.FRONTIER_WORLD.renderPortraitSVG) portrait = window.FRONTIER_WORLD.renderPortraitSVG(I.portraitSeed || I.name, {}); } catch (e) { portrait = ''; }
      var photo = K.abs('', 140, 80, 150, 190, portrait || '<div style="width:100%;height:100%;background:#9a9080"></div>');
      photo.style.cssText += 'border:1px solid #555;overflow:hidden;';
      var shadow = K.abs('', 140, 80, 150, 190, '');
      shadow.style.pointerEvents = 'none';
      var corner = K.abs('', 262, 242, 28, 28, '');
      corner.style.cssText += 'pointer-events:none;';
      var visited = {};
      var tr = { angle: 0, spat: false };
      function upd() { K.mark(Math.min(60, tr.angle * 10) + (tr.spat ? 40 : 0), 'Ângulos varridos: ' + tr.angle + '/6' + (tr.spat ? ' • canto testado' : '')); }
      K.slider('ÂNGULO DA LUZ', 0, 180, 0, 1, function (v) {
        var bucket = Math.floor(v / 30);
        if (!visited[bucket]) { visited[bucket] = true; tr.angle++; upd(); }
        var dx = Math.cos(v * Math.PI / 180) * 4, dy = Math.sin(v * Math.PI / 180) * 4;
        var near = Math.abs(v - seamAngle) < 14;
        var thick = (K.isDefect && near) ? 6 : ((K.isHint && near) ? 2.5 : 1);
        shadow.style.boxShadow = (dx * thick) + 'px ' + (dy * thick) + 'px ' + (thick * 2) + 'px rgba(0,0,0,' + (0.25 + thick * 0.08) + ')' + ((K.isDefect && near) ? ', inset 0 0 0 2px rgba(255,240,180,.6)' : '');
        K.readout([['Luz rasante', v + '°'], ['Sombra na borda', thick > 4 ? 'degrau espesso, reflexo vítreo' : (thick > 2 ? 'leve irregularidade' : 'fina e uniforme')]]);
      });
      var spat = K.abs('', 0, 0, 70, 18, '<div style="width:100%;height:100%;background:linear-gradient(#ddd,#888);clip-path:polygon(0 30%,80% 30%,100% 50%,80% 70%,0 70%);"></div>');
      K.drag(spat, { x: 470, y: 300, w: 70, h: 18, onMove: function (x, y) {
        if (!tr.spat && dist(x - 30, y, 290, 270) < 16) {
          tr.spat = true; K.sfx('playPaper');
          if (K.isDefect) corner.innerHTML = '<div style="width:100%;height:100%;background:linear-gradient(135deg,transparent 45%,#c9b38a 46%);"></div><div style="position:absolute;right:2px;bottom:2px;width:14px;height:14px;background:#6b5a48;"></div>';
          else corner.innerHTML = '<div style="width:100%;height:100%;outline:1px solid rgba(0,0,0,.2)"></div>';
          K.readout([['Espátula no canto', K.isDefect ? 'canto levanta — outra foto por baixo' : 'canto firme, prensado']]);
          upd();
        }
      } });
      K.readout([['Instrumento', 'Lâmpada rasante + espátula'], ['Tarefa', 'varra 6 faixas de ângulo e teste o canto']]);
      return K.cleanup;
    });

  /* 7. DECALQUE A GRAFITE DO CHASSI (VIN) */
  def('vin_mirror', 'Raspagem a Grafite do Número do Chassi',
    'Esfregue repetidamente o papel vegetal sobre a chapa engraxada do motor para decalcar os 10 dígitos gravados. Compare com o chassi do CRLV.',
    'DETRAN ESTATAL — GRAVAÇÃO DE CHASSI',
    ['Os 10 dígitos devem ser IDÊNTICOS ao CRLV', 'Dígitos alinhados e de mesma profundidade', 'Dígito torto ou duplo = remarcação', 'Chassi divergente = veículo clonado'],
    function (el, ctx) {
      var K = kit(el, ctx, 'vin_mirror'), I = K.info;
      var crlv = chassisOf(I, K.rng);
      var engraved = crlv.split('');
      var badIdx = [];
      if (K.isDefect) { badIdx = [K.rng.int(1, 4), K.rng.int(5, 9)]; badIdx.forEach(function (i) { engraved[i] = String((+engraved[i] + K.rng.int(1, 8)) % 10); }); }
      else if (K.isHint) badIdx = [K.rng.int(0, 9)];
      K.bg('<rect width="640" height="360" fill="#1b1a17"/><rect x="60" y="150" width="520" height="110" rx="6" fill="#55524b" stroke="#222" stroke-width="3"/>');
      K.abs('fga-paper', 60, 20, 520, 50, '<div style="padding:6px 10px;font-size:14px">CRLV — CHASSI REGISTRADO: <b style="letter-spacing:4px">' + crlv + '</b></div>');
      var digitsHtml = engraved.map(function (d, i) {
        var tilt = badIdx.indexOf(i) >= 0 ? 'transform:rotate(' + (K.isDefect ? 9 : 3) + 'deg) translateY(' + (K.isDefect ? 3 : 1) + 'px);' + (K.isDefect ? 'text-shadow:3px 0 0 rgba(30,30,30,.6);' : '') : '';
        return '<span style="display:inline-block;width:44px;text-align:center;' + tilt + '">' + d + '</span>';
      }).join('');
      K.abs('', 80, 170, 480, 70, '<div style="font-size:46px;font-weight:bold;color:#2a2a2a;font-family:Courier New">' + digitsHtml + '</div>');
      var cv = makeEl('canvas', 'fga-canvas', { width: 640, height: 360 });
      K.stage.appendChild(cv);
      var g = cv.getContext('2d');
      g.fillStyle = '#e8dfc8'; g.fillRect(60, 150, 520, 110);
      g.fillStyle = 'rgba(20,18,12,.55)';
      for (var i = 0; i < 400; i++) g.fillRect(60 + K.rng() * 520, 150 + K.rng() * 110, 6, 2);
      g.globalCompositeOperation = 'destination-out';
      var cells = {}, total = 26 * 5, cleared = 0, down = false;
      function rub(ev) {
        var p = K.toLocal(ev);
        g.beginPath(); g.arc(p.x, p.y, 16, 0, Math.PI * 2); g.fill();
        var cx = Math.floor((p.x - 60) / 20), cy = Math.floor((p.y - 150) / 22);
        if (cx >= 0 && cx < 26 && cy >= 0 && cy < 5 && !cells[cx + ':' + cy]) { cells[cx + ':' + cy] = 1; cleared++; }
        var pct = Math.min(100, Math.round(cleared / (total * 0.7) * 100));
        K.mark(pct, 'Decalque: ' + pct + '%');
      }
      K.on(cv, 'pointerdown', function (ev) { down = true; ev.preventDefault(); try { cv.setPointerCapture(ev.pointerId); } catch (e) {} rub(ev); });
      K.on(cv, 'pointermove', function (ev) { if (down) rub(ev); });
      K.on(cv, 'pointerup', function () { down = false; K.sfx('playPaper'); });
      cv.style.touchAction = 'none'; cv.style.cursor = 'crosshair';
      K.readout([['Ferramenta', 'Grafite 6B + papel vegetal'], ['Tarefa', 'esfregue sobre a chapa até revelar os 10 dígitos']]);
      return K.cleanup;
    });


  /* Helper: pontos de sondagem (clique ou segurar) */
  function spots(K, list, opts) {
    opts = opts || {};
    var tr = K.track(list.length, opts.label);
    list.forEach(function (s, i) {
      var r = s.r || 22;
      var e = K.abs('fga-hot', s.x - r, s.y - r, r * 2, r * 2, '<div style="font-size:10px;text-align:center;margin-top:' + (r - 6) + 'px;color:#e8dfc8;pointer-events:none">' + (s.tag || (i + 1)) + '</div>');
      function done() {
        e.classList.add('fga-done');
        tr.hit(i);
        if (opts.onRead) opts.onRead(i, e);
      }
      if (opts.holdMs) {
        var t = null, fillEl = makeEl('div', '', { style: 'position:absolute;left:0;bottom:0;width:100%;height:0;background:rgba(93,255,138,.35);border-radius:50%;pointer-events:none' });
        e.appendChild(fillEl);
        var start = 0;
        K.hold(e, function () {
          start = Date.now();
          if (opts.onHoldStart) opts.onHoldStart(i, e);
          t = setInterval(function () {
            var f = Math.min(1, (Date.now() - start) / opts.holdMs);
            fillEl.style.height = (f * 100) + '%';
            if (opts.onHoldTick) opts.onHoldTick(i, f, e);
            if (f >= 1) { clearInterval(t); t = null; done(); }
          }, 40);
        }, function () { if (t) { clearInterval(t); t = null; fillEl.style.height = '0'; if (opts.onHoldAbort) opts.onHoldAbort(i); } });
        K.add(function () { if (t) clearInterval(t); });
      } else {
        K.on(e, 'click', function () { done(); });
      }
    });
    return tr;
  }

  /* Helper: lanterna/sonda arrastável que revela zonas */
  function scanner(K, o) {
    var tr = K.track(o.zones.length, o.label);
    var probe = K.abs(o.cls || 'fga-lens', 0, 0, o.size, o.size, o.html || '');
    K.drag(probe, { x: o.startX || 600, y: o.startY || 40, w: o.size, h: o.size, onMove: function (x, y) {
      var hit = -1;
      o.zones.forEach(function (z, i) { if (x > z.x && x < z.x + z.w && y > z.y && y < z.y + z.h) hit = i; });
      if (o.onMove) o.onMove(x, y, hit, probe);
      if (hit >= 0) tr.hit(hit);
    } });
    return { tr: tr, probe: probe };
  }

  /* ==================================================================
   * SEMANA 3 — INSPEÇÃO MECÂNICA
   * ================================================================== */

  /* 8. ESPELHO TELESCÓPICO DE CHASSI */
  def('underbody_mirror', 'Varredura Iluminada sob o Chassi',
    'O chassi está no escuro. Arraste o espelho com lanterna pelas 4 zonas (eixo dianteiro, cárter, cardã, eixo traseiro) e observe o que está preso ali.',
    'MANUAL DE CHASSI — FÁBRICA ESTATAL',
    ['Chassi limpo: graxa velha uniforme, poeira', 'Solda brilhante e recente = modificação', 'Pacotes, fita ou ímãs = carga oculta', 'Varra as 4 zonas'],
    function (el, ctx) {
      var K = kit(el, ctx, 'underbody_mirror');
      var zones = [{ x: 40, y: 100, w: 130, h: 160, n: 'EIXO DIANTEIRO' }, { x: 180, y: 100, w: 130, h: 160, n: 'CÁRTER' }, { x: 320, y: 100, w: 130, h: 160, n: 'CARDÃ' }, { x: 460, y: 100, w: 140, h: 160, n: 'EIXO TRASEIRO' }];
      var badZ = K.rng.int(0, 3);
      var art = '<rect width="640" height="360" fill="#151412"/><rect x="30" y="150" width="580" height="22" fill="#3a3732"/><rect x="30" y="200" width="580" height="22" fill="#3a3732"/>' +
        '<rect x="90" y="110" width="20" height="150" fill="#2d2a26"/><rect x="520" y="110" width="20" height="150" fill="#2d2a26"/><rect x="200" y="130" width="90" height="70" rx="8" fill="#2a2723"/>' +
        '<rect x="320" y="176" width="140" height="10" fill="#4a4640"/><path d="M40 260 Q300 280 600 255" stroke="#4a3c30" stroke-width="10" fill="none"/>';
      var z = zones[badZ];
      if (K.isDefect) art += '<rect x="' + (z.x + 30) + '" y="' + (z.y + 50) + '" width="70" height="40" fill="#6b5a3a" stroke="#c9a24a" stroke-width="2"/><text x="' + (z.x + 35) + '" y="' + (z.y + 75) + '" font-size="10" fill="#1a1917">FITA</text><circle cx="' + (z.x + 36) + '" cy="' + (z.y + 52) + '" r="5" fill="#999"/><circle cx="' + (z.x + 94) + '" cy="' + (z.y + 52) + '" r="5" fill="#999"/><line x1="' + (z.x + 20) + '" y1="' + (z.y + 100) + '" x2="' + (z.x + 110) + '" y2="' + (z.y + 100) + '" stroke="#e8e0c0" stroke-width="3"/>';
      else if (K.isHint) art += '<line x1="' + (z.x + 20) + '" y1="' + (z.y + 100) + '" x2="' + (z.x + 110) + '" y2="' + (z.y + 100) + '" stroke="#bdb59a" stroke-width="2"/>';
      zones.forEach(function (q) { art += '<text x="' + (q.x + 6) + '" y="' + (q.y + 154) + '" font-size="10" fill="#8a7b5c">' + q.n + '</text>'; });
      K.bg(art);
      var dark = K.abs('', 0, 0, 640, 360, '');
      dark.style.pointerEvents = 'none';
      scanner(K, { zones: zones, size: 70, html: '', cls: '', label: function (c) { return 'Zonas inspecionadas: ' + c + '/4'; }, onMove: function (x, y, hit, probe) {
        var px = x / 640 * 100, py = y / 360 * 100;
        dark.style.background = 'radial-gradient(circle at ' + px + '% ' + py + '%, transparent 0, transparent 70px, rgba(0,0,0,.96) 82px)';
        if (hit >= 0) K.readout([['Zona iluminada', zones[hit].n]], 'Observe o reflexo no espelho.');
      } }).probe.style.cssText += 'border:3px solid #c9bfa5;border-radius:50%;';
      dark.style.background = 'rgba(0,0,0,.96)';
      K.readout([['Instrumento', 'Espelho telescópico + lanterna'], ['Tarefa', 'varra as 4 zonas']]);
      return K.cleanup;
    });

  /* 9. SONDA DE TANQUE */
  def('fuel_dipstick', 'Vareta Graduada no Tanque de Combustível',
    'Arraste a vareta para dentro do bocal até ela parar. Compare a profundidade alcançada com a profundidade oficial do tanque.',
    'FICHA TÉCNICA DO TANQUE',
    ['Profundidade oficial: 60 cm', 'Vareta deve sair molhada até o nível do marcador', 'Parada seca antes de 60 cm = fundo duplo', 'Som metálico seco = objeto submerso'],
    function (el, ctx) {
      var K = kit(el, ctx, 'fuel_dipstick');
      var depth = K.isDefect ? K.rng.int(26, 33) : (K.isHint ? 57 : 60);
      var fuel = K.rng.int(25, 45);
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="200" y="80" width="240" height="260" fill="#3c3933" stroke="#111" stroke-width="3"/><rect x="300" y="60" width="40" height="30" fill="#55524b" stroke="#111"/>' +
        '<rect x="202" y="' + (340 - fuel * 4.3) + '" width="236" height="' + (fuel * 4.3) + '" fill="rgba(130,110,40,.35)"/>' +
        (K.isDefect ? '<rect x="202" y="' + (80 + depth * 4.3) + '" width="236" height="6" fill="#777"/>' : '') +
        '<text x="460" y="100" fill="#c9bfa5" font-size="11" font-family="Courier New">PAINEL: TANQUE ' + (fuel > 35 ? '3/4' : '1/2') + '</text>');
      var stickH = 280;
      var stick = K.abs('', 0, 0, 14, stickH, '<svg viewBox="0 0 14 280" width="100%" height="100%"><rect x="2" y="0" width="10" height="280" fill="#c8c2b2" stroke="#333"/>' +
        Array.apply(null, Array(14)).map(function (_, i) { return '<line x1="2" y1="' + (20 + i * 20) + '" x2="12" y2="' + (20 + i * 20) + '" stroke="#333"/>'; }).join('') + '<rect class="wet" x="2" y="280" width="10" height="0" fill="rgba(140,110,30,.7)"/></svg>');
      var wet = stick.querySelector('.wet');
      var bottom = 80 + depth * 4.3;
      var hitOnce = false;
      K.drag(stick, { x: 320, y: -60, w: 14, h: stickH, lockX: true, minY: -120, maxY: bottom - stickH / 2, onMove: function (x, y) {
        var tip = y + stickH / 2;
        var cm = clamp(Math.round((tip - 80) / 4.3), 0, 99);
        K.mark(clamp(cm / depth * 100, 0, 100), 'Vareta: ' + cm + ' cm');
        if (tip >= bottom - 1 && !hitOnce) {
          hitOnce = true;
          K.sfx(K.isDefect ? 'playCrowbar' : 'playClick');
          var wetLen = Math.max(0, tip - (340 - fuel * 4.3));
          wet.setAttribute('y', 280 - wetLen); wet.setAttribute('height', wetLen);
          K.readout([['Profundidade atingida', cm + ' cm'], ['Som no fundo', K.isDefect ? 'TOC seco e metálico' : 'baque abafado no líquido'], ['Molhada até', Math.round(wetLen / 4.3) + ' cm']]);
        }
      } });
      K.readout([['Instrumento', 'Vareta de latão 0–70 cm'], ['Tarefa', 'empurre até o fundo']]);
      return K.cleanup;
    });

  /* 10. MARTELO ACÚSTICO DE PNEUS */
  def('tire_thumper', 'Percussão Acústica em Cada Pneu',
    'Clique para bater o martelo em cada pneu (incluindo o estepe). Leia a frequência do som e a pressão; compare com a faixa oficial.',
    'TABELA DE PNEUS — RODOVIÁRIA KRV',
    ['Pneu com ar: som oco 105–118 Hz', 'Pressão normal: 28–34 PSI', 'Som abafado < 50 Hz = pneu maciço/recheado', 'Teste TODOS os pneus'],
    function (el, ctx) {
      var K = kit(el, ctx, 'tire_thumper'), I = K.info;
      var n = I.kind === 'moto' ? 3 : (I.kind === 'truck' ? 7 : 5);
      var bad = K.rng.int(0, n - 1);
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="0" y="300" width="640" height="60" fill="#2a2724"/>');
      var wave = K.abs('fga-panel', 20, 20, 600, 80, '<svg viewBox="0 0 600 80" width="100%" height="100%"><polyline class="w" points="0,40 600,40" stroke="#5dff8a" fill="none" stroke-width="2"/></svg>');
      wave.style.marginTop = '0';
      var pl = wave.querySelector('.w');
      var list = [];
      for (var i = 0; i < n; i++) list.push({ x: 60 + i * (520 / (n - 1 || 1)), y: 230, r: 34, tag: i === n - 1 ? 'ESTEPE' : 'PNEU ' + (i + 1) });
      var art = '';
      list.forEach(function (s) { art += '<circle cx="' + s.x + '" cy="' + s.y + '" r="32" fill="#141312" stroke="#000" stroke-width="3"/><circle cx="' + s.x + '" cy="' + s.y + '" r="12" fill="#6d6a64"/>'; });
      K.bg(art);
      spots(K, list, { label: function (c) { return 'Pneus testados: ' + c + '/' + n; }, onRead: function (i) {
        var solid = (i === bad) && K.isDefect;
        var hz = solid ? K.rng.int(28, 36) : K.rng.int(105, 118);
        var psi = solid ? '—' : K.rng.int(29, 33);
        var pts = [];
        for (var x = 0; x <= 600; x += 6) { var amp = solid ? 8 * Math.exp(-x / 60) : 32 * Math.exp(-x / 300); pts.push(x + ',' + (40 + Math.sin(x * hz / 900) * amp).toFixed(1)); }
        pl.setAttribute('points', pts.join(' '));
        K.sfx(solid ? 'playCrowbar' : 'playClick');
        K.readout([['Pneu', list[i].tag], ['Frequência', hz + ' Hz'], ['Pressão', psi + ' PSI'], ['Rebote', solid ? 'nulo' : 'elástico']]);
      } });
      K.readout([['Instrumento', 'Martelo de borracha + microfone'], ['Tarefa', 'bata em todos os pneus']]);
      return K.cleanup;
    });

  /* 11. ENDOSCÓPIO */
  def('boroscope', 'Câmera Endoscópica com Ajuste de Foco',
    'Escolha uma cavidade, insira a fibra e ajuste o foco até a imagem ficar nítida. Examine as 3 cavidades sem arrombar nada.',
    'CÂMERA DE FIBRA ÓPTICA — MANUAL',
    ['Imagem nítida apenas na faixa focal correta', 'Cavidade limpa: forro, espuma, fiação', 'Volumes embrulhados = carga não declarada', 'Não exige arrombamento (sem multa)'],
    function (el, ctx) {
      var K = kit(el, ctx, 'boroscope'), I = K.info;
      var cav = ['PORTA / PAINEL', 'COMPARTIMENTO TRANCADO', 'CAIXA LACRADA'];
      var hidden = I.items.filter(function (x) { return x.comp.hidden || x.comp.locked || x.item.inSealedCrate; }).map(function (x) { return (x.item.icon || '📦') + ' ' + (x.item.name || 'volume'); });
      var badC = K.rng.int(0, 2);
      var focusTarget = K.rng.int(35, 75);
      var cur = -1, focus = 0;
      var view = K.abs('', 170, 20, 300, 300, '');
      view.style.cssText += 'border-radius:50%;background:#031a08;border:8px solid #222;box-shadow:0 0 0 3px #555, inset 0 0 40px #000;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;color:#5dff8a;font-size:15px;padding:30px;box-sizing:border-box;';
      var tr = K.track(3, function (c) { return 'Cavidades nítidas: ' + c + '/3'; });
      function render() {
        if (cur < 0) { view.innerHTML = 'SELECIONE UMA CAVIDADE'; return; }
        var blur = Math.abs(focus - focusTarget) / 6;
        var content;
        if ((K.isDefect || K.isHint) && cur === badC) content = '<div style="font-size:32px">📦📦</div>' + esc(hidden.slice(0, 2).join(' • ') || 'volumes embrulhados em lona');
        else content = '<div style="font-size:28px">〰️</div>' + ['fiação e espuma velha', 'ferramentas comuns e trapos', 'peças agrícolas oleadas'][cur];
        view.innerHTML = '<div style="filter:blur(' + blur.toFixed(1) + 'px)">' + content + '</div>';
        if (blur < 1.2) {
          if (tr.hit(cur)) K.sfx('playClick');
          if ((K.isDefect || K.isHint) && cur === badC) K.reveal('boroscope_peek', { items: hidden });
        }
        K.readout([['Cavidade', cav[cur]], ['Foco', focus + ' / nitidez ' + (blur < 1.2 ? 'ÓTIMA' : 'baixa')]]);
      }
      cav.forEach(function (c, i) { K.button(c, function (e, b) { cur = i; K.controls.querySelectorAll('.fga-btn').forEach(function (x) { x.classList.remove('fga-on'); }); b.classList.add('fga-on'); K.sfx('playXray'); render(); }); });
      K.slider('FOCO', 0, 100, 0, 1, function (v) { focus = v; render(); });
      render();
      return K.cleanup;
    });

  /* 12. MICRÔMETRO DE PINTURA */
  def('paint_meter', 'Medição Magnética de Espessura em 5 Painéis',
    'Encoste a sonda (clique) nos 5 painéis da carroceria. Anote a espessura em µm e a cor do primer revelada.',
    'PINTURA DE FÁBRICA — PADRÃO KRV',
    ['Pintura original: 98 a 132 µm', 'Primer da mesma cor do veículo', 'Acima de 250 µm = repintura', 'Cor diferente por baixo = cor adulterada'],
    function (el, ctx) {
      var K = kit(el, ctx, 'paint_meter'), I = K.info;
      var badPanels = [];
      if (K.isDefect) { badPanels = [K.rng.int(0, 1), K.rng.int(2, 4)]; }
      var oldColor = K.rng.pick(['#b33030', '#cc9f2e', '#e2dfd4', '#396f9c']);
      K.bg(vehicleSVG(I));
      var g = vehicleGeom(I.kind);
      var list = [{ x: g.engine.x + 40, y: g.body.y + 20, tag: 'CAPÔ' }, { x: g.body.x + g.body.w - 40, y: g.body.y + 25, tag: 'TRASEIRA' }, { x: g.body.x + g.body.w * 0.45, y: g.body.y + g.body.h - 25, tag: 'PORTA' }, { x: g.body.x + 30, y: g.body.y + g.body.h - 20, tag: 'PARA-LAMA' }, { x: g.body.x + g.body.w * 0.55, y: g.body.y + 5, tag: 'TETO' }];
      spots(K, list, { label: function (c) { return 'Painéis medidos: ' + c + '/5'; }, onRead: function (i, e) {
        var bad = badPanels.indexOf(i) >= 0;
        var um = bad ? K.rng.int(310, 440) : (K.isHint && i === 2 ? 168 : K.rng.int(98, 132));
        var col = bad ? oldColor : I.colorHex;
        e.style.background = col;
        K.sfx('playClick');
        var names = { '#b33030': 'vermelho', '#cc9f2e': 'amarelo', '#e2dfd4': 'branco', '#396f9c': 'azul' };
        K.readout([['Painel', list[i].tag], ['Espessura', um + ' µm'], ['Primer revelado', bad ? (names[oldColor] || 'outra cor') : String(I.colorName).toLowerCase()]]);
      } });
      K.readout([['Instrumento', 'Medidor magnético Elkometr-2'], ['Cor registrada no CRLV', I.colorName]]);
      return K.cleanup;
    });

  /* 13. ANALISADOR DE ESCAPAMENTO */
  def('exhaust_probe', 'Coleta de Gases Mantendo a Rotação',
    'Segure o botão ACELERADOR para manter o ponteiro entre 2.600 e 3.400 RPM. Fora da faixa a coleta para. Ao completar, leia o papel-filtro.',
    'ANALISADOR DE GASES — NORMA KRV-85',
    ['Fuligem cinza-escura = diesel/gasolina civil', 'Fuligem azul-esverdeada = querosene militar', 'Contrapressão normal: 12–20 kPa', 'Acima de 60 kPa = obstrução no silenciador'],
    function (el, ctx) {
      var K = kit(el, ctx, 'exhaust_probe');
      var mode = K.rng.int(0, 1);
      var soot = (K.isDefect && mode === 0) ? '#3f8a7a' : '#3a3836';
      var kpa = (K.isDefect && mode === 1) ? K.rng.int(84, 96) : (K.isHint ? 34 : K.rng.int(12, 19));
      var hc = (K.isDefect && mode === 0) ? K.rng.int(880, 1200) : K.rng.int(180, 420);
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><circle cx="170" cy="170" r="120" fill="#e8dfc8" stroke="#111" stroke-width="5"/>' +
        '<path d="M 98 74 A 120 120 0 0 1 242 74" stroke="#3a7a3a" stroke-width="14" fill="none" transform="rotate(0 170 170)"/>' +
        '<text x="120" y="250" font-size="12" font-family="Courier New">RPM x1000</text><text x="62" y="180" font-size="12">0</text><text x="268" y="180" font-size="12">6</text>');
      var needle = K.abs('', 168, 70, 4, 100, '');
      needle.style.cssText += 'background:#b0182a;transform-origin:50% 100%;';
      var filter = K.abs('', 380, 60, 200, 200, '');
      filter.style.cssText += 'border-radius:50%;background:#f4efe2;border:4px solid #444;';
      var rpm = 800, gas = false, collected = 0;
      var btn = K.button('⛽ ACELERADOR (segure)');
      K.hold(btn, function () { gas = true; }, function () { gas = false; });
      K.loop(function (dt) {
        rpm += (gas ? 2600 : -1800) * dt;
        rpm += Math.sin(Date.now() / 140) * 30;
        rpm = clamp(rpm, 800, 6000);
        var ang = -90 + (rpm / 6000) * 180;
        needle.style.transform = 'rotate(' + ang + 'deg)';
        var inBand = rpm >= 2600 && rpm <= 3400;
        if (inBand && collected < 100) {
          collected = Math.min(100, collected + dt * 22);
          filter.style.background = 'radial-gradient(circle,' + soot + ' ' + (collected * 0.6) + '%, #f4efe2 ' + (collected * 0.7) + '%)';
          K.mark(collected, 'Amostra coletada: ' + Math.round(collected) + '%');
          if (collected >= 100) { K.sfx('playClick'); K.readout([['Fuligem no filtro', 'ver amostra'], ['Hidrocarbonetos', hc + ' ppm'], ['Contrapressão', kpa + ' kPa']]); }
        }
        if (collected < 100) K.readout([['Rotação', Math.round(rpm) + ' RPM'], ['Faixa de coleta', inBand ? 'DENTRO ✓' : 'fora'], ['Coleta', Math.round(collected) + '%']]);
      });
      return K.cleanup;
    });

  /* 14. BALANÇA DIFERENCIAL DE EIXOS */
  def('axle_scale', 'Pesagem Separada por Eixo',
    'Avance o veículo até a posição 1 (eixo dianteiro sobre a placa) e registre. Depois avance até a posição 2 (eixo traseiro) e registre. Compare a distribuição com a faixa técnica.',
    'TABELA DE DISTRIBUIÇÃO DE CARGA',
    ['Carros: 52–58% no eixo dianteiro', 'Caminhões/vans carregados: 30–42% dianteiro', 'Motos: 40–48% dianteiro', 'Desvio > 8 pontos = massa oculta mal distribuída'],
    function (el, ctx) {
      var K = kit(el, ctx, 'axle_scale'), I = K.info;
      var total = I.scaleWeight || 1400;
      var range = I.kind === 'car' ? [52, 58] : (I.kind === 'moto' ? [40, 48] : [30, 42]);
      var front = K.rng.int(range[0] + 1, range[1] - 1);
      if (K.isDefect) front = K.rng.chance(0.5) ? range[0] - K.rng.int(11, 16) : range[1] + K.rng.int(11, 16);
      var fKg = Math.round(total * front / 100), rKg = total - fKg;
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="250" y="270" width="140" height="18" fill="#c9a24a" stroke="#111" stroke-width="2"/><text x="266" y="306" fill="#c9bfa5" font-size="11" font-family="Courier New">PLACA DE PESAGEM</text>');
      var car = K.abs('', 0, 130, 300, 150, '<svg viewBox="120 80 420 220" width="100%" height="100%">' + vehicleSVG(I, { noPlate: true }).replace(/<rect x="0" y="292"[^>]*\/>/, '') + '</svg>');
      var disp = K.abs('fga-panel', 400, 20, 220, 90, '');
      disp.style.marginTop = '0';
      var rec = { f: null, r: null };
      var pos = 0;
      function draw() {
        var x = [-260, 120, 330][pos] ;
        car.style.left = ((x + 0) / 640 * 100) + '%';
        var onScale = pos === 1 ? fKg : (pos === 2 ? rKg : 0);
        disp.innerHTML = '<div class="fga-row"><span>Placa</span><b>' + onScale + ' kg</b></div><div class="fga-row"><span>Eixo diant.</span><b>' + (rec.f != null ? rec.f + ' kg' : '—') + '</b></div><div class="fga-row"><span>Eixo tras.</span><b>' + (rec.r != null ? rec.r + ' kg' : '—') + '</b></div>';
      }
      K.button('▶ AVANÇAR VEÍCULO', function () { if (pos < 2) { pos++; K.sfx('playEngine', 0.8); draw(); } });
      K.button('📝 REGISTRAR PESO', function () {
        if (pos === 1 && rec.f == null) { rec.f = fKg; K.mark(50, 'Eixo dianteiro registrado'); }
        else if (pos === 2 && rec.r == null) { rec.r = rKg; K.mark(100, 'Eixos registrados');
          var pct = Math.round(rec.f / (rec.f + rec.r) * 100);
          K.readout([['Total na balança', (rec.f + rec.r) + ' kg'], ['Dianteiro', pct + '%'], ['Traseiro', (100 - pct) + '%'], ['Faixa técnica (dianteiro)', range[0] + '–' + range[1] + '%']]);
        }
        K.sfx('playClick'); draw();
      });
      draw();
      K.readout([['Peso declarado (manifesto)', (I.declaredWeight || '—') + ' kg'], ['Tarefa', 'posição 1 → registrar → posição 2 → registrar']]);
      return K.cleanup;
    });


  /* ==================================================================
   * SEMANA 4 — CIÊNCIAS & FÍSICA
   * ================================================================== */

  /* 15. CONTADOR GEIGER */
  def('geiger_counter', 'Varredura Radiométrica por Setores',
    'Arraste a sonda Geiger sobre os 12 setores do veículo. Escute os cliques e observe a agulha (mSv/h) em cada setor.',
    'PROTEÇÃO RADIOLÓGICA — LIMITES KRV',
    ['Radiação de fundo: 0,09 a 0,19 mSv/h', 'Acima de 1,0 mSv/h = fonte artificial', 'Acima de 5,0 mSv/h = material nuclear', 'Varra todos os 12 setores'],
    function (el, ctx) {
      var K = kit(el, ctx, 'geiger_counter'), I = K.info;
      var bad = K.rng.int(0, 11);
      K.bg(vehicleSVG(I, { mono: '#3a3a34' }));
      var zones = [];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) zones.push({ x: 100 + c * 110, y: 90 + r * 60, w: 110, h: 60 });
      var grid = '';
      zones.forEach(function (z, i) { grid += '<rect x="' + z.x + '" y="' + z.y + '" width="110" height="60" fill="none" stroke="#5dff8a" stroke-opacity=".3" stroke-dasharray="4 4"/><text x="' + (z.x + 4) + '" y="' + (z.y + 12) + '" font-size="9" fill="#5dff8a" opacity=".5">S' + (i + 1) + '</text>'; });
      K.bg(grid);
      var meter = K.abs('fga-panel', 20, 10, 170, 60, '');
      meter.style.marginTop = '0';
      var last = 0;
      scanner(K, { zones: zones, size: 46, cls: '', html: '<div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(#ffe9a8,#7a6a3a);border:3px solid #111"></div>', label: function (c) { return 'Setores varridos: ' + c + '/12'; }, onMove: function (x, y, hit) {
        if (hit < 0) return;
        var v = (hit === bad && K.isDefect) ? K.rng.float(5.8, 8.4) : (hit === bad && K.isHint ? K.rng.float(0.6, 0.9) : K.rng.float(0.09, 0.19));
        meter.innerHTML = '<div class="fga-row"><span>Setor S' + (hit + 1) + '</span><b' + (v > 1 ? ' class="fga-warn"' : '') + '>' + fmt(v, 2) + ' mSv/h</b></div><div style="height:8px;background:#222;margin-top:4px"><div style="height:100%;width:' + Math.min(100, v * 11) + '%;background:' + (v > 1 ? '#d33' : '#5dff8a') + '"></div></div>';
        var now = Date.now();
        if (now - last > (v > 1 ? 40 : 400)) { last = now; K.sfx('playClick'); }
      } });
      K.readout([['Instrumento', 'Geiger DP-5V'], ['Tarefa', 'varra os 12 setores']]);
      return K.cleanup;
    });

  /* 16. ESPECTRÔMETRO DE PÓS (REAGENTES COLORIMÉTRICOS) */
  def('chem_spectrometer', 'Bateria de Reagentes Colorimétricos',
    'Arraste cada conta-gotas (Iodo, Nitrato, Alcaloide) até o tubo de ensaio correspondente. Compare a sequência de 3 cores com a tabela oficial.',
    'TABELA OFICIAL DE SUBSTÂNCIAS',
    ['Farinha/sal/inerte: AZUL-ESCURO • INCOLOR • INCOLOR', 'Explosivo nitrato: AMARELO • VERMELHO • INCOLOR', 'Narcótico sintético: AMARELO • INCOLOR • VIOLETA', 'Veneno proibido: MARROM • VERDE • LARANJA'],
    function (el, ctx) {
      var K = kit(el, ctx, 'chem_spectrometer');
      var seqs = { inerte: ['#1d2a72', '#e8e8e0', '#e8e8e0'], explosivo: ['#d9c23a', '#b0182a', '#e8e8e0'], narcotico: ['#d9c23a', '#e8e8e0', '#7a2aa0'], veneno: ['#6b4a24', '#2f8a3a', '#e07a20'] };
      var key = K.isDefect ? K.rng.pick(['explosivo', 'narcotico', 'veneno']) : 'inerte';
      var seq = seqs[key];
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="40" y="300" width="560" height="14" fill="#55524b"/><text x="40" y="40" fill="#c9bfa5" font-size="12" font-family="Courier New">AMOSTRA: pó branco coletado da carga</text>');
      var names = ['IODO', 'NITRATO', 'ALCALOIDE'];
      var tubes = names.map(function (n, i) {
        var t = K.abs('', 140 + i * 140, 170, 40, 130, '<div class="liq" style="position:absolute;bottom:0;left:0;width:100%;height:40%;background:#e8e8e0;border-radius:0 0 20px 20px;transition:background 1.2s"></div>');
        t.style.cssText += 'border:3px solid #ccc;border-top:none;border-radius:0 0 20px 20px;background:rgba(255,255,255,.05);';
        K.abs('fga-tag', 128 + i * 140, 306, 80, 12, 'TUBO ' + (i + 1));
        return t;
      });
      var tr = K.track(3, function (c) { return 'Reagentes aplicados: ' + c + '/3'; });
      names.forEach(function (n, i) {
        var dr = K.abs('', 0, 0, 24, 70, '<svg viewBox="0 0 24 70" width="100%" height="100%"><rect x="6" y="0" width="12" height="20" rx="4" fill="#222"/><path d="M6 20 L18 20 L14 62 L10 62 Z" fill="rgba(200,220,255,.6)" stroke="#ccc"/></svg><div style="position:absolute;top:-14px;left:-10px;font-size:9px;color:#e8dfc8;white-space:nowrap">' + n + '</div>');
        var home = { x: 470 + i * 50, y: 90 };
        var d = K.drag(dr, { x: home.x, y: home.y, w: 24, h: 70, onUp: function (x, y) {
          for (var t = 0; t < 3; t++) {
            if (Math.abs(x - (160 + t * 140)) < 30 && y > 110 && y < 230) {
              if (t !== i) { K.readout([['Atenção', 'O reagente ' + n + ' vai no tubo ' + (i + 1)]]); break; }
              if (tr.hit(i)) { tubes[i].querySelector('.liq').style.background = seq[i]; K.sfx('playPaper'); }
            }
          }
          d.set(home.x, home.y, true);
        } });
      });
      K.readout([['Bancada', '3 tubos com amostra dissolvida'], ['Tarefa', 'pingue cada reagente no tubo correspondente']]);
      return K.cleanup;
    });

  /* 17. CÂMERA TÉRMICA */
  def('thermal_cam', 'Câmera FLIR com Filtro de Faixa Biológica',
    'Ajuste o filtro para a faixa biológica (35–40 °C) e arraste o visor térmico da frente à traseira do veículo. Observe as temperaturas.',
    'TERMOGRAFIA — REFERÊNCIAS',
    ['Motor em funcionamento: 70–95 °C', 'Carga inerte/ambiente: 5–15 °C', 'Corpo humano/animal: 35–40 °C', 'Silhueta quente na carga = ser vivo oculto'],
    function (el, ctx) {
      var K = kit(el, ctx, 'thermal_cam'), I = K.info;
      var g = vehicleGeom(I.kind);
      var live = K.isDefect || K.isHint;
      var band = 0;
      K.bg('<rect width="640" height="360" fill="#05030a"/>');
      var heat = K.abs('', 0, 0, 640, 360, '');
      heat.style.pointerEvents = 'none';
      var view = K.abs('', 0, 0, 640, 360, '');
      view.style.pointerEvents = 'none';
      function art() {
        var inBand = band >= 33 && band <= 42;
        var s = '<svg viewBox="0 0 640 360" width="100%" height="100%"><rect x="' + g.body.x + '" y="' + g.body.y + '" width="' + g.body.w + '" height="' + g.body.h + '" fill="#1a1050"/>';
        s += '<rect x="' + g.engine.x + '" y="' + g.engine.y + '" width="' + g.engine.w + '" height="' + g.engine.h + '" fill="' + (inBand ? '#2a1a60' : '#ffcc33') + '"/>';
        if (live) s += '<ellipse cx="' + (g.cargo.x + g.cargo.w / 2) + '" cy="' + (g.cargo.y + g.cargo.h / 2) + '" rx="' + (g.cargo.w * 0.18) + '" ry="' + (g.cargo.h * 0.35) + '" fill="' + (inBand ? '#ff3a1a' : '#4a2a90') + '"/>';
        return s + '</svg>';
      }
      heat.innerHTML = art();
      var zones = [{ x: g.body.x, y: g.body.y, w: g.body.w / 3, h: g.body.h }, { x: g.body.x + g.body.w / 3, y: g.body.y, w: g.body.w / 3, h: g.body.h }, { x: g.body.x + g.body.w * 2 / 3, y: g.body.y, w: g.body.w / 3, h: g.body.h }];
      var swept = 0, bandOk = false;
      var sc = scanner(K, { zones: zones, size: 130, cls: '', html: '', label: function () { return ''; }, onMove: function (x, y, hit) {
        view.style.background = 'radial-gradient(circle at ' + (x / 6.4) + '% ' + (y / 3.6) + '%, transparent 0, transparent 60px, rgba(0,0,0,.93) 70px)';
        if (hit >= 0) {
          swept = sc ? sc.tr.count() : swept;
          var t = hit === 0 ? 82 : (hit === 2 && live ? 37.6 : K.rng.float(8, 14, 1));
          K.readout([['Setor', ['FRENTE', 'CENTRO', 'TRASEIRA'][hit]], ['Temperatura no centro', fmt(t, 1) + ' °C'], ['Filtro', band + ' °C ' + (bandOk ? '(faixa biológica)' : '')]]);
          if (hit === 2 && live && bandOk) K.reveal('thermal_reveal');
        }
        K.mark(Math.round(((sc ? sc.tr.count() : 0) / 3) * 70 + (bandOk ? 30 : 0)), 'Varredura térmica');
      } });
      sc.probe.style.cssText += 'border:3px solid #ff9a2a;border-radius:8px;';
      view.style.background = 'rgba(0,0,0,.93)';
      K.slider('FILTRO DE FAIXA (°C)', 0, 100, 0, 1, function (v) { band = v; bandOk = v >= 33 && v <= 42; heat.innerHTML = art(); K.mark(Math.round((sc.tr.count() / 3) * 70 + (bandOk ? 30 : 0)), 'Filtro ajustado'); });
      return K.cleanup;
    });

  /* 18. SCANNER DE RF */
  def('rf_scanner', 'Varredura de Banda no Osciloscópio',
    'Gire o dial devagar de 40 a 240 MHz observando a tela do osciloscópio. Procure portadoras moduladas (transmissores ativos).',
    'CONTRAINTELIGÊNCIA — ESPECTRO RF',
    ['Ruído estático baixo e irregular = normal', 'Faixas oficiais: 88–108 MHz (rádio estatal)', 'Portadora pulsante fora das faixas = transmissor', 'Bipes rítmicos (Morse) = escuta ativa'],
    function (el, ctx) {
      var K = kit(el, ctx, 'rf_scanner');
      var secret = K.rng.float(130, 220, 1);
      var live = K.isDefect || K.isHint;
      var freq = 40;
      var visited = {};
      K.bg('<rect width="640" height="360" fill="#1a1917"/>');
      var scr = K.abs('', 40, 20, 560, 230, '<svg viewBox="0 0 560 230" width="100%" height="100%"><rect width="560" height="230" fill="#031a08"/><g stroke="#0a3a14">' + Array.apply(null, Array(10)).map(function (_, i) { return '<line x1="' + i * 56 + '" y1="0" x2="' + i * 56 + '" y2="230"/>'; }).join('') + '</g><polyline class="w" fill="none" stroke="#5dff8a" stroke-width="2" points=""/></svg>');
      var pl = scr.querySelector('.w');
      var lastBeep = 0;
      K.loop(function () {
        var near = live && Math.abs(freq - secret) < 2.5;
        var t = Date.now() / 1000;
        var pts = [];
        for (var x = 0; x <= 560; x += 4) {
          var y = 115 + (Math.random() - 0.5) * 14;
          if (near) y = 115 + Math.sin(x / 6 + t * 20) * 70 * (Math.sin(t * 6) > 0 ? 1 : 0.2);
          pts.push(x + ',' + y.toFixed(1));
        }
        pl.setAttribute('points', pts.join(' '));
        if (near && Date.now() - lastBeep > 300) { lastBeep = Date.now(); K.sfx('playClick'); }
      });
      K.slider('DIAL (MHz)', 400, 2400, 400, 1, function (v) {
        freq = v / 10;
        visited[Math.floor((freq - 40) / 20)] = true;
        var c = Object.keys(visited).length;
        K.mark(Math.min(100, c * 10), 'Banda varrida: ' + Math.min(100, c * 10) + '%');
        var near = live && Math.abs(freq - secret) < 2.5;
        if (near) K.reveal('rf_reveal');
        K.readout([['Frequência', fmt(freq, 1) + ' MHz'], ['Sinal', near ? 'portadora forte, modulação pulsante' : 'estática']]);
      });
      return K.cleanup;
    });

  /* 19. ESTETOSCÓPIO INDUSTRIAL */
  def('stethoscope', 'Ausculta de Paredes e Volumes',
    'Segure a campânula do estetoscópio sobre cada um dos 4 pontos por 1,5 s e observe o sismograma acústico.',
    'ACÚSTICA ESTRUTURAL — REFERÊNCIAS',
    ['Chapa vazia: linha quase plana', 'Batimento cardíaco: pulsos duplos 60–140 BPM', 'Relógio/temporizador: cliques regulares 1–3 Hz', 'Ondas lentas = líquido em parede dupla'],
    function (el, ctx) {
      var K = kit(el, ctx, 'stethoscope'), I = K.info;
      var bad = K.rng.int(0, 3);
      var kind = K.rng.pick(['heart', 'clock', 'liquid']);
      K.bg(vehicleSVG(I, { mono: '#3a3a34' }));
      var g = vehicleGeom(I.kind);
      var sis = K.abs('fga-panel', 20, 10, 600, 70, '<svg viewBox="0 0 600 70" width="100%" height="100%"><polyline class="w" fill="none" stroke="#5dff8a" stroke-width="2" points="0,35 600,35"/></svg>');
      sis.style.marginTop = '0';
      var pl = sis.querySelector('.w');
      var list = [{ x: g.body.x + 40, y: g.body.y + g.body.h / 2, tag: 'P1' }, { x: g.body.x + g.body.w * 0.38, y: g.body.y + g.body.h / 2, tag: 'P2' }, { x: g.body.x + g.body.w * 0.62, y: g.body.y + g.body.h / 2, tag: 'P3' }, { x: g.body.x + g.body.w - 40, y: g.body.y + g.body.h / 2, tag: 'P4' }];
      var active = -1;
      K.loop(function () {
        if (active < 0) return;
        var t = Date.now() / 1000, pts = [];
        for (var x = 0; x <= 600; x += 4) {
          var tt = t + x / 200, y = 35 + (Math.random() - 0.5) * 3;
          if (active === bad && K.isDefect) {
            if (kind === 'heart') { var ph = (tt * 1.53) % 1; y += (ph < 0.05 ? -25 : (ph > 0.12 && ph < 0.16 ? -15 : 0)); }
            else if (kind === 'clock') { y += ((tt * 2) % 1 < 0.04) ? -22 : 0; }
            else y += Math.sin(tt * 2) * 14;
          }
          pts.push(x + ',' + y.toFixed(1));
        }
        pl.setAttribute('points', pts.join(' '));
      });
      spots(K, list, { holdMs: 1500, label: function (c) { return 'Pontos auscultados: ' + c + '/4'; },
        onHoldStart: function (i) { active = i; },
        onHoldAbort: function () { active = -1; },
        onRead: function (i) {
          var desc = 'chapa vazia';
          if (i === bad && K.isDefect) desc = kind === 'heart' ? 'pulso duplo ~92 BPM' : (kind === 'clock' ? 'cliques regulares 2 Hz' : 'ondulação lenta');
          K.readout([['Ponto', list[i].tag], ['Padrão acústico', desc]]);
          K.timeout(function () { active = -1; }, 1200);
        } });
      K.readout([['Instrumento', 'Estetoscópio industrial com amplificador'], ['Tarefa', 'segure 1,5 s em cada ponto']]);
      return K.cleanup;
    });

  /* 20. HIGRÔMETRO AGRÍCOLA */
  def('moisture_probe', 'Espetar Agulha Higrométrica nos Volumes',
    'Arraste a agulha e espete-a em cada um dos 3 volumes da carga. Compare a umidade lida com o que foi declarado no manifesto.',
    'TABELA DE UMIDADE — MIN. AGRICULTURA',
    ['Carga seca/industrial: abaixo de 22%', 'Grãos secos: 22–35%', 'Vegetais, tubérculos, plantas vivas: 78–94%', 'Umidade alta em carga "seca" = vegetal oculto'],
    function (el, ctx) {
      var K = kit(el, ctx, 'moisture_probe'), I = K.info;
      var decl = (I.manifest.declaredItems || []).slice(0, 3).map(function (d) { return d.name; });
      while (decl.length < 3) decl.push(['Peças metálicas', 'Tecidos', 'Papelão'][decl.length]);
      var bad = K.rng.int(0, 2);
      K.bg('<rect width="640" height="360" fill="#1d1b18"/><rect x="0" y="290" width="640" height="70" fill="#2a2724"/>');
      var boxes = decl.map(function (n, i) {
        K.abs('', 60 + i * 180, 170, 140, 120, '<div style="padding:6px;font-size:11px;color:#1a1917">VOLUME ' + (i + 1) + '<br><b>' + esc(n) + '</b></div>').style.cssText += 'background:#a88a5a;border:3px solid #5a4630;';
        return { x: 60 + i * 180, y: 170, w: 140, h: 120 };
      });
      var meter = K.abs('fga-panel', 400, 20, 220, 70, '');
      meter.style.marginTop = '0';
      var tr = K.track(3, function (c) { return 'Volumes medidos: ' + c + '/3'; });
      var needle = K.abs('', 0, 0, 10, 110, '<svg viewBox="0 0 10 110" width="100%" height="100%"><rect x="2" y="0" width="6" height="40" fill="#333"/><path d="M4 40 L6 40 L5 110 Z" fill="#ccc" stroke="#555"/></svg>');
      var d = K.drag(needle, { x: 60, y: 80, w: 10, h: 110, onUp: function (x, y) {
        var tipY = y + 55;
        boxes.forEach(function (b, i) {
          if (x > b.x && x < b.x + b.w && tipY > b.y + 10 && tipY < b.y + b.h) {
            var hum = (i === bad && K.isDefect) ? K.rng.int(78, 94) : K.rng.int(9, 20);
            meter.innerHTML = '<div class="fga-row"><span>Volume ' + (i + 1) + '</span><b>' + hum + '% UR</b></div><div class="fga-dim">' + esc(decl[i]) + '</div>';
            if (tr.hit(i)) K.sfx('playClick');
          }
        });
      } });
      meter.innerHTML = '<span class="fga-dim">Espete a agulha num volume</span>';
      return K.cleanup;
    });

  /* 21. REFRATÔMETRO */
  def('refractometer', 'Calibração de Prisma e Leitura de nD',
    'Pingue a amostra do tanque no prisma, gire o anel de calibração até a linha divisória cruzar o retículo e leia o índice de refração (nD).',
    'TABELA DE ÍNDICES DE REFRAÇÃO (20 °C)',
    ['Água: 1,333', 'Leite puro: 1,348', 'Vodca clandestina: 1,364', 'Ácido/solvente: 1,412 • Diesel estatal: 1,446'],
    function (el, ctx) {
      var K = kit(el, ctx, 'refractometer'), I = K.info;
      var labels = { 'LEITE': 1.348, 'ÁGUA': 1.333, 'DIESEL': 1.446, 'COMBUST.': 1.446, 'QUÍMICO': 1.412 };
      var declared = String((ctx.rawCase && ctx.rawCase.vehicle && ctx.rawCase.vehicle.sideLabel) || 'LEITE').toUpperCase();
      if (!labels[declared]) declared = 'LEITE';
      var real = labels[declared];
      if (K.isDefect) real = declared === 'LEITE' || declared === 'ÁGUA' ? K.rng.pick([1.364, 1.412]) : 1.364;
      var target = Math.round((real - 1.30) / 0.17 * 100);
      var dropped = false;
      K.bg('<rect width="640" height="360" fill="#1d1b18"/>');
      K.abs('fga-paper', 20, 20, 170, 80, '<div style="padding:8px;font-size:12px">RÓTULO DECLARADO<br><b style="font-size:22px">' + esc(declared) + '</b></div>');
      var eye = K.abs('', 220, 20, 300, 300, '');
      eye.style.cssText += 'border-radius:50%;border:10px solid #222;box-shadow:0 0 0 3px #666;overflow:hidden;background:#dfe9ff;';
      var scale = '<div style="position:absolute;right:20px;top:0;height:100%;font-size:10px;color:#123">' + [1.30, 1.34, 1.38, 1.42, 1.46].map(function (v, i) { return '<div style="position:absolute;top:' + (10 + i * 70) + 'px">' + v.toFixed(2) + '</div>'; }).join('') + '</div>';
      eye.innerHTML = '<div class="dark" style="position:absolute;left:0;width:100%;bottom:0;background:#1a2a5a;transition:filter .2s"></div><div style="position:absolute;left:0;top:50%;width:100%;height:2px;background:#b0182a"></div>' + scale;
      var darkEl = eye.querySelector('.dark');
      function render(v) {
        if (!dropped) { darkEl.style.height = '0'; return; }
        var y = 50 + (target - v) * 1.4;
        darkEl.style.top = clamp(y, 0, 100) + '%';
        darkEl.style.height = '100%';
        var blur = Math.abs(target - v) < 3 ? 0 : 3;
        darkEl.style.filter = 'blur(' + blur + 'px)';
        if (Math.abs(target - v) < 3) {
          K.mark(100, 'Leitura alinhada');
          K.readout([['Índice nD lido', real.toFixed(3).replace('.', ',')], ['Rótulo declarado', declared]]);
        } else K.readout([['Anel de calibração', v], ['Linha', 'fora do retículo']]);
      }
      var ring = 0;
      K.button('💧 PINGAR AMOSTRA', function (e, b) { dropped = true; b.disabled = true; K.sfx('playPaper'); K.mark(30, 'Amostra no prisma'); render(ring); });
      K.slider('ANEL DE CALIBRAÇÃO', 0, 100, 0, 1, function (v) { ring = v; render(v); });
      K.readout([['Tarefa', 'pingue a amostra e alinhe a linha']]);
      return K.cleanup;
    });

  /* ------------------------------------------------------------------
   * EXPORTAÇÃO
   * ------------------------------------------------------------------ */
  root.FRONTIER_FORENSIC_GAMES_A = G;
  root.FRONTIER_FG_KIT = {
    kit: kit, def: null, makeRng: makeRng, makeEl: makeEl, esc: esc, clamp: clamp, fmt: fmt, dist: dist,
    vehicleSVG: vehicleSVG, vehicleGeom: vehicleGeom, signaturePath: signaturePath, spots: spots, scanner: scanner,
    readInfo: readInfo, digitsOf: digitsOf, last3: last3, HAS_DOM: HAS_DOM
  };
})(typeof window !== 'undefined' ? window : this);
