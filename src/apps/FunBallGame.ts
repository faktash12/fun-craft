import { ballHatSvg, ballSkinSvg, iconLock, iconStar, renderHeartsHtml, renderStarsRowHtml } from './customIcons';
import { awardDotStars } from './dotSystem';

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
  hillColor: string;
  groundTop: string;
  groundSide: string;
  waterTop: string;
  waterDeep: string;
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
  kind?: 'dot' | 'boom';
}

type BallSkinId = 'blue' | 'gold' | 'emerald' | 'purple' | 'fire' | 'rainbow' | 'soccer' | 'basketball' | 'dollar';
type BallHatId = 'goldCrown' | 'diamondCrown' | 'halo' | 'partyHat' | 'ninjaBand';

interface BallSkinDef {
  id: BallSkinId;
  name: string;
  cost: number;
  light: string;
  mid: string;
  dark: string;
  stroke: string;
  isRainbow?: boolean;
  badgeIcon?: string;
}

interface BallHatDef {
  id: BallHatId;
  name: string;
  icon: string;
  cost: number;
}

interface FunBallSave {
  unlockedLevel: number;
  levelStars: Record<number, number>;
  shopStars: number;
  ownedSkins: BallSkinId[];
  selectedSkin: BallSkinId;
  ownedHats: BallHatId[];
  selectedHat: BallHatId;
}

const BALL_SKINS: BallSkinDef[] = [
  { id: 'blue', name: 'Mavi Kral', cost: 0, light: '#93c5fd', mid: '#3b82f6', dark: '#1d4ed8', stroke: '#1e3a8a' },
  { id: 'gold', name: 'Altın Kral', cost: 6, light: '#fef08a', mid: '#eab308', dark: '#a16207', stroke: '#713f12' },
  { id: 'emerald', name: 'Zümrüt Top', cost: 10, light: '#86efac', mid: '#22c55e', dark: '#15803d', stroke: '#14532d' },
  { id: 'purple', name: 'Galaksi Moru', cost: 15, light: '#d8b4fe', mid: '#a855f7', dark: '#6d28d9', stroke: '#4c1d95' },
  { id: 'fire', name: 'Ateş Topu', cost: 22, light: '#fdba74', mid: '#f97316', dark: '#c2410c', stroke: '#7c2d12' },
  { id: 'soccer', name: 'Futbol Topu', cost: 8, light: '#ffffff', mid: '#f1f5f9', dark: '#cbd5e1', stroke: '#0f172a', badgeIcon: 'soccer' },
  { id: 'basketball', name: 'Basketbol Topu', cost: 12, light: '#fdba74', mid: '#f97316', dark: '#c2410c', stroke: '#431407', badgeIcon: 'basketball' },
  { id: 'dollar', name: 'Dolar Şekli', cost: 20, light: '#bbf7d0', mid: '#22c55e', dark: '#15803d', stroke: '#14532d', badgeIcon: 'dollar' },
  { id: 'rainbow', name: 'Gökkuşağı Kral', cost: 35, light: '#fde047', mid: '#38bdf8', dark: '#a855f7', stroke: '#1e1b4b', isRainbow: true },
];

const BALL_HATS: BallHatDef[] = [
  { id: 'goldCrown', name: 'Altın Taç', icon: 'goldCrown', cost: 0 },
  { id: 'diamondCrown', name: 'Elmas Taç', icon: 'diamondCrown', cost: 12 },
  { id: 'halo', name: 'Işık Halesi', icon: 'halo', cost: 18 },
  { id: 'partyHat', name: 'Parti Şapkası', icon: 'partyHat', cost: 24 },
  { id: 'ninjaBand', name: 'Ninja Bandı', icon: 'ninjaBand', cost: 30 },
];

const SAVE_KEY = 'funball_save_v1';
const VIEW_H = 720;
const BALL_R = 22;
const MAX_HEARTS = 5;
const TOTAL_LEVELS = 100;

