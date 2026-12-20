import { iconStar, renderHeartsHtml, rocketDecoSvg, rocketWeaponSvg } from './customIcons';
import { awardDotStars } from './dotSystem';

export type ShipId = 'explorer' | 'stormX' | 'goldJupiter';
export type WeaponId = 'laser' | 'twin' | 'plasma' | 'spread' | 'rocket' | 'hyper' | 'adminMissile' | 'hackerMissile' | 'bonusMissile';
export type PaintId = 'default' | 'royalBlue' | 'neonGreen' | 'pinkStar' | 'lavaRed' | 'purpleGalaxy' | 'rainbow';
export type DecoId = 'none' | 'crown' | 'wings' | 'stars' | 'stickers' | 'rainbowTrail';

interface ShipDef {
  id: ShipId;
  name: string;
  desc: string;
  cost: number;
  bodyColor: string;
  trimColor: string;
  speedBonus: number;
  fireIntervalMs: number;
}

interface WeaponDef {
  id: WeaponId;
  name: string;
  desc: string;
  cost: number;
  color: string;
  accent: string;
  dmg: number;
  fireMult: number;
}

interface PaintDef {
  id: PaintId;
  name: string;
  cost: number;
  bodyColor: string;
  trimColor: string;
  isRainbow?: boolean;
}

interface DecoDef {
  id: DecoId;
  name: string;
  desc: string;
  cost: number;
}

interface JupiterSaveState {
  highScore: number;
  stars: number;
  pilotName: string;
  ownedShips: ShipId[];
  selectedShip: ShipId;
  ownedWeapons: WeaponId[];
  selectedWeapon: WeaponId;
  ownedPaints: PaintId[];
  selectedPaint: PaintId;
  ownedDecos: DecoId[];
  selectedDeco: DecoId;
}

interface StarBg {
  x: number;
  y: number;
  r: number;
  spd: number;
  alpha: number;
  tint: string;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  dmg: number;
  r?: number;
  kind?: 'laser' | 'plasma' | 'rocket' | 'admin' | 'hacker' | 'star';
}

interface EnemyBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hp: number;
  maxHp: number;
  rot: number;
  vRot: number;
  vertices: number[];
  tint: string;
}

interface UfoScout {
  x: number;
  y: number;
  baseX: number;
  vy: number;
  hp: number;
  maxHp: number;
  phase: number;
  shootCd: number;
}

interface BossShip {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  dir: number;
  shootCd: number;
  flashUntil: number;
}

interface StarPickup {
  x: number;
  y: number;
  vy: number;
  val: number;
  rot: number;
}

type PowerKind = 'shield' | 'triple' | 'magnet' | 'heart';

interface PowerOrb {
  x: number;
  y: number;
  vy: number;
  kind: PowerKind;
  phase: number;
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

const SAVE_KEY = 'jupiter_2011_save_v1';

const SHIPS: ShipDef[] = [
  {
    id: 'explorer',
    name: 'Kaşif Roket',
    desc: 'Dünya, Ay ve Jüpiter arasında hızlı başlangıç roketi.',
    cost: 0,
    bodyColor: '#f8fafc',
    trimColor: '#38bdf8',
    speedBonus: 1.0,
    fireIntervalMs: 185,
  },
  {
    id: 'stormX',
    name: 'Fırtına-X',
    desc: 'Uzay fırtınasından doğan turbo lazer roketi.',
    cost: 50,
    bodyColor: '#fed7aa',
    trimColor: '#f97316',
    speedBonus: 1.15,
    fireIntervalMs: 145,
  },
  {
    id: 'goldJupiter',
    name: 'Altın Roket',
    desc: 'Efsanevi altın zırh ve süper seri atış!',
    cost: 120,
    bodyColor: '#fef08a',
    trimColor: '#eab308',
    speedBonus: 1.25,
    fireIntervalMs: 118,
  },
];

const WEAPONS: WeaponDef[] = [
  {
    id: 'laser',
    name: 'Lazer Tabancası',
    desc: 'Hızlı ve dengeli başlangıç lazeri.',
    cost: 0,
    color: '#38bdf8',
    accent: '#bae6fd',
    dmg: 1,
    fireMult: 1.0,
  },
  {
    id: 'twin',
    name: 'Çift Lazer',
    desc: 'Aynı anda yan yana 2 güçlü lazer atar!',
    cost: 25,
    color: '#22d3ee',
    accent: '#a5f3fc',
    dmg: 1,
    fireMult: 0.92,
  },
  {
    id: 'plasma',
    name: 'Plazma Topu',
    desc: 'Dev mor enerji topu! Tek atışta 3 hasar!',
    cost: 55,
    color: '#c084fc',
    accent: '#f0abfc',
    dmg: 3,
    fireMult: 1.2,
  },
  {
    id: 'spread',
    name: 'Üçlü Saçma',
    desc: '3 yöne birden yaylım lazer fırlatır!',
    cost: 85,
    color: '#facc15',
    accent: '#fef08a',
    dmg: 1,
    fireMult: 1.02,
  },
  {
    id: 'rocket',
    name: 'Uzay Füzesi',
    desc: 'Alevli süper füze! Bossu bile çabucak eritir (4 hasar)!',
    cost: 130,
    color: '#f97316',
    accent: '#fde047',
    dmg: 4,
    fireMult: 1.35,
  },
  {
    id: 'hyper',
    name: 'Süper Yıldız Topu',
    desc: 'Efsanevi 5 yönlü altın plazma fırtınası!',
    cost: 200,
    color: '#fde047',
    accent: '#38bdf8',
    dmg: 2,
    fireMult: 0.95,
  },
  {
    id: 'adminMissile',
    name: 'Admin Füzesi',
    desc: 'EN GÜÇLÜ GİZLİ SİLAH! 3 dev Admin Füzesi fırlatır (8 hasar)!',
    cost: 250,
    color: '#f43f5e',
    accent: '#fde047',
    dmg: 8,
    fireMult: 0.78,
  },
  {
    id: 'hackerMissile',
    name: 'Hacker Füzesi',
    desc: 'SÜPER MATRIX FÜZESİ! Hedefi kendi bulan 5 yeşil Hacker Füzesi (12 hasar)!',
    cost: 320,
    color: '#22c55e',
    accent: '#4ade80',
    dmg: 12,
    fireMult: 0.72,
  },
  {
    id: 'bonusMissile',
    name: 'Bonus Füze',
    desc: 'EFSANE SİLAH! Aynı anda 5 dev yıldız fırlatır, her biri 20 hasar verir!',
    cost: 467,
    color: '#facc15',
    accent: '#f43f5e',
    dmg: 20,
    fireMult: 0.75,
  },
];

const PAINTS: PaintDef[] = [
  { id: 'default', name: 'Orijinal Boya', cost: 0, bodyColor: '#f8fafc', trimColor: '#38bdf8' },
  { id: 'royalBlue', name: 'Kral Mavisi', cost: 15, bodyColor: '#60a5fa', trimColor: '#1d4ed8' },
  { id: 'neonGreen', name: 'Neon Yeşil', cost: 20, bodyColor: '#4ade80', trimColor: '#15803d' },
  { id: 'pinkStar', name: 'Pembe Yıldız', cost: 25, bodyColor: '#f472b6', trimColor: '#be185d' },
  { id: 'lavaRed', name: 'Alev Kırmızısı', cost: 30, bodyColor: '#fb923c', trimColor: '#dc2626' },
  { id: 'purpleGalaxy', name: 'Galaksi Moru', cost: 35, bodyColor: '#c084fc', trimColor: '#6d28d9' },
  { id: 'rainbow', name: 'Gökkuşağı Boya', cost: 60, bodyColor: '#fde047', trimColor: '#38bdf8', isRainbow: true },
];

const DECOS: DecoDef[] = [
  { id: 'none', name: 'Süs Yok', desc: 'Sade roket görünümü.', cost: 0 },
  { id: 'crown', name: 'Kral Tacı', desc: 'Roketinin burnuna altın kral tacı takar!', cost: 20 },
  { id: 'stickers', name: 'Şimşek Çıkartması', desc: 'Gövdeye havalı sarı şimşek süsü ekler!', cost: 25 },
  { id: 'wings', name: 'Alev Kanatları', desc: 'Yan kanatlara parlayan ateş kanatları takar!', cost: 30 },
  { id: 'stars', name: 'Yıldız Halesi', desc: 'Roketinin etrafında dönen altın yıldızlar!', cost: 35 },
  { id: 'rainbowTrail', name: 'Gökkuşağı İzi', desc: 'Arkadan rengarenk gökkuşağı alevi çıkarır!', cost: 45 },
];

function createDefaultSave(): JupiterSaveState {
  return {
    highScore: 0,
    stars: 0,
    pilotName: 'Kaptan',
    ownedShips: ['explorer'],
    selectedShip: 'explorer',
    ownedWeapons: ['laser'],
    selectedWeapon: 'laser',
    ownedPaints: ['default'],
    selectedPaint: 'default',
    ownedDecos: ['none'],
    selectedDeco: 'none',
  };
}

function loadSave(): JupiterSaveState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<JupiterSaveState>;
    const validIds = new Set<ShipId>(SHIPS.map((s) => s.id));
    const owned = Array.isArray(parsed.ownedShips)
      ? parsed.ownedShips.filter((id): id is ShipId => validIds.has(id as ShipId))
      : [];
    if (!owned.includes('explorer')) owned.unshift('explorer');
    const selected =
      parsed.selectedShip && owned.includes(parsed.selectedShip) ? parsed.selectedShip : 'explorer';

