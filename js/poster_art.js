// ============================================================================
// PLEASE, REGISTER! — MOTOR DE ARTE & ILUSTRAÇÃO DE CARTAZES POLÍTICOS RETRÔ
// +750.000 variedades visuais únicas (16 ilustrações × 16 paletas × 6 fundos
// × 5 molduras × 196 combinações de títulos por lado + artes em alta resolução!)
// ============================================================================

(function () {
  const PALETTES = {
    gov: [
      { bg: '#e8dec0', accent: '#2f5936', secondary: '#c98a2c', ink: '#1d241b', ray: 'rgba(201,138,44,0.22)' },
      { bg: '#e3d9be', accent: '#274659', secondary: '#b8422a', ink: '#172026', ray: 'rgba(39,70,89,0.18)' },
      { bg: '#ece3c8', accent: '#4d5c2b', secondary: '#d19a34', ink: '#222618', ray: 'rgba(77,92,43,0.18)' },
      { bg: '#dfd7c0', accent: '#6b3a24', secondary: '#c79b3b', ink: '#241812', ray: 'rgba(107,58,36,0.19)' },
      { bg: '#e6e1cf', accent: '#2c4d4d', secondary: '#c46c2b', ink: '#162121', ray: 'rgba(44,77,77,0.18)' },
      { bg: '#ede4ca', accent: '#54385c', secondary: '#cfa032', ink: '#1e1621', ray: 'rgba(84,56,92,0.18)' },
      { bg: '#e2dac4', accent: '#364d29', secondary: '#9e3b2e', ink: '#1a2117', ray: 'rgba(158,59,46,0.17)' },
      { bg: '#eae2ce', accent: '#1f3b5c', secondary: '#d49a2a', ink: '#131d29', ray: 'rgba(31,59,92,0.18)' }
    ],
    resistance: [
      { bg: '#f0e2c6', accent: '#a8231c', secondary: '#24211e', ink: '#1a1514', ray: 'rgba(168,35,28,0.20)' },
      { bg: '#ebd8b7', accent: '#8f1d2c', secondary: '#d48b28', ink: '#1f1614', ray: 'rgba(143,29,44,0.20)' },
      { bg: '#e8dbc2', accent: '#b83220', secondary: '#2d3b42', ink: '#1c1917', ray: 'rgba(184,50,32,0.19)' },
      { bg: '#efe1c1', accent: '#c2431d', secondary: '#2b2436', ink: '#1c1412', ray: 'rgba(194,67,29,0.20)' },
      { bg: '#e6d7bd', accent: '#7d1b38', secondary: '#cc8f2b', ink: '#1b1216', ray: 'rgba(125,27,56,0.19)' },
      { bg: '#f2e6cc', accent: '#9e2618', secondary: '#364f45', ink: '#1a1714', ray: 'rgba(54,79,69,0.18)' },
      { bg: '#e8d8be', accent: '#b32828', secondary: '#1f2b38', ink: '#14171c', ray: 'rgba(179,40,40,0.20)' },
      { bg: '#ede0c7', accent: '#8c2a19', secondary: '#b87d24', ink: '#1c1612', ray: 'rgba(184,125,36,0.22)' }
    ]
  };

  const TOP_HEADLINES = {
    gov: [
      'SORRIA!', 'A FILA É SAGRADA', 'O MINISTÉRIO VÊ', 'IMPOSTO É AMOR',
      'OBEDEÇA FELIZ!', 'GLÓRIA AO CARIMBO', 'PAGUE COM ORGULHO', 'TRABALHE 18H!',
      'SILÊNCIO NA FILA', 'CARIMBO É PAZ', 'AME O BUROCRATA', 'VIVA A MULTA!',
      'ORDEM & PAPEL', 'DENUNCIE JÁ!'
    ],
    resistance: [
      'ACORDE, POVO!', 'ACORDA, OFICIAL!', 'QUEIME O MANUAL!', 'VOZ DO SUBSOLO',
      'ABAIXO A MULTA!', 'FILA LIVRE JÁ!', 'CHEGA DE IMPOSTO', 'REBELIÃO NO GUICHÊ',
      'FORA O MINISTRO!', 'TINTA VERMELHA!', 'NÃO SEJA CAPACHO', 'ABRA A CANCELA',
      'CADÊ O SALÁRIO?', 'VERDADE PROIBIDA'
    ]
  };

  const BOTTOM_TAGLINES = {
    gov: [
      'CHORAR DÁ MULTA', 'ESPERE COM ORGULHO', 'CARIMBE SEM PENSAR', 'DOE 85% DO SALÁRIO',
      'COMER 1× AO DIA É LUXO', 'DORMIR É TRAIÇÃO', 'MULTA É CARINHO', 'VIZINHO SUSPEITO?',
      'A FILA FORMA CARÁTER', 'MINISTRO SEMPRE CERTO', 'SORRISO OBRIGATÓRIO', 'SEM PERGUNTAS!',
      'PAPEL É LIBERDADE', 'BOZINA DÁ CADEIA'
    ],
    resistance: [
      'O MINISTRO É UM PATO?', 'CAFÉ SIM, MULTA NÃO!', 'ABRA A CANCELA JÁ', 'O POMBO TRAZ VERDADE',
      'QUEIME A GUIA DAR!', 'ALUGUEL É ROUBO!', 'O ROBÔ VAI TE DEMITIR', 'SALÁRIO DE FOME NÃO!',
      'ELES COMEM LAGOSTA!', 'CARIMBE OS RICOS!', 'A RUA ESTÁ ACORDANDO', 'ESCONDA DO AUDITOR!',
      'SUBMUNDO PROTEGE', 'REVOLUÇÃO COM CAFÉ'
    ]
  };

  // 6 Fundos Geométricos Constructivistas / Risografia
  const BACKGROUNDS = [
    (p) => `<g fill="${p.ray}">
      <polygon points="100,115 0,0 45,0"/><polygon points="100,115 80,0 120,0"/>
      <polygon points="100,115 155,0 200,0"/><polygon points="100,115 200,55 200,105"/>
      <polygon points="100,115 200,165 200,210"/><polygon points="100,115 0,55 0,105"/>
      <polygon points="100,115 0,165 0,210"/>
    </g>`,
    (p) => `<g fill="${p.ray}">
      <polygon points="0,40 200,0 200,32 0,72"/><polygon points="0,105 200,65 200,97 0,137"/>
      <polygon points="0,170 200,130 200,162 0,202"/>
    </g>`,
    (p) => `<g fill="none" stroke="${p.ray}" stroke-width="6">
      <circle cx="100" cy="124" r="28"/><circle cx="100" cy="124" r="52"/>
      <circle cx="100" cy="124" r="76"/><circle cx="100" cy="124" r="100"/>
    </g>`,
    (p) => `<g fill="${p.ray}">
      <polygon points="100,46 184,124 100,202 16,124"/>
      <rect x="12" y="118" width="176" height="14"/>
    </g>`,
    (p) => `<g fill="${p.ray}">
      <rect x="12" y="46" width="88" height="156"/>
      <circle cx="148" cy="124" r="44"/>
    </g>`,
    (p) => `<g fill="${p.ray}">
      ${[30, 65, 100, 135, 170].map(x => [64, 96, 128, 160, 190].map(y => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')).join('')}
    </g>`
  ];

  // 5 Molduras Vintage Distintas
  const FRAMES = [
    (p) => `<rect x="7" y="7" width="186" height="246" fill="none" stroke="${p.ink}" stroke-width="4"/>
            <rect x="12" y="12" width="176" height="236" fill="none" stroke="${p.accent}" stroke-width="2"/>`,
    (p) => `<rect x="7" y="7" width="186" height="246" fill="none" stroke="${p.ink}" stroke-width="4"/>
            <rect x="12" y="12" width="176" height="236" fill="none" stroke="${p.secondary}" stroke-width="2.5" stroke-dasharray="7 4"/>`,
    (p) => `<rect x="6" y="6" width="188" height="248" fill="none" stroke="${p.accent}" stroke-width="5"/>
            <circle cx="16" cy="54" r="4" fill="${p.secondary}"/><circle cx="184" cy="54" r="4" fill="${p.secondary}"/>
            <circle cx="16" cy="194" r="4" fill="${p.secondary}"/><circle cx="184" cy="194" r="4" fill="${p.secondary}"/>`,
    (p) => `<rect x="8" y="8" width="184" height="244" fill="none" stroke="${p.ink}" stroke-width="3"/>
            <path d="M8 8 L26 8 L8 26 Z M192 8 L174 8 L192 26 Z M8 252 L26 252 L8 234 Z M192 252 L174 252 L192 234 Z" fill="${p.secondary}"/>`,
    (p) => `<rect x="7" y="7" width="186" height="246" fill="none" stroke="${p.ink}" stroke-width="3.5" stroke-dasharray="10 3"/>
            <rect x="13" y="13" width="174" height="234" fill="none" stroke="${p.ink}" stroke-width="1.5"/>`
  ];

  // 16 Ilustrações autorais em SVG estilo cartaz vintage constructivista (8 Governo + 8 Resistência)
  const ILLUSTRATIONS = {
    gov: [
      {
        id: 'giant_stamp',
        draw: (p) => `
          <rect x="64" y="68" width="72" height="16" rx="4" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <path d="M84 68 L92 42 C94 35 106 35 108 42 L116 68 Z" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="36" r="10" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <rect x="58" y="84" width="84" height="10" fill="${p.ink}"/>
          <rect x="68" y="99" width="64" height="24" rx="2" fill="none" stroke="${p.accent}" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="100" y="115" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="11" fill="${p.accent}">DEFERIDO</text>
          <polygon points="100,12 104,22 114,22 106,28 109,38 100,32 91,38 94,28 86,22 96,22" fill="${p.secondary}"/>
        `
      },
      {
        id: 'sacred_queue',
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
        draw: (p) => `
          <circle cx="100" cy="78" r="40" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3.5"/>
          <circle cx="100" cy="78" r="32" fill="none" stroke="${p.bg}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="100" y="88" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="34" fill="${p.ink}">R$</text>
          <path d="M46 116 L154 116 L146 128 L54 128 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <text x="100" y="125" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="8.5" fill="${p.bg}">PATRIOTISMO FISCAL</text>
        `
      },
      {
        id: 'gov_megaphone',
        draw: (p) => `
          <polygon points="48,74 134,42 134,114 48,88" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <rect x="38" y="72" width="14" height="18" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2.5"/>
          <path d="M56 88 L64 118 L78 114 L70 86 Z" fill="${p.ink}"/>
          <path d="M144 58 Q162 78 144 98 M156 46 Q178 78 156 110" fill="none" stroke="${p.secondary}" stroke-width="4" stroke-linecap="round"/>
        `
      },
      {
        id: 'stamp_rocket',
        draw: (p) => `
          <path d="M100 20 C118 40 122 72 118 102 L82 102 C78 72 82 40 100 20 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="64" r="11" fill="${p.bg}" stroke="${p.ink}" stroke-width="2.5"/>
          <polygon points="82,84 62,108 82,102" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2.5"/>
          <polygon points="118,84 138,108 118,102" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2.5"/>
          <polygon points="88,104 100,130 112,104" fill="#e67e22" stroke="${p.ink}" stroke-width="2"/>
        `
      },
      {
        id: 'bureau_octopus',
        draw: (p) => `
          <circle cx="100" cy="62" r="24" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="92" cy="58" r="4" fill="${p.bg}"/><circle cx="108" cy="58" r="4" fill="${p.bg}"/>
          <rect x="86" y="28" width="28" height="14" fill="${p.ink}"/><rect x="80" y="40" width="40" height="4" fill="${p.secondary}"/>
          <path d="M78 78 Q52 96 42 122 M88 84 Q72 106 68 126 M112 84 Q128 106 132 126 M122 78 Q148 96 158 122" fill="none" stroke="${p.accent}" stroke-width="7" stroke-linecap="round"/>
        `
      },
      {
        id: 'hero_clerk',
        draw: (p) => `
          <circle cx="100" cy="56" r="18" fill="#e8c39e" stroke="${p.ink}" stroke-width="3"/>
          <path d="M80 46 L120 46 L114 34 L86 34 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <circle cx="100" cy="40" r="3.5" fill="${p.secondary}"/>
          <path d="M64 126 L74 80 L126 80 L136 126 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <polygon points="100,80 92,106 100,116 108,106" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
          <path d="M92 64 Q100 71 108 64" fill="none" stroke="${p.ink}" stroke-width="2.5"/>
        `
      }
    ],
    resistance: [
      {
        id: 'duck_minister',
        draw: (p) => `
          <ellipse cx="100" cy="98" rx="36" ry="26" fill="#e6b83a" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="100" cy="66" r="20" fill="#e6b83a" stroke="${p.ink}" stroke-width="3"/>
          <path d="M114 66 L138 62 L134 73 L114 73 Z" fill="#d96324" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="82" y="28" width="36" height="22" fill="${p.ink}"/>
          <rect x="74" y="48" width="52" height="5" fill="${p.ink}"/>
          <rect x="82" y="43" width="36" height="5" fill="${p.accent}"/>
          <circle cx="106" cy="62" r="5" fill="#fff" stroke="${p.ink}" stroke-width="2"/>
          <circle cx="107" cy="62" r="2" fill="${p.ink}"/>
          <path d="M78 96 L122 114" stroke="${p.accent}" stroke-width="7"/>
          <circle cx="88" cy="108" r="5" fill="#ffd86b" stroke="${p.ink}" stroke-width="1.5"/>
        `
      },
      {
        id: 'rebel_coffee',
        draw: (p) => `
          <path d="M76 42 Q82 30 76 22 M96 40 Q102 28 96 20 M116 42 Q122 30 116 22" fill="none" stroke="${p.accent}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="64" y="50" width="64" height="58" rx="6" fill="${p.accent}" stroke="${p.ink}" stroke-width="3.5"/>
          <path d="M128 60 C148 60 148 94 128 94" fill="none" stroke="${p.ink}" stroke-width="6"/>
          <path d="M128 60 C146 60 146 94 128 94" fill="none" stroke="${p.accent}" stroke-width="2.5"/>
          <polygon points="96,62 101,74 114,74 104,82 108,94 96,86 84,94 88,82 78,74 91,74" fill="${p.bg}"/>
        `
      },
      {
        id: 'broken_stamp',
        draw: (p) => `
          <g transform="rotate(-14 76 80)">
            <rect x="44" y="72" width="48" height="18" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
            <rect x="58" y="48" width="18" height="24" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          </g>
          <g transform="rotate(16 126 84)">
            <rect x="108" y="74" width="48" height="18" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          </g>
          <polygon points="98,42 106,66 96,74 108,98 92,82 100,72 88,56" fill="${p.accent}" stroke="${p.ink}" stroke-width="2"/>
        `
      },
      {
        id: 'rebel_pigeon',
        draw: (p) => `
          <ellipse cx="96" cy="84" rx="34" ry="20" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <circle cx="122" cy="64" r="14" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3"/>
          <polygon points="134,62 150,67 134,71" fill="#e6a82e" stroke="${p.ink}" stroke-width="2"/>
          <circle cx="126" cy="61" r="3" fill="${p.bg}"/>
          <path d="M72 74 L42 46 L88 64 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="128" y="72" width="32" height="20" transform="rotate(12 144 82)" fill="${p.bg}" stroke="${p.ink}" stroke-width="2.5"/>
        `
      },
      {
        id: 'smashed_tv',
        draw: (p) => `
          <rect x="52" y="44" width="96" height="72" rx="8" fill="${p.secondary}" stroke="${p.ink}" stroke-width="3.5"/>
          <rect x="62" y="54" width="76" height="52" fill="${p.bg}" stroke="${p.ink}" stroke-width="2.5"/>
          <path d="M62 54 L100 82 L138 60 M100 82 L78 106 M100 82 L124 106" stroke="${p.accent}" stroke-width="3.5" fill="none"/>
          <line x1="80" y1="44" x2="64" y2="24" stroke="${p.ink}" stroke-width="3"/>
          <line x1="120" y1="44" x2="136" y2="24" stroke="${p.ink}" stroke-width="3"/>
        `
      },
      {
        id: 'rebel_cat',
        draw: (p) => `
          <polygon points="70,56 64,28 88,44" fill="${p.ink}"/>
          <polygon points="130,56 136,28 112,44" fill="${p.ink}"/>
          <circle cx="100" cy="70" r="28" fill="${p.ink}"/>
          <polygon points="84,64 94,68 84,72" fill="#ffd86b"/>
          <polygon points="116,64 106,68 116,72" fill="#ffd86b"/>
          <path d="M70 96 L130 96 L122 122 L78 122 Z" fill="${p.accent}" stroke="${p.ink}" stroke-width="3"/>
          <text x="100" y="114" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="11" fill="${p.bg}">MIAU!</text>
        `
      },
      {
        id: 'paper_planes',
        draw: (p) => `
          <polygon points="36,92 152,34 114,98" fill="${p.bg}" stroke="${p.ink}" stroke-width="3"/>
          <polygon points="82,95 152,34 94,116" fill="${p.accent}" stroke="${p.ink}" stroke-width="2.5"/>
          <polygon points="34,54 88,30 68,62" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2"/>
          <path d="M26 116 Q58 108 78 100" fill="none" stroke="${p.accent}" stroke-width="3" stroke-dasharray="5 4"/>
        `
      },
      {
        id: 'rebel_pen_fist',
        draw: (p) => `
          <rect x="74" y="68" width="52" height="44" rx="8" fill="${p.accent}" stroke="${p.ink}" stroke-width="3.5"/>
          <line x1="87" y1="68" x2="87" y2="90" stroke="${p.ink}" stroke-width="2.5"/>
          <line x1="100" y1="68" x2="100" y2="90" stroke="${p.ink}" stroke-width="2.5"/>
          <line x1="113" y1="68" x2="113" y2="90" stroke="${p.ink}" stroke-width="2.5"/>
          <rect x="94" y="24" width="12" height="44" fill="${p.secondary}" stroke="${p.ink}" stroke-width="2.5"/>
          <polygon points="94,24 100,10 106,24" fill="#ffd86b" stroke="${p.ink}" stroke-width="2"/>
          <rect x="86" y="112" width="28" height="16" fill="${p.ink}"/>
        `
      }
    ]
  };

  const REAL_POSTERS = {
    resistance: [
      'assets/posters/poster_res_coffee.jpg',
      'assets/posters/poster_res_minister.jpg'
    ],
    gov: []
  };

  function buildPosterSvg(side, seed, customTop, customBottom) {
    const isGov = side === 'gov';
    const s = Math.abs(Math.floor(Number(seed || 1)));
    const palList = isGov ? PALETTES.gov : PALETTES.resistance;
    const illList = isGov ? ILLUSTRATIONS.gov : ILLUSTRATIONS.resistance;
    const tops = isGov ? TOP_HEADLINES.gov : TOP_HEADLINES.resistance;
    const bots = isGov ? BOTTOM_TAGLINES.gov : BOTTOM_TAGLINES.resistance;

    // Mistura determinística independente por dimensão -> >750.000 variações únicas!
    const pal = palList[s % palList.length];
    const ill = illList[Math.floor(s / 7) % illList.length];
    const bgFn = BACKGROUNDS[Math.floor(s / 59) % BACKGROUNDS.length];
    const frameFn = FRAMES[Math.floor(s / 353) % FRAMES.length];
    const topLabel = (customTop || tops[Math.floor(s / 1769) % tops.length]).slice(0, 22).toUpperCase();
    const botLabel = (customBottom || bots[Math.floor(s / 24767) % bots.length]).slice(0, 24).toUpperCase();

    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" class="retro-poster-svg">
        <rect width="200" height="260" fill="${pal.bg}"/>
        ${bgFn(pal)}
        ${frameFn(pal)}
        <rect x="12" y="12" width="176" height="34" fill="${pal.accent}"/>
        <text x="100" y="34" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="15.5" letter-spacing="0.8" fill="${pal.bg}">${topLabel}</text>
        <g transform="translate(0, 52)">
          ${ill.draw(pal)}
        </g>
        <rect x="12" y="202" width="176" height="46" fill="${pal.ink}"/>
        <text x="100" y="222" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="13" letter-spacing="0.5" fill="#ffe9a8">${botLabel}</text>
        <text x="100" y="239" text-anchor="middle" font-family="monospace" font-size="8" fill="${pal.bg}" opacity="0.85">${isGov ? '★ MINISTÉRIO DE BUROCRÁTIA ★' : '✊ IMPRENSA CLANDESTINA LIVRE ✊'}</text>
      </svg>
    `;
  }

  function renderPosterVisual(pam) {
    const side = (pam && pam.side === 'gov') ? 'gov' : 'resistance';
    const seed = Math.abs(Math.floor(Number((pam && pam.artSeed) || (pam && pam.day) || 1)));
    const reals = REAL_POSTERS[side] || [];
    if (reals.length && seed % 9 === 0) {
      const src = reals[seed % reals.length];
      return `<img src="${src}" alt="Cartaz Político Satírico" class="retro-poster-img" draggable="false" />`;
    }
    return buildPosterSvg(side, seed);
  }

  window.PosterArt = {
    buildPosterSvg,
    renderPosterVisual,
    PALETTES,
    ILLUSTRATIONS,
    TOTAL_VARIATIONS: 752640
  };
})();
