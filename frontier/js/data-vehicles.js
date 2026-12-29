/* ============================================================================
   FRONTEIRA DE FERRO — 232 Veículos Únicos (1938–1984) com Renderizador
   Isométrico 3/4 em Nanquim + Raio-X, Mundo (7 países, cores, nomes,
   retratos em nanquim e selos oficiais com tinta UV).
   Sem módulos ES: expõe window.FRONTIER_VEHICLES e window.FRONTIER_WORLD.
   ============================================================================ */
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // Utilitários de Cor, Hash Determinístico e XML
  // --------------------------------------------------------------------------
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function hexToRgb(hex) {
    var clean = String(hex || '#5a6a78').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var num = parseInt(clean, 16);
    if (isNaN(num)) return { r: 90, g: 106, b: 120 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function shadeColor(hex, percent) {
    var rgb = hexToRgb(hex);
    var amt = Math.round(2.55 * percent);
    var r = clamp(rgb.r + amt, 0, 255);
    var g = clamp(rgb.g + amt, 0, 255);
    var b = clamp(rgb.b + amt, 0, 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  // Envelhece levemente a pintura para dar aspecto fosco/gasto dos anos 1940–1985
  function vintagePaint(hex, year) {
    var rgb = hexToRgb(hex);
    var age = clamp((1985 - (Number(year) || 1970)) / 45, 0.15, 1);
    var mix = 0.12 + age * 0.14;
    var dustR = 138, dustG = 132, dustB = 118;
    var r = clamp(Math.round(rgb.r * (1 - mix) + dustR * mix), 0, 255);
    var g = clamp(Math.round(rgb.g * (1 - mix) + dustG * mix), 0, 255);
    var b = clamp(Math.round(rgb.b * (1 - mix) + dustB * mix), 0, 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function escapeXml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hashSeed(seed) {
    var s = String(seed == null ? 1337 : seed);
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1;
  }

  function createRng(seed) {
    var a = hashSeed(seed);
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length) % arr.length];
  }

  // --------------------------------------------------------------------------
  // Motor Isométrico 3/4 em Nanquim (viewBox 0 0 460 320)
  // Orientação: frente apontando para baixo-esquerda, carroceria subindo para
  // cima-direita — fiel à vista 3/4 clássica do caminhão-tanque na guarita.
  //   u: frente (0) -> traseira (+L)  => (+0.86, -0.42)
  //   v: lado direito/próximo (0) -> esquerdo/distante (+W) => (-0.84, -0.41)
  //   w: altura vertical para cima (+H) => (0, -1.0)
  // --------------------------------------------------------------------------
  var UX = 0.86;
  var UY = -0.42;
  var VX = -0.84;
  var VY = -0.41;

  function makeIso(ox, oy) {
    function pt(u, v, w) {
      return [
        +(ox + u * UX + v * VX).toFixed(1),
        +(oy + u * UY + v * VY - w).toFixed(1)
      ];
    }
    function ptsStr(arr) {
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var p = pt(arr[i][0], arr[i][1], arr[i][2]);
        out.push(p[0] + ',' + p[1]);
      }
      return out.join(' ');
    }
    function poly(arr, fill, stroke, sw, extra) {
      return (
        '<polygon points="' + ptsStr(arr) + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.4) + '" stroke-linejoin="round"' : '') +
        (extra ? ' ' + extra : '') + '/>'
      );
    }
    function line(a, b, stroke, sw, extra) {
      var p1 = pt(a[0], a[1], a[2]);
      var p2 = pt(b[0], b[1], b[2]);
      return (
        '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '"' +
        ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '" stroke-linecap="round"' +
        (extra ? ' ' + extra : '') + '/>'
      );
    }
    // Caixa isométrica com faces visíveis: frente (u=u1), lado (v=v1) e topo (w=w2)
    function box(u1, u2, v1, v2, w1, w2, colors, ink, sw) {
      sw = sw || 2.5;
      var s = '';
      // Face frontal (u=u1) — mais escura
      s += poly([[u1, v1, w1], [u1, v2, w1], [u1, v2, w2], [u1, v1, w2]], colors.front, ink, sw);
      // Face lateral próxima (v=v1) — tom médio
      s += poly([[u1, v1, w1], [u2, v1, w1], [u2, v1, w2], [u1, v1, w2]], colors.side, ink, sw);
      // Face superior (w=w2) — mais clara
      s += poly([[u1, v1, w2], [u2, v1, w2], [u2, v2, w2], [u1, v2, w2]], colors.top, ink, sw);
      return s;
    }
    // Caixa inclinada (cabine com para-brisa inclinado e opcional traseira inclinada)
    function slopedCab(uFrontBot, uFrontTop, uRearTop, uRearBot, v1, v2, w1, w2, colors, ink, sw) {
      sw = sw || 2.5;
      var s = '';
      // Face frontal inclinada (para-brisa)
      s += poly([[uFrontBot, v1, w1], [uFrontBot, v2, w1], [uFrontTop, v2, w2], [uFrontTop, v1, w2]], colors.front, ink, sw);
      // Face lateral próxima
      s += poly([[uFrontBot, v1, w1], [uRearBot, v1, w1], [uRearTop, v1, w2], [uFrontTop, v1, w2]], colors.side, ink, sw);
      // Teto
      s += poly([[uFrontTop, v1, w2], [uRearTop, v1, w2], [uRearTop, v2, w2], [uFrontTop, v2, w2]], colors.top, ink, sw);
      return s;
    }
    // Hachuras em nanquim sobre um plano lateral (v constante)
    function hatchSide(u1, u2, v, w1, w2, count, stroke, opacity) {
      var s = '<g opacity="' + (opacity || 0.35) + '">';
      var step = (u2 - u1) / Math.max(1, count);
      for (var i = 0; i < count; i++) {
        var uu = u1 + i * step;
        s += line([uu, v, w1], [uu + step * 0.45, v, w2], stroke, 1.15);
      }
      return s + '</g>';
    }
    // Hachuras em nanquim sobre face frontal (u constante)
    function hatchFront(u, v1, v2, w1, w2, count, stroke, opacity) {
      var s = '<g opacity="' + (opacity || 0.32) + '">';
      var step = (v2 - v1) / Math.max(1, count);
      for (var i = 0; i < count; i++) {
        var vv = v1 + i * step;
        s += line([u, vv, w1], [u, vv + step * 0.4, w2], stroke, 1.1);
      }
      return s + '</g>';
    }
    // Roda isométrica 3D robusta com banda de rodagem, aro, calota e sulcos
    function wheel(cu, cv, cw, r, tw, pal, xray) {
      var steps = 18;
      var frontPts = [];
      var backPts = [];
      for (var i = 0; i < steps; i++) {
        var a = (i / steps) * Math.PI * 2;
        var du = Math.cos(a) * r;
        var dw = Math.sin(a) * r;
        frontPts.push(pt(cu + du, cv, cw + dw));
        backPts.push(pt(cu + du, cv + tw, cw + dw));
      }
      // Envolver banda de rodagem unindo metade esquerda/inferior da roda
      var bandStr = '';
      var bandList = [];
      for (var b = 0; b < steps; b++) {
        bandList.push(backPts[b][0] + ',' + backPts[b][1]);
      }
      // Desenhar volume lateral do pneu via polígonos entre pontos traseiros e dianteiros
      var hull = '';
      for (var k = 0; k < steps; k++) {
        var kn = (k + 1) % steps;
        hull += '<polygon points="' +
          frontPts[k][0] + ',' + frontPts[k][1] + ' ' +
          frontPts[kn][0] + ',' + frontPts[kn][1] + ' ' +
          backPts[kn][0] + ',' + backPts[kn][1] + ' ' +
          backPts[k][0] + ',' + backPts[k][1] + '" fill="' + pal.tireDark + '"/>';
      }
      var backPoly = '<polygon points="' + bandList.join(' ') + '" fill="' + pal.tireDark + '" stroke="' + pal.ink + '" stroke-width="2.4" stroke-linejoin="round"/>';
      var fList = frontPts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
      var frontPoly = '<polygon points="' + fList + '" fill="' + pal.tire + '" stroke="' + pal.ink + '" stroke-width="2.4" stroke-linejoin="round"/>';

      // Aro e calota
      var rimPts = [];
      var hubPts = [];
      var rRim = r * 0.56;
      var rHub = r * 0.25;
      for (var m = 0; m < 14; m++) {
        var am = (m / 14) * Math.PI * 2;
        var rp = pt(cu + Math.cos(am) * rRim, cv - 0.3, cw + Math.sin(am) * rRim);
        var hp = pt(cu + Math.cos(am) * rHub, cv - 0.5, cw + Math.sin(am) * rHub);
        rimPts.push(rp[0] + ',' + rp[1]);
        hubPts.push(hp[0] + ',' + hp[1]);
      }
      var rimPoly = '<polygon points="' + rimPts.join(' ') + '" fill="' + pal.rim + '" stroke="' + pal.ink + '" stroke-width="1.7" stroke-linejoin="round"/>';
      var hubPoly = '<polygon points="' + hubPts.join(' ') + '" fill="' + pal.hub + '" stroke="' + pal.ink + '" stroke-width="1.3" stroke-linejoin="round"/>';

      // Sulcos do pneu + parafusos
      var treads = '';
      for (var t = 0; t < 8; t++) {
        var at = (t / 8) * Math.PI * 2;
        var pOut = pt(cu + Math.cos(at) * (r * 0.94), cv, cw + Math.sin(at) * (r * 0.94));
        var pIn = pt(cu + Math.cos(at) * (r * 0.72), cv, cw + Math.sin(at) * (r * 0.72));
        treads += '<line x1="' + pOut[0] + '" y1="' + pOut[1] + '" x2="' + pIn[0] + '" y2="' + pIn[1] + '" stroke="' + (xray ? 'rgba(0,229,255,0.45)' : '#2c3035') + '" stroke-width="1.3"/>';
      }
      var bolts = '';
      for (var bl = 0; bl < 5; bl++) {
        var ab = (bl / 5) * Math.PI * 2;
        var bp = pt(cu + Math.cos(ab) * (r * 0.39), cv - 0.5, cw + Math.sin(ab) * (r * 0.39));
        bolts += '<circle cx="' + bp[0] + '" cy="' + bp[1] + '" r="1.4" fill="' + (xray ? '#00e5ff' : '#26292d') + '"/>';
      }

      return '<g class="iso-wheel">' + backPoly + hull + frontPoly + treads + rimPoly + hubPoly + bolts + '</g>';
    }

    // Texto projetado no plano lateral (v constante, correndo de frente->traseira)
    function sideText(uStart, v, wMid, text, opts) {
      opts = opts || {};
      var p = pt(uStart, v, wMid);
      var fs = opts.fontSize || 16;
      var fill = opts.fill || '#1c242b';
      var stroke = opts.stroke || 'none';
      var sw = opts.strokeWidth || 0;
      var anchor = opts.anchor || 'middle';
      var ls = opts.letterSpacing || 1.2;
      return (
        '<text x="0" y="0" transform="matrix(' + UX + ' ' + UY + ' 0 1 ' + p[0] + ' ' + p[1] + ')"' +
        ' text-anchor="' + anchor + '" dominant-baseline="middle"' +
        ' font-family="\'Courier New\', Impact, monospace" font-weight="900" font-size="' + fs + '"' +
        ' letter-spacing="' + ls + '" fill="' + fill + '"' +
        (stroke !== 'none' ? ' stroke="' + stroke + '" stroke-width="' + sw + '" paint-order="stroke"' : '') +
        '>' + escapeXml(text) + '</text>'
      );
    }

    // Placa dianteira em perspectiva isométrica no para-choque frontal (u constante)
    function frontPlate(u, vCenter, wCenter, plateText, pal) {
      var p = pt(u - 0.6, vCenter, wCenter);
      var txt = escapeXml(plateText || 'KRV-0000');
      return (
        '<g class="vehicle-plate" transform="matrix(' + (-VX) + ' ' + (-VY) + ' 0 1 ' + p[0] + ' ' + p[1] + ')">' +
        '<rect x="-24" y="-7.5" width="48" height="15" rx="1.8" fill="' + pal.plateBg + '" stroke="' + pal.ink + '" stroke-width="1.6"/>' +
        '<rect x="-22" y="-5.5" width="3.8" height="11" fill="' + pal.accent + '"/>' +
        '<text x="2.2" y="3.2" text-anchor="middle" font-family="\'Courier New\', monospace" font-size="8.6" font-weight="800" fill="' + pal.plateText + '" letter-spacing="0.2">' + txt + '</text>' +
        '</g>'
      );
    }

    // Grade frontal metálica com filetes e faróis redondos creme/amarelos
    function frontGrille(u, v1, v2, w1, w2, pal, xray, slats, roundLights) {
      var vm = (v1 + v2) / 2;
      var span = v2 - v1;
      var gV1 = v1 + span * 0.24;
      var gV2 = v2 - span * 0.24;
      var gW1 = w1 + 4;
      var gW2 = w2 - 4;
      var s = '';
      // Moldura da grade
      s += poly([[u - 0.5, gV1, gW1], [u - 0.5, gV2, gW1], [u - 0.5, gV2, gW2], [u - 0.5, gV1, gW2]], pal.grilleBg, pal.ink, 1.8);
      // Filetes horizontais metálicos
      var n = slats || 4;
      for (var i = 1; i <= n; i++) {
        var ww = gW1 + ((gW2 - gW1) * i) / (n + 1);
        s += line([u - 0.8, gV1 + 1.5, ww], [u - 0.8, gV2 - 1.5, ww], pal.chrome, 1.45);
      }
      // Faróis redondos (ou retangulares)
      var lhW = (w1 + w2) * 0.52;
      var l1 = pt(u - 0.9, v1 + span * 0.13, lhW);
      var l2 = pt(u - 0.9, v2 - span * 0.13, lhW);
      var rx = roundLights === false ? 5.2 : 5.4;
      var ry = roundLights === false ? 4.0 : 5.8;
      // Feixe suave de luz apontando para baixo-esquerda
      if (!xray) {
        s += '<polygon points="' + l1[0] + ',' + (l1[1] - 4) + ' ' + (l1[0] - 46) + ',' + (l1[1] + 10) + ' ' + (l1[0] - 32) + ',' + (l1[1] + 28) + ' ' + l1[0] + ',' + (l1[1] + 5) + '" fill="url(#isoBeamGrad)" opacity="0.5"/>';
        s += '<polygon points="' + l2[0] + ',' + (l2[1] - 4) + ' ' + (l2[0] - 46) + ',' + (l2[1] + 10) + ' ' + (l2[0] - 32) + ',' + (l2[1] + 28) + ' ' + l2[0] + ',' + (l2[1] + 5) + '" fill="url(#isoBeamGrad)" opacity="0.4"/>';
      }
      s += '<ellipse cx="' + l1[0] + '" cy="' + l1[1] + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(22 ' + l1[0] + ' ' + l1[1] + ')" fill="' + pal.headlight + '" stroke="' + pal.ink + '" stroke-width="1.9"/>';
      s += '<ellipse cx="' + l2[0] + '" cy="' + l2[1] + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(22 ' + l2[0] + ' ' + l2[1] + ')" fill="' + pal.headlight + '" stroke="' + pal.ink + '" stroke-width="1.9"/>';
      s += '<circle cx="' + (l1[0] - 1) + '" cy="' + (l1[1] - 1.2) + '" r="1.8" fill="#ffffff" opacity="0.7"/>';
      s += '<circle cx="' + (l2[0] - 1) + '" cy="' + (l2[1] - 1.2) + '" r="1.8" fill="#ffffff" opacity="0.7"/>';
      // Emblema central acima da grade
      var emb = pt(u - 0.8, vm, gW2 + 3.2);
      s += '<circle cx="' + emb[0] + '" cy="' + emb[1] + '" r="2.6" fill="' + pal.chrome + '" stroke="' + pal.ink + '" stroke-width="1.1"/>';
      return s;
    }

    // Silhueta do motorista sentado ao volante dentro da cabine (atrás do para-brisa)
    function windshieldAndDriver(uBot, uTop, v1, v2, w1, w2, pal, xray, splitBar) {
      var padV = 6;
      var padW = 4;
      var s = '';
      // Moldura do vidro frontal
      s += poly([
        [uBot - 0.5, v1 + padV, w1 + padW],
        [uBot - 0.5, v2 - padV, w1 + padW],
        [uTop - 0.5, v2 - padV, w2 - padW],
        [uTop - 0.5, v1 + padV, w2 - padW]
      ], pal.windowFill, pal.ink, 2.0);

      // Motorista (sentado no lado esquerdo da cabine, próximo a v2*0.68)
      var dmU = (uBot + uTop) * 0.52;
      var dmV = v1 + (v2 - v1) * 0.66;
      var head = pt(dmU, dmV, w1 + (w2 - w1) * 0.58);
      var sh1 = pt(dmU, dmV - 10, w1 + padW + 1);
      var sh2 = pt(dmU, dmV + 10, w1 + padW + 1);
      var shTop = pt(dmU, dmV, w1 + (w2 - w1) * 0.42);
      var drvFill = xray ? 'rgba(0, 229, 255, 0.34)' : 'rgba(18, 22, 26, 0.78)';
      // Volante
      var wheelP = pt(dmU - 2, dmV, w1 + padW + 5);
      s += '<ellipse cx="' + wheelP[0] + '" cy="' + wheelP[1] + '" rx="7" ry="4.5" transform="rotate(20 ' + wheelP[0] + ' ' + wheelP[1] + ')" fill="none" stroke="' + (xray ? '#00e5ff' : '#111') + '" stroke-width="1.8"/>';
      // Ombros e cabeça
      s += '<path d="M ' + sh1[0] + ' ' + sh1[1] + ' Q ' + shTop[0] + ' ' + shTop[1] + ' ' + sh2[0] + ' ' + sh2[1] + ' Z" fill="' + drvFill + '"/>';
      s += '<circle cx="' + head[0] + '" cy="' + head[1] + '" r="6.4" fill="' + drvFill + '"/>';
      // Reflexo diagonal no vidro
      s += poly([
        [uBot - 0.7, v1 + padV + 4, w1 + padW + 2],
        [uBot - 0.7, v1 + padV + 13, w1 + padW + 2],
        [uTop - 0.7, v1 + padV + 18, w2 - padW - 1],
        [uTop - 0.7, v1 + padV + 9, w2 - padW - 1]
      ], pal.windowGloss, null, 0);
      // Divisória central vintage de para-brisa partido
      if (splitBar) {
        var vm = (v1 + v2) / 2;
        s += line([uBot - 0.8, vm, w1 + padW], [uTop - 0.8, vm, w2 - padW], pal.ink, 2.0);
      }
      return s;
    }

    // Bagageiro de teto opcional com grade metálica e mala amarrada
    function roofRack(u1, u2, v1, v2, wTop, pal, xray) {
      var s = '';
      var h = 7;
      // Pés
      s += line([u1 + 4, v1 + 3, wTop], [u1 + 4, v1 + 3, wTop + h], pal.ink, 1.8);
      s += line([u2 - 4, v1 + 3, wTop], [u2 - 4, v1 + 3, wTop + h], pal.ink, 1.8);
      s += line([u1 + 4, v2 - 3, wTop], [u1 + 4, v2 - 3, wTop + h], pal.ink, 1.8);
      s += line([u2 - 4, v2 - 3, wTop], [u2 - 4, v2 - 3, wTop + h], pal.ink, 1.8);
      // Mala/caixote no bagageiro
      var bu1 = u1 + (u2 - u1) * 0.22;
      var bu2 = u2 - (u2 - u1) * 0.16;
      var bv1 = v1 + 10;
      var bv2 = v2 - 10;
      s += box(bu1, bu2, bv1, bv2, wTop + 2, wTop + 13, {
        front: xray ? 'rgba(0,229,255,0.22)' : '#6e4a2d',
        side: xray ? 'rgba(0,229,255,0.18)' : '#875c39',
        top: xray ? 'rgba(0,229,255,0.28)' : '#9e6f49'
      }, pal.ink, 1.8);
      // Grade superior do bagageiro
      s += poly([[u1 + 2, v1 + 3, wTop + h], [u2 - 2, v1 + 3, wTop + h], [u2 - 2, v2 - 3, wTop + h], [u1 + 2, v2 - 3, wTop + h]], 'none', pal.chrome, 2.0);
      s += line([u1 + 2, v1 + 3, wTop + h], [u2 - 2, v1 + 3, wTop + h], pal.ink, 1.2);
      return s;
    }

    // Cilindro isométrico horizontal (tanque de caminhão-tanque LEITE / DIESEL / ÁGUA)
    function horizontalTank(u1, u2, vMid, wMid, rv, rw, pal, xray, sideLabel) {
      var s = '';
      var steps = 20;
      // Calcular ângulos tangentes extremos na projeção 2D para silhueta limpa do cilindro
      var backRing = [];
      var frontRing = [];
      var maxY = -1e9, minY = 1e9, maxI = 0, minI = 0;
      for (var i = 0; i < steps; i++) {
        var ang = (i / steps) * Math.PI * 2;
        var vv = vMid + Math.cos(ang) * rv;
        var ww = wMid + Math.sin(ang) * rw;
        var pf = pt(u1, vv, ww);
        var pb = pt(u2, vv, ww);
        frontRing.push({ p: pf, v: vv, w: ww, a: ang });
        backRing.push({ p: pb, v: vv, w: ww, a: ang });
        // Direção perpendicular ao eixo u = (UX, UY) é (UY, -UX) = (-0.42, -0.86)
        var proj = pf[0] * (-UY) + pf[1] * UX;
        if (proj > maxY) { maxY = proj; maxI = i; }
        if (proj < minY) { minY = proj; minI = i; }
      }

      // Corpo do cilindro dividido em 3 faixas de cel-shading (topo claro, meio prata, base escura)
      var tankBase = xray ? 'rgba(10, 74, 102, 0.55)' : '#cfd6db';
      var tankLight = xray ? 'rgba(0, 229, 255, 0.25)' : '#ebeff2';
      var tankDark = xray ? 'rgba(4, 34, 52, 0.78)' : '#949fa8';

      // Fundo traseiro do tanque (elipse)
      var backStr = backRing.map(function (o) { return o.p[0] + ',' + o.p[1]; }).join(' ');
      s += '<polygon points="' + backStr + '" fill="' + tankDark + '" stroke="' + pal.ink + '" stroke-width="2.5" stroke-linejoin="round"/>';

      // Envoltória principal (de minI até maxI percorrendo o lado visível)
      var shellPts = [];
      var idx = minI;
      var guard = 0;
      while (guard++ <= steps) {
        shellPts.push(frontRing[idx].p[0] + ',' + frontRing[idx].p[1]);
        if (idx === maxI) break;
        idx = (idx + 1) % steps;
      }
      // Se o arco percorrido foi o lado escondido, inverter direção
      var testMid = frontRing[(minI + 2) % steps];
      var isNearSide = testMid.v <= vMid + rv * 0.65;
      shellPts = [];
      var dir = isNearSide ? 1 : -1;
      // Construir lista de índices do arco visível (topo -> lado próximo -> base)
      var arcIdx = [];
      idx = minI;
      guard = 0;
      while (guard++ <= steps) {
        arcIdx.push(idx);
        if (idx === maxI) break;
        idx = (idx + dir + steps) % steps;
      }
      // Garantir que inclui o lado próximo (menor v)
      var hasNearV = arcIdx.some(function (ii) { return frontRing[ii].v < vMid - rv * 0.5; });
      if (!hasNearV) {
        arcIdx = [];
        dir = -dir;
        idx = minI;
        guard = 0;
        while (guard++ <= steps) {
          arcIdx.push(idx);
          if (idx === maxI) break;
          idx = (idx + dir + steps) % steps;
        }
      }

      for (var ai = 0; ai < arcIdx.length; ai++) {
        shellPts.push(frontRing[arcIdx[ai]].p[0] + ',' + frontRing[arcIdx[ai]].p[1]);
      }
      for (var bi = arcIdx.length - 1; bi >= 0; bi--) {
        shellPts.push(backRing[arcIdx[bi]].p[0] + ',' + backRing[arcIdx[bi]].p[1]);
      }
      s += '<polygon points="' + shellPts.join(' ') + '" fill="' + tankBase + '" stroke="' + pal.ink + '" stroke-width="2.6" stroke-linejoin="round"/>';

      // Faixa de brilho superior no cilindro
      var hiA = arcIdx[Math.min(1, arcIdx.length - 1)];
      var hiB = arcIdx[Math.min(3, arcIdx.length - 1)];
      s += '<polygon points="' +
        frontRing[hiA].p[0] + ',' + frontRing[hiA].p[1] + ' ' +
        frontRing[hiB].p[0] + ',' + frontRing[hiB].p[1] + ' ' +
        backRing[hiB].p[0] + ',' + backRing[hiB].p[1] + ' ' +
        backRing[hiA].p[0] + ',' + backRing[hiA].p[1] + '" fill="' + tankLight + '" opacity="0.85"/>';

      // Faixa de sombra inferior no cilindro
      var loA = arcIdx[Math.max(0, arcIdx.length - 4)];
      var loB = arcIdx[arcIdx.length - 1];
      s += '<polygon points="' +
        frontRing[loA].p[0] + ',' + frontRing[loA].p[1] + ' ' +
        frontRing[loB].p[0] + ',' + frontRing[loB].p[1] + ' ' +
        backRing[loB].p[0] + ',' + backRing[loB].p[1] + ' ' +
        backRing[loA].p[0] + ',' + backRing[loA].p[1] + '" fill="' + tankDark + '" opacity="0.72"/>';

      // Tampa frontal do cilindro (parcialmente atrás da cabine)
      var frontStr = frontRing.map(function (o) { return o.p[0] + ',' + o.p[1]; }).join(' ');
      s += '<polygon points="' + frontStr + '" fill="' + tankDark + '" stroke="' + pal.ink + '" stroke-width="2.4" stroke-linejoin="round"/>';

      // Aros/cintas metálicas de fixação envolvendo o tanque
      var strapUs = [u1 + (u2 - u1) * 0.24, u1 + (u2 - u1) * 0.56, u1 + (u2 - u1) * 0.84];
      for (var si = 0; si < strapUs.length; si++) {
        var su = strapUs[si];
        var strapPath = [];
        for (var sj = 0; sj < arcIdx.length; sj++) {
          var angS = frontRing[arcIdx[sj]].a;
          var sp = pt(su, vMid + Math.cos(angS) * (rv + 0.8), wMid + Math.sin(angS) * (rw + 0.8));
          strapPath.push((sj === 0 ? 'M ' : 'L ') + sp[0] + ' ' + sp[1]);
        }
        s += '<path d="' + strapPath.join(' ') + '" fill="none" stroke="' + pal.ink + '" stroke-width="2.6" stroke-linecap="round"/>';
      }

      // Escotilhas superiores + passarela no topo do tanque
      var hatchU1 = u1 + (u2 - u1) * 0.34;
      var hatchU2 = u1 + (u2 - u1) * 0.68;
      s += box(hatchU1 - 10, hatchU1 + 10, vMid - 10, vMid + 10, wMid + rw - 1, wMid + rw + 7, {
        front: tankDark, side: tankBase, top: tankLight
      }, pal.ink, 2.0);
      s += box(hatchU2 - 10, hatchU2 + 10, vMid - 10, vMid + 10, wMid + rw - 1, wMid + rw + 7, {
        front: tankDark, side: tankBase, top: tankLight
      }, pal.ink, 2.0);

      // Hachuras sutis em nanquim na base do tanque
      s += hatchSide(u1 + 10, u2 - 12, vMid - rv * 0.82, wMid - rw * 0.72, wMid - rw * 0.35, 10, pal.ink, 0.32);

      // Letreiro em perspectiva (ex: LEITE, DIESEL, ÁGUA, QUÍMICO)
      if (sideLabel) {
        var lblColor = xray ? '#00ffcc' : (sideLabel === 'LEITE' ? '#1e467a' : (sideLabel === 'QUÍMICO' ? '#8c2d19' : '#242c34'));
        s += sideText((u1 + u2) * 0.52, vMid - rv - 1.2, wMid + 1, sideLabel, {
          fontSize: sideLabel.length > 6 ? 15 : 20,
          fill: lblColor,
          stroke: xray ? '#03121b' : '#f2f5f7',
          strokeWidth: 2.2,
          letterSpacing: 1.6
        });
      }
      return s;
    }

    // Giroflex de emergência no teto
    function beacon(u, v, wTop, color, xray) {
      var p = pt(u, v, wTop);
      var fill = xray ? '#00ffcc' : (color || '#d62828');
      return (
        '<g class="iso-beacon">' +
        '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 2) + '" rx="6" ry="3.5" fill="#2c3137" stroke="#1a1917" stroke-width="1.6"/>' +
        '<path d="M ' + (p[0] - 5) + ' ' + (p[1] - 3) + ' Q ' + p[0] + ' ' + (p[1] - 16) + ' ' + (p[0] + 5) + ' ' + (p[1] - 3) + ' Z" fill="' + fill + '" stroke="#1a1917" stroke-width="1.8"/>' +
        '<circle cx="' + (p[0] - 1.5) + '" cy="' + (p[1] - 8) + '" r="1.5" fill="#ffffff" opacity="0.8"/>' +
        '</g>'
      );
    }

    // Estrela vermelha militar em perspectiva na lateral
    function sideStar(u, v, w, size, fill, ink) {
      var p = pt(u, v - 0.5, w);
      var pts = [];
      for (var i = 0; i < 10; i++) {
        var r = i % 2 === 0 ? size : size * 0.42;
        var a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push((Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1));
      }
      return '<polygon points="' + pts.join(' ') + '" transform="matrix(' + UX + ' ' + UY + ' 0 1 ' + p[0] + ' ' + p[1] + ')" fill="' + fill + '" stroke="' + ink + '" stroke-width="1.2"/>';
    }

    // Cruz vermelha médica na lateral
    function sideCross(u, v, w, size, fill, ink) {
      var p = pt(u, v - 0.5, w);
      var s = size;
      var t = size * 0.36;
      return (
        '<g transform="matrix(' + UX + ' ' + UY + ' 0 1 ' + p[0] + ' ' + p[1] + ')">' +
        '<rect x="' + (-s) + '" y="' + (-t) + '" width="' + (s * 2) + '" height="' + (t * 2) + '" fill="' + fill + '" stroke="' + ink + '" stroke-width="1.2"/>' +
        '<rect x="' + (-t) + '" y="' + (-s) + '" width="' + (t * 2) + '" height="' + (s * 2) + '" fill="' + fill + '" stroke="' + ink + '" stroke-width="1.2"/>' +
        '</g>'
      );
    }

    return {
      pt: pt,
      poly: poly,
      line: line,
      box: box,
      slopedCab: slopedCab,
      hatchSide: hatchSide,
      hatchFront: hatchFront,
      wheel: wheel,
      sideText: sideText,
      frontPlate: frontPlate,
      frontGrille: frontGrille,
      windshieldAndDriver: windshieldAndDriver,
      roofRack: roofRack,
      horizontalTank: horizontalTank,
      beacon: beacon,
      sideStar: sideStar,
      sideCross: sideCross
    };
  }

  // --------------------------------------------------------------------------
  // Paleta Cel-Shaded em Nanquim + Modo Raio-X
  // --------------------------------------------------------------------------
  function getPalette(colorHex, xray, year) {
    if (xray) {
      return {
        body: 'rgba(8, 58, 82, 0.62)',
        bodyTop: 'rgba(14, 92, 126, 0.56)',
        bodyDark: 'rgba(4, 34, 52, 0.78)',
        ink: '#00e5ff',
        inkSoft: 'rgba(0, 229, 255, 0.55)',
        windowFill: 'rgba(0, 229, 255, 0.16)',
        windowGloss: 'rgba(150, 255, 255, 0.25)',
        grilleBg: 'rgba(4, 30, 44, 0.85)',
        bumper: 'rgba(0, 185, 215, 0.4)',
        chrome: '#6bf4ff',
        tire: 'rgba(4, 28, 42, 0.9)',
        tireDark: 'rgba(2, 18, 28, 0.96)',
        rim: 'rgba(0, 229, 255, 0.34)',
        hub: '#00e5ff',
        headlight: '#8cfaff',
        taillight: '#ff6b6b',
        plateBg: '#062838',
        plateText: '#7df9ff',
        accent: '#00ffcc',
        tarp: 'rgba(10, 72, 96, 0.48)',
        tarpTop: 'rgba(16, 98, 128, 0.48)',
        tarpDark: 'rgba(5, 42, 58, 0.68)',
        wood: 'rgba(12, 74, 96, 0.52)',
        woodTop: 'rgba(16, 96, 122, 0.52)',
        woodDark: 'rgba(6, 46, 62, 0.7)',
        metal: 'rgba(16, 96, 124, 0.56)',
        metalTop: 'rgba(24, 128, 158, 0.56)',
        metalDark: 'rgba(8, 54, 74, 0.72)'
      };
    }
    var base = vintagePaint(colorHex || '#4b7aa1', year);
    return {
      body: base,
      bodyTop: shadeColor(base, 14),
      bodyDark: shadeColor(base, -20),
      ink: '#1a1917',
      inkSoft: 'rgba(26, 25, 23, 0.52)',
      windowFill: '#3b4f5c',
      windowGloss: 'rgba(235, 240, 232, 0.28)',
      grilleBg: '#232629',
      bumper: '#595852',
      chrome: '#d6d1be',
      tire: '#28292b',
      tireDark: '#18191b',
      rim: '#949389',
      hub: '#cec8b6',
      headlight: '#fae49c',
      taillight: '#b52824',
      plateBg: '#ece2c8',
      plateText: '#17181a',
      accent: '#a82222',
      tarp: '#667052',
      tarpTop: '#7a8564',
      tarpDark: '#4d563e',
      wood: '#8c6138',
      woodTop: '#a47548',
      woodDark: '#664526',
      metal: '#c2c6c4',
      metalTop: '#dcded9',
      metalDark: '#8e9494',
      rust: '#7a4526'
    };
  }

  function bodyColors(pal) {
    return { front: pal.bodyDark, side: pal.body, top: pal.bodyTop };
  }

  // --------------------------------------------------------------------------
  // Internos de Raio-X (Motor, Eixo, Tanque e Carga Oculta)
  // --------------------------------------------------------------------------
  function svgXrayInternals(iso, L, W) {
    var s = '<g opacity="0.82">';
    // Bloco do motor na frente
    s += iso.box(10, 44, W * 0.22, W * 0.78, 18, 44, {
      front: 'rgba(0,229,255,0.22)', side: 'rgba(0,229,255,0.18)', top: 'rgba(0,255,204,0.26)'
    }, '#00e5ff', 1.4);
    // Cardã / eixo central
    s += iso.line([44, W * 0.5, 24], [L - 36, W * 0.5, 24], '#00ffcc', 2.8, 'stroke-dasharray="7 4"');
    // Eixo dianteiro e traseiro
    s += iso.line([34, 4, 20], [34, W - 4, 20], '#00e5ff', 2.2);
    s += iso.line([L - 42, 4, 20], [L - 42, W - 4, 20], '#00e5ff', 2.2);
    // Tanque de combustível interno
    s += iso.box(L * 0.42, L * 0.58, 6, 26, 16, 30, {
      front: 'rgba(0,255,204,0.16)', side: 'rgba(0,255,204,0.12)', top: 'rgba(0,255,204,0.24)'
    }, '#00ffcc', 1.2);
    // Caixas internas de carga na traseira
    if (L >= 165) {
      s += iso.box(L * 0.62, L * 0.88, W * 0.18, W * 0.82, 26, 56, {
        front: 'rgba(0,229,255,0.12)', side: 'rgba(0,229,255,0.10)', top: 'rgba(0,229,255,0.18)'
      }, '#48f0ff', 1.1);
    }
    return s + '</g>';
  }

  function svgDamageMarks(iso) {
    var p = iso.pt(18, 18, 48);
    return (
      '<g opacity="0.82">' +
      '<path d="M ' + p[0] + ' ' + p[1] + ' l 10 -6 l -5 -7 l 12 -5" fill="none" stroke="#1a1917" stroke-width="2"/>' +
      '<circle cx="' + (p[0] - 4) + '" cy="' + (p[1] - 18) + '" r="8" fill="rgba(95,95,95,0.38)"/>' +
      '<circle cx="' + (p[0] - 12) + '" cy="' + (p[1] - 32) + '" r="11" fill="rgba(110,110,110,0.28)"/>' +
      '<circle cx="' + (p[0] - 6) + '" cy="' + (p[1] - 48) + '" r="13" fill="rgba(125,125,125,0.2)"/>' +
      '</g>'
    );
  }

  function svgCompartmentOverlays(compartments, opts) {
    var openedIds = (opts && opts.openedIds) || [];
    var xray = Boolean(opts && opts.xray);
    var out = '';
    for (var i = 0; i < compartments.length; i++) {
      var c = compartments[i];
      var rx = (c.x / 100) * 460;
      var ry = (c.y / 100) * 320;
      var rw = (c.w / 100) * 460;
      var rh = (c.h / 100) * 320;
      var isOpened = openedIds.indexOf(c.id) !== -1;

      if (xray) {
        if (c.hidden) {
          out +=
            '<g class="xray-hidden">' +
            '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" rx="4" fill="rgba(255, 214, 0, 0.22)" stroke="#ffd600" stroke-width="2" stroke-dasharray="5 3"/>' +
            '<text x="' + (rx + rw / 2).toFixed(1) + '" y="' + (ry + rh / 2 + 3).toFixed(1) + '" text-anchor="middle" font-family="monospace" font-size="9" font-weight="800" fill="#ffd600">CAVIDADE OCULTA</text>' +
            '</g>';
        } else {
          out +=
            '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" rx="3" fill="rgba(0, 229, 255, 0.07)" stroke="rgba(0, 229, 255, 0.45)" stroke-width="1.2" stroke-dasharray="4 3"/>';
        }
      }
      if (isOpened) {
        out +=
          '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" rx="4" fill="rgba(255, 196, 61, 0.16)" stroke="#ffc43d" stroke-width="1.8" stroke-dasharray="6 3"/>';
      }
    }
    return out;
  }

  function wrapIsoSVG(inner, compartments, opts, shadowPoly) {
    var xray = Boolean(opts && opts.xray);
    var bg = xray
      ? '<rect x="0" y="0" width="460" height="320" fill="#03121b"/>' +
        '<path d="M0 40 H460 M0 80 H460 M0 120 H460 M0 160 H460 M0 200 H460 M0 240 H460 M0 280 H460 M58 0 V320 M116 0 V320 M174 0 V320 M232 0 V320 M290 0 V320 M348 0 V320 M406 0 V320" stroke="rgba(0,229,255,0.09)" stroke-width="1"/>'
      : '';
    var shadow = shadowPoly || '';
    var overlays = svgCompartmentOverlays(compartments, opts);

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 320" width="100%" height="100%" class="vehicle-svg vehicle-iso' + (xray ? ' is-xray' : '') + '">' +
      '<defs>' +
      '<linearGradient id="isoBeamGrad" x1="100%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#fff4b8" stop-opacity="0.88"/>' +
      '<stop offset="100%" stop-color="#fff4b8" stop-opacity="0"/>' +
      '</linearGradient>' +
      '</defs>' +
      bg +
      shadow +
      inner +
      overlays +
      '</svg>'
    );
  }

  function groundShadow(iso, L, W, xray) {
    return iso.poly([
      [-8, -6, 0],
      [L + 10, -6, 0],
      [L + 10, W + 8, 0],
      [-8, W + 8, 0]
    ], xray ? 'rgba(0, 229, 255, 0.10)' : 'rgba(20, 18, 15, 0.28)', null, 0);
  }

  function svgVintagePatina(iso, L, W, spec, pal) {
    if (!iso || !L || !W) return '';
    var yr = Number(spec.year) || 1970;
    var style = spec.bodyStyle || 'sedan';
    var isOld = yr < 1974;
    var s = '<g class="vintage-patina">';
    // Manchas sutis de ferrugem / lama nas caixas de roda e rodapé da carroceria
    if (style !== 'moto' && style !== 'moto_sidecar') {
      var rustOp = isOld ? 0.42 : 0.24;
      s += iso.poly([[L * 0.28, -0.55, 16], [L * 0.46, -0.55, 16], [L * 0.43, -0.55, 22], [L * 0.31, -0.55, 21]], pal.rust || '#7a4526', null, 0, 'opacity="' + rustOp + '"');
      s += iso.poly([[L * 0.64, -0.55, 16], [L * 0.80, -0.55, 16], [L * 0.76, -0.55, 23], [L * 0.67, -0.55, 20]], pal.rust || '#7a4526', null, 0, 'opacity="' + (rustOp * 0.9) + '"');
      // Friso central cromado antigo sobre o capô (modelos antigos)
      if (isOld && (style === 'sedan' || style === 'wagon' || style === 'coupe' || style === 'pickup' || style === 'truck_cargo' || style === 'truck_tanker' || style === 'truck_fridge')) {
        s += iso.line([4, W * 0.5, 46.8], [Math.min(46, L * 0.25), W * 0.5, 46.8], pal.chrome, 2.0);
        // Ornamento clássico de capô para carros pré-1965
        if (yr < 1965) {
          var ho = iso.pt(8, W * 0.5, 49);
          s += '<circle cx="' + ho[0] + '" cy="' + ho[1] + '" r="2.2" fill="' + pal.chrome + '" stroke="' + pal.ink + '" stroke-width="1"/>';
        }
      }
      // Hachuras extras de desgaste no para-lama/porta para reforçar visual antigo em nanquim
      if (isOld) {
        s += iso.hatchSide(L * 0.14, L * 0.34, -0.6, 17, 25, 5, pal.ink, 0.26);
      }
    }
    // Fumaça leve do escapamento na traseira (motor carburado/diesel dos anos 80)
    var ex = iso.pt(L + 8, W * 0.24, 15);
    s += '<circle cx="' + ex[0] + '" cy="' + ex[1] + '" r="4.5" fill="rgba(130,128,118,0.34)" stroke="rgba(26,25,23,0.22)" stroke-width="0.9"/>';
    s += '<circle cx="' + (ex[0] + 10) + '" cy="' + (ex[1] - 6) + '" r="6.5" fill="rgba(145,142,132,0.22)"/>';
    s += '<circle cx="' + (ex[0] + 20) + '" cy="' + (ex[1] - 11) + '" r="8" fill="rgba(160,156,146,0.13)"/>';
    return s + '</g>';
  }

  // --------------------------------------------------------------------------
  // 14 Estilos Visuais Isométricos 3/4 em Nanquim
  // --------------------------------------------------------------------------
  function renderByBodyStyle(spec, colorHex, plateText, opts) {
    opts = opts || {};
    var xray = Boolean(opts.xray);
    var damaged = Boolean(opts.damaged);
    var pal = getPalette(colorHex, xray, spec.year);
    var bc = bodyColors(pal);
    var style = spec.bodyStyle;
    var sideLabel = spec.sideLabel || '';
    var hasRack = Boolean(spec.hasRoofRack);

    var iso, L, W, inner = '', shadow = '';

    // 1. SEDAN — 3 volumes clássico da Guerra Fria
    if (style === 'sedan') {
      L = 196; W = 82;
      iso = makeIso(192, 264);
      shadow = groundShadow(iso, L, W, xray);
      // Roda dianteira distante visível sob o para-lama esquerdo
      inner += iso.wheel(40, W - 12, 18, 18, 12, pal, xray);
      inner += iso.wheel(152, W - 12, 18, 18, 12, pal, xray);
      // Para-choque dianteiro
      inner += iso.box(-6, 4, -2, W + 2, 14, 24, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
      // Corpo inferior (capô + lateral + porta-malas)
      inner += iso.box(0, L, 0, W, 16, 46, bc, pal.ink, 2.6);
      // Cabine 3 volumes com para-brisa e vidro traseiro inclinados
      inner += iso.slopedCab(56, 74, 140, 156, 4, W - 4, 46, 74, bc, pal.ink, 2.6);
      // Janelas laterais
      inner += iso.poly([[64, -0.4, 49], [102, -0.4, 49], [102, -0.4, 70], [77, -0.4, 70]], pal.windowFill, pal.ink, 1.9);
      inner += iso.poly([[108, -0.4, 49], [148, -0.4, 49], [136, -0.4, 70], [108, -0.4, 70]], pal.windowFill, pal.ink, 1.9);
      // Para-brisa com motorista
      inner += iso.windshieldAndDriver(56, 74, 4, W - 4, 46, 74, pal, xray, spec.year < 1958);
      // Friso cromado lateral, fendas de porta e maçanetas
      inner += iso.line([4, -0.5, 36], [L - 4, -0.5, 36], pal.chrome, 2.2);
      inner += iso.line([104, -0.5, 19], [104, -0.5, 46], pal.inkSoft, 1.4);
      inner += iso.line([62, -0.5, 19], [62, -0.5, 46], pal.inkSoft, 1.3);
      inner += iso.line([148, -0.5, 22], [148, -0.5, 46], pal.inkSoft, 1.3);
      inner += iso.line([92, -0.6, 41], [99, -0.6, 41], pal.chrome, 2.4);
      inner += iso.line([134, -0.6, 41], [141, -0.6, 41], pal.chrome, 2.4);
      // Hachuras na base da porta
      inner += iso.hatchSide(58, 134, -0.4, 18, 28, 12, pal.ink, 0.28);
      // Grade, faróis, placa
      inner += iso.frontGrille(0, 0, W, 24, 44, pal, xray, 4, true);
      inner += iso.frontPlate(-6, W * 0.5, 19, plateText, pal);
      // Antena
      inner += iso.line([172, 6, 46], [176, 6, 86], pal.chrome, 1.4);
      // Bagageiro opcional
      if (hasRack) inner += iso.roofRack(76, 136, 8, W - 8, 74, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      // Rodas próximas
      inner += iso.wheel(40, -2, 18, 18, 13, pal, xray);
      inner += iso.wheel(152, -2, 18, 18, 13, pal, xray);
    }

    // 2. HATCH — Compacto popular de traseira reta/inclinada
    else if (style === 'hatch') {
      L = 162; W = 76;
      iso = makeIso(202, 258);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(34, W - 11, 16, 16, 11, pal, xray);
      inner += iso.wheel(128, W - 11, 16, 16, 11, pal, xray);
      inner += iso.box(-5, 4, -2, W + 2, 12, 22, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.1);
      inner += iso.box(0, L, 0, W, 14, 42, bc, pal.ink, 2.6);
      inner += iso.slopedCab(44, 62, 142, 158, 4, W - 4, 42, 72, bc, pal.ink, 2.6);
      inner += iso.poly([[52, -0.4, 45], [96, -0.4, 45], [96, -0.4, 68], [65, -0.4, 68]], pal.windowFill, pal.ink, 1.9);
      inner += iso.poly([[102, -0.4, 45], [146, -0.4, 45], [136, -0.4, 68], [102, -0.4, 68]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(44, 62, 4, W - 4, 42, 72, pal, xray, false);
      inner += iso.line([98, -0.5, 16], [98, -0.5, 42], pal.inkSoft, 1.4);
      inner += iso.line([4, -0.5, 32], [L - 4, -0.5, 32], pal.chrome, 1.8);
      inner += iso.hatchSide(52, 110, -0.4, 16, 25, 10, pal.ink, 0.28);
      inner += iso.frontGrille(0, 0, W, 22, 40, pal, xray, 3, true);
      inner += iso.frontPlate(-5, W * 0.5, 17, plateText, pal);
      if (hasRack) inner += iso.roofRack(66, 134, 8, W - 8, 72, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(34, -2, 16, 16, 12, pal, xray);
      inner += iso.wheel(128, -2, 16, 16, 12, pal, xray);
    }

    // 3. WAGON — Perua rural alongada com teto contínuo até a traseira
    else if (style === 'wagon') {
      L = 206; W = 82;
      iso = makeIso(188, 266);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(40, W - 12, 18, 18, 12, pal, xray);
      inner += iso.wheel(160, W - 12, 18, 18, 12, pal, xray);
      inner += iso.box(-6, 4, -2, W + 2, 14, 24, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
      inner += iso.box(0, L, 0, W, 16, 46, bc, pal.ink, 2.6);
      inner += iso.slopedCab(56, 74, 194, 204, 4, W - 4, 46, 76, bc, pal.ink, 2.6);
      // 3 janelas laterais de perua
      inner += iso.poly([[64, -0.4, 49], [104, -0.4, 49], [104, -0.4, 72], [77, -0.4, 72]], pal.windowFill, pal.ink, 1.8);
      inner += iso.poly([[110, -0.4, 49], [148, -0.4, 49], [148, -0.4, 72], [110, -0.4, 72]], pal.windowFill, pal.ink, 1.8);
      inner += iso.poly([[154, -0.4, 49], [196, -0.4, 49], [189, -0.4, 72], [154, -0.4, 72]], pal.windowFill, pal.ink, 1.8);
      inner += iso.windshieldAndDriver(56, 74, 4, W - 4, 46, 76, pal, xray, false);
      inner += iso.line([4, -0.5, 35], [L - 4, -0.5, 35], pal.chrome, 2.0);
      inner += iso.hatchSide(58, 142, -0.4, 18, 27, 13, pal.ink, 0.28);
      inner += iso.frontGrille(0, 0, W, 24, 44, pal, xray, 4, true);
      inner += iso.frontPlate(-6, W * 0.5, 19, plateText, pal);
      if (hasRack) inner += iso.roofRack(82, 184, 8, W - 8, 76, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(40, -2, 18, 18, 13, pal, xray);
      inner += iso.wheel(160, -2, 18, 18, 13, pal, xray);
    }

    // 4. COUPE — Esportivo rebaixado de linha fastback e faixas
    else if (style === 'coupe') {
      L = 194; W = 82;
      iso = makeIso(192, 262);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(42, W - 12, 17, 17, 12, pal, xray);
      inner += iso.wheel(150, W - 12, 17, 17, 12, pal, xray);
      inner += iso.box(-6, 4, -2, W + 2, 12, 20, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.0);
      inner += iso.box(0, L, 0, W, 14, 40, bc, pal.ink, 2.6);
      inner += iso.slopedCab(62, 86, 136, 174, 5, W - 5, 40, 64, bc, pal.ink, 2.6);
      inner += iso.poly([[72, -0.4, 43], [122, -0.4, 43], [116, -0.4, 60], [88, -0.4, 60]], pal.windowFill, pal.ink, 1.8);
      inner += iso.poly([[128, -0.4, 43], [160, -0.4, 43], [134, -0.4, 60], [122, -0.4, 60]], pal.windowFill, pal.ink, 1.8);
      inner += iso.windshieldAndDriver(62, 86, 5, W - 5, 40, 64, pal, xray, false);
      // Faixa esportiva dupla no capô e lateral
      inner += iso.line([6, W * 0.42, 40.5], [60, W * 0.42, 40.5], pal.chrome, 2.6);
      inner += iso.line([6, W * 0.58, 40.5], [60, W * 0.58, 40.5], pal.chrome, 2.6);
      inner += iso.line([8, -0.5, 29], [L - 8, -0.5, 29], pal.chrome, 2.0);
      inner += iso.hatchSide(60, 132, -0.4, 15, 24, 11, pal.ink, 0.28);
      inner += iso.frontGrille(0, 0, W, 20, 38, pal, xray, 3, false);
      inner += iso.frontPlate(-6, W * 0.5, 16, plateText, pal);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(42, -2, 17, 17, 13, pal, xray);
      inner += iso.wheel(150, -2, 17, 17, 13, pal, xray);
    }

    // 5. PICKUP — Caminhonete com caçamba aberta de madeira/metal e carga
    else if (style === 'pickup') {
      L = 208; W = 84;
      iso = makeIso(188, 268);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(40, W - 12, 20, 20, 13, pal, xray);
      inner += iso.wheel(162, W - 12, 20, 20, 13, pal, xray);
      inner += iso.box(-6, 4, -2, W + 2, 16, 26, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
      // Capô e cabine
      inner += iso.box(0, 108, 0, W, 18, 50, bc, pal.ink, 2.6);
      inner += iso.slopedCab(50, 64, 104, 108, 4, W - 4, 50, 84, bc, pal.ink, 2.6);
      inner += iso.poly([[58, -0.4, 53], [100, -0.4, 53], [100, -0.4, 80], [67, -0.4, 80]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(50, 64, 4, W - 4, 50, 84, pal, xray, spec.year < 1962);
      // Caçamba traseira aberta com interior e caixotes
      inner += iso.box(108, L, 0, W, 18, 48, bc, pal.ink, 2.6);
      // Interior rebaixado da caçamba (piso de madeira)
      inner += iso.poly([[112, 6, 48], [L - 5, 6, 48], [L - 5, W - 6, 48], [112, W - 6, 48]], pal.woodDark, pal.ink, 1.6);
      // Caixotes de madeira dentro da caçamba
      inner += iso.box(118, 154, 12, 48, 46, 62, { front: pal.woodDark, side: pal.wood, top: pal.woodTop }, pal.ink, 1.9);
      inner += iso.box(156, 192, 28, W - 12, 46, 58, { front: pal.woodDark, side: pal.wood, top: pal.woodTop }, pal.ink, 1.8);
      // Grade lateral de ripas de madeira da caçamba
      inner += iso.line([110, 0, 56], [L - 2, 0, 56], pal.wood, 3.0);
      inner += iso.line([110, 0, 64], [L - 2, 0, 64], pal.wood, 3.0);
      inner += iso.line([110, W, 56], [L - 2, W, 56], pal.woodDark, 2.4);
      inner += iso.line([110, W, 64], [L - 2, W, 64], pal.woodDark, 2.4);
      for (var pk = 116; pk <= L - 6; pk += 28) {
        inner += iso.line([pk, 0, 48], [pk, 0, 66], pal.ink, 2.2);
      }
      inner += iso.hatchSide(62, 138, -0.4, 20, 30, 12, pal.ink, 0.28);
      inner += iso.frontGrille(0, 0, W, 26, 48, pal, xray, 4, true);
      inner += iso.frontPlate(-6, W * 0.5, 21, plateText, pal);
      if (hasRack) inner += iso.roofRack(66, 102, 8, W - 8, 84, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(40, -2, 20, 20, 14, pal, xray);
      inner += iso.wheel(162, -2, 20, 20, 14, pal, xray);
    }

    // 6. TRUCK_CARGO — Caminhão de carga pesada com lona arqueada
    else if (style === 'truck_cargo') {
      L = 232; W = 90;
      iso = makeIso(182, 278);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(38, W - 14, 22, 22, 14, pal, xray);
      inner += iso.wheel(176, W - 14, 22, 22, 14, pal, xray);
      // Chassi metálico longo + tanque lateral de diesel
      inner += iso.box(20, L - 4, 4, W - 4, 18, 32, { front: '#2c3035', side: '#3a4046', top: '#4a5259' }, pal.ink, 2.2);
      inner += iso.box(106, 138, -2, 16, 18, 31, { front: pal.metalDark, side: pal.metal, top: pal.metalTop }, pal.ink, 1.9);
      // Carroceria de madeira + lona militar/civil arqueada na traseira
      inner += iso.box(96, L, -2, W + 2, 32, 62, { front: pal.woodDark, side: pal.wood, top: pal.woodTop }, pal.ink, 2.5);
      // Lona superior com costelas
      inner += iso.slopedCab(96, 100, L - 4, L, -2, W + 2, 62, 106, { front: pal.tarpDark, side: pal.tarp, top: pal.tarpTop }, pal.ink, 2.6);
      for (var rib = 118; rib <= L - 16; rib += 26) {
        inner += iso.line([rib, -2.4, 62], [rib, -2.4, 106], pal.inkSoft, 1.8);
        inner += iso.line([rib, -2.4, 106], [rib, W + 2, 106], pal.inkSoft, 1.4);
      }
      // Ripas da carroceria
      inner += iso.line([98, -2.4, 42], [L - 2, -2.4, 42], pal.inkSoft, 1.5);
      inner += iso.line([98, -2.4, 52], [L - 2, -2.4, 52], pal.inkSoft, 1.5);
      if (sideLabel) {
        inner += iso.sideText(164, -2.8, 84, sideLabel, { fontSize: 16, fill: xray ? '#00ffcc' : '#ece7d5', stroke: pal.ink, strokeWidth: 2 });
      }
      // Para-choque dianteiro reforçado
      inner += iso.box(-8, 4, -4, W + 4, 16, 28, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.3);
      // Capô dianteiro robusto + Cabine alta
      inner += iso.box(0, 92, 0, W, 22, 58, bc, pal.ink, 2.6);
      inner += iso.slopedCab(44, 54, 88, 92, 4, W - 4, 58, 96, bc, pal.ink, 2.6);
      inner += iso.poly([[52, -0.5, 61], [86, -0.5, 61], [86, -0.5, 92], [58, -0.5, 92]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(44, 54, 4, W - 4, 58, 96, pal, xray, true);
      // Retrovisor lateral
      inner += iso.line([50, -0.5, 84], [46, -12, 84], pal.ink, 2.0);
      inner += iso.box(44, 48, -14, -10, 74, 88, { front: pal.bumper, side: pal.chrome, top: pal.bumper }, pal.ink, 1.6);
      inner += iso.hatchSide(58, 90, -0.4, 26, 38, 7, pal.ink, 0.3);
      inner += iso.frontGrille(0, 0, W, 28, 55, pal, xray, 5, true);
      inner += iso.frontPlate(-8, W * 0.5, 22, plateText, pal);
      if (hasRack) inner += iso.roofRack(56, 86, 8, W - 8, 96, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(38, -2, 22, 22, 15, pal, xray);
      inner += iso.wheel(176, -2, 22, 22, 15, pal, xray);
    }

    // 7. TRUCK_TANKER — Caminhão-tanque estilo Volvo C200 "LEITE" (referência!)
    else if (style === 'truck_tanker') {
      L = 232; W = 90;
      iso = makeIso(182, 278);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(38, W - 14, 22, 22, 14, pal, xray);
      inner += iso.wheel(178, W - 14, 22, 22, 14, pal, xray);
      // Plataforma e berço do tanque
      inner += iso.box(16, L - 2, 2, W - 2, 20, 34, { front: pal.bodyDark, side: pal.body, top: pal.metalDark }, pal.ink, 2.3);
      // Caixa de ferramentas sob o tanque
      inner += iso.box(102, 140, -1, 18, 17, 30, bc, pal.ink, 2.0);
      // Tanque cilíndrico metálico horizontal com aros, escotilhas e letreiro!
      inner += iso.horizontalTank(96, L - 4, W * 0.5, 68, 42, 34, pal, xray, sideLabel || 'LEITE');
      // Para-choque dianteiro
      inner += iso.box(-8, 4, -4, W + 4, 16, 28, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.3);
      // Capô vintage arredondado + cabine clássica
      inner += iso.box(0, 92, 0, W, 22, 56, bc, pal.ink, 2.6);
      // Para-lamas salientes frontais
      inner += iso.box(6, 62, -4, 4, 22, 38, bc, pal.ink, 2.2);
      inner += iso.slopedCab(46, 56, 88, 92, 4, W - 4, 56, 94, bc, pal.ink, 2.6);
      inner += iso.poly([[54, -0.5, 59], [85, -0.5, 59], [85, -0.5, 90], [60, -0.5, 90]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(46, 56, 4, W - 4, 56, 94, pal, xray, true);
      // Espelho lateral clássico
      inner += iso.line([52, -0.5, 82], [47, -12, 82], pal.ink, 2.0);
      inner += iso.box(45, 49, -14, -10, 74, 86, { front: pal.bumper, side: pal.chrome, top: pal.bumper }, pal.ink, 1.6);
      // Detalhe de porta + hachura
      inner += iso.line([52, -0.5, 24], [52, -0.5, 56], pal.inkSoft, 1.4);
      inner += iso.line([76, -0.6, 50], [83, -0.6, 50], pal.chrome, 2.2);
      inner += iso.hatchSide(58, 90, -0.4, 24, 36, 7, pal.ink, 0.3);
      // Grade vertical vintage + faróis redondos grandes
      inner += iso.frontGrille(0, 0, W, 28, 53, pal, xray, 5, true);
      inner += iso.frontPlate(-8, W * 0.5, 22, plateText, pal);
      if (hasRack) inner += iso.roofRack(58, 86, 8, W - 8, 94, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(38, -2, 22, 22, 15, pal, xray);
      inner += iso.wheel(178, -2, 22, 22, 15, pal, xray);
    }

    // 8. TRUCK_FRIDGE — Caminhão baú frigorífico / correios / gado
    else if (style === 'truck_fridge') {
      L = 234; W = 90;
      iso = makeIso(182, 278);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(38, W - 14, 22, 22, 14, pal, xray);
      inner += iso.wheel(178, W - 14, 22, 22, 14, pal, xray);
      inner += iso.box(18, L - 4, 4, W - 4, 18, 32, { front: '#2c3035', side: '#3a4046', top: '#4a5259' }, pal.ink, 2.2);
      // Baú quadrado refrigerado / postal alto
      var boxColors = sideLabel === 'CORREIOS'
        ? { front: shadeColor('#d4a62a', -16), side: '#d4a62a', top: '#e6be4c' }
        : (xray ? bc : { front: '#b4bcc2', side: '#dde3e8', top: '#f0f3f5' });
      inner += iso.box(92, L, -2, W + 2, 32, 110, boxColors, pal.ink, 2.6);
      // Painéis frisados verticais do baú
      for (var fr = 108; fr <= L - 12; fr += 18) {
        inner += iso.line([fr, -2.4, 36], [fr, -2.4, 106], pal.inkSoft, 1.15);
      }
      // Unidade refrigeradora frontal montada acima da cabine
      if (sideLabel !== 'GADO' && sideLabel !== 'CORREIOS') {
        inner += iso.box(78, 92, 20, W - 20, 88, 106, { front: pal.metalDark, side: pal.metal, top: pal.metalTop }, pal.ink, 2.0);
        inner += iso.hatchFront(77.5, 24, W - 24, 91, 103, 6, pal.ink, 0.55);
      }
      // Faixa colorida e letreiro no baú
      inner += iso.poly([[94, -2.5, 58], [L - 2, -2.5, 58], [L - 2, -2.5, 76], [94, -2.5, 76]], xray ? 'rgba(0,229,255,0.18)' : pal.body, pal.ink, 1.6);
      if (sideLabel) {
        inner += iso.sideText(162, -2.8, 67, sideLabel, {
          fontSize: sideLabel.length > 6 ? 15 : 19,
          fill: xray ? '#00ffcc' : '#f4f2eb',
          stroke: pal.ink,
          strokeWidth: 1.8
        });
      }
      // Cabine frontal
      inner += iso.box(-8, 4, -4, W + 4, 16, 28, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.3);
      inner += iso.box(0, 88, 0, W, 22, 56, bc, pal.ink, 2.6);
      inner += iso.slopedCab(42, 52, 84, 88, 4, W - 4, 56, 92, bc, pal.ink, 2.6);
      inner += iso.poly([[50, -0.5, 59], [82, -0.5, 59], [82, -0.5, 88], [56, -0.5, 88]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(42, 52, 4, W - 4, 56, 92, pal, xray, true);
      inner += iso.frontGrille(0, 0, W, 28, 53, pal, xray, 4, true);
      inner += iso.frontPlate(-8, W * 0.5, 22, plateText, pal);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(38, -2, 22, 22, 15, pal, xray);
      inner += iso.wheel(178, -2, 22, 22, 15, pal, xray);
    }

    // 9. VAN — Furgão / Kombi / Bukhanka cara-chata
    else if (style === 'van') {
      L = 198; W = 84;
      iso = makeIso(192, 268);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(34, W - 12, 19, 19, 13, pal, xray);
      inner += iso.wheel(156, W - 12, 19, 19, 13, pal, xray);
      inner += iso.box(-6, 4, -2, W + 2, 14, 24, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
      // Corpo alto cara-chata
      inner += iso.box(0, L, 0, W, 16, 52, bc, pal.ink, 2.6);
      inner += iso.slopedCab(0, 12, L - 4, L, 2, W - 2, 52, 88, {
        front: xray ? pal.bodyDark : shadeColor(pal.body, 8),
        side: xray ? pal.body : shadeColor(pal.body, 14),
        top: pal.bodyTop
      }, pal.ink, 2.6);
      // Janela da cabine + janelas ou painel lateral
      inner += iso.poly([[14, -0.4, 55], [58, -0.4, 55], [58, -0.4, 82], [20, -0.4, 82]], pal.windowFill, pal.ink, 1.9);
      if (!sideLabel) {
        inner += iso.poly([[68, -0.4, 56], [122, -0.4, 56], [122, -0.4, 82], [68, -0.4, 82]], pal.windowFill, pal.ink, 1.9);
        inner += iso.poly([[130, -0.4, 56], [184, -0.4, 56], [184, -0.4, 82], [130, -0.4, 82]], pal.windowFill, pal.ink, 1.9);
      } else {
        // Furgão fechado com letreiro lateral
        inner += iso.sideText(128, -1.0, 68, sideLabel, { fontSize: 16, fill: xray ? '#00ffcc' : '#1b1f24', stroke: '#f0ece0', strokeWidth: 1.8 });
      }
      // Para-brisa frontal largo
      inner += iso.windshieldAndDriver(0, 12, 2, W - 2, 52, 88, pal, xray, true);
      // Porta lateral deslizante + friso + hachuras
      inner += iso.line([64, -0.5, 20], [64, -0.5, 84], pal.inkSoft, 1.6);
      inner += iso.line([126, -0.5, 20], [126, -0.5, 84], pal.inkSoft, 1.4);
      inner += iso.line([2, -0.5, 52], [L - 2, -0.5, 52], pal.chrome, 2.2);
      inner += iso.hatchSide(58, 134, -0.4, 18, 28, 12, pal.ink, 0.28);
      inner += iso.frontGrille(0, 0, W, 24, 48, pal, xray, 3, true);
      inner += iso.frontPlate(-6, W * 0.5, 19, plateText, pal);
      if (hasRack) inner += iso.roofRack(28, 174, 8, W - 8, 88, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(34, -2, 19, 19, 14, pal, xray);
      inner += iso.wheel(156, -2, 19, 19, 14, pal, xray);
    }

    // 10. MOTO — Motocicleta clássica / motoneta com motociclista de capacete
    else if (style === 'moto') {
      L = 148; W = 30;
      iso = makeIso(188, 252);
      shadow = groundShadow(iso, L, W, xray);
      // Rodas dianteira e traseira finas
      inner += iso.wheel(26, 12, 20, 20, 8, pal, xray);
      inner += iso.wheel(124, 12, 20, 20, 8, pal, xray);
      // Quadro, motor e escapamento cromado
      inner += iso.box(46, 86, 8, 22, 16, 36, { front: '#3a4046', side: '#555d66', top: '#78828c' }, pal.ink, 2.1);
      inner += iso.line([78, 6, 18], [136, 4, 24], pal.chrome, 4.4);
      inner += iso.line([78, 6, 18], [136, 4, 24], pal.ink, 1.3);
      // Garfo dianteiro e guidão
      inner += iso.line([26, 14, 20], [44, 14, 62], pal.chrome, 3.8);
      inner += iso.line([44, -4, 64], [44, 34, 64], pal.ink, 3.2);
      // Tanque em gota colorido + banco + alforje traseiro
      inner += iso.box(44, 84, 7, 23, 38, 52, bc, pal.ink, 2.4);
      inner += iso.box(82, 124, 8, 22, 36, 46, { front: '#2c2520', side: '#3d332c', top: '#4e4239' }, pal.ink, 2.2);
      inner += iso.box(118, 144, 6, 24, 32, 50, { front: pal.woodDark, side: pal.wood, top: pal.woodTop }, pal.ink, 2.0);
      // Farol dianteiro redondo + placa dianteira
      var hl = iso.pt(32, 15, 50);
      if (!xray) {
        inner += '<polygon points="' + hl[0] + ',' + (hl[1] - 4) + ' ' + (hl[0] - 44) + ',' + (hl[1] + 12) + ' ' + (hl[0] - 32) + ',' + (hl[1] + 28) + ' ' + hl[0] + ',' + (hl[1] + 5) + '" fill="url(#isoBeamGrad)" opacity="0.5"/>';
      }
      inner += '<circle cx="' + hl[0] + '" cy="' + hl[1] + '" r="6.5" fill="' + pal.headlight + '" stroke="' + pal.ink + '" stroke-width="2"/>';
      inner += iso.frontPlate(18, 15, 34, plateText, pal);
      // Silhueta do piloto com capacete e óculos de aviador
      var rHead = iso.pt(76, 15, 86);
      var rTorso = iso.pt(82, 15, 62);
      var rHand = iso.pt(48, 8, 62);
      var rFill = xray ? 'rgba(0,229,255,0.34)' : '#2e353b';
      inner += '<line x1="' + rTorso[0] + '" y1="' + rTorso[1] + '" x2="' + rHand[0] + '" y2="' + rHand[1] + '" stroke="' + rFill + '" stroke-width="6.5" stroke-linecap="round"/>';
      inner += '<ellipse cx="' + rTorso[0] + '" cy="' + rTorso[1] + '" rx="12" ry="18" transform="rotate(-14 ' + rTorso[0] + ' ' + rTorso[1] + ')" fill="' + rFill + '" stroke="' + pal.ink + '" stroke-width="2"/>';
      inner += '<circle cx="' + rHead[0] + '" cy="' + rHead[1] + '" r="10" fill="' + (xray ? 'rgba(0,229,255,0.38)' : '#464d54') + '" stroke="' + pal.ink + '" stroke-width="2.2"/>';
      inner += '<ellipse cx="' + (rHead[0] - 4) + '" cy="' + (rHead[1] + 1) + '" rx="4" ry="2.6" fill="' + pal.headlight + '" stroke="' + pal.ink + '" stroke-width="1.2"/>';
    }

    // 11. MOTO_SIDECAR — Moto militar/rural com sidecar acoplado na direita
    else if (style === 'moto_sidecar') {
      L = 158; W = 74;
      iso = makeIso(192, 260);
      shadow = groundShadow(iso, L, W, xray);
      // Moto na faixa v=42..68
      inner += iso.wheel(28, 54, 20, 20, 9, pal, xray);
      inner += iso.wheel(130, 54, 20, 20, 9, pal, xray);
      inner += iso.box(48, 88, 48, 62, 16, 36, { front: '#3a4046', side: '#555d66', top: '#78828c' }, pal.ink, 2.0);
      inner += iso.line([28, 56, 20], [46, 56, 62], pal.chrome, 3.6);
      inner += iso.line([46, 40, 64], [46, 72, 64], pal.ink, 3.0);
      inner += iso.box(46, 86, 48, 62, 38, 52, bc, pal.ink, 2.3);
      inner += iso.box(84, 126, 49, 61, 36, 46, { front: '#2c2520', side: '#3d332c', top: '#4e4239' }, pal.ink, 2.1);
      // Piloto
      var sHead = iso.pt(78, 55, 86);
      var sTorso = iso.pt(84, 55, 62);
      inner += '<ellipse cx="' + sTorso[0] + '" cy="' + sTorso[1] + '" rx="12" ry="17" transform="rotate(-12 ' + sTorso[0] + ' ' + sTorso[1] + ')" fill="' + (xray ? 'rgba(0,229,255,0.34)' : '#2e353b') + '" stroke="' + pal.ink + '" stroke-width="2"/>';
      inner += '<circle cx="' + sHead[0] + '" cy="' + sHead[1] + '" r="9.5" fill="' + (xray ? 'rgba(0,229,255,0.38)' : '#464d54') + '" stroke="' + pal.ink + '" stroke-width="2.1"/>';
      // Barra transversal ligando moto ao sidecar
      inner += iso.line([96, 24, 22], [96, 52, 22], pal.ink, 3.2);
      // Barco do Sidecar no lado próximo (v=4..36)
      inner += iso.box(36, 134, 4, 36, 16, 42, bc, pal.ink, 2.5);
      inner += iso.poly([[64, 8, 42], [116, 8, 42], [116, 32, 42], [64, 32, 42]], '#23201d', pal.ink, 1.8);
      // Mini para-brisa do sidecar
      inner += iso.poly([[60, 8, 42], [60, 32, 42], [68, 32, 58], [68, 8, 58]], pal.windowFill, pal.ink, 1.8);
      // Roda do sidecar + estepe na traseira
      inner += iso.wheel(104, 1, 18, 18, 10, pal, xray);
      // Farol dianteiro + placa
      var shl = iso.pt(32, 55, 50);
      inner += '<circle cx="' + shl[0] + '" cy="' + shl[1] + '" r="6" fill="' + pal.headlight + '" stroke="' + pal.ink + '" stroke-width="1.9"/>';
      inner += iso.frontPlate(34, 20, 26, plateText, pal);
      if (sideLabel) inner += iso.sideText(86, 3.4, 30, sideLabel, { fontSize: 12, fill: xray ? '#00ffcc' : '#f2ead6', stroke: pal.ink, strokeWidth: 1.5 });
    }

    // 12. BUS — Ônibus estatal longo com 5 janelas, letreiro de linha e bagageiro
    else if (style === 'bus') {
      L = 258; W = 90;
      iso = makeIso(172, 286);
      shadow = groundShadow(iso, L, W, xray);
      inner += iso.wheel(44, W - 14, 21, 21, 14, pal, xray);
      inner += iso.wheel(204, W - 14, 21, 21, 14, pal, xray);
      inner += iso.box(-6, 4, -2, W + 2, 16, 26, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
      // Corpo inferior colorido + superior creme/branco
      inner += iso.box(0, L, 0, W, 18, 56, bc, pal.ink, 2.6);
      var upperCols = xray
        ? bc
        : { front: '#d2cbb6', side: '#eae4d0', top: '#f5f0e1' };
      inner += iso.slopedCab(0, 8, L - 4, L, 0, W, 56, 100, upperCols, pal.ink, 2.6);
      // Faixa lateral
      inner += iso.poly([[2, -0.5, 48], [L - 2, -0.5, 48], [L - 2, -0.5, 56], [2, -0.5, 56]], xray ? 'rgba(0,229,255,0.2)' : pal.accent, pal.ink, 1.4);
      // 5 janelas panorâmicas laterais
      for (var bw = 0; bw < 5; bw++) {
        var wu1 = 16 + bw * 46;
        var wu2 = wu1 + 38;
        inner += iso.poly([[wu1, -0.5, 60], [wu2, -0.5, 60], [wu2, -0.5, 88], [wu1, -0.5, 88]], pal.windowFill, pal.ink, 1.8);
        // Reflexo
        inner += iso.poly([[wu1 + 4, -0.6, 61], [wu1 + 11, -0.6, 61], [wu1 + 16, -0.6, 87], [wu1 + 9, -0.6, 87]], pal.windowGloss, null, 0);
      }
      // Porta sanfonada dianteira
      inner += iso.line([20, -0.6, 20], [20, -0.6, 88], pal.ink, 1.7);
      inner += iso.line([36, -0.6, 20], [36, -0.6, 88], pal.ink, 1.7);
      // Bagageiros inferiores fechados + hachuras
      inner += iso.poly([[74, -0.5, 22], [176, -0.5, 22], [176, -0.5, 44], [74, -0.5, 44]], 'none', pal.inkSoft, 1.4);
      inner += iso.line([124, -0.5, 22], [124, -0.5, 44], pal.inkSoft, 1.4);
      inner += iso.hatchSide(78, 172, -0.4, 22, 30, 14, pal.ink, 0.25);
      // Para-brisa amplo + letreiro de destino no topo
      inner += iso.windshieldAndDriver(0, 8, 2, W - 2, 56, 92, pal, xray, true);
      inner += iso.poly([[6.5, 18, 92], [6.5, W - 18, 92], [7.8, W - 18, 99], [7.8, 18, 99]], '#1d2226', pal.ink, 1.5);
      inner += iso.frontGrille(0, 0, W, 28, 50, pal, xray, 4, true);
      inner += iso.frontPlate(-6, W * 0.5, 21, plateText, pal);
      if (hasRack) inner += iso.roofRack(42, 224, 10, W - 10, 100, pal, xray);
      if (xray) inner += svgXrayInternals(iso, L, W);
      inner += iso.wheel(44, -2, 21, 21, 15, pal, xray);
      inner += iso.wheel(204, -2, 21, 21, 15, pal, xray);
    }

    // 13. MILITARY — Sub-variantes: Polícia, Ambulância, Bombeiro, Carro-Forte, Limusine, Jipe/Blindado
    else if (style === 'military') {
      var lbl = sideLabel || '';
      var isLimo = spec.id.indexOf('limo') !== -1 || spec.id === 'nomenklatura' || spec.id === 'ost9' || spec.id === 'zil114' || spec.id === 'zil117' || spec.id === 'chaika_esp';
      var isEmergencyVan = lbl === 'MED' || lbl === 'BANCO';
      var isFire = lbl === 'BOMBEIRO';
      var isPolice = lbl === 'POLÍCIA';
      var isArmored = spec.id.indexOf('brdm') !== -1 || spec.id.indexOf('btr') !== -1 || spec.id.indexOf('blindado') !== -1 || spec.id.indexOf('ot64') !== -1;

      if (isLimo) {
        // Limusine Diplomática / do Comitê Central alongada com bandeirinhas
        L = 236; W = 84;
        iso = makeIso(180, 276);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(44, W - 12, 18, 18, 12, pal, xray);
        inner += iso.wheel(188, W - 12, 18, 18, 12, pal, xray);
        inner += iso.box(-6, 4, -2, W + 2, 14, 24, { front: pal.chrome, side: pal.chrome, top: '#eef2f5' }, pal.ink, 2.2);
        inner += iso.box(0, L, 0, W, 16, 46, bc, pal.ink, 2.6);
        inner += iso.slopedCab(68, 86, 174, 192, 4, W - 4, 46, 74, bc, pal.ink, 2.6);
        // 3 janelas executivas
        inner += iso.poly([[76, -0.4, 49], [112, -0.4, 49], [112, -0.4, 70], [88, -0.4, 70]], pal.windowFill, pal.ink, 1.8);
        inner += iso.poly([[118, -0.4, 49], [150, -0.4, 49], [150, -0.4, 70], [118, -0.4, 70]], pal.windowFill, pal.ink, 1.8);
        inner += iso.poly([[156, -0.4, 49], [184, -0.4, 49], [172, -0.4, 70], [156, -0.4, 70]], pal.windowFill, pal.ink, 1.8);
        inner += iso.windshieldAndDriver(68, 86, 4, W - 4, 46, 74, pal, xray, false);
        // Bandeirinhas diplomáticas no para-lama dianteiro
        inner += iso.line([14, 2, 46], [14, 2, 66], pal.chrome, 1.8);
        inner += iso.poly([[14, 2, 66], [28, 2, 64], [28, 2, 56], [14, 2, 57]], pal.accent, pal.ink, 1.2);
        inner += iso.line([14, W - 2, 46], [14, W - 2, 66], pal.chrome, 1.8);
        inner += iso.poly([[14, W - 2, 66], [28, W - 2, 64], [28, W - 2, 56], [14, W - 2, 57]], pal.accent, pal.ink, 1.2);
        inner += iso.line([4, -0.5, 36], [L - 4, -0.5, 36], pal.chrome, 2.4);
        inner += iso.frontGrille(0, 0, W, 24, 44, pal, xray, 5, true);
        inner += iso.frontPlate(-6, W * 0.5, 19, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(44, -2, 18, 18, 13, pal, xray);
        inner += iso.wheel(188, -2, 18, 18, 13, pal, xray);
      } else if (isEmergencyVan) {
        // Ambulância MED ou Carro-Forte BANCO
        L = 204; W = 86;
        iso = makeIso(190, 270);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(38, W - 12, 20, 20, 13, pal, xray);
        inner += iso.wheel(160, W - 12, 20, 20, 13, pal, xray);
        inner += iso.box(-6, 4, -2, W + 2, 15, 25, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
        var vanCols = lbl === 'MED' && !xray ? { front: '#cfcac0', side: '#ebe7dc', top: '#f7f5ee' } : bc;
        inner += iso.box(0, L, 0, W, 17, 52, vanCols, pal.ink, 2.6);
        inner += iso.slopedCab(28, 40, L - 2, L, 2, W - 2, 52, 92, vanCols, pal.ink, 2.6);
        inner += iso.poly([[36, -0.4, 55], [76, -0.4, 55], [76, -0.4, 86], [42, -0.4, 86]], pal.windowFill, pal.ink, 1.9);
        inner += iso.windshieldAndDriver(28, 40, 2, W - 2, 52, 92, pal, xray, true);
        if (lbl === 'MED') {
          inner += iso.poly([[4, -0.5, 36], [L - 2, -0.5, 36], [L - 2, -0.5, 44], [4, -0.5, 44]], '#c92a2a', pal.ink, 1.2);
          inner += iso.sideCross(126, -0.5, 70, 14, xray ? '#00ffcc' : '#c92a2a', pal.ink);
          inner += iso.sideText(168, -0.8, 70, 'MED', { fontSize: 15, fill: xray ? '#00ffcc' : '#c92a2a' });
          inner += iso.beacon(56, W * 0.5, 92, '#d62828', xray);
        } else {
          // Carro-forte com janelinhas gradeadas e letreiro BANCO
          inner += iso.poly([[96, -0.5, 68], [126, -0.5, 68], [126, -0.5, 80], [96, -0.5, 80]], pal.windowFill, pal.ink, 1.8);
          inner += iso.line([106, -0.6, 68], [106, -0.6, 80], pal.chrome, 1.6);
          inner += iso.line([116, -0.6, 68], [116, -0.6, 80], pal.chrome, 1.6);
          inner += iso.sideText(142, -0.8, 52, 'BANCO', { fontSize: 17, fill: xray ? '#00ffcc' : '#f2d06b', stroke: pal.ink, strokeWidth: 2 });
          inner += iso.beacon(54, W * 0.5, 92, '#2a6fdb', xray);
        }
        inner += iso.frontGrille(0, 0, W, 26, 48, pal, xray, 4, true);
        inner += iso.frontPlate(-6, W * 0.5, 20, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(38, -2, 20, 20, 14, pal, xray);
        inner += iso.wheel(160, -2, 20, 20, 14, pal, xray);
      } else if (isFire) {
        // Caminhão de Bombeiros com escada no teto e giroflex vermelho
        L = 232; W = 90;
        iso = makeIso(182, 278);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(38, W - 14, 22, 22, 14, pal, xray);
        inner += iso.wheel(178, W - 14, 22, 22, 14, pal, xray);
        var fireCols = xray ? bc : { front: '#941b1b', side: '#c92a2a', top: '#e03e3e' };
        inner += iso.box(-8, 4, -4, W + 4, 16, 28, { front: pal.chrome, side: pal.chrome, top: '#eef2f5' }, pal.ink, 2.2);
        inner += iso.box(0, L, 0, W, 22, 60, fireCols, pal.ink, 2.6);
        inner += iso.slopedCab(42, 52, 108, 112, 4, W - 4, 60, 96, fireCols, pal.ink, 2.6);
        inner += iso.box(112, L, 0, W, 60, 92, fireCols, pal.ink, 2.5);
        inner += iso.poly([[50, -0.5, 63], [104, -0.5, 63], [104, -0.5, 92], [56, -0.5, 92]], pal.windowFill, pal.ink, 1.9);
        inner += iso.windshieldAndDriver(42, 52, 4, W - 4, 60, 96, pal, xray, true);
        // Faixa branca e letreiro BOMBEIRO
        inner += iso.poly([[114, -0.5, 58], [L - 2, -0.5, 58], [L - 2, -0.5, 76], [114, -0.5, 76]], xray ? 'rgba(0,229,255,0.18)' : '#f2ede0', pal.ink, 1.5);
        inner += iso.sideText(172, -0.9, 67, 'BOMBEIRO', { fontSize: 13.5, fill: xray ? '#00ffcc' : '#a81c1c' });
        // Escada metálica no teto
        inner += iso.box(116, L - 4, 26, W - 26, 92, 102, { front: pal.metalDark, side: pal.metal, top: pal.metalTop }, pal.ink, 2.0);
        for (var ld = 124; ld <= L - 10; ld += 14) {
          inner += iso.line([ld, 26, 102], [ld, W - 26, 102], pal.ink, 1.6);
        }
        inner += iso.beacon(68, W * 0.5, 96, '#ff3b3b', xray);
        inner += iso.frontGrille(0, 0, W, 28, 56, pal, xray, 5, true);
        inner += iso.frontPlate(-8, W * 0.5, 22, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(38, -2, 22, 22, 15, pal, xray);
        inner += iso.wheel(178, -2, 22, 22, 15, pal, xray);
      } else if (isPolice) {
        // Viatura Militsiya / Polícia com giroflex azul e faixa lateral
        L = 198; W = 82;
        iso = makeIso(192, 266);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(40, W - 12, 18, 18, 12, pal, xray);
        inner += iso.wheel(154, W - 12, 18, 18, 12, pal, xray);
        inner += iso.box(-6, 4, -2, W + 2, 14, 24, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
        inner += iso.box(0, L, 0, W, 16, 46, bc, pal.ink, 2.6);
        inner += iso.slopedCab(56, 74, 140, 156, 4, W - 4, 46, 74, bc, pal.ink, 2.6);
        inner += iso.poly([[64, -0.4, 49], [102, -0.4, 49], [102, -0.4, 70], [77, -0.4, 70]], pal.windowFill, pal.ink, 1.9);
        inner += iso.poly([[108, -0.4, 49], [148, -0.4, 49], [136, -0.4, 70], [108, -0.4, 70]], pal.windowFill, pal.ink, 1.9);
        inner += iso.windshieldAndDriver(56, 74, 4, W - 4, 46, 74, pal, xray, false);
        inner += iso.poly([[54, -0.5, 24], [146, -0.5, 24], [146, -0.5, 40], [54, -0.5, 40]], xray ? 'rgba(0,229,255,0.2)' : '#f2ede0', pal.ink, 1.5);
        inner += iso.sideText(100, -0.9, 32, 'POLÍCIA', { fontSize: 13.5, fill: xray ? '#00ffcc' : '#1b3d6e' });
        inner += iso.beacon(106, W * 0.5, 74, '#2471e0', xray);
        inner += iso.frontGrille(0, 0, W, 24, 44, pal, xray, 4, true);
        inner += iso.frontPlate(-6, W * 0.5, 19, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(40, -2, 18, 18, 13, pal, xray);
        inner += iso.wheel(154, -2, 18, 18, 13, pal, xray);
      } else if (isArmored) {
        // Blindado militar angulado com torre/cúpula e fendas de visão
        L = 214; W = 90;
        iso = makeIso(184, 274);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(44, W - 14, 22, 22, 14, pal, xray);
        inner += iso.wheel(166, W - 14, 22, 22, 14, pal, xray);
        // Casco blindado inclinado
        inner += iso.slopedCab(0, 26, L - 16, L, 0, W, 24, 62, bc, pal.ink, 2.7);
        inner += iso.box(22, L - 14, 4, W - 4, 18, 28, { front: pal.bodyDark, side: pal.bodyDark, top: pal.body }, pal.ink, 2.2);
        // Fendas de visão blindadas
        inner += iso.poly([[18, 14, 48], [18, 40, 48], [21, 40, 54], [21, 14, 54]], '#161b1f', pal.ink, 1.8);
        inner += iso.poly([[18, 50, 48], [18, 76, 48], [21, 76, 54], [21, 50, 54]], '#161b1f', pal.ink, 1.8);
        // Torre/cúpula de observação no topo
        inner += iso.slopedCab(82, 92, 138, 148, 22, W - 22, 62, 84, bc, pal.ink, 2.4);
        inner += iso.line([86, W * 0.5, 74], [38, W * 0.5, 76], pal.ink, 4.0);
        // Estrela vermelha + antena chicote
        inner += iso.sideStar(112, -0.5, 44, 12, xray ? '#ffd600' : '#c92a2a', pal.ink);
        inner += iso.line([178, 10, 62], [186, 10, 126], pal.chrome, 1.8);
        inner += iso.frontPlate(2, W * 0.5, 28, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(44, -2, 22, 22, 16, pal, xray);
        inner += iso.wheel(166, -2, 22, 22, 16, pal, xray);
      } else {
        // Jipe Militar (GAZ-69 / UAZ-469) com capota de lona e estrela
        L = 184; W = 82;
        iso = makeIso(194, 266);
        shadow = groundShadow(iso, L, W, xray);
        inner += iso.wheel(36, W - 12, 20, 20, 13, pal, xray);
        inner += iso.wheel(144, W - 12, 20, 20, 13, pal, xray);
        inner += iso.box(-6, 4, -2, W + 2, 16, 25, { front: pal.bumper, side: pal.bumper, top: pal.chrome }, pal.ink, 2.2);
        inner += iso.box(0, L, 0, W, 18, 50, bc, pal.ink, 2.6);
        // Capota de lona militar
        inner += iso.slopedCab(52, 60, L - 4, L, 2, W - 2, 50, 86, { front: pal.tarpDark, side: pal.tarp, top: pal.tarpTop }, pal.ink, 2.6);
        inner += iso.poly([[58, -0.4, 54], [108, -0.4, 54], [108, -0.4, 80], [62, -0.4, 80]], pal.windowFill, pal.ink, 1.9);
        inner += iso.poly([[118, -0.4, 56], [166, -0.4, 56], [166, -0.4, 78], [118, -0.4, 78]], pal.windowFill, pal.ink, 1.8);
        inner += iso.windshieldAndDriver(52, 60, 2, W - 2, 50, 86, pal, xray, true);
        inner += iso.sideStar(30, -0.5, 36, 9, xray ? '#ffd600' : '#c92a2a', pal.ink);
        inner += iso.line([170, 6, 52], [178, 6, 122], pal.chrome, 1.6);
        inner += iso.frontGrille(0, 0, W, 26, 48, pal, xray, 5, true);
        inner += iso.frontPlate(-6, W * 0.5, 20, plateText, pal);
        if (xray) inner += svgXrayInternals(iso, L, W);
        inner += iso.wheel(36, -2, 20, 20, 14, pal, xray);
        inner += iso.wheel(144, -2, 20, 20, 14, pal, xray);
      }
    }

    // 14. TRACTOR — Trator pesado com rodão traseiro, escapamento vertical e lâmina de neve opcional
    else {
      L = 186; W = 86;
      iso = makeIso(192, 272);
      shadow = groundShadow(iso, L, W, xray);
      // Rodas distantes (pequena na frente, GIGANTE atrás!)
      inner += iso.wheel(34, W - 12, 18, 18, 12, pal, xray);
      inner += iso.wheel(138, W - 16, 33, 33, 18, pal, xray);
      // Lâmina limpa-neve dianteira opcional
      if (sideLabel === 'NEVE') {
        inner += iso.box(-22, -4, -10, W + 10, 8, 36, { front: '#c9972e', side: '#a67b1f', top: '#e3b549' }, pal.ink, 2.4);
        inner += iso.line([-4, 18, 22], [12, 18, 24], pal.ink, 3.0);
        inner += iso.line([-4, W - 18, 22], [12, W - 18, 24], pal.ink, 3.0);
      }
      // Bloco estreito do motor + capô dianteiro do trator
      inner += iso.box(6, 114, 20, W - 20, 22, 62, bc, pal.ink, 2.6);
      // Grade dianteira estreita do radiador
      inner += iso.frontGrille(6, 20, W - 20, 26, 58, pal, xray, 5, true);
      // Chaminé vertical do escapamento com fumacinha
      inner += iso.line([48, 22, 62], [48, 22, 102], '#2c3035', 4.6);
      inner += iso.line([48, 22, 102], [42, 22, 108], '#2c3035', 3.8);
      if (!xray) {
        var sm = iso.pt(38, 22, 114);
        inner += '<circle cx="' + sm[0] + '" cy="' + sm[1] + '" r="6" fill="rgba(120,120,120,0.34)"/>';
        inner += '<circle cx="' + (sm[0] + 10) + '" cy="' + (sm[1] - 10) + '" r="9" fill="rgba(140,140,140,0.22)"/>';
      }
      // Cabine envidraçada alta sobre o eixo traseiro
      inner += iso.slopedCab(96, 104, 166, 170, 12, W - 12, 54, 108, bc, pal.ink, 2.6);
      inner += iso.poly([[104, 11.4, 58], [160, 11.4, 58], [160, 11.4, 102], [108, 11.4, 102]], pal.windowFill, pal.ink, 1.9);
      inner += iso.windshieldAndDriver(96, 104, 12, W - 12, 58, 108, pal, xray, false);
      inner += iso.hatchSide(22, 86, 19.6, 26, 42, 8, pal.ink, 0.34);
      inner += iso.frontPlate(4, W * 0.5, 22, plateText, pal);
      if (xray) inner += svgXrayInternals(iso, L, W);
      // Rodas próximas: frente pequena, trás ENORME com sulcos profundos
      inner += iso.wheel(34, 6, 18, 18, 13, pal, xray);
      inner += iso.wheel(138, -4, 33, 33, 20, pal, xray);
    }

    if (!xray) {
      inner += svgVintagePatina(iso, L, W, spec, pal);
    }
    if (damaged) {
      inner += svgDamageMarks(iso);
    }

    return wrapIsoSVG(inner, spec.compartments, opts, shadow);
  }

  // --------------------------------------------------------------------------
  // Compartimentos Calibrados por bodyStyle (coordenadas % sobre 460x320)
  // --------------------------------------------------------------------------
  function getCompartmentsForStyle(bodyStyle, id) {
    if (bodyStyle === 'moto') {
      return [
        { id: 'tank', name: 'Tanque / Guidão', x: 30, y: 45, w: 20, h: 20, locked: false, hidden: false },
        { id: 'saddlebag', name: 'Alforjes / Bagageiro', x: 54, y: 34, w: 24, h: 24, locked: false, hidden: false },
        { id: 'seat_stash', name: 'Fundo Falso sob o Banco', x: 42, y: 58, w: 22, h: 14, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'moto_sidecar') {
      return [
        { id: 'bike_bag', name: 'Moto / Tanque', x: 30, y: 36, w: 22, h: 24, locked: false, hidden: false },
        { id: 'sidecar', name: 'Baú do Sidecar', x: 46, y: 46, w: 28, h: 24, locked: false, hidden: false },
        { id: 'sidecar_floor', name: 'Fundo Falso do Sidecar', x: 52, y: 66, w: 22, h: 13, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'truck_tanker') {
      return [
        { id: 'hood', name: 'Capô / Motor', x: 20, y: 50, w: 20, h: 24, locked: false, hidden: false },
        { id: 'cabin', name: 'Cabine do Motorista', x: 36, y: 32, w: 20, h: 26, locked: false, hidden: false },
        { id: 'tank', name: 'Tanque / Escotilha Superior', x: 53, y: 18, w: 30, h: 36, locked: false, hidden: false },
        { id: 'chassis_box', name: 'Fundo Falso sob o Tanque', x: 53, y: 56, w: 24, h: 15, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'truck_cargo' || bodyStyle === 'truck_fridge') {
      return [
        { id: 'hood', name: 'Capô / Motor', x: 20, y: 50, w: 20, h: 24, locked: false, hidden: false },
        { id: 'cabin', name: 'Cabine do Motorista', x: 36, y: 32, w: 20, h: 26, locked: false, hidden: false },
        { id: 'cargo', name: bodyStyle === 'truck_fridge' ? 'Baú Fechado / Carga' : 'Carroceria / Lona', x: 54, y: 16, w: 30, h: 38, locked: false, hidden: false },
        { id: 'chassis', name: 'Fundo Falso no Chassi', x: 54, y: 56, w: 24, h: 15, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'bus') {
      return [
        { id: 'driver', name: 'Posto do Motorista', x: 22, y: 40, w: 20, h: 28, locked: false, hidden: false },
        { id: 'saloon', name: 'Salão de Passageiros', x: 44, y: 20, w: 38, h: 30, locked: false, hidden: false },
        { id: 'luggage', name: 'Bagageiro Inferior', x: 48, y: 52, w: 28, h: 18, locked: false, hidden: false },
        { id: 'floor_secret', name: 'Fundo Falso do Assoalho', x: 64, y: 66, w: 20, h: 13, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'van') {
      return [
        { id: 'cabin', name: 'Cabine Dianteira', x: 24, y: 42, w: 24, h: 28, locked: false, hidden: false },
        { id: 'cargo', name: 'Compartimento de Carga', x: 50, y: 24, w: 30, h: 34, locked: false, hidden: false },
        { id: 'false_floor', name: 'Assoalho Falso', x: 50, y: 59, w: 24, h: 14, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'pickup') {
      return [
        { id: 'hood', name: 'Capô / Motor', x: 22, y: 50, w: 20, h: 22, locked: false, hidden: false },
        { id: 'cabin', name: 'Cabine', x: 38, y: 34, w: 20, h: 26, locked: false, hidden: false },
        { id: 'bed', name: 'Caçamba / Caixotes', x: 56, y: 24, w: 28, h: 32, locked: false, hidden: false },
        { id: 'under_bed', name: 'Fundo Falso da Caçamba', x: 56, y: 56, w: 22, h: 14, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'tractor') {
      return [
        { id: 'engine', name: 'Motor Exposto / Grade', x: 24, y: 48, w: 24, h: 24, locked: false, hidden: false },
        { id: 'cab', name: 'Cabine do Operador', x: 48, y: 24, w: 28, h: 34, locked: false, hidden: false },
        { id: 'toolbox', name: 'Caixa de Ferramentas Oculta', x: 50, y: 60, w: 22, h: 14, locked: true, hidden: true }
      ];
    }
    if (bodyStyle === 'military') {
      var isMilSpecial = id && (id.indexOf('brdm') !== -1 || id.indexOf('btr') !== -1 || id.indexOf('blindado') !== -1);
      return [
        { id: 'front', name: isMilSpecial ? 'Escotilha Frontal' : 'Capô / Motor', x: 22, y: 48, w: 22, h: 24, locked: false, hidden: false },
        { id: 'cabin', name: isMilSpecial ? 'Interior Blindado' : 'Cabine Oficial', x: 42, y: 30, w: 24, h: 28, locked: false, hidden: false },
        { id: 'rear', name: 'Compartimento Traseiro', x: 62, y: 24, w: 22, h: 30, locked: false, hidden: false },
        { id: 'hidden_bay', name: 'Compartimento Secreto', x: 52, y: 58, w: 22, h: 14, locked: true, hidden: true }
      ];
    }
    // sedan, hatch, wagon, coupe
    return [
      { id: 'hood', name: 'Capô / Motor', x: 22, y: 50, w: 22, h: 22, locked: false, hidden: false },
      { id: 'cabin', name: 'Cabine / Porta-luvas', x: 40, y: 34, w: 24, h: 26, locked: false, hidden: false },
      { id: 'trunk', name: bodyStyle === 'wagon' ? 'Porta-malas Rural' : 'Porta-malas', x: 60, y: 26, w: 22, h: 28, locked: false, hidden: false },
      { id: 'spare_well', name: 'Fundo Falso do Estepe', x: 54, y: 56, w: 22, h: 14, locked: true, hidden: true }
    ];
  }

  // --------------------------------------------------------------------------
  // Catálogo Compacto de 232 Veículos 100% Únicos (1938–1984)
  // Tupla: [id, name, year, type, typeName, licenseClass, bodyStyle,
  //         sideLabel, hasRoofRack, baseWeight, maxWeight, enginePitch]
  // --------------------------------------------------------------------------
  var VEHICLE_TUPLES = [
    // ==================== 1. SEDAN (28) ====================
    ['volga_m21', 'Volga M-21', 1956, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 1360, 1920, 0.96],
    ['volga_24', 'GAZ-24 Volga', 1970, 'carro', 'Sedã Executivo', 'C2', 'sedan', '', false, 1400, 1980, 0.95],
    ['zastava4', 'Zastava-400 Estatal', 1968, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 1120, 1650, 1.02],
    ['zastava_101', 'Zastava 101 Skala', 1973, 'carro', 'Sedã Popular', 'C2', 'sedan', '', false, 920, 1420, 1.08],
    ['moskvitch_407', 'Moskvitch 407', 1958, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', true, 990, 1490, 1.05],
    ['moskvitch_412', 'Moskvitch 412 IE', 1967, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 1045, 1560, 1.03],
    ['moskvitch_2140', 'Moskvitch 2140 SL', 1976, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 1080, 1600, 1.02],
    ['trabant_601', 'Trabant 601 DeLuxe', 1964, 'carro', 'Compacto', 'C2', 'sedan', '', true, 635, 1040, 1.24],
    ['trabant_p50', 'Trabant P50', 1959, 'carro', 'Compacto', 'C2', 'sedan', '', false, 620, 1000, 1.26],
    ['lada_2101', 'Lada 2101 Zhiguli', 1970, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 955, 1460, 1.06],
    ['lada_2103', 'Lada 2103 Lux', 1972, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 1030, 1540, 1.04],
    ['lada_2105', 'Lada 2105 Riva', 1980, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 995, 1510, 1.05],
    ['lada_2106', 'Lada 2106 1600', 1976, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 1035, 1560, 1.03],
    ['lada_2107', 'Lada 2107 Nova', 1982, 'carro', 'Sedã Executivo', 'C2', 'sedan', '', false, 1060, 1590, 1.01],
    ['skoda_octavia', 'Skoda Octavia 1959', 1959, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 930, 1420, 1.07],
    ['skoda_105', 'Skoda 105 L', 1976, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 875, 1360, 1.10],
    ['skoda_120', 'Skoda 120 GLS', 1978, 'carro', 'Automóvel', 'C2', 'sedan', '', true, 895, 1390, 1.09],
    ['dacia_1300', 'Dacia 1300', 1969, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 920, 1430, 1.07],
    ['dacia_1310', 'Dacia 1310 TX', 1979, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 940, 1450, 1.06],
    ['tatra_603', 'Tatra 603 V8', 1957, 'carro', 'Sedã Executivo', 'C2', 'sedan', '', false, 1510, 2100, 0.90],
    ['tatra_613', 'Tatra 613 Chromka', 1974, 'carro', 'Sedã Executivo', 'C2', 'sedan', '', false, 1670, 2260, 0.88],
    ['gaz_m20', 'GAZ-M20 Pobeda', 1948, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 1460, 2020, 0.93],
    ['gaz_12_zim', 'GAZ-12 ZIM', 1952, 'carro', 'Sedã de Luxo', 'C2', 'sedan', '', false, 1820, 2400, 0.86],
    ['gaz_13_chaika', 'GAZ-13 Chaika', 1959, 'carro', 'Sedã de Luxo', 'C2', 'sedan', '', false, 2050, 2650, 0.84],
    ['wartburg_311', 'Wartburg 311', 1956, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 960, 1460, 1.12],
    ['wartburg_353', 'Wartburg 353 W', 1966, 'carro', 'Automóvel', 'C2', 'sedan', '', true, 920, 1430, 1.14],
    ['fso_warszawa', 'FSO Warszawa M20', 1954, 'carro', 'Sedã Clássico', 'C2', 'sedan', '', false, 1380, 1940, 0.95],
    ['fso_125p', 'Polski Fiat 125p', 1968, 'carro', 'Automóvel', 'C2', 'sedan', '', false, 1020, 1540, 1.03],

    // ==================== 2. HATCH (18) ====================
    ['zaz_965', 'ZAZ-965 Zaporozhets', 1960, 'carro', 'Compacto', 'C2', 'hatch', '', true, 665, 1080, 1.22],
    ['zaz_968', 'ZAZ-968M', 1979, 'carro', 'Compacto', 'C2', 'hatch', '', false, 840, 1280, 1.16],
    ['fiat_126p', 'Polski Fiat 126p Maluch', 1973, 'carro', 'Microcarro', 'C2', 'hatch', '', true, 600, 960, 1.28],
    ['yugo_45', 'Yugo 45 Koral', 1981, 'carro', 'Compacto', 'C2', 'hatch', '', false, 790, 1220, 1.14],
    ['yugo_55', 'Yugo 55 GV', 1983, 'carro', 'Compacto', 'C2', 'hatch', '', false, 820, 1260, 1.12],
    ['kraz_mini50', 'Kraz-Mini 50 Popular', 1966, 'carro', 'Microcarro', 'C2', 'hatch', '', false, 640, 1020, 1.25],
    ['skoda_1000mb', 'Skoda 1000 MB', 1964, 'carro', 'Compacto', 'C2', 'hatch', '', false, 780, 1220, 1.15],
    ['skoda_100', 'Skoda 100 L', 1970, 'carro', 'Compacto', 'C2', 'hatch', '', false, 815, 1260, 1.13],
    ['oltcit_club', 'Oltcit Club 11R', 1981, 'carro', 'Hatchback', 'C2', 'hatch', '', false, 875, 1340, 1.11],
    ['tavria_1102', 'ZAZ-1102 Tavria', 1984, 'carro', 'Hatchback', 'C2', 'hatch', '', false, 740, 1180, 1.16],
    ['fso_polonez', 'FSO Polonez 1500', 1978, 'carro', 'Hatchback', 'C2', 'hatch', '', false, 1115, 1650, 1.01],
    ['fso_syrena', 'FSO Syrena 105', 1972, 'carro', 'Compacto', 'C2', 'hatch', '', false, 910, 1380, 1.18],
    ['lada_niva', 'Lada Niva 4x4 2121', 1977, 'carro', 'Utilitário 4x4', 'C2', 'hatch', '', true, 1180, 1740, 0.99],
    ['lada_samara', 'VAZ-2108 Sputnik', 1984, 'carro', 'Hatchback', 'C2', 'hatch', '', false, 915, 1410, 1.08],
    ['zastava_750', 'Zastava 750 Fico', 1955, 'carro', 'Microcarro', 'C2', 'hatch', '', false, 610, 980, 1.27],
    ['dacia_500', 'Dacia 500 Lastun', 1983, 'carro', 'Microcarro', 'C2', 'hatch', '', false, 590, 940, 1.30],
    ['ifa_f9', 'IFA F9 Limousine', 1951, 'carro', 'Compacto', 'C2', 'hatch', '', false, 870, 1320, 1.17],
    ['velorex_16', 'Velorex 16/350', 1963, 'carro', 'Microcarro', 'C2', 'hatch', '', false, 480, 820, 1.32],

    // ==================== 3. WAGON (16) ====================
    ['volga_m22', 'Volga M-22 Combi', 1962, 'carro', 'Perua Rural', 'C2', 'wagon', '', true, 1480, 2120, 0.94],
    ['volga_2402', 'GAZ-24-02 Universal', 1972, 'carro', 'Perua Rural', 'C2', 'wagon', '', true, 1520, 2180, 0.93],
    ['wartburg_tourist', 'Wartburg 353 Tourist', 1968, 'carro', 'Perua', 'C2', 'wagon', '', true, 990, 1580, 1.12],
    ['lada_2102', 'Lada 2102 Combi', 1971, 'carro', 'Perua', 'C2', 'wagon', '', true, 1020, 1600, 1.04],
    ['lada_2104', 'Lada 2104 Rural', 1984, 'carro', 'Perua Rural', 'C2', 'wagon', '', true, 1050, 1640, 1.03],
    ['moskvitch_426', 'Moskvitch 426 Universal', 1967, 'carro', 'Perua', 'C2', 'wagon', '', true, 1090, 1680, 1.02],
    ['moskvitch_427', 'Moskvitch 427 Combi', 1969, 'carro', 'Perua', 'C2', 'wagon', '', false, 1110, 1700, 1.01],
    ['moskvitch_2137', 'Moskvitch 2137 Rural', 1976, 'carro', 'Perua Rural', 'C2', 'wagon', '', true, 1130, 1720, 1.00],
    ['trabant_univ', 'Trabant 601 Universal', 1965, 'carro', 'Perua Compacta', 'C2', 'wagon', '', true, 670, 1120, 1.22],
    ['dacia_1300_bk', 'Dacia 1300 Break', 1973, 'carro', 'Perua', 'C2', 'wagon', '', true, 990, 1560, 1.06],
    ['skoda_1202', 'Skoda 1202 STW', 1961, 'carro', 'Perua Rural', 'C2', 'wagon', '', true, 1060, 1640, 1.04],
    ['skoda_oct_combi', 'Skoda Octavia Combi', 1963, 'carro', 'Perua', 'C2', 'wagon', '', false, 980, 1520, 1.06],
    ['fso_125p_kombi', 'Polski Fiat 125p Kombi', 1972, 'carro', 'Perua', 'C2', 'wagon', '', true, 1090, 1680, 1.02],
    ['fso_warsz_223k', 'Warszawa 223 Kombi', 1965, 'carro', 'Perua Rural', 'C2', 'wagon', '', false, 1440, 2060, 0.94],
    ['volvo_145', 'Volvo 145 Express', 1969, 'carro', 'Perua Importada', 'C2', 'wagon', '', true, 1340, 1980, 0.96],
    ['krav_rural74', 'Kravóvia Rural-74', 1974, 'carro', 'Perua Estatal', 'C2', 'wagon', '', true, 1210, 1820, 0.98],

    // ==================== 4. COUPE (14) ====================
    ['skoda_110r', 'Skoda 110R Coupé', 1970, 'carro', 'Cupê Esportivo', 'C2', 'coupe', '', false, 880, 1320, 1.10],
    ['skoda_garde', 'Skoda Garde 120', 1981, 'carro', 'Cupê', 'C2', 'coupe', '', false, 915, 1360, 1.08],
    ['skoda_rapid84', 'Skoda Rapid 130', 1984, 'carro', 'Cupê Esportivo', 'C2', 'coupe', '', false, 920, 1380, 1.07],
    ['melkus_rs1000', 'Melkus RS 1000', 1969, 'carro', 'Esportivo Raro', 'C2', 'coupe', '', false, 760, 1120, 1.20],
    ['tatra_t600', 'Tatra T600 Tatraplan', 1948, 'carro', 'Fastback Clássico', 'C2', 'coupe', '', false, 1200, 1720, 0.95],
    ['tatra_t87', 'Tatra T87 Aerodinâmico', 1941, 'carro', 'Fastback V8', 'C2', 'coupe', '', false, 1370, 1900, 0.91],
    ['syrena_sport', 'FSO Syrena Sport', 1960, 'carro', 'Cupê Protótipo', 'C2', 'coupe', '', false, 780, 1140, 1.18],
    ['balkan_gt64', 'Balkan GT-64', 1964, 'carro', 'Cupê', 'C2', 'coupe', '', false, 950, 1420, 1.06],
    ['wartburg_313', 'Wartburg 313 Sport', 1957, 'carro', 'Cupê Clássico', 'C2', 'coupe', '', false, 910, 1350, 1.12],
    ['skoda_felicia', 'Skoda Felicia 450', 1959, 'carro', 'Cupê Clássico', 'C2', 'coupe', '', false, 930, 1370, 1.09],
    ['dacia_1410_sp', 'Dacia 1410 Sport', 1982, 'carro', 'Cupê', 'C2', 'coupe', '', false, 910, 1380, 1.08],
    ['volvo_p1800', 'Volvo P1800 S', 1965, 'carro', 'Cupê Importado', 'C2', 'coupe', '', false, 1130, 1620, 1.00],
    ['emw_327', 'EMW 327 Coupé', 1953, 'carro', 'Cupê Clássico', 'C2', 'coupe', '', false, 1120, 1590, 0.99],
    ['valeria_gt71', 'Valéria Corsário GT-71', 1971, 'carro', 'Cupê Esportivo', 'C2', 'coupe', '', false, 1080, 1560, 1.02],

    // ==================== 5. PICKUP (18) ====================
    ['boiadeiro', 'Boiadeiro K-15', 1969, 'pickup', 'Caminhonete', 'B2', 'pickup', '', false, 1680, 2850, 0.88],
    ['aro_320d', 'ARO 320D Agrária', 1978, 'pickup', 'Picape Diesel', 'B2', 'pickup', '', false, 1720, 2950, 0.86],
    ['aro_242', 'ARO 242 Utilitária', 1975, 'pickup', 'Caminhonete', 'B2', 'pickup', '', false, 1620, 2760, 0.89],
    ['uaz_452d', 'UAZ-452D Cabine Simples', 1966, 'pickup', 'Picape 4x4', 'B2', 'pickup', '', false, 1790, 3050, 0.85],
    ['uaz_3303', 'UAZ-3303 Rural', 1982, 'pickup', 'Picape 4x4', 'B2', 'pickup', '', false, 1840, 3120, 0.84],
    ['tarpan_233', 'FSR Tarpan 233', 1974, 'pickup', 'Caminhonete', 'B2', 'pickup', '', false, 1320, 2240, 0.94],
    ['tarpan_237', 'FSR Tarpan 237D', 1981, 'pickup', 'Caminhonete', 'B2', 'pickup', '', false, 1380, 2320, 0.92],
    ['zuk_a11b', 'FSC Zuk A-11B', 1968, 'pickup', 'Picape de Carga', 'B2', 'pickup', '', false, 1420, 2450, 0.91],
    ['multicar_m25', 'Multicar M25', 1978, 'pickup', 'Minicaminhonete', 'B2', 'pickup', '', false, 1560, 2980, 0.87],
    ['izh_27151', 'Izh-27151 Moskvitch', 1974, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1080, 1780, 1.02],
    ['dacia_1302', 'Dacia 1302 Papuc', 1975, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1020, 1760, 1.04],
    ['dacia_1304', 'Dacia 1304 Drop-Side', 1983, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1060, 1840, 1.03],
    ['fso_125p_pu', 'Polski Fiat 125p Pick-up', 1976, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1090, 1820, 1.02],
    ['syrena_r20', 'FSO Syrena R-20', 1973, 'pickup', 'Picape Agrícola', 'B2', 'pickup', '', false, 980, 1620, 1.15],
    ['wartburg_trans', 'Wartburg 353 Trans', 1969, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1010, 1720, 1.11],
    ['zastava_poly', 'Zastava 101 Poly', 1983, 'pickup', 'Picape Urbana', 'B2', 'pickup', '', false, 990, 1680, 1.06],
    ['gaz_m415', 'GAZ-M415 Clássica', 1940, 'pickup', 'Picape Antiga', 'B2', 'pickup', '', false, 1340, 2120, 0.92],
    ['skoda_1202_pu', 'Skoda 1202 Pick-up', 1963, 'pickup', 'Picape Leve', 'B2', 'pickup', '', false, 1050, 1760, 1.04],

    // ==================== 6. TRUCK_CARGO (26) ====================
    ['ural_375d', 'Ural-375D 6x6', 1961, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', 'CARGA', false, 4800, 9200, 0.68],
    ['ural_4320', 'Ural-4320 Diesel', 1977, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 5100, 9800, 0.66],
    ['zil_130', 'ZIL-130 Estatal', 1964, 'caminhao', 'Caminhão de Carga', 'A1', 'truck_cargo', '', false, 4300, 8600, 0.72],
    ['zil_131', 'ZIL-131 Todo-Terreno', 1967, 'caminhao', 'Caminhão 6x6', 'A1', 'truck_cargo', '', false, 4950, 9100, 0.70],
    ['zil_157', 'ZIL-157 Zakhar', 1958, 'caminhao', 'Caminhão Clássico', 'A1', 'truck_cargo', '', false, 4650, 8400, 0.71],
    ['zis_5', 'ZIS-5 Veterano', 1939, 'caminhao', 'Caminhão Antigo', 'A1', 'truck_cargo', '', false, 3100, 5800, 0.76],
    ['zis_150', 'ZIS-150 Carga', 1949, 'caminhao', 'Caminhão Clássico', 'A1', 'truck_cargo', '', false, 3900, 7400, 0.74],
    ['kamaz_5320', 'KAMAZ-5320', 1976, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', 'TRANS', false, 5400, 10800, 0.65],
    ['kamaz_4310', 'KAMAZ-4310 Expedição', 1981, 'caminhao', 'Caminhão 6x6', 'A1', 'truck_cargo', '', false, 5600, 11000, 0.64],
    ['maz_500', 'MAZ-500 Rodoviário', 1965, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 5200, 10400, 0.66],
    ['maz_200', 'MAZ-200 Bison', 1951, 'caminhao', 'Caminhão Clássico', 'A1', 'truck_cargo', '', false, 4900, 9600, 0.68],
    ['maz_5335', 'MAZ-5335 Longo', 1977, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 5350, 10600, 0.65],
    ['kraz_255', 'KrAZ-255B Lapteshnik', 1967, 'caminhao', 'Caminhão Superpesado', 'A1', 'truck_cargo', '', false, 6200, 12200, 0.60],
    ['kraz_257', 'KrAZ-257 Carga Seca', 1965, 'caminhao', 'Caminhão Superpesado', 'A1', 'truck_cargo', '', false, 6000, 11800, 0.61],
    ['praga_v3s', 'Praga V3S', 1953, 'caminhao', 'Caminhão Utilitário', 'A1', 'truck_cargo', '', false, 4400, 8100, 0.72],
    ['ifa_w50', 'IFA W50 L', 1965, 'caminhao', 'Caminhão de Carga', 'A1', 'truck_cargo', '', false, 4200, 8400, 0.73],
    ['ifa_g5', 'IFA G5 Pesado', 1954, 'caminhao', 'Caminhão Clássico', 'A1', 'truck_cargo', '', false, 4700, 8900, 0.70],
    ['tatra_138', 'Tatra 138 V8', 1959, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 5500, 11200, 0.64],
    ['tatra_148', 'Tatra 148 S3', 1972, 'caminhao', 'Caminhão Basculante', 'A1', 'truck_cargo', 'OBRAS', false, 5700, 11600, 0.63],
    ['tatra_815', 'Tatra 815 Kolos', 1983, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 6100, 12400, 0.61],
    ['star_266', 'FSC Star 266', 1973, 'caminhao', 'Caminhão de Carga', 'A1', 'truck_cargo', '', false, 4500, 8700, 0.71],
    ['star_200', 'FSC Star 200', 1975, 'caminhao', 'Caminhão de Carga', 'A1', 'truck_cargo', '', false, 4150, 8300, 0.73],
    ['gaz_53', 'GAZ-53A Cooperativa', 1964, 'caminhao', 'Caminhão Médio', 'A1', 'truck_cargo', 'GRÃOS', false, 3250, 6800, 0.76],
    ['gaz_51', 'GAZ-51 Molotova', 1946, 'caminhao', 'Caminhão Clássico', 'A1', 'truck_cargo', '', false, 2710, 5200, 0.78],
    ['jelcz_315', 'Jelcz 315M', 1968, 'caminhao', 'Caminhão Pesado', 'A1', 'truck_cargo', '', false, 5150, 10200, 0.66],
    ['roman_diesel', 'DAC Roman 8135', 1971, 'caminhao', 'Caminhão Diesel', 'A1', 'truck_cargo', '', false, 4850, 9500, 0.68],

    // ==================== 7. TRUCK_TANKER (16) ====================
    ['volvo_c200', 'Volvo C200 Leiteiro', 1943, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'LEITE', false, 3650, 7400, 0.74],
    ['petrokrav_t80', 'PetroKrav T-80', 1976, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'DIESEL', false, 4900, 9800, 0.67],
    ['zil_131_cist', 'ZIL-131 Cisterna', 1969, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'COMBUST.', false, 5100, 10100, 0.66],
    ['ifa_quimico', 'IFA W50 Químico', 1971, 'caminhao', 'Tanque Químico', 'A1', 'truck_tanker', 'QUÍMICO', false, 4600, 9200, 0.69],
    ['gaz_66_agua', 'GAZ-66 Aguadeiro', 1966, 'caminhao', 'Caminhão-Pipa', 'A1', 'truck_tanker', 'ÁGUA', false, 3550, 6900, 0.75],
    ['gaz_53_leite', 'GAZ-53 LactoKrav', 1972, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'LEITE', false, 3500, 7100, 0.75],
    ['maz_500_fuel', 'MAZ-500 Petrolífero', 1968, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'GASOLINA', false, 5400, 10900, 0.65],
    ['ural_375_at', 'Ural-375 ATZ-5', 1964, 'caminhao', 'Tanque Militar', 'A1', 'truck_tanker', 'COMBUST.', false, 5300, 10400, 0.66],
    ['kamaz_53212_t', 'KAMAZ-53212 Cisterna', 1980, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'DIESEL', false, 5700, 11400, 0.64],
    ['tatra_148_c', 'Tatra 148 Cisterna', 1974, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'ÓLEO', false, 5850, 11600, 0.63],
    ['praga_v3s_aq', 'Praga V3S Cisterna', 1957, 'caminhao', 'Caminhão-Pipa', 'A1', 'truck_tanker', 'ÁGUA', false, 4550, 8400, 0.71],
    ['skoda_706_rt', 'Skoda 706 RT Tanque', 1960, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'LEITE', false, 4800, 9400, 0.68],
    ['csepel_d450_t', 'Csepel D-450 Cisterna', 1962, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'ÁLCOOL', false, 4100, 8100, 0.72],
    ['star_28_t', 'Star 28 Leiteiro', 1970, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'LEITE', false, 3900, 7800, 0.73],
    ['kraz_255_tz', 'KrAZ-255 TZ-8', 1973, 'caminhao', 'Super Tanque', 'A1', 'truck_tanker', 'QUEROS.', false, 6400, 12600, 0.60],
    ['scania_l50_t', 'Scania-Vabis L50 Tanque', 1954, 'caminhao', 'Caminhão-Tanque', 'A1', 'truck_tanker', 'LEITE', false, 4300, 8500, 0.71],

    // ==================== 8. TRUCK_FRIDGE (16) ====================
    ['glaciar12', 'Glaciar-12 Frigorífico', 1974, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'FRIGO', false, 4450, 8800, 0.70],
    ['frigomaz_504', 'FrigoMAZ-504', 1971, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'CARNES', false, 5200, 10400, 0.66],
    ['belaz_540_b', 'BelAZ-540 Logístico', 1967, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'ESTATAL', false, 5800, 11400, 0.62],
    ['correios_zil', 'ZIL-130 Postal', 1973, 'caminhao', 'Caminhão Correios', 'A1', 'truck_fridge', 'CORREIOS', false, 4250, 8200, 0.72],
    ['boiadeiro_h', 'Boiadeiro Pesado M-9', 1968, 'caminhao', 'Transporte de Gado', 'A1', 'truck_fridge', 'GADO', false, 4600, 9100, 0.69],
    ['liaz_100_fr', 'LIAZ 100.47 Alka', 1978, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'FRIGO', false, 5350, 10800, 0.65],
    ['avia_a30_fr', 'Avia A30 Refrigerado', 1972, 'caminhao', 'Caminhão Médio', 'A1', 'truck_fridge', 'LÁCTEOS', false, 3150, 6200, 0.78],
    ['ifa_w50_pao', 'IFA W50 Padaria', 1969, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'PADARIA', false, 4100, 7900, 0.73],
    ['gaz_53_peixe', 'GAZ-53 Peixaria Norte', 1975, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'PEIXES', false, 3550, 7000, 0.75],
    ['jelcz_317_fr', 'Jelcz 317 Frigo', 1977, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'FRIGO', false, 5100, 10100, 0.66],
    ['raba_832_b', 'Rába 832 Baú', 1979, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'CARNES', false, 5500, 11000, 0.64],
    ['kamaz_5410_b', 'KAMAZ-5410 Expresso', 1981, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'CORREIOS', false, 5300, 10600, 0.65],
    ['star_29_bau', 'Star 29 Mercadorias', 1971, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'SEMENTES', false, 3950, 7800, 0.73],
    ['skoda_706_fr', 'Skoda 706 MTTN Frigo', 1966, 'caminhao', 'Caminhão Frigorífico', 'A1', 'truck_fridge', 'FRIGO', false, 4950, 9700, 0.67],
    ['fap_1314_b', 'FAP 1314 Baú', 1970, 'caminhao', 'Caminhão Baú', 'A1', 'truck_fridge', 'GADO', false, 4700, 9300, 0.69],
    ['tam_110_corr', 'TAM 110 Postal', 1976, 'caminhao', 'Caminhão Correios', 'A1', 'truck_fridge', 'CORREIOS', false, 4050, 7900, 0.72],

    // ==================== 9. VAN (18) ====================
    ['kombik70', 'Kombi-K 70', 1970, 'furgao', 'Furgão', 'B2', 'van', '', true, 1420, 2380, 0.96],
    ['uaz_452', 'UAZ-452 Bukhanka', 1965, 'furgao', 'Furgão 4x4', 'B2', 'van', '', true, 1780, 2950, 0.87],
    ['barkas_b1000', 'Barkas B1000', 1961, 'furgao', 'Furgão', 'B2', 'van', '', false, 1260, 2240, 1.04],
    ['raf_2203', 'RAF-2203 Latvija', 1976, 'furgao', 'Van de Passageiros', 'B2', 'van', '', false, 1690, 2720, 0.91],
    ['raf_977', 'RAF-977DM', 1963, 'furgao', 'Micro-Van', 'B2', 'van', '', true, 1640, 2600, 0.93],
    ['nysa_522', 'Nysa 522 Towos', 1968, 'furgao', 'Furgão', 'B2', 'van', 'ENTREGAS', false, 1520, 2520, 0.94],
    ['zuk_a07', 'FSC Zuk A-07', 1970, 'furgao', 'Furgão de Carga', 'B2', 'van', '', false, 1460, 2480, 0.95],
    ['robur_lo2002', 'Robur LO 2002 A', 1973, 'furgao', 'Furgão Pesado', 'B2', 'van', 'TÉCNICO', false, 2450, 4200, 0.80],
    ['skoda_1203', 'Skoda 1203 Kombi', 1968, 'furgao', 'Furgão', 'B2', 'van', '', true, 1190, 2150, 1.02],
    ['yeraz_762', 'ErAZ-762 Armênia', 1967, 'furgao', 'Furgão de Carga', 'B2', 'van', 'PADARIA', false, 1540, 2560, 0.93],
    ['tv_12f', 'Rocar TV-12F', 1974, 'furgao', 'Furgão', 'B2', 'van', '', false, 1660, 2820, 0.89],
    ['tv_14f', 'Rocar TV-14F Diesel', 1982, 'furgao', 'Furgão Diesel', 'B2', 'van', 'CORREIO', false, 1740, 2940, 0.87],
    ['imv_1600', 'IMV 1600B', 1969, 'furgao', 'Furgão', 'B2', 'van', '', false, 1340, 2320, 0.98],
    ['framo_v901', 'Framo V901/2', 1954, 'furgao', 'Furgão Clássico', 'B2', 'van', '', false, 1180, 2050, 1.08],
    ['start_van', 'Start-64 Fibra', 1964, 'furgao', 'Van Estatal', 'B2', 'van', '', false, 1580, 2460, 0.94],
    ['paz_653', 'PAZ-653 Utilitária', 1956, 'furgao', 'Furgão Pesado', 'B2', 'van', '', false, 2350, 3950, 0.81],
    ['volks_t1_imp', 'Transporter T1 1958', 1958, 'furgao', 'Kombi Importada', 'B2', 'van', '', true, 1140, 2080, 1.04],
    ['krav_van80', 'Kravóvia Furgo-80', 1980, 'furgao', 'Furgão Estatal', 'B2', 'van', 'TELÉGR.', false, 1610, 2700, 0.92],

    // ==================== 10. MOTO (12) ====================
    ['izh_planeta5', 'Izh Planeta-5', 1982, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 165, 340, 1.44],
    ['jawa_350', 'Jawa 350 Perak', 1966, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 158, 330, 1.48],
    ['jawa_250', 'Jawa 250 Kyvacka', 1956, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 148, 310, 1.52],
    ['mz_etz250', 'MZ ETZ 250', 1981, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 146, 320, 1.50],
    ['mz_ts150', 'MZ TS 150', 1974, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 125, 290, 1.56],
    ['simson_s51', 'Simson S51 Enduro', 1980, 'moto', 'Ciclomotor', 'D1', 'moto', '', false, 84, 230, 1.72],
    ['pannonia_t5', 'Pannonia T5 250', 1964, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 152, 315, 1.49],
    ['voskhod_3m', 'Voskhod 3M', 1979, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 128, 285, 1.58],
    ['minsk_125', 'Minsk MMVZ-3.112', 1977, 'moto', 'Moto Leve', 'D1', 'moto', '', false, 106, 260, 1.64],
    ['vespinha50', 'Vespinha-50 Popular', 1968, 'moto', 'Motoneta', 'D1', 'moto', '', false, 92, 235, 1.70],
    ['cz_175', 'CZ 175 Sport', 1971, 'moto', 'Motocicleta', 'D1', 'moto', '', false, 132, 295, 1.55],
    ['wsk_125', 'WSK 125 M06', 1972, 'moto', 'Moto Leve', 'D1', 'moto', '', false, 108, 265, 1.62],

    // ==================== 11. MOTO_SIDECAR (8) ====================
    ['ural_m72', 'Ural M-72 Sidecar', 1952, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 350, 620, 1.24],
    ['ural_m67', 'Ural M-67-36 Sidecar', 1976, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 340, 610, 1.26],
    ['dnepr_mt11', 'Dnepr MT-11', 1982, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 345, 625, 1.25],
    ['k750_mil', 'KMZ K-750 Militar', 1961, 'moto', 'Sidecar Militar', 'D1', 'moto_sidecar', 'PATR.', false, 360, 640, 1.22],
    ['izh_jup_sc', 'Izh Jupiter-3 Sidecar', 1973, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 295, 550, 1.32],
    ['jawa_velorex', 'Jawa 350 Velorex', 1969, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 270, 520, 1.36],
    ['mz_es250_sc', 'MZ ES 250 Superelastik', 1967, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', '', false, 265, 510, 1.38],
    ['balkan_250sc', 'Balkan 250 Sidecar', 1965, 'moto', 'Moto com Sidecar', 'D1', 'moto_sidecar', 'CORR.', false, 280, 530, 1.34],

    // ==================== 12. BUS (14) ====================
    ['ikarus_260', 'Ikarus 260 Urbano', 1972, 'onibus', 'Ônibus Urbano', 'A1', 'bus', '', false, 8900, 15200, 0.62],
    ['ikarus_250', 'Ikarus 250 Rodoviário', 1974, 'onibus', 'Ônibus Intermunicipal', 'A1', 'bus', '', true, 9600, 16200, 0.60],
    ['ikarus_55', 'Ikarus 55 Lux', 1958, 'onibus', 'Ônibus Clássico', 'A1', 'bus', '', true, 9200, 15400, 0.61],
    ['paz_672', 'PAZ-672 Rural', 1968, 'onibus', 'Micro-ônibus', 'A1', 'bus', '', true, 4850, 8600, 0.72],
    ['paz_652', 'PAZ-652 Coletivo', 1961, 'onibus', 'Micro-ônibus', 'A1', 'bus', '', false, 4650, 8200, 0.73],
    ['laz_695', 'LAZ-695N Lviv', 1976, 'onibus', 'Ônibus Regional', 'A1', 'bus', '', false, 6800, 12400, 0.66],
    ['laz_699', 'LAZ-699 Turist', 1978, 'onibus', 'Ônibus Rodoviário', 'A1', 'bus', '', true, 8200, 14200, 0.63],
    ['liaz_677', 'LiAZ-677M Estatal', 1971, 'onibus', 'Ônibus Urbano', 'A1', 'bus', '', false, 8400, 14600, 0.63],
    ['karosa_sl11', 'Karosa SL-11', 1970, 'onibus', 'Ônibus Regional', 'A1', 'bus', '', false, 7800, 13800, 0.64],
    ['karosa_c734', 'Karosa C734', 1982, 'onibus', 'Ônibus Rodoviário', 'A1', 'bus', '', false, 8500, 14800, 0.62],
    ['autosan_h9', 'Autosan H9-21', 1974, 'onibus', 'Ônibus Regional', 'A1', 'bus', '', true, 7600, 13400, 0.65],
    ['jelcz_043', 'Jelcz 043 Pepino', 1962, 'onibus', 'Ônibus Clássico', 'A1', 'bus', '', true, 8600, 14900, 0.62],
    ['zis_155', 'ZIS-155 Pioneiro', 1951, 'onibus', 'Ônibus Antigo', 'A1', 'bus', '', false, 6400, 11200, 0.67],
    ['kavz_685', 'KAvZ-685 Escolar', 1973, 'onibus', 'Ônibus Rural', 'A1', 'bus', '', false, 4400, 7900, 0.74],

    // ==================== 13. MILITARY / OFICIAL / EMERGÊNCIA (16) ====================
    ['gaz69', 'GAZ-69 Jipe de Patrulha', 1954, 'especial', 'Jipe Militar', 'ESP', 'military', '', false, 1580, 2450, 0.88],
    ['uaz_469', 'UAZ-469 Comando', 1973, 'especial', 'Jipe de Comando', 'ESP', 'military', '', false, 1650, 2580, 0.87],
    ['aro_m461', 'ARO M461 Fronteira', 1966, 'especial', 'Jipe Militar', 'ESP', 'military', '', false, 1610, 2480, 0.88],
    ['luaz_967', 'LuAZ-967 Anfíbio', 1969, 'especial', 'Jipe Anfíbio', 'ESP', 'military', '', false, 1020, 1640, 1.02],
    ['brdm2', 'BRDM-2 Blindado', 1963, 'especial', 'Blindado de Reconh.', 'ESP', 'military', '', false, 6800, 8600, 0.60],
    ['btr40', 'BTR-40 Transporte', 1952, 'especial', 'Blindado Militar', 'ESP', 'military', '', false, 5300, 7200, 0.63],
    ['ot64_skot', 'OT-64 SKOT Blindado', 1965, 'especial', 'Blindado Pesado', 'ESP', 'military', '', false, 8900, 12500, 0.58],
    ['med3', 'Ambulância Med-3', 1977, 'especial', 'Ambulância', 'B2', 'military', 'MED', false, 1880, 2950, 0.90],
    ['raf_amb', 'RAF-22031 Ambulância', 1979, 'especial', 'Ambulância', 'B2', 'military', 'MED', false, 1820, 2860, 0.91],
    ['zil_ac40', 'Bombeiros ZIL-AC40', 1972, 'especial', 'Auto-Bomba Bombeiros', 'ESP', 'military', 'BOMBEIRO', false, 5400, 9800, 0.67],
    ['ifa_bombeiro', 'IFA W50 Bombeiro', 1970, 'especial', 'Viatura Bombeiros', 'ESP', 'military', 'BOMBEIRO', false, 4900, 8900, 0.69],
    ['militsiya_volga', 'Militsiya Volga-24', 1975, 'especial', 'Viatura Policial', 'ESP', 'military', 'POLÍCIA', false, 1460, 2060, 0.95],
    ['policia_lada', 'Patrulha Lada-2106', 1980, 'especial', 'Viatura Policial', 'ESP', 'military', 'POLÍCIA', false, 1080, 1620, 1.02],
    ['blindado', 'Carro-Forte Estatal', 1976, 'especial', 'Transporte de Valores', 'ESP', 'military', 'BANCO', false, 3650, 5600, 0.74],
    ['zil114', 'Limusine ZIL-114', 1969, 'especial', 'Limusine Estatal', 'ESP', 'military', '', false, 2950, 3850, 0.79],
    ['ost9', 'Ost-9 Diplomático', 1978, 'especial', 'Veículo Diplomático', 'ESP', 'military', '', false, 2240, 3100, 0.83],

    // ==================== 14. TRACTOR (12) ====================
    ['belarus_mtz80', 'Belarus MTZ-80', 1974, 'especial', 'Trator Agrícola', 'ESP', 'tractor', '', false, 3650, 5800, 0.64],
    ['belarus_mtz50', 'Belarus MTZ-50', 1963, 'especial', 'Trator Agrícola', 'ESP', 'tractor', '', false, 3150, 5100, 0.66],
    ['kirovets_k700', 'Kirovets K-700A', 1975, 'especial', 'Trator Superpesado', 'ESP', 'tractor', '', false, 9800, 14200, 0.54],
    ['ursus_c360', 'Ursus C-360', 1976, 'especial', 'Trator Agrícola', 'ESP', 'tractor', '', false, 2240, 3900, 0.70],
    ['ursus_c330', 'Ursus C-330', 1968, 'especial', 'Trator Leve', 'ESP', 'tractor', '', false, 1850, 3300, 0.73],
    ['zetor_50', 'Zetor 50 Super', 1957, 'especial', 'Trator Clássico', 'ESP', 'tractor', '', false, 2750, 4600, 0.67],
    ['zetor_8011', 'Zetor Crystal 8011', 1971, 'especial', 'Trator Agrícola', 'ESP', 'tractor', '', false, 3850, 6100, 0.63],
    ['dt_75', 'DT-75 Cooperativa', 1965, 'especial', 'Trator Pesado', 'ESP', 'tractor', '', false, 5900, 8800, 0.58],
    ['t150k', 'KhTZ T-150K', 1973, 'especial', 'Trator Articulado', 'ESP', 'tractor', '', false, 7600, 11400, 0.56],
    ['utb_u650', 'UTB Universal 650', 1969, 'especial', 'Trator Agrícola', 'ESP', 'tractor', '', false, 3450, 5500, 0.65],
    ['limpa_neve_ural', 'Limpa-Neve Ural-N', 1978, 'especial', 'Trator Limpa-Neve', 'ESP', 'tractor', 'NEVE', false, 5400, 8600, 0.60],
    ['limpa_neve_zt', 'Fortschritt ZT-300 Neve', 1972, 'especial', 'Trator Limpa-Neve', 'ESP', 'tractor', 'NEVE', false, 5100, 8200, 0.61]
  ];

  // Expandir tuplas compactas em objetos ricos de window.FRONTIER_VEHICLES
  var VEHICLES = VEHICLE_TUPLES.map(function (row) {
    var obj = {
      id: row[0],
      name: row[1],
      year: row[2],
      type: row[3],
      typeName: row[4],
      licenseClass: row[5],
      bodyStyle: row[6],
      sideLabel: row[7] || '',
      hasRoofRack: Boolean(row[8]),
      baseWeight: row[9],
      maxWeight: row[10],
      enginePitch: row[11],
      compartments: getCompartmentsForStyle(row[6], row[0])
    };
    obj.renderSVG = function (colorHex, plateText, opts) {
      return renderByBodyStyle(this, colorHex, plateText, opts);
    };
    return obj;
  });

  // --------------------------------------------------------------------------
  // Mundo de Fronteira de Ferro: 7 Países, Cores, Nomes, Retratos e Selos UV
  // --------------------------------------------------------------------------
  var COUNTRIES = [
    {
      id: 'kravovia',
      name: 'República Suprema de Kravóvia',
      code: 'KRV',
      flagColor1: '#9e1b1b',
      flagColor2: '#d4af37',
      cities: ['Kravograd', 'Ferrovila', 'Stalinsk', 'Norte-4', 'Valkovo', 'Oblast Sul'],
      isHome: true
    },
    {
      id: 'valeria',
      name: 'Valéria do Sul',
      code: 'VAL',
      flagColor1: '#1d4e89',
      flagColor2: '#f4d35e',
      cities: ['Porto Valéria', 'Solvana', 'Miramar', 'Cabo Dourado', 'Dunas'],
      isHome: false
    },
    {
      id: 'ostmark',
      name: 'Federação de Ostmark',
      code: 'OST',
      flagColor1: '#2b2d42',
      flagColor2: '#d90429',
      cities: ['Ostburg', 'Kaltendorf', 'Eisenstadt', 'Falken', 'Nordheim'],
      isHome: false
    },
    {
      id: 'korinth',
      name: 'Zona Livre de Korinth',
      code: 'KOR',
      flagColor1: '#2a9d8f',
      flagColor2: '#e9c46a',
      cities: ['Korinthia', 'Baía Franca', 'Mercato', 'Nova Torre', 'Alba'],
      isHome: false
    },
    {
      id: 'baltia',
      name: 'Protetorado de Báltia',
      code: 'BAL',
      flagColor1: '#264653',
      flagColor2: '#a8dadc',
      cities: ['Baltigrad', 'Pinhal Norte', 'Lago Frio', 'Vento Alto', 'Riga Sul'],
      isHome: false
    },
    {
      id: 'zarkan',
      name: 'Estado de Zarkán',
      code: 'ZAR',
      flagColor1: '#6b2737',
      flagColor2: '#e09f3e',
      cities: ['Zarkânia', 'Mina Velha', 'Khor', 'Pedra Negra', 'Al-Dura'],
      isHome: false
    },
    {
      id: 'moravia',
      name: 'República de Morávia',
      code: 'MOR',
      flagColor1: '#386641',
      flagColor2: '#f2e8cf',
      cities: ['Moravsk', 'Vale Verde', 'Brno Velho', 'Colina Alta', 'Rio Claro'],
      isHome: false
    }
  ];

  var COLORS = [
    { id: 'vermelho', name: 'Vermelho', hex: '#b33030' },
    { id: 'azul', name: 'Azul', hex: '#396f9c' },
    { id: 'verde', name: 'Verde', hex: '#3f724e' },
    { id: 'preto', name: 'Preto', hex: '#282c30' },
    { id: 'branco', name: 'Branco', hex: '#e2dfd4' },
    { id: 'cinza', name: 'Cinza', hex: '#717a82' },
    { id: 'amarelo', name: 'Amarelo', hex: '#cc9f2e' },
    { id: 'marrom', name: 'Marrom', hex: '#754b32' }
  ];

  var FIRST_NAMES_M = [
    'Viktor', 'Aleksei', 'Dmitri', 'Sergei', 'Mikhail', 'Nikolai', 'Yuri', 'Boris',
    'Ivan', 'Andrei', 'Pavel', 'Oleg', 'Anton', 'Tomas', 'Marek', 'Lukas',
    'Henrik', 'Klaus', 'Dieter', 'Stefan', 'Jan', 'Piotr', 'Kamil', 'Roman',
    'Vladislav', 'Bogdan', 'Tadeu', 'Artur', 'Bruno', 'Cezar', 'Dario', 'Emil',
    'Fedor', 'Goran', 'Igor', 'Jozef', 'Karol', 'Leopold', 'Milan', 'Nadir'
  ];

  var FIRST_NAMES_F = [
    'Elena', 'Natalia', 'Svetlana', 'Irina', 'Olga', 'Tatiana', 'Marina', 'Katarina',
    'Anya', 'Vera', 'Nadia', 'Daria', 'Yelena', 'Mila', 'Zofia', 'Hana',
    'Klara', 'Greta', 'Ingrid', 'Lina', 'Marta', 'Petra', 'Sonja', 'Tereza',
    'Valeria', 'Alina', 'Bela', 'Camila', 'Danica', 'Eva', 'Freya', 'Helena',
    'Ivana', 'Jana', 'Karina', 'Larissa', 'Miriam', 'Nora', 'Oksana', 'Raisa'
  ];

  var LAST_NAMES = [
    'Volkov', 'Morozov', 'Kovalenko', 'Petrov', 'Sokolov', 'Novak', 'Kowalski', 'Varga',
    'Horvat', 'Kralj', 'Bauer', 'Richter', 'Vogel', 'Krause', 'Lindner', 'Berger',
    'Orlov', 'Smirnov', 'Kozlov', 'Lebedev', 'Karpov', 'Zaitsev', 'Fedorov', 'Galkin',
    'Babic', 'Dragovic', 'Savic', 'Markovic', 'Kostic', 'Dvorak', 'Vesely', 'Prochazka',
    'Marek', 'Simek', 'Toman', 'Zeman', 'Bielik', 'Kovac', 'Kalinin', 'Rudenko',
    'Tarasov', 'Belov', 'Gromov', 'Krol', 'Semenov', 'Voronin', 'Chernov', 'Kuznetsov'
  ];

  // --------------------------------------------------------------------------
  // Retrato SVG Desenhado à Mão em Nanquim (viewBox 0 0 90 110)
  // --------------------------------------------------------------------------
  function renderPortraitSVG(seed, opts) {
    opts = opts || {};
    var rng = createRng(seed);
    var gender = opts.gender || (rng() < 0.55 ? 'M' : 'F');
    var nervous = Boolean(opts.nervous);
    var uniform = Boolean(opts.uniform);
    var ink = '#1a1917';

    var bgPalette = ['#e2dbc8', '#d9d1bc', '#ddd7c7', '#d3ccb8'];
    var skinPalette = ['#e4c7a8', '#d7b490', '#ca9f77', '#ebd1b7', '#bc8e65'];
    var hairPalette = ['#231e1a', '#3b2b20', '#5a4332', '#6f6a61', '#1a1a1d', '#7c5c3e'];
    var coatPalette = uniform
      ? ['#3c4a38', '#2f3a44', '#464e3e']
      : ['#41474d', '#54463b', '#33404c', '#5c5247', '#3b423b', '#63403e'];

    var bg = pick(rng, bgPalette);
    var skin = pick(rng, skinPalette);
    var skinShadow = shadeColor(skin, -15);
    var hair = pick(rng, hairPalette);
    var coat = pick(rng, coatPalette);
    var shirt = '#eee8d6';

    var faceWidth = 22 + Math.floor(rng() * 5);
    var faceHeight = 27 + Math.floor(rng() * 5);
    var jawSquare = rng() < 0.45;
    var hasGlasses = rng() < 0.28;
    var glassesRound = rng() < 0.55;
    var hasScar = rng() < 0.14;
    var hatRoll = rng();
    var hatType = uniform
      ? 'peaked_cap'
      : hatRoll < 0.14
        ? 'ushanka'
        : hatRoll < 0.25
          ? 'beret'
          : hatRoll < 0.34 && gender === 'F'
            ? 'scarf'
            : 'none';
    var hairStyle = Math.floor(rng() * 5);
    var facialHair = gender === 'M' ? (rng() < 0.32 ? 'mustache' : rng() < 0.48 ? 'beard' : 'none') : 'none';
    var mood = nervous ? 'nervous' : pick(rng, ['calm', 'stern', 'tired', 'calm']);

    var svg = '';
    // Fundo papel antigo com linhas de medição e hachura leve
    svg += '<rect x="0" y="0" width="90" height="110" fill="' + bg + '"/>';
    svg += '<line x1="0" y1="24" x2="90" y2="24" stroke="rgba(36,32,26,0.14)" stroke-width="1"/>';
    svg += '<line x1="0" y1="48" x2="90" y2="48" stroke="rgba(36,32,26,0.14)" stroke-width="1"/>';
    svg += '<line x1="0" y1="72" x2="90" y2="72" stroke="rgba(36,32,26,0.14)" stroke-width="1"/>';

    // Cabelo traseiro / lenço
    if (hatType === 'scarf') {
      svg += '<path d="M 16 86 Q 14 25 45 19 Q 76 25 74 86 Z" fill="' + shadeColor(coat, 16) + '" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>';
    } else if (gender === 'F' && (hairStyle === 0 || hairStyle === 1)) {
      svg += '<path d="M 18 85 Q 16 29 45 21 Q 74 29 72 85 Z" fill="' + hair + '" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>';
    }

    // Ombros e casaco com contorno em nanquim
    svg += '<path d="M 7 110 Q 12 83 32 79 L 58 79 Q 78 83 83 110 Z" fill="' + coat + '" stroke="' + ink + '" stroke-width="2.1" stroke-linejoin="round"/>';
    // Hachura de sombra no ombro direito
    svg += '<path d="M 66 86 L 72 95 M 69 92 L 76 102 M 62 96 L 68 106" stroke="' + ink + '" stroke-width="1" opacity="0.35"/>';
    svg += '<polygon points="36,79 45,98 54,79" fill="' + shirt + '" stroke="' + ink + '" stroke-width="1.3"/>';
    if (uniform) {
      svg += '<polygon points="43,85 47,85 48,108 42,108" fill="#1f241f" stroke="' + ink + '" stroke-width="1"/>';
      svg += '<rect x="13" y="88" width="13" height="5.5" rx="1" fill="#b82525" stroke="' + ink + '" stroke-width="1.2"/>';
      svg += '<rect x="64" y="88" width="13" height="5.5" rx="1" fill="#b82525" stroke="' + ink + '" stroke-width="1.2"/>';
    } else if (gender === 'M') {
      svg += '<polygon points="43,86 47,86 48,106 42,106" fill="' + shadeColor(coat, -20) + '" stroke="' + ink + '" stroke-width="1"/>';
    }
    svg += '<path d="M 32 79 L 42 96 L 34 102 L 26 83 Z" fill="' + shadeColor(coat, -12) + '" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>';
    svg += '<path d="M 58 79 L 48 96 L 56 102 L 64 83 Z" fill="' + shadeColor(coat, -12) + '" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round"/>';

    // Pescoço com hachura
    svg += '<rect x="38" y="67" width="14" height="16" rx="4" fill="' + skinShadow + '" stroke="' + ink + '" stroke-width="1.5"/>';
    svg += '<path d="M 40 73 L 49 71 M 41 77 L 50 75" stroke="' + ink + '" stroke-width="0.9" opacity="0.35"/>';

    // Orelhas
    svg += '<ellipse cx="' + (45 - faceWidth) + '" cy="52" rx="4.2" ry="6.5" fill="' + skinShadow + '" stroke="' + ink + '" stroke-width="1.6"/>';
    svg += '<ellipse cx="' + (45 + faceWidth) + '" cy="52" rx="4.2" ry="6.5" fill="' + skinShadow + '" stroke="' + ink + '" stroke-width="1.6"/>';

    // Cabeça em nanquim
    if (jawSquare) {
      svg += '<rect x="' + (45 - faceWidth) + '" y="' + (50 - faceHeight + 2) + '" width="' + (faceWidth * 2) + '" height="' + (faceHeight * 2 - 4) + '" rx="12" fill="' + skin + '" stroke="' + ink + '" stroke-width="2"/>';
    } else {
      svg += '<ellipse cx="45" cy="50" rx="' + faceWidth + '" ry="' + faceHeight + '" fill="' + skin + '" stroke="' + ink + '" stroke-width="2"/>';
    }
    svg += '<path d="M ' + (45 + faceWidth - 6) + ' 32 Q ' + (45 + faceWidth - 1) + ' 52 ' + (45 + faceWidth - 8) + ' 72" fill="none" stroke="' + skinShadow + '" stroke-width="4.2" opacity="0.5"/>';

    // Sobrancelhas e olhos expressivos
    var eyeY = 48;
    var browLeft = mood === 'stern'
      ? 'M 28 40 L 41 44'
      : mood === 'nervous'
        ? 'M 28 44 L 41 40'
        : 'M 28 42 Q 35 39 41 42';
    var browRight = mood === 'stern'
      ? 'M 49 44 L 62 40'
      : mood === 'nervous'
        ? 'M 49 40 L 62 44'
        : 'M 49 42 Q 55 39 62 42';
    svg += '<path d="' + browLeft + '" fill="none" stroke="' + ink + '" stroke-width="2.3" stroke-linecap="round"/>';
    svg += '<path d="' + browRight + '" fill="none" stroke="' + ink + '" stroke-width="2.3" stroke-linecap="round"/>';

    svg += '<ellipse cx="35" cy="' + eyeY + '" rx="3.6" ry="2.4" fill="#f7f4ec" stroke="' + ink + '" stroke-width="1.3"/>';
    svg += '<ellipse cx="55" cy="' + eyeY + '" rx="3.6" ry="2.4" fill="#f7f4ec" stroke="' + ink + '" stroke-width="1.3"/>';
    svg += '<circle cx="35.3" cy="' + eyeY + '" r="1.6" fill="' + ink + '"/>';
    svg += '<circle cx="55.3" cy="' + eyeY + '" r="1.6" fill="' + ink + '"/>';

    if (mood === 'tired' || nervous) {
      svg += '<path d="M 31 52 Q 35 54.5 39 52" fill="none" stroke="' + ink + '" stroke-width="1" opacity="0.5"/>';
      svg += '<path d="M 51 52 Q 55 54.5 59 52" fill="none" stroke="' + ink + '" stroke-width="1" opacity="0.5"/>';
    }

    // Nariz desenhado à mão
    svg += '<path d="M 45 46 L 42.5 58 L 48.5 59" fill="none" stroke="' + ink + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';

    if (hasScar) {
      svg += '<path d="M 54 54 L 61 63" stroke="#8c3b34" stroke-width="1.4" stroke-dasharray="2 1"/>';
    }

    // Barba / Bigode
    if (facialHair === 'beard') {
      svg += '<path d="M ' + (45 - faceWidth + 2) + ' 55 Q 45 85 ' + (45 + faceWidth - 2) + ' 55 Q 45 73 ' + (45 - faceWidth + 2) + ' 55 Z" fill="' + hair + '" stroke="' + ink + '" stroke-width="1.3" opacity="0.92"/>';
    }
    if (facialHair === 'mustache' || facialHair === 'beard') {
      svg += '<path d="M 34 64 Q 45 58 56 64 Q 45 66.5 34 64 Z" fill="' + hair + '" stroke="' + ink + '" stroke-width="1.1"/>';
    }

    // Boca
    var mouthPath = mood === 'nervous'
      ? 'M 38 67 Q 42 65 45 67 Q 48 69 52 67'
      : mood === 'stern'
        ? 'M 37 67 L 53 67'
        : 'M 38 66 Q 45 69.5 52 66';
    svg += '<path d="' + mouthPath + '" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';

    if (nervous) {
      svg += '<path d="M 63 39 Q 66.5 44 63 47 Q 59.5 44 63 39 Z" fill="#a2cde0" stroke="' + ink + '" stroke-width="1"/>';
    }

    // Cabelo / Chapéu
    if (hatType === 'peaked_cap') {
      svg += '<path d="M 17 33 Q 45 13 73 33 L 68 39 L 22 39 Z" fill="#3a4434" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>';
      svg += '<path d="M 22 37 Q 45 43 68 37 L 64 42 Q 45 47 26 42 Z" fill="#1b1e1c" stroke="' + ink + '" stroke-width="1.2"/>';
      svg += '<polygon points="45,22 46.6,26.5 51,26.5 47.4,29.2 48.8,33.5 45,30.8 41.2,33.5 42.6,29.2 39,26.5 43.4,26.5" fill="#c92a2a" stroke="' + ink + '" stroke-width="0.8"/>';
    } else if (hatType === 'ushanka') {
      svg += '<rect x="17" y="17" width="56" height="21" rx="6" fill="#52453b" stroke="' + ink + '" stroke-width="2"/>';
      svg += '<rect x="15" y="32" width="12" height="26" rx="4" fill="#453931" stroke="' + ink + '" stroke-width="1.7"/>';
      svg += '<rect x="63" y="32" width="12" height="26" rx="4" fill="#453931" stroke="' + ink + '" stroke-width="1.7"/>';
    } else if (hatType === 'beret') {
      svg += '<path d="M 17 35 Q 32 15 68 23 Q 77 30 66 36 Z" fill="#3b3634" stroke="' + ink + '" stroke-width="1.9" stroke-linejoin="round"/>';
    } else if (hatType === 'scarf') {
      svg += '<path d="M 22 36 Q 45 24 68 36" fill="none" stroke="' + shadeColor(coat, 24) + '" stroke-width="6.5"/>';
      svg += '<path d="M 22 36 Q 45 24 68 36" fill="none" stroke="' + ink + '" stroke-width="1.5"/>';
    } else {
      if (hairStyle === 4 && gender === 'M') {
        svg += '<path d="M ' + (45 - faceWidth) + ' 42 Q ' + (45 - faceWidth - 2) + ' 34 ' + (45 - faceWidth + 5) + ' 34" fill="none" stroke="' + hair + '" stroke-width="4.5" stroke-linecap="round"/>';
        svg += '<path d="M ' + (45 + faceWidth) + ' 42 Q ' + (45 + faceWidth + 2) + ' 34 ' + (45 + faceWidth - 5) + ' 34" fill="none" stroke="' + hair + '" stroke-width="4.5" stroke-linecap="round"/>';
      } else {
        svg += '<path d="M ' + (45 - faceWidth - 1) + ' 44 Q ' + (45 - faceWidth) + ' 19 45 20 Q ' + (45 + faceWidth) + ' 19 ' + (45 + faceWidth + 1) + ' 44 Q 56 29 45 31 Q 33 29 ' + (45 - faceWidth - 1) + ' 44 Z" fill="' + hair + '" stroke="' + ink + '" stroke-width="1.8" stroke-linejoin="round"/>';
      }
    }

    // Óculos
    if (hasGlasses) {
      if (glassesRound) {
        svg += '<circle cx="35" cy="' + eyeY + '" r="6.5" fill="rgba(235,245,248,0.22)" stroke="' + ink + '" stroke-width="1.7"/>';
        svg += '<circle cx="55" cy="' + eyeY + '" r="6.5" fill="rgba(235,245,248,0.22)" stroke="' + ink + '" stroke-width="1.7"/>';
      } else {
        svg += '<rect x="28" y="43" width="14" height="10" rx="1.5" fill="rgba(235,245,248,0.22)" stroke="' + ink + '" stroke-width="1.7"/>';
        svg += '<rect x="48" y="43" width="14" height="10" rx="1.5" fill="rgba(235,245,248,0.22)" stroke="' + ink + '" stroke-width="1.7"/>';
      }
      svg += '<line x1="42" y1="48" x2="48" y2="48" stroke="' + ink + '" stroke-width="1.7"/>';
    }

    // Moldura em nanquim de foto de documento
    svg += '<rect x="0" y="0" width="90" height="110" fill="rgba(112, 86, 48, 0.08)"/>';
    svg += '<rect x="2" y="2" width="86" height="106" fill="none" stroke="' + ink + '" stroke-width="2.2"/>';

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 110" width="100%" height="100%" class="portrait-svg">' + svg + '</svg>';
  }

  // --------------------------------------------------------------------------
  // Carimbo / Selo Oficial com Verificação de Luz UV (viewBox 0 0 80 80)
  // --------------------------------------------------------------------------
  function renderSealSVG(countryId, isForged, uvActive) {
    var country = null;
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i].id === countryId) {
        country = COUNTRIES[i];
        break;
      }
    }
    if (!country) country = COUNTRIES[0];

    var code = country.code || 'KRV';
    var baseColor = isForged ? '#7a2e38' : (country.flagColor1 || '#1f4e78');
    var stampYear = String(window.FRONTIER_CURRENT_YEAR || 1985);
    var stampYear2 = stampYear.slice(-2);

    if (uvActive) {
      if (isForged) {
        return (
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" class="seal-svg uv-forged">' +
          '<rect x="0" y="0" width="80" height="80" rx="6" fill="#170826"/>' +
          '<circle cx="40" cy="40" r="32" fill="none" stroke="#5b2333" stroke-width="2.5" stroke-dasharray="14 6 8 4"/>' +
          '<circle cx="40" cy="40" r="24" fill="none" stroke="#471d2a" stroke-width="1.2"/>' +
          '<polygon points="40,21 43,32 54,31 45,39 50,49 40,43 31,50 34,39 26,33 36,32" fill="none" stroke="#782838" stroke-width="1.3" transform="rotate(14 40 40)"/>' +
          '<rect x="6" y="25" width="68" height="30" rx="3" fill="rgba(160, 24, 38, 0.88)" stroke="#ff6b6b" stroke-width="1.2"/>' +
          '<text x="40" y="38" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#ffd6d6">FRAUDE</text>' +
          '<text x="40" y="50" text-anchor="middle" font-family="monospace" font-size="7.5" font-weight="700" fill="#ffb3b3">SEM TINTA UV</text>' +
          '</svg>'
        );
      }
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" class="seal-svg uv-valid">' +
        '<rect x="0" y="0" width="80" height="80" rx="6" fill="#110826"/>' +
        '<circle cx="40" cy="40" r="34" fill="rgba(0, 255, 196, 0.08)" stroke="#00ffcc" stroke-width="2.4"/>' +
        '<circle cx="40" cy="40" r="27" fill="none" stroke="#00e5ff" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        '<polygon points="40,17 44,29 57,29 46.5,37 50.5,49 40,41.5 29.5,49 33.5,37 23,29 36,29" fill="rgba(0,255,196,0.22)" stroke="#00ffcc" stroke-width="1.4"/>' +
        '<text x="40" y="61" text-anchor="middle" font-family="monospace" font-size="8.5" font-weight="700" fill="#7df9ff">UV-' + escapeXml(code) + stampYear2 + '</text>' +
        '<text x="40" y="13" text-anchor="middle" font-family="monospace" font-size="6.8" font-weight="700" fill="#00ffcc">AUTÊNTICO</text>' +
        '</svg>'
      );
    }

    if (isForged) {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" class="seal-svg forged">' +
        '<circle cx="40" cy="40" r="33" fill="none" stroke="' + baseColor + '" stroke-width="2.6" stroke-dasharray="48 9 32 7 60 8" opacity="0.82"/>' +
        '<circle cx="41" cy="39" r="25" fill="none" stroke="' + baseColor + '" stroke-width="1.2" opacity="0.75"/>' +
        '<polygon points="40,21 43,32 54,31 45,39 50,50 40,43 31,50 34,39 26,33 36,32" fill="none" stroke="' + baseColor + '" stroke-width="1.5" transform="rotate(13 40 40)" opacity="0.85"/>' +
        '<text x="40" y="17" text-anchor="middle" font-family="monospace" font-size="6.8" font-weight="700" fill="' + baseColor + '" opacity="0.82">MIN. FRONT.</text>' +
        '<text x="40" y="66" text-anchor="middle" font-family="monospace" font-size="7.5" font-weight="700" fill="' + baseColor + '" opacity="0.82">' + escapeXml(code) + '-' + stampYear + '</text>' +
        '</svg>'
      );
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" class="seal-svg valid">' +
      '<circle cx="40" cy="40" r="33" fill="none" stroke="' + baseColor + '" stroke-width="2.6" opacity="0.86"/>' +
      '<circle cx="40" cy="40" r="26" fill="none" stroke="' + baseColor + '" stroke-width="1.2" opacity="0.82"/>' +
      '<polygon points="40,20 43.6,31 55,31 45.8,37.8 49.3,49 40,42.2 30.7,49 34.2,37.8 25,31 36.4,31" fill="none" stroke="' + baseColor + '" stroke-width="1.5" opacity="0.88"/>' +
      '<text x="40" y="16" text-anchor="middle" font-family="monospace" font-size="6.8" font-weight="700" fill="' + baseColor + '" opacity="0.86">OFICIAL</text>' +
      '<text x="40" y="66" text-anchor="middle" font-family="monospace" font-size="7.5" font-weight="700" fill="' + baseColor + '" opacity="0.86">' + escapeXml(code) + '-' + stampYear + '</text>' +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // Exposição Global
  // --------------------------------------------------------------------------
  window.FRONTIER_VEHICLES = VEHICLES;
  window.FRONTIER_WORLD = {
    countries: COUNTRIES,
    colors: COLORS,
    firstNamesM: FIRST_NAMES_M,
    firstNamesF: FIRST_NAMES_F,
    lastNames: LAST_NAMES,
    renderPortraitSVG: renderPortraitSVG,
    renderSealSVG: renderSealSVG
  };
})();
