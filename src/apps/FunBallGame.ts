interface PlatformDef {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'grass' | 'stone' | 'bridge';
}

interface MoverDef {
  x: number;
  y: number;
  w: number;
  h: number;
  dx: number;
  dy: number;
  speed: number;
}

interface SpringDef {
  x: number;
  y: number;
  w: number;
  power: number;
}

interface CrateDef {
  x: number;
  y: number;
  size: number;
}

interface SpikeDef {
  x: number;
  y: number;
  w: number;
}

interface WaterDef {
  x: number;
  y: number;
  w: number;
}

interface EnemyDef {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  speed: number;
  size: number;
  isBoss?: boolean;
}

interface StarDef {
  x: number;
  y: number;
}

interface LevelDef {
  id: number;
  name: string;
  skyTop: string;
  skyBottom: string;
  hillColor: string;
  worldWidth: number;
  spawnX: number;
  spawnY: number;
  checkpointX: number;
  checkpointY: number;
  goalX: number;
  goalY: number;
  platforms: PlatformDef[];
  movers: MoverDef[];
  springs: SpringDef[];
  crates: CrateDef[];
  spikes: SpikeDef[];
  waters: WaterDef[];
  enemies: EnemyDef[];
  stars: StarDef[];
}

interface ActiveMover extends MoverDef {
  baseX: number;
  baseY: number;
  prevX: number;
  prevY: number;
  phase: number;
}

