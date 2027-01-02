/**
 * WEATHER GUYS — 2-3-4 Kişilik Hava Partisi Oyunu
 * 4 distinct 2-3-4 player local party mini-games on one screen:
 *  1. Şimşek Arenası  (Last Weather Guy standing while dodging lightning & bumping rivals)
 *  2. Güneş Toplama   (25s race collecting golden sun orbs & dodging icy hail)
 *  3. Buzda İtiş      (Slippery sumo bump battle on a shrinking ice floe)
 *  4. Rüzgar Yarışı   (4-lane sky dash dodging wind gusts & hitting speed arrows)
 * Plus "Karışık Kupa" tournament mode that cycles through all 4 games!
 */

type ModeId = 'simsek' | 'gunes' | 'buz' | 'ruzgar';
type ScreenMode = 'menu' | 'playing' | 'roundEnd' | 'cupEnd';

interface PlayerConfig {
  idx: number;
  name: string;
  keyHint: string;
  color: string;
  stroke: string;
  bgSoft: string;
  kind: 'sun' | 'cloud' | 'rain' | 'bolt';
  up: string;
  down: string;
  left: string;
  right: string;
}

interface PlayerState {
  idx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  alive: boolean;
  isBot: boolean;
  roundScore: number;
  stunTimer: number;
  boostTimer: number;
  invulnTimer: number;
  bobPhase: number;
  lane: number;
  progress: number;
  dirX: number;
  dirY: number;
  touchX: number;
  touchY: number;
}

interface BoltHazard {
  x: number;
  y: number;
  r: number;
  warn: number;
  maxWarn: number;
  flash: number;
}

interface SunOrb {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  value: number;
  kind: 'sun' | 'hail';
  pulse: number;
}

interface RaceObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'gust' | 'boost' | 'storm';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
}

const PLAYERS: PlayerConfig[] = [
  {
    idx: 0,
    name: 'Güneş',
    keyHint: 'WASD',
    color: '#facc15',
    stroke: '#a16207',
    bgSoft: 'rgba(250,204,21,0.22)',
    kind: 'sun',
    up: 'KeyW',
    down: 'KeyS',
    left: 'KeyA',
    right: 'KeyD',
  },
  {
    idx: 1,
    name: 'Bulut',
    keyHint: 'OKLAR',
    color: '#f8fafc',
    stroke: '#0369a1',
    bgSoft: 'rgba(186,230,253,0.26)',
    kind: 'cloud',
    up: 'ArrowUp',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    right: 'ArrowRight',
  },
  {
    idx: 2,
    name: 'Yağmur',
    keyHint: 'IJKL',
    color: '#38bdf8',
    stroke: '#0c4a6e',
    bgSoft: 'rgba(56,189,248,0.24)',
    kind: 'rain',
    up: 'KeyI',
    down: 'KeyK',
    left: 'KeyJ',
    right: 'KeyL',
  },
  {
    idx: 3,
    name: 'Şimşek',
    keyHint: 'TFGH',
    color: '#a855f7',
    stroke: '#4c1d95',
    bgSoft: 'rgba(168,85,247,0.24)',
    kind: 'bolt',
    up: 'KeyT',
    down: 'KeyG',
    left: 'KeyF',
    right: 'KeyH',
  },
];

interface ModeDef {
  id: ModeId;
  title: string;
  desc: string;
  accent: string;
}

const MODES: ModeDef[] = [
  {
    id: 'simsek',
    title: 'Şimşek Arenası',
    desc: 'Şimşeklerden kaç, rakipleri it, son kalan kazanır!',
    accent: '#4f46e5',
  },
  {
    id: 'gunes',
    title: 'Güneş Toplama',
    desc: 'En çok altın güneşi topla, buz tanelerinden kaç!',
    accent: '#f59e0b',
  },
  {
    id: 'buz',
    title: 'Buzda İtiş',
    desc: 'Kaygan buzda çarpışıp arkadaşlarını dışarı it!',
    accent: '#0284c7',
  },
  {
    id: 'ruzgar',
    title: 'Rüzgar Yarışı',
    desc: 'Hız oklarını kap, fırtınayı geç, gökkuşağına ulaş!',
    accent: '#10b981',
  },
];

const RACE_LENGTH = 3600;

