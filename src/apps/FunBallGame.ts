import * as THREE from 'three';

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

interface BiomeTheme {
  id: number;
  label: string;
  skyTop: string;
  skyBottom: string;
  fogColor: number;
  groundTop: number;
  groundSide: number;
  hillColor: number;
  treeLeaf: number;
  waterColor: number;
  sunColor: number;
  platformKind: 'grass' | 'stone';
}

interface LevelDef {
  id: number;
  biomeIndex: number;
  name: string;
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
  mesh?: THREE.Mesh;
}

interface ActiveCrate {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  mesh?: THREE.Mesh;
}

interface ActiveSpring extends SpringDef {
  animT: number;
  group?: THREE.Group;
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
  group?: THREE.Group;
  bodyMat?: THREE.MeshStandardMaterial;
  mouthMesh?: THREE.Mesh;
  sweatGroup?: THREE.Group;
  hpFillMesh?: THREE.Mesh;
  hpBarGroup?: THREE.Group;
}

interface ActiveStar {
  x: number;
  y: number;
  collected: boolean;
  bobOffset: number;
  mesh?: THREE.Mesh;
}

interface Particle3D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  text?: string;
  mesh?: THREE.Mesh;
}

interface FunBallSave {
  unlockedLevel: number;
  levelStars: Record<number, number>;
}

const SAVE_KEY = 'funball_save_v1';
const VIEW_H = 720;
const BALL_R = 22;
const MAX_HEARTS = 5;
const TOTAL_LEVELS = 100;
const SCALE = 1 / 44;

const toWx = (x: number): number => x * SCALE;
const toWy = (y: number): number => (VIEW_H - y) * SCALE;

