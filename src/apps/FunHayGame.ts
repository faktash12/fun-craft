export type CropId = 'wheat' | 'corn' | 'carrot' | 'strawberry';
export type GoodId = CropId | 'egg' | 'milk' | 'wool' | 'bread' | 'cake';
export type AnimalId = 'chicken' | 'cow' | 'sheep';
export type BakeryId = 'bread' | 'cake';

interface GoodMeta {
  id: GoodId;
  name: string;
  emoji: string;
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
  emoji: string;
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
  emoji: string;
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
  coins: number;
  xp: number;
  level: number;
  selectedSeed: CropId;
  barn: Record<GoodId, number>;
  plots: PlotState[];
  animals: Record<AnimalId, TimedSlotState>;
  bakery: Record<BakeryId, { startedAt: number; readyAt: number }>;
  orders: FarmOrder[];
}

const SAVE_KEY = 'funhay_save_v1';

const CROPS: CropDef[] = [
  { id: 'wheat', name: 'Buğday', emoji: '🌾', seedCost: 0, growMs: 4000, yieldCount: 2, sellPrice: 6, xp: 4 },
  { id: 'corn', name: 'Mısır', emoji: '🌽', seedCost: 5, growMs: 7000, yieldCount: 2, sellPrice: 14, xp: 7 },
  { id: 'carrot', name: 'Havuç', emoji: '🥕', seedCost: 10, growMs: 10000, yieldCount: 2, sellPrice: 26, xp: 11 },
  { id: 'strawberry', name: 'Çilek', emoji: '🍓', seedCost: 18, growMs: 14000, yieldCount: 2, sellPrice: 45, xp: 16 },
];

const GOODS: Record<GoodId, GoodMeta> = {
  wheat: { id: 'wheat', name: 'Buğday', emoji: '🌾', sellPrice: 6 },
  corn: { id: 'corn', name: 'Mısır', emoji: '🌽', sellPrice: 14 },
  carrot: { id: 'carrot', name: 'Havuç', emoji: '🥕', sellPrice: 26 },
  strawberry: { id: 'strawberry', name: 'Çilek', emoji: '🍓', sellPrice: 45 },
  egg: { id: 'egg', name: 'Yumurta', emoji: '🥚', sellPrice: 18 },
  milk: { id: 'milk', name: 'Süt', emoji: '🥛', sellPrice: 32 },
  wool: { id: 'wool', name: 'Yün', emoji: '🧶', sellPrice: 50 },
  bread: { id: 'bread', name: 'Ekmek', emoji: '🍞', sellPrice: 24 },
  cake: { id: 'cake', name: 'Pasta', emoji: '🍰', sellPrice: 110 },
};

const ALL_GOOD_IDS: GoodId[] = ['wheat', 'corn', 'carrot', 'strawberry', 'egg', 'milk', 'wool', 'bread', 'cake'];

const ANIMALS: AnimalDef[] = [
  {
    id: 'chicken',
    title: 'Tavuk Kümesi',
    emoji: '🐔',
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
    title: 'İnek Ahırı',
    emoji: '🐄',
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
    emoji: '🐑',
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
    title: 'Ekmek Pişir',
    emoji: '🍞',
    ingredients: { wheat: 2 },
    productGood: 'bread',
    yieldCount: 1,
    durationMs: 5000,
    xp: 12,
  },
  {
    id: 'cake',
    title: 'Çilekli Pasta',
    emoji: '🍰',
    ingredients: { strawberry: 1, egg: 1, milk: 1 },
    productGood: 'cake',
    yieldCount: 1,
    durationMs: 7000,
    xp: 35,
  },
];

const CUSTOMERS = ['👩‍🌾 Ayşe Teyze', '🧑‍🍳 Usta Mehmet', '🧒 Ali', '👵 Zeynep Nine', '🧑‍🌾 Köylü Hasan', '🧁 Pastacı Ece'];

function xpNeedForLevel(level: number): number {
  return level * 40;
}

function getCropDef(id: CropId): CropDef {
  return CROPS.find((c) => c.id === id) ?? CROPS[0];
}