    const validWeapons = new Set<WeaponId>(WEAPONS.map((w) => w.id));
    const ownedW = Array.isArray(parsed.ownedWeapons)
      ? parsed.ownedWeapons.filter((id): id is WeaponId => validWeapons.has(id as WeaponId))
      : [];
    if (!ownedW.includes('laser')) ownedW.unshift('laser');
    const selectedW =
      parsed.selectedWeapon && ownedW.includes(parsed.selectedWeapon) ? parsed.selectedWeapon : 'laser';

    const validPaints = new Set<PaintId>(PAINTS.map((p) => p.id));
    const ownedP = Array.isArray(parsed.ownedPaints)
      ? parsed.ownedPaints.filter((id): id is PaintId => validPaints.has(id as PaintId))
      : [];
    if (!ownedP.includes('default')) ownedP.unshift('default');
    const selectedP =
      parsed.selectedPaint && ownedP.includes(parsed.selectedPaint) ? parsed.selectedPaint : 'default';

    const validDecos = new Set<DecoId>(DECOS.map((d) => d.id));
    const ownedD = Array.isArray(parsed.ownedDecos)
      ? parsed.ownedDecos.filter((id): id is DecoId => validDecos.has(id as DecoId))
      : [];
    if (!ownedD.includes('none')) ownedD.unshift('none');
    const selectedD =
      parsed.selectedDeco && ownedD.includes(parsed.selectedDeco) ? parsed.selectedDeco : 'none';

    const cleanPilot =
      typeof parsed.pilotName === 'string' && parsed.pilotName.trim().length > 0
        ? parsed.pilotName.trim().slice(0, 18)
        : 'Kaptan';

    return {
      highScore: typeof parsed.highScore === 'number' && parsed.highScore >= 0 ? Math.floor(parsed.highScore) : 0,
      stars: typeof parsed.stars === 'number' && parsed.stars >= 0 ? Math.floor(parsed.stars) : 0,
      pilotName: cleanPilot,
      ownedShips: owned,
      selectedShip: selected,
      ownedWeapons: ownedW,
      selectedWeapon: selectedW,
      ownedPaints: ownedP,
      selectedPaint: selectedP,
      ownedDecos: ownedD,
      selectedDeco: selectedD,
    };
  } catch {
    return createDefaultSave();
  }
}

function writeSave(save: JupiterSaveState): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Mounts the fullscreen Jupiter 2011 space shooter adventure around Jupiter's orbit.
 */