interface ActiveCrate {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

interface ActiveSpring extends SpringDef {
  animT: number;
}

interface ActiveEnemy {
  x: number;
  y: number;
  vy: number;
  minX: number;
  maxX: number;
  dir: number;
  speed: number;
  size: number;
  isBoss: boolean;
  hp: number;
  maxHp: number;
  alive: boolean;
  hopTimer: number;
  flashUntil: number;
  rollPhase: number;
  baseAngle: number;
  thudSquash: number;
}

interface ActiveStar {
  x: number;
  y: number;
  collected: boolean;
  bobOffset: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  text?: string;
}

interface FunBallSave {
  unlockedLevel: number;
  levelStars: Record<number, number>;
}

const SAVE_KEY = 'funball_save_v1';
const VIEW_H = 720;
const BALL_R = 22;

const LEVELS: LevelDef[] = [
  {
    id: 1,
    name: '1. Yeşil Çayır',
    skyTop: '#0284c7',
    skyBottom: '#bae6fd',
    hillColor: '#65a30d',
    worldWidth: 2700,
    spawnX: 90,
    spawnY: 500,
    checkpointX: 1410,
    checkpointY: 550,
    goalX: 2560,
    goalY: 550,
    platforms: [
      { x: 0, y: 550, w: 620, h: 190, kind: 'grass' },
      { x: 430, y: 465, w: 120, h: 28, kind: 'bridge' },
      { x: 700, y: 550, w: 460, h: 190, kind: 'grass' },
      { x: 1030, y: 440, w: 140, h: 28, kind: 'bridge' },
      { x: 1240, y: 550, w: 540, h: 190, kind: 'grass' },
      { x: 1870, y: 490, w: 220, h: 250, kind: 'grass' },
      { x: 2170, y: 550, w: 530, h: 190, kind: 'grass' },
    ],
    movers: [],
    springs: [{ x: 1680, y: 550, w: 56, power: 820 }],
    crates: [{ x: 340, y: 494, size: 52 }],
    spikes: [],
    waters: [
      { x: 620, y: 590, w: 80 },
      { x: 1160, y: 590, w: 80 },
      { x: 1780, y: 590, w: 90 },
      { x: 2090, y: 590, w: 80 },
    ],
    enemies: [
      { x: 840, y: 510, minX: 720, maxX: 1090, speed: 105, size: 38 },
      { x: 2300, y: 510, minX: 2190, maxX: 2470, speed: 120, size: 38 },
    ],
    stars: [
      { x: 490, y: 410 },
      { x: 1100, y: 385 },
      { x: 1980, y: 420 },
    ],
  },
  {
    id: 2,
    name: '2. Zıplayan Yaylar',
    skyTop: '#0369a1',
    skyBottom: '#dbeafe',
    hillColor: '#4d7c0f',
    worldWidth: 2950,
    spawnX: 90,
    spawnY: 500,
    checkpointX: 1520,
    checkpointY: 520,
    goalX: 2820,
    goalY: 550,
    platforms: [
      { x: 0, y: 550, w: 520, h: 190, kind: 'grass' },
      { x: 600, y: 430, w: 340, h: 310, kind: 'grass' },
      { x: 1040, y: 550, w: 300, h: 190, kind: 'grass' },
      { x: 1440, y: 520, w: 460, h: 220, kind: 'grass' },
      { x: 2160, y: 420, w: 230, h: 320, kind: 'grass' },
      { x: 2490, y: 550, w: 460, h: 190, kind: 'grass' },
    ],
    movers: [{ x: 1930, y: 470, w: 150, h: 26, dx: 180, dy: 0, speed: 1.8 }],
    springs: [
      { x: 420, y: 550, w: 56, power: 860 },
      { x: 1790, y: 520, w: 56, power: 840 },
    ],
    crates: [{ x: 1560, y: 466, size: 52 }],
    spikes: [{ x: 1150, y: 550, w: 68 }],
    waters: [
      { x: 520, y: 590, w: 80 },
      { x: 940, y: 590, w: 100 },
      { x: 1340, y: 590, w: 100 },
      { x: 1900, y: 590, w: 260 },
      { x: 2390, y: 590, w: 100 },
    ],
    enemies: [
      { x: 740, y: 390, minX: 620, maxX: 900, speed: 120, size: 38 },
      { x: 2620, y: 510, minX: 2510, maxX: 2740, speed: 135, size: 40 },
    ],
    stars: [
      { x: 450, y: 310 },
      { x: 1184, y: 430 },
      { x: 2275, y: 350 },
    ],
  },
  {
    id: 3,
    name: '3. Göl ve Köprü',
    skyTop: '#0e7490',
    skyBottom: '#cffafe',
    hillColor: '#15803d',
    worldWidth: 3100,
    spawnX: 90,
    spawnY: 500,
    checkpointX: 1620,
    checkpointY: 520,
    goalX: 2960,
    goalY: 520,
    platforms: [
      { x: 0, y: 550, w: 460, h: 190, kind: 'grass' },
      { x: 860, y: 520, w: 320, h: 220, kind: 'grass' },
      { x: 1240, y: 430, w: 170, h: 28, kind: 'bridge' },
      { x: 1510, y: 520, w: 480, h: 220, kind: 'grass' },
      { x: 2380, y: 520, w: 720, h: 220, kind: 'grass' },
    ],
    movers: [
      { x: 510, y: 530, w: 150, h: 26, dx: 220, dy: 0, speed: 2.0 },
      { x: 2040, y: 495, w: 160, h: 26, dx: 200, dy: -45, speed: 1.9 },
    ],
    springs: [{ x: 1890, y: 520, w: 56, power: 830 }],
    crates: [{ x: 2470, y: 466, size: 52 }],
    spikes: [
      { x: 1690, y: 520, w: 68 },
      { x: 2560, y: 520, w: 72 },
    ],
    waters: [
      { x: 460, y: 590, w: 400 },
      { x: 1180, y: 590, w: 330 },
      { x: 1990, y: 590, w: 390 },
    ],
    enemies: [
      { x: 960, y: 480, minX: 880, maxX: 1130, speed: 125, size: 38 },
      { x: 2740, y: 480, minX: 2660, maxX: 2890, speed: 145, size: 40 },
    ],
    stars: [
      { x: 670, y: 420 },
      { x: 1325, y: 365 },
      { x: 2150, y: 365 },
    ],
  },
  {
    id: 4,
    name: '4. Gün Batımı Vadisi',
    skyTop: '#9a3412',
    skyBottom: '#fed7aa',
    hillColor: '#b45309',
    worldWidth: 3250,
    spawnX: 90,
    spawnY: 500,
    checkpointX: 1700,
    checkpointY: 500,
    goalX: 3110,
    goalY: 530,
    platforms: [
      { x: 0, y: 550, w: 480, h: 190, kind: 'stone' },
      { x: 560, y: 435, w: 220, h: 305, kind: 'stone' },
      { x: 890, y: 350, w: 210, h: 30, kind: 'bridge' },
      { x: 1180, y: 500, w: 360, h: 240, kind: 'stone' },
      { x: 1630, y: 500, w: 460, h: 240, kind: 'stone' },
      { x: 2470, y: 450, w: 230, h: 290, kind: 'stone' },
      { x: 2780, y: 530, w: 470, h: 210, kind: 'stone' },
    ],
    movers: [{ x: 2140, y: 475, w: 160, h: 26, dx: 200, dy: 0, speed: 2.2 }],
    springs: [
      { x: 390, y: 550, w: 56, power: 860 },
      { x: 700, y: 435, w: 56, power: 780 },
      { x: 1990, y: 500, w: 56, power: 840 },
    ],
    crates: [{ x: 1270, y: 446, size: 52 }],
    spikes: [
      { x: 1350, y: 500, w: 72 },
      { x: 1810, y: 500, w: 72 },
    ],
    waters: [
      { x: 480, y: 590, w: 80 },
      { x: 780, y: 590, w: 400 },
      { x: 1540, y: 590, w: 90 },
      { x: 2090, y: 590, w: 380 },
      { x: 2700, y: 590, w: 80 },
    ],
    enemies: [
      { x: 960, y: 310, minX: 905, maxX: 1060, speed: 115, size: 36 },
      { x: 2560, y: 410, minX: 2490, maxX: 2655, speed: 130, size: 38 },
      { x: 2920, y: 490, minX: 2810, maxX: 3040, speed: 150, size: 40 },
    ],
    stars: [
      { x: 995, y: 270 },
      { x: 1845, y: 390 },
      { x: 2585, y: 335 },
    ],
  },
  {
    id: 5,
    name: '5. Kara Kare Patronu',
    skyTop: '#312e81',
    skyBottom: '#fbcfe8',
    hillColor: '#7e22ce',
    worldWidth: 2750,
    spawnX: 90,
    spawnY: 500,
    checkpointX: 1320,
    checkpointY: 540,
    goalX: 2600,
    goalY: 540,
    platforms: [
      { x: 0, y: 550, w: 500, h: 190, kind: 'stone' },
      { x: 590, y: 470, w: 280, h: 270, kind: 'stone' },
      { x: 960, y: 540, w: 260, h: 200, kind: 'stone' },
      { x: 1260, y: 540, w: 1490, h: 200, kind: 'stone' },
    ],
    movers: [],
    springs: [
      { x: 1500, y: 540, w: 58, power: 880 },
      { x: 2340, y: 540, w: 58, power: 880 },
    ],
    crates: [{ x: 350, y: 496, size: 52 }],
    spikes: [{ x: 1060, y: 540, w: 68 }],
    waters: [
      { x: 500, y: 590, w: 90 },
      { x: 870, y: 590, w: 90 },
      { x: 1220, y: 590, w: 40 },
    ],
    enemies: [
      { x: 690, y: 430, minX: 610, maxX: 825, speed: 125, size: 38 },
      { x: 1920, y: 455, minX: 1590, maxX: 2240, speed: 165, size: 84, isBoss: true },
    ],
    stars: [
      { x: 730, y: 360 },
      { x: 1530, y: 320 },
      { x: 1930, y: 290 },
    ],
  },
];

function loadSave(): FunBallSave {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { unlockedLevel: 1, levelStars: {} };
    const parsed = JSON.parse(raw) as Partial<FunBallSave>;
    const unlocked =
      typeof parsed.unlockedLevel === 'number' && parsed.unlockedLevel >= 1
        ? Math.min(LEVELS.length, Math.floor(parsed.unlockedLevel))
        : 1;
    const stars: Record<number, number> = {};
    if (parsed.levelStars && typeof parsed.levelStars === 'object') {
      for (const lv of LEVELS) {
        const val = Number((parsed.levelStars as Record<string, unknown>)[String(lv.id)]);
        if (Number.isFinite(val) && val >= 0) stars[lv.id] = Math.min(3, Math.floor(val));
      }
    }
    return { unlockedLevel: unlocked, levelStars: stars };
  } catch {
    return { unlockedLevel: 1, levelStars: {} };
  }
}