function miniGuySvg(kind: PlayerConfig['kind'], size = 28): string {
  switch (kind) {
    case 'sun':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <g stroke="#facc15" stroke-width="3.5" stroke-linecap="round">
          <line x1="24" y1="3" x2="24" y2="9"/><line x1="24" y1="39" x2="24" y2="45"/>
          <line x1="3" y1="24" x2="9" y2="24"/><line x1="39" y1="24" x2="45" y2="24"/>
          <line x1="9" y1="9" x2="14" y2="14"/><line x1="34" y1="34" x2="39" y2="39"/>
          <line x1="39" y1="9" x2="34" y2="14"/><line x1="14" y1="34" x2="9" y2="39"/>
        </g>
        <circle cx="24" cy="24" r="13" fill="#facc15" stroke="#a16207" stroke-width="2.6"/>
        <circle cx="19" cy="22" r="2.2" fill="#0f172a"/><circle cx="29" cy="22" r="2.2" fill="#0f172a"/>
        <path d="M19 28 Q24 33 29 28" fill="none" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'cloud':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M12 34 A9 9 0 0 1 17 18 A11 11 0 0 1 36 20 A8 8 0 0 1 38 35 H14 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="20" cy="27" r="2.2" fill="#0f172a"/><circle cx="29" cy="27" r="2.2" fill="#0f172a"/>
        <path d="M21 31 Q24.5 34 28 31" fill="none" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'rain':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M24 6 C35 20 39 28 37 35 C35 42 13 42 11 35 C9 28 13 20 24 6 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="19" cy="28" r="2.2" fill="#0f172a"/><circle cx="29" cy="28" r="2.2" fill="#0f172a"/>
        <path d="M20 33 Q24 37 28 33" fill="none" stroke="#0c4a6e" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'bolt':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="#a855f7" stroke="#4c1d95" stroke-width="2.6"/>
        <polygon points="27,7 16,26 24,26 20,41 33,21 25,21" fill="#fde047" stroke="#a16207" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>`;
  }
}

function modeIconSvg(id: ModeId, size = 46): string {
  switch (id) {
    case 'simsek':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <path d="M12 26 A10 10 0 0 1 24 14 A12 12 0 0 1 44 18 A8 8 0 0 1 46 30 H12 Z" fill="#334155" stroke="#94a3b8" stroke-width="2.2"/>
        <polygon points="32,26 20,40 28,40 23,52 38,35 30,35" fill="#fde047" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
      </svg>`;
    case 'gunes':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="28" cy="28" r="14" fill="#facc15" stroke="#a16207" stroke-width="2.6"/>
        <g stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round">
          <line x1="28" y1="5" x2="28" y2="11"/><line x1="28" y1="45" x2="28" y2="51"/>
          <line x1="5" y1="28" x2="11" y2="28"/><line x1="45" y1="28" x2="51" y2="28"/>
          <line x1="12" y1="12" x2="16" y2="16"/><line x1="40" y1="40" x2="44" y2="44"/>
          <line x1="44" y1="12" x2="40" y2="16"/><line x1="16" y1="40" x2="12" y2="44"/>
        </g>
      </svg>`;
    case 'buz':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="28" cy="34" rx="22" ry="12" fill="#bae6fd" stroke="#0284c7" stroke-width="2.8"/>
        <ellipse cx="28" cy="30" rx="18" ry="8" fill="#e0f2fe"/>
        <polygon points="28,8 34,20 46,20 36,27 40,38 28,31 16,38 20,27 10,20 22,20" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.8" opacity="0.72"/>
      </svg>`;
    case 'ruzgar':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <path d="M8 20 H34 A7 7 0 1 0 28 10" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
        <path d="M8 30 H44 A6 6 0 1 1 38 40" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <path d="M10 40 H28" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
  }
}

