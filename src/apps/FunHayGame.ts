import { farmTextures } from './FunHayTextures';
import {
  addFarmAnimalAgent,
  createFarmAnimalAgents,
  createPetAgent,
  drawCustomChicken,
  drawCustomCow,
  drawCustomGoat,
  drawCustomLamb,
  drawCustomPet,
  drawCustomPig,
  drawCustomPondDuck,
  drawCustomPondFish,
  drawCustomSheep,
  drawPenReadyProp,
  updateFarmAnimalAgents,
  updatePetAgents,
  type PetAgent,
  type PetKind,
} from './FunHayAnimals';
import { createItemPreview } from './FunHayPreviews';

export type CropId =
  | 'wheat'
  | 'corn'
  | 'carrot'
  | 'tomato'
  | 'potato'
  | 'pumpkin'
  | 'pepper'
  | 'strawberry'
  | 'kiwi'
  | 'watermelon'
  | 'papaya'
  | 'pineapple'
  | 'nettle'
  | 'melon'
  | 'mushroom'
  | 'hazelnut'
  | 'peanut'
  | 'walnut'
  | 'passionFruit'
  | 'starFruit'
  | 'snakeArum'
  | 'dragonArum'
  | 'apple'
  | 'cucumber'
  | 'zucchini'
  | 'cabbage'
  | 'redCabbage'
  | 'quince'
  | 'dragonFruit'
  | 'peach'
  | 'cherry'
  | 'tangerine'
  | 'pomegranate'
  | 'pistachio'
  | 'grassHerb'
  | 'mint'
  | 'fig'
  | 'olive'
  | 'lemon'
  | 'banana'
  | 'durian'
  | 'greenOlive'
  | 'fruit67';
export type GoodId =
  | CropId
  | 'egg'
  | 'milk'
  | 'wool'
  | 'lambMeat'
  | 'bacon'
  | 'goatMilk'
  | 'fish'
  | 'water'
  | 'bread'
  | 'cornbread'
  | 'cake'
  | 'catTongue'
  | 'bananaCake'
  | 'chocoCake'
  | 'grilledLamb'
  | 'crispyBacon'
  | 'grilledFish'
  | 'butter'
  | 'cheese'
  | 'iceCream'
  | 'candy'
  | 'pumpkinPie'
  | 'creamCake'
  | 'silverOre'
  | 'goldOre'
  | 'sushiRoll'
  | 'salmonSushi'
  | 'plainYogurt'
  | 'fruitYogurt'
  | 'tropicalYogurt'
  | 'friedFish'
  | 'bakedFish'
  | 'fishStew'
  | 'adanaKebab'
  | 'shishKebab'
  | 'carrotJuice'
  | 'watermelonJuice'
  | 'tropicalJuice'
  | 'vanillaIceCream'
  | 'kiwiSorbet'
  | 'melonIceCream'
  | 'turkishCoffee'
  | 'milkLatte'
  | 'hazelnutCoffee'
  | 'vitaminSyrup'
  | 'herbalTea'
  | 'healingBalm'
  | 'chocoCookie'
  | 'appleCookie'
  | 'hazelnutCookie'
  | 'tomatoPasta'
  | 'cheesePasta'
  | 'mushroomPasta'
  | 'fruitBasket'
  | 'freshSalad'
  | 'veggieCrate'
  | 'toast'
  | 'pogaca'
  | 'jamBread'
  | 'chocoBread';
export type StationId =
  | 'bbq'
  | 'dairy'
  | 'sweetShop'
  | 'pastryShop'
  | 'mine'
  | 'sushiBar'
  | 'yogurtShop'
  | 'fishery'
  | 'kebabShop'
  | 'juiceBar'
  | 'iceCreamParlor'
  | 'coffeeShop'
  | 'pharmacy'
  | 'cookieShop'
  | 'pastaShop'
  | 'greengrocer'
  | 'flourMarket';
export type DecoId = 'flowerArch' | 'scarecrow' | 'fountain' | 'picnicTable' | 'windmillMini' | 'goldenStatue';
export type AnimalId = 'chicken' | 'cow' | 'pig' | 'lamb' | 'sheep' | 'goat';
export type BakeryId = 'bread' | 'cornbread' | 'cake' | 'catTongue' | 'bananaCake' | 'chocoCake';
export type FarmTool = 'sickle' | CropId;
export type ModalKind =
  | 'barn'
  | 'bakery'
  | 'orders'
  | 'shop'
  | 'tom'
  | 'market'
  | 'farmName'
  | 'settings'
  | 'cropPicker'
  | 'tractorHelp'
  | 'ship'
  | 'station'
  | 'resetConfirm'
  | null;
export type FarmLang = 'tr' | 'en' | 'au';
export type FarmSeason = 'spring' | 'summer' | 'autumn' | 'winter';
export type FarmGraphicsMode = 'cartoon' | 'real' | 'charcoal';
export type FarmDimension = '1d' | '2d' | '3d' | '4d';

interface GoodMeta {
  id: GoodId;
  nameTr: string;
  nameEn: string;
  nameAu: string;
  sellPrice: number;
}

interface CropDef extends GoodMeta {
  id: CropId;
  unlockLevel: number;
  seedCost: number;
  growMs: number;
  yieldCount: number;
  xp: number;
  seasonOnly?: 'summer' | 'winter';
}

interface DecoDef {
  id: DecoId;
  titleTr: string;
  titleEn: string;
  titleAu: string;
  descTr: string;
  descEn: string;
  cost: number;
  xp: number;
  x: number;
  y: number;
}

interface PetDef {
  id: PetKind;
  titleTr: string;
  titleEn: string;
  titleAu: string;
  descTr: string;
  descEn: string;
  cost: number;
  xp: number;
  bounds: { x: number; y: number; w: number; h: number };
}