export function mountJupiter2011Game(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let save = loadSave();

  const stage = document.createElement('div');
  stage.className = 'jp-stage';

  const canvas = document.createElement('canvas');
  canvas.className = 'jp-canvas';
  const ctx = canvas.getContext('2d')!;

  // Top-left compact HUD (leaves top-right corner clear for app bar)
  const hud = document.createElement('div');
  hud.className = 'jp-hud hidden';
  const hudPilot = document.createElement('div');
  hudPilot.className = 'jp-pill jp-pilot-pill';
  const hudScore = document.createElement('div');
  hudScore.className = 'jp-pill';
  const hudWave = document.createElement('div');
  hudWave.className = 'jp-pill';
  const hudHearts = document.createElement('div');
  hudHearts.className = 'jp-pill jp-hearts';
  const hudStars = document.createElement('div');
  hudStars.className = 'jp-pill';
  const hudWeapon = document.createElement('div');
  hudWeapon.className = 'jp-pill';
  const hudHigh = document.createElement('div');
  hudHigh.className = 'jp-pill';
  const btnOpenWeaponShop = document.createElement('button');
  btnOpenWeaponShop.type = 'button';
  btnOpenWeaponShop.className = 'jp-hud-btn jp-shop-hud-btn';
  btnOpenWeaponShop.textContent = 'Silah Marketi';
  const btnMenu = document.createElement('button');
  btnMenu.type = 'button';
  btnMenu.className = 'jp-hud-btn';
  btnMenu.textContent = 'Menü';
  hud.append(hudPilot, hudScore, hudWave, hudHearts, hudStars, hudWeapon, hudHigh, btnOpenWeaponShop, btnMenu);

  // Start / Hangar Overlay
  const startOverlay = document.createElement('div');
  startOverlay.className = 'jp-overlay';

  const heroRow = document.createElement('div');
  heroRow.className = 'jp-title-row';
  const logoImg = document.createElement('img');
  logoImg.src = './rocket-gun-icon.svg';
  logoImg.alt = 'Rocket-Gun';
  logoImg.className = 'jp-logo';
  const titleWrap = document.createElement('div');
  const titleH1 = document.createElement('h1');
  titleH1.className = 'jp-title';
  titleH1.textContent = 'ROCKET-GUN';
  const titleSub = document.createElement('div');
  titleSub.className = 'jp-subtitle';
  titleSub.textContent = 'Dünya, Ay ve Jüpiter · Uzay Roketi Macerası';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(logoImg, titleWrap);

  const statsBar = document.createElement('div');
  statsBar.className = 'jp-stats-bar';

  // Permanent Pilot Name Row
  const pilotRow = document.createElement('div');
  pilotRow.className = 'jp-pilot-row';
  const pilotLabel = document.createElement('span');
  pilotLabel.className = 'jp-pilot-label';
  pilotLabel.textContent = 'Pilot İsmi:';
  const pilotInput = document.createElement('input');
  pilotInput.type = 'text';
  pilotInput.maxLength = 18;
  pilotInput.className = 'jp-pilot-input';
  pilotInput.placeholder = 'İsmini yaz...';
  pilotInput.value = save.pilotName;
  const pilotSaveBtn = document.createElement('button');
  pilotSaveBtn.type = 'button';
  pilotSaveBtn.className = 'jp-pilot-save-btn';
  pilotSaveBtn.textContent = 'Kaydet ✓';
  const savePilotName = () => {
    const clean = pilotInput.value.trim().slice(0, 18) || 'Kaptan';
    save.pilotName = clean;
    pilotInput.value = clean;
    writeSave(save);
    playNote(659.25, 0.12);
    renderHangar();
    syncHud();
  };
  pilotSaveBtn.addEventListener('click', savePilotName);
  pilotInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') savePilotName();
  });
  pilotInput.addEventListener('blur', () => {
    const clean = pilotInput.value.trim().slice(0, 18) || 'Kaptan';
    if (clean !== save.pilotName) {
      save.pilotName = clean;
      writeSave(save);
      renderHangar();
      syncHud();
    }
  });
  pilotRow.append(pilotLabel, pilotInput, pilotSaveBtn);

  const shopTabs = document.createElement('div');
  shopTabs.className = 'jp-shop-tabs';
  const tabShipsBtn = document.createElement('button');
  tabShipsBtn.type = 'button';
  tabShipsBtn.className = 'jp-tab-btn active';
  tabShipsBtn.textContent = 'Roket Hangarı';
  const tabWeaponsBtn = document.createElement('button');
  tabWeaponsBtn.type = 'button';
  tabWeaponsBtn.className = 'jp-tab-btn';
  tabWeaponsBtn.textContent = 'Silah Marketi';
  const tabStyleBtn = document.createElement('button');
  tabStyleBtn.type = 'button';
  tabStyleBtn.className = 'jp-tab-btn';
  tabStyleBtn.textContent = 'Renk & Süs';
  shopTabs.append(tabShipsBtn, tabWeaponsBtn, tabStyleBtn);

  const hangarGrid = document.createElement('div');
  hangarGrid.className = 'jp-hangar-grid';

  const startPlayBtn = document.createElement('button');
  startPlayBtn.type = 'button';
  startPlayBtn.className = 'jp-play-btn';
  startPlayBtn.textContent = 'OYNA';

  const hintP = document.createElement('div');
  hintP.className = 'jp-hint';
  hintP.textContent = 'Fare / Parmağınla veya Ok Tuşlarıyla Gemiyi Sür · Yıldız Toplayıp Yeni Silahlar Aç!';

  startOverlay.append(heroRow, pilotRow, statsBar, shopTabs, hangarGrid, startPlayBtn, hintP);

  // Game Over Overlay
  const gameOverOverlay = document.createElement('div');
  gameOverOverlay.className = 'jp-overlay hidden';
  const goCard = document.createElement('div');
  goCard.className = 'jp-gameover-card';
  const goTitle = document.createElement('h2');
  goTitle.className = 'jp-go-title';
  goTitle.textContent = 'Görev Tamamlandı!';
  const goBadge = document.createElement('div');
  goBadge.className = 'jp-new-record hidden';
  goBadge.textContent = 'YENİ REKOR!';
  const goStats = document.createElement('div');
  goStats.className = 'jp-go-stats';
  const goBtns = document.createElement('div');
  goBtns.className = 'jp-go-btns';
  const btnRetry = document.createElement('button');
  btnRetry.type = 'button';
  btnRetry.className = 'jp-play-btn';
  btnRetry.textContent = 'Tekrar Oyna';
  const btnBackHangar = document.createElement('button');
  btnBackHangar.type = 'button';
  btnBackHangar.className = 'jp-sec-btn';
  btnBackHangar.textContent = 'Gemi Hangarı';
  goBtns.append(btnRetry, btnBackHangar);
  goCard.append(goTitle, goBadge, goStats, goBtns);
  gameOverOverlay.appendChild(goCard);

  // Bottom HUD bars: Can Barı (bottom-left) + Yıldız Barı (bottom-right)
  const bottomBars = document.createElement('div');
  bottomBars.className = 'jp-bottom-bars hidden';

  const jpHealthBox = document.createElement('div');
  jpHealthBox.className = 'jp-bar-box jp-hp-bar-box';
  const jpHpTop = document.createElement('div');
  jpHpTop.className = 'jp-bar-top';
  const jpHpHearts = document.createElement('span');
  jpHpHearts.className = 'jp-bar-hearts';
  const jpHpNum = document.createElement('span');
  jpHpNum.className = 'jp-bar-num';
  jpHpTop.append(jpHpHearts, jpHpNum);
  const jpHpTrack = document.createElement('div');
  jpHpTrack.className = 'jp-bar-track';
  const jpHpFill = document.createElement('div');
  jpHpFill.className = 'jp-bar-fill jp-hp-fill';
  const jpHpTicks = document.createElement('div');
  jpHpTicks.className = 'jp-bar-ticks';
  for (let i = 0; i < 5; i++) {
    const seg = document.createElement('span');
    seg.className = 'jp-bar-seg';
    jpHpTicks.appendChild(seg);
  }
  jpHpTrack.append(jpHpFill, jpHpTicks);
  jpHealthBox.append(jpHpTop, jpHpTrack);

  const jpStarBox = document.createElement('div');
  jpStarBox.className = 'jp-bar-box jp-star-bar-box';
  const jpStarTop = document.createElement('div');
  jpStarTop.className = 'jp-bar-top';
  const jpStarCountEl = document.createElement('span');
  jpStarCountEl.className = 'jp-bar-star-title';
  const jpStarGoalEl = document.createElement('span');
  jpStarGoalEl.className = 'jp-bar-num';
  jpStarTop.append(jpStarCountEl, jpStarGoalEl);
  const jpStarTrack = document.createElement('div');
  jpStarTrack.className = 'jp-bar-track';
  const jpStarFill = document.createElement('div');
  jpStarFill.className = 'jp-bar-fill jp-star-fill';
  jpStarTrack.appendChild(jpStarFill);
  jpStarBox.append(jpStarTop, jpStarTrack);

  bottomBars.append(jpHealthBox, jpStarBox);

  stage.append(canvas, hud, bottomBars, startOverlay, gameOverOverlay);
  container.appendChild(stage);

  let width = 1000;
  let height = 700;
  let dpr = 1;

  const starsBg: StarBg[] = [];
  const initStars = () => {
    starsBg.length = 0;
    const tints = ['#ffffff', '#bae6fd', '#fde68a', '#fbcfe8'];
    for (let i = 0; i < 110; i++) {
      starsBg.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.1,
        spd: 28 + Math.random() * 95,
        alpha: 0.35 + Math.random() * 0.65,
        tint: tints[i % tints.length],
      });
    }
  };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (starsBg.length === 0) initStars();
  };
  resize();
  window.addEventListener('resize', resize);

  // Active run state
  let mode: 'menu' | 'playing' | 'gameover' = 'menu';
  let score = 0;
  let runStars = 0;
  let wave = 1;
  let waveKills = 0;
  let hp = 5;
  const maxHp = 5;
  let playerX = width / 2;
  let playerY = height - 95;
  let targetX: number | null = null;
  let targetY: number | null = null;
  let invulnUntil = 0;
  let tripleUntil = 0;
  let shieldUntil = 0;
  let magnetUntil = 0;
  let lastShotAt = 0;
  let asteroidSpawnTimer = 0;
  let ufoSpawnTimer = 0;
  let boss: BossShip | null = null;

  const bullets: Bullet[] = [];
  const enemyBullets: EnemyBullet[] = [];
  const asteroids: Asteroid[] = [];
  const ufos: UfoScout[] = [];
  const starPickups: StarPickup[] = [];
  const powerOrbs: PowerOrb[] = [];
  const particles: Particle[] = [];
  const keys = new Set<string>();

  let activeShopTab: 'ships' | 'weapons' | 'style' = 'ships';

  const currentShipDef = (): ShipDef =>
    SHIPS.find((s) => s.id === save.selectedShip) ?? SHIPS[0];

  const currentWeaponDef = (): WeaponDef =>
    WEAPONS.find((w) => w.id === save.selectedWeapon) ?? WEAPONS[0];

  const currentPaintDef = (): PaintDef =>
    PAINTS.find((p) => p.id === save.selectedPaint) ?? PAINTS[0];

  const currentDecoDef = (): DecoDef =>
    DECOS.find((d) => d.id === save.selectedDeco) ?? DECOS[0];

  const spawnParticles = (x: number, y: number, color: string, count: number, text?: string) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 60 + Math.random() * 145;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
        size: 3 + Math.random() * 3.5,
        color,
      });
    }
    if (text) {
      particles.push({
        x,
        y: y - 10,
        vx: 0,
        vy: -52,
        life: 0.95,
        maxLife: 0.95,
        size: 16,
        color,
        text,
      });
    }
  };

  const escHtml = (s: string) =>
    s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] || ch);

  const renderHangar = () => {
    const curW = currentWeaponDef();
    const curD = currentDecoDef();
    statsBar.innerHTML = `Pilot: <strong>${escHtml(save.pilotName)}</strong> · Rekor: ${save.highScore} · ${iconStar(13)} ${save.stars} · ${rocketWeaponSvg(curW.id, 15)} ${curW.name} · ${rocketDecoSvg(curD.id, 15)} ${curD.name}`;
    tabShipsBtn.classList.toggle('active', activeShopTab === 'ships');
    tabWeaponsBtn.classList.toggle('active', activeShopTab === 'weapons');
    tabStyleBtn.classList.toggle('active', activeShopTab === 'style');
    hangarGrid.className = activeShopTab === 'style' ? 'jp-style-shop-wrap' : 'jp-hangar-grid';
    hangarGrid.innerHTML = '';

    if (activeShopTab === 'ships') {
      for (const ship of SHIPS) {
        const owned = save.ownedShips.includes(ship.id);
        const selected = save.selectedShip === ship.id;
        const card = document.createElement('div');
        card.className = `jp-ship-card${selected ? ' selected' : ''}`;

        const badge = document.createElement('div');
        badge.className = 'jp-ship-swatch';
        badge.style.background = `linear-gradient(135deg, ${ship.bodyColor}, ${ship.trimColor})`;

        const name = document.createElement('div');
        name.className = 'jp-ship-name';
        name.textContent = ship.name;

        const desc = document.createElement('div');
        desc.className = 'jp-ship-desc';
        desc.textContent = ship.desc;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = selected ? 'jp-ship-btn active' : 'jp-ship-btn';
        if (selected) {
          btn.textContent = 'Seçili';
        } else if (owned) {
          btn.textContent = 'Seç';
        } else {
          btn.innerHTML = `Aç (${ship.cost} ${iconStar(12)})`;
          btn.disabled = save.stars < ship.cost;
        }

        btn.addEventListener('click', () => {
          if (owned) {
            save.selectedShip = ship.id;
            writeSave(save);
            playNote(523.25, 0.14);
            renderHangar();
            return;
          }
          if (save.stars < ship.cost) return;
          save.stars -= ship.cost;
          save.ownedShips.push(ship.id);
          save.selectedShip = ship.id;
          writeSave(save);
          playNote(659.25, 0.22);
          renderHangar();
        });

        card.append(badge, name, desc, btn);
        hangarGrid.appendChild(card);
      }
    } else if (activeShopTab === 'weapons') {
      for (const weapon of WEAPONS) {
        const owned = save.ownedWeapons.includes(weapon.id);
        const selected = save.selectedWeapon === weapon.id;
        const card = document.createElement('div');
        card.className = `jp-ship-card${selected ? ' selected' : ''}${weapon.id === 'adminMissile' ? ' jp-admin-card' : ''}${weapon.id === 'hackerMissile' ? ' jp-hacker-card' : ''}${weapon.id === 'bonusMissile' ? ' jp-bonus-card' : ''}`;

        const badge = document.createElement('div');
        badge.className = 'jp-weapon-badge';
        badge.style.background = `linear-gradient(135deg, ${weapon.color}, ${weapon.accent})`;
        badge.innerHTML = rocketWeaponSvg(weapon.id, 30);

        const name = document.createElement('div');
        name.className = 'jp-ship-name';
        name.textContent = weapon.name;

        const desc = document.createElement('div');
        desc.className = 'jp-ship-desc';
        desc.textContent = weapon.desc;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = selected ? 'jp-ship-btn active' : 'jp-ship-btn';
        if (selected) {
          btn.textContent = 'Kuşanıldı';
        } else if (owned) {
          btn.textContent = 'Kuşan';
        } else {
          btn.innerHTML = `Satın Al (${weapon.cost} ${iconStar(12)})`;
          btn.disabled = save.stars < weapon.cost;
        }

        btn.addEventListener('click', () => {
          if (owned) {
            save.selectedWeapon = weapon.id;
            writeSave(save);
            playNote(587.33, 0.14);
            renderHangar();
            return;
          }
          if (save.stars < weapon.cost) return;
          save.stars -= weapon.cost;
          save.ownedWeapons.push(weapon.id);
          save.selectedWeapon = weapon.id;
          writeSave(save);
          playNote(783.99, 0.22);
          renderHangar();
        });

        card.append(badge, name, desc, btn);
        hangarGrid.appendChild(card);
      }
    } else {
      // Renk & Süs Marketi
      const paintTitle = document.createElement('div');
      paintTitle.className = 'jp-style-sec-title';
      paintTitle.textContent = 'Roket Renkleri';
      const paintGrid = document.createElement('div');
      paintGrid.className = 'jp-style-grid';
      for (const paint of PAINTS) {
        const owned = save.ownedPaints.includes(paint.id);
        const selected = save.selectedPaint === paint.id;
        const card = document.createElement('div');
        card.className = `jp-mini-card${selected ? ' selected' : ''}`;

        const sw = document.createElement('div');
        sw.className = 'jp-ship-swatch';
        sw.style.background = paint.isRainbow
          ? 'linear-gradient(135deg, #ef4444, #facc15, #22c55e, #38bdf8, #a855f7)'
          : `linear-gradient(135deg, ${paint.bodyColor}, ${paint.trimColor})`;

        const nm = document.createElement('div');
        nm.className = 'jp-ship-name';
        nm.textContent = paint.name;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = selected ? 'jp-ship-btn active' : 'jp-ship-btn';
        if (selected) {
          btn.textContent = 'Seçili';
        } else if (owned) {
          btn.textContent = 'Boya';
        } else {
          btn.innerHTML = `${paint.cost} ${iconStar(12)}`;
          btn.disabled = save.stars < paint.cost;
        }
        btn.addEventListener('click', () => {
          if (owned) {
            save.selectedPaint = paint.id;
            writeSave(save);
            playNote(523.25, 0.12);
            renderHangar();
            return;
          }
          if (save.stars < paint.cost) return;
          save.stars -= paint.cost;
          save.ownedPaints.push(paint.id);
          save.selectedPaint = paint.id;
          writeSave(save);
          playNote(659.25, 0.2);
          renderHangar();
        });
        card.append(sw, nm, btn);
        paintGrid.appendChild(card);
      }

      const decoTitle = document.createElement('div');
      decoTitle.className = 'jp-style-sec-title';
      decoTitle.textContent = 'Roket Süsleri';
      const decoGrid = document.createElement('div');
      decoGrid.className = 'jp-style-grid';
      for (const deco of DECOS) {
        const owned = save.ownedDecos.includes(deco.id);
        const selected = save.selectedDeco === deco.id;
        const card = document.createElement('div');
        card.className = `jp-mini-card${selected ? ' selected' : ''}`;

        const ic = document.createElement('div');
        ic.className = 'jp-deco-icon';
        ic.innerHTML = rocketDecoSvg(deco.id, 30);

        const nm = document.createElement('div');
        nm.className = 'jp-ship-name';
        nm.textContent = deco.name;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = selected ? 'jp-ship-btn active' : 'jp-ship-btn';
        if (selected) {
          btn.textContent = 'Takılı';
        } else if (owned) {
          btn.textContent = 'Tak';
        } else {
          btn.innerHTML = `${deco.cost} ${iconStar(12)}`;
          btn.disabled = save.stars < deco.cost;
        }
        btn.addEventListener('click', () => {
          if (owned) {
            save.selectedDeco = deco.id;
            writeSave(save);
            playNote(587.33, 0.12);
            renderHangar();
            return;
          }
          if (save.stars < deco.cost) return;
          save.stars -= deco.cost;
          save.ownedDecos.push(deco.id);
          save.selectedDeco = deco.id;
          writeSave(save);
          playNote(783.99, 0.2);
          renderHangar();
        });
        card.append(ic, nm, btn);
        decoGrid.appendChild(card);
      }

      hangarGrid.append(paintTitle, paintGrid, decoTitle, decoGrid);
    }
  };

  tabShipsBtn.addEventListener('click', () => {
    activeShopTab = 'ships';
    playNote(440, 0.08);
    renderHangar();
  });
  tabWeaponsBtn.addEventListener('click', () => {
    activeShopTab = 'weapons';
    playNote(523.25, 0.08);
    renderHangar();
  });
  tabStyleBtn.addEventListener('click', () => {
    activeShopTab = 'style';
    playNote(587.33, 0.08);
    renderHangar();
  });

  const syncHud = () => {
    hud.classList.toggle('hidden', mode !== 'playing');
    bottomBars.classList.toggle('hidden', mode !== 'playing');
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    gameOverOverlay.classList.toggle('hidden', mode !== 'gameover');

    const curW = currentWeaponDef();
    const clampedHp = Math.max(0, Math.min(maxHp, hp));
    hudPilot.textContent = `Pilot: ${save.pilotName}`;
    hudScore.textContent = `Skor: ${score}`;
    hudWave.textContent = `Dalga ${wave}`;
    hudHearts.innerHTML = renderHeartsHtml(clampedHp, maxHp, 15);
    hudStars.innerHTML = `${iconStar(13)} ${save.stars}`;
    hudWeapon.innerHTML = `${rocketWeaponSvg(curW.id, 15)} ${curW.name}`;
    hudHigh.textContent = `Rekor: ${save.highScore}`;

    // Bottom Can Barı
    jpHpHearts.innerHTML = renderHeartsHtml(clampedHp, maxHp, 15);
    jpHpNum.textContent = `Can: ${clampedHp}/${maxHp}`;
    jpHpFill.style.width = `${(clampedHp / maxHp) * 100}%`;
    jpHpFill.dataset.level = clampedHp >= 4 ? 'high' : clampedHp >= 2 ? 'mid' : 'low';

    // Bottom Yıldız Barı (total stars + run stars + progress toward next locked weapon)
    const nextLocked = WEAPONS.find((w) => !save.ownedWeapons.includes(w.id));
    const goalCost = nextLocked ? nextLocked.cost : 467;
    const pct = Math.max(4, Math.min(100, Math.round((save.stars / Math.max(1, goalCost)) * 100)));
    jpStarCountEl.innerHTML = `${iconStar(13)} Yıldız: ${save.stars} (+${runStars})`;
    jpStarGoalEl.innerHTML = nextLocked ? `Hedef: ${nextLocked.cost} ${iconStar(12)}` : 'Tüm Silahlar Açık!';
    jpStarFill.style.width = `${pct}%`;
  };

  const startRun = () => {
    score = 0;
    runStars = 0;
    wave = 1;
    waveKills = 0;
    hp = 5;
    playerX = width / 2;
    playerY = height - (width < 540 ? 124 : 108);
    targetX = null;
    targetY = null;
    invulnUntil = Date.now() + 1200;
    tripleUntil = 0;
    shieldUntil = 0;
    magnetUntil = 0;
    lastShotAt = 0;
    asteroidSpawnTimer = 0.4;
    ufoSpawnTimer = 2.6;
    boss = null;
    bullets.length = 0;
    enemyBullets.length = 0;
    asteroids.length = 0;
    ufos.length = 0;
    starPickups.length = 0;
    powerOrbs.length = 0;
    particles.length = 0;

    mode = 'playing';
    playNote(587.33, 0.18);
    syncHud();
  };

  const endRun = () => {
    const isNewRecord = score > save.highScore;
    if (isNewRecord) {
      save.highScore = score;
    }
    writeSave(save);
    mode = 'gameover';
    goBadge.classList.toggle('hidden', !isNewRecord);
    goTitle.textContent = `Harika Uçuş, ${save.pilotName}!`;
    goStats.innerHTML = `Skorun: ${score} · Ulaştığın Dalga: ${wave} · Topladığın Yıldız: +${runStars} ${iconStar(13)}`;
    playNote(261.63, 0.28);
    syncHud();
  };

  startPlayBtn.addEventListener('click', startRun);
  btnRetry.addEventListener('click', startRun);
  btnBackHangar.addEventListener('click', () => {
    mode = 'menu';
    renderHangar();
    syncHud();
  });
  btnOpenWeaponShop.addEventListener('click', () => {
    writeSave(save);
    activeShopTab = 'weapons';
    mode = 'menu';
    renderHangar();
    syncHud();
  });
  btnMenu.addEventListener('click', () => {
    writeSave(save);
    mode = 'menu';
    renderHangar();
    syncHud();
  });

  const fireLaser = (now: number, extraShot = false) => {
    const ship = currentShipDef();
    const weapon = currentWeaponDef();
    const interval = ship.fireIntervalMs * weapon.fireMult;
    if (!extraShot && now - lastShotAt < interval) return;
    lastShotAt = now;
    const isTriple = now < tripleUntil;

    if (weapon.id === 'laser') {
      bullets.push({ x: playerX, y: playerY - 26, vx: 0, vy: -760, color: ship.trimColor, dmg: 1, kind: 'laser' });
    } else if (weapon.id === 'twin') {
      bullets.push({ x: playerX - 11, y: playerY - 22, vx: 0, vy: -780, color: weapon.color, dmg: 1, kind: 'laser' });
      bullets.push({ x: playerX + 11, y: playerY - 22, vx: 0, vy: -780, color: weapon.color, dmg: 1, kind: 'laser' });
    } else if (weapon.id === 'plasma') {
      bullets.push({ x: playerX, y: playerY - 28, vx: 0, vy: -640, color: weapon.color, dmg: 3, r: 9, kind: 'plasma' });
    } else if (weapon.id === 'spread') {
      bullets.push({ x: playerX, y: playerY - 26, vx: 0, vy: -760, color: weapon.color, dmg: 1, kind: 'laser' });
      bullets.push({ x: playerX - 10, y: playerY - 20, vx: -135, vy: -725, color: weapon.accent, dmg: 1, kind: 'laser' });
      bullets.push({ x: playerX + 10, y: playerY - 20, vx: 135, vy: -725, color: weapon.accent, dmg: 1, kind: 'laser' });
    } else if (weapon.id === 'rocket') {
      bullets.push({ x: playerX, y: playerY - 30, vx: 0, vy: -610, color: weapon.color, dmg: 4, r: 8, kind: 'rocket' });
    } else if (weapon.id === 'bonusMissile') {
      // Bonus Füze: fires 5 gleaming golden stars, 20 damage each!
      for (const [ox, vx] of [
        [-22, -195],
        [-11, -95],
        [0, 0],
        [11, 95],
        [22, 195],
      ] as [number, number][]) {
        bullets.push({
          x: playerX + ox,
          y: playerY - 28,
          vx,
          vy: -740,
          color: '#fde047',
          dmg: 20,
          r: 11,
          kind: 'star',
        });
      }
    } else if (weapon.id === 'hackerMissile') {
      // Hacker Füzesi: 5 neon-green homing Matrix missiles (12 damage each!)
      for (const [ox, vx] of [
        [-22, -160],
        [-11, -75],
        [0, 0],
        [11, 75],
        [22, 160],
      ] as [number, number][]) {
        bullets.push({
          x: playerX + ox,
          y: playerY - 30,
          vx,
          vy: -760,
          color: '#22c55e',
          dmg: 12,
          r: 10,
          kind: 'hacker',
        });
      }
    } else if (weapon.id === 'adminMissile') {
      // Admin Füzesi: 3 huge golden-rainbow missiles with massive 8 damage each!
      for (const [ox, vx] of [
        [-16, -90],
        [0, 0],
        [16, 90],
      ] as [number, number][]) {
        bullets.push({
          x: playerX + ox,
          y: playerY - 32,
          vx,
          vy: -740,
          color: '#f43f5e',
          dmg: 8,
          r: 11,
          kind: 'admin',
        });
      }
    } else {
      // hyper: 5-way golden plasma storm
      for (const ang of [-210, -105, 0, 105, 210]) {
        bullets.push({
          x: playerX + ang * 0.06,
          y: playerY - 24,
          vx: ang,
          vy: -760,
          color: ang === 0 ? '#fde047' : '#38bdf8',
          dmg: 2,
          r: 6,
          kind: 'plasma',
        });
      }
    }

    if (isTriple) {
      bullets.push({ x: playerX - 16, y: playerY - 16, vx: -185, vy: -700, color: '#fde047', dmg: 1, kind: 'laser' });
      bullets.push({ x: playerX + 16, y: playerY - 16, vx: 185, vy: -700, color: '#fde047', dmg: 1, kind: 'laser' });
    }
    if (extraShot) {
      playNote(783.99, 0.06);
    }
  };

  const spawnAsteroid = () => {
    const tier = Math.random();
    const r = tier > 0.78 ? 34 : tier > 0.35 ? 23 : 15;
    const hpVal = tier > 0.78 ? 3 : tier > 0.35 ? 2 : 1;
    const verts: number[] = [];
    const pts = 9;
    for (let i = 0; i < pts; i++) {
      verts.push(0.76 + Math.random() * 0.36);
    }
    const tints = ['#a8a29e', '#d97706', '#b45309', '#94a3b8'];
    asteroids.push({
      x: 40 + Math.random() * Math.max(80, width - 80),
      y: -r - 12,
      vx: (Math.random() - 0.5) * (60 + wave * 6),
      vy: 115 + wave * 12 + Math.random() * 75,
      r,
      hp: hpVal,
      maxHp: hpVal,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 2.5,
      vertices: verts,
      tint: tints[Math.floor(Math.random() * tints.length)],
    });
  };

  const spawnUfo = () => {
    const bx = 70 + Math.random() * Math.max(100, width - 140);
    ufos.push({
      x: bx,
      baseX: bx,
      y: -30,
      vy: 75 + wave * 8,
      hp: 2 + Math.floor(wave / 3),
      maxHp: 2 + Math.floor(wave / 3),
      phase: Math.random() * Math.PI * 2,
      shootCd: 1.4 + Math.random() * 1.2,
    });
  };

  const spawnBoss = () => {
    const bossHp = 18 + wave * 6;
    boss = {
      x: width / 2,
      y: -70,
      hp: bossHp,
      maxHp: bossHp,
      dir: 1,
      shootCd: 1.4,
      flashUntil: 0,
    };
    spawnParticles(width / 2, 130, '#f97316', 16, `Dalga ${wave} Uzay Bossu!`);
    playNote(293.66, 0.24);
  };

  const maybeDropPowerOrb = (x: number, y: number) => {
    if (Math.random() > 0.16) return;
    const kinds: PowerKind[] = ['shield', 'triple', 'magnet', 'heart'];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    powerOrbs.push({ x, y, vy: 110, kind, phase: Math.random() * Math.PI * 2 });
  };

  const damagePlayer = (now: number) => {
    if (now < invulnUntil) return;
    if (now < shieldUntil) {
      shieldUntil = 0;
      invulnUntil = now + 900;
      playNote(440, 0.16);
      spawnParticles(playerX, playerY, '#38bdf8', 14, 'Kalkan Korudu!');
      return;
    }
    hp -= 1;
    invulnUntil = now + 1500;
    playNote(196, 0.22);
    spawnParticles(playerX, playerY, '#facc15', 0, '-1 CAN');
    syncHud();
    if (hp <= 0) {
      endRun();
    }
  };

  const advanceKill = () => {
    waveKills += 1;
    const need = 9 + wave * 3;
    if (waveKills >= need && !boss) {
      wave += 1;
      waveKills = 0;
      playNote(659.25, 0.22);
      spawnParticles(width / 2, 110, '#facc15', 14, `Dalga ${wave}!`);
      if (wave % 3 === 0) {
        spawnBoss();
      }
      syncHud();
    }
  };

  // Input handlers
  const onKeyDown = (e: KeyboardEvent) => {
    if (mode !== 'playing') return;
    keys.add(e.code);
    if (e.code === 'Space') {
      e.preventDefault();
      fireLaser(Date.now(), true);
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  const updatePointerPos = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    targetX = Math.max(26, Math.min(width - 26, clientX - rect.left));
    targetY = Math.max(70, Math.min(height - 34, clientY - rect.top));
  };

  const onPointerMove = (e: PointerEvent) => {
    if (mode !== 'playing') return;
    updatePointerPos(e.clientX, e.clientY);
  };
  const onPointerDown = (e: PointerEvent) => {
    if (mode !== 'playing') return;
    updatePointerPos(e.clientX, e.clientY);
    fireLaser(Date.now(), true);
  };
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);

  const drawBackdrop = (tSec: number) => {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#090d1f');
    sky.addColorStop(0.6, '#17153b');
    sky.addColorStop(1, '#2b1b3d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    for (const s of starsBg) {
      ctx.globalAlpha = s.alpha * (0.7 + 0.3 * Math.sin(tSec * 3 + s.x));
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 1. Ay (Moon) in upper-left space
    const moonBgX = width * 0.22;
    const moonBgY = height * 0.24;
    const moonBgR = Math.max(26, Math.min(width, height) * 0.068);
    const moonGlow = ctx.createRadialGradient(moonBgX, moonBgY, moonBgR * 0.8, moonBgX, moonBgY, moonBgR * 1.65);
    moonGlow.addColorStop(0, 'rgba(226, 232, 240, 0.28)');
    moonGlow.addColorStop(1, 'rgba(226, 232, 240, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonBgX, moonBgY, moonBgR * 1.65, 0, Math.PI * 2);
    ctx.fill();

    const moonGrad = ctx.createRadialGradient(
      moonBgX - moonBgR * 0.3,
      moonBgY - moonBgR * 0.3,
      moonBgR * 0.15,
      moonBgX,
      moonBgY,
      moonBgR,
    );
    moonGrad.addColorStop(0, '#f8fafc');
    moonGrad.addColorStop(0.65, '#cbd5e1');
    moonGrad.addColorStop(1, '#64748b');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(moonBgX, moonBgY, moonBgR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(100, 116, 139, 0.45)';
    for (const [cxOff, cyOff, cr] of [
      [-0.28, -0.18, 0.22],
      [0.32, 0.22, 0.18],
      [-0.12, 0.35, 0.14],
      [0.24, -0.28, 0.12],
    ]) {
      ctx.beginPath();
      ctx.arc(moonBgX + cxOff * moonBgR, moonBgY + cyOff * moonBgR, cr * moonBgR, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Dünya (Earth) in lower-left space
    const ex = width * 0.17;
    const ey = height * 0.72;
    const er = Math.min(width, height) * 0.16;
    const earthGlow = ctx.createRadialGradient(ex, ey, er * 0.85, ex, ey, er * 1.48);
    earthGlow.addColorStop(0, 'rgba(56, 189, 248, 0.32)');
    earthGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = earthGlow;
    ctx.beginPath();
    ctx.arc(ex, ey, er * 1.48, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.clip();

    const oceanGrad = ctx.createLinearGradient(ex - er, ey - er, ex + er, ey + er);
    oceanGrad.addColorStop(0, '#38bdf8');
    oceanGrad.addColorStop(0.55, '#0284c7');
    oceanGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(ex - er, ey - er, er * 2, er * 2);

    const drift = Math.sin(tSec * 0.18) * (er * 0.18);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(ex - er * 0.28 + drift, ey - er * 0.22, er * 0.34, er * 0.42, 0.25, 0, Math.PI * 2);
    ctx.ellipse(ex + er * 0.32 + drift, ey + er * 0.15, er * 0.38, er * 0.28, -0.3, 0, Math.PI * 2);
    ctx.ellipse(ex - er * 0.1 + drift, ey + er * 0.48, er * 0.26, er * 0.16, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.beginPath();
    ctx.ellipse(ex - er * 0.15 - drift * 0.5, ey - er * 0.52, er * 0.48, er * 0.11, -0.1, 0, Math.PI * 2);
    ctx.ellipse(ex + er * 0.2 - drift * 0.5, ey + er * 0.05, er * 0.42, er * 0.09, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Jüpiter (Jupiter) orbiting in upper-right distance
    const jx = width * 0.80;
    const jy = height * 0.30;
    const jr = Math.min(width, height) * 0.20;

    const glow = ctx.createRadialGradient(jx, jy, jr * 0.85, jx, jy, jr * 1.45);
    glow.addColorStop(0, 'rgba(249, 115, 22, 0.24)');
    glow.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(jx, jy, jr * 1.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(jx, jy, jr, 0, Math.PI * 2);
    ctx.clip();

    const jGrad = ctx.createLinearGradient(jx - jr, jy - jr, jx + jr, jy + jr);
    jGrad.addColorStop(0, '#fde68a');
    jGrad.addColorStop(0.35, '#f59e0b');
    jGrad.addColorStop(0.7, '#c2410c');
    jGrad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = jGrad;
    ctx.fillRect(jx - jr, jy - jr, jr * 2, jr * 2);

    const bandSpecs = [
      [-0.55, 0.16, 'rgba(254, 243, 199, 0.6)'],
      [-0.26, 0.12, 'rgba(154, 52, 18, 0.55)'],
      [-0.04, 0.18, 'rgba(254, 215, 170, 0.65)'],
      [0.24, 0.15, 'rgba(124, 45, 18, 0.6)'],
      [0.52, 0.14, 'rgba(253, 230, 138, 0.5)'],
    ];
    for (const [ry, rh, col] of bandSpecs as Array<[number, number, string]>) {
      ctx.fillStyle = col;
      ctx.fillRect(jx - jr, jy + ry * jr, jr * 2, rh * jr);
    }

    // Great Red Spot swirling slowly
    const spotX = jx + Math.sin(tSec * 0.22) * (jr * 0.22);
    const spotY = jy + jr * 0.22;
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(spotX, spotY, jr * 0.24, jr * 0.13, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Subtle icy orbital ring arc
    ctx.save();
    ctx.translate(jx, jy);
    ctx.rotate(-0.26);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, jr * 1.48, jr * 0.3, 0, -0.25, Math.PI + 0.25);
    ctx.stroke();
    ctx.restore();

    // Orbiting moon (Io / Europa)
    const moonX = jx + Math.cos(tSec * 0.45) * (jr * 1.55);
    const moonY = jy + Math.sin(tSec * 0.45) * (jr * 0.38);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 8, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawPlayerShip = (tSec: number, now: number) => {
    const ship = currentShipDef();
    const paint = currentPaintDef();
    const deco = currentDecoDef();
    if (now < invulnUntil && Math.floor(now / 90) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    const bodyCol = paint.isRainbow
      ? `hsl(${(tSec * 140) % 360}, 90%, 72%)`
      : paint.id === 'default'
        ? ship.bodyColor
        : paint.bodyColor;
    const trimCol = paint.isRainbow
      ? `hsl(${(tSec * 140 + 140) % 360}, 92%, 56%)`
      : paint.id === 'default'
        ? ship.trimColor
        : paint.trimColor;

    ctx.save();
    ctx.translate(playerX, playerY);

    // Thruster flame (or Rainbow Trail decoration!)
    const flameH = 14 + Math.sin(tSec * 36) * 5;
    if (deco.id === 'rainbowTrail') {
      const rbColors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
      for (let i = 0; i < rbColors.length; i++) {
        ctx.fillStyle = rbColors[i];
        const xOff = -10 + i * 4;
        ctx.fillRect(xOff - 2, 16, 4, flameH + 10 + Math.sin(tSec * 24 + i) * 4);
      }
    } else {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-7, 16);
      ctx.lineTo(0, 16 + flameH);
      ctx.lineTo(7, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(-4, 16);
      ctx.lineTo(0, 14 + flameH * 0.65);
      ctx.lineTo(4, 16);
      ctx.closePath();
      ctx.fill();
    }

    // Flame Wings decoration
    if (deco.id === 'wings') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-18, 2);
      ctx.lineTo(-38, 12 + Math.sin(tSec * 18) * 3);
      ctx.lineTo(-22, 18);
      ctx.moveTo(18, 2);
      ctx.lineTo(38, 12 + Math.sin(tSec * 18) * 3);
      ctx.lineTo(22, 18);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(-18, 6);
      ctx.lineTo(-31, 12);
      ctx.lineTo(-21, 16);
      ctx.moveTo(18, 6);
      ctx.lineTo(31, 12);
      ctx.lineTo(21, 16);
      ctx.fill();
    }

    // Swept wings
    ctx.fillStyle = trimCol;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(25, 16);
    ctx.lineTo(8, 12);
    ctx.lineTo(-8, 12);
    ctx.lineTo(-25, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Main hull
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(13, -4, 10, 18);
    ctx.lineTo(-10, 18);
    ctx.quadraticCurveTo(-13, -4, 0, -28);
    ctx.fill();
    ctx.stroke();

    // Canopy glass
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.ellipse(0, -6, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.ellipse(-1.5, -9, 1.5, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lightning sticker decoration on hull
    if (deco.id === 'stickers') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(2, 4);
      ctx.lineTo(-4, 11);
      ctx.lineTo(0, 11);
      ctx.lineTo(-2, 17);
      ctx.lineTo(5, 10);
      ctx.lineTo(1, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Golden Crown decoration perched on nose!
    if (deco.id === 'crown') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-9, -24);
      ctx.lineTo(-11, -35);
      ctx.lineTo(-4, -29);
      ctx.lineTo(0, -38);
      ctx.lineTo(4, -29);
      ctx.lineTo(11, -35);
      ctx.lineTo(9, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -27, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Orbiting Stars Halo decoration!
    if (deco.id === 'stars') {
      for (let i = 0; i < 4; i++) {
        const ang = tSec * 3.5 + (i * Math.PI) / 2;
        const sx = Math.cos(ang) * 32;
        const sy = Math.sin(ang) * 24 - 2;
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Pilot name badge floating right below the rocket
    ctx.font = '900 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.5;
    ctx.strokeText(save.pilotName, 0, 42);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(save.pilotName, 0, 42);

    // Shield aura
    if (now < shieldUntil) {
      ctx.strokeStyle = '#38bdf8';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -2, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  };

  let rafId = 0;
  let lastTs = performance.now();

  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const tSec = ts / 1000;
    const now = Date.now();

    for (const s of starsBg) {
      s.y += s.spd * dt * (mode === 'playing' ? 1.4 : 0.5);
      if (s.y > height + 6) {
        s.y = -6;
        s.x = Math.random() * width;
      }
    }

    if (mode === 'playing') {
      const ship = currentShipDef();
      const kbSpeed = 380 * ship.speedBonus;
      let kbDx = 0;
      let kbDy = 0;
      if (keys.has('ArrowLeft') || keys.has('KeyA')) kbDx -= 1;
      if (keys.has('ArrowRight') || keys.has('KeyD')) kbDx += 1;
      if (keys.has('ArrowUp') || keys.has('KeyW')) kbDy -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) kbDy += 1;

      if (kbDx !== 0 || kbDy !== 0) {
        targetX = null;
        targetY = null;
        const mag = Math.hypot(kbDx, kbDy);
        playerX += (kbDx / mag) * kbSpeed * dt;
        playerY += (kbDy / mag) * kbSpeed * dt;
      } else if (targetX !== null && targetY !== null) {
        const lerp = Math.min(1, dt * 13 * ship.speedBonus);
        playerX += (targetX - playerX) * lerp;
        playerY += (targetY - playerY) * lerp;
      }

      playerX = Math.max(26, Math.min(width - 26, playerX));
      const topLimit = width < 540 ? 118 : 70;
      const bottomLimit = height - (width < 540 ? 104 : 88);
      playerY = Math.max(topLimit, Math.min(bottomLimit, playerY));

      fireLaser(now, false);

      // Spawners
      if (!boss) {
        asteroidSpawnTimer -= dt;
        if (asteroidSpawnTimer <= 0) {
          spawnAsteroid();
          asteroidSpawnTimer = Math.max(0.32, 0.92 - wave * 0.05);
        }
        ufoSpawnTimer -= dt;
        if (ufoSpawnTimer <= 0) {
          spawnUfo();
          ufoSpawnTimer = Math.max(1.3, 3.2 - wave * 0.16);
        }
      }

      // Update bullets (with gentle auto-homing for Hacker Füzesi!)
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        if (b.kind === 'hacker') {
          let tx: number | null = null;
          let bestDist = 420;
          if (boss) {
            tx = boss.x;
            bestDist = Math.hypot(boss.x - b.x, boss.y - b.y);
          }
          for (const u of ufos) {
            const d = Math.hypot(u.x - b.x, u.y - b.y);
            if (d < bestDist) {
              bestDist = d;
              tx = u.x;
            }
          }
          for (const a of asteroids) {
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < bestDist) {
              bestDist = d;
              tx = a.x;
            }
          }
          if (tx !== null) {
            const desiredVx = Math.max(-420, Math.min(420, (tx - b.x) * 4.5));
            b.vx += (desiredVx - b.vx) * Math.min(1, dt * 8);
          }
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -20 || b.x < -20 || b.x > width + 20) {
          bullets.splice(i, 1);
        }
      }

      for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.x += eb.vx * dt;
        eb.y += eb.vy * dt;
        if (eb.y > height + 30 || eb.x < -30 || eb.x > width + 30) {
          enemyBullets.splice(i, 1);
          continue;
        }
        if (Math.hypot(eb.x - playerX, eb.y - playerY) < eb.r + 16) {
          enemyBullets.splice(i, 1);
          damagePlayer(now);
        }
      }

      // Update asteroids
      for (let i = asteroids.length - 1; i >= 0; i--) {
        const a = asteroids[i];
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.rot += a.vRot * dt;
        if (a.y > height + a.r + 20) {
          asteroids.splice(i, 1);
          continue;
        }
        if (Math.hypot(a.x - playerX, a.y - playerY) < a.r + 17) {
          asteroids.splice(i, 1);
          damagePlayer(now);
          continue;
        }
        let destroyed = false;
        for (let bi = bullets.length - 1; bi >= 0; bi--) {
          const b = bullets[bi];
          if (Math.hypot(b.x - a.x, b.y - a.y) < a.r + 6) {
            bullets.splice(bi, 1);
            a.hp -= b.dmg;
            spawnParticles(b.x, b.y, '#fde047', 4);
            if (a.hp <= 0) {
              destroyed = true;
              const pts = a.maxHp * 15;
              score += pts;
              starPickups.push({ x: a.x, y: a.y, vy: 88, val: a.maxHp, rot: 0 });
              maybeDropPowerOrb(a.x, a.y);
              spawnParticles(a.x, a.y, '#f97316', 10, `+${pts}`);
              playNote(392, 0.08);
              asteroids.splice(i, 1);
              advanceKill();
              syncHud();
              break;
            }
          }
        }
        if (destroyed) continue;
      }

      // Update UFO scouts
      for (let i = ufos.length - 1; i >= 0; i--) {
        const u = ufos[i];
        u.y += u.vy * dt;
        u.phase += dt * 3.1;
        u.x = Math.max(34, Math.min(width - 34, u.baseX + Math.sin(u.phase) * 58));
        u.shootCd -= dt;
        if (u.shootCd <= 0 && u.y > 40 && u.y < height * 0.65) {
          u.shootCd = Math.max(1.2, 2.3 - wave * 0.08);
          enemyBullets.push({ x: u.x, y: u.y + 14, vx: 0, vy: 250 + wave * 12, r: 5 });
        }
        if (u.y > height + 36) {
          ufos.splice(i, 1);
          continue;
        }
        if (Math.hypot(u.x - playerX, u.y - playerY) < 34) {
          ufos.splice(i, 1);
          damagePlayer(now);
          continue;
        }
        for (let bi = bullets.length - 1; bi >= 0; bi--) {
          const b = bullets[bi];
          if (Math.hypot(b.x - u.x, b.y - u.y) < 23) {
            bullets.splice(bi, 1);
            u.hp -= b.dmg;
            spawnParticles(b.x, b.y, '#38bdf8', 5);
            if (u.hp <= 0) {
              score += 35;
              starPickups.push({ x: u.x, y: u.y, vy: 85, val: 2, rot: 0 });
              maybeDropPowerOrb(u.x, u.y);
              spawnParticles(u.x, u.y, '#22d3ee', 12, '+35');
              playNote(523.25, 0.1);
              ufos.splice(i, 1);
              advanceKill();
              syncHud();
              break;
            }
          }
        }
      }

      // Update Jupiter Boss
      if (boss) {
        if (boss.y < 120) {
          boss.y += 80 * dt;
        } else {
          boss.x += boss.dir * (125 + wave * 6) * dt;
          if (boss.x < 95) {
            boss.x = 95;
            boss.dir = 1;
          } else if (boss.x > width - 95) {
            boss.x = width - 95;
            boss.dir = -1;
          }
          boss.shootCd -= dt;
          if (boss.shootCd <= 0) {
            boss.shootCd = 1.05;
            for (const vx of [-110, 0, 110]) {
              enemyBullets.push({ x: boss.x, y: boss.y + 32, vx, vy: 245, r: 6.5 });
            }
          }
        }
        if (Math.hypot(boss.x - playerX, boss.y - playerY) < 62) {
          damagePlayer(now);
        }
        for (let bi = bullets.length - 1; bi >= 0; bi--) {
          const b = bullets[bi];
          if (boss && Math.hypot(b.x - boss.x, b.y - boss.y) < 54) {
            bullets.splice(bi, 1);
            boss.hp -= b.dmg;
            boss.flashUntil = now + 80;
            spawnParticles(b.x, b.y, '#facc15', 4);
            if (boss.hp <= 0) {
              const bx = boss.x;
              const by = boss.y;
              boss = null;
              score += 250;
              hp = Math.min(maxHp, hp + 1);
              for (let k = -2; k <= 2; k++) {
                starPickups.push({ x: bx + k * 24, y: by, vy: 82 + Math.abs(k) * 8, val: 4, rot: 0 });
              }
              spawnParticles(bx, by, '#facc15', 26, 'BOSS YOK EDİLDİ! +250');
              playNote(783.99, 0.3);
              syncHud();
              break;
            }
          }
        }
      }

      // Star pickups
      for (let i = starPickups.length - 1; i >= 0; i--) {
        const st = starPickups[i];
        st.rot += dt * 4;
        const dist = Math.hypot(playerX - st.x, playerY - st.y);
        if (now < magnetUntil || dist < 95) {
          const pull = now < magnetUntil ? 420 : 210;
          st.x += ((playerX - st.x) / Math.max(1, dist)) * pull * dt;
          st.y += ((playerY - st.y) / Math.max(1, dist)) * pull * dt;
        } else {
          st.y += st.vy * dt;
        }
        if (dist < 28) {
          save.stars += st.val;
          runStars += st.val;
          awardDotStars(st.val);
          score += st.val * 5;
          writeSave(save);
          playNote(880, 0.08);
          spawnParticles(st.x, st.y, '#facc15', 6, `+${st.val}`);
          starPickups.splice(i, 1);
          syncHud();
          continue;
        }
        if (st.y > height + 25) starPickups.splice(i, 1);
      }

      // Power orbs
      for (let i = powerOrbs.length - 1; i >= 0; i--) {
        const p = powerOrbs[i];
        p.y += p.vy * dt;
        p.phase += dt * 5;
        if (Math.hypot(p.x - playerX, p.y - playerY) < 30) {
          if (p.kind === 'shield') {
            shieldUntil = now + 7000;
            spawnParticles(playerX, playerY, '#38bdf8', 12, 'KALKAN!');
          } else if (p.kind === 'triple') {
            tripleUntil = now + 8000;
            spawnParticles(playerX, playerY, '#facc15', 12, 'ÜÇLÜ LAZER!');
          } else if (p.kind === 'magnet') {
            magnetUntil = now + 8000;
            spawnParticles(playerX, playerY, '#c084fc', 12, 'MIKNATIS!');
          } else {
            hp = Math.min(maxHp, hp + 1);
            spawnParticles(playerX, playerY, '#22c55e', 12, '+1 CAN');
          }
          playNote(698.46, 0.16);
          powerOrbs.splice(i, 1);
          syncHud();
          continue;
        }
        if (p.y > height + 25) powerOrbs.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Render frame
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackdrop(tSec);

    if (mode === 'playing') {
      // Draw bullets (laser bolts, glowing plasma orbs, fiery rockets)
      for (const b of bullets) {
        if (b.kind === 'plasma') {
          const rad = b.r ?? 8;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(b.x, b.y, rad * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.kind === 'star') {
          // Spinning golden 5-pointed star projectile (Bonus Füze!)
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(tSec * 12 + b.x * 0.05);
          ctx.fillStyle = '#fde047';
          ctx.strokeStyle = '#ea580c';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const ang = (k * Math.PI) / 5 - Math.PI / 2;
            const rr = k % 2 === 0 ? 11 : 4.8;
            if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
            else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else if (b.kind === 'hacker') {
          // Neon-green Matrix Hacker Füzesi!
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - 20);
          ctx.lineTo(b.x + 7, b.y + 4);
          ctx.lineTo(b.x - 7, b.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#bbf7d0';
          ctx.fillRect(b.x - 2, b.y - 12, 4, 12);
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.arc(b.x, b.y + 7, 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.kind === 'admin') {
          // Huge glowing golden-crimson Admin Füzesi warhead!
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - 22);
          ctx.lineTo(b.x + 8, b.y + 4);
          ctx.lineTo(b.x - 8, b.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - 22);
          ctx.lineTo(b.x + 5, b.y - 8);
          ctx.lineTo(b.x - 5, b.y - 8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(b.x, b.y + 8, 6, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.kind === 'rocket') {
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - 16);
          ctx.lineTo(b.x + 6, b.y + 4);
          ctx.lineTo(b.x - 6, b.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(b.x, b.y + 7, 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.roundRect(b.x - 2.5, b.y - 10, 5, 18, 2.5);
          ctx.fill();
        }
      }
      for (const eb of enemyBullets) {
        ctx.fillStyle = '#f43f5e';
        ctx.strokeStyle = '#fecdd3';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(eb.x, eb.y, eb.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Draw asteroids
      for (const a of asteroids) {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.fillStyle = a.tint;
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let k = 0; k < a.vertices.length; k++) {
          const ang = (k * Math.PI * 2) / a.vertices.length;
          const rr = a.r * a.vertices[k];
          if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
          else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Draw UFO scouts
      for (const u of ufos) {
        ctx.save();
        ctx.translate(u.x, u.y);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(0, -4, 11, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 2, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        for (const ox of [-10, 0, 10]) {
          ctx.beginPath();
          ctx.arc(ox, 2, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw Boss
      if (boss) {
        ctx.save();
        ctx.translate(boss.x, boss.y);
        ctx.fillStyle = now < boss.flashUntil ? '#ffffff' : '#991b1b';
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 56, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(0, -10, 22, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        // Boss HP bar
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(-48, -44, 96, 9);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-47, -43, Math.max(0, (boss.hp / boss.maxHp) * 94), 7);
        ctx.restore();
      }

      // Draw Stars & Power Orbs
      for (const st of starPickups) {
        ctx.save();
        ctx.translate(st.x, st.y);
        ctx.rotate(st.rot);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const ang = (k * Math.PI) / 5 - Math.PI / 2;
          const r = k % 2 === 0 ? 10 : 4.5;
          if (k === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
          else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      const orbColors: Record<PowerKind, string> = {
        shield: '#38bdf8',
        triple: '#facc15',
        magnet: '#c084fc',
        heart: '#22c55e',
      };
      for (const p of powerOrbs) {
        const col = orbColors[p.kind];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = col;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 14 + Math.sin(p.phase) * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp custom vector symbol inside orb
        if (p.kind === 'shield') {
          ctx.fillStyle = '#e0f2fe';
          ctx.strokeStyle = '#0c4a6e';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, -7.5);
          ctx.lineTo(6.5, -4.5);
          ctx.lineTo(5.5, 2);
          ctx.quadraticCurveTo(0, 8, 0, 8);
          ctx.quadraticCurveTo(0, 8, -5.5, 2);
          ctx.lineTo(-6.5, -4.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (p.kind === 'triple') {
          ctx.fillStyle = '#fffbeb';
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(1.5, -8);
          ctx.lineTo(-5, 1);
          ctx.lineTo(0, 1);
          ctx.lineTo(-1.5, 8);
          ctx.lineTo(5, -1);
          ctx.lineTo(0, -1);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (p.kind === 'magnet') {
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'butt';
          ctx.beginPath();
          ctx.arc(0, -1, 5.5, Math.PI, 0, true);
          ctx.moveTo(-5.5, -1);
          ctx.lineTo(-5.5, -6);
          ctx.moveTo(5.5, -1);
          ctx.lineTo(5.5, -6);
          ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(-7.2, -7.2, 3.4, 3);
          ctx.fillRect(3.8, -7.2, 3.4, 3);
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(0, 6.5);
          ctx.bezierCurveTo(-9, 1, -9, -6.5, -3.5, -6.5);
          ctx.bezierCurveTo(-1, -6.5, 0, -4.2, 0, -3.2);
          ctx.bezierCurveTo(0, -4.2, 1, -6.5, 3.5, -6.5);
          ctx.bezierCurveTo(9, -6.5, 9, 1, 0, 6.5);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      drawPlayerShip(tSec, now);
    }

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

  renderHangar();
  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerdown', onPointerDown);
    writeSave(save);
  };
}