function createOrder(state: FunHaySaveState, seedOffset = 0): FarmOrder {
  const pool: GoodId[] = ['wheat', 'corn', 'egg', 'bread', 'carrot'];
  if (state.animals.cow.unlocked) {
    pool.push('milk', 'strawberry', 'cake');
  }
  if (state.animals.sheep.unlocked) {
    pool.push('wool');
  }
  const idx = Math.floor(Math.random() * pool.length);
  const item = pool[idx];
  const qty = item === 'cake' ? 1 : item === 'wheat' ? 4 : 2 + (Math.floor(Math.random() * 2));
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
    coins: 120,
    xp: 0,
    level: 1,
    selectedSeed: 'wheat',
    barn: {
      wheat: 4,
      corn: 0,
      carrot: 0,
      strawberry: 0,
      egg: 0,
      milk: 0,
      wool: 0,
      bread: 0,
      cake: 0,
    },
    plots: Array.from({ length: 12 }, () => ({ crop: null, plantedAt: 0, readyAt: 0 })),
    animals: {
      chicken: { unlocked: true, startedAt: 0, readyAt: 0 },
      cow: { unlocked: false, startedAt: 0, readyAt: 0 },
      sheep: { unlocked: false, startedAt: 0, readyAt: 0 },
    },
    bakery: {
      bread: { startedAt: 0, readyAt: 0 },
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
    return {
      coins: typeof parsed.coins === 'number' ? parsed.coins : def.coins,
      xp: typeof parsed.xp === 'number' ? parsed.xp : def.xp,
      level: typeof parsed.level === 'number' ? parsed.level : def.level,
      selectedSeed: parsed.selectedSeed ?? def.selectedSeed,
      barn: { ...def.barn, ...(parsed.barn ?? {}) },
      plots: Array.isArray(parsed.plots) && parsed.plots.length === 12 ? parsed.plots : def.plots,
      animals: {
        chicken: parsed.animals?.chicken ?? def.animals.chicken,
        cow: parsed.animals?.cow ?? def.animals.cow,
        sheep: parsed.animals?.sheep ?? def.animals.sheep,
      },
      bakery: {
        bread: parsed.bakery?.bread ?? def.bakery.bread,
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

/**
 * Mounts the Hay Day-inspired Fun-Hay farm mini-game inside `container` and returns a cleanup callback.
 */
export function mountFunHayGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let state = loadState();
  let resetConfirmUntil = 0;

  const root = document.createElement('div');
  root.className = 'fh-app';

  // Top HUD bar
  const hud = document.createElement('div');
  hud.className = 'fh-hud';
  const hudStats = document.createElement('div');
  hudStats.className = 'fh-hud-stats';
  const coinPill = document.createElement('span');
  coinPill.className = 'fh-pill fh-pill-gold';
  const levelPill = document.createElement('span');
  levelPill.className = 'fh-pill fh-pill-xp';
  hudStats.append(coinPill, levelPill);

  const toastEl = document.createElement('div');
  toastEl.id = 'funhay-toast';
  toastEl.textContent = '🌾 Çiftliğine hoş geldin! Tarlaya tohum ek ve hayvanlarını besle!';

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'mini-btn danger';
  resetBtn.textContent = '🔄 Çiftliği Sıfırla';

  hud.append(hudStats, toastEl, resetBtn);

  // Main 2-column content grid
  const layout = document.createElement('div');
  layout.className = 'fh-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'fh-col';

  const rightCol = document.createElement('div');
  rightCol.className = 'fh-col';

  // --- Section 1: Tarlalar ---
  const fieldsCard = document.createElement('div');
  fieldsCard.className = 'fh-card';

  const fieldsHeader = document.createElement('div');
  fieldsHeader.className = 'fh-card-head';
  const fieldsTitle = document.createElement('h4');
  fieldsTitle.textContent = '🌱 Tarlalar (12 Parsel)';
  const fieldActions = document.createElement('div');
  fieldActions.className = 'fh-inline-actions';
  const plantAllBtn = document.createElement('button');
  plantAllBtn.type = 'button';
  plantAllBtn.className = 'mini-btn primary';
  plantAllBtn.textContent = '🌱 Hepsini Ek';
  const harvestAllBtn = document.createElement('button');
  harvestAllBtn.type = 'button';
  harvestAllBtn.className = 'mini-btn fh-gold-btn';
  harvestAllBtn.textContent = '✨ Hepsini Topla';
  fieldActions.append(plantAllBtn, harvestAllBtn);
  fieldsHeader.append(fieldsTitle, fieldActions);

  const seedRow = document.createElement('div');
  seedRow.className = 'fh-seed-row';

  const plotGrid = document.createElement('div');
  plotGrid.className = 'fh-plot-grid';

  fieldsCard.append(fieldsHeader, seedRow, plotGrid);

  // --- Section 2: Fırın ---
  const bakeryCard = document.createElement('div');
  bakeryCard.className = 'fh-card';
  const bakeryTitle = document.createElement('h4');
  bakeryTitle.textContent = '🍞 Köy Fırını';
  const bakeryRow = document.createElement('div');
  bakeryRow.className = 'fh-bakery-grid';
  bakeryCard.append(bakeryTitle, bakeryRow);

  leftCol.append(fieldsCard, bakeryCard);

  // --- Section 3: Hayvan Ağılları ---
  const animalsCard = document.createElement('div');
  animalsCard.className = 'fh-card';
  const animalsTitle = document.createElement('h4');
  animalsTitle.textContent = '🐄 Hayvan Ağılları';
  const animalsList = document.createElement('div');
  animalsList.className = 'fh-animals-list';
  animalsCard.append(animalsTitle, animalsList);

  // --- Section 4: Sipariş Kamyonu ---
  const ordersCard = document.createElement('div');
  ordersCard.className = 'fh-card';
  const ordersTitle = document.createElement('h4');
  ordersTitle.textContent = '🚚 Sipariş Kamyonu';
  const ordersList = document.createElement('div');
  ordersList.className = 'fh-orders-list';
  ordersCard.append(ordersTitle, ordersList);

  // --- Section 5: Ambar & Pazar ---
  const barnCard = document.createElement('div');
  barnCard.className = 'fh-card';
  const barnTitle = document.createElement('h4');
  barnTitle.textContent = '🏪 Ambar & Hızlı Sat';
  const barnGrid = document.createElement('div');
  barnGrid.className = 'fh-barn-grid';
  barnCard.append(barnTitle, barnGrid);

  rightCol.append(animalsCard, ordersCard, barnCard);
  layout.append(leftCol, rightCol);
  root.append(hud, layout);
  container.appendChild(root);

  const showToast = (msg: string) => {
    toastEl.textContent = msg;
  };

  const addXp = (amount: number) => {
    state.xp += amount;
    while (state.xp >= xpNeedForLevel(state.level)) {
      state.xp -= xpNeedForLevel(state.level);
      state.level += 1;
      state.coins += 25;
      playNote(587.33, 0.35);
      showToast(`🎉 Seviye ${state.level} oldun! +25 🪙 hediye kazandın!`);
    }
  };

  // DOM element caches so tick timers update cleanly without recreating clickable buttons
  const plotNodes: Array<{
    btn: HTMLButtonElement;
    iconEl: HTMLSpanElement;
    labelEl: HTMLSpanElement;
    fillEl: HTMLDivElement;
    lastStage: string;
  }> = [];

  for (let i = 0; i < 12; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fh-plot';
    const iconEl = document.createElement('span');
    iconEl.className = 'fh-plot-icon';
    const labelEl = document.createElement('span');
    labelEl.className = 'fh-plot-label';
    const bar = document.createElement('div');
    bar.className = 'fh-bar';
    const fillEl = document.createElement('div');
    fillEl.className = 'fh-bar-fill';
    bar.appendChild(fillEl);
    btn.append(iconEl, labelEl, bar);
    btn.addEventListener('click', () => handlePlotClick(i));
    plotGrid.appendChild(btn);
    plotNodes.push({ btn, iconEl, labelEl, fillEl, lastStage: '' });
  }

  const animalTimerRefs = new Map<AnimalId, { btn: HTMLButtonElement; statusEl: HTMLDivElement; fillEl: HTMLDivElement; lastStage: string }>();
  const bakeryTimerRefs = new Map<BakeryId, { btn: HTMLButtonElement; statusEl: HTMLDivElement; fillEl: HTMLDivElement; lastStage: string }>();

  const plantPlot = (idx: number, quiet = false): boolean => {
    const plot = state.plots[idx];
    if (plot.crop !== null) return false;
    const def = getCropDef(state.selectedSeed);
    if (state.coins < def.seedCost) {
      if (!quiet) showToast(`🪙 ${def.name} tohumu için ${def.seedCost} Altın gerekli!`);
      return false;
    }
    state.coins -= def.seedCost;
    const now = Date.now();
    plot.crop = def.id;
    plot.plantedAt = now;
    plot.readyAt = now + def.growMs;
    if (!quiet) {
      playNote(392.0, 0.14);
      showToast(`${def.emoji} ${def.name} ekildi!`);
    }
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
    if (!quiet) {
      playNote(523.25, 0.2);
      showToast(`${def.emoji} +${def.yieldCount} ${def.name} hasat edildi!`);
    }
    return true;
  };

  const handlePlotClick = (idx: number) => {
    const plot = state.plots[idx];
    if (!plot.crop) {
      if (plantPlot(idx)) {
        saveState(state);
        renderAll();
      }
      return;
    }
    if (Date.now() >= plot.readyAt) {
      if (harvestPlot(idx)) {
        saveState(state);
        renderAll();
      }
      return;
    }
    const rem = Math.ceil((plot.readyAt - Date.now()) / 1000);
    const def = getCropDef(plot.crop);
    showToast(`${def.emoji} ${def.name} büyüyor... ${rem} sn kaldı!`);
  };

  plantAllBtn.addEventListener('click', () => {
    let planted = 0;
    for (let i = 0; i < state.plots.length; i++) {
      if (plantPlot(i, true)) planted++;
    }
    if (planted > 0) {
      playNote(440.0, 0.18);
      const def = getCropDef(state.selectedSeed);
      showToast(`${def.emoji} ${planted} tarlaya ${def.name} ekildi!`);
      saveState(state);
      renderAll();
    } else {
      showToast('🌱 Boş tarla yok veya altın yetersiz!');
    }
  });

  harvestAllBtn.addEventListener('click', () => {
    let harvested = 0;
    for (let i = 0; i < state.plots.length; i++) {
      if (harvestPlot(i, true)) harvested++;
    }
    if (harvested > 0) {
      playNote(659.25, 0.25);
      showToast(`✨ ${harvested} tarladan ürün toplandı!`);
      saveState(state);
      renderAll();
    } else {
      showToast('🌾 Henüz hasada hazır ürün yok!');
    }
  });

  resetBtn.addEventListener('click', () => {
    const now = Date.now();
    if (now > resetConfirmUntil) {
      resetConfirmUntil = now + 3500;
      resetBtn.textContent = '⚠️ Emin misin? Tekrar bas';
      window.setTimeout(() => {
        if (Date.now() > resetConfirmUntil) {
          resetBtn.textContent = '🔄 Çiftliği Sıfırla';
        }
      }, 3600);
      return;
    }
    resetConfirmUntil = 0;
    resetBtn.textContent = '🔄 Çiftliği Sıfırla';
    state = createDefaultState();
    saveState(state);
    playNote(329.63, 0.2);
    showToast('🌾 Yeni bir çiftlik kuruldu!');
    renderAll();
  });

  const renderSeeds = () => {
    seedRow.innerHTML = '';
    for (const c of CROPS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fh-seed-btn${state.selectedSeed === c.id ? ' active' : ''}`;
      const costText = c.seedCost === 0 ? 'Ücretsiz' : `${c.seedCost}🪙`;
      btn.textContent = `${c.emoji} ${c.name} (${costText} · ${Math.round(c.growMs / 1000)}sn)`;
      btn.addEventListener('click', () => {
        state.selectedSeed = c.id;
        saveState(state);
        renderSeeds();
      });
      seedRow.appendChild(btn);
    }
  };

  const renderAnimals = () => {
    animalsList.innerHTML = '';
    animalTimerRefs.clear();
    for (const def of ANIMALS) {
      const card = document.createElement('div');
      card.className = 'fh-animal-card';

      const info = document.createElement('div');
      info.className = 'fh-animal-info';
      const title = document.createElement('div');
      title.className = 'fh-animal-title';
      title.textContent = `${def.emoji} ${def.title}`;

      const statusEl = document.createElement('div');
      statusEl.className = 'fh-animal-sub';

      const bar = document.createElement('div');
      bar.className = 'fh-bar';
      const fillEl = document.createElement('div');
      fillEl.className = 'fh-bar-fill';
      bar.appendChild(fillEl);

      info.append(title, statusEl, bar);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-btn fh-action-btn';

      btn.addEventListener('click', () => {
        const now = Date.now();
        const cur = state.animals[def.id];
        if (!cur.unlocked) {
          if (state.coins < def.unlockCost) {
            showToast(`🪙 ${def.title} için ${def.unlockCost} Altın biriktir!`);
            return;
          }
          state.coins -= def.unlockCost;
          cur.unlocked = true;
          playNote(523.25, 0.25);
          showToast(`🎉 ${def.title} açıldı!`);
          saveState(state);
          renderAll();
          return;
        }
        if (cur.readyAt === 0) {
          const feedMeta = GOODS[def.feedGood];
          if (state.barn[def.feedGood] < def.feedCount) {
            showToast(`${feedMeta.emoji} Beslemek için ${def.feedCount} ${feedMeta.name} yetiştir!`);
            return;
          }
          state.barn[def.feedGood] -= def.feedCount;
          cur.startedAt = now;
          cur.readyAt = now + def.durationMs;
          playNote(440.0, 0.16);
          showToast(`${def.emoji} Beslendi! ${Math.round(def.durationMs / 1000)} sn sonra hazır!`);
          saveState(state);
          renderAll();
          return;
        }
        if (now >= cur.readyAt) {
          const prod = GOODS[def.productGood];
          state.barn[def.productGood] += def.yieldCount;
          addXp(def.xp);
          cur.startedAt = 0;
          cur.readyAt = 0;
          playNote(659.25, 0.22);
          showToast(`${prod.emoji} +${def.yieldCount} ${prod.name} toplandı!`);
          saveState(state);
          renderAll();
        }
      });

      card.append(info, btn);
      animalsList.appendChild(card);
      animalTimerRefs.set(def.id, { btn, statusEl, fillEl, lastStage: '' });
    }
  };

  const renderBakery = () => {
    bakeryRow.innerHTML = '';
    bakeryTimerRefs.clear();
    for (const def of BAKERY_ITEMS) {
      const slot = state.bakery[def.id];
      const card = document.createElement('div');
      card.className = 'fh-bakery-card';

      const title = document.createElement('div');
      title.className = 'fh-animal-title';
      title.textContent = `${def.emoji} ${def.title}`;

      const statusEl = document.createElement('div');
      statusEl.className = 'fh-animal-sub';

      const bar = document.createElement('div');
      bar.className = 'fh-bar';
      const fillEl = document.createElement('div');
      fillEl.className = 'fh-bar-fill';
      bar.appendChild(fillEl);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-btn fh-action-btn';

      btn.addEventListener('click', () => {
        const now = Date.now();
        if (slot.readyAt === 0) {
          for (const [gId, req] of Object.entries(def.ingredients) as Array<[GoodId, number]>) {
            if (state.barn[gId] < req) {
              const gm = GOODS[gId];
              showToast(`${gm.emoji} Eksik malzeme: ${req} ${gm.name} gerekiyor!`);
              return;
            }
          }
          for (const [gId, req] of Object.entries(def.ingredients) as Array<[GoodId, number]>) {
            state.barn[gId] -= req;
          }
          slot.startedAt = now;
          slot.readyAt = now + def.durationMs;
          playNote(349.23, 0.16);
          showToast(`${def.emoji} Fırında pişiyor!`);
          saveState(state);
          renderAll();
          return;
        }
        if (now >= slot.readyAt) {
          const prod = GOODS[def.productGood];
          state.barn[def.productGood] += def.yieldCount;
          addXp(def.xp);
          slot.startedAt = 0;
          slot.readyAt = 0;
          playNote(587.33, 0.22);
          showToast(`${prod.emoji} Taze ${prod.name} fırından çıktı!`);
          saveState(state);
          renderAll();
        }
      });

      card.append(title, statusEl, bar, btn);
      bakeryRow.appendChild(card);
      bakeryTimerRefs.set(def.id, { btn, statusEl, fillEl, lastStage: '' });
    }
  };

  const renderOrders = () => {
    ordersList.innerHTML = '';
    state.orders.forEach((order, idx) => {
      const gm = GOODS[order.item];
      const have = state.barn[order.item];
      const canSend = have >= order.qty;

      const card = document.createElement('div');
      card.className = `fh-order-card${canSend ? ' ready' : ''}`;

      const info = document.createElement('div');
      info.className = 'fh-order-info';
      const who = document.createElement('div');
      who.className = 'fh-order-who';
      who.textContent = order.customer;
      const req = document.createElement('div');
      req.className = 'fh-order-req';
      req.textContent = `İstiyor: ${order.qty}× ${gm.emoji} ${gm.name} (Sende: ${have})`;
      const reward = document.createElement('div');
      reward.className = 'fh-order-reward';
      reward.textContent = `Ödül: +${order.rewardCoins} 🪙 · +${order.rewardXp} XP`;
      info.append(who, req, reward);

      const actions = document.createElement('div');
      actions.className = 'fh-order-actions';

      const sendBtn = document.createElement('button');
      sendBtn.type = 'button';
      sendBtn.className = `mini-btn${canSend ? ' primary' : ''}`;
      sendBtn.disabled = !canSend;
      sendBtn.textContent = '🚚 Gönder';
      sendBtn.addEventListener('click', () => {
        if (state.barn[order.item] < order.qty) return;
        state.barn[order.item] -= order.qty;
        state.coins += order.rewardCoins;
        addXp(order.rewardXp);
        state.orders[idx] = createOrder(state, idx + 1);
        playNote(659.25, 0.25);
        showToast(`🚚 Sipariş teslim edildi! +${order.rewardCoins} 🪙 kazandın!`);
        saveState(state);
        renderAll();
      });

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'mini-btn';
      skipBtn.textContent = '🔄';
      skipBtn.title = 'Yeni Sipariş Getir';
      skipBtn.addEventListener('click', () => {
        state.orders[idx] = createOrder(state, idx + 1);
        saveState(state);
        renderOrders();
      });

      actions.append(sendBtn, skipBtn);
      card.append(info, actions);
      ordersList.appendChild(card);
    });
  };

  const renderBarn = () => {
    barnGrid.innerHTML = '';
    for (const id of ALL_GOOD_IDS) {
      const gm = GOODS[id];
      const count = state.barn[id];

      const item = document.createElement('div');
      item.className = 'fh-barn-item';

      const label = document.createElement('div');
      label.className = 'fh-barn-name';
      label.textContent = `${gm.emoji} ${gm.name}: ${count}`;

      const sellBtn = document.createElement('button');
      sellBtn.type = 'button';
      sellBtn.className = `mini-btn${count > 0 ? ' fh-gold-btn' : ''}`;
      sellBtn.disabled = count <= 0;
      sellBtn.textContent = `Sat +${gm.sellPrice}🪙`;
      sellBtn.addEventListener('click', () => {
        if (state.barn[id] <= 0) return;
        state.barn[id] -= 1;
        state.coins += gm.sellPrice;
        playNote(587.33, 0.14);
        showToast(`🏪 1 ${gm.name} satıldı! +${gm.sellPrice} 🪙`);
        saveState(state);
        renderAll();
      });

      item.append(label, sellBtn);
      barnGrid.appendChild(item);
    }
  };

  const updateTimersUI = () => {
    const now = Date.now();

    // Update plots in place
    for (let i = 0; i < state.plots.length; i++) {
      const p = state.plots[i];
      const node = plotNodes[i];
      if (!p.crop) {
        if (node.lastStage !== 'empty') {
          node.lastStage = 'empty';
          node.btn.className = 'fh-plot empty';
          node.iconEl.textContent = '🟫';
          node.labelEl.textContent = 'Boş Tarla';
          node.fillEl.style.width = '0%';
        }
        continue;
      }

      const def = getCropDef(p.crop);
      if (now >= p.readyAt) {
        const key = `ready:${p.crop}`;
        if (node.lastStage !== key) {
          node.lastStage = key;
          node.btn.className = 'fh-plot ready';
          node.iconEl.textContent = def.emoji;
          node.labelEl.textContent = '✨ Hazır!';
          node.fillEl.style.width = '100%';
        }
      } else {
        const rem = Math.max(1, Math.ceil((p.readyAt - now) / 1000));
        const pct = Math.max(5, Math.min(98, ((now - p.plantedAt) / Math.max(1, p.readyAt - p.plantedAt)) * 100));
        node.lastStage = `grow:${p.crop}:${rem}`;
        node.btn.className = 'fh-plot growing';
        node.iconEl.textContent = '🌱';
        node.labelEl.textContent = `${def.emoji} ${rem}sn`;
        node.fillEl.style.width = `${pct.toFixed(0)}%`;
      }
    }

    // Update animals in place
    for (const def of ANIMALS) {
      const ref = animalTimerRefs.get(def.id);
      if (!ref) continue;
      const slot = state.animals[def.id];
      const feedMeta = GOODS[def.feedGood];
      const prodMeta = GOODS[def.productGood];
      if (!slot.unlocked) {
        if (ref.lastStage !== 'locked') {
          ref.lastStage = 'locked';
          ref.statusEl.textContent = `🔒 Kilidi aç: ${def.unlockCost} 🪙`;
          ref.fillEl.style.width = '0%';
          ref.btn.className = 'mini-btn fh-gold-btn fh-action-btn';
          ref.btn.textContent = `🔓 Aç (${def.unlockCost}🪙)`;
        }
      } else if (slot.readyAt === 0) {
        const key = `idle:${state.barn[def.feedGood]}`;
        if (ref.lastStage !== key) {
          ref.lastStage = key;
          ref.statusEl.textContent = `Besle: ${def.feedCount} ${feedMeta.emoji} → ${def.yieldCount} ${prodMeta.emoji}`;
          ref.fillEl.style.width = '0%';
          ref.btn.className = 'mini-btn primary fh-action-btn';
          ref.btn.textContent = `${feedMeta.emoji} Besle`;
        }
      } else if (now >= slot.readyAt) {
        if (ref.lastStage !== 'ready') {
          ref.lastStage = 'ready';
          ref.statusEl.textContent = `✨ ${def.yieldCount} ${prodMeta.emoji} ${prodMeta.name} hazır!`;
          ref.fillEl.style.width = '100%';
          ref.btn.className = 'mini-btn fh-gold-btn fh-action-btn';
          ref.btn.textContent = `${prodMeta.emoji} Topla`;
        }
      } else {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        const pct = Math.max(5, Math.min(98, ((now - slot.startedAt) / Math.max(1, slot.readyAt - slot.startedAt)) * 100));
        ref.lastStage = `prod:${rem}`;
        ref.statusEl.textContent = `Üretiliyor... ${rem} sn`;
        ref.fillEl.style.width = `${pct.toFixed(0)}%`;
        ref.btn.className = 'mini-btn fh-action-btn';
        ref.btn.textContent = `⏳ ${rem}sn`;
      }
    }

    // Update bakery in place
    for (const def of BAKERY_ITEMS) {
      const ref = bakeryTimerRefs.get(def.id);
      if (!ref) continue;
      const slot = state.bakery[def.id];
      const ingText = (Object.entries(def.ingredients) as Array<[GoodId, number]>)
        .map(([gId, req]) => `${req}${GOODS[gId].emoji}`)
        .join(' + ');

      if (slot.readyAt === 0) {
        if (ref.lastStage !== 'idle') {
          ref.lastStage = 'idle';
          ref.statusEl.textContent = `Malzeme: ${ingText} (${Math.round(def.durationMs / 1000)}sn)`;
          ref.fillEl.style.width = '0%';
          ref.btn.className = 'mini-btn primary fh-action-btn';
          ref.btn.textContent = `🔥 Pişir`;
        }
      } else if (now >= slot.readyAt) {
        if (ref.lastStage !== 'ready') {
          ref.lastStage = 'ready';
          ref.statusEl.textContent = `✨ Sıcak ${def.emoji} hazır!`;
          ref.fillEl.style.width = '100%';
          ref.btn.className = 'mini-btn fh-gold-btn fh-action-btn';
          ref.btn.textContent = `${def.emoji} Al`;
        }
      } else {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        const pct = Math.max(5, Math.min(98, ((now - slot.startedAt) / Math.max(1, slot.readyAt - slot.startedAt)) * 100));
        ref.lastStage = `bake:${rem}`;
        ref.statusEl.textContent = `Pişiyor... ${rem} sn`;
        ref.fillEl.style.width = `${pct.toFixed(0)}%`;
        ref.btn.className = 'mini-btn fh-action-btn';
        ref.btn.textContent = `⏳ ${rem}sn`;
      }
    }
  };

  const renderAll = () => {
    coinPill.textContent = `🪙 Altın: ${state.coins}`;
    levelPill.textContent = `⭐ Seviye ${state.level} (${state.xp}/${xpNeedForLevel(state.level)} XP)`;
    renderSeeds();
    renderAnimals();
    renderBakery();
    renderOrders();
    renderBarn();
    updateTimersUI();
  };

  renderAll();
  const timer = window.setInterval(updateTimersUI, 250);

  return () => {
    window.clearInterval(timer);
    saveState(state);
  };
}
