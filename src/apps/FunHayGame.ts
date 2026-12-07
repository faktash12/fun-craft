import {
  createFarmAnimalAgents,
  drawCustomChicken,
  drawCustomCow,
  drawCustomPondDuck,
  drawCustomSheep,
  drawPenReadyProp,
  updateFarmAnimalAgents,
} from './FunHayAnimals';
import { createItemPreview } from './FunHayPreviews';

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
const VW = 2200;
const VH = 1400;
const PLOT_COUNT = 24;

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

// Big 2200x1400 countryside bounding boxes
const RECT_BARN: HitRect = { x: 170, y: 195, w: 265, h: 205 };
const RECT_HOUSE: HitRect = { x: 500, y: 190, w: 250, h: 205 };
const RECT_BAKERY: HitRect = { x: 810, y: 215, w: 230, h: 185 };
const RECT_WINDMILL: HitRect = { x: 1100, y: 145, w: 175, h: 235 };
const RECT_ORDER_BOARD: HitRect = { x: 180, y: 905, w: 155, h: 115 };
const RECT_TRUCK: HitRect = { x: 380, y: 950, w: 220, h: 105 };
const RECT_TRACTOR: HitRect = { x: 760, y: 952, w: 175, h: 105 };
const RECT_SHOP: HitRect = { x: 1700, y: 910, w: 260, h: 140 };

