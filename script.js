/* ============================================================
   CANVAS: CORAZONES FLOTANTES + ESTRELLAS
============================================================ */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', () => {
  resize();
  hearts.forEach(h => { h.x = Math.random() * canvas.width; });
});
resize();

/* --- Estrellas --- */
const stars = Array.from({ length: 240 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.6 + 0.3,
  alpha: Math.random() * 0.55 + 0.2,
  phase: Math.random() * Math.PI * 2,
  spd: Math.random() * 0.012 + 0.004
}));

/* --- Path de corazón (forma paramétrica real) --- */
function heartPath(cx, cy, size) {
  ctx.beginPath();
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    // Ecuación paramétrica clásica del corazón
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const px = cx + (x / 16) * size;
    const py = cy + (y / 16) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/* --- Corazones flotantes --- */
function makeHeart() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 60,
    size: Math.random() * 6 + 4,
    alpha: Math.random() * 0.16 + 0.05,
    spd: Math.random() * 0.55 + 0.2,
    drift: (Math.random() - 0.5) * 0.4,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.5 ? '#60a5fa' : '#93c5fd'
  };
}
const hearts = Array.from({ length: 30 }, makeHeart);

/* --- Loop de animación --- */
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const t = Date.now() / 1000;
  const isDay = document.body.classList.contains('day-mode');

  /* estrellas */
  stars.forEach(s => {
    // Hide stars when it is day
    const spdFactor = isDay ? 0 : 1;
    const a = s.alpha * (0.4 + 0.6 * Math.sin(t * s.spd * 20 + s.phase)) * spdFactor;
    if (a > 0.01) {
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180,210,255,${a})`;
      ctx.fill();
    }
  });

  /* corazones */
  hearts.forEach(h => {
    h.y -= h.spd;
    h.x += Math.sin(t * 0.6 + h.phase) * h.drift;
    if (h.y < -25) {
      h.y = canvas.height + 25;
      h.x = Math.random() * canvas.width;
      // Change color based on day/night mode
      h.color = isDay
        ? (Math.random() > 0.5 ? '#fda4af' : '#fbbf24')
        : (Math.random() > 0.5 ? '#60a5fa' : '#93c5fd');
    }
    ctx.save();
    ctx.globalAlpha = h.alpha * (0.65 + 0.35 * Math.sin(t * 1.2 + h.phase));
    ctx.shadowColor = h.color;
    ctx.shadowBlur = h.size * 1.5;
    heartPath(h.x, h.y, h.size);
    ctx.fillStyle = h.color;
    ctx.fill();
    ctx.restore();
  });

  requestAnimationFrame(draw);
}
draw();

/* ============================================================
   PARTÍCULAS
============================================================ */
function burstHearts(ox, oy, emojis = ['💜', '💙', '✨', '🌟', '💫', '🩵', '💜', '🫧']) {
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.className = 'heart-particle';
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 220 + 80;
    const sz = Math.random() * 18 + 10;
    const rot = (Math.random() - 0.5) * 70 + 'deg';
    const rot2 = (Math.random() - 0.5) * 140 + 'deg';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.cssText = `
      left:${ox}px; top:${oy}px;
      --sz:${sz}px;
      --tx:${Math.cos(angle) * dist}px;
      --ty:${Math.sin(angle) * dist}px;
      --rot:${rot};
      --rot2:${rot2};
      animation-delay:${Math.random() * 0.18}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }
}