interface AnimalDef {
  id: AnimalId;
  titleTr: string;
  titleEn: string;
  titleAu: string;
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
  titleTr: string;
  titleEn: string;
  titleAu: string;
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

interface StationRecipe {
  productGood: GoodId;
  ingredients: Partial<Record<GoodId, number>>;
  yieldCount: number;
  durationMs: number;
  xp: number;
}

interface StationDef {
  id: StationId;
  titleTr: string;
  titleEn: string;
  titleAu: string;
  descTr: string;
  descEn: string;
  unlockCost: number;
  unlockXp: number;
  rect: HitRect;
  recipes: StationRecipe[];
}

interface StationSlotState {
  unlocked: boolean;
  activeGood: GoodId | null;
  startedAt: number;
  readyAt: number;
}

interface FunHaySaveState {
  farmName: string;
  lang: FarmLang;
  coins: number;
  diamonds: number;
  xp: number;
  level: number;
  activeTool: FarmTool;
  barn: Record<GoodId, number>;
  plots: PlotState[];
  animals: Record<AnimalId, TimedSlotState>;
  animalExtras: Record<AnimalId, number>;
  pets: Record<PetKind, number>;
  pond: { startedAt: number; readyAt: number };
  well: TimedSlotState;
  stations: Record<StationId, StationSlotState>;
  tractorUsedAtLevel: number;
  decorations: DecoId[];
  decoPositions?: Partial<Record<DecoId, { x: number; y: number }>>;
  restoredNormalV2?: boolean;
  bakery: Record<BakeryId, { startedAt: number; readyAt: number }>;
  orders: FarmOrder[];
  shipOrders: FarmOrder[];
  customPrices: Partial<Record<GoodId, number>>;
  soundEnabled?: boolean;
  effectsEnabled?: boolean;
  season?: FarmSeason;
  graphicsMode?: FarmGraphicsMode;
  dimension?: FarmDimension;
  tomCooldownUntil?: number;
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
const WORLD_MIN_X = -650;
const WORLD_MAX_X = 2850;
const WORLD_W = WORLD_MAX_X - WORLD_MIN_X;
const WORLD_CENTER_X = (WORLD_MIN_X + WORLD_MAX_X) / 2;
const VH = 1560;
const PLOT_COUNT = 24;
const MAX_EXTRA_PLOTS = 10;
const EXTRA_PLOT_COST = 50;

const CROPS: CropDef[] = [
  { id: 'wheat', nameTr: 'Buğday', nameEn: 'Wheat', nameAu: 'Aussie Wheat', unlockLevel: 1, seedCost: 0, growMs: 4000, yieldCount: 2, sellPrice: 6, xp: 4 },
  { id: 'corn', nameTr: 'Mısır', nameEn: 'Corn', nameAu: 'Sweet Corn', unlockLevel: 1, seedCost: 0, growMs: 6500, yieldCount: 2, sellPrice: 12, xp: 7 },
  { id: 'carrot', nameTr: 'Havuç', nameEn: 'Carrot', nameAu: 'Outback Carrot', unlockLevel: 2, seedCost: 0, growMs: 9000, yieldCount: 2, sellPrice: 20, xp: 11 },
  { id: 'apple', nameTr: 'Elma', nameEn: 'Apple', nameAu: 'Crisp Apple', unlockLevel: 2, seedCost: 0, growMs: 8500, yieldCount: 2, sellPrice: 22, xp: 12 },
  { id: 'tomato', nameTr: 'Domates', nameEn: 'Tomato', nameAu: 'Vine Tomato', unlockLevel: 3, seedCost: 0, growMs: 11000, yieldCount: 2, sellPrice: 28, xp: 14 },
  { id: 'cucumber', nameTr: 'Salatalık', nameEn: 'Cucumber', nameAu: 'Green Cucumber', unlockLevel: 3, seedCost: 0, growMs: 10000, yieldCount: 2, sellPrice: 26, xp: 13 },
  { id: 'potato', nameTr: 'Patates', nameEn: 'Potato', nameAu: 'Bush Spud', unlockLevel: 4, seedCost: 0, growMs: 13000, yieldCount: 2, sellPrice: 36, xp: 17 },
  { id: 'zucchini', nameTr: 'Kabak', nameEn: 'Zucchini', nameAu: 'Courgette', unlockLevel: 4, seedCost: 0, growMs: 12000, yieldCount: 2, sellPrice: 34, xp: 16 },
  { id: 'pumpkin', nameTr: 'Balkabağı', nameEn: 'Pumpkin', nameAu: 'Outback Pumpkin', unlockLevel: 5, seedCost: 0, growMs: 15000, yieldCount: 2, sellPrice: 46, xp: 21 },
  { id: 'cabbage', nameTr: 'Lahana', nameEn: 'Cabbage', nameAu: 'Farm Cabbage', unlockLevel: 5, seedCost: 0, growMs: 14000, yieldCount: 2, sellPrice: 44, xp: 20 },
  { id: 'pepper', nameTr: 'Biber', nameEn: 'Bell Pepper', nameAu: 'Capsicum', unlockLevel: 6, seedCost: 0, growMs: 16500, yieldCount: 2, sellPrice: 54, xp: 24 },
  { id: 'redCabbage', nameTr: 'Mor Lahana', nameEn: 'Purple Cabbage', nameAu: 'Red Cabbage', unlockLevel: 6, seedCost: 0, growMs: 15500, yieldCount: 2, sellPrice: 52, xp: 23 },
  { id: 'strawberry', nameTr: 'Çilek', nameEn: 'Strawberry', nameAu: 'Bush Berry', unlockLevel: 7, seedCost: 0, growMs: 18000, yieldCount: 2, sellPrice: 66, xp: 28 },
  { id: 'quince', nameTr: 'Ayva', nameEn: 'Quince', nameAu: 'Golden Quince', unlockLevel: 7, seedCost: 0, growMs: 17000, yieldCount: 2, sellPrice: 64, xp: 27 },
  { id: 'kiwi', nameTr: 'Kivi', nameEn: 'Kiwi', nameAu: 'Aussie Kiwi', unlockLevel: 8, seedCost: 0, growMs: 18000, yieldCount: 2, sellPrice: 72, xp: 30 },
  { id: 'dragonFruit', nameTr: 'Ejder Meyvesi', nameEn: 'Dragon Fruit', nameAu: 'Pitaya', unlockLevel: 8, seedCost: 0, growMs: 18500, yieldCount: 2, sellPrice: 78, xp: 31 },
  { id: 'peach', nameTr: 'Şeftali', nameEn: 'Peach', nameAu: 'Summer Peach', unlockLevel: 1, seedCost: 0, growMs: 9000, yieldCount: 2, sellPrice: 36, xp: 16, seasonOnly: 'summer' },
  { id: 'cherry', nameTr: 'Kiraz', nameEn: 'Cherry', nameAu: 'Sweet Cherry', unlockLevel: 1, seedCost: 0, growMs: 7500, yieldCount: 3, sellPrice: 28, xp: 14, seasonOnly: 'summer' },
  { id: 'tangerine', nameTr: 'Mandalina', nameEn: 'Tangerine', nameAu: 'Winter Mandarin', unlockLevel: 1, seedCost: 0, growMs: 8500, yieldCount: 2, sellPrice: 38, xp: 17, seasonOnly: 'winter' },
  { id: 'pomegranate', nameTr: 'Nar', nameEn: 'Pomegranate', nameAu: 'Ruby Pomegranate', unlockLevel: 1, seedCost: 0, growMs: 10000, yieldCount: 2, sellPrice: 44, xp: 19, seasonOnly: 'winter' },
  { id: 'pistachio', nameTr: 'Antep Fıstığı', nameEn: 'Pistachio', nameAu: 'Pistachio', unlockLevel: 1, seedCost: 0, growMs: 9000, yieldCount: 2, sellPrice: 42, xp: 18 },
  { id: 'grassHerb', nameTr: 'Ot', nameEn: 'Grass', nameAu: 'Grass Herb', unlockLevel: 1, seedCost: 0, growMs: 5000, yieldCount: 3, sellPrice: 12, xp: 7 },
  { id: 'mint', nameTr: 'Nane', nameEn: 'Mint', nameAu: 'Fresh Mint', unlockLevel: 1, seedCost: 0, growMs: 6500, yieldCount: 2, sellPrice: 20, xp: 10 },
  { id: 'fig', nameTr: 'İncir', nameEn: 'Fig', nameAu: 'Purple Fig', unlockLevel: 1, seedCost: 0, growMs: 9500, yieldCount: 2, sellPrice: 38, xp: 17 },
  { id: 'olive', nameTr: 'Zeytin', nameEn: 'Olive', nameAu: 'Black Olive', unlockLevel: 1, seedCost: 0, growMs: 8500, yieldCount: 3, sellPrice: 30, xp: 14 },
  { id: 'lemon', nameTr: 'Limon', nameEn: 'Lemon', nameAu: 'Sunny Lemon', unlockLevel: 1, seedCost: 0, growMs: 8000, yieldCount: 2, sellPrice: 26, xp: 13 },
  { id: 'banana', nameTr: 'Muz', nameEn: 'Banana', nameAu: 'Yellow Banana', unlockLevel: 1, seedCost: 0, growMs: 9000, yieldCount: 2, sellPrice: 34, xp: 15 },
  { id: 'durian', nameTr: 'Durian', nameEn: 'Durian', nameAu: 'Spiky Durian', unlockLevel: 1, seedCost: 0, growMs: 12000, yieldCount: 2, sellPrice: 68, xp: 26 },
  { id: 'greenOlive', nameTr: 'Yeşil Zeytin', nameEn: 'Green Olive', nameAu: 'Green Olive', unlockLevel: 1, seedCost: 0, growMs: 8500, yieldCount: 3, sellPrice: 32, xp: 15 },
  { id: 'fruit67', nameTr: '67 Meyvesi', nameEn: '67 Fruit', nameAu: '67 Fruit', unlockLevel: 1, seedCost: 0, growMs: 6700, yieldCount: 2, sellPrice: 67, xp: 27 },
  { id: 'watermelon', nameTr: 'Karpuz', nameEn: 'Watermelon', nameAu: 'Juicy Melon', unlockLevel: 9, seedCost: 0, growMs: 19000, yieldCount: 2, sellPrice: 80, xp: 32 },
  { id: 'papaya', nameTr: 'Papaya', nameEn: 'Papaya', nameAu: 'Bush Pawpaw', unlockLevel: 10, seedCost: 0, growMs: 20000, yieldCount: 2, sellPrice: 88, xp: 34 },
  { id: 'pineapple', nameTr: 'Ananas', nameEn: 'Pineapple', nameAu: 'Qld Pine', unlockLevel: 11, seedCost: 0, growMs: 21000, yieldCount: 2, sellPrice: 96, xp: 36 },
  { id: 'nettle', nameTr: 'Isırgan Otu', nameEn: 'Nettle', nameAu: 'Bush Nettle', unlockLevel: 12, seedCost: 0, growMs: 16000, yieldCount: 2, sellPrice: 84, xp: 32 },
  { id: 'melon', nameTr: 'Kavun', nameEn: 'Melon', nameAu: 'Rockmelon', unlockLevel: 13, seedCost: 0, growMs: 20000, yieldCount: 2, sellPrice: 102, xp: 38 },
  { id: 'mushroom', nameTr: 'Mantar', nameEn: 'Mushroom', nameAu: 'Bush Shroom', unlockLevel: 14, seedCost: 0, growMs: 17000, yieldCount: 2, sellPrice: 94, xp: 36 },
  { id: 'hazelnut', nameTr: 'Fındık', nameEn: 'Hazelnut', nameAu: 'Bush Nut', unlockLevel: 15, seedCost: 0, growMs: 22000, yieldCount: 2, sellPrice: 112, xp: 40 },
  { id: 'peanut', nameTr: 'Fıstık', nameEn: 'Peanut', nameAu: 'Aussie Peanut', unlockLevel: 16, seedCost: 0, growMs: 22000, yieldCount: 2, sellPrice: 118, xp: 42 },
  { id: 'walnut', nameTr: 'Ceviz', nameEn: 'Walnut', nameAu: 'Farm Walnut', unlockLevel: 17, seedCost: 0, growMs: 24000, yieldCount: 2, sellPrice: 128, xp: 46 },
  { id: 'passionFruit', nameTr: 'Çarkıfelek Meyvesi', nameEn: 'Passion Fruit', nameAu: 'Aussie Passionfruit', unlockLevel: 18, seedCost: 0, growMs: 24000, yieldCount: 2, sellPrice: 140, xp: 50 },
  { id: 'starFruit', nameTr: 'Yıldız Meyvesi', nameEn: 'Star Fruit', nameAu: 'Carambola', unlockLevel: 19, seedCost: 0, growMs: 25000, yieldCount: 2, sellPrice: 154, xp: 54 },
  { id: 'snakeArum', nameTr: 'Yılan Yastığı', nameEn: 'Cuckoo Pint', nameAu: 'Lords-and-Ladies', unlockLevel: 20, seedCost: 0, growMs: 26000, yieldCount: 2, sellPrice: 168, xp: 58 },
  { id: 'dragonArum', nameTr: 'Yılan Bıçağı', nameEn: 'Dragon Arum', nameAu: 'Snake Lily', unlockLevel: 21, seedCost: 0, growMs: 28000, yieldCount: 2, sellPrice: 184, xp: 64 },
];

const GOODS: Record<GoodId, GoodMeta> = {
  wheat: { id: 'wheat', nameTr: 'Buğday', nameEn: 'Wheat', nameAu: 'Aussie Wheat', sellPrice: 6 },
  corn: { id: 'corn', nameTr: 'Mısır', nameEn: 'Corn', nameAu: 'Sweet Corn', sellPrice: 12 },
  carrot: { id: 'carrot', nameTr: 'Havuç', nameEn: 'Carrot', nameAu: 'Outback Carrot', sellPrice: 20 },
  tomato: { id: 'tomato', nameTr: 'Domates', nameEn: 'Tomato', nameAu: 'Vine Tomato', sellPrice: 28 },
  potato: { id: 'potato', nameTr: 'Patates', nameEn: 'Potato', nameAu: 'Bush Spud', sellPrice: 36 },
  pumpkin: { id: 'pumpkin', nameTr: 'Balkabağı', nameEn: 'Pumpkin', nameAu: 'Outback Pumpkin', sellPrice: 46 },
  pepper: { id: 'pepper', nameTr: 'Biber', nameEn: 'Bell Pepper', nameAu: 'Capsicum', sellPrice: 54 },
  strawberry: { id: 'strawberry', nameTr: 'Çilek', nameEn: 'Strawberry', nameAu: 'Bush Berry', sellPrice: 66 },
  kiwi: { id: 'kiwi', nameTr: 'Kivi', nameEn: 'Kiwi', nameAu: 'Aussie Kiwi', sellPrice: 72 },
  watermelon: { id: 'watermelon', nameTr: 'Karpuz', nameEn: 'Watermelon', nameAu: 'Juicy Melon', sellPrice: 80 },
  papaya: { id: 'papaya', nameTr: 'Papaya', nameEn: 'Papaya', nameAu: 'Bush Pawpaw', sellPrice: 88 },
  pineapple: { id: 'pineapple', nameTr: 'Ananas', nameEn: 'Pineapple', nameAu: 'Qld Pine', sellPrice: 96 },
  nettle: { id: 'nettle', nameTr: 'Isırgan Otu', nameEn: 'Nettle', nameAu: 'Bush Nettle', sellPrice: 84 },
  melon: { id: 'melon', nameTr: 'Kavun', nameEn: 'Melon', nameAu: 'Rockmelon', sellPrice: 102 },
  mushroom: { id: 'mushroom', nameTr: 'Mantar', nameEn: 'Mushroom', nameAu: 'Bush Shroom', sellPrice: 94 },
  hazelnut: { id: 'hazelnut', nameTr: 'Fındık', nameEn: 'Hazelnut', nameAu: 'Bush Nut', sellPrice: 112 },
  peanut: { id: 'peanut', nameTr: 'Fıstık', nameEn: 'Peanut', nameAu: 'Aussie Peanut', sellPrice: 118 },
  walnut: { id: 'walnut', nameTr: 'Ceviz', nameEn: 'Walnut', nameAu: 'Farm Walnut', sellPrice: 128 },
  passionFruit: { id: 'passionFruit', nameTr: 'Çarkıfelek Meyvesi', nameEn: 'Passion Fruit', nameAu: 'Aussie Passionfruit', sellPrice: 140 },
  starFruit: { id: 'starFruit', nameTr: 'Yıldız Meyvesi', nameEn: 'Star Fruit', nameAu: 'Carambola', sellPrice: 154 },
  snakeArum: { id: 'snakeArum', nameTr: 'Yılan Yastığı', nameEn: 'Cuckoo Pint', nameAu: 'Lords-and-Ladies', sellPrice: 168 },
  dragonArum: { id: 'dragonArum', nameTr: 'Yılan Bıçağı', nameEn: 'Dragon Arum', nameAu: 'Snake Lily', sellPrice: 184 },
  apple: { id: 'apple', nameTr: 'Elma', nameEn: 'Apple', nameAu: 'Crisp Apple', sellPrice: 22 },
  cucumber: { id: 'cucumber', nameTr: 'Salatalık', nameEn: 'Cucumber', nameAu: 'Green Cucumber', sellPrice: 26 },
  zucchini: { id: 'zucchini', nameTr: 'Kabak', nameEn: 'Zucchini', nameAu: 'Courgette', sellPrice: 34 },
  cabbage: { id: 'cabbage', nameTr: 'Lahana', nameEn: 'Cabbage', nameAu: 'Farm Cabbage', sellPrice: 44 },
  redCabbage: { id: 'redCabbage', nameTr: 'Mor Lahana', nameEn: 'Purple Cabbage', nameAu: 'Red Cabbage', sellPrice: 52 },
  quince: { id: 'quince', nameTr: 'Ayva', nameEn: 'Quince', nameAu: 'Golden Quince', sellPrice: 64 },
  dragonFruit: { id: 'dragonFruit', nameTr: 'Ejder Meyvesi', nameEn: 'Dragon Fruit', nameAu: 'Pitaya', sellPrice: 78 },
  peach: { id: 'peach', nameTr: 'Şeftali', nameEn: 'Peach', nameAu: 'Summer Peach', sellPrice: 36 },
  cherry: { id: 'cherry', nameTr: 'Kiraz', nameEn: 'Cherry', nameAu: 'Sweet Cherry', sellPrice: 28 },
  tangerine: { id: 'tangerine', nameTr: 'Mandalina', nameEn: 'Tangerine', nameAu: 'Winter Mandarin', sellPrice: 38 },
  pomegranate: { id: 'pomegranate', nameTr: 'Nar', nameEn: 'Pomegranate', nameAu: 'Ruby Pomegranate', sellPrice: 44 },
  pistachio: { id: 'pistachio', nameTr: 'Antep Fıstığı', nameEn: 'Pistachio', nameAu: 'Pistachio', sellPrice: 42 },
  grassHerb: { id: 'grassHerb', nameTr: 'Ot', nameEn: 'Grass', nameAu: 'Grass Herb', sellPrice: 12 },
  mint: { id: 'mint', nameTr: 'Nane', nameEn: 'Mint', nameAu: 'Fresh Mint', sellPrice: 20 },
  fig: { id: 'fig', nameTr: 'İncir', nameEn: 'Fig', nameAu: 'Purple Fig', sellPrice: 38 },
  olive: { id: 'olive', nameTr: 'Zeytin', nameEn: 'Olive', nameAu: 'Black Olive', sellPrice: 30 },
  lemon: { id: 'lemon', nameTr: 'Limon', nameEn: 'Lemon', nameAu: 'Sunny Lemon', sellPrice: 26 },
  banana: { id: 'banana', nameTr: 'Muz', nameEn: 'Banana', nameAu: 'Yellow Banana', sellPrice: 34 },
  durian: { id: 'durian', nameTr: 'Durian', nameEn: 'Durian', nameAu: 'Spiky Durian', sellPrice: 68 },
  greenOlive: { id: 'greenOlive', nameTr: 'Yeşil Zeytin', nameEn: 'Green Olive', nameAu: 'Green Olive', sellPrice: 32 },
  fruit67: { id: 'fruit67', nameTr: '67 Meyvesi', nameEn: '67 Fruit', nameAu: '67 Fruit', sellPrice: 67 },
  egg: { id: 'egg', nameTr: 'Yumurta', nameEn: 'Egg', nameAu: 'Chook Egg', sellPrice: 18 },
  milk: { id: 'milk', nameTr: 'Süt', nameEn: 'Milk', nameAu: 'Dairy Milk', sellPrice: 32 },
  wool: { id: 'wool', nameTr: 'Yün', nameEn: 'Wool', nameAu: 'Merino Wool', sellPrice: 50 },
  lambMeat: { id: 'lambMeat', nameTr: 'Kuzu Eti', nameEn: 'Lamb Chop', nameAu: 'Aussie Lamb Chop', sellPrice: 54 },
  bacon: { id: 'bacon', nameTr: 'Pastırma', nameEn: 'Bacon', nameAu: 'Aussie Bacon', sellPrice: 42 },
  goatMilk: { id: 'goatMilk', nameTr: 'Keçi Sütü', nameEn: 'Goat Milk', nameAu: 'Bush Goat Milk', sellPrice: 56 },
  fish: { id: 'fish', nameTr: 'Balık', nameEn: 'Fish', nameAu: 'Barramundi', sellPrice: 30 },
  water: { id: 'water', nameTr: 'Su', nameEn: 'Water', nameAu: 'Spring Water', sellPrice: 16 },
  bread: { id: 'bread', nameTr: 'Ekmek', nameEn: 'Bread', nameAu: 'Damper Bread', sellPrice: 24 },
  cornbread: { id: 'cornbread', nameTr: 'Mısır Ekmeği', nameEn: 'Cornbread', nameAu: 'Bush Cornbread', sellPrice: 36 },
  cake: { id: 'cake', nameTr: 'Çilekli Pasta', nameEn: 'Strawberry Cake', nameAu: 'Aussie Pavlova', sellPrice: 110 },
  catTongue: { id: 'catTongue', nameTr: 'Kedi Dili Tatlısı', nameEn: 'Ladyfinger Dessert', nameAu: 'Ladyfinger Dessert', sellPrice: 68 },
  bananaCake: { id: 'bananaCake', nameTr: 'Muzlu Pasta', nameEn: 'Banana Cake', nameAu: 'Banana Cake', sellPrice: 88 },
  chocoCake: { id: 'chocoCake', nameTr: 'Çikolatalı Pasta', nameEn: 'Chocolate Cake', nameAu: 'Chocolate Cake', sellPrice: 96 },
  grilledLamb: { id: 'grilledLamb', nameTr: 'Izgara Kuzu', nameEn: 'Grilled Lamb', nameAu: 'Barbie Lamb', sellPrice: 96 },
  crispyBacon: { id: 'crispyBacon', nameTr: 'Barbekü Pastırma', nameEn: 'BBQ Bacon', nameAu: 'Barbie Bacon', sellPrice: 78 },
  grilledFish: { id: 'grilledFish', nameTr: 'Izgara Balık', nameEn: 'Grilled Fish', nameAu: 'Grilled Barra', sellPrice: 66 },
  butter: { id: 'butter', nameTr: 'Tereyağı', nameEn: 'Butter', nameAu: 'Farm Butter', sellPrice: 72 },
  cheese: { id: 'cheese', nameTr: 'Keçi Peyniri', nameEn: 'Cheese', nameAu: 'Bush Cheese', sellPrice: 118 },
  iceCream: { id: 'iceCream', nameTr: 'Çilekli Dondurma', nameEn: 'Strawberry Ice Cream', nameAu: 'Gelato', sellPrice: 110 },
  candy: { id: 'candy', nameTr: 'Meyveli Şeker', nameEn: 'Sweet Candy', nameAu: 'Lolly Pop', sellPrice: 54 },
  pumpkinPie: { id: 'pumpkinPie', nameTr: 'Balkabağı Turtası', nameEn: 'Pumpkin Pie', nameAu: 'Pumpkin Tart', sellPrice: 92 },
  creamCake: { id: 'creamCake', nameTr: 'Kremalı Pasta', nameEn: 'Cream Cake', nameAu: 'Lamington Cake', sellPrice: 105 },
  silverOre: { id: 'silverOre', nameTr: 'Gümüş Madeni', nameEn: 'Silver Ore', nameAu: 'Silver Nugget', sellPrice: 75 },
  goldOre: { id: 'goldOre', nameTr: 'Altın Madeni', nameEn: 'Gold Ore', nameAu: 'Gold Nugget', sellPrice: 140 },
  sushiRoll: { id: 'sushiRoll', nameTr: 'Suşi Rulo', nameEn: 'Sushi Roll', nameAu: 'Aussie Sushi Roll', sellPrice: 88 },
  salmonSushi: { id: 'salmonSushi', nameTr: 'Özel Balıklı Suşi', nameEn: 'Deluxe Fish Sushi', nameAu: 'Kingfish Sushi', sellPrice: 135 },
  plainYogurt: { id: 'plainYogurt', nameTr: 'Köy Yoğurdu', nameEn: 'Farm Yogurt', nameAu: 'Creamy Yoghurt', sellPrice: 76 },
  fruitYogurt: { id: 'fruitYogurt', nameTr: 'Meyveli Yoğurt', nameEn: 'Fruit Yogurt', nameAu: 'Berry Yoghurt', sellPrice: 142 },
  tropicalYogurt: { id: 'tropicalYogurt', nameTr: 'Tropikal Yoğurt', nameEn: 'Tropical Yogurt', nameAu: 'Passionfruit Yoghurt', sellPrice: 210 },
  friedFish: { id: 'friedFish', nameTr: 'Balık Tava', nameEn: 'Pan-Fried Fish', nameAu: 'Crispy Barra', sellPrice: 74 },
  bakedFish: { id: 'bakedFish', nameTr: 'Fırında Balık', nameEn: 'Baked Herb Fish', nameAu: 'Oven Fish', sellPrice: 112 },
  fishStew: { id: 'fishStew', nameTr: 'Balık Buğulama', nameEn: 'Fish Stew', nameAu: 'Seaside Fish Pot', sellPrice: 136 },
  adanaKebab: { id: 'adanaKebab', nameTr: 'Adana Kebap', nameEn: 'Adana Kebab', nameAu: 'Spicy Kebab', sellPrice: 128 },
  shishKebab: { id: 'shishKebab', nameTr: 'Şiş Kebap', nameEn: 'Shish Kebab', nameAu: 'Lamb Skewers', sellPrice: 110 },
  carrotJuice: { id: 'carrotJuice', nameTr: 'Havuç Suyu', nameEn: 'Carrot Juice', nameAu: 'Fresh Carrot Juice', sellPrice: 68 },
  watermelonJuice: { id: 'watermelonJuice', nameTr: 'Karpuz Suyu', nameEn: 'Watermelon Juice', nameAu: 'Melon Cooler', sellPrice: 138 },
  tropicalJuice: { id: 'tropicalJuice', nameTr: 'Tropikal Meyve Suyu', nameEn: 'Tropical Juice', nameAu: 'Star-Passion Juice', sellPrice: 240 },
  vanillaIceCream: { id: 'vanillaIceCream', nameTr: 'Vanilyalı Dondurma', nameEn: 'Vanilla Ice Cream', nameAu: 'Creamy Gelato', sellPrice: 86 },
  kiwiSorbet: { id: 'kiwiSorbet', nameTr: 'Kivili Dondurma', nameEn: 'Kiwi Sorbet', nameAu: 'Kiwi Gelato', sellPrice: 132 },
  melonIceCream: { id: 'melonIceCream', nameTr: 'Kavunlu Dondurma', nameEn: 'Melon Ice Cream', nameAu: 'Rockmelon Gelato', sellPrice: 165 },
  turkishCoffee: { id: 'turkishCoffee', nameTr: 'Türk Kahvesi', nameEn: 'Turkish Coffee', nameAu: 'Short Black', sellPrice: 72 },
  milkLatte: { id: 'milkLatte', nameTr: 'Sütlü Latte', nameEn: 'Creamy Latte', nameAu: 'Flat White', sellPrice: 98 },
  hazelnutCoffee: { id: 'hazelnutCoffee', nameTr: 'Fındıklı Kahve', nameEn: 'Hazelnut Coffee', nameAu: 'Nutty Brew', sellPrice: 175 },
  vitaminSyrup: { id: 'vitaminSyrup', nameTr: 'Vitamin Şurubu', nameEn: 'Vitamin Syrup', nameAu: 'Berry Tonic', sellPrice: 118 },
  herbalTea: { id: 'herbalTea', nameTr: 'Isırgan Şifa Çayı', nameEn: 'Herbal Nettle Tea', nameAu: 'Bush Remedy Tea', sellPrice: 148 },
  healingBalm: { id: 'healingBalm', nameTr: 'Bitkisel Merhem', nameEn: 'Healing Balm', nameAu: 'Herbal Ointment', sellPrice: 196 },
  chocoCookie: { id: 'chocoCookie', nameTr: 'Çikolatalı Kurabiye', nameEn: 'Chocolate Cookie', nameAu: 'Choc Bikkie', sellPrice: 82 },
  appleCookie: { id: 'appleCookie', nameTr: 'Elmalı Kurabiye', nameEn: 'Apple Cookie', nameAu: 'Apple Bikkie', sellPrice: 96 },
  hazelnutCookie: { id: 'hazelnutCookie', nameTr: 'Fındıklı Kurabiye', nameEn: 'Hazelnut Cookie', nameAu: 'Nutty Bikkie', sellPrice: 176 },
  tomatoPasta: { id: 'tomatoPasta', nameTr: 'Domatesli Makarna', nameEn: 'Tomato Pasta', nameAu: 'Red Sauce Pasta', sellPrice: 86 },
  cheesePasta: { id: 'cheesePasta', nameTr: 'Peynirli Makarna', nameEn: 'Cheesy Pasta', nameAu: 'Mac & Cheese', sellPrice: 112 },
  mushroomPasta: { id: 'mushroomPasta', nameTr: 'Mantarlı Makarna', nameEn: 'Mushroom Pasta', nameAu: 'Shroom Pasta', sellPrice: 162 },
  fruitBasket: { id: 'fruitBasket', nameTr: 'Meyve Sepeti', nameEn: 'Fruit Basket', nameAu: 'Orchard Basket', sellPrice: 118 },
  freshSalad: { id: 'freshSalad', nameTr: 'Taze Salata', nameEn: 'Fresh Salad', nameAu: 'Garden Salad', sellPrice: 92 },
  veggieCrate: { id: 'veggieCrate', nameTr: 'Sebze Kasası', nameEn: 'Veggie Crate', nameAu: 'Harvest Box', sellPrice: 148 },
  toast: { id: 'toast', nameTr: 'Tost', nameEn: 'Grilled Toast', nameAu: 'Cheese Toastie', sellPrice: 78 },
  pogaca: { id: 'pogaca', nameTr: 'Poğaça', nameEn: 'Savory Pastry', nameAu: 'Warm Pogaca', sellPrice: 84 },
  jamBread: { id: 'jamBread', nameTr: 'Reçelli Ekmek', nameEn: 'Jam Bread', nameAu: 'Berry Jam Toast', sellPrice: 124 },
  chocoBread: { id: 'chocoBread', nameTr: 'Çikolatalı Ekmek', nameEn: 'Chocolate Bread', nameAu: 'Choc Hazelnut Toast', sellPrice: 110 },
};

const ALL_GOOD_IDS: GoodId[] = [
  'wheat',
  'corn',
  'carrot',
  'tomato',
  'potato',
  'pumpkin',
  'pepper',
  'strawberry',
  'kiwi',
  'watermelon',
  'papaya',
  'pineapple',
  'nettle',
  'melon',
  'mushroom',
  'hazelnut',
  'peanut',
  'walnut',
  'passionFruit',
  'starFruit',
  'snakeArum',
  'dragonArum',
  'apple',
  'cucumber',
  'zucchini',
  'cabbage',
  'redCabbage',
  'quince',
  'dragonFruit',
  'peach',
  'cherry',
  'tangerine',
  'pomegranate',
  'pistachio',
  'grassHerb',
  'mint',
  'fig',
  'olive',
  'lemon',
  'banana',
  'durian',
  'greenOlive',
  'fruit67',
  'egg',
  'milk',
  'wool',
  'lambMeat',
  'bacon',
  'goatMilk',
  'fish',
  'water',
  'bread',
  'cornbread',
  'cake',
  'catTongue',
  'bananaCake',
  'chocoCake',
  'grilledLamb',
  'crispyBacon',
  'grilledFish',
  'butter',
  'cheese',
  'candy',
  'iceCream',
  'pumpkinPie',
  'creamCake',
  'silverOre',
  'goldOre',
  'sushiRoll',
  'salmonSushi',
  'plainYogurt',
  'fruitYogurt',
  'tropicalYogurt',
  'friedFish',
  'bakedFish',
  'fishStew',
  'adanaKebab',
  'shishKebab',
  'carrotJuice',
  'watermelonJuice',
  'tropicalJuice',
  'vanillaIceCream',
  'kiwiSorbet',
  'melonIceCream',
  'turkishCoffee',
  'milkLatte',
  'hazelnutCoffee',
  'vitaminSyrup',
  'herbalTea',
  'healingBalm',
  'chocoCookie',
  'appleCookie',
  'hazelnutCookie',
  'tomatoPasta',
  'cheesePasta',
  'mushroomPasta',
  'fruitBasket',
  'freshSalad',
  'veggieCrate',
  'toast',
  'pogaca',
  'jamBread',
  'chocoBread',
];

const STATIONS: StationDef[] = [
  {
    id: 'bbq',
    titleTr: 'Barbekü (Izgara)',
    titleEn: 'BBQ Grill',
    titleAu: 'Aussie Barbie',
    descTr: 'Kuzu eti, pastırma ve balık ızgara pişir.',
    descEn: 'Sizzle grilled lamb, BBQ bacon & grilled fish.',
    unlockCost: 70,
    unlockXp: 20,
    rect: { x: 1920, y: 225, w: 175, h: 155 },
    recipes: [
      { productGood: 'grilledLamb', ingredients: { lambMeat: 1, tomato: 1 }, yieldCount: 1, durationMs: 6000, xp: 30 },
      { productGood: 'crispyBacon', ingredients: { bacon: 1, egg: 1 }, yieldCount: 1, durationMs: 5000, xp: 25 },
      { productGood: 'grilledFish', ingredients: { fish: 1, corn: 1 }, yieldCount: 1, durationMs: 5000, xp: 20 },
    ],
  },
  {
    id: 'dairy',
    titleTr: 'Mandıra (Süt Evi)',
    titleEn: 'Dairy Barn',
    titleAu: 'Creamery Shed',
    descTr: 'Taze tereyağı ve keçi peyniri üret.',
    descEn: 'Churn fresh butter and creamy goat cheese.',
    unlockCost: 80,
    unlockXp: 22,
    rect: { x: 1830, y: 1092, w: 175, h: 112 },
    recipes: [
      { productGood: 'butter', ingredients: { milk: 2 }, yieldCount: 1, durationMs: 5000, xp: 22 },
      { productGood: 'cheese', ingredients: { goatMilk: 2 }, yieldCount: 1, durationMs: 6000, xp: 34 },
    ],
  },
  {
    id: 'sweetShop',
    titleTr: 'Tatlıcı',
    titleEn: 'Candy & Ice Cream Shop',
    titleAu: 'Lolly & Gelato Shop',
    descTr: 'Meyveli şeker ve çilekli dondurma yap.',
    descEn: 'Craft sweet lollies and fresh strawberry ice cream.',
    unlockCost: 95,
    unlockXp: 26,
    rect: { x: 240, y: 1092, w: 175, h: 112 },
    recipes: [
      { productGood: 'candy', ingredients: { wheat: 2, milk: 1 }, yieldCount: 1, durationMs: 5000, xp: 20 },
      { productGood: 'iceCream', ingredients: { milk: 1, strawberry: 1 }, yieldCount: 1, durationMs: 6000, xp: 34 },
    ],
  },
  {
    id: 'pastryShop',
    titleTr: 'Pastane',
    titleEn: 'Pastry Boutique',
    titleAu: 'Outback Patisserie',
    descTr: 'Balkabağı turtası ve kremalı pasta pişir.',
    descEn: 'Bake pumpkin pies and rich cream cakes.',
    unlockCost: 120,
    unlockXp: 30,
    rect: { x: 520, y: 1092, w: 185, h: 112 },
    recipes: [
      { productGood: 'pumpkinPie', ingredients: { pumpkin: 1, wheat: 1, egg: 1 }, yieldCount: 1, durationMs: 7000, xp: 32 },
      { productGood: 'creamCake', ingredients: { milk: 2, wheat: 2, egg: 1 }, yieldCount: 1, durationMs: 7000, xp: 36 },
    ],
  },
  {
    id: 'mine',
    titleTr: 'Maden',
    titleEn: 'Farm Mine',
    titleAu: 'Gold Mine',
    descTr: 'Gümüş ve altın cevheri çıkar (şanslı elmas hediyeli!).',
    descEn: 'Dig silver & gold ore with a bonus gem chance.',
    unlockCost: 150,
    unlockXp: 38,
    rect: { x: 1550, y: 1092, w: 195, h: 112 },
    recipes: [
      { productGood: 'silverOre', ingredients: { water: 1 }, yieldCount: 1, durationMs: 5000, xp: 24 },
      { productGood: 'goldOre', ingredients: { water: 1, bread: 1 }, yieldCount: 1, durationMs: 7000, xp: 38 },
    ],
  },
  {
    id: 'sushiBar',
    titleTr: 'Sushi Tezgahı',
    titleEn: 'Sushi Bar',
    titleAu: 'Sushi Stand',
    descTr: 'Taze balık ve sebzelerle suşi rulo ve özel balıklı suşi hazırla.',
    descEn: 'Roll fresh sushi rolls and deluxe fish sushi.',
    unlockCost: 110,
    unlockXp: 28,
    rect: { x: -380, y: 495, w: 190, h: 125 },
    recipes: [
      { productGood: 'sushiRoll', ingredients: { fish: 1, wheat: 2 }, yieldCount: 1, durationMs: 5500, xp: 26 },
      { productGood: 'salmonSushi', ingredients: { fish: 2, carrot: 1, water: 1 }, yieldCount: 1, durationMs: 7000, xp: 38 },
    ],
  },
  {
    id: 'yogurtShop',
    titleTr: 'Yoğurtçu',
    titleEn: 'Yogurt Shop',
    titleAu: 'Yoghurt Bar',
    descTr: 'Taze süt ve meyvelerle köy yoğurdu, meyveli ve tropikal yoğurt yap.',
    descEn: 'Craft farm yogurt, berry yogurt and tropical passionfruit yogurt.',
    unlockCost: 90,
    unlockXp: 24,
    rect: { x: -380, y: 700, w: 190, h: 125 },
    recipes: [
      { productGood: 'plainYogurt', ingredients: { milk: 2 }, yieldCount: 1, durationMs: 5000, xp: 24 },
      { productGood: 'fruitYogurt', ingredients: { milk: 1, strawberry: 1 }, yieldCount: 1, durationMs: 6500, xp: 36 },
      { productGood: 'tropicalYogurt', ingredients: { milk: 1, passionFruit: 1 }, yieldCount: 1, durationMs: 7500, xp: 48 },
    ],
  },
  {
    id: 'fishery',
    titleTr: 'Balıkçı',
    titleEn: 'Fish Grill House',
    titleAu: 'Fish & Chips Shack',
    descTr: 'Göletten tuttuğun balıkları tavada, fırında ve buğulama olarak pişir.',
    descEn: 'Cook pond fish into pan-fried fish, baked herb fish & fish stew.',
    unlockCost: 100,
    unlockXp: 26,
    rect: { x: 2280, y: 520, w: 200, h: 130 },
    recipes: [
      { productGood: 'friedFish', ingredients: { fish: 1, wheat: 1 }, yieldCount: 1, durationMs: 5000, xp: 24 },
      { productGood: 'bakedFish', ingredients: { fish: 2, tomato: 1 }, yieldCount: 1, durationMs: 6000, xp: 32 },
      { productGood: 'fishStew', ingredients: { fish: 2, potato: 1, water: 1 }, yieldCount: 1, durationMs: 7000, xp: 40 },
    ],
  },
  {
    id: 'kebabShop',
    titleTr: 'Kebapçı',
    titleEn: 'Kebab House',
    titleAu: 'Kebab Joint',
    descTr: 'Odun ateşinde nefis Adana kebap ve şiş kebap pişir.',
    descEn: 'Grill Adana kebab and lamb shish skewers over charcoal.',
    unlockCost: 115,
    unlockXp: 28,
    rect: { x: -410, y: 270, w: 195, h: 125 },
    recipes: [
      { productGood: 'adanaKebab', ingredients: { lambMeat: 1, pepper: 1, tomato: 1 }, yieldCount: 1, durationMs: 6000, xp: 34 },
      { productGood: 'shishKebab', ingredients: { lambMeat: 1, bread: 1 }, yieldCount: 1, durationMs: 5500, xp: 28 },
    ],
  },
  {
    id: 'juiceBar',
    titleTr: 'Meyve Suyucu',
    titleEn: 'Juice Press',
    titleAu: 'Juice Bar',
    descTr: 'Taze havuç, karpuz ve tropikal meyve suları sık.',
    descEn: 'Press fresh carrot, watermelon & tropical fruit juices.',
    unlockCost: 95,
    unlockXp: 24,
    rect: { x: -145, y: 495, w: 185, h: 125 },
    recipes: [
      { productGood: 'carrotJuice', ingredients: { carrot: 2, water: 1 }, yieldCount: 1, durationMs: 4500, xp: 22 },
      { productGood: 'watermelonJuice', ingredients: { watermelon: 1, water: 1 }, yieldCount: 1, durationMs: 5500, xp: 34 },
      { productGood: 'tropicalJuice', ingredients: { passionFruit: 1, starFruit: 1 }, yieldCount: 1, durationMs: 6500, xp: 52 },
    ],
  },
  {
    id: 'iceCreamParlor',
    titleTr: 'Dondurmacı',
    titleEn: 'Ice Cream Parlor',
    titleAu: 'Gelato Parlour',
    descTr: 'Sütlü vanilya, kivili ve kavunlu dondurma hazırla.',
    descEn: 'Scoop creamy vanilla, kiwi sorbet & sweet melon ice cream.',
    unlockCost: 110,
    unlockXp: 26,
    rect: { x: 2280, y: 290, w: 200, h: 130 },
    recipes: [
      { productGood: 'vanillaIceCream', ingredients: { milk: 2, egg: 1 }, yieldCount: 1, durationMs: 5000, xp: 26 },
      { productGood: 'kiwiSorbet', ingredients: { milk: 1, kiwi: 1 }, yieldCount: 1, durationMs: 5500, xp: 34 },
      { productGood: 'melonIceCream', ingredients: { milk: 1, melon: 1 }, yieldCount: 1, durationMs: 6000, xp: 40 },
    ],
  },
  {
    id: 'coffeeShop',
    titleTr: 'Kahveci',
    titleEn: 'Coffee Kiosk',
    titleAu: 'Aussie Cafe',
    descTr: 'Köpüklü Türk kahvesi, sütlü latte ve fındıklı kahve demle.',
    descEn: 'Brew rich Turkish coffee, creamy latte & hazelnut coffee.',
    unlockCost: 105,
    unlockXp: 26,
    rect: { x: -145, y: 700, w: 185, h: 125 },
    recipes: [
      { productGood: 'turkishCoffee', ingredients: { wheat: 2, water: 1 }, yieldCount: 1, durationMs: 4500, xp: 22 },
      { productGood: 'milkLatte', ingredients: { milk: 1, water: 1, wheat: 1 }, yieldCount: 1, durationMs: 5500, xp: 28 },
      { productGood: 'hazelnutCoffee', ingredients: { hazelnut: 1, milk: 1, water: 1 }, yieldCount: 1, durationMs: 6500, xp: 44 },
    ],
  },
  {
    id: 'pharmacy',
    titleTr: 'Eczane',
    titleEn: 'Village Pharmacy',
    titleAu: 'Bush Chemist',
    descTr: 'Vitamin şurubu, ısırgan şifa çayı ve bitkisel merhem hazırla.',
    descEn: 'Mix vitamin syrup, herbal nettle tea & natural healing balm.',
    unlockCost: 125,
    unlockXp: 30,
    rect: { x: 2280, y: 730, w: 200, h: 130 },
    recipes: [
      { productGood: 'vitaminSyrup', ingredients: { carrot: 1, strawberry: 1, water: 1 }, yieldCount: 1, durationMs: 5500, xp: 30 },
      { productGood: 'herbalTea', ingredients: { nettle: 1, water: 1 }, yieldCount: 1, durationMs: 5500, xp: 36 },
      { productGood: 'healingBalm', ingredients: { mushroom: 1, walnut: 1 }, yieldCount: 1, durationMs: 7000, xp: 48 },
    ],
  },
  {
    id: 'cookieShop',
    titleTr: 'Kurabiyeci',
    titleEn: 'Cookie Bakery',
    titleAu: 'Bikkie Shop',
    descTr: 'Çikolatalı, elmalı ve fındıklı nefis kurabiyeler pişir.',
    descEn: 'Bake chocolate chip, apple & hazelnut cookies.',
    unlockCost: 95,
    unlockXp: 24,
    rect: { x: -145, y: 1092, w: 185, h: 112 },
    recipes: [
      { productGood: 'chocoCookie', ingredients: { wheat: 2, milk: 1, egg: 1 }, yieldCount: 1, durationMs: 5000, xp: 24 },
      { productGood: 'appleCookie', ingredients: { wheat: 1, apple: 1, egg: 1 }, yieldCount: 1, durationMs: 5500, xp: 28 },
      { productGood: 'hazelnutCookie', ingredients: { wheat: 1, hazelnut: 1, egg: 1 }, yieldCount: 1, durationMs: 6000, xp: 42 },
    ],
  },
  {
    id: 'pastaShop',
    titleTr: 'Makarnacı',
    titleEn: 'Pasta Kitchen',
    titleAu: 'Pasta House',
    descTr: 'Domatesli, peynirli ve mantarlı sıcacık makarnalar yap.',
    descEn: 'Cook tomato, cheesy & creamy mushroom pasta bowls.',
    unlockCost: 105,
    unlockXp: 26,
    rect: { x: 2135, y: 1092, w: 195, h: 112 },
    recipes: [
      { productGood: 'tomatoPasta', ingredients: { wheat: 2, tomato: 1, water: 1 }, yieldCount: 1, durationMs: 5500, xp: 26 },
      { productGood: 'cheesePasta', ingredients: { wheat: 2, milk: 1, egg: 1 }, yieldCount: 1, durationMs: 6000, xp: 32 },
      { productGood: 'mushroomPasta', ingredients: { wheat: 2, mushroom: 1, milk: 1 }, yieldCount: 1, durationMs: 6500, xp: 42 },
    ],
  },
  {
    id: 'greengrocer',
    titleTr: 'Manav',
    titleEn: 'Greengrocer',
    titleAu: 'Fruit & Veg Stall',
    descTr: 'Taptaze meyve sepeti, salata ve sebze kasası hazırla.',
    descEn: 'Pack crisp fruit baskets, fresh salads & veggie crates.',
    unlockCost: 85,
    unlockXp: 22,
    rect: { x: 845, y: 1092, w: 185, h: 112 },
    recipes: [
      { productGood: 'fruitBasket', ingredients: { apple: 1, strawberry: 1 }, yieldCount: 1, durationMs: 5000, xp: 30 },
      { productGood: 'freshSalad', ingredients: { cucumber: 1, tomato: 1, carrot: 1 }, yieldCount: 1, durationMs: 5000, xp: 26 },
      { productGood: 'veggieCrate', ingredients: { cabbage: 1, zucchini: 1, potato: 1 }, yieldCount: 1, durationMs: 6000, xp: 36 },
    ],
  },
  {
    id: 'flourMarket',
    titleTr: 'Un Market',
    titleEn: 'Flour & Toast Market',
    titleAu: 'Toast & Pastry Deli',
    descTr: 'Tost, poğaça, reçelli ekmek ve çikolatalı ekmek hazırla.',
    descEn: 'Serve grilled toast, warm poğaça, jam bread & chocolate bread.',
    unlockCost: 90,
    unlockXp: 24,
    rect: { x: 1145, y: 1092, w: 190, h: 112 },
    recipes: [
      { productGood: 'toast', ingredients: { bread: 1, tomato: 1 }, yieldCount: 1, durationMs: 4500, xp: 24 },
      { productGood: 'pogaca', ingredients: { wheat: 2, milk: 1, egg: 1 }, yieldCount: 1, durationMs: 5000, xp: 26 },
      { productGood: 'jamBread', ingredients: { bread: 1, strawberry: 1 }, yieldCount: 1, durationMs: 5000, xp: 34 },
      { productGood: 'chocoBread', ingredients: { bread: 1, milk: 1, egg: 1 }, yieldCount: 1, durationMs: 5500, xp: 32 },
    ],
  },
];

const DECORATIONS: DecoDef[] = [
  {
    id: 'flowerArch',
    titleTr: 'Çiçekli Kemer',
    titleEn: 'Flower Arch',
    titleAu: 'Blossom Arch',
    descTr: 'Çiftlik evinin önüne renkli çiçek kemeri ekler.',
    descEn: 'Adds a blooming floral arch beside your farmhouse.',
    cost: 40,
    xp: 15,
    x: 625,
    y: 412,
  },
  {
    id: 'scarecrow',
    titleTr: 'Korkuluk',
    titleEn: 'Scarecrow',
    titleAu: 'Bush Scarecrow',
    descTr: 'Tarlaların başında nöbet tutan sevimli korkuluk.',
    descEn: 'A friendly scarecrow keeping watch beside your fields.',
    cost: 55,
    xp: 18,
    x: 118,
    y: 645,
  },
  {
    id: 'windmillMini',
    titleTr: 'Bahçe Rüzgar Gülü',
    titleEn: 'Garden Pinwheel',
    titleAu: 'Spinner Mill',
    descTr: 'Göletin doğusunda rüzgarla dönen süs yel değirmeni.',
    descEn: 'A spinning decorative mini windmill east of the pond.',
    cost: 45,
    xp: 16,
    x: 1860,
    y: 345,
  },
  {
    id: 'picnicTable',
    titleTr: 'Piknik Masası',
    titleEn: 'Picnic Table',
    titleAu: 'Tucker Bench',
    descTr: 'Yol kenarında kırmızı örtülü keyifli piknik masası.',
    descEn: 'Cozy picnic table by the roadside shop.',
    cost: 65,
    xp: 22,
    x: 1505,
    y: 895,
  },
  {
    id: 'fountain',
    titleTr: 'Taş Çeşme',
    titleEn: 'Stone Fountain',
    titleAu: 'Outback Fountain',
    descTr: 'Fışkıran berrak sularla süslü taş bahçe çeşmesi.',
    descEn: 'Tiered stone fountain with sparkling water arcs.',
    cost: 80,
    xp: 28,
    x: 995,
    y: 895,
  },
  {
    id: 'goldenStatue',
    titleTr: 'Altın Yıldız Heykeli',
    titleEn: 'Golden Star Statue',
    titleAu: 'Golden Roo Star',
    descTr: 'Güney çayırda parlayan prestijli altın çiftlik anıtı.',
    descEn: 'Gleaming golden star monument on the south meadow.',
    cost: 150,
    xp: 45,
    x: 1080,
    y: 1145,
  },
];

const PET_DEFS: PetDef[] = [
  {
    id: 'cat',
    titleTr: 'Kedi',
    titleEn: 'Cat',
    titleAu: 'Farm Moggy',
    descTr: 'Avluda gezen tatlı sarı-beyaz kedi.',
    descEn: 'Cute ginger-and-cream cat roaming the yard.',
    cost: 35,
    xp: 12,
    bounds: { x: 420, y: 385, w: 430, h: 85 },
  },
  {
    id: 'tabbyCat',
    titleTr: 'Tekir Kedi',
    titleEn: 'Tabby Cat',
    titleAu: 'Bush Tabby',
    descTr: 'Çizgili sevimli tekir kedi fırın yanında gezer.',
    descEn: 'Striped tabby cat prowling beside the bakery.',
    cost: 40,
    xp: 14,
    bounds: { x: 560, y: 385, w: 460, h: 85 },
  },
  {
    id: 'dog',
    titleTr: 'Köpek',
    titleEn: 'Dog',
    titleAu: 'Kelpie Dog',
    descTr: 'Çiftliği koruyan neşeli sadık köpek.',
    descEn: 'Friendly farm dog keeping watch over the lawn.',
    cost: 45,
    xp: 16,
    bounds: { x: 960, y: 865, w: 700, h: 95 },
  },
  {
    id: 'chick',
    titleTr: 'Civciv',
    titleEn: 'Chick',
    titleAu: 'Fluffy Chick',
    descTr: 'Avluda zıplayıp duran minik sarı civciv.',
    descEn: 'Tiny fluffy yellow chick hopping around the yard.',
    cost: 20,
    xp: 8,
    bounds: { x: 520, y: 390, w: 460, h: 110 },
  },
  {
    id: 'rabbit',
    titleTr: 'Tavşan',
    titleEn: 'Rabbit',
    titleAu: 'Bush Bunny',
    descTr: 'Çayırda hoplayan uzun kulaklı beyaz tavşan.',
    descEn: 'Long-eared white rabbit hopping across the meadow.',
    cost: 30,
    xp: 11,
    bounds: { x: 160, y: 1105, w: 560, h: 90 },
  },
  {
    id: 'horse',
    titleTr: 'At',
    titleEn: 'Horse',
    titleAu: 'White Brumby',
    descTr: 'Güney çayırda özgürce koşan beyaz at.',
    descEn: 'Noble white horse trotting freely in the south meadow.',
    cost: 75,
    xp: 24,
    bounds: { x: 340, y: 1105, w: 920, h: 90 },
  },
  {
    id: 'bayHorse',
    titleTr: 'Doru At',
    titleEn: 'Bay Horse',
    titleAu: 'Chestnut Brumby',
    descTr: 'Siyah yeleli güçlü kızıl-kahve doru at.',
    descEn: 'Handsome chestnut bay horse with black mane.',
    cost: 85,
    xp: 28,
    bounds: { x: 1180, y: 1105, w: 860, h: 90 },
  },
];

const FARM_PEN_EXTRA_COST: Record<AnimalId, number> = {
  chicken: 25,
  cow: 35,
  pig: 40,
  lamb: 40,
  sheep: 45,
  goat: 50,
};

const FARM_ANIMAL_SHORT_TR: Record<AnimalId, string> = {
  chicken: 'Tavuk',
  cow: 'İnek',
  pig: 'Domuz',
  lamb: 'Kuzu',
  sheep: 'Koyun',
  goat: 'Keçi',
};

const FARM_ANIMAL_SHORT_EN: Record<AnimalId, string> = {
  chicken: 'Chicken',
  cow: 'Cow',
  pig: 'Pig',
  lamb: 'Lamb',
  sheep: 'Sheep',
  goat: 'Goat',
};

function trLevelSuffix(lv: number): string {
  const mod100 = lv % 100;
  if (mod100 === 20 || mod100 === 50 || mod100 === 70 || mod100 === 80) return "'ye";
  const last = lv % 10;
  if (last === 2 || last === 7) return "'ye";
  if (last === 6) return "'ya";
  if (last === 9 || last === 0) return "'a";
  return "'e";
}

const ANIMALS: AnimalDef[] = [
  {
    id: 'chicken',
    titleTr: 'Tavuk Kümesi',
    titleEn: 'Chicken Coop',
    titleAu: 'Chook Coop',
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
    titleTr: 'İnek Çayırı',
    titleEn: 'Cow Pasture',
    titleAu: 'Cattle Paddock',
    unlockCost: 60,
    feedGood: 'corn',
    feedCount: 1,
    productGood: 'milk',
    yieldCount: 2,
    durationMs: 10000,
    xp: 16,
  },
  {
    id: 'pig',
    titleTr: 'Domuz Ağılı',
    titleEn: 'Pig Pen',
    titleAu: 'Piggy Pen',
    unlockCost: 85,
    feedGood: 'carrot',
    feedCount: 1,
    productGood: 'bacon',
    yieldCount: 2,
    durationMs: 11000,
    xp: 20,
  },
  {
    id: 'lamb',
    titleTr: 'Kuzu Çayırı',
    titleEn: 'Lamb Pasture',
    titleAu: 'Lamb Paddock',
    unlockCost: 95,
    feedGood: 'wheat',
    feedCount: 1,
    productGood: 'lambMeat',
    yieldCount: 2,
    durationMs: 9000,
    xp: 21,
  },
  {
    id: 'sheep',
    titleTr: 'Koyun Çayırı',
    titleEn: 'Sheep Pasture',
    titleAu: 'Merino Paddock',
    unlockCost: 110,
    feedGood: 'carrot',
    feedCount: 1,
    productGood: 'wool',
    yieldCount: 2,
    durationMs: 12000,
    xp: 22,
  },
  {
    id: 'goat',
    titleTr: 'Keçi Çayırı',
    titleEn: 'Goat Pasture',
    titleAu: 'Billy Paddock',
    unlockCost: 140,
    feedGood: 'corn',
    feedCount: 1,
    productGood: 'goatMilk',
    yieldCount: 2,
    durationMs: 12000,
    xp: 24,
  },
];

const BAKERY_ITEMS: BakeryDef[] = [
  {
    id: 'bread',
    titleTr: 'Ekmek',
    titleEn: 'Bread',
    titleAu: 'Damper Bread',
    ingredients: { wheat: 2 },
    productGood: 'bread',
    yieldCount: 1,
    durationMs: 5000,
    xp: 12,
  },
  {
    id: 'cornbread',
    titleTr: 'Mısır Ekmeği',
    titleEn: 'Cornbread',
    titleAu: 'Bush Cornbread',
    ingredients: { corn: 2 },
    productGood: 'cornbread',
    yieldCount: 1,
    durationMs: 6000,
    xp: 18,
  },
  {
    id: 'cake',
    titleTr: 'Çilekli Pasta',
    titleEn: 'Strawberry Cake',
    titleAu: 'Aussie Pavlova',
    ingredients: { strawberry: 1, egg: 1, milk: 1 },
    productGood: 'cake',
    yieldCount: 1,
    durationMs: 7000,
    xp: 35,
  },
  {
    id: 'catTongue',
    titleTr: 'Kedi Dili Tatlısı',
    titleEn: 'Ladyfinger Dessert',
    titleAu: 'Ladyfinger Dessert',
    ingredients: { wheat: 1, egg: 1, milk: 1 },
    productGood: 'catTongue',
    yieldCount: 2,
    durationMs: 6500,
    xp: 30,
  },
  {
    id: 'bananaCake',
    titleTr: 'Muzlu Pasta',
    titleEn: 'Banana Cake',
    titleAu: 'Banana Cake',
    ingredients: { wheat: 1, banana: 1, egg: 1 },
    productGood: 'bananaCake',
    yieldCount: 2,
    durationMs: 7000,
    xp: 34,
  },
  {
    id: 'chocoCake',
    titleTr: 'Çikolatalı Pasta',
    titleEn: 'Chocolate Cake',
    titleAu: 'Chocolate Cake',
    ingredients: { wheat: 1, milk: 1, egg: 1 },
    productGood: 'chocoCake',
    yieldCount: 2,
    durationMs: 7500,
    xp: 38,
  },
];

const NEW_CUSTOMERS = ['Okul', 'Kreş', 'Kilise', 'Franklin', 'Clara'];
const CUSTOMERS = ['Ayşe Teyze', 'Usta Mehmet', 'Ali', 'Zeynep Nine', 'Köylü Hasan', 'Pastacı Ece', ...NEW_CUSTOMERS];
const TRUCK_ORDER_COUNT = 5;

const RECT_BARN: HitRect = { x: 170, y: 195, w: 265, h: 205 };
const RECT_HOUSE: HitRect = { x: 500, y: 190, w: 250, h: 205 };
const RECT_BAKERY: HitRect = { x: 810, y: 215, w: 230, h: 185 };
const RECT_WINDMILL: HitRect = { x: 1100, y: 145, w: 175, h: 235 };
const RECT_POND: HitRect = { x: 1360, y: 205, w: 455, h: 170 };
const RECT_ORDER_BOARD: HitRect = { x: 180, y: 905, w: 155, h: 115 };
const RECT_TRUCK: HitRect = { x: 380, y: 950, w: 220, h: 105 };
const RECT_TRACTOR: HitRect = { x: 760, y: 952, w: 175, h: 105 };
const RECT_WELL: HitRect = { x: 1180, y: 865, w: 180, h: 120 };
const RECT_SHOP: HitRect = { x: 1700, y: 910, w: 260, h: 140 };
const RECT_TOM: HitRect = { x: 1978, y: 922, w: 108, h: 128 };
const TOM_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
const RECT_SHIP: HitRect = { x: 880, y: 1230, w: 440, h: 255 };

const SHIP_UNLOCK_LEVEL = 18;

const ANIMAL_RECTS: Record<AnimalId, HitRect> = {
  chicken: { x: 1030, y: 445, w: 335, h: 185 },
  cow: { x: 1385, y: 445, w: 335, h: 185 },
  pig: { x: 1740, y: 445, w: 335, h: 185 },
  sheep: { x: 1030, y: 660, w: 335, h: 185 },
  lamb: { x: 1385, y: 660, w: 335, h: 185 },
  goat: { x: 1740, y: 660, w: 335, h: 185 },
};

const POND_DURATION_MS = 6000;
const POND_YIELD_COUNT = 2;
const POND_XP = 14;
const WELL_UNLOCK_COST = 100;
const WELL_COOLDOWN_MS = 3000;
const WELL_YIELD_COUNT = 2;
const WELL_XP = 8;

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
  if (idx >= PLOT_COUNT) {
    const ex = idx - PLOT_COUNT;
    const col = ex % 2;
    const row = Math.floor(ex / 2);
    return {
      x: 2520 + col * 134,
      y: 348 + row * 102,
      w: 120,
      h: 88,
    };
  }
  const col = idx % 6;
  const row = Math.floor(idx / 6);
  return {
    x: 156 + col * 134,
    y: 458 + row * 102,
    w: 120,
    h: 88,
  };
}

function createOrder(state: FunHaySaveState, seedOffset = 0, preferredCustomers?: string[]): FarmOrder {
  const unlockedCrops = CROPS.filter((c) => state.level >= c.unlockLevel).map((c) => c.id);
  const pool: GoodId[] = [...unlockedCrops, 'egg', 'fish', 'bread', 'cornbread'];
  if (state.animals.cow.unlocked) {
    pool.push('milk');
    if (state.level >= 7) {
      pool.push('cake');
    }
  }
  if (state.animals.pig.unlocked) {
    pool.push('bacon');
  }
  if (state.animals.lamb.unlocked) {
    pool.push('lambMeat');
  }
  if (state.animals.sheep.unlocked) {
    pool.push('wool');
  }
  if (state.animals.goat.unlocked) {
    pool.push('goatMilk');
  }
  if (state.well.unlocked) {
    pool.push('water');
  }
  if (state.stations.bbq.unlocked) {
    pool.push('grilledFish', 'crispyBacon', 'grilledLamb');
  }
  if (state.stations.dairy.unlocked) {
    pool.push('butter', 'cheese');
  }
  if (state.stations.sweetShop.unlocked) {
    pool.push('candy', 'iceCream');
  }
  if (state.stations.pastryShop.unlocked) {
    pool.push('creamCake');
    if (state.level >= 5) pool.push('pumpkinPie');
  }
  if (state.stations.mine.unlocked) {
    pool.push('silverOre', 'goldOre');
  }
  if (state.stations.sushiBar.unlocked) {
    pool.push('sushiRoll');
    if (state.level >= 2 && state.well.unlocked) pool.push('salmonSushi');
  }
  if (state.stations.yogurtShop.unlocked && state.animals.cow.unlocked) {
    pool.push('plainYogurt');
    if (state.level >= 7) pool.push('fruitYogurt');
    if (state.level >= 18) pool.push('tropicalYogurt');
  }
  if (state.stations.fishery.unlocked) {
    pool.push('friedFish');
    if (state.level >= 3) pool.push('bakedFish');
    if (state.level >= 4 && state.well.unlocked) pool.push('fishStew');
  }
  if (state.stations.kebabShop.unlocked && state.animals.lamb.unlocked) {
    pool.push('shishKebab');
    if (state.level >= 6) pool.push('adanaKebab');
  }
  if (state.stations.juiceBar.unlocked && state.well.unlocked) {
    if (state.level >= 2) pool.push('carrotJuice');
    if (state.level >= 9) pool.push('watermelonJuice');
    if (state.level >= 19) pool.push('tropicalJuice');
  }
  if (state.stations.iceCreamParlor.unlocked && state.animals.cow.unlocked) {
    pool.push('vanillaIceCream');
    if (state.level >= 8) pool.push('kiwiSorbet');
    if (state.level >= 13) pool.push('melonIceCream');
  }
  if (state.stations.coffeeShop.unlocked && state.well.unlocked) {
    pool.push('turkishCoffee');
    if (state.animals.cow.unlocked) pool.push('milkLatte');
    if (state.animals.cow.unlocked && state.level >= 15) pool.push('hazelnutCoffee');
  }
  if (state.stations.pharmacy.unlocked && state.well.unlocked) {
    if (state.level >= 7) pool.push('vitaminSyrup');
    if (state.level >= 12) pool.push('herbalTea');
    if (state.level >= 17) pool.push('healingBalm');
  }
  if (state.stations.cookieShop.unlocked) {
    if (state.animals.cow.unlocked) pool.push('chocoCookie');
    if (state.level >= 2) pool.push('appleCookie');
    if (state.level >= 15) pool.push('hazelnutCookie');
  }
  if (state.stations.pastaShop.unlocked) {
    if (state.level >= 3 && state.well.unlocked) pool.push('tomatoPasta');
    if (state.animals.cow.unlocked) pool.push('cheesePasta');
    if (state.animals.cow.unlocked && state.level >= 14) pool.push('mushroomPasta');
  }
  if (state.stations.greengrocer.unlocked) {
    if (state.level >= 3) pool.push('freshSalad');
    if (state.level >= 5) pool.push('veggieCrate');
    if (state.level >= 7) pool.push('fruitBasket');
  }
  if (state.stations.flourMarket.unlocked) {
    if (state.level >= 3) pool.push('toast');
    if (state.animals.cow.unlocked) {
      pool.push('pogaca', 'chocoBread');
    }
    if (state.level >= 7) pool.push('jamBread');
  }
  const activeNames = new Set(state.orders.map((o) => o.customer));
  const baseCandidates = preferredCustomers && preferredCustomers.length > 0 ? preferredCustomers : CUSTOMERS;
  const freshCandidates = baseCandidates.filter((c) => !activeNames.has(c));
  const customerPool = freshCandidates.length > 0 ? freshCandidates : CUSTOMERS;
  const item = pool[Math.floor(Math.random() * pool.length)];
  const qty = item === 'cake' ? 1 : item === 'wheat' ? 4 : 2 + Math.floor(Math.random() * 2);
  const baseVal = GOODS[item].sellPrice * qty;
  return {
    id: `${Date.now()}-${seedOffset}-${Math.floor(Math.random() * 9999)}`,
    customer: customerPool[Math.floor(Math.random() * customerPool.length)],
    item,
    qty,
    rewardCoins: Math.round(baseVal * 1.35) + 8,
    rewardXp: Math.max(8, Math.round(qty * 5 + GOODS[item].sellPrice * 0.25)),
  };
}

function createShipOrder(state: FunHaySaveState, seedOffset = 0): FarmOrder {
  const order = createOrder(state, seedOffset + 100);
  const qty = order.item === 'cake' ? 2 : order.qty + 2;
  const baseVal = GOODS[order.item].sellPrice * qty;
  return {
    ...order,
    qty,
    rewardCoins: Math.round(baseVal * 1.8) + 20,
    rewardXp: Math.max(18, Math.round(qty * 9 + GOODS[order.item].sellPrice * 0.45)),
  };
}

function createDefaultState(): FunHaySaveState {
  const state: FunHaySaveState = {
    farmName: DEFAULT_FARM_NAME,
    lang: 'tr',
    coins: 120,
    diamonds: 5,
    xp: 0,
    level: 1,
    activeTool: 'wheat',
    barn: {
      wheat: 4,
      corn: 0,
      carrot: 0,
      tomato: 0,
      potato: 0,
      pumpkin: 0,
      pepper: 0,
      strawberry: 0,
      kiwi: 0,
      watermelon: 0,
      papaya: 0,
      pineapple: 0,
      nettle: 0,
      melon: 0,
      mushroom: 0,
      hazelnut: 0,
      peanut: 0,
      walnut: 0,
      passionFruit: 0,
      starFruit: 0,
      snakeArum: 0,
      dragonArum: 0,
      apple: 0,
      cucumber: 0,
      zucchini: 0,
      cabbage: 0,
      redCabbage: 0,
      quince: 0,
      dragonFruit: 0,
      peach: 0,
      cherry: 0,
      tangerine: 0,
      pomegranate: 0,
      pistachio: 0,
      grassHerb: 0,
      mint: 0,
      fig: 0,
      olive: 0,
      lemon: 0,
      banana: 0,
      durian: 0,
      greenOlive: 0,
      fruit67: 0,
      egg: 0,
      milk: 0,
      wool: 0,
      lambMeat: 0,
      bacon: 0,
      goatMilk: 0,
      fish: 0,
      water: 0,
      bread: 0,
      cornbread: 0,
      cake: 0,
      catTongue: 0,
      bananaCake: 0,
      chocoCake: 0,
      grilledLamb: 0,
      crispyBacon: 0,
      grilledFish: 0,
      butter: 0,
      cheese: 0,
      iceCream: 0,
      candy: 0,
      pumpkinPie: 0,
      creamCake: 0,
      silverOre: 0,
      goldOre: 0,
      sushiRoll: 0,
      salmonSushi: 0,
      plainYogurt: 0,
      fruitYogurt: 0,
      tropicalYogurt: 0,
      friedFish: 0,
      bakedFish: 0,
      fishStew: 0,
      adanaKebab: 0,
      shishKebab: 0,
      carrotJuice: 0,
      watermelonJuice: 0,
      tropicalJuice: 0,
      vanillaIceCream: 0,
      kiwiSorbet: 0,
      melonIceCream: 0,
      turkishCoffee: 0,
      milkLatte: 0,
      hazelnutCoffee: 0,
      vitaminSyrup: 0,
      herbalTea: 0,
      healingBalm: 0,
      chocoCookie: 0,
      appleCookie: 0,
      hazelnutCookie: 0,
      tomatoPasta: 0,
      cheesePasta: 0,
      mushroomPasta: 0,
      fruitBasket: 0,
      freshSalad: 0,
      veggieCrate: 0,
      toast: 0,
      pogaca: 0,
      jamBread: 0,
      chocoBread: 0,
    },
    plots: Array.from({ length: PLOT_COUNT }, () => ({ crop: null, plantedAt: 0, readyAt: 0 })),
    animals: {
      chicken: { unlocked: true, startedAt: 0, readyAt: 0 },
      cow: { unlocked: false, startedAt: 0, readyAt: 0 },
      pig: { unlocked: false, startedAt: 0, readyAt: 0 },
      lamb: { unlocked: false, startedAt: 0, readyAt: 0 },
      sheep: { unlocked: false, startedAt: 0, readyAt: 0 },
      goat: { unlocked: false, startedAt: 0, readyAt: 0 },
    },
    animalExtras: {
      chicken: 0,
      cow: 0,
      pig: 0,
      lamb: 0,
      sheep: 0,
      goat: 0,
    },
    pets: {
      cat: 0,
      tabbyCat: 0,
      dog: 0,
      chick: 0,
      rabbit: 0,
      horse: 0,
      bayHorse: 0,
    },
    pond: { startedAt: 0, readyAt: 0 },
    well: { unlocked: false, startedAt: 0, readyAt: 0 },
    stations: {
      bbq: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      dairy: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      sweetShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      pastryShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      mine: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      sushiBar: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      yogurtShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      fishery: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      kebabShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      juiceBar: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      iceCreamParlor: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      coffeeShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      pharmacy: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      cookieShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      pastaShop: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      greengrocer: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
      flourMarket: { unlocked: false, activeGood: null, startedAt: 0, readyAt: 0 },
    },
    tractorUsedAtLevel: 0,
    decorations: [],
    decoPositions: {},
    restoredNormalV2: true,
    bakery: {
      bread: { startedAt: 0, readyAt: 0 },
      cornbread: { startedAt: 0, readyAt: 0 },
      cake: { startedAt: 0, readyAt: 0 },
      catTongue: { startedAt: 0, readyAt: 0 },
      bananaCake: { startedAt: 0, readyAt: 0 },
      chocoCake: { startedAt: 0, readyAt: 0 },
    },
    orders: [],
    shipOrders: [],
    customPrices: {},
    soundEnabled: true,
    effectsEnabled: true,
    season: 'spring',
    graphicsMode: 'cartoon',
    dimension: '2d',
    tomCooldownUntil: 0,
  };
  for (let i = 0; i < TRUCK_ORDER_COUNT; i++) {
    const preferred = i < 3 ? NEW_CUSTOMERS : CUSTOMERS;
    state.orders.push(createOrder(state, i + 1, preferred));
  }
  state.shipOrders = [createShipOrder(state, 1), createShipOrder(state, 2), createShipOrder(state, 3)];
  return state;
}

function loadState(): FunHaySaveState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<FunHaySaveState> & {
      barn?: Record<string, number>;
      orders?: Array<{ id: string; customer: string; item: string; qty: number; rewardCoins: number; rewardXp: number }>;
      shipOrders?: Array<{ id: string; customer: string; item: string; qty: number; rewardCoins: number; rewardXp: number }>;
    };
    const def = createDefaultState();

