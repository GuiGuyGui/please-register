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
      ? pick([2, 2, 5, 8, 8, 9, 9, 10])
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
      makeup: isFemale && Math.random() < 0.78,
      earrings: isFemale && Math.random() < 0.76,
      eyeBags: Math.random() < 0.45,
      headWidth: pick([-1, 0, 1]),
      expression: isMobster ? 'menacing' : 'neutral'
    };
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
      gender, skin, hair, hairStyle, coat, outfitStyle, tieColor, scarfColor,
      glassesType, facialHair, hat, hatStyle, noseType, scar, bandage,
      cigarette, eyepatch, makeup, earrings, eyeBags, headWidth, expression
    } = appearance;

    const isFemale = gender === 'F';

    // --- OMBROS, SILHUETA E BUSTO FEMININO vs. OMBROS LARGOS MASCULINOS ---
    if (isFemale) {
      // Silhueta feminina mais delicada (ombros mais estreitos e caimento suave)
      px(ctx, 16, 59, 48, 21, OUTLINE);
      px(ctx, 12, 64, 56, 16, OUTLINE);
      px(ctx, 18, 60, 44, 20, coat.base);
      px(ctx, 14, 65, 52, 15, coat.base);
      px(ctx, 14, 65, 6, 15, coat.dark);
      px(ctx, 60, 65, 6, 15, coat.dark);
      px(ctx, 19, 60, 10, 2, coat.accent);
      px(ctx, 51, 60, 10, 2, coat.accent);

      // Decote / gola feminina variada (V-neck com colar, cachecol ou blusa social)
      if (outfitStyle === 'scarf') {
        px(ctx, 27, 55, 26, 8, OUTLINE);
        px(ctx, 28, 56, 24, 6, scarfColor);
        px(ctx, 30, 58, 20, 2, 'rgba(255,255,255,0.2)');
      } else {
        px(ctx, 31, 58, 18, 6, skin.base);
        px(ctx, 34, 64, 12, 4, skin.base);
        px(ctx, 37, 68, 6, 2, skin.shadow);
        px(ctx, 31, 61, 18, 1, '#e6c25a');
        px(ctx, 39, 62, 2, 2, '#fff0b3');
      }

      // Contorno e sombreamento de busto feminino (claro e elegante em pixel art)
      px(ctx, 21, 67, 15, 9, coat.accent);
      px(ctx, 44, 67, 15, 9, coat.accent);
      px(ctx, 23, 66, 11, 2, 'rgba(255,255,255,0.22)');
      px(ctx, 46, 66, 11, 2, 'rgba(255,255,255,0.22)');
      px(ctx, 21, 75, 15, 2, coat.dark);
      px(ctx, 44, 75, 15, 2, coat.dark);
      px(ctx, 36, 70, 8, 7, coat.dark);
      px(ctx, 20, 77, 40, 3, coat.dark);
    } else {
      // Ombros largos masculinos
      px(ctx, 11, 58, 58, 22, OUTLINE);
      px(ctx, 7, 63, 66, 17, OUTLINE);
      px(ctx, 13, 59, 54, 21, coat.base);
      px(ctx, 9, 64, 62, 16, coat.base);

      px(ctx, 9, 64, 7, 16, coat.dark);
      px(ctx, 64, 64, 7, 16, coat.dark);
      ditherRect(ctx, 16, 64, 4, 16, coat.dark);
      ditherRect(ctx, 60, 64, 4, 16, coat.dark);
      px(ctx, 14, 59, 13, 2, coat.accent);
      px(ctx, 53, 59, 13, 2, coat.accent);

      if (outfitStyle === 'suit') {
        px(ctx, 30, 57, 20, 23, '#e3ddd0');
        px(ctx, 26, 59, 5, 19, coat.dark);
        px(ctx, 49, 59, 5, 19, coat.dark);
        px(ctx, 25, 59, 1, 18, OUTLINE);
        px(ctx, 54, 59, 1, 18, OUTLINE);
        px(ctx, 37, 59, 6, 4, tieColor);
        px(ctx, 38, 63, 4, 17, tieColor);
        px(ctx, 38, 63, 1, 17, 'rgba(255,255,255,0.18)');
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
        px(ctx, 18, 60, 44, 20, '#dbd4be');
        px(ctx, 25, 60, 5, 20, coat.dark);
        px(ctx, 50, 60, 5, 20, coat.dark);
        px(ctx, 26, 68, 3, 2, '#c99738');
        px(ctx, 51, 68, 3, 2, '#c99738');
      }
    }

    // --- PESCOÇO (mais fino em mulheres) ---
    if (isFemale) {
      px(ctx, 34, 49, 12, 11, OUTLINE);
      px(ctx, 35, 49, 10, 10, skin.shadow);
      px(ctx, 36, 49, 8, 8, skin.base);
      px(ctx, 35, 49, 10, 3, skin.deep);
    } else {
      px(ctx, 32, 49, 16, 11, OUTLINE);
      px(ctx, 33, 49, 14, 10, skin.shadow);
      px(ctx, 34, 49, 12, 8, skin.base);
      px(ctx, 33, 49, 14, 3, skin.deep);
    }

    // --- CABELO TRASEIRO (LONGOS & VOLUMOSOS FEMININOS) ---
    if (hairStyle === 2) {
      // Cabelo longo liso abaixo dos ombros
      px(ctx, 17, 20, 46, 47, OUTLINE);
      px(ctx, 18, 21, 44, 45, hair.base);
      px(ctx, 19, 25, 5, 36, hair.hi);
      px(ctx, 56, 25, 4, 36, hair.dark);
    } else if (hairStyle === 5) {
      // Coque alto elegante + mechas laterais longas
      px(ctx, 28, 7, 24, 12, OUTLINE);
      px(ctx, 29, 8, 22, 10, hair.base);
      px(ctx, 33, 9, 12, 3, hair.hi);
      px(ctx, 19, 19, 42, 35, OUTLINE);
      px(ctx, 20, 20, 40, 33, hair.base);
    } else if (hairStyle === 8) {
      // Cabelo longo ondulado caindo sobre o busto/ombros
      px(ctx, 15, 19, 50, 54, OUTLINE);
      px(ctx, 16, 20, 48, 52, hair.base);
      px(ctx, 18, 24, 6, 44, hair.hi);
      px(ctx, 56, 24, 5, 44, hair.dark);
      px(ctx, 14, 44, 6, 24, hair.base);
      px(ctx, 60, 44, 6, 24, hair.base);
    } else if (hairStyle === 9) {
      // Duas tranças / maria-chiquinhas longas
      px(ctx, 18, 20, 44, 32, OUTLINE);
      px(ctx, 19, 21, 42, 30, hair.base);
      px(ctx, 14, 42, 11, 32, OUTLINE);
      px(ctx, 15, 43, 9, 30, hair.base);
      px(ctx, 16, 46, 3, 24, hair.hi);
      px(ctx, 55, 42, 11, 32, OUTLINE);
      px(ctx, 56, 43, 9, 30, hair.base);
      px(ctx, 57, 46, 3, 24, hair.hi);
    } else if (hairStyle === 10) {
      // Chanel/Bob feminino com volume nos ombros
      px(ctx, 17, 19, 46, 36, OUTLINE);
      px(ctx, 18, 20, 44, 34, hair.base);
      px(ctx, 19, 24, 5, 26, hair.hi);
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
    } else if (hairStyle === 8 || hairStyle === 9 || hairStyle === 10) {
      // Franja lateral / franja cheia feminina com brilho
      px(ctx, hx - 3, 13, hw + 6, 9, OUTLINE);
      px(ctx, hx - 2, 14, hw + 4, 8, hair.base);
      px(ctx, hx - 2, 21, 5, 28, hair.base);
      px(ctx, hx + hw - 3, 21, 5, 28, hair.base);
      px(ctx, hx + 2, 21, 14, 4, hair.base);
      if (hairStyle === 10) px(ctx, hx + 14, 21, hw - 16, 4, hair.base);
      px(ctx, hx + 5, 15, hw - 10, 2, hair.hi);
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

    // --- OLHOS COM PÁLPEBRAS E CÍLIOS ---
    px(ctx, 29, 32, 7, 4, '#f2eee4');
    px(ctx, 44, 32, 7, 4, '#f2eee4');
    px(ctx, 29, 31, 7, 1, OUTLINE);
    px(ctx, 44, 31, 7, 1, OUTLINE);
    if (isFemale) {
      px(ctx, 27, 30, 2, 2, OUTLINE);
      px(ctx, 28, 31, 1, 2, OUTLINE);
      px(ctx, 51, 30, 2, 2, OUTLINE);
      px(ctx, 51, 31, 1, 2, OUTLINE);
    }

    const pupilShift = expression === 'nervous' ? 1 : 0;
    px(ctx, 31 + pupilShift, 32, 3, 4, '#181b16');
    px(ctx, 46 + pupilShift, 32, 3, 4, '#181b16');
    px(ctx, 31 + pupilShift, 32, 1, 1, '#ffffff');
    px(ctx, 46 + pupilShift, 32, 1, 1, '#ffffff');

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

    // --- BOCA EXPRESSIVA ---
    const lipColor = makeup ? '#a83b42' : skin.lip;
    if (expression === 'nervous') {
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

  // --- RAIO-X CORPORAL (64x64 CRT VERDE) ---
  function drawXRay(canvas, xrayFinding) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 64, 64);

    px(ctx, 0, 0, 64, 64, '#071a12');
    for (let y = 0; y < 64; y += 2) {
      px(ctx, 0, y, 64, 1, 'rgba(30, 180, 110, 0.08)');
    }

    px(ctx, 21, 8, 22, 20, 'rgba(70, 220, 150, 0.18)');
    px(ctx, 11, 32, 42, 32, 'rgba(70, 220, 150, 0.18)');

    // Crânio
    px(ctx, 24, 10, 16, 14, '#4ee09b');
    px(ctx, 26, 14, 4, 4, '#071a12');
    px(ctx, 34, 14, 4, 4, '#071a12');
    px(ctx, 30, 19, 4, 2, '#071a12');
    px(ctx, 27, 23, 10, 3, '#39ba7d');

    // Coluna e costelas
    px(ctx, 30, 26, 4, 34, '#39ba7d');
    for (let r = 0; r < 5; r++) {
      const ry = 34 + r * 5;
      px(ctx, 19, ry, 26, 2, '#4ee09b');
      px(ctx, 18, ry + 1, 3, 2, '#2d9966');
      px(ctx, 43, ry + 1, 3, 2, '#2d9966');
    }

    if (xrayFinding && xrayFinding.type === 'weapon') {
      px(ctx, 17, 42, 13, 4, '#ff5947');
      px(ctx, 17, 46, 4, 7, '#ff5947');
      px(ctx, 21, 46, 3, 2, '#ffb447');
    } else if (xrayFinding && xrayFinding.type === 'explosive') {
      px(ctx, 36, 40, 3, 14, '#ff4d4d');
      px(ctx, 40, 40, 3, 14, '#ff4d4d');
      px(ctx, 44, 40, 3, 14, '#ff4d4d');
      px(ctx, 35, 45, 13, 2, '#ffe066');
      px(ctx, 41, 37, 2, 3, '#ffe066');
    } else if (xrayFinding && xrayFinding.type === 'contraband') {
      px(ctx, 20, 46, 12, 8, '#ff9c47');
      px(ctx, 23, 48, 6, 4, '#ffe066');
    } else if (xrayFinding && xrayFinding.type === 'weird_benign') {
      px(ctx, 34, 46, 2, 10, '#8ff7c5');
      px(ctx, 33, 43, 4, 4, '#8ff7c5');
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

  return {
    generateAppearance,
    generateMismatchedAppearance,
    draw,
    drawXRay,
    drawFingerprint,
    drawSignature
  };
})();
