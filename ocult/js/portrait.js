// Renderizador Pixel Art 80x80 de Alta Definição (contornos, dithering, acessórios) + Raio-X + Digitais
window.PortraitRenderer = (() => {
  const OUTLINE = '#141612';

  const SKIN_TONES = [
    { base: '#e5bfa0', shadow: '#c79873', deep: '#9e6f4c', light: '#f5d9c0', lip: '#b36b62' },
    { base: '#d4a178', shadow: '#b37c52', deep: '#8a5936', light: '#e8bc96', lip: '#9e594f' },
    { base: '#b57b52', shadow: '#8f5a35', deep: '#693d20', light: '#cc956c', lip: '#7d433b' },
    { base: '#8c593a', shadow: '#693d23', deep: '#4a2915', light: '#a6714f', lip: '#5e312a' },
    { base: '#f0d4be', shadow: '#d1af95', deep: '#ab876d', light: '#fce7d7', lip: '#bf7870' },
    { base: '#d9ccb0', shadow: '#b5a688', deep: '#8c7e62', light: '#ebe2cc', lip: '#966b62' }
  ];

  const HAIR_COLORS = [
    { base: '#1e1b19', hi: '#3f3935', dark: '#110f0e' },
    { base: '#3d281b', hi: '#614330', dark: '#24160e' },
    { base: '#5e3e24', hi: '#855c3a', dark: '#3d2614' },
    { base: '#7d715e', hi: '#a69985', dark: '#544b3d' },
    { base: '#aba18c', hi: '#cfc7b4', dark: '#787060' },
    { base: '#7a3320', hi: '#a64d35', dark: '#4d1d11' },
    { base: '#2a3038', hi: '#4b5563', dark: '#171b20' }
  ];

  const COAT_COLORS = [
    { base: '#495941', dark: '#2d3828', accent: '#6b7d61' },
    { base: '#5e4936', dark: '#3b2d20', accent: '#80664f' },
    { base: '#3c4c5c', dark: '#242f3a', accent: '#586d82' },
    { base: '#6b3b3b', dark: '#452323', accent: '#8f5555' },
    { base: '#57523e', dark: '#383426', accent: '#787258' },
    { base: '#2c302c', dark: '#181a18', accent: '#494f49' },
    { base: '#6e5b3a', dark: '#473a23', accent: '#917a52' }
  ];

  const HAT_COLORS = [
    { base: '#2b3028', band: '#735833' },
    { base: '#4a3b2c', band: '#211912' },
    { base: '#323942', band: '#7a2e2e' },
    { base: '#573530', band: '#2b1815' },
    { base: '#1d201e', band: '#962828' }
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateAppearance(gender = 'M', options = {}) {
    const isFemale = gender === 'F';
    const isMobster = Boolean(options.isMobster);

    const hairStyle = isFemale
      ? pick([2, 2, 5, 5, 1, 4, 6])
      : pick([0, 1, 3, 4, 6, 7]);

    const coat = isMobster
      ? { base: '#222423', dark: '#111312', accent: '#3d413f' }
      : pick(COAT_COLORS);

    const hat = isMobster
      ? { base: '#181a19', band: '#962828' }
      : (Math.random() < 0.25 ? pick(HAT_COLORS) : null);

    const glassesType = isMobster && Math.random() < 0.65
      ? 'shades'
      : (Math.random() < 0.3 ? pick(['round', 'square', 'shades', 'monocle']) : 'none');

    return {
      gender,
      skin: pick(SKIN_TONES),
      hair: pick(HAIR_COLORS),
      hairStyle,
      coat,
      outfitStyle: isFemale
        ? pick(['suit', 'turtleneck', 'scarf', 'coat'])
        : pick(['suit', 'turtleneck', 'coat', 'suspenders']),
      tieColor: pick(['#7d2828', '#294a34', '#2a3e5c', '#73602d', '#242624']),
      scarfColor: pick(['#8c3030', '#385c45', '#7a6332', '#523b63']),
      glassesType,
      facialHair: !isFemale && Math.random() < 0.42 ? pick(['mustache', 'beard', 'goatee', 'stubble']) : 'none',
      hat,
      hatStyle: isMobster ? 'fedora' : pick(['fedora', 'ushanka', 'beret', 'cap']),
      noseType: pick(['straight', 'wide', 'pointed']),
      scar: isMobster || Math.random() < 0.12,
      bandage: !isMobster && Math.random() < 0.08,
      cigarette: isMobster || Math.random() < 0.16,
      eyepatch: !isFemale && glassesType === 'none' && Math.random() < 0.07,
      makeup: isFemale && Math.random() < 0.55,
      earrings: isFemale && Math.random() < 0.48,
      eyeBags: Math.random() < 0.45,
      headWidth: pick([-1, 0, 1]),
      expression: isMobster ? 'menacing' : 'neutral',
      anomaly: options.anomaly || null
    };
  }

  const ANOMALY_TYPES = [
    'black_eyes',
    'wide_smile',
    'third_eye',
    'ichor_tears',
    'pale_corpse',
    'asymmetric_eyes',
    'fangs',
    'altered_skin_blue',
    'altered_skin_green',
    'gigantism',
    'split_pupils',
    'no_mouth'
  ];

  function pickAnomalyType() {
    return pick(ANOMALY_TYPES);
  }

  function generateMismatchedAppearance(original) {
    const alt = generateAppearance(original.gender === 'F' ? 'M' : 'F');
    alt.hairStyle = (original.hairStyle + 2) % 7;
    alt.glassesType = original.glassesType === 'none' ? 'round' : 'none';
    alt.hat = original.hat ? null : HAT_COLORS[0];
    if (alt.skin.base === original.skin.base) {
      alt.skin = SKIN_TONES[(SKIN_TONES.indexOf(original.skin) + 2) % SKIN_TONES.length];
    }
    return alt;
  }

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  function ditherRect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    for (let yy = y; yy < y + h; yy++) {
      for (let xx = x; xx < x + w; xx++) {
        if ((xx + yy) % 2 === 0) ctx.fillRect(xx, yy, 1, 1);
      }
    }
  }

  function draw(canvas, appearance, options = {}) {
    if (!canvas || !appearance) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const isPhoto = Boolean(options.isPhoto);
    if (isPhoto) {
      px(ctx, 0, 0, W, H, '#8e9887');
      px(ctx, 0, 0, W, 8, '#7a8473');
      for (let y = 0; y < H; y += 4) {
        px(ctx, 0, y, W, 1, 'rgba(0,0,0,0.04)');
      }
    }

    const {
      gender, skin: baseSkin, hair, hairStyle, coat, outfitStyle, tieColor, scarfColor,
      glassesType, facialHair, hat, hatStyle, noseType, scar, bandage,
      cigarette, eyepatch, makeup, earrings, eyeBags, headWidth, expression, anomaly
    } = appearance;

    const liveAnomaly = !isPhoto ? anomaly : null;
    let skin = baseSkin;
    if (liveAnomaly === 'pale_corpse') {
      skin = { base: '#a9b5a6', shadow: '#859482', deep: '#5e6b5c', light: '#c3cfc0', lip: '#5d5e66' };
    } else if (liveAnomaly === 'altered_skin_blue') {
      skin = { base: '#8fa9bf', shadow: '#688299', deep: '#455c70', light: '#b3cce0', lip: '#445073' };
    } else if (liveAnomaly === 'altered_skin_green') {
      skin = { base: '#9cb086', shadow: '#748a5e', deep: '#4e613b', light: '#b9cc9f', lip: '#4b5c42' };
    }

    const isFemale = gender === 'F';

    // --- OMBROS E CASACO (80x80) COM CONTORNO ---
    px(ctx, 11, 58, 58, 22, OUTLINE);
    px(ctx, 7, 63, 66, 17, OUTLINE);
    px(ctx, 13, 59, 54, 21, coat.base);
    px(ctx, 9, 64, 62, 16, coat.base);

    // Sombreamento + dithering nos ombros
    px(ctx, 9, 64, 7, 16, coat.dark);
    px(ctx, 64, 64, 7, 16, coat.dark);
    ditherRect(ctx, 16, 64, 4, 16, coat.dark);
    ditherRect(ctx, 60, 64, 4, 16, coat.dark);
    // Luz superior nos ombros
    px(ctx, 14, 59, 13, 2, coat.accent);
    px(ctx, 53, 59, 13, 2, coat.accent);

    if (outfitStyle === 'suit') {
      px(ctx, 30, 57, 20, 23, '#e3ddd0');
      px(ctx, 26, 59, 5, 19, coat.dark);
      px(ctx, 49, 59, 5, 19, coat.dark);
      px(ctx, 25, 59, 1, 18, OUTLINE);
      px(ctx, 54, 59, 1, 18, OUTLINE);
      // Gravata detalhada
      px(ctx, 37, 59, 6, 4, tieColor);
      px(ctx, 38, 63, 4, 17, tieColor);
      px(ctx, 38, 63, 1, 17, 'rgba(255,255,255,0.18)');
      // Botão/Broche no peito
      px(ctx, 56, 67, 4, 3, '#c99738');
      px(ctx, 57, 68, 2, 1, '#fff0b3');
    } else if (outfitStyle === 'turtleneck') {
      px(ctx, 29, 54, 22, 9, OUTLINE);
      px(ctx, 30, 55, 20, 8, coat.dark);
      px(ctx, 31, 56, 18, 2, coat.accent);
      px(ctx, 31, 60, 18, 1, coat.accent);
    } else if (outfitStyle === 'scarf') {
      px(ctx, 26, 55, 28, 9, OUTLINE);
      px(ctx, 27, 56, 26, 7, scarfColor);
      px(ctx, 29, 58, 22, 2, 'rgba(255,255,255,0.18)');
      px(ctx, 44, 63, 7, 15, OUTLINE);
      px(ctx, 45, 63, 5, 14, scarfColor);
    } else if (outfitStyle === 'coat') {
      px(ctx, 24, 54, 8, 13, coat.dark);
      px(ctx, 48, 54, 8, 13, coat.dark);
      px(ctx, 32, 59, 16, 21, '#cfc8b4');
      px(ctx, 39, 63, 2, 2, OUTLINE);
      px(ctx, 39, 71, 2, 2, OUTLINE);
    } else {
      // Suspensórios
      px(ctx, 18, 60, 44, 20, '#dbd4be');
      px(ctx, 25, 60, 5, 20, coat.dark);
      px(ctx, 50, 60, 5, 20, coat.dark);
      px(ctx, 26, 68, 3, 2, '#c99738');
      px(ctx, 51, 68, 3, 2, '#c99738');
    }

    // --- PESCOÇO ---
    px(ctx, 32, 49, 16, 11, OUTLINE);
    px(ctx, 33, 49, 14, 10, skin.shadow);
    px(ctx, 34, 49, 12, 8, skin.base);
    px(ctx, 33, 49, 14, 3, skin.deep);

    // --- CABELO TRASEIRO ---
    if (hairStyle === 2) {
      px(ctx, 19, 21, 42, 39, OUTLINE);
      px(ctx, 20, 22, 40, 37, hair.base);
      px(ctx, 21, 26, 4, 28, hair.hi);
      px(ctx, 55, 26, 3, 28, hair.dark);
    } else if (hairStyle === 5) {
      // Coque elegante + volume lateral
      px(ctx, 29, 8, 22, 11, OUTLINE);
      px(ctx, 30, 9, 20, 9, hair.base);
      px(ctx, 33, 10, 12, 3, hair.hi);
      px(ctx, 21, 19, 38, 28, OUTLINE);
      px(ctx, 22, 20, 36, 26, hair.base);
    }

    // --- DIMENSÕES DA CABEÇA ---
    const hx = 25 - headWidth;
    const hw = 30 + headWidth * 2;

    // --- ORELHAS + BRINCOS ---
    px(ctx, hx - 4, 32, 4, 10, OUTLINE);
    px(ctx, hx - 3, 33, 3, 8, skin.shadow);
    px(ctx, hx - 2, 34, 2, 6, skin.base);

    px(ctx, hx + hw, 32, 4, 10, OUTLINE);
    px(ctx, hx + hw, 33, 3, 8, skin.shadow);
    px(ctx, hx + hw, 34, 2, 6, skin.base);

    if (earrings) {
      px(ctx, hx - 3, 41, 2, 3, '#e6c25a');
      px(ctx, hx + hw + 1, 41, 2, 3, '#e6c25a');
    }

    // --- CONTORNO E BASE DA CABEÇA ---
    px(ctx, hx - 1, 19, hw + 2, 30, OUTLINE);
    px(ctx, hx + 1, 16, hw - 2, 35, OUTLINE);
    px(ctx, hx + 4, 50, hw - 8, 3, OUTLINE);

    px(ctx, hx, 20, hw, 28, skin.base);
    px(ctx, hx + 2, 17, hw - 4, 33, skin.base);
    px(ctx, hx + 5, 49, hw - 10, 3, skin.base);

    // Sombreamento facial suave (sem parecer barba em rostos femininos!)
    px(ctx, hx, 22, 3, 25, skin.shadow);
    px(ctx, hx + hw - 2, 24, 2, 22, skin.shadow);
    px(ctx, hx + 4, 48, hw - 8, 2, skin.shadow);
    if (!isFemale) {
      ditherRect(ctx, hx + 3, 46, hw - 6, 3, skin.shadow);
    }

    // Brilho na testa e maçãs do rosto
    px(ctx, hx + 6, 20, hw - 12, 3, skin.light);
    px(ctx, hx + 5, 38, 5, 3, skin.light);
    px(ctx, hx + hw - 10, 38, 5, 3, skin.light);

    // Blush sutil se maquiagem
    if (makeup) {
      px(ctx, hx + 4, 39, 5, 2, 'rgba(186, 86, 86, 0.35)');
      px(ctx, hx + hw - 9, 39, 5, 2, 'rgba(186, 86, 86, 0.35)');
    }

    // --- OLHEIRAS ---
    if (eyeBags) {
      px(ctx, 29, 36, 7, 1, skin.shadow);
      px(ctx, 44, 36, 7, 1, skin.shadow);
    }

    // --- CICATRIZ / CURATIVO ---
    if (scar) {
      px(ctx, 47, 27, 2, 1, '#8c3333');
      px(ctx, 48, 28, 2, 3, '#8c3333');
      px(ctx, 49, 31, 2, 4, '#8c3333');
      px(ctx, 50, 35, 2, 2, '#8c3333');
    }
    if (bandage) {
      px(ctx, 35, 34, 10, 4, '#e6dcc5');
      px(ctx, 38, 34, 4, 4, '#cfc2a5');
    }

    // --- CABELO FRONTAL ---
    if (hairStyle === 0) {
      px(ctx, hx - 2, 14, hw + 4, 8, OUTLINE);
      px(ctx, hx - 1, 15, hw + 2, 7, hair.base);
      px(ctx, hx + 3, 13, hw - 6, 4, hair.base);
      px(ctx, hx + 5, 16, hw - 12, 2, hair.hi);
      px(ctx, hx - 1, 21, 3, 10, hair.base);
      px(ctx, hx + hw - 2, 21, 3, 10, hair.base);
    } else if (hairStyle === 1) {
      px(ctx, hx - 2, 14, hw + 4, 8, OUTLINE);
      px(ctx, hx - 1, 15, hw + 2, 7, hair.base);
      px(ctx, hx, 21, 13, 4, hair.base);
      px(ctx, hx + hw - 10, 21, 11, 5, hair.base);
      px(ctx, hx + 4, 16, 12, 2, hair.hi);
      px(ctx, hx - 1, 21, 3, 11, hair.base);
      px(ctx, hx + hw - 2, 21, 3, 11, hair.base);
    } else if (hairStyle === 2) {
      px(ctx, hx - 3, 14, hw + 6, 8, OUTLINE);
      px(ctx, hx - 2, 15, hw + 4, 7, hair.base);
      px(ctx, hx - 2, 21, 4, 27, hair.base);
      px(ctx, hx + hw - 2, 21, 4, 27, hair.base);
      px(ctx, hx + 5, 16, hw - 10, 2, hair.hi);
    } else if (hairStyle === 3) {
      // Careca com brilho
      px(ctx, hx + 7, 19, 8, 2, skin.light);
      px(ctx, hx - 1, 25, 3, 9, hair.base);
      px(ctx, hx + hw - 2, 25, 3, 9, hair.base);
    } else if (hairStyle === 4) {
      // Crespo volumoso
      px(ctx, hx - 4, 10, hw + 8, 12, OUTLINE);
      px(ctx, hx - 3, 11, hw + 6, 10, hair.base);
      px(ctx, hx - 2, 20, 4, 11, hair.base);
      px(ctx, hx + hw - 2, 20, 4, 11, hair.base);
      px(ctx, hx + 3, 13, 6, 2, hair.hi);
      px(ctx, hx + 15, 12, 6, 2, hair.hi);
    } else if (hairStyle === 5) {
      px(ctx, hx - 1, 15, hw + 2, 7, hair.base);
      px(ctx, hx + 4, 16, hw - 8, 2, hair.hi);
      px(ctx, hx - 1, 21, 4, 15, hair.base);
      px(ctx, hx + hw - 3, 21, 4, 15, hair.base);
    } else if (hairStyle === 6) {
      px(ctx, hx - 1, 13, hw + 2, 7, OUTLINE);
      px(ctx, hx, 14, hw, 6, hair.base);
      px(ctx, hx + 3, 15, hw - 6, 2, hair.hi);
      px(ctx, hx - 1, 19, 3, 11, hair.base);
      px(ctx, hx + hw - 2, 19, 3, 11, hair.base);
    } else if (hairStyle === 7) {
      px(ctx, 31, 8, 18, 12, OUTLINE);
      px(ctx, 32, 9, 16, 10, hair.base);
      px(ctx, 35, 10, 9, 3, hair.hi);
      px(ctx, hx, 18, hw, 3, hair.base);
    }

    // --- SOBRANCELHAS ---
    if (expression === 'angry' || expression === 'menacing') {
      px(ctx, 28, 28, 5, 2, hair.dark);
      px(ctx, 33, 29, 4, 2, hair.dark);
      px(ctx, 47, 28, 5, 2, hair.dark);
      px(ctx, 43, 29, 4, 2, hair.dark);
    } else if (expression === 'nervous') {
      px(ctx, 28, 30, 4, 1, hair.dark);
      px(ctx, 32, 28, 5, 2, hair.dark);
      px(ctx, 43, 28, 5, 2, hair.dark);
      px(ctx, 48, 30, 4, 1, hair.dark);
    } else if (expression === 'smug') {
      px(ctx, 29, 30, 7, 1, hair.dark);
      px(ctx, 44, 27, 7, 2, hair.dark);
    } else {
      px(ctx, 29, 29, 7, 2, hair.dark);
      px(ctx, 44, 29, 7, 2, hair.dark);
    }

    // --- OLHOS COM PÁLPEBRAS E CÍLIOS (+ ANOMALIAS UNCANNY VALLEY) ---
    const leftEyeY = liveAnomaly === 'asymmetric_eyes' ? 30 : 32;
    const rightEyeY = liveAnomaly === 'asymmetric_eyes' ? 34 : 32;

    if (expression === 'blinking') {
      // Olhos fechados durante piscada humana no teste de Flash!
      px(ctx, 29, leftEyeY + 1, 7, 2, OUTLINE);
      px(ctx, 44, rightEyeY + 1, 7, 2, OUTLINE);
    } else if (liveAnomaly === 'black_eyes') {
      // Órbitas completamente negras sem esclera + brilho minúsculo inquietante
      px(ctx, 28, leftEyeY - 1, 9, 6, '#050605');
      px(ctx, 43, rightEyeY - 1, 9, 6, '#050605');
      px(ctx, 32, leftEyeY + 1, 1, 1, '#c8d6cc');
      px(ctx, 47, rightEyeY + 1, 1, 1, '#c8d6cc');
    } else {
      px(ctx, 29, leftEyeY, 7, 4, liveAnomaly === 'pale_corpse' ? '#d9dfd6' : '#f2eee4');
      px(ctx, 44, rightEyeY, 7, 4, liveAnomaly === 'pale_corpse' ? '#d9dfd6' : '#f2eee4');
      px(ctx, 29, leftEyeY - 1, 7, 1, OUTLINE);
      px(ctx, 44, rightEyeY - 1, 7, 1, OUTLINE);
      if (isFemale) {
        px(ctx, 28, leftEyeY - 1, 1, 2, OUTLINE);
        px(ctx, 51, rightEyeY - 1, 1, 2, OUTLINE);
      }

      const pupilShift = expression === 'nervous' ? 1 : 0;
      const pupilColor = liveAnomaly === 'pale_corpse' ? '#7b8779' : '#181b16';
      if (expression === 'uncanny') {
        // Olhos arregalados fixos na câmera
        px(ctx, 29, leftEyeY - 1, 7, 5, '#f5f2ea');
        px(ctx, 44, rightEyeY - 1, 7, 5, '#f5f2ea');
        px(ctx, 32, leftEyeY + 1, 2, 2, '#0a0b0a');
        px(ctx, 47, rightEyeY + 1, 2, 2, '#0a0b0a');
      } else if (liveAnomaly === 'split_pupils') {
        // Pupilas verticais reptilianas (bem sutil — exige atenção!)
        px(ctx, 30, leftEyeY, 5, 4, '#d9d48c');
        px(ctx, 45, rightEyeY, 5, 4, '#d9d48c');
        px(ctx, 32, leftEyeY, 1, 4, '#080a08');
        px(ctx, 47, rightEyeY, 1, 4, '#080a08');
      } else {
        px(ctx, 31 + pupilShift, leftEyeY, 3, 4, pupilColor);
        px(ctx, 46 + pupilShift, rightEyeY, 3, 4, pupilColor);
        px(ctx, 31 + pupilShift, leftEyeY, 1, 1, '#ffffff');
        px(ctx, 46 + pupilShift, rightEyeY, 1, 1, '#ffffff');
      }
    }

    // Lágrimas de icor negro escorrendo dos olhos
    if (liveAnomaly === 'ichor_tears') {
      px(ctx, 31, leftEyeY + 4, 2, 7, '#180d10');
      px(ctx, 32, leftEyeY + 10, 1, 4, '#2e0d12');
      px(ctx, 47, rightEyeY + 4, 2, 6, '#180d10');
      px(ctx, 47, rightEyeY + 9, 1, 5, '#2e0d12');
    }

    // Terceiro olho sutil na testa
    if (liveAnomaly === 'third_eye') {
      px(ctx, 37, 22, 6, 3, OUTLINE);
      px(ctx, 38, 23, 4, 2, '#ebe5d8');
      px(ctx, 39, 23, 2, 2, '#120c0c');
    }

    if (expression === 'menacing') {
      px(ctx, 27, 30, 11, 3, 'rgba(0,0,0,0.45)');
      px(ctx, 42, 30, 11, 3, 'rgba(0,0,0,0.45)');
    }

    // --- TAPA-OLHO ---
    if (eyepatch) {
      px(ctx, 42, 30, 11, 7, OUTLINE);
      px(ctx, 43, 31, 9, 5, '#2b2421');
      px(ctx, 26, 25, 28, 1, OUTLINE);
    }

    // --- ÓCULOS ---
    if (glassesType === 'round') {
      px(ctx, 27, 30, 11, 7, OUTLINE);
      px(ctx, 28, 31, 9, 5, 'rgba(195,215,190,0.35)');
      px(ctx, 31 + pupilShift, 32, 3, 4, '#181b16');
      px(ctx, 42, 30, 11, 7, OUTLINE);
      px(ctx, 43, 31, 9, 5, 'rgba(195,215,190,0.35)');
      px(ctx, 46 + pupilShift, 32, 3, 4, '#181b16');
      px(ctx, 38, 33, 4, 1, OUTLINE);
    } else if (glassesType === 'square') {
      px(ctx, 27, 30, 11, 7, '#22241f');
      px(ctx, 28, 31, 9, 5, 'rgba(210,220,200,0.3)');
      px(ctx, 31, 32, 3, 3, '#181b16');
      px(ctx, 42, 30, 11, 7, '#22241f');
      px(ctx, 43, 31, 9, 5, 'rgba(210,220,200,0.3)');
      px(ctx, 46, 32, 3, 3, '#181b16');
      px(ctx, 38, 32, 4, 2, '#22241f');
    } else if (glassesType === 'shades') {
      px(ctx, 26, 30, 12, 7, '#101210');
      px(ctx, 42, 30, 12, 7, '#101210');
      px(ctx, 38, 32, 4, 2, '#101210');
      px(ctx, 28, 31, 4, 2, '#4c544b');
      px(ctx, 44, 31, 4, 2, '#4c544b');
    } else if (glassesType === 'monocle') {
      px(ctx, 42, 30, 11, 8, '#c99738');
      px(ctx, 43, 31, 9, 6, 'rgba(210,225,210,0.35)');
      px(ctx, 46, 32, 3, 4, '#181b16');
      px(ctx, 52, 38, 1, 13, '#c99738');
    }

    // --- NARIZ VARIADO ---
    if (noseType === 'wide') {
      px(ctx, 38, 34, 4, 7, skin.shadow);
      px(ctx, 37, 39, 6, 3, skin.shadow);
      px(ctx, 39, 34, 2, 5, skin.light);
    } else if (noseType === 'pointed') {
      px(ctx, 39, 33, 2, 8, skin.shadow);
      px(ctx, 38, 40, 4, 2, skin.deep);
      px(ctx, 39, 33, 1, 6, skin.light);
    } else {
      px(ctx, 39, 34, 2, 7, skin.shadow);
      px(ctx, 38, 40, 4, 2, skin.shadow);
      px(ctx, 39, 34, 1, 5, skin.light);
    }

    // --- BARBA / BIGODE (APENAS MASCULINO) ---
    if (!isFemale && facialHair === 'mustache') {
      px(ctx, 32, 42, 16, 4, hair.base);
      px(ctx, 34, 42, 12, 1, hair.hi);
    } else if (!isFemale && facialHair === 'beard') {
      px(ctx, hx + 1, 42, hw - 2, 10, hair.base);
      px(ctx, hx + 4, 50, hw - 8, 4, hair.base);
      px(ctx, hx + 3, 43, hw - 6, 2, hair.hi);
    } else if (!isFemale && facialHair === 'goatee') {
      px(ctx, 34, 42, 12, 10, hair.base);
    } else if (!isFemale && facialHair === 'stubble') {
      ditherRect(ctx, hx + 2, 42, hw - 4, 8, 'rgba(30,28,25,0.28)');
    }

    // --- BOCA EXPRESSIVA (+ SORRISO ANTINATURAL, PRESAS E BOCA AUSENTE) ---
    const lipColor = makeup ? '#a83b42' : skin.lip;
    if (liveAnomaly === 'no_mouth') {
      // Pele lisa onde deveria haver boca, com leve sombra vazia
      px(ctx, 35, 45, 10, 2, skin.shadow);
    } else if (liveAnomaly === 'fangs') {
      // Boca entreaberta com presas afiadas longas saindo dos lábios
      px(ctx, 33, 44, 14, 4, '#240b0b');
      px(ctx, 34, 44, 2, 5, '#f2ede0');
      px(ctx, 44, 44, 2, 5, '#f2ede0');
      px(ctx, 37, 45, 2, 2, '#dfd8c8');
      px(ctx, 41, 45, 2, 2, '#dfd8c8');
      px(ctx, 34, 48, 1, 2, '#f2ede0');
      px(ctx, 45, 48, 1, 2, '#f2ede0');
    } else if (liveAnomaly === 'wide_smile' || expression === 'uncanny') {
      // Sorriso impossivelmente largo com dentes demais
      px(ctx, 28, 43, 24, 5, '#1a0a0a');
      px(ctx, 27, 42, 2, 2, '#1a0a0a');
      px(ctx, 51, 42, 2, 2, '#1a0a0a');
      for (let tx = 29; tx <= 49; tx += 3) {
        px(ctx, tx, 44, 2, 3, '#e8e2d0');
      }
    } else if (expression === 'nervous') {
      px(ctx, 34, 45, 12, 3, '#542723');
      px(ctx, 35, 46, 10, 1, '#ece6d8');
    } else if (expression === 'angry' || expression === 'menacing') {
      px(ctx, 33, 46, 14, 2, '#4a1d19');
      px(ctx, 32, 47, 2, 2, '#4a1d19');
      px(ctx, 46, 47, 2, 2, '#4a1d19');
    } else if (expression === 'smug') {
      px(ctx, 34, 45, 11, 2, lipColor);
      px(ctx, 45, 44, 3, 2, lipColor);
    } else {
      px(ctx, 34, 45, 12, 2, lipColor);
      if (makeup) px(ctx, 36, 44, 8, 1, '#c44b53');
    }

    // --- CIGARRO ACESO COM FUMAÇA (FORA DA FOTO 3x4) ---
    if (cigarette && !isPhoto) {
      px(ctx, 45, 46, 9, 2, '#efeae0');
      px(ctx, 54, 46, 2, 2, '#ff6230');
      px(ctx, 55, 42, 2, 3, 'rgba(220,225,220,0.45)');
      px(ctx, 57, 38, 2, 3, 'rgba(220,225,220,0.3)');
      px(ctx, 56, 34, 2, 3, 'rgba(220,225,220,0.2)');
    }

    // --- GOTAS DE SUOR ---
    if (expression === 'nervous' && !isPhoto) {
      px(ctx, hx + hw - 4, 23, 2, 5, '#8ad4e6');
      px(ctx, hx + hw - 4, 24, 1, 2, '#e3f9ff');
      px(ctx, hx + 2, 26, 2, 4, '#8ad4e6');
    }

    // --- CHAPÉUS COM CONTORNO ---
    if (hat) {
      if (hatStyle === 'fedora') {
        px(ctx, hx - 8, 17, hw + 16, 4, OUTLINE);
        px(ctx, hx - 2, 8, hw + 4, 10, OUTLINE);
        px(ctx, hx - 1, 9, hw + 2, 8, hat.base);
        px(ctx, hx + 3, 6, hw - 6, 4, hat.base);
        px(ctx, hx - 1, 15, hw + 2, 2, hat.band);
      } else if (hatStyle === 'ushanka') {
        px(ctx, hx - 4, 8, hw + 8, 12, OUTLINE);
        px(ctx, hx - 3, 9, hw + 6, 10, hat.base);
        px(ctx, hx - 5, 18, 6, 15, hat.base);
        px(ctx, hx + hw - 1, 18, 6, 15, hat.base);
        px(ctx, 36, 11, 8, 5, '#c99738');
      } else if (hatStyle === 'beret') {
        px(ctx, hx - 4, 11, hw + 8, 7, OUTLINE);
        px(ctx, hx - 3, 12, hw + 6, 5, hat.base);
        px(ctx, hx + 2, 8, hw + 2, 5, hat.base);
        px(ctx, 39, 6, 2, 3, hat.base);
      } else {
        px(ctx, hx - 2, 16, hw + 10, 4, OUTLINE);
        px(ctx, hx - 1, 9, hw + 2, 8, OUTLINE);
        px(ctx, hx, 10, hw, 6, hat.base);
        px(ctx, hx + 2, 14, hw - 4, 2, hat.band);
      }
    }

    if (isPhoto) {
      ctx.fillStyle = 'rgba(128, 126, 102, 0.24)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  // --- SCANNER ANATÔMICO / RAIO-X CORPORAL (64x64 CRT) ---
  function drawXRay(canvas, xrayFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#06140e');
    for (let y = 0; y < 64; y += 2) {
      px(ctx, 0, y, 64, 1, 'rgba(30, 180, 110, 0.08)');
    }

    px(ctx, 21, 8, 22, 20, 'rgba(70, 220, 150, 0.16)');
    px(ctx, 11, 32, 42, 32, 'rgba(70, 220, 150, 0.16)');

    if (xrayFinding && xrayFinding.type === 'no_bones') {
      // ANOMALIA: Ausência total de esqueleto — massa orgânica amorfa pulsante
      px(ctx, 25, 13, 14, 12, '#8c1f1f');
      px(ctx, 28, 16, 8, 6, '#e04242');
      px(ctx, 19, 34, 26, 24, '#6e1919');
      px(ctx, 24, 38, 16, 16, '#b82828');
      px(ctx, 29, 43, 6, 6, '#ff6e54');
      return;
    }

    // Crânio humano padrão
    px(ctx, 24, 10, 16, 14, '#4ee09b');
    px(ctx, 26, 14, 4, 4, '#06140e');
    px(ctx, 34, 14, 4, 4, '#06140e');
    px(ctx, 30, 19, 4, 2, '#06140e');
    px(ctx, 27, 23, 10, 3, '#39ba7d');

    // Coluna e costelas
    px(ctx, 30, 26, 4, 34, '#39ba7d');
    for (let r = 0; r < 5; r++) {
      const ry = 34 + r * 5;
      px(ctx, 19, ry, 26, 2, '#4ee09b');
      px(ctx, 18, ry + 1, 3, 2, '#2d9966');
      px(ctx, 43, ry + 1, 3, 2, '#2d9966');
    }

    if (xrayFinding && xrayFinding.type === 'extra_hearts') {
      // 3 corações batendo em dessincronia
      px(ctx, 24, 38, 5, 5, '#ff3b3b');
      px(ctx, 34, 39, 5, 5, '#ff3b3b');
      px(ctx, 29, 47, 6, 5, '#ff6b4a');
    } else if (xrayFinding && xrayFinding.type === 'parasite') {
      // Parasita serpentino enrolado na coluna
      px(ctx, 22, 33, 6, 4, '#ff4d4d');
      px(ctx, 27, 36, 10, 3, '#ff4d4d');
      px(ctx, 35, 39, 7, 4, '#ff7747');
      px(ctx, 24, 43, 12, 3, '#ff4d4d');
      px(ctx, 22, 46, 5, 6, '#ff7747');
      px(ctx, 27, 51, 11, 3, '#ff3333');
    } else if (xrayFinding && xrayFinding.type === 'weapon') {
      // Garras ósseas retráteis / lâmina sob o casaco
      px(ctx, 16, 40, 14, 3, '#ff5947');
      px(ctx, 16, 44, 12, 3, '#ff5947');
      px(ctx, 16, 48, 10, 3, '#ffb447');
    } else if (xrayFinding && xrayFinding.type === 'explosive') {
      // Saco biológico volátil no tórax
      px(ctx, 35, 39, 13, 14, '#ff3b3b');
      px(ctx, 38, 42, 7, 8, '#ffe066');
    } else if (xrayFinding && xrayFinding.type === 'contraband') {
      // Artefato anômalo pulsante
      px(ctx, 20, 46, 12, 8, '#ff9c47');
      px(ctx, 23, 48, 6, 4, '#ffe066');
    } else if (xrayFinding && xrayFinding.type === 'weird_benign') {
      // Placa cirúrgica antiga (inofensiva)
      px(ctx, 34, 46, 3, 10, '#8ff7c5');
      px(ctx, 33, 44, 5, 3, '#8ff7c5');
    }
  }

  // --- IMPRESSÃO DIGITAL (32x32) ---
  function drawFingerprint(canvas, seed) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 32, 32);

    ctx.fillStyle = '#1f241d';
    const pattern = Math.abs(seed) % 4;
    const cx = 16;
    const cy = 16;

    for (let y = 3; y < 29; y++) {
      for (let x = 5; x < 27; x++) {
        const dx = (x - cx) * 1.15;
        const dy = (y - cy) * 0.85;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 11.5) continue;

        let ridge = false;
        if (pattern === 0) {
          ridge = Math.floor(dist) % 2 === 0;
        } else if (pattern === 1) {
          const angle = Math.atan2(dy, dx);
          ridge = Math.floor(dist + angle * 1.6) % 2 === 0;
        } else if (pattern === 2) {
          ridge = Math.floor(Math.abs(dx) + Math.sin(dy * 0.6) * 2.5) % 2 === 0;
        } else {
          ridge = Math.floor(dist + (dx > 0 ? 1 : 0)) % 2 === 0 && (y % 3 !== 0 || x % 2 === 0);
        }

        if (ridge) ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // --- ASSINATURA CALIGRÁFICA PROCEDURAL (110x24) PARA SEMANA 11+ ---
  function drawSignature(canvas, seed) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const style = Math.abs(seed) % 5;

    ctx.strokeStyle = '#1d2742';
    ctx.lineWidth = 1.6;
    ctx.beginPath();

    if (style === 0) {
      // Traço agudo e inclinado pra direita
      ctx.moveTo(8, 18);
      for (let i = 0; i < 9; i++) {
        ctx.lineTo(14 + i * 9, i % 2 === 0 ? 5 : 18);
      }
      ctx.moveTo(10, 21);
      ctx.lineTo(96, 19);
    } else if (style === 1) {
      // Laços redondos largos
      ctx.moveTo(8, 14);
      for (let i = 0; i < 6; i++) {
        ctx.bezierCurveTo(14 + i * 14, 2, 24 + i * 14, 22, 22 + i * 14, 12);
      }
    } else if (style === 2) {
      // Rabisco baixo e tremido com corte no meio
      ctx.moveTo(6, 15);
      for (let x = 10; x < 98; x += 6) {
        ctx.lineTo(x, 12 + ((x * 7) % 7) - 3);
      }
      ctx.moveTo(20, 6);
      ctx.lineTo(76, 20);
    } else if (style === 3) {
      // Inicial gigante + linha reta
      ctx.moveTo(14, 20);
      ctx.lineTo(22, 4);
      ctx.lineTo(30, 19);
      ctx.moveTo(14, 13);
      ctx.lineTo(98, 12);
    } else {
      // Ondas duplas apertadas
      ctx.moveTo(8, 16);
      for (let i = 0; i < 8; i++) {
        ctx.quadraticCurveTo(13 + i * 11, 3, 18 + i * 11, 17);
      }
    }
    ctx.stroke();
  }

  // --- CAMADA OCULTA DA LANTERNA DE INSPEÇÃO (80x80 PIXEL ART) ---
  // Revelada apenas sob o feixe da lanterna na escotilha!
  function drawFlashlightLayer(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!finding || finding.type === 'clean') return;

    const t = finding.type;

    if (t === 'tentacles') {
      // Tentáculos escuros saindo da gola do casaco e enrolando no pescoço/ombros
      // Tentáculo esquerdo
      px(ctx, 22, 57, 10, 4, '#241129');
      px(ctx, 18, 53, 7, 5, '#3b1942');
      px(ctx, 15, 48, 5, 6, '#3b1942');
      px(ctx, 16, 44, 3, 5, '#57245e');
      // Ventosas pálidas
      px(ctx, 20, 55, 2, 2, '#c988a8');
      px(ctx, 17, 50, 2, 2, '#c988a8');
      px(ctx, 26, 58, 2, 2, '#c988a8');
      // Tentáculo direito
      px(ctx, 48, 56, 11, 4, '#241129');
      px(ctx, 55, 51, 7, 6, '#3b1942');
      px(ctx, 59, 46, 5, 6, '#57245e');
      px(ctx, 61, 42, 3, 5, '#6e2e75');
      px(ctx, 57, 53, 2, 2, '#c988a8');
      px(ctx, 60, 48, 2, 2, '#c988a8');
      // Tentáculo central subindo do colarinho
      px(ctx, 35, 53, 4, 11, '#2d1333');
      px(ctx, 38, 50, 4, 6, '#4d2057');
      px(ctx, 37, 56, 2, 2, '#d496b5');
      px(ctx, 39, 52, 2, 1, '#d496b5');
    } else if (t === 'disease_spores') {
      // Manchas necróticas, pústulas esverdeadas e esporos na bochecha e pescoço
      const spots = [
        [27, 37, 5, 4, '#4c5928'], [28, 38, 3, 2, '#99b83c'],
        [31, 41, 4, 3, '#3b2438'], [32, 42, 2, 1, '#a8c949'],
        [46, 36, 6, 4, '#4c5928'], [48, 37, 2, 2, '#b3d44a'],
        [49, 41, 4, 4, '#3d1c2e'], [50, 42, 2, 2, '#96b33b'],
        [35, 51, 5, 4, '#4c5928'], [37, 52, 2, 2, '#b8d94c'],
        [41, 53, 4, 3, '#3b2438'], [29, 24, 4, 3, '#4c5928'],
        [30, 25, 2, 1, '#a8c949']
      ];
      spots.forEach(([x, y, w, h, c]) => px(ctx, x, y, w, h, c));
    } else if (t === 'neck_gills') {
      // Fendas branquiais sangrentas pulsando nas laterais do pescoço
      for (let i = 0; i < 3; i++) {
        const y = 50 + i * 3;
        px(ctx, 32, y, 5, 2, '#3b080c');
        px(ctx, 33, y, 3, 1, '#a81c28');
        px(ctx, 43, y, 5, 2, '#3b080c');
        px(ctx, 44, y, 3, 1, '#a81c28');
      }
      // Filete de sangue/icor
      px(ctx, 34, 58, 1, 5, '#7a121b');
      px(ctx, 45, 58, 1, 6, '#7a121b');
    } else if (t === 'skin_stitches') {
      // Costuras cirúrgicas grosseiras prendendo uma "pele" ao rosto
      px(ctx, 26, 21, 28, 1, '#4a1212');
      for (let x = 27; x <= 51; x += 4) {
        px(ctx, x, 19, 1, 4, '#111211');
        px(ctx, x + 1, 20, 1, 2, '#292b29');
      }
      // Costura lateral no maxilar
      px(ctx, 26, 42, 1, 8, '#4a1212');
      px(ctx, 53, 42, 1, 8, '#4a1212');
      for (let y = 43; y <= 49; y += 3) {
        px(ctx, 25, y, 3, 1, '#111211');
        px(ctx, 52, y, 3, 1, '#111211');
      }
    } else if (t === 'hidden_eyes') {
      // Olhos extras escondidos na sombra do colarinho e pescoço encarando a luz
      const eyes = [
        [34, 53], [42, 54], [28, 62], [48, 63], [38, 61]
      ];
      eyes.forEach(([ex, ey]) => {
        px(ctx, ex - 1, ey - 1, 6, 4, '#080908');
        px(ctx, ex, ey, 4, 2, '#f0ead8');
        px(ctx, ex + 1, ey, 2, 2, '#991818');
        px(ctx, ex + 2, ey, 1, 1, '#ffffff');
      });
    } else if (t === 'black_veins') {
      // Veias negras pulsantes de icor subindo do pescoço até as bochechas
      px(ctx, 36, 58, 2, 8, '#140c18');
      px(ctx, 34, 52, 2, 7, '#1b0f21');
      px(ctx, 31, 46, 3, 6, '#23122b');
      px(ctx, 29, 39, 2, 7, '#2d1638');
      px(ctx, 33, 42, 2, 5, '#1b0f21');
      px(ctx, 43, 57, 2, 8, '#140c18');
      px(ctx, 45, 50, 2, 8, '#1b0f21');
      px(ctx, 47, 43, 2, 7, '#23122b');
      px(ctx, 49, 37, 2, 6, '#2d1638');
      px(ctx, 44, 45, 3, 2, '#1b0f21');
    } else if (t === 'mouth_tentacles') {
      // Tentáculos finos saindo discretamente dos cantos da boca sob a luz
      px(ctx, 27, 45, 7, 2, '#471a3d');
      px(ctx, 23, 47, 5, 2, '#5e2352');
      px(ctx, 21, 49, 3, 4, '#732b64');
      px(ctx, 46, 45, 7, 2, '#471a3d');
      px(ctx, 52, 47, 5, 2, '#5e2352');
      px(ctx, 56, 49, 3, 4, '#732b64');
      px(ctx, 25, 47, 1, 1, '#e09cc7');
      px(ctx, 54, 47, 1, 1, '#e09cc7');
    } else if (t === 'subdermal_parasite') {
      // Parasita subcutâneo em relevo se contorcendo sob a pele da testa/bochecha
      px(ctx, 29, 23, 8, 2, '#5c1824');
      px(ctx, 36, 24, 7, 2, '#7d2232');
      px(ctx, 42, 22, 6, 2, '#5c1824');
      px(ctx, 30, 23, 4, 1, '#c94f63');
      px(ctx, 44, 38, 6, 2, '#5c1824');
      px(ctx, 47, 40, 4, 4, '#7d2232');
      px(ctx, 46, 44, 3, 3, '#c94f63');
    } else if (t === 'fungal_collar') {
      // Fungos bioluminescentes crescendo no colarinho e atrás das orelhas
      const fungi = [
        [22, 36, 4, 3, '#3b5c42'], [23, 37, 2, 1, '#7cf29c'],
        [54, 35, 4, 3, '#3b5c42'], [55, 36, 2, 1, '#7cf29c'],
        [28, 56, 6, 4, '#2d4a34'], [30, 57, 3, 2, '#6ae68c'],
        [46, 56, 6, 4, '#2d4a34'], [48, 57, 3, 2, '#6ae68c'],
        [37, 59, 6, 3, '#3b5c42'], [39, 60, 2, 1, '#98ffad']
      ];
      fungi.forEach(([x, y, w, h, c]) => px(ctx, x, y, w, h, c));
    } else if (t === 'extra_jaw_fangs') {
      // Segunda mandíbula com presas ocultas na sombra do pescoço
      px(ctx, 32, 52, 16, 6, '#1f080a');
      for (let x = 33; x <= 45; x += 3) {
        px(ctx, x, 52, 2, 3, '#ede6d3');
        px(ctx, x + 1, 56, 2, 2, '#ede6d3');
      }
      px(ctx, 33, 55, 14, 1, '#8c1820');
    } else if (t === 'boto_blowhole') {
      // Respiradouro aquático escondido no topo da cabeça sob a aba do chapéu (Boto-cor-de-rosa!)
      px(ctx, 35, 13, 10, 5, '#d67a99');
      px(ctx, 37, 14, 6, 3, '#3b0e1e');
      px(ctx, 38, 15, 4, 1, '#14040a');
      // Gotículas de água / brilho rosado
      px(ctx, 33, 17, 2, 3, '#7cc9e8');
      px(ctx, 45, 16, 2, 4, '#7cc9e8');
    } else if (t === 'synthetic_eye') {
      // Brilho artificial cibernético na retina sob a lanterna (Sintéticos / Replicantes)
      px(ctx, 31, 32, 3, 4, '#29e3ff');
      px(ctx, 32, 33, 1, 2, '#ffffff');
      px(ctx, 46, 32, 3, 4, '#29e3ff');
      px(ctx, 47, 33, 1, 2, '#ffffff');
      // Micro-circuito na têmpora
      px(ctx, 25, 33, 3, 1, '#29e3ff');
      px(ctx, 52, 33, 3, 1, '#29e3ff');
    } else if (t === 'benign_vitiligo') {
      // Falso positivo humano: manchas suaves de vitiligo + cicatriz curada (inofensivo!)
      px(ctx, 28, 38, 6, 4, 'rgba(245, 236, 224, 0.55)');
      px(ctx, 46, 25, 5, 3, 'rgba(245, 236, 224, 0.5)');
      px(ctx, 35, 52, 5, 3, 'rgba(245, 236, 224, 0.45)');
    } else if (t === 'benign_dust') {
      // Apenas poeira/barro seco da névoa na roupa (inofensivo — humano)
      px(ctx, 20, 66, 4, 2, 'rgba(130, 118, 92, 0.55)');
      px(ctx, 54, 68, 5, 2, 'rgba(130, 118, 92, 0.55)');
      px(ctx, 27, 44, 2, 2, 'rgba(120, 108, 86, 0.45)');
    }
  }

  // --- VISOR DE ESPELHO / SOMBRA NA PAREDE (64x64) ---
  function drawMirror(canvas, mirrorFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    // Fundo de espelho embaçado de metal/vidro
    px(ctx, 0, 0, 64, 64, '#182120');
    px(ctx, 2, 2, 60, 60, '#222e2c');
    for (let y = 4; y < 60; y += 6) {
      px(ctx, 2, y, 60, 1, 'rgba(255,255,255,0.03)');
    }

    const t = mirrorFinding ? mirrorFinding.type : 'normal';

    if (t === 'no_reflection') {
      // VAMPIRO / STRIGOI: espelho completamente vazio (apenas a parede vazia atrás!)
      px(ctx, 10, 12, 44, 40, '#1a2422');
      px(ctx, 18, 28, 28, 2, 'rgba(220, 70, 70, 0.35)');
      return;
    }

    // Silhueta humana base no reflexo
    px(ctx, 22, 12, 20, 20, '#0e1413');
    px(ctx, 12, 34, 40, 28, '#0e1413');

    if (t === 'kitsune_tails') {
      // KITSUNE / KUMIHO: 5 caudas de raposa espectrais atrás da silhueta!
      const tails = [
        [6, 36, 10, 5], [4, 26, 12, 5], [8, 18, 11, 5],
        [48, 36, 10, 5], [48, 26, 12, 5], [45, 18, 11, 5]
      ];
      tails.forEach(([x, y, w, h]) => {
        px(ctx, x, y, w, h, '#c94c2c');
        px(ctx, x + 1, y + 1, w - 2, h - 2, '#f2994a');
      });
      // Orelhas pontudas na sombra
      px(ctx, 21, 5, 5, 8, '#c94c2c');
      px(ctx, 38, 5, 5, 8, '#c94c2c');
      // Olhos dourados brilhando
      px(ctx, 26, 20, 4, 2, '#ffe066');
      px(ctx, 34, 20, 4, 2, '#ffe066');
    } else if (t === 'demon_horns') {
      // RAKSHASA / DEMÔNIO: chifres curvos + olhos rubros na sombra
      px(ctx, 17, 4, 5, 10, '#8f1d1d');
      px(ctx, 14, 2, 4, 6, '#c92e2e');
      px(ctx, 42, 4, 5, 10, '#8f1d1d');
      px(ctx, 46, 2, 4, 6, '#c92e2e');
      px(ctx, 26, 20, 4, 3, '#ff3b3b');
      px(ctx, 34, 20, 4, 3, '#ff3b3b');
      // Garras na sombra
      px(ctx, 6, 44, 6, 2, '#c92e2e');
      px(ctx, 52, 44, 6, 2, '#c92e2e');
    } else if (t === 'they_live_skull') {
      // ELES VIVEM: rosto cadavérico/alienígena exposto no reflexo
      px(ctx, 23, 13, 18, 17, '#c2c8cc');
      px(ctx, 25, 17, 5, 5, '#090a0c');
      px(ctx, 34, 17, 5, 5, '#090a0c');
      px(ctx, 31, 22, 2, 3, '#090a0c');
      px(ctx, 26, 26, 12, 3, '#090a0c');
      for (let tx = 27; tx <= 35; tx += 2) px(ctx, tx, 26, 1, 3, '#e6e8eb');
    } else {
      // Reflexo humano normal
      px(ctx, 24, 14, 16, 16, '#566963');
      px(ctx, 15, 36, 34, 26, '#3b4a45');
      px(ctx, 27, 20, 2, 2, '#141a18');
      px(ctx, 35, 20, 2, 2, '#141a18');
    }
  }

  // --- TESTE DE SANGUE (FIO QUENTE / COR) & FERRO FRIO (64x64) ---
  function drawBloodTest(canvas, bloodFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    // Placa de Petri metálica
    px(ctx, 0, 0, 64, 64, '#141715');
    px(ctx, 8, 8, 48, 48, '#262b28');
    px(ctx, 11, 11, 42, 42, '#cfd6cf');

    const t = bloodFinding ? bloodFinding.type : 'normal';

    if (t === 'synthetic_fluid') {
      // SINTÉTICO / REPLICANTE: fluido leitoso branco-azulado artificial
      px(ctx, 20, 22, 24, 20, '#d8f6ff');
      px(ctx, 24, 18, 16, 28, '#9be8ff');
      px(ctx, 26, 24, 10, 10, '#ffffff');
    } else if (t === 'heat_flee') {
      // A COISA / OBLEX: gota de sangue recuando em pânico com tentáculos do fio quente!
      // Fio quente incandescente no centro
      px(ctx, 30, 12, 4, 22, '#ff6624');
      px(ctx, 31, 12, 2, 22, '#ffe570');
      // Sangue fugindo para as bordas da placa
      px(ctx, 13, 36, 12, 12, '#8f1111');
      px(ctx, 39, 36, 12, 12, '#8f1111');
      px(ctx, 15, 31, 5, 7, '#c71a1a');
      px(ctx, 44, 31, 5, 7, '#c71a1a');
      px(ctx, 20, 44, 24, 5, '#6e0c0c');
    } else if (t === 'cold_iron_burn') {
      // FADA / CHANGELING: marca de queimadura / fumaça roxa ao tocar Ferro Frio!
      px(ctx, 18, 28, 28, 8, '#3d454d'); // barra de ferro frio
      px(ctx, 20, 30, 24, 4, '#6b7885');
      // Fumaça / reação feérica
      px(ctx, 22, 16, 20, 12, '#8f34cc');
      px(ctx, 26, 19, 12, 8, '#d47aff');
      px(ctx, 29, 22, 6, 4, '#ffffff');
    } else {
      // Sangue humano vermelho normal estável
      px(ctx, 22, 22, 20, 20, '#9c1919');
      px(ctx, 25, 19, 14, 26, '#b82121');
      px(ctx, 27, 25, 5, 5, '#e05858');
    }
  }

  // --- MONITOR CARDÍACO / ECG EM PIXEL ART (64x40) ---
  function drawPulseMonitor(canvas, pulseFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fundo de osciloscópio médico
    px(ctx, 0, 0, 64, 40, '#07140d');
    for (let x = 0; x < 64; x += 8) px(ctx, x, 0, 1, 40, 'rgba(60, 200, 120, 0.12)');
    for (let y = 0; y < 40; y += 8) px(ctx, 0, y, 64, 1, 'rgba(60, 200, 120, 0.12)');

    const t = pulseFinding ? pulseFinding.type : 'normal';
    const lineColor = (t === 'zero_bpm' || t === 'dual_beat') ? '#ff4242' : '#4ee09b';

    if (t === 'zero_bpm') {
      // Linha reta fatal (0 BPM — Vampiro / Sintético / Cadáver)
      px(ctx, 2, 20, 60, 2, lineColor);
    } else if (t === 'dual_beat') {
      // Picos duplos caóticos e rápidos (Parasita / 3 corações)
      for (let x = 2; x < 62; x++) {
        let y = 22;
        const m = x % 12;
        if (m === 2) y = 8;
        else if (m === 3) y = 30;
        else if (m === 5) y = 11;
        else if (m === 6) y = 28;
        else if (m === 8) y = 16;
        px(ctx, x, y, 1, 2, lineColor);
      }
    } else {
      // Onda sinusal humana normal
      for (let x = 2; x < 62; x++) {
        let y = 22;
        const m = x % 24;
        if (m === 6) y = 19;
        else if (m === 9) y = 26;
        else if (m === 10) y = 8;
        else if (m === 11) y = 30;
        else if (m === 12) y = 21;
        else if (m === 16 || m === 17) y = 18;
        px(ctx, x, y, 1, 2, lineColor);
      }
    }
  }

  // --- INSPEÇÃO DAS MÃOS NA BANDEJA (64x64 PIXEL ART) ---
  function drawHands(canvas, handsFinding, skinTone) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    // Fundo metálico da bandeja da escotilha
    px(ctx, 0, 0, 64, 64, '#171a18');
    px(ctx, 3, 3, 58, 58, '#232824');

    const skin = skinTone || SKIN_TONES[0];
    const t = handsFinding ? handsFinding.type : 'normal';

    // Pulso e palma da mão
    px(ctx, 18, 36, 28, 25, OUTLINE);
    px(ctx, 20, 38, 24, 23, skin.base);
    px(ctx, 20, 52, 24, 9, skin.shadow);

    const fingerCount = t === 'extra_fingers' ? 6 : 5;
    const startX = t === 'extra_fingers' ? 12 : 16;
    const stepX = t === 'extra_fingers' ? 7 : 7;

    for (let i = 0; i < fingerCount; i++) {
      const fx = startX + i * stepX;
      const fh = (i === 0 || i === fingerCount - 1) ? 16 : 22;
      const fy = 38 - fh;
      px(ctx, fx - 1, fy - 1, 6, fh + 2, OUTLINE);
      px(ctx, fx, fy, 4, fh, skin.base);
      px(ctx, fx + 3, fy, 1, fh, skin.shadow);
      // Unha
      if (t === 'retracted_claws') {
        px(ctx, fx, fy - 5, 4, 6, '#1c1418');
        px(ctx, fx + 1, fy - 7, 2, 3, '#4a1b24');
      } else if (t === 'grave_dirt') {
        px(ctx, fx, fy, 4, 4, '#241a12');
        px(ctx, fx + 1, fy + 1, 2, 2, '#591616');
      } else {
        px(ctx, fx + 1, fy + 1, 2, 3, skin.light);
      }
    }

    if (t === 'loose_skin') {
      // Pele frouxa e costuras cirúrgicas nos pulsos (Ladrão de Pele / Ennard)
      px(ctx, 19, 51, 26, 2, '#541212');
      for (let x = 21; x <= 42; x += 4) {
        px(ctx, x, 49, 1, 6, '#0d0f0d');
      }
      px(ctx, 22, 54, 6, 4, '#8a1e24');
    } else if (t === 'benign_oil') {
      // Manchinha inofensiva de óleo de gerador
      px(ctx, 24, 43, 5, 3, 'rgba(45, 42, 36, 0.5)');
    }
  }

  // --- ESPECTROGRAMA DE VOZ (64x40 PIXEL ART) ---
  function drawVoiceSpectrogram(canvas, voiceFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    px(ctx, 0, 0, 64, 40, '#0a0f12');
    for (let y = 8; y < 40; y += 8) px(ctx, 0, y, 64, 1, 'rgba(90, 180, 210, 0.12)');

    const isBad = Boolean(voiceFinding && voiceFinding.illegal);
    for (let x = 2; x < 62; x += 2) {
      let h;
      if (isBad) {
        // Barras artificiais/cortadas com picos sub-humanos e ecos repetidos
        h = ((x * 7) % 5 === 0) ? 30 : ((x % 6 === 0) ? 2 : 16);
        px(ctx, x, 20 - Math.floor(h / 2), 1, h, h > 22 ? '#ff4747' : '#d98a36');
      } else {
        // Onda vocal humana orgânica e harmônica
        h = Math.max(4, Math.floor(14 + Math.sin(x * 0.25) * 9 + Math.cos(x * 0.11) * 4));
        px(ctx, x, 20 - Math.floor(h / 2), 1, h, '#52d4a8');
      }
    }
  }

  // --- CARTÃO DE RORSCHACH EM PIXEL ART (64x64) ---
  function drawRorschach(canvas, seed = 1) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cartão de papel envelhecido
    px(ctx, 0, 0, 64, 64, '#dfd8c5');
    px(ctx, 31, 4, 1, 56, 'rgba(0,0,0,0.08)'); // dobra central

    const s = Math.abs(seed || 1) % 3;
    const blobs = s === 0
      ? [[26, 16, 6, 12], [20, 22, 8, 14], [14, 26, 7, 9], [24, 34, 7, 12], [18, 42, 6, 8]]
      : (s === 1
        ? [[25, 14, 7, 8], [16, 18, 10, 12], [10, 24, 8, 10], [22, 32, 9, 10], [26, 42, 5, 10]]
        : [[27, 12, 5, 16], [19, 20, 9, 10], [12, 28, 9, 12], [22, 36, 8, 12], [15, 46, 6, 6]]);

    blobs.forEach(([x, y, w, h]) => {
      px(ctx, x, y, w, h, '#171918');
      // Espelha perfeitamente no eixo central X = 32
      px(ctx, 64 - x - w, y, w, h, '#171918');
    });
  }

  // --- CÂMERA TÉRMICA INFRAVERMELHA (64x64 PIXEL ART) ---
  function drawThermalCam(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    // Fundo frio azul-marinho
    px(ctx, 0, 0, 64, 64, '#080e2e');
    const t = finding ? finding.type : 'normal';

    if (t === 'cold_corpse') {
      // Vampiro / Cadáver: silhueta inteira azul-gelo sem calor
      px(ctx, 22, 10, 20, 20, '#132559');
      px(ctx, 12, 32, 40, 30, '#101d47');
      px(ctx, 26, 17, 4, 3, '#22428f');
      px(ctx, 34, 17, 4, 3, '#22428f');
    } else if (t === 'parasite_hotspot') {
      // Corpo frio/morno com parasita branco-incandescente no crânio/tórax!
      px(ctx, 22, 10, 20, 20, '#1f3673');
      px(ctx, 12, 32, 40, 30, '#2a4180');
      px(ctx, 26, 13, 12, 9, '#ff5924');
      px(ctx, 29, 15, 6, 5, '#fff599');
      px(ctx, 28, 38, 10, 14, '#ff3314');
      px(ctx, 30, 41, 6, 8, '#ffffff');
    } else {
      // Humano normal: calor laranja/amarelo no rosto e peito
      px(ctx, 22, 10, 20, 20, '#d9481c');
      px(ctx, 25, 13, 14, 14, '#f59e2d');
      px(ctx, 28, 17, 8, 6, '#ffe666');
      px(ctx, 12, 32, 40, 30, '#8f2247');
      px(ctx, 18, 34, 28, 26, '#d9481c');
      px(ctx, 24, 38, 16, 18, '#f59e2d');
    }
  }

  // --- INSPEÇÃO DENTÁRIA / BUCAL (64x64 PIXEL ART) ---
  function drawDental(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#241416');
    // Lábios abertos
    px(ctx, 6, 12, 52, 40, '#8c3b42');
    px(ctx, 10, 16, 44, 32, '#2b090e');
    const t = finding ? finding.type : 'normal';

    if (t === 'double_teeth') {
      // Fileira dupla de dentes humanos/predadores!
      for (let x = 12; x <= 48; x += 5) {
        px(ctx, x, 16, 4, 7, '#f2eee0');
        px(ctx, x + 1, 24, 3, 5, '#dfd8c5');
        px(ctx, x, 41, 4, 7, '#f2eee0');
        px(ctx, x + 1, 35, 3, 5, '#dfd8c5');
      }
    } else if (t === 'neon_white') {
      // Dentes artificialmente perfeitos e brancos demais (Visitante / Sintético)
      px(ctx, 11, 16, 42, 9, '#ffffff');
      px(ctx, 11, 39, 42, 9, '#ffffff');
      for (let x = 16; x <= 48; x += 5) {
        px(ctx, x, 16, 1, 9, '#c7e8ff');
        px(ctx, x, 39, 1, 9, '#c7e8ff');
      }
    } else if (t === 'forked_tongue') {
      // Língua bifurcada + garganta negra sem úvula
      px(ctx, 12, 16, 40, 6, '#e6dec8');
      px(ctx, 14, 22, 36, 20, '#070405');
      px(ctx, 26, 30, 12, 8, '#a62639');
      px(ctx, 22, 38, 6, 8, '#c9384e');
      px(ctx, 36, 38, 6, 8, '#c9384e');
    } else {
      // Boca humana normal
      for (let x = 13; x <= 47; x += 6) {
        px(ctx, x, 16, 5, 6, '#e8e1cc');
        px(ctx, x, 42, 5, 6, '#e8e1cc');
      }
      px(ctx, 20, 32, 24, 9, '#b04852');
    }
  }

  // --- CONTADOR GEIGER / EMF (64x64 PIXEL ART) ---
  function drawMeter(canvas, isHigh, labelColor = '#4ee09b') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#141715');
    px(ctx, 5, 8, 54, 48, '#232824');
    px(ctx, 9, 12, 46, 32, '#0b120e');

    // Escala de barras
    const bars = isHigh ? 8 : 2;
    for (let i = 0; i < 8; i++) {
      const col = i < bars ? (i >= 5 ? '#ff3b3b' : (i >= 3 ? '#f5b82e' : labelColor)) : '#1c2620';
      px(ctx, 12 + i * 5, 36 - i * 2, 4, 6 + i * 2, col);
    }
    // Luz indicadora
    px(ctx, 27, 47, 10, 5, isHigh ? '#ff3333' : '#2e8f52');
  }

  // --- RASTREAMENTO OCULAR (64x64 PIXEL ART) ---
  function drawEyeTrack(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#111412');
    // Ponto vermelho guia à direita
    px(ctx, 50, 10, 6, 6, '#ff3333');
    px(ctx, 52, 12, 2, 2, '#ffffff');

    // Dois olhos em close
    px(ctx, 8, 26, 20, 12, '#ebe5d8');
    px(ctx, 36, 26, 20, 12, '#ebe5d8');

    const isBad = Boolean(finding && finding.illegal);
    if (isBad) {
      // Olhos em direções opostas / travados na câmera!
      px(ctx, 10, 29, 6, 6, '#0a0b0a');
      px(ctx, 48, 29, 6, 6, '#0a0b0a');
      px(ctx, 12, 31, 2, 2, '#ff4d4d');
      px(ctx, 50, 31, 2, 2, '#ff4d4d');
    } else {
      // Ambos os olhos olhando suavemente para o ponto vermelho à direita
      px(ctx, 20, 29, 6, 6, '#1a201b');
      px(ctx, 48, 29, 6, 6, '#1a201b');
      px(ctx, 22, 30, 2, 2, '#ffffff');
      px(ctx, 50, 30, 2, 2, '#ffffff');
    }
  }

  // --- TESTE DE ÁGUA NA BANDEJA (64x64 PIXEL ART) ---
  function drawWaterTray(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#12212b');
    px(ctx, 6, 12, 52, 42, '#1d455c');
    px(ctx, 10, 16, 44, 34, '#296382');
    const t = finding ? finding.type : 'normal';

    // Dedos mergulhados
    px(ctx, 22, 4, 6, 28, '#d4a886');
    px(ctx, 32, 4, 6, 30, '#d4a886');

    if (t === 'scales') {
      // Escamas iridescentes brilhando sob a água (Profundo / Boto / Selkie)
      px(ctx, 23, 20, 4, 10, '#4ef5b8');
      px(ctx, 33, 22, 4, 10, '#4ef5b8');
      px(ctx, 20, 34, 24, 4, 'rgba(78,245,184,0.45)');
    } else if (t === 'dissolving') {
      // Pele dissolvendo / soltando gosma na água (Oblex / Ladrão de Pele)
      px(ctx, 18, 28, 28, 14, '#5e1a30');
      px(ctx, 22, 32, 20, 12, '#8c2646');
      px(ctx, 26, 40, 12, 8, '#3b0e1d');
    } else {
      // Apenas ondas limpas de água
      px(ctx, 16, 32, 32, 2, '#8cd3f5');
      px(ctx, 20, 38, 24, 2, '#8cd3f5');
    }
  }

  // --- ISQUEIRO / SOMBRA PROJETADA (64x64 PIXEL ART) ---
  function drawLighterShadow(canvas, finding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    // Parede iluminada pela chama quente
    px(ctx, 0, 0, 64, 64, '#473620');
    px(ctx, 6, 6, 52, 52, '#694e2c');

    const isBad = Boolean(finding && finding.illegal);
    if (isBad) {
      // Sombra descolada/atrasada com braços longos erguidos diferente do sujeito!
      px(ctx, 28, 10, 16, 18, '#120e0a');
      px(ctx, 20, 28, 32, 30, '#120e0a');
      px(ctx, 8, 12, 12, 6, '#120e0a'); // braço erguido que o sujeito NÃO levantou!
      px(ctx, 48, 8, 10, 8, '#120e0a');
      px(ctx, 32, 16, 3, 2, '#ff4d4d');
      px(ctx, 38, 16, 3, 2, '#ff4d4d');
    } else {
      // Sombra humana perfeitamente alinhada
      px(ctx, 24, 14, 16, 16, '#1f1810');
      px(ctx, 16, 32, 32, 26, '#1f1810');
    }
    // Chama do isqueiro no canto inferior
    px(ctx, 8, 48, 6, 12, '#8c8f88');
    px(ctx, 9, 40, 4, 8, '#ff8826');
    px(ctx, 10, 42, 2, 4, '#fff299');
  }

  // --- ESPELHO PESSOAL DO OPERADOR (80x80 PIXEL ART QUE MUDA COM DOENÇAS/CONDIÇÕES!) ---
  function drawSelfMirror(canvas, conditions = [], health = 100, sanity = 100) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 80, 80);

    const has = (id) => conditions.includes(id);

    // Moldura e fundo de espelho embaçado do posto
    px(ctx, 0, 0, 80, 80, '#121916');
    px(ctx, 3, 3, 74, 74, '#1b2622');
    for (let y = 6; y < 76; y += 6) px(ctx, 3, y, 74, 1, 'rgba(255,255,255,0.03)');

    // Uniforme oficial do Operador (Posto 04)
    px(ctx, 13, 58, 54, 22, OUTLINE);
    px(ctx, 15, 59, 50, 21, '#2f3d34');
    px(ctx, 31, 59, 18, 21, '#c8c4b4');
    px(ctx, 38, 60, 4, 18, '#6e2323'); // gravata
    px(ctx, 54, 65, 6, 4, '#c99738'); // crachá "04"

    // Pescoço e cabeça do Operador
    const pale = has('spore_infection') || has('void_eyes') || health < 55;
    const skinBase = pale ? '#b8bfa8' : '#d9b293';
    const skinShad = pale ? '#8e997e' : '#b58a69';

    px(ctx, 33, 49, 14, 10, skinShad);
    px(ctx, 25, 19, 30, 30, OUTLINE);
    px(ctx, 26, 20, 28, 28, skinBase);
    px(ctx, 27, 48, 26, 4, skinBase);

    // Quepe / cabelo do operador
    px(ctx, 23, 14, 34, 7, OUTLINE);
    px(ctx, 24, 15, 32, 6, '#232b26');
    px(ctx, 22, 19, 36, 3, '#111513');
    px(ctx, 38, 16, 4, 3, '#c99738');

    // Olheiras se sanidade < 70 ou paranoia
    if (sanity < 70 || has('paranoia')) {
      px(ctx, 29, 36, 7, 2, '#5c4d52');
      px(ctx, 44, 36, 7, 2, '#5c4d52');
    }

    // Olhos do operador (mudam com void_eyes ou paranoia!)
    if (has('void_eyes')) {
      px(ctx, 28, 31, 9, 6, '#070508');
      px(ctx, 43, 31, 9, 6, '#070508');
      px(ctx, 32, 33, 2, 2, '#ff3b3b');
      px(ctx, 47, 33, 2, 2, '#ff3b3b');
      // Filete de icor negro escorrendo do olho
      px(ctx, 31, 37, 2, 7, '#1b0d14');
      px(ctx, 47, 37, 2, 6, '#1b0d14');
    } else if (has('paranoia') || sanity < 40) {
      // Olhos arregalados paranoicos encarando você no espelho
      px(ctx, 29, 30, 7, 6, '#f7f4ec');
      px(ctx, 44, 30, 7, 6, '#f7f4ec');
      px(ctx, 32, 32, 2, 2, '#0a0b0a');
      px(ctx, 47, 32, 2, 2, '#0a0b0a');
    } else {
      px(ctx, 29, 32, 7, 4, '#f2eee4');
      px(ctx, 44, 32, 7, 4, '#f2eee4');
      px(ctx, 31, 32, 3, 4, '#1b201c');
      px(ctx, 46, 32, 3, 4, '#1b201c');
    }

    // Nariz
    px(ctx, 39, 35, 2, 6, skinShad);

    // Boca (se paranoia / corrupção extrema -> reflexo sorri sozinho!)
    if (has('paranoia') && sanity < 45) {
      px(ctx, 31, 44, 18, 4, '#240b0e');
      for (let tx = 32; tx <= 46; tx += 3) px(ctx, tx, 45, 2, 2, '#ede6d3');
    } else {
      px(ctx, 35, 45, 10, 2, '#7d4a44');
    }

    // Manchas de esporos / fungos no rosto
    if (has('spore_infection')) {
      px(ctx, 27, 39, 5, 4, '#4c5928');
      px(ctx, 28, 40, 3, 2, '#a3c944');
      px(ctx, 47, 24, 5, 4, '#4c5928');
      px(ctx, 49, 25, 2, 2, '#b3d94c');
      px(ctx, 35, 51, 5, 3, '#4c5928');
    }

    // Marca de parasita / veias no pescoço
    if (has('parasite_mark')) {
      px(ctx, 34, 50, 2, 9, '#5e1420');
      px(ctx, 36, 53, 8, 2, '#8c1c2c');
      px(ctx, 43, 51, 2, 8, '#5e1420');
    }

    // Laceração / sangue seco / curativo
    if (has('bleeding_fatigue') || health < 60) {
      px(ctx, 44, 37, 8, 3, '#e3dac3');
      px(ctx, 47, 37, 2, 3, '#a82222');
      px(ctx, 29, 25, 2, 5, '#8c1d1d');
    }

    // Rachadura no espelho se houver 3+ condições!
    if (conditions.length >= 3) {
      px(ctx, 56, 8, 2, 14, 'rgba(235,245,240,0.45)');
      px(ctx, 54, 22, 4, 2, 'rgba(235,245,240,0.45)');
      px(ctx, 58, 22, 12, 2, 'rgba(235,245,240,0.45)');
    }
  }

  return {
    generateAppearance,
    generateMismatchedAppearance,
    pickAnomalyType,
    draw,
    drawFlashlightLayer,
    drawMirror,
    drawSelfMirror,
    drawBloodTest,
    drawPulseMonitor,
    drawHands,
    drawVoiceSpectrogram,
    drawRorschach,
    drawThermalCam,
    drawDental,
    drawMeter,
    drawEyeTrack,
    drawWaterTray,
    drawLighterShadow,
    drawXRay,
    drawFingerprint,
    drawSignature
  };
})();