    const parsedLevel = typeof parsed.level === 'number' && parsed.level >= 1 ? parsed.level : def.level;

    const rawPlots = Array.isArray(parsed.plots) ? parsed.plots : [];
    const targetPlotLen = Math.max(PLOT_COUNT, Math.min(PLOT_COUNT + MAX_EXTRA_PLOTS, rawPlots.length));
    const plots: PlotState[] = Array.from({ length: targetPlotLen }, (_, i) => {
      const p = rawPlots[i];
      if (p && typeof p === 'object') {
        const cropCandidate = (p as PlotState).crop;
        const validCrop = CROPS.some((c) => c.id === cropCandidate) ? cropCandidate : null;
        return {
          crop: validCrop,
          plantedAt: Number((p as PlotState).plantedAt) || 0,
          readyAt: Number((p as PlotState).readyAt) || 0,
        };
      }
      return { crop: null, plantedAt: 0, readyAt: 0 };
    });

    const cleanName = typeof parsed.farmName === 'string' && parsed.farmName.trim().length > 0
      ? parsed.farmName.trim().slice(0, 28)
      : def.farmName;

    const parsedTool = (parsed as { selectedSeed?: CropId }).selectedSeed ?? parsed.activeTool;
    const matchedCropTool = CROPS.find((c) => c.id === parsedTool);
    const validTool: FarmTool =
      parsedTool === 'sickle'
        ? 'sickle'
        : matchedCropTool && parsedLevel >= matchedCropTool.unlockLevel
          ? matchedCropTool.id
          : def.activeTool;

    const mergedBarn: Record<GoodId, number> = { ...def.barn };
    if (parsed.barn && typeof parsed.barn === 'object') {
      for (const id of ALL_GOOD_IDS) {
        if (typeof parsed.barn[id] === 'number' && parsed.barn[id] >= 0) {
          mergedBarn[id] = parsed.barn[id];
        }
      }
      if (typeof parsed.barn.softWool === 'number' && parsed.barn.softWool > 0) {
        mergedBarn.lambMeat += parsed.barn.softWool;
      }
    }

    const validDecoIds = new Set<DecoId>(DECORATIONS.map((d) => d.id));
    const decorations: DecoId[] = Array.isArray(parsed.decorations)
      ? parsed.decorations.filter((id): id is DecoId => validDecoIds.has(id as DecoId))
      : [];

    const restoredCoins = typeof parsed.coins === 'number' ? parsed.coins : def.coins;
    const restoredDiamonds = typeof parsed.diamonds === 'number' ? parsed.diamonds : def.diamonds;

    const animalExtras: Record<AnimalId, number> = { ...def.animalExtras };
    if (parsed.animalExtras && typeof parsed.animalExtras === 'object') {
      for (const aId of ['chicken', 'cow', 'pig', 'lamb', 'sheep', 'goat'] as AnimalId[]) {
        const val = Number(parsed.animalExtras[aId]);
        if (Number.isFinite(val) && val > 0) animalExtras[aId] = Math.min(4, Math.floor(val));
      }
    }

    const pets: Record<PetKind, number> = { ...def.pets };
    if (parsed.pets && typeof parsed.pets === 'object') {
      for (const pDef of PET_DEFS) {
        const val = Number(parsed.pets[pDef.id]);
        if (Number.isFinite(val) && val > 0) pets[pDef.id] = Math.min(5, Math.floor(val));
      }
    }

    const animals = {
      chicken: parsed.animals?.chicken ?? def.animals.chicken,
      cow: parsed.animals?.cow ?? def.animals.cow,
      pig: parsed.animals?.pig ?? def.animals.pig,
      lamb: parsed.animals?.lamb ?? def.animals.lamb,
      sheep: parsed.animals?.sheep ?? def.animals.sheep,
      goat: parsed.animals?.goat ?? def.animals.goat,
    };
    const well =
      parsed.well && typeof parsed.well === 'object'
        ? {
            unlocked: Boolean(parsed.well.unlocked),
            startedAt: Number(parsed.well.startedAt) || 0,
            readyAt: Number(parsed.well.readyAt) || 0,
          }
        : def.well;

    const stations: Record<StationId, StationSlotState> = { ...def.stations };
    if (parsed.stations && typeof parsed.stations === 'object') {
      for (const sDef of STATIONS) {
        const s = (parsed.stations as Partial<Record<StationId, StationSlotState>>)[sDef.id];
        if (s && typeof s === 'object') {
          stations[sDef.id] = {
            unlocked: Boolean(s.unlocked),
            activeGood: s.activeGood && s.activeGood in GOODS ? s.activeGood : null,
            startedAt: Number(s.startedAt) || 0,
            readyAt: Number(s.readyAt) || 0,
          };
        }
      }
    }

    const customPrices: Partial<Record<GoodId, number>> = {};
    if (parsed.customPrices && typeof parsed.customPrices === 'object') {
      for (const id of ALL_GOOD_IDS) {
        const rawPrice = Number((parsed.customPrices as Record<string, unknown>)[id]);
        if (Number.isFinite(rawPrice) && rawPrice >= 1) {
          customPrices[id] = Math.min(9999, Math.round(rawPrice));
        }
      }
    }

    const tempState: FunHaySaveState = {
      farmName: cleanName,
      lang: parsed.lang === 'au' ? 'au' : parsed.lang === 'en' ? 'en' : 'tr',
      coins: restoredCoins,
      diamonds: restoredDiamonds,
      xp: typeof parsed.xp === 'number' ? parsed.xp : def.xp,
      level: parsedLevel,
      activeTool: validTool,
      barn: mergedBarn,
      plots,
      animals,
      animalExtras,
      pets,
      pond: parsed.pond && typeof parsed.pond === 'object' ? parsed.pond : def.pond,
      well,
      stations,
      tractorUsedAtLevel: Number(parsed.tractorUsedAtLevel) || 0,
      decorations,
      decoPositions:
        parsed.decoPositions && typeof parsed.decoPositions === 'object' ? { ...parsed.decoPositions } : {},
      restoredNormalV2: true,
      soundEnabled: parsed.soundEnabled !== false,
      effectsEnabled: parsed.effectsEnabled !== false,
      season:
        parsed.season === 'summer' || parsed.season === 'autumn' || parsed.season === 'winter'
          ? parsed.season
          : 'spring',
      graphicsMode:
        parsed.graphicsMode === 'real' || parsed.graphicsMode === 'charcoal'
          ? parsed.graphicsMode
          : 'cartoon',
      dimension:
        parsed.dimension === '1d' || parsed.dimension === '3d' || parsed.dimension === '4d'
          ? parsed.dimension
          : '2d',
      tomCooldownUntil: Number.isFinite(parsed.tomCooldownUntil) ? Math.max(0, Number(parsed.tomCooldownUntil)) : 0,
      bakery: {
        bread: parsed.bakery?.bread ?? def.bakery.bread,
        cornbread: parsed.bakery?.cornbread ?? def.bakery.cornbread,
        cake: parsed.bakery?.cake ?? def.bakery.cake,
        catTongue: parsed.bakery?.catTongue ?? def.bakery.catTongue,
        bananaCake: parsed.bakery?.bananaCake ?? def.bakery.bananaCake,
        chocoCake: parsed.bakery?.chocoCake ?? def.bakery.chocoCake,
      },
      orders: def.orders,
      shipOrders: def.shipOrders,
      customPrices,
    };

    const sanitizeOrders = (
      rawList: Array<{ id: string; customer: string; item: string; qty: number; rewardCoins: number; rewardXp: number }> | undefined,
      isShip: boolean,
    ): FarmOrder[] => {
      const targetCount = isShip ? 3 : TRUCK_ORDER_COUNT;
      const result: FarmOrder[] = [];
      if (!isShip) tempState.orders = result;
      if (Array.isArray(rawList)) {
        for (let idx = 0; idx < Math.min(rawList.length, targetCount); idx++) {
          const o = rawList[idx];
          const rawItem = o?.item as string | undefined;
          const mappedItem = rawItem === 'softWool' ? 'lambMeat' : rawItem;
          if (mappedItem && mappedItem in GOODS) {
            result.push({ ...o, item: mappedItem as GoodId });
          } else {
            result.push(isShip ? createShipOrder(tempState, idx + 1) : createOrder(tempState, idx + 1, NEW_CUSTOMERS));
          }
        }
      }
      while (result.length < targetCount) {
        const idx = result.length + 1;
        result.push(isShip ? createShipOrder(tempState, idx) : createOrder(tempState, idx, NEW_CUSTOMERS));
      }
      return result;
    };

    tempState.orders = sanitizeOrders(parsed.orders, false);
    tempState.shipOrders = sanitizeOrders(parsed.shipOrders, true);

