// ============================================================================
// PLEASE, REGISTER! — MOTOR DE ARTE & ILUSTRAÇÃO DE CARTAZES POLÍTICOS RETRÔ
// Ilustrações vetoriais estilo Constructivista / Risografia (Governo & Resistência)
// ============================================================================

(function () {
  const PALETTES = {
    gov: [
      { bg: '#e8dec0', accent: '#2f5936', secondary: '#c98a2c', ink: '#1d241b', ray: 'rgba(201,138,44,0.22)' },
      { bg: '#e3d9be', accent: '#274659', secondary: '#b8422a', ink: '#172026', ray: 'rgba(39,70,89,0.18)' },
      { bg: '#ece3c8', accent: '#4d5c2b', secondary: '#d19a34', ink: '#222618', ray: 'rgba(77,92,43,0.18)' }
    ],
    resistance: [
      { bg: '#f0e2c6', accent: '#a8231c', secondary: '#24211e', ink: '#1a1514', ray: 'rgba(168,35,28,0.20)' },
      { bg: '#ebd8b7', accent: '#8f1d2c', secondary: '#d48b28', ink: '#1f1614', ray: 'rgba(143,29,44,0.20)' },
      { bg: '#e8dbc2', accent: '#b83220', secondary: '#2d3b42', ink: '#1c1917', ray: 'rgba(184,50,32,0.19)' }
    ]
  };

  // 8 Ilustrações autorais em SVG estilo cartaz vintage constructivista
  const ILLUSTRATIONS = {
    gov: [
      {
        id: 'giant_stamp',
        topText: 'SORRIA!',
        bottomText: 'CHORAR DÁ MULTA',
        draw: (p) => `
          <rect x="64" y="68" width="72" height="16" rx="4" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <path d="M84 68 L92 42 C94 35 106 35 108 42 L116 68 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="36" r="10" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <rect x="58" y="84" width="84" height="10" fill="${p.ink}"/>
          <rect x="68" y="99" width="64" height="24" rx="2" fill="none" stroke="${p.accent}" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="100" y="115" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="11" fill="${p.accent}">DEFERIDO</text>
          <polygon points="100,12 104,22 114,22 106,28 109,38 100,32 91,38 94,28 86,22 96,22" fill="${p.secondary}" opacity="0.9"/>
        `
      },
      {
        id: 'sacred_queue',
        topText: 'A FILA É SAGRADA',
        bottomText: 'ESPERE COM ORGULHO',
        draw: (p) => `
          <path d="M22 126 Q70 96 104 102 T178 68" fill="none" stroke="${p.secondary}" stroke-width="10" stroke-linecap="round"/>
          <rect x="148" y="34" width="32" height="36" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="155" y="42" width="18" height="14" fill="${p.bg}" stroke="${p.ink}" stroke-width="2"/>
          ${[34, 56, 78, 100, 122].map((x, i) => `
            <circle cx="${x}" cy="${98 - i * 6}" r="7" fill="${p.ink}"/>
            <path d="M${x - 8} ${124 - i * 6} L${x - 5} ${105 - i * 6} L${x + 5} ${105 - i * 6} L${x + 8} ${124 - i * 6} Z" fill="${i % 2 === 0 ? p.accent : p.secondary}" stroke="${p.ink}" stroke-width="2"/>
          `).join('')}
        `
      },
      {
        id: 'all_seeing_eye',
        topText: 'O MINISTÉRIO VÊ',
        bottomText: 'CARIMBE SEM PENSAR',
        draw: (p) => `
          <polygon points="100,26 160,122 40,122" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <ellipse cx="100" cy="84" rx="34" ry="18" fill="${p.bg}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="84" r="11" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <circle cx="100" cy="84" r="4.5" fill="${p.ink}"/>
          <circle cx="104" cy="80" r="2.2" fill="#fff"/>
        `
      },
      {
        id: 'happy_tax',
        topText: 'IMPOSTO É AMOR',
        bottomText: 'DOE 85% DO SALÁRIO',
        draw: (p) => `
          <circle cx="100" cy="78" r="40" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3.5"/>
          <circle cx="100" cy="78" r="32" fill="none" stroke="${p.bg}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="100" y="88" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="34" fill="${p.ink}">R$</text>
          <path d="M46 116 L154 116 L146 128 L54 128 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <text x="100" y="125" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="8.5" fill="${p.bg}">PATRIOTISMO FISCAL</text>
        `
      }
    ],
    resistance: [
      {
        id: 'duck_minister',
        topText: 'ACORDE, POVO!',
        bottomText: 'O MINISTRO É UM PATO?',
        draw: (p) => `
          <ellipse cx="100" cy="98" rx="36" ry="26" fill="#e6b83a" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="66" r="20" fill="#e6b83a" stroke="${p.ink}" stroke-width="3"/>
          <path d="M114 66 L138 62 L134 73 L114 73 Z" fill="#d96324" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="82" y="28" width="36" height="22" fill="${p.ink}"/>
          <rect x="74" y="48" width="52" height="5" fill="${p.ink}"/>
          <rect x="82" y="43" width="36" height="5" fill="${p.accent}"/>
          <circle cx="106" cy="62" r="5" fill="#fff" stroke="${p.ink}" stroke-width="2"/>
          <circle cx="107" cy="62" r="2" fill="${p.ink}"/>
          <line x1="109" y1="67" x2="112" y2="86" stroke="${p.secondary}" stroke-width="1.5"/>
          <path d="M78 96 L122 114" stroke="${p.accent}" stroke-width="7"/>
          <circle cx="88" cy="108" r="5" fill="#ffd86b" stroke="${p.ink}" stroke-width="1.5"/>
          <circle cx="100" cy="112" r="5" fill="#ffd86b" stroke="${p.ink}" stroke-width="1.5"/>
        `
      },
      {
        id: 'rebel_coffee',
        topText: 'ACORDA, OFICIAL!',
        bottomText: 'CAFÉ SIM, MULTA NÃO!',
        draw: (p) => `
          <path d="M76 42 Q82 30 76 22 M96 40 Q102 28 96 20 M116 42 Q122 30 116 22" fill="none" stroke="${p.accent}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="64" y="50" width="64" height="58" rx="6" fill="${p.accent}" stroke="${p.ink}" stroke-width="3.5"/>
          <path d="M128 60 C148 60 148 94 128 94" fill="none" stroke="${p.ink}" stroke-width="6"/>
          <path d="M128 60 C146 60 146 94 128 94" fill="none" stroke="${p.accent}" stroke-width="2.5"/>
          <polygon points="96,62 101,74 114,74 104,82 108,94 96,86 84,94 88,82 78,74 91,74" fill="${p.bg}"/>
          <path d="M44 118 L92 112 L98 124 L48 128 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
          <path d="M106 114 L154 120 L148 130 L102 124 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
        `
      },
      {
        id: 'broken_stamp',
        topText: 'QUEIME O MANUAL!',
        bottomText: 'ABRA A CANCELA JÁ',
        draw: (p) => `
          <g transform="rotate(-14 76 80)">
            <rect x="44" y="72" width="48" height="18" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
            <rect x="58" y="48" width="18" height="24" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          </g>
          <g transform="rotate(16 126 84)">
            <rect x="108" y="74" width="48" height="18" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          </g>
          <polygon points="98,42 106,66 96,74 108,98 92,82 100,72 88,56" fill="${p.accent}" stroke="${p.ink}" stroke-width="2"/>
          <path d="M48 118 L152 118" stroke="${p.accent}" stroke-width="4" stroke-dasharray="8 4"/>
        `
      },
      {
        id: 'rebel_pigeon',
        topText: 'VOZ DO SUBSOLO',
        bottomText: 'O POMBO TRAZ VERDADE',
        draw: (p) => `
          <ellipse cx="96" cy="84" rx="34" ry="20" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="122" cy="64" r="14" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <polygon points="134,62 150,67 134,71" fill="#e6a82e" stroke="${p.ink}" stroke-width="2"/>
          <circle cx="126" cy="61" r="3" fill="${p.bg}"/>
          <path d="M72 74 L42 46 L88 64 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="128" y="72" width="32" height="20" transform="rotate(12 144 82)" fill="${p.bg}" stroke="${p.ink}" stroke-width="2.5"/>
          <line x1="133" y1="78" x2="155" y2="82" stroke="${p.accent}" stroke-width="2"/>
          <line x1="132" y1="84" x2="153" y2="88" stroke="${p.ink}" stroke-width="1.5"/>
        `
      }
    ]
  };

  function buildPosterSvg(side, seed, customTop, customBottom) {
    const isGov = side === 'gov';
    const palList = isGov ? PALETTES.gov : PALETTES.resistance;
    const illList = isGov ? ILLUSTRATIONS.gov : ILLUSTRATIONS.resistance;
    const idx = Math.abs(Number(seed || 0)) % illList.length;
    const pal = palList[Math.abs(Number(seed || 0)) % palList.length];
    const ill = illList[idx];
    const topLabel = (customTop || ill.topText).slice(0, 22).toUpperCase();
    const botLabel = (customBottom || ill.bottomText).slice(0, 24).toUpperCase();

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" class="retro-poster-svg">
        <rect width="200" height="260" fill="${pal.bg}"/>
        <!-- Raios construtivistas -->
        <g fill="${pal.ray}">
          <polygon points="100,115 0,0 45,0"/>
          <polygon points="100,115 80,0 120,0"/>
          <polygon points="100,115 155,0 200,0"/>
          <polygon points="100,115 200,55 200,105"/>
          <polygon points="100,115 200,165 200,210"/>
          <polygon points="100,115 0,55 0,105"/>
          <polygon points="100,115 0,165 0,210"/>
        </g>
        <!-- Moldura vintage -->
        <rect x="7" y="7" width="186" height="246" fill="none" stroke="${pal.ink}" stroke-width="4"/>
        <rect x="12" y="12" width="176" height="236" fill="none" stroke="${pal.accent}" stroke-width="2"/>
        <!-- Faixa superior -->
        <rect x="12" y="12" width="176" height="34" fill="${pal.accent}"/>
        <text x="100" y="34" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="16" letter-spacing="1" fill="${pal.bg}">${topLabel}</text>
        <!-- Ilustração central -->
        <g transform="translate(0, 52)">
          ${ill.draw(pal)}
        </g>
        <!-- Faixa inferior -->
        <rect x="12" y="202" width="176" height="46" fill="${pal.ink}"/>
        <text x="100" y="222" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="13.5" letter-spacing="0.6" fill="#ffe9a8">${botLabel}</text>
        <text x="100" y="239" text-anchor="middle" font-family="monospace" font-size="8" fill="${pal.bg}" opacity="0.85">${isGov ? '★ MINISTÉRIO DE BUROCRÁTIA ★' : '✊ IMPRENSA CLANDESTINA LIVRE ✊'}</text>
      </svg>
    `;
  }

  const REAL_POSTERS = {
    resistance: [
      'assets/posters/poster_res_coffee.jpg',
      'assets/posters/poster_res_minister.jpg'
    ],
    gov: []
  };

  function renderPosterVisual(pam) {
    const side = (pam && pam.side === 'gov') ? 'gov' : 'resistance';
    const seed = Math.abs(Number((pam && pam.artSeed) || (pam && pam.day) || 1));
    const reals = REAL_POSTERS[side] || [];
    // Na Resistência, 40% das vezes usa as ilustrações pintadas em alta resolução e 60% os cartazes vetoriais retrô
    if (reals.length && seed % 5 < 2) {
      const src = reals[seed % reals.length];
      return `<img src="${src}" alt="Cartaz Político Satírico" class="retro-poster-img" draggable="false" />`;
    }
    return buildPosterSvg(side, seed);
  }

  window.PosterArt = {
    buildPosterSvg,
    renderPosterVisual,
    PALETTES,
    ILLUSTRATIONS
  };
})();