const BIOMES: BiomeTheme[] = [
  {
    id: 0,
    label: '1. Yeşil Çayır',
    skyTop: '#0284c7',
    skyBottom: '#bae6fd',
    fogColor: 0xa5d8f3,
    groundTop: 0x4ade80,
    groundSide: 0x854d0e,
    hillColor: 0x4d7c0f,
    treeLeaf: 0x15803d,
    waterColor: 0x0ea5e9,
    sunColor: 0xfef08a,
    platformKind: 'grass',
  },
  {
    id: 1,
    label: '2. Göl Vadisi',
    skyTop: '#0e7490',
    skyBottom: '#cffafe',
    fogColor: 0xa5f3fc,
    groundTop: 0x22c55e,
    groundSide: 0x713f12,
    hillColor: 0x15803d,
    treeLeaf: 0x166534,
    waterColor: 0x06b6d4,
    sunColor: 0xfde047,
    platformKind: 'grass',
  },
  {
    id: 2,
    label: '3. Altın Çöl',
    skyTop: '#d97706',
    skyBottom: '#fef3c7',
    fogColor: 0xfde68a,
    groundTop: 0xfbbf24,
    groundSide: 0xb45309,
    hillColor: 0xd97706,
    treeLeaf: 0x65a30d,
    waterColor: 0x0284c7,
    sunColor: 0xfffbeb,
    platformKind: 'stone',
  },
  {
    id: 3,
    label: '4. Karlı Dağlar',
    skyTop: '#1d4ed8',
    skyBottom: '#e0f2fe',
    fogColor: 0xdbeafe,
    groundTop: 0xf8fafc,
    groundSide: 0x64748b,
    hillColor: 0x94a3b8,
    treeLeaf: 0x0f766e,
    waterColor: 0x38bdf8,
    sunColor: 0xfef9c3,
    platformKind: 'stone',
  },
  {
    id: 4,
    label: '5. Gün Batımı',
    skyTop: '#9a3412',
    skyBottom: '#fed7aa',
    fogColor: 0xfdba74,
    groundTop: 0xea580c,
    groundSide: 0x7c2d12,
    hillColor: 0xb45309,
    treeLeaf: 0x92400e,
    waterColor: 0x0369a1,
    sunColor: 0xfde047,
    platformKind: 'stone',
  },
  {
    id: 5,
    label: '6. Zümrüt Orman',
    skyTop: '#065f46',
    skyBottom: '#a7f3d0',
    fogColor: 0x6ee7b7,
    groundTop: 0x10b981,
    groundSide: 0x422006,
    hillColor: 0x047857,
    treeLeaf: 0x064e3b,
    waterColor: 0x0d9488,
    sunColor: 0xd9f99d,
    platformKind: 'grass',
  },
  {
    id: 6,
    label: '7. Taş Kale',
    skyTop: '#334155',
    skyBottom: '#cbd5e1',
    fogColor: 0x94a3b8,
    groundTop: 0x94a3b8,
    groundSide: 0x475569,
    hillColor: 0x475569,
    treeLeaf: 0x3f6212,
    waterColor: 0x0284c7,
    sunColor: 0xfef3c7,
    platformKind: 'stone',
  },
  {
    id: 7,
    label: '8. Lav Vadisi',
    skyTop: '#450a0a',
    skyBottom: '#f97316',
    fogColor: 0x9a3412,
    groundTop: 0x57534e,
    groundSide: 0x292524,
    hillColor: 0x44403c,
    treeLeaf: 0x7c2d12,
    waterColor: 0xf97316,
    sunColor: 0xfdba74,
    platformKind: 'stone',
  },
  {
    id: 8,
    label: '9. Bulut Adaları',
    skyTop: '#0369a1',
    skyBottom: '#f0f9ff',
    fogColor: 0xe0f2fe,
    groundTop: 0x38bdf8,
    groundSide: 0x1e40af,
    hillColor: 0x7dd3fc,
    treeLeaf: 0x22c55e,
    waterColor: 0x0ea5e9,
    sunColor: 0xfef08a,
    platformKind: 'grass',
  },
  {
    id: 9,
    label: '10. Kraliyet Kalesi',
    skyTop: '#312e81',
    skyBottom: '#fbcfe8',
    fogColor: 0x818cf8,
    groundTop: 0xa855f7,
    groundSide: 0x3b0764,
    hillColor: 0x6b21a8,
    treeLeaf: 0x4c1d95,
    waterColor: 0x6366f1,
    sunColor: 0xfde047,
    platformKind: 'stone',
  },
];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildAll100Levels(): LevelDef[] {
  const levels: LevelDef[] = [];

  for (let id = 1; id <= TOTAL_LEVELS; id++) {
    const biomeIndex = Math.min(BIOMES.length - 1, Math.floor((id - 1) / 10));
    const biome = BIOMES[biomeIndex];
    const isBossLevel = id % 5 === 0;
    const tier = Math.floor((id - 1) / 10); // 0..9
    const rng = mulberry32(id * 9157 + 1337);

    const platforms: PlatformDef[] = [];
    const movers: MoverDef[] = [];
    const springs: SpringDef[] = [];
    const crates: CrateDef[] = [];
    const spikes: SpikeDef[] = [];
    const waters: WaterDef[] = [];
    const enemies: EnemyDef[] = [];
    const stars: StarDef[] = [];

    // Start platform
    let curX = 0;
    let curY = 545;
    const startW = 460;
    platforms.push({ x: curX, y: curY, w: startW, h: 200, kind: biome.platformKind });
    if (id % 2 === 1) {
      crates.push({ x: 280, y: curY - 54, size: 50 });
    }
    curX += startW;

    const segCount = Math.min(9, 4 + Math.floor(tier / 2) + (id % 3));
    const midIndex = Math.floor(segCount / 2);
    let checkpointX = 900;
    let checkpointY = 545;

    for (let s = 0; s < segCount; s++) {
      const useMover = s > 0 && rng() < 0.28 + tier * 0.02;
      const gap = useMover ? 260 + Math.floor(rng() * 80) : 72 + Math.floor(rng() * 52);

      waters.push({ x: curX, y: 590, w: gap });

      if (useMover) {
        const mw = 145;
        movers.push({
          x: curX + 26,
          y: Math.min(545, curY - 10),
          w: mw,
          h: 26,
          dx: Math.max(85, gap - mw - 52),
          dy: rng() < 0.35 ? -35 : 0,
          speed: 1.55 + Math.min(1.1, tier * 0.09),
        });
      }

      curX += gap;
      const deltaY = Math.floor((rng() - 0.5) * 140);
      const nextY = Math.max(390, Math.min(555, curY + deltaY));
      // If stepping up higher than 95px, guarantee a spring on the previous platform
      if (curY - nextY > 92 && platforms.length > 0) {
        const prev = platforms[platforms.length - 1];
        if (prev.w >= 140) {
          springs.push({ x: prev.x + prev.w - 76, y: prev.y, w: 56, power: 860 });
        }
      }
      curY = nextY;

      const pw = 300 + Math.floor(rng() * 210);
      platforms.push({ x: curX, y: curY, w: pw, h: 745 - curY, kind: biome.platformKind });

      // Optional elevated wooden bridge above this segment (great for Down drop-through!)
      if (rng() < 0.45 && pw >= 340) {
        const bx = curX + 85;
        const bw = 150;
        const by = curY - 105;
        platforms.push({ x: bx, y: by, w: bw, h: 26, kind: 'bridge' });
        if (stars.length < 3 && (s === 0 || s === midIndex || s === segCount - 1)) {
          stars.push({ x: bx + bw / 2, y: by - 46 });
        }
      } else if (stars.length < 3 && (s === 0 || s === midIndex || s === segCount - 1)) {
        stars.push({ x: curX + pw * 0.5, y: curY - 100 });
      }

      // Checkpoint on middle segment
      if (s === midIndex) {
        checkpointX = curX + 68;
        checkpointY = curY;
      }

      // Add spikes or enemy safely (not right on top of checkpoint)
      const safeStart = s === midIndex ? curX + 135 : curX + 40;
      const safeSpan = curX + pw - 45 - safeStart;
      if (safeSpan >= 140) {
        if (rng() < 0.65) {
          const enSize = 38 + (tier >= 5 ? 4 : 0);
          enemies.push({
            x: safeStart + safeSpan * 0.45,
            y: curY - enSize,
            minX: safeStart,
            maxX: curX + pw - 36,
            speed: Math.min(200, 95 + tier * 9 + (id % 5) * 6),
            size: enSize,
          });
        } else if (id >= 2 && safeSpan >= 160) {
          spikes.push({ x: safeStart + safeSpan * 0.4, y: curY, w: 64 });
        }
      }

      curX += pw;
    }

    // Final goal / boss arena
    const finalGap = 80;
    waters.push({ x: curX, y: 590, w: finalGap });
    curX += finalGap;
    const arenaY = 540;
    const arenaW = isBossLevel ? 1120 : 480;
    platforms.push({ x: curX, y: arenaY, w: arenaW, h: 210, kind: biome.platformKind });

    if (isBossLevel) {
      springs.push({ x: curX + 120, y: arenaY, w: 58, power: 880 });
      springs.push({ x: curX + arenaW - 240, y: arenaY, w: 58, power: 880 });
      const bossSize = id === 100 ? 96 : 82;
      enemies.push({
        x: curX + 490,
        y: arenaY - bossSize,
        minX: curX + 210,
        maxX: curX + arenaW - 260,
        speed: Math.min(220, 145 + tier * 7),
        size: bossSize,
        isBoss: true,
      });
    } else if (id > 1) {
      enemies.push({
        x: curX + 160,
        y: arenaY - 40,
        minX: curX + 40,
        maxX: curX + arenaW - 140,
        speed: Math.min(185, 110 + tier * 7),
        size: 40,
      });
    }

    // Ensure exactly 3 stars per level
    while (stars.length < 3) {
      stars.push({
        x: curX + 120 + stars.length * 95,
        y: arenaY - 125,
      });
    }

    const goalX = curX + arenaW - 110;
    const goalY = arenaY;
    const worldWidth = curX + arenaW + 60;

    const stageInBiome = ((id - 1) % 10) + 1;
    const shortBiome = biome.label.replace(/^\d+\.\s*/, '');
    const levelName =
      id === 100
        ? '100. Büyük Kraliyet Finali 👑'
        : isBossLevel
          ? `${id}. ${shortBiome} Patronu ⚔️`
          : `${id}. ${shortBiome} ${stageInBiome}`;

    levels.push({
      id,
      biomeIndex,
      name: levelName,
      worldWidth,
      spawnX: 90,
      spawnY: 495,
      checkpointX,
      checkpointY,
      goalX,
      goalY,
      platforms,
      movers,
      springs,
      crates,
      spikes,
      waters,
      enemies,
      stars: stars.slice(0, 3),
    });
  }

  return levels;
}

const LEVELS: LevelDef[] = buildAll100Levels();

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

function computeSquareTilt(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped < 0.62) {
    const u = clamped / 0.62;
    return Math.pow(u, 1.85) * 0.52;
  }
  const v = (clamped - 0.62) / 0.38;
  return 0.52 + (1 - Math.pow(1 - v, 2.2)) * 0.48;
}