const BIOMES: BiomeTheme[] = [
  {
    id: 0,
    label: '1. Yeşil Çayır',
    skyTop: '#0284c7',
    skyBottom: '#bae6fd',
    hillColor: '#65a30d',
    groundTop: '#22c55e',
    groundSide: '#854d0e',
    waterTop: '#38bdf8',
    waterDeep: '#0369a1',
    platformKind: 'grass',
  },
  {
    id: 1,
    label: '2. Göl Vadisi',
    skyTop: '#0e7490',
    skyBottom: '#cffafe',
    hillColor: '#15803d',
    groundTop: '#16a34a',
    groundSide: '#713f12',
    waterTop: '#22d3ee',
    waterDeep: '#0e7490',
    platformKind: 'grass',
  },
  {
    id: 2,
    label: '3. Altın Çöl',
    skyTop: '#d97706',
    skyBottom: '#fef3c7',
    hillColor: '#ca8a04',
    groundTop: '#fbbf24',
    groundSide: '#b45309',
    waterTop: '#38bdf8',
    waterDeep: '#0284c7',
    platformKind: 'stone',
  },
  {
    id: 3,
    label: '4. Karlı Dağlar',
    skyTop: '#1d4ed8',
    skyBottom: '#e0f2fe',
    hillColor: '#94a3b8',
    groundTop: '#f8fafc',
    groundSide: '#64748b',
    waterTop: '#7dd3fc',
    waterDeep: '#0369a1',
    platformKind: 'stone',
  },
  {
    id: 4,
    label: '5. Gün Batımı',
    skyTop: '#9a3412',
    skyBottom: '#fed7aa',
    hillColor: '#b45309',
    groundTop: '#f97316',
    groundSide: '#7c2d12',
    waterTop: '#38bdf8',
    waterDeep: '#075985',
    platformKind: 'stone',
  },
  {
    id: 5,
    label: '6. Zümrüt Orman',
    skyTop: '#065f46',
    skyBottom: '#a7f3d0',
    hillColor: '#047857',
    groundTop: '#10b981',
    groundSide: '#422006',
    waterTop: '#2dd4bf',
    waterDeep: '#115e59',
    platformKind: 'grass',
  },
  {
    id: 6,
    label: '7. Taş Kale',
    skyTop: '#334155',
    skyBottom: '#cbd5e1',
    hillColor: '#475569',
    groundTop: '#94a3b8',
    groundSide: '#475569',
    waterTop: '#38bdf8',
    waterDeep: '#0c4a6e',
    platformKind: 'stone',
  },
  {
    id: 7,
    label: '8. Lav Vadisi',
    skyTop: '#450a0a',
    skyBottom: '#fb923c',
    hillColor: '#57534e',
    groundTop: '#78716c',
    groundSide: '#292524',
    waterTop: '#fb923c',
    waterDeep: '#c2410c',
    platformKind: 'stone',
  },
  {
    id: 8,
    label: '9. Bulut Adaları',
    skyTop: '#0369a1',
    skyBottom: '#f0f9ff',
    hillColor: '#7dd3fc',
    groundTop: '#38bdf8',
    groundSide: '#1e40af',
    waterTop: '#67e8f9',
    waterDeep: '#0284c7',
    platformKind: 'grass',
  },
  {
    id: 9,
    label: '10. Kraliyet Kalesi',
    skyTop: '#312e81',
    skyBottom: '#fbcfe8',
    hillColor: '#7e22ce',
    groundTop: '#a855f7',
    groundSide: '#3b0764',
    waterTop: '#818cf8',
    waterDeep: '#3730a3',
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
    const tier = Math.floor((id - 1) / 10);
    const rng = mulberry32(id * 9157 + 1337);

    const platforms: PlatformDef[] = [];
    const movers: MoverDef[] = [];
    const springs: SpringDef[] = [];
    const crates: CrateDef[] = [];
    const spikes: SpikeDef[] = [];
    const waters: WaterDef[] = [];
    const enemies: EnemyDef[] = [];
    const stars: StarDef[] = [];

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
      if (curY - nextY > 92 && platforms.length > 0) {
        const prev = platforms[platforms.length - 1];
        if (prev.w >= 140) {
          springs.push({ x: prev.x + prev.w - 76, y: prev.y, w: 56, power: 860 });
        }
      }
      curY = nextY;

      const pw = 300 + Math.floor(rng() * 210);
      platforms.push({ x: curX, y: curY, w: pw, h: 745 - curY, kind: biome.platformKind });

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

      if (s === midIndex) {
        checkpointX = curX + 68;
        checkpointY = curY;
      }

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
        ? '100. Büyük Kraliyet Finali'
        : isBossLevel
          ? `${id}. ${shortBiome} Patronu`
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
    if (!raw) {
      return {
        unlockedLevel: 1,
        levelStars: {},
        shopStars: 0,
        ownedSkins: ['blue'],
        selectedSkin: 'blue',
        ownedHats: ['goldCrown'],
        selectedHat: 'goldCrown',
      };
    }
    const parsed = JSON.parse(raw) as Partial<FunBallSave>;
    const unlocked =
      typeof parsed.unlockedLevel === 'number' && parsed.unlockedLevel >= 1
        ? Math.min(LEVELS.length, Math.floor(parsed.unlockedLevel))
        : 1;
    const stars: Record<number, number> = {};
    let totalEarned = 0;
    if (parsed.levelStars && typeof parsed.levelStars === 'object') {
      for (const lv of LEVELS) {
        const val = Number((parsed.levelStars as Record<string, unknown>)[String(lv.id)]);
        if (Number.isFinite(val) && val >= 0) {
          const clamped = Math.min(3, Math.floor(val));
          stars[lv.id] = clamped;
          totalEarned += clamped;
        }
      }
    }
    const shopStars =
      typeof parsed.shopStars === 'number' && parsed.shopStars >= 0
        ? Math.floor(parsed.shopStars)
        : totalEarned;

    const validSkins = new Set<BallSkinId>(BALL_SKINS.map((s) => s.id));
    const ownedSkins = Array.isArray(parsed.ownedSkins)
      ? parsed.ownedSkins.filter((id): id is BallSkinId => validSkins.has(id as BallSkinId))
      : [];
    if (!ownedSkins.includes('blue')) ownedSkins.unshift('blue');
    const selectedSkin =
      parsed.selectedSkin && ownedSkins.includes(parsed.selectedSkin) ? parsed.selectedSkin : 'blue';

    const validHats = new Set<BallHatId>(BALL_HATS.map((h) => h.id));
    const ownedHats = Array.isArray(parsed.ownedHats)
      ? parsed.ownedHats.filter((id): id is BallHatId => validHats.has(id as BallHatId))
      : [];
    if (!ownedHats.includes('goldCrown')) ownedHats.unshift('goldCrown');
    const selectedHat =
      parsed.selectedHat && ownedHats.includes(parsed.selectedHat) ? parsed.selectedHat : 'goldCrown';

    return {
      unlockedLevel: unlocked,
      levelStars: stars,
      shopStars,
      ownedSkins,
      selectedSkin,
      ownedHats,
      selectedHat,
    };
  } catch {
    return {
      unlockedLevel: 1,
      levelStars: {},
      shopStars: 0,
      ownedSkins: ['blue'],
      selectedSkin: 'blue',
      ownedHats: ['goldCrown'],
      selectedHat: 'goldCrown',
    };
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

/**
 * Mounts the 2D Red Ball-style Fun-Ball platformer with 100 levels,
 * royal-blue crowned hero ball (with funny crooked/falling jump face & zero jump effects),
 * clumsy corner-rolling square villains, bottom-left Can Barı, Down fast-drop, and D-Pad.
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
  const hudStars = document.createElement('div');
  hudStars.className = 'fb-pill';
  const btnRestart = document.createElement('button');
  btnRestart.type = 'button';
  btnRestart.className = 'fb-hud-btn';
  btnRestart.textContent = 'Baştan';
  hud.append(hudLevel, hudStars, btnRestart);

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

  // Start / 100-Level Select Overlay (with corner Market button — hidden during gameplay!)
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fb-overlay';

  const btnCornerMarket = document.createElement('button');
  btnCornerMarket.type = 'button';
  btnCornerMarket.className = 'fb-corner-market-btn';
  btnCornerMarket.textContent = 'Market';

  const marketModal = document.createElement('div');
  marketModal.className = 'fb-market-panel hidden';
  const marketHeader = document.createElement('div');
  marketHeader.className = 'fb-market-header';
  const marketTitle = document.createElement('div');
  marketTitle.className = 'fb-market-title';
  const btnCloseMarket = document.createElement('button');
  btnCloseMarket.type = 'button';
  btnCloseMarket.className = 'fb-market-close';
  btnCloseMarket.textContent = 'Kapat';
  marketHeader.append(marketTitle, btnCloseMarket);
  const marketBody = document.createElement('div');
  marketBody.className = 'fb-market-body';
  marketModal.append(marketHeader, marketBody);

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
  titleSub.textContent = 'Mavi Kral Topu · 100 Bölüm · Zıpla ve Kara Kareleri Ez!';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(heroLogo, titleWrap);

  const btnContinue = document.createElement('button');
  btnContinue.type = 'button';
  btnContinue.className = 'fb-continue-btn fb-big-play-btn';

  const btnToggleLevels = document.createElement('button');
  btnToggleLevels.type = 'button';
  btnToggleLevels.className = 'fb-sec-btn fb-levels-toggle-btn';
  btnToggleLevels.textContent = 'Bölümler (1–100)';

  const levelSelectWrap = document.createElement('div');
  levelSelectWrap.className = 'fb-level-select-wrap hidden';

  const worldTabs = document.createElement('div');
  worldTabs.className = 'fb-world-tabs';

  const levelGrid = document.createElement('div');
  levelGrid.className = 'fb-level-grid fb-level-grid-10';

  levelSelectWrap.append(worldTabs, levelGrid);

  const hintDiv = document.createElement('div');
  hintDiv.className = 'fb-hint';
  hintDiv.textContent = '◀ ▶ Yuvarlan · ⬆ Zıpla · ▼ Direkt Aşağı İn (Ok Tuşları / WASD)';
  startOverlay.append(btnCornerMarket, heroRow, btnContinue, btnToggleLevels, levelSelectWrap, marketModal, hintDiv);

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
  btnEndLevels.textContent = 'Bölümler';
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
  let showLevelPicker = false;
  let showMarket = false;
  let activeWorldTab = Math.floor((save.unlockedLevel - 1) / 10);
  let currentLevel = LEVELS[0];
  let ballX = 90;
  let ballY = 500;
  let ballVx = 0;
  let ballVy = 0;
  let ballAngle = 0;
  let facingDir = 1;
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
  const particles: Particle[] = [];

  const keys = new Set<string>();
  let holdLeft = false;
  let holdRight = false;
  let holdJump = false;
  let holdDown = false;

  const spawnBurst = (x: number, y: number, color: string, count: number, text?: string) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / Math.max(1, count) + Math.random() * 0.4;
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

  const renderMarket = () => {
    btnCornerMarket.innerHTML = `Market (${save.shopStars} ${iconStar(14)})`;
    marketModal.classList.toggle('hidden', !showMarket);
    if (!showMarket) return;

    marketTitle.innerHTML = `Fun-Ball Marketi · ${save.shopStars} ${iconStar(15)}`;
    marketBody.innerHTML = '';

    const skinHeading = document.createElement('div');
    skinHeading.className = 'fb-market-sec';
    skinHeading.textContent = 'Top Renkleri';
    const skinGrid = document.createElement('div');
    skinGrid.className = 'fb-market-grid';
    for (const skin of BALL_SKINS) {
      const owned = save.ownedSkins.includes(skin.id);
      const selected = save.selectedSkin === skin.id;
      const card = document.createElement('div');
      card.className = `fb-market-card${selected ? ' selected' : ''}`;

      const sw = document.createElement('div');
      if (skin.badgeIcon) {
        sw.className = 'fb-svg-preview';
        sw.innerHTML = ballSkinSvg(skin.badgeIcon, 34);
      } else {
        sw.className = 'fb-skin-dot';
        sw.style.background = skin.isRainbow
          ? 'linear-gradient(135deg, #ef4444, #facc15, #22c55e, #38bdf8, #a855f7)'
          : `radial-gradient(circle at 35% 30%, ${skin.light}, ${skin.mid} 45%, ${skin.dark})`;
      }

      const nm = document.createElement('div');
      nm.className = 'fb-market-name';
      nm.textContent = skin.name;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fb-market-buy active' : 'fb-market-buy';
      if (selected) btn.textContent = 'Seçili';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.innerHTML = `${skin.cost} ${iconStar(12)}`;
        btn.disabled = save.shopStars < skin.cost;
      }
      btn.addEventListener('click', () => {
        if (owned) {
          save.selectedSkin = skin.id;
          writeSave(save);
          playNote(523.25, 0.12);
          renderMarket();
          return;
        }
        if (save.shopStars < skin.cost) return;
        save.shopStars -= skin.cost;
        save.ownedSkins.push(skin.id);
        save.selectedSkin = skin.id;
        writeSave(save);
        playNote(783.99, 0.2);
        renderMarket();
      });
      card.append(sw, nm, btn);
      skinGrid.appendChild(card);
    }

    const hatHeading = document.createElement('div');
    hatHeading.className = 'fb-market-sec';
    hatHeading.textContent = 'Taç ve Şapkalar';
    const hatGrid = document.createElement('div');
    hatGrid.className = 'fb-market-grid';
    for (const hat of BALL_HATS) {
      const owned = save.ownedHats.includes(hat.id);
      const selected = save.selectedHat === hat.id;
      const card = document.createElement('div');
      card.className = `fb-market-card${selected ? ' selected' : ''}`;

      const ic = document.createElement('div');
      ic.className = 'fb-svg-preview';
      ic.innerHTML = ballHatSvg(hat.icon, 32);

      const nm = document.createElement('div');
      nm.className = 'fb-market-name';
      nm.textContent = hat.name;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fb-market-buy active' : 'fb-market-buy';
      if (selected) btn.textContent = 'Takılı';
      else if (owned) btn.textContent = 'Tak';
      else {
        btn.innerHTML = `${hat.cost} ${iconStar(12)}`;
        btn.disabled = save.shopStars < hat.cost;
      }
      btn.addEventListener('click', () => {
        if (owned) {
          save.selectedHat = hat.id;
          writeSave(save);
          playNote(587.33, 0.12);
          renderMarket();
          return;
        }
        if (save.shopStars < hat.cost) return;
        save.shopStars -= hat.cost;
        save.ownedHats.push(hat.id);
        save.selectedHat = hat.id;
        writeSave(save);
        playNote(880, 0.2);
        renderMarket();
      });
      card.append(ic, nm, btn);
      hatGrid.appendChild(card);
    }

    marketBody.append(skinHeading, skinGrid, hatHeading, hatGrid);
  };

  const renderLevelGrid = () => {
    btnContinue.textContent = `OYNA (Bölüm ${save.unlockedLevel})`;
    levelSelectWrap.classList.toggle('hidden', !showLevelPicker);
    btnToggleLevels.textContent = showLevelPicker ? 'Bölümleri Gizle' : 'Bölümler (1–100)';
    renderMarket();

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
      st.innerHTML = unlocked
        ? renderStarsRowHtml(stCount, 3, 14)
        : `${iconLock(12)} Kilitli`;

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
    hudHeartsIcons.innerHTML = renderHeartsHtml(clampedHearts, MAX_HEARTS, 15);
    hudHeartsNum.textContent = `Can: ${clampedHearts}/${MAX_HEARTS}`;
    hudHpFill.style.width = `${(clampedHearts / MAX_HEARTS) * 100}%`;
    hudHpFill.dataset.level = clampedHearts >= 4 ? 'high' : clampedHearts >= 2 ? 'mid' : 'low';
    hudStars.innerHTML = `${iconStar(14)} ${collectedStars}/3`;
  };

  const startLevel = (levelId: number) => {
    currentLevel = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    activeWorldTab = Math.floor((currentLevel.id - 1) / 10);
    ballX = currentLevel.spawnX;
    ballY = currentLevel.spawnY;
    ballVx = 0;
    ballVy = 0;
    ballAngle = 0;
    facingDir = 1;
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
    endTitle.textContent = isFinal ? '100 BÖLÜMÜN HEPSİNİ BİTİRDİN!' : 'BÖLÜM TAMAMLANDI!';
    endSub.innerHTML = `${currentLevel.name} · Yıldız: ${renderStarsRowHtml(collectedStars, 3, 15)} (${collectedStars}/3)`;
    btnNextOrRetry.textContent = isFinal ? 'Baştan Oyna' : `Bölüm ${currentLevel.id + 1}`;
    playNote(783.99, 0.28);
    syncHud();
  };

  const loseLevel = () => {
    mode = 'lost';
    endTitle.textContent = 'Canların Bitti!';
    endSub.textContent = `${currentLevel.name} bölümünü tekrar deneyebilirsin!`;
    btnNextOrRetry.textContent = 'Tekrar Dene';
    playNote(220, 0.28);
    syncHud();
  };

  const hurtPlayer = (now: number, fallReset: boolean) => {
    if (!fallReset && now < invulnUntil) return;
    hearts -= 1;
    invulnUntil = now + 1500;
    playNote(196, 0.2);
    spawnBurst(ballX, ballY, '#fb7185', 0, '-1 CAN');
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
      playNote(260, 0.06);
    } else {
      dropThroughUntil = now + 260;
      ballVy = Math.max(ballVy, 260);
    }
  };

  btnContinue.addEventListener('click', () => {
    showMarket = false;
    startLevel(save.unlockedLevel);
  });
  btnCornerMarket.addEventListener('click', () => {
    showMarket = !showMarket;
    if (showMarket) showLevelPicker = false;
    playNote(523.25, 0.1);
    renderLevelGrid();
  });
  btnCloseMarket.addEventListener('click', () => {
    showMarket = false;
    playNote(440, 0.08);
    renderMarket();
  });
  btnToggleLevels.addEventListener('click', () => {
    showLevelPicker = !showLevelPicker;
    if (showLevelPicker) showMarket = false;
    playNote(493.88, 0.08);
    renderLevelGrid();
  });
  btnRestart.addEventListener('click', () => startLevel(currentLevel.id));
  btnEndLevels.addEventListener('click', () => {
    mode = 'menu';
    showLevelPicker = true;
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
        if (ballVy > 150) {
          squashY = Math.max(0.66, 0.86 - (ballVy / 1000) * 0.22);
        }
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
      if (ballVx > 15) facingDir = 1;
      else if (ballVx < -15) facingDir = -1;

      // Jump (NO jump particle effects!)
      if (keys.has('ArrowUp') || keys.has('KeyW') || keys.has('Space') || holdJump) {
        if (grounded) jumpBuffer = 0.12;
      }
      coyoteTimer = Math.max(0, coyoteTimer - dt);
      jumpBuffer = Math.max(0, jumpBuffer - dt);
      if (jumpBuffer > 0 && coyoteTimer > 0) {
        ballVy = -620;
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
      // When standing still on ground, smoothly settle upright so the face never stays upside-down
      if (grounded && Math.abs(ballVx) < 18) {
        const nearestUpright = Math.round(ballAngle / (Math.PI * 2)) * (Math.PI * 2);
        ballAngle += (nearestUpright - ballAngle) * Math.min(1, dt * 8);
      }
      squashY += (1 - squashY) * Math.min(1, dt * 10);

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
            if (ballVy > 150) {
              squashY = Math.max(0.66, 0.86 - (ballVy / 1000) * 0.22);
            }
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

      // Platform & mover collision (bridges allow Down drop-through)
      grounded = false;
      standingMover = null;
      for (const p of currentLevel.platforms) {
        if (p.kind === 'bridge' && now < dropThroughUntil) continue;
        resolveSolidRect(p.x, p.y, p.w, p.h, null);
      }
      for (const m of movers) {
        resolveSolidRect(m.x, m.y, m.w, m.h, m);
      }

      // Springs (NO particle burst when bouncing!)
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
          grounded = false;
          playNote(659.25, 0.14);
        }
      }

      // Checkpoint
      if (!checkpointActive && Math.abs(ballX - currentLevel.checkpointX) < 36 && Math.abs(ballY - (currentLevel.checkpointY - 35)) < 70) {
        checkpointActive = true;
        respawnX = currentLevel.checkpointX;
        respawnY = currentLevel.checkpointY - 46;
        playNote(587.33, 0.18);
        spawnBurst(currentLevel.checkpointX, currentLevel.checkpointY - 45, '#4ade80', 10, 'Kayıt Noktası!');
      }

      // Stars (each collected star also adds to spendable shopStars!)
      for (const st of stars) {
        if (!st.collected && Math.hypot(ballX - st.x, ballY - st.y) < BALL_R + 20) {
          st.collected = true;
          collectedStars += 1;
          save.shopStars += 1;
          awardDotStars(1);
          writeSave(save);
          playNote(880, 0.12);
          spawnBurst(st.x, st.y, '#facc15', 10, '+1');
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
            ballVy = -500;
            playNote(587.33, 0.12);
            if (en.hp <= 0) {
              en.alive = false;
              spawnBurst(cx, cy, '#1e293b', 14);
              spawnBurst(cx, cy, '#f97316', 12);
              particles.push({
                x: cx,
                y: cy,
                vx: 0,
                vy: 0,
                life: 0.42,
                maxLife: 0.42,
                size: en.isBoss ? 58 : 34,
                color: '#facc15',
                kind: 'boom',
              });
            } else {
              spawnBurst(cx, en.y, '#facc15', 8);
              particles.push({
                x: cx,
                y: en.y + en.size * 0.4,
                vx: 0,
                vy: 0,
                life: 0.3,
                maxLife: 0.3,
                size: 28,
                color: '#fde047',
                kind: 'boom',
              });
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
      if (!p.text) p.vy += 320 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Smooth camera
    const viewScale = screenH / VIEW_H;
    const viewWorldW = screenW / Math.max(0.25, viewScale);
    const targetCamX = Math.max(
      0,
      Math.min(Math.max(0, currentLevel.worldWidth - viewWorldW), ballX - viewWorldW * 0.36),
    );
    camX += (targetCamX - camX) * Math.min(1, dt * 8);

    // Render crisp 2D World
    const biome = BIOMES[currentLevel.biomeIndex] ?? BIOMES[0];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sky = ctx.createLinearGradient(0, 0, 0, screenH);
    sky.addColorStop(0, biome.skyTop);
    sky.addColorStop(1, biome.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, screenW, screenH);

    // Fluffy clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    for (let i = 0; i < 7; i++) {
      const cx = ((i * 290 - camX * 0.16 + tSec * 12) % (screenW + 260) + (screenW + 260)) % (screenW + 260) - 130;
      const cy = 65 + (i % 3) * 52;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy - 8, 30, 0, Math.PI * 2);
      ctx.arc(cx + 52, cy, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rolling parallax hills
    ctx.fillStyle = biome.hillColor;
    ctx.globalAlpha = 0.55;
    for (let i = -1; i < 9; i++) {
      const hx = i * 310 - ((camX * 0.25) % 310);
      ctx.beginPath();
      ctx.arc(hx, screenH + 40, 210, Math.PI, 0);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.scale(viewScale, viewScale);
    ctx.translate(-camX, 0);

    // Water / Lava pools
    for (const w of currentLevel.waters) {
      const wg = ctx.createLinearGradient(0, w.y, 0, VIEW_H);
      wg.addColorStop(0, biome.waterTop);
      wg.addColorStop(1, biome.waterDeep);
      ctx.fillStyle = wg;
      ctx.fillRect(w.x, w.y, w.w, VIEW_H - w.y + 40);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = w.x; x <= w.x + w.w; x += 16) {
        const wy = w.y + Math.sin(tSec * 5 + x * 0.08) * 3.5;
        if (x === w.x) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }

    // Helper: draw dark-brown wooden corner nail dots on crates & wooden planks
    const drawCornerDots = (x: number, y: number, w: number, h: number, inset = 6, r = 2.8) => {
      const corners: [number, number][] = [
        [x + inset, y + inset],
        [x + w - inset, y + inset],
        [x + inset, y + h - inset],
        [x + w - inset, y + h - inset],
      ];
      for (const [cx, cy] of corners) {
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(cx - 0.6, cy - 0.6, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Solid platforms & bridges (wooden planks with 4 brown corner nail dots!)
    for (const p of currentLevel.platforms) {
      if (p.kind === 'bridge') {
        ctx.fillStyle = '#92400e';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();
        ctx.stroke();
        drawCornerDots(p.x, p.y, p.w, p.h, 6, 2.8);
      } else {
        ctx.fillStyle = biome.groundSide;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = biome.groundTop;
        ctx.fillRect(p.x, p.y, p.w, 18);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.4)';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      }
    }

    // Moving wooden platforms (with 4 brown corner nail dots!)
    for (const m of movers) {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(m.x, m.y, m.w, m.h, 7);
      ctx.fill();
      ctx.stroke();
      drawCornerDots(m.x, m.y, m.w, m.h, 6, 2.8);
    }

    // Pushable wooden crates (with 4 brown corner nail dots!)
    for (const c of crates) {
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3;
      ctx.fillRect(c.x, c.y, c.size, c.size);
      ctx.strokeRect(c.x, c.y, c.size, c.size);
      ctx.beginPath();
      ctx.moveTo(c.x + 7, c.y + 7);
      ctx.lineTo(c.x + c.size - 7, c.y + c.size - 7);
      ctx.moveTo(c.x + c.size - 7, c.y + 7);
      ctx.lineTo(c.x + 7, c.y + c.size - 7);
      ctx.stroke();
      drawCornerDots(c.x, c.y, c.size, c.size, 6.5, 3.1);
    }

    // Bouncy Springs
    for (const sp of springs) {
      const stretch = sp.animT * 18;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sp.x + 12, sp.y);
      ctx.lineTo(sp.x + sp.w - 12, sp.y - 7 - stretch * 0.5);
      ctx.lineTo(sp.x + 12, sp.y - 14 - stretch);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(sp.x, sp.y - 20 - stretch, sp.w, 10, 4);
      ctx.fill();
      ctx.stroke();
    }

    // Spikes
    for (const sk of currentLevel.spikes) {
      const count = Math.max(2, Math.floor(sk.w / 18));
      const sw = sk.w / count;
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      for (let i = 0; i < count; i++) {
        const bx = sk.x + i * sw;
        ctx.beginPath();
        ctx.moveTo(bx, sk.y);
        ctx.lineTo(bx + sw / 2, sk.y - 22);
        ctx.lineTo(bx + sw, sk.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Checkpoint Flag
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(currentLevel.checkpointX, currentLevel.checkpointY);
    ctx.lineTo(currentLevel.checkpointX, currentLevel.checkpointY - 72);
    ctx.stroke();
    ctx.fillStyle = checkpointActive ? '#22c55e' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(currentLevel.checkpointX + 2, currentLevel.checkpointY - 72);
    ctx.lineTo(currentLevel.checkpointX + 40, currentLevel.checkpointY - 58);
    ctx.lineTo(currentLevel.checkpointX + 2, currentLevel.checkpointY - 44);
    ctx.closePath();
    ctx.fill();

    // Finish Goal Flag
    const bossAlive = enemies.some((e) => e.isBoss && e.alive);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(currentLevel.goalX, currentLevel.goalY);
    ctx.lineTo(currentLevel.goalX, currentLevel.goalY - 96);
    ctx.stroke();
    ctx.fillStyle = bossAlive ? '#64748b' : '#22c55e';
    ctx.fillRect(currentLevel.goalX + 3, currentLevel.goalY - 96, 54, 34);
    if (bossAlive) {
      // Custom canvas padlock icon when boss is still alive
      const lx = currentLevel.goalX + 30;
      const ly = currentLevel.goalY - 76;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(lx, ly - 5, 5.5, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(lx - 7, ly - 5, 14, 11, 2.5);
      ctx.fill();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 13px system-ui';
      ctx.fillText('BİTİŞ', currentLevel.goalX + 10, currentLevel.goalY - 74);
    }

    // Collectible Stars
    for (const st of stars) {
      if (st.collected) continue;
      const sy = st.y + Math.sin(tSec * 4 + st.bobOffset) * 6;
      ctx.save();
      ctx.translate(st.x, sy);
      ctx.rotate(Math.sin(tSec * 3 + st.bobOffset) * 0.2);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2;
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

      if (en.rollPhase > 0.16 && en.rollPhase < 0.6) {
        const sx = en.x + s / 2 - en.dir * s * 0.42;
        const sy = en.y - lift - 4;
        for (const [dx, dy, dr] of [
          [sx, sy - 4, 3.2],
          [sx - en.dir * 8, sy + 2, 2.3],
        ] as [number, number, number][]) {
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
        ctx.fillStyle = '#facc15';
        ctx.fillRect(en.x + 2, en.y - lift - 18, ((s - 4) * en.hp) / en.maxHp, 6);
      }
    }

    // On the Red Ball-style Start Menu, animate the hero ball cheerfully bouncing on the meadow!
    const drawBallX = mode === 'menu' ? 220 + Math.sin(tSec * 1.1) * 90 : ballX;
    const drawBallY = mode === 'menu' ? 520 - Math.abs(Math.sin(tSec * 3.4)) * 78 : ballY;
    const drawAngle = mode === 'menu' ? tSec * 2.2 : ballAngle;

    // Glossy Royal-Blue King Ball Hero!
    if (now >= invulnUntil || Math.floor(now / 90) % 2 === 0 || mode === 'menu') {
      ctx.save();
      ctx.translate(drawBallX, drawBallY + BALL_R * (1 - squashY));
      ctx.scale(2 - squashY, squashY);

      ctx.save();
      const activeSkin = BALL_SKINS.find((sk) => sk.id === save.selectedSkin) ?? BALL_SKINS[0];

      if (activeSkin.id === 'dollar') {
        // Dollar Bill shape rotating with the hero!
        ctx.rotate(drawAngle);
        const dw = BALL_R * 2.25;
        const dh = BALL_R * 1.55;
        const dGrad = ctx.createLinearGradient(-dw / 2, -dh / 2, dw / 2, dh / 2);
        dGrad.addColorStop(0, '#bbf7d0');
        dGrad.addColorStop(0.5, '#22c55e');
        dGrad.addColorStop(1, '#15803d');
        ctx.fillStyle = dGrad;
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.roundRect(-dw / 2, -dh / 2, dw, dh, 7);
        ctx.fill();
        ctx.stroke();

        // Inner cream dollar border & corner $ marks
        ctx.strokeStyle = '#dcfce7';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-dw / 2 + 4, -dh / 2 + 4, dw - 8, dh - 8);

        ctx.fillStyle = 'rgba(20, 83, 45, 0.35)';
        ctx.font = '900 18px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', -dw * 0.31, 1);
        ctx.fillText('$', dw * 0.31, 1);
      } else {
        const bGrad = ctx.createRadialGradient(-BALL_R * 0.32, -BALL_R * 0.32, 3, 0, 0, BALL_R);
        if (activeSkin.isRainbow) {
          const hue = (tSec * 120) % 360;
          bGrad.addColorStop(0, `hsl(${hue}, 95%, 80%)`);
          bGrad.addColorStop(0.42, `hsl(${(hue + 50) % 360}, 90%, 55%)`);
          bGrad.addColorStop(1, `hsl(${(hue + 120) % 360}, 85%, 38%)`);
        } else {
          bGrad.addColorStop(0, activeSkin.light);
          bGrad.addColorStop(0.38, activeSkin.mid);
          bGrad.addColorStop(1, activeSkin.dark);
        }
        ctx.fillStyle = bGrad;
        ctx.strokeStyle = activeSkin.stroke;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, BALL_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Soccer ball pentagon patches or Basketball rib seams rotating with drawAngle!
        if (activeSkin.id === 'soccer' || activeSkin.id === 'basketball') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, BALL_R - 1, 0, Math.PI * 2);
          ctx.clip();
          ctx.rotate(drawAngle);
          if (activeSkin.id === 'soccer') {
            ctx.fillStyle = '#0f172a';
            const drawPent = (px: number, py: number, pr: number) => {
              ctx.beginPath();
              for (let k = 0; k < 5; k++) {
                const a = (k * Math.PI * 2) / 5 - Math.PI / 2;
                if (k === 0) ctx.moveTo(px + Math.cos(a) * pr, py + Math.sin(a) * pr);
                else ctx.lineTo(px + Math.cos(a) * pr, py + Math.sin(a) * pr);
              }
              ctx.closePath();
              ctx.fill();
            };
            drawPent(0, -BALL_R * 0.85, 7);
            drawPent(BALL_R * 0.82, -BALL_R * 0.22, 6.5);
            drawPent(-BALL_R * 0.82, -BALL_R * 0.22, 6.5);
            drawPent(BALL_R * 0.55, BALL_R * 0.78, 6.5);
            drawPent(-BALL_R * 0.55, BALL_R * 0.78, 6.5);
          } else {
            ctx.strokeStyle = '#431407';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(-BALL_R, 0);
            ctx.lineTo(BALL_R, 0);
            ctx.moveTo(0, -BALL_R);
            ctx.lineTo(0, BALL_R);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(-BALL_R * 0.9, 0, BALL_R * 0.85, -0.9, 0.9);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(BALL_R * 0.9, 0, BALL_R * 0.85, Math.PI - 0.9, Math.PI + 0.9);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Glossy sunlight highlight stays on top-left of the sphere
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.ellipse(-7, -9, 6, 3, -0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Iconic Red Ball 4-style hero face rotating naturally with ballAngle!
      const isFalling = !grounded && ballVy > 90;
      const blinkCycle = tSec % 3.6;
      const isBlinking = grounded && Math.abs(ballVx) < 25 && blinkCycle > 3.45;
      const lookX = facingDir * 3.2;
      const lookY = isFalling ? 1.8 : !grounded && ballVy < -80 ? -1.4 : 0;

      ctx.save();
      ctx.rotate(drawAngle);
      if (isFalling) {
        const fallPower = Math.min(1, (ballVy - 90) / 520);
        ctx.transform(1 + 0.05 * fallPower, 0.12 * fallPower * facingDir, -0.08 * fallPower, 0.97, 0, 1);
      }

      const eyeLX = -5.2 + lookX;
      const eyeRX = 5.6 + lookX;
      const eyeY = -3.2 + lookY * 0.4;

      if (isBlinking) {
        // Cute closed-eye blink curves
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(eyeLX, eyeY + 1, 3.8, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(eyeRX, eyeY + 1, 3.8, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      } else {
        // Big expressive tall oval Red Ball 4 eyes with crisp outlines
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(eyeLX, eyeY, 4.3, 5.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(eyeRX, eyeY, 4.3, 5.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Shiny dark pupils looking in movement direction
        const pupOffX = facingDir * 1.3;
        const pupOffY = lookY * 0.7;
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(eyeLX + pupOffX, eyeY + pupOffY, 2.2, 2.8, 0, 0, Math.PI * 2);
        ctx.ellipse(eyeRX + pupOffX, eyeY + pupOffY, 2.2, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Bright white anime/cartoon eye sparkles
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eyeLX + pupOffX - 0.8, eyeY + pupOffY - 1.1, 0.95, 0, Math.PI * 2);
        ctx.arc(eyeRX + pupOffX - 0.8, eyeY + pupOffY - 1.1, 0.95, 0, Math.PI * 2);
        ctx.fill();
      }

      // Brave, cheerful Red Ball 4 eyebrows
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(eyeLX - 4.2, eyeY - 7.8);
      ctx.lineTo(eyeLX + 3.4, eyeY - 6.6);
      ctx.moveTo(eyeRX + 4.2, eyeY - 7.8);
      ctx.lineTo(eyeRX - 3.4, eyeY - 6.6);
      ctx.stroke();

      // Cute confident Red Ball 4 smile (with bright white grin!)
      const mouthX = 0.2 + lookX;
      const mouthY = 6.2 + lookY * 0.3;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(mouthX - 6.5, mouthY - 0.5);
      ctx.quadraticCurveTo(mouthX, mouthY + 7.5, mouthX + 6.5, mouthY - 0.5);
      ctx.quadraticCurveTo(mouthX, mouthY + 1.2, mouthX - 6.5, mouthY - 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Upright Hat / Crown perched on top of the ball (from Market!)
      ctx.save();
      ctx.rotate(Math.max(-0.22, Math.min(0.22, ballVx * 0.0006)));
      const crownBaseY = -BALL_R + 3;
      if (save.selectedHat === 'halo') {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(0, crownBaseY - 9, 13, 4.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (save.selectedHat === 'partyHat') {
        ctx.fillStyle = '#ec4899';
        ctx.strokeStyle = '#831843';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, crownBaseY);
        ctx.lineTo(0, crownBaseY - 22);
        ctx.lineTo(12, crownBaseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(0, crownBaseY - 23, 3.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (save.selectedHat === 'ninjaBand') {
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-16, crownBaseY + 2, 32, 7, 3);
        ctx.fill();
        ctx.stroke();
        // Fluttering tail
        ctx.beginPath();
        ctx.moveTo(-15, crownBaseY + 5);
        ctx.lineTo(-27, crownBaseY + 1 + Math.sin(tSec * 14) * 3);
        ctx.lineTo(-24, crownBaseY + 8 + Math.sin(tSec * 14) * 3);
        ctx.closePath();
        ctx.fill();
      } else {
        // Golden Royal Crown or Sparkling Diamond Crown!
        const isDiamond = save.selectedHat === 'diamondCrown';
        const crownGrad = ctx.createLinearGradient(0, crownBaseY - 17, 0, crownBaseY);
        crownGrad.addColorStop(0, isDiamond ? '#e0f2fe' : '#fef08a');
        crownGrad.addColorStop(0.55, isDiamond ? '#38bdf8' : '#facc15');
        crownGrad.addColorStop(1, isDiamond ? '#0284c7' : '#eab308');
        ctx.fillStyle = crownGrad;
        ctx.strokeStyle = isDiamond ? '#0c4a6e' : '#a16207';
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

        for (const [px, py, pr] of [
          [-15, crownBaseY - 13.5, 2],
          [0, crownBaseY - 17.5, 2.4],
          [15, crownBaseY - 13.5, 2],
        ] as [number, number, number][]) {
          ctx.fillStyle = isDiamond ? '#bae6fd' : '#fde047';
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        ctx.fillStyle = isDiamond ? '#f43f5e' : '#ef4444';
        ctx.beginPath();
        ctx.arc(0, crownBaseY - 4.2, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isDiamond ? '#fde047' : '#06b6d4';
        ctx.beginPath();
        ctx.arc(-8, crownBaseY - 3.5, 1.7, 0, Math.PI * 2);
        ctx.arc(8, crownBaseY - 3.5, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.restore();
    }

    // Particles (stars, stomp, checkpoint — NO jump effects!)
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      if (p.kind === 'boom') {
        // Custom vector starburst explosion ring (no emoji!)
        const progress = 1 - p.life / p.maxLife;
        const outerR = p.size * (0.55 + progress * 0.75);
        const innerR = outerR * 0.48;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        const spikes = 10;
        for (let k = 0; k < spikes * 2; k++) {
          const ang = (k * Math.PI) / spikes;
          const rr = k % 2 === 0 ? outerR : innerR;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
          else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(0, 0, innerR * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.text) {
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

    ctx.restore();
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
    stage.remove();
  };
}