/* ============================================================
   TULIPANES DECORATIVOS (aparecen al abrir la carta)
============================================================ */
const tulipPalette = [
  {
    // Deep Blue
    main: [
      { offset: '0%', color: '#0f3b7a' },
      { offset: '45%', color: '#1d4ed8' },
      { offset: '80%', color: '#60a5fa' },
      { offset: '100%', color: '#dbeafe' }
    ],
    shade: [
      { offset: '0%', color: '#092459' },
      { offset: '100%', color: '#1e3a8a' }
    ],
    innerGlow: '#061a3d',
    innerHighlight: '#eff6ff'
  },
  {
    // Cyan Blue
    main: [
      { offset: '0%', color: '#0a5c6a' },
      { offset: '45%', color: '#0891b2' },
      { offset: '80%', color: '#22d3ee' },
      { offset: '100%', color: '#cffafe' }
    ],
    shade: [
      { offset: '0%', color: '#06424d' },
      { offset: '100%', color: '#0e7490' }
    ],
    innerGlow: '#042f36',
    innerHighlight: '#ecfeff'
  },
  {
    // Soft Periwinkle
    main: [
      { offset: '0%', color: '#303e9f' },
      { offset: '45%', color: '#4f46e5' },
      { offset: '80%', color: '#818cf8' },
      { offset: '100%', color: '#e0e7ff' }
    ],
    shade: [
      { offset: '0%', color: '#1f2a70' },
      { offset: '100%', color: '#3730a3' }
    ],
    innerGlow: '#161d4d',
    innerHighlight: '#eef2ff'
  }
];

let tulipUidCounter = 0;