export function mountWeatherGuysGame(
  container: HTMLElement,
  onChime?: (freq: number, dur?: number) => void,
): () => void {
  let screen: ScreenMode = 'menu';
  let playerCount: 2 | 3 | 4 = 2;
  let botSlots: boolean[] = [false, false, true, true];
  let trophies: number[] = [0, 0, 0, 0];
  let activeMode: ModeId = 'simsek';
  let cupMode = false;
  let cupIndex = 0;
  let touchPadsOpen = false;

  // Dynamic round state
  let roundTimer = 0;
  let hazardTimer = 0;
  let arenaRadius = 210;
  let iceShrink = 1;
  let winnerIndices: number[] = [];
  let playersState: PlayerState[] = [];
  let bolts: BoltHazard[] = [];
  let orbs: SunOrb[] = [];
  let obstacles: RaceObstacle[] = [];
  let particles: Particle[] = [];
  let worldW = 900;
  let worldH = 540;
  let lastTime = 0;
  let rafId = 0;
  let alive = true;
  let keys = new Set<string>();
  let soundClock = 0;

  const playTone = (freq: number, dur = 0.08): void => {
    if (!onChime) return;
    const now = performance.now();
    if (now - soundClock < 45) return;
    soundClock = now;
    onChime(freq, dur);
  };

  // Root DOM
  const root = document.createElement('div');
  root.className = 'wg-root';
  root.innerHTML = `
    <div class="wg-hud">
      <div class="wg-hud-left">
        <button type="button" class="wg-btn-sm" id="wg-btn-menu">Menü</button>
        <div class="wg-mode-badge" id="wg-mode-badge">WEATHER GUYS</div>
      </div>
      <div class="wg-scoreboard" id="wg-scoreboard"></div>
      <div class="wg-hud-right">
        <div class="wg-timer-pill hidden" id="wg-timer-pill">25</div>
        <button type="button" class="wg-btn-sm" id="wg-btn-pads">Tuşlar</button>
      </div>
    </div>
    <div class="wg-canvas-wrap">
      <canvas class="wg-canvas" id="wg-canvas"></canvas>
      <div class="wg-touch-layer hidden" id="wg-touch-layer"></div>
      <div class="wg-overlay" id="wg-overlay"></div>
    </div>
  `;
  container.appendChild(root);

  const canvas = root.querySelector('#wg-canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;
  const scoreboardEl = root.querySelector('#wg-scoreboard') as HTMLDivElement;
  const modeBadgeEl = root.querySelector('#wg-mode-badge') as HTMLDivElement;
  const timerPillEl = root.querySelector('#wg-timer-pill') as HTMLDivElement;
  const overlayEl = root.querySelector('#wg-overlay') as HTMLDivElement;
  const touchLayerEl = root.querySelector('#wg-touch-layer') as HTMLDivElement;
  const btnMenu = root.querySelector('#wg-btn-menu') as HTMLButtonElement;
  const btnPads = root.querySelector('#wg-btn-pads') as HTMLButtonElement;

  const resizeCanvas = (): void => {
    const wrap = canvas.parentElement!;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    worldW = Math.max(320, Math.floor(rect.width));
    worldH = Math.max(260, Math.floor(rect.height));
    canvas.width = Math.floor(worldW * dpr);
    canvas.height = Math.floor(worldH * dpr);
    canvas.style.width = `${worldW}px`;
    canvas.style.height = `${worldH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    arenaRadius = Math.min(worldW * 0.39, worldH * 0.42, 235);
  };

  const renderScoreboard = (): void => {
    let html = '';
    for (let i = 0; i < playerCount; i++) {
      const p = PLAYERS[i];
      const tag = botSlots[i] ? 'BOT' : `O${i + 1}`;
      html += `
        <div class="wg-score-pill" style="--wg-p:${p.color};--wg-ps:${p.stroke}">
          ${miniGuySvg(p.kind, 22)}
          <span class="wg-score-name">${tag}</span>
          <strong class="wg-score-val">${trophies[i]}</strong>
        </div>
      `;
    }
    scoreboardEl.innerHTML = html;
  };

  const buildTouchPads = (): void => {
    touchLayerEl.innerHTML = '';
    const corners = ['wg-pad-tl', 'wg-pad-tr', 'wg-pad-bl', 'wg-pad-br'];
    for (let i = 0; i < playerCount; i++) {
      if (botSlots[i]) continue;
      const p = PLAYERS[i];
      const pad = document.createElement('div');
      pad.className = `wg-pad ${corners[i]}`;
      pad.style.setProperty('--wg-p', p.color);
      pad.style.setProperty('--wg-ps', p.stroke);
      pad.innerHTML = `
        <div class="wg-pad-label">O${i + 1} · ${p.name}</div>
        <div class="wg-dpad">
          <button type="button" data-dx="0" data-dy="-1" class="wg-dp wg-dp-u" aria-label="Yukarı"></button>
          <button type="button" data-dx="-1" data-dy="0" class="wg-dp wg-dp-l" aria-label="Sol"></button>
          <button type="button" data-dx="1" data-dy="0" class="wg-dp wg-dp-r" aria-label="Sağ"></button>
          <button type="button" data-dx="0" data-dy="1" class="wg-dp wg-dp-d" aria-label="Aşağı"></button>
        </div>
      `;
      pad.querySelectorAll('.wg-dp').forEach((btn) => {
        const b = btn as HTMLButtonElement;
        const dx = Number(b.dataset.dx || 0);
        const dy = Number(b.dataset.dy || 0);
        const press = (e: PointerEvent) => {
          e.preventDefault();
          const st = playersState[i];
          if (!st) return;
          st.touchX = dx;
          st.touchY = dy;
          b.classList.add('active');
        };
        const release = (e: PointerEvent) => {
          e.preventDefault();
          const st = playersState[i];
          if (!st) return;
          if (st.touchX === dx && st.touchY === dy) {
            st.touchX = 0;
            st.touchY = 0;
          }
          b.classList.remove('active');
        };
        b.addEventListener('pointerdown', press);
        b.addEventListener('pointerup', release);
        b.addEventListener('pointercancel', release);
        b.addEventListener('pointerleave', release);
      });
      touchLayerEl.appendChild(pad);
    }
    touchLayerEl.classList.toggle('hidden', !touchPadsOpen || screen !== 'playing');
  };

  const spawnBurst = (x: number, y: number, color: string, count = 14, speed = 170): void => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 45 + Math.random() * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        r: 4 + Math.random() * 4.5,
        color,
      });
    }
  };

  const spawnConfetti = (): void => {
    const palette = ['#facc15', '#38bdf8', '#f43f5e', '#4ade80', '#a855f7', '#ffffff'];
    for (let i = 0; i < 64; i++) {
      particles.push({
        x: Math.random() * worldW,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 140,
        vy: 90 + Math.random() * 190,
        life: 2.2 + Math.random() * 1.4,
        maxLife: 3.6,
        r: 5 + Math.random() * 4,
        color: palette[i % palette.length],
      });
    }
  };

  const renderOverlay = (): void => {
    if (screen === 'playing') {
      overlayEl.classList.add('hidden');
      overlayEl.innerHTML = '';
      touchLayerEl.classList.toggle('hidden', !touchPadsOpen);
      return;
    }

    touchLayerEl.classList.add('hidden');
    overlayEl.classList.remove('hidden');

    if (screen === 'menu') {
      const slotsHtml = PLAYERS.slice(0, playerCount)
        .map((p, i) => {
          const isBot = botSlots[i];
          return `
            <button type="button" class="wg-slot-card ${isBot ? 'is-bot' : ''}" data-slot="${i}" style="--wg-p:${p.color};--wg-ps:${p.stroke}">
              <div class="wg-slot-icon">${miniGuySvg(p.kind, 38)}</div>
              <div class="wg-slot-name">O${i + 1} · ${p.name}</div>
              <div class="wg-slot-key">${isBot ? 'BOT (Tıkla: Oyuncu)' : p.keyHint}</div>
            </button>
          `;
        })
        .join('');

      const modesHtml = MODES.map(
        (m) => `
          <button type="button" class="wg-mode-card" data-mode="${m.id}" style="--wg-m:${m.accent}">
            <div class="wg-mode-card-icon">${modeIconSvg(m.id, 46)}</div>
            <div class="wg-mode-card-title">${m.title}</div>
            <div class="wg-mode-card-desc">${m.desc}</div>
          </button>
        `,
      ).join('');

      overlayEl.innerHTML = `
        <div class="wg-panel">
          <div class="wg-title-row">
            <img src="./weather-guys-icon.svg" alt="Weather Guys" class="wg-hero-icon" />
            <div>
              <h2 class="wg-title">WEATHER GUYS</h2>
              <p class="wg-subtitle">Kuzenin ve arkadaşlarınla 2-3-4 kişilik hava partisi!</p>
            </div>
          </div>
          <div class="wg-count-row">
            <span class="wg-count-label">Kaç Kişi?</span>
            ${([2, 3, 4] as const)
              .map(
                (n) =>
                  `<button type="button" class="wg-count-btn ${playerCount === n ? 'active' : ''}" data-count="${n}">${n} Kişi</button>`,
              )
              .join('')}
            <button type="button" class="wg-count-btn ${touchPadsOpen ? 'active' : ''}" id="wg-menu-pads">Dokunmatik Tuş</button>
          </div>
          <div class="wg-slots-grid">${slotsHtml}</div>
          <div class="wg-modes-grid">${modesHtml}</div>
          <div class="wg-cup-row">
            <button type="button" class="wg-cup-btn" id="wg-btn-cup">Karışık Kupa Başlat (4 Oyun)</button>
            <button type="button" class="wg-reset-btn" id="wg-btn-reset">Skorları Sıfırla</button>
          </div>
        </div>
      `;

      overlayEl.querySelectorAll('[data-count]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const n = Number((btn as HTMLButtonElement).dataset.count) as 2 | 3 | 4;
          playerCount = n;
          for (let i = 0; i < 4; i++) {
            if (i < n && i <= 1) botSlots[i] = false;
            else if (i < n && i >= 2) botSlots[i] = false;
          }
          playTone(520, 0.08);
          renderScoreboard();
          renderOverlay();
        });
      });

      overlayEl.querySelector('#wg-menu-pads')?.addEventListener('click', () => {
        touchPadsOpen = !touchPadsOpen;
        playTone(460, 0.07);
        renderOverlay();
      });

      overlayEl.querySelectorAll('[data-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number((btn as HTMLButtonElement).dataset.slot);
          botSlots[idx] = !botSlots[idx];
          playTone(botSlots[idx] ? 360 : 620, 0.07);
          renderScoreboard();
          renderOverlay();
        });
      });

      overlayEl.querySelectorAll('[data-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = (btn as HTMLButtonElement).dataset.mode as ModeId;
          cupMode = false;
          startRound(id);
        });
      });

      overlayEl.querySelector('#wg-btn-cup')?.addEventListener('click', () => {
        cupMode = true;
        cupIndex = 0;
        trophies = [0, 0, 0, 0];
        renderScoreboard();
        startRound(MODES[0].id);
      });

      overlayEl.querySelector('#wg-btn-reset')?.addEventListener('click', () => {
        trophies = [0, 0, 0, 0];
        playTone(300, 0.09);
        renderScoreboard();
      });
      return;
    }

    if (screen === 'roundEnd') {
      const winnersText =
        winnerIndices.length === 0
          ? 'Berabere!'
          : winnerIndices.map((idx) => `O${idx + 1} ${PLAYERS[idx].name}`).join(' & ') + ' Kazandı!';
      const winIcons = winnerIndices.map((idx) => miniGuySvg(PLAYERS[idx].kind, 52)).join('');
      const nextLabel = cupMode && cupIndex < MODES.length - 1 ? 'Sıradaki Oyun' : cupMode ? 'Kupa Sonucu' : 'Tekrar Oyna';

      overlayEl.innerHTML = `
        <div class="wg-result-card">
          <div class="wg-result-icons">${winIcons || modeIconSvg(activeMode, 52)}</div>
          <h2 class="wg-result-title">${winnersText}</h2>
          <p class="wg-result-sub">${MODES.find((m) => m.id === activeMode)?.title ?? ''} bitti!</p>
          <div class="wg-result-actions">
            <button type="button" class="wg-cup-btn" id="wg-next-btn">${nextLabel}</button>
            <button type="button" class="wg-reset-btn" id="wg-again-btn">Aynı Oyun</button>
            <button type="button" class="wg-reset-btn" id="wg-back-menu-btn">Menü</button>
          </div>
        </div>
      `;

      overlayEl.querySelector('#wg-next-btn')?.addEventListener('click', () => {
        if (cupMode) {
          if (cupIndex < MODES.length - 1) {
            cupIndex++;
            startRound(MODES[cupIndex].id);
          } else {
            screen = 'cupEnd';
            spawnConfetti();
            renderOverlay();
          }
        } else {
          startRound(activeMode);
        }
      });

      overlayEl.querySelector('#wg-again-btn')?.addEventListener('click', () => {
        startRound(activeMode);
      });

      overlayEl.querySelector('#wg-back-menu-btn')?.addEventListener('click', () => {
        screen = 'menu';
        cupMode = false;
        timerPillEl.classList.add('hidden');
        modeBadgeEl.textContent = 'WEATHER GUYS';
        renderOverlay();
      });
      return;
    }

    if (screen === 'cupEnd') {
      let best = -1;
      for (let i = 0; i < playerCount; i++) best = Math.max(best, trophies[i]);
      const champs = [];
      for (let i = 0; i < playerCount; i++) if (trophies[i] === best) champs.push(i);
      const champTitle = champs.map((idx) => `O${idx + 1} ${PLAYERS[idx].name}`).join(' & ');

      overlayEl.innerHTML = `
        <div class="wg-result-card wg-cup-card">
          <div class="wg-result-icons">${champs.map((idx) => miniGuySvg(PLAYERS[idx].kind, 58)).join('')}</div>
          <h2 class="wg-result-title">ŞAMPİYON: ${champTitle}</h2>
          <p class="wg-result-sub">Karışık Kupa tamamlandı! Toplam ${best} kupa!</p>
          <div class="wg-result-actions">
            <button type="button" class="wg-cup-btn" id="wg-cup-restart">Yeni Kupa</button>
            <button type="button" class="wg-reset-btn" id="wg-cup-menu">Menü</button>
          </div>
        </div>
      `;

      overlayEl.querySelector('#wg-cup-restart')?.addEventListener('click', () => {
        trophies = [0, 0, 0, 0];
        cupMode = true;
        cupIndex = 0;
        renderScoreboard();
        startRound(MODES[0].id);
      });

      overlayEl.querySelector('#wg-cup-menu')?.addEventListener('click', () => {
        screen = 'menu';
        cupMode = false;
        timerPillEl.classList.add('hidden');
        modeBadgeEl.textContent = 'WEATHER GUYS';
        renderOverlay();
      });
    }
  };

  const startRound = (mode: ModeId): void => {
    activeMode = mode;
    screen = 'playing';
    bolts = [];
    orbs = [];
    obstacles = [];
    particles = [];
    winnerIndices = [];
    hazardTimer = 0.85;
    iceShrink = 1;
    roundTimer = mode === 'gunes' ? 25 : mode === 'simsek' || mode === 'buz' ? 40 : 60;

    const cx = worldW / 2;
    const cy = worldH / 2;
    playersState = [];

    for (let i = 0; i < playerCount; i++) {
      const ang = (i / playerCount) * Math.PI * 2 - Math.PI * 0.75;
      const startR = mode === 'buz' ? arenaRadius * 0.45 : arenaRadius * 0.5;
      const laneH = Math.min(82, (worldH - 120) / Math.max(2, playerCount));
      const startLaneY = (worldH - laneH * playerCount) / 2 + laneH * i + laneH / 2;
      playersState.push({
        idx: i,
        x: mode === 'ruzgar' ? 90 : cx + Math.cos(ang) * startR,
        y: mode === 'ruzgar' ? startLaneY : cy + Math.sin(ang) * startR,
        vx: 0,
        vy: 0,
        alive: true,
        isBot: botSlots[i],
        roundScore: 0,
        stunTimer: 0,
        boostTimer: 0,
        invulnTimer: 0,
        bobPhase: i * 1.4,
        lane: i,
        progress: 0,
        dirX: 0,
        dirY: 0,
        touchX: 0,
        touchY: 0,
      });
    }

    if (mode === 'gunes') {
      for (let i = 0; i < 6; i++) spawnOrb('sun');
    } else if (mode === 'ruzgar') {
      generateRaceObstacles();
    }

    const mDef = MODES.find((m) => m.id === mode)!;
    modeBadgeEl.textContent = cupMode ? `KUPA ${cupIndex + 1}/4 · ${mDef.title}` : mDef.title;
    timerPillEl.classList.remove('hidden');
    timerPillEl.textContent = String(Math.ceil(roundTimer));
    buildTouchPads();
    renderScoreboard();
    renderOverlay();
    playTone(580, 0.14);
  };

  const spawnOrb = (kind: 'sun' | 'hail'): void => {
    const pad = 64;
    const x = pad + Math.random() * Math.max(60, worldW - pad * 2);
    const y = kind === 'hail' ? -24 : pad + Math.random() * Math.max(60, worldH - pad * 2);
    orbs.push({
      x,
      y,
      r: kind === 'sun' ? 16 : 15,
      vx: kind === 'hail' ? (Math.random() - 0.5) * 45 : (Math.random() - 0.5) * 32,
      vy: kind === 'hail' ? 150 + Math.random() * 110 : (Math.random() - 0.5) * 32,
      value: 1,
      kind,
      pulse: Math.random() * Math.PI * 2,
    });
  };

  const generateRaceObstacles = (): void => {
    obstacles = [];
    for (let x = 420; x < RACE_LENGTH - 220; x += 220) {
      const yNorm = 0.16 + Math.random() * 0.68;
      const roll = Math.random();
      const kind: RaceObstacle['kind'] = roll < 0.36 ? 'boost' : roll < 0.7 ? 'gust' : 'storm';
      obstacles.push({
        x,
        y: yNorm,
        w: kind === 'boost' ? 64 : 52,
        h: kind === 'boost' ? 42 : 52,
        kind,
      });
    }
  };

  const finishRound = (winners: number[]): void => {
    if (screen !== 'playing') return;
    winnerIndices = winners;
    for (const idx of winners) trophies[idx]++;
    renderScoreboard();
    spawnConfetti();
    playTone(760, 0.22);
    screen = 'roundEnd';
    renderOverlay();
  };

  const readInput = (p: PlayerState): [number, number] => {
    if (p.isBot) return computeBotInput(p);
    const cfg = PLAYERS[p.idx];
    let ix = p.touchX;
    let iy = p.touchY;
    if (keys.has(cfg.left)) ix -= 1;
    if (keys.has(cfg.right)) ix += 1;
    if (keys.has(cfg.up)) iy -= 1;
    if (keys.has(cfg.down)) iy += 1;
    const len = Math.hypot(ix, iy);
    if (len > 1) return [ix / len, iy / len];
    return [ix, iy];
  };

  const computeBotInput = (p: PlayerState): [number, number] => {
    const cx = worldW / 2;
    const cy = worldH / 2;

    if (activeMode === 'simsek') {
      // Dodge closest warning bolt, stay inside arena!
      let ax = 0;
      let ay = 0;
      for (const b of bolts) {
        if (b.warn <= 0 && b.flash <= 0) continue;
        const dx = p.x - b.x;
        const dy = p.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < b.r + 75 && d > 0.1) {
          ax += (dx / d) * 1.4;
          ay += (dy / d) * 1.4;
        }
      }
      const distCenter = Math.hypot(p.x - cx, p.y - cy);
      if (distCenter > arenaRadius * 0.72) {
        ax += (cx - p.x) / distCenter;
        ay += (cy - p.y) / distCenter;
      }
      const l = Math.hypot(ax, ay);
      return l > 0.05 ? [ax / l, ay / l] : [Math.cos(p.bobPhase * 0.5), Math.sin(p.bobPhase * 0.5)];
    }

    if (activeMode === 'gunes') {
      let best: SunOrb | null = null;
      let bestD = Infinity;
      for (const o of orbs) {
        if (o.kind !== 'sun') continue;
        const d = Math.hypot(o.x - p.x, o.y - p.y);
        if (d < bestD) {
          bestD = d;
          best = o;
        }
      }
      if (!best) return [0, 0];
      const dx = best.x - p.x;
      const dy = best.y - p.y;
      const l = Math.hypot(dx, dy);
      return l > 1 ? [dx / l, dy / l] : [0, 0];
    }

    if (activeMode === 'buz') {
      const rNow = arenaRadius * iceShrink;
      const distC = Math.hypot(p.x - cx, p.y - cy);
      if (distC > rNow * 0.62) {
        return [(cx - p.x) / distC, (cy - p.y) / distC];
      }
      // Gently chase nearest rival to bump them!
      let target: PlayerState | null = null;
      let bd = Infinity;
      for (const other of playersState) {
        if (!other.alive || other.idx === p.idx) continue;
        const d = Math.hypot(other.x - p.x, other.y - p.y);
        if (d < bd) {
          bd = d;
          target = other;
        }
      }
      if (!target) return [0, 0];
      return [(target.x - p.x) / Math.max(1, bd), (target.y - p.y) / Math.max(1, bd)];
    }

    // ruzgar race: sprint right, steer toward boosts and away from hazards!
    let sy = 0;
    for (const o of obstacles) {
      const ahead = o.x - p.progress;
      if (ahead > -20 && ahead < 220) {
        const oy = 70 + o.y * (worldH - 140);
        const dy = p.y - oy;
        if (o.kind === 'boost' && Math.abs(dy) < 120) {
          sy -= Math.sign(dy) * 0.7;
        } else if (o.kind !== 'boost' && Math.abs(dy) < 62) {
          sy += dy >= 0 ? 1 : -1;
        }
      }
    }
    return [1, Math.max(-0.9, Math.min(0.9, sy))];
  };

  const updateGame = (dt: number): void => {
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (screen !== 'playing') pt.vy += 120 * dt;
      pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    if (screen !== 'playing') return;

    roundTimer = Math.max(0, roundTimer - dt);
    timerPillEl.textContent = String(Math.ceil(roundTimer));

    const cx = worldW / 2;
    const cy = worldH / 2;

    if (activeMode === 'simsek') {
      hazardTimer -= dt;
      if (hazardTimer <= 0) {
        hazardTimer = Math.max(0.45, 0.95 - (40 - roundTimer) * 0.012);
        const count = roundTimer < 20 ? 2 : 1;
        for (let k = 0; k < count; k++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * (arenaRadius * 0.85);
          bolts.push({
            x: cx + Math.cos(a) * r,
            y: cy + Math.sin(a) * r,
            r: 42 + Math.random() * 14,
            warn: 1.05,
            maxWarn: 1.05,
            flash: 0,
          });
        }
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        p.bobPhase += dt * 7;
        const [ix, iy] = readInput(p);
        const speed = 250;
        p.vx += (ix * speed - p.vx) * Math.min(1, dt * 10);
        p.vy += (iy * speed - p.vy) * Math.min(1, dt * 10);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy);
        const maxD = arenaRadius - 22;
        if (dist > maxD && dist > 0.01) {
          p.x = cx + (dx / dist) * maxD;
          p.y = cy + (dy / dist) * maxD;
        }
      }

      // Friendly bump knockback!
      for (let i = 0; i < playersState.length; i++) {
        const a = playersState[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < playersState.length; j++) {
          const b = playersState[j];
          if (!b.alive) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 42) {
            const nx = dx / d;
            const ny = dy / d;
            const push = (42 - d) * 0.52;
            a.x -= nx * push;
            a.y -= ny * push;
            b.x += nx * push;
            b.y += ny * push;
            a.vx -= nx * 130;
            a.vy -= ny * 130;
            b.vx += nx * 130;
            b.vy += ny * 130;
          }
        }
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        if (b.warn > 0) {
          b.warn -= dt;
          if (b.warn <= 0) {
            b.flash = 0.28;
            spawnBurst(b.x, b.y, '#fde047', 16, 210);
            playTone(210, 0.09);
            for (const p of playersState) {
              if (!p.alive) continue;
              if (Math.hypot(p.x - b.x, p.y - b.y) < b.r + 12) {
                p.alive = false;
                spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 20, 220);
              }
            }
          }
        } else {
          b.flash -= dt;
          if (b.flash <= 0) bolts.splice(i, 1);
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'gunes') {
      hazardTimer -= dt;
      if (hazardTimer <= 0) {
        hazardTimer = 1.05;
        if (orbs.filter((o) => o.kind === 'sun').length < 8) spawnOrb('sun');
        if (Math.random() < 0.72) spawnOrb('hail');
      }

      for (const p of playersState) {
        p.bobPhase += dt * 7;
        if (p.stunTimer > 0) p.stunTimer -= dt;
        const [ix, iy] = readInput(p);
        const speed = p.stunTimer > 0 ? 75 : 270;
        p.vx += (ix * speed - p.vx) * Math.min(1, dt * 11);
        p.vy += (iy * speed - p.vy) * Math.min(1, dt * 11);
        p.x = Math.max(36, Math.min(worldW - 36, p.x + p.vx * dt));
        p.y = Math.max(46, Math.min(worldH - 36, p.y + p.vy * dt));
      }

      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        o.pulse += dt * 5;
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        if (o.kind === 'sun') {
          if (o.x < 36 || o.x > worldW - 36) o.vx *= -1;
          if (o.y < 46 || o.y > worldH - 36) o.vy *= -1;
        } else if (o.y > worldH + 40) {
          orbs.splice(i, 1);
          continue;
        }

        let taken = false;
        for (const p of playersState) {
          if (Math.hypot(p.x - o.x, p.y - o.y) < o.r + 22) {
            if (o.kind === 'sun') {
              p.roundScore += o.value;
              spawnBurst(o.x, o.y, '#fde047', 12, 160);
              playTone(640 + p.roundScore * 20, 0.06);
              taken = true;
              break;
            } else if (p.stunTimer <= 0) {
              p.stunTimer = 1.05;
              spawnBurst(p.x, p.y, '#bae6fd', 12, 140);
              playTone(250, 0.08);
              taken = true;
              break;
            }
          }
        }
        if (taken) orbs.splice(i, 1);
      }

      if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'buz') {
      iceShrink = Math.max(0.42, 1 - (40 - roundTimer) * 0.015);
      const rNow = arenaRadius * iceShrink;

      for (const p of playersState) {
        if (!p.alive) continue;
        p.bobPhase += dt * 7;
        const [ix, iy] = readInput(p);
        // Slippery ice physics!
        p.vx += ix * 440 * dt;
        p.vy += iy * 440 * dt;
        p.vx *= Math.pow(0.24, dt);
        p.vy *= Math.pow(0.24, dt);
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 370) {
          p.vx = (p.vx / sp) * 370;
          p.vy = (p.vy / sp) * 370;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Strong elastic ice bumping!
      for (let i = 0; i < playersState.length; i++) {
        const a = playersState[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < playersState.length; j++) {
          const b = playersState[j];
          if (!b.alive) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 46) {
            const nx = dx / d;
            const ny = dy / d;
            const overlap = (46 - d) * 0.55;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            const relVx = a.vx - b.vx;
            const relVy = a.vy - b.vy;
            const imp = Math.max(210, relVx * nx + relVy * ny + 180);
            a.vx -= nx * imp * 0.65;
            a.vy -= ny * imp * 0.65;
            b.vx += nx * imp * 0.65;
            b.vy += ny * imp * 0.65;
            spawnBurst((a.x + b.x) / 2, (a.y + b.y) / 2, '#e0f2fe', 8, 120);
            playTone(340, 0.06);
          }
        }
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        if (Math.hypot(p.x - cx, p.y - cy) > rNow + 14) {
          p.alive = false;
          spawnBurst(p.x, p.y, '#7dd3fc', 22, 220);
          playTone(190, 0.1);
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'ruzgar') {
      let winnerList: number[] = [];
      for (const p of playersState) {
        p.bobPhase += dt * 10;
        if (p.stunTimer > 0) p.stunTimer -= dt;
        if (p.boostTimer > 0) p.boostTimer -= dt;
        const [ix, iy] = readInput(p);
        const baseSpeed = p.stunTimer > 0 ? 115 : p.boostTimer > 0 ? 410 : 255;
        const forward = ix > -0.2 ? 1 : 0.45;
        p.progress += baseSpeed * forward * dt;
        p.y = Math.max(54, Math.min(worldH - 54, p.y + iy * 250 * dt));

        for (const o of obstacles) {
          const oy = 70 + o.y * (worldH - 140);
          if (Math.abs(p.progress - o.x) < o.w * 0.52 && Math.abs(p.y - oy) < o.h * 0.55) {
            if (o.kind === 'boost' && p.boostTimer <= 0.1) {
              p.boostTimer = 0.85;
              spawnBurst(p.x + 12, p.y, '#34d399', 10, 140);
              playTone(720, 0.06);
            } else if (o.kind !== 'boost' && p.stunTimer <= 0) {
              p.stunTimer = 0.65;
              spawnBurst(p.x, p.y, '#94a3b8', 10, 120);
              playTone(230, 0.07);
            }
          }
        }
        if (p.progress >= RACE_LENGTH) winnerList.push(p.idx);
      }
      if (winnerList.length > 0) {
        finishRound(winnerList);
      } else if (roundTimer <= 0) {
        let bestP = -1;
        for (const p of playersState) bestP = Math.max(bestP, p.progress);
        finishRound(playersState.filter((p) => p.progress >= bestP - 10).map((p) => p.idx));
      }
    }
  };

  const drawWeatherGuy = (p: PlayerState, drawX: number, drawY: number): void => {
    const cfg = PLAYERS[p.idx];
    const bob = Math.sin(p.bobPhase) * 3;
    const r = 20;

    ctx.save();
    ctx.translate(drawX, drawY + bob);

    // Shadow
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 22 - bob, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Boost halo
    if (p.boostTimer > 0) {
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (p.stunTimer > 0) {
      ctx.globalAlpha = 0.72;
    }

    if (cfg.kind === 'sun') {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + p.bobPhase * 0.12;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (r + 1), Math.sin(a) * (r + 1));
        ctx.lineTo(Math.cos(a) * (r + 9), Math.sin(a) * (r + 9));
        ctx.stroke();
      }
      ctx.fillStyle = cfg.color;
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (cfg.kind === 'cloud') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-10, 4, 12, 0, Math.PI * 2);
      ctx.arc(10, 4, 12, 0, Math.PI * 2);
      ctx.arc(0, -6, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-8, 4, 10, 0, Math.PI * 2);
      ctx.arc(8, 4, 10, 0, Math.PI * 2);
      ctx.arc(0, -5, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.kind === 'rain') {
      ctx.fillStyle = cfg.color;
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.bezierCurveTo(22, -4, 24, 20, 0, 20);
      ctx.bezierCurveTo(-24, 20, -22, -4, 0, -24);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = cfg.color;
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, r + 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(4, -14);
      ctx.lineTo(-8, 2);
      ctx.lineTo(0, 2);
      ctx.lineTo(-4, 14);
      ctx.lineTo(10, -2);
      ctx.lineTo(1, -2);
      ctx.closePath();
      ctx.fill();
    }

    // Happy eyes & smile
    if (cfg.kind !== 'bolt') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-6, -2, 3, 0, Math.PI * 2);
      ctx.arc(6, -2, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 3, 6, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }

    // Player tag chip above head
    ctx.fillStyle = 'rgba(15,23,42,0.82)';
    ctx.beginPath();
    ctx.roundRect(-16, -38, 32, 14, 7);
    ctx.fill();
    ctx.fillStyle = cfg.color;
    ctx.font = '900 9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.isBot ? 'BOT' : `O${p.idx + 1}`, 0, -31);

    // Live score chip for Sun Catch mode
    if (activeMode === 'gunes') {
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 12px system-ui, sans-serif';
      ctx.fillText(String(p.roundScore), 0, 34);
    }

    ctx.restore();
  };

  const drawScene = (): void => {
    const cx = worldW / 2;
    const cy = worldH / 2;

    if (activeMode === 'simsek') {
      const g = ctx.createLinearGradient(0, 0, 0, worldH);
      g.addColorStop(0, '#0f172a');
      g.addColorStop(1, '#312e81');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, worldW, worldH);

      // Floating sky arena
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(cx, cy + 16, arenaRadius + 10, 0, Math.PI * 2);
      ctx.fill();
      const ag = ctx.createRadialGradient(cx, cy - 20, 20, cx, cy, arenaRadius);
      ag.addColorStop(0, '#64748b');
      ag.addColorStop(1, '#1e293b');
      ctx.fillStyle = ag;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, arenaRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Lightning hazard rings & bolts
      for (const b of bolts) {
        if (b.warn > 0) {
          const p = 1 - b.warn / b.maxWarn;
          ctx.fillStyle = `rgba(253,224,71,${0.18 + p * 0.34})`;
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * p, 0, Math.PI * 2);
          ctx.stroke();
        } else if (b.flash > 0) {
          ctx.fillStyle = 'rgba(254,249,195,0.88)';
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * 1.12, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(b.x + 8, 0);
          ctx.lineTo(b.x - 16, b.y * 0.45);
          ctx.lineTo(b.x + 12, b.y * 0.65);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    } else if (activeMode === 'gunes') {
      const g = ctx.createLinearGradient(0, 0, 0, worldH);
      g.addColorStop(0, '#38bdf8');
      g.addColorStop(0.5, '#bbf7d0');
      g.addColorStop(1, '#4ade80');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, worldW, worldH);

      for (const o of orbs) {
        const s = 1 + Math.sin(o.pulse) * 0.12;
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.scale(s, s);
        if (o.kind === 'sun') {
          ctx.fillStyle = '#fde047';
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, o.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath();
          ctx.arc(-4, -4, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#e0f2fe';
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, -o.r);
          ctx.lineTo(o.r, 0);
          ctx.lineTo(0, o.r);
          ctx.lineTo(-o.r, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    } else if (activeMode === 'buz') {
      const g = ctx.createLinearGradient(0, 0, 0, worldH);
      g.addColorStop(0, '#0c4a6e');
      g.addColorStop(1, '#0284c7');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, worldW, worldH);

      const rNow = arenaRadius * iceShrink;
      ctx.fillStyle = '#0369a1';
      ctx.beginPath();
      ctx.arc(cx, cy + 16, rNow + 6, 0, Math.PI * 2);
      ctx.fill();
      const ig = ctx.createRadialGradient(cx - 30, cy - 30, 18, cx, cy, rNow);
      ig.addColorStop(0, '#f0f9ff');
      ig.addColorStop(0.6, '#bae6fd');
      ig.addColorStop(1, '#38bdf8');
      ctx.fillStyle = ig;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, cy, rNow, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Rüzgar Yarışı scrolling sky track!
      const g = ctx.createLinearGradient(0, 0, 0, worldH);
      g.addColorStop(0, '#0284c7');
      g.addColorStop(0.5, '#38bdf8');
      g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, worldW, worldH);

      let camX = 0;
      for (const p of playersState) camX = Math.max(camX, p.progress - worldW * 0.42);
      camX = Math.max(0, Math.min(RACE_LENGTH - worldW + 140, camX));

      // Speed lane lines
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 3;
      ctx.setLineDash([28, 28]);
      ctx.lineDashOffset = camX % 56;
      for (let i = 1; i < playerCount; i++) {
        const y = (worldH / playerCount) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(worldW, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Rainbow finish line!
      const fx = RACE_LENGTH - camX;
      if (fx > -40 && fx < worldW + 60) {
        const bands = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
        bands.forEach((col, bi) => {
          ctx.fillStyle = col;
          ctx.fillRect(fx + bi * 6, 0, 6, worldH);
        });
      }

      // Obstacles & speed pads
      for (const o of obstacles) {
        const ox = o.x - camX;
        if (ox < -80 || ox > worldW + 80) continue;
        const oy = 70 + o.y * (worldH - 140);
        if (o.kind === 'boost') {
          ctx.fillStyle = '#10b981';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(ox - o.w / 2, oy - o.h / 2, o.w, o.h, 12);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(ox - 12, oy - 10);
          ctx.lineTo(ox + 2, oy);
          ctx.lineTo(ox - 12, oy + 10);
          ctx.moveTo(ox + 2, oy - 10);
          ctx.lineTo(ox + 16, oy);
          ctx.lineTo(ox + 2, oy + 10);
          ctx.stroke();
        } else {
          ctx.fillStyle = o.kind === 'storm' ? '#334155' : 'rgba(226,232,240,0.88)';
          ctx.strokeStyle = o.kind === 'storm' ? '#fde047' : '#0284c7';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(ox, oy, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Draw race players relative to camera
      for (const p of playersState) {
        drawWeatherGuy(p, p.progress - camX + 60, p.y);
      }
      drawParticles();
      return;
    }

    // Draw arena players
    for (const p of playersState) {
      if (!p.alive && (activeMode === 'simsek' || activeMode === 'buz')) continue;
      drawWeatherGuy(p, p.x, p.y);
    }

    drawParticles();
  };

  const drawParticles = (): void => {
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const loop = (ts: number): void => {
    if (!alive) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTime) / 1000 || 0.016));
    lastTime = ts;
    updateGame(dt);
    drawScene();
    rafId = requestAnimationFrame(loop);
  };

  // Global event listeners
  const onKeyDown = (e: KeyboardEvent) => {
    if (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)
    ) {
      e.preventDefault();
    }
    keys.add(e.code);
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  const onResize = () => resizeCanvas();

  btnMenu.addEventListener('click', () => {
    screen = 'menu';
    cupMode = false;
    timerPillEl.classList.add('hidden');
    modeBadgeEl.textContent = 'WEATHER GUYS';
    renderOverlay();
  });

  btnPads.addEventListener('click', () => {
    touchPadsOpen = !touchPadsOpen;
    buildTouchPads();
    playTone(460, 0.07);
  });

  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', onResize);

  resizeCanvas();
  renderScoreboard();
  renderOverlay();
  lastTime = performance.now();
  rafId = requestAnimationFrame(loop);

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', onResize);
    root.remove();
  };
}
