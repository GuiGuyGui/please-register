/* =====================================================================
 * FRONTEIRA DE FERRO — MINI-GAMES FORENSES (PARTE B: ferramentas 22–40)
 * Semanas 5 (Biometria & Psicologia), 6 (Contraespionagem), 7+ (Estado de Sítio)
 * Expõe: window.FRONTIER_FORENSIC_GAMES_B
 * Sem ES modules. Determinístico por rawCase.id + tool.id.
 * ===================================================================== */
(function (root) {
  'use strict';

  var FK = root.FRONTIER_FG_KIT || {};
  var HAS_DOM = typeof document !== 'undefined' && !!document.createElement;
  var kit = FK.kit;
  var esc = FK.esc || function (s) { return String(s == null ? '' : s); };
  var clamp = FK.clamp || function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
  var fmt = FK.fmt || function (n, d) { return Number(n).toFixed(d == null ? 1 : d).replace('.', ','); };
  var dist = FK.dist || function (ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); };
  var makeEl = FK.makeEl;
  var vehicleSVG = FK.vehicleSVG;
  var vehicleGeom = FK.vehicleGeom;
  var spots = FK.spots;
  var scanner = FK.scanner;

  var G = {};
  function noDom() { return function () {}; }
  function def(id, mechanicType, instructions, refTitle, refLines, mount) {
    G[id] = {
      id: id,
      mechanicType: mechanicType,
      instructions: instructions,
      referenceTitle: refTitle,
      referenceLines: refLines,
      mount: function (el, ctx) {
        if (!HAS_DOM || !kit) return noDom();
        return mount(el, ctx || {});
      }
    };
  }

  /* ==================================================================
   * SEMANA 5 — BIOMETRIA & PSICOLOGIA (22 a 28)
   * ================================================================== */

  /* 22. POLÍGRAFO PORTÁTIL */
  def('polygraph', 'Exame Poligráfico Comparativo',
    '1º Clique na Pergunta Base (Controle) para calibrar a oscilação natural do motorista. Depois faça as 3 Perguntas Críticas e compare a amplitude das agulhas com a base.',
    'PROTOCOLO PSICOFISIOLÓGICO KRV-85',
    ['Oscilação Base (mesmo nervoso): ±10 a ±18 mm', 'Resposta honesta: permanece até 1,4x da Base', 'Pico > ±36 mm + > 135 BPM = mentira fisiológica', 'Calibre sempre a Pergunta Base primeiro'],
    function (el, ctx) {
      var K = kit(el, ctx, 'polygraph'), I = K.info;
      var baseAmp = I.driver && I.driver.nervous ? 16 : 11;
      var lieIdx = (K.isDefect || K.isHint) ? K.rng.int(0, 2) : -1;
      var curAmp = 4, curBpm = 76, baselineDone = false, asked = {};
      var qs = [
        { k: 'base', lbl: '1. CONTROLE (Nome & Data)', amp: baseAmp, bpm: baseAmp > 13 ? 92 : 78 },
        { k: 'q0', lbl: '2. "Transporta carga oculta?"', amp: lieIdx === 0 ? (K.isDefect ? 44 : 28) : baseAmp + K.rng.int(-2, 3), bpm: lieIdx === 0 ? (K.isDefect ? 148 : 118) : 84 },
        { k: 'q1', lbl: '3. "Sua identidade é verdadeira?"', amp: lieIdx === 1 ? (K.isDefect ? 46 : 29) : baseAmp + K.rng.int(-1, 3), bpm: lieIdx === 1 ? (K.isDefect ? 152 : 120) : 82 },
        { k: 'q2', lbl: '4. "Serve a grupos subversivos?"', amp: lieIdx === 2 ? (K.isDefect ? 45 : 27) : baseAmp + K.rng.int(-2, 2), bpm: lieIdx === 2 ? (K.isDefect ? 146 : 116) : 80 }
      ];
      var gridSvg = '<rect width="640" height="360" fill="#f2ead4"/>';
      for (var gx = 0; gx < 640; gx += 20) gridSvg += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="360" stroke="#d99a8c" stroke-width="' + (gx % 100 === 0 ? 1.4 : 0.6) + '"/>';
      for (var gy = 0; gy < 360; gy += 20) gridSvg += '<line x1="0" y1="' + gy + '" x2="640" y2="' + gy + '" stroke="#d99a8c" stroke-width="' + (gy % 100 === 0 ? 1.4 : 0.6) + '"/>';
      K.bg(gridSvg);

      var cv = makeEl('canvas', 'fga-canvas', { width: 640, height: 360 });
      K.stage.appendChild(cv);
      var g = cv.getContext('2d');
      var hist1 = [], hist2 = [];
      for (var i = 0; i < 160; i++) { hist1.push(120); hist2.push(250); }

      K.loop(function () {
        var t = Date.now() / 120;
        var y1 = 120 + Math.sin(t * 2.3) * curAmp + (Math.random() - 0.5) * (curAmp * 0.7);
        var y2 = 250 + Math.cos(t * 1.7) * (curAmp * 0.85) + (Math.random() - 0.5) * (curAmp * 0.5);
        hist1.push(y1); hist1.shift();
        hist2.push(y2); hist2.shift();
        g.clearRect(0, 0, 640, 360);
        g.strokeStyle = '#1b2b52'; g.lineWidth = 2; g.beginPath();
        hist1.forEach(function (v, idx) { idx === 0 ? g.moveTo(idx * 4, v) : g.lineTo(idx * 4, v); });
        g.stroke();
        g.strokeStyle = '#9e1b1b'; g.lineWidth = 2; g.beginPath();
        hist2.forEach(function (v, idx) { idx === 0 ? g.moveTo(idx * 4, v) : g.lineTo(idx * 4, v); });
        g.stroke();
        g.fillStyle = '#1a1917'; g.font = 'bold 12px Courier New';
        g.fillText('CANAL 1: CONDUTÂNCIA GALVÂNICA (±' + curAmp + ' mm)', 14, 24);
        g.fillText('CANAL 2: PULSO CARDÍACO (' + curBpm + ' BPM) — Base: ' + (baselineDone ? '±' + baseAmp + ' mm' : 'NÃO CALIBRADA'), 14, 342);
      });

      qs.forEach(function (q, idx) {
        K.button(q.lbl, function (ev, btn) {
          if (idx > 0 && !baselineDone) {
            K.readout([['Aviso do Protocolo', 'Execute a 1. Pergunta Controle antes das perguntas críticas!']]);
            return;
          }
          K.sfx('playClick');
          btn.classList.add('fga-on');
          curAmp = q.amp; curBpm = q.bpm;
          if (idx === 0) baselineDone = true;
          asked[q.k] = true;
          var cnt = Object.keys(asked).length;
          K.mark(Math.round(cnt / 4 * 100), 'Perguntas registradas: ' + cnt + '/4');
          K.readout([
            ['Pergunta ativa', q.lbl],
            ['Amplitude registrada', '±' + q.amp + ' mm (Base: ±' + baseAmp + ' mm)'],
            ['Frequência cardíaca', q.bpm + ' BPM']
          ], 'Compare os picos das perguntas 2, 3 e 4 contra a Pergunta Base.');
        });
      });
      K.readout([['Sujeito', I.name], ['Instrução', 'Inicie pela Pergunta 1 (Controle)']]);
      return K.cleanup;
    });

  /* 23. BAFÔMETRO & LANTERNA PUPILAR */
  def('pupil_check', 'Reflexo Pupilar + Tubo Colorimétrico de Alcoolemia',
    'Arraste o feixe da lanterna clínica sobre o Olho Esquerdo e o Olho Direito para testar a contração pupilar. Em seguida, colete o sopro no tubo de cristais.',
    'NORMA BIOMÉDICA RODOVIÁRIA KRV-85',
    ['Pupila saudável sob luz: contrai de 6,0 → 2,5 mm simétrica', 'Pupila travada ≥ 6,5 mm ou assimétrica = narcótico/estimulante', 'Cristais do bafômetro: AMARELO (< 0,05 mg/L)', 'Cristais VERDES acima do traço = embriaguez'],
    function (el, ctx) {
      var K = kit(el, ctx, 'pupil_check'), I = K.info;
      var defectType = K.isDefect ? K.rng.pick(['drug', 'alcohol']) : 'none';
      var eyesChecked = { L: false, R: false }, breathDone = false;

      K.bg('<rect width="640" height="360" fill="#1e1c19"/><rect x="30" y="30" width="360" height="200" rx="8" fill="#2c2823" stroke="#5a5246" stroke-width="2"/>' +
        '<text x="46" y="54" fill="#c9bfa5" font-size="12" font-family="Courier New">EXAME OCULAR — ' + esc(I.name) + '</text>');

      var eyeL = K.abs('', 70, 80, 110, 80, '<svg viewBox="0 0 110 80" width="100%" height="100%"><ellipse cx="55" cy="40" rx="46" ry="26" fill="#f2ede2" stroke="#111" stroke-width="3"/><circle cx="55" cy="40" r="19" fill="#5c4632"/><circle class="pup" cx="55" cy="40" r="12" fill="#090909"/></svg>');
      var eyeR = K.abs('', 240, 80, 110, 80, '<svg viewBox="0 0 110 80" width="100%" height="100%"><ellipse cx="55" cy="40" rx="46" ry="26" fill="#f2ede2" stroke="#111" stroke-width="3"/><circle cx="55" cy="40" r="19" fill="#5c4632"/><circle class="pup" cx="55" cy="40" r="12" fill="#090909"/></svg>');
      var pupL = eyeL.querySelector('.pup'), pupR = eyeR.querySelector('.pup');

      var tube = K.abs('', 420, 60, 190, 170,
        '<div style="padding:10px;background:#2a2621;border:2px solid #6b6255;border-radius:6px;height:100%">' +
        '<div style="font-size:11px;color:#c9bfa5;margin-bottom:10px">TUBO DE DICROMATO KRV</div>' +
        '<div style="position:relative;height:34px;background:#e8dfc8;border:3px solid #222;border-radius:16px;overflow:hidden">' +
        '<div class="cryst" style="width:100%;height:100%;background:linear-gradient(90deg,#e0c23a 0%,#e0c23a 100%);transition:all .9s"></div>' +
        '<div style="position:absolute;left:45%;top:0;bottom:0;width:3px;background:#b0182a"></div></div>' +
        '<div class="blbl" style="font-size:11px;margin-top:10px;color:#e8dfc8">Aguardando sopro…</div></div>');
      var cryst = tube.querySelector('.cryst'), blbl = tube.querySelector('.blbl');

      function upd() {
        var pts = (eyesChecked.L ? 35 : 0) + (eyesChecked.R ? 35 : 0) + (breathDone ? 30 : 0);
        K.mark(pts, 'Etapas clínicas: ' + ((eyesChecked.L ? 1 : 0) + (eyesChecked.R ? 1 : 0) + (breathDone ? 1 : 0)) + '/3');
      }

      var beam = K.abs('', 0, 0, 76, 76, '<div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(circle,rgba(255,250,190,.85),rgba(255,230,120,.15) 70%);border:2px solid #ffe58a"></div>');
      K.drag(beam, { x: 210, y: 290, w: 76, h: 76, onMove: function (x, y) {
        var onL = dist(x, y, 125, 120) < 48;
        var onR = dist(x, y, 295, 120) < 48;
        var rL = 12, rR = 12;
        if (onL) {
          rL = defectType === 'drug' ? 14 : 5;
          if (!eyesChecked.L) { eyesChecked.L = true; K.sfx('playUV'); upd(); }
        }
        if (onR) {
          rR = defectType === 'drug' ? 9.5 : 5;
          if (!eyesChecked.R) { eyesChecked.R = true; K.sfx('playUV'); upd(); }
        }
        pupL.setAttribute('r', rL);
        pupR.setAttribute('r', rR);
        if (onL || onR) {
          K.readout([
            ['Olho iluminado', onL ? 'ESQUERDO' : 'DIREITO'],
            ['Diâmetro pupilar sob luz', onL ? (defectType === 'drug' ? '7,0 mm (dilatada fixa)' : '2,5 mm (contração normal)') : (defectType === 'drug' ? '4,8 mm (assimetria)' : '2,5 mm (contração normal)')]
          ]);
        }
      } });

      K.button('💨 COLETAR SOPRO (3 s)', function (ev, btn) {
        if (breathDone) return;
        btn.disabled = true;
        K.sfx('playPaper');
        blbl.textContent = 'Soprando…';
        K.timeout(function () {
          breathDone = true;
          var alc = defectType === 'alcohol' ? K.rng.float(0.68, 1.12, 2) : (K.isHint ? 0.04 : 0.00);
          if (defectType === 'alcohol') {
            cryst.style.background = 'linear-gradient(90deg,#2d9e4b 0%,#2d9e4b 82%,#e0c23a 85%)';
          } else {
            cryst.style.background = 'linear-gradient(90deg,#2d9e4b 0%,#e0c23a 14%,#e0c23a 100%)';
          }
          blbl.textContent = 'Leitura: ' + fmt(alc, 2) + ' mg/L';
          K.sfx('playClick');
          K.readout([['Alcoolemia medida', fmt(alc, 2) + ' mg/L'], ['Cor dos cristais', defectType === 'alcohol' ? 'VERDE além do limite vermelho' : 'AMARELO (abaixo do traço)']]);
          upd();
        }, 900);
      });
      K.readout([['Instrução', 'Passe o feixe de luz nos 2 olhos e acione o bafômetro']]);
      return K.cleanup;
    });

  /* 24. COLETOR DE IMPRESSÕES DIGITAIS */
  def('fingerprint_kit', 'Coleta Datiloscópica + Comparação de 4 Quadrantes',
    '1º Clique na Almofada de Tinta, 2º Clique no Cartão de Coleta para rolar o polegar do motorista, e 3º Inspecione os 4 quadrantes (A, B, C, D) comparando as minúcias com a Ficha do Passaporte.',
    'DATILOSCOPIA ESTATAL — 4 QUADRANTES',
    ['Os 4 quadrantes (A, B, C, D) devem coincidir', 'Arco vs Espiral vs Bifurcação = pessoa diferente', '2 ou mais quadrantes divergentes = impostor/procurado', 'Confira todos os 4 quadrantes após entintar'],
    function (el, ctx) {
      var K = kit(el, ctx, 'fingerprint_kit'), I = K.info;
      var baseTypes = ['ESPIRAL DUPLA', 'LAÇO ULNAR', 'BIFURCAÇÃO DELTA', 'ARCO CENTRAL'];
      var r = K.rng;
      var refQ = [r.pick(baseTypes), r.pick(baseTypes), r.pick(baseTypes), r.pick(baseTypes)];
      var liveQ = refQ.slice();
      if (K.isDefect) {
        liveQ[1] = refQ[1] === 'ARCO CENTRAL' ? 'ESPIRAL DUPLA' : 'ARCO CENTRAL';
        liveQ[3] = refQ[3] === 'LAÇO ULNAR' ? 'BIFURCAÇÃO DELTA' : 'LAÇO ULNAR';
      }

      function fpSvg(quads, inked) {
        if (!inked) return '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#7a6f5a;font-size:12px">CARTÃO EM BRANCO</div>';
        var s = '<svg viewBox="0 0 180 210" width="100%" height="100%">';
        for (var k = 1; k <= 8; k++) {
          var ry = k * 11, rx = k * 8.5;
          var dash = quads[k % 4] === 'ARCO CENTRAL' ? '12 3' : (quads[k % 4] === 'BIFURCAÇÃO DELTA' ? '6 4 2 4' : 'none');
          s += '<ellipse cx="90" cy="105" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#1e1c18" stroke-width="2.1" stroke-dasharray="' + dash + '"/>';
        }
        s += '<line x1="90" y1="10" x2="90" y2="200" stroke="#b0182a" stroke-dasharray="3 3"/><line x1="10" y1="105" x2="170" y2="105" stroke="#b0182a" stroke-dasharray="3 3"/>';
        ['A', 'B', 'C', 'D'].forEach(function (ql, idx) {
          var tx = (idx % 2 === 0) ? 18 : 148, ty = idx < 2 ? 26 : 194;
          s += '<text x="' + tx + '" y="' + ty + '" fill="#b0182a" font-size="13" font-weight="bold">' + ql + '</text>';
        });
        return s + '</svg>';
      }

      K.bg('<rect width="640" height="360" fill="#23201c"/>');
      K.abs('fga-paper', 40, 25, 220, 270, '<div style="padding:6px 8px;font-size:11px;border-bottom:1px solid #9c8f70"><b>FICHA DO PASSAPORTE</b></div><div style="height:230px">' + fpSvg(refQ, true) + '</div>');
      var card = K.abs('fga-paper', 380, 25, 220, 270, '<div style="padding:6px 8px;font-size:11px;border-bottom:1px solid #9c8f70"><b>COLETA AO VIVO — POLEGAR</b></div><div class="fpbox" style="height:230px">' + fpSvg(liveQ, false) + '</div>');
      var fpbox = card.querySelector('.fpbox');

      var inked = false, rolled = false;
      var tr = K.track(4, function (c) { return 'Quadrantes comparados: ' + c + '/4'; });

      var pad = K.abs('', 278, 110, 84, 84, '<div style="width:100%;height:100%;border-radius:50%;background:#15161a;border:4px solid #6b6255;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center;color:#c9bfa5;cursor:pointer">ALMOFADA<br>DE TINTA</div>');
      K.on(pad, 'click', function () {
        inked = true;
        pad.firstChild.style.borderColor = '#e0b84a';
        K.sfx('playClick');
        K.mark(15, 'Polegar entintado — clique no Cartão de Coleta');
        K.readout([['Etapa 1', 'Polegar entintado ✓'], ['Próximo passo', 'Clique no Cartão de Coleta à direita']]);
      });

      K.on(card, 'click', function () {
        if (!inked || rolled) return;
        rolled = true;
        fpbox.innerHTML = fpSvg(liveQ, true);
        K.sfx('playPaper');
        K.mark(30, 'Digital coletada — compare os quadrantes A, B, C, D');
        K.readout([['Etapa 2', 'Impressão rolada ✓'], ['Próximo passo', 'Clique nos botões Quadrante A..D abaixo para comparar minúcias']]);
      });

      ['A', 'B', 'C', 'D'].forEach(function (ql, idx) {
        K.button('Quadrante ' + ql, function (ev, b) {
          if (!rolled) { K.readout([['Aviso', 'Entinte e colete o polegar no cartão antes de comparar!']]); return; }
          b.classList.add('fga-on');
          K.sfx('playClick');
          tr.hit(ql);
          K.readout([
            ['Quadrante analisado', 'Setor ' + ql],
            ['Minúcia no Passaporte', refQ[idx]],
            ['Minúcia Coletada ao Vivo', liveQ[idx]]
          ]);
        });
      });
      K.readout([['Sujeito', I.name], ['Instrução', 'Clique na Almofada de Tinta → Cartão → Quadrantes A..D']]);
      return K.cleanup;
    });

  /* 25. TRIAGEM FEBRIL DE QUARENTENA */
  def('med_thermometer', 'Termômetro Clínico de Mercúrio + Exame de Mucosa',
    '1º Sacuda o termômetro para zerar a coluna abaixo de 35,5 °C. 2º Segure "Medir Temperatura" até estabilizar. 3º Inspecione Garganta e Pele.',
    'PROTOCOLO EPIDEMIOLÓGICO DE FRONTEIRA',
    ['Temperatura normal: 36,2 a 37,3 °C', 'Febre de quarentena: ≥ 38,5 °C', 'Mucosa limpa: rosada sem placas', 'Pele limpa: sem petéquias/exantema'],
    function (el, ctx) {
      var K = kit(el, ctx, 'med_thermometer'), I = K.info;
      var targetTemp = K.isDefect ? K.rng.float(38.9, 39.8, 1) : (K.isHint ? 37.5 : K.rng.float(36.4, 37.0, 1));
      var curTemp = 38.4, shaken = false, tempDone = false, checks = { throat: false, skin: false };

      K.bg('<rect width="640" height="360" fill="#1e2220"/><rect x="50" y="95" width="540" height="44" rx="22" fill="#e8eef0" stroke="#333" stroke-width="3"/>' +
        '<circle cx="74" cy="117" r="16" fill="#9ea8ad" stroke="#333" stroke-width="2"/>');
      var merc = K.abs('', 84, 111, 200, 12, '');
      merc.style.cssText += 'background:linear-gradient(90deg,#8a9499,#b81d1d);border-radius:6px;transition:width .15s;';
      var scaleHtml = '';
      for (var t = 35; t <= 41; t++) scaleHtml += '<span style="position:absolute;left:' + ((t - 35) / 6 * 460) + 'px;font-size:11px;color:#1a1917;font-weight:bold">' + t + '°</span>';
      K.abs('', 96, 100, 470, 20, scaleHtml);

      function renderMerc() {
        var w = clamp((curTemp - 35) / 6 * 460, 8, 465);
        merc.style.width = (w / 640 * 100) + '%';
      }
      renderMerc();

      function upd() {
        var p = (shaken ? 20 : 0) + (tempDone ? 40 : 0) + (checks.throat ? 20 : 0) + (checks.skin ? 20 : 0);
        K.mark(p, 'Triagem clínica: ' + p + '%');
      }

      K.button('🌡️ 1. SACUDIR TERMÔMETRO', function (ev, b) {
        shaken = true; curTemp = 35.2; renderMerc();
        b.classList.add('fga-on'); K.sfx('playClick'); upd();
        K.readout([['Coluna de mercúrio', '35,2 °C (zerado)'], ['Próximo passo', 'Segure o botão Medir Temperatura']]);
      });

      var holdBtn = K.button('⏱️ 2. MEDIR TEMPERATURA (segure)');
      var measuring = false;
      K.hold(holdBtn, function () {
        if (!shaken) { K.readout([['Erro técnico', 'Sacuda o termômetro antes de medir!']]); return; }
        measuring = true;
      }, function () { measuring = false; });

      K.loop(function (dt) {
        if (!measuring || tempDone) return;
        curTemp += (targetTemp - curTemp + 0.35) * dt * 2.2;
        if (curTemp >= targetTemp) {
          curTemp = targetTemp; tempDone = true; measuring = false;
          holdBtn.classList.add('fga-on'); K.sfx('playClick'); upd();
          K.readout([['Temperatura estabilizada', fmt(curTemp, 1) + ' °C'], ['Próximo passo', 'Verifique Garganta e Pele']]);
        }
        renderMerc();
      });

      K.button('🔦 3. EXAME DE GARGANTA', function (ev, b) {
        checks.throat = true; b.classList.add('fga-on'); K.sfx('playUV'); upd();
        K.readout([['Orofaringe', K.isDefect ? 'Placas esbranquiçadas e hiperemia severa' : 'Mucosa rosada normal'], ['Temperatura lida', tempDone ? fmt(curTemp, 1) + ' °C' : 'pendente']]);
      });
      K.button('🧤 4. EXAME DE PELE/PULSO', function (ev, b) {
        checks.skin = true; b.classList.add('fga-on'); K.sfx('playPaper'); upd();
        K.readout([['Pele & Linfonodos', K.isDefect ? 'Petéquias avermelhadas no pescoço e suor frio' : 'Pele íntegra sem lesões'], ['Temperatura lida', tempDone ? fmt(curTemp, 1) + ' °C' : 'pendente']]);
      });

      K.readout([['Viajante', I.name], ['Aviso', 'O termômetro inicia em 38,4 °C do paciente anterior — sacuda primeiro!']]);
      return K.cleanup;
    });

  /* 26. TESTE GEOGRÁFICO & SOTAQUE COM ALMANAQUE */
  def('accent_test', 'Interrogatório Regional vs Almanaque Geográfico',
    'Faça as 2 perguntas regionais ao motorista sobre o país declarado no passaporte e abra a página correspondente no Almanaque Estatal para conferir se ele diz a verdade.',
    'ALMANAQUE CÍVICO & GEOGRÁFICO KRV-85',
    ['Todo cidadão conhece o marco e a moeda/rio de sua terra', 'Respostas trocadas de outro país = espião/identidade falsa', 'Consulte o país do passaporte no Almanaque', 'Faça as 2 perguntas e abra a ficha do país'],
    function (el, ctx) {
      var K = kit(el, ctx, 'accent_test'), I = K.info;
      var LORE = {
        kravovia: { n: 'Kravóvia', river: 'Rio Cinzento', landmark: 'Estátua de Ferro de 90m', greeting: 'Ordem e Aço!' },
        valeria: { n: 'Valéria do Sul', river: 'Rio Solis', landmark: 'Ponte das Oliveiras', greeting: 'Paz e Vinho!' },
        ostmark: { n: 'Federação de Ostmark', river: 'Rio Weiss', landmark: 'Torre Relógio Imperial', greeting: 'Pontualidade Sempre!' },
        korinth: { n: 'Zona Livre de Korinth', river: 'Canal Mercante', landmark: 'Farol Dourado do Porto', greeting: 'Vento Favorável!' },
        baltia: { n: 'Protetorado de Báltia', river: 'Fiorde Gelado', landmark: 'Fortaleza de Âmbar', greeting: 'Mar Calmo!' },
        zarkan: { n: 'Estado de Zarkán', river: 'Desfiladeiro Negro', landmark: 'Cidadela da Montanha', greeting: 'Pedra e Honra!' },
        moravia: { n: 'República de Morávia', river: 'Rio Vltava Velho', landmark: 'Teatro das Tílias', greeting: 'Bom Dia, Vizinho!' }
      };
      var cid = LORE[I.countryId] ? I.countryId : 'kravovia';
      var truth = LORE[cid];
      var keys = Object.keys(LORE).filter(function (k) { return k !== cid; });
      var fake = LORE[K.rng.pick(keys)];

      var ans1 = K.isDefect ? fake.river : truth.river;
      var ans2 = K.isDefect ? fake.landmark : truth.landmark;

      K.bg('<rect width="640" height="360" fill="#23201c"/>');
      var speech = K.abs('fga-paper', 20, 20, 285, 315,
        '<div style="padding:10px;font-size:12px;line-height:1.55">' +
        '<b>PASSAPORTE DECLARADO:</b><br>' + esc(I.name) + '<br>País: <b>' + esc(truth.n) + '</b> (' + esc(I.origin) + ')<hr>' +
        '<div class="q1" style="margin-top:8px;color:#555"><i>Pergunta 1 não realizada…</i></div>' +
        '<div class="q2" style="margin-top:10px;color:#555"><i>Pergunta 2 não realizada…</i></div></div>');
      var almanac = K.abs('fga-paper', 325, 20, 295, 315,
        '<div style="padding:10px;font-size:12px;line-height:1.55;background:#dfd3b2;height:100%">' +
        '<b>📖 ALMANAQUE GEOGRÁFICO 1985</b><br><span style="font-size:10px">Selecione um país abaixo para consultar:</span><hr>' +
        '<div class="alm"><i>Nenhuma página aberta.</i></div></div>');

      var st = { q1: false, q2: false, alm: false };
      function upd() {
        var c = (st.q1 ? 1 : 0) + (st.q2 ? 1 : 0) + (st.alm ? 1 : 0);
        K.mark(Math.round(c / 3 * 100), 'Verificação regional: ' + c + '/3');
      }

      K.button('🗣️ Perguntar Rio/Canal', function (ev, b) {
        st.q1 = true; b.classList.add('fga-on'); K.sfx('playClick');
        speech.querySelector('.q1').innerHTML = '<b>1. Rio principal:</b><br>“Claro, inspetor! É o <b>' + esc(ans1) + '</b>.”';
        upd();
      });
      K.button('🗣️ Perguntar Marco Histórico', function (ev, b) {
        st.q2 = true; b.classList.add('fga-on'); K.sfx('playClick');
        speech.querySelector('.q2').innerHTML = '<b>2. Marco famoso:</b><br>“Todo mundo lá conhece: <b>' + esc(ans2) + '</b>!”';
        upd();
      });

      Object.keys(LORE).forEach(function (k) {
        K.button('📖 ' + LORE[k].n.split(' ')[0], function () {
          K.sfx('playPaper');
          var L = LORE[k];
          almanac.querySelector('.alm').innerHTML =
            '<b>' + esc(L.n) + '</b><br>• Rio/Via: <b>' + esc(L.river) + '</b><br>• Marco Nacional: <b>' + esc(L.landmark) + '</b><br>• Saudação típica: “' + esc(L.greeting) + '”';
          if (k === cid) { st.alm = true; upd(); }
        });
      });
      K.readout([['País no Passaporte', truth.n], ['Tarefa', 'Faça as 2 perguntas e consulte o país no Almanaque']]);
      return K.cleanup;
    });

  /* 27. MICROSCÓPIO DE LAMA & PÓLEN */
  def('soil_microscope', 'Raspagem de Pneu + Foco Microscópico de Pólen',
    '1º Raspe a lama do sulco do pneu, 2º Ajuste o foco óptico até nitidez máxima e compare os grãos/esporos com o Catálogo de Solos vs Origem declarada.',
    'CATÁLOGO GEOBOTÂNICO DE FRONTEIRA',
    ['Planície Central (Kravóvia/Ostmark/Morávia): Quartzo cinza + Pinheiro', 'Sul/Litoral (Valéria/Korinth/Báltia): Areia calcária + Oliveira/Alga', 'Trilha Clandestina de Zarkán: Argila vermelha + Esporos negros espinhosos', 'Solo proibido incompatível com rota = desvio clandestino'],
    function (el, ctx) {
      var K = kit(el, ctx, 'soil_microscope'), I = K.info;
      var south = /valeria|korinth|baltia/.test(I.countryId);
      var sample = K.isDefect ? 'clandestine' : (I.countryId === 'zarkan' && !K.isDefect ? 'south' : (south ? 'south' : 'central'));
      var scraped = false, targetF = K.rng.int(42, 78);

      K.bg('<rect width="640" height="360" fill="#1d1b18"/>');
      K.abs('fga-paper', 20, 20, 230, 320,
        '<div style="padding:10px;font-size:11px;line-height:1.5"><b>ORIGEM DECLARADA:</b><br>' + esc(I.countryName) + ' (' + esc(I.origin) + ')<hr>' +
        '<b>AMOSTRAS DE REFERÊNCIA:</b><br><br>' +
        '⚪ <b>Planície Central:</b> grãos cinzas quadrados + pólen amarelo liso<br><br>' +
        '🟡 <b>Sul / Litoral:</b> cristais brancos redondos + diatomáceas azuis<br><br>' +
        '🔴 <b>Trilha Proibida / Pântano:</b> argila VERMELHA + esporos NEGROS espinhosos</div>');

      var lens = K.abs('', 295, 30, 290, 290, '');
      lens.style.cssText += 'border-radius:50%;border:10px solid #222;box-shadow:0 0 0 3px #666;background:#efe9d5;overflow:hidden;display:flex;align-items:center;justify-content:center;';
      var slide = makeEl('div', '', { style: 'width:100%;height:100%;filter:blur(12px)' });
      lens.appendChild(slide);

      function buildSlide() {
        var s = '<svg viewBox="0 0 260 260" width="100%" height="100%">';
        for (var i = 0; i < 22; i++) {
          var x = 30 + K.rng.int(0, 200), y = 30 + K.rng.int(0, 200);
          if (sample === 'central') {
            s += i % 2 ? '<rect x="' + x + '" y="' + y + '" width="14" height="14" fill="#7d8285" stroke="#333"/>' : '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#e0c84a" stroke="#665814"/>';
          } else if (sample === 'south') {
            s += i % 2 ? '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#f5f2e8" stroke="#888"/>' : '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="5" fill="#4aa8c9" stroke="#1d5266"/>';
          } else {
            s += i % 2 ? '<polygon points="' + x + ',' + y + ' ' + (x + 18) + ',' + (y + 5) + ' ' + (x + 9) + ',' + (y + 19) + '" fill="#b02818" stroke="#4a0d07"/>'
              : '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#141414" stroke="#b02818" stroke-width="3" stroke-dasharray="2 2"/>';
          }
        }
        return s + '</svg>';
      }

      K.button('🔪 1. RASPAR BARRO DO PNEU', function (ev, b) {
        scraped = true; b.disabled = true; K.sfx('playPaper');
        slide.innerHTML = buildSlide();
        K.mark(35, 'Lâmina preparada — ajuste o foco óptico');
      });

      K.slider('2. FOCO DO MICROSCÓPIO', 0, 100, 0, 1, function (v) {
        if (!scraped) return;
        var blur = Math.abs(v - targetF) / 4;
        slide.style.filter = 'blur(' + blur.toFixed(1) + 'px)';
        if (blur < 1.2) {
          K.mark(100, 'Imagem focalizada');
          K.sfx('playClick');
        }
        K.readout([['Objetiva 40x', blur < 1.2 ? 'NÍTIDA ✓' : 'desfocada'], ['Origem no passaporte', I.countryName]]);
      });
      slide.innerHTML = '<div style="padding:90px 30px;text-align:center;color:#555;filter:none">Colete o barro primeiro</div>';
      slide.style.filter = 'none';
      return K.cleanup;
    });

  /* 28. SCANNER TÁTIL DE COSTURAS & FORROS */
  def('seam_scanner', 'Palpação Tátil de 6 Costuras de Estofado/Forro',
    'Clique para apalpar todos os 6 segmentos de costura do banco e casaco do motorista. Observe o índice de rigidez e abra qualquer costura suspeita.',
    'PADRÃO DE ESTOFARIA & VESTUÁRIO',
    ['Espuma/lã normal: rigidez 8 a 24 N/m (macio)', 'Rigidez > 65 N/m = lâmina, celuloide ou microfilme', 'Inspecione todos os 6 segmentos de costura'],
    function (el, ctx) {
      var K = kit(el, ctx, 'seam_scanner');
      var bad = K.isDefect ? K.rng.int(0, 5) : -1;
      K.bg('<rect width="640" height="360" fill="#211e1b"/>' +
        '<rect x="90" y="50" width="200" height="250" rx="22" fill="#4f4337" stroke="#1a1917" stroke-width="4"/>' +
        '<rect x="350" y="50" width="200" height="250" rx="16" fill="#3a4238" stroke="#1a1917" stroke-width="4"/>' +
        '<line x1="190" y1="60" x2="190" y2="290" stroke="#c9bfa5" stroke-dasharray="6 5" stroke-width="2"/>' +
        '<line x1="450" y1="60" x2="450" y2="290" stroke="#c9bfa5" stroke-dasharray="6 5" stroke-width="2"/>' +
        '<text x="125" y="325" fill="#c9bfa5" font-size="11" font-family="Courier New">ENCOSTO DO BANCO</text>' +
        '<text x="385" y="325" fill="#c9bfa5" font-size="11" font-family="Courier New">FORRO DO CASACO</text>');

      var list = [
        { x: 190, y: 95, tag: 'B1' }, { x: 190, y: 175, tag: 'B2' }, { x: 190, y: 255, tag: 'B3' },
        { x: 450, y: 95, tag: 'C1' }, { x: 450, y: 175, tag: 'C2' }, { x: 450, y: 255, tag: 'C3' }
      ];
      spots(K, list, { label: function (c) { return 'Costuras apalpadas: ' + c + '/6'; }, onRead: function (i, e) {
        var rigid = (i === bad);
        var val = rigid ? K.rng.int(76, 94) : K.rng.int(10, 22);
        K.sfx(rigid ? 'playPaper' : 'playClick');
        if (rigid) e.innerHTML = '<div style="font-size:18px;text-align:center;margin-top:8px">🎞️</div>';
        K.readout([
          ['Segmento', list[i].tag],
          ['Rigidez tátil', val + ' N/m'],
          ['Tato / Conteúdo', rigid ? 'Objeto laminar rígido costurado (microfilme/mapa)' : 'Estofamento macio uniforme']
        ]);
      } });
      K.readout([['Tarefa', 'Apalpe os 6 segmentos B1..B3 e C1..C3']]);
      return K.cleanup;
    });

  /* ==================================================================
   * SEMANA 6 — CONTRAESPIONAGEM (29 a 31)
   * ================================================================== */

  /* 29. GRADE DE CARDANO (DECODIFICADOR) */
  def('cipher_decoder', 'Decodificação Esteganográfica com Grade de Cardano',
    'Teste as 4 rotações da Grade Perfurada (A, B, C, D) sobre a carta encontrada no veículo e leia a frase formada pelas janelas recortadas.',
    'MANUAL DE CRIPTOGRAFIA — 2ª DIRETORIA',
    ['Carta inocente: todas as 4 rotações geram palavras soltas sem nexo', 'Ordem subversiva oculta: 1 rotação forma frase militar/rebelde clara', 'Teste todas as 4 posições da máscara (A, B, C, D)'],
    function (el, ctx) {
      var K = kit(el, ctx, 'cipher_decoder');
      var words = [
        'QUERIDA', 'TIA', 'MANDO', 'TRÊS', 'SACOS', 'DE',
        'CEBOLA', 'PARA', 'O', 'JANTAR', 'DO', 'PRIMO',
        'ONTEM', 'CHOVEU', 'PERTO', 'DA', 'VELHA', 'ESTAÇÃO',
        'COMPREI', 'BOTAS', 'NOVAS', 'NO', 'MERCADO', 'SUL',
        'ABRAÇOS', 'AOS', 'VIZINHOS', 'DE', 'SEMPRE', 'AMÉM'
      ];
      var holes = [
        [0, 5, 11, 16, 23],
        [2, 7, 13, 19, 25],
        [1, 8, 14, 21, 27],
        [3, 9, 15, 22, 28]
      ];
      var secretRot = K.isDefect ? K.rng.int(0, 3) : -1;
      if (secretRot >= 0) {
        var msg = K.rng.pick([
          ['SABOTAR', 'PONTE', 'SETOR', 'QUATRO', 'AMANHÃ'],
          ['ENTREGAR', 'ARMAS', 'CÉLULA', 'NORTE', 'MEIA-NOITE'],
          ['QUEIMAR', 'ARQUIVO', 'POSTO', 'FRONTEIRA', 'HOJE']
        ]);
        holes[secretRot].forEach(function (idx, k) { words[idx] = msg[k]; });
      }

      K.bg('<rect width="640" height="360" fill="#1e1c18"/>');
      var gridEl = K.abs('fga-paper', 70, 22, 500, 290, '');
      var curRot = -1;
      var tr = K.track(4, function (c) { return 'Posições da grade testadas: ' + c + '/4'; });

      function renderGrid() {
        var activeHoles = curRot >= 0 ? holes[curRot] : [];
        var html = '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;padding:16px">';
        words.forEach(function (w, idx) {
          var open = curRot < 0 || activeHoles.indexOf(idx) >= 0;
          html += '<div style="padding:10px 4px;text-align:center;font-size:11px;font-weight:bold;border:1px solid #9c8f70;background:' +
            (curRot < 0 ? 'transparent' : (open ? '#fff7c2;outline:2px solid #b0182a' : '#2a2722;color:#2a2722')) + '">' + esc(w) + '</div>';
        });
        gridEl.innerHTML = html + '</div>';
      }
      renderGrid();

      ['A (0°)', 'B (90°)', 'C (180°)', 'D (270°)'].forEach(function (lbl, rIdx) {
        K.button('🔲 Grade ' + lbl, function (ev, b) {
          curRot = rIdx;
          K.controls.querySelectorAll('.fga-btn').forEach(function (x) { x.classList.remove('fga-on'); });
          b.classList.add('fga-on');
          K.sfx('playPaper');
          renderGrid();
          tr.hit(rIdx);
          var extracted = holes[rIdx].map(function (i) { return words[i]; }).join(' • ');
          K.readout([['Posição da Grade', lbl], ['Palavras nas janelas', extracted]]);
        });
      });
      K.readout([['Documento', 'Carta manuscrita apreendida na cabine'], ['Tarefa', 'Encaixe a Grade de Cardano nas 4 posições']]);
      return K.cleanup;
    });

  /* 30. VERIFICADOR DE CÉDULAS & SÉRIES */
  def('currency_checker', 'Mesa de Filigrana + Boletim de Séries Falsas',
    '1º Ligue a Retroiluminação para checar a marca-d’água das 3 cédulas. 2º Clique em cada cédula com a lupa magnética para conferir o nº de série contra o Boletim do Banco Estatal.',
    'BOLETIM DO BANCO CENTRAL DE KRAVÓVIA',
    ['Toda cédula autêntica exibe Marca-d’Água da Estrela Estatal', 'Prefixos válidos 1985: KR-41, KR-58, KR-72', 'Lotes FALSOS/ROUBADOS: KR-00, KR-99, VL-13', 'Ausência de marca-d’água ou lote proibido = fraude'],
    function (el, ctx) {
      var K = kit(el, ctx, 'currency_checker');
      var badNote = K.isDefect ? K.rng.int(0, 2) : -1;
      var badMode = K.rng.int(0, 1); // 0 sem marca d'água, 1 série falsa
      var prefixes = ['KR-41', 'KR-58', 'KR-72'];
      var notes = [0, 1, 2].map(function (i) {
        var fakeSer = (i === badNote && badMode === 1);
        var noMark = (i === badNote && badMode === 0);
        var pref = fakeSer ? K.rng.pick(['KR-99', 'KR-00', 'VL-13']) : prefixes[i];
        return { ser: pref + '-' + K.rng.int(1040, 9890), watermark: !noMark };
      });

      K.bg('<rect width="640" height="360" fill="#1b1a17"/>');
      var backlight = false, checked = {};
      var noteEls = notes.map(function (n, i) {
        var e = K.abs('', 30 + i * 200, 75, 180, 180, '');
        e.style.cssText += 'background:#cad6be;border:3px solid #3c4f38;padding:10px;cursor:pointer;color:#1b2618;';
        K.on(e, 'click', function () {
          checked[i] = true;
          K.sfx('playClick');
          e.style.outline = '2px solid #e0b84a';
          upd();
          K.readout([
            ['Cédula inspecionada', 'Nota #' + (i + 1) + ' (100 Créditos ₵)'],
            ['Número de Série', n.ser],
            ['Marca-d’água (contra-luz)', backlight ? (n.watermark ? 'Estrela Estatal nítida' : 'AUSENTE (papel opaco liso)') : 'Ligue a retroiluminação para ver']
          ]);
        });
        return e;
      });

      function drawNotes() {
        noteEls.forEach(function (e, i) {
          var n = notes[i];
          e.style.background = backlight ? '#eef7d2' : '#cad6be';
          e.innerHTML = '<div style="font-size:11px;font-weight:bold">BANCO DE KRAVÓVIA</div><div style="font-size:24px;font-weight:bold;margin:8px 0">₵ 100</div>' +
            '<div style="height:56px;border:1px dashed #6b7d64;display:flex;align-items:center;justify-content:center;font-size:26px">' +
            (backlight ? (n.watermark ? '<span style="opacity:.45;color:#4f6642">★</span>' : '<span style="font-size:10px;color:#999">(sem marca)</span>') : '') +
            '</div><div style="margin-top:10px;font-size:12px;font-weight:bold">SÉRIE: ' + n.ser + '</div>';
        });
      }
      drawNotes();

      function upd() {
        var c = Object.keys(checked).length;
        var p = (backlight ? 34 : 0) + c * 22;
        K.mark(Math.min(100, p), 'Cédulas verificadas: ' + c + '/3' + (backlight ? ' + luz' : ''));
      }

      K.button('💡 RETROILUMINAÇÃO FILIGRANADA', function (ev, b) {
        backlight = !backlight;
        b.classList.toggle('fga-on', backlight);
        K.sfx('playUV');
        drawNotes();
        upd();
      });
      K.readout([['Tarefa', 'Acenda a retroiluminação e clique nas 3 cédulas para auditar séries']]);
      return K.cleanup;
    });

  /* 31. TELEFONE VERMELHO DO COMITÊ */
  def('red_phone', 'Verificação Telefônica Direta com o Ramal Ministerial',
    'Verifique na mesa qual permissão/credencial o viajante apresentou, disque o Ramal Ministerial competente e confira a resposta oficial do Comissário de plantão.',
    'LISTA TELEFÔNICA CLASSIFICADA — SETOR 4',
    ['Ramal 11 — Ministério Sanitário (Alvará Fitossanitário)', 'Ramal 22 — Comando Noturno / Alfândega (Guias & Salvo-Conduto)', 'Ramal 33 — Comitê Central & Imprensa (Credenciais do Partido)', 'Ramal 44 — Chancelaria Diplomática (Passaportes/Vistos Oficiais)'],
    function (el, ctx) {
      var K = kit(el, ctx, 'red_phone'), I = K.info;
      var perms = (ctx.encounter && ctx.encounter.documents && ctx.encounter.documents.permits) || [];
      var perm = perms[0] || null;
      var pType = perm ? (perm.type || perm.id || 'partido') : (I.driver && I.driver.isOfficial ? 'diplomatico' : 'alfandega');
      var rightExt = pType === 'sanitario' ? '11' : ((pType === 'noturno' || pType === 'alfandega') ? '22' : ((pType === 'partido' || pType === 'imprensa') ? '33' : '44'));
      var docLabel = perm ? (perm.name || perm.title || ('Permissão: ' + pType.toUpperCase())) : ('Trânsito Fronteiriço — ' + I.passport.id);

      K.bg('<rect width="640" height="360" fill="#1e1a18"/>');
      K.abs('fga-paper', 25, 25, 270, 310,
        '<div style="padding:12px;font-size:12px;line-height:1.6">' +
        '<b>CREDENCIAL EM ANÁLISE</b><hr>' +
        'Portador: <b>' + esc(I.name) + '</b><br>' +
        'Documento: <b>' + esc(docLabel) + '</b><br>' +
        'Categoria: <b>' + esc(pType.toUpperCase()) + '</b><br>' +
        'Veículo: ' + esc(I.plate) + '<hr>' +
        '<span style="font-size:11px;color:#5a4a38">Consulte a Lista Classificada ao lado e disque o ramal correto do ministério emissor.</span></div>');

      var phone = K.abs('', 320, 25, 295, 310,
        '<div style="background:#7a1616;border:4px solid #3a0808;border-radius:12px;padding:14px;height:100%;color:#ffe9d6">' +
        '<div style="font-weight:bold;text-align:center;letter-spacing:1px;margin-bottom:10px">☎️ LINHA VERMELHA KRV</div>' +
        '<div class="screen" style="background:#140808;border:2px solid #4a1212;padding:10px;min-height:175px;font-size:12px;line-height:1.5;color:#ffd3a8">Escolha o ramal ministerial abaixo para discar…</div></div>');
      var scr = phone.querySelector('.screen');

      [['11', 'Ramal 11 • Sanitário'], ['22', 'Ramal 22 • Alfândega/Noturno'], ['33', 'Ramal 33 • Partido/Imprensa'], ['44', 'Ramal 44 • Chancelaria']].forEach(function (ext) {
        K.button('☎️ ' + ext[1], function (ev, b) {
          K.sfx('playClick');
          if (ext[0] !== rightExt) {
            scr.innerHTML = '<b>RAMAL ' + ext[0] + ':</b><br>“Setor errado, inspetor! Documento tipo <b>' + esc(pType.toUpperCase()) + '</b> não pertence a este ministério. Consulte a tabela!”';
            K.mark(35, 'Ramal incorreto — disque o ministério competente');
            return;
          }
          b.classList.add('fga-on');
          if (K.isDefect) {
            var reason = K.rng.pick([
              'CREDENCIAL REVOGADA HÁ 14 DIAS! Prenda o portador imediatamente.',
              'NÚMERO DE PROTOCOLO INEXISTENTE nos livros do Ministério!',
              'Esta credencial foi emitida para OUTRO titular (extraviada).'
            ]);
            scr.innerHTML = '<b>COMISSÁRIO DE PLANTÃO (RAMAL ' + ext[0] + '):</b><br><br>“Conferindo livro-mestre para ' + esc(I.name) + '… ALERTA: <b>' + esc(reason) + '</b>”';
          } else {
            scr.innerHTML = '<b>COMISSÁRIO DE PLANTÃO (RAMAL ' + ext[0] + '):</b><br><br>“Protocolo localizado no livro-mestre. Portador <b>' + esc(I.name) + '</b>, placa <b>' + esc(I.plate) + '</b> — <b>AUTORIZAÇÃO LEGÍTIMA E ATIVA</b>.”';
          }
          K.mark(100, 'Confirmação ministerial concluída');
        });
      });
      return K.cleanup;
    });


  /* ==================================================================
   * SEMANA 6 (cont.) & SEMANA 7+ — ESTADO DE SÍTIO (32 a 40)
   * ================================================================== */

  /* 32. DETECTOR DE METAIS NÃO-FERROSOS */
  def('nonferrous_detector', 'Tara de Aço + Varredura de Metais Nobres (Au/Ag/Cu)',
    '1º Ajuste o botão TARA DE AÇO até zerar a interferência da carroceria (0% Fe). 2º Arraste a bobina pelas 4 zonas do veículo observando o medidor Au/Ag/Cu.',
    'CALIBRAÇÃO METALÚRGICA KRV',
    ['1º Passo obrigatório: zerar interferência Fe (±3%)', 'Leitura Não-Ferrosa normal (fiação): < 12%', 'Leitura > 65% Au/Ag/Cu = lingotes, joias ou circuitos ocultos'],
    function (el, ctx) {
      var K = kit(el, ctx, 'nonferrous_detector'), I = K.info;
      var targetTare = K.rng.int(35, 75), tared = false;
      var badZ = (K.isDefect || K.isHint) ? K.rng.int(0, 3) : -1;
      K.bg(vehicleSVG(I, { mono: '#3d3b36' }));
      var g = vehicleGeom(I.kind);
      var zones = [0, 1, 2, 3].map(function (i) {
        return { x: g.body.x + i * (g.body.w / 4), y: g.body.y, w: g.body.w / 4, h: g.body.h };
      });
      var meter = K.abs('fga-panel', 20, 12, 260, 74, '');
      meter.style.marginTop = '0';

      function showMeter(feErr, nf, zName) {
        meter.innerHTML = '<div class="fga-row"><span>Interferência Fe</span><b>' + feErr + '% ' + (tared ? '✓' : '(zere!)') + '</b></div>' +
          '<div class="fga-row"><span>' + (zName || 'Au/Ag/Cu') + '</span><b' + (nf > 50 ? ' class="fga-warn"' : '') + '>' + nf + '% NÃO-FERROSO</b></div>';
      }
      showMeter(48, 0);

      var swept = {};
      K.slider('TARA DE AÇO (Fe)', 0, 100, 0, 1, function (v) {
        var err = Math.abs(v - targetTare);
        tared = err <= 3;
        showMeter(err, 0);
        if (tared) K.sfx('playClick');
        var cnt = Object.keys(swept).length;
        K.mark((tared ? 28 : 0) + cnt * 18, tared ? 'Tara zerada — varra as 4 zonas' : 'Ajuste a tara até ≤ 3%');
      });

      var sc = scanner(K, { zones: zones, size: 58, cls: '', html: '<div style="width:100%;height:100%;border-radius:50%;border:4px solid #c9a24a;background:rgba(201,162,74,.16)"></div>',
        label: function () { return ''; },
        onMove: function (x, y, hit) {
          if (hit < 0) return;
          if (!tared) { K.readout([['Erro de Calibração', 'Zere a TARA DE AÇO (≤ 3% Fe) antes de varrer a carroceria!']]); return; }
          swept[hit] = true;
          var nf = (hit === badZ) ? (K.isDefect ? K.rng.int(78, 94) : K.rng.int(42, 55)) : K.rng.int(3, 9);
          showMeter(0, nf, 'Zona ' + (hit + 1));
          if (nf > 65) K.sfx('playClick');
          var cnt = Object.keys(swept).length;
          K.mark(28 + cnt * 18, 'Zonas varridas com tara zerada: ' + cnt + '/4');
        } });
      return K.cleanup;
    });

  /* 33. NARIZ ELETRÔNICO (VAPORES QUÍMICOS) */
  def('gas_sniffer', 'Cromatógrafo de Vapores por Fole Manual',
    'Bombeie o fole de sucção 4 vezes para aspirar o ar interno do veículo pelas 4 colunas químicas (Éter, Amônia, Formol e Explosivo Plástico). Compare com o limite vermelho (15 PPM).',
    'LIMITE DE VAPORES — SEGURANÇA QUÍMICA',
    ['Faixa segura em todas as colunas: 0 a 15 PPM', 'Linha vermelha tracejada = 15 PPM', 'Coluna > 50 PPM = substância volátil clandestina', 'Complete as 4 bombeadas para leitura final'],
    function (el, ctx) {
      var K = kit(el, ctx, 'gas_sniffer');
      var cols = ['ÉTER', 'AMÔNIA', 'FORMOL', 'RDX / PLÁSTICO'];
      var badCol = K.isDefect ? K.rng.int(0, 3) : -1;
      var finals = cols.map(function (_, i) {
        return i === badCol ? K.rng.int(115, 148) : (K.isHint && i === 0 ? 19 : K.rng.int(2, 11));
      });
      var pumps = 0;

      K.bg('<rect width="640" height="360" fill="#1c1b18"/><line x1="60" y1="265" x2="580" y2="265" stroke="#b0182a" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<text x="485" y="258" fill="#ff7a7a" font-size="11" font-family="Courier New">LIMITE 15 PPM</text>');

      var bars = cols.map(function (c, i) {
        var wrap = K.abs('', 90 + i * 125, 50, 80, 250,
          '<div class="bar" style="position:absolute;bottom:0;left:12px;width:56px;height:2%;background:#5dff8a;transition:height .4s,background .4s"></div>' +
          '<div class="val" style="position:absolute;top:6px;width:100%;text-align:center;font-size:11px;color:#e8dfc8">0 PPM</div>');
        wrap.style.cssText += 'border:2px solid #555;background:rgba(0,0,0,.45);';
        K.abs('fga-tag', 84 + i * 125, 308, 100, 14, c);
        return wrap;
      });

      K.button('🪗 BOMBEAR FOLE DE AR (0/4)', function (ev, b) {
        if (pumps >= 4) return;
        pumps++;
        K.sfx('playPaper');
        b.textContent = '🪗 BOMBEAR FOLE DE AR (' + pumps + '/4)';
        var frac = pumps / 4;
        bars.forEach(function (w, i) {
          var v = Math.round(finals[i] * frac);
          var hPct = clamp(v / 160 * 100, 2, 98);
          var bar = w.querySelector('.bar');
          bar.style.height = hPct + '%';
          bar.style.background = v > 15 ? '#d93829' : '#5dff8a';
          w.querySelector('.val').textContent = v + ' PPM';
        });
        K.mark(pumps * 25, 'Amostragem cromatográfica: ' + pumps + '/4');
        if (pumps === 4) {
          b.disabled = true;
          K.readout(cols.map(function (c, i) { return [c, finals[i] + ' PPM', finals[i] > 15]; }));
        }
      });
      K.readout([['Cromatógrafo', 'Pronto — bombeie 4 vezes para saturar os sensores']]);
      return K.cleanup;
    });

  /* 34. AUDITORIA DE ODÔMETRO & COMBUSTÍVEL VS MAPA */
  def('odometer_audit', 'Cruzamento de Odômetro, Combustível e Tabela Rodoviária',
    '1º Inspecione o Carimbo do Posto Anterior, 2º Leia o Painel do Veículo, e 3º Deslize a Régua Rodoviária até a distância oficial da cidade de origem.',
    'TABELA RODOVIÁRIA DO MINISTÉRIO DOS TRANSPORTES',
    ['KM Rodados = Odômetro Atual − Odômetro Anterior', 'Tolerância máxima sobre rota oficial: ± 35 km', 'KM negativo ou lacre partido = odômetro adulterado', 'Excesso > 120 km = desvio por fronteira clandestina'],
    function (el, ctx) {
      var K = kit(el, ctx, 'odometer_audit'), I = K.info;
      var officialKm = K.rng.int(95, 240);
      var prevOdo = K.rng.int(34200, 88400);
      var delta = officialKm + K.rng.int(-14, 18);
      var brokenCable = false;
      if (K.isDefect) {
        if (K.rng.chance(0.45)) { delta = -K.rng.int(45, 190); brokenCable = true; }
        else { delta = officialKm + K.rng.int(240, 410); }
      }
      var curOdo = prevOdo + delta;

      K.bg('<rect width="640" height="360" fill="#211e1a"/>');
      K.abs('fga-paper', 20, 20, 280, 150,
        '<div style="padding:10px;font-size:12px;line-height:1.55"><b>GUIA DE TRÂNSITO & MAPA</b><br>Origem: <b>' + esc(I.origin) + '</b> (' + esc(I.countryName) + ')<br>' +
        'Distância Oficial até o Setor 4: <b>' + officialKm + ' km</b><br>Odômetro no Posto Anterior: <b>' + prevOdo + ' km</b></div>');

      K.abs('', 320, 20, 300, 150,
        '<div style="background:#161616;border:3px solid #666;border-radius:8px;padding:12px;height:100%;color:#e8dfc8">' +
        '<div style="font-size:11px;color:#c9bfa5">PAINEL DO VEÍCULO (' + esc(I.model) + ')</div>' +
        '<div style="font-size:28px;letter-spacing:4px;background:#090909;padding:8px;margin:10px 0;border:2px inset #444;text-align:center">' + curOdo + ' km</div>' +
        '<div style="font-size:11px">Lacre do cabo: <b>' + (brokenCable ? 'ARRANHADO / VIOLADO' : 'CHUMBO ÍNTEGRO') + '</b></div></div>');

      var calcBox = K.abs('fga-panel', 20, 190, 600, 145, '');
      calcBox.style.marginTop = '0';

      K.slider('RÉGUA DE AUDITORIA (alinhe em ' + officialKm + ' km)', 50, 300, 50, 1, function (v) {
        var aligned = Math.abs(v - officialKm) <= 6;
        var diff = delta - v;
        calcBox.innerHTML =
          '<div class="fga-row"><span>Régua posicionada em</span><b>' + v + ' km ' + (aligned ? '(ALINHADA À ROTA ✓)' : '') + '</b></div>' +
          '<div class="fga-row"><span>KM Efetivamente Percorridos (Atual − Anterior)</span><b>' + delta + ' km</b></div>' +
          '<div class="fga-row"><span>Desvio apurado frente à régua</span><b' + (Math.abs(diff) > 35 || delta < 0 ? ' class="fga-warn"' : '') + '>' + (diff >= 0 ? '+' : '') + diff + ' km</b></div>';
        if (aligned) { K.mark(100, 'Auditoria rodoviária calculada'); K.sfx('playClick'); }
        else K.mark(50, 'Alinhe a régua na distância oficial (' + officialKm + ' km)');
      });
      calcBox.innerHTML = '<span class="fga-dim">Mova a Régua de Auditoria abaixo até a distância oficial da cidade de origem (' + officialKm + ' km).</span>';
      return K.cleanup;
    });

  /* 35. RAIO-X RETROESPALHAMENTO (BACKSCATTER) */
  def('backscatter_xray', 'Sintonia Dupla de Penetração kV & Filtro Compton',
    'Caixas forradas a chumbo bloqueiam o Raio-X comum. Sintonize simultaneamente a Tensão (kV) e o Filtro Compton (%) até furar a blindagem e revelar o interior.',
    'MANUAL BACKSCATTER Z-1986',
    ['Chumbo opaco desaparece apenas na janela exata de sintonia', 'Carga legal blindada: isótopos médicos declarados / peças maciças', 'Silhueta de fuzis, explosivos ou lingotes ocultos = contrabando'],
    function (el, ctx) {
      var K = kit(el, ctx, 'backscatter_xray');
      var targetKv = K.rng.int(155, 195), targetComp = K.rng.int(52, 78);
      var kv = 60, comp = 15;

      K.bg('<rect width="640" height="360" fill="#04131c"/>');
      var screen = K.abs('', 80, 20, 480, 310, '');
      screen.style.cssText += 'border:4px solid #1e6b7b;background:#020a10;overflow:hidden;position:absolute;';

      function draw() {
        var err = Math.abs(kv - targetKv) * 0.7 + Math.abs(comp - targetComp) * 0.9;
        var clarity = clamp(1 - err / 55, 0, 1);
        var innerSvg = '<svg viewBox="0 0 480 310" width="100%" height="100%">';
        if (K.isDefect) {
          innerSvg += '<g opacity="' + clarity.toFixed(2) + '" fill="#00f0ff">' +
            '<rect x="90" y="130" width="210" height="22" rx="3"/><rect x="270" y="130" width="60" height="44"/>' +
            '<rect x="140" y="152" width="18" height="42" transform="rotate(14 140 152)"/>' +
            '<rect x="110" y="210" width="90" height="40" stroke="#00f0ff" fill="rgba(0,240,255,.25)"/>' +
            '<rect x="220" y="210" width="90" height="40" stroke="#00f0ff" fill="rgba(0,240,255,.25)"/>' +
            '<text x="115" y="95" fill="#7df9ff" font-size="13" font-family="Courier New">DENSIDADE ORGÂNICA/BÉLICA OCULTA</text></g>';
        } else {
          innerSvg += '<g opacity="' + clarity.toFixed(2) + '" stroke="#00e5ff" fill="rgba(0,229,255,.15)" stroke-width="2">' +
            '<circle cx="160" cy="155" r="45"/><circle cx="160" cy="155" r="16"/>' +
            '<circle cx="310" cy="155" r="45"/><circle cx="310" cy="155" r="16"/>' +
            '<text x="125" y="250" fill="#7df9ff" font-size="13" font-family="Courier New">ENGRENAGENS E EIXOS PADRÃO</text></g>';
        }
        innerSvg += '<rect width="480" height="310" fill="rgba(8,20,28,' + (1 - clarity * 0.92).toFixed(2) + ')"/>';
        innerSvg += '</svg>';
        screen.innerHTML = innerSvg;

        var pct = Math.round(clarity * 100);
        if (clarity > 0.86) {
          K.mark(100, 'Blindagem penetrada com nitidez máxima');
          K.sfx('playXray');
          if (K.isDefect || K.isHint) K.reveal('reveal_hidden');
        } else {
          K.mark(Math.min(85, pct), 'Nitidez Backscatter: ' + pct + '%');
        }
        K.readout([['Penetração', kv + ' kV'], ['Filtro Compton', comp + '%'], ['Transparência do Chumbo', pct + '%']]);
      }

      K.slider('TENSÃO (kV)', 40, 220, 60, 1, function (v) { kv = v; draw(); });
      K.slider('COMPTON (%)', 0, 100, 15, 1, function (v) { comp = v; draw(); });
      draw();
      return K.cleanup;
    });

  /* 36. REAGENTE LUMINOL */
  def('luminol_spray', 'Borrifamento de Luminol em Câmara Escura',
    '1º Apague a luz da guarita para ativar a câmara escura. 2º Clique nos 4 quadrantes do porta-malas/caçamba para borrifar Luminol e observar se há quimioluminescência.',
    'PERÍCIA FORENSE BIOLÓGICA — LUMINOL',
    ['Exige ambiente escuro para leitura válida', 'Superfície limpa: névoa violeta fraca que desaparece', 'Brilho AZUL-CIANO intenso (respingos/arrasto) = sangue lavado'],
    function (el, ctx) {
      var K = kit(el, ctx, 'luminol_spray');
      var dark = false;
      var badQ = K.isDefect ? K.rng.int(0, 3) : -1;
      K.bg('<rect width="640" height="360" fill="#3a352f"/><rect x="60" y="30" width="520" height="290" fill="#4a443c" stroke="#1a1917" stroke-width="4"/>');
      var shade = K.abs('', 60, 30, 520, 290, '');
      shade.style.cssText += 'background:rgba(0,0,0,0);pointer-events:none;transition:background .3s;';

      var tr = K.track(4, function (c) { return 'Quadrantes borrifados no escuro: ' + c + '/4'; });
      var quads = [
        { x: 60, y: 30, n: 'Q1 • Canto Sup. Esq.' }, { x: 320, y: 30, n: 'Q2 • Canto Sup. Dir.' },
        { x: 60, y: 175, n: 'Q3 • Assoalho Esq.' }, { x: 320, y: 175, n: 'Q4 • Assoalho Dir.' }
      ];

      quads.forEach(function (q, idx) {
        var box = K.abs('', q.x, q.y, 260, 145, '<div style="padding:8px;font-size:11px;color:#c9bfa5">' + q.n + '</div>');
        box.style.cssText += 'border:1px dashed rgba(255,255,255,.25);cursor:crosshair;';
        K.on(box, 'click', function () {
          if (!dark) {
            K.readout([['Luz Ambiente Acesa', 'Apague a luz da câmara antes de borrifar o Luminol!']]);
            return;
          }
          K.sfx('playPaper');
          if (idx === badQ) {
            box.innerHTML = '<svg viewBox="0 0 260 145" width="100%" height="100%">' +
              '<circle cx="90" cy="65" r="24" fill="rgba(0,245,255,.75)"/><circle cx="130" cy="80" r="14" fill="rgba(0,245,255,.85)"/>' +
              '<path d="M85 70 Q150 110 230 95" stroke="#00f5ff" stroke-width="12" fill="none" opacity=".7"/></svg>';
          } else {
            box.style.background = 'rgba(40,50,95,.22)';
          }
          tr.hit(idx);
          K.readout([['Quadrante', q.n], ['Quimioluminescência', idx === badQ ? 'FORTE EMISSÃO AZUL-CIANO PERSISTENTE' : 'Negativa (fundo neutro)']]);
        });
      });

      K.button('🌑 APAGAR LUZ AMBIENTE', function (ev, b) {
        dark = !dark;
        b.classList.toggle('fga-on', dark);
        shade.style.background = dark ? 'rgba(3,5,14,.86)' : 'rgba(0,0,0,0)';
        K.sfx('playClick');
      });
      K.readout([['Instrução', '1º Apague a luz ambiente → 2º Borrife os 4 quadrantes']]);
      return K.cleanup;
    });

  /* 37. ESPECTRÔMETRO ACÚSTICO DE MOTOR */
  def('engine_acoustic', 'Sincronia Harmônica do Motor vs Gabarito do CRLV',
    'Ajuste a Fase e o Ganho no osciloscópio para sobrepor a Onda Captada no Capô (amarela) sobre o Gabarito de Fábrica do CRLV (verde). Verifique se os harmônicos coincidem.',
    'ACÚSTICA DE MOTORES HOMOLOGADOS KRV',
    ['Motor original do CRLV: as duas curvas se encaixam com mesmo nº de picos', 'Frequência dobrada / picos extras = motor V8/Turbo clandestino de fuga'],
    function (el, ctx) {
      var K = kit(el, ctx, 'engine_acoustic'), I = K.info;
      var targetPhase = K.rng.int(20, 80);
      var phase = 0;
      var baseFreq = I.kind === 'moto' ? 2 : (I.kind === 'truck' ? 3 : 4);
      var liveFreq = K.isDefect ? baseFreq + 3 : baseFreq;

      K.bg('<rect width="640" height="360" fill="#181816"/>');
      var scr = K.abs('', 30, 20, 580, 260,
        '<svg viewBox="0 0 580 260" width="100%" height="100%"><rect width="580" height="260" fill="#04180b"/>' +
        '<polyline class="ref" fill="none" stroke="#3dff7a" stroke-width="2.5" stroke-dasharray="6 3"/>' +
        '<polyline class="live" fill="none" stroke="#ffd24a" stroke-width="2.5"/></svg>');
      var refPl = scr.querySelector('.ref'), livePl = scr.querySelector('.live');

      function draw() {
        var pRef = [], pLive = [];
        var shift = (phase - targetPhase) * 0.08;
        for (var x = 0; x <= 580; x += 4) {
          var t = x / 580 * Math.PI * 2;
          var yr = 130 + Math.sin(t * baseFreq) * 65 + Math.sin(t * baseFreq * 2) * 20;
          var yl = 130 + Math.sin(t * liveFreq + shift) * 65 + Math.sin(t * liveFreq * 2 + shift) * (K.isDefect ? 42 : 20);
          pRef.push(x + ',' + yr.toFixed(1));
          pLive.push(x + ',' + yl.toFixed(1));
        }
        refPl.setAttribute('points', pRef.join(' '));
        livePl.setAttribute('points', pLive.join(' '));

        var aligned = Math.abs(phase - targetPhase) <= 4;
        if (aligned) { K.mark(100, 'Fase sincronizada — compare a forma das ondas'); K.sfx('playClick'); }
        else K.mark(Math.max(25, 90 - Math.abs(phase - targetPhase)), 'Alinhe a fase da onda amarela com a verde');
        K.readout([
          ['Modelo no CRLV', I.model + ' (' + baseFreq + ' cilindros/ciclo)'],
          ['Harmônico captado no capô', liveFreq + ' picos/ciclo'],
          ['Sincronia de Fase', aligned ? 'SINCRONIZADA ✓' : 'deslocada']
        ]);
      }

      K.slider('SINCRONIA DE FASE', 0, 100, 0, 1, function (v) { phase = v; draw(); });
      draw();
      return K.cleanup;
    });

  /* 38. CÃO K-9 FISCAL (TINTA & DÓLARES) */
  def('k9_ink', 'Condução Guiada do Cão K-9 Fiscal em 5 Pontos',
    'Clique nos 5 pontos internos da cabine e bagagem para conduzir o focinho do K-9 Fiscal especializado em tinta calcográfica e papel-moeda estrangeiro.',
    'MANUAL CINOTÉCNICO FISCAL KRV',
    ['Ponto limpo: cão fareja e abana a cauda', 'Reação positiva: cão SENTA, trava e raspa a pata (odor de matriz/dólares)', 'Conduza o K-9 pelos 5 pontos do veículo'],
    function (el, ctx) {
      var K = kit(el, ctx, 'k9_ink'), I = K.info;
      var bad = (K.isDefect || K.isHint) ? K.rng.int(0, 4) : -1;
      K.bg(vehicleSVG(I));
      var pts = [
        { x: 155, y: 205, tag: 'PAINEL' }, { x: 245, y: 150, tag: 'QUEBRA-SOL' },
        { x: 325, y: 215, tag: 'ESTOFADO' }, { x: 410, y: 205, tag: 'MALETA' },
        { x: 500, y: 195, tag: 'FUNDO' }
      ];
      var dog = K.abs('', 40, 285, 56, 48, '<div style="font-size:34px;transition:all .35s">🐕</div>');

      spots(K, pts, { label: function (c) { return 'Pontos farejados pelo K-9: ' + c + '/5'; }, onRead: function (i) {
        K.place(dog, pts[i].x - 24, pts[i].y + 18, 56, 48);
        var alert = (i === bad);
        K.sfx('playDog', alert);
        dog.firstChild.textContent = alert ? '🐕‍🦺❗' : '🐕';
        K.readout([
          ['Local farejado', pts[i].tag],
          ['Comportamento K-9', alert ? 'SENTOU E RASPOU A PATA (odor intenso de tinta calcográfica/divisa!)' : 'Farejou e seguiu calmo (sem odor fiscal)']
        ]);
      } });
      K.readout([['Unidade K-9', 'Cão Fiscal "Buran" pronto — clique nos 5 locais']]);
      return K.cleanup;
    });

  /* 39. PAQUÍMETRO DE LACRES DE CHUMBO */
  def('seal_caliper', 'Medição Micrométrica + Verso + Teste de Tração 5 kgf',
    'Execute os 3 testes no lacre alfandegário de chumbo: 1º Feche o Paquímetro para medir o diâmetro, 2º Vire o verso do chumbo e 3º Acione o Dinamômetro de 5 kgf.',
    'GABARITO DE LACRES ALFANDEGÁRIOS KRV-85',
    ['Diâmetro oficial prensado: 13,8 a 14,2 mm', ' Punção frontal: KRV-85 • Verso: sem marcas de alicate/cola', 'Tração de 5 kgf: cabo deve suportar firme sem abrir'],
    function (el, ctx) {
      var K = kit(el, ctx, 'seal_caliper');
      var defectMode = K.isDefect ? K.rng.int(0, 2) : -1; // 0 diam, 1 verso colado, 2 rompe tração
      var diam = defectMode === 0 ? K.rng.float(15.6, 16.4, 1) : 14.0;
      var steps = { cal: false, flip: false, pull: false };
      var flipped = false, broken = false;

      K.bg('<rect width="640" height="360" fill="#211f1c"/><line x1="320" y1="0" x2="320" y2="180" stroke="#777" stroke-width="5"/>');
      var seal = K.abs('', 245, 115, 150, 150, '');

      function drawSeal() {
        var glue = (flipped && defectMode === 1);
        seal.innerHTML = '<svg viewBox="0 0 150 150" width="100%" height="100%">' +
          '<circle cx="75" cy="75" r="56" fill="#7d848a" stroke="#2b2e30" stroke-width="5"/>' +
          (broken ? '<line x1="25" y1="75" x2="125" y2="75" stroke="#1a1917" stroke-width="7"/>' : '') +
          (glue ? '<path d="M40 55 L110 95 M45 95 L105 50" stroke="#d9b84a" stroke-width="4"/>' : '') +
          '<text x="75" y="80" text-anchor="middle" font-size="15" font-weight="bold" fill="#222" font-family="Courier New">' +
          (flipped ? (glue ? 'COLA/RISCO' : 'VERSO LISO') : 'KRV-85') + '</text></svg>';
      }
      drawSeal();

      function upd() {
        var c = (steps.cal ? 1 : 0) + (steps.flip ? 1 : 0) + (steps.pull ? 1 : 0);
        K.mark(Math.round(c / 3 * 100), 'Ensaios no lacre: ' + c + '/3');
      }

      K.button('📏 1. FECHAR PAQUÍMETRO', function (ev, b) {
        steps.cal = true; b.classList.add('fga-on'); K.sfx('playClick'); upd();
        K.readout([['Diâmetro medido', fmt(diam, 1) + ' mm'], ['Padrão oficial', '14,0 mm (±0,2 mm)']]);
      });
      K.button('🔄 2. VIRAR FACE / VERSO', function (ev, b) {
        flipped = !flipped; steps.flip = true; b.classList.add('fga-on'); K.sfx('playClick'); drawSeal(); upd();
        K.readout([['Face visível', flipped ? 'VERSO DO CHUMBO' : 'ANVERSO (PUNÇÃO)'], ['Superfície', (flipped && defectMode === 1) ? 'Sulcos de alicate e brilho de resina epóxi' : 'Chumbo prensado uniforme']]);
      });
      K.button('🏋️ 3. TRAÇÃO 5 KGF', function (ev, b) {
        steps.pull = true; b.classList.add('fga-on');
        if (defectMode === 2) { broken = true; K.sfx('playCrowbar'); } else K.sfx('playClick');
        drawSeal(); upd();
        K.readout([['Ensaio de tração (5 kgf)', broken ? 'LACRE ABRIU — fio interno partido e recolado!' : 'Suportou 5,0 kgf sem folga']]);
      });
      K.readout([['Peça', 'Lacre de chumbo nº 44-K'], ['Tarefa', 'Execute Paquímetro + Verso + Tração']]);
      return K.cleanup;
    });

  /* 40. DOSSIÊ NEGRO DA POLÍCIA SECRETA */
  def('secret_dossier', 'Cruzamento de 3 Pastas Confidenciais da Polícia Secreta',
    'Abra e leia as 3 Pastas Classificadas do arquivo secreto (1. Família & Fronteira, 2. Vigilância Noturna, 3. Registro de Expurgos) cruzando-as com o motorista atual.',
    'DIRETIVA DA POLÍCIA SECRETA — GRAU NEGRO',
    ['Cidadão apto: nenhum vínculo ativo com células ou expurgos', 'Vínculo com célula rebelde, deserção ou mandado secreto = PRISÃO', 'Abra e audite todas as 3 pastas antes de laudar'],
    function (el, ctx) {
      var K = kit(el, ctx, 'secret_dossier'), I = K.info;
      var badFolder = K.isDefect ? K.rng.int(0, 2) : -1;
      var tr = K.track(3, function (c) { return 'Pastas confidenciais auditadas: ' + c + '/3'; });

      K.bg('<rect width="640" height="360" fill="#171614"/>');
      K.abs('fga-paper', 20, 20, 210, 320,
        '<div style="padding:10px;font-size:12px;line-height:1.55">' +
        '<b>ALVO SOB INVESTIGAÇÃO</b><hr>' +
        'Nome: <b>' + esc(I.name) + '</b><br>' +
        'Origem: ' + esc(I.countryName) + '<br>' +
        'Cidade: ' + esc(I.origin) + '<br>' +
        'Placa: <b>' + esc(I.plate) + '</b><br>' +
        'Veículo: ' + esc(I.model) + '</div>');

      var viewer = K.abs('fga-paper', 250, 20, 370, 320,
        '<div style="padding:14px;font-size:12px;line-height:1.6"><i>Selecione as 3 pastas confidenciais abaixo para abrir os microfilmes da Polícia Secreta…</i></div>');

      var cleanTexts = [
        '<b>PASTA 1 — VÍNCULOS FAMILIARES</b><hr>Nenhum parente de 1º grau listado em deserções de fronteira. Residência fixa confirmada pelo síndico de quarteirão.',
        '<b>PASTA 2 — ESCUTA & VIGILÂNCIA NOTURNA</b><hr>Sem reuniões clandestinas registradas nos últimos 24 meses. Frequenta apenas fila estatal de carvão e padaria.',
        '<b>PASTA 3 — EXPURGOS & MANDADOS SECRETOS</b><hr>Nada consta no Índex Negro de 1985. Cotas sindicais quitadas.'
      ];
      var dirtyTexts = [
        '<b>PASTA 1 — VÍNCULOS FAMILIARES [ALERTA NEGRO]</b><hr>Cônjuge desertou para Korinth há 40 dias levando plantas industriais. Ordem sigilosa Nº 908: <b>IMPEDIR SAÍDA E DETER PORTADOR</b>.',
        '<b>PASTA 2 — VIGILÂNCIA NOTURNA [ALERTA NEGRO]</b><hr>Fotografado às 02h40 transferindo caixas de um caminhão sem placa para o veículo <b>' + esc(I.plate) + '</b> em galpão da Resistência.',
        '<b>PASTA 3 — EXPURGOS DO COMITÊ [ALERTA NEGRO]</b><hr>Identificado como mensageiro sob codinome “Corvo Cinza”. Mandado de confisco e detenção imediata assinado pelo 4º Diretório.'
      ];

      ['📁 1. Família', '📁 2. Vigilância', '📁 3. Expurgos'].forEach(function (lbl, idx) {
        K.button(lbl, function (ev, b) {
          b.classList.add('fga-on');
          K.sfx('playPaper');
          viewer.innerHTML = '<div style="padding:14px;font-size:12px;line-height:1.6">' +
            (idx === badFolder ? dirtyTexts[idx] : cleanTexts[idx]) + '</div>';
          tr.hit(idx);
        });
      });
      return K.cleanup;
    });

  root.FRONTIER_FORENSIC_GAMES_B = G;
})(typeof window !== 'undefined' ? window : this);