function createTulipSVG(color) {
  const uid = tulipUidCounter++;

  const mainStops = color.main.map(s => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('\n');
  const shadeStops = color.shade.map(s => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('\n');

  return `
    <svg viewBox="0 0 44 142" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="petalPath${uid}" d="M0,0 C-13,-5 -19,-22 -15,-40 C-12,-54 -6,-61 0,-64 C6,-61 12,-54 15,-40 C19,-22 13,-5 0,0 Z"/>
        
        <linearGradient id="petalGrad${uid}" x1="0%" y1="100%" x2="30%" y2="0%">
          ${mainStops}
        </linearGradient>
        <linearGradient id="shadeGrad${uid}" x1="0%" y1="100%" x2="0%" y2="0%">
          ${shadeStops}
        </linearGradient>
        <linearGradient id="leafGrad${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#8fc766"/>
          <stop offset="55%" stop-color="#5a8f38"/>
          <stop offset="100%" stop-color="#33541f"/>
        </linearGradient>
        <linearGradient id="stemGrad${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7cae52"/>
          <stop offset="100%" stop-color="#3f6b28"/>
        </linearGradient>
      </defs>

      <!-- tallo, con leve curva natural (shifted down by 10px) -->
      <path d="M22 70 C20.5 88 17.5 102 19 118 C19.8 126 21.5 132 20.5 142"
        stroke="url(#stemGrad${uid})" stroke-width="3" fill="none" stroke-linecap="round"/>

      <!-- hoja izquierda, larga y curva (shifted down by 10px) -->
      <path d="M19.5 110 C4 106 -11 116 -9.5 134 C-8.5 143.5 -1 148.5 8.5 143.5
        C16 139.5 20.5 124 19.5 110 Z" fill="url(#leafGrad${uid})"/>
      <path d="M17 116 C6 116 -3 123 -5 134" stroke="rgba(255,255,255,0.28)"
        stroke-width="0.9" fill="none" stroke-linecap="round"/>

      <!-- hoja derecha, más corta (shifted down by 10px) -->
      <path d="M22 118 C34.5 113 44 122 41 134 C38.5 143 29 145 23.5 138
        C21.5 132 21 124 22 118 Z" fill="url(#leafGrad${uid})" opacity="0.94"/>
      <path d="M24.5 123 C31.5 122.5 37.5 127 39.5 134" stroke="rgba(255,255,255,0.22)"
        stroke-width="0.8" fill="none" stroke-linecap="round"/>

      <!-- Flor con transform a la base (22, 70) -->
      <g transform="translate(22, 70)">
        <!-- capa trasera, pétalos abiertos -->
        <use href="#petalPath${uid}" fill="url(#shadeGrad${uid})" transform="rotate(-34) scale(0.92)"/>
        <use href="#petalPath${uid}" fill="url(#shadeGrad${uid})" transform="rotate(34) scale(0.92)"/>
        
        <!-- capa delantera, pétalos cerrados -->
        <use href="#petalPath${uid}" fill="url(#petalGrad${uid})" transform="rotate(-15) scale(1.05)"/>
        <use href="#petalPath${uid}" fill="url(#petalGrad${uid})" transform="rotate(15) scale(1.05)"/>
        <use href="#petalPath${uid}" fill="url(#petalGrad${uid})" transform="scale(1.08)"/>
        
        <!-- sombra interior sutil -->
        <ellipse cx="0" cy="-16" rx="9" ry="16" fill="${color.innerGlow}" opacity="0.35"/>
        <ellipse cx="-3" cy="-30" rx="3" ry="9" fill="${color.innerHighlight}" opacity="0.5"/>
      </g>
    </svg>
  `;
}

/* ============================================================
   PALETA Y GENERADOR DE GIRASOLES (DÍA)
============================================================ */
const peonyPalette = [
  {
    // Girasol clásico amarillo brillante
    rose: [
      { offset: '0%', color: '#fffde0' },
      { offset: '25%', color: '#ffe940' },
      { offset: '60%', color: '#ffb800' },
      { offset: '85%', color: '#e08000' },
      { offset: '100%', color: '#a84f00' }
    ],
    roseShade: [
      { offset: '0%', color: '#ffd000' },
      { offset: '100%', color: '#a06000' }
    ],
    center: [
      { offset: '0%', color: '#5c2d0a' },
      { offset: '40%', color: '#3d1c06' },
      { offset: '100%', color: '#1a0a02' }
    ],
    centerRim: '#8a5010',
    seed: '#6b3a0e',
    seedHi: '#c47a20'
  },
  {
    // Girasol dorado cálido
    rose: [
      { offset: '0%', color: '#fffacc' },
      { offset: '25%', color: '#ffe566' },
      { offset: '60%', color: '#f5c200' },
      { offset: '85%', color: '#d08800' },
      { offset: '100%', color: '#8c5500' }
    ],
    roseShade: [
      { offset: '0%', color: '#f0c800' },
      { offset: '100%', color: '#8c5518' }
    ],
    center: [
      { offset: '0%', color: '#6a3412' },
      { offset: '40%', color: '#4a200a' },
      { offset: '100%', color: '#1e0c04' }
    ],
    centerRim: '#9e6018',
    seed: '#7a4412',
    seedHi: '#d8941e'
  },
  {
    // Girasol ámbar anaranjado
    rose: [
      { offset: '0%', color: '#fff0c0' },
      { offset: '25%', color: '#ffcc44' },
      { offset: '60%', color: '#f09000' },
      { offset: '85%', color: '#c26000' },
      { offset: '100%', color: '#7a3800' }
    ],
    roseShade: [
      { offset: '0%', color: '#e8a800' },
      { offset: '100%', color: '#7a4000' }
    ],
    center: [
      { offset: '0%', color: '#4e2408' },
      { offset: '40%', color: '#341404' },
      { offset: '100%', color: '#160802' }
    ],
    centerRim: '#7c4808',
    seed: '#5e3008',
    seedHi: '#b86c14'
  }
];

function createPeonySVG(color) {
  const uid = tulipUidCounter++;

  const roseStops = color.rose.map(s => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('');
  const roseShadeStops = color.roseShade.map(s => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('');
  const centerStops = color.center.map(s => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('');

  // 16 pétalos exteriores grandes (capa trasera)
  const outerPetalCount = 16;
  const backPetals = Array.from({ length: outerPetalCount }, (_, i) => {
    const angle = (360 / outerPetalCount) * i;
    return `<use href="#oPetal${uid}" transform="rotate(${angle})" />`;
  }).join('');

  // 16 pétalos medios intercalados (capa media)
  const midPetals = Array.from({ length: outerPetalCount }, (_, i) => {
    const angle = (360 / outerPetalCount) * i + (360 / outerPetalCount) / 2;
    return `<use href="#mPetal${uid}" transform="rotate(${angle})" />`;
  }).join('');

  // Semillas en espiral de Fibonacci (3 anillos)
  const seedRingDefs = [
    { count: 21, radius: 13.5, r: 1.7 },
    { count: 13, radius: 8.5,  r: 1.9 },
    { count: 8,  radius: 4.5,  r: 2.0 },
    { count: 1,  radius: 0,    r: 2.2 }
  ];
  const seeds = seedRingDefs.flatMap(({ count, radius, r }) =>
    Array.from({ length: count }, (_, i) => {
      const a = (360 / (count || 1)) * i * Math.PI / 180;
      const cx = (radius * Math.cos(a)).toFixed(2);
      const cy = (radius * Math.sin(a)).toFixed(2);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color.seed}" opacity="0.82"/>`;
    })
  ).join('');

  // Brillos en el disco central
  const centerGlints = `
    <ellipse cx="-4" cy="-6" rx="3.5" ry="2" fill="${color.seedHi}" opacity="0.28"/>
    <circle cx="3" cy="-3" r="1.4" fill="${color.seedHi}" opacity="0.18"/>`;

  return `
    <svg viewBox="0 0 80 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Pétalo exterior grande: forma de espátula ancha -->
        <path id="oPetal${uid}" d="M0,-18
          C-5,-22 -8,-30 -6,-38
          C-4,-46 -1.5,-52 0,-55
          C1.5,-52 4,-46 6,-38
          C8,-30 5,-22 0,-18 Z"/>
        <!-- Pétalo medio: ligeramente más corto y más estrecho -->
        <path id="mPetal${uid}" d="M0,-16
          C-4,-20 -6,-27 -4.5,-34
          C-3,-41 -1,-46 0,-49
          C1,-46 3,-41 4.5,-34
          C6,-27 4,-20 0,-16 Z"/>

        <linearGradient id="rG${uid}" x1="0%" y1="100%" x2="20%" y2="0%">
          ${roseStops}
        </linearGradient>
        <linearGradient id="rSG${uid}" x1="0%" y1="100%" x2="0%" y2="0%">
          ${roseShadeStops}
        </linearGradient>
        <radialGradient id="cG${uid}" cx="42%" cy="35%" r="60%">
          ${centerStops}
        </radialGradient>
        <radialGradient id="cRimG${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${color.centerRim}" stop-opacity="0"/>
          <stop offset="80%" stop-color="${color.centerRim}" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="${color.centerRim}" stop-opacity="0.8"/>
        </radialGradient>
        <!-- Gradiente para hojas -->
        <linearGradient id="lG${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#a4d660"/>
          <stop offset="50%" stop-color="#5fa830"/>
          <stop offset="100%" stop-color="#2c6010"/>
        </linearGradient>
        <!-- Gradiente para tallo -->
        <linearGradient id="stG${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#86c050"/>
          <stop offset="50%" stop-color="#56941e"/>
          <stop offset="100%" stop-color="#2e5c0a"/>
        </linearGradient>
        <!-- Filtro de sombra suave para pétalos -->
        <filter id="pShadow${uid}" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="rgba(80,40,0,0.25)"/>
        </filter>
        <!-- Filtro brillo del disco central -->
        <filter id="cGlow${uid}" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- ============ TALLO CURVO ============ -->
      <path d="M40 95 C38 112 34 128 36 148 C37 158 39.5 168 38 180 C37 188 36 194 36 200"
        stroke="url(#stG${uid})" stroke-width="4.5" fill="none" stroke-linecap="round"
        stroke-linejoin="round"/>
      <!-- vena central del tallo -->
      <path d="M40 95 C38.5 112 35 128 36.5 148 C37.5 158 40 168 38.5 180"
        stroke="rgba(255,255,255,0.18)" stroke-width="1.2" fill="none" stroke-linecap="round"/>

      <!-- ============ HOJAS ============ -->
      <!-- Hoja grande izquierda -->
      <path d="M37 145 C20 136 2 142 2 162 C2 174 14 180 26 174 C36 170 39 158 37 145 Z"
        fill="url(#lG${uid})" opacity="0.97"/>
      <!-- nervio hoja izquierda -->
      <path d="M37 147 C24 148 10 155 6 166" stroke="rgba(255,255,255,0.32)"
        stroke-width="1" fill="none" stroke-linecap="round"/>
      <path d="M25 153 C18 155 12 161 10 168" stroke="rgba(255,255,255,0.16)"
        stroke-width="0.7" fill="none" stroke-linecap="round"/>

      <!-- Hoja mediana derecha -->
      <path d="M38 160 C52 150 66 156 64 172 C62 182 52 185 44 180 C38 176 37 168 38 160 Z"
        fill="url(#lG${uid})" opacity="0.92"/>
      <!-- nervio hoja derecha -->
      <path d="M38 162 C50 160 60 164 62 174" stroke="rgba(255,255,255,0.28)"
        stroke-width="0.9" fill="none" stroke-linecap="round"/>

      <!-- ============ GIRASOL (centro en 40,68) ============ -->
      <g transform="translate(40, 68)">

        <!-- CAPA 0: sombra difusa de los pétalos -->
        <g opacity="0.18" filter="url(#pShadow${uid})">
          <circle cx="0" cy="0" r="54" fill="rgba(80,40,0,0.6)"/>
        </g>

        <!-- CAPA 1: pétalos traseros (color oscurecido) -->
        <g fill="url(#rSG${uid})" opacity="0.82" filter="url(#pShadow${uid})">
          ${backPetals}
        </g>

        <!-- CAPA 2: pétalos principales (color vivo) -->
        <g fill="url(#rG${uid})" opacity="0.97">
          ${midPetals}
        </g>

        <!-- CAPA 3: pétalos delanteros cortos (efecto multicapa) -->
        <g fill="url(#rG${uid})" opacity="0.9">
          ${backPetals}
        </g>

        <!-- CAPA 4: anillo del receptáculo (borde del disco) -->
        <circle cx="0" cy="0" r="20" fill="${color.centerRim}" opacity="0.9"/>

        <!-- CAPA 5: disco central -->
        <circle cx="0" cy="0" r="18" fill="url(#cG${uid})"/>

        <!-- CAPA 6: anillo exterior del disco (borde más oscuro) -->
        <circle cx="0" cy="0" r="18" fill="url(#cRimG${uid})"/>

        <!-- CAPA 7: textura de semillas en espiral -->
        <g transform="translate(0,0)">
          ${seeds}
        </g>

        <!-- CAPA 8: brillo del disco central -->
        ${centerGlints}

        <!-- CAPA 9: reflejo suave en pétalos superiores -->
        <ellipse cx="0" cy="-34" rx="8" ry="4" fill="rgba(255,255,220,0.18)" opacity="0.7"/>
      </g>
    </svg>
  `;
}

const tulipsLeft = document.getElementById('tulipsLeft');
const tulipsRight = document.getElementById('tulipsRight');

function spawnTulips() {
  const isDay = document.body.classList.contains('day-mode');
  const palette = isDay ? peonyPalette : tulipPalette;

  [tulipsLeft, tulipsRight].forEach((container) => {
    if (!container) return;
    container.innerHTML = '';
    const count = 5;
    for (let i = 0; i < count; i++) {
      const tulip = document.createElement('div');
      tulip.className = 'tulip';

      const color = palette[Math.floor(Math.random() * palette.length)];
      // Girasoles mucho más grandes y variados
      const size = isDay
        ? 75 + Math.random() * 55          // día: 75px–130px → SVG height 187–325px, cabe en 90vh
        : 55 + Math.random() * 45;         // noche: 55px–100px (tulipanes)
      const leftPct = 2 + i * (92 / count) + (Math.random() * 10 - 5);
      const tilt = (Math.random() * 10 - 5).toFixed(1);  // -5deg a 5deg
      const growDelay = (i * 0.14 + Math.random() * 0.18);
      const swayDelay = growDelay + 1.1;

      tulip.style.width = `${size}px`;
      tulip.style.left = `${leftPct}%`;
      tulip.style.setProperty('--tilt', `${tilt}deg`);
      tulip.style.zIndex = Math.round(size);
      tulip.style.animationDelay = `${growDelay.toFixed(2)}s, ${swayDelay.toFixed(2)}s`;

      tulip.innerHTML = isDay ? createPeonySVG(color) : createTulipSVG(color);
      container.appendChild(tulip);
    }
  });
}

function clearTulips() {
  [tulipsLeft, tulipsRight].forEach((container) => {
    if (!container) return;
    container.querySelectorAll('.tulip').forEach((t) => t.classList.add('wilt'));
  });
  setTimeout(() => {
    if (tulipsLeft) tulipsLeft.innerHTML = '';
    if (tulipsRight) tulipsRight.innerHTML = '';
  }, 750);
}

/* ============================================================
   LÓGICA DEL SOBRE — toggle abrir/cerrar
============================================================ */
const envelope = document.getElementById('envelope');
const hint = document.getElementById('hint');
const titleAbove = document.getElementById('titleAbove');
const backdrop = document.getElementById('letterBackdrop');
const letterSlip = document.getElementById('letterSlip');
const closeBtn = document.getElementById('closeBtn');

let isOpen = false;
let isAnimating = false;

function openEnvelope() {
  if (isAnimating || isOpen) return;
  isAnimating = true;
  isOpen = true;

  const r = envelope.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  burstHearts(cx, cy);
  envelope.classList.add('open');
  hint.classList.add('gone');
  titleAbove.classList.add('hidden');

  /* Mostrar backdrop y carta con delay */
  setTimeout(() => {
    backdrop.classList.add('visible');
    letterSlip.classList.add('open');
    spawnTulips();
    isAnimating = false;
  }, 500);
}

function closeEnvelope() {
  if (isAnimating || !isOpen) return;
  isAnimating = true;
  isOpen = false;

  const r = envelope.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  burstHearts(cx, cy, ['💜', '✦', '🌙', '⭐', '💫']);

  /* Ocultar carta primero */
  letterSlip.classList.remove('open');
  backdrop.classList.remove('visible');
  clearTulips();

  /* Cerrar solapa con delay */
  setTimeout(() => {
    envelope.classList.remove('open');
    hint.classList.remove('gone');
    titleAbove.classList.remove('hidden');
    isAnimating = false;
  }, 450);
}

/* Abrir al clic en el sobre (solo si está cerrado) */
envelope.addEventListener('click', () => {
  if (!isOpen) openEnvelope();
});

/* Cerrar al clic en el backdrop o en el botón X */
backdrop.addEventListener('click', closeEnvelope);
closeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeEnvelope();
});

/* ============================================================
   CAMBIO DE MODO (Luz / Oscuridad)
============================================================ */
function toggleMode() {
  const isDay = document.body.classList.toggle('day-mode');
  const toggleEl = document.getElementById('themeToggle');
  if (toggleEl) {
    toggleEl.querySelector('.mode-icon').textContent = isDay ? '☀️' : '🌙';
  }

  // If the side flowers are currently shown, wither them and spawn the other type
  if (isOpen) {
    clearTulips();
    setTimeout(() => {
      spawnTulips();
    }, 750);
  }
}