    return tempState;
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
  } else if (cropId === 'tomato') {
    for (const ox of [-15, 0, 15]) {
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ox, 9);
      ctx.lineTo(ox + sway * 0.4, -10);
      ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(ox + sway * 0.4, -4, 7, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(ox - 3 + sway * 0.4, -2, 4.4, 0, Math.PI * 2);
      ctx.arc(ox + 4 + sway * 0.4, 2, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'potato') {
    ctx.fillStyle = '#15803d';
    for (const [bx, by] of [
      [-14, -5],
      [0, -7],
      [14, -5],
    ]) {
      ctx.beginPath();
      ctx.ellipse(bx + sway * 0.5, by, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const [px, py] of [
      [-13, 4],
      [1, 5],
      [14, 3],
    ]) {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(px, py, 6.2, 4.2, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'pumpkin') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(-18 + sway * 0.4, 2, 6, 4, -0.3, 0, Math.PI * 2);
    ctx.ellipse(18 + sway * 0.4, 2, 6, 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
    for (const px of [-10, 10]) {
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(px, 1, 9, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(px - 1.5, -9, 3, 4);
    }
  } else if (cropId === 'pepper') {
    for (const [ox, col, dark] of [
      [-14, '#ef4444', '#991b1b'],
      [0, '#facc15', '#a16207'],
      [14, '#ef4444', '#991b1b'],
    ] as Array<[number, string, string]>) {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(ox - 1.5 + sway * 0.4, -12, 3, 6);
      ctx.fillStyle = col;
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(ox - 5 + sway * 0.4, -7, 10, 13, 3.5);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'kiwi') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -1, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [kx, ky] of [
      [-12, 3],
      [0, -2],
      [12, 3],
    ]) {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(kx, ky, 5.5, 4.2, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'watermelon') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(-18 + sway * 0.4, 2, 6, 4, -0.3, 0, Math.PI * 2);
    ctx.ellipse(18 + sway * 0.4, 2, 6, 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
    for (const wx of [-9, 9]) {
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(wx, 1, 8.5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'papaya') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -5, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [px, col] of [
      [-9, '#65a30d'],
      [9, '#fb923c'],
    ] as Array<[number, string]>) {
      ctx.fillStyle = col;
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(px, 2, 5.5, 8, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'pineapple') {
    for (const px of [-11, 11]) {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.moveTo(px - 5, -5);
      ctx.lineTo(px, -13);
      ctx.lineTo(px + 5, -5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(px, 2, 6.2, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'nettle') {
    for (const [ox, ang] of [
      [-13, -0.25],
      [0, 0],
      [13, 0.25],
    ]) {
      ctx.save();
      ctx.translate(ox + sway * 0.4, 1);
      ctx.rotate(ang);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(6, 0);
      ctx.lineTo(0, 8);
      ctx.lineTo(-6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (cropId === 'melon') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(-18 + sway * 0.4, 2, 6, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(18 + sway * 0.4, 2, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const mx of [-9, 9]) {
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(mx, 2, 8.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'mushroom') {
    for (const [mx, col] of [
      [-11, '#ef4444'],
      [0, '#b45309'],
      [11, '#ef4444'],
    ] as Array<[number, string]>) {
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(mx - 2.2, 1, 4.4, 7);
      ctx.fillStyle = col;
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(mx, 1, 6.5, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'hazelnut' || cropId === 'peanut' || cropId === 'walnut') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -3, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    const nutCol = cropId === 'peanut' ? '#eab308' : cropId === 'walnut' ? '#a16207' : '#92400e';
    for (const nx of [-11, 0, 11]) {
      ctx.fillStyle = nutCol;
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(nx, 3, cropId === 'peanut' ? 5.5 : 4.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'passionFruit') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -3, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [px, py] of [
      [-11, 2],
      [0, -1],
      [11, 2],
    ]) {
      ctx.fillStyle = '#6b215f';
      ctx.strokeStyle = '#4a044e';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(px + sway * 0.3, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'starFruit') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(0, -4, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [sx, sy] of [
      [-10, 1],
      [10, 1],
    ]) {
      ctx.save();
      ctx.translate(sx + sway * 0.3, sy);
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#84cc16';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 7.5 : 4;
        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (cropId === 'snakeArum') {
    for (const [ox, ang] of [
      [-13, -0.3],
      [13, 0.3],
    ]) {
      ctx.save();
      ctx.translate(ox + sway * 0.3, 3);
      ctx.rotate(ang);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(6, 4);
      ctx.lineTo(-6, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    for (const [bx, by] of [
      [-3, 3],
      [3, 3],
      [0, -1],
      [-2.5, -5],
      [2.5, -5],
      [0, -9],
    ]) {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(bx + sway * 0.4, by, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'dragonArum') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(-10, 4, 8, 4, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, 4, 8, 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6b0f3b';
    ctx.strokeStyle = '#3b0764';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6 + sway * 0.3, 5);
    ctx.quadraticCurveTo(-12, -6, 0 + sway * 0.4, -12);
    ctx.quadraticCurveTo(10, -5, 4 + sway * 0.3, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.moveTo(-1.5 + sway * 0.4, 2);
    ctx.lineTo(0 + sway * 0.4, -15);
    ctx.lineTo(1.5 + sway * 0.4, 2);
    ctx.closePath();
    ctx.fill();
    for (const [bx, by] of [
      [11, 2],
      [14, -2],
      [11, -5],
    ]) {
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'apple') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -4, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [ax, ay] of [
      [-11, 2],
      [0, -1],
      [11, 2],
    ]) {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(ax + sway * 0.3, ay, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'cucumber') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(0, -3, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [cxOff, rot] of [
      [-10, -0.25],
      [10, 0.25],
    ]) {
      ctx.save();
      ctx.translate(cxOff + sway * 0.3, 3);
      ctx.rotate(rot);
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(-8, -3, 16, 6, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (cropId === 'zucchini') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(0, -3, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const zx of [-9, 9]) {
      ctx.fillStyle = '#bef264';
      ctx.strokeStyle = '#4d7c0f';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(zx + sway * 0.3, 3, 7.5, 4.5, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'cabbage' || cropId === 'redCabbage') {
    const outerCol = cropId === 'redCabbage' ? '#7e22ce' : '#16a34a';
    const innerCol = cropId === 'redCabbage' ? '#a855f7' : '#4ade80';
    const strokeCol = cropId === 'redCabbage' ? '#4c1d95' : '#14532d';
    for (const cxOff of [-10, 10]) {
      ctx.fillStyle = outerCol;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cxOff + sway * 0.2, 2, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = innerCol;
      ctx.beginPath();
      ctx.arc(cxOff + sway * 0.2, 1, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'quince') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -4, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [qx, qy] of [
      [-10, 2],
      [10, 2],
    ]) {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(qx + sway * 0.3, qy, 5.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'dragonFruit') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -4, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [dx, dy] of [
      [-10, 2],
      [10, 2],
    ]) {
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#9d174d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(dx + sway * 0.3, dy, 5.2, 6.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(dx - 1 + sway * 0.3, dy - 8, 2, 3);
    }
  } else if (cropId === 'peach') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -5, 16, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [px, py] of [[-9, 2], [9, 2]]) {
      ctx.fillStyle = '#fb923c';
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px + sway * 0.3, py, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.arc(px - 2 + sway * 0.3, py - 2, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'cherry') {
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0 + sway * 0.3, -10);
    ctx.lineTo(-9 + sway * 0.2, 2);
    ctx.moveTo(0 + sway * 0.3, -10);
    ctx.lineTo(9 + sway * 0.2, 2);
    ctx.stroke();
    for (const [cx, cy] of [[-9, 3], [0, 6], [9, 3]]) {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx + sway * 0.2, cy, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fecaca';
      ctx.fillRect(cx - 2 + sway * 0.2, cy - 2.5, 2, 2);
    }
  } else if (cropId === 'tangerine') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(0, -6, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [tx, ty] of [[-9, 2], [9, 2]]) {
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(tx + sway * 0.3, ty, 6.4, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(tx - 1.5 + sway * 0.3, ty - 6.5, 3, 2.5);
    }
  } else if (cropId === 'pomegranate') {
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.ellipse(0, -5, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [px, py] of [[-9, 2], [9, 2]]) {
      ctx.fillStyle = '#be123c';
      ctx.strokeStyle = '#881337';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px + sway * 0.3, py, 6.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9f1239';
      ctx.fillRect(px - 2 + sway * 0.3, py - 8.5, 4, 3);
    }
  } else if (cropId === 'pistachio') {
    for (const [px, py] of [[-9, 2], [0, -3], [9, 2]]) {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(px + sway * 0.25, py, 5.5, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(px + sway * 0.25, py + 0.5, 2.5, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'grassHerb') {
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const [bx, h] of [[-12, 16], [-6, 22], [0, 20], [6, 24], [12, 17]]) {
      ctx.beginPath();
      ctx.moveTo(bx, 8);
      ctx.quadraticCurveTo(bx + sway * 0.4, 8 - h * 0.5, bx + sway * 0.8, 8 - h);
      ctx.stroke();
    }
  } else if (cropId === 'mint') {
    for (const [mx, my, ang] of [[-10, 0, -0.5], [10, 0, 0.5], [0, -6, 0]]) {
      ctx.save();
      ctx.translate(mx + sway * 0.3, my);
      ctx.rotate(ang);
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#065f46';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (cropId === 'fig') {
    for (const [fx, fy] of [[-9, 2], [9, 2]]) {
      ctx.fillStyle = '#6b21a8';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(fx + sway * 0.25, fy + 1, 5.8, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(fx + sway * 0.25, fy + 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'olive' || cropId === 'greenOlive') {
    ctx.strokeStyle = '#3f6212';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(14, -4);
    ctx.stroke();
    for (const [ox, oy] of [[-9, 2], [0, 5], [9, 2]]) {
      ctx.fillStyle = cropId === 'olive' ? '#1e1b4b' : '#65a30d';
      ctx.strokeStyle = cropId === 'olive' ? '#0f172a' : '#365314';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(ox + sway * 0.25, oy, 4.4, 5.6, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (cropId === 'greenOlive') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(ox + sway * 0.25, oy + 2, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (cropId === 'lemon') {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(0, -6, 15, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [lx, ly] of [[-9, 2], [9, 2]]) {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(lx + sway * 0.25, ly, 7.2, 5.2, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (cropId === 'banana') {
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const off of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.arc(off + sway * 0.25, 0, 10, 0.4, 2.2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3.2;
    for (const off of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.arc(off + sway * 0.25, 0, 10, 0.4, 2.2);
      ctx.stroke();
    }
  } else if (cropId === 'durian') {
    ctx.fillStyle = '#84cc16';
    ctx.strokeStyle = '#365314';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 === 0 ? 11.5 : 7.8;
      const dx = Math.cos(a) * r + sway * 0.2;
      const dy = Math.sin(a) * r + 1;
      if (i === 0) ctx.moveTo(dx, dy);
      else ctx.lineTo(dx, dy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (cropId === 'fruit67') {
    // Blue apple with bold navy "67" label!
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.ellipse(5 + sway * 0.25, -10, 5.5, 2.6, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-1.5 + sway * 0.25, -14, 3, 6);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(sway * 0.25, 2, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1e3a8a';
    ctx.font = '900 10px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('67', sway * 0.25, 2.5);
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
 * Mounts the huge, pannable/zoomable Hay Day-inspired Fun-Hay farm world with Start Screen, TR/EN & 5 animals + pond fish.
 */
export function mountFunHayGame(
  container: HTMLElement,
  rawPlayNote: (freq: number, dur?: number) => void,
): () => void {
  let state = loadState();
  saveState(state);

  const playNote = (freq: number, dur?: number): void => {
    if (state.soundEnabled === false) return;
    rawPlayNote(freq, dur);
  };

  let isPlaying = false;
  let openModal: ModalKind = null;
  let marketTab: 'animals' | 'farm' | 'deco' = 'animals';
  let activeStationId: StationId = 'bbq';
  let selectedPlotIdx: number | null = null;
  let pendingEmptyPlotIdx: number | null = null;
  let tomSelectedGood: GoodId = 'wheat';
  let tomSelectedQty = 3;
  let placingDeco: DecoId | null = null;
  let decoMoveMode = false;
  let placingCursorX = 625;
  let placingCursorY = 420;
  const getDecoPos = (id: DecoId): { x: number; y: number } => {
    const custom = state.decoPositions?.[id];
    if (custom && Number.isFinite(custom.x) && Number.isFinite(custom.y)) {
      return custom;
    }
    const def = DECORATIONS.find((d) => d.id === id);
    return def ? { x: def.x, y: def.y } : { x: 625, y: 420 };
  };
  const findDecoAt = (vx: number, vy: number, radius = 52): DecoId | null => {
    for (let i = state.decorations.length - 1; i >= 0; i--) {
      const id = state.decorations[i];
      const pos = getDecoPos(id);
      if (Math.hypot(vx - pos.x, vy - pos.y) <= radius) {
        return id;
      }
    }
    return null;
  };
  const decoPlaceBar = document.createElement('div');
  decoPlaceBar.className = 'fh-deco-place-bar hidden';
  const decoPlaceText = document.createElement('span');
  const decoPlaceCancel = document.createElement('button');
  decoPlaceCancel.type = 'button';
  decoPlaceCancel.className = 'fh-btn-red';
  decoPlaceCancel.textContent = 'Tamam';
  decoPlaceCancel.addEventListener('click', () => {
    placingDeco = null;
    decoMoveMode = false;
    syncDecoBar();
  });
  decoPlaceBar.append(decoPlaceText, decoPlaceCancel);
  const syncDecoBar = () => {
    if (!placingDeco && !decoMoveMode) {
      decoPlaceBar.classList.add('hidden');
      decoMoveBtn.classList.remove('active');
      return;
    }
    decoMoveBtn.classList.toggle('active', decoMoveMode);
    if (placingDeco) {
      const def = DECORATIONS.find((d) => d.id === placingDeco);
      const title = def ? (state.lang === 'au' ? def.titleAu : state.lang === 'en' ? def.titleEn : def.titleTr) : placingDeco;
      decoPlaceText.textContent = tr(
        `${title}: Yeni yere sürükle veya dokun!`,
        `${title}: Drag or tap anywhere to place!`,
      );
    } else {
      decoPlaceText.textContent = tr(
        'Dekorasyonları sürükle veya dokunarak taşı!',
        'Drag or tap any decoration to move it!',
      );
    }
    decoPlaceCancel.textContent = tr('Tamam', 'Done');
    decoPlaceBar.classList.remove('hidden');
  };
  const startPlacingDeco = (id: DecoId, keepMoveMode = false) => {
    placingDeco = id;
    if (keepMoveMode) decoMoveMode = true;
    const p = getDecoPos(id);
    placingCursorX = p.x;
    placingCursorY = p.y;
    showModal(null);
    syncDecoBar();
  };
  const placeHeldDeco = (nxRaw: number, nyRaw: number) => {
    if (!placingDeco) return;
    const id = placingDeco;
    const nx = Math.max(WORLD_MIN_X + 45, Math.min(WORLD_MAX_X - 45, Math.round(nxRaw)));
    const ny = Math.max(250, Math.min(1190, Math.round(nyRaw)));
    if (!state.decoPositions) state.decoPositions = {};
    state.decoPositions[id] = { x: nx, y: ny };
    const def = DECORATIONS.find((d) => d.id === id);
    const title = def ? (state.lang === 'au' ? def.titleAu : state.lang === 'en' ? def.titleEn : def.titleTr) : id;
    placingDeco = null;
    syncDecoBar();
    saveState(state);
    playNote(783.99, 0.16);
    spawnBurst(nx, ny, '#facc15', 14, title);
    showToast(
      decoMoveMode
        ? tr(`${title} taşındı! Başka dekorasyon da taşıyabilirsin.`, `${title} moved! Move another or tap Done.`)
        : tr(`${title} yerleştirildi! İstediğin zaman tekrar taşıyabilirsin.`, `${title} placed! Tap or drag anytime to move.`),
    );
  };
  let lastTractorNoteLevel = 1;
  let lastTractorHarvested = 0;

  let truckAnimT = 0;
  let truckAnimActive = false;
  let tractorAnimT = 0;
  let tractorAnimActive = false;
  let tractorSparkleCooldown = 0;
  let shipAnimT = 0;
  let shipAnimActive = false;

  const particles: Particle[] = [];
  const sickleTrail: TrailPoint[] = [];
  const animalAgents = createFarmAnimalAgents(ANIMAL_RECTS);
  const petAgents: PetAgent[] = [];

  const syncSpawnedCompanions = () => {
    animalAgents.splice(0, animalAgents.length, ...createFarmAnimalAgents(ANIMAL_RECTS));
    for (const aId of ['chicken', 'cow', 'pig', 'lamb', 'sheep', 'goat'] as AnimalId[]) {
      const extra = state.animalExtras[aId] ?? 0;
      for (let i = 0; i < extra; i++) {
        addFarmAnimalAgent(animalAgents, aId, ANIMAL_RECTS[aId]);
      }
    }
    petAgents.length = 0;
    let seed = 1;
    for (const def of PET_DEFS) {
      const cnt = state.pets[def.id] ?? 0;
      for (let i = 0; i < cnt; i++) {
        petAgents.push(createPetAgent(def.id, def.bounds, seed++));
      }
    }
  };
  syncSpawnedCompanions();

  const tr = <T>(trVal: T, enVal: T, auVal?: T): T =>
    state.lang === 'au' ? (auVal ?? enVal) : state.lang === 'en' ? enVal : trVal;
  const goodName = (id: GoodId): string =>
    state.lang === 'au' ? GOODS[id].nameAu : state.lang === 'en' ? GOODS[id].nameEn : GOODS[id].nameTr;
  const animalTitle = (def: AnimalDef): string =>
    state.lang === 'au' ? def.titleAu : state.lang === 'en' ? def.titleEn : def.titleTr;
  const bakeryTitle = (def: BakeryDef): string =>
    state.lang === 'au' ? def.titleAu : state.lang === 'en' ? def.titleEn : def.titleTr;
  const stationTitle = (def: StationDef): string =>
    state.lang === 'au' ? def.titleAu : state.lang === 'en' ? def.titleEn : def.titleTr;

  const stage = document.createElement('div');
  stage.className = 'fh-stage';

  const canvas = document.createElement('canvas');
  canvas.className = 'fh-canvas';
  const ctx = canvas.getContext('2d')!;
  const textures = farmTextures(ctx);

  // Start Screen Overlay (just like Fun-Craft!)
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fh-start-overlay';

  const startTop = document.createElement('div');
  startTop.className = 'fh-start-top';
  const startLogo = document.createElement('img');
  startLogo.className = 'fh-start-logo';
  startLogo.src = './fun-hay-icon.svg';
  startLogo.alt = 'Fun-Hay Logo';
  const startTitle = document.createElement('h1');
  startTitle.className = 'fh-start-title';
  startTitle.textContent = 'Fun-Hay';
  const startTopRow = document.createElement('div');
  startTopRow.className = 'fh-start-title-row';
  startTopRow.append(startLogo, startTitle);
  const startSub = document.createElement('div');
  startSub.className = 'fh-start-sub';
  startTop.append(startTopRow, startSub);

  const startDock = document.createElement('div');
  startDock.className = 'fh-start-dock';

  const startNameInput = document.createElement('input');
  startNameInput.type = 'text';
  startNameInput.className = 'fh-name-input';
  startNameInput.maxLength = 28;
  startNameInput.value = state.farmName;
  startNameInput.addEventListener('input', () => {
    const val = startNameInput.value.trim();
    if (val.length > 0) {
      state.farmName = val.slice(0, 28);
      saveState(state);
      syncHud();
    }
  });

  const startLangRow = document.createElement('div');
  startLangRow.className = 'fh-start-row';
  const startBtnTr = document.createElement('button');
  startBtnTr.type = 'button';
  startBtnTr.className = 'fh-lang-btn';
  startBtnTr.textContent = '🇹🇷 TR';
  const startBtnEn = document.createElement('button');
  startBtnEn.type = 'button';
  startBtnEn.className = 'fh-lang-btn';
  startBtnEn.textContent = '🇬🇧 EN';
  const startBtnAu = document.createElement('button');
  startBtnAu.type = 'button';
  startBtnAu.className = 'fh-lang-btn';
  startBtnAu.textContent = '🇦🇺 AV';

  const startPlayBtn = document.createElement('button');
  startPlayBtn.type = 'button';
  startPlayBtn.className = 'fh-start-play-btn';

  const startResetBtn = document.createElement('button');
  startResetBtn.type = 'button';
  startResetBtn.className = 'fh-btn-red';
  startResetBtn.addEventListener('click', () => {
    openModal = 'resetConfirm';
    modalBackdrop.classList.remove('hidden');
    renderModalContent();
  });

  const startSettingsBtn = document.createElement('button');
  startSettingsBtn.type = 'button';
  startSettingsBtn.className = 'fh-wood-btn fh-start-settings-btn';
  startSettingsBtn.addEventListener('click', () => {
    openModal = 'settings';
    modalBackdrop.classList.remove('hidden');
    renderModalContent();
  });

  startLangRow.append(startBtnTr, startBtnEn, startBtnAu);
  startDock.append(startNameInput, startLangRow, startPlayBtn, startSettingsBtn, startResetBtn);
  startOverlay.append(startTop, startDock);

  // Gameplay Top HUD
  const topHud = document.createElement('div');
  topHud.className = 'fh-top-hud';

  const starBadge = document.createElement('button');
  starBadge.type = 'button';
  starBadge.className = 'fh-star-badge';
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

  const mkHudBtn = (modal: ModalKind) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fh-wood-btn';
    b.addEventListener('click', () => showModal(modal));
    return b;
  };
  const btnBarn = mkHudBtn('barn');
  const btnOrders = mkHudBtn('orders');
  const btnBakery = mkHudBtn('bakery');
  const btnShop = mkHudBtn('shop');

  const btnSettings = mkHudBtn('settings');

  const btnMenu = document.createElement('button');
  btnMenu.type = 'button';
  btnMenu.className = 'fh-wood-btn';
  btnMenu.addEventListener('click', () => {
    isPlaying = false;
    showModal(null);
    syncHud();
  });

  const btnReset = document.createElement('button');
  btnReset.type = 'button';
  btnReset.className = 'fh-btn-red';
  btnReset.addEventListener('click', () => showModal('resetConfirm'));

  topHud.append(starBadge, coinPill, diamondPill, btnBarn, btnOrders, btnBakery, btnShop, btnSettings, btnMenu, btnReset);

  // Camera zoom controls
  const zoomControls = document.createElement('div');
  zoomControls.className = 'fh-zoom-controls';
  const zoomInBtn = document.createElement('button');
  zoomInBtn.type = 'button';
  zoomInBtn.className = 'fh-zoom-btn';
  zoomInBtn.textContent = '+';
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.type = 'button';
  zoomOutBtn.className = 'fh-zoom-btn';
  zoomOutBtn.textContent = '-';
  const zoomFitBtn = document.createElement('button');
  zoomFitBtn.type = 'button';
  zoomFitBtn.className = 'fh-zoom-btn';
  zoomControls.append(zoomInBtn, zoomOutBtn, zoomFitBtn);

  const decoMoveBtn = document.createElement('button');
  decoMoveBtn.type = 'button';
  decoMoveBtn.className = 'fh-deco-move-btn hidden';
  decoMoveBtn.textContent = 'Dekor Taşı';
  decoMoveBtn.addEventListener('click', () => {
    if (decoMoveMode || placingDeco) {
      decoMoveMode = false;
      placingDeco = null;
    } else {
      decoMoveMode = true;
      showModal(null);
    }
    playNote(523.25, 0.1);
    syncDecoBar();
  });

  const marketBtn = document.createElement('button');
  marketBtn.type = 'button';
  marketBtn.className = 'fh-market-btn';
  marketBtn.textContent = 'Market';
  marketBtn.addEventListener('click', () => showModal('market'));

  // Modal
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
  modalHeader.append(modalTitle, modalClose);
  const modalBody = document.createElement('div');
  modalBody.className = 'fh-modal-body';
  modalCard.append(modalHeader, modalBody);
  modalBackdrop.appendChild(modalCard);

  modalClose.addEventListener('click', () => showModal(null));
  modalBackdrop.addEventListener('pointerdown', (e) => {
    if (e.target === modalBackdrop) showModal(null);
  });

  stage.append(canvas, startOverlay, topHud, decoPlaceBar, zoomControls, decoMoveBtn, marketBtn, modalBackdrop);
  container.appendChild(stage);

  // Pan & Zoom Camera state
  let dpr = 1;
  let screenW = 1200;
  let screenH = 720;
  let camX = 1120;
  let camY = 630;
  let camZoom = 0.85;
  let minZoom = 0.35;
  const maxZoom = 1.45;
  let initializedView = false;

  const clampCamera = () => {
    const halfW = screenW / (2 * camZoom);
    const halfH = screenH / (2 * camZoom);
    if (halfW * 2 >= WORLD_W) {
      camX = WORLD_CENTER_X;
    } else {
      camX = Math.max(WORLD_MIN_X + halfW, Math.min(WORLD_MAX_X - halfW, camX));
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

    const fitZoom = Math.min(screenW / WORLD_W, screenH / VH);
    minZoom = Math.max(0.24, fitZoom * 0.94);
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
  const handleBeforeUnload = () => saveState(state);
  window.addEventListener('beforeunload', handleBeforeUnload);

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
    camZoom = Math.min(screenW / WORLD_W, screenH / VH);
    camX = WORLD_CENTER_X;
    camY = VH / 2;
    clampCamera();
  });

  const onWheel = (e: WheelEvent) => {
    if (!isPlaying || openModal !== null) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoom(camZoom * factor);
  };
  canvas.addEventListener('wheel', onWheel, { passive: false });

  const showToast = (_msg: string) => {
    // Top notes intentionally disabled per user preference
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
      spawnBurst(camX, camY - 120, '#facc15', 14, tr(`Seviye ${state.level}! +30 Altın`, `Level ${state.level}! +30 Coins`));
      const newlyUnlocked = CROPS.filter((c) => c.unlockLevel === state.level);
      if (newlyUnlocked.length > 0) {
        const names = newlyUnlocked.map((c) => goodName(c.id)).join(', ');
        showToast(
          tr(
            `Seviye ${state.level}! +30 Altın, +1 Elmas! Yeni sebze açıldı: ${names} (Traktör de hazır!)`,
            `Level ${state.level}! +30 Coins & +1 Diamond! Unlocked: ${names} (Tractor ready!)`,
          ),
        );
      } else {
        showToast(
          tr(
            `Tebrikler! Seviye ${state.level} oldun! +30 Altın, +1 Elmas kazandın! (Traktör hazır!)`,
            `Congrats! Level ${state.level}! +30 Coins & +1 Diamond! (Tractor ready!)`,
          ),
        );
      }
    }
  };

  const syncHud = () => {
    const need = xpNeedForLevel(state.level);

    // Visibility of start screen vs gameplay HUD
    startOverlay.classList.toggle('hidden', isPlaying);
    topHud.classList.toggle('hidden', !isPlaying);
    zoomControls.classList.toggle('hidden', !isPlaying);
    marketBtn.classList.toggle('hidden', !isPlaying);
    decoMoveBtn.classList.toggle('hidden', !isPlaying || state.decorations.length === 0);
    decoMoveBtn.textContent = tr('Dekor Taşı', 'Move Deco');
    decoMoveBtn.classList.toggle('active', decoMoveMode);
    if (!isPlaying && (decoMoveMode || placingDeco)) {
      decoMoveMode = false;
      placingDeco = null;
      syncDecoBar();
    }
    stage.classList.toggle('fh-realistic', state.graphicsMode === 'real');
    stage.classList.toggle('fh-charcoal', state.graphicsMode === 'charcoal');
    const curDim: FarmDimension = state.dimension ?? '2d';
    stage.classList.remove('fh-dim-1d', 'fh-dim-2d', 'fh-dim-3d', 'fh-dim-4d');
    stage.classList.add(`fh-dim-${curDim}`);

    startSub.textContent = state.farmName;
    startNameInput.placeholder = tr('Çiftliğine isim ver...', 'Name your farm...', 'Name your station, mate...');
    if (document.activeElement !== startNameInput) {
      startNameInput.value = state.farmName;
    }
    startBtnTr.classList.toggle('active', state.lang === 'tr');
    startBtnEn.classList.toggle('active', state.lang === 'en');
    startBtnAu.classList.toggle('active', state.lang === 'au');
    startPlayBtn.textContent = tr('OYNA', 'PLAY', 'PLAY, MATE!');
    startSettingsBtn.textContent = tr('Ayarlar', 'Settings', 'Settings');
    startResetBtn.textContent = tr('Sıfırla (Hesabı Sil)', 'Reset (Delete Account)', 'Reset Account');

    starBadge.title = tr('Çiftliğine isim ver veya ismini değiştir', 'Name or rename your farm', 'Name or rename your station');
    starCircle.textContent = String(state.level);
    farmNameEl.textContent = state.farmName;
    xpLabel.textContent = `XP ${state.xp}/${need}`;
    xpFill.style.width = `${Math.min(100, Math.round((state.xp / need) * 100))}%`;
    coinPill.textContent = tr(`Altın: ${state.coins}`, `Coins: ${state.coins}`, `Gold: ${state.coins}`);
    diamondPill.textContent = tr(`Elmas: ${state.diamonds}`, `Diamonds: ${state.diamonds}`, `Gems: ${state.diamonds}`);

    btnBarn.textContent = tr('Ambar', 'Barn', 'Shed');
    btnOrders.textContent = tr('Siparişler', 'Orders', 'Trucking');
    btnBakery.textContent = tr('Fırın', 'Bakery', 'Outback Bakery');
    btnShop.textContent = tr('Tezgah', 'Shop', 'Farm Shop');
    btnSettings.textContent = tr('Ayarlar', 'Settings', 'Settings');
    btnMenu.textContent = tr('Menü', 'Menu', 'Menu');
    btnReset.textContent = tr('Sıfırla', 'Reset', 'Reset');
    modalClose.textContent = tr('Kapat', 'Close', 'Close');
    marketBtn.textContent = 'Market';

    zoomFitBtn.textContent = tr('Tam', 'Full', 'Wide View');
    zoomFitBtn.title = tr('Tüm Çiftliği Gör', 'View Whole Farm', 'See the Whole Station');
    zoomInBtn.title = tr('Yakınlaştır', 'Zoom In', 'Zoom In');
    zoomOutBtn.title = tr('Uzaklaştır', 'Zoom Out', 'Zoom Out');
  };

  const setLang = (next: FarmLang) => {
    state.lang = next;
    saveState(state);
    syncHud();
    if (openModal !== null) renderModalContent();
    showToast(tr('Dil Türkçe olarak ayarlandı!', 'Language switched to English!', "G'day mate! Aussie mode on!"));
  };

  startBtnTr.addEventListener('click', () => setLang('tr'));
  startBtnEn.addEventListener('click', () => setLang('en'));
  startBtnAu.addEventListener('click', () => setLang('au'));
  startPlayBtn.addEventListener('click', () => {
    const typed = startNameInput.value.trim();
    if (typed.length > 0) {
      state.farmName = typed.slice(0, 28);
      saveState(state);
    }
    isPlaying = true;
    playNote(523.25, 0.22);
    syncHud();
    showToast(
      tr(
        'Büyük çiftliğine hoş geldin! Sürükleyerek gez, tarlaya ek, gölette balık tut!',
        'Welcome to your big farm! Drag to explore, plant fields, and fish in the pond!',
        "G'day mate! Welcome to your Aussie station! Drag to explore, sow crops, and catch barramundi!",
      ),
    );
  });

  const plantPlot = (idx: number, seedId: CropId, quiet = false): boolean => {
    const plot = state.plots[idx];
    if (plot.crop !== null) return false;
    const def = getCropDef(seedId);
    if (state.level < def.unlockLevel) {
      if (!quiet) {
        showToast(
          tr(
            `${goodName(def.id)} açmak için Seviye ${def.unlockLevel}${trLevelSuffix(def.unlockLevel)} geçmelisin!`,
            `Reach Level ${def.unlockLevel} to unlock ${def.nameEn}!`,
          ),
        );
      }
      return false;
    }
    const now = Date.now();
    plot.crop = def.id;
    plot.plantedAt = now;
    plot.readyAt = now + def.growMs;
    const r = getPlotRect(idx);
    spawnBurst(r.x + r.w / 2, r.y + r.h / 2, '#4ade80', 6);
    if (!quiet) {
      playNote(392.0, 0.12);
      showToast(tr(`${goodName(def.id)} ekildi!`, `${goodName(def.id)} planted!`));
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
    spawnBurst(r.x + r.w / 2, r.y + r.h / 2, '#fde047', 8, `+${def.yieldCount} ${goodName(def.id)}`);
    if (!quiet) {
      playNote(523.25, 0.18);
      showToast(tr(`+${def.yieldCount} ${def.nameTr} toplandı!`, `Harvested +${def.yieldCount} ${def.nameEn}!`));
    }
    syncHud();
    return true;
  };

  const triggerTractorSweep = () => {
    if (state.tractorUsedAtLevel >= state.level) {
      const nextLv = state.level + 1;
      showToast(
        tr(
          `Traktör her seviyede 1 kez kullanılabilir! Seviye ${nextLv}${trLevelSuffix(nextLv)} geçince tekrar basabilirsin.`,
          `Tractor can be used once per level! Reach Level ${nextLv} to use it again.`,
        ),
      );
      return;
    }
    const usedLevel = state.level;
    state.tractorUsedAtLevel = usedLevel;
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
    saveState(state);
    syncHud();
    lastTractorNoteLevel = usedLevel;
    lastTractorHarvested = harvested;
    showModal('tractorHelp');
  };

  const handleAnimalTap = (id: AnimalId) => {
    const def = ANIMALS.find((a) => a.id === id)!;
    const slot = state.animals[id];
    const r = ANIMAL_RECTS[id];
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const now = Date.now();
    const title = animalTitle(def);

    if (!slot.unlocked) {
      if (state.coins < def.unlockCost) {
        showToast(tr(`${title} açmak için ${def.unlockCost} Altın biriktir!`, `Save ${def.unlockCost} Coins to unlock ${title}!`));
        return;
      }
      state.coins -= def.unlockCost;
      slot.unlocked = true;
      playNote(523.25, 0.24);
      spawnBurst(cx, cy, '#facc15', 14, tr(`${title} Açıldı!`, `${title} Unlocked!`));
      showToast(tr(`${title} çiftliğine eklendi!`, `${title} added to your farm!`));
      saveState(state);
      syncHud();
      return;
    }

    if (slot.readyAt === 0) {
      const feedName = goodName(def.feedGood);
      if (state.barn[def.feedGood] < def.feedCount) {
        showToast(tr(`Beslemek için ${def.feedCount} ${feedName} yetiştir!`, `Grow ${def.feedCount} ${feedName} to feed!`));
        return;
      }
      state.barn[def.feedGood] -= def.feedCount;
      slot.startedAt = now;
      slot.readyAt = now + def.durationMs;
      playNote(440.0, 0.16);
      spawnBurst(cx, cy, '#4ade80', 8, `-${def.feedCount} ${feedName}`);
      showToast(tr(`${title} beslendi! ${Math.round(def.durationMs / 1000)} sn sonra hazır!`, `${title} fed! Ready in ${Math.round(def.durationMs / 1000)}s!`));
      saveState(state);
      syncHud();
      return;
    }

    if (now >= slot.readyAt) {
      const prodName = goodName(def.productGood);
      state.barn[def.productGood] += def.yieldCount;
      addXp(def.xp);
      slot.startedAt = 0;
      slot.readyAt = 0;
      playNote(659.25, 0.22);
      spawnBurst(cx, cy, '#fde047', 12, `+${def.yieldCount} ${prodName}`);
      showToast(tr(`+${def.yieldCount} ${prodName} toplandı!`, `Collected +${def.yieldCount} ${prodName}!`));
      saveState(state);
      syncHud();
      return;
    }

    const rem = Math.ceil((slot.readyAt - now) / 1000);
    showToast(tr(`${title}: ürün hazırlanıyor (${rem} sn kaldı)!`, `${title}: preparing (${rem}s left)!`));
  };

  const handlePondTap = () => {
    const now = Date.now();
    const cx = RECT_POND.x + RECT_POND.w / 2;
    const cy = RECT_POND.y + RECT_POND.h / 2;

    if (state.pond.readyAt === 0) {
      const wheatName = goodName('wheat');
      if (state.barn.wheat < 1) {
        showToast(tr(`Balık tutmak için 1 ${wheatName} gerekli!`, `Need 1 ${wheatName} to go fishing!`));
        return;
      }
      state.barn.wheat -= 1;
      state.pond.startedAt = now;
      state.pond.readyAt = now + POND_DURATION_MS;
      playNote(493.88, 0.16);
      spawnBurst(cx, cy, '#38bdf8', 10, tr('Olta atıldı!', 'Line cast!'));
      showToast(tr('Olta atıldı! 6 sn sonra balıklar hazır!', 'Line cast! Fish ready in 6s!'));
      saveState(state);
      syncHud();
      return;
    }

    if (now >= state.pond.readyAt) {
      const fishName = goodName('fish');
      state.barn.fish += POND_YIELD_COUNT;
      addXp(POND_XP);
      state.pond.startedAt = 0;
      state.pond.readyAt = 0;
      playNote(659.25, 0.22);
      spawnBurst(cx, cy, '#fde047', 12, `+${POND_YIELD_COUNT} ${fishName}`);
      showToast(tr(`+${POND_YIELD_COUNT} ${fishName} yakalandı!`, `Caught +${POND_YIELD_COUNT} ${fishName}!`));
      saveState(state);
      syncHud();
      return;
    }

    const rem = Math.max(1, Math.ceil((state.pond.readyAt - now) / 1000));
    showToast(tr(`Balıklar oltaya geliyor... ${rem} sn kaldı!`, `Reeling in fish... ${rem}s left!`));
  };

  const handleWellTap = () => {
    const now = Date.now();
    const cx = RECT_WELL.x + RECT_WELL.w / 2;
    const cy = RECT_WELL.y + RECT_WELL.h / 2;

    if (!state.well.unlocked) {
      if (state.coins < WELL_UNLOCK_COST) {
        showToast(tr('Su Kuyusu açmak için 100 Altın biriktir!', 'Save 100 Coins to unlock Water Well!', 'Save 100 Gold to unlock Bush Well!'));
        return;
      }
      state.coins -= WELL_UNLOCK_COST;
      state.well.unlocked = true;
      playNote(587.33, 0.24);
      spawnBurst(cx, cy, '#38bdf8', 14, tr('Su Kuyusu Açıldı!', 'Water Well Unlocked!', 'Bush Well Unlocked!'));
      showToast(
        tr(
          'Su Kuyusu açıldı! Kuyuya basarak taze su çekebilirsin!',
          'Water Well unlocked! Tap the well to draw fresh water!',
          'Bush Well unlocked! Tap it to draw spring water!',
        ),
      );
      saveState(state);
      syncHud();
      return;
    }

    if (now >= state.well.readyAt) {
      const waterName = goodName('water');
      state.barn.water += WELL_YIELD_COUNT;
      addXp(WELL_XP);
      state.well.startedAt = now;
      state.well.readyAt = now + WELL_COOLDOWN_MS;
      playNote(698.46, 0.2);
      spawnBurst(cx, cy - 12, '#38bdf8', 14, `+${WELL_YIELD_COUNT} ${waterName}`);
      showToast(
        tr(
          `+${WELL_YIELD_COUNT} ${waterName} çekildi! Satış tezgahında satabilirsin!`,
          `Drew +${WELL_YIELD_COUNT} ${waterName}! Sell it at the Shop!`,
          `Grabbed +${WELL_YIELD_COUNT} ${waterName}, mate!`,
        ),
      );
      saveState(state);
      syncHud();
      return;
    }

    const rem = Math.max(1, Math.ceil((state.well.readyAt - now) / 1000));
    showToast(tr(`Kuyu doluyor... ${rem} sn kaldı!`, `Well refilling... ${rem}s left!`, `Well refilling... ${rem}s left, mate!`));
  };

  const renderModalContent = () => {
    if (!openModal) return;
    modalBody.innerHTML = '';

    if (openModal === 'resetConfirm') {
      modalTitle.textContent = tr('Hesabı Sil / Sıfırla', 'Delete Account / Reset');
      const box = document.createElement('div');
      box.className = 'fh-helper-note';

      const wTitle = document.createElement('div');
      wTitle.className = 'fh-helper-note-title';
      wTitle.textContent = tr('Hesabın ve Tüm Verilerin Silinecek!', 'Your Account Will Be Permanently Deleted!');

      const wBody = document.createElement('div');
      wBody.className = 'fh-helper-note-body';
      wBody.textContent = tr(
        `"${state.farmName}" çiftliğindeki altın, elmas, seviye, hayvanlar, binalar ve tüm ürünlerin silinip sıfırdan başlanacak. Emin misin?`,
        `All coins, diamonds, level, animals, buildings and goods for "${state.farmName}" will be permanently deleted. Are you sure?`,
      );

      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.gap = '10px';

      const confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'fh-btn-red';
      confirmBtn.style.flex = '1';
      confirmBtn.textContent = tr('Evet, Hesabımı Sil', 'Yes, Delete Account');
      confirmBtn.addEventListener('click', () => {
        const keepLang = state.lang;
        try {
          localStorage.removeItem(SAVE_KEY);
        } catch {
          // ignore storage errors
        }
        state = createDefaultState();
        state.lang = keepLang;
        syncSpawnedCompanions();
        saveState(state);
        isPlaying = false;
        showModal(null);
        syncHud();
        playNote(329.63, 0.22);
      });

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'fh-btn-green';
      cancelBtn.textContent = tr('Vazgeç', 'Cancel');
      cancelBtn.addEventListener('click', () => showModal(null));

      row.append(cancelBtn, confirmBtn);
      box.append(wTitle, wBody, row);
      modalBody.appendChild(box);
      return;
    }

    if (openModal === 'settings') {
      modalTitle.textContent = tr('Ayarlar', 'Settings', 'Settings');
      const wrap = document.createElement('div');
      wrap.className = 'fh-settings-grid';

      // 1. Farm name row
      const nameCard = document.createElement('div');
      nameCard.className = 'fh-settings-card';
      const nameLbl = document.createElement('div');
      nameLbl.className = 'fh-settings-label';
      nameLbl.textContent = tr('Çiftlik İsmi', 'Farm Name', 'Station Name');
      const nameForm = document.createElement('form');
      nameForm.className = 'fh-settings-inline';
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'fh-name-input';
      nameInput.maxLength = 28;
      nameInput.value = state.farmName;
      nameInput.placeholder = tr('Çiftlik ismi...', 'Farm name...', 'Station name...');
      const nameSave = document.createElement('button');
      nameSave.type = 'submit';
      nameSave.className = 'fh-btn-green';
      nameSave.textContent = tr('Kaydet', 'Save', 'Save');
      nameForm.append(nameInput, nameSave);
      nameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cleaned = nameInput.value.trim();
        if (!cleaned) return;
        state.farmName = cleaned.slice(0, 28);
        saveState(state);
        syncHud();
        playNote(659.25, 0.18);
        showToast(tr(`Çiftlik adı: ${state.farmName}`, `Farm name: ${state.farmName}`, `Station name: ${state.farmName}`));
      });
      nameCard.append(nameLbl, nameForm);

      // 2. Language selector
      const langCard = document.createElement('div');
      langCard.className = 'fh-settings-card';
      const langLbl = document.createElement('div');
      langLbl.className = 'fh-settings-label';
      langLbl.textContent = tr('Dil', 'Language', 'Language');
      const langRow = document.createElement('div');
      langRow.className = 'fh-settings-btn-row';
      const langs: Array<{ id: FarmLang; label: string }> = [
        { id: 'tr', label: 'Türkçe' },
        { id: 'en', label: 'English' },
        { id: 'au', label: 'Avustralya' },
      ];
      for (const l of langs) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `fh-settings-chip ${state.lang === l.id ? 'active' : ''}`;
        b.textContent = l.label;
        b.addEventListener('click', () => setLang(l.id));
        langRow.appendChild(b);
      }
      langCard.append(langLbl, langRow);

      // 3. Sound toggle + test sound button
      const soundCard = document.createElement('div');
      soundCard.className = 'fh-settings-card';
      const soundLbl = document.createElement('div');
      soundLbl.className = 'fh-settings-label';
      soundLbl.textContent = tr('Ses', 'Sound', 'Sound');
      const soundRow = document.createElement('div');
      soundRow.className = 'fh-settings-btn-row';
      const soundToggle = document.createElement('button');
      soundToggle.type = 'button';
      const sOn = state.soundEnabled !== false;
      soundToggle.className = `fh-settings-chip ${sOn ? 'active' : ''}`;
      soundToggle.textContent = sOn
        ? tr('Ses: Açık', 'Sound: On', 'Sound: On')
        : tr('Ses: Kapalı', 'Sound: Off', 'Sound: Off');
      soundToggle.addEventListener('click', () => {
        state.soundEnabled = !(state.soundEnabled !== false);
        saveState(state);
        if (state.soundEnabled) rawPlayNote(659.25, 0.16);
        renderModalContent();
      });
      const soundTest = document.createElement('button');
      soundTest.type = 'button';
      soundTest.className = 'fh-wood-btn';
      soundTest.textContent = tr('Sesi Dene', 'Test Sound', 'Test Sound');
      soundTest.addEventListener('click', () => {
        rawPlayNote(523.25, 0.12);
        window.setTimeout(() => rawPlayNote(659.25, 0.16), 120);
      });
      soundRow.append(soundToggle, soundTest);
      soundCard.append(soundLbl, soundRow);

      // 4. Season selector
      const seasonCard = document.createElement('div');
      seasonCard.className = 'fh-settings-card';
      const seasonLbl = document.createElement('div');
      seasonLbl.className = 'fh-settings-label';
      seasonLbl.textContent = tr('Mevsim', 'Season', 'Season');
      const seasonRow = document.createElement('div');
      seasonRow.className = 'fh-settings-btn-row';
      const seasons: Array<{ id: FarmSeason; tr: string; en: string }> = [
        { id: 'spring', tr: 'İlkbahar', en: 'Spring' },
        { id: 'summer', tr: 'Yaz', en: 'Summer' },
        { id: 'autumn', tr: 'Sonbahar', en: 'Autumn' },
        { id: 'winter', tr: 'Kış', en: 'Winter' },
      ];
      const curSeason: FarmSeason = state.season ?? 'spring';
      for (const s of seasons) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `fh-settings-chip ${curSeason === s.id ? 'active' : ''}`;
        b.textContent = tr(s.tr, s.en, s.en);
        b.addEventListener('click', () => {
          state.season = s.id;
          saveState(state);
          playNote(587.33, 0.12);
          renderModalContent();
        });
        seasonRow.appendChild(b);
      }
      seasonCard.append(seasonLbl, seasonRow);

      // 5. Particle effects toggle
      const fxCard = document.createElement('div');
      fxCard.className = 'fh-settings-card';
      const fxLbl = document.createElement('div');
      fxLbl.className = 'fh-settings-label';
      fxLbl.textContent = tr('Efektler', 'Effects', 'Effects');
      const fxRow = document.createElement('div');
      fxRow.className = 'fh-settings-btn-row';
      const fxToggle = document.createElement('button');
      fxToggle.type = 'button';
      const fxOn = state.effectsEnabled !== false;
      fxToggle.className = `fh-settings-chip ${fxOn ? 'active' : ''}`;
      fxToggle.textContent = fxOn
        ? tr('Efektler: Açık', 'Effects: On', 'Effects: On')
        : tr('Efektler: Kapalı', 'Effects: Off', 'Effects: Off');
      fxToggle.addEventListener('click', () => {
        state.effectsEnabled = !(state.effectsEnabled !== false);
        saveState(state);
        playNote(523.25, 0.1);
        renderModalContent();
      });
      fxRow.appendChild(fxToggle);
      fxCard.append(fxLbl, fxRow);

      // 6. Realism / Graphics mode (Çizgi Film vs Gerçek)
      const gfxCard = document.createElement('div');
      gfxCard.className = 'fh-settings-card';
      const gfxLbl = document.createElement('div');
      gfxLbl.className = 'fh-settings-label';
      gfxLbl.textContent = tr('Gerçekçilik', 'Realism', 'Realism');
      const gfxRow = document.createElement('div');
      gfxRow.className = 'fh-settings-btn-row';
      const modes: Array<{ id: FarmGraphicsMode; tr: string; en: string }> = [
        { id: 'cartoon', tr: 'Çizgi Film', en: 'Cartoon' },
        { id: 'real', tr: 'Gerçek', en: 'Realistic' },
        { id: 'charcoal', tr: 'Kara Boya', en: 'Charcoal' },
      ];
      const curMode: FarmGraphicsMode =
        state.graphicsMode === 'real' || state.graphicsMode === 'charcoal'
          ? state.graphicsMode
          : 'cartoon';
      for (const m of modes) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `fh-settings-chip ${curMode === m.id ? 'active' : ''}`;
        b.textContent = tr(m.tr, m.en, m.en);
        b.addEventListener('click', () => {
          state.graphicsMode = m.id;
          saveState(state);
          syncHud();
          playNote(m.id === 'real' ? 659.25 : m.id === 'charcoal' ? 440 : 523.25, 0.14);
          showToast(
            m.id === 'real'
              ? tr('Gerçek görünüm açıldı!', 'Realistic look enabled!', 'Realistic look enabled!')
              : m.id === 'charcoal'
                ? tr('Kara boya görünümü açıldı!', 'Charcoal look enabled!', 'Charcoal look enabled!')
                : tr('Çizgi film görünümü açıldı!', 'Cartoon look enabled!', 'Cartoon look enabled!'),
          );
          renderModalContent();
        });
        gfxRow.appendChild(b);
      }
      gfxCard.append(gfxLbl, gfxRow);

      // 7. Dimension mode (1D / 2D / 3D / 4D)
      const dimCard = document.createElement('div');
      dimCard.className = 'fh-settings-card';
      const dimLbl = document.createElement('div');
      dimLbl.className = 'fh-settings-label';
      dimLbl.textContent = tr('Boyut', 'Dimension', 'Dimension');
      const dimRow = document.createElement('div');
      dimRow.className = 'fh-settings-btn-row';
      const dims: Array<{ id: FarmDimension; label: string }> = [
        { id: '1d', label: '1D' },
        { id: '2d', label: '2D' },
        { id: '3d', label: '3D' },
        { id: '4d', label: '4D' },
      ];
      const curDim: FarmDimension = state.dimension ?? '2d';
      for (const d of dims) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `fh-settings-chip ${curDim === d.id ? 'active' : ''}`;
        b.textContent = d.label;
        b.addEventListener('click', () => {
          state.dimension = d.id;
          saveState(state);
          syncHud();
          playNote(d.id === '4d' ? 880 : d.id === '3d' ? 659.25 : d.id === '1d' ? 392 : 523.25, 0.14);
          showToast(tr(`Boyut: ${d.label}`, `Dimension: ${d.label}`, `Dimension: ${d.label}`));
          renderModalContent();
        });
        dimRow.appendChild(b);
      }
      dimCard.append(dimLbl, dimRow);

      wrap.append(nameCard, langCard, soundCard, seasonCard, gfxCard, dimCard, fxCard);
      modalBody.appendChild(wrap);
      return;
    }

    if (openModal === 'tom') {
      const now = Date.now();
      const cooldownUntil = state.tomCooldownUntil ?? 0;
      const remMs = Math.max(0, cooldownUntil - now);
      modalTitle.textContent = tr('Yardımcı Tom', 'Helper Tom', 'Helper Tom');

      if (remMs > 0) {
        const remSec = Math.ceil(remMs / 1000);
        const mm = Math.floor(remSec / 60);
        const ss = String(remSec % 60).padStart(2, '0');
        const restCard = document.createElement('div');
        restCard.className = 'fh-crate-card fh-tom-rest-card';
        const rTitle = document.createElement('div');
        rTitle.className = 'fh-crate-title';
        rTitle.textContent = tr('Tom Şu An Dinleniyor', 'Tom Is Resting', 'Tom Is Resting');
        const rTime = document.createElement('div');
        rTime.className = 'fh-tom-timer';
        rTime.textContent = `${mm}:${ss}`;
        const rSub = document.createElement('div');
        rSub.className = 'fh-crate-sub';
        rSub.textContent = tr(
          'Bir şey getirdikten sonra 5 dakika dinlenir. Süre bitince tekrar isteyebilirsin!',
          'After bringing an item, Tom rests for 5 minutes before the next request.',
        );
        restCard.append(rTitle, rTime, rSub);
        modalBody.appendChild(restCard);
        return;
      }

      const topBar = document.createElement('div');
      topBar.className = 'fh-tom-controls';

      const pickedInfo = document.createElement('div');
      pickedInfo.className = 'fh-tom-picked';
      const pickedPrev = createItemPreview(tomSelectedGood);
      const pickedText = document.createElement('div');
      pickedText.innerHTML = `<strong>${goodName(tomSelectedGood)}</strong><small>${tr('Seçilen ürün', 'Selected item')}</small>`;
      pickedInfo.append(pickedPrev, pickedText);

      const qtyRow = document.createElement('div');
      qtyRow.className = 'fh-tom-qty-row';
      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'fh-wood-btn';
      minusBtn.textContent = '-';
      const qtyNum = document.createElement('span');
      qtyNum.className = 'fh-tom-qty-num';
      qtyNum.textContent = String(tomSelectedQty);
      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'fh-wood-btn';
      plusBtn.textContent = '+';
      minusBtn.addEventListener('click', () => {
        tomSelectedQty = Math.max(1, tomSelectedQty - 1);
        renderModalContent();
      });
      plusBtn.addEventListener('click', () => {
        tomSelectedQty = Math.min(9, tomSelectedQty + 1);
        renderModalContent();
      });
      qtyRow.append(minusBtn, qtyNum, plusBtn);

      for (const preset of [1, 3, 5, 9]) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `fh-settings-chip ${tomSelectedQty === preset ? 'active' : ''}`;
        pb.textContent = `${preset}`;
        pb.addEventListener('click', () => {
          tomSelectedQty = preset;
          renderModalContent();
        });
        qtyRow.appendChild(pb);
      }

      const sendBtn = document.createElement('button');
      sendBtn.type = 'button';
      sendBtn.className = 'fh-btn-green fh-tom-send-btn';
      sendBtn.textContent = tr(
        `Tom, Getir! (+${tomSelectedQty} ${goodName(tomSelectedGood)})`,
        `Fetch! (+${tomSelectedQty} ${goodName(tomSelectedGood)})`,
      );
      sendBtn.addEventListener('click', () => {
        state.barn[tomSelectedGood] = (state.barn[tomSelectedGood] || 0) + tomSelectedQty;
        state.tomCooldownUntil = Date.now() + TOM_COOLDOWN_MS;
        saveState(state);
        syncHud();
        playNote(587.33, 0.14);
        window.setTimeout(() => playNote(783.99, 0.18), 110);
        spawnBurst(
          RECT_TOM.x + RECT_TOM.w / 2,
          RECT_TOM.y + 44,
          '#facc15',
          16,
          `+${tomSelectedQty} ${goodName(tomSelectedGood)}`,
        );
        showToast(
          tr(
            `Tom hızlıca +${tomSelectedQty} ${goodName(tomSelectedGood)} getirdi! 5 dk sonra tekrar isteyebilirsin.`,
            `Tom delivered +${tomSelectedQty} ${goodName(tomSelectedGood)}! Ready again in 5 min.`,
          ),
        );
        showModal(null);
      });

      topBar.append(pickedInfo, qtyRow, sendBtn);

      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid fh-tom-grid';
      for (const id of ALL_GOOD_IDS) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `fh-tom-item ${tomSelectedGood === id ? 'active' : ''}`;
        const prev = createItemPreview(id);
        const nm = document.createElement('span');
        nm.textContent = goodName(id);
        card.append(prev, nm);
        card.addEventListener('click', () => {
          tomSelectedGood = id;
          playNote(523.25, 0.08);
          renderModalContent();
        });
        grid.appendChild(card);
      }

      modalBody.append(topBar, grid);
      return;
    }

    if (openModal === 'farmName') {
      modalTitle.textContent = tr('Çiftliğine İsim Ver', 'Name Your Farm');
      const intro = document.createElement('div');
      intro.className = 'fh-crate-card ready';
      const infoTitle = document.createElement('div');
      infoTitle.className = 'fh-crate-title';
      infoTitle.textContent = tr(`Şu anki isim: ${state.farmName}`, `Current name: ${state.farmName}`);
      const infoSub = document.createElement('div');
      infoSub.className = 'fh-crate-sub';
      infoSub.textContent = tr(
        `Seviye ${state.level} · XP ${state.xp}/${xpNeedForLevel(state.level)} · Kaydedilen isim hep kalır, istediğin zaman değiştirebilirsin.`,
        `Level ${state.level} · XP ${state.xp}/${xpNeedForLevel(state.level)} · Saved permanently, change anytime.`,
      );
      intro.append(infoTitle, infoSub);

      const form = document.createElement('form');
      form.className = 'fh-name-form';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'fh-name-input';
      input.maxLength = 28;
      input.value = state.farmName;
      input.placeholder = tr('Yeni çiftlik ismini yaz...', 'Enter new farm name...');

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'fh-btn-green';
      saveBtn.textContent = tr('İsmi Kaydet', 'Save Name');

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
        showToast(tr(`Çiftliğinin yeni adı: ${state.farmName}`, `Farm renamed to: ${state.farmName}`));
        showModal(null);
      });

      modalBody.append(intro, form);
      window.setTimeout(() => {
        input.focus();
        input.select();
      }, 20);
      return;
    }

    if (openModal === 'ship') {
      modalTitle.textContent = tr('Deniz Limanı · Kargo Gemisi', 'Sea Harbor · Cargo Ship');
      const shipUnlocked = state.level >= SHIP_UNLOCK_LEVEL;
      if (!shipUnlocked) {
        const lockCard = document.createElement('div');
        lockCard.className = 'fh-crate-card locked';
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = tr('Kargo Gemisi Kilitli', 'Cargo Ship Locked');
        const preview = createItemPreview('ship');
        const banner = document.createElement('div');
        banner.className = 'fh-lock-banner';
        banner.textContent = tr(
          "Gemiyi açmak için Seviye 18'e geçmelisin!",
          'Reach Level 18 to unlock the Cargo Ship!',
        );
        const sub = document.createElement('div');
        sub.className = 'fh-crate-sub';
        sub.textContent = tr(
          `Şu anki seviyen: ${state.level} / 18 · Kamyon siparişleri, kuyu ve tarlalarla XP kasabilirsin.`,
          `Current level: ${state.level} / 18`,
        );
        lockCard.append(t, preview, banner, sub);
        modalBody.appendChild(lockCard);
        return;
      }

      const list = document.createElement('div');
      list.className = 'fh-modal-grid';
      state.shipOrders.forEach((order, idx) => {
        const have = state.barn[order.item];
        const canSend = have >= order.qty;
        const card = document.createElement('div');
        card.className = `fh-crate-card${canSend ? ' ready' : ''}`;

        const who = document.createElement('div');
        who.className = 'fh-crate-title';
        who.textContent = tr(`Sandık #${idx + 1}`, `Cargo Crate #${idx + 1}`);

        const preview = createItemPreview(order.item);

        const req = document.createElement('div');
        req.className = 'fh-crate-sub';
        req.textContent = tr(
          `Yükle: ${order.qty}x ${goodName(order.item)} (Sende: ${have})`,
          `Load: ${order.qty}x ${goodName(order.item)} (Have: ${have})`,
        );

        const rew = document.createElement('div');
        rew.className = 'fh-crate-sub';
        rew.textContent = tr(
          `Gemi Ödülü: +${order.rewardCoins} Altın · +${order.rewardXp} XP · +1 Elmas`,
          `Ship Reward: +${order.rewardCoins} Coins · +${order.rewardXp} XP · +1 Diamond`,
        );

        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'fh-btn-blue';
        sendBtn.disabled = !canSend;
        sendBtn.textContent = tr('Gemiyle Gönder!', 'Ship Cargo!');
        sendBtn.addEventListener('click', () => {
          if (state.barn[order.item] < order.qty) return;
          state.barn[order.item] -= order.qty;
          state.coins += order.rewardCoins;
          state.diamonds += 1;
          addXp(order.rewardXp);
          state.shipOrders[idx] = createShipOrder(state, idx + 1);
          shipAnimActive = true;
          shipAnimT = 0;
          playNote(587.33, 0.25);
          spawnBurst(RECT_SHIP.x + 220, RECT_SHIP.y + 80, '#38bdf8', 16, `+${order.rewardCoins}`);
          saveState(state);
          syncHud();
          renderModalContent();
        });

        card.append(who, preview, req, rew, sendBtn);
        list.appendChild(card);
      });
      modalBody.appendChild(list);
      return;
    }

    if (openModal === 'tractorHelp') {
      const lv = lastTractorNoteLevel;
      modalTitle.textContent = tr(
        `Seviye ${lv} Yardımcı Notu`,
        `Level ${lv} Helper Note`,
        `Level ${lv} Mate's Helper Note`,
      );

      const noteBox = document.createElement('div');
      noteBox.className = 'fh-helper-note';

      const preview = createItemPreview('tractor');

      const nTitle = document.createElement('div');
      nTitle.className = 'fh-helper-note-title';
      nTitle.textContent =
        lastTractorHarvested > 0
          ? tr(
              `Traktör ${lastTractorHarvested} tarlayı biçti! (Bu seviyedeki hakkını kullandın)`,
              `Tractor harvested ${lastTractorHarvested} plots! (Used for Level ${lv})`,
            )
          : tr(
              `Traktör tarlaları kontrol etti! (Seviye ${lv} hakkı kullanıldı)`,
              `Tractor swept the fields! (Level ${lv} use complete)`,
            );

      const nextCrops = CROPS.filter((c) => c.unlockLevel > lv).sort((a, b) => a.unlockLevel - b.unlockLevel);
      const nextCrop = nextCrops[0];
      const nextHintTr = nextCrop
        ? `Sonraki sebze olan ${goodName(nextCrop.id)} için Seviye ${nextCrop.unlockLevel}${trLevelSuffix(nextCrop.unlockLevel)} geçmelisin!`
        : 'Tüm sebzelerin kilidini açtın, harikasın!';
      const nextHintEn = nextCrop
        ? `Reach Level ${nextCrop.unlockLevel} to unlock ${goodName(nextCrop.id)}!`
        : 'All vegetables are unlocked!';

      const nBody = document.createElement('div');
      nBody.className = 'fh-helper-note-body';
      nBody.textContent = tr(
        `Yardımcı İpucu (Seviye ${lv}): Tarladan ekin biçerek, kamyon siparişlerini tamamlayarak ve su kuyusundan su çekerek hızlıca XP kazanabilirsin. ${nextHintTr} Ambarında biriken gereksiz ürünleri Yol Kenarı Satış Tezgahı'ndan tek tuşla satıp altın toplayabilir, Market'in Dekorasyon Bölümü'nden çiftliğini süsleyebilirsin!`,
        `Helper Tip (Level ${lv}): Harvest crops, fulfill truck orders, and draw water from the well to earn XP quickly. ${nextHintEn} Sell unneeded surplus items from your Barn at the Roadside Shop, and visit the Market Decoration tab to spruce up your farm!`,
      );

      const okBtn = document.createElement('button');
      okBtn.type = 'button';
      okBtn.className = 'fh-btn-green';
      okBtn.textContent = tr('Anladım, Devam Et!', 'Got it!', 'Cheers, Mate!');
      okBtn.addEventListener('click', () => showModal(null));

      noteBox.append(preview, nTitle, nBody, okBtn);
      modalBody.appendChild(noteBox);
      return;
    }

    if (openModal === 'cropPicker') {
      const curSeason: FarmSeason = state.season ?? 'spring';
      modalTitle.textContent = tr('Tarlaya Ne Ekelim? (Meyve & Sebze Seç)', 'Choose a Fruit or Crop to Plant');
      const seasonNote = document.createElement('div');
      seasonNote.className = 'fh-crate-sub';
      seasonNote.style.marginBottom = '10px';
      seasonNote.style.fontWeight = '800';
      seasonNote.style.textAlign = 'center';
      if (curSeason === 'summer') {
        seasonNote.textContent = tr('Yaz Mevsimi Açık: Şeftali ve Kiraz ekebilirsin!', 'Summer Season: Peach & Cherry available!');
      } else if (curSeason === 'winter') {
        seasonNote.textContent = tr('Kış Mevsimi Açık: Mandalina ve Nar ekebilirsin!', 'Winter Season: Tangerine & Pomegranate available!');
      } else {
        seasonNote.textContent = tr(
          'İlkbahar ve Sonbahar: Mevsim meyvesi yok. Yaz veya Kış seçerek özel meyveleri aç!',
          'Spring & Autumn: No seasonal fruits. Pick Summer or Winter in Settings!',
        );
      }
      modalBody.appendChild(seasonNote);

      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';

      const visibleCrops = CROPS.filter((c) => !c.seasonOnly || c.seasonOnly === curSeason);
      // Put active seasonal fruits right at the front so they're easy to spot!
      visibleCrops.sort((a, b) => (b.seasonOnly ? 1 : 0) - (a.seasonOnly ? 1 : 0));

      for (const def of visibleCrops) {
        const unlocked = state.level >= def.unlockLevel;
        const card = document.createElement('div');
        card.className = `fh-crate-card${unlocked ? ' ready' : ' locked'}`;

        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = def.seasonOnly
          ? `${goodName(def.id)} · ${def.seasonOnly === 'summer' ? tr('Yaz', 'Summer') : tr('Kış', 'Winter')}`
          : goodName(def.id);

        const preview = createItemPreview(def.id);

        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = tr(
          `Büyüme: ${Math.round(def.growMs / 1000)} sn · +${def.yieldCount} ürün · +${def.xp} XP`,
          `Grow: ${Math.round(def.growMs / 1000)}s · +${def.yieldCount} yield · +${def.xp} XP`,
        );

        if (unlocked) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fh-btn-green';
          btn.textContent = tr('Tarlaya Ek (Ücretsiz)', 'Plant (Free)');
          btn.addEventListener('click', () => {
            if (selectedPlotIdx === null) return;
            state.activeTool = def.id;
            if (plantPlot(selectedPlotIdx, def.id)) {
              saveState(state);
            }
            selectedPlotIdx = null;
            showModal(null);
          });
          card.append(t, preview, s, btn);
        } else {
          const lockBanner = document.createElement('div');
          lockBanner.className = 'fh-lock-banner';
          lockBanner.textContent = tr(
            `Açmak için Seviye ${def.unlockLevel}${trLevelSuffix(def.unlockLevel)} geçmelisin`,
            `Reach Level ${def.unlockLevel} to unlock`,
            `Hit Level ${def.unlockLevel} to unlock`,
          );

          const lockedBtn = document.createElement('button');
          lockedBtn.type = 'button';
          lockedBtn.className = 'fh-btn-green';
          lockedBtn.disabled = true;
          lockedBtn.textContent = tr(`Seviye ${def.unlockLevel} Gerekli`, `Level ${def.unlockLevel} Required`);

          card.addEventListener('click', () => {
            showToast(
              tr(
                `${goodName(def.id)} açmak için Seviye ${def.unlockLevel}${trLevelSuffix(def.unlockLevel)} geçmelisin!`,
                `Reach Level ${def.unlockLevel} to unlock ${goodName(def.id)}!`,
              ),
            );
          });
          card.append(t, preview, lockBanner, s, lockedBtn);
        }
        grid.appendChild(card);
      }
      modalBody.appendChild(grid);
      return;
    }

    if (openModal === 'station') {
      const def = STATIONS.find((s) => s.id === activeStationId) ?? STATIONS[0];
      const slot = state.stations[def.id];
      const now = Date.now();
      modalTitle.textContent = stationTitle(def);
      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';

      if (slot.activeGood !== null) {
        const activeRecipe = def.recipes.find((r) => r.productGood === slot.activeGood) ?? def.recipes[0];
        const isReady = slot.readyAt > 0 && now >= slot.readyAt;
        const prodName = goodName(activeRecipe.productGood);
        const card = document.createElement('div');
        card.className = `fh-crate-card${isReady ? ' ready' : ''}`;
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = prodName;
        const preview = createItemPreview(activeRecipe.productGood);
        const s = document.createElement('div');
        s.className = 'fh-crate-sub';

        if (isReady) {
          s.textContent = tr(`${prodName} hazır! Almak için tıkla.`, `${prodName} is ready!`);
          const collectBtn = document.createElement('button');
          collectBtn.type = 'button';
          collectBtn.className = 'fh-btn-amber';
          collectBtn.textContent = tr(`Al (+${activeRecipe.yieldCount})`, `Collect (+${activeRecipe.yieldCount})`);
          collectBtn.addEventListener('click', () => {
            state.barn[activeRecipe.productGood] += activeRecipe.yieldCount;
            addXp(activeRecipe.xp);
            if (def.id === 'mine' && activeRecipe.productGood === 'goldOre' && Math.random() < 0.35) {
              state.diamonds += 1;
            }
            slot.activeGood = null;
            slot.startedAt = 0;
            slot.readyAt = 0;
            playNote(659.25, 0.24);
            spawnBurst(def.rect.x + def.rect.w / 2, def.rect.y + 30, '#fde047', 12, `+${activeRecipe.yieldCount} ${prodName}`);
            saveState(state);
            syncHud();
            renderModalContent();
          });
          card.append(t, preview, s, collectBtn);
        } else {
          const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
          s.textContent = tr(`Hazırlanıyor... ${rem} sn kaldı`, `Crafting... ${rem}s left`);
          const speedBtn = document.createElement('button');
          speedBtn.type = 'button';
          speedBtn.className = 'fh-btn-blue';
          speedBtn.disabled = state.diamonds < 1;
          speedBtn.textContent = tr('1 Elmasla Hemen Bitir', 'Finish Now (1 Diamond)');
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
        modalBody.appendChild(grid);
        return;
      }

      for (const recipe of def.recipes) {
        const prodName = goodName(recipe.productGood);
        const ingText = (Object.entries(recipe.ingredients) as Array<[GoodId, number]>)
          .map(([gId, req]) => `${req}x ${goodName(gId)} (${state.barn[gId]})`)
          .join(', ');
        const canCraft = (Object.entries(recipe.ingredients) as Array<[GoodId, number]>).every(
          ([gId, req]) => state.barn[gId] >= req,
        );

        const card = document.createElement('div');
        card.className = `fh-crate-card${canCraft ? ' ready' : ''}`;
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = prodName;
        const preview = createItemPreview(recipe.productGood);
        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = tr(
          `Malzeme: ${ingText} · ${Math.round(recipe.durationMs / 1000)} sn · +${recipe.xp} XP`,
          `Needs: ${ingText} · ${Math.round(recipe.durationMs / 1000)}s · +${recipe.xp} XP`,
        );

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fh-btn-green';
        btn.disabled = !canCraft;
        btn.textContent = tr('Üret', 'Craft');
        btn.addEventListener('click', () => {
          for (const [gId, req] of Object.entries(recipe.ingredients) as Array<[GoodId, number]>) {
            if (state.barn[gId] < req) return;
          }
          for (const [gId, req] of Object.entries(recipe.ingredients) as Array<[GoodId, number]>) {
            state.barn[gId] -= req;
          }
          const tNow = Date.now();
          slot.activeGood = recipe.productGood;
          slot.startedAt = tNow;
          slot.readyAt = tNow + recipe.durationMs;
          playNote(392.0, 0.16);
          saveState(state);
          syncHud();
          renderModalContent();
        });

        card.append(t, preview, s, btn);
        grid.appendChild(card);
      }
      modalBody.appendChild(grid);
      return;
    }

    if (openModal === 'market') {
      modalTitle.textContent = tr('Çiftlik Marketi', 'Farm Market');

      const tabRow = document.createElement('div');
      tabRow.className = 'fh-market-tabs';

      const animalsTabBtn = document.createElement('button');
      animalsTabBtn.type = 'button';
      animalsTabBtn.className = `fh-market-tab${marketTab === 'animals' ? ' active' : ''}`;
      animalsTabBtn.textContent = tr('Hayvanlar', 'Animals', 'Animals');
      animalsTabBtn.addEventListener('click', () => {
        marketTab = 'animals';
        renderModalContent();
      });

      const farmTabBtn = document.createElement('button');
      farmTabBtn.type = 'button';
      farmTabBtn.className = `fh-market-tab${marketTab === 'farm' ? ' active' : ''}`;
      farmTabBtn.textContent = tr('Çiftlik & Eşya', 'Farm & Gear');
      farmTabBtn.addEventListener('click', () => {
        marketTab = 'farm';
        renderModalContent();
      });

      const decoTabBtn = document.createElement('button');
      decoTabBtn.type = 'button';
      decoTabBtn.className = `fh-market-tab${marketTab === 'deco' ? ' active' : ''}`;
      decoTabBtn.textContent = tr('Dekorasyon Bölümü', 'Decorations', 'Outback Decor');
      decoTabBtn.addEventListener('click', () => {
        marketTab = 'deco';
        renderModalContent();
      });

      tabRow.append(animalsTabBtn, farmTabBtn, decoTabBtn);
      modalBody.appendChild(tabRow);

      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';

      const mkMarketCard = (
        title: string,
        previewKey:
          | 'chickenPen'
          | 'cowPen'
          | 'pigPen'
          | 'lambPen'
          | 'sheepPen'
          | 'goatPen'
          | 'well'
          | 'fertilizer'
          | 'feedPack'
          | 'bakery'
          | 'wheat'
          | StationId
          | PetKind
          | DecoId,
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

      if (marketTab === 'animals') {
        for (const pDef of PET_DEFS) {
          const ownedCount = state.pets[pDef.id] ?? 0;
          const maxReached = ownedCount >= 5;
          const pTitle = state.lang === 'au' ? pDef.titleAu : state.lang === 'en' ? pDef.titleEn : pDef.titleTr;
          const pDesc = state.lang === 'en' || state.lang === 'au' ? pDef.descEn : pDef.descTr;
          mkMarketCard(
            `${pTitle} (${ownedCount}/5)`,
            pDef.id,
            `${pDesc} (+${pDef.xp} XP)`,
            maxReached
              ? tr('Tamamlandı (5/5)', 'Maxed (5/5)')
              : tr(`Satın Al (${pDef.cost} Altın)`, `Buy (${pDef.cost} Coins)`, `Buy (${pDef.cost} Gold)`),
            pDef.cost,
            maxReached,
            () => {
              if ((state.pets[pDef.id] ?? 0) >= 5 || state.coins < pDef.cost) return;
              state.coins -= pDef.cost;
              state.pets[pDef.id] = (state.pets[pDef.id] ?? 0) + 1;
              addXp(pDef.xp);
              const newPet = createPetAgent(pDef.id, pDef.bounds, petAgents.length + 1);
              petAgents.push(newPet);
              playNote(659.25, 0.22);
              spawnBurst(newPet.x, newPet.y, '#fde047', 12, pTitle);
              saveState(state);
              syncHud();
              renderModalContent();
            },
          );
        }

        const penKeyMap: Record<AnimalId, 'chickenPen' | 'cowPen' | 'pigPen' | 'lambPen' | 'sheepPen' | 'goatPen'> = {
          chicken: 'chickenPen',
          cow: 'cowPen',
          pig: 'pigPen',
          lamb: 'lambPen',
          sheep: 'sheepPen',
          goat: 'goatPen',
        };
        for (const def of ANIMALS) {
          const unlocked = state.animals[def.id].unlocked;
          const extras = state.animalExtras[def.id] ?? 0;
          const shortName = state.lang === 'tr' ? FARM_ANIMAL_SHORT_TR[def.id] : FARM_ANIMAL_SHORT_EN[def.id];
          const prodName = goodName(def.productGood);
          const feedName = goodName(def.feedGood);
          if (!unlocked) {
            mkMarketCard(
              `${shortName} · ${animalTitle(def)}`,
              penKeyMap[def.id],
              tr(
                `${feedName} ile besle, ${def.yieldCount} ${prodName} topla.`,
                `Feed ${feedName}, collect ${def.yieldCount} ${prodName}.`,
              ),
              tr(`Çayırı Aç (${def.unlockCost} Altın)`, `Unlock (${def.unlockCost} Coins)`, `Unlock (${def.unlockCost} Gold)`),
              def.unlockCost,
              false,
              () => {
                if (state.animals[def.id].unlocked || state.coins < def.unlockCost) return;
                state.coins -= def.unlockCost;
                state.animals[def.id].unlocked = true;
                playNote(587.33, 0.24);
                saveState(state);
                syncHud();
                renderModalContent();
              },
            );
          } else {
            const extraCost = FARM_PEN_EXTRA_COST[def.id];
            const maxed = extras >= 4;
            mkMarketCard(
              `${shortName} (+1) · ${extras}/4`,
              penKeyMap[def.id],
              tr(
                `${animalTitle(def)} içine 1 yeni ${shortName} daha ekler (+10 XP).`,
                `Add 1 more ${shortName} to your ${animalTitle(def)} (+10 XP).`,
              ),
              maxed
                ? tr('Dolu (4/4)', 'Full (4/4)')
                : tr(`Satın Al (${extraCost} Altın)`, `Buy (${extraCost} Coins)`, `Buy (${extraCost} Gold)`),
              extraCost,
              maxed,
              () => {
                if ((state.animalExtras[def.id] ?? 0) >= 4 || state.coins < extraCost) return;
                state.coins -= extraCost;
                state.animalExtras[def.id] = (state.animalExtras[def.id] ?? 0) + 1;
                addXp(10);
                addFarmAnimalAgent(animalAgents, def.id, ANIMAL_RECTS[def.id]);
                playNote(622.25, 0.22);
                saveState(state);
                syncHud();
                renderModalContent();
              },
            );
          }
        }
        modalBody.appendChild(grid);
        return;
      }

      if (marketTab === 'deco') {
        for (const deco of DECORATIONS) {
          const owned = state.decorations.includes(deco.id);
          const dTitle = state.lang === 'au' ? deco.titleAu : state.lang === 'en' ? deco.titleEn : deco.titleTr;
          const dDesc = state.lang === 'en' || state.lang === 'au' ? deco.descEn : deco.descTr;
          if (owned) {
            const card = document.createElement('div');
            card.className = 'fh-crate-card ready';
            const t = document.createElement('div');
            t.className = 'fh-crate-title';
            t.textContent = dTitle;
            const preview = createItemPreview(deco.id);
            const s = document.createElement('div');
            s.className = 'fh-crate-sub';
            s.textContent = tr(
              'İstediğin yere taşıyabilirsin!',
              'Move anywhere on your farm!',
            );
            const moveBtn = document.createElement('button');
            moveBtn.type = 'button';
            moveBtn.className = 'fh-wood-btn';
            moveBtn.textContent = tr('Yerini Değiştir', 'Move');
            moveBtn.addEventListener('click', () => {
              playNote(523.25, 0.1);
              startPlacingDeco(deco.id);
            });
            card.append(t, preview, s, moveBtn);
            grid.appendChild(card);
          } else {
            mkMarketCard(
              dTitle,
              deco.id,
              `${dDesc} (+${deco.xp} XP)`,
              tr(`Satın Al (${deco.cost} Altın)`, `Buy (${deco.cost} Coins)`, `Buy (${deco.cost} Gold)`),
              deco.cost,
              false,
              () => {
                if (state.decorations.includes(deco.id) || state.coins < deco.cost) return;
                state.coins -= deco.cost;
                state.decorations.push(deco.id);
                addXp(deco.xp);
                playNote(659.25, 0.24);
                saveState(state);
                syncHud();
                startPlacingDeco(deco.id);
                showToast(tr(`${dTitle} alındı! İstediğin yere dokunup koy.`, `${dTitle} bought! Tap anywhere to place.`));
              },
            );
          }
        }
        modalBody.appendChild(grid);
        return;
      }

      // Buy extra Farm Field (Tarla)!
      {
        const extraOwned = Math.max(0, state.plots.length - PLOT_COUNT);
        const maxed = extraOwned >= MAX_EXTRA_PLOTS;
        mkMarketCard(
          tr(`Tarla (+1) · ${extraOwned}/${MAX_EXTRA_PLOTS}`, `Farm Field (+1) · ${extraOwned}/${MAX_EXTRA_PLOTS}`),
          'wheat',
          tr(
            `Çiftliğine 1 yeni boş tarla ekler (toplam ${state.plots.length} tarla, +10 XP).`,
            `Add 1 new empty farm field (total ${state.plots.length} fields, +10 XP).`,
          ),
          maxed
            ? tr(`Dolu (${MAX_EXTRA_PLOTS}/${MAX_EXTRA_PLOTS})`, `Full (${MAX_EXTRA_PLOTS}/${MAX_EXTRA_PLOTS})`)
            : tr(`Satın Al (${EXTRA_PLOT_COST} Altın)`, `Buy (${EXTRA_PLOT_COST} Coins)`, `Buy (${EXTRA_PLOT_COST} Gold)`),
          EXTRA_PLOT_COST,
          maxed,
          () => {
            if (state.plots.length >= PLOT_COUNT + MAX_EXTRA_PLOTS || state.coins < EXTRA_PLOT_COST) return;
            state.coins -= EXTRA_PLOT_COST;
            const newIdx = state.plots.length;
            state.plots.push({ crop: null, plantedAt: 0, readyAt: 0 });
            const r = getPlotRect(newIdx);
            addXp(10);
            playNote(659.25, 0.22);
            spawnBurst(r.x + r.w / 2, r.y + r.h / 2, '#facc15', 14, tr('+1 Tarla!', '+1 Field!'));
            showToast(tr('Yeni tarla eklendi! Sağ tarafa bakabilirsin.', 'New farm field added on the east side!'));
            saveState(state);
            syncHud();
            renderModalContent();
          },
        );
      }

      // 5 Production Buildings (Barbekü, Mandıra, Tatlıcı, Pastane, Maden) + Fırın
      for (const sDef of STATIONS) {
        const sSlot = state.stations[sDef.id];
        const sTitle = stationTitle(sDef);
        const sDesc = state.lang === 'en' || state.lang === 'au' ? sDef.descEn : sDef.descTr;
        mkMarketCard(
          sTitle,
          sDef.id,
          sSlot.unlocked ? sDesc : `${sDesc} (+${sDef.unlockXp} XP)`,
          sSlot.unlocked
            ? tr('Aç / Kullan', 'Open Building')
            : tr(`Satın Al (${sDef.unlockCost} Altın)`, `Buy (${sDef.unlockCost} Coins)`, `Buy (${sDef.unlockCost} Gold)`),
          sSlot.unlocked ? 0 : sDef.unlockCost,
          false,
          () => {
            if (sSlot.unlocked) {
              activeStationId = sDef.id;
              showModal('station');
              return;
            }
            if (state.coins < sDef.unlockCost) return;
            state.coins -= sDef.unlockCost;
            sSlot.unlocked = true;
            addXp(sDef.unlockXp);
            playNote(659.25, 0.24);
            spawnBurst(sDef.rect.x + sDef.rect.w / 2, sDef.rect.y + 40, '#facc15', 16, sTitle);
            saveState(state);
            syncHud();
            renderModalContent();
          },
        );
      }

      mkMarketCard(
        tr('Köy Fırını', 'Village Bakery', 'Outback Bakery'),
        'bakery',
        tr('Ekmek, Mısır Ekmeği ve Çilekli Pasta pişir.', 'Bake Bread, Cornbread & Strawberry Cake.'),
        tr('Fırını Aç', 'Open Bakery'),
        0,
        false,
        () => showModal('bakery'),
      );

      const wellUnlocked = state.well.unlocked;
      mkMarketCard(
        tr('Su Kuyusu', 'Water Well', 'Bush Well'),
        'well',
        tr('Kuyuya basarak 2 Su çek, Tezgah ve siparişlerde sat.', 'Tap the well for 2 Water to sell at the Shop or orders.', 'Tap for 2 Spring Water to flog at the Farm Shop.'),
        wellUnlocked ? tr('Alındı', 'Owned') : tr('Satın Al (100 Altın)', 'Buy (100 Coins)', 'Buy (100 Gold)'),
        WELL_UNLOCK_COST,
        wellUnlocked,
        () => {
          if (state.well.unlocked || state.coins < WELL_UNLOCK_COST) return;
          state.coins -= WELL_UNLOCK_COST;
          state.well.unlocked = true;
          playNote(587.33, 0.24);
          showToast(tr('Su Kuyusu açıldı! Kuyuya basarak taze su çekebilirsin!', 'Water Well unlocked! Tap the well to draw fresh water!', 'Bush Well unlocked! Tap it to draw spring water!'));
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      const growingCount = state.plots.filter((p) => p.crop !== null && Date.now() < p.readyAt).length;
      mkMarketCard(
        tr('Süper Gübre', 'Super Fertilizer'),
        'fertilizer',
        tr('Büyüyen tüm tarlaları hemen olgunlaştırır.', 'Instantly ripens all growing crops.'),
        tr('Satın Al (1 Altın)', 'Buy (1 Coin)', 'Buy (1 Gold)'),
        1,
        growingCount === 0,
        () => {
          if (state.coins < 1) return;
          const now = Date.now();
          let boosted = 0;
          for (const p of state.plots) {
            if (p.crop !== null && now < p.readyAt) {
              p.readyAt = now;
              boosted++;
            }
          }
          if (boosted === 0) return;
          state.coins -= 1;
          playNote(659.25, 0.22);
          showToast(tr(`Süper Gübre kullanıldı! ${boosted} tarla hemen büyüdü!`, `Used Super Fertilizer! ${boosted} crops ripened!`));
          saveState(state);
          syncHud();
          showModal(null);
        },
      );

      mkMarketCard(
        tr('Yem Paketi', 'Feed Crate'),
        'feedPack',
        tr('Ambara +5 Buğday ve +3 Mısır ekler.', 'Adds +5 Wheat and +3 Corn to Barn.'),
        tr('Satın Al (35 Altın)', 'Buy (35 Coins)'),
        35,
        false,
        () => {
          if (state.coins < 35) return;
          state.coins -= 35;
          state.barn.wheat += 5;
          state.barn.corn += 3;
          playNote(493.88, 0.18);
          showToast(tr('Ambara +5 Buğday ve +3 Mısır eklendi!', 'Added +5 Wheat and +3 Corn to Barn!'));
          saveState(state);
          syncHud();
          renderModalContent();
        },
      );

      modalBody.appendChild(grid);
      return;
    }

    if (openModal === 'barn') {
      modalTitle.textContent = tr('Kırmızı Ahır & Silo (Ambarım)', 'Red Barn & Silo (My Barn)');
      const ownedIds = ALL_GOOD_IDS.filter((id) => state.barn[id] > 0);
      if (ownedIds.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'fh-crate-card';
        const et = document.createElement('div');
        et.className = 'fh-crate-title';
        et.textContent = tr('Ambarında henüz eşya yok — tarladan ürün topla!', 'Your barn is empty — harvest some crops!');
        emptyMsg.appendChild(et);
        modalBody.appendChild(emptyMsg);
      } else {
        const grid = document.createElement('div');
        grid.className = 'fh-modal-grid';
        for (const id of ownedIds) {
          const count = state.barn[id];
          const card = document.createElement('div');
          card.className = 'fh-crate-card ready';
          const t = document.createElement('div');
          t.className = 'fh-crate-title';
          t.textContent = goodName(id);
          const preview = createItemPreview(id);
          const s = document.createElement('div');
          s.className = 'fh-crate-sub';
          s.textContent = tr(`Miktar: ${count} adet`, `Amount: ${count}`);
          card.append(t, preview, s);
          grid.appendChild(card);
        }
        modalBody.appendChild(grid);
      }

      const footer = document.createElement('div');
      footer.className = 'fh-modal-footer';
      const tip = document.createElement('span');
      tip.className = 'fh-crate-sub';
      tip.textContent = tr('Çiftliğin her işlemde otomatik kaydedilir.', 'Your farm saves automatically.');

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'fh-btn-red';
      resetBtn.textContent = tr('Sıfırla (Hesabı Sil)', 'Reset Account');
      resetBtn.addEventListener('click', () => showModal('resetConfirm'));

      footer.append(tip, resetBtn);
      modalBody.appendChild(footer);
      return;
    }

    if (openModal === 'bakery') {
      modalTitle.textContent = tr('Köy Fırını', 'Village Bakery');
      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';
      const now = Date.now();

      for (const def of BAKERY_ITEMS) {
        const slot = state.bakery[def.id];
        const prodName = goodName(def.productGood);
        const ingText = (Object.entries(def.ingredients) as Array<[GoodId, number]>)
          .map(([gId, req]) => `${req}x ${goodName(gId)} (${state.barn[gId]})`)
          .join(', ');

        const card = document.createElement('div');
        const isReady = slot.readyAt > 0 && now >= slot.readyAt;
        card.className = `fh-crate-card${isReady ? ' ready' : ''}`;

        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = bakeryTitle(def);

        const preview = createItemPreview(def.productGood);

        const s = document.createElement('div');
        s.className = 'fh-crate-sub';

        if (slot.readyAt === 0) {
          s.textContent = tr(`Malzeme: ${ingText} · ${Math.round(def.durationMs / 1000)} sn`, `Needs: ${ingText} · ${Math.round(def.durationMs / 1000)}s`);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fh-btn-green';
          btn.textContent = tr('Pişir', 'Bake');
          btn.addEventListener('click', () => {
            for (const [gId, req] of Object.entries(def.ingredients) as Array<[GoodId, number]>) {
              if (state.barn[gId] < req) {
                showToast(tr(`Eksik: ${req} ${goodName(gId)} gerekli!`, `Missing: need ${req} ${goodName(gId)}!`));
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
            showToast(tr(`${bakeryTitle(def)} fırında pişiyor!`, `${bakeryTitle(def)} is baking!`));
            saveState(state);
            renderModalContent();
          });
          card.append(t, preview, s, btn);
        } else if (isReady) {
          s.textContent = tr(`Sıcak ${bakeryTitle(def)} hazır!`, `Fresh ${bakeryTitle(def)} is ready!`);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fh-btn-amber';
          btn.textContent = tr('Fırından Al', 'Collect');
          btn.addEventListener('click', () => {
            state.barn[def.productGood] += def.yieldCount;
            addXp(def.xp);
            slot.startedAt = 0;
            slot.readyAt = 0;
            playNote(587.33, 0.22);
            spawnBurst(RECT_BAKERY.x + RECT_BAKERY.w / 2, RECT_BAKERY.y + 50, '#fde047', 10, `+1 ${prodName}`);
            showToast(tr(`Taze ${prodName} ambara eklendi!`, `Added fresh ${prodName} to Barn!`));
            saveState(state);
            syncHud();
            renderModalContent();
          });
          card.append(t, preview, s, btn);
        } else {
          const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
          s.textContent = tr(`Pişiyor... ${rem} sn kaldı`, `Baking... ${rem}s left`);
          const speedBtn = document.createElement('button');
          speedBtn.type = 'button';
          speedBtn.className = 'fh-btn-blue';
          speedBtn.disabled = state.diamonds < 1;
          speedBtn.textContent = tr('1 Elmasla Hemen Bitir', 'Finish Now (1 Diamond)');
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
      modalTitle.textContent = tr('Kamyon Sipariş Panosu', 'Truck Order Board');
      const list = document.createElement('div');
      list.className = 'fh-modal-grid';

      state.orders.forEach((order, idx) => {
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
        req.textContent = tr(
          `Sipariş: ${order.qty}x ${goodName(order.item)} (Sende: ${have})`,
          `Order: ${order.qty}x ${goodName(order.item)} (Have: ${have})`,
        );

        const rew = document.createElement('div');
        rew.className = 'fh-crate-sub';
        rew.textContent = tr(`Ödül: +${order.rewardCoins} Altın · +${order.rewardXp} XP`, `Reward: +${order.rewardCoins} Coins · +${order.rewardXp} XP`);

        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '6px';

        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'fh-btn-green';
        sendBtn.style.flex = '1';
        sendBtn.disabled = !canSend;
        sendBtn.textContent = tr('Kamyonla Gönder!', 'Deliver by Truck!');
        sendBtn.addEventListener('click', () => {
          if (state.barn[order.item] < order.qty) return;
          state.barn[order.item] -= order.qty;
          state.coins += order.rewardCoins;
          addXp(order.rewardXp);
          state.orders[idx] = createOrder(state, idx + 1);
          truckAnimActive = true;
          truckAnimT = 0;
          playNote(659.25, 0.24);
          spawnBurst(RECT_TRUCK.x + 110, RECT_TRUCK.y + 30, '#facc15', 14, tr(`+${order.rewardCoins} Altın`, `+${order.rewardCoins} Coins`));
          showToast(tr(`Teslimat kamyonu yola çıktı! +${order.rewardCoins} Altın ve +${order.rewardXp} XP!`, `Delivery truck departed! +${order.rewardCoins} Coins & +${order.rewardXp} XP!`));
          saveState(state);
          syncHud();
          showModal(null);
        });

        const skipBtn = document.createElement('button');
        skipBtn.type = 'button';
        skipBtn.className = 'fh-btn-amber';
        skipBtn.textContent = tr('Değiştir', 'New');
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
      modalTitle.textContent = tr('Satış Tezgahı (Fiyatı Kendin Seç!)', 'Roadside Shop (Set Your Own Price!)');

      const neededByOrders = new Map<GoodId, number>();
      for (const order of state.orders) {
        neededByOrders.set(order.item, (neededByOrders.get(order.item) ?? 0) + order.qty);
      }

      const defaultShopPrice = (id: GoodId): number =>
        Math.max(GOODS[id].sellPrice + 1, Math.round(GOODS[id].sellPrice * 1.15));

      const shopPriceOf = (id: GoodId): number => {
        const p = state.customPrices[id];
        return typeof p === 'number' && Number.isFinite(p) && p >= 1
          ? Math.min(9999, Math.round(p))
          : defaultShopPrice(id);
      };

      const summary = document.createElement('div');
      summary.className = 'fh-shop-summary';
      const summaryText = document.createElement('span');

      const sellAllExtrasBtn = document.createElement('button');
      sellAllExtrasBtn.type = 'button';
      sellAllExtrasBtn.className = 'fh-btn-amber';

      const refreshShopSummary = () => {
        let totalExtraItems = 0;
        let totalExtraValue = 0;
        for (const id of ALL_GOOD_IDS) {
          const have = state.barn[id];
          const needed = neededByOrders.get(id) ?? 0;
          const extra = Math.max(0, have - needed);
          if (extra > 0) {
            totalExtraItems += extra;
            totalExtraValue += extra * shopPriceOf(id);
          }
        }
        summaryText.textContent =
          totalExtraItems > 0
            ? tr(
                `Siparişler dışındaki fazla eşya: ${totalExtraItems} adet (+${totalExtraValue} Altın)`,
                `Surplus items beyond orders: ${totalExtraItems} (+${totalExtraValue} Coins)`,
              )
            : tr(
                'İstediğin eşyanın fiyatını ayarla ve satarak altın kazan!',
                'Set any price you want and sell items to earn gold!',
              );
        sellAllExtrasBtn.disabled = totalExtraItems === 0;
        sellAllExtrasBtn.textContent = tr(
          `Gereksizleri Sat (+${totalExtraValue} Altın)`,
          `Sell Extras (+${totalExtraValue} Coins)`,
        );
      };
      refreshShopSummary();

      sellAllExtrasBtn.addEventListener('click', () => {
        let soldCount = 0;
        let earned = 0;
        for (const id of ALL_GOOD_IDS) {
          const needed = neededByOrders.get(id) ?? 0;
          const extra = Math.max(0, state.barn[id] - needed);
          if (extra > 0) {
            state.barn[id] -= extra;
            soldCount += extra;
            earned += extra * shopPriceOf(id);
          }
        }
        if (soldCount <= 0) return;
        state.coins += earned;
        playNote(659.25, 0.22);
        spawnBurst(RECT_SHOP.x + 120, RECT_SHOP.y + 45, '#facc15', 14, tr(`+${earned} Altın`, `+${earned} Coins`));
        saveState(state);
        syncHud();
        renderModalContent();
      });

      summary.append(summaryText, sellAllExtrasBtn);
      modalBody.appendChild(summary);

      const grid = document.createElement('div');
      grid.className = 'fh-modal-grid';
      const sortedIds = [...ALL_GOOD_IDS].sort((a, b) => {
        const extraA = Math.max(0, state.barn[a] - (neededByOrders.get(a) ?? 0));
        const extraB = Math.max(0, state.barn[b] - (neededByOrders.get(b) ?? 0));
        if ((extraB > 0 ? 1 : 0) !== (extraA > 0 ? 1 : 0)) {
          return (extraB > 0 ? 1 : 0) - (extraA > 0 ? 1 : 0);
        }
        return state.barn[b] - state.barn[a];
      });

      for (const id of sortedIds) {
        const count = state.barn[id];
        const needed = neededByOrders.get(id) ?? 0;
        const extra = Math.max(0, count - needed);
        const card = document.createElement('div');
        card.className = `fh-crate-card${extra > 0 || count > 0 ? ' ready' : ''}`;
        const t = document.createElement('div');
        t.className = 'fh-crate-title';
        t.textContent = `${goodName(id)} (${count})`;
        const preview = createItemPreview(id);

        const tag = document.createElement('span');
        if (extra > 0) {
          tag.className = 'fh-tag-extra';
          tag.textContent = tr(`Fazla Eşya: ${extra} adet`, `Surplus Extra: ${extra}`);
        } else if (needed > 0) {
          tag.className = 'fh-tag-needed';
          tag.textContent = tr(`Siparişte Gerekli: ${needed}`, `Order Needs: ${needed}`);
        }

        const s = document.createElement('div');
        s.className = 'fh-crate-sub';
        s.textContent = tr('Fiyatını Ayarla (Altın):', 'Set Price (Coins):');

        const priceRow = document.createElement('div');
        priceRow.className = 'fh-price-row';

        const minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'fh-price-step';
        minusBtn.textContent = '-';

        const priceInput = document.createElement('input');
        priceInput.type = 'number';
        priceInput.min = '1';
        priceInput.max = '9999';
        priceInput.className = 'fh-price-input';
        priceInput.value = String(shopPriceOf(id));

        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'fh-price-step';
        plusBtn.textContent = '+';

        priceRow.append(minusBtn, priceInput, plusBtn);

        const btnRow = document.createElement('div');
        btnRow.style.display = 'flex';
        btnRow.style.gap = '6px';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fh-btn-amber';
        btn.style.flex = '1';
        btn.disabled = count <= 0;

        let bulkBtn: HTMLButtonElement | null = null;
        if (extra > 1) {
          bulkBtn = document.createElement('button');
          bulkBtn.type = 'button';
          bulkBtn.className = 'fh-btn-green';
          bulkBtn.addEventListener('click', () => {
            const curExtra = Math.max(0, state.barn[id] - needed);
            if (curExtra <= 0) return;
            const earn = curExtra * shopPriceOf(id);
            state.barn[id] -= curExtra;
            state.coins += earn;
            playNote(659.25, 0.2);
            spawnBurst(RECT_SHOP.x + 120, RECT_SHOP.y + 45, '#facc15', 12, tr(`+${earn} Altın`, `+${earn} Coins`));
            saveState(state);
            syncHud();
            renderModalContent();
          });
        } else if (count > 1) {
          bulkBtn = document.createElement('button');
          bulkBtn.type = 'button';
          bulkBtn.className = 'fh-btn-green';
          bulkBtn.addEventListener('click', () => {
            const curCount = state.barn[id];
            if (curCount <= 0) return;
            const earn = curCount * shopPriceOf(id);
            state.barn[id] = 0;
            state.coins += earn;
            playNote(659.25, 0.2);
            spawnBurst(RECT_SHOP.x + 120, RECT_SHOP.y + 45, '#facc15', 12, tr(`+${earn} Altın`, `+${earn} Coins`));
            saveState(state);
            syncHud();
            renderModalContent();
          });
        }

        const updateCardButtons = () => {
          const curPrice = shopPriceOf(id);
          btn.textContent = tr(`1 Sat (+${curPrice} Altın)`, `Sell 1 (+${curPrice})`);
          if (bulkBtn) {
            if (extra > 1) {
              bulkBtn.textContent = tr(`Fazla (${extra}) (+${extra * curPrice})`, `Extra (${extra}) (+${extra * curPrice})`);
            } else {
              bulkBtn.textContent = tr(`Hepsi (${count}) (+${count * curPrice})`, `All (${count}) (+${count * curPrice})`);
            }
          }
        };
        updateCardButtons();

        const applyPrice = (nextVal: number, syncInputValue: boolean) => {
          const clamped = Math.max(1, Math.min(9999, Math.round(nextVal)));
          state.customPrices[id] = clamped;
          if (syncInputValue) {
            priceInput.value = String(clamped);
          }
          updateCardButtons();
          refreshShopSummary();
          saveState(state);
        };

        minusBtn.addEventListener('click', () => applyPrice(shopPriceOf(id) - 1, true));
        plusBtn.addEventListener('click', () => applyPrice(shopPriceOf(id) + 1, true));
        priceInput.addEventListener('input', () => {
          const parsedVal = Number(priceInput.value);
          if (Number.isFinite(parsedVal) && parsedVal >= 1) {
            applyPrice(parsedVal, false);
          }
        });
        priceInput.addEventListener('blur', () => {
          priceInput.value = String(shopPriceOf(id));
        });

        btn.addEventListener('click', () => {
          if (state.barn[id] <= 0) return;
          const unitPrice = shopPriceOf(id);
          state.barn[id] -= 1;
          state.coins += unitPrice;
          playNote(587.33, 0.16);
          spawnBurst(RECT_SHOP.x + 120, RECT_SHOP.y + 45, '#facc15', 10, tr(`+${unitPrice} Altın`, `+${unitPrice} Coins`));
          saveState(state);
          syncHud();
          renderModalContent();
        });

        btnRow.appendChild(btn);
        if (bulkBtn) btnRow.appendChild(bulkBtn);

        if (extra > 0 || needed > 0) {
          card.append(t, preview, tag, s, priceRow, btnRow);
        } else {
          card.append(t, preview, s, priceRow, btnRow);
        }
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

  let dragMode: 'none' | 'plot' | 'pan' | 'deco' = 'none';
  let pointerMoved = false;
  let downClientX = 0;
  let downClientY = 0;
  let lastClientX = 0;
  let lastClientY = 0;
  const touchedPlotsInStroke = new Set<number>();

  const findPlotAt = (vx: number, vy: number): number | null => {
    for (let i = 0; i < state.plots.length; i++) {
      if (hitTest(getPlotRect(i), vx, vy)) return i;
    }
    return null;
  };

  const swipePlotAt = (vx: number, vy: number) => {
    for (let i = 0; i < state.plots.length; i++) {
      if (touchedPlotsInStroke.has(i)) continue;
      if (!hitTest(getPlotRect(i), vx, vy)) continue;
      touchedPlotsInStroke.add(i);
      const plot = state.plots[i];
      if (plot.crop !== null && Date.now() >= plot.readyAt) {
        if (harvestPlot(i)) saveState(state);
      } else if (state.activeTool === 'sickle') {
        if (plot.crop !== null) {
          const rem = Math.max(1, Math.ceil((plot.readyAt - Date.now()) / 1000));
          showToast(tr(`Biçmek için ${rem} sn daha bekle!`, `Wait ${rem}s more to harvest!`));
        }
      } else if (plot.crop === null) {
        if (plantPlot(i, state.activeTool)) saveState(state);
      }
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!isPlaying || openModal !== null) return;
    pointerMoved = false;
    pendingEmptyPlotIdx = null;
    downClientX = e.clientX;
    downClientY = e.clientY;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    touchedPlotsInStroke.clear();
    canvas.setPointerCapture(e.pointerId);

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    if (placingDeco) {
      dragMode = 'deco';
      placingCursorX = Math.max(WORLD_MIN_X + 45, Math.min(WORLD_MAX_X - 45, vx));
      placingCursorY = Math.max(250, Math.min(1190, vy));
      return;
    }
    const hitDeco = findDecoAt(vx, vy, decoMoveMode ? 62 : 48);
    if (hitDeco) {
      dragMode = 'deco';
      placingDeco = hitDeco;
      const p = getDecoPos(hitDeco);
      placingCursorX = p.x;
      placingCursorY = p.y;
      playNote(523.25, 0.08);
      syncDecoBar();
      return;
    }
    const hitPlotIdx = findPlotAt(vx, vy);
    if (hitPlotIdx !== null) {
      dragMode = 'plot';
      const plot = state.plots[hitPlotIdx];
      if (plot.crop !== null) {
        sickleTrail.push({ x: vx, y: vy, life: 0.35 });
        swipePlotAt(vx, vy);
      } else {
        // Defer empty plot action: tap opens fruit/crop picker, drag across plots plants along swipe
        pendingEmptyPlotIdx = hitPlotIdx;
      }
    } else {
      dragMode = 'pan';
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (placingDeco && openModal === null) {
      const [pvx, pvy] = clientToVirtual(e.clientX, e.clientY);
      placingCursorX = Math.max(WORLD_MIN_X + 45, Math.min(WORLD_MAX_X - 45, pvx));
      placingCursorY = Math.max(250, Math.min(1190, pvy));
    }
    if (!isPlaying || dragMode === 'none' || openModal !== null) return;
    const dx = e.clientX - lastClientX;
    const dy = e.clientY - lastClientY;
    lastClientX = e.clientX;
    lastClientY = e.clientY;

    const dist = Math.hypot(e.clientX - downClientX, e.clientY - downClientY);
    if (dist > 8) {
      pointerMoved = true;
    }

    if (dragMode === 'deco') {
      return;
    }

    if (dragMode === 'pan') {
      camX -= dx / camZoom;
      camY -= dy / camZoom;
      clampCamera();
      return;
    }

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
    if (pendingEmptyPlotIdx !== null) {
      const overPlot = findPlotAt(vx, vy);
      if ((overPlot === null || overPlot === pendingEmptyPlotIdx) && dist <= 28) {
        return;
      }
      pointerMoved = true;
      const firstIdx = pendingEmptyPlotIdx;
      pendingEmptyPlotIdx = null;
      touchedPlotsInStroke.add(firstIdx);
      if (state.activeTool !== 'sickle' && state.plots[firstIdx].crop === null) {
        if (plantPlot(firstIdx, state.activeTool)) saveState(state);
      }
    }
    sickleTrail.push({ x: vx, y: vy, life: 0.35 });
    swipePlotAt(vx, vy);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (dragMode === 'none') return;
    const prevMode = dragMode;
    const clickedEmptyIdx = pendingEmptyPlotIdx;
    dragMode = 'none';
    pendingEmptyPlotIdx = null;
    if (!isPlaying || openModal !== null) return;

    if (prevMode === 'deco') {
      if (placingDeco) {
        if (pointerMoved) {
          placeHeldDeco(placingCursorX, placingCursorY);
        } else {
          const [vx, vy] = clientToVirtual(e.clientX, e.clientY);
          const curPos = getDecoPos(placingDeco);
          if (Math.hypot(vx - curPos.x, vy - curPos.y) > 26) {
            placeHeldDeco(vx, vy);
          } else {
            // Quick tap directly on the decoration: keep it picked up so the next tap places it anywhere!
            syncDecoBar();
          }
        }
      }
      return;
    }

    if (prevMode === 'plot' && clickedEmptyIdx !== null && state.plots[clickedEmptyIdx].crop === null) {
      selectedPlotIdx = clickedEmptyIdx;
      playNote(440, 0.1);
      showModal('cropPicker');
      return;
    }
    if (pointerMoved || prevMode === 'plot') return;

    const [vx, vy] = clientToVirtual(e.clientX, e.clientY);

    const tappedDeco = findDecoAt(vx, vy, 52);
    if (tappedDeco) {
      playNote(523.25, 0.1);
      startPlacingDeco(tappedDeco, decoMoveMode);
      return;
    }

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
          spawnBurst(RECT_BAKERY.x + 115, RECT_BAKERY.y + 45, '#fde047', 10, `+1 ${goodName(def.productGood)}`);
        }
      }
      if (collected) {
        playNote(587.33, 0.22);
        showToast(tr('Fırından taze ürünler toplandı!', 'Collected fresh items from Bakery!'));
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
      spawnBurst(RECT_WINDMILL.x + 88, RECT_WINDMILL.y + 85, '#fef08a', 10, tr('Rüzgar esiyor!', 'Wind is blowing!'));
      showToast(tr('Yel değirmeni rüzgarla hızla dönüyor!', 'The windmill spins in the breeze!'));
      return;
    }
    if (hitTest(RECT_POND, vx, vy)) {
      handlePondTap();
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
    if (hitTest(RECT_WELL, vx, vy)) {
      handleWellTap();
      return;
    }
    if (hitTest(RECT_SHOP, vx, vy)) {
      playNote(493.88, 0.12);
      showModal('shop');
      return;
    }
    if (hitTest(RECT_TOM, vx, vy)) {
      playNote(587.33, 0.12);
      showModal('tom');
      return;
    }
    if (hitTest(RECT_SHIP, vx, vy)) {
      playNote(440, 0.14);
      showModal('ship');
      return;
    }

    for (const sDef of STATIONS) {
      const sSlot = state.stations[sDef.id];
      if (!sSlot.unlocked) continue;
      if (hitTest(sDef.rect, vx, vy)) {
        const now = Date.now();
        if (sSlot.activeGood !== null && sSlot.readyAt > 0 && now >= sSlot.readyAt) {
          const recipe = sDef.recipes.find((r) => r.productGood === sSlot.activeGood) ?? sDef.recipes[0];
          const prodName = goodName(recipe.productGood);
          state.barn[recipe.productGood] += recipe.yieldCount;
          addXp(recipe.xp);
          if (sDef.id === 'mine' && recipe.productGood === 'goldOre' && Math.random() < 0.35) {
            state.diamonds += 1;
          }
          sSlot.activeGood = null;
          sSlot.startedAt = 0;
          sSlot.readyAt = 0;
          playNote(659.25, 0.24);
          spawnBurst(sDef.rect.x + sDef.rect.w / 2, sDef.rect.y + 30, '#fde047', 12, `+${recipe.yieldCount} ${prodName}`);
          saveState(state);
          syncHud();
        } else {
          activeStationId = sDef.id;
          playNote(493.88, 0.12);
          showModal('station');
        }
        return;
      }
    }

    for (const aId of ['chicken', 'cow', 'pig', 'lamb', 'sheep', 'goat'] as AnimalId[]) {
      if (hitTest(ANIMAL_RECTS[aId], vx, vy)) {
        handleAnimalTap(aId);
        return;
      }
    }

    for (const pet of petAgents) {
      if (Math.hypot(vx - pet.x, vy - pet.y) <= 28) {
        pet.jumpUntil = Date.now() + 450;
        addXp(2);
        playNote(698.46, 0.14);
        spawnBurst(pet.x, pet.y - 10, '#fde047', 6, '+2 XP');
        saveState(state);
        syncHud();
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
    const seaY = viewTy + 1250 * camZoom;
    const sky = ctx.createLinearGradient(0, 0, 0, Math.min(h, skyH));
    sky.addColorStop(0, '#82c6ec');
    sky.addColorStop(0.65, '#d0eef8');
    sky.addColorStop(1, '#fff1c8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    if (skyH < h) {
      const meadowBottom = Math.min(h, Math.max(skyH, seaY + 12));
      if (meadowBottom > skyH - 20) {
        const meadow = ctx.createLinearGradient(0, Math.max(0, skyH - 20), 0, Math.max(h, seaY));
        meadow.addColorStop(0, '#b8d974');
        meadow.addColorStop(0.45, '#a2ce62');
        meadow.addColorStop(1, '#81b54e');
        ctx.fillStyle = meadow;
        ctx.fillRect(0, Math.max(0, skyH - 20), w, meadowBottom - Math.max(0, skyH - 20));
      }
    }

    if (seaY < h) {
      const seaGrad = ctx.createLinearGradient(0, Math.max(0, seaY), 0, Math.max(h, seaY + 340 * camZoom));
      seaGrad.addColorStop(0, '#38bdf8');
      seaGrad.addColorStop(0.35, '#0284c7');
      seaGrad.addColorStop(1, '#0369a1');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, Math.max(0, seaY), w, h - Math.max(0, seaY));
    }
  };

  const drawScenery = (tSec: number, now: number) => {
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

    const hill = ctx.createLinearGradient(0,300,0,365);
    hill.addColorStop(0,'#a6c87e');
    hill.addColorStop(.4,'#b8d974');
    hill.addColorStop(1,'#b8d97400');
    ctx.fillStyle = hill;
    ctx.beginPath();
    ctx.moveTo(-800, 355);
    ctx.quadraticCurveTo(100, 270, 950, 340);
    ctx.quadraticCurveTo(1950, 260, 3000, 345);
    ctx.lineTo(3000, 420);
    ctx.lineTo(-800, 420);
    ctx.closePath();
    ctx.fill();

    if (state.season === 'winter') {
      const snowGrad = ctx.createLinearGradient(0, 340, 0, 1250);
      snowGrad.addColorStop(0, '#f8fafc');
      snowGrad.addColorStop(0.55, '#e0f2fe');
      snowGrad.addColorStop(1, '#dbeafe');
      ctx.fillStyle = snowGrad;
    } else if (state.graphicsMode === 'real') {
      ctx.fillStyle = textures.grass;
    } else {
      const grassGrad = ctx.createLinearGradient(0, 340, 0, 1250);
      grassGrad.addColorStop(0, '#84cc16');
      grassGrad.addColorStop(0.5, '#65a30d');
      grassGrad.addColorStop(1, '#4d7c0f');
      ctx.fillStyle = grassGrad;
    }
    ctx.fillRect(WORLD_MIN_X, 340, WORLD_W, 910);

    const drawCloud = (cx: number, cy: number, sc: number) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(cx, cy, 30 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 30 * sc, cy - 10 * sc, 36 * sc, 0, Math.PI * 2);
      ctx.arc(cx + 64 * sc, cy, 28 * sc, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(((160 + tSec * 16) % 3800) - 750, 88, 1.15);
    drawCloud(((960 + tSec * 11) % 3800) - 750, 68, 0.95);
    drawCloud(((1780 + tSec * 14) % 3800) - 750, 98, 1.05);
    drawCloud(((2680 + tSec * 12) % 3800) - 750, 74, 0.9);

    // Wide clickable Fish & Duck Pond
    ctx.save();
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = '#aabc76';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(1595, 290, 215, 76, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
    ctx.lineWidth = 2.5;
    if (state.graphicsMode === 'real') {
      ctx.drawImage(textures.pond, 1380, 214);
    }
    const rip = Math.sin(tSec * 2.5) * 8;
    ctx.beginPath();
    ctx.ellipse(1565 + rip, 280, 52, 13, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 5 colorful swimming pond fish (kept east of pier)
    const fishSpecs: Array<[number, number, number, string]> = [
      [1520, 260, 0.95, '#f97316'],
      [1585, 315, 1.15, '#38bdf8'],
      [1680, 268, 0.85, '#facc15'],
      [1725, 306, 1.05, '#fb7185'],
      [1540, 326, 0.75, '#f59e0b'],
    ];
    for (let f = 0; f < fishSpecs.length; f++) {
      const [bx, by, spd, col] = fishSpecs[f];
      const fx = bx + Math.sin(tSec * spd + f * 1.4) * 38;
      const fy = by + Math.cos(tSec * 1.3 + f) * 7;
      const dir: 1 | -1 = Math.cos(tSec * spd + f * 1.4) >= 0 ? 1 : -1;
      drawCustomPondFish(ctx, fx, fy, dir, col, tSec + f);
    }

    // Two swimming ducks (kept in open water east of pier)
    const duck1X = 1585 + Math.sin(tSec * 0.8) * 65;
    const duck1Y = 274 + Math.cos(tSec * 1.4) * 6;
    drawCustomPondDuck(ctx, duck1X, duck1Y, Math.cos(tSec * 0.8) >= 0 ? 1 : -1, tSec);

    const duck2X = 1665 + Math.sin(tSec * 0.65 + 2.2) * 58;
    const duck2Y = 304 + Math.cos(tSec * 1.2 + 1.5) * 5;
    drawCustomPondDuck(ctx, duck2X, duck2Y, Math.cos(tSec * 0.65 + 2.2) >= 0 ? 1 : -1, tSec + 1.2);

    const pondReady = state.pond.readyAt > 0 && now >= state.pond.readyAt;
    const pondWorking = state.pond.readyAt > 0 && now < state.pond.readyAt;

    // Crisp wooden fishing pier / bridge on west shore (drawn cleanly above water & fish)
    const pierX = 1364;
    const pierW = 104;
    const deckY = 272;
    const deckH = 36;
    const plankCount = 10;
    const plankW = pierW / plankCount;

    // Water shadow under pier
    ctx.fillStyle = 'rgba(3, 105, 161, 0.4)';
    drawRoundedRect(ctx, pierX + 8, deckY + 12, pierW, deckH + 6, 6);
    ctx.fill();

    // Wooden pilings anchored into the pond with water-line ripples
    const pilingXs = [1392, 1426, 1460];
    for (const px of pilingXs) {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.fillRect(px - 4, deckY + deckH, 8, 16);
      ctx.strokeRect(px - 4, deckY + deckH, 8, 16);

      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(px, deckY + deckH + 15, 8 + Math.sin(tSec * 3 + px) * 1.5, 2.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3D front fascia beam under the planks
    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, pierX, deckY + deckH - 2, pierW, 8, 2);
    ctx.fill();
    ctx.stroke();

    // Alternating warm cedar deck planks with highlights & nail heads
    for (let i = 0; i < plankCount; i++) {
      const px = pierX + i * plankW;
      ctx.fillStyle = i % 2 === 0 ? '#ac774b' : '#b45309';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.fillRect(px, deckY, plankW, deckH);
      ctx.strokeRect(px, deckY, plankW, deckH);

      ctx.fillStyle = 'rgba(254, 243, 199, 0.35)';
      ctx.fillRect(px + 2, deckY + 2, plankW - 4, 4);

      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(px + plankW * 0.5, deckY + 8, 1.3, 0, Math.PI * 2);
      ctx.arc(px + plankW * 0.5, deckY + deckH - 6, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // North & south handrail beams + 3 pairs of capped posts
    const drawRailRow = (railY: number, postTopY: number) => {
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, pierX + 2, railY, pierW - 6, 6, 2);
      ctx.fill();
      ctx.stroke();
      for (const rx of [1372, 1414, 1456]) {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(rx - 4, postTopY, 8, 12);
        ctx.strokeRect(rx - 4, postTopY, 8, 12);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(rx - 5, postTopY - 2, 10, 4);
        ctx.strokeRect(rx - 5, postTopY - 2, 10, 4);
      }
    };
    drawRailRow(deckY - 6, deckY - 10);
    drawRailRow(deckY + deckH - 2, deckY + deckH - 8);

    // Fishing rod at pier tip & animated bobber in water
    const rodBaseX = pierX + pierW - 4;
    const rodBaseY = deckY + 4;
    const rodTipX = 1504;
    const rodTipY = 248;
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rodBaseX, rodBaseY);
    ctx.lineTo(rodTipX, rodTipY);
    ctx.stroke();

    const bobStrength = pondWorking || pondReady ? 3.5 : 1.5;
    const bobSpeed = pondWorking || pondReady ? 6.5 : 2.8;
    const bobY = 286 + Math.sin(tSec * bobSpeed) * bobStrength;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(rodTipX, rodTipY);
    ctx.lineTo(rodTipX, bobY);
    ctx.stroke();

    // Ripple around bobber
    const bobRippleR = 8 + Math.sin(tSec * bobSpeed + 0.8) * (pondWorking || pondReady ? 4.5 : 2);
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(rodTipX, bobY + 3, bobRippleR, bobRippleR * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Red-and-white bobber float
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(rodTipX, bobY, 4.5, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(rodTipX, bobY, 4.5, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fishing pond status pill
    ctx.fillStyle = pondReady ? '#fef08a' : 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 1460, 355, 270, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (pondReady) {
      ctx.fillText(tr(`Balık Hazır: +${POND_YIELD_COUNT} Balık Topla!`, `Fish Ready: Collect +${POND_YIELD_COUNT} Fish!`), 1595, 368);
    } else if (pondWorking) {
      const rem = Math.max(1, Math.ceil((state.pond.readyAt - now) / 1000));
      ctx.fillText(tr(`Balık Tutuluyor (${rem} sn)`, `Fishing (${rem}s)`), 1595, 368);
    } else {
      ctx.fillText(tr(`Balık Göleti: ${goodName('wheat')} ile Olta At`, `Fish Pond: Cast with ${goodName('wheat')}`), 1595, 368);
    }
    ctx.restore();

    // Long foreground dirt farm road across left, center, and right wings
    ctx.fillStyle = '#d97706';
    drawRoundedRect(ctx, -580, 972, 3360, 114, 34);
    ctx.fill();
    ctx.fillStyle = '#d5a66a';
    drawRoundedRect(ctx, -566, 984, 3332, 90, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.28)';
    ctx.lineWidth = 3;
    ctx.setLineDash([24, 20]);
    ctx.beginPath();
    ctx.moveTo(-540, 1029);
    ctx.lineTo(2740, 1029);
    ctx.stroke();
    ctx.setLineDash([]);

    const drawTree = (tx: number, ty: number, sc = 1) => {
      if (state.season === 'winter') {
        // Snowy white winter tree with thick fluffy snow blanket on top!
        ctx.save();
        ctx.translate(tx, ty);
        ctx.scale(sc, sc);
        // Soft icy shadow & ground snow mound
        ctx.fillStyle = 'rgba(100, 116, 139, 0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 43, 33, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.ellipse(0, 41, 24, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        // Frosty wooden trunk
        ctx.fillStyle = '#785540';
        ctx.fillRect(-8, 12, 16, 30);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-8, 12, 4, 28);
        // Cool frosty shadowed underside canopy
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.arc(-18, 2, 22, 0, Math.PI * 2);
        ctx.arc(18, 4, 22, 0, Math.PI * 2);
        ctx.arc(0, -12, 27, 0, Math.PI * 2);
        ctx.fill();
        // Bright icy white mid canopy
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(-17, -2, 20, 0, Math.PI * 2);
        ctx.arc(17, -1, 20, 0, Math.PI * 2);
        ctx.arc(-1, -16, 25, 0, Math.PI * 2);
        ctx.fill();
        // Thick plump pure-white snow blanket covering the top!
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-16, -7, 16, Math.PI * 0.9, Math.PI * 2.1);
        ctx.arc(15, -6, 16, Math.PI * 0.9, Math.PI * 2.1);
        ctx.arc(0, -21, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(0, -18, 24, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }
      if (state.graphicsMode === 'real') {
        ctx.drawImage(textures.appleTree, tx - 70 * sc, ty - 60 * sc, 140 * sc, 120 * sc);
        return;
      }
      // Classic bright cartoon tree (original Fun-Hay look!)
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(20, 83, 45, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0, 42, 30, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-8, 12, 16, 30);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(-18, 0, 22, 0, Math.PI * 2);
      ctx.arc(18, 2, 22, 0, Math.PI * 2);
      ctx.arc(0, -14, 27, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(-16, -5, 16, 0, Math.PI * 2);
      ctx.arc(14, -4, 16, 0, Math.PI * 2);
      ctx.arc(-3, -19, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      for (const [ax, ay] of [[-14, -4], [12, -8], [2, -20], [18, 6]]) {
        ctx.beginPath();
        ctx.arc(ax, ay, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    // Left Wing trees
    drawTree(-560, 340, 1.25);
    drawTree(-545, 580, 1.15);
    drawTree(-530, 820, 1.2);
    drawTree(-120, 310, 1.15);
    // Center trees
    drawTree(78, 320, 1.2);
    drawTree(75, 510, 1.1);
    drawTree(85, 730, 1.15);
    drawTree(1300, 285, 1.05);
    drawTree(2135, 285, 1.1);
    drawTree(2130, 440, 1.15);
    drawTree(2130, 680, 1.2);
    drawTree(2090, 860, 1.1);
    // Right Wing trees
    drawTree(2690, 340, 1.2);
    drawTree(2710, 585, 1.15);
    drawTree(2680, 825, 1.2);

    // Golden hay bales in clear meadow spots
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
    drawHayBale(-440, 1142);
    drawHayBale(-210, 1140);
    drawHayBale(110, 1142);
    drawHayBale(765, 1145);
    drawHayBale(1360, 1145);
    drawHayBale(2060, 1145);
    drawHayBale(2350, 1142);
    drawHayBale(2580, 1140);

    // Full-width sunny beach + South Sea & Wooden Harbor Pier
    ctx.save();
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.moveTo(-900, 1214);
    for (let sx = -900; sx <= 3100; sx += 160) {
      ctx.quadraticCurveTo(sx + 80, 1200 + Math.sin(sx * 0.01) * 10, sx + 160, 1214);
    }
    ctx.lineTo(3100, 1266);
    ctx.lineTo(-900, 1266);
    ctx.closePath();
    ctx.fill();

    // Animated white shore foam
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let sx = -900; sx <= 3100; sx += 120) {
      const waveY = 1254 + Math.sin(tSec * 2.2 + sx * 0.02) * 4;
      if (sx === -900) ctx.moveTo(sx, waveY);
      else ctx.lineTo(sx, waveY);
    }
    ctx.stroke();

    // Sea wave crests across south sea
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
    ctx.lineWidth = 3;
    for (const wy of [1310, 1385, 1465, 1525]) {
      for (let wx = -780; wx <= 2980; wx += 260) {
        const shift = ((tSec * 24 + wy) % 260) - 130;
        ctx.beginPath();
        ctx.arc(wx + shift, wy, 28, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    }

    // Swimming sea fish
    const seaFishSpecs: Array<[number, number, number, string]> = [
      [420, 1360, 0.8, '#38bdf8'],
      [1520, 1390, 0.9, '#fb923c'],
      [1820, 1455, 0.7, '#facc15'],
    ];
    for (let i = 0; i < seaFishSpecs.length; i++) {
      const [bx, by, spd, col] = seaFishSpecs[i];
      const fx = bx + Math.sin(tSec * spd + i) * 70;
      const fy = by + Math.cos(tSec * 1.3 + i) * 8;
      const dir: 1 | -1 = Math.cos(tSec * spd + i) >= 0 ? 1 : -1;
      drawCustomPondFish(ctx, fx, fy, dir, col, tSec + i);
    }

    // Wooden Harbor Pier leading from beach to Cargo Ship
    const jettyX = 1005;
    const jettyW = 190;
    const jettyY = 1218;
    const jettyH = 74;
    ctx.fillStyle = 'rgba(3, 105, 161, 0.35)';
    ctx.fillRect(jettyX + 8, jettyY + 12, jettyW, jettyH);

    for (const px of [1024, 1100, 1176]) {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2.5;
      ctx.fillRect(px - 6, jettyY + jettyH, 12, 18);
      ctx.strokeRect(px - 6, jettyY + jettyH, 12, 18);
    }

    const plankRows = 6;
    const pH = jettyH / plankRows;
    for (let r = 0; r < plankRows; r++) {
      const py = jettyY + r * pH;
      ctx.fillStyle = r % 2 === 0 ? '#b45309' : '#d97706';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.fillRect(jettyX, py, jettyW, pH);
      ctx.strokeRect(jettyX, py, jettyW, pH);
    }
    ctx.fillStyle = '#78350f';
    ctx.fillRect(jettyX - 4, jettyY, 8, jettyH);
    ctx.fillRect(jettyX + jettyW - 4, jettyY, 8, jettyH);
    ctx.restore();
  };

  const drawBuildings = (tSec: number, now: number) => {
    const roofTiles = (x: number, y: number, width: number) => {
      ctx.save();
      ctx.clip();
      for (let row = 0; row < 7; row++) {
        const top = y - (row+1)*11;
        ctx.fillStyle = '#53251d39';
        ctx.fillRect(x,top,width,2);
        ctx.fillStyle = '#ffefbc36';
        ctx.fillRect(x,top+2,width,1);
        for (let left=x+(row%2)*11; left<x+width; left+=22) {
          ctx.fillRect(left,top,1,11);
        }
      }
      ctx.restore();
      ctx.fillStyle = '#3d241837';
      ctx.fillRect(x+17,y+2,width-34,8);
    };
    ctx.fillStyle = '#43662b32';
    for (const cx of [610,910]) {
      ctx.beginPath();
      ctx.ellipse(cx,387,128,14,0,0,Math.PI*2);
      ctx.fill();
    }
    // 1. Red Barn & Silo
    ctx.save();
    ctx.fillStyle = 'rgba(46,47,25,.28)';
    ctx.beginPath();
    ctx.ellipse(276, 393, 166, 17, 0, 0, Math.PI*2);
    ctx.fill();
    const metal = ctx.createLinearGradient(368,0,428,0);
    metal.addColorStop(0, '#667884');
    metal.addColorStop(.7, '#e4e7de');
    metal.addColorStop(1, '#a4b3ba');
    ctx.fillStyle = metal;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 368, 212, 60, 178, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(398, 220, 30, Math.PI, 0);
    ctx.fill();

    const siding = ctx.createLinearGradient(0,260,0,394);
    siding.addColorStop(0,'#a43e2e');
    siding.addColorStop(.22,'#e35c43');
    siding.addColorStop(1,'#c84933');
    ctx.fillStyle = siding;
    ctx.strokeStyle = '#692c24';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 180, 260, 198, 134, 10);
    ctx.fill();
    ctx.stroke();

    for (let x=190; x<375; x+=14) {
      ctx.fillStyle = '#48161070';
      ctx.fillRect(x,268,2,123);
      ctx.fillStyle = '#ffbc8350';
      ctx.fillRect(x+2,268,1,123);
    }
    ctx.fillStyle = '#b84332';
    ctx.beginPath();
    ctx.moveTo(166, 268);
    ctx.lineTo(279, 194);
    ctx.lineTo(392, 268);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    roofTiles(166, 268, 226);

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
    ctx.fillText(tr('Ahır & Silo', 'Barn & Silo'), 279, 400);
    ctx.restore();

    // 2. Farmhouse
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

    ctx.fillStyle = '#5388a5';
    ctx.beginPath();
    ctx.moveTo(498, 266);
    ctx.lineTo(620, 196);
    ctx.lineTo(742, 266);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    roofTiles(498, 266, 244);

    ctx.fillStyle = '#92400e';
    drawRoundedRect(ctx, 598, 314, 44, 72, 6);
    ctx.fill();
    for (const wx of [536,666]) {
      const glass = ctx.createLinearGradient(wx,294,wx+25,332);
      glass.addColorStop(0,'#55778b');
      glass.addColorStop(1,'#c4e1dc');
      ctx.fillStyle = glass;
      ctx.fillRect(wx,294,38,38);
      ctx.strokeRect(wx,294,38,38);
      ctx.fillStyle = '#fff6d9';
      ctx.fillRect(wx+17,294,4,38);
      ctx.fillRect(wx,311,38,4);
      ctx.fillStyle = '#865433';
      ctx.fillRect(wx-6,332,50,6);
    }
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, 522, 378, 196, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    const houseLabel = state.farmName.length > 20 ? `${state.farmName.slice(0, 19)}...` : state.farmName;
    ctx.fillText(houseLabel, 620, 396);
    ctx.restore();

    // 3. Village Bakery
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
    roofTiles(810, 278, 226);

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
      ctx.fillText(tr('Fırın Hazır!', 'Bakery Ready!'), 923, 203 + bob);
    }

    ctx.fillStyle = 'rgba(255, 251, 235, 0.95)';
    drawRoundedRect(ctx, 858, 378, 130, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(tr('Köy Fırını', 'Bakery'), 923, 396);
    ctx.restore();

    // 4. Spinning Wooden Windmill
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
    ctx.fillText(tr('Yel Değirmeni', 'Windmill'), 1188, 378);
    ctx.restore();
  };

  const drawPlots = (tSec: number, now: number) => {
    ctx.save();
    ctx.fillStyle = 'rgba(164, 53, 15, 0.16)';
    drawRoundedRect(ctx, 134, 440, 834, 434, 24);
    ctx.fill();
    ctx.strokeStyle = '#ad6534';
    ctx.lineWidth = 5;
    ctx.stroke();

    for (let i = 0; i < state.plots.length; i++) {
      const r = getPlotRect(i);
      const plot = state.plots[i];
      const isReady = plot.crop !== null && now >= plot.readyAt;
      const isGrowing = plot.crop !== null && now < plot.readyAt;

      ctx.fillStyle = isReady ? '#c98a43' : isGrowing ? '#a45e34' : '#ad6534';
      ctx.strokeStyle = isReady ? '#fde047' : '#814421';
      ctx.lineWidth = isReady ? 3.5 : 2.5;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      if (state.graphicsMode === 'real') {
        ctx.globalAlpha = isGrowing ? 0.63 : 0.94;
        ctx.drawImage(textures.earth, r.x + 2, r.y + 2, r.w - 4, r.h - 4);
      } else {
        // Classic crisp cartoon furrow rows (original Fun-Hay look!)
        ctx.strokeStyle = isGrowing ? 'rgba(120, 53, 15, 0.38)' : 'rgba(120, 53, 15, 0.52)';
        ctx.lineWidth = 4;
        for (let fy = r.y + 18; fy < r.y + r.h - 10; fy += 18) {
          ctx.beginPath();
          ctx.moveTo(r.x + 12, fy);
          ctx.lineTo(r.x + r.w - 12, fy);
          ctx.stroke();
        }
      }
      ctx.restore();

      if (!plot.crop) {
        continue;
      }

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
        ctx.fillText(tr('Biç!', 'Reap!'), r.x + r.w / 2, r.y + r.h - 11);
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
        ctx.fillText(`${goodName(plot.crop)} ${rem}s`, r.x + r.w / 2, r.y + r.h - 12);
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
      ctx.fillStyle = !slot.unlocked ? 'rgba(164, 158, 128, 0.38)' : isReady ? '#d0ec86' : '#b1d768';
      ctx.strokeStyle = isReady ? '#fde047' : '#ad6534';
      ctx.lineWidth = isReady ? 5 : 4;
      drawRoundedRect(ctx, r.x, r.y, r.w, r.h, 18);
      ctx.fill();
      ctx.stroke();

      if (state.graphicsMode === 'real') {
        ctx.fillStyle = textures.grass;
        ctx.fill();
      }
      ctx.fillStyle = '#578437';
      for (let gx = r.x + 32; gx < r.x + r.w - 28; gx += 62) {
        ctx.beginPath();
        ctx.arc(gx, r.y + 42, 3.5, 0, Math.PI * 2);
        ctx.arc(gx + 6, r.y + 40, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#b45309';
      for (let fx = r.x + 20; fx < r.x + r.w - 18; fx += 48) {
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
        } else if (def.id === 'pig') {
          drawCustomPig(ctx, agent, isReady, now, tSec);
        } else if (def.id === 'lamb') {
          drawCustomLamb(ctx, agent, isReady, now, tSec);
        } else if (def.id === 'sheep') {
          drawCustomSheep(ctx, agent, isReady, now, tSec);
        } else {
          drawCustomGoat(ctx, agent, isReady, now, tSec);
        }
      }
      ctx.globalAlpha = 1;

      if (isReady) {
        drawPenReadyProp(ctx, def.id, r.x + r.w - 40, r.y + r.h - 62, tSec);
      }

      const badgeW = r.w - 28;
      const badgeX = r.x + 14;
      const badgeY = r.y + r.h - 38;
      ctx.fillStyle = isReady ? '#fef08a' : 'rgba(255, 251, 235, 0.95)';
      drawRoundedRect(ctx, badgeX, badgeY, badgeW, 28, 12);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const title = animalTitle(def);
      const feedName = goodName(def.feedGood);
      const prodName = goodName(def.productGood);
      if (!slot.unlocked) {
        ctx.fillText(tr(`${title} · ${def.unlockCost} Altın`, `${title} · ${def.unlockCost} Coins`), r.x + r.w / 2, badgeY + 14);
      } else if (isReady) {
        ctx.fillText(tr(`${title}: +${def.yieldCount} ${prodName} Topla!`, `${title}: Collect +${def.yieldCount} ${prodName}!`), r.x + r.w / 2, badgeY + 14);
      } else if (isWorking) {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        ctx.fillText(tr(`${title}: ${prodName} (${rem} sn)`, `${title}: ${prodName} (${rem}s)`), r.x + r.w / 2, badgeY + 14);
      } else {
        ctx.fillText(tr(`${title}: ${feedName} Ver → +${def.yieldCount} ${prodName}`, `${title}: Feed ${feedName} → +${def.yieldCount} ${prodName}`), r.x + r.w / 2, badgeY + 14);
      }
      ctx.restore();
    }
  };

  const drawVehiclesAndLandmarks = (tSec: number, now: number) => {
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
    ctx.fillText(tr('Siparişler', 'Orders'), 257, 1013);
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
    ctx.fillText(tr('Teslimat', 'Delivery'), tx + 105, ty + 9);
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
    const tractorReadyLabel =
      state.tractorUsedAtLevel >= state.level
        ? tr(`Traktör (Sv.${state.level + 1})`, `Tractor (Lv.${state.level + 1})`)
        : tr('Traktör', 'Tractor');
    ctx.fillText(tractorReadyLabel, rx + 90, ry + 3);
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
    ctx.fillText(tr('Satış Tezgahı', 'Roadside Shop'), 1829, 1020);
    ctx.restore();

    // 4b. Helper Tom right beside the Roadside Shop!
    {
      const tx = RECT_TOM.x + RECT_TOM.w / 2;
      const ty = RECT_TOM.y + 84;
      const tomRemMs = Math.max(0, (state.tomCooldownUntil ?? 0) - now);
      const tomReady = tomRemMs <= 0;
      const bob = tomReady ? Math.sin(tSec * 4.5) * 3 : 0;

      ctx.save();
      // Ground shadow
      ctx.fillStyle = 'rgba(20, 83, 45, 0.28)';
      ctx.beginPath();
      ctx.ellipse(tx, ty + 20, 34, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Small delivery crate beside Tom
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2.4;
      drawRoundedRect(ctx, tx + 18, ty - 2, 26, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.fillRect(tx + 21, ty + 3, 20, 3);

      // Boots / legs
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(tx - 12, ty + 2 + bob, 9, 16);
      ctx.fillRect(tx + 3, ty + 2 + bob, 9, 16);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(tx - 14, ty + 14 + bob, 12, 6);
      ctx.fillRect(tx + 2, ty + 14 + bob, 12, 6);

      // Yellow shirt & blue Hay Day overalls
      ctx.fillStyle = '#fef08a';
      drawRoundedRect(ctx, tx - 14, ty - 24 + bob, 28, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#2563eb';
      drawRoundedRect(ctx, tx - 13, ty - 14 + bob, 26, 20, 6);
      ctx.fill();
      ctx.fillRect(tx - 10, ty - 22 + bob, 5, 10);
      ctx.fillRect(tx + 5, ty - 22 + bob, 5, 10);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(tx - 7.5, ty - 12 + bob, 2.2, 0, Math.PI * 2);
      ctx.arc(tx + 7.5, ty - 12 + bob, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Waving arms (waves happily when ready!)
      ctx.strokeStyle = '#fed7aa';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (tomReady) {
        const wave = Math.sin(tSec * 7.5) * 6;
        ctx.moveTo(tx - 14, ty - 18 + bob);
        ctx.lineTo(tx - 26, ty - 34 + wave + bob);
        ctx.moveTo(tx + 14, ty - 18 + bob);
        ctx.lineTo(tx + 22, ty - 8 + bob);
      } else {
        ctx.moveTo(tx - 14, ty - 18 + bob);
        ctx.lineTo(tx - 19, ty - 6);
        ctx.moveTo(tx + 14, ty - 18 + bob);
        ctx.lineTo(tx + 19, ty - 6);
      }
      ctx.stroke();

      // Head
      ctx.fillStyle = '#fed7aa';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(tx, ty - 38 + bob, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Signature red Tom cap
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(tx, ty - 42 + bob, 16, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b91c1c';
      drawRoundedRect(ctx, tx - 14, ty - 44 + bob, 32, 6, 3);
      ctx.fill();
      ctx.stroke();

      // Eyes & smile (or sleepy closed eyes + Zzz when resting!)
      if (tomReady) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(tx - 5.5, ty - 37 + bob, 2.2, 0, Math.PI * 2);
        ctx.arc(tx + 5.5, ty - 37 + bob, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(tx - 9, ty - 32 + bob, 2.4, 0, Math.PI * 2);
        ctx.arc(tx + 9, ty - 32 + bob, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(tx, ty - 33 + bob, 4.5, 0.15, Math.PI - 0.15);
        ctx.stroke();
      } else {
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx - 8, ty - 36);
        ctx.lineTo(tx - 3, ty - 36);
        ctx.moveTo(tx + 3, ty - 36);
        ctx.lineTo(tx + 8, ty - 36);
        ctx.stroke();
        const zOff = (tSec * 14) % 18;
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('Zzz', tx + 22, ty - 48 - zOff);
      }

      // Status pill beneath Tom
      const badgeText = tomReady
        ? tr('Tom · Hazır!', 'Tom · Ready!')
        : `Tom · ${Math.floor(Math.ceil(tomRemMs / 1000) / 60)}:${String(Math.ceil(tomRemMs / 1000) % 60).padStart(2, '0')}`;
      ctx.fillStyle = tomReady ? '#fef08a' : 'rgba(255, 251, 235, 0.95)';
      ctx.strokeStyle = tomReady ? '#b45309' : '#64748b';
      ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, tx - 52, ty + 20, 104, 24, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(badgeText, tx, ty + 36);
      ctx.restore();
    }

    // 5. Interactive Water Well (100 Coins unlock -> tap for sellable Water)
    ctx.save();
    const wx = RECT_WELL.x + RECT_WELL.w / 2;
    const wy = RECT_WELL.y + RECT_WELL.h / 2 - 4;
    const wellUnlocked = state.well.unlocked;
    const wellReady = wellUnlocked && now >= state.well.readyAt;
    const wellRefilling = wellUnlocked && now < state.well.readyAt;

    ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
    ctx.beginPath();
    ctx.ellipse(wx, wy + 28, 44, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stone masonry base
    ctx.fillStyle = wellUnlocked ? '#94a3b8' : '#a8a29e';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, wx - 34, wy - 6, 68, 36, 12);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(wx - 32, wy + 8);
    ctx.lineTo(wx + 32, wy + 8);
    ctx.moveTo(wx - 30, wy + 20);
    ctx.lineTo(wx + 30, wy + 20);
    ctx.stroke();

    // Rim + water or locked planks
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(wx, wy - 6, 33, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (wellUnlocked) {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(wx, wy - 6, 25, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.6;
      const ripple = 7 + Math.sin(tSec * 3.5) * 3.5;
      ctx.beginPath();
      ctx.ellipse(wx, wy - 6, ripple, ripple * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(wx - 24, wy - 10, 48, 8);
    }

    // Timber posts + crossbeam + hanging bucket
    ctx.fillStyle = '#78350f';
    ctx.fillRect(wx - 27, wy - 44, 7, 38);
    ctx.fillRect(wx + 20, wy - 44, 7, 38);
    ctx.fillRect(wx - 27, wy - 40, 54, 5);

    const bucketDrop = wellRefilling ? 18 : wellReady ? 8 + Math.sin(tSec * 3) * 2.5 : 10;
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx, wy - 36);
    ctx.lineTo(wx, wy - 36 + bucketDrop);
    ctx.stroke();
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, wx - 7, wy - 36 + bucketDrop, 14, 11, 2);
    ctx.fill();
    ctx.stroke();

    // Red shingled roof
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wx - 42, wy - 38);
    ctx.lineTo(wx, wy - 66);
    ctx.lineTo(wx + 42, wy - 38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Floating water droplet indicator when ready
    if (wellReady) {
      const dropY = wy - 76 + Math.sin(tSec * 4) * 3.5;
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(wx, dropY - 12);
      ctx.bezierCurveTo(wx + 9, dropY - 1, wx + 9, dropY + 8, wx, dropY + 8);
      ctx.bezierCurveTo(wx - 9, dropY + 8, wx - 9, dropY - 1, wx, dropY - 12);
      ctx.fill();
      ctx.stroke();
    }

    // Well status pill
    ctx.fillStyle = wellReady ? '#e0f2fe' : 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, RECT_WELL.x + 2, RECT_WELL.y + RECT_WELL.h - 28, RECT_WELL.w - 4, 24, 12);
    ctx.fill();
    ctx.fillStyle = wellUnlocked ? '#0369a1' : '#78350f';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (!wellUnlocked) {
      ctx.fillText(
        tr(`Su Kuyusu · ${WELL_UNLOCK_COST} Altın`, `Water Well · ${WELL_UNLOCK_COST} Coins`, `Bush Well · ${WELL_UNLOCK_COST} Gold`),
        wx,
        RECT_WELL.y + RECT_WELL.h - 16,
      );
    } else if (wellReady) {
      ctx.fillText(
        tr(
          `Su Kuyusu: Bas → +${WELL_YIELD_COUNT} ${goodName('water')}`,
          `Water Well: Tap → +${WELL_YIELD_COUNT} ${goodName('water')}`,
          `Bush Well: Tap → +${WELL_YIELD_COUNT} ${goodName('water')}`,
        ),
        wx,
        RECT_WELL.y + RECT_WELL.h - 16,
      );
    } else {
      const rem = Math.max(1, Math.ceil((state.well.readyAt - now) / 1000));
      ctx.fillText(
        tr(`Su Kuyusu: Doluyor (${rem} sn)`, `Water Well: Refilling (${rem}s)`, `Bush Well: Refilling (${rem}s)`),
        wx,
        RECT_WELL.y + RECT_WELL.h - 16,
      );
    }
    ctx.restore();

    // 6. Sea Harbor Cargo Ship (Unlocks at Level 18 or 1223)
    ctx.save();
    const shipUnlocked = state.level >= SHIP_UNLOCK_LEVEL;
    const shipOffsetX = shipAnimActive ? Math.sin(shipAnimT * Math.PI) * 560 : 0;
    const sx = RECT_SHIP.x + RECT_SHIP.w / 2 + shipOffsetX;
    const sy = RECT_SHIP.y + 130 + Math.sin(tSec * 2.2) * 4;

    if (shipUnlocked) {
      // Sea wake under hull
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 46, 138, 18, 0, 0, Math.PI * 2);
      ctx.stroke();

      // White cabin + red-striped funnel with steam puff
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, sx - 62, sy - 42, 86, 46, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(sx - 36, sy - 78, 22, 36);
      ctx.strokeRect(sx - 36, sy - 78, 22, 36);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sx - 36, sy - 78, 22, 9);

      const puff = (tSec * 0.9) % 1;
      ctx.fillStyle = `rgba(255, 255, 255, ${(1 - puff) * 0.75})`;
      ctx.beginPath();
      ctx.arc(sx - 25 - puff * 18, sy - 86 - puff * 26, 8 + puff * 9, 0, Math.PI * 2);
      ctx.fill();

      // Wooden cargo crates on deck
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, sx + 34, sy - 22, 28, 22, 4);
      ctx.fill();
      ctx.stroke();
      drawRoundedRect(ctx, sx + 66, sy - 18, 24, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Tall mast & billowing sail
      ctx.fillStyle = '#78350f';
      ctx.fillRect(sx + 48, sy - 86, 8, 86);
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(sx + 56, sy - 82);
      ctx.quadraticCurveTo(sx + 108, sy - 54, sx + 56, sy - 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Curved navy ship hull + red trim + brass portholes
      ctx.fillStyle = '#1e3a8a';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(sx - 122, sy + 2);
      ctx.lineTo(sx + 132, sy + 2);
      ctx.quadraticCurveTo(sx + 114, sy + 42, sx + 82, sy + 44);
      ctx.lineTo(sx - 92, sy + 44);
      ctx.quadraticCurveTo(sx - 118, sy + 36, sx - 122, sy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(sx - 102, sy + 32, 198, 8);

      ctx.fillStyle = '#facc15';
      for (const px of [-68, -32, 4, 40, 76]) {
        ctx.beginPath();
        ctx.arc(sx + px, sy + 18, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Wooden harbor lock sign waiting for Level 18
      ctx.fillStyle = '#78350f';
      ctx.fillRect(sx - 8, sy - 26, 16, 46);
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, sx - 76, sy - 64, 152, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400e';
      ctx.font = 'bold 14px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tr('Seviye 18 Limanı', 'Level 18 Harbor'), sx, sy - 42);
    }

    // Ship status pill
    ctx.fillStyle = shipUnlocked ? '#e0f2fe' : 'rgba(255, 251, 235, 0.96)';
    drawRoundedRect(ctx, RECT_SHIP.x + 30, RECT_SHIP.y + RECT_SHIP.h - 32, RECT_SHIP.w - 60, 26, 13);
    ctx.fill();
    ctx.fillStyle = shipUnlocked ? '#0369a1' : '#92400e';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      shipUnlocked
        ? tr('Kargo Gemisi Hazır! Bas → Yükle', 'Cargo Ship Ready! Tap to Load')
        : tr("Gemi: Açmak için Seviye 18'e geçmelisin", 'Ship: Reach Level 18 to unlock'),
      RECT_SHIP.x + RECT_SHIP.w / 2,
      RECT_SHIP.y + RECT_SHIP.h - 19,
    );
    ctx.restore();
  };

  const drawSingleDecoration = (id: DecoId, tSec: number, isHeld: boolean) => {
    const def = DECORATIONS.find((d) => d.id === id);
    if (!def) return;
    const pos = isHeld ? { x: placingCursorX, y: placingCursorY } : getDecoPos(id);
    ctx.save();
    ctx.translate(pos.x, pos.y);
    if (isHeld || decoMoveMode) {
      const pulse = 0.55 + 0.35 * Math.sin(tSec * (isHeld ? 7 : 4.5));
      ctx.strokeStyle = isHeld ? `rgba(34, 197, 94, ${pulse})` : `rgba(14, 165, 233, ${pulse})`;
      ctx.fillStyle = isHeld ? 'rgba(74, 222, 128, 0.28)' : 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = isHeld ? 4 : 3;
      ctx.beginPath();
      ctx.ellipse(0, 12, isHeld ? 46 : 42, isHeld ? 20 : 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (isHeld) {
        ctx.translate(0, -6);
        ctx.globalAlpha = 0.9;
      }
    }

      if (id === 'flowerArch') {
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 10, 32, Math.PI, 0);
        ctx.stroke();
        for (const [bx, by, col] of [
          [-30, 0, '#f43f5e'],
          [-20, -14, '#facc15'],
          [0, -22, '#ec4899'],
          [20, -14, '#fb923c'],
          [30, 0, '#f43f5e'],
        ] as Array<[number, number, string]>) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(bx, by, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (id === 'scarecrow') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-3, -14, 6, 44);
        ctx.fillRect(-24, -4, 48, 5);
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(-10, -8, 20, 22);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(0, -18, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.ellipse(0, -24, 15, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-8, -34, 16, 10);
      } else if (id === 'fountain') {
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 12, 34, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(0, 11, 26, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-6, -12, 12, 24);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 2.5;
        const arcPulse = Math.sin(tSec * 4) * 2;
        ctx.beginPath();
        ctx.arc(-11, -10, 11 + arcPulse, Math.PI, Math.PI * 1.85);
        ctx.arc(11, -10, 11 + arcPulse, Math.PI * 1.15, Math.PI * 2);
        ctx.stroke();
      } else if (id === 'picnicTable') {
        ctx.fillStyle = '#92400e';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2;
        ctx.fillRect(-32, 8, 64, 7);
        ctx.fillRect(-26, -6, 52, 8);
        ctx.strokeRect(-26, -6, 52, 8);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-14, -6, 28, 6);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-20, 2, 6, 20);
        ctx.fillRect(14, 2, 6, 20);
      } else if (id === 'windmillMini') {
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, 24);
        ctx.lineTo(-8, -12);
        ctx.lineTo(8, -12);
        ctx.lineTo(14, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(-11, -12);
        ctx.lineTo(0, -28);
        ctx.lineTo(11, -12);
        ctx.closePath();
        ctx.fill();
        ctx.save();
        ctx.translate(0, -10);
        ctx.rotate(tSec * 1.8);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(18, 0);
        ctx.moveTo(0, -18);
        ctx.lineTo(0, 18);
        ctx.stroke();
        ctx.restore();
      } else if (id === 'goldenStatue') {
        ctx.fillStyle = '#94a3b8';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.fillRect(-18, 8, 36, 16);
        ctx.strokeRect(-18, 8, 36, 16);
        const glow = Math.sin(tSec * 3) * 0.15 + 0.85;
        ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
        ctx.strokeStyle = '#a16207';
        ctx.beginPath();
        ctx.moveTo(0, -26);
        ctx.lineTo(7, -10);
        ctx.lineTo(24, -8);
        ctx.lineTo(11, 2);
        ctx.lineTo(15, 16);
        ctx.lineTo(0, 8);
        ctx.lineTo(-15, 16);
        ctx.lineTo(-11, 2);
        ctx.lineTo(-24, -8);
        ctx.lineTo(-7, -10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
  };

  const drawDecorations = (tSec: number) => {
    for (const id of state.decorations) {
      if (placingDeco === id) continue;
      drawSingleDecoration(id, tSec, false);
    }
  };

  const drawStations = (tSec: number, now: number) => {
    for (const def of STATIONS) {
      const slot = state.stations[def.id];
      if (!slot.unlocked) continue;
      const r = def.rect;
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2 - 4;
      const isReady = slot.activeGood !== null && slot.readyAt > 0 && now >= slot.readyAt;
      const isWorking = slot.activeGood !== null && now < slot.readyAt;

      ctx.save();
      ctx.fillStyle = 'rgba(20, 83, 45, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx, r.y + r.h - 14, r.w * 0.42, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      if (def.id === 'bbq') {
        // Outdoor BBQ Patio & Kettle Grill
        ctx.fillStyle = '#d6d3d1';
        ctx.strokeStyle = '#78716c';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 58, cy - 8, 116, 56, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 18, cy + 12, 6, 26);
        ctx.fillRect(cx + 12, cy + 12, 6, 26);
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy + 8, 28, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        ctx.fillRect(cx - 24, cy + 3, 48, 6);
        const smk = (tSec * 0.9) % 1;
        ctx.fillStyle = `rgba(255, 255, 255, ${(1 - smk) * 0.7})`;
        ctx.beginPath();
        ctx.arc(cx - 8, cy - 10 - smk * 28, 6 + smk * 7, 0, Math.PI * 2);
        ctx.arc(cx + 10, cy - 18 - smk * 22, 5 + smk * 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (def.id === 'dairy') {
        // Blue-and-white Dairy Shed
        ctx.fillStyle = '#e0f2fe';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 12, 108, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.moveTo(cx - 64, cy - 10);
        ctx.lineTo(cx, cy - 46);
        ctx.lineTo(cx + 64, cy - 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        drawRoundedRect(ctx, cx - 18, cy + 4, 36, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(cx - 10, cy + 24, 20, 20);
      } else if (def.id === 'sweetShop') {
        // Pink Candy & Ice Cream Shop
        ctx.fillStyle = '#fce7f3';
        ctx.strokeStyle = '#be185d';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 12, 108, 56, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#ec4899' : '#ffffff';
          ctx.fillRect(cx - 60 + i * 20, cy - 28, 20, 16);
        }
        ctx.strokeRect(cx - 60, cy - 28, 120, 16);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(cx, cy - 42, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (def.id === 'pastryShop') {
        // Golden Pastry Boutique
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 12, 112, 56, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#ffffff';
          ctx.fillRect(cx - 62 + i * 20.6, cy - 28, 20.6, 16);
        }
        ctx.strokeRect(cx - 62, cy - 28, 124, 16);
        ctx.fillStyle = '#fbcfe8';
        drawRoundedRect(ctx, cx - 22, cy + 4, 44, 18, 5);
        ctx.fill();
      } else if (def.id === 'mine') {
        // Mine Cave & Rails
        ctx.fillStyle = '#64748b';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 68, cy + 44);
        ctx.lineTo(cx - 44, cy - 34);
        ctx.lineTo(cx + 44, cy - 34);
        ctx.lineTo(cx + 68, cy + 44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(cx, cy + 44, 30, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(cx - 28, cy - 12, 6, 0, Math.PI * 2);
        ctx.arc(cx + 26, cy - 6, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (def.id === 'sushiBar') {
        // Japanese Timber Sushi Counter with Dark Teal Pagoda Roof & Red Lanterns
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 58, cy - 10, 116, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400e';
        ctx.fillRect(cx - 50, cy + 16, 100, 12);
        ctx.fillStyle = '#134e4a';
        ctx.strokeStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(cx - 72, cy - 8);
        ctx.quadraticCurveTo(cx, cy - 52, cx + 72, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const lanSway = Math.sin(tSec * 2.8) * 2.5;
        for (const lx of [cx - 42, cx + 42]) {
          ctx.fillStyle = '#ef4444';
          ctx.strokeStyle = '#991b1b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(lx + lanSway, cy + 2, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 18, cy + 20, 36, 6);
      } else if (def.id === 'yogurtShop') {
        // Cream & Sky-Blue Striped Yogurt Boutique
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 56, 10);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#ffffff';
          ctx.fillRect(cx - 62 + i * 20.6, cy - 26, 20.6, 16);
        }
        ctx.strokeRect(cx - 62, cy - 26, 124, 16);
        ctx.fillStyle = '#f472b6';
        ctx.strokeStyle = '#be185d';
        ctx.beginPath();
        ctx.arc(cx, cy - 40, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0f2fe';
        drawRoundedRect(ctx, cx - 22, cy + 6, 44, 18, 5);
        ctx.fill();
      } else if (def.id === 'fishery') {
        // Seaside Fish Grill House (Balıkçı) with Brick Stove Chimney, Cooking Smoke & Sizzling Skillet
        ctx.fillStyle = '#b45309';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2.5;
        ctx.fillRect(cx + 26, cy - 52, 18, 32);
        ctx.strokeRect(cx + 26, cy - 52, 18, 32);
        const fSmk = (tSec * 0.85) % 1;
        ctx.fillStyle = `rgba(255, 255, 255, ${(1 - fSmk) * 0.75})`;
        ctx.beginPath();
        ctx.arc(cx + 35, cy - 58 - fSmk * 26, 6 + fSmk * 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#e0f2fe';
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 58, cy - 10, 116, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1e3a8a';
        ctx.beginPath();
        ctx.moveTo(cx - 66, cy - 8);
        ctx.lineTo(cx, cy - 46);
        ctx.lineTo(cx + 66, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(cx - 4, cy + 12, 20, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 14, cy + 12);
        ctx.lineTo(cx + 26, cy + 4);
        ctx.lineTo(cx + 26, cy + 20);
        ctx.closePath();
        ctx.fill();
      } else if (def.id === 'kebabShop') {
        // Brick Kebab Grill (Kebapçı) with copper chimney, glowing embers & red roof
        ctx.fillStyle = '#b45309';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2.5;
        ctx.fillRect(cx - 34, cy - 50, 18, 28);
        ctx.strokeRect(cx - 34, cy - 50, 18, 28);
        const kSmk = (tSec * 0.9) % 1;
        ctx.fillStyle = `rgba(255, 255, 255, ${(1 - kSmk) * 0.7})`;
        ctx.beginPath();
        ctx.arc(cx - 25, cy - 56 - kSmk * 24, 6 + kSmk * 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.moveTo(cx - 64, cy - 8);
        ctx.lineTo(cx, cy - 44);
        ctx.lineTo(cx + 64, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        drawRoundedRect(ctx, cx - 24, cy + 10, 48, 20, 5);
        ctx.fill();
      } else if (def.id === 'juiceBar') {
        // Tropical Juice Bar (Meyve Suyucu) with orange-green striped awning & citrus roof sign
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 10, 108, 56, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#f97316' : '#22c55e';
          ctx.fillRect(cx - 60 + i * 20, cy - 26, 20, 16);
        }
        ctx.strokeRect(cx - 60, cy - 26, 120, 16);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#ca8a04';
        ctx.beginPath();
        ctx.arc(cx, cy - 40, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(cx - 20, cy + 8, 12, 16);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(cx + 8, cy + 8, 12, 16);
      } else if (def.id === 'iceCreamParlor') {
        // Pastel Pink & Sky-Blue Ice Cream Parlor (Dondurmacı)
        ctx.fillStyle = '#fbcfe8';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 56, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#ec4899' : '#38bdf8';
          ctx.fillRect(cx - 62 + i * 20.6, cy - 26, 20.6, 16);
        }
        ctx.strokeRect(cx - 62, cy - 26, 124, 16);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(cx - 8, cy - 30);
        ctx.lineTo(cx + 8, cy - 30);
        ctx.lineTo(cx, cy - 48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(cx, cy - 49, 10, 0, Math.PI * 2);
        ctx.fill();
      } else if (def.id === 'coffeeShop') {
        // Espresso Brown & Cream Café (Kahveci) with steaming coffee cup emblem
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 10, 108, 56, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#78350f' : '#fef3c7';
          ctx.fillRect(cx - 60 + i * 20, cy - 26, 20, 16);
        }
        ctx.strokeRect(cx - 60, cy - 26, 120, 16);
        ctx.fillStyle = '#451a03';
        drawRoundedRect(ctx, cx - 14, cy - 46, 28, 16, 4);
        ctx.fill();
        const cSmk = (tSec * 0.8) % 1;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - cSmk) * 0.8})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy - 54 - cSmk * 16, 4, 0, Math.PI * 2);
        ctx.stroke();
      } else if (def.id === 'pharmacy') {
        // Crisp White & Emerald-Green Village Pharmacy (Eczane)
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.moveTo(cx - 64, cy - 8);
        ctx.lineTo(cx, cy - 44);
        ctx.lineTo(cx + 64, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(cx - 6, cy + 2, 12, 30);
        ctx.fillRect(cx - 15, cy + 11, 30, 12);
      } else if (def.id === 'cookieShop') {
        // Caramel Cookie House (Kurabiyeci) with giant chocolate-chip cookie roof sign
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 10, 108, 52, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(cx - 62, cy - 8);
        ctx.lineTo(cx, cy - 42);
        ctx.lineTo(cx + 62, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(cx, cy - 40, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.arc(cx - 4, cy - 42, 2.2, 0, Math.PI * 2);
        ctx.arc(cx + 4, cy - 38, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (def.id === 'pastaShop') {
        // Italian Red-Green-White Striped Trattoria (Makarnacı)
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#b91c1c';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 52, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i === 0 ? '#16a34a' : i === 1 ? '#ffffff' : '#dc2626';
          ctx.fillRect(cx - 60 + i * 40, cy - 26, 40, 16);
        }
        ctx.strokeRect(cx - 60, cy - 26, 120, 16);
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#ca8a04';
        ctx.beginPath();
        ctx.arc(cx, cy - 38, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (def.id === 'greengrocer') {
        // Lush Green & Yellow Striped Produce Market Stall (Manav)
        ctx.fillStyle = '#fef9c3';
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 54, cy - 10, 108, 52, 8);
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#facc15';
          ctx.fillRect(cx - 60 + i * 20, cy - 26, 20, 16);
        }
        ctx.strokeRect(cx - 60, cy - 26, 120, 16);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(cx - 18, cy + 16, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(cx + 18, cy + 16, 7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Golden Wheat Flour Market (Un Market) with toast emblem & bakery window
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 3;
        drawRoundedRect(ctx, cx - 56, cy - 10, 112, 52, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.moveTo(cx - 64, cy - 8);
        ctx.lineTo(cx, cy - 44);
        ctx.lineTo(cx + 64, cy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        drawRoundedRect(ctx, cx - 22, cy + 6, 44, 24, 5);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(cx, cy - 25, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isReady && slot.activeGood) {
        const bob = Math.sin(tSec * 5) * 4;
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, cx - 44, r.y - 6 + bob, 88, 22, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#78350f';
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tr('Hazır!', 'Ready!'), cx, r.y + 5 + bob);
      }

      ctx.fillStyle = isReady ? '#fef08a' : 'rgba(255, 251, 235, 0.96)';
      drawRoundedRect(ctx, r.x + 8, r.y + r.h - 24, r.w - 16, 22, 11);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (isWorking && slot.activeGood) {
        const rem = Math.max(1, Math.ceil((slot.readyAt - now) / 1000));
        ctx.fillText(`${goodName(slot.activeGood)} (${rem} sn)`, cx, r.y + r.h - 13);
      } else {
        ctx.fillText(stationTitle(def), cx, r.y + r.h - 13);
      }
      ctx.restore();
    }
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

    if (!isPlaying) {
      // Gentle scenic pan across the sunny farm behind the start screen
      camX = 1100 + Math.sin(tSec * 0.2) * 180;
      camY = 580 + Math.cos(tSec * 0.16) * 45;
      clampCamera();
    }

    if (truckAnimActive) {
      truckAnimT += dt * 0.48;
      if (truckAnimT >= 1) {
        truckAnimActive = false;
        truckAnimT = 0;
      }
    }
    if (shipAnimActive) {
      shipAnimT += dt * 0.35;
      if (shipAnimT >= 1) {
        shipAnimActive = false;
        shipAnimT = 0;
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
      pig: state.animals.pig.unlocked,
      lamb: state.animals.lamb.unlocked,
      sheep: state.animals.sheep.unlocked,
      goat: state.animals.goat.unlocked,
    });
    updatePetAgents(petAgents, dt, now);

    if (
      (openModal === 'bakery' ||
        openModal === 'station' ||
        (openModal === 'tom' && (state.tomCooldownUntil ?? 0) > Date.now())) &&
      ts - lastModalRefreshAt > 450
    ) {
      lastModalRefreshAt = ts;
      renderModalContent();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackdropFull(screenW, screenH);

    const viewTx = screenW / 2 - camX * camZoom;
    const viewTy = screenH / 2 - camY * camZoom;
    ctx.setTransform(dpr * camZoom, 0, 0, dpr * camZoom, dpr * viewTx, dpr * viewTy);
    drawScenery(tSec, now);
    drawBuildings(tSec, now);
    drawPlots(tSec, now);
    drawAnimalPens(tSec, now);
    drawDecorations(tSec);
    drawStations(tSec, now);
    drawVehiclesAndLandmarks(tSec, now);
    for (const pet of petAgents) {
      drawCustomPet(ctx, pet, now, tSec);
    }
    if (placingDeco && state.decorations.includes(placingDeco)) {
      drawSingleDecoration(placingDeco, tSec, true);
    }
    if (state.effectsEnabled !== false) {
      drawEffects();
    }

    // Realistic sunlight rays, atmospheric depth, soft shadows & golden dust motes!
    if (state.graphicsMode === 'real') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Warm diagonal sunlight beams from top-left
      const sunGrad = ctx.createRadialGradient(
        screenW * 0.12,
        screenH * 0.04,
        12,
        screenW * 0.18,
        screenH * 0.14,
        Math.max(screenW, screenH) * 0.78,
      );
      sunGrad.addColorStop(0, 'rgba(255, 248, 214, 0.34)');
      sunGrad.addColorStop(0.32, 'rgba(255, 232, 168, 0.14)');
      sunGrad.addColorStop(0.7, 'rgba(255, 224, 150, 0.02)');
      sunGrad.addColorStop(1, 'rgba(20, 42, 24, 0.18)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, screenW, screenH);

      // Gentle soft-edge cinematic vignette for photographic depth
      const vigGrad = ctx.createRadialGradient(
        screenW * 0.5,
        screenH * 0.5,
        Math.min(screenW, screenH) * 0.36,
        screenW * 0.5,
        screenH * 0.5,
        Math.max(screenW, screenH) * 0.76,
      );
      vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vigGrad.addColorStop(1, 'rgba(18, 28, 16, 0.24)');
      ctx.fillStyle = vigGrad;
      ctx.fillRect(0, 0, screenW, screenH);

      // Subtle floating sunlit pollen/dust motes
      ctx.fillStyle = 'rgba(255, 250, 220, 0.55)';
      for (let i = 0; i < 22; i++) {
        const px = ((i * 113 + tSec * (8 + (i % 4) * 3)) % (screenW + 20)) - 10;
        const py = ((i * 79 + Math.sin(tSec * 0.7 + i) * 18) % (screenH + 20) + screenH + 20) % (screenH + 20) - 10;
        const r = 1.1 + (i % 3) * 0.55;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (state.graphicsMode === 'charcoal') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Soft charcoal crosshatch shading strokes
      ctx.strokeStyle = 'rgba(15, 15, 15, 0.08)';
      ctx.lineWidth = 1.1;
      for (let x = -screenH; x < screenW + screenH; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + screenH * 0.42, screenH);
        ctx.stroke();
      }
      // Subtle paper edge vignette
      const cg = ctx.createRadialGradient(
        screenW * 0.5,
        screenH * 0.5,
        Math.min(screenW, screenH) * 0.34,
        screenW * 0.5,
        screenH * 0.5,
        Math.max(screenW, screenH) * 0.74,
      );
      cg.addColorStop(0, 'rgba(255, 255, 255, 0)');
      cg.addColorStop(1, 'rgba(15, 15, 15, 0.36)');
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, screenW, screenH);
    }

    // Subtle seasonal atmosphere tint (controlled in Ayarlar!)
    const curSeason: FarmSeason = state.season ?? 'spring';
    if (curSeason !== 'spring') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (curSeason === 'summer') {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
        ctx.fillRect(0, 0, screenW, screenH);
      } else if (curSeason === 'autumn') {
        ctx.fillStyle = 'rgba(234, 88, 12, 0.12)';
        ctx.fillRect(0, 0, screenW, screenH);
      } else if (curSeason === 'winter') {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
        ctx.fillRect(0, 0, screenW, screenH);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        for (let i = 0; i < 36; i++) {
          const sx = ((i * 97 + tSec * (24 + (i % 5) * 6)) % (screenW + 40)) - 20;
          const sy = ((i * 61 + tSec * (38 + (i % 4) * 10)) % (screenH + 40)) - 20;
          ctx.fillRect(sx, sy, 3 + (i % 2), 3 + (i % 2));
        }
      }
    }

    // Subtle dimension overlays for 1D (flat ruler line) & 4D (shimmering tesseract portal!)
    const curDimLoop: FarmDimension = state.dimension ?? '2d';
    if (curDimLoop === '1d') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bandH = Math.max(84, Math.min(132, screenH * 0.18));
      const bandY = (screenH - bandH) / 2;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.fillRect(0, 0, screenW, bandY);
      ctx.fillRect(0, bandY + bandH, screenW, screenH - (bandY + bandH));
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(2, bandY, screenW - 4, bandH);
      // 1D ruler tick marks along top & bottom edges
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 1.5;
      for (let x = 20; x < screenW; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, bandY);
        ctx.lineTo(x, bandY + 8);
        ctx.moveTo(x, bandY + bandH - 8);
        ctx.lineTo(x, bandY + bandH);
        ctx.stroke();
      }
    } else if (curDimLoop === '4d') {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const hue = (tSec * 48) % 360;
      const g = ctx.createLinearGradient(0, 0, screenW, screenH);
      g.addColorStop(0, `hsla(${hue}, 92%, 65%, 0.18)`);
      g.addColorStop(0.5, `hsla(${(hue + 120) % 360}, 92%, 65%, 0.04)`);
      g.addColorStop(1, `hsla(${(hue + 240) % 360}, 92%, 65%, 0.18)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, screenW, screenH);

      // Subtle glowing 4D hypercube wireframe floating in top-right / corners
      const drawHypercube = (cx: number, cy: number, r: number, ang: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = `hsla(${(hue + 60) % 360}, 95%, 78%, 0.55)`;
        ctx.lineWidth = 1.6;
        const pts = (rad: number, a: number) =>
          [0, 1, 2, 3].map((i) => {
            const th = a + (i * Math.PI) / 2;
            return [Math.cos(th) * rad, Math.sin(th) * rad] as const;
          });
        const outer = pts(r, ang);
        const inner = pts(r * (0.48 + 0.16 * Math.sin(tSec * 2.2)), -ang * 1.15);
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const n = (i + 1) % 4;
          ctx.moveTo(outer[i][0], outer[i][1]);
          ctx.lineTo(outer[n][0], outer[n][1]);
          ctx.moveTo(inner[i][0], inner[i][1]);
          ctx.lineTo(inner[n][0], inner[n][1]);
          ctx.moveTo(outer[i][0], outer[i][1]);
          ctx.lineTo(inner[i][0], inner[i][1]);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawHypercube(screenW - 58, 120, 26, tSec * 0.9);
      drawHypercube(54, screenH - 120, 22, -tSec * 0.75);
    }

    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('beforeunload', handleBeforeUnload);
    saveState(state);
  };
}