const ANIMAL_RECTS: Record<AnimalId, HitRect> = {
  chicken: { x: 1110, y: 455, w: 430, h: 195 },
  cow: { x: 1570, y: 455, w: 430, h: 195 },
  sheep: { x: 1335, y: 690, w: 450, h: 195 },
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
  const col = idx % 6;
  const row = Math.floor(idx / 6);
  return {
    x: 156 + col * 134,
    y: 458 + row * 102,
    w: 120,
    h: 88,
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
  const scale = 0.8 + pct * 0.55;
  ctx.save();
  ctx.translate(cx, cy + 8);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.lineTo(0, -11);
  ctx.stroke();

  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-6.5, -11, 7, 3.4, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(6.5, -11, 7, 3.4, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCustomCrop(ctx: CanvasRenderingContext2D, cropId: CropId, cx: number, cy: number, sway: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1.18, 1.18);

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
 * Mounts the huge, pannable/zoomable Hay Day-inspired Fun-Hay countryside inside `container`.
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
  toastEl.textContent = 'Büyük çiftliğine hoş geldin! Sürükleyerek gez, tarlaya ek, Orak ile biç!';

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

  // Camera zoom controls tucked neatly above Market button
  const zoomControls = document.createElement('div');
  zoomControls.className = 'fh-zoom-controls';
  const zoomInBtn = document.createElement('button');
  zoomInBtn.type = 'button';
  zoomInBtn.className = 'fh-zoom-btn';
  zoomInBtn.title = 'Yakınlaştır';
  zoomInBtn.textContent = '+';
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.type = 'button';
  zoomOutBtn.className = 'fh-zoom-btn';
  zoomOutBtn.title = 'Uzaklaştır';
  zoomOutBtn.textContent = '-';
  const zoomFitBtn = document.createElement('button');
  zoomFitBtn.type = 'button';
  zoomFitBtn.className = 'fh-zoom-btn';
  zoomFitBtn.title = 'Tüm Çiftliği Gör';
  zoomFitBtn.textContent = 'Tam';
  zoomControls.append(zoomInBtn, zoomOutBtn, zoomFitBtn);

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

  stage.append(canvas, topHud, toastEl, dock, zoomControls, marketBtn, modalBackdrop);
  container.appendChild(stage);

  // Pan & Zoom Camera state
  let dpr = 1;
  let screenW = 1200;
  let screenH = 720;
  let camX = 1040;
  let camY = 630;
  let camZoom = 0.85;
  let minZoom = 0.35;
  const maxZoom = 1.45;
  let initializedView = false;

  const clampCamera = () => {
    const halfW = screenW / (2 * camZoom);
    const halfH = screenH / (2 * camZoom);
    if (halfW * 2 >= VW) {
      camX = VW / 2;
    } else {
      camX = Math.max(halfW, Math.min(VW - halfW, camX));
    }
    if (halfH * 2 >= VH) {
      camY = VH / 2;
    } else {
      camY = Math.max(halfH, Math.min(VH - halfH, camY));
    }
  };

  const resizeCanvas = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    screenW = rect.width;
    screenH = rect.height;
    canvas.width = Math.round(screenW * dpr);
    canvas.height = Math.round(screenH * dpr);

    const fitZoom = Math.min(screenW / VW, screenH / VH);
    minZoom = Math.max(0.32, fitZoom * 0.94);
    if (!initializedView) {
      initializedView = true;
      camZoom = Math.max(minZoom, Math.min(1.05, fitZoom * 1.45));
    } else {
      camZoom = Math.max(minZoom, Math.min(maxZoom, camZoom));
    }
    clampCamera();
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const clientToVirtual = (clientX: number, clientY: number): [number, number] => {
    const rect = canvas.getBoundingClientRect();
    return [
      (clientX - rect.left - screenW / 2) / camZoom + camX,
      (clientY - rect.top - screenH / 2) / camZoom + camY,
    ];
  };

  const setZoom = (nextZoom: number) => {
    camZoom = Math.max(minZoom, Math.min(maxZoom, nextZoom));
    clampCamera();
  };

  zoomInBtn.addEventListener('click', () => setZoom(camZoom * 1.2));
  zoomOutBtn.addEventListener('click', () => setZoom(camZoom / 1.2));
  zoomFitBtn.addEventListener('click', () => {
    camZoom = Math.min(screenW / VW, screenH / VH);
    camX = VW / 2;
    camY = VH / 2;
    clampCamera();
  });

  const onWheel = (e: WheelEvent) => {
    if (openModal !== null) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoom(camZoom * factor);
  };
  canvas.addEventListener('wheel', onWheel, { passive: false });

  const showToast = (msg: string) => {
    toastEl.textContent = msg;
  };

  const spawnBurst = (x: number, y: number, color: string, count: number, floatText?: string) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 55 + Math.random() * 110;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        life: 0.75 + Math.random() * 0.3,
        maxLife: 1.0,
        size: 5 + Math.random() * 4,
        color,
      });
    }
    if (floatText) {
      particles.push({
        x,
        y: y - 12,
        vx: 0,
        vy: -60,
        life: 1.25,
        maxLife: 1.25,
        size: 20,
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
      spawnBurst(camX, camY - 120, '#facc15', 14, `Seviye ${state.level}! +30 Altın`);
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
        spawnBurst(RECT_HOUSE.x + 125, RECT_HOUSE.y + 60, '#facc15', 12, state.farmName);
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
        previewKey: 'cowPen' | 'sheepPen' | 'fertilizer' | 'feedPack',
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
        const preview = createItemPreview(previewKey);
        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = desc;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fh-btn-green';
        btn.disabled = disabled || state.coins < cost;
        btn.textContent = btnText;
        btn.addEventListener('click', onBuy);
        card.append(t, preview, s, btn);
        grid.appendChild(card);
      };

      const cowUnlocked = state.animals.cow.unlocked;
      mkMarketCard(
        'İnek Çayırı',
        'cowPen',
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
        'sheepPen',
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
        'fertilizer',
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
        'feedPack',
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
          const preview = createItemPreview(id);
          const s = document.createElement('div');
          s.className = 'fh-crate-sub';
          s.textContent = `Miktar: ${count} adet`;
          card.append(t, preview, s);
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

        const preview = createItemPreview(def.productGood);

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
          card.append(t, preview, s, btn);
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
            spawnBurst(RECT_BAKERY.x + RECT_BAKERY.w / 2, RECT_BAKERY.y + 50, '#fde047', 10, `+1 ${prod.name}`);
            showToast(`Taze ${prod.name} ambara eklendi!`);
            saveState(state);
            syncHud();
            renderModalContent();
          });
          card.append(t, preview, s, btn);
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
          card.append(t, preview, s, speedBtn);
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

        const preview = createItemPreview(order.item);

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
          spawnBurst(RECT_TRUCK.x + 110, RECT_TRUCK.y + 30, '#facc15', 14, `+${order.rewardCoins} Altın`);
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
        card.append(who, preview, req, rew, row);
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
        const preview = createItemPreview(id);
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
          spawnBurst(RECT_SHOP.x + 120, RECT_SHOP.y + 45, '#facc15', 10, `+${shopPrice} Altın`);
          showToast(`Tezgahından 1 ${gm.name} satıldı! +${shopPrice} Altın`);
          saveState(state);
          syncHud();
          renderModalContent();
        });
        card.append(t, preview, s, btn);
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

  let dragMode: 'none' | 'plot' | 'pan' = 'none';
  let pointerMoved = false;
  let downClientX = 0;
  let downClientY = 0;
  let lastClientX = 0;
  let lastClientY = 0;
  const touchedPlotsInStroke = new Set<number>();

  const isInsideAnyPlot = (vx: number, vy: number): boolean => {
    for (let i = 0; i < PLOT_COUNT; i++) {
      if (hitTest(getPlotRect(i), vx, vy)) return true;
    }
    return false;
  };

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
    pointerMoved = false;
    downClientX = e.clientX;
    downClientY = e.clientY;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    touchedPlotsInStroke.clear();
    canvas.setPointerCapture(e.pointerId);

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    if (isInsideAnyPlot(vx, vy)) {
      dragMode = 'plot';
      sickleTrail.push({ x: vx, y: vy, life: 0.35 });
      swipePlotAt(vx, vy);
    } else {
      dragMode = 'pan';
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (dragMode === 'none' || openModal !== null) return;
    const dx = e.clientX - lastClientX;
    const dy = e.clientY - lastClientY;
    lastClientX = e.clientX;
    lastClientY = e.clientY;

    if (Math.hypot(e.clientX - downClientX, e.clientY - downClientY) > 8) {
      pointerMoved = true;
    }

    if (dragMode === 'pan') {
      camX -= dx / camZoom;
      camY -= dy / camZoom;
      clampCamera();
      return;
    }

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    sickleTrail.push({ x: vx, y: vy, life: 0.35 });
    swipePlotAt(vx, vy);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (dragMode === 'none') return;
    const prevMode = dragMode;
    dragMode = 'none';
    if (pointerMoved || openModal !== null || prevMode === 'plot') return;

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);

    if (hitTest(RECT_BARN, vx, vy)) {
      playNote(440, 0.12);
      showModal('barn');
      return;
    }
    if (hitTest(RECT_HOUSE, vx, vy)) {
      playNote(523.25, 0.15);
      spawnBurst(RECT_HOUSE.x + 125, RECT_HOUSE.y + 60, '#fde047', 10, state.farmName);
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
          spawnBurst(RECT_BAKERY.x + 115, RECT_BAKERY.y + 45, '#fde047', 10, `+1 ${GOODS[def.productGood].name}`);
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
    if (hitTest(RECT_WINDMILL, vx, vy)) {
      playNote(493.88, 0.14);
      spawnBurst(RECT_WINDMILL.x + 88, RECT_WINDMILL.y + 85, '#fef08a', 10, 'Rüzgar esiyor!');
      showToast('Yel değirmeni rüzgarla hızla dönüyor!');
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
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', () => {
    dragMode = 'none';
  });

  const drawBackdropFull = (w: number, h: number) => {
    const viewTy = h / 2 - camY * camZoom;
    const skyH = Math.max(h * 0.22, viewTy + 340 * camZoom);
    const sky = ctx.createLinearGradient(0, 0, 0, Math.min(h, skyH));
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(0.65, '#bae6fd');
    sky.addColorStop(1, '#fef9c3');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    if (skyH < h) {
      const meadow = ctx.createLinearGradient(0, Math.max(0, skyH - 20), 0, h);
      meadow.addColorStop(0, '#84cc16');
      meadow.addColorStop(0.45, '#65a30d');
      meadow.addColorStop(1, '#4d7c0f');
      ctx.fillStyle = meadow;
      ctx.fillRect(0, Math.max(0, skyH - 20), w, h - Math.max(0, skyH - 20));
    }
  };

  const drawScenery = (tSec: number) => {
    // Rotating sun
    ctx.save();
    ctx.translate(1980, 105);
    ctx.rotate(tSec * 0.18);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.moveTo(-8, -46);
      ctx.lineTo(8, -46);
      ctx.lineTo(0, -82);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(1980, 105, 42, 0, Math.PI * 2);
    ctx.fill();

    // Rolling countryside hills
    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.moveTo(0, 355);
    ctx.quadraticCurveTo(450, 270, 950, 340);
    ctx.quadraticCurveTo(1550, 260, 2200, 345);
    ctx.lineTo(2200, 420);
    ctx.lineTo(0, 420);
    ctx.closePath();
    ctx.fill();

    // Drifting clouds across wide sky
    const drawCloud = (cx: number, cy: number, sc: number) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(cx, cy, 30 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 30 * sc, cy - 10 * sc, 36 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 64 * sc, cy, 28 * sc, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(((160 + tSec * 16) % 2400) - 120, 88, 1.15);
    drawCloud(((760 + tSec * 11) % 2400) - 120, 68, 0.95);
    drawCloud(((1380 + tSec * 14) % 2400) - 120, 98, 1.05);
    drawCloud(((1880 + tSec * 12) % 2400) - 120, 74, 0.9);

    // Wide blue duck pond
    ctx.save();
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = '#d9f99d';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(1590, 290, 215, 76, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
    ctx.lineWidth = 2.5;
    const rip = Math.sin(tSec * 2.5) * 8;
    ctx.beginPath();
    ctx.ellipse(1545 + rip, 280, 52, 13, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Two swimming ducks
    const duck1X = 1540 + Math.sin(tSec * 0.8) * 80;
    const duck1Y = 278 + Math.cos(tSec * 1.4) * 7;
    drawCustomPondDuck(ctx, duck1X, duck1Y, Math.cos(tSec * 0.8) >= 0 ? 1 : -1, tSec);

    const duck2X = 1650 + Math.sin(tSec * 0.65 + 2.2) * 65;
    const duck2Y = 304 + Math.cos(tSec * 1.2 + 1.5) * 6;
    drawCustomPondDuck(ctx, duck2X, duck2Y, Math.cos(tSec * 0.65 + 2.2) >= 0 ? 1 : -1, tSec + 1.2);
    ctx.restore();

    // Long foreground dirt farm road
    ctx.fillStyle = '#d97706';
    drawRoundedRect(ctx, 50, 972, 2100, 114, 34);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    drawRoundedRect(ctx, 64, 984, 2072, 90, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.28)';
    ctx.lineWidth = 3;
    ctx.setLineDash([24, 20]);
    ctx.beginPath();
    ctx.moveTo(95, 1029);
    ctx.lineTo(2105, 1029);
    ctx.stroke();
    ctx.setLineDash([]);

    // Apple orchard groves on east/west meadow + wildflowers + hay bales
    const drawTree = (tx: number, ty: number, sc = 1) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-9, 0, 18, 42);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(0, -12, 34, 0, Math.PI * 2);
      ctx.arc(-20, 3, 25, 0, Math.PI * 2);
      ctx.arc(20, 3, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      for (const [ax, ay] of [
        [-12, -8],
        [14, 5],
        [3, -22],
      ]) {
        ctx.beginPath();
        ctx.arc(ax, ay, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawTree(78, 320, 1.2);
    drawTree(75, 510, 1.1);
    drawTree(85, 730, 1.15);
    drawTree(1340, 295, 1.1);
    drawTree(1920, 290, 1.2);
    drawTree(2095, 430, 1.15);
    drawTree(2095, 650, 1.2);
    drawTree(2090, 860, 1.1);

    // Golden hay bales in meadow
    const drawHayBale = (hx: number, hy: number) => {
      ctx.save();
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, hx, hy, 56, 36, 10);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.moveTo(hx + 16, hy);
      ctx.lineTo(hx + 16, hy + 36);
      ctx.moveTo(hx + 40, hy);
      ctx.lineTo(hx + 40, hy + 36);
      ctx.stroke();
      ctx.restore();
    };
    drawHayBale(1040, 740);
    drawHayBale(1070, 780);
    drawHayBale(1880, 750);
    drawHayBale(280, 1170);
    drawHayBale(1460, 1180);

    // Stone water well near farmhouse
    ctx.save();
    ctx.fillStyle = '#94a3b8';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 1015, 780, 56, 42, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(1020, 738, 6, 44);
    ctx.fillRect(1060, 738, 6, 44);
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(1008, 742);
    ctx.lineTo(1043, 714);
    ctx.lineTo(1078, 742);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  const drawBuildings = (tSec: number, now: number) => {
    // 1. Kırmızı Ahır & Silo (scaled big!)
    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 368, 212, 60, 178, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(398, 220, 30, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 180, 260, 198, 134, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(166, 268);
    ctx.lineTo(279, 194);
    ctx.lineTo(392, 268);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 3.5;
    ctx.fillRect(236, 310, 86, 84);
    ctx.strokeRect(236, 310, 86, 84);
    ctx.beginPath();
    ctx.moveTo(236, 310);
    ctx.lineTo(322, 394);
    ctx.moveTo(322, 310);
    ctx.lineTo(236, 394);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 214, 382, 130, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Ahır & Silo', 279, 400);
    ctx.restore();

    // 2. Çiftlik Evi
    ctx.save();
    ctx.fillStyle = '#b45309';
    ctx.fillRect(674, 198, 26, 52);
    for (let k = 0; k < 3; k++) {
      const puff = (tSec * 0.6 + k * 0.33) % 1;
      ctx.fillStyle = `rgba(255, 255, 255, ${(1 - puff) * 0.65})`;
      ctx.beginPath();
      ctx.arc(687 + Math.sin(tSec * 2 + k) * 8, 190 - puff * 44, 8 + puff * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 514, 260, 212, 126, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.moveTo(498, 266);
    ctx.lineTo(620, 196);
    ctx.lineTo(742, 266);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#92400e';
    drawRoundedRect(ctx, 598, 314, 44, 72, 6);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(536, 294, 38, 38);
    ctx.fillRect(666, 294, 38, 38);
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, 522, 378, 196, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    const houseLabel = state.farmName.length > 20 ? `${state.farmName.slice(0, 19)}...` : state.farmName;
    ctx.fillText(houseLabel, 620, 396);
    ctx.restore();

    // 3. Köy Fırını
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
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 825, 272, 196, 118, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(810, 278);
    ctx.lineTo(923, 218);
    ctx.lineTo(1036, 278);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = bakeryBaking || bakeryReadyCount > 0 ? '#f97316' : '#451a03';
    ctx.beginPath();
    ctx.arc(923, 352, 34, Math.PI, 0);
    ctx.lineTo(957, 386);
    ctx.lineTo(889, 386);
    ctx.closePath();
    ctx.fill();

    if (bakeryReadyCount > 0) {
      const bob = Math.sin(tSec * 5) * 5;
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, 862, 184 + bob, 122, 28, 13);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 14px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('Fırın Hazır!', 923, 203 + bob);
    }

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 858, 378, 130, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Köy Fırını', 923, 396);
    ctx.restore();

    // 4. Spinning Wooden Windmill (Yel Değirmeni)
    ctx.save();
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(1148, 368);
    ctx.lineTo(1228, 368);
    ctx.lineTo(1212, 224);
    ctx.lineTo(1164, 224);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(1154, 226);
    ctx.lineTo(1188, 178);
    ctx.lineTo(1222, 226);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    drawRoundedRect(ctx, 1173, 320, 30, 48, 6);
    ctx.fill();

    // Rotating 4 windmill sails
    ctx.save();
    ctx.translate(1188, 228);
    ctx.rotate(tSec * 0.9);
    for (let b = 0; b < 4; b++) {
      ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -82);
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2;
      ctx.fillRect(3, -78, 22, 54);
      ctx.strokeRect(3, -78, 22, 54);
    }
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 1126, 360, 124, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Yel Değirmeni', 1188, 378);
    ctx.restore();
  };

  const drawPlots = (tSec: number, now: number) => {
    ctx.save();
    ctx.fillStyle = 'rgba(120, 53, 15, 0.24)';
    drawRoundedRect(ctx, 134, 440, 834, 434, 24);
    ctx.fill();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 5;
    ctx.stroke();

    for (let i = 0; i < PLOT_COUNT; i++) {
      const r = getPlotRect(i);
      const plot = state.plots[i];
      const isReady = plot.crop !== null && now >= plot.readyAt;
      const isGrowing = plot.crop !== null && now < plot.readyAt;

      ctx.fillStyle = isReady ? '#854d0e' : isGrowing ? '#713f12' : '#92400e';
      ctx.strokeStyle = isReady ? '#fde047' : '#451a03';
      ctx.lineWidth = isReady ? 3.5 : 2.5;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(69, 26, 3, 0.45)';
      ctx.lineWidth = 2;
      for (let fy = 22; fy <= r.h - 18; fy += 18) {
        ctx.beginPath();
        ctx.moveTo(r.x + 12, r.y + fy);
        ctx.lineTo(r.x + r.w - 12, r.y + fy);
        ctx.stroke();
      }

      if (!plot.crop) {
        continue;
      }

      const def = getCropDef(plot.crop);
      if (isReady) {
        const sway = Math.sin(tSec * 4 + i * 0.7) * 3;
        drawCustomCrop(ctx, plot.crop, r.x + r.w / 2, r.y + 34, sway);

        const pulse = 0.72 + 0.28 * Math.sin(tSec * 6 + i);
        ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
        drawRoundedRect(ctx, r.x + 22, r.y + r.h - 24, r.w - 44, 18, 9);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Biç!', r.x + r.w / 2, r.y + r.h - 11);
      } else {
        const pct = Math.max(0.05, Math.min(0.98, (now - plot.plantedAt) / Math.max(1, plot.readyAt - plot.plantedAt)));
        const rem = Math.max(1, Math.ceil((plot.readyAt - now) / 1000));
        drawCustomSprout(ctx, r.x + r.w / 2, r.y + 30, pct);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        drawRoundedRect(ctx, r.x + 12, r.y + r.h - 24, r.w - 24, 16, 8);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        drawRoundedRect(ctx, r.x + 12, r.y + r.h - 24, (r.w - 24) * pct, 16, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(`${def.name} ${rem}s`, r.x + r.w / 2, r.y + r.h - 12);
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
      ctx.lineWidth = isReady ? 5 : 4;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 18);
      ctx.fill();
      ctx.stroke();

      // Grass tufts & wooden fence posts
      ctx.fillStyle = '#65a30d';
      for (let gx = r.x + 36; gx < r.x + r.w - 30; gx += 68) {
        ctx.beginPath();
        ctx.arc(gx, r.y + 42, 3.5, 0, Math.PI * 2);
        ctx.arc(gx + 6, r.y + 40, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#b45309';
      for (let fx = r.x + 22; fx < r.x + r.w - 20; fx += 52) {
        ctx.fillRect(fx, r.y - 6, 8, 15);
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
        drawPenReadyProp(ctx, def.id, r.x + r.w - 48, r.y + r.h - 62, tSec);
      }

      // Status pill cleanly along bottom of pasture
      const badgeW = r.w - 40;
      const badgeX = r.x + 20;
      const badgeY = r.y + r.h - 38;
      ctx.fillStyle = isReady ? '#fef08a' : 'rgba(255, 251, 235, 0.95)';
      drawRoundedRect(ctx, badgeX, badgeY, badgeW, 28, 12);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const feedMeta = GOODS[def.feedGood];
      const prodMeta = GOODS[def.productGood];
      if (!slot.unlocked) {
        ctx.fillText(`${def.title} · Kilitli (${def.unlockCost} Altın)`, r.x + r.w / 2, badgeY + 14);
      } else if (isReady) {
        ctx.fillText(`${def.title}: +${def.yieldCount} ${prodMeta.name} Topla!`, r.x + r.w / 2, badgeY + 14);
      } else if (isWorking) {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        ctx.fillText(`${def.title}: ${prodMeta.name} Hazırlanıyor (${rem} sn)`, r.x + r.w / 2, badgeY + 14);
      } else {
        ctx.fillText(`${def.title}: ${feedMeta.name} Ver → +${def.yieldCount} ${prodMeta.name}`, r.x + r.w / 2, badgeY + 14);
      }
      ctx.restore();
    }
  };

  const drawVehiclesAndLandmarks = (tSec: number) => {
    // 1. Order Board
    ctx.save();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(216, 976, 14, 42);
    ctx.fillRect(284, 976, 14, 42);
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, 188, 912, 138, 72, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(204, 926, 28, 34);
    ctx.fillRect(243, 922, 28, 38);
    ctx.fillRect(282, 928, 28, 32);

    const anyOrderReady = state.orders.some((o) => state.barn[o.item] >= o.qty);
    if (anyOrderReady) {
      const bob = Math.sin(tSec * 5) * 4;
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(316, 916 + bob, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(310, 916 + bob);
      ctx.lineTo(315, 921 + bob);
      ctx.lineTo(323, 911 + bob);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 196, 996, 122, 24, 11);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Siparişler', 257, 1013);
    ctx.restore();

    // 2. Delivery Truck
    ctx.save();
    let truckOffsetX = 0;
    if (truckAnimActive) {
      truckOffsetX = truckAnimT < 0.5 ? truckAnimT * 2 * 1650 : (1 - (truckAnimT - 0.5) * 2) * 1650;
    }
    const tx = RECT_TRUCK.x + truckOffsetX;
    const ty = RECT_TRUCK.y + Math.sin(tSec * (truckAnimActive ? 18 : 2.5)) * (truckAnimActive ? 2.5 : 0.8);

    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, tx + 10, ty + 18, 124, 60, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#7f1d1d';
    drawRoundedRect(ctx, tx + 130, ty + 26, 72, 52, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    drawRoundedRect(ctx, tx + 154, ty + 34, 34, 22, 5);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(tx + 52, ty + 82, 16, 0, Math.PI * 2);
    ctx.arc(tx + 168, ty + 82, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(tx + 52, ty + 82, 7.5, 0, Math.PI * 2);
    ctx.arc(tx + 168, ty + 82, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, tx + 40, ty - 8, 130, 24, 11);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Teslimat', tx + 105, ty + 9);
    ctx.restore();

    // 3. Red Tractor
    ctx.save();
    let trOffsetX = 0;
    if (tractorAnimActive) {
      trOffsetX = tractorAnimT < 0.5 ? tractorAnimT * 2 * 1120 : (1 - (tractorAnimT - 0.5) * 2) * 1120;
    }
    const rx = RECT_TRACTOR.x + trOffsetX;
    const ry = RECT_TRACTOR.y + Math.sin(tSec * (tractorAnimActive ? 22 : 8)) * (tractorAnimActive ? 3 : 0.9);

    ctx.fillStyle = '#334155';
    ctx.fillRect(rx + 114, ry + 10, 9, 28);
    const ex = (tSec * 1.4) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - ex) * 0.7})`;
    ctx.beginPath();
    ctx.arc(rx + 118, ry + 6 - ex * 28, 5 + ex * 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, rx + 34, ry + 10, 56, 46, 8);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, rx + 78, ry + 32, 68, 38, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(rx + 42, ry + 18, 38, 22);

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(rx + 56, ry + 74, 24, 0, Math.PI * 2);
    ctx.arc(rx + 132, ry + 80, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(rx + 56, ry + 74, 12, 0, Math.PI * 2);
    ctx.arc(rx + 132, ry + 80, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, rx + 36, ry - 14, 108, 24, 11);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Traktör', rx + 90, ry + 3);
    ctx.restore();

    // 4. Roadside Shop
    ctx.save();
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3.5;
    ctx.fillRect(1724, 936, 16, 106);
    ctx.fillRect(1918, 936, 16, 106);
    drawRoundedRect(ctx, 1714, 984, 230, 58, 10);
    ctx.fill();
    ctx.stroke();

    const stripes = 6;
    const sw = 244 / stripes;
    for (let s = 0; s < stripes; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#dc2626' : '#fffbeb';
      ctx.fillRect(1707 + s * sw, 916, sw, 32);
    }
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(1707, 916, 244, 32);

    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, 1746, 1002, 166, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Satış Tezgahı', 1829, 1020);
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
        ctx.lineWidth = 12 * b.life * 2.4;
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
        const trOffsetX = tractorAnimT < 0.5 ? tractorAnimT * 2 * 1120 : (1 - (tractorAnimT - 0.5) * 2) * 1120;
        spawnBurst(RECT_TRACTOR.x + trOffsetX + 56, RECT_TRACTOR.y + 74, '#fde047', 2);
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
    drawBackdropFull(screenW, screenH);

    const viewTx = screenW / 2 - camX * camZoom;
    const viewTy = screenH / 2 - camY * camZoom;
    ctx.setTransform(dpr * camZoom, 0, 0, dpr * camZoom, dpr * viewTx, dpr * viewTy);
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