function writeSave(save: FunBallSave): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // ignore storage errors
  }
}

const MAX_HEARTS = 5;

function computeSquareTilt(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped < 0.62) {
    const u = clamped / 0.62;
    return Math.pow(u, 1.85) * 0.52;
  }
  const v = (clamped - 0.62) / 0.38;
  return 0.52 + (1 - Math.pow(1 - v, 2.2)) * 0.48;
}

/**
 * Mounts the fullscreen Red Ball-inspired Fun-Ball rolling & jumping platformer.
 */
export function mountFunBallGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let save = loadSave();

  const stage = document.createElement('div');
  stage.className = 'fb-stage';

  const canvas = document.createElement('canvas');
  canvas.className = 'fb-canvas';
  const ctx = canvas.getContext('2d')!;

  // Top-left HUD
  const hud = document.createElement('div');
  hud.className = 'fb-hud hidden';
  const hudLevel = document.createElement('div');
  hudLevel.className = 'fb-pill';
  const hudHealthBox = document.createElement('div');
  hudHealthBox.className = 'fb-health-bar-box hidden';
  const hudHpTop = document.createElement('div');
  hudHpTop.className = 'fb-hp-top';
  const hudHeartsIcons = document.createElement('span');
  hudHeartsIcons.className = 'fb-hp-hearts';
  const hudHeartsNum = document.createElement('span');
  hudHeartsNum.className = 'fb-hp-num';
  hudHpTop.append(hudHeartsIcons, hudHeartsNum);

  const hudHpTrack = document.createElement('div');
  hudHpTrack.className = 'fb-hp-track';
  const hudHpFill = document.createElement('div');
  hudHpFill.className = 'fb-hp-fill';
  const hudHpTicks = document.createElement('div');
  hudHpTicks.className = 'fb-hp-ticks';
  for (let i = 0; i < MAX_HEARTS; i++) {
    const seg = document.createElement('span');
    seg.className = 'fb-hp-seg';
    hudHpTicks.appendChild(seg);
  }
  hudHpTrack.append(hudHpFill, hudHpTicks);
  hudHealthBox.append(hudHpTop, hudHpTrack);

  const hudStars = document.createElement('div');
  hudStars.className = 'fb-pill';
  const btnRestart = document.createElement('button');
  btnRestart.type = 'button';
  btnRestart.className = 'fb-hud-btn';
  btnRestart.textContent = 'Baştan';
  const btnMenu = document.createElement('button');
  btnMenu.type = 'button';
  btnMenu.className = 'fb-hud-btn';
  btnMenu.textContent = 'Bölümler';
  hud.append(hudLevel, hudStars, btnRestart, btnMenu);

  // On-screen touch / mouse buttons for kids without keyboard
  const touchBar = document.createElement('div');
  touchBar.className = 'fb-touch-bar hidden';
  const touchMoveGroup = document.createElement('div');
  touchMoveGroup.className = 'fb-touch-group';
  const btnLeft = document.createElement('button');
  btnLeft.type = 'button';
  btnLeft.className = 'fb-touch-btn';
  btnLeft.textContent = '◀';
  const btnRight = document.createElement('button');
  btnRight.type = 'button';
  btnRight.className = 'fb-touch-btn';
  btnRight.textContent = '▶';
  touchMoveGroup.append(btnLeft, btnRight);

  const btnJump = document.createElement('button');
  btnJump.type = 'button';
  btnJump.className = 'fb-touch-btn fb-jump-btn';
  btnJump.textContent = '⬆ Zıpla';
  touchBar.append(touchMoveGroup, btnJump);

  // Start / Level Select Overlay
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fb-overlay';
  const heroRow = document.createElement('div');
  heroRow.className = 'fb-title-row';
  const heroLogo = document.createElement('img');
  heroLogo.src = './fun-ball-icon.svg';
  heroLogo.alt = 'Fun-Ball';
  heroLogo.className = 'fb-logo';
  const titleWrap = document.createElement('div');
  const titleH1 = document.createElement('h1');
  titleH1.className = 'fb-title';
  titleH1.textContent = 'FUN-BALL';
  const titleSub = document.createElement('div');
  titleSub.className = 'fb-subtitle';
  titleSub.textContent = 'Mavi Kral Topu · Zıpla, Yuvarlan ve Kara Kareleri Ez!';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(heroLogo, titleWrap);

  const levelGrid = document.createElement('div');
  levelGrid.className = 'fb-level-grid';
  const hintDiv = document.createElement('div');
  hintDiv.className = 'fb-hint';
  hintDiv.textContent = 'Ok Tuşları / A-D-W-Boşluk veya alttaki ◀ ▶ Zıpla tuşlarıyla oyna!';
  startOverlay.append(heroRow, levelGrid, hintDiv);

  // End Overlay (Win or Retry)
  const endOverlay = document.createElement('div');
  endOverlay.className = 'fb-overlay hidden';
  const endCard = document.createElement('div');
  endCard.className = 'fb-end-card';
  const endTitle = document.createElement('h2');
  endTitle.className = 'fb-end-title';
  const endSub = document.createElement('div');
  endSub.className = 'fb-end-sub';
  const endBtnRow = document.createElement('div');
  endBtnRow.className = 'fb-end-btns';
  const btnNextOrRetry = document.createElement('button');
  btnNextOrRetry.type = 'button';
  btnNextOrRetry.className = 'fb-play-btn';
  const btnEndLevels = document.createElement('button');
  btnEndLevels.type = 'button';
  btnEndLevels.className = 'fb-sec-btn';
  btnEndLevels.textContent = 'Bölüm Seç';
  endBtnRow.append(btnNextOrRetry, btnEndLevels);
  endCard.append(endTitle, endSub, endBtnRow);
  endOverlay.appendChild(endCard);

  stage.append(canvas, hud, hudHealthBox, touchBar, startOverlay, endOverlay);
  container.appendChild(stage);

  let screenW = 1000;
  let screenH = 700;
  let dpr = 1;

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    screenW = rect.width;
    screenH = rect.height;
    canvas.width = Math.round(screenW * dpr);
    canvas.height = Math.round(screenH * dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  // Game State
  let mode: 'menu' | 'playing' | 'won' | 'lost' = 'menu';
  let currentLevel = LEVELS[0];
  let ballX = 90;
  let ballY = 500;
  let ballVx = 0;
  let ballVy = 0;
  let ballAngle = 0;
  let squashY = 1;
  let hearts = 5;
  let invulnUntil = 0;
  let coyoteTimer = 0;
  let jumpBuffer = 0;
  let grounded = false;
  let standingMover: ActiveMover | null = null;
  let checkpointActive = false;
  let respawnX = 90;
  let respawnY = 500;
  let collectedStars = 0;
  let camX = 0;

  let movers: ActiveMover[] = [];
  let crates: ActiveCrate[] = [];
  let springs: ActiveSpring[] = [];
  let enemies: ActiveEnemy[] = [];
  let stars: ActiveStar[] = [];
  const particles: Particle[] = [];

  const keys = new Set<string>();
  let holdLeft = false;
  let holdRight = false;
  let holdJump = false;

  const spawnBurst = (x: number, y: number, color: string, count: number, text?: string) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 70 + Math.random() * 140;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
        size: 4 + Math.random() * 4,
        color,
      });
    }
    if (text) {
      particles.push({
        x,
        y: y - 14,
        vx: 0,
        vy: -55,
        life: 1.0,
        maxLife: 1.0,
        size: 18,
        color,
        text,
      });
    }
  };

  const renderLevelGrid = () => {
    levelGrid.innerHTML = '';
    for (const lv of LEVELS) {
      const unlocked = lv.id <= save.unlockedLevel;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `fb-level-card${unlocked ? ' unlocked' : ' locked'}`;
      card.disabled = !unlocked;

      const t = document.createElement('div');
      t.className = 'fb-level-title';
      t.textContent = lv.name;

      const stCount = save.levelStars[lv.id] ?? 0;
      const st = document.createElement('div');
      st.className = 'fb-level-stars';
      st.textContent = unlocked
        ? '⭐'.repeat(stCount) + '☆'.repeat(3 - stCount)
        : '🔒 Kilitli';

      card.append(t, st);
      card.addEventListener('click', () => startLevel(lv.id));
      levelGrid.appendChild(card);
    }
  };

  const syncHud = () => {
    hud.classList.toggle('hidden', mode !== 'playing');
    hudHealthBox.classList.toggle('hidden', mode !== 'playing');
    touchBar.classList.toggle('hidden', mode !== 'playing');
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    endOverlay.classList.toggle('hidden', mode !== 'won' && mode !== 'lost');

    hudLevel.textContent = currentLevel.name;
    const clampedHearts = Math.max(0, Math.min(MAX_HEARTS, hearts));
    hudHeartsIcons.textContent = '❤️'.repeat(clampedHearts) + '🤍'.repeat(MAX_HEARTS - clampedHearts);
    hudHeartsNum.textContent = `Can: ${clampedHearts}/${MAX_HEARTS}`;
    hudHpFill.style.width = `${(clampedHearts / MAX_HEARTS) * 100}%`;
    hudHpFill.dataset.level = clampedHearts >= 4 ? 'high' : clampedHearts >= 2 ? 'mid' : 'low';
    hudStars.textContent = `⭐ ${collectedStars}/3`;
  };

  const startLevel = (levelId: number) => {
    currentLevel = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    ballX = currentLevel.spawnX;
    ballY = currentLevel.spawnY;
    ballVx = 0;
    ballVy = 0;
    ballAngle = 0;
    squashY = 1;
    hearts = MAX_HEARTS;
    invulnUntil = Date.now() + 800;
    coyoteTimer = 0;
    jumpBuffer = 0;
    grounded = false;
    standingMover = null;
    checkpointActive = false;
    respawnX = currentLevel.spawnX;
    respawnY = currentLevel.spawnY;
    collectedStars = 0;
    camX = 0;

    movers = currentLevel.movers.map((m) => ({
      ...m,
      baseX: m.x,
      baseY: m.y,
      prevX: m.x,
      prevY: m.y,
      phase: 0,
    }));
    crates = currentLevel.crates.map((c) => ({ ...c, vx: 0, vy: 0 }));
    springs = currentLevel.springs.map((s) => ({ ...s, animT: 0 }));
    enemies = currentLevel.enemies.map((e, idx) => ({
      x: e.x,
      y: e.y,
      vy: 0,
      minX: e.minX,
      maxX: e.maxX,
      dir: 1,
      speed: e.speed,
      size: e.size,
      isBoss: Boolean(e.isBoss),
      hp: e.isBoss ? 4 : 1,
      maxHp: e.isBoss ? 4 : 1,
      alive: true,
      hopTimer: 1.5,
      flashUntil: 0,
      rollPhase: (idx * 0.37) % 1,
      baseAngle: 0,
      thudSquash: 1,
    }));
    stars = currentLevel.stars.map((s, idx) => ({
      x: s.x,
      y: s.y,
      collected: false,
      bobOffset: idx * 1.3,
    }));
    particles.length = 0;

    mode = 'playing';
    playNote(523.25, 0.16);
    syncHud();
  };

  const winLevel = () => {
    mode = 'won';
    if (currentLevel.id >= save.unlockedLevel && currentLevel.id < LEVELS.length) {
      save.unlockedLevel = currentLevel.id + 1;
    }
    const prevBest = save.levelStars[currentLevel.id] ?? 0;
    if (collectedStars > prevBest) {
      save.levelStars[currentLevel.id] = collectedStars;
    }
    writeSave(save);

    const isFinal = currentLevel.id === LEVELS.length;
    endTitle.textContent = isFinal ? '🏆 TEBRİKLER, OYUNU BİTİRDİN!' : '🎉 BÖLÜM TAMAMLANDI!';
    endSub.textContent = `${currentLevel.name} · Topladığın Yıldız: ${'⭐'.repeat(collectedStars)} (${collectedStars}/3)`;
    btnNextOrRetry.textContent = isFinal ? 'Baştan Oyna' : 'Sonraki Bölüm ▶';
    playNote(783.99, 0.28);
    syncHud();
  };

  const loseLevel = () => {
    mode = 'lost';
    endTitle.textContent = '💥 Canların Bitti!';
    endSub.textContent = `${currentLevel.name} bölümünü tekrar deneyebilirsin!`;
    btnNextOrRetry.textContent = 'Tekrar Dene 🔄';
    playNote(220, 0.28);
    syncHud();
  };

  const hurtPlayer = (now: number, fallReset: boolean) => {
    if (!fallReset && now < invulnUntil) return;
    hearts -= 1;
    invulnUntil = now + 1500;
    playNote(196, 0.2);
    spawnBurst(ballX, ballY, '#fef08a', 0, '-1 ❤️');
    syncHud();
    if (hearts <= 0) {
      loseLevel();
      return;
    }
    if (fallReset) {
      ballX = respawnX;
      ballY = respawnY;
      ballVx = 0;
      ballVy = 0;
    } else {
      ballVy = -380;
    }
  };

  btnRestart.addEventListener('click', () => startLevel(currentLevel.id));
  btnMenu.addEventListener('click', () => {
    mode = 'menu';
    renderLevelGrid();
    syncHud();
  });
  btnEndLevels.addEventListener('click', () => {
    mode = 'menu';
    renderLevelGrid();
    syncHud();
  });
  btnNextOrRetry.addEventListener('click', () => {
    if (mode === 'won') {
      const nextId = currentLevel.id < LEVELS.length ? currentLevel.id + 1 : 1;
      startLevel(nextId);
    } else {
      startLevel(currentLevel.id);
    }
  });

  // Keyboard & Touch Bindings
  const onKeyDown = (e: KeyboardEvent) => {
    if (mode !== 'playing') return;
    keys.add(e.code);
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      e.preventDefault();
      jumpBuffer = 0.13;
    } else if (e.code === 'KeyR') {
      startLevel(currentLevel.id);
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  const bindHold = (el: HTMLElement, onChange: (active: boolean) => void) => {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      onChange(true);
    });
    const release = () => onChange(false);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('pointerleave', release);
  };
  bindHold(btnLeft, (v) => {
    holdLeft = v;
  });
  bindHold(btnRight, (v) => {
    holdRight = v;
  });
  bindHold(btnJump, (v) => {
    holdJump = v;
    if (v) jumpBuffer = 0.13;
  });

  const resolveSolidRect = (
    rx: number,
    ry: number,
    rw: number,
    rh: number,
    moverRef: ActiveMover | null = null,
  ) => {
    const closestX = Math.max(rx, Math.min(ballX, rx + rw));
    const closestY = Math.max(ry, Math.min(ballY, ry + rh));
    const dx = ballX - closestX;
    const dy = ballY - closestY;
    const distSq = dx * dx + dy * dy;
    if (distSq >= BALL_R * BALL_R) return;

    const dist = Math.sqrt(distSq);
    if (dist > 0.0001) {
      const overlap = BALL_R - dist;
      const nx = dx / dist;
      const ny = dy / dist;
      ballX += nx * overlap;
      ballY += ny * overlap;
      if (ny < -0.55 && ballVy >= 0) {
        if (ballVy > 220) squashY = 0.78;
        ballVy = 0;
        grounded = true;
        coyoteTimer = 0.12;
        if (moverRef) standingMover = moverRef;
      } else if (ny > 0.55 && ballVy < 0) {
        ballVy = 0;
      } else if (Math.abs(nx) > 0.5) {
        ballVx *= -0.15;
      }
    } else {
      ballY = ry - BALL_R;
      ballVy = 0;
      grounded = true;
      coyoteTimer = 0.12;
    }
  };

  let rafId = 0;
  let lastTs = performance.now();

  const loop = (ts: number) => {
    const dt = Math.min(0.035, (ts - lastTs) / 1000);
    lastTs = ts;
    const tSec = ts / 1000;
    const now = Date.now();

    if (mode === 'playing') {
      // Update movers first
      for (const m of movers) {
        m.prevX = m.x;
        m.prevY = m.y;
        m.phase += dt * m.speed;
        const t = (Math.sin(m.phase) + 1) * 0.5;
        m.x = m.baseX + m.dx * t;
        m.y = m.baseY + m.dy * t;
      }
      if (standingMover) {
        ballX += standingMover.x - standingMover.prevX;
        ballY += standingMover.y - standingMover.prevY;
      }

      // Horizontal rolling input
      const moveLeft = keys.has('ArrowLeft') || keys.has('KeyA') || holdLeft;
      const moveRight = keys.has('ArrowRight') || keys.has('KeyD') || holdRight;
      const accel = grounded ? 1450 : 980;
      if (moveLeft && !moveRight) {
        ballVx -= accel * dt;
      } else if (moveRight && !moveLeft) {
        ballVx += accel * dt;
      } else {
        ballVx *= Math.pow(grounded ? 0.008 : 0.35, dt);
      }
      ballVx = Math.max(-360, Math.min(360, ballVx));

      // Gravity & jump
      if (keys.has('ArrowUp') || keys.has('KeyW') || keys.has('Space') || holdJump) {
        if (grounded) jumpBuffer = 0.12;
      }
      coyoteTimer = Math.max(0, coyoteTimer - dt);
      jumpBuffer = Math.max(0, jumpBuffer - dt);
      if (jumpBuffer > 0 && coyoteTimer > 0) {
        ballVy = -620;
        squashY = 1.24;
        grounded = false;
        standingMover = null;
        coyoteTimer = 0;
        jumpBuffer = 0;
        playNote(440, 0.09);
      }

      ballVy = Math.min(920, ballVy + 1500 * dt);
      ballX += ballVx * dt;
      ballY += ballVy * dt;
      ballAngle += (ballVx * dt) / BALL_R;
      squashY += (1 - squashY) * Math.min(1, dt * 14);

      if (ballX < BALL_R) {
        ballX = BALL_R;
        ballVx = 0;
      }
      if (ballX > currentLevel.worldWidth - BALL_R) {
        ballX = currentLevel.worldWidth - BALL_R;
        ballVx = 0;
      }

      // Pushable Crates physics
      for (const c of crates) {
        c.vy = Math.min(820, c.vy + 1400 * dt);
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vx *= Math.pow(0.004, dt);
        for (const p of currentLevel.platforms) {
          if (c.x + c.size > p.x && c.x < p.x + p.w && c.y + c.size >= p.y && c.y + c.size <= p.y + 42 && c.vy >= 0) {
            c.y = p.y - c.size;
            c.vy = 0;
          }
        }
        // Ball pushing / standing on crate
        if (
          ballX + BALL_R > c.x &&
          ballX - BALL_R < c.x + c.size &&
          ballY + BALL_R > c.y &&
          ballY - BALL_R < c.y + c.size
        ) {
          if (ballY < c.y + 8 && ballVy >= 0) {
            ballY = c.y - BALL_R;
            ballVy = 0;
            grounded = true;
            coyoteTimer = 0.12;
          } else {
            if (ballX < c.x + c.size / 2) {
              c.vx = Math.max(c.vx, 190);
              ballX = c.x - BALL_R;
            } else {
              c.vx = Math.min(c.vx, -190);
              ballX = c.x + c.size + BALL_R;
            }
          }
        }
      }

      // Platform & mover collision
      grounded = false;
      standingMover = null;
      for (const p of currentLevel.platforms) {
        resolveSolidRect(p.x, p.y, p.w, p.h, null);
      }
      for (const m of movers) {
        resolveSolidRect(m.x, m.y, m.w, m.h, m);
      }

      // Bouncy Springs
      for (const sp of springs) {
        sp.animT = Math.max(0, sp.animT - dt * 4);
        if (
          ballX + BALL_R * 0.7 > sp.x &&
          ballX - BALL_R * 0.7 < sp.x + sp.w &&
          ballY + BALL_R >= sp.y - 24 &&
          ballY + BALL_R <= sp.y + 12 &&
          ballVy >= -40
        ) {
          ballVy = -sp.power;
          squashY = 1.32;
          sp.animT = 1;
          grounded = false;
          playNote(659.25, 0.14);
          spawnBurst(sp.x + sp.w / 2, sp.y - 14, '#facc15', 8);
        }
      }

      // Checkpoint
      if (!checkpointActive && Math.abs(ballX - currentLevel.checkpointX) < 38 && Math.abs(ballY - (currentLevel.checkpointY - 40)) < 65) {
        checkpointActive = true;
        respawnX = currentLevel.checkpointX;
        respawnY = currentLevel.checkpointY - 46;
        playNote(587.33, 0.18);
        spawnBurst(currentLevel.checkpointX, currentLevel.checkpointY - 45, '#4ade80', 14, 'Kayıt Noktası!');
      }

      // Stars
      for (const st of stars) {
        if (!st.collected && Math.hypot(ballX - st.x, ballY - st.y) < BALL_R + 18) {
          st.collected = true;
          collectedStars += 1;
          playNote(880, 0.12);
          spawnBurst(st.x, st.y, '#facc15', 12, '⭐ +1');
          syncHud();
        }
      }

      // Black Square Enemies & Boss
      for (const en of enemies) {
        if (!en.alive) continue;
        en.thudSquash += (1 - en.thudSquash) * Math.min(1, dt * 14);
        const stepRate = (en.speed * 0.85) / Math.max(24, en.size);
        const prevTilt = computeSquareTilt(en.rollPhase);
        const nextPhase = en.rollPhase + stepRate * dt;
        if (nextPhase >= 1) {
          en.x += (1 - prevTilt) * en.size * en.dir;
          en.rollPhase = nextPhase % 1;
          en.baseAngle += en.dir * (Math.PI / 2);
          en.thudSquash = 0.82;
          en.x += computeSquareTilt(en.rollPhase) * en.size * en.dir;
        } else {
          en.rollPhase = nextPhase;
          const newTilt = computeSquareTilt(en.rollPhase);
          en.x += (newTilt - prevTilt) * en.size * en.dir;
        }
        if (en.x <= en.minX) {
          en.x = en.minX;
          en.dir = 1;
          en.rollPhase = 0;
          en.baseAngle = Math.round(en.baseAngle / (Math.PI / 2)) * (Math.PI / 2);
        } else if (en.x + en.size >= en.maxX) {
          en.x = en.maxX - en.size;
          en.dir = -1;
          en.rollPhase = 0;
          en.baseAngle = Math.round(en.baseAngle / (Math.PI / 2)) * (Math.PI / 2);
        }
        if (en.isBoss) {
          en.hopTimer -= dt;
          if (en.hopTimer <= 0 && en.vy === 0) {
            en.hopTimer = 2.0;
            en.vy = -440;
          }
          const groundY = 540 - en.size;
          en.vy += 1200 * dt;
          en.y += en.vy * dt;
          if (en.y >= groundY) {
            en.y = groundY;
            en.vy = 0;
          }
        }

        const curTheta = computeSquareTilt(en.rollPhase) * (Math.PI / 2);
        const curLift = (en.size / 2) * (Math.cos(curTheta) + Math.sin(curTheta) - 1);
        const cx = en.x + en.size / 2;
        const cy = en.y + en.size / 2 - curLift;
        const hitX = Math.abs(ballX - cx) < en.size / 2 + BALL_R - 4;
        const hitY = Math.abs(ballY - cy) < en.size / 2 + BALL_R - 3;
        if (hitX && hitY) {
          // Stomp from above!
          if (ballVy > 0 && ballY < cy + 4) {
            en.hp -= 1;
            en.flashUntil = now + 120;
            ballVy = -500;
            squashY = 1.2;
            playNote(587.33, 0.12);
            if (en.hp <= 0) {
              en.alive = false;
              spawnBurst(cx, cy, '#1e293b', 18, en.isBoss ? 'PATRON YENİLDİ!' : 'EZİLDİ!');
            } else {
              spawnBurst(cx, en.y, '#facc15', 10, `Can: ${en.hp}`);
            }
          } else {
            hurtPlayer(now, false);
          }
        }
      }

      // Spikes & Water hazards
      for (const sp of currentLevel.spikes) {
        if (ballX + BALL_R * 0.6 > sp.x && ballX - BALL_R * 0.6 < sp.x + sp.w && ballY + BALL_R > sp.y - 20 && ballY < sp.y + 8) {
          hurtPlayer(now, false);
        }
      }
      for (const w of currentLevel.waters) {
        if (ballX > w.x && ballX < w.x + w.w && ballY + BALL_R > w.y + 8) {
          hurtPlayer(now, true);
        }
      }
      if (ballY > VIEW_H + 80) {
        hurtPlayer(now, true);
      }

      // Goal Flag check (boss level requires boss defeated!)
      const bossAlive = enemies.some((e) => e.isBoss && e.alive);
      if (!bossAlive && Math.abs(ballX - currentLevel.goalX) < 42 && Math.abs(ballY - (currentLevel.goalY - 40)) < 75) {
        winLevel();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Camera fit vertically to VIEW_H (720px) and scroll horizontally
    const scale = screenH / VIEW_H;
    const visWorldW = screenW / Math.max(0.1, scale);
    const targetCamX = Math.max(0, Math.min(Math.max(0, currentLevel.worldWidth - visWorldW), ballX - visWorldW * 0.36));
    camX += (targetCamX - camX) * Math.min(1, dt * 8);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const skyGrad = ctx.createLinearGradient(0, 0, 0, screenH);
    skyGrad.addColorStop(0, currentLevel.skyTop);
    skyGrad.addColorStop(1, currentLevel.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, screenW, screenH);

    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, -camX * dpr * scale, 0);

    // Sun & parallax clouds + rolling background hills
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(camX + visWorldW * 0.85, 110, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let c = 0; c < 6; c++) {
      const cx = c * 520 + 180 + Math.sin(tSec * 0.3 + c) * 20;
      const cy = 95 + (c % 2) * 55;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, 0, Math.PI * 2);
      ctx.arc(cx + 32, cy - 10, 38, 0, Math.PI * 2);
      ctx.arc(cx + 68, cy, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = currentLevel.hillColor;
    ctx.globalAlpha = 0.32;
    for (let h = -200; h < currentLevel.worldWidth + 300; h += 460) {
      ctx.beginPath();
      ctx.arc(h + 230, 620, 260, Math.PI, 0);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Water pools
    for (const w of currentLevel.waters) {
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(w.x, w.y, w.w, VIEW_H - w.y + 40);
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let wx = w.x; wx < w.x + w.w; wx += 22) {
        const wy = w.y + Math.sin(tSec * 4 + wx * 0.1) * 3;
        if (wx === w.x) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }

    // Platforms & Movers
    const drawPlatform = (px: number, py: number, pw: number, ph: number, kind: PlatformDef['kind']) => {
      if (kind === 'bridge') {
        ctx.fillStyle = '#b45309';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(px + 6, py + 4, pw - 12, 6);
      } else if (kind === 'stone') {
        ctx.fillStyle = '#475569';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeRect(px, py, pw, ph);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(px, py, pw, 16);
      } else {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(px, py + 12, pw, ph - 12);
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(px - 2, py, pw + 4, 22);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(px, py, pw, 7);
      }
    };

    for (const p of currentLevel.platforms) drawPlatform(p.x, p.y, p.w, p.h, p.kind);
    for (const m of movers) drawPlatform(m.x, m.y, m.w, m.h, 'bridge');

    // Springs
    for (const sp of springs) {
      const comp = sp.animT * 10;
      ctx.fillStyle = '#334155';
      ctx.fillRect(sp.x, sp.y - 6, sp.w, 6);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sp.x + 12, sp.y - 6);
      ctx.lineTo(sp.x + sp.w - 12, sp.y - 16 + comp);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(sp.x + 2, sp.y - 24 + comp, sp.w - 4, 10, 4);
      ctx.fill();
      ctx.stroke();
    }

    // Spikes
    for (const sp of currentLevel.spikes) {
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      for (let sx = sp.x; sx + 16 <= sp.x + sp.w; sx += 17) {
        ctx.beginPath();
        ctx.moveTo(sx, sp.y);
        ctx.lineTo(sx + 8, sp.y - 22);
        ctx.lineTo(sx + 16, sp.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Crates
    for (const c of crates) {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3;
      ctx.fillRect(c.x, c.y, c.size, c.size);
      ctx.strokeRect(c.x, c.y, c.size, c.size);
      ctx.beginPath();
      ctx.moveTo(c.x + 4, c.y + 4);
      ctx.lineTo(c.x + c.size - 4, c.y + c.size - 4);
      ctx.moveTo(c.x + c.size - 4, c.y + 4);
      ctx.lineTo(c.x + 4, c.y + c.size - 4);
      ctx.stroke();
    }

    // Checkpoint Flag
    ctx.fillStyle = '#475569';
    ctx.fillRect(currentLevel.checkpointX - 3, currentLevel.checkpointY - 78, 6, 78);
    ctx.fillStyle = checkpointActive ? '#22c55e' : '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(currentLevel.checkpointX + 3, currentLevel.checkpointY - 76);
    ctx.lineTo(currentLevel.checkpointX + 38, currentLevel.checkpointY - 62);
    ctx.lineTo(currentLevel.checkpointX + 3, currentLevel.checkpointY - 48);
    ctx.closePath();
    ctx.fill();

    // Goal Checkered Flag
    const gx = currentLevel.goalX;
    const gy = currentLevel.goalY;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(gx - 4, gy - 110, 8, 110);
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 4; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#0f172a' : '#ffffff';
        ctx.fillRect(gx + 4 + col * 12, gy - 108 + r * 12, 12, 12);
      }
    }

    // Collectible Stars
    for (const st of stars) {
      if (st.collected) continue;
      const sy = st.y + Math.sin(tSec * 4 + st.bobOffset) * 6;
      ctx.save();
      ctx.translate(st.x, sy);
      ctx.rotate(Math.sin(tSec * 2.5 + st.bobOffset) * 0.18);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const ang = (k * Math.PI) / 5 - Math.PI / 2;
        const rr = k % 2 === 0 ? 17 : 8;
        if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Black Square Villains (clumsily straining to roll corner-to-corner)
    for (const en of enemies) {
      if (!en.alive) continue;
      const s = en.size;
      const tilt = computeSquareTilt(en.rollPhase);
      const theta = tilt * (Math.PI / 2);
      const lift = (s / 2) * (Math.cos(theta) + Math.sin(theta) - 1);
      const isStraining = en.rollPhase > 0.08 && en.rollPhase < 0.62;
      const strainWobble = isStraining ? Math.sin(en.rollPhase * Math.PI * 10) * 0.06 : 0;

      ctx.save();
      ctx.translate(en.x + s / 2, en.y + s / 2 - lift);
      ctx.scale(2 - en.thudSquash, en.thudSquash);
      ctx.rotate(en.baseAngle + en.dir * theta + strainWobble);

      ctx.fillStyle = now < en.flashUntil ? '#facc15' : '#1e293b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-s / 2, -s / 2, s, s, 6);
      ctx.fill();
      ctx.stroke();

      // Angry white eyebrows + glowing red pupils
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = en.isBoss ? 5 : 2.8;
      ctx.beginPath();
      ctx.moveTo(-s * 0.32, -s * 0.22);
      ctx.lineTo(-s * 0.06, -s * 0.12);
      ctx.moveTo(s * 0.32, -s * 0.22);
      ctx.lineTo(s * 0.06, -s * 0.12);
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(-s * 0.18, -s * 0.02, en.isBoss ? 7 : 3.5, 0, Math.PI * 2);
      ctx.arc(s * 0.18, -s * 0.02, en.isBoss ? 7 : 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Straining clenched teeth/mouth while pushing over the corner
      if (isStraining) {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = en.isBoss ? 3.5 : 2;
        ctx.beginPath();
        ctx.moveTo(-s * 0.2, s * 0.2);
        ctx.lineTo(-s * 0.07, s * 0.15);
        ctx.lineTo(s * 0.07, s * 0.22);
        ctx.lineTo(s * 0.2, s * 0.16);
        ctx.stroke();
      }
      ctx.restore();

      // Cartoon sweat drops popping off when straining hard
      if (en.rollPhase > 0.16 && en.rollPhase < 0.6) {
        const sx = en.x + s / 2 - en.dir * s * 0.42;
        const sy = en.y - lift - 4;
        const drops: [number, number, number][] = [
          [sx, sy - 4, 3.2],
          [sx - en.dir * 8, sy + 2, 2.3],
        ];
        for (const [dx, dy, dr] of drops) {
          ctx.fillStyle = '#7dd3fc';
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(dx, dy, dr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      if (en.isBoss) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(en.x, en.y - lift - 20, s, 10);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(en.x + 2, en.y - lift - 18, ((s - 4) * en.hp) / en.maxHp, 6);
      }
    }

    // Glossy Royal-Blue King Ball Hero!
    if (now >= invulnUntil || Math.floor(now / 90) % 2 === 0) {
      ctx.save();
      ctx.translate(ballX, ballY);
      ctx.scale(2 - squashY, squashY);

      ctx.save();
      ctx.rotate(ballAngle);

      const bGrad = ctx.createRadialGradient(-BALL_R * 0.32, -BALL_R * 0.32, 3, 0, 0, BALL_R);
      bGrad.addColorStop(0, '#93c5fd');
      bGrad.addColorStop(0.38, '#3b82f6');
      bGrad.addColorStop(1, '#1d4ed8');
      ctx.fillStyle = bGrad;
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, BALL_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-7, -9, 6, 3, -0.45, 0, Math.PI * 2);
      ctx.fill();

      // Expressive eyes & confident smile rotating naturally with the ball
      const lookDir = ballVx >= -10 ? 2 : -2;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-5 + lookDir, -3, 4.4, 0, Math.PI * 2);
      ctx.arc(7 + lookDir, -3, 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-4.2 + lookDir * 1.4, -3, 2.2, 0, Math.PI * 2);
      ctx.arc(7.8 + lookDir * 1.4, -3, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#172554';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(1 + lookDir * 0.5, 4, 6.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.restore();

      // Upright Golden Royal Crown perched on top of the ball
      ctx.save();
      ctx.rotate(Math.max(-0.22, Math.min(0.22, ballVx * 0.0006)));
      const crownBaseY = -BALL_R + 3;
      const crownGrad = ctx.createLinearGradient(0, crownBaseY - 17, 0, crownBaseY);
      crownGrad.addColorStop(0, '#fef08a');
      crownGrad.addColorStop(0.55, '#facc15');
      crownGrad.addColorStop(1, '#eab308');
      ctx.fillStyle = crownGrad;
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-13, crownBaseY);
      ctx.lineTo(-15, crownBaseY - 13);
      ctx.lineTo(-6, crownBaseY - 6);
      ctx.lineTo(0, crownBaseY - 17);
      ctx.lineTo(6, crownBaseY - 6);
      ctx.lineTo(15, crownBaseY - 13);
      ctx.lineTo(13, crownBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crown peak pearls
      const peaks: [number, number, number][] = [
        [-15, crownBaseY - 13.5, 2],
        [0, crownBaseY - 17.5, 2.4],
        [15, crownBaseY - 13.5, 2],
      ];
      for (const [px, py, pr] of peaks) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Crown jewels
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, crownBaseY - 4.2, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.arc(-8, crownBaseY - 3.5, 1.7, 0, Math.PI * 2);
      ctx.arc(8, crownBaseY - 3.5, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    // Particles
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      if (p.text) {
        ctx.font = `900 ${p.size}px system-ui`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4;
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  };

  renderLevelGrid();
  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    writeSave(save);
  };
}