function makeProceduralTexture(kind: 'grass' | 'dirt' | 'stone' | 'wood'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d')!;

  if (kind === 'grass') {
    g.fillStyle = '#4ade80';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 240; i++) {
      g.fillStyle = i % 3 === 0 ? '#22c55e' : i % 3 === 1 ? '#86efac' : '#16a34a';
      g.fillRect((i * 37) % 128, (i * 53) % 128, 4, 8);
    }
  } else if (kind === 'dirt') {
    g.fillStyle = '#92400e';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 180; i++) {
      g.fillStyle = i % 2 === 0 ? '#78350f' : '#b45309';
      g.fillRect((i * 29) % 128, (i * 47) % 128, 8, 6);
    }
  } else if (kind === 'stone') {
    g.fillStyle = '#64748b';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#334155';
    g.lineWidth = 3;
    for (let row = 0; row < 4; row++) {
      const y = row * 32;
      g.strokeRect(0, y, 128, 32);
      const off = row % 2 === 0 ? 0 : 32;
      for (let col = 0; col < 3; col++) {
        g.beginPath();
        g.moveTo(off + col * 64, y);
        g.lineTo(off + col * 64, y + 32);
        g.stroke();
      }
    }
    for (let i = 0; i < 90; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)';
      g.fillRect((i * 43) % 128, (i * 19) % 128, 6, 4);
    }
  } else {
    g.fillStyle = '#b45309';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#78350f';
    g.lineWidth = 3;
    for (let y = 0; y < 128; y += 32) {
      g.strokeRect(0, y, 128, 32);
    }
    g.strokeStyle = '#fef3c7';
    g.globalAlpha = 0.16;
    for (let i = 0; i < 40; i++) {
      g.beginPath();
      g.moveTo(0, (i * 17) % 128);
      g.lineTo(128, ((i * 17) % 128) + 6);
      g.stroke();
    }
    g.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Mounts the realistic 3D Three.js Fun-Ball adventure with 100 levels,
 * royal-blue crowned hero ball, clumsy corner-rolling square villains,
 * bottom-left Can Barı, Down fast-drop, and D-Pad touch controls.
 */
export function mountFunBallGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let save = loadSave();

  const stage = document.createElement('div');
  stage.className = 'fb-stage';

  // WebGL 3D Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.className = 'fb-canvas';

  // Lightweight transparent 2D overlay canvas for crisp floating text popups (-1 ❤️, ⭐ +1, EZİLDİ!)
  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'fb-fx-canvas';
  const fxCtx = fxCanvas.getContext('2d')!;

  // Top-left HUD
  const hud = document.createElement('div');
  hud.className = 'fb-hud hidden';
  const hudLevel = document.createElement('div');
  hudLevel.className = 'fb-pill';
  const hudStars = document.createElement('div');
  hudStars.className = 'fb-pill';
  const btnRestart = document.createElement('button');
  btnRestart.type = 'button';
  btnRestart.className = 'fb-hud-btn';
  btnRestart.textContent = 'Baştan';
  const btnMenu = document.createElement('button');
  btnMenu.type = 'button';
  btnMenu.className = 'fb-hud-btn';
  btnMenu.textContent = '100 Bölüm';
  hud.append(hudLevel, hudStars, btnRestart, btnMenu);

  // Bottom-left Can Barı (Health Bar)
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

  // Bottom-right D-Pad: ⬆ Zıpla directly ABOVE ◀ ▼ ▶
  const touchBar = document.createElement('div');
  touchBar.className = 'fb-dpad hidden';
  const btnJump = document.createElement('button');
  btnJump.type = 'button';
  btnJump.className = 'fb-touch-btn fb-jump-btn fb-dpad-up';
  btnJump.textContent = '⬆ Zıpla';

  const dpadBottomRow = document.createElement('div');
  dpadBottomRow.className = 'fb-dpad-row';
  const btnLeft = document.createElement('button');
  btnLeft.type = 'button';
  btnLeft.className = 'fb-touch-btn';
  btnLeft.textContent = '◀';
  const btnDown = document.createElement('button');
  btnDown.type = 'button';
  btnDown.className = 'fb-touch-btn fb-down-btn';
  btnDown.textContent = '▼';
  const btnRight = document.createElement('button');
  btnRight.type = 'button';
  btnRight.className = 'fb-touch-btn';
  btnRight.textContent = '▶';
  dpadBottomRow.append(btnLeft, btnDown, btnRight);
  touchBar.append(btnJump, dpadBottomRow);

  // Start / 100-Level Select Overlay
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
  titleH1.textContent = 'FUN-BALL 3D';
  const titleSub = document.createElement('div');
  titleSub.className = 'fb-subtitle';
  titleSub.textContent = 'Mavi Kral Topu · Gerçekçi 3D Dünya · 100 Bölüm!';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(heroLogo, titleWrap);

  const btnContinue = document.createElement('button');
  btnContinue.type = 'button';
  btnContinue.className = 'fb-continue-btn';

  const worldTabs = document.createElement('div');
  worldTabs.className = 'fb-world-tabs';

  const levelGrid = document.createElement('div');
  levelGrid.className = 'fb-level-grid fb-level-grid-10';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'fb-hint';
  hintDiv.textContent = '◀ ▶ Yuvarlan · ⬆ Zıpla · ▼ Direkt Aşağı İn (Ok Tuşları / WASD)';
  startOverlay.append(heroRow, btnContinue, worldTabs, levelGrid, hintDiv);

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
  btnEndLevels.textContent = '100 Bölüm';
  endBtnRow.append(btnNextOrRetry, btnEndLevels);
  endCard.append(endTitle, endSub, endBtnRow);
  endOverlay.appendChild(endCard);

  stage.append(renderer.domElement, fxCanvas, hud, hudHealthBox, touchBar, startOverlay, endOverlay);
  container.appendChild(stage);

  // Three.js Scene, Camera & Lights
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.5, 220);

  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x3f6212, 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 70;
  sunLight.shadow.camera.left = -22;
  sunLight.shadow.camera.right = 22;
  sunLight.shadow.camera.top = 18;
  sunLight.shadow.camera.bottom = -18;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Shared procedural textures
  const texGrass = makeProceduralTexture('grass');
  const texDirt = makeProceduralTexture('dirt');
  const texStone = makeProceduralTexture('stone');
  const texWood = makeProceduralTexture('wood');

  // Dynamic level container in 3D scene
  let levelRoot = new THREE.Group();
  scene.add(levelRoot);

  // Build Hero: 3D Royal-Blue King Ball + 3D Golden Crown
  const heroRoot = new THREE.Group();
  const heroRollGroup = new THREE.Group();
  const ballR3 = BALL_R * SCALE;

  const ballSphere = new THREE.Mesh(
    new THREE.SphereGeometry(ballR3, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.2,
      metalness: 0.14,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.12,
    }),
  );
  ballSphere.castShadow = true;
  ballSphere.receiveShadow = true;
  heroRollGroup.add(ballSphere);

  // 3D Eyes & Smile on front of rolling ball
  const eyeWhiteGeo = new THREE.SphereGeometry(ballR3 * 0.21, 12, 10);
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
  const pupilGeo = new THREE.SphereGeometry(ballR3 * 0.11, 10, 8);
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });

  const eyeL = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
  eyeL.position.set(-ballR3 * 0.24, ballR3 * 0.14, ballR3 * 0.88);
  const eyeR = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
  eyeR.position.set(ballR3 * 0.24, ballR3 * 0.14, ballR3 * 0.88);
  const pupilL = new THREE.Mesh(pupilGeo, pupilMat);
  pupilL.position.set(-ballR3 * 0.21, ballR3 * 0.14, ballR3 * 1.03);
  const pupilR = new THREE.Mesh(pupilGeo, pupilMat);
  pupilR.position.set(ballR3 * 0.27, ballR3 * 0.14, ballR3 * 1.03);

  const smileMesh = new THREE.Mesh(
    new THREE.TorusGeometry(ballR3 * 0.26, ballR3 * 0.055, 8, 18, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.4 }),
  );
  smileMesh.position.set(0, -ballR3 * 0.08, ballR3 * 0.92);
  smileMesh.rotation.z = Math.PI;
  heroRollGroup.add(eyeL, eyeR, pupilL, pupilR, smileMesh);
  heroRoot.add(heroRollGroup);

  // 3D Upright Golden Royal Crown perched on top of the ball
  const crownGroup = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.24,
    metalness: 0.72,
    emissive: 0xa16207,
    emissiveIntensity: 0.16,
  });
  const crownBand = new THREE.Mesh(
    new THREE.CylinderGeometry(ballR3 * 0.62, ballR3 * 0.54, ballR3 * 0.34, 16),
    goldMat,
  );
  crownBand.castShadow = true;
  crownGroup.add(crownBand);

  const spikeGeo = new THREE.ConeGeometry(ballR3 * 0.2, ballR3 * 0.48, 8);
  const pearlGeo = new THREE.SphereGeometry(ballR3 * 0.095, 10, 8);
  for (const [sx, sy, sz, hScale] of [
    [-ballR3 * 0.42, ballR3 * 0.34, 0, 0.9],
    [0, ballR3 * 0.42, ballR3 * 0.14, 1.15],
    [ballR3 * 0.42, ballR3 * 0.34, 0, 0.9],
    [0, ballR3 * 0.34, -ballR3 * 0.36, 0.9],
  ] as [number, number, number, number][]) {
    const spike = new THREE.Mesh(spikeGeo, goldMat);
    spike.scale.y = hScale;
    spike.position.set(sx, sy, sz);
    spike.castShadow = true;
    crownGroup.add(spike);

    const pearl = new THREE.Mesh(pearlGeo, goldMat);
    pearl.position.set(sx, sy + ballR3 * 0.24 * hScale, sz);
    crownGroup.add(pearl);
  }
  const rubyMesh = new THREE.Mesh(
    new THREE.SphereGeometry(ballR3 * 0.11, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.15, metalness: 0.2, emissive: 0x991b1b, emissiveIntensity: 0.3 }),
  );
  rubyMesh.position.set(0, 0, ballR3 * 0.58);
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.15, metalness: 0.2 });
  const gemL = new THREE.Mesh(new THREE.SphereGeometry(ballR3 * 0.085, 8, 8), cyanMat);
  gemL.position.set(-ballR3 * 0.36, 0, ballR3 * 0.46);
  const gemR = new THREE.Mesh(new THREE.SphereGeometry(ballR3 * 0.085, 8, 8), cyanMat);
  gemR.position.set(ballR3 * 0.36, 0, ballR3 * 0.46);
  crownGroup.add(rubyMesh, gemL, gemR);
  crownGroup.position.set(0, ballR3 * 1.02, 0);
  heroRoot.add(crownGroup);
  scene.add(heroRoot);

  // Dynamic 3D scene references rebuilt on each level start
  let cloudMeshes: THREE.Group[] = [];
  let waterMeshes: THREE.Mesh[] = [];
  let checkpointFlagMat: THREE.MeshStandardMaterial | null = null;
  let goalFlagMat: THREE.MeshStandardMaterial | null = null;
  let sunMesh: THREE.Mesh | null = null;

  let screenW = 1000;
  let screenH = 700;
  let dpr = 1;

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    screenW = rect.width;
    screenH = rect.height;
    renderer.setSize(screenW, screenH, false);
    camera.aspect = screenW / Math.max(1, screenH);
    camera.updateProjectionMatrix();
    fxCanvas.width = Math.round(screenW * dpr);
    fxCanvas.height = Math.round(screenH * dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  // Game State
  let mode: 'menu' | 'playing' | 'won' | 'lost' = 'menu';
  let activeWorldTab = Math.floor((save.unlockedLevel - 1) / 10);
  let currentLevel = LEVELS[0];
  let ballX = 90;
  let ballY = 500;
  let ballVx = 0;
  let ballVy = 0;
  let ballAngle = 0;
  let squashY = 1;
  let hearts = MAX_HEARTS;
  let invulnUntil = 0;
  let coyoteTimer = 0;
  let jumpBuffer = 0;
  let grounded = false;
  let standingMover: ActiveMover | null = null;
  let dropThroughUntil = 0;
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
  const particles: Particle3D[] = [];

  const keys = new Set<string>();
  let holdLeft = false;
  let holdRight = false;
  let holdJump = false;
  let holdDown = false;

  const disposeGroup = (grp: THREE.Object3D) => {
    grp.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        if (Array.isArray(m.material)) {
          m.material.forEach((mat) => mat.dispose());
        } else if (m.material) {
          m.material.dispose();
        }
      }
    });
  };

  const spawnBurst = (x: number, y: number, color: string, count: number, text?: string) => {
    const pGeo = new THREE.SphereGeometry(0.11, 6, 6);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / Math.max(1, count) + Math.random() * 0.4;
      const spd = 75 + Math.random() * 145;
      const mesh = new THREE.Mesh(
        pGeo.clone(),
        new THREE.MeshBasicMaterial({ color }),
      );
      mesh.position.set(toWx(x), toWy(y), 0.35);
      levelRoot.add(mesh);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        life: 0.55 + Math.random() * 0.32,
        maxLife: 0.87,
        size: 4 + Math.random() * 4,
        color,
        mesh,
      });
    }
    pGeo.dispose();
    if (text) {
      particles.push({
        x,
        y: y - 16,
        vx: 0,
        vy: -56,
        life: 1.05,
        maxLife: 1.05,
        size: 19,
        color,
        text,
      });
    }
  };

  const buildLevelScene3D = (lv: LevelDef) => {
    scene.remove(levelRoot);
    disposeGroup(levelRoot);
    levelRoot = new THREE.Group();
    scene.add(levelRoot);

    cloudMeshes = [];
    waterMeshes = [];
    checkpointFlagMat = null;
    goalFlagMat = null;

    const biome = BIOMES[lv.biomeIndex] ?? BIOMES[0];
    scene.background = new THREE.Color(biome.skyBottom);
    scene.fog = new THREE.Fog(biome.fogColor, 26, 115);
    stage.style.background = `linear-gradient(180deg, ${biome.skyTop}, ${biome.skyBottom})`;
    hemiLight.color.set(biome.skyBottom);
    hemiLight.groundColor.set(biome.groundSide);

    // 3D Glowing Sun
    sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 20, 16),
      new THREE.MeshBasicMaterial({ color: biome.sunColor }),
    );
    sunMesh.position.set(16, 22, -45);
    levelRoot.add(sunMesh);

    const worldW3 = lv.worldWidth * SCALE;

    // 3D Realistic Rolling Mountains & Hills in background
    const hillMatFar = new THREE.MeshStandardMaterial({ color: biome.hillColor, roughness: 0.92 });
    const hillMatNear = new THREE.MeshStandardMaterial({
      color: new THREE.Color(biome.hillColor).multiplyScalar(1.18),
      roughness: 0.88,
    });
    for (let hx = -10; hx <= worldW3 + 18; hx += 11) {
      const hRadius = 6.5 + ((Math.abs(Math.sin(hx * 0.7)) * 4.5));
      const cone = new THREE.Mesh(new THREE.ConeGeometry(hRadius, hRadius * 1.45, 7), hillMatFar);
      cone.position.set(hx, hRadius * 0.45 - 2, -26 - (hx % 7));
      levelRoot.add(cone);

      const mound = new THREE.Mesh(new THREE.SphereGeometry(5.2, 14, 10), hillMatNear);
      mound.scale.set(1.6, 0.75, 0.9);
      mound.position.set(hx + 5, 0.5, -13);
      levelRoot.add(mound);
    }

    // 3D Pine / Biome Trees lining the background valley
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: biome.treeLeaf, roughness: 0.82 });
    for (let tx = 2; tx <= worldW3; tx += 5.5) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 1.5, 7), trunkMat);
      trunk.position.y = 0.75;
      const foliage1 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.2, 8), leafMat);
      foliage1.position.y = 2.2;
      const foliage2 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.7, 8), leafMat);
      foliage2.position.y = 3.2;
      tree.add(trunk, foliage1, foliage2);
      const zOff = -3.8 - ((tx * 1.7) % 5.5);
      const scaleT = 0.85 + ((tx * 0.37) % 0.6);
      tree.scale.setScalar(scaleT);
      tree.position.set(tx, 3.2, zOff);
      levelRoot.add(tree);
    }

    // 3D Volumetric Fluffy Clouds
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
    for (let cx = -4; cx <= worldW3 + 12; cx += 9.5) {
      const cGrp = new THREE.Group();
      for (const [ox, oy, oz, rr] of [
        [0, 0, 0, 1.35],
        [-1.1, -0.2, 0.1, 1.0],
        [1.15, -0.15, -0.1, 1.05],
        [0.35, 0.55, 0, 0.95],
      ] as [number, number, number, number][]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(rr, 10, 8), cloudMat);
        puff.position.set(ox, oy, oz);
        cGrp.add(puff);
      }
      cGrp.position.set(cx, 13.5 + ((cx * 1.3) % 4.5), -14 - ((cx * 2.1) % 8));
      levelRoot.add(cGrp);
      cloudMeshes.push(cGrp);
    }

    // 3D Platforms & Bridges
    for (const p of lv.platforms) {
      const w3 = p.w * SCALE;
      const h3 = p.h * SCALE;
      const cx3 = toWx(p.x + p.w / 2);
      const cy3 = toWy(p.y + p.h / 2);

      if (p.kind === 'bridge') {
        const mat = new THREE.MeshStandardMaterial({ map: texWood, roughness: 0.78 });
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w3, h3, 2.2), mat);
        mesh.position.set(cx3, cy3, 0);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        levelRoot.add(mesh);
      } else {
        const isStone = p.kind === 'stone';
        const bodyTex = isStone ? texStone : texDirt;
        const bodyMat = new THREE.MeshStandardMaterial({
          map: bodyTex,
          color: isStone ? biome.groundSide : 0xffffff,
          roughness: 0.88,
        });
        const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(w3, h3, 3.2), bodyMat);
        bodyMesh.position.set(cx3, cy3, 0);
        bodyMesh.receiveShadow = true;
        bodyMesh.castShadow = true;
        levelRoot.add(bodyMesh);

        // Lush 3D Top Cap (grass / snow / sand / stone cap)
        const capH = 0.36;
        const capMat = new THREE.MeshStandardMaterial({
          map: isStone ? texStone : texGrass,
          color: biome.groundTop,
          roughness: 0.72,
        });
        const capMesh = new THREE.Mesh(new THREE.BoxGeometry(w3 + 0.08, capH, 3.32), capMat);
        capMesh.position.set(cx3, toWy(p.y) - capH * 0.4, 0);
        capMesh.receiveShadow = true;
        levelRoot.add(capMesh);
      }
    }

    // 3D Shimmering Water / Lava Pools
    for (const w of lv.waters) {
      const w3 = w.w * SCALE;
      const waterMat = new THREE.MeshStandardMaterial({
        color: biome.waterColor,
        roughness: 0.14,
        metalness: 0.18,
        transparent: true,
        opacity: 0.82,
        emissive: lv.biomeIndex === 7 ? 0xea580c : 0x0369a1,
        emissiveIntensity: lv.biomeIndex === 7 ? 0.55 : 0.15,
      });
      const wm = new THREE.Mesh(new THREE.BoxGeometry(w3, 3.2, 3.6), waterMat);
      wm.position.set(toWx(w.x + w.w / 2), toWy(w.y + 70), 0);
      levelRoot.add(wm);
      waterMeshes.push(wm);
    }

    // 3D Moving Platforms
    const moverMat = new THREE.MeshStandardMaterial({ map: texWood, color: 0xf59e0b, roughness: 0.65 });
    for (const m of movers) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(m.w * SCALE, m.h * SCALE, 2.3), moverMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(toWx(m.x + m.w / 2), toWy(m.y + m.h / 2), 0);
      levelRoot.add(mesh);
      m.mesh = mesh;
    }

    // 3D Pushable Wooden Crates
    const crateMat = new THREE.MeshStandardMaterial({ map: texWood, roughness: 0.75 });
    for (const c of crates) {
      const s3 = c.size * SCALE;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(s3, s3, s3), crateMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(toWx(c.x + c.size / 2), toWy(c.y + c.size / 2), 0);
      levelRoot.add(mesh);
      c.mesh = mesh;
    }

    // 3D Coiled Springs
    const springBaseMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.35 });
    const springTopMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.25 });
    for (const sp of springs) {
      const grp = new THREE.Group();
      const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.45, 10), springBaseMat);
      coil.position.y = 0.22;
      const pad = new THREE.Mesh(new THREE.BoxGeometry(sp.w * SCALE, 0.22, 1.5), springTopMat);
      pad.position.y = 0.48;
      pad.castShadow = true;
      grp.add(coil, pad);
      grp.position.set(toWx(sp.x + sp.w / 2), toWy(sp.y), 0);
      levelRoot.add(grp);
      sp.group = grp;
    }

    // 3D Metallic Spikes
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.78, roughness: 0.22 });
    for (const sk of lv.spikes) {
      const count = Math.max(2, Math.floor(sk.w / 20));
      const step = sk.w / count;
      for (let i = 0; i < count; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 6), spikeMat);
        cone.position.set(toWx(sk.x + step * (i + 0.5)), toWy(sk.y - 14), 0);
        cone.castShadow = true;
        levelRoot.add(cone);
      }
    }

    // 3D Checkpoint Flag
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.5, roughness: 0.3 });
    const cpPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), poleMat);
    cpPole.position.set(toWx(lv.checkpointX), toWy(lv.checkpointY) + 1.1, -0.4);
    checkpointFlagMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4 });
    const cpFlag = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.55, 0.08), checkpointFlagMat);
    cpFlag.position.set(toWx(lv.checkpointX) + 0.48, toWy(lv.checkpointY) + 1.85, -0.4);
    levelRoot.add(cpPole, cpFlag);

    // 3D Goal Flag
    const gPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 10), poleMat);
    gPole.position.set(toWx(lv.goalX), toWy(lv.goalY) + 1.4, -0.35);
    goalFlagMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x15803d,
      emissiveIntensity: 0.25,
      roughness: 0.35,
    });
    const gFlag = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.72, 0.1), goalFlagMat);
    gFlag.position.set(toWx(lv.goalX) + 0.62, toWy(lv.goalY) + 2.35, -0.35);
    levelRoot.add(gPole, gFlag);

    // 3D Spinning Golden Stars
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      metalness: 0.65,
      roughness: 0.2,
      emissive: 0xca8a04,
      emissiveIntensity: 0.35,
    });
    for (const st of stars) {
      const starMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), starMat);
      starMesh.position.set(toWx(st.x), toWy(st.y), 0);
      starMesh.castShadow = true;
      levelRoot.add(starMesh);
      st.mesh = starMesh;
    }

    // 3D Clumsy Rolling Black Square Villains & Boss
    for (const en of enemies) {
      const s3 = en.size * SCALE;
      const enGroup = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.45,
        metalness: 0.18,
      });
      const cube = new THREE.Mesh(new THREE.BoxGeometry(s3, s3, s3), bodyMat);
      cube.castShadow = true;
      cube.receiveShadow = true;
      enGroup.add(cube);

      // Angry white eyebrows + glowing red eyes on front face
      const browMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
      const browL = new THREE.Mesh(new THREE.BoxGeometry(s3 * 0.32, s3 * 0.08, 0.08), browMat);
      browL.position.set(-s3 * 0.18, s3 * 0.18, s3 * 0.51);
      browL.rotation.z = -0.32;
      const browR = new THREE.Mesh(new THREE.BoxGeometry(s3 * 0.32, s3 * 0.08, 0.08), browMat);
      browR.position.set(s3 * 0.18, s3 * 0.18, s3 * 0.51);
      browR.rotation.z = 0.32;

      const redEyeMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.65,
      });
      const eL = new THREE.Mesh(new THREE.SphereGeometry(s3 * 0.095, 10, 8), redEyeMat);
      eL.position.set(-s3 * 0.18, s3 * 0.02, s3 * 0.51);
      const eR = new THREE.Mesh(new THREE.SphereGeometry(s3 * 0.095, 10, 8), redEyeMat);
      eR.position.set(s3 * 0.18, s3 * 0.02, s3 * 0.51);

      const mouthMesh = new THREE.Mesh(
        new THREE.BoxGeometry(s3 * 0.38, s3 * 0.07, 0.07),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }),
      );
      mouthMesh.position.set(0, -s3 * 0.19, s3 * 0.51);
      mouthMesh.visible = false;

      enGroup.add(browL, browR, eL, eR, mouthMesh);
      levelRoot.add(enGroup);

      // 3D Cartoon Sweat Droplets (upright, separate from rotation)
      const sweatGrp = new THREE.Group();
      const swMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.15, emissive: 0x0284c7, emissiveIntensity: 0.2 });
      const d1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), swMat);
      const d2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), swMat);
      d2.position.set(-0.22, -0.14, 0);
      sweatGrp.add(d1, d2);
      sweatGrp.visible = false;
      levelRoot.add(sweatGrp);

      en.group = enGroup;
      en.bodyMat = bodyMat;
      en.mouthMesh = mouthMesh;
      en.sweatGroup = sweatGrp;

      if (en.isBoss) {
        const hpBarGrp = new THREE.Group();
        const bg = new THREE.Mesh(
          new THREE.PlaneGeometry(s3 * 1.1, 0.24),
          new THREE.MeshBasicMaterial({ color: 0x0f172a }),
        );
        const fill = new THREE.Mesh(
          new THREE.PlaneGeometry(s3 * 1.04, 0.16),
          new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
        );
        fill.position.z = 0.02;
        hpBarGrp.add(bg, fill);
        levelRoot.add(hpBarGrp);
        en.hpBarGroup = hpBarGrp;
        en.hpFillMesh = fill;
      }
    }
  };

  const renderLevelGrid = () => {
    btnContinue.textContent = `▶ Devam Et: Bölüm ${save.unlockedLevel} / ${TOTAL_LEVELS}`;

    worldTabs.innerHTML = '';
    for (let w = 0; w < BIOMES.length; w++) {
      const startNum = w * 10 + 1;
      const endNum = startNum + 9;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `fb-world-tab${activeWorldTab === w ? ' active' : ''}`;
      tab.textContent = `${startNum}-${endNum}`;
      tab.title = BIOMES[w].label;
      tab.addEventListener('click', () => {
        activeWorldTab = w;
        playNote(440, 0.06);
        renderLevelGrid();
      });
      worldTabs.appendChild(tab);
    }

    levelGrid.innerHTML = '';
    const startIdx = activeWorldTab * 10;
    const slice = LEVELS.slice(startIdx, startIdx + 10);
    for (const lv of slice) {
      const unlocked = lv.id <= save.unlockedLevel;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `fb-level-card${unlocked ? '' : ' locked'}`;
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

    hudLevel.textContent = `${currentLevel.name} (${currentLevel.id}/100)`;
    const clampedHearts = Math.max(0, Math.min(MAX_HEARTS, hearts));
    hudHeartsIcons.textContent = '❤️'.repeat(clampedHearts) + '🤍'.repeat(MAX_HEARTS - clampedHearts);
    hudHeartsNum.textContent = `Can: ${clampedHearts}/${MAX_HEARTS}`;
    hudHpFill.style.width = `${(clampedHearts / MAX_HEARTS) * 100}%`;
    hudHpFill.dataset.level = clampedHearts >= 4 ? 'high' : clampedHearts >= 2 ? 'mid' : 'low';
    hudStars.textContent = `⭐ ${collectedStars}/3`;
  };

  const startLevel = (levelId: number) => {
    currentLevel = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    activeWorldTab = Math.floor((currentLevel.id - 1) / 10);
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
    dropThroughUntil = 0;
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
      hp: e.isBoss ? (currentLevel.id === 100 ? 6 : 4) : 1,
      maxHp: e.isBoss ? (currentLevel.id === 100 ? 6 : 4) : 1,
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

    buildLevelScene3D(currentLevel);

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
    endTitle.textContent = isFinal ? '🏆 100 BÖLÜMÜN HEPSİNİ BİTİRDİN!' : '🎉 BÖLÜM TAMAMLANDI!';
    endSub.textContent = `${currentLevel.name} · Topladığın Yıldız: ${'⭐'.repeat(collectedStars)} (${collectedStars}/3)`;
    btnNextOrRetry.textContent = isFinal ? 'Baştan Oyna' : `Bölüm ${currentLevel.id + 1} ▶`;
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

  const triggerFastDrop = (now: number) => {
    if (mode !== 'playing') return;
    if (!grounded) {
      ballVy = Math.max(ballVy, 940);
      squashY = 1.25;
      playNote(260, 0.06);
    } else {
      // Allow dropping cleanly through thin wooden bridges!
      dropThroughUntil = now + 260;
      ballVy = Math.max(ballVy, 260);
    }
  };

  btnContinue.addEventListener('click', () => startLevel(save.unlockedLevel));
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
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      triggerFastDrop(Date.now());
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
  bindHold(btnDown, (v) => {
    holdDown = v;
    if (v) triggerFastDrop(Date.now());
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
        if (ballVy > 220) squashY = 0.76;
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

  // Build initial background preview scene for Level 1 while on menu
  buildLevelScene3D(LEVELS[0]);

  let rafId = 0;
  let lastTs = performance.now();
  const projVec = new THREE.Vector3();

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
      const pressDown = keys.has('ArrowDown') || keys.has('KeyS') || holdDown;

      const accel = grounded ? 1450 : 980;
      if (moveLeft && !moveRight) {
        ballVx -= accel * dt;
      } else if (moveRight && !moveLeft) {
        ballVx += accel * dt;
      } else {
        ballVx *= Math.pow(grounded ? 0.008 : 0.35, dt);
      }
      ballVx = Math.max(-360, Math.min(360, ballVx));

      // Gravity, jump, & Down fast-drop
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

      if (pressDown && !grounded) {
        ballVy = Math.max(ballVy + 2800 * dt, 920);
      }

      ballVy = Math.min(1080, ballVy + 1500 * dt);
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

      // Platform & mover collision (bridge allows Down drop-through!)
      grounded = false;
      standingMover = null;
      for (const p of currentLevel.platforms) {
        if (p.kind === 'bridge' && now < dropThroughUntil) continue;
        resolveSolidRect(p.x, p.y, p.w, p.h, null);
      }
      for (const m of movers) {
        resolveSolidRect(m.x, m.y, m.w, m.h, m);
      }

      // Springs
      for (const sp of springs) {
        if (sp.animT > 0) sp.animT = Math.max(0, sp.animT - dt * 4);
        if (
          ballX + BALL_R * 0.7 > sp.x &&
          ballX - BALL_R * 0.7 < sp.x + sp.w &&
          ballY + BALL_R >= sp.y - 16 &&
          ballY + BALL_R <= sp.y + 18 &&
          ballVy >= 0
        ) {
          ballVy = -sp.power;
          sp.animT = 1;
          squashY = 1.3;
          grounded = false;
          playNote(659.25, 0.14);
          spawnBurst(sp.x + sp.w / 2, sp.y - 14, '#facc15', 8);
        }
      }

      // Checkpoint
      if (!checkpointActive && Math.abs(ballX - currentLevel.checkpointX) < 36 && Math.abs(ballY - (currentLevel.checkpointY - 35)) < 70) {
        checkpointActive = true;
        respawnX = currentLevel.checkpointX;
        respawnY = currentLevel.checkpointY - 46;
        if (checkpointFlagMat) checkpointFlagMat.color.setHex(0x22c55e);
        playNote(587.33, 0.18);
        spawnBurst(currentLevel.checkpointX, currentLevel.checkpointY - 45, '#4ade80', 12, 'Kayıt Noktası!');
      }

      // Stars
      for (const st of stars) {
        if (!st.collected && Math.hypot(ballX - st.x, ballY - st.y) < BALL_R + 20) {
          st.collected = true;
          if (st.mesh) st.mesh.visible = false;
          collectedStars += 1;
          playNote(880, 0.12);
          spawnBurst(st.x, st.y, '#facc15', 10, '⭐ +1');
          syncHud();
        }
      }

      // Black Square Enemies & Boss (clumsy corner-to-corner rolling!)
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
          if (ballVy > 0 && ballY < cy + 6) {
            en.hp -= 1;
            en.flashUntil = now + 130;
            ballVy = -510;
            squashY = 1.22;
            playNote(587.33, 0.12);
            if (en.hp <= 0) {
              en.alive = false;
              if (en.group) en.group.visible = false;
              if (en.sweatGroup) en.sweatGroup.visible = false;
              if (en.hpBarGroup) en.hpBarGroup.visible = false;
              spawnBurst(cx, cy, '#1e293b', 14, en.isBoss ? 'PATRON YENİLDİ!' : 'EZİLDİ!');
            } else {
              spawnBurst(cx, en.y, '#facc15', 8, `Can: ${en.hp}`);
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

      // Goal Flag check
      const bossAlive = enemies.some((e) => e.isBoss && e.alive);
      if (goalFlagMat) {
        goalFlagMat.color.setHex(bossAlive ? 0x94a3b8 : 0x22c55e);
      }
      if (!bossAlive && Math.abs(ballX - currentLevel.goalX) < 42 && Math.abs(ballY - (currentLevel.goalY - 40)) < 75) {
        winLevel();
      }
    }

    // Update 3D particles & text popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.text) p.vy += 320 * dt;
      if (p.mesh) {
        p.mesh.position.set(toWx(p.x), toWy(p.y), 0.35);
        const s = Math.max(0.01, p.life / p.maxLife);
        p.mesh.scale.setScalar(s);
      }
      if (p.life <= 0) {
        if (p.mesh) {
          levelRoot.remove(p.mesh);
          p.mesh.geometry.dispose();
          (p.mesh.material as THREE.Material).dispose();
        }
        particles.splice(i, 1);
      }
    }

    // Sync 3D meshes with physics state
    for (const m of movers) {
      if (m.mesh) m.mesh.position.set(toWx(m.x + m.w / 2), toWy(m.y + m.h / 2), 0);
    }
    for (const c of crates) {
      if (c.mesh) c.mesh.position.set(toWx(c.x + c.size / 2), toWy(c.y + c.size / 2), 0);
    }
    for (const sp of springs) {
      if (sp.group) {
        sp.group.scale.y = 1 + sp.animT * 0.65;
      }
    }
    for (const st of stars) {
      if (st.mesh && !st.collected) {
        st.mesh.position.y = toWy(st.y) + Math.sin(tSec * 4 + st.bobOffset) * 0.18;
        st.mesh.rotation.y = tSec * 2.6 + st.bobOffset;
      }
    }
    for (let i = 0; i < cloudMeshes.length; i++) {
      cloudMeshes[i].position.x += dt * (0.28 + (i % 3) * 0.08);
    }
    for (let i = 0; i < waterMeshes.length; i++) {
      waterMeshes[i].position.y = toWy(590 + 70) + Math.sin(tSec * 2.8 + i) * 0.07;
    }

    // Sync 3D Clumsy Rolling Black Square Villains
    for (const en of enemies) {
      if (!en.alive || !en.group) continue;
      const s = en.size;
      const tilt = computeSquareTilt(en.rollPhase);
      const theta = tilt * (Math.PI / 2);
      const lift = (s / 2) * (Math.cos(theta) + Math.sin(theta) - 1);
      const isStraining = en.rollPhase > 0.08 && en.rollPhase < 0.62;
      const strainWobble = isStraining ? Math.sin(en.rollPhase * Math.PI * 10) * 0.065 : 0;

      const cx3 = toWx(en.x + s / 2);
      const cy3 = toWy(en.y + s / 2 - lift);
      en.group.position.set(cx3, cy3, 0);
      en.group.scale.set(2 - en.thudSquash, en.thudSquash, 1);
      // In Three.js Y-up, rolling right (dir = +1) is negative Z rotation!
      en.group.rotation.z = -(en.baseAngle + en.dir * theta + strainWobble);

      if (en.bodyMat) {
        en.bodyMat.color.setHex(now < en.flashUntil ? 0xfacc15 : 0x1e293b);
      }
      if (en.mouthMesh) {
        en.mouthMesh.visible = isStraining;
      }
      if (en.sweatGroup) {
        const showSweat = en.rollPhase > 0.16 && en.rollPhase < 0.6;
        en.sweatGroup.visible = showSweat;
        if (showSweat) {
          en.sweatGroup.position.set(cx3 - en.dir * (s * SCALE * 0.48), cy3 + s * SCALE * 0.62, 0.35);
        }
      }
      if (en.hpBarGroup && en.hpFillMesh) {
        en.hpBarGroup.position.set(cx3, cy3 + s * SCALE * 0.85, 0.4);
        en.hpFillMesh.scale.x = Math.max(0.01, en.hp / en.maxHp);
      }
    }

    // Sync 3D Royal-Blue King Ball + 3D Golden Crown
    const heroVisible = now >= invulnUntil || Math.floor(now / 90) % 2 === 0;
    heroRoot.visible = heroVisible;
    heroRoot.position.set(toWx(ballX), toWy(ballY), 0);
    heroRoot.scale.set(2 - squashY, squashY, 1);
    heroRollGroup.rotation.z = -ballAngle;
    crownGroup.rotation.z = -Math.max(-0.24, Math.min(0.24, ballVx * 0.00065));

    // Smooth 3D Follow Camera & Sun Shadow Frustum
    const targetCamX = Math.max(
      0,
      Math.min(Math.max(0, currentLevel.worldWidth - 780), ballX - 310),
    );
    camX += (targetCamX - camX) * Math.min(1, dt * 7);
    const camWx = toWx(camX + 360);
    const camWy = Math.max(7.2, toWy(ballY) + 1.8);
    camera.position.set(camWx, camWy + 1.1, 15.8);
    camera.lookAt(camWx + 0.6, camWy - 0.6, 0);

    sunLight.position.set(camWx + 12, 24, 14);
    sunLight.target.position.set(camWx, 4, 0);
    if (sunMesh) {
      sunMesh.position.set(camWx + 18, 20, -45);
    }

    renderer.render(scene, camera);

    // Draw crisp floating text popups on the transparent 2D overlay canvas
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxCtx.clearRect(0, 0, screenW, screenH);
    for (const p of particles) {
      if (!p.text) continue;
      projVec.set(toWx(p.x), toWy(p.y), 0.6).project(camera);
      const sx = (projVec.x * 0.5 + 0.5) * screenW;
      const sy = (-projVec.y * 0.5 + 0.5) * screenH;
      fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      fxCtx.font = `900 ${p.size}px system-ui, sans-serif`;
      fxCtx.textAlign = 'center';
      fxCtx.strokeStyle = '#0f172a';
      fxCtx.lineWidth = 4;
      fxCtx.strokeText(p.text, sx, sy);
      fxCtx.fillStyle = p.color;
      fxCtx.fillText(p.text, sx, sy);
    }
    fxCtx.globalAlpha = 1;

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
    disposeGroup(levelRoot);
    disposeGroup(heroRoot);
    texGrass.dispose();
    texDirt.dispose();
    texStone.dispose();
    texWood.dispose();
    renderer.dispose();
    stage.remove();
  };
}
