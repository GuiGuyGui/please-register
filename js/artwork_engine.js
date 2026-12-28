// ============================================================================
// PLEASE, REGISTER! — MOTOR DE OBRAS DE ARTE (ARQUIVO DE OBRAS PROIBIDAS)
// +400.000 obras estranhas, engraçadas e únicas em SVG (Surrealismo, Cubismo,
// Dadaísmo Burocrático, Barroco da Batata, Renascimento do Pombo, etc.)
// ============================================================================

(function () {
  const ART_PALETTES = [
    { bg: '#201e2b', c1: '#e6b84c', c2: '#d94e41', c3: '#6ab0a3', ink: '#121017', frame: '#8a6829' },
    { bg: '#efe4c8', c1: '#2e5945', c2: '#c94c38', c3: '#d99f32', ink: '#1a1814', frame: '#4d351e' },
    { bg: '#1c2b2d', c1: '#f0c96e', c2: '#c95f73', c3: '#7ec4cf', ink: '#0f1718', frame: '#9c7834' },
    { bg: '#e8d6c3', c1: '#3b3c6e', c2: '#c73e2c', c3: '#e09b38', ink: '#1c1816', frame: '#5c2c24' },
    { bg: '#291c1e', c1: '#f2d399', c2: '#7a9e65', c3: '#d96b43', ink: '#140e10', frame: '#b0863a' },
    { bg: '#d9e3d5', c1: '#2b3d59', c2: '#b83932', c3: '#d49a2a', ink: '#161b1c', frame: '#3d3328' },
    { bg: '#2b2436', c1: '#f5b864', c2: '#5cb89b', c3: '#e06377', ink: '#15111c', frame: '#9e7a3c' },
    { bg: '#f2e8d5', c1: '#6e2c3b', c2: '#2c5c66', c3: '#c98e2c', ink: '#1f1916', frame: '#3b2e22' },
    { bg: '#1e261f', c1: '#e8c45f', c2: '#bf4337', c3: '#8eb897', ink: '#0e140f', frame: '#7d6229' },
    { bg: '#e6dec8', c1: '#4d2b4f', c2: '#c4512b', c3: '#36695e', ink: '#1a151c', frame: '#634824' }
  ];

  const ART_MOTIFS = [
    {
      id: 'melting_stamp', movement: 'Surrealismo Burocrático', bannedTag: 'Carimbo Derretido',
      draw: (p) => `
        <path d="M40 120 Q100 105 160 125 L160 170 L40 170 Z" fill="${p.c3}" opacity="0.5"/>
        <path d="M55 86 Q100 72 145 90 Q152 128 130 142 Q122 118 110 148 Q98 116 84 146 Q68 122 55 86 Z" fill="${p.c2}" stroke="${p.ink}" stroke-width="3"/>
        <path d="M84 82 Q92 42 108 42 Q118 42 114 82 Z" fill="${p.c1}" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="102" cy="38" r="11" fill="${p.c1}" stroke="${p.ink}" stroke-width="3"/>
      `
    },
    {
      id: 'baroque_potato', movement: 'Barroco da Fartura', bannedTag: 'Batata Dourada',
      draw: (p) => `
        <ellipse cx="100" cy="108" rx="48" ry="34" transform="rotate(-12 100 108)" fill="${p.c1}" stroke="${p.ink}" stroke-width="3.5"/>
        <circle cx="82" cy="98" r="4" fill="${p.ink}"/><circle cx="116" cy="112" r="3.5" fill="${p.ink}"/><circle cx="98" cy="122" r="3" fill="${p.ink}"/>
        <polygon points="74,66 84,48 96,62 108,46 120,66" fill="#ffd86b" stroke="${p.ink}" stroke-width="2.5"/>
        <ellipse cx="100" cy="150" rx="52" ry="9" fill="${p.ink}" opacity="0.25"/>
      `
    },
    {
      id: 'cubist_duck', movement: 'Cubismo Subversivo', bannedTag: 'Pato Cubista',
      draw: (p) => `
        <polygon points="56,144 96,86 144,144" fill="${p.c1}" stroke="${p.ink}" stroke-width="3"/>
        <polygon points="72,94 102,48 128,94" fill="${p.c3}" stroke="${p.ink}" stroke-width="3"/>
        <polygon points="124,68 164,62 152,82 124,80" fill="${p.c2}" stroke="${p.ink}" stroke-width="2.5"/>
        <rect x="82" y="30" width="36" height="20" fill="${p.ink}"/>
        <circle cx="96" cy="68" r="7" fill="#fff" stroke="${p.ink}" stroke-width="2.5"/><circle cx="97" cy="68" r="3" fill="${p.ink}"/>
        <circle cx="114" cy="74" r="5" fill="#fff" stroke="${p.ink}" stroke-width="2"/>
      `
    },
    {
      id: 'banana_form', movement: 'Arte Conceitual de Guichê', bannedTag: 'Banana Colada',
      draw: (p) => `
        <rect x="46" y="34" width="108" height="136" fill="#f2ead3" stroke="${p.ink}" stroke-width="2.5"/>
        <line x1="58" y1="54" x2="142" y2="54" stroke="#999" stroke-width="2"/>
        <line x1="58" y1="68" x2="128" y2="68" stroke="#999" stroke-width="2"/>
        <path d="M72 132 Q105 144 134 94 Q118 118 72 120 Z" fill="#f0c835" stroke="${p.ink}" stroke-width="3"/>
        <rect x="86" y="96" width="34" height="18" transform="rotate(-35 103 105)" fill="#b8c0c4" stroke="${p.ink}" stroke-width="2" opacity="0.9"/>
      `
    },
    {
      id: 'renaissance_pigeon', movement: 'Renascimento Urbano', bannedTag: 'Pombo Aristocrata',
      draw: (p) => `
        <ellipse cx="96" cy="116" rx="38" ry="28" fill="${p.c3}" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="112" cy="74" r="22" fill="${p.c3}" stroke="${p.ink}" stroke-width="3"/>
        <path d="M132 72 L154 78 L132 84 Z" fill="${p.c1}" stroke="${p.ink}" stroke-width="2.5"/>
        <circle cx="118" cy="70" r="6" fill="#fff" stroke="${p.c1}" stroke-width="2.5"/><circle cx="119" cy="70" r="2.5" fill="${p.ink}"/>
        <path d="M72 104 Q100 92 128 104 L124 114 Q100 104 76 114 Z" fill="${p.c2}" stroke="${p.ink}" stroke-width="2"/>
      `
    },
    {
      id: 'dada_queue', movement: 'Dadaísmo da Fila', bannedTag: 'Espiral da Fila',
      draw: (p) => `
        <path d="M100 104 m-56 0 a56 56 0 1 0 112 0 a44 44 0 1 0 -88 0 a30 30 0 1 0 60 0 a16 16 0 1 0 -32 0" fill="none" stroke="${p.c2}" stroke-width="6"/>
        <circle cx="100" cy="104" r="8" fill="${p.c1}" stroke="${p.ink}" stroke-width="2.5"/>
        <rect x="44" y="38" width="24" height="18" fill="${p.c3}" stroke="${p.ink}" stroke-width="2"/>
        <rect x="136" y="148" width="26" height="18" fill="${p.c1}" stroke="${p.ink}" stroke-width="2"/>
      `
    },
    {
      id: 'screaming_taxpayer', movement: 'Expressionismo Fiscal', bannedTag: 'Grito do Imposto',
      draw: (p) => `
        <path d="M24 62 Q100 30 176 62 M24 88 Q100 56 176 88" fill="none" stroke="${p.c2}" stroke-width="6"/>
        <ellipse cx="100" cy="106" rx="26" ry="36" fill="${p.c1}" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="90" cy="96" r="5" fill="${p.ink}"/><circle cx="110" cy="96" r="5" fill="${p.ink}"/>
        <ellipse cx="100" cy="122" rx="9" ry="13" fill="${p.ink}"/>
        <path d="M64 148 Q74 116 80 118 M136 148 Q126 116 120 118" fill="none" stroke="${p.ink}" stroke-width="5" stroke-linecap="round"/>
      `
    },
    {
      id: 'flying_eye', movement: 'Surrealismo Vigilante', bannedTag: 'Olho Alado',
      draw: (p) => `
        <path d="M62 100 L22 72 L36 106 L24 128 L66 114 Z" fill="${p.c1}" stroke="${p.ink}" stroke-width="2.5"/>
        <path d="M138 100 L178 72 L164 106 L176 128 L134 114 Z" fill="${p.c1}" stroke="${p.ink}" stroke-width="2.5"/>
        <ellipse cx="100" cy="104" rx="40" ry="24" fill="#fff" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="100" cy="104" r="14" fill="${p.c2}" stroke="${p.ink}" stroke-width="2.5"/>
        <circle cx="100" cy="104" r="6" fill="${p.ink}"/>
      `
    },
    {
      id: 'minimal_red_dot', movement: 'Minimalismo Caro Demais', bannedTag: 'Ponto Vermelho',
      draw: (p) => `
        <rect x="34" y="34" width="132" height="132" fill="#f5efe0" stroke="${p.ink}" stroke-width="2"/>
        <circle cx="100" cy="100" r="34" fill="${p.c2}"/>
        <rect x="128" y="138" width="28" height="16" fill="${p.c1}" stroke="${p.ink}" stroke-width="1.5"/>
      `
    },
    {
      id: 'cubist_coffee', movement: 'Cubismo Cafeinado', bannedTag: 'Caneca Cubista',
      draw: (p) => `
        <polygon points="56,74 134,66 126,144 64,148" fill="${p.c2}" stroke="${p.ink}" stroke-width="3"/>
        <polygon points="130,84 156,88 152,126 126,124" fill="none" stroke="${p.c1}" stroke-width="6"/>
        <polygon points="74,40 88,58 76,62" fill="${p.c3}"/>
        <polygon points="104,34 118,54 102,58" fill="${p.c1}"/>
      `
    },
    {
      id: 'haunted_typewriter', movement: 'Futurismo de Cartório', bannedTag: 'Máquina Rebelde',
      draw: (p) => `
        <rect x="64" y="34" width="72" height="52" fill="#f2ead3" stroke="${p.ink}" stroke-width="2.5"/>
        <line x1="74" y1="48" x2="126" y2="48" stroke="${p.c2}" stroke-width="3"/>
        <line x1="74" y1="62" x2="116" y2="62" stroke="${p.ink}" stroke-width="2.5"/>
        <path d="M40 94 L160 94 L170 150 L30 150 Z" fill="${p.c3}" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="66" cy="122" r="6" fill="${p.c1}"/><circle cx="88" cy="122" r="6" fill="${p.c1}"/><circle cx="110" cy="122" r="6" fill="${p.c1}"/><circle cx="132" cy="122" r="6" fill="${p.c1}"/>
      `
    },
    {
      id: 'tax_octopus_art', movement: 'Neo-Expressionismo', bannedTag: 'Polvo Cobrador',
      draw: (p) => `
        <circle cx="100" cy="76" r="28" fill="${p.c2}" stroke="${p.ink}" stroke-width="3"/>
        <circle cx="90" cy="72" r="5" fill="#fff"/><circle cx="110" cy="72" r="5" fill="#fff"/>
        <path d="M74 96 Q44 122 36 154 M88 102 Q72 130 68 158 M112 102 Q128 130 132 158 M126 96 Q156 122 164 154" fill="none" stroke="${p.c2}" stroke-width="8" stroke-linecap="round"/>
        <text x="100" y="138" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="22" fill="${p.c1}">R$</text>
      `
    }
  ];

  // 12 motivos × 10 paletas × 15 títulos × 15 complementos × 15 artistas = 405.000 obras únicas!
  const TITLE_A = [
    'Retrato de', 'A Melancolia de', 'Estudo Nº 84 sobre', 'Sonho Proibido de', 'A Fúria Silenciosa de',
    'Natureza Morta com', 'O Triunfo Absurdo de', 'Sinfonia em Cinza para', 'Lamento Burocrático de',
    'A Queda Gloriosa de', 'Valsa Clandestina com', 'Ode Subversiva a', 'Meditação sobre',
    'O Mistério Insondável de', 'Manifesto Pintado de'
  ];
  const TITLE_B = [
    'um Carimbo Derretido', 'três Batatas Cansadas', 'o Pato de Cartola', 'uma Fila Sem Fim',
    'um Fiscal Apaixonado', 'a Banana do Protocolo', 'um Pombo Burguês', 'a Caneca Quebrada',
    'o Imposto Invisível', 'um Auditor Nervoso', 'o Relógio Parado', 'a Guia DAR Perdida',
    'um Ministro Sem Cabeça', 'o Café da Madrugada', 'um Olho na Parede'
  ];
  const ARTISTS = [
    'Salvador Carimbó', 'Pablo Protocolo', 'Vincent van Guichê', 'Frida da Fila', 'Leonardo da Taxa',
    'Andy Burocrátia', 'René Selo-Falso', 'Claude Moneda', 'Edvard Multa', 'Banksy do Beco 04',
    'Tarsila do Carimbo', 'Cândido Papelão', 'Mestre Anônimo do Porão', 'Barão Tinta Seca', 'Dona Neide Dadaísta'
  ];

  function buildArtSvg(motif, pal, frameStyle) {
    const dashed = frameStyle % 2 === 1 ? 'stroke-dasharray="6 4"' : '';
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="retro-poster-svg">
        <rect width="200" height="200" fill="${pal.frame}"/>
        <rect x="10" y="10" width="180" height="180" fill="${pal.bg}" stroke="${pal.ink}" stroke-width="3"/>
        <rect x="15" y="15" width="170" height="170" fill="none" stroke="${pal.c1}" stroke-width="1.5" ${dashed} opacity="0.7"/>
        ${motif.draw(pal)}
      </svg>
    `;
  }

  function generateArtworkInspection(day) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const motif = pick(ART_MOTIFS);
    const pal = pick(ART_PALETTES);
    const title = `${pick(TITLE_A)} ${pick(TITLE_B)}`;
    const artist = pick(ARTISTS);
    const isBanned = Math.random() < 0.48;
    const banReason = isBanned
      ? `Consta no Arquivo de Obras Proibidas: motivo "${motif.bannedTag}" (${motif.movement}) considerado subversivo!`
      : `Obra liberada pelo Conselho de Arte Aprovada (${motif.movement}).`;
    const estimatedValue = 65 + Math.floor(Math.random() * 115);

    return {
      id: `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      day,
      title,
      artist,
      movement: motif.movement,
      bannedTag: motif.bannedTag,
      isBanned,
      banReason,
      estimatedValue,
      artSvg: buildArtSvg(motif, pal, day + Math.floor(Math.random() * 6)),
      resolved: false
    };
  }

  window.ArtworkEngine = {
    generateArtworkInspection,
    ART_MOTIFS,
    TOTAL_VARIATIONS: 405000
  };
})();
