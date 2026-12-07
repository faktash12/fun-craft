import {
  createFarmAnimalAgents,
  drawCustomChicken,
  drawCustomCow,
  drawCustomPondDuck,
  drawCustomSheep,
  drawPenReadyProp,
  updateFarmAnimalAgents,
} from './FunHayAnimals';

export type CropId = 'wheat' | 'corn' | 'carrot' | 'strawberry';
export type GoodId = CropId | 'egg' | 'milk' | 'wool' | 'bread' | 'cornbread' | 'cake';
export type AnimalId = 'chicken' | 'cow' | 'sheep';
export type BakeryId = 'bread' | 'cornbread' | 'cake';
export type FarmTool = 'sickle' | CropId;
export type ModalKind = 'barn' | 'bakery' | 'orders' | 'shop' | 'market' | 'farmName' | null;

interface GoodMeta {
  id: GoodId;
  name: string;
  sellPrice: number;
}

interface CropDef extends GoodMeta {
  id: CropId;
  seedCost: number;
  growMs: number;
  yieldCount: number;
  xp: number;
}

interface AnimalDef {
  id: AnimalId;
  title: string;
  unlockCost: number;
  feedGood: CropId;
  feedCount: number;
  productGood: GoodId;
  yieldCount: number;
  durationMs: number;
  xp: number;
}

interface BakeryDef {
  id: BakeryId;
  title: string;
  ingredients: Partial<Record<GoodId, number>>;
  productGood: GoodId;
  yieldCount: number;
  durationMs: number;
  xp: number;
}

interface PlotState {
  crop: CropId | null;
  plantedAt: number;
  readyAt: number;
}

interface TimedSlotState {
  unlocked: boolean;
  startedAt: number;
  readyAt: number;
}

interface FarmOrder {
  id: string;
  customer: string;
  item: GoodId;
  qty: number;
  rewardCoins: number;
  rewardXp: number;
}

interface FunHaySaveState {
  farmName: string;
  coins: number;
  diamonds: number;
  xp: number;
  level: number;
  activeTool: FarmTool;
  barn: Record<GoodId, number>;
  plots: PlotState[];
  animals: Record<AnimalId, TimedSlotState>;
  bakery: Record<BakeryId, { startedAt: number; readyAt: number }>;
  orders: FarmOrder[];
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

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface HitRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const SAVE_KEY = 'funhay_save_v1';
const DEFAULT_FARM_NAME = 'Benim Çiftliğim';
const VW = 1200;
const VH = 720;
const PLOT_COUNT = 15;

const CROPS: CropDef[] = [
  { id: 'wheat', name: 'Buğday', seedCost: 0, growMs: 4000, yieldCount: 2, sellPrice: 6, xp: 4 },
  { id: 'corn', name: 'Mısır', seedCost: 5, growMs: 7000, yieldCount: 2, sellPrice: 14, xp: 7 },
  { id: 'carrot', name: 'Havuç', seedCost: 10, growMs: 10000, yieldCount: 2, sellPrice: 26, xp: 11 },
  { id: 'strawberry', name: 'Çilek', seedCost: 18, growMs: 14000, yieldCount: 2, sellPrice: 45, xp: 16 },
];

const GOODS: Record<GoodId, GoodMeta> = {
  wheat: { id: 'wheat', name: 'Buğday', sellPrice: 6 },
  corn: { id: 'corn', name: 'Mısır', sellPrice: 14 },
  carrot: { id: 'carrot', name: 'Havuç', sellPrice: 26 },
  strawberry: { id: 'strawberry', name: 'Çilek', sellPrice: 45 },
  egg: { id: 'egg', name: 'Yumurta', sellPrice: 18 },
  milk: { id: 'milk', name: 'Süt', sellPrice: 32 },
  wool: { id: 'wool', name: 'Yün', sellPrice: 50 },
  bread: { id: 'bread', name: 'Ekmek', sellPrice: 24 },
  cornbread: { id: 'cornbread', name: 'Mısır Ekmeği', sellPrice: 36 },
  cake: { id: 'cake', name: 'Çilekli Pasta', sellPrice: 110 },
};

const ALL_GOOD_IDS: GoodId[] = [
  'wheat',
  'corn',
  'carrot',
  'strawberry',
  'egg',
  'milk',
  'wool',
  'bread',
  'cornbread',
  'cake',
];

const ANIMALS: AnimalDef[] = [
  {
    id: 'chicken',
    title: 'Tavuk Kümesi',
    unlockCost: 0,
    feedGood: 'wheat',
    feedCount: 1,
    productGood: 'egg',
    yieldCount: 2,
    durationMs: 8000,
    xp: 10,
  },
  {
    id: 'cow',
    title: 'İnek Çayırı',
    unlockCost: 60,
    feedGood: 'corn',
    feedCount: 1,
    productGood: 'milk',
    yieldCount: 2,
    durationMs: 10000,
    xp: 16,
  },
  {
    id: 'sheep',
    title: 'Koyun Çayırı',
    unlockCost: 110,
    feedGood: 'carrot',
    feedCount: 1,
    productGood: 'wool',
    yieldCount: 2,
    durationMs: 12000,
    xp: 22,
  },
];

const BAKERY_ITEMS: BakeryDef[] = [
  {
    id: 'bread',
    title: 'Ekmek',
    ingredients: { wheat: 2 },
    productGood: 'bread',
    yieldCount: 1,
    durationMs: 5000,
    xp: 12,
  },
  {
    id: 'cornbread',
    title: 'Mısır Ekmeği',
    ingredients: { corn: 2 },
    productGood: 'cornbread',
    yieldCount: 1,
    durationMs: 6000,
    xp: 18,
  },
  {
    id: 'cake',
    title: 'Çilekli Pasta',
    ingredients: { strawberry: 1, egg: 1, milk: 1 },
    productGood: 'cake',
    yieldCount: 1,
    durationMs: 7000,
    xp: 35,
  },
];

const CUSTOMERS = ['Ayşe Teyze', 'Usta Mehmet', 'Ali', 'Zeynep Nine', 'Köylü Hasan', 'Pastacı Ece'];

const RECT_BARN: HitRect = { x: 75, y: 120, w: 190, h: 145 };
const RECT_HOUSE: HitRect = { x: 295, y: 118, w: 170, h: 140 };
const RECT_BAKERY: HitRect = { x: 505, y: 138, w: 165, h: 130 };
const RECT_ORDER_BOARD: HitRect = { x: 95, y: 508, w: 110, h: 90 };
const RECT_TRUCK: HitRect = { x: 225, y: 542, w: 165, h: 84 };
const RECT_TRACTOR: HitRect = { x: 445, y: 545, w: 130, h: 83 };
const RECT_SHOP: HitRect = { x: 930, y: 510, w: 195, h: 108 };

const ANIMAL_RECTS: Record<AnimalId, HitRect> = {
  chicken: { x: 682, y: 270, w: 448, h: 74 },
  cow: { x: 682, y: 352, w: 448, h: 76 },
  sheep: { x: 682, y: 436, w: 448, h: 70 },
};

function xpNeedForLevel(level: number): number {
  return level * 40;
}

function getCropDef(id: CropId): CropDef {
  return CROPS.find((c) => c.id === id) ?? CROPS[0];
}

function hitTest(r: HitRect, x: number, y: number): boolean {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function getPlotRect(idx: number): HitRect {
  const col = idx % 5;
  const row = Math.floor(idx / 5);
  return {
    x: 84 + col * 112,
    y: 298 + row * 71,
    w: 102,
    h: 62,
  };
}

function createOrder(state: FunHaySaveState, seedOffset = 0): FarmOrder {
  const pool: GoodId[] = ['wheat', 'corn', 'egg', 'bread', 'cornbread', 'carrot'];
  if (state.animals.cow.unlocked) {
    pool.push('milk', 'strawberry', 'cake');
  }
  if (state.animals.sheep.unlocked) {
    pool.push('wool');
  }
  const item = pool[Math.floor(Math.random() * pool.length)];
  const qty = item === 'cake' ? 1 : item === 'wheat' ? 4 : 2 + Math.floor(Math.random() * 2);
  const baseVal = GOODS[item].sellPrice * qty;
  return {
    id: `${Date.now()}-${seedOffset}-${Math.floor(Math.random() * 9999)}`,
    customer: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
    item,
    qty,
    rewardCoins: Math.round(baseVal * 1.35) + 8,
    rewardXp: Math.max(8, Math.round(qty * 5 + GOODS[item].sellPrice * 0.25)),
  };
}

function createDefaultState(): FunHaySaveState {
  const state: FunHaySaveState = {
    farmName: DEFAULT_FARM_NAME,
    coins: 120,
    diamonds: 5,
    xp: 0,
    level: 1,
    activeTool: 'wheat',
    barn: {
      wheat: 4,
      corn: 0,
      carrot: 0,
      strawberry: 0,
      egg: 0,
      milk: 0,
      wool: 0,
      bread: 0,
      cornbread: 0,
      cake: 0,
    },
    plots: Array.from({ length: PLOT_COUNT }, () => ({ crop: null, plantedAt: 0, readyAt: 0 })),
    animals: {
      chicken: { unlocked: true, startedAt: 0, readyAt: 0 },
      cow: { unlocked: false, startedAt: 0, readyAt: 0 },
      sheep: { unlocked: false, startedAt: 0, readyAt: 0 },
    },
    bakery: {
      bread: { startedAt: 0, readyAt: 0 },
      cornbread: { startedAt: 0, readyAt: 0 },
      cake: { startedAt: 0, readyAt: 0 },
    },
    orders: [],
  };
  state.orders = [createOrder(state, 1), createOrder(state, 2), createOrder(state, 3)];
  return state;
}

function loadState(): FunHaySaveState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<FunHaySaveState>;
    const def = createDefaultState();

    const rawPlots = Array.isArray(parsed.plots) ? parsed.plots : [];
    const plots: PlotState[] = Array.from({ length: PLOT_COUNT }, (_, i) => {
      const p = rawPlots[i];
      if (p && typeof p === 'object') {
        return {
          crop: (p as PlotState).crop ?? null,
          plantedAt: Number((p as PlotState).plantedAt) || 0,
          readyAt: Number((p as PlotState).readyAt) || 0,
        };
      }
      return { crop: null, plantedAt: 0, readyAt: 0 };
    });

    const parsedTool = (parsed as { selectedSeed?: CropId }).selectedSeed ?? parsed.activeTool;
    const validTool: FarmTool =
      parsedTool === 'sickle' || parsedTool === 'wheat' || parsedTool === 'corn' || parsedTool === 'carrot' || parsedTool === 'strawberry'
        ? parsedTool
        : def.activeTool;

    const cleanName = typeof parsed.farmName === 'string' && parsed.farmName.trim().length > 0
      ? parsed.farmName.trim().slice(0, 28)
      : def.farmName;

    return {
      farmName: cleanName,
      coins: typeof parsed.coins === 'number' ? parsed.coins : def.coins,
      diamonds: typeof parsed.diamonds === 'number' ? parsed.diamonds : def.diamonds,
      xp: typeof parsed.xp === 'number' ? parsed.xp : def.xp,
      level: typeof parsed.level === 'number' ? parsed.level : def.level,
      activeTool: validTool,
      barn: { ...def.barn, ...(parsed.barn ?? {}) },
      plots,
      animals: {
        chicken: parsed.animals?.chicken ?? def.animals.chicken,
        cow: parsed.animals?.cow ?? def.animals.cow,
        sheep: parsed.animals?.sheep ?? def.animals.sheep,
      },
      bakery: {
        bread: parsed.bakery?.bread ?? def.bakery.bread,
        cornbread: parsed.bakery?.cornbread ?? def.bakery.cornbread,
        cake: parsed.bakery?.cake ?? def.bakery.cake,
      },
      orders: Array.isArray(parsed.orders) && parsed.orders.length === 3 ? parsed.orders : def.orders,
    };
  } catch {
    return createDefaultState();
  }
}

function saveState(state: FunHaySaveState): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawCustomSprout(ctx: CanvasRenderingContext2D, cx: number, cy: number, pct: number): void {
  const scale = 0.7 + pct * 0.45;
  ctx.save();
  ctx.translate(cx, cy + 6);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.lineTo(0, -10);
  ctx.stroke();

  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-6, -10, 6.5, 3.2, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(6, -10, 6.5, 3.2, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCustomCrop(ctx: CanvasRenderingContext2D, cropId: CropId, cx: number, cy: number, sway: number): void {
  ctx.save();
  ctx.translate(cx, cy);

  if (cropId === 'wheat') {
    for (const ox of [-18, -6, 6, 18]) {
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ox, 10);
      ctx.quadraticCurveTo(ox + sway * 0.5, -2, ox + sway, -12);
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(ox + sway, -12, 4.2, 7.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'corn') {
    for (const ox of [-16, 0, 16]) {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(ox - 4, 2, 4, 11, -0.25, 0, Math.PI * 2);
      ctx.ellipse(ox + 4, 2, 4, 11, 0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(ox + sway * 0.6, -5, 4.8, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'carrot') {
    for (const ox of [-18, 0, 18]) {
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(ox - 3 + sway * 0.5, -10, 3, 6, -0.35, 0, Math.PI * 2);
      ctx.ellipse(ox + 3 + sway * 0.5, -10, 3, 6, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#c2410c';
      ctx.beginPath();
      ctx.moveTo(ox - 5.5, -4);
      ctx.lineTo(ox + 5.5, -4);
      ctx.lineTo(ox, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Strawberry bush with red berries
    ctx.fillStyle = '#15803d';
    for (const [bx, by, br] of [
      [-14, 0, 10],
      [0, -2, 12],
      [14, 0, 10],
    ]) {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const [sx, sy] of [
      [-14 + sway * 0.4, 1],
      [-2 + sway * 0.4, -4],
      [12 + sway * 0.4, 2],
      [5 + sway * 0.4, 5],
    ]) {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCustomSickle(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 12);
  ctx.lineTo(-2, 2);
  ctx.stroke();

  ctx.strokeStyle = '#fde047';
  ctx.fillStyle = '#e2e8f0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(4, -4, 13, Math.PI * 0.8, Math.PI * 2.05, false);
  ctx.quadraticCurveTo(8, -8, -3, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Mounts the full-screen Hay Day-inspired Fun-Hay farm world inside `container`.
 */
export function mountFunHayGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let state = loadState();
  let openModal: ModalKind = null;
  let resetConfirmUntil = 0;

  let truckAnimT = 0;
  let truckAnimActive = false;
  let tractorAnimT = 0;
  let tractorAnimActive = false;
  let tractorSparkleCooldown = 0;

  const particles: Particle[] = [];
  const sickleTrail: TrailPoint[] = [];
  const animalAgents = createFarmAnimalAgents(ANIMAL_RECTS);

  const stage = document.createElement('div');
  stage.className = 'fh-stage';

  const canvas = document.createElement('canvas');
  canvas.className = 'fh-canvas';
  const ctx = canvas.getContext('2d')!;

  const topHud = document.createElement('div');
  topHud.className = 'fh-top-hud';

  const starBadge = document.createElement('button');
  starBadge.type = 'button';
  starBadge.className = 'fh-star-badge';
  starBadge.title = 'Çiftliğine isim ver veya ismini değiştir';
  const starCircle = document.createElement('div');
  starCircle.className = 'fh-star-circle';
  const xpCol = document.createElement('div');
  xpCol.className = 'fh-xp-col';
  const farmNameEl = document.createElement('div');
  farmNameEl.className = 'fh-farm-name';
  const xpLabel = document.createElement('div');
  xpLabel.className = 'fh-xp-label';
  const xpBar = document.createElement('div');
  xpBar.className = 'fh-xp-bar';
  const xpFill = document.createElement('div');
  xpFill.className = 'fh-xp-fill';
  xpBar.appendChild(xpFill);
  xpCol.append(farmNameEl, xpLabel, xpBar);
  starBadge.append(starCircle, xpCol);
  starBadge.addEventListener('click', () => showModal('farmName'));

  const coinPill = document.createElement('div');
  coinPill.className = 'fh-res-pill';
  const diamondPill = document.createElement('div');
  diamondPill.className = 'fh-res-pill';

  const mkHudBtn = (label: string, modal: ModalKind) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fh-wood-btn';
    b.textContent = label;
    b.addEventListener('click', () => showModal(modal));
    return b;
  };

  topHud.append(
    starBadge,
    coinPill,
    diamondPill,
    mkHudBtn('Ambar', 'barn'),
    mkHudBtn('Siparişler', 'orders'),
    mkHudBtn('Fırın', 'bakery'),
    mkHudBtn('Tezgah', 'shop'),
  );

  const toastEl = document.createElement('div');
  toastEl.className = 'fh-toast';
  toastEl.textContent = 'Çiftliğine hoş geldin! Tarlaya dokunup sürükleyerek ek, Orak ile biç!';

  const dock = document.createElement('div');
  dock.className = 'fh-dock';
  const toolBtns = new Map<FarmTool, HTMLButtonElement>();

  const mkToolBtn = (tool: FarmTool, label: string) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fh-tool-btn';
    btn.textContent = label;
    btn.addEventListener('click', () => {
      state.activeTool = tool;
      saveState(state);
      syncHud();
    });
    toolBtns.set(tool, btn);
    dock.appendChild(btn);
  };

  mkToolBtn('sickle', 'Orak (Biç)');
  for (const c of CROPS) {
    const costLabel = c.seedCost === 0 ? 'Ücretsiz' : `${c.seedCost} Altın`;
    mkToolBtn(c.id, `${c.name} (${costLabel})`);
  }

  const plantAllBtn = document.createElement('button');
  plantAllBtn.type = 'button';
  plantAllBtn.className = 'fh-tool-btn plant-all-btn';
  plantAllBtn.textContent = 'Hepsini Ek';

  const tractorBtn = document.createElement('button');
  tractorBtn.type = 'button';
  tractorBtn.className = 'fh-tool-btn tractor-btn';
  tractorBtn.textContent = 'Traktör';

  dock.append(plantAllBtn, tractorBtn);

  // Bottom-right Market button
  const marketBtn = document.createElement('button');
  marketBtn.type = 'button';
  marketBtn.className = 'fh-market-btn';
  marketBtn.textContent = 'Market';
  marketBtn.addEventListener('click', () => showModal('market'));

  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'fh-modal-backdrop hidden';
  const modalCard = document.createElement('div');
  modalCard.className = 'fh-modal-card';
  const modalHeader = document.createElement('div');
  modalHeader.className = 'fh-modal-header';
  const modalTitle = document.createElement('h3');
  const modalClose = document.createElement('button');
  modalClose.type = 'button';
  modalClose.className = 'fh-modal-close';
  modalClose.textContent = 'Kapat';
  modalHeader.append(modalTitle, modalClose);
  const modalBody = document.createElement('div');
  modalBody.className = 'fh-modal-body';
  modalCard.append(modalHeader, modalBody);
  modalBackdrop.appendChild(modalCard);

  modalClose.addEventListener('click', () => showModal(null));
  modalBackdrop.addEventListener('pointerdown', (e) => {
    if (e.target === modalBackdrop) showModal(null);
  });

  stage.append(canvas, topHud, toastEl, dock, marketBtn, modalBackdrop);
  container.appendChild(stage);

  let viewScale = 1;
  let viewTx = 0;
  let viewTy = 0;
  let dpr = 1;

  const resizeCanvas = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    viewScale = Math.min(rect.width / VW, rect.height / VH);
    viewTx = (rect.width - VW * viewScale) / 2;
    viewTy = (rect.height - VH * viewScale) / 2;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const clientToVirtual = (clientX: number, clientY: number): [number, number] => {
    const rect = canvas.getBoundingClientRect();
    return [
      (clientX - rect.left - viewTx) / viewScale,
      (clientY - rect.top - viewTy) / viewScale,
    ];
  };

  const showToast = (msg: string) => {
    toastEl.textContent = msg;
  };

  const spawnBurst = (x: number, y: number, color: string, count: number, floatText?: string) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 45 + Math.random() * 95;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        life: 0.75 + Math.random() * 0.3,
        maxLife: 1.0,
        size: 4 + Math.random() * 4,
        color,
      });
    }
    if (floatText) {
      particles.push({
        x,
        y: y - 10,
        vx: 0,
        vy: -55,
        life: 1.25,
        maxLife: 1.25,
        size: 18,
        color,
        text: floatText,
      });
    }
  };

  const addXp = (amount: number) => {
    state.xp += amount;
    while (state.xp >= xpNeedForLevel(state.level)) {
      state.xp -= xpNeedForLevel(state.level);
      state.level += 1;
      state.coins += 30;
      state.diamonds += 1;
      playNote(587.33, 0.35);
      spawnBurst(150, 90, '#facc15', 14, `Seviye ${state.level}! +30 Altın`);
      showToast(`Tebrikler! Seviye ${state.level} oldun! +30 Altın ve +1 Elmas kazandın!`);
    }
  };

  const syncHud = () => {
    const need = xpNeedForLevel(state.level);
    starCircle.textContent = String(state.level);
    farmNameEl.textContent = state.farmName;
    xpLabel.textContent = `XP ${state.xp}/${need}`;
    xpFill.style.width = `${Math.min(100, Math.round((state.xp / need) * 100))}%`;
    coinPill.textContent = `Altın: ${state.coins}`;
    diamondPill.textContent = `Elmas: ${state.diamonds}`;
    for (const [tool, btn] of toolBtns) {
      btn.classList.toggle('active', state.activeTool === tool);
    }
  };

  const plantPlot = (idx: number, seedId: CropId, quiet = false): boolean => {
    const plot = state.plots[idx];
    if (plot.crop !== null) return false;
    const def = getCropDef(seedId);
    if (state.coins < def.seedCost) {
      if (!quiet) showToast(`${def.name} tohumu için ${def.seedCost} Altın gerekiyor!`);
      return false;
    }
    state.coins -= def.seedCost;
    const now = Date.now();
    plot.crop = def.id;
    plot.plantedAt = now;
    plot.readyAt = now + def.growMs;
    const r = getPlotRect(idx);
    spawnBurst(r.x + r.w / 2, r.y + r.h / 2, '#4ade80', 6);
    if (!quiet) {
      playNote(392.0, 0.12);
      showToast(`${def.name} ekildi!`);
    }
    syncHud();
    return true;
  };

  const harvestPlot = (idx: number, quiet = false): boolean => {
    const plot = state.plots[idx];
    if (!plot.crop) return false;
    if (Date.now() < plot.readyAt) return false;
    const def = getCropDef(plot.crop);
    state.barn[def.id] += def.yieldCount;
    addXp(def.xp);
    plot.crop = null;
    plot.plantedAt = 0;
    plot.readyAt = 0;
    const r = getPlotRect(idx);
    spawnBurst(r.x + r.w / 2, r.y + r.h / 2, '#fde047', 8, `+${def.yieldCount} ${def.name}`);
    if (!quiet) {
      playNote(523.25, 0.18);
      showToast(`+${def.yieldCount} ${def.name} toplandı!`);
    }
    syncHud();
    return true;
  };

  const triggerTractorSweep = () => {
    if (!tractorAnimActive) {
      tractorAnimActive = true;
      tractorAnimT = 0;
    }
    let harvested = 0;
    for (let i = 0; i < state.plots.length; i++) {
      if (harvestPlot(i, true)) harvested++;
    }
    playNote(220.0, 0.14);
    window.setTimeout(() => playNote(329.63, 0.18), 90);
    if (harvested > 0) {
      saveState(state);
      showToast(`Traktör geçti ve ${harvested} tarlayı tek seferde biçti!`);
    } else {
      showToast('Düt düüt! Traktör gezintiye çıktı.');
    }
  };

  plantAllBtn.addEventListener('click', () => {
    const seedId: CropId = state.activeTool === 'sickle' ? 'wheat' : state.activeTool;
    let planted = 0;
    for (let i = 0; i < state.plots.length; i++) {
      if (plantPlot(i, seedId, true)) planted++;
    }
    if (planted > 0) {
      playNote(440.0, 0.18);
      saveState(state);
      const def = getCropDef(seedId);
      showToast(`${planted} tarlaya ${def.name} ekildi!`);
    } else {
      showToast('Boş tarla yok veya yeterli altın yok!');
    }
  });

  tractorBtn.addEventListener('click', triggerTractorSweep);

  const handleAnimalTap = (id: AnimalId) => {
    const def = ANIMALS.find((a) => a.id === id)!;
    const slot = state.animals[id];
    const r = ANIMAL_RECTS[id];
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const now = Date.now();

    if (!slot.unlocked) {
      if (state.coins < def.unlockCost) {
        showToast(`${def.title} açmak için ${def.unlockCost} Altın biriktir!`);
        return;
      }
      state.coins -= def.unlockCost;
      slot.unlocked = true;
      playNote(523.25, 0.24);
      spawnBurst(cx, cy, '#facc15', 14, `${def.title} Açıldı!`);
      showToast(`${def.title} çiftliğine eklendi!`);
      saveState(state);
      syncHud();
      return;
    }

    if (slot.readyAt === 0) {
      const feed = GOODS[def.feedGood];
      if (state.barn[def.feedGood] < def.feedCount) {
        showToast(`Beslemek için ${def.feedCount} ${feed.name} yetiştir!`);
        return;
      }
      state.barn[def.feedGood] -= def.feedCount;
      slot.startedAt = now;
      slot.readyAt = now + def.durationMs;
      playNote(440.0, 0.16);
      spawnBurst(cx, cy, '#4ade80', 8, `-${def.feedCount} ${feed.name}`);
      showToast(`${def.title} beslendi! ${Math.round(def.durationMs / 1000)} sn sonra ürün hazır!`);
      saveState(state);
      syncHud();
      return;
    }

    if (now >= slot.readyAt) {
      const prod = GOODS[def.productGood];
      state.barn[def.productGood] += def.yieldCount;
      addXp(def.xp);
      slot.startedAt = 0;
      slot.readyAt = 0;
      playNote(659.25, 0.22);
      spawnBurst(cx, cy, '#fde047', 12, `+${def.yieldCount} ${prod.name}`);
      showToast(`+${def.yieldCount} ${prod.name} toplandı!`);
      saveState(state);
      syncHud();
      return;
    }

    const rem = Math.ceil((slot.readyAt - now) / 1000);
    showToast(`${def.title}: ürün hazırlanıyor (${rem} sn kaldı)!`);
  };

  const renderModalContent = () => {
    if (!openModal) return;
    modalBody.innerHTML = '';

    if (openModal === 'farmName') {
      modalTitle.textContent = 'Çiftliğine İsim Ver';
      const intro = document.createElement('div');
      intro.className = 'fh-crate-card ready';
      const infoTitle = document.createElement('div');
      infoTitle.className = 'fh-crate-title';
      infoTitle.textContent = `Şu anki isim: ${state.farmName}`;
      const infoSub = document.createElement('div');
      infoSub.className = 'fh-crate-sub';
      infoSub.textContent = `Seviye ${state.level} · XP ${state.xp}/${xpNeedForLevel(state.level)} · Kaydedilen isim hep kalır, istediğin zaman değiştirebilirsin.`;
      intro.append(infoTitle, infoSub);

      const form = document.createElement('form');
      form.className = 'fh-name-form';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'fh-name-input';
      input.maxLength = 28;
      input.value = state.farmName;
      input.placeholder = 'Yeni çiftlik ismini yaz...';

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'fh-btn-green';
      saveBtn.textContent = 'İsmi Kaydet';

      form.append(input, saveBtn);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nextName = input.value.trim();
        if (!nextName) return;
        state.farmName = nextName.slice(0, 28);
        saveState(state);
        syncHud();
        playNote(659.25, 0.22);
        spawnBurst(RECT_HOUSE.x + 85, RECT_HOUSE.y + 40, '#facc15', 12, state.farmName);
        showToast(`Çiftliğinin yeni adı: ${state.farmName}`);
        showModal(null);
      });

      modalBody.append(intro, form);
      window.setTimeout(() => {
        input.focus();
        input.select();
      }, 20);
      return;
    }

    if (openModal === 'market') {
      modalTitle.textContent = 'Çiftlik Marketi';
      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';

      const mkMarketCard = (
        title: string,
        desc: string,
        btnText: string,
        cost: number,
        disabled: boolean,
        onBuy: () => void,
      ) => {
        const card = document.createElement('div');
        card.className = `fh-crate-card${!disabled ? ' ready' : ''}`;
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = title;
        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = desc;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fh-btn-green';
        btn.disabled = disabled || state.coins < cost;
        btn.textContent = btnText;
        btn.addEventListener('click', onBuy);
        card.append(t, s, btn);
        grid.appendChild(card);
      };

      const cowUnlocked = state.animals.cow.unlocked;
      mkMarketCard(
        'İnek Çayırı',
        'Mısır ile besle, 2 Süt topla.',
        cowUnlocked ? 'Alındı' : 'Satın Al (60 Altın)',
        60,
        cowUnlocked,
        () => {
          if (state.animals.cow.unlocked || state.coins < 60) return;
          state.coins -= 60;
          state.animals.cow.unlocked = true;
          playNote(523.25, 0.24);
          showToast('İnek Çayırı açıldı!');
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      const sheepUnlocked = state.animals.sheep.unlocked;
      mkMarketCard(
        'Koyun Çayırı',
        'Havuç ile besle, 2 Yün topla.',
        sheepUnlocked ? 'Alındı' : 'Satın Al (110 Altın)',
        110,
        sheepUnlocked,
        () => {
          if (state.animals.sheep.unlocked || state.coins < 110) return;
          state.coins -= 110;
          state.animals.sheep.unlocked = true;
          playNote(587.33, 0.24);
          showToast('Koyun Çayırı açıldı!');
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      const growingCount = state.plots.filter((p) => p.crop !== null && Date.now() < p.readyAt).length;
      mkMarketCard(
        'Süper Gübre',
        'Büyüyen tüm tarlaları hemen olgunlaştırır.',
        'Satın Al (25 Altın)',
        25,
        growingCount === 0,
        () => {
          if (state.coins < 25) return;
          const now = Date.now();
          let boosted = 0;
          for (const p of state.plots) {
            if (p.crop !== null && now < p.readyAt) {
              p.readyAt = now;
              boosted++;
            }
          }
          if (boosted === 0) return;
          state.coins -= 25;
          playNote(659.25, 0.22);
          showToast(`Süper Gübre kullanıldı! ${boosted} tarla hemen büyüdü!`);
          saveState(state);
          syncHud();
          showModal(null);
        },
      );

      mkMarketCard(
        'Yem Paketi',
        'Ambara +5 Buğday ve +3 Mısır ekler.',
        'Satın Al (35 Altın)',
        35,
        false,
        () => {
          if (state.coins < 35) return;
          state.coins -= 35;
          state.barn.wheat += 5;
          state.barn.corn += 3;
          playNote(493.88, 0.18);
          showToast('Ambara +5 Buğday ve +3 Mısır eklendi!');
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      mkMarketCard(
        'Elmas Paketi',
        'Fırını hızlandırmak için +3 Elmas verir.',
        'Satın Al (120 Altın)',
        120,
        false,
        () => {
          if (state.coins < 120) return;
          state.coins -= 120;
          state.diamonds += 3;
          playNote(659.25, 0.24);
          showToast('+3 Elmas satın alındı!');
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      modalBody.appendChild(grid);
      return;
    }

    if (openModal === 'barn') {
      modalTitle.textContent = 'Kırmızı Ahır & Silo (Ambarım)';
      const ownedIds = ALL_GOOD_IDS.filter((id) => state.barn[id] > 0);
      if (ownedIds.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'fh-crate-card';
        const et = document.createElement('div');
        et.className = 'fh-crate-title';
        et.textContent = 'Ambarında henüz eşya yok — tarladan ürün topla!';
        emptyMsg.appendChild(et);
        modalBody.appendChild(emptyMsg);
      } else {
        const grid = document.createElement('div');
        grid.className = 'fh-modal-grid';
        for (const id of ownedIds) {
          const gm = GOODS[id];
          const count = state.barn[id];
          const card = document.createElement('div');
          card.className = 'fh-crate-card ready';
          const t = document.createElement('div');
          t.className = 'fh-crate-title';
          t.textContent = gm.name;
          const s = document.createElement('div');
          s.className = 'fh-crate-sub';
          s.textContent = `Miktar: ${count} adet`;
          card.append(t, s);
          grid.appendChild(card);
        }
        modalBody.appendChild(grid);
      }

      const footer = document.createElement('div');
      footer.className = 'fh-modal-footer';
      const tip = document.createElement('span');
      tip.className = 'fh-crate-sub';
      tip.textContent = 'Çiftliğin her işlemde otomatik kaydedilir.';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'fh-btn-red';
      resetBtn.textContent = Date.now() <= resetConfirmUntil ? 'Emin misin? Tekrar Tıkla' : 'Çiftliği Sıfırla';
      resetBtn.addEventListener('click', () => {
        const now = Date.now();
        if (now > resetConfirmUntil) {
          resetConfirmUntil = now + 4000;
          resetBtn.textContent = 'Emin misin? Tekrar Tıkla';
          return;
        }
        resetConfirmUntil = 0;
        state = createDefaultState();
        saveState(state);
        syncHud();
        playNote(392.0, 0.2);
        showToast('Yepyeni bir çiftlik kuruldu!');
        renderModalContent();
      });

      footer.append(tip, resetBtn);
      modalBody.appendChild(footer);
      return;
    }

    if (openModal === 'bakery') {
      modalTitle.textContent = 'Köy Fırını';
      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';
      const now = Date.now();

      for (const def of BAKERY_ITEMS) {
        const slot = state.bakery[def.id];
        const prod = GOODS[def.productGood];
        const ingText = (Object.entries(def.ingredients) as Array<[GoodId, number]>)
          .map(([gId, req]) => `${req}x ${GOODS[gId].name} (${state.barn[gId]})`)
          .join(', ');

        const card = document.createElement('div');
        const isReady = slot.readyAt > 0 && now >= slot.readyAt;
        card.className = `fh-crate-card${isReady ? ' ready' : ''}`;

        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = def.title;

        const s = document.createElement('div');
        s.className = 'fh-crate-sub';

        if (slot.readyAt === 0) {
          s.textContent = `Malzeme: ${ingText} · ${Math.round(def.durationMs / 1000)} sn`;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fh-btn-green';
          btn.textContent = 'Pişir';
          btn.addEventListener('click', () => {
            for (const [gId, req] of Object.entries(def.ingredients) as Array<[GoodId, number]>) {
              if (state.barn[gId] < req) {
                showToast(`Eksik: ${req} ${GOODS[gId].name} gerekli!`);
                return;
              }
            }
            for (const [gId, req] of Object.entries(def.ingredients) as Array<[GoodId, number]>) {
              state.barn[gId] -= req;
            }
            const tNow = Date.now();
            slot.startedAt = tNow;
            slot.readyAt = tNow + def.durationMs;
            playNote(349.23, 0.16);
            showToast(`${def.title} fırında pişiyor!`);
            saveState(state);
            renderModalContent();
          });
          card.append(t, s, btn);
        } else if (isReady) {
          s.textContent = `Sıcak ${def.title} hazır!`;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fh-btn-amber';
          btn.textContent = 'Fırından Al';
          btn.addEventListener('click', () => {
            state.barn[def.productGood] += def.yieldCount;
            addXp(def.xp);
            slot.startedAt = 0;
            slot.readyAt = 0;
            playNote(587.33, 0.22);
            spawnBurst(RECT_BAKERY.x + RECT_BAKERY.w / 2, RECT_BAKERY.y + 40, '#fde047', 10, `+1 ${prod.name}`);
            showToast(`Taze ${prod.name} ambara eklendi!`);
            saveState(state);
            syncHud();
            renderModalContent();
          });
          card.append(t, s, btn);
        } else {
          const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
          s.textContent = `Pişiyor... ${rem} sn kaldı`;
          const speedBtn = document.createElement('button');
          speedBtn.type = 'button';
          speedBtn.className = 'fh-btn-blue';
          speedBtn.disabled = state.diamonds < 1;
          speedBtn.textContent = '1 Elmasla Hemen Bitir';
          speedBtn.addEventListener('click', () => {
            if (state.diamonds < 1) return;
            state.diamonds -= 1;
            slot.readyAt = Date.now();
            playNote(659.25, 0.2);
            saveState(state);
            syncHud();
            renderModalContent();
          });
          card.append(t, s, speedBtn);
        }
        grid.appendChild(card);
      }
      modalBody.appendChild(grid);
      return;
    }

    if (openModal === 'orders') {
      modalTitle.textContent = 'Kamyon Sipariş Panosu';
      const list = document.createElement('div');
      list.className = 'fh-modal-grid';

      state.orders.forEach((order, idx) => {
        const gm = GOODS[order.item];
        const have = state.barn[order.item];
        const canSend = have >= order.qty;

        const card = document.createElement('div');
        card.className = `fh-crate-card${canSend ? ' ready' : ''}`;

        const who = document.createElement('div');
        who.className = 'fh-crate-title';
        who.textContent = order.customer;

        const req = document.createElement('div');
        req.className = 'fh-crate-sub';
        req.textContent = `Sipariş: ${order.qty}x ${gm.name} (Sende: ${have})`;

        const rew = document.createElement('div');
        rew.className = 'fh-crate-sub';
        rew.textContent = `Ödül: +${order.rewardCoins} Altın · +${order.rewardXp} XP`;

        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '6px';

        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'fh-btn-green';
        sendBtn.style.flex = '1';
        sendBtn.disabled = !canSend;
        sendBtn.textContent = 'Kamyonla Gönder!';
        sendBtn.addEventListener('click', () => {
          if (state.barn[order.item] < order.qty) return;
          state.barn[order.item] -= order.qty;
          state.coins += order.rewardCoins;
          addXp(order.rewardXp);
          state.orders[idx] = createOrder(state, idx + 1);
          truckAnimActive = true;
          truckAnimT = 0;
          playNote(659.25, 0.24);
          spawnBurst(RECT_TRUCK.x + 80, RECT_TRUCK.y + 20, '#facc15', 14, `+${order.rewardCoins} Altın`);
          showToast(`Teslimat kamyonu yola çıktı! +${order.rewardCoins} Altın ve +${order.rewardXp} XP!`);
          saveState(state);
          syncHud();
          showModal(null);
        });

        const skipBtn = document.createElement('button');
        skipBtn.type = 'button';
        skipBtn.className = 'fh-btn-amber';
        skipBtn.textContent = 'Değiştir';
        skipBtn.title = 'Siparişi Değiştir';
        skipBtn.addEventListener('click', () => {
          state.orders[idx] = createOrder(state, idx + 1);
          saveState(state);
          renderModalContent();
        });

        row.append(sendBtn, skipBtn);
        card.append(who, req, rew, row);
        list.appendChild(card);
      });
      modalBody.appendChild(list);
      return;
    }

    if (openModal === 'shop') {
      modalTitle.textContent = 'Yol Kenarı Satış Tezgahı (+%15 Kâr!)';
      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';
      for (const id of ALL_GOOD_IDS) {
        const gm = GOODS[id];
        const count = state.barn[id];
        const shopPrice = Math.max(gm.sellPrice + 1, Math.round(gm.sellPrice * 1.15));
        const card = document.createElement('div');
        card.className = `fh-crate-card${count > 0 ? ' ready' : ''}`;
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = `${gm.name} (${count})`;
        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = `Tezgah Fiyatı: ${shopPrice} Altın`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fh-btn-amber';
        btn.disabled = count <= 0;
        btn.textContent = `Tezgaha Koy (+${shopPrice} Altın)`;
        btn.addEventListener('click', () => {
          if (state.barn[id] <= 0) return;
          state.barn[id] -= 1;
          state.coins += shopPrice;
          playNote(587.33, 0.16);
          spawnBurst(RECT_SHOP.x + 95, RECT_SHOP.y + 40, '#facc15', 10, `+${shopPrice} Altın`);
          showToast(`Tezgahından 1 ${gm.name} satıldı! +${shopPrice} Altın`);
          saveState(state);
          syncHud();
          renderModalContent();
        });
        card.append(t, s, btn);
        grid.appendChild(card);
      }
      modalBody.appendChild(grid);
    }
  };

  const showModal = (kind: ModalKind) => {
    openModal = kind;
    modalBackdrop.classList.toggle('hidden', kind === null);
    if (kind !== null) {
      renderModalContent();
    }
  };

  let pointerActive = false;
  let pointerMoved = false;
  let downX = 0;
  let downY = 0;
  const touchedPlotsInStroke = new Set<number>();

  const swipePlotAt = (vx: number, vy: number) => {
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (touchedPlotsInStroke.has(i)) continue;
      if (!hitTest(getPlotRect(i), vx, vy)) continue;
      touchedPlotsInStroke.add(i);
      const plot = state.plots[i];
      if (plot.crop !== null && Date.now() >= plot.readyAt) {
        if (harvestPlot(i)) saveState(state);
      } else if (state.activeTool === 'sickle') {
        if (plot.crop !== null) {
          const rem = Math.max(1, Math.ceil((plot.readyAt - Date.now()) / 1000));
          showToast(`Biçmek için ${rem} sn daha bekle!`);
        }
      } else if (plot.crop === null) {
        if (plantPlot(i, state.activeTool)) saveState(state);
      }
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    if (openModal !== null) return;
    pointerActive = true;
    pointerMoved = false;
    touchedPlotsInStroke.clear();
    canvas.setPointerCapture(e.pointerId);
    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    downX = vx;
    downY = vy;
    sickleTrail.push({ x: vx, y: vy, life: 0.35 });
    swipePlotAt(vx, vy);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!pointerActive || openModal !== null) return;
    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    if (Math.hypot(vx - downX, vy - downY) > 6) {
      pointerMoved = true;
    }
    sickleTrail.push({ x: vx, y: vy, life: 0.35 });
    swipePlotAt(vx, vy);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!pointerActive) return;
    pointerActive = false;
    if (pointerMoved || openModal !== null) return;
    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);

    if (hitTest(RECT_BARN, vx, vy)) {
      playNote(440, 0.12);
      showModal('barn');
      return;
    }
    if (hitTest(RECT_HOUSE, vx, vy)) {
      playNote(523.25, 0.15);
      spawnBurst(RECT_HOUSE.x + 85, RECT_HOUSE.y + 40, '#fde047', 10, state.farmName);
      showModal('farmName');
      return;
    }
    if (hitTest(RECT_BAKERY, vx, vy)) {
      const now = Date.now();
      let collected = false;
      for (const def of BAKERY_ITEMS) {
        const slot = state.bakery[def.id];
        if (slot.readyAt > 0 && now >= slot.readyAt) {
          state.barn[def.productGood] += def.yieldCount;
          addXp(def.xp);
          slot.startedAt = 0;
          slot.readyAt = 0;
          collected = true;
          spawnBurst(RECT_BAKERY.x + 80, RECT_BAKERY.y + 30, '#fde047', 10, `+1 ${GOODS[def.productGood].name}`);
        }
      }
      if (collected) {
        playNote(587.33, 0.22);
        showToast('Fırından taze ürünler toplandı!');
        saveState(state);
        syncHud();
      } else {
        playNote(440, 0.12);
        showModal('bakery');
      }
      return;
    }
    if (hitTest(RECT_ORDER_BOARD, vx, vy) || hitTest(RECT_TRUCK, vx, vy)) {
      playNote(440, 0.12);
      showModal('orders');
      return;
    }
    if (hitTest(RECT_TRACTOR, vx, vy)) {
      triggerTractorSweep();
      return;
    }
    if (hitTest(RECT_SHOP, vx, vy)) {
      playNote(493.88, 0.12);
      showModal('shop');
      return;
    }

    for (const aId of ['chicken', 'cow', 'sheep'] as AnimalId[]) {
      if (hitTest(ANIMAL_RECTS[aId], vx, vy)) {
        handleAnimalTap(aId);
        return;
      }
    }

    for (let i = 0; i < PLOT_COUNT; i++) {
      if (hitTest(getPlotRect(i), vx, vy)) {
        const p = state.plots[i];
        if (p.crop && Date.now() < p.readyAt) {
          const def = getCropDef(p.crop);
          const rem = Math.max(1, Math.ceil((p.readyAt - Date.now()) / 1000));
          showToast(`${def.name} büyüyor... ${rem} sn kaldı!`);
        }
        return;
      }
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', () => {
    pointerActive = false;
  });

  const drawBackdropFull = (w: number, h: number) => {
    const skyH = Math.max(h * 0.38, viewTy + 240 * viewScale);
    const sky = ctx.createLinearGradient(0, 0, 0, skyH);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(0.65, '#bae6fd');
    sky.addColorStop(1, '#fef9c3');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, skyH);

    const meadow = ctx.createLinearGradient(0, skyH - 20, 0, h);
    meadow.addColorStop(0, '#84cc16');
    meadow.addColorStop(0.45, '#65a30d');
    meadow.addColorStop(1, '#4d7c0f');
    ctx.fillStyle = meadow;
    ctx.fillRect(0, skyH - 20, w, h - skyH + 20);

    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.moveTo(0, skyH);
    ctx.quadraticCurveTo(w * 0.25, skyH - 42, w * 0.52, skyH - 6);
    ctx.quadraticCurveTo(w * 0.8, skyH + 24, w, skyH - 28);
    ctx.lineTo(w, skyH + 40);
    ctx.lineTo(0, skyH + 40);
    ctx.closePath();
    ctx.fill();
  };

  const drawScenery = (tSec: number) => {
    ctx.save();
    ctx.translate(1070, 74);
    ctx.rotate(tSec * 0.18);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.42)';
    for (let i = 0; i < 10; i++) {
      ctx.rotate((Math.PI * 2) / 10);
      ctx.beginPath();
      ctx.moveTo(-6, -34);
      ctx.lineTo(6, -34);
      ctx.lineTo(0, -60);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(1070, 74, 30, 0, Math.PI * 2);
    ctx.fill();

    const drawCloud = (cx: number, cy: number, sc: number) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 24 * sc, cy - 8 * sc, 28 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 50 * sc, cy, 22 * sc, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(((140 + tSec * 14) % 1340) - 90, 62, 1.0);
    drawCloud(((560 + tSec * 10) % 1340) - 90, 48, 0.85);
    drawCloud(((880 + tSec * 12) % 1340) - 90, 72, 0.92);

    ctx.save();
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = '#d9f99d';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(905, 202, 145, 48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
    ctx.lineWidth = 2;
    const rip = Math.sin(tSec * 2.5) * 6;
    ctx.beginPath();
    ctx.ellipse(885 + rip, 198, 36, 9, 0, 0, Math.PI * 2);
    ctx.stroke();

    const duckX = 910 + Math.sin(tSec * 0.9) * 55;
    const duckY = 200 + Math.cos(tSec * 1.6) * 5;
    const duckFacing: 1 | -1 = Math.cos(tSec * 0.9) >= 0 ? 1 : -1;
    drawCustomPondDuck(ctx, duckX, duckY, duckFacing, tSec);
    ctx.restore();

    ctx.fillStyle = '#d97706';
    drawRoundedRect(ctx, 40, 562, 1120, 82, 28);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    drawRoundedRect(ctx, 50, 570, 1100, 66, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([18, 16]);
    ctx.beginPath();
    ctx.moveTo(75, 603);
    ctx.lineTo(1125, 603);
    ctx.stroke();
    ctx.setLineDash([]);

    const drawTree = (tx: number, ty: number) => {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(tx - 8, ty, 16, 36);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(tx, ty - 10, 30, 0, Math.PI * 2);
      ctx.arc(tx - 18, ty + 2, 22, 0, Math.PI * 2);
      ctx.arc(tx + 18, ty + 2, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(tx - 10, ty - 6, 4, 0, Math.PI * 2);
      ctx.arc(tx + 12, ty + 4, 4, 0, Math.PI * 2);
      ctx.arc(tx + 2, ty - 18, 4, 0, Math.PI * 2);
      ctx.fill();
    };
    drawTree(45, 225);
    drawTree(710, 210);
    drawTree(1152, 228);
  };

  const drawBuildings = (tSec: number, now: number) => {
    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 218, 128, 44, 130, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(240, 134, 22, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 82, 162, 144, 98, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(72, 168);
    ctx.lineTo(154, 114);
    ctx.lineTo(236, 168);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 3;
    ctx.fillRect(122, 198, 64, 62);
    ctx.strokeRect(122, 198, 64, 62);
    ctx.beginPath();
    ctx.moveTo(122, 198);
    ctx.lineTo(186, 260);
    ctx.moveTo(186, 198);
    ctx.lineTo(122, 260);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
    drawRoundedRect(ctx, 102, 252, 110, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Ahır & Silo', 157, 267);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#b45309';
    ctx.fillRect(410, 118, 20, 38);
    for (let k = 0; k < 3; k++) {
      const puff = (tSec * 0.6 + k * 0.33) % 1;
      ctx.fillStyle = `rgba(255, 255, 255, ${(1 - puff) * 0.65})`;
      ctx.beginPath();
      ctx.arc(420 + Math.sin(tSec * 2 + k) * 6, 112 - puff * 34, 6 + puff * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 305, 166, 148, 90, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.moveTo(294, 170);
    ctx.lineTo(379, 120);
    ctx.lineTo(464, 170);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#92400e';
    drawRoundedRect(ctx, 362, 204, 34, 52, 5);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(320, 190, 26, 26);
    ctx.fillRect(412, 190, 26, 26);
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, 302, 250, 154, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    const houseLabel = state.farmName.length > 18 ? `${state.farmName.slice(0, 17)}...` : state.farmName;
    ctx.fillText(houseLabel, 379, 265);
    ctx.restore();

    ctx.save();
    let bakeryReadyCount = 0;
    let bakeryBaking = false;
    for (const def of BAKERY_ITEMS) {
      const slot = state.bakery[def.id];
      if (slot.readyAt > 0) {
        if (now >= slot.readyAt) bakeryReadyCount++;
        else bakeryBaking = true;
      }
    }

    ctx.fillStyle = '#fed7aa';
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 518, 176, 138, 84, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(506, 180);
    ctx.lineTo(587, 136);
    ctx.lineTo(668, 180);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = bakeryBaking || bakeryReadyCount > 0 ? '#f97316' : '#451a03';
    ctx.beginPath();
    ctx.arc(587, 232, 24, Math.PI, 0);
    ctx.lineTo(611, 256);
    ctx.lineTo(563, 256);
    ctx.closePath();
    ctx.fill();

    if (bakeryReadyCount > 0) {
      const bob = Math.sin(tSec * 5) * 4;
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 540, 108 + bob, 94, 24, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('Fırın Hazır!', 587, 124 + bob);
    }

    ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
    drawRoundedRect(ctx, 537, 250, 100, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Köy Fırını', 587, 265);
    ctx.restore();
  };

  const drawPlots = (tSec: number, now: number) => {
    ctx.save();
    ctx.fillStyle = 'rgba(120, 53, 15, 0.25)';
    drawRoundedRect(ctx, 72, 288, 574, 226, 18);
    ctx.fill();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    ctx.stroke();

    for (let i = 0; i < PLOT_COUNT; i++) {
      const r = getPlotRect(i);
      const plot = state.plots[i];
      const isReady = plot.crop !== null && now >= plot.readyAt;
      const isGrowing = plot.crop !== null && now < plot.readyAt;

      ctx.fillStyle = isReady ? '#854d0e' : isGrowing ? '#713f12' : '#92400e';
      ctx.strokeStyle = isReady ? '#fde047' : '#451a03';
      ctx.lineWidth = isReady ? 3 : 2;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 10);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(69, 26, 3, 0.45)';
      ctx.lineWidth = 2;
      for (let fy = 18; fy <= 46; fy += 14) {
        ctx.beginPath();
        ctx.moveTo(r.x + 10, r.y + fy);
        ctx.lineTo(r.x + r.w - 10, r.y + fy);
        ctx.stroke();
      }

      if (!plot.crop) {
        continue;
      }

      const def = getCropDef(plot.crop);
      if (isReady) {
        const sway = Math.sin(tSec * 4 + i * 0.7) * 3;
        drawCustomCrop(ctx, plot.crop, r.x + r.w / 2, r.y + 24, sway);

        const pulse = 0.7 + 0.3 * Math.sin(tSec * 6 + i);
        ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
        drawRoundedRect(ctx, r.x + 18, r.y + r.h - 20, r.w - 36, 16, 8);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 10px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Biç!', r.x + r.w / 2, r.y + r.h - 9);
      } else {
        const pct = Math.max(0.05, Math.min(0.98, (now - plot.plantedAt) / Math.max(1, plot.readyAt - plot.plantedAt)));
        const rem = Math.max(1, Math.ceil((plot.readyAt - now) / 1000));
        drawCustomSprout(ctx, r.x + r.w / 2, r.y + 20, pct);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        drawRoundedRect(ctx, r.x + 10, r.y + r.h - 21, r.w - 20, 14, 7);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        drawRoundedRect(ctx, r.x + 10, r.y + r.h - 21, (r.w - 20) * pct, 14, 7);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`${def.name} ${rem}s`, r.x + r.w / 2, r.y + r.h - 11);
      }
    }
    ctx.restore();
  };

  const drawAnimalPens = (tSec: number, now: number) => {
    for (const def of ANIMALS) {
      const r = ANIMAL_RECTS[def.id];
      const slot = state.animals[def.id];
      const isReady = slot.unlocked && slot.readyAt > 0 && now >= slot.readyAt;
      const isWorking = slot.unlocked && slot.readyAt > 0 && now < slot.readyAt;

      ctx.save();
      ctx.fillStyle = !slot.unlocked ? 'rgba(120, 113, 108, 0.5)' : isReady ? '#bef264' : '#a3e635';
      ctx.strokeStyle = isReady ? '#fde047' : '#92400e';
      ctx.lineWidth = isReady ? 4 : 3;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#65a30d';
      for (let gx = r.x + 24; gx < r.x + 245; gx += 52) {
        ctx.beginPath();
        ctx.arc(gx, r.y + r.h - 14, 3, 0, Math.PI * 2);
        ctx.arc(gx + 5, r.y + r.h - 16, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#b45309';
      for (let fx = r.x + 16; fx < r.x + r.w - 16; fx += 44) {
        ctx.fillRect(fx, r.y - 4, 6, 12);
      }

      const penAgents = animalAgents
        .filter((a) => a.kind === def.id)
        .sort((a, b) => a.y - b.y);
      ctx.globalAlpha = slot.unlocked ? 1 : 0.48;
      for (const agent of penAgents) {
        if (def.id === 'chicken') {
          drawCustomChicken(ctx, agent, isReady, now, tSec);
        } else if (def.id === 'cow') {
          drawCustomCow(ctx, agent, isReady, now, tSec);
        } else {
          drawCustomSheep(ctx, agent, isReady, now, tSec);
        }
      }
      ctx.globalAlpha = 1;

      if (isReady) {
        drawPenReadyProp(ctx, def.id, r.x + 245, r.y + r.h - 20, tSec);
      }

      const badgeX = r.x + 265;
      const badgeW = r.w - 275;
      ctx.fillStyle = isReady ? '#fef08a' : 'rgba(255, 251, 235, 0.94)';
      drawRoundedRect(ctx, badgeX, r.y + 12, badgeW, r.h - 24, 12);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const feedMeta = GOODS[def.feedGood];
      const prodMeta = GOODS[def.productGood];
      if (!slot.unlocked) {
        ctx.fillText(`Kilitli · ${def.unlockCost} Altın`, badgeX + badgeW / 2, r.y + r.h / 2);
      } else if (isReady) {
        ctx.fillText(`+${def.yieldCount} ${prodMeta.name} Topla!`, badgeX + badgeW / 2, r.y + r.h / 2);
      } else if (isWorking) {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        ctx.fillText(`${prodMeta.name} (${rem} sn)`, badgeX + badgeW / 2, r.y + r.h / 2);
      } else {
        ctx.fillText(`${feedMeta.name} Ver · +${def.yieldCount} ${prodMeta.name}`, badgeX + badgeW / 2, r.y + r.h / 2);
      }
      ctx.restore();
    }
  };

  const drawVehiclesAndLandmarks = (tSec: number) => {
    ctx.save();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(118, 558, 12, 34);
    ctx.fillRect(172, 558, 12, 34);
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 100, 510, 100, 56, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(112, 520, 22, 26);
    ctx.fillRect(139, 518, 22, 28);
    ctx.fillRect(166, 522, 22, 24);

    const anyOrderReady = state.orders.some((o) => state.barn[o.item] >= o.qty);
    if (anyOrderReady) {
      const bob = Math.sin(tSec * 5) * 3;
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(194, 514 + bob, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(189, 514 + bob);
      ctx.lineTo(193, 518 + bob);
      ctx.lineTo(199, 510 + bob);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
    drawRoundedRect(ctx, 100, 578, 100, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Siparişler', 150, 592);
    ctx.restore();

    ctx.save();
    let truckOffsetX = 0;
    if (truckAnimActive) {
      truckOffsetX = truckAnimT < 0.5 ? truckAnimT * 2 * 960 : (1 - (truckAnimT - 0.5) * 2) * 960;
    }
    const tx = RECT_TRUCK.x + truckOffsetX;
    const ty = RECT_TRUCK.y + Math.sin(tSec * (truckAnimActive ? 18 : 2.5)) * (truckAnimActive ? 2 : 0.6);

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, tx + 8, ty + 14, 92, 46, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#7f1d1d';
    drawRoundedRect(ctx, tx + 96, ty + 20, 52, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    drawRoundedRect(ctx, tx + 114, ty + 26, 26, 16, 4);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(tx + 38, ty + 62, 13, 0, Math.PI * 2);
    ctx.arc(tx + 124, ty + 62, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(tx + 38, ty + 62, 6, 0, Math.PI * 2);
    ctx.arc(tx + 124, ty + 62, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
    drawRoundedRect(ctx, tx + 24, ty - 8, 108, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Teslimat', tx + 78, ty + 6);
    ctx.restore();

    ctx.save();
    let trOffsetX = 0;
    if (tractorAnimActive) {
      trOffsetX = tractorAnimT < 0.5 ? tractorAnimT * 2 * 430 : (1 - (tractorAnimT - 0.5) * 2) * 430;
    }
    const rx = RECT_TRACTOR.x + trOffsetX;
    const ry = RECT_TRACTOR.y + Math.sin(tSec * (tractorAnimActive ? 22 : 8)) * (tractorAnimActive ? 2.5 : 0.8);

    ctx.fillStyle = '#334155';
    ctx.fillRect(rx + 84, ry + 8, 7, 22);
    const ex = (tSec * 1.4) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - ex) * 0.7})`;
    ctx.beginPath();
    ctx.arc(rx + 87, ry + 5 - ex * 22, 4 + ex * 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, rx + 26, ry + 8, 42, 34, 6);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, rx + 58, ry + 24, 52, 28, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(rx + 32, ry + 14, 28, 16);

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(rx + 42, ry + 56, 19, 0, Math.PI * 2);
    ctx.arc(rx + 98, ry + 61, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(rx + 42, ry + 56, 10, 0, Math.PI * 2);
    ctx.arc(rx + 98, ry + 61, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
    drawRoundedRect(ctx, rx + 24, ry - 12, 86, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Traktör', rx + 67, ry + 2);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3;
    ctx.fillRect(948, 530, 12, 82);
    ctx.fillRect(1096, 530, 12, 82);
    drawRoundedRect(ctx, 940, 566, 176, 46, 8);
    ctx.fill();
    ctx.stroke();

    const stripes = 6;
    const sw = 186 / stripes;
    for (let s = 0; s < stripes; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#dc2626' : '#fffbeb';
      ctx.fillRect(935 + s * sw, 514, sw, 26);
    }
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    ctx.strokeRect(935, 514, 186, 26);

    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, 962, 580, 132, 22, 10);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Satış Tezgahı', 1028, 595);
    ctx.restore();
  };

  const drawEffects = () => {
    if (sickleTrail.length > 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < sickleTrail.length; i++) {
        const a = sickleTrail[i - 1];
        const b = sickleTrail[i];
        ctx.strokeStyle = `rgba(254, 240, 138, ${Math.max(0, b.life * 2.5)})`;
        ctx.lineWidth = 10 * b.life * 2.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const head = sickleTrail[sickleTrail.length - 1];
      if (state.activeTool === 'sickle') {
        drawCustomSickle(ctx, head.x, head.y);
      } else {
        drawCustomCrop(ctx, state.activeTool, head.x, head.y, 0);
      }
      ctx.restore();
    }

    for (const p of particles) {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.text) {
        ctx.font = `900 ${p.size}px system-ui`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 4;
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = '#fef08a';
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  };

  let rafId = 0;
  let lastTs = performance.now();
  let lastModalRefreshAt = 0;

  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const tSec = ts / 1000;
    const now = Date.now();

    if (truckAnimActive) {
      truckAnimT += dt * 0.48;
      if (truckAnimT >= 1) {
        truckAnimActive = false;
        truckAnimT = 0;
      }
    }
    if (tractorAnimActive) {
      tractorAnimT += dt * 0.55;
      tractorSparkleCooldown -= dt;
      if (tractorSparkleCooldown <= 0) {
        tractorSparkleCooldown = 0.08;
        const trOffsetX = tractorAnimT < 0.5 ? tractorAnimT * 2 * 430 : (1 - (tractorAnimT - 0.5) * 2) * 430;
        spawnBurst(RECT_TRACTOR.x + trOffsetX + 40, RECT_TRACTOR.y + 56, '#fde047', 2);
      }
      if (tractorAnimT >= 1) {
        tractorAnimActive = false;
        tractorAnimT = 0;
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.text) p.vy += 120 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = sickleTrail.length - 1; i >= 0; i--) {
      sickleTrail[i].life -= dt;
      if (sickleTrail[i].life <= 0) sickleTrail.splice(i, 1);
    }

    updateFarmAnimalAgents(animalAgents, ANIMAL_RECTS, dt, now, {
      chicken: state.animals.chicken.unlocked,
      cow: state.animals.cow.unlocked,
      sheep: state.animals.sheep.unlocked,
    });

    if (openModal === 'bakery' && ts - lastModalRefreshAt > 450) {
      lastModalRefreshAt = ts;
      renderModalContent();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    drawBackdropFull(w, h);

    ctx.setTransform(dpr * viewScale, 0, 0, dpr * viewScale, dpr * viewTx, dpr * viewTy);
    drawScenery(tSec);
    drawBuildings(tSec, now);
    drawPlots(tSec, now);
    drawAnimalPens(tSec, now);
    drawVehiclesAndLandmarks(tSec);
    drawEffects();

    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    saveState(state);
  };
}
