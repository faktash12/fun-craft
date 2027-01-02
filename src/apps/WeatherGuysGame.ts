/**
 * WEATHER GUYS — 2-3-4 Kişilik Parti Oyunu (BOTSUZ!)
 * 5 oyun:
 *  1. Devden Kaçma      (Dev bulut canavarından kaç!)
 *  2. Tank Blast        (Tank savaşı · duvarlardan seken mermiler!)
 *  3. Kutu Oyunu        (Gizemli kutuları aç, yıldız topla, TNT'den kaç!)
 *  4. Aşçı Hizmeti      (İstenen yemekleri kap, tezgaha yetiştir!)
 *  5. Saklambaç Oyunu   (1 Ebe arar, diğerleri çalı ve kutularda saklanır!)
 *
 * Oda Kur (sağ üst) & IP Adress (sol alt) & Başla (sol alt, herkes katılınca).
 * Same-device browser tabs sync live via BroadcastChannel using the room code/IP.
 */

import { connectMqttWs, type SimpleMqttClient } from '../utils/mqttWs';

type ModeId = 'dev' | 'tank' | 'kutu' | 'asci' | 'saklambac' | 'parkour' | 'labirent' | 'tavuk' | 'hidrojen' | 'hafiza' | 'kus' | 'gures' | 'kedi' | 'flying';
type KutuTheme = 'uzay' | 'doga' | 'seker' | 'col';
type ScreenMode = 'menu' | 'kutuTheme' | 'playing' | 'roundEnd' | 'cupEnd';

function kutuThemeIconSvg(theme: KutuTheme, size = 56): string {
  switch (theme) {
    case 'uzay':
      return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="4" width="56" height="56" rx="14" fill="#0f172a"/>
        <circle cx="16" cy="18" r="2" fill="#fef08a"/>
        <circle cx="48" cy="15" r="2.2" fill="#bae6fd"/>
        <circle cx="50" cy="48" r="1.8" fill="#ffffff"/>
        <ellipse cx="32" cy="34" rx="22" ry="7" fill="none" stroke="#38bdf8" stroke-width="3.2" transform="rotate(-18 32 34)"/>
        <circle cx="32" cy="34" r="12" fill="#a855f7" stroke="#f0abfc" stroke-width="2"/>
      </svg>`;
    case 'doga':
      return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="4" width="56" height="56" rx="14" fill="#bae6fd"/>
        <circle cx="46" cy="18" r="7" fill="#fde047"/>
        <path d="M4 46 Q20 34 38 44 Q50 36 60 46 V60 H4 Z" fill="#22c55e"/>
        <rect x="20" y="34" width="6" height="16" rx="2" fill="#78350f"/>
        <circle cx="23" cy="28" r="11" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
      </svg>`;
    case 'seker':
      return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="4" width="56" height="56" rx="14" fill="#fce7f3"/>
        <rect x="29" y="34" width="6" height="20" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
        <circle cx="32" cy="26" r="15" fill="#f472b6" stroke="#be185d" stroke-width="2.4"/>
        <path d="M22 26 A10 10 0 0 1 42 26" fill="none" stroke="#fef08a" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="32" cy="26" r="4" fill="#ffffff"/>
      </svg>`;
    case 'col':
      return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="4" y="4" width="56" height="56" rx="14" fill="#fde68a"/>
        <circle cx="46" cy="18" r="8" fill="#fb923c"/>
        <polygon points="10,48 28,22 46,48" fill="#eab308" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
        <path d="M4 46 Q24 40 42 46 Q52 43 60 48 V60 H4 Z" fill="#d97706"/>
      </svg>`;
  }
}

interface PlayerConfig {
  idx: number;
  name: string;
  keyHint: string;
  fireHint: string;
  color: string;
  stroke: string;
  kind: 'water' | 'fire' | 'leaf' | 'air';
  up: string;
  down: string;
  left: string;
  right: string;
  fire: string;
  fireAlt: string;
}

interface PlayerState {
  idx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  alive: boolean;
  found: boolean;
  roundScore: number;
  carrying: FoodKind | null;
  stunTimer: number;
  fireCd: number;
  bobPhase: number;
  touchX: number;
  touchY: number;
  touchFire: boolean;
  onGround: boolean;
  jumpsLeft: number;
  jumpHeld: boolean;
  cpX: number;
  cpY: number;
}

interface ParkourPlat {
  x: number;
  y: number;
  w: number;
  h: number;
  kind:
    | 'spike'
    | 'saw'
    | 'lake'
    | 'bridge'
    | 'island'
    | 'crusher'
    | 'trampoline'
    | 'banana'
    | 'swim'
    | 'shark'
    | 'quizBoard'
    | 'quizPad'
    | 'invisWall'
    | 'checkpoint'
    | 'finish';
  baseX?: number;
  baseY?: number;
  range?: number;
  speed?: number;
  phase?: number;
  r?: number;
  gap?: number;
  label?: string;
  correct?: boolean;
}

interface TavukHazard {
  x: number;
  w: number;
  side: 'floor' | 'ceil' | 'mid';
  kind: 'pit' | 'spike' | 'saw' | 'checkpoint' | 'finish';
  y?: number;
  r?: number;
  baseY?: number;
  range?: number;
  speed?: number;
  phase?: number;
}

interface ParkourBomb {
  x: number;
  y: number;
  r: number;
  timer: number;
  maxTimer: number;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  owner: number;
  bounces: number;
  life: number;
}

interface WallRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

type FoodKind = 'pizza' | 'burger' | 'corba' | 'taco' | 'patates' | 'sushi';
interface FoodPickup {
  x: number;
  y: number;
  kind: FoodKind;
}

interface HidingSpot {
  x: number;
  y: number;
  r: number;
  kind: 'bush' | 'cloud' | 'box' | 'tree' | 'rock' | 'barrel' | 'tent' | 'secret';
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

interface ChatMessage {
  id: string;
  sender: string;
  color: string;
  text: string;
}

interface RoomMember {
  id: string;
  slot: number;
  name: string;
  isLocal: boolean;
}

const PLAYERS: PlayerConfig[] = [
  {
    idx: 0,
    name: 'Su',
    keyHint: 'WASD / OKLAR',
    fireHint: 'E / SPACE',
    color: '#2563eb',
    stroke: '#1e3a8a',
    kind: 'water',
    up: 'KeyW',
    down: 'KeyS',
    left: 'KeyA',
    right: 'KeyD',
    fire: 'KeyE',
    fireAlt: 'Space',
  },
  {
    idx: 1,
    name: 'Ateş',
    keyHint: 'OKLAR',
    fireHint: 'ENTER',
    color: '#dc2626',
    stroke: '#7f1d1d',
    kind: 'fire',
    up: 'ArrowUp',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    right: 'ArrowRight',
    fire: 'Enter',
    fireAlt: 'Slash',
  },
  {
    idx: 2,
    name: 'Yaprak',
    keyHint: 'IJKL',
    fireHint: 'U',
    color: '#16a34a',
    stroke: '#14532d',
    kind: 'leaf',
    up: 'KeyI',
    down: 'KeyK',
    left: 'KeyJ',
    right: 'KeyL',
    fire: 'KeyU',
    fireAlt: 'KeyO',
  },
  {
    idx: 3,
    name: 'Hava',
    keyHint: 'TFGH',
    fireHint: 'R',
    color: '#ffffff',
    stroke: '#64748b',
    kind: 'air',
    up: 'KeyT',
    down: 'KeyG',
    left: 'KeyF',
    right: 'KeyH',
    fire: 'KeyR',
    fireAlt: 'KeyY',
  },
];

interface ModeDef {
  id: ModeId;
  title: string;
  desc: string;
  accent: string;
}

const MODES: ModeDef[] = [
  { id: 'dev', title: 'Devden Kaçma', desc: 'Kocaman dev canavardan kaç, son kalan kazanır!', accent: '#dc2626' },
  { id: 'tank', title: 'Tank Blast', desc: 'Ateş et, seken mermilerle rakipleri vur!', accent: '#2563eb' },
  { id: 'kutu', title: 'Kutu Oyunu', desc: 'Zar at, 1’den 100’e ilerle! Merdivene çık, yılandan kaç!', accent: '#eab308' },
  { id: 'asci', title: 'Aşçı Hizmeti', desc: 'İstenen yemeği kapıp üst tezgaha hızlıca götür!', accent: '#ea580c' },
  { id: 'saklambac', title: 'Saklambaç Oyunu', desc: 'Ebe arasın, diğerleri çalı ve kutulara saklansın!', accent: '#16a34a' },
  { id: 'parkour', title: 'Parkour', desc: 'Diken, testere ve göl köprülerinden yürüyerek geç, gittikçe zorlaşır!', accent: '#8b5cf6' },
  { id: 'labirent', title: 'Labirent', desc: 'Upuzun labirentte dumanların içinden yolu bul, sondaki altını ilk sen kap!', accent: '#06b6d4' },
  { id: 'tavuk', title: 'Tavuk Parkuru', desc: 'Tavukla koş! Ortaya basınca yukarı çık, yukarıdayken basınca aşağı in!', accent: '#f59e0b' },
  { id: 'hidrojen', title: 'Hidrojen Araba Yarışı', desc: 'Altınları kap, Reflex Pistinde 5 turu ilk bitiren kazanır!', accent: '#0ea5e9' },
  { id: 'hafiza', title: 'Hafıza Oyunu', desc: 'Tam 10 tur! Sırayla kartları aç, aynı çiftleri bul ve en çok puanı topla!', accent: '#ec4899' },
  { id: 'kus', title: 'Nişan Kuşu', desc: 'Uçan kuşlara nişan al ve vur! En çok kuş vuran kazanır!', accent: '#10b981' },
  { id: 'gures', title: 'Güreş', desc: 'Rakiplerini minderden dışarı it! Sonda kalan kazanır!', accent: '#ef4444' },
  { id: 'kedi', title: 'Kedi Sesini Tahmin Et!', desc: 'Sesi dinle, hangi kedinin miyavladığını ilk sen bil!', accent: '#f97316' },
  { id: 'flying', title: 'Flying Weather', desc: 'Tıklayarak süzül, engellerin arasından geç! Son kalan kazanır!', accent: '#0ea5e9' },
];

const FOOD_META: Record<FoodKind, { label: string; color: string }> = {
  pizza: { label: 'Pizza', color: '#facc15' },
  burger: { label: 'Burger', color: '#f97316' },
  corba: { label: 'Çorba', color: '#38bdf8' },
  taco: { label: 'Taco', color: '#eab308' },
  patates: { label: 'Patates Kızartması', color: '#f59e0b' },
  sushi: { label: 'Sushi', color: '#f43f5e' },
};
const ALL_FOODS: FoodKind[] = ['pizza', 'burger', 'corba', 'taco', 'patates', 'sushi'];
const pickRandomFood = (): FoodKind => ALL_FOODS[Math.floor(Math.random() * ALL_FOODS.length)];

// Classic 10x10 Snakes & Ladders (Yılanlar ve Merdivenler) 1-100 board!
const BOARD_LADDERS: Record<number, number> = {
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  51: 67,
  71: 91,
  80: 99,
};
const BOARD_SNAKES: Record<number, number> = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  98: 78,
};

function squareToGrid(sq: number): { col: number; row: number } {
  const s = Math.max(1, Math.min(100, sq)) - 1;
  const rowFromBottom = Math.floor(s / 10);
  const offset = s % 10;
  const col = rowFromBottom % 2 === 0 ? offset : 9 - offset;
  const row = 9 - rowFromBottom;
  return { col, row };
}

function diceFaceSvg(val: number, size = 56): string {
  const pips: Record<number, Array<[number, number]>> = {
    1: [[28, 28]],
    2: [[16, 16], [40, 40]],
    3: [[16, 16], [28, 28], [40, 40]],
    4: [[16, 16], [40, 16], [16, 40], [40, 40]],
    5: [[16, 16], [40, 16], [28, 28], [16, 40], [40, 40]],
    6: [[16, 14], [40, 14], [16, 28], [40, 28], [16, 42], [40, 42]],
  };
  const dots = (pips[val] || pips[1])
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.2" fill="#0f172a"/>`)
    .join('');
  return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
    <rect x="3" y="3" width="50" height="50" rx="11" fill="#ffffff" stroke="#0f172a" stroke-width="3.2"/>
    ${dots}
  </svg>`;
}

function makeRoomPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function miniGuySvg(kind: PlayerConfig['kind'], color: string, stroke: string, size = 28): string {
  switch (kind) {
    case 'water':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M24 5 C35 19 39 27 37 35 C35 42 13 42 11 35 C9 27 13 19 24 5 Z" fill="${color}" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="19" cy="28" r="2.3" fill="#fff"/><circle cx="29" cy="28" r="2.3" fill="#fff"/>
        <circle cx="19" cy="28" r="1.2" fill="#0f172a"/><circle cx="29" cy="28" r="1.2" fill="#0f172a"/>
        <path d="M20 33 Q24 37 28 33" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'fire':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M24 4 C30 14 39 20 37 33 C35 43 13 43 11 33 C9 22 17 16 20 11 C21 15 24 14 24 4 Z" fill="${color}" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="19" cy="28" r="2.3" fill="#fff"/><circle cx="29" cy="28" r="2.3" fill="#fff"/>
        <circle cx="19" cy="28" r="1.2" fill="#0f172a"/><circle cx="29" cy="28" r="1.2" fill="#0f172a"/>
        <path d="M20 34 Q24 38 28 34" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'leaf':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M10 38 C10 16 24 8 40 8 C40 26 30 39 10 38 Z" fill="${color}" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="12" y1="36" x2="34" y2="14" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="21" cy="23" r="2.2" fill="#fff"/><circle cx="29" cy="25" r="2.2" fill="#fff"/>
        <circle cx="21" cy="23" r="1.1" fill="#0f172a"/><circle cx="29" cy="25" r="1.1" fill="#0f172a"/>
      </svg>`;
    case 'air':
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M11 34 A9 9 0 0 1 17 18 A11 11 0 0 1 36 20 A8 8 0 0 1 38 35 H14 Z" fill="${color}" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="20" cy="27" r="2.2" fill="#0f172a"/><circle cx="29" cy="27" r="2.2" fill="#0f172a"/>
        <path d="M21 31 Q24.5 34 28 31" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  }
}

function modeIconSvg(id: ModeId, size = 46): string {
  switch (id) {
    case 'dev':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="28" cy="28" r="20" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
        <polygon points="18,22 25,26 18,28" fill="#fef08a"/>
        <polygon points="38,22 31,26 38,28" fill="#fef08a"/>
        <path d="M18 38 L23 34 L28 38 L33 34 L38 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    case 'tank':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="10" y="24" width="32" height="22" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8"/>
        <rect x="30" y="30" width="20" height="8" rx="3" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.4"/>
        <circle cx="25" cy="35" r="8" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.4"/>
      </svg>`;
    case 'kutu':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="10" y="10" width="36" height="36" rx="8" fill="#facc15" stroke="#854d0e" stroke-width="3"/>
        <line x1="10" y1="22" x2="46" y2="22" stroke="#92400e" stroke-width="2.4"/>
        <text x="28" y="40" text-anchor="middle" font-size="22" font-weight="900" fill="#854d0e">?</text>
      </svg>`;
    case 'asci':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="20" cy="20" r="9" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>
        <circle cx="36" cy="20" r="9" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>
        <circle cx="28" cy="14" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>
        <rect x="16" y="24" width="24" height="10" rx="3" fill="#f8fafc" stroke="#64748b" stroke-width="2.4"/>
        <rect x="10" y="38" width="36" height="10" rx="5" fill="#ea580c" stroke="#7c2d12" stroke-width="2.4"/>
      </svg>`;
    case 'saklambac':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="20" cy="34" r="12" fill="#22c55e" stroke="#14532d" stroke-width="2.6"/>
        <circle cx="36" cy="34" r="12" fill="#16a34a" stroke="#14532d" stroke-width="2.6"/>
        <circle cx="28" cy="24" r="13" fill="#4ade80" stroke="#14532d" stroke-width="2.6"/>
        <circle cx="23" cy="26" r="3" fill="#fff"/><circle cx="23" cy="26" r="1.5" fill="#0f172a"/>
        <circle cx="33" cy="26" r="3" fill="#fff"/><circle cx="33" cy="26" r="1.5" fill="#0f172a"/>
      </svg>`;
    case 'parkour':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="38" width="16" height="10" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="2.4"/>
        <rect x="24" y="28" width="14" height="10" rx="3" fill="#a855f7" stroke="#581c87" stroke-width="2.4"/>
        <rect x="38" y="16" width="12" height="10" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.4"/>
        <path d="M14 34 Q22 14 31 24" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>
        <circle cx="31" cy="22" r="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
      </svg>`;
    case 'labirent':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="8" y="8" width="40" height="40" rx="8" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
        <path d="M16 16 H40 V28 H24 V40 H36" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="40" cy="40" r="4.5" fill="#facc15"/>
      </svg>`;
    case 'tavuk':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
        <ellipse cx="27" cy="32" rx="12" ry="10" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
        <circle cx="33" cy="22" r="7" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
        <path d="M30 15 Q32 10 35 14 Q38 11 38 16" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
        <polygon points="39,21 45,23 39,25" fill="#f97316"/>
        <circle cx="35" cy="21" r="1.5" fill="#0f172a"/>
        <path d="M14 16 L14 10 M11 13 L14 10 L17 13" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 40 L14 46 M11 43 L14 46 L17 43" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'hidrojen':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#0f172a" stroke="#0ea5e9" stroke-width="2.5"/>
        <rect x="13" y="24" width="30" height="12" rx="5" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>
        <rect x="20" y="18" width="14" height="8" rx="3" fill="#0284c7" stroke="#bae6fd" stroke-width="1.6"/>
        <circle cx="19" cy="37" r="4.5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="37" cy="37" r="4.5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="10" cy="30" r="3" fill="#67e8f9"/>
        <text x="28" y="15" text-anchor="middle" font-size="8" font-weight="900" fill="#7dd3fc">H2</text>
      </svg>`;
    case 'hafiza':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="7" y="10" width="22" height="32" rx="5" fill="#1e293b" stroke="#ec4899" stroke-width="2.5"/>
        <text x="18" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#f9a8d4">?</text>
        <rect x="27" y="14" width="22" height="32" rx="5" fill="#fdf2f8" stroke="#ec4899" stroke-width="2.5"/>
        <polygon points="38,21 40.5,27 47,27 42,31 44,37 38,33.5 32,37 34,31 29,27 35.5,27" fill="#facc15" stroke="#b45309" stroke-width="1.4"/>
      </svg>`;
    case 'kus':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#bae6fd" stroke="#10b981" stroke-width="2.5"/>
        <ellipse cx="28" cy="30" rx="11" ry="8" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
        <polygon points="38,28 45,30 38,32" fill="#facc15"/>
        <circle cx="33" cy="28" r="1.8" fill="#0f172a"/>
        <circle cx="28" cy="28" r="16" fill="none" stroke="#ef4444" stroke-width="2.2"/>
        <path d="M28 9 V17 M28 39 V47 M9 28 H17 M39 28 H47" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'gures':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#1e293b" stroke="#ef4444" stroke-width="2.5"/>
        <circle cx="28" cy="28" r="18" fill="#fde68a" stroke="#dc2626" stroke-width="3"/>
        <circle cx="21" cy="28" r="6.5" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
        <circle cx="35" cy="28" r="6.5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      </svg>`;
    case 'kedi':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#ffedd5" stroke="#f97316" stroke-width="2.5"/>
        <polygon points="15,24 17,12 25,20" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
        <polygon points="41,24 39,12 31,20" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
        <circle cx="28" cy="30" r="13" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>
        <circle cx="23" cy="28" r="2" fill="#0f172a"/><circle cx="33" cy="28" r="2" fill="#0f172a"/>
        <polygon points="26,32 30,32 28,35" fill="#f43f5e"/>
      </svg>`;
    case 'flying':
      return `<svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="6" width="44" height="44" rx="12" fill="#bae6fd" stroke="#0ea5e9" stroke-width="2.5"/>
        <rect x="36" y="6" width="8" height="14" rx="2" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
        <rect x="36" y="36" width="8" height="14" rx="2" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
        <circle cx="22" cy="26" r="6.5" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
        <path d="M11 32 A11 12 0 0 1 33 32 Z" fill="rgba(224,242,254,0.48)" stroke="#ffffff" stroke-width="1.6"/>
        <ellipse cx="22" cy="34" rx="16" ry="6" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
        <circle cx="15" cy="34" r="1.6" fill="#fde047"/><circle cx="22" cy="35.5" r="1.6" fill="#38bdf8"/><circle cx="29" cy="34" r="1.6" fill="#fde047"/>
      </svg>`;
  }
}

export function mountWeatherGuysGame(
  container: HTMLElement,
  onChime?: (freq: number, dur?: number) => void,
): () => void {
  let screen: ScreenMode = 'menu';
  let activeMode: ModeId = 'dev';
  let selectedMenuMode: ModeId = 'dev';
  let targetPlayers: 2 | 3 | 4 = 4;
  let trophies: number[] = [0, 0, 0, 0];
  const isTouchDevice =
    (typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches ||
        window.matchMedia?.('(any-pointer: coarse)').matches ||
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth <= 960)) ||
    false;
  let touchPadsOpen = isTouchDevice;
  let cupMode = false;
  let cupIndex = 0;

  // Room / IP Address lobby state (NO bots when playing in a room; bots ONLY when playing solo!)
  let roomOpen = false;
  let ipModalOpen = false;
  let ipModalMode: 'create' | 'join' = 'join';
  let roomCode = '';
  let roomRole: 'none' | 'host' | 'guest' = 'none';
  let roomMembers: RoomMember[] = [];
  let roomStatusMsg = '';
  let myPeerId = `p-${Math.random().toString(36).slice(2, 9)}`;
  let mySlot = 0;
  let channel: BroadcastChannel | null = null;
  let mqttClient: SimpleMqttClient | null = null;
  let mqttTopic = '';
  let joinRetryTimer: number | null = null;
  let joinConfirmTimer: number | null = null;
  let guestConfirmed = false;
  let netSyncAcc = 0;
  const remoteInputs: Record<number, { ix: number; iy: number; firing: boolean }> = {};
  let chatOpen = false;
  let unreadChat = 0;
  let chatMessages: ChatMessage[] = [
    { id: 'sys-1', sender: 'Oyun', color: '#fde047', text: 'Selam! Tek oynarken botlarla 4 kişi olursunuz. Oda kurunca gerçek kişilerle oynarsınız!' },
  ];
  let botRollTimer = 0;

  const isBotPlayer = (idx: number): boolean =>
    roomRole === 'none' ? idx > 0 : roomMembers.length <= 1 ? idx > 0 : false;
  const escHtml = (s: string): string =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));

  // Dynamic match state
  let worldW = 900;
  let worldH = 540;
  let roundTimer = 0;
  let hidePhaseTimer = 0;
  let giantX = 450;
  let giantY = 270;
  let giantSpeed = 128;
  let seekerIdx = 0;
  let wantedFood: FoodKind = 'pizza';
  let winnerIndices: number[] = [];
  let playersState: PlayerState[] = [];
  let bullets: Bullet[] = [];
  let walls: WallRect[] = [];
  let foods: FoodPickup[] = [];
  let hidingSpots: HidingSpot[] = [];
  let parkourPlats: ParkourPlat[] = [];
  let parkourBombs: ParkourBomb[] = [];
  let parkourBombTimer = 0;
  let parkourCamX = 0;
  const PK_W = 8200;
  const PK_H = 540;
  let mazeFogCanvas: HTMLCanvasElement | null = null;
  let mazeCamX = 0;
  let tavukHazards: TavukHazard[] = [];
  let tavukCamX = 0;
  const TAVUK_W = 6200;
  const TAVUK_H = 540;
  const TAVUK_FLOOR_Y = 430;
  const TAVUK_CEIL_Y = 110;
  let tavukGrav: Record<number, 1 | -1> = {};
  let tavukFlipCd: Record<number, number> = {};
  let tavukFlipPrev: Record<number, boolean> = {};
  let carLap: Record<number, number> = {};
  let carHalfPassed: Record<number, boolean> = {};
  let carBoostTimer: Record<number, number> = {};
  let carTurboCd: Record<number, number> = {};
  let carWp: Record<number, number> = {};
  let h2Pickups: Array<{ x: number; y: number; active: boolean; respawn: number }> = [];
  let memCards: number[] = [];
  let memMatched: boolean[] = [];
  let memFlipped: number[] = [];
  let memTurn = 0;
  let memLockTimer = 0;
  let memBotTimer = 0;
  let memCursor = 0;
  let memKnown: Record<number, number> = {};
  let memRound = 1;
  let kusBirds: Array<{ x: number; y: number; vx: number; r: number; color: string; gold: boolean; wing: number }> = [];
  let kediTarget = 0;
  let kediRound = 1;
  let kediRevealTimer = 0;
  let kediWinnerIdx: number | null = null;
  let kediBotTimer = 1.6;
  let kediMsg = 'Sesi dinle ve doğru kediyi seç!';
  let flyPipes: Array<{ x: number; w: number; gapY: number; gapH: number; passed: Record<number, boolean> }> = [];
  let flySpawnTimer = 0;
  let flyPrevTap: Record<number, boolean> = {};
  const playCatSound = (kind: number): void => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = new AC();
      const now = ac.currentTime;
      const g = ac.createGain();
      g.connect(ac.destination);
      if (kind === 0) {
        // Miyav! (clear formant-swept two-tone cat meow)
        const o = ac.createOscillator();
        const f = ac.createBiquadFilter();
        f.type = 'bandpass';
        f.Q.setValueAtTime(2.6, now);
        f.frequency.setValueAtTime(750, now);
        f.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
        f.frequency.exponentialRampToValueAtTime(820, now + 0.48);
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(560, now);
        o.frequency.exponentialRampToValueAtTime(860, now + 0.15);
        o.frequency.exponentialRampToValueAtTime(520, now + 0.48);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.28, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        o.connect(f);
        f.connect(g);
        o.start(now);
        o.stop(now + 0.52);
      } else if (kind === 1) {
        // Meow! (warm deep cat meow)
        const o = ac.createOscillator();
        const f = ac.createBiquadFilter();
        f.type = 'lowpass';
        f.Q.setValueAtTime(3.2, now);
        f.frequency.setValueAtTime(520, now);
        f.frequency.exponentialRampToValueAtTime(1150, now + 0.22);
        f.frequency.exponentialRampToValueAtTime(480, now + 0.62);
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(260, now);
        o.frequency.exponentialRampToValueAtTime(390, now + 0.2);
        o.frequency.exponentialRampToValueAtTime(215, now + 0.62);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.22, now + 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.64);
        o.connect(f);
        f.connect(g);
        o.start(now);
        o.stop(now + 0.66);
      } else if (kind === 2) {
        // Mrrr... (warm purring cat trill)
        const o = ac.createOscillator();
        const lfo = ac.createOscillator();
        const lfoGain = ac.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(135, now);
        lfo.frequency.setValueAtTime(24, now);
        lfoGain.gain.setValueAtTime(0.14, now);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
        lfo.connect(lfoGain);
        lfoGain.connect(g.gain);
        o.connect(g);
        lfo.start(now);
        o.start(now);
        lfo.stop(now + 0.8);
        o.stop(now + 0.8);
      } else {
        // Miiiieew! (long high expressive cat wail)
        const o = ac.createOscillator();
        const f = ac.createBiquadFilter();
        f.type = 'bandpass';
        f.Q.setValueAtTime(2.8, now);
        f.frequency.setValueAtTime(980, now);
        f.frequency.exponentialRampToValueAtTime(1850, now + 0.25);
        f.frequency.exponentialRampToValueAtTime(760, now + 0.85);
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(590, now);
        o.frequency.exponentialRampToValueAtTime(1060, now + 0.24);
        o.frequency.exponentialRampToValueAtTime(470, now + 0.85);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.26, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.87);
        o.connect(f);
        f.connect(g);
        o.start(now);
        o.stop(now + 0.9);
      }
      setTimeout(() => void ac.close().catch(() => {}), 900);
    } catch {
      // AudioContext blocked or unavailable
    }
  };
  const spawnKusBird = (): void => {
    const fromLeft = Math.random() < 0.5;
    const gold = Math.random() < 0.16;
    const spd = (gold ? 185 : 115 + Math.random() * 85) * (fromLeft ? 1 : -1);
    const colors = ['#f97316', '#ef4444', '#a855f7', '#06b6d4', '#ec4899'];
    kusBirds.push({
      x: fromLeft ? -30 : worldW + 30,
      y: 72 + Math.random() * Math.max(140, worldH - 190),
      vx: spd,
      r: gold ? 18 : 22,
      color: gold ? '#facc15' : colors[Math.floor(Math.random() * colors.length)],
      gold,
      wing: Math.random() * Math.PI * 2,
    });
  };
  const dealMemDeck = (): void => {
    const pairs = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5];
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    memCards = pairs;
    memMatched = Array(12).fill(false);
    memFlipped = [];
    memKnown = {};
    memCursor = 0;
  };
  let mazeGoalX = 5300;
  let mazeGoalY = 270;
  let mazeSeed = 12345;
  let mazeNextStep: Record<string, [number, number]> = {};
  let mazeAdj: Record<string, Array<[number, number]>> = {};
  let mazeDetourCell: Record<number, { r: number; c: number; until: number }> = {};
  const MAZE_W = 5400;
  const MAZE_H = 540;
  const MAZE_COLS = 54;
  const MAZE_ROWS = 5;
  let particles: Particle[] = [];
  let keys = new Set<string>();
  let lastTime = 0;
  let rafId = 0;
  let alive = true;
  let soundClock = 0;

  // Offscreen static background cache for silky-smooth 60fps Kutu Oyunu & arenas!
  let kutuBgCache: HTMLCanvasElement | null = null;
  let kutuBgCacheKey = '';
  let modeBgCache: HTMLCanvasElement | null = null;
  let modeBgCacheKey = '';
  let sakCamX = 0;
  let sakCamY = 0;
  const getSakSize = (): { w: number; h: number } => ({
    w: Math.max(worldW, 1740),
    h: Math.max(worldH, 1080),
  });

  // Classic 1-100 board game (Kutu Oyunu) state
  let kutuTheme: KutuTheme = 'doga';
  let boardPositions: number[] = [1, 1, 1, 1];
  let boardTurn = 0;
  let diceValue = 1;
  let diceRolling = false;
  let diceRollTimer = 0;
  let diceMsg = 'Zar at ve 100. kutuya ulaş!';
  let stepQueue: number[] = [];
  let stepTimer = 0;
  let activeMover = 0;
  let pendingJump: { player: number; to: number; kind: 'ladder' | 'snake'; from: number } | null = null;
  let lastRollVal = 1;

  const playTone = (freq: number, dur = 0.08): void => {
    if (!onChime) return;
    const now = performance.now();
    if (now - soundClock < 45) return;
    soundClock = now;
    onChime(freq, dur);
  };

  const encodeRoomTopic = (code: string): string => {
    const norm = code.trim().toLocaleLowerCase('tr-TR');
    const bytes = new TextEncoder().encode(norm);
    let hex = '';
    for (const b of bytes) hex += b.toString(16).padStart(2, '0');
    return `funcraft/wg234/room/${hex || '00'}`;
  };

  const clearJoinTimers = (): void => {
    if (joinRetryTimer !== null) {
      window.clearInterval(joinRetryTimer);
      joinRetryTimer = null;
    }
    if (joinConfirmTimer !== null) {
      window.clearTimeout(joinConfirmTimer);
      joinConfirmTimer = null;
    }
  };

  const closeChannel = (): void => {
    clearJoinTimers();
    guestConfirmed = false;
    if (channel) {
      try {
        channel.close();
      } catch {
        // Ignore
      }
      channel = null;
    }
    if (mqttClient) {
      try {
        mqttClient.end();
      } catch {
        // Ignore
      }
      mqttClient = null;
    }
    mqttTopic = '';
    for (const k of Object.keys(remoteInputs)) delete remoteInputs[Number(k)];
  };

  const sendNet = (payload: Record<string, unknown>): void => {
    const packet = { ...payload, senderId: myPeerId };
    if (channel) {
      try {
        channel.postMessage(packet);
      } catch {
        // Ignore
      }
    }
    if (mqttClient && mqttClient.connected && mqttTopic) {
      try {
        mqttClient.publish(mqttTopic, JSON.stringify(packet));
      } catch {
        // Ignore
      }
    }
  };

  const handleNetMessage = (raw: unknown): void => {
    const msg = raw as {
      type: string;
      senderId?: string;
      peerId?: string;
      name?: string;
      members?: RoomMember[];
      mode?: ModeId;
      kutuTheme?: KutuTheme;
      seekerIdx?: number;
      mazeSeed?: number;
      target?: 2 | 3 | 4;
      slot?: number;
      ix?: number;
      iy?: number;
      firing?: boolean;
      winners?: number[];
      trophies?: number[];
      state?: {
        roundTimer: number;
        hidePhaseTimer: number;
        giantX: number;
        giantY: number;
        wantedFood: FoodKind;
        players: Array<{
          idx: number;
          x: number;
          y: number;
          angle: number;
          alive: boolean;
          found: boolean;
          carrying: FoodKind | null;
          roundScore: number;
        }>;
        bullets: Array<{ x: number; y: number; vx: number; vy: number; owner: number }>;
        foods: Array<{ x: number; y: number; kind: FoodKind }>;
      };
    };
    if (!msg || typeof msg !== 'object') return;
    if (msg.senderId === myPeerId) return;

    if (roomRole === 'host' && msg.type === 'join' && msg.peerId && msg.peerId !== myPeerId) {
      const existing = roomMembers.find((m) => m.id === msg.peerId);
      if (!existing && roomMembers.length < targetPlayers) {
        const slot = roomMembers.length;
        roomMembers.push({
          id: msg.peerId,
          slot,
          name: msg.name || `O${slot + 1} ${PLAYERS[slot].name}`,
          isLocal: false,
        });
        roomStatusMsg = `O${slot + 1} odaya katıldı!`;
        playTone(680, 0.1);
        renderRoomCornerUI();
        renderOverlay();
      }
      sendNet({ type: 'roomState', members: roomMembers, target: targetPlayers, mode: selectedMenuMode });
    } else if (roomRole === 'host' && msg.type === 'input' && typeof msg.slot === 'number') {
      remoteInputs[msg.slot] = {
        ix: Number(msg.ix) || 0,
        iy: Number(msg.iy) || 0,
        firing: Boolean(msg.firing),
      };
    } else if (roomRole === 'guest' && msg.type === 'roomState' && Array.isArray(msg.members)) {
      guestConfirmed = true;
      clearJoinTimers();
      roomMembers = msg.members;
      const mine = roomMembers.find((m) => m.id === myPeerId);
      if (mine) mySlot = mine.slot;
      if (msg.target) targetPlayers = msg.target;
      if (msg.mode) selectedMenuMode = msg.mode;
      roomStatusMsg = `Odaya bağlandın! (Sen: O${mySlot + 1} · ${roomMembers.length}/${targetPlayers})`;
      renderRoomCornerUI();
      renderOverlay();
    } else if (roomRole === 'guest' && msg.type === 'start' && msg.mode) {
      if (msg.kutuTheme) kutuTheme = msg.kutuTheme;
      if (typeof msg.mazeSeed === 'number') mazeSeed = msg.mazeSeed;
      startRound(msg.mode, false);
      if (typeof msg.seekerIdx === 'number') seekerIdx = msg.seekerIdx;
    } else if (roomRole === 'guest' && msg.type === 'state' && msg.state && screen === 'playing') {
      const st = msg.state;
      roundTimer = st.roundTimer;
      hidePhaseTimer = st.hidePhaseTimer;
      const arena =
        activeMode === 'saklambac'
          ? getSakSize()
          : activeMode === 'parkour'
            ? { w: PK_W, h: PK_H }
            : activeMode === 'labirent'
              ? { w: MAZE_W, h: MAZE_H }
              : activeMode === 'tavuk'
                ? { w: TAVUK_W, h: TAVUK_H }
                : { w: worldW, h: worldH };
      giantX = st.giantX * worldW;
      giantY = st.giantY * worldH;
      wantedFood = st.wantedFood;
      for (const sp of st.players) {
        const lp = playersState[sp.idx];
        if (!lp) continue;
        lp.x = sp.x * arena.w;
        lp.y = sp.y * arena.h;
        lp.angle = sp.angle;
        lp.alive = sp.alive;
        lp.found = sp.found;
        lp.carrying = sp.carrying;
        lp.roundScore = sp.roundScore;
      }
      bullets = st.bullets.map((b) => ({
        x: b.x * worldW,
        y: b.y * worldH,
        vx: b.vx,
        vy: b.vy,
        owner: b.owner,
        bounces: 2,
        life: 1,
      }));
      foods = st.foods.map((f) => ({
        x: f.x * worldW,
        y: f.y * worldH,
        kind: f.kind,
      }));
    } else if (roomRole === 'guest' && msg.type === 'roundEnd' && Array.isArray(msg.winners)) {
      if (Array.isArray(msg.trophies)) trophies = msg.trophies;
      winnerIndices = msg.winners;
      renderScoreboard();
      spawnConfetti();
      playTone(760, 0.22);
      screen = 'roundEnd';
      renderOverlay();
    } else if (msg.type === 'kutuRoll' && typeof (msg as { value?: number }).value === 'number') {
      triggerDiceRoll((msg as { value?: number }).value!, false);
    } else if (msg.type === 'chat') {
      const cm = msg as unknown as { msg?: ChatMessage };
      if (cm.msg && cm.msg.id && !chatMessages.some((m) => m.id === cm.msg!.id)) {
        chatMessages.push(cm.msg);
        if (chatMessages.length > 40) chatMessages.shift();
        if (!chatOpen) unreadChat++;
        renderChatPanel();
        playTone(620, 0.04);
      }
    }
  };

  const connectChannel = (code: string, asRole: 'host' | 'guest'): void => {
    closeChannel();
    const topic = encodeRoomTopic(code);
    mqttTopic = topic;

    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(`weather_guys_${code.trim().toLocaleLowerCase('tr-TR')}`);
      channel.onmessage = (ev) => handleNetMessage(ev.data);
    }

    const brokers = [
      'wss://broker.emqx.io:8084/mqtt',
      'wss://broker.hivemq.com:8884/mqtt',
    ];
    let brokerIdx = 0;

    const connectBroker = (idx: number): void => {
      if (!alive || mqttTopic !== topic) return;
      if (mqttClient) {
        try {
          mqttClient.end();
        } catch {
          // Ignore
        }
      }
      let fallbackTimer = 0;
      const client = connectMqttWs(brokers[idx], topic, {
        clientId: `wg_${myPeerId}_${Math.random().toString(36).slice(2, 6)}`,
        onConnect: () => {
          window.clearTimeout(fallbackTimer);
          if (asRole === 'host') {
            roomStatusMsg = `Oda hazır! Şifre: ${code} · Kardeşin başka telefondan katılabilir!`;
            if (screen === 'menu') renderOverlay();
          } else {
            roomStatusMsg = `${code} odasına bağlanıldı, kurucu bekleniyor...`;
            sendNet({ type: 'join', peerId: myPeerId, name: 'Kardeşim' });
            clearJoinTimers();
            joinRetryTimer = window.setInterval(() => {
              if (!guestConfirmed && roomRole === 'guest') {
                sendNet({ type: 'join', peerId: myPeerId, name: 'Kardeşim' });
              } else {
                clearJoinTimers();
              }
            }, 1400);
            joinConfirmTimer = window.setTimeout(() => {
              if (!guestConfirmed && roomRole === 'guest') {
                roomStatusMsg = `"${code}" odası henüz yanıt vermedi — oda kurucusu Odayı Kur'a bastı mı? (Bekleniyor...)`;
                if (screen === 'menu') renderOverlay();
              }
            }, 6000);
            if (screen === 'menu') renderOverlay();
          }
        },
        onMessage: (_t, payload) => {
          try {
            handleNetMessage(JSON.parse(payload));
          } catch {
            // Ignore malformed packet
          }
        },
        onError: () => {
          window.clearTimeout(fallbackTimer);
          if (idx + 1 < brokers.length && brokerIdx === idx) {
            brokerIdx = idx + 1;
            connectBroker(brokerIdx);
          }
        },
      });
      mqttClient = client;

      fallbackTimer = window.setTimeout(() => {
        if (!client.connected && idx + 1 < brokers.length && mqttClient === client) {
          brokerIdx = idx + 1;
          connectBroker(brokerIdx);
        }
      }, 4000);
    };

    connectBroker(0);
  };

  const activePlayerCount = (): number => {
    if (roomRole !== 'none' && roomMembers.length >= 2) {
      return Math.min(4, roomMembers.length);
    }
    return targetPlayers;
  };

  const everyoneJoined = (): boolean => roomRole !== 'none' && roomMembers.length >= targetPlayers;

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
        <div class="wg-timer-pill hidden" id="wg-timer-pill">30</div>
        <button type="button" class="wg-btn-sm" id="wg-btn-chat">Mesaj</button>
        <button type="button" class="wg-btn-sm" id="wg-btn-pads">Tuşlar</button>
        <button type="button" class="wg-room-top-btn" id="wg-btn-create-room">Oda Kur</button>
      </div>
    </div>
    <div class="wg-canvas-wrap">
      <canvas class="wg-canvas" id="wg-canvas"></canvas>
      <div class="wg-touch-layer hidden" id="wg-touch-layer"></div>
      <div class="wg-overlay" id="wg-overlay"></div>
      <div class="wg-corner-bl" id="wg-corner-bl">
        <button type="button" class="wg-ip-btn" id="wg-btn-ip">IP Adress</button>
        <button type="button" class="wg-start-btn hidden" id="wg-btn-start">Oyuna Başla</button>
      </div>
      <div class="wg-dice-panel hidden" id="wg-dice-panel"></div>
      <div class="wg-chat-panel hidden" id="wg-chat-panel"></div>
      <div class="wg-ip-modal hidden" id="wg-ip-modal"></div>
    </div>
  `;
  container.appendChild(root);

  const canvas = root.querySelector('#wg-canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d', { alpha: false })!;
  const scoreboardEl = root.querySelector('#wg-scoreboard') as HTMLDivElement;
  const modeBadgeEl = root.querySelector('#wg-mode-badge') as HTMLDivElement;
  const timerPillEl = root.querySelector('#wg-timer-pill') as HTMLDivElement;
  const overlayEl = root.querySelector('#wg-overlay') as HTMLDivElement;
  const touchLayerEl = root.querySelector('#wg-touch-layer') as HTMLDivElement;
  const btnMenu = root.querySelector('#wg-btn-menu') as HTMLButtonElement;
  const btnPads = root.querySelector('#wg-btn-pads') as HTMLButtonElement;
  const btnChat = root.querySelector('#wg-btn-chat') as HTMLButtonElement;
  const btnCreateRoom = root.querySelector('#wg-btn-create-room') as HTMLButtonElement;
  const btnIp = root.querySelector('#wg-btn-ip') as HTMLButtonElement;
  const btnStart = root.querySelector('#wg-btn-start') as HTMLButtonElement;
  const dicePanelEl = root.querySelector('#wg-dice-panel') as HTMLDivElement;
  const chatPanelEl = root.querySelector('#wg-chat-panel') as HTMLDivElement;
  const ipModalEl = root.querySelector('#wg-ip-modal') as HTMLDivElement;

  const sendChatMessage = (rawText: string): void => {
    const text = rawText.trim().slice(0, 120);
    if (!text) return;
    const mySlotNow = roomRole === 'guest' ? mySlot : 0;
    const me = PLAYERS[mySlotNow] || PLAYERS[0];
    const msg: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: `O${mySlotNow + 1} ${me.name}`,
      color: me.color,
      text,
    };
    chatMessages.push(msg);
    if (chatMessages.length > 40) chatMessages.shift();
    if (roomRole !== 'none') {
      sendNet({ type: 'chat', msg });
    }
    playTone(660, 0.04);
    renderChatPanel();
  };

  const renderChatPanel = (): void => {
    btnChat.textContent = unreadChat > 0 ? `Mesaj (${unreadChat})` : 'Mesaj';
    chatPanelEl.classList.toggle('hidden', !chatOpen);
    if (!chatOpen) return;
    const listHtml = chatMessages
      .map(
        (m) => `
          <div class="wg-chat-msg">
            <strong style="color:${m.color}">${escHtml(m.sender)}:</strong>
            <span>${escHtml(m.text)}</span>
          </div>
        `,
      )
      .join('');
    chatPanelEl.innerHTML = `
      <div class="wg-chat-head">
        <span>Mesajlaşma</span>
        <button type="button" class="wg-chat-close" id="wg-chat-close">Kapat</button>
      </div>
      <div class="wg-chat-list" id="wg-chat-list">${listHtml}</div>
      <div class="wg-chat-quick">
        <button type="button" class="wg-quick-chip" data-q="Selam!">Selam!</button>
        <button type="button" class="wg-quick-chip" data-q="Hazırım!">Hazırım!</button>
        <button type="button" class="wg-quick-chip" data-q="Harika!">Harika!</button>
        <button type="button" class="wg-quick-chip" data-q="Başlayalım!">Başlayalım!</button>
      </div>
      <div class="wg-chat-form">
        <input type="text" class="wg-chat-input" id="wg-chat-input" maxlength="120" placeholder="Mesajını yaz..." />
        <button type="button" class="wg-chat-send" id="wg-chat-send">Gönder</button>
      </div>
    `;
    const listEl = chatPanelEl.querySelector('#wg-chat-list') as HTMLDivElement;
    listEl.scrollTop = listEl.scrollHeight;
    const inputEl = chatPanelEl.querySelector('#wg-chat-input') as HTMLInputElement;
    chatPanelEl.querySelector('#wg-chat-close')?.addEventListener('click', () => {
      chatOpen = false;
      renderChatPanel();
    });
    chatPanelEl.querySelectorAll('[data-q]').forEach((b) => {
      b.addEventListener('click', () => {
        sendChatMessage((b as HTMLButtonElement).dataset.q || '');
      });
    });
    chatPanelEl.querySelector('#wg-chat-send')?.addEventListener('click', () => {
      sendChatMessage(inputEl.value);
      inputEl.value = '';
    });
    inputEl.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        sendChatMessage(inputEl.value);
        inputEl.value = '';
      }
    });
  };

  const resizeCanvas = (): void => {
    const rect = canvas.parentElement!.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.15);
    worldW = Math.max(320, Math.floor(rect.width));
    worldH = Math.max(260, Math.floor(rect.height));
    canvas.width = Math.floor(worldW * dpr);
    canvas.height = Math.floor(worldH * dpr);
    canvas.style.width = `${worldW}px`;
    canvas.style.height = `${worldH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const renderScoreboard = (): void => {
    const count = activePlayerCount();
    let html = '';
    for (let i = 0; i < count; i++) {
      const p = PLAYERS[i];
      html += `
        <div class="wg-score-pill" style="--wg-p:${p.color};--wg-ps:${p.stroke}">
          ${miniGuySvg(p.kind, p.color, p.stroke, 22)}
          <span class="wg-score-name">${isBotPlayer(i) ? 'BOT' : `O${i + 1}`}</span>
          <strong class="wg-score-val">${trophies[i]}</strong>
        </div>
      `;
    }
    scoreboardEl.innerHTML = html;
  };

  const renderRoomCornerUI = (): void => {
    const inLobby = screen === 'menu';
    const canHostStart = inLobby && roomRole === 'host' && (everyoneJoined() || roomMembers.length === 1);
    btnIp.classList.toggle('hidden', !inLobby || roomRole === 'host' || everyoneJoined());
    btnStart.classList.toggle('hidden', !canHostStart);
    btnCreateRoom.textContent = roomRole === 'host' ? `Oda: ${roomCode}` : 'Oda Kur';
    renderScoreboard();
  };

  const renderIpModal = (): void => {
    if (!ipModalOpen) {
      ipModalEl.classList.add('hidden');
      ipModalEl.innerHTML = '';
      return;
    }
    ipModalEl.classList.remove('hidden');
    const isCreate = ipModalMode === 'create';
    const defaultVal = isCreate ? roomCode || makeRoomPassword() : roomCode;
    ipModalEl.innerHTML = `
      <div class="wg-modal-card">
        <h3 class="wg-modal-title">${isCreate ? 'Oda Kur (En Az 6 Karakter Şifre)' : 'Şifre / IP ile Odaya Katıl'}</h3>
        <p class="wg-modal-desc">${
          isCreate
            ? 'Kendi oda şifreni yaz veya rastgele üret (en az 6 karakter olsun):'
            : 'Oda kurucusunun belirlediği en az 6 karakterli şifreyi yaz:'
        }</p>
        <input type="text" class="wg-ip-input" id="wg-ip-input" minlength="6" maxlength="24" placeholder="En az 6 karakter şifre..." value="${escHtml(defaultVal)}" />
        <p class="wg-modal-note" id="wg-ip-error">${
          isCreate
            ? 'Arkadaşların aynı şifreyle katılabilir. Sadece oda kurucusu sol alttan Oyuna Başla tuşuna basabilir.'
            : 'Aynı cihazdaki başka sekmeden bağlanabilirsin. Şifre en az 6 karakter olmalı.'
        }</p>
        <div class="wg-modal-actions">
          ${isCreate ? '<button type="button" class="wg-reset-btn" id="wg-ip-rand">Yeni Şifre</button>' : ''}
          <button type="button" class="wg-cup-btn" id="wg-ip-join">${isCreate ? 'Odayı Kur' : 'Katıl'}</button>
          <button type="button" class="wg-reset-btn" id="wg-ip-cancel">Kapat</button>
        </div>
      </div>
    `;
    const input = ipModalEl.querySelector('#wg-ip-input') as HTMLInputElement;
    const errEl = ipModalEl.querySelector('#wg-ip-error') as HTMLParagraphElement;
    input.focus();
    ipModalEl.querySelector('#wg-ip-rand')?.addEventListener('click', () => {
      input.value = makeRoomPassword();
      errEl.style.color = '';
      playTone(540, 0.05);
    });
    ipModalEl.querySelector('#wg-ip-join')?.addEventListener('click', () => {
      const code = input.value.trim();
      if (code.length < 6) {
        errEl.textContent = 'Şifre en az 6 karakter olmalı! (Örn: OMER12)';
        errEl.style.color = '#dc2626';
        input.focus();
        playTone(260, 0.1);
        return;
      }
      roomCode = code;
      if (isCreate) {
        roomRole = 'host';
        mySlot = 0;
        roomOpen = true;
        roomMembers = [{ id: myPeerId, slot: 0, name: `O1 ${PLAYERS[0].name}`, isLocal: true }];
        roomStatusMsg = `Oda kuruluyor... Şifre: ${roomCode}`;
        connectChannel(code, 'host');
        screen = 'menu';
      } else {
        roomRole = 'guest';
        mySlot = 1;
        roomOpen = true;
        roomMembers = [
          { id: 'host', slot: 0, name: `O1 ${PLAYERS[0].name}`, isLocal: false },
          { id: myPeerId, slot: 1, name: `O2 ${PLAYERS[1].name}`, isLocal: true },
        ];
        connectChannel(code, 'guest');
        sendNet({ type: 'join', peerId: myPeerId, name: 'Kardeşim' });
        roomStatusMsg = `${code} odasına bağlanılıyor...`;
      }
      ipModalOpen = false;
      playTone(620, 0.1);
      renderIpModal();
      renderRoomCornerUI();
      renderOverlay();
    });
    ipModalEl.querySelector('#wg-ip-cancel')?.addEventListener('click', () => {
      ipModalOpen = false;
      renderIpModal();
    });
  };

  const syncPadsButton = (): void => {
    btnPads.classList.toggle('active', touchPadsOpen);
    btnPads.textContent = touchPadsOpen ? 'Tuşlar: Açık' : 'Tuşlar';
  };

  const buildTouchPads = (): void => {
    touchLayerEl.innerHTML = '';
    syncPadsButton();
    if (activeMode === 'kutu' || activeMode === 'hafiza' || activeMode === 'kedi') {
      touchLayerEl.classList.add('hidden');
      return;
    }

    if (activeMode === 'tavuk' || activeMode === 'flying') {
      const idx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
      const flipBtn = document.createElement('button');
      flipBtn.type = 'button';
      flipBtn.className = 'wg-fire-big';
      flipBtn.style.cssText = 'position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:190px;height:66px;border-radius:999px;font-size:15px;font-weight:900;letter-spacing:0.3px;';
      flipBtn.textContent = activeMode === 'flying' ? 'UÇ!' : 'YUKARI / AŞAĞI';
      flipBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        flipBtn.classList.add('active');
        if (playersState[idx]) playersState[idx].touchFire = true;
      });
      const releaseFlip = () => {
        flipBtn.classList.remove('active');
        if (playersState[idx]) playersState[idx].touchFire = false;
      };
      flipBtn.addEventListener('pointerup', releaseFlip);
      flipBtn.addEventListener('pointercancel', releaseFlip);
      touchLayerEl.appendChild(flipBtn);
      touchLayerEl.classList.toggle('hidden', !touchPadsOpen);
      return;
    }

    const count = activePlayerCount();
    const humanIndices: number[] = [];
    if (roomRole === 'guest') {
      humanIndices.push(Math.min(count - 1, Math.max(0, mySlot)));
    } else if (roomRole === 'host') {
      for (let i = 0; i < count; i++) {
        if (isBotPlayer(i)) continue;
        const m = roomMembers.find((rm) => rm.slot === i);
        if (!m || m.isLocal) humanIndices.push(i);
      }
      if (humanIndices.length === 0) humanIndices.push(0);
    } else {
      for (let i = 0; i < count; i++) {
        if (!isBotPlayer(i)) humanIndices.push(i);
      }
    }

    // Single human player (e.g. phone solo vs 3 bots): BIG smooth virtual analog joystick!
    if (humanIndices.length === 1) {
      const idx = humanIndices[0];
      const p = PLAYERS[idx];

      const joyWrap = document.createElement('div');
      joyWrap.className = 'wg-joy-zone';
      joyWrap.style.setProperty('--wg-p', p.color);
      joyWrap.style.setProperty('--wg-ps', p.stroke);
      joyWrap.innerHTML = `
        <div class="wg-joy-label">O${idx + 1} · ${p.name}</div>
        <div class="wg-joy-base" aria-label="Daire yürüme tuşu">
          <div class="wg-joy-ring"></div>
          <span class="wg-joy-arrow wg-joy-u" aria-hidden="true">▲</span>
          <span class="wg-joy-arrow wg-joy-d" aria-hidden="true">▼</span>
          <span class="wg-joy-arrow wg-joy-l" aria-hidden="true">◀</span>
          <span class="wg-joy-arrow wg-joy-r" aria-hidden="true">▶</span>
          <div class="wg-joy-knob"></div>
        </div>
      `;
      const base = joyWrap.querySelector('.wg-joy-base') as HTMLDivElement;
      const knob = joyWrap.querySelector('.wg-joy-knob') as HTMLDivElement;
      let activePid: number | null = null;

      const updateStick = (clientX: number, clientY: number) => {
        const st = playersState[idx];
        if (!st) return;
        const rect = base.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxR = rect.width * 0.36;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR && dist > 0) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        knob.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        const nx = maxR > 0 ? dx / maxR : 0;
        const ny = maxR > 0 ? dy / maxR : 0;
        if (Math.hypot(nx, ny) < 0.08) {
          st.touchX = 0;
          st.touchY = 0;
        } else {
          st.touchX = nx;
          st.touchY = ny;
        }
      };

      const resetStick = (pid?: number) => {
        if (pid !== undefined && activePid !== pid) return;
        activePid = null;
        knob.style.transform = 'translate3d(0px, 0px, 0)';
        const st = playersState[idx];
        if (st) {
          st.touchX = 0;
          st.touchY = 0;
        }
      };

      base.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (activePid !== null) return;
        activePid = e.pointerId;
        base.setPointerCapture?.(e.pointerId);
        base.classList.add('active');
        updateStick(e.clientX, e.clientY);
      });
      base.addEventListener('pointermove', (e) => {
        if (activePid !== e.pointerId) return;
        e.preventDefault();
        updateStick(e.clientX, e.clientY);
      });
      const onEnd = (e: PointerEvent) => {
        if (activePid !== e.pointerId) return;
        base.classList.remove('active');
        resetStick(e.pointerId);
      };
      base.addEventListener('pointerup', onEnd);
      base.addEventListener('pointercancel', onEnd);
      base.addEventListener('lostpointercapture', onEnd);
      base.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
      base.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
      touchLayerEl.appendChild(joyWrap);

      if (activeMode === 'tank' || activeMode === 'hidrojen' || activeMode === 'kus' || activeMode === 'gures') {
        const fireBig = document.createElement('button');
        fireBig.type = 'button';
        fireBig.className = 'wg-fire-big';
        fireBig.textContent =
          activeMode === 'hidrojen'
            ? 'TURBO'
            : activeMode === 'kus'
              ? 'VUR!'
              : activeMode === 'gures'
                ? 'İT!'
                : 'ATEŞ';
        let firePid: number | null = null;
        const fireStop = (e: PointerEvent) => {
          if (firePid !== e.pointerId) return;
          firePid = null;
          fireBig.classList.remove('active');
          if (playersState[idx]) playersState[idx].touchFire = false;
        };
        fireBig.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          firePid = e.pointerId;
          fireBig.setPointerCapture?.(e.pointerId);
          fireBig.classList.add('active');
          if (playersState[idx]) playersState[idx].touchFire = true;
        });
        fireBig.addEventListener('pointerup', fireStop);
        fireBig.addEventListener('pointercancel', fireStop);
        fireBig.addEventListener('lostpointercapture', fireStop);
        touchLayerEl.appendChild(fireBig);
      }

      touchLayerEl.classList.toggle('hidden', !touchPadsOpen || screen !== 'playing');
      return;
    }

    // Multiple humans on the same phone/tablet: show corner D-pads ONLY for local human players!
    const corners = humanIndices.length === 2 ? ['wg-pad-bl', 'wg-pad-br'] : ['wg-pad-bl', 'wg-pad-br', 'wg-pad-tl', 'wg-pad-tr'];
    humanIndices.forEach((i, slotOrder) => {
      const p = PLAYERS[i];
      const pad = document.createElement('div');
      pad.className = `wg-pad ${corners[slotOrder] || corners[i]}`;
      pad.style.setProperty('--wg-p', p.color);
      pad.style.setProperty('--wg-ps', p.stroke);
      pad.innerHTML = `
        <div class="wg-pad-label">O${i + 1} · ${p.name}</div>
        <div class="wg-pad-inner">
          <div class="wg-dpad">
            <button type="button" data-dx="0" data-dy="-1" class="wg-dp wg-dp-u" aria-label="Yukarı"></button>
            <button type="button" data-dx="-1" data-dy="0" class="wg-dp wg-dp-l" aria-label="Sol"></button>
            <button type="button" data-dx="1" data-dy="0" class="wg-dp wg-dp-r" aria-label="Sağ"></button>
            <button type="button" data-dx="0" data-dy="1" class="wg-dp wg-dp-d" aria-label="Aşağı"></button>
          </div>
          ${activeMode === 'tank' ? '<button type="button" class="wg-dp-fire">ATEŞ</button>' : ''}
        </div>
      `;
      pad.querySelectorAll('.wg-dp').forEach((btn) => {
        const b = btn as HTMLButtonElement;
        const dx = Number(b.dataset.dx || 0);
        const dy = Number(b.dataset.dy || 0);
        const press = (e: PointerEvent) => {
          e.preventDefault();
          b.setPointerCapture?.(e.pointerId);
          const st = playersState[i];
          if (!st) return;
          st.touchX = dx;
          st.touchY = dy;
          b.classList.add('active');
        };
        const release = (e: PointerEvent) => {
          e.preventDefault();
          const st = playersState[i];
          if (st && st.touchX === dx && st.touchY === dy) {
            st.touchX = 0;
            st.touchY = 0;
          }
          b.classList.remove('active');
        };
        b.addEventListener('pointerdown', press);
        b.addEventListener('pointerup', release);
        b.addEventListener('pointercancel', release);
        b.addEventListener('lostpointercapture', release);
      });
      const fireBtn = pad.querySelector('.wg-dp-fire') as HTMLButtonElement | null;
      if (fireBtn) {
        const stopFire = (e: PointerEvent) => {
          e.preventDefault();
          fireBtn.classList.remove('active');
          if (playersState[i]) playersState[i].touchFire = false;
        };
        fireBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          fireBtn.setPointerCapture?.(e.pointerId);
          fireBtn.classList.add('active');
          if (playersState[i]) playersState[i].touchFire = true;
        });
        fireBtn.addEventListener('pointerup', stopFire);
        fireBtn.addEventListener('pointercancel', stopFire);
        fireBtn.addEventListener('lostpointercapture', stopFire);
      }
      touchLayerEl.appendChild(pad);
    });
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
        life: 0.42 + Math.random() * 0.35,
        maxLife: 0.78,
        r: 4 + Math.random() * 4.5,
        color,
      });
    }
    if (particles.length > 60) particles.splice(0, particles.length - 60);
  };

  const spawnConfetti = (): void => {
    const palette = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#ffffff'];
    for (let i = 0; i < 42; i++) {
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

  const renderDicePanel = (): void => {
    const show = screen === 'playing' && activeMode === 'kutu';
    dicePanelEl.classList.toggle('hidden', !show);
    if (!show) return;
    const count = activePlayerCount();
    const cur = PLAYERS[boardTurn] || PLAYERS[0];
    const busy = diceRolling || stepQueue.length > 0 || pendingJump !== null;
    const listHtml = PLAYERS.slice(0, count)
      .map(
        (p, i) => `
          <div class="wg-board-pos ${i === boardTurn ? 'active' : ''}" style="--wg-p:${p.color};--wg-ps:${p.stroke}">
            ${miniGuySvg(p.kind, p.color, p.stroke, 20)}
            <span>O${i + 1}</span>
            <strong>${boardPositions[i]}. kutu</strong>
          </div>
        `,
      )
      .join('');
    dicePanelEl.innerHTML = `
      <div class="wg-dice-turn" style="color:${cur.color}">Sıra: O${boardTurn + 1} ${cur.name}</div>
      <div class="wg-dice-face ${diceRolling ? 'rolling' : ''}">${diceFaceSvg(diceValue, 62)}</div>
      <button type="button" class="wg-dice-btn" id="wg-roll-btn" ${busy ? 'disabled' : ''}>${busy ? 'Gidiyor...' : 'Zar At'}</button>
      <div class="wg-dice-msg">${diceMsg}</div>
      <div class="wg-board-list">${listHtml}</div>
    `;
    dicePanelEl.querySelector('#wg-roll-btn')?.addEventListener('click', () => {
      triggerDiceRoll(undefined, true);
    });
  };

  const triggerDiceRoll = (forcedValue?: number, broadcast = false): void => {
    if (screen !== 'playing' || activeMode !== 'kutu') return;
    if (diceRolling || stepQueue.length > 0 || pendingJump !== null) return;
    const val = forcedValue ?? 1 + Math.floor(Math.random() * 6);
    if (broadcast && roomRole !== 'none') {
      sendNet({ type: 'kutuRoll', value: val });
    }
    lastRollVal = val;
    diceRolling = true;
    diceRollTimer = 0.55;
    activeMover = boardTurn;
    diceMsg = `O${boardTurn + 1} zar atıyor...`;
    playTone(480, 0.08);
    renderDicePanel();
  };

  const renderOverlay = (): void => {
    renderRoomCornerUI();
    renderDicePanel();
    syncPadsButton();
    if (screen === 'playing') {
      overlayEl.classList.add('hidden');
      overlayEl.innerHTML = '';
      touchLayerEl.classList.toggle('hidden', !touchPadsOpen || activeMode === 'kutu');
      return;
    }
    touchLayerEl.classList.add('hidden');
    overlayEl.classList.remove('hidden');

    if (screen === 'menu') {
      const roomBannerHtml = roomOpen
        ? `
          <div class="wg-room-banner">
            <div>
              <div class="wg-room-title">Oda Şifresi: <strong>${escHtml(roomCode)}</strong> (${roomMembers.length}/${targetPlayers} Oyuncu)</div>
              <div class="wg-room-sub">${
                roomStatusMsg ||
                (roomRole === 'host'
                  ? 'Sol alttan Oyuna Başla tuşuna sadece sen basabilirsin!'
                  : 'Oda kurucusunun oyunu başlatması bekleniyor...')
              }</div>
            </div>
            <div class="wg-room-actions">
              ${
                roomMembers.length < targetPlayers
                  ? `<button type="button" class="wg-count-btn active" id="wg-add-local">+ Aynı Ekranda O${roomMembers.length + 1} Katılsın</button>`
                  : `<span class="wg-ready-chip">Herkes Hazır!</span>`
              }
              <button type="button" class="wg-count-btn" id="wg-leave-room">Odayı Kapat</button>
            </div>
          </div>
        `
        : '';

      const modesHtml = MODES.map(
        (m) => `
          <button type="button" class="wg-mode-card ${selectedMenuMode === m.id ? 'selected' : ''}" data-mode="${m.id}" style="--wg-m:${m.accent}">
            <div class="wg-mode-card-icon">${modeIconSvg(m.id, 44)}</div>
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
              <p class="wg-subtitle">2-3-4 Kişilik Parti Oyunu · Kuzenin ve arkadaşlarınla oyna!</p>
            </div>
          </div>
          ${roomBannerHtml}
          <div class="wg-modes-grid">${modesHtml}</div>
        </div>
      `;

      overlayEl.querySelector('#wg-add-local')?.addEventListener('click', () => {
        if (roomMembers.length < targetPlayers) {
          const slot = roomMembers.length;
          roomMembers.push({
            id: `local-${slot}-${Date.now()}`,
            slot,
            name: `O${slot + 1} ${PLAYERS[slot].name}`,
            isLocal: true,
          });
          sendNet({ type: 'roomState', members: roomMembers, target: targetPlayers, mode: selectedMenuMode });
          roomStatusMsg = everyoneJoined()
            ? 'Herkes katıldı! Sol alttan Başla tuşuna bas!'
            : `O${slot + 1} katıldı!`;
          playTone(680, 0.1);
          renderOverlay();
        }
      });

      overlayEl.querySelector('#wg-leave-room')?.addEventListener('click', () => {
        closeChannel();
        roomOpen = false;
        roomRole = 'none';
        roomCode = '';
        roomMembers = [];
        roomStatusMsg = '';
        renderOverlay();
      });

      overlayEl.querySelectorAll('[data-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = (btn as HTMLButtonElement).dataset.mode as ModeId;
          selectedMenuMode = id;
          cupMode = false;
          playTone(560, 0.07);
          if (roomRole === 'guest') {
            roomStatusMsg = 'Sadece oda kurucusu oyunu başlatabilir!';
            renderOverlay();
            return;
          }
          if (roomRole === 'host') {
            sendNet({ type: 'roomState', members: roomMembers, target: targetPlayers, mode: selectedMenuMode });
            if (!everyoneJoined() && roomMembers.length !== 1) {
              roomStatusMsg = `${MODES.find((m) => m.id === id)?.title} seçildi! Herkes katılınca sol alttan Oyuna Başla tuşuna bas!`;
              renderOverlay();
              return;
            }
          }
          if (id === 'kutu') {
            // Ask background theme first — picking ANY option launches Kutu Oyunu in 1 click!
            screen = 'kutuTheme';
            renderOverlay();
            return;
          }
          startRound(id, roomRole === 'host');
        });
      });
      return;
    }

    if (screen === 'kutuTheme') {
      const themes: Array<{ id: KutuTheme; title: string; accent: string }> = [
        { id: 'uzay', title: 'Uzay', accent: '#6366f1' },
        { id: 'doga', title: 'Doğa', accent: '#16a34a' },
        { id: 'seker', title: 'Şeker Dünyası', accent: '#ec4899' },
        { id: 'col', title: 'Çöl', accent: '#d97706' },
      ];
      overlayEl.innerHTML = `
        <div class="wg-panel wg-theme-panel">
          <h2 class="wg-theme-title">Arka plan nasıl gözüksün?</h2>
          <div class="wg-theme-grid">
            ${themes
              .map(
                (t) => `
                  <button type="button" class="wg-theme-card" data-theme="${t.id}" style="--wg-t:${t.accent}">
                    ${kutuThemeIconSvg(t.id, 68)}
                    <span>${t.title}</span>
                  </button>
                `,
              )
              .join('')}
          </div>
          <button type="button" class="wg-reset-btn" id="wg-theme-back">Geri</button>
        </div>
      `;
      overlayEl.querySelectorAll('[data-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          kutuTheme = (btn as HTMLButtonElement).dataset.theme as KutuTheme;
          playTone(640, 0.08);
          startRound('kutu', roomRole === 'host');
        });
      });
      overlayEl.querySelector('#wg-theme-back')?.addEventListener('click', () => {
        screen = 'menu';
        renderOverlay();
      });
      return;
    }

    if (screen === 'roundEnd') {
      const winnersText =
        winnerIndices.length === 0
          ? 'Berabere!'
          : winnerIndices.map((idx) => `O${idx + 1} ${PLAYERS[idx].name}`).join(' & ') + ' Kazandı!';
      const winIcons = winnerIndices
        .map((idx) => miniGuySvg(PLAYERS[idx].kind, PLAYERS[idx].color, PLAYERS[idx].stroke, 52))
        .join('');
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
            startRound(MODES[cupIndex].id, roomRole === 'host');
          } else {
            screen = 'cupEnd';
            spawnConfetti();
            renderOverlay();
          }
        } else {
          startRound(activeMode, roomRole === 'host');
        }
      });

      overlayEl.querySelector('#wg-again-btn')?.addEventListener('click', () => {
        startRound(activeMode, roomRole === 'host');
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
      const count = activePlayerCount();
      let best = -1;
      for (let i = 0; i < count; i++) best = Math.max(best, trophies[i]);
      const champs = [];
      for (let i = 0; i < count; i++) if (trophies[i] === best) champs.push(i);
      const champTitle = champs.map((idx) => `O${idx + 1} ${PLAYERS[idx].name}`).join(' & ');

      overlayEl.innerHTML = `
        <div class="wg-result-card wg-cup-card">
          <div class="wg-result-icons">${champs.map((idx) => miniGuySvg(PLAYERS[idx].kind, PLAYERS[idx].color, PLAYERS[idx].stroke, 58)).join('')}</div>
          <h2 class="wg-result-title">ŞAMPİYON: ${champTitle}</h2>
          <p class="wg-result-sub">5 Oyunluk Kupa bitti! Toplam ${best} kupa!</p>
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
        startRound(MODES[0].id, roomRole === 'host');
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

  const startRound = (mode: ModeId, broadcast = false): void => {
    if (broadcast && roomRole === 'host') {
      mazeSeed = 1000 + Math.floor(Math.random() * 90000);
      sendNet({ type: 'start', mode, kutuTheme, seekerIdx, mazeSeed });
    } else if (roomRole !== 'guest') {
      mazeSeed = 1000 + Math.floor(Math.random() * 90000);
    }
    activeMode = mode;
    screen = 'playing';
    winnerIndices = [];
    bullets = [];
    walls = [];
    foods = [];
    hidingSpots = [];
    particles = [];
    hidePhaseTimer = mode === 'saklambac' ? 8 : mode === 'dev' ? 2.5 : 0;
    roundTimer =
      mode === 'tank'
        ? 45
        : mode === 'dev'
          ? 25
          : mode === 'kutu'
            ? 28
            : mode === 'asci'
              ? 35
              : mode === 'parkour'
                ? 175
                : mode === 'labirent'
                  ? 140
                  : mode === 'tavuk'
                    ? 120
                    : mode === 'hidrojen'
                      ? 95
                      : mode === 'hafiza'
                        ? 300
                        : mode === 'kus'
                          ? 45
                          : mode === 'gures'
                            ? 50
                            : mode === 'kedi'
                              ? 90
                              : mode === 'flying'
                                ? 60
                                : 75;

    const count = activePlayerCount();
    const sak = mode === 'saklambac' ? getSakSize() : { w: worldW, h: worldH };
    const cx = sak.w / 2;
    const cy = sak.h / 2;
    sakCamX = Math.max(0, Math.min(sak.w - worldW, cx - worldW / 2));
    sakCamY = Math.max(0, Math.min(sak.h - worldH, cy - worldH / 2));
    playersState = [];

    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 - Math.PI * 0.75;
      const rx = Math.min(worldW * 0.3, 210);
      const ry = Math.min(worldH * 0.28, 130);
      const devSpread = count <= 1 ? 0.5 : 0.16 + (i / (count - 1)) * 0.68;
      const cellH = (MAZE_H - 40) / MAZE_ROWS;
      const cellW = (MAZE_W - 40) / MAZE_COLS;
      playersState.push({
        idx: i,
        x:
          mode === 'labirent'
            ? 20 + cellW * 0.5
            : mode === 'parkour'
              ? 70
              : mode === 'tavuk'
                ? 90
                : mode === 'hidrojen'
                  ? worldW * 0.45 - (i % 2) * 44
                  : mode === 'flying'
                    ? 130 + i * 36
                    : mode === 'dev'
                      ? worldW * devSpread
                      : cx + Math.cos(ang) * rx,
        y:
          mode === 'labirent'
            ? 20 + cellH * (0.5 + (i % MAZE_ROWS))
            : mode === 'parkour'
              ? 140 + i * 85
              : mode === 'tavuk'
                ? TAVUK_FLOOR_Y - 22
                : mode === 'hidrojen'
                  ? worldH - 102 + Math.floor(i / 2) * 34
                  : mode === 'flying'
                    ? worldH * 0.42 + (i - 1.5) * 24
                    : mode === 'dev'
                      ? worldH * 0.78
                      : cy + Math.sin(ang) * ry,
        vx: 0,
        vy: 0,
        angle: mode === 'hidrojen' ? 0 : ang + Math.PI,
        alive: true,
        found: false,
        roundScore: 0,
        carrying: null,
        stunTimer: 0,
        fireCd: 0,
        bobPhase: i * 1.2,
        touchX: 0,
        touchY: 0,
        touchFire: false,
        onGround: false,
        jumpsLeft: 2,
        jumpHeld: false,
        cpX: mode === 'tavuk' ? 90 : 70,
        cpY: mode === 'tavuk' ? TAVUK_FLOOR_Y - 22 : 140 + i * 85,
      });
    }

    if (mode === 'dev') {
      giantX = cx;
      giantY = Math.max(82, worldH * 0.22);
      giantSpeed = 78;
    } else if (mode === 'tank') {
      const cw = worldW * 0.28;
      walls = [
        { x: cx - 14, y: cy - 75, w: 28, h: 150 },
        { x: cx - cw, y: cy - 14, w: 110, h: 28 },
        { x: cx + cw - 110, y: cy - 14, w: 110, h: 28 },
      ];
    } else if (mode === 'parkour') {
      parkourCamX = 0;
      parkourBombs = [];
      parkourBombTimer = 0.6;
      parkourPlats = [
        // Stage 1 (Easy): Floor spike lanes to walk around
        { x: 260, y: 70, w: 46, h: 165, kind: 'spike' },
        { x: 430, y: 295, w: 46, h: 175, kind: 'spike' },
        // Checkpoint 1
        { x: 640, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 2 (Medium): Spinning sliding sawblades!
        { x: 800, y: 270, w: 56, h: 56, r: 28, kind: 'saw', baseY: 270, range: 155, speed: 2.3, phase: 0 },
        { x: 980, y: 270, w: 56, h: 56, r: 28, kind: 'saw', baseY: 270, range: 155, speed: 2.7, phase: 2.1 },
        { x: 1130, y: 120, w: 42, h: 130, kind: 'spike' },
        { x: 1130, y: 310, w: 42, h: 130, kind: 'spike' },
        // Checkpoint 2
        { x: 1265, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 3 (Hard): Deep Lake + Moving Bridges & Stone Islands (zero gaps!)
        { x: 1340, y: 56, w: 520, h: 428, kind: 'lake' },
        { x: 1325, y: 220, w: 220, h: 96, kind: 'bridge', baseY: 220, range: 120, speed: 1.5, phase: 0 },
        { x: 1525, y: 195, w: 170, h: 150, kind: 'island' },
        { x: 1675, y: 220, w: 205, h: 96, kind: 'bridge', baseY: 220, range: 130, speed: 1.85, phase: 2.6 },
        // Checkpoint 3
        { x: 1915, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 4 (Very Hard): Fast double saws + tight spike maze
        { x: 2050, y: 270, w: 60, h: 60, r: 30, kind: 'saw', baseY: 270, range: 170, speed: 3.4, phase: 0.4 },
        { x: 2180, y: 70, w: 44, h: 165, kind: 'spike' },
        { x: 2180, y: 315, w: 44, h: 160, kind: 'spike' },
        { x: 2320, y: 270, w: 62, h: 62, r: 31, kind: 'saw', baseY: 270, range: 175, speed: 3.8, phase: 2.2 },
        // Checkpoint 4 (Final Gauntlet!)
        { x: 2460, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 5A: Iron Crushers (Demir Ezici)
        { x: 2565, y: 56, w: 58, h: 428, kind: 'crusher', speed: 2.6, phase: 0, gap: 110 },
        { x: 2705, y: 56, w: 58, h: 428, kind: 'crusher', speed: 3.1, phase: 1.8, gap: 110 },
        // Stage 5B: Deadly Trampolines (Trambolin - değersen ölürsün!)
        { x: 2845, y: 125, w: 60, h: 60, r: 30, kind: 'trampoline' },
        { x: 2845, y: 355, w: 60, h: 60, r: 30, kind: 'trampoline' },
        { x: 2980, y: 240, w: 64, h: 64, r: 32, kind: 'trampoline' },
        // Checkpoint 5 (Before Bombardment!)
        { x: 3085, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 5C: Bombardment (x: 3150..3510)
        // Checkpoint 6 (Before Banana Trap!)
        { x: 3555, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 6: Banana Trap (Muz Tuzağı - basan ölür!)
        { x: 3655, y: 120, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 3685, y: 310, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 3785, y: 215, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 3860, y: 105, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 3885, y: 365, w: 48, h: 48, r: 24, kind: 'banana' },
        // Checkpoint 7 (Before Swimming & Sharks!)
        { x: 3985, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 7: Swimming Pool & Sharks (Yüzme Parkuru - köpekbalığına değen ölür!)
        { x: 4040, y: 56, w: 420, h: 428, kind: 'swim' },
        { x: 4125, y: 270, w: 58, h: 42, r: 26, kind: 'shark', baseY: 270, range: 155, speed: 2.2, phase: 0 },
        { x: 4255, y: 270, w: 58, h: 42, r: 26, kind: 'shark', baseY: 270, range: 165, speed: 2.6, phase: 2.1 },
        { x: 4385, y: 270, w: 58, h: 42, r: 26, kind: 'shark', baseY: 270, range: 155, speed: 2.4, phase: 4.1 },
        // Checkpoint 8 (Before Math Quiz!)
        { x: 4485, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 8: Math Quiz Parkour (Soru Parkuru - küçük cevaplar, görünür tahta, ortada görünmez bariyer!)
        // Question 1: "2 + 2 kaç?" -> 4/1 (doğru) vs 4.5 (yanlış)
        { x: 4545, y: 64, w: 205, h: 48, kind: 'quizBoard', label: '2 + 2 kaç?' },
        { x: 4595, y: 132, w: 120, h: 105, kind: 'quizPad', label: '4/1', correct: true },
        { x: 4595, y: 315, w: 120, h: 105, kind: 'quizPad', label: '4.5', correct: false },
        { x: 4635, y: 56, w: 40, h: 76, kind: 'invisWall' },
        { x: 4635, y: 237, w: 40, h: 78, kind: 'invisWall' },
        { x: 4635, y: 420, w: 40, h: 64, kind: 'invisWall' },
        // Question 2: "9'un karekökü kaç?" -> 6/2 (doğru) vs 3.5 (yanlış)
        { x: 4800, y: 64, w: 230, h: 48, kind: 'quizBoard', label: "9'un karekökü kaç?" },
        { x: 4855, y: 132, w: 120, h: 105, kind: 'quizPad', label: '6/2', correct: true },
        { x: 4855, y: 315, w: 120, h: 105, kind: 'quizPad', label: '3.5', correct: false },
        { x: 4895, y: 56, w: 40, h: 76, kind: 'invisWall' },
        { x: 4895, y: 237, w: 40, h: 78, kind: 'invisWall' },
        { x: 4895, y: 420, w: 40, h: 64, kind: 'invisWall' },
        // Checkpoint 9 (Ultra-Long Parkour Part 2!)
        { x: 5140, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 9: Triple Saws + Fast Crushers Tunnel
        { x: 5250, y: 270, w: 62, h: 62, r: 31, kind: 'saw', baseY: 270, range: 170, speed: 3.6, phase: 0 },
        { x: 5405, y: 56, w: 58, h: 428, kind: 'crusher', speed: 3.2, phase: 0.7, gap: 105 },
        { x: 5560, y: 270, w: 62, h: 62, r: 31, kind: 'saw', baseY: 270, range: 175, speed: 4.0, phase: 1.9 },
        { x: 5715, y: 56, w: 58, h: 428, kind: 'crusher', speed: 3.5, phase: 2.4, gap: 100 },
        // Checkpoint 10 (Before Giant Lake 2!)
        { x: 5880, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 10: Giant Second Lake + 4 Alternating Bridges & Islands (zero gaps!)
        { x: 5945, y: 56, w: 820, h: 428, kind: 'lake' },
        { x: 5930, y: 220, w: 210, h: 92, kind: 'bridge', baseY: 220, range: 125, speed: 1.7, phase: 0 },
        { x: 6120, y: 195, w: 155, h: 150, kind: 'island' },
        { x: 6255, y: 220, w: 210, h: 92, kind: 'bridge', baseY: 220, range: 130, speed: 2.1, phase: 2.3 },
        { x: 6445, y: 195, w: 155, h: 150, kind: 'island' },
        { x: 6580, y: 220, w: 205, h: 92, kind: 'bridge', baseY: 220, range: 130, speed: 2.0, phase: 4.2 },
        // Checkpoint 11 (Before Super Bombardment + Bananas!)
        { x: 6815, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 11: Super Bombardment (x: 6890..7460) + Bananas & Trampolines
        { x: 6965, y: 130, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 7115, y: 345, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 7265, y: 215, w: 60, h: 60, r: 30, kind: 'trampoline' },
        { x: 7395, y: 115, w: 48, h: 48, r: 24, kind: 'banana' },
        { x: 7405, y: 360, w: 60, h: 60, r: 30, kind: 'trampoline' },
        // Checkpoint 12 (Final Question!)
        { x: 7540, y: 240, w: 36, h: 60, kind: 'checkpoint' },
        // Stage 12: Final Math Question "12 x 3 kaç?" -> 36 vs 39 -> Finish!
        { x: 7605, y: 64, w: 205, h: 48, kind: 'quizBoard', label: '12 x 3 kaç?' },
        { x: 7655, y: 132, w: 120, h: 105, kind: 'quizPad', label: '36', correct: true },
        { x: 7655, y: 315, w: 120, h: 105, kind: 'quizPad', label: '39', correct: false },
        { x: 7695, y: 56, w: 40, h: 76, kind: 'invisWall' },
        { x: 7695, y: 237, w: 40, h: 78, kind: 'invisWall' },
        { x: 7695, y: 420, w: 40, h: 64, kind: 'invisWall' },
        // Finish zone!
        { x: 8050, y: 56, w: 80, h: 428, kind: 'finish' },
      ];
    } else if (mode === 'labirent') {
      // Generate a long Parkour-scale 54x5 Maze with DFS + compute BFS path for bots!
      mazeCamX = 0;
      const cols = MAZE_COLS;
      const rows = MAZE_ROWS;
      const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
      const hOpen = Array.from({ length: rows }, () => Array(cols - 1).fill(false));
      const vOpen = Array.from({ length: rows - 1 }, () => Array(cols).fill(false));
      // Open left start column vertically so all 4 players can pick any corridor
      for (let r = 0; r < rows - 1; r++) vOpen[r][0] = true;

      let sRand = mazeSeed || 4242;
      const nextRand = (): number => {
        sRand = (sRand * 1664525 + 1013904223) >>> 0;
        return sRand / 4294967296;
      };
      const dfs = (r: number, c: number) => {
        visited[r][c] = true;
        const dirs = [
          [0, 1],
          [1, 0],
          [0, -1],
          [-1, 0],
        ].sort(() => nextRand() - 0.5);
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || visited[nr][nc]) continue;
          if (dr === 0) hOpen[r][Math.min(c, nc)] = true;
          else vOpen[Math.min(r, nr)][c] = true;
          dfs(nr, nc);
        }
      };
      dfs(2, 0);

      // Add extra loops along the long maze so there are fun multiple routes!
      for (let k = 0; k < 18; k++) {
        const rr = Math.floor(nextRand() * rows);
        const cc = 1 + Math.floor(nextRand() * (cols - 2));
        hOpen[rr][cc] = true;
      }

      const pad = 20;
      const cw = (MAZE_W - pad * 2) / cols;
      const ch = (MAZE_H - pad * 2) / rows;
      const wt = 10;
      walls = [
        { x: pad, y: pad, w: MAZE_W - pad * 2, h: wt },
        { x: pad, y: MAZE_H - pad - wt, w: MAZE_W - pad * 2, h: wt },
        { x: pad, y: pad, w: wt, h: MAZE_H - pad * 2 },
        { x: MAZE_W - pad - wt, y: pad, w: wt, h: MAZE_H - pad * 2 },
      ];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          if (!hOpen[r][c]) {
            walls.push({ x: pad + (c + 1) * cw - wt / 2, y: pad + r * ch, w: wt, h: ch + wt / 2 });
          }
        }
      }
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols; c++) {
          if (!vOpen[r][c]) {
            walls.push({ x: pad + c * cw, y: pad + (r + 1) * ch - wt / 2, w: cw + wt / 2, h: wt });
          }
        }
      }

      mazeGoalX = pad + (cols - 0.5) * cw;
      mazeGoalY = pad + 2.5 * ch;

      // BFS from goal (2, cols-1) + store open neighbors for realistic independent bot exploration!
      mazeNextStep = {};
      mazeAdj = {};
      mazeDetourCell = {};
      for (let rr = 0; rr < rows; rr++) {
        for (let cc = 0; cc < cols; cc++) {
          const list: Array<[number, number]> = [];
          if (cc + 1 < cols && hOpen[rr][cc]) list.push([rr, cc + 1]);
          if (cc - 1 >= 0 && hOpen[rr][cc - 1]) list.push([rr, cc - 1]);
          if (rr + 1 < rows && vOpen[rr][cc]) list.push([rr + 1, cc]);
          if (rr - 1 >= 0 && vOpen[rr - 1][cc]) list.push([rr - 1, cc]);
          mazeAdj[`${rr},${cc}`] = list;
        }
      }
      const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
      const q: Array<[number, number]> = [[2, cols - 1]];
      seen[2][cols - 1] = true;
      while (q.length > 0) {
        const [cr, cc] = q.shift()!;
        const nbrs = mazeAdj[`${cr},${cc}`] || [];
        for (const [nr, nc] of nbrs) {
          if (seen[nr][nc]) continue;
          seen[nr][nc] = true;
          mazeNextStep[`${nr},${nc}`] = [pad + (cc + 0.5) * cw, pad + (cr + 0.5) * ch];
          q.push([nr, nc]);
        }
      }
    } else if (mode === 'tavuk') {
      tavukCamX = 0;
      tavukGrav = {};
      tavukFlipCd = {};
      tavukFlipPrev = {};
      for (const p of playersState) {
        tavukGrav[p.idx] = 1;
        tavukFlipCd[p.idx] = 0;
        tavukFlipPrev[p.idx] = false;
      }
      tavukHazards = [
        // Stage 1: Simple floor spikes & ceiling spikes to learn flipping!
        { x: 460, w: 90, side: 'floor', kind: 'spike' },
        { x: 760, w: 90, side: 'ceil', kind: 'spike' },
        { x: 1060, w: 120, side: 'floor', kind: 'pit' },
        // Checkpoint 1
        { x: 1320, w: 40, side: 'mid', kind: 'checkpoint', y: 270 },
        // Stage 2: Alternating pits & spikes!
        { x: 1520, w: 130, side: 'ceil', kind: 'pit' },
        { x: 1790, w: 110, side: 'floor', kind: 'spike' },
        { x: 2040, w: 140, side: 'ceil', kind: 'pit' },
        { x: 2300, w: 110, side: 'floor', kind: 'pit' },
        // Checkpoint 2
        { x: 2560, w: 40, side: 'mid', kind: 'checkpoint', y: 270 },
        // Stage 3: Spinning mid-air saws + floor/ceiling traps!
        { x: 2780, w: 56, side: 'mid', kind: 'saw', y: 270, r: 28, baseY: 270, range: 110, speed: 2.3, phase: 0 },
        { x: 3040, w: 120, side: 'floor', kind: 'spike' },
        { x: 3280, w: 140, side: 'ceil', kind: 'pit' },
        { x: 3540, w: 56, side: 'mid', kind: 'saw', y: 270, r: 28, baseY: 270, range: 115, speed: 2.8, phase: 1.5 },
        // Checkpoint 3
        { x: 3820, w: 40, side: 'mid', kind: 'checkpoint', y: 270 },
        // Stage 4: Fast gravity-switch slalom!
        { x: 4040, w: 130, side: 'floor', kind: 'pit' },
        { x: 4280, w: 110, side: 'ceil', kind: 'spike' },
        { x: 4520, w: 130, side: 'floor', kind: 'spike' },
        { x: 4770, w: 150, side: 'ceil', kind: 'pit' },
        { x: 5030, w: 56, side: 'mid', kind: 'saw', y: 270, r: 30, baseY: 270, range: 120, speed: 3.1, phase: 0.7 },
        { x: 5280, w: 140, side: 'floor', kind: 'pit' },
        { x: 5540, w: 120, side: 'ceil', kind: 'spike' },
        { x: 5760, w: 120, side: 'floor', kind: 'spike' },
        // Finish line!
        { x: 6020, w: 70, side: 'mid', kind: 'finish', y: 270 },
      ];
    } else if (mode === 'hidrojen') {
      carLap = {};
      carHalfPassed = {};
      carBoostTimer = {};
      carTurboCd = {};
      carWp = {};
      for (const p of playersState) {
        carLap[p.idx] = 0;
        carHalfPassed[p.idx] = false;
        carBoostTimer[p.idx] = 0;
        carTurboCd[p.idx] = 0;
        carWp[p.idx] = 0;
      }
      h2Pickups = [
        { x: worldW * 0.78, y: worldH - 90, active: true, respawn: 0 },
        { x: worldW - 86, y: worldH * 0.5, active: true, respawn: 0 },
        { x: worldW * 0.68, y: 88, active: true, respawn: 0 },
        { x: worldW * 0.32, y: 88, active: true, respawn: 0 },
        { x: 86, y: worldH * 0.5, active: true, respawn: 0 },
        { x: worldW * 0.25, y: worldH - 90, active: true, respawn: 0 },
      ];
    } else if (mode === 'hafiza') {
      memRound = 1;
      memTurn = Math.floor(Math.random() * count);
      memLockTimer = 0;
      memBotTimer = 0.65;
      dealMemDeck();
    } else if (mode === 'kus') {
      kusBirds = [];
      for (let k = 0; k < 7; k++) spawnKusBird();
    } else if (mode === 'kedi') {
      kediRound = 1;
      kediTarget = Math.floor(Math.random() * 4);
      kediRevealTimer = 0;
      kediWinnerIdx = null;
      kediBotTimer = 1.4 + Math.random() * 1.1;
      kediMsg = 'Sesi dinle ve doğru kediyi seç!';
      playCatSound(kediTarget);
    } else if (mode === 'flying') {
      flyPipes = [];
      flySpawnTimer = 0.4;
      flyPrevTap = {};
      for (const p of playersState) {
        p.vy = -120;
        flyPrevTap[p.idx] = false;
      }
    } else if (mode === 'kutu') {
      boardPositions = [1, 1, 1, 1];
      boardTurn = 0;
      diceValue = 1;
      diceRolling = false;
      diceRollTimer = 0;
      stepQueue = [];
      pendingJump = null;
      diceMsg = 'Zar at! Kaç çıkarsa o kadar kutu ilerle!';
      botRollTimer = 0.7;
      timerPillEl.classList.add('hidden');
    } else if (mode === 'asci') {
      wantedFood = pickRandomFood();
      spawnFoods();
    } else if (mode === 'saklambac') {
      seekerIdx = Math.floor(Math.random() * count);
      const sw = sak.w;
      const sh = sak.h;
      hidingSpots = [
        { x: sw * 0.1, y: sh * 0.14, r: 46, kind: 'secret' },
        { x: sw * 0.9, y: sh * 0.15, r: 46, kind: 'tent' },
        { x: sw * 0.11, y: sh * 0.86, r: 46, kind: 'rock' },
        { x: sw * 0.89, y: sh * 0.85, r: 48, kind: 'secret' },
        { x: sw * 0.25, y: sh * 0.22, r: 54, kind: 'tree' },
        { x: sw * 0.74, y: sh * 0.23, r: 54, kind: 'tree' },
        { x: sw * 0.27, y: sh * 0.74, r: 42, kind: 'barrel' },
        { x: sw * 0.73, y: sh * 0.76, r: 42, kind: 'box' },
        { x: sw * 0.5, y: sh * 0.14, r: 44, kind: 'tent' },
        { x: sw * 0.5, y: sh * 0.86, r: 46, kind: 'rock' },
        { x: sw * 0.14, y: sh * 0.5, r: 44, kind: 'bush' },
        { x: sw * 0.86, y: sh * 0.5, r: 44, kind: 'bush' },
        { x: sw * 0.39, y: sh * 0.45, r: 40, kind: 'barrel' },
        { x: sw * 0.61, y: sh * 0.55, r: 48, kind: 'cloud' },
      ];
    }

    const mDef = MODES.find((m) => m.id === mode)!;
    modeBadgeEl.textContent = cupMode ? `KUPA ${cupIndex + 1}/5 · ${mDef.title}` : mDef.title;
    if (mode !== 'kutu') {
      timerPillEl.classList.remove('hidden');
      timerPillEl.textContent = String(Math.ceil(roundTimer));
    } else {
      timerPillEl.classList.add('hidden');
    }
    buildTouchPads();
    renderOverlay();
    playTone(580, 0.12);
  };

  const spawnFoods = (): void => {
    foods = [];
    ALL_FOODS.forEach((kind, i) => {
      const cols = 3;
      const col = i % cols;
      const row = Math.floor(i / cols);
      foods.push({
        x: worldW * (0.24 + col * 0.26) + (Math.random() - 0.5) * 40,
        y: worldH * (0.56 + row * 0.22) + (Math.random() - 0.5) * 30,
        kind,
      });
    });
  };

  const finishRound = (winners: number[]): void => {
    if (screen !== 'playing') return;
    winnerIndices = winners;
    for (const idx of winners) trophies[idx]++;
    if (roomRole === 'host') {
      sendNet({ type: 'roundEnd', winners, trophies: [...trophies] });
    }
    renderScoreboard();
    spawnConfetti();
    playTone(760, 0.22);
    screen = 'roundEnd';
    renderOverlay();
  };

  // Smooth, calm, professional AI steering helper (prevents jitter/erratic flipping!)
  const smoothSteer = (p: PlayerState, rawX: number, rawY: number, gain = 0.16): [number, number] => {
    const rl = Math.hypot(rawX, rawY);
    const tx = rl > 0.05 ? rawX / rl : 0;
    const ty = rl > 0.05 ? rawY / rl : 0;
    p.vx += (tx - p.vx) * gain;
    p.vy += (ty - p.vy) * gain;
    const l = Math.hypot(p.vx, p.vy);
    if (l < 0.06) return [0, 0];
    if (l > 1) return [p.vx / l, p.vy / l];
    return [p.vx, p.vy];
  };

  const hasClearShot = (ax: number, ay: number, bx: number, by: number): boolean => {
    const steps = 10;
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const sx = ax + (bx - ax) * t;
      const sy = ay + (by - ay) * t;
      for (const w of walls) {
        if (sx > w.x - 4 && sx < w.x + w.w + 4 && sy > w.y - 4 && sy < w.y + w.h + 4) {
          return false;
        }
      }
    }
    return true;
  };

  const computeBotInput = (p: PlayerState): [number, number, boolean] => {
    const cx = worldW / 2;

    if (activeMode === 'dev') {
      // Pro dodging: smoothly circle away from Giant, softly pull away from walls & other players!
      const dx = p.x - giantX;
      const dy = p.y - giantY;
      const d = Math.hypot(dx, dy) || 1;
      let ax = 0;
      let ay = 0;
      if (d < 290) {
        const urgency = (290 - d) / 290;
        ax += (dx / d) * (1.2 + urgency);
        ay += (dy / d) * (1.2 + urgency);
        // Gentle curved flank so bots never get corner-trapped!
        const side = p.idx % 2 === 0 ? 1 : -1;
        ax += (-dy / d) * 0.48 * side;
        ay += (dx / d) * 0.48 * side;
      } else {
        // Calm idle orbit near safe meadow zone
        const ang = (p.idx * 2.1) + performance.now() * 0.0005;
        ax += Math.cos(ang) * 0.35;
        ay += Math.sin(ang) * 0.35;
      }
      // Smooth wall-margin pull
      const m = 115;
      if (p.x < m) ax += ((m - p.x) / m) * 1.6;
      if (p.x > worldW - m) ax -= ((p.x - (worldW - m)) / m) * 1.6;
      if (p.y < m) ay += ((m - p.y) / m) * 1.6;
      if (p.y > worldH - m) ay -= ((p.y - (worldH - m)) / m) * 1.6;
      // Friendly spacing between teammates
      for (const o of playersState) {
        if (!o.alive || o.idx === p.idx) continue;
        const ox = p.x - o.x;
        const oy = p.y - o.y;
        const od = Math.hypot(ox, oy);
        if (od > 1 && od < 74) {
          ax += (ox / od) * 0.65;
          ay += (oy / od) * 0.65;
        }
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.14);
      return [sx, sy, false];
    }

    if (activeMode === 'tank') {
      let target: PlayerState | null = null;
      let best = Infinity;
      for (const o of playersState) {
        if (!o.alive || o.idx === p.idx) continue;
        const d = Math.hypot(o.x - p.x, o.y - p.y);
        if (d < best) {
          best = d;
          target = o;
        }
      }
      if (!target) return [0, 0, false];

      let ax = 0;
      let ay = 0;
      // Dodging incoming bullets gently (fair & beatable!)
      for (const b of bullets) {
        if (b.owner === p.idx) continue;
        const bx = p.x - b.x;
        const by = p.y - b.y;
        const bd = Math.hypot(bx, by);
        if (bd < 105 && bd > 1) {
          ax += (bx / bd) * 0.85;
          ay += (by / bd) * 0.85;
        }
      }

      // Tactical positioning: keep clean mid-range & aim toward target
      const dx = target.x - p.x;
      const dy = target.y - p.y;
      const d = Math.max(1, best);
      if (d > 240) {
        ax += (dx / d) * 0.9;
        ay += (dy / d) * 0.9;
      } else if (d < 130) {
        ax -= (dx / d) * 0.85;
        ay -= (dy / d) * 0.85;
      } else {
        const orbit = p.idx % 2 === 0 ? 1 : -1;
        ax += (-dy / d) * 0.5 * orbit;
        ay += (dx / d) * 0.5 * orbit;
      }

      // Smooth wall avoidance
      for (const w of walls) {
        const wx = Math.max(w.x, Math.min(p.x, w.x + w.w));
        const wy = Math.max(w.y, Math.min(p.y, w.y + w.h));
        const rx = p.x - wx;
        const ry = p.y - wy;
        const rd = Math.hypot(rx, ry);
        if (rd < 56 && rd > 0.5) {
          ax += (rx / rd) * 1.65;
          ay += (ry / rd) * 1.65;
        }
      }
      // Keep away from edges
      if (p.x < 70) ax += 1.2;
      if (p.x > worldW - 70) ax -= 1.2;
      if (p.y < 80) ay += 1.2;
      if (p.y > worldH - 70) ay -= 1.2;

      const [sx, sy] = smoothSteer(p, ax, ay, 0.14);
      const aimAngle = Math.atan2(dy, dx);
      const angleDiff = Math.abs(Math.atan2(Math.sin(aimAngle - p.angle), Math.cos(aimAngle - p.angle)));
      const fire = best < 380 && angleDiff < 0.42 && hasClearShot(p.x, p.y, target.x, target.y) && Math.random() < 0.18;
      return [sx, sy, fire];
    }

    if (activeMode === 'asci') {
      const counterY = 74;
      let ax = 0;
      let ay = 0;
      // Gentle human-like hesitation so chef bots aren't too fast or robotic
      const hesitate = ((Math.floor(roundTimer * 0.6 + p.idx) % 5) === 0) && !p.carrying;
      if (p.carrying) {
        ax = cx - p.x;
        ay = counterY + 26 - p.y;
      } else if (!hesitate) {
        let bestF: FoodPickup | null = null;
        let bestD = Infinity;
        for (const f of foods) {
          if (f.kind !== wantedFood) continue;
          const d = Math.hypot(f.x - p.x, f.y - p.y);
          if (d < bestD) {
            bestD = d;
            bestF = f;
          }
        }
        if (bestF) {
          ax = bestF.x - p.x;
          ay = bestF.y - p.y;
        }
      } else {
        ax = Math.sin(roundTimer * 1.8 + p.idx * 2.3) * 45;
        ay = Math.cos(roundTimer * 1.5 + p.idx * 1.9) * 45;
      }
      // Slight gentle spacing so chef bots don't stack on top of each other
      for (const o of playersState) {
        if (o.idx === p.idx) continue;
        const ox = p.x - o.x;
        const oy = p.y - o.y;
        const od = Math.hypot(ox, oy);
        if (od > 1 && od < 52) {
          ax += (ox / od) * 28;
          ay += (oy / od) * 28;
        }
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.14);
      return [sx, sy, false];
    }

    if (activeMode === 'saklambac') {
      if (p.idx === seekerIdx) {
        // Check visible exposed hiders first; otherwise calmly patrol hiding spots one by one!
        let target: PlayerState | null = null;
        let best = Infinity;
        for (const o of playersState) {
          if (o.idx === seekerIdx || o.found) continue;
          const isHidden = hidingSpots.some((h) => Math.hypot(o.x - h.x, o.y - h.y) < h.r - 4);
          const d = Math.hypot(o.x - p.x, o.y - p.y);
          if (!isHidden && d < best) {
            best = d;
            target = o;
          }
        }
        if (target) {
          const [sx, sy] = smoothSteer(p, target.x - p.x, target.y - p.y, 0.16);
          return [sx, sy, false];
        }
        if (hidingSpots.length > 0) {
          const spotIdx = Math.floor((75 - roundTimer) / 4.2) % hidingSpots.length;
          const spot = hidingSpots[spotIdx];
          const [sx, sy] = smoothSteer(p, spot.x - p.x, spot.y - p.y, 0.12);
          return [sx, sy, false];
        }
        return [0, 0, false];
      }
      const spot = hidingSpots[(p.idx * 3 + seekerIdx + 2) % Math.max(1, hidingSpots.length)];
      if (!spot) return [0, 0, false];
      const dx = spot.x - p.x;
      const dy = spot.y - p.y;
      if (Math.hypot(dx, dy) < 12) {
        p.vx *= 0.6;
        p.vy *= 0.6;
        return [0, 0, false];
      }
      const [sx, sy] = smoothSteer(p, dx, dy, 0.18);
      return [sx, sy, false];
    }

    if (activeMode === 'parkour') {
      // Independent human-like Parkour bots: each has its own lane & keeps personal space!
      let ax = 1;
      const laneY = 125 + (p.idx % 4) * 95 + Math.sin(roundTimer * (1.1 + p.idx * 0.25) + p.idx * 2.1) * 26;
      let ay = (laneY - p.y) * 0.008;
      for (const o of playersState) {
        if (o.idx === p.idx) continue;
        const ox = p.x - o.x;
        const oy = p.y - o.y;
        const od = Math.hypot(ox, oy);
        if (od > 1 && od < 42) {
          ay += (oy / od) * 0.95;
        }
      }
      for (const pl of parkourPlats) {
        if (pl.kind === 'lake' && p.x > pl.x - 45 && p.x < pl.x + pl.w) {
          const safe = parkourPlats.find(
            (b) => (b.kind === 'bridge' || b.kind === 'island') && b.x + b.w > p.x - 10,
          );
          if (safe) {
            const cySafe = safe.y + safe.h / 2;
            ay += (cySafe - p.y) * 0.025;
            if (Math.abs(cySafe - p.y) > safe.h * 0.35 && p.x > pl.x - 20) ax = 0.25;
          }
        } else if (pl.kind === 'spike' && pl.x > p.x - 10 && pl.x < p.x + 95) {
          if (p.y > pl.y - 24 && p.y < pl.y + pl.h + 24) {
            const goUp = pl.y > PK_H * 0.45;
            ay += goUp ? -1.4 : 1.4;
          }
        } else if (pl.kind === 'saw' && pl.x > p.x - 20 && pl.x < p.x + 110) {
          const dy = p.y - pl.y;
          if (Math.abs(dy) < 62) {
            ay += dy >= 0 ? 1.5 : -1.5;
          }
        } else if (pl.kind === 'trampoline' && pl.x > p.x - 20 && pl.x < p.x + 110) {
          const cxT = pl.x + pl.w / 2;
          const cyT = pl.y + pl.h / 2;
          if (Math.hypot(p.x - cxT, p.y - cyT) < 66) {
            ay += p.y >= cyT ? 1.5 : -1.5;
          }
        } else if (pl.kind === 'crusher' && pl.x > p.x - 10 && pl.x < p.x + 95) {
          ay += (PK_H / 2 - p.y) * 0.03;
          if ((pl.gap ?? 110) < 42) ax = 0.1;
        } else if ((pl.kind === 'banana' || pl.kind === 'shark') && pl.x > p.x - 20 && pl.x < p.x + 110) {
          const cxB = pl.kind === 'banana' ? pl.x + pl.w / 2 : pl.x;
          const cyB = pl.kind === 'banana' ? pl.y + pl.h / 2 : pl.y;
          if (Math.hypot(p.x - cxB, p.y - cyB) < 62) {
            ay += p.y >= cyB ? 1.5 : -1.5;
          }
        } else if (pl.kind === 'quizPad' && pl.correct && pl.x > p.x - 15 && pl.x < p.x + 140) {
          const cyQ = pl.y + pl.h / 2;
          ay += (cyQ - p.y) * 0.025;
        }
      }
      for (const bm of parkourBombs) {
        const d = Math.hypot(p.x - bm.x, p.y - bm.y);
        if (d < bm.r + 36) {
          ay += p.y >= bm.y ? 1.6 : -1.6;
        }
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.16);
      const speedMod = 0.8 + Math.sin(roundTimer * 1.7 + p.idx * 2.3) * 0.06;
      return [sx * speedMod, sy * speedMod, false];
    }

    if (activeMode === 'labirent') {
      const pad = 20;
      const cw = (MAZE_W - pad * 2) / MAZE_COLS;
      const ch = (MAZE_H - pad * 2) / MAZE_ROWS;
      const c = Math.max(0, Math.min(MAZE_COLS - 1, Math.floor((p.x - pad) / cw)));
      const r = Math.max(0, Math.min(MAZE_ROWS - 1, Math.floor((p.y - pad) / ch)));

      // Realistic human-like exploration: each bot checks different side branches & avoids following teammates!
      let detour: { r: number; c: number; until: number } | undefined = mazeDetourCell[p.idx];
      if (!detour || roundTimer < detour.until) {
        const nbrs = mazeAdj[`${r},${c}`] || [];
        if (nbrs.length > 1 && Math.random() < 0.06) {
          const pick = nbrs[(p.idx + Math.floor(Math.random() * nbrs.length)) % nbrs.length];
          detour = { r: pick[0], c: pick[1], until: roundTimer - (1.2 + Math.random() * 1.4) };
          mazeDetourCell[p.idx] = detour;
        } else {
          detour = undefined;
          delete mazeDetourCell[p.idx];
        }
      }

      const target = detour
        ? [pad + (detour.c + 0.5) * cw, pad + (detour.r + 0.5) * ch]
        : mazeNextStep[`${r},${c}`] || [mazeGoalX, mazeGoalY];

      let ax = target[0] - p.x;
      let ay = target[1] - p.y;
      // Keep distance from other players so bots never form a single-file train!
      for (const o of playersState) {
        if (o.idx === p.idx) continue;
        const ox = p.x - o.x;
        const oy = p.y - o.y;
        const od = Math.hypot(ox, oy);
        if (od > 1 && od < 42) {
          ax += (ox / od) * 34;
          ay += (oy / od) * 34;
        }
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.19);
      const speedMod = 0.78 + Math.sin(roundTimer * 1.5 + p.idx * 2.1) * 0.06;
      return [sx * speedMod, sy * speedMod, false];
    }

    if (activeMode === 'tavuk') {
      const g = tavukGrav[p.idx] || 1;
      const mySide = g === 1 ? 'floor' : 'ceil';
      const lookAhead = 72 + Math.sin(roundTimer * 2.1 + p.idx * 2.5) * 18;
      let dangerAhead = false;
      for (const h of tavukHazards) {
        if (h.kind === 'checkpoint' || h.kind === 'finish') continue;
        if (h.kind === 'saw') {
          const hy = h.y ?? 270;
          const hr = h.r ?? 28;
          if (h.x > p.x - 10 && h.x < p.x + lookAhead && Math.abs(hy - p.y) < hr + 32) {
            dangerAhead = true;
            break;
          }
        } else if (h.side === mySide) {
          if (h.x + h.w > p.x - 8 && h.x < p.x + lookAhead) {
            dangerAhead = true;
            break;
          }
        }
      }
      // Occasional human-like clumsy flip!
      if (!dangerAhead && Math.random() < 0.012) dangerAhead = true;
      return [0, 0, dangerAhead];
    }

    if (activeMode === 'hidrojen') {
      const wps: Array<[number, number]> = [
        [worldW * 0.76, worldH - 86],
        [worldW - 84, worldH * 0.72],
        [worldW - 84, worldH * 0.28],
        [worldW * 0.74, 86],
        [worldW * 0.26, 86],
        [84, worldH * 0.28],
        [84, worldH * 0.72],
        [worldW * 0.42, worldH - 86],
      ];
      let wi = carWp[p.idx] || 0;
      const laneOff = (p.idx - 1.5) * 16;
      const wp = wps[wi];
      const tx = wp[0] + (wi === 1 || wi === 2 ? -laneOff : wi === 5 || wi === 6 ? laneOff : 0);
      const ty = wp[1] + (wi === 0 || wi === 7 ? laneOff * 0.7 : wi === 3 || wi === 4 ? -laneOff * 0.7 : 0);
      if (Math.hypot(tx - p.x, ty - p.y) < 62) {
        wi = (wi + 1) % wps.length;
        carWp[p.idx] = wi;
      }
      let ax = tx - p.x + Math.sin(roundTimer * 2.7 + p.idx * 2) * 18;
      let ay = ty - p.y + Math.cos(roundTimer * 2.3 + p.idx * 2) * 18;
      for (const f of h2Pickups) {
        if (!f.active) continue;
        if (Math.hypot(f.x - p.x, f.y - p.y) < 72) {
          ax += (f.x - p.x) * 0.5;
          ay += (f.y - p.y) * 0.5;
          break;
        }
      }
      for (const o of playersState) {
        if (o.idx === p.idx) continue;
        const dx = p.x - o.x;
        const dy = p.y - o.y;
        const d = Math.hypot(dx, dy);
        if (d > 1 && d < 42) {
          ax += (dx / d) * 38;
          ay += (dy / d) * 38;
        }
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.2);
      const wantTurbo = (carTurboCd[p.idx] || 0) <= 0 && Math.random() < 0.08 && (wi === 0 || wi === 3 || wi === 4 || wi === 7);
      return [sx * 0.84, sy * 0.84, wantTurbo];
    }

    if (activeMode === 'kus') {
      let best = kusBirds[0];
      let bestD = Infinity;
      for (const b of kusBirds) {
        const d = Math.hypot(b.x - p.x, b.y - p.y);
        if (d < bestD) {
          bestD = d;
          best = b;
        }
      }
      if (!best) return [0, 0, false];
      const wobX = Math.sin(roundTimer * 3.1 + p.idx * 2.1) * 28;
      const wobY = Math.cos(roundTimer * 2.7 + p.idx * 1.9) * 26;
      const [sx, sy] = smoothSteer(p, best.x + wobX - p.x, best.y + wobY - p.y, 0.14);
      return [sx * 0.88, sy * 0.88, bestD < 34 && Math.random() < 0.25];
    }

    if (activeMode === 'gures') {
      const ringR = Math.min(worldW, worldH) * 0.42;
      const distCenter = Math.hypot(p.x - worldW / 2, p.y - worldH / 2);
      let ax = 0;
      let ay = 0;
      if (distCenter > ringR * 0.72) {
        ax += (worldW / 2 - p.x) * 0.04;
        ay += (worldH / 2 - p.y) * 0.04;
      }
      let target: PlayerState | null = null;
      let bestD = Infinity;
      for (const o of playersState) {
        if (!o.alive || o.idx === p.idx) continue;
        const d = Math.hypot(o.x - p.x, o.y - p.y);
        if (d < bestD) {
          bestD = d;
          target = o;
        }
      }
      if (target) {
        ax += target.x - p.x + Math.sin(roundTimer * 2.5 + p.idx * 2.1) * 24;
        ay += target.y - p.y + Math.cos(roundTimer * 2.3 + p.idx * 1.9) * 24;
      }
      const [sx, sy] = smoothSteer(p, ax, ay, 0.18);
      const wantDash = target !== null && bestD < 82 && Math.random() < 0.05;
      return [sx * 0.88, sy * 0.88, wantDash];
    }

    if (activeMode === 'flying') {
      const nextPipe = flyPipes.find((fp) => fp.x + fp.w > p.x - 10);
      const targetY = nextPipe
        ? nextPipe.gapY + Math.sin(roundTimer * 2.4 + p.idx * 1.9) * 26
        : worldH * 0.48 + Math.sin(roundTimer * 2 + p.idx) * 30;
      const shouldFlap = p.y > targetY + 12 && p.vy > -40;
      return [0, 0, shouldFlap];
    }

    return [0, 0, false];
  };

  const readInput = (p: PlayerState): [number, number, boolean] => {
    if (isBotPlayer(p.idx)) {
      // Relaxed, fun bot speed (Aşçı Hizmeti is extra gentle so bots aren't too pro!)
      const [bx, by, bf] = computeBotInput(p);
      const stumble = Math.sin(roundTimer * 2.9 + p.idx * 2.3) > 0.9 ? 0.56 : 1;
      const botScale = (activeMode === 'asci' ? 0.6 : 0.75 + Math.sin(roundTimer * 1.3 + p.idx * 1.9) * 0.05) * stumble;
      return [bx * botScale, by * botScale, bf];
    }
    if (roomRole === 'host') {
      const member = roomMembers.find((m) => m.slot === p.idx);
      if (member && !member.isLocal) {
        const ri = remoteInputs[p.idx];
        return ri ? [ri.ix, ri.iy, ri.firing] : [0, 0, false];
      }
    }
    const cfg = PLAYERS[p.idx];
    const singleLocalHuman =
      roomRole === 'none' ||
      roomRole === 'guest' ||
      roomMembers.filter((m) => m.isLocal).length <= 1;
    let ix = p.touchX;
    let iy = p.touchY;
    if (singleLocalHuman) {
      if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
      if (keys.has('KeyW') || keys.has('ArrowUp')) iy -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) iy += 1;
    } else {
      if (keys.has(cfg.left)) ix -= 1;
      if (keys.has(cfg.right)) ix += 1;
      if (keys.has(cfg.up)) iy -= 1;
      if (keys.has(cfg.down)) iy += 1;
    }
    const len = Math.hypot(ix, iy);
    if (len > 1) {
      ix /= len;
      iy /= len;
    }
    const firing =
      p.touchFire ||
      keys.has(cfg.fire) ||
      keys.has(cfg.fireAlt) ||
      (singleLocalHuman &&
        (keys.has('Space') ||
          keys.has('Enter') ||
          keys.has('KeyE') ||
          ((activeMode === 'tavuk' || activeMode === 'flying') &&
            (keys.has('KeyW') || keys.has('ArrowUp') || keys.has('KeyS') || keys.has('ArrowDown'))))) ||
      ((activeMode === 'tavuk' || activeMode === 'flying') && (keys.has(cfg.up) || keys.has(cfg.down)));
    return [ix, iy, firing];
  };

  const collideWalls = (p: PlayerState, r: number): void => {
    for (const w of walls) {
      const cx = Math.max(w.x, Math.min(p.x, w.x + w.w));
      const cy = Math.max(w.y, Math.min(p.y, w.y + w.h));
      const dx = p.x - cx;
      const dy = p.y - cy;
      const d = Math.hypot(dx, dy);
      if (d < r && d > 0.001) {
        const push = r - d;
        p.x += (dx / d) * push;
        p.y += (dy / d) * push;
      }
    }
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

    // Guest sends local input to host & lets host drive authoritative state (except Kutu Oyunu)
    if (roomRole === 'guest' && activeMode !== 'kutu') {
      const myP = playersState[mySlot];
      if (myP) {
        const [ix, iy, firing] = readInput(myP);
        netSyncAcc += dt;
        if (netSyncAcc >= 0.05) {
          netSyncAcc = 0;
          sendNet({ type: 'input', slot: mySlot, ix, iy, firing });
        }
      }
      timerPillEl.textContent = String(Math.ceil(hidePhaseTimer > 0 ? hidePhaseTimer : roundTimer));
      return;
    }

    if ((activeMode === 'saklambac' || activeMode === 'dev') && hidePhaseTimer > 0) {
      hidePhaseTimer = Math.max(0, hidePhaseTimer - dt);
      timerPillEl.textContent = `${activeMode === 'dev' ? 'HAZIR' : 'SAK'} ${Math.ceil(hidePhaseTimer)}`;
    } else {
      roundTimer = Math.max(0, roundTimer - dt);
      timerPillEl.textContent = String(Math.ceil(roundTimer));
    }

    if (activeMode === 'dev') {
      // Easy, spacious, fair Giant chase with a calm 2.5s head start!
      let target: PlayerState | null = null;
      let bestD = Infinity;
      for (const p of playersState) {
        if (!p.alive) continue;
        p.bobPhase += dt * 7;
        const [ix, iy] = readInput(p);
        p.x = Math.max(36, Math.min(worldW - 36, p.x + ix * 280 * dt));
        p.y = Math.max(46, Math.min(worldH - 36, p.y + iy * 280 * dt));
        const d = Math.hypot(p.x - giantX, p.y - giantY);
        if (d < bestD) {
          bestD = d;
          target = p;
        }
      }

      if (hidePhaseTimer <= 0 && target) {
        giantSpeed = Math.min(126, 78 + (25 - roundTimer) * 1.4);
        const dx = target.x - giantX;
        const dy = target.y - giantY;
        const d = Math.max(1, Math.hypot(dx, dy));
        giantX += (dx / d) * giantSpeed * dt;
        giantY += (dy / d) * giantSpeed * dt;

        for (const p of playersState) {
          if (!p.alive) continue;
          if (Math.hypot(p.x - giantX, p.y - giantY) < 44) {
            p.alive = false;
            spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 16, 180);
            playTone(210, 0.1);
          }
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'tank') {
      for (const p of playersState) {
        if (!p.alive) continue;
        p.bobPhase += dt * 6;
        if (p.fireCd > 0) p.fireCd -= dt;
        const [ix, iy, firing] = readInput(p);
        if (Math.abs(ix) > 0.1 || Math.abs(iy) > 0.1) {
          p.angle = Math.atan2(iy, ix);
        }
        p.x = Math.max(28, Math.min(worldW - 28, p.x + ix * 215 * dt));
        p.y = Math.max(36, Math.min(worldH - 28, p.y + iy * 215 * dt));
        collideWalls(p, 22);

        if (firing && p.fireCd <= 0) {
          p.fireCd = 0.52;
          bullets.push({
            x: p.x + Math.cos(p.angle) * 28,
            y: p.y + Math.sin(p.angle) * 28,
            vx: Math.cos(p.angle) * 410,
            vy: Math.sin(p.angle) * 410,
            owner: p.idx,
            bounces: 2,
            life: 2.8,
          });
          playTone(460, 0.05);
        }
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;
        if (b.x < 10 || b.x > worldW - 10) {
          b.vx *= -1;
          b.bounces--;
          b.x = Math.max(10, Math.min(worldW - 10, b.x));
        }
        if (b.y < 10 || b.y > worldH - 10) {
          b.vy *= -1;
          b.bounces--;
          b.y = Math.max(10, Math.min(worldH - 10, b.y));
        }
        for (const w of walls) {
          if (b.x > w.x && b.x < w.x + w.w && b.y > w.y && b.y < w.y + w.h) {
            const ox = Math.min(Math.abs(b.x - w.x), Math.abs(b.x - (w.x + w.w)));
            const oy = Math.min(Math.abs(b.y - w.y), Math.abs(b.y - (w.y + w.h)));
            if (ox < oy) b.vx *= -1;
            else b.vy *= -1;
            b.bounces--;
          }
        }
        let hit = false;
        for (const p of playersState) {
          if (!p.alive) continue;
          if (Math.hypot(p.x - b.x, p.y - b.y) < 22 && (b.owner !== p.idx || b.bounces < 2)) {
            p.alive = false;
            hit = true;
            spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 24, 240);
            playTone(170, 0.14);
            break;
          }
        }
        if (hit || b.bounces < 0 || b.life <= 0) bullets.splice(i, 1);
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'kutu') {
      // Turn-based animated dice & square-by-square movement on 1-100 board!
      if (diceRolling) {
        diceRollTimer -= dt;
        if (Math.random() < 0.45) {
          diceValue = 1 + Math.floor(Math.random() * 6);
          const f = dicePanelEl.querySelector('.wg-dice-face');
          if (f) f.innerHTML = diceFaceSvg(diceValue, 62);
        }
        if (diceRollTimer <= 0) {
          diceRolling = false;
          diceValue = lastRollVal;
          const startPos = boardPositions[activeMover];
          const path: number[] = [];
          let cur = startPos;
          let dir = 1;
          for (let s = 0; s < lastRollVal; s++) {
            cur += dir;
            if (cur > 100) {
              dir = -1;
              cur = 99;
            }
            path.push(cur);
          }
          stepQueue = path;
          stepTimer = 0.08;
          diceMsg = `O${activeMover + 1}: ${lastRollVal} attı!`;
          renderDicePanel();
        }
      } else if (stepQueue.length > 0) {
        stepTimer -= dt;
        if (stepTimer <= 0) {
          stepTimer = 0.2;
          const nextSq = stepQueue.shift()!;
          boardPositions[activeMover] = nextSq;
          playTone(420 + (nextSq % 12) * 28, 0.05);
          renderDicePanel();
          if (stepQueue.length === 0) {
            if (nextSq === 100) {
              diceMsg = `O${activeMover + 1} 100. kutuya ulaştı!`;
              renderDicePanel();
              finishRound([activeMover]);
              return;
            }
            if (BOARD_LADDERS[nextSq]) {
              const boostName =
                kutuTheme === 'uzay'
                  ? 'Roket'
                  : kutuTheme === 'doga'
                    ? 'Sarmaşık'
                    : kutuTheme === 'seker'
                      ? 'Şeker Köprü'
                      : 'Sihirli Halı';
              pendingJump = { player: activeMover, from: nextSq, to: BOARD_LADDERS[nextSq], kind: 'ladder' };
              stepTimer = 0.52;
              diceMsg = `${boostName}! ${nextSq} → ${BOARD_LADDERS[nextSq]}!`;
              renderDicePanel();
            } else if (BOARD_SNAKES[nextSq]) {
              pendingJump = { player: activeMover, from: nextSq, to: BOARD_SNAKES[nextSq], kind: 'snake' };
              stepTimer = 0.62;
              diceMsg = `Uçan Robo! ${nextSq} → ${BOARD_SNAKES[nextSq]}!`;
              renderDicePanel();
            } else {
              diceMsg = `O${activeMover + 1}, ${nextSq}. kutuya geldi!`;
              boardTurn = (activeMover + 1) % activePlayerCount();
              renderDicePanel();
            }
          }
        }
      } else if (pendingJump) {
        stepTimer -= dt;
        if (stepTimer <= 0) {
          boardPositions[pendingJump.player] = pendingJump.to;
          playTone(pendingJump.kind === 'ladder' ? 760 : 210, 0.14);
          if (pendingJump.to === 100) {
            const w = pendingJump.player;
            pendingJump = null;
            finishRound([w]);
            return;
          }
          pendingJump = null;
          boardTurn = (activeMover + 1) % activePlayerCount();
          renderDicePanel();
        }
      }
      // Auto-roll dice for BOT turns when playing solo!
      if (!diceRolling && stepQueue.length === 0 && !pendingJump && isBotPlayer(boardTurn)) {
        botRollTimer -= dt;
        if (botRollTimer <= 0) {
          botRollTimer = 0.72;
          triggerDiceRoll(undefined, false);
        }
      }
      // Keep HUD timer hidden in board mode
      timerPillEl.classList.add('hidden');
    } else if (activeMode === 'asci') {
      const counterY = 74;
      for (const p of playersState) {
        p.bobPhase += dt * 8;
        const [ix, iy] = readInput(p);
        p.x = Math.max(30, Math.min(worldW - 30, p.x + ix * 270 * dt));
        p.y = Math.max(counterY + 26, Math.min(worldH - 30, p.y + iy * 270 * dt));

        if (!p.carrying) {
          for (const f of foods) {
            if (Math.hypot(p.x - f.x, p.y - f.y) < 32) {
              p.carrying = f.kind;
              playTone(500, 0.05);
              break;
            }
          }
        } else if (p.y <= counterY + 34 && Math.abs(p.x - worldW / 2) < 110) {
          if (p.carrying === wantedFood) {
            p.roundScore += 1;
            spawnBurst(p.x, counterY + 10, '#4ade80', 16, 170);
            playTone(760, 0.09);
            wantedFood = pickRandomFood();
          } else {
            spawnBurst(p.x, counterY + 10, '#f87171', 10, 120);
            playTone(250, 0.08);
          }
          p.carrying = null;
        }
      }
      if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'gures') {
      const ringR = Math.min(worldW, worldH) * 0.42;
      const rcx = worldW / 2;
      const rcy = worldH / 2;
      for (const p of playersState) {
        if (!p.alive) continue;
        const [ix, iy, dash] = readInput(p);
        p.fireCd = Math.max(0, p.fireCd - dt);
        if (Math.hypot(ix, iy) > 0.1) p.angle = Math.atan2(iy, ix);
        p.vx += ix * 680 * dt;
        p.vy += iy * 680 * dt;
        if (dash && p.fireCd <= 0) {
          p.fireCd = 0.72;
          p.vx += Math.cos(p.angle) * 290;
          p.vy += Math.sin(p.angle) * 290;
          spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 8, 120);
          if (!isBotPlayer(p.idx)) playTone(420, 0.06);
        }
        p.vx *= Math.pow(0.08, dt);
        p.vy *= Math.pow(0.08, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.bobPhase += Math.hypot(p.vx, p.vy) > 15 ? dt * 10 : dt * 2;
      }

      // Wrestler-to-wrestler knockback collisions
      for (let i = 0; i < playersState.length; i++) {
        const a = playersState[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < playersState.length; j++) {
          const b = playersState[j];
          if (!b.alive) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 36) {
            const nx = dx / d;
            const ny = dy / d;
            const overlap = (36 - d) * 0.5;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            const impulse = Math.max(185, rel + 150);
            a.vx -= nx * impulse * 0.65;
            a.vy -= ny * impulse * 0.65;
            b.vx += nx * impulse * 0.65;
            b.vy += ny * impulse * 0.65;
            spawnBurst((a.x + b.x) / 2, (a.y + b.y) / 2, '#fde047', 6, 110);
          }
        }
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        if (Math.hypot(p.x - rcx, p.y - rcy) > ringR + 8) {
          p.alive = false;
          spawnBurst(p.x, p.y, '#ef4444', 18, 220);
          playTone(190, 0.14);
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'kedi') {
      for (const p of playersState) p.fireCd = Math.max(0, p.fireCd - dt);
      if (kediRevealTimer > 0) {
        kediRevealTimer -= dt;
        if (kediRevealTimer <= 0) {
          if (kediRound < 5) {
            kediRound += 1;
            kediTarget = Math.floor(Math.random() * 4);
            kediWinnerIdx = null;
            kediBotTimer = 1.3 + Math.random() * 1.2;
            kediMsg = 'Yeni ses! Hangi kedi miyavladı?';
            playCatSound(kediTarget);
          } else {
            let best = -1;
            for (const p of playersState) best = Math.max(best, p.roundScore);
            finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
          }
        }
      } else {
        kediBotTimer -= dt;
        if (kediBotTimer <= 0) {
          const bots = playersState.filter((p) => isBotPlayer(p.idx));
          const bot = bots[Math.floor(Math.random() * bots.length)];
          if (bot) {
            const guess = Math.random() < 0.62 ? kediTarget : Math.floor(Math.random() * 4);
            guessKedi(bot.idx, guess);
          }
          kediBotTimer = 0.8 + Math.random() * 0.9;
        }
        if (roundTimer <= 0) {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      }
    } else if (activeMode === 'flying') {
      flySpawnTimer -= dt;
      if (flySpawnTimer <= 0) {
        flySpawnTimer = 1.65;
        const gapH = 178;
        const gapY = 122 + Math.random() * Math.max(100, worldH - 244);
        flyPipes.push({ x: worldW + 30, w: 54, gapY, gapH, passed: {} });
      }
      for (let i = flyPipes.length - 1; i >= 0; i--) {
        const fp = flyPipes[i];
        fp.x -= 195 * dt;
        if (fp.x + fp.w < -40) flyPipes.splice(i, 1);
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        const [, , flap] = readInput(p);
        const justFlapped = flap && !flyPrevTap[p.idx];
        flyPrevTap[p.idx] = flap;
        if (justFlapped) {
          p.vy = -340;
          spawnBurst(p.x - 10, p.y + 6, '#ffffff', 5, 80);
          if (!isBotPlayer(p.idx)) playTone(620, 0.05);
        }
        p.vy = Math.min(540, p.vy + 940 * dt);
        p.y += p.vy * dt;
        p.bobPhase += dt * 10;

        if (p.y < 18 || p.y > worldH - 18) {
          p.alive = false;
          spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 14, 180);
          playTone(200, 0.1);
          continue;
        }
        for (const fp of flyPipes) {
          if (!fp.passed[p.idx] && fp.x + fp.w < p.x) {
            fp.passed[p.idx] = true;
            p.roundScore += 1;
            if (!isBotPlayer(p.idx)) playTone(820, 0.06);
          }
          if (p.x + 14 > fp.x && p.x - 14 < fp.x + fp.w) {
            if (p.y - 14 < fp.gapY - fp.gapH / 2 || p.y + 14 > fp.gapY + fp.gapH / 2) {
              p.alive = false;
              spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 14, 180);
              playTone(200, 0.1);
              break;
            }
          }
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        if (aliveList.length === 1) finishRound([aliveList[0].idx]);
        else {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      }
    } else if (activeMode === 'saklambac') {
      const seeking = hidePhaseTimer <= 0;
      const sak = getSakSize();
      for (const p of playersState) {
        if (p.found) continue;
        p.bobPhase += dt * 7;
        const [ix, iy] = readInput(p);
        const canMove = p.idx !== seekerIdx || seeking;
        if (canMove) {
          const sp = p.idx === seekerIdx ? 255 : 235;
          p.x = Math.max(32, Math.min(sak.w - 32, p.x + ix * sp * dt));
          p.y = Math.max(42, Math.min(sak.h - 32, p.y + iy * sp * dt));
        }
      }
      if (seeking) {
        const seeker = playersState[seekerIdx];
        for (const p of playersState) {
          if (p.idx === seekerIdx || p.found) continue;
          if (Math.hypot(p.x - seeker.x, p.y - seeker.y) < 38) {
            p.found = true;
            spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 18, 180);
            playTone(680, 0.09);
          }
        }
        const hiddenLeft = playersState.filter((p) => p.idx !== seekerIdx && !p.found);
        if (hiddenLeft.length === 0) {
          finishRound([seekerIdx]);
        } else if (roundTimer <= 0) {
          finishRound(hiddenLeft.map((p) => p.idx));
        }
      }
    } else if (activeMode === 'parkour') {
      const elapsed = 175 - roundTimer;
      for (const pl of parkourPlats) {
        if ((pl.kind === 'saw' || pl.kind === 'shark') && pl.baseY !== undefined) {
          pl.y = pl.baseY + Math.sin(elapsed * (pl.speed || 2) + (pl.phase || 0)) * (pl.range || 100);
        } else if (pl.kind === 'crusher') {
          const s = 0.5 + 0.5 * Math.sin(elapsed * (pl.speed || 2.8) + (pl.phase || 0));
          pl.gap = 8 + s * 135;
        } else if (pl.kind === 'bridge' && pl.baseY !== undefined) {
          const prevY = pl.y;
          const nextY = pl.baseY + Math.sin(elapsed * (pl.speed || 2) + (pl.phase || 0)) * (pl.range || 100);
          const dy = nextY - prevY;
          pl.y = nextY;
          for (const p of playersState) {
            if (p.x + 14 > pl.x && p.x - 14 < pl.x + pl.w && p.y + 14 >= prevY && p.y - 14 <= prevY + pl.h) {
              p.y = Math.max(76, Math.min(PK_H - 76, p.y + dy));
            }
          }
        }
      }

      // Bombardment: spawn falling bombs in both Bomb Zones (3155..3515 & 6890..7460)!
      parkourBombTimer -= dt;
      if (parkourBombTimer <= 0) {
        parkourBombTimer = 0.38;
        if (parkourBombs.length < 12) {
          const inZone2 = playersState.some((p) => p.x > 6600);
          const bx = inZone2 ? 6900 + Math.random() * 550 : 3155 + Math.random() * 360;
          parkourBombs.push({
            x: bx,
            y: 95 + Math.random() * (PK_H - 190),
            r: 40,
            timer: 1.25,
            maxTimer: 1.25,
          });
        }
      }
      for (let bi = parkourBombs.length - 1; bi >= 0; bi--) {
        const bm = parkourBombs[bi];
        bm.timer -= dt;
        if (bm.timer <= 0) {
          spawnBurst(bm.x, bm.y, '#f97316', 14, 180);
          playTone(175, 0.08);
          for (const p of playersState) {
            if (Math.hypot(p.x - bm.x, p.y - bm.y) < bm.r + 10) {
              spawnBurst(p.x, p.y, '#fde047', 12, 160);
              p.x = p.cpX;
              p.y = p.cpY;
            }
          }
          parkourBombs.splice(bi, 1);
        }
      }

      let winner: number | null = null;
      for (const p of playersState) {
        const [ix, iy] = readInput(p);
        const inSwim = p.x >= 4040 && p.x <= 4460;
        const pSp = inSwim ? 205 : 245;
        p.x = Math.max(24, Math.min(PK_W - 24, p.x + ix * pSp * dt));
        p.y = Math.max(76, Math.min(PK_H - 76, p.y + iy * pSp * dt));
        p.bobPhase += Math.hypot(ix, iy) > 0.1 ? dt * 10 : dt * 2;

        let inLake = false;
        let onBridge = false;
        let hitTrap = false;

        for (const pl of parkourPlats) {
          if (pl.kind === 'checkpoint') {
            if (Math.abs(p.x - (pl.x + pl.w / 2)) < 44) {
              p.cpX = pl.x + pl.w / 2;
              p.cpY = PK_H / 2;
            }
          } else if (pl.kind === 'spike') {
            if (p.x + 12 > pl.x && p.x - 12 < pl.x + pl.w && p.y + 12 > pl.y && p.y - 12 < pl.y + pl.h) {
              hitTrap = true;
            }
          } else if (pl.kind === 'saw') {
            if (Math.hypot(p.x - pl.x, p.y - pl.y) < (pl.r || 28) + 12) {
              hitTrap = true;
            }
          } else if (pl.kind === 'trampoline') {
            const cxT = pl.x + pl.w / 2;
            const cyT = pl.y + pl.h / 2;
            if (Math.hypot(p.x - cxT, p.y - cyT) < (pl.r || 30) + 12) {
              hitTrap = true;
            }
          } else if (pl.kind === 'banana') {
            const cxB = pl.x + pl.w / 2;
            const cyB = pl.y + pl.h / 2;
            if (Math.hypot(p.x - cxB, p.y - cyB) < (pl.r || 24) + 10) {
              hitTrap = true;
            }
          } else if (pl.kind === 'shark') {
            if (Math.hypot(p.x - pl.x, p.y - pl.y) < (pl.r || 26) + 12) {
              hitTrap = true;
            }
          } else if (pl.kind === 'quizPad' && !pl.correct) {
            if (p.x + 10 > pl.x && p.x - 10 < pl.x + pl.w && p.y + 10 > pl.y && p.y - 10 < pl.y + pl.h) {
              hitTrap = true;
            }
          } else if (pl.kind === 'invisWall') {
            const cxW = Math.max(pl.x, Math.min(p.x, pl.x + pl.w));
            const cyW = Math.max(pl.y, Math.min(p.y, pl.y + pl.h));
            const dxW = p.x - cxW;
            const dyW = p.y - cyW;
            const dW = Math.hypot(dxW, dyW);
            if (dW < 14 && dW > 0.001) {
              p.x += (dxW / dW) * (14 - dW);
              p.y += (dyW / dW) * (14 - dW);
            } else if (dW === 0) {
              p.x = pl.x - 14;
            }
          } else if (pl.kind === 'crusher') {
            const gap = pl.gap ?? 110;
            const mid = PK_H / 2;
            if (p.x + 12 > pl.x && p.x - 12 < pl.x + pl.w && (p.y - 12 < mid - gap / 2 || p.y + 12 > mid + gap / 2)) {
              hitTrap = true;
            }
          } else if (pl.kind === 'lake') {
            if (p.x > pl.x + 8 && p.x < pl.x + pl.w - 8 && p.y > pl.y && p.y < pl.y + pl.h) {
              inLake = true;
            }
          } else if (pl.kind === 'bridge' || pl.kind === 'island') {
            if (p.x + 14 > pl.x && p.x - 14 < pl.x + pl.w && p.y + 14 > pl.y && p.y - 14 < pl.y + pl.h) {
              onBridge = true;
            }
          } else if (pl.kind === 'finish') {
            if (p.x >= pl.x) {
              winner = p.idx;
            }
          }
        }

        if (hitTrap || (inLake && !onBridge)) {
          spawnBurst(p.x, p.y, inLake ? '#38bdf8' : '#fde047', 12, 150);
          playTone(210, 0.09);
          p.x = p.cpX;
          p.y = p.cpY;
        }
      }
      if (winner !== null) {
        finishRound([winner]);
      } else if (roundTimer <= 0) {
        let bestX = -1;
        for (const p of playersState) bestX = Math.max(bestX, p.x);
        finishRound(playersState.filter((p) => Math.abs(p.x - bestX) < 10).map((p) => p.idx));
      }
    } else if (activeMode === 'hidrojen') {
      for (const f of h2Pickups) {
        if (!f.active) {
          f.respawn -= dt;
          if (f.respawn <= 0) f.active = true;
        }
      }

      const ix0 = worldW * 0.24;
      const ix1 = worldW * 0.76;
      const iy0 = 148;
      const iy1 = worldH - 148;
      const finishX = worldW * 0.52;
      let winner: number | null = null;

      for (const p of playersState) {
        const [ix, iy, turbo] = readInput(p);
        carBoostTimer[p.idx] = Math.max(0, (carBoostTimer[p.idx] || 0) - dt);
        carTurboCd[p.idx] = Math.max(0, (carTurboCd[p.idx] || 0) - dt);
        if (turbo && carTurboCd[p.idx] <= 0) {
          carBoostTimer[p.idx] = Math.max(carBoostTimer[p.idx], 0.95);
          carTurboCd[p.idx] = 2.4;
          if (!isBotPlayer(p.idx)) playTone(640, 0.06);
        }
        const boosting = carBoostTimer[p.idx] > 0;
        if (boosting && Math.random() < 0.45) {
          particles.push({
            x: p.x - Math.cos(p.angle) * 18,
            y: p.y - Math.sin(p.angle) * 18,
            vx: -Math.cos(p.angle) * 80 + (Math.random() - 0.5) * 40,
            vy: -Math.sin(p.angle) * 80 + (Math.random() - 0.5) * 40,
            r: 3 + Math.random() * 2.5,
            color: '#fde047',
            life: 0.28,
            maxLife: 0.28,
          });
        }

        const driving = Math.hypot(ix, iy) > 0.1 || boosting;
        if (Math.hypot(ix, iy) > 0.1) {
          const targetAng = Math.atan2(iy, ix);
          let diff = targetAng - p.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          p.angle += diff * Math.min(1, dt * 11);
        }

        const topSpeed = boosting ? 365 : 245;
        const curSpd = driving ? topSpeed * (Math.hypot(ix, iy) > 0.1 ? Math.min(1, Math.hypot(ix, iy)) : 1) : 0;
        const prevX = p.x;
        p.x += Math.cos(p.angle) * curSpd * dt;
        p.y += Math.sin(p.angle) * curSpd * dt;

        p.x = Math.max(46, Math.min(worldW - 46, p.x));
        p.y = Math.max(46, Math.min(worldH - 46, p.y));

        if (p.x > ix0 - 16 && p.x < ix1 + 16 && p.y > iy0 - 16 && p.y < iy1 + 16) {
          const dl = Math.abs(p.x - (ix0 - 16));
          const dr = Math.abs(ix1 + 16 - p.x);
          const dtSide = Math.abs(p.y - (iy0 - 16));
          const dbSide = Math.abs(iy1 + 16 - p.y);
          const m = Math.min(dl, dr, dtSide, dbSide);
          if (m === dl) p.x = ix0 - 16;
          else if (m === dr) p.x = ix1 + 16;
          else if (m === dtSide) p.y = iy0 - 16;
          else p.y = iy1 + 16;
        }

        for (const f of h2Pickups) {
          if (f.active && Math.hypot(p.x - f.x, p.y - f.y) < 28) {
            f.active = false;
            f.respawn = 4.5;
            carBoostTimer[p.idx] = Math.max(carBoostTimer[p.idx] || 0, 1.4);
            spawnBurst(f.x, f.y, '#fde047', 10, 140);
            if (!isBotPlayer(p.idx)) playTone(820, 0.07);
          }
        }

        if (p.y < iy0) {
          carHalfPassed[p.idx] = true;
        }
        if (p.y > iy1 && prevX < finishX && p.x >= finishX && carHalfPassed[p.idx]) {
          carHalfPassed[p.idx] = false;
          const nextLap = (carLap[p.idx] || 0) + 1;
          carLap[p.idx] = nextLap;
          spawnBurst(p.x, p.y, '#fde047', 12, 160);
          if (!isBotPlayer(p.idx)) playTone(880, 0.1);
          if (nextLap >= 5) {
            winner = p.idx;
          }
        }
        p.roundScore = (carLap[p.idx] || 0) * 1000 + (carHalfPassed[p.idx] ? 500 : 0) + (p.y > iy1 ? p.x : worldW - p.x);
      }

      for (let i = 0; i < playersState.length; i++) {
        for (let j = i + 1; j < playersState.length; j++) {
          const a = playersState[i];
          const b = playersState[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 30) {
            const push = (30 - d) * 0.5;
            a.x -= (dx / d) * push;
            a.y -= (dy / d) * push;
            b.x += (dx / d) * push;
            b.y += (dy / d) * push;
          }
        }
      }

      if (winner !== null) {
        finishRound([winner]);
      } else if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore >= best - 20).map((p) => p.idx));
      }
    } else if (activeMode === 'hafiza') {
      if (memLockTimer > 0) {
        memLockTimer -= dt;
        if (memLockTimer <= 0) {
          memFlipped = [];
          memTurn = (memTurn + 1) % activePlayerCount();
          memBotTimer = 0.65;
        }
      } else if (isBotPlayer(memTurn)) {
        memBotTimer -= dt;
        if (memBotTimer <= 0) {
          let pick = -1;
          const avail = Array.from({ length: 12 }, (_, idx) => idx).filter((idx) => !memMatched[idx] && !memFlipped.includes(idx));
          if (avail.length > 0) {
            if (memFlipped.length === 1) {
              const firstKind = memCards[memFlipped[0]];
              const knownMatch = Math.random() < 0.48 ? avail.find((idx) => memKnown[idx] === firstKind) : undefined;
              pick = knownMatch !== undefined ? knownMatch : avail[Math.floor(Math.random() * avail.length)];
            } else {
              if (Math.random() < 0.48) {
                for (let a = 0; a < avail.length; a++) {
                  const ka = memKnown[avail[a]];
                  if (ka === undefined) continue;
                  const matchIdx = avail.find((b, bi) => bi > a && memKnown[b] === ka);
                  if (matchIdx !== undefined) {
                    pick = avail[a];
                    break;
                  }
                }
              }
              if (pick === -1) {
                const unknown = avail.filter((idx) => memKnown[idx] === undefined);
                const pool = unknown.length > 0 ? unknown : avail;
                pick = pool[Math.floor(Math.random() * pool.length)];
              }
            }
            if (pick >= 0) flipMemCard(pick);
          }
          memBotTimer = 0.55;
        }
      }

      if (memMatched.every(Boolean)) {
        if (memRound < 10) {
          memRound += 1;
          dealMemDeck();
          memBotTimer = 0.7;
          playTone(720, 0.1);
        } else {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      } else if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'kus') {
      for (let bi = kusBirds.length - 1; bi >= 0; bi--) {
        const b = kusBirds[bi];
        b.x += b.vx * dt;
        b.wing += dt * 14;
        if (b.x < -55 || b.x > worldW + 55) {
          kusBirds.splice(bi, 1);
          spawnKusBird();
        }
      }
      while (kusBirds.length < 7) spawnKusBird();

      for (const p of playersState) {
        const [ix, iy, shoot] = readInput(p);
        p.x = Math.max(24, Math.min(worldW - 24, p.x + ix * 340 * dt));
        p.y = Math.max(54, Math.min(worldH - 44, p.y + iy * 340 * dt));
        p.fireCd = Math.max(0, p.fireCd - dt);
        if (shoot && p.fireCd <= 0) {
          p.fireCd = 0.24;
          if (!isBotPlayer(p.idx)) playTone(520, 0.05);
          spawnBurst(p.x, p.y, '#ffffff', 5, 90);
          for (let bi = kusBirds.length - 1; bi >= 0; bi--) {
            const b = kusBirds[bi];
            if (Math.hypot(p.x - b.x, p.y - b.y) < b.r + 14) {
              p.roundScore += b.gold ? 3 : 1;
              spawnBurst(b.x, b.y, b.gold ? '#fde047' : b.color, 14, 180);
              if (!isBotPlayer(p.idx)) playTone(b.gold ? 920 : 740, 0.09);
              kusBirds.splice(bi, 1);
              spawnKusBird();
              break;
            }
          }
        }
      }

      if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'labirent') {
      let winner: number | null = null;
      for (const p of playersState) {
        const [ix, iy] = readInput(p);
        p.x = Math.max(24, Math.min(MAZE_W - 24, p.x + ix * 235 * dt));
        p.y = Math.max(24, Math.min(MAZE_H - 24, p.y + iy * 235 * dt));
        p.bobPhase += Math.hypot(ix, iy) > 0.1 ? dt * 10 : dt * 2;
        collideWalls(p, 15);
        if (Math.hypot(p.x - mazeGoalX, p.y - mazeGoalY) < 32) {
          winner = p.idx;
        }
      }
      if (winner !== null) {
        finishRound([winner]);
      } else if (roundTimer <= 0) {
        let bestD = Infinity;
        for (const p of playersState) bestD = Math.min(bestD, Math.hypot(p.x - mazeGoalX, p.y - mazeGoalY));
        finishRound(playersState.filter((p) => Math.hypot(p.x - mazeGoalX, p.y - mazeGoalY) <= bestD + 10).map((p) => p.idx));
      }
    } else if (activeMode === 'tavuk') {
      // Animate moving saws
      const nowT = performance.now() * 0.001;
      for (const h of tavukHazards) {
        if (h.kind === 'saw' && h.baseY !== undefined && h.range !== undefined && h.speed !== undefined) {
          h.y = h.baseY + Math.sin(nowT * h.speed + (h.phase || 0)) * h.range;
        }
      }

      let winner: number | null = null;
      for (const p of playersState) {
        const [, , flipInput] = readInput(p);
        tavukFlipCd[p.idx] = Math.max(0, (tavukFlipCd[p.idx] || 0) - dt);
        const justPressed = flipInput && !tavukFlipPrev[p.idx];
        tavukFlipPrev[p.idx] = flipInput;

        if (justPressed && tavukFlipCd[p.idx] <= 0) {
          const curG = tavukGrav[p.idx] || 1;
          tavukGrav[p.idx] = curG === 1 ? -1 : 1;
          tavukFlipCd[p.idx] = 0.12;
          p.vy = tavukGrav[p.idx] * 140;
          spawnBurst(p.x, p.y, '#ffffff', 6, 95);
          if (!isBotPlayer(p.idx)) playTone(tavukGrav[p.idx] === -1 ? 680 : 480, 0.06);
        }

        const g = tavukGrav[p.idx] || 1;
        // Auto-run forward!
        p.x += 252 * dt;
        p.vy += g * 2150 * dt;
        p.vy = Math.max(-680, Math.min(680, p.vy));
        p.y += p.vy * dt;
        p.bobPhase += dt * 14;

        // Check if over a floor or ceiling pit
        let overFloorPit = false;
        let overCeilPit = false;
        for (const h of tavukHazards) {
          if (h.kind !== 'pit') continue;
          if (p.x > h.x + 10 && p.x < h.x + h.w - 10) {
            if (h.side === 'floor') overFloorPit = true;
            else if (h.side === 'ceil') overCeilPit = true;
          }
        }

        if (!overFloorPit && g === 1 && p.y >= TAVUK_FLOOR_Y - 20) {
          p.y = TAVUK_FLOOR_Y - 20;
          p.vy = 0;
        } else if (!overCeilPit && g === -1 && p.y <= TAVUK_CEIL_Y + 20) {
          p.y = TAVUK_CEIL_Y + 20;
          p.vy = 0;
        }

        // Fell out of a pit or hit a hazard -> respawn at checkpoint!
        let died = p.y > TAVUK_FLOOR_Y + 42 || p.y < TAVUK_CEIL_Y - 42;
        for (const h of tavukHazards) {
          if (h.kind === 'checkpoint') {
            if (p.x >= h.x && p.cpX < h.x) {
              p.cpX = h.x;
              p.cpY = TAVUK_FLOOR_Y - 22;
              spawnBurst(h.x, 270, '#4ade80', 10, 130);
            }
          } else if (h.kind === 'spike') {
            const sx1 = h.x + 6;
            const sx2 = h.x + h.w - 6;
            if (p.x + 14 > sx1 && p.x - 14 < sx2) {
              if (h.side === 'floor' && p.y + 18 > TAVUK_FLOOR_Y - 26) died = true;
              if (h.side === 'ceil' && p.y - 18 < TAVUK_CEIL_Y + 26) died = true;
            }
          } else if (h.kind === 'saw') {
            const hr = h.r || 28;
            if (Math.hypot(p.x - h.x, p.y - (h.y ?? 270)) < hr + 14) {
              died = true;
            }
          } else if (h.kind === 'finish') {
            if (p.x >= h.x) winner = p.idx;
          }
        }

        if (died) {
          spawnBurst(p.x, Math.max(40, Math.min(TAVUK_H - 40, p.y)), '#fde047', 12, 150);
          if (!isBotPlayer(p.idx)) playTone(210, 0.09);
          p.x = p.cpX;
          p.y = p.cpY;
          p.vy = 0;
          tavukGrav[p.idx] = 1;
        }
      }

      if (winner !== null) {
        finishRound([winner]);
      } else if (roundTimer <= 0) {
        let bestX = -1;
        for (const p of playersState) bestX = Math.max(bestX, p.x);
        finishRound(playersState.filter((p) => Math.abs(p.x - bestX) < 10).map((p) => p.idx));
      }
    } else if (activeMode === 'hidrojen') {
      for (const f of h2Pickups) {
        if (!f.active) {
          f.respawn -= dt;
          if (f.respawn <= 0) f.active = true;
        }
      }

      const ix0 = worldW * 0.24;
      const ix1 = worldW * 0.76;
      const iy0 = 148;
      const iy1 = worldH - 148;
      const finishX = worldW * 0.52;
      let winner: number | null = null;

      for (const p of playersState) {
        const [ix, iy, turbo] = readInput(p);
        carBoostTimer[p.idx] = Math.max(0, (carBoostTimer[p.idx] || 0) - dt);
        carTurboCd[p.idx] = Math.max(0, (carTurboCd[p.idx] || 0) - dt);
        if (turbo && carTurboCd[p.idx] <= 0) {
          carBoostTimer[p.idx] = Math.max(carBoostTimer[p.idx], 0.95);
          carTurboCd[p.idx] = 2.4;
          if (!isBotPlayer(p.idx)) playTone(640, 0.06);
        }
        const boosting = carBoostTimer[p.idx] > 0;
        if (boosting && Math.random() < 0.45) {
          particles.push({
            x: p.x - Math.cos(p.angle) * 18,
            y: p.y - Math.sin(p.angle) * 18,
            vx: -Math.cos(p.angle) * 80 + (Math.random() - 0.5) * 40,
            vy: -Math.sin(p.angle) * 80 + (Math.random() - 0.5) * 40,
            r: 3 + Math.random() * 2.5,
            color: '#fde047',
            life: 0.28,
            maxLife: 0.28,
          });
        }

        const driving = Math.hypot(ix, iy) > 0.1 || boosting;
        if (Math.hypot(ix, iy) > 0.1) {
          const targetAng = Math.atan2(iy, ix);
          let diff = targetAng - p.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          p.angle += diff * Math.min(1, dt * 11);
        }

        const topSpeed = boosting ? 365 : 245;
        const curSpd = driving ? topSpeed * (Math.hypot(ix, iy) > 0.1 ? Math.min(1, Math.hypot(ix, iy)) : 1) : 0;
        const prevX = p.x;
        p.x += Math.cos(p.angle) * curSpd * dt;
        p.y += Math.sin(p.angle) * curSpd * dt;

        p.x = Math.max(46, Math.min(worldW - 46, p.x));
        p.y = Math.max(46, Math.min(worldH - 46, p.y));

        if (p.x > ix0 - 16 && p.x < ix1 + 16 && p.y > iy0 - 16 && p.y < iy1 + 16) {
          const dl = Math.abs(p.x - (ix0 - 16));
          const dr = Math.abs(ix1 + 16 - p.x);
          const dtSide = Math.abs(p.y - (iy0 - 16));
          const dbSide = Math.abs(iy1 + 16 - p.y);
          const m = Math.min(dl, dr, dtSide, dbSide);
          if (m === dl) p.x = ix0 - 16;
          else if (m === dr) p.x = ix1 + 16;
          else if (m === dtSide) p.y = iy0 - 16;
          else p.y = iy1 + 16;
        }

        for (const f of h2Pickups) {
          if (f.active && Math.hypot(p.x - f.x, p.y - f.y) < 28) {
            f.active = false;
            f.respawn = 4.5;
            carBoostTimer[p.idx] = Math.max(carBoostTimer[p.idx] || 0, 1.4);
            spawnBurst(f.x, f.y, '#fde047', 10, 140);
            if (!isBotPlayer(p.idx)) playTone(820, 0.07);
          }
        }

        if (p.y < iy0) {
          carHalfPassed[p.idx] = true;
        }
        if (p.y > iy1 && prevX < finishX && p.x >= finishX && carHalfPassed[p.idx]) {
          carHalfPassed[p.idx] = false;
          const nextLap = (carLap[p.idx] || 0) + 1;
          carLap[p.idx] = nextLap;
          spawnBurst(p.x, p.y, '#fde047', 12, 160);
          if (!isBotPlayer(p.idx)) playTone(880, 0.1);
          if (nextLap >= 5) {
            winner = p.idx;
          }
        }
        p.roundScore = (carLap[p.idx] || 0) * 1000 + (carHalfPassed[p.idx] ? 500 : 0) + (p.y > iy1 ? p.x : worldW - p.x);
      }

      for (let i = 0; i < playersState.length; i++) {
        for (let j = i + 1; j < playersState.length; j++) {
          const a = playersState[i];
          const b = playersState[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 30) {
            const push = (30 - d) * 0.5;
            a.x -= (dx / d) * push;
            a.y -= (dy / d) * push;
            b.x += (dx / d) * push;
            b.y += (dy / d) * push;
          }
        }
      }

      if (winner !== null) {
        finishRound([winner]);
      } else if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore >= best - 20).map((p) => p.idx));
      }
    } else if (activeMode === 'hafiza') {
      if (memLockTimer > 0) {
        memLockTimer -= dt;
        if (memLockTimer <= 0) {
          memFlipped = [];
          memTurn = (memTurn + 1) % activePlayerCount();
          memBotTimer = 0.65;
        }
      } else if (isBotPlayer(memTurn)) {
        memBotTimer -= dt;
        if (memBotTimer <= 0) {
          let pick = -1;
          const avail = Array.from({ length: 12 }, (_, idx) => idx).filter((idx) => !memMatched[idx] && !memFlipped.includes(idx));
          if (avail.length > 0) {
            if (memFlipped.length === 1) {
              const firstKind = memCards[memFlipped[0]];
              const knownMatch = Math.random() < 0.48 ? avail.find((idx) => memKnown[idx] === firstKind) : undefined;
              pick = knownMatch !== undefined ? knownMatch : avail[Math.floor(Math.random() * avail.length)];
            } else {
              if (Math.random() < 0.48) {
                for (let a = 0; a < avail.length; a++) {
                  const ka = memKnown[avail[a]];
                  if (ka === undefined) continue;
                  const matchIdx = avail.find((b, bi) => bi > a && memKnown[b] === ka);
                  if (matchIdx !== undefined) {
                    pick = avail[a];
                    break;
                  }
                }
              }
              if (pick === -1) {
                const unknown = avail.filter((idx) => memKnown[idx] === undefined);
                const pool = unknown.length > 0 ? unknown : avail;
                pick = pool[Math.floor(Math.random() * pool.length)];
              }
            }
            if (pick >= 0) flipMemCard(pick);
          }
          memBotTimer = 0.55;
        }
      }

      if (memMatched.every(Boolean)) {
        if (memRound < 10) {
          memRound += 1;
          dealMemDeck();
          memBotTimer = 0.7;
          playTone(720, 0.1);
        } else {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      } else if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'kus') {
      for (let bi = kusBirds.length - 1; bi >= 0; bi--) {
        const b = kusBirds[bi];
        b.x += b.vx * dt;
        b.wing += dt * 14;
        if (b.x < -55 || b.x > worldW + 55) {
          kusBirds.splice(bi, 1);
          spawnKusBird();
        }
      }
      while (kusBirds.length < 7) spawnKusBird();

      for (const p of playersState) {
        const [ix, iy, shoot] = readInput(p);
        p.x = Math.max(24, Math.min(worldW - 24, p.x + ix * 340 * dt));
        p.y = Math.max(54, Math.min(worldH - 44, p.y + iy * 340 * dt));
        p.fireCd = Math.max(0, p.fireCd - dt);
        if (shoot && p.fireCd <= 0) {
          p.fireCd = 0.24;
          if (!isBotPlayer(p.idx)) playTone(520, 0.05);
          spawnBurst(p.x, p.y, '#ffffff', 5, 90);
          for (let bi = kusBirds.length - 1; bi >= 0; bi--) {
            const b = kusBirds[bi];
            if (Math.hypot(p.x - b.x, p.y - b.y) < b.r + 14) {
              p.roundScore += b.gold ? 3 : 1;
              spawnBurst(b.x, b.y, b.gold ? '#fde047' : b.color, 14, 180);
              if (!isBotPlayer(p.idx)) playTone(b.gold ? 920 : 740, 0.09);
              kusBirds.splice(bi, 1);
              spawnKusBird();
              break;
            }
          }
        }
      }

      if (roundTimer <= 0) {
        let best = -1;
        for (const p of playersState) best = Math.max(best, p.roundScore);
        finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
      }
    } else if (activeMode === 'gures') {
      const ringR = Math.min(worldW, worldH) * 0.42;
      const rcx = worldW / 2;
      const rcy = worldH / 2;
      for (const p of playersState) {
        if (!p.alive) continue;
        const [ix, iy, dash] = readInput(p);
        p.fireCd = Math.max(0, p.fireCd - dt);
        if (Math.hypot(ix, iy) > 0.1) p.angle = Math.atan2(iy, ix);
        p.vx += ix * 680 * dt;
        p.vy += iy * 680 * dt;
        if (dash && p.fireCd <= 0) {
          p.fireCd = 0.72;
          p.vx += Math.cos(p.angle) * 290;
          p.vy += Math.sin(p.angle) * 290;
          spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 8, 120);
          if (!isBotPlayer(p.idx)) playTone(420, 0.06);
        }
        p.vx *= Math.pow(0.08, dt);
        p.vy *= Math.pow(0.08, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.bobPhase += Math.hypot(p.vx, p.vy) > 15 ? dt * 10 : dt * 2;
      }

      // Wrestler-to-wrestler knockback collisions
      for (let i = 0; i < playersState.length; i++) {
        const a = playersState[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < playersState.length; j++) {
          const b = playersState[j];
          if (!b.alive) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.1 && d < 36) {
            const nx = dx / d;
            const ny = dy / d;
            const overlap = (36 - d) * 0.5;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            const impulse = Math.max(185, rel + 150);
            a.vx -= nx * impulse * 0.65;
            a.vy -= ny * impulse * 0.65;
            b.vx += nx * impulse * 0.65;
            b.vy += ny * impulse * 0.65;
            spawnBurst((a.x + b.x) / 2, (a.y + b.y) / 2, '#fde047', 6, 110);
          }
        }
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        if (Math.hypot(p.x - rcx, p.y - rcy) > ringR + 8) {
          p.alive = false;
          spawnBurst(p.x, p.y, '#ef4444', 18, 220);
          playTone(190, 0.14);
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        finishRound(aliveList.map((p) => p.idx));
      }
    } else if (activeMode === 'kedi') {
      for (const p of playersState) p.fireCd = Math.max(0, p.fireCd - dt);
      if (kediRevealTimer > 0) {
        kediRevealTimer -= dt;
        if (kediRevealTimer <= 0) {
          if (kediRound < 5) {
            kediRound += 1;
            kediTarget = Math.floor(Math.random() * 4);
            kediWinnerIdx = null;
            kediBotTimer = 1.3 + Math.random() * 1.2;
            kediMsg = 'Yeni ses! Hangi kedi miyavladı?';
            playCatSound(kediTarget);
          } else {
            let best = -1;
            for (const p of playersState) best = Math.max(best, p.roundScore);
            finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
          }
        }
      } else {
        kediBotTimer -= dt;
        if (kediBotTimer <= 0) {
          const bots = playersState.filter((p) => isBotPlayer(p.idx));
          const bot = bots[Math.floor(Math.random() * bots.length)];
          if (bot) {
            const guess = Math.random() < 0.62 ? kediTarget : Math.floor(Math.random() * 4);
            guessKedi(bot.idx, guess);
          }
          kediBotTimer = 0.8 + Math.random() * 0.9;
        }
        if (roundTimer <= 0) {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      }
    } else if (activeMode === 'flying') {
      flySpawnTimer -= dt;
      if (flySpawnTimer <= 0) {
        flySpawnTimer = 1.65;
        const gapH = 178;
        const gapY = 122 + Math.random() * Math.max(100, worldH - 244);
        flyPipes.push({ x: worldW + 30, w: 54, gapY, gapH, passed: {} });
      }
      for (let i = flyPipes.length - 1; i >= 0; i--) {
        const fp = flyPipes[i];
        fp.x -= 195 * dt;
        if (fp.x + fp.w < -40) flyPipes.splice(i, 1);
      }

      for (const p of playersState) {
        if (!p.alive) continue;
        const [, , flap] = readInput(p);
        const justFlapped = flap && !flyPrevTap[p.idx];
        flyPrevTap[p.idx] = flap;
        if (justFlapped) {
          p.vy = -340;
          spawnBurst(p.x - 10, p.y + 6, '#ffffff', 5, 80);
          if (!isBotPlayer(p.idx)) playTone(620, 0.05);
        }
        p.vy = Math.min(540, p.vy + 940 * dt);
        p.y += p.vy * dt;
        p.bobPhase += dt * 10;

        if (p.y < 18 || p.y > worldH - 18) {
          p.alive = false;
          spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 14, 180);
          playTone(200, 0.1);
          continue;
        }
        for (const fp of flyPipes) {
          if (!fp.passed[p.idx] && fp.x + fp.w < p.x) {
            fp.passed[p.idx] = true;
            p.roundScore += 1;
            if (!isBotPlayer(p.idx)) playTone(820, 0.06);
          }
          if (p.x + 14 > fp.x && p.x - 14 < fp.x + fp.w) {
            if (p.y - 14 < fp.gapY - fp.gapH / 2 || p.y + 14 > fp.gapY + fp.gapH / 2) {
              p.alive = false;
              spawnBurst(p.x, p.y, PLAYERS[p.idx].color, 14, 180);
              playTone(200, 0.1);
              break;
            }
          }
        }
      }

      const aliveList = playersState.filter((p) => p.alive);
      if (aliveList.length <= 1 || roundTimer <= 0) {
        if (aliveList.length === 1) finishRound([aliveList[0].idx]);
        else {
          let best = -1;
          for (const p of playersState) best = Math.max(best, p.roundScore);
          finishRound(playersState.filter((p) => p.roundScore === best).map((p) => p.idx));
        }
      }
    }

    // Host broadcasts live normalized game state (~20 Hz) to connected brothers/friends!
    if (roomRole === 'host' && activeMode !== 'kutu') {
      netSyncAcc += dt;
      if (netSyncAcc >= 0.05) {
        netSyncAcc = 0;
        const arena =
        activeMode === 'saklambac'
          ? getSakSize()
          : activeMode === 'parkour'
            ? { w: PK_W, h: PK_H }
            : activeMode === 'labirent'
              ? { w: MAZE_W, h: MAZE_H }
              : activeMode === 'tavuk'
                ? { w: TAVUK_W, h: TAVUK_H }
                : { w: worldW, h: worldH };
        sendNet({
          type: 'state',
          state: {
            roundTimer,
            hidePhaseTimer,
            giantX: giantX / worldW,
            giantY: giantY / worldH,
            wantedFood,
            players: playersState.map((p) => ({
              idx: p.idx,
              x: p.x / arena.w,
              y: p.y / arena.h,
              angle: p.angle,
              alive: p.alive,
              found: p.found,
              carrying: p.carrying,
              roundScore: p.roundScore,
            })),
            bullets: bullets.map((b) => ({
              x: b.x / worldW,
              y: b.y / worldH,
              vx: b.vx,
              vy: b.vy,
              owner: b.owner,
            })),
            foods: foods.map((f) => ({
              x: f.x / worldW,
              y: f.y / worldH,
              kind: f.kind,
            })),
          },
        });
      }
    }
  };

  const drawGuy = (p: PlayerState, hiddenAlpha = 1): void => {
    const cfg = PLAYERS[p.idx];
    const bob = Math.sin(p.bobPhase) * 2.5;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.globalAlpha = hiddenAlpha;

    // Shadow
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 20 - bob, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (activeMode === 'tank') {
      // Lightweight 3D Armored Mini-Tank (zero per-frame gradient allocations!)
      ctx.save();
      ctx.rotate(p.angle);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-24, -20, 48, 9, 4);
      ctx.roundRect(-24, 11, 48, 9, 4);
      ctx.fill();
      ctx.fillStyle = '#475569';
      for (let tx = -19; tx <= 17; tx += 9) {
        ctx.fillRect(tx, -19, 3, 7);
        ctx.fillRect(tx, 12, 3, 7);
      }
      ctx.fillStyle = cfg.color;
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-21, -15, 42, 30, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(6, -5, 25, 10, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(28, -6, 4, 12);
      ctx.fillStyle = cfg.color;
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(-4, -4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Lightweight 3D glossy Element character (zero per-frame gradient allocation for 60fps!)
      ctx.fillStyle = cfg.color;
      ctx.strokeStyle = cfg.stroke;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      if (cfg.kind === 'air') {
        ctx.arc(-9, 3, 12.5, 0, Math.PI * 2);
        ctx.arc(9, 3, 12.5, 0, Math.PI * 2);
        ctx.arc(0, -6, 14, 0, Math.PI * 2);
      } else if (cfg.kind === 'water') {
        ctx.moveTo(0, -24);
        ctx.bezierCurveTo(22, -4, 24, 21, 0, 21);
        ctx.bezierCurveTo(-24, 21, -22, -4, 0, -24);
      } else if (cfg.kind === 'fire') {
        ctx.moveTo(0, -25);
        ctx.bezierCurveTo(10, -14, 23, -6, 20, 10);
        ctx.bezierCurveTo(18, 22, -18, 22, -20, 10);
        ctx.bezierCurveTo(-23, -4, -11, -12, -5, -18);
        ctx.quadraticCurveTo(-2, -12, 0, -25);
      } else {
        // Yaprak (green leaf!)
        ctx.moveTo(-18, 18);
        ctx.bezierCurveTo(-18, -10, -2, -22, 20, -20);
        ctx.bezierCurveTo(20, 6, 4, 20, -18, 18);
      }
      ctx.fill();
      ctx.stroke();

      if (cfg.kind === 'leaf') {
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-14, 14);
        ctx.lineTo(14, -14);
        ctx.stroke();
      }

      // Glossy top-left specular sheen
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.beginPath();
      ctx.ellipse(-7, -9, 6.5, 3.8, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Sparkly expressive cartoon eyes + rosy cheeks
      ctx.fillStyle = 'rgba(251,113,133,0.42)';
      ctx.beginPath();
      ctx.ellipse(-11, 3, 4.2, 2.4, 0, 0, Math.PI * 2);
      ctx.ellipse(11, 3, 4.2, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cfg.kind === 'air' ? '#e2e8f0' : '#ffffff';
      ctx.beginPath();
      ctx.arc(-6.5, -3, 5, 0, Math.PI * 2);
      ctx.arc(6.5, -3, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-6, -2.5, 2.6, 0, Math.PI * 2);
      ctx.arc(6, -2.5, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-7.2, -3.9, 1.1, 0, Math.PI * 2);
      ctx.arc(4.8, -3.9, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = cfg.kind === 'air' ? '#475569' : '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 3.5, 6.2, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Carrying illustrated food dish badge
    if (p.carrying) {
      drawFoodBadge(p.carrying, 0, -29, 12);
    }

    // Glossy player tag chip
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(15,23,42,0.88)';
    ctx.strokeStyle = cfg.color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-19, -46, 38, 15, 7.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.idx === seekerIdx && activeMode === 'saklambac' ? '#fde047' : '#ffffff';
    ctx.font = '900 9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      activeMode === 'saklambac' && p.idx === seekerIdx
        ? 'EBE'
        : isBotPlayer(p.idx)
          ? 'BOT'
          : `O${p.idx + 1}`,
      0,
      -38.5,
    );

    if (activeMode === 'asci') {
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 12px system-ui, sans-serif';
      ctx.fillText(String(p.roundScore), 0, 33);
    }

    ctx.restore();
  };

  const drawFoodBadge = (kind: FoodKind, x: number, y: number, r: number): void => {
    ctx.save();
    ctx.translate(x, y);
    // Ground plate shadow
    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.85, r * 0.92, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crisp porcelain plate (fast flat fill, no per-frame gradient)
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = Math.max(1.4, r * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (kind === 'pizza') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(1.2, r * 0.07);
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, -r * 0.34);
      ctx.lineTo(r * 0.56, -r * 0.34);
      ctx.lineTo(0, r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.roundRect(-r * 0.58, -r * 0.44, r * 1.16, r * 0.22, r * 0.1);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(-r * 0.16, -r * 0.04, r * 0.12, 0, Math.PI * 2);
      ctx.arc(r * 0.18, r * 0.04, r * 0.11, 0, Math.PI * 2);
      ctx.arc(0, r * 0.3, r * 0.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'burger') {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(-r * 0.52, r * 0.14, r * 1.04, r * 0.28, r * 0.12);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(-r * 0.56, -r * 0.08, r * 1.12, r * 0.28, r * 0.1);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-r * 0.54, -r * 0.18, r * 1.08, r * 0.12);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, -r * 0.16, r * 0.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(-r * 0.2, -r * 0.38, r * 0.05, 0, Math.PI * 2);
      ctx.arc(r * 0.18, -r * 0.36, r * 0.05, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'taco') {
      // Crispy golden taco shell with lettuce, meat & tomato!
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(-r * 0.56, -r * 0.24, r * 1.12, r * 0.34, r * 0.14);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(-r * 0.3, -r * 0.16, r * 0.16, 0, Math.PI * 2);
      ctx.arc(0, -r * 0.22, r * 0.18, 0, Math.PI * 2);
      ctx.arc(r * 0.3, -r * 0.16, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(-r * 0.16, -r * 0.22, r * 0.08, 0, Math.PI * 2);
      ctx.arc(r * 0.18, -r * 0.2, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(1.2, r * 0.07);
      ctx.beginPath();
      ctx.arc(0, r * 0.22, r * 0.58, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kind === 'patates') {
      // Crispy golden french fries in a bright red box!
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = Math.max(1, r * 0.05);
      [-0.32, -0.14, 0.04, 0.22].forEach((fx, fi) => {
        ctx.beginPath();
        ctx.roundRect(r * fx, -r * (0.48 + (fi % 2) * 0.08), r * 0.14, r * 0.54, r * 0.04);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = Math.max(1.2, r * 0.07);
      ctx.beginPath();
      ctx.moveTo(-r * 0.44, -r * 0.06);
      ctx.lineTo(r * 0.44, -r * 0.06);
      ctx.lineTo(r * 0.34, r * 0.5);
      ctx.lineTo(-r * 0.34, r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kind === 'sushi') {
      // Cute 3D maki sushi roll!
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(-r * 0.08, 0, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(r * 0.14, r * 0.06, r * 0.11, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#fb923c';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = Math.max(1.2, r * 0.06);
      ctx.beginPath();
      ctx.arc(0, r * 0.08, r * 0.54, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.06, r * 0.48, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(1.4, r * 0.1);
      ctx.beginPath();
      ctx.moveTo(r * 0.2, r * 0.04);
      ctx.lineTo(r * 0.5, -r * 0.42);
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawScene = (): void => {
    if (activeMode === 'dev') {
      // Cached sunlit 3D sky-meadow arena for silky 60fps!
      const bgW = Math.max(1, Math.round(worldW));
      const bgH = Math.max(1, Math.round(worldH));
      const devKey = `dev:${bgW}x${bgH}`;
      if (!modeBgCache || modeBgCacheKey !== devKey) {
        const off = document.createElement('canvas');
        off.width = bgW;
        off.height = bgH;
        const bctx = off.getContext('2d');
        if (bctx) {
          const g = bctx.createLinearGradient(0, 0, 0, worldH);
          g.addColorStop(0, '#7dd3fc');
          g.addColorStop(0.26, '#bae6fd');
          g.addColorStop(0.55, '#86efac');
          g.addColorStop(1, '#22c55e');
          bctx.fillStyle = g;
          bctx.fillRect(0, 0, worldW, worldH);

          const sunRay = bctx.createRadialGradient(worldW * 0.18, 0, 10, worldW * 0.18, 0, worldW * 0.65);
          sunRay.addColorStop(0, 'rgba(255,251,235,0.62)');
          sunRay.addColorStop(0.45, 'rgba(254,249,195,0.18)');
          sunRay.addColorStop(1, 'transparent');
          bctx.fillStyle = sunRay;
          bctx.fillRect(0, 0, worldW, worldH);

          bctx.fillStyle = 'rgba(255,255,255,0.08)';
          for (let x = 0; x < worldW; x += 96) {
            bctx.fillRect(x, 0, 48, worldH);
          }

          bctx.strokeStyle = 'rgba(255,255,255,0.72)';
          bctx.lineWidth = 4;
          bctx.beginPath();
          bctx.roundRect(18, 28, worldW - 36, worldH - 46, 22);
          bctx.stroke();
        }
        modeBgCache = off;
        modeBgCacheKey = devKey;
      }
      if (modeBgCache) ctx.drawImage(modeBgCache, 0, 0, worldW, worldH);

      // Gentle warning ring + 3D plush Giant!
      ctx.save();
      ctx.translate(giantX, giantY);
      const stomp = Math.sin(performance.now() * 0.008) * 3;
      ctx.fillStyle = 'rgba(15,23,42,0.26)';
      ctx.beginPath();
      ctx.ellipse(0, 32, 34, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hidePhaseTimer > 0 ? 'rgba(59,130,246,0.52)' : 'rgba(220,38,38,0.42)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Goofy 3D purple arms
      ctx.fillStyle = '#7e22ce';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(-34, 4 + stomp * 0.5, 11, 18, 0.35, 0, Math.PI * 2);
      ctx.ellipse(34, 4 - stomp * 0.5, 11, 18, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Lightweight 3D Giant body
      ctx.fillStyle = '#9333ea';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, stomp * 0.4, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Specular crown gleam
      ctx.fillStyle = 'rgba(255,255,255,0.36)';
      ctx.beginPath();
      ctx.ellipse(-11, -15 + stomp * 0.4, 11, 6, -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Big expressive goofy eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-11, -6 + stomp * 0.4, 8, 0, Math.PI * 2);
      ctx.arc(11, -6 + stomp * 0.4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-10, -5 + stomp * 0.4, 4, 0, Math.PI * 2);
      ctx.arc(12, -5 + stomp * 0.4, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-11.5, -6.5 + stomp * 0.4, 1.5, 0, Math.PI * 2);
      ctx.arc(10.5, -6.5 + stomp * 0.4, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 9 + stomp * 0.4, 12, 0.15, Math.PI - 0.15);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = '900 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(hidePhaseTimer > 0 ? 'HAZIR!' : 'DEV', 0, -44);
      ctx.restore();
    } else if (activeMode === 'tank') {
      // Cached tactical brushed-steel tank arena for silky 60fps!
      const bgW = Math.max(1, Math.round(worldW));
      const bgH = Math.max(1, Math.round(worldH));
      const tankKey = `tank:${bgW}x${bgH}`;
      if (!modeBgCache || modeBgCacheKey !== tankKey) {
        const off = document.createElement('canvas');
        off.width = bgW;
        off.height = bgH;
        const bctx = off.getContext('2d');
        if (bctx) {
          const bg = bctx.createLinearGradient(0, 0, 0, worldH);
          bg.addColorStop(0, '#cbd5e1');
          bg.addColorStop(1, '#94a3b8');
          bctx.fillStyle = bg;
          bctx.fillRect(0, 0, worldW, worldH);
          bctx.strokeStyle = 'rgba(255,255,255,0.28)';
          bctx.lineWidth = 1;
          for (let x = 0; x < worldW; x += 48) {
            bctx.beginPath();
            bctx.moveTo(x, 0);
            bctx.lineTo(x, worldH);
            bctx.stroke();
          }
          for (let y = 0; y < worldH; y += 48) {
            bctx.beginPath();
            bctx.moveTo(0, y);
            bctx.lineTo(worldW, y);
            bctx.stroke();
          }
        }
        modeBgCache = off;
        modeBgCacheKey = tankKey;
      }
      if (modeBgCache) ctx.drawImage(modeBgCache, 0, 0, worldW, worldH);

      // Steel walls with cast shadows
      for (const w of walls) {
        ctx.fillStyle = 'rgba(15,23,42,0.34)';
        ctx.fillRect(w.x + 6, w.y + 8, w.w, w.h);
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(w.x, w.y, w.w, w.h, 6);
        ctx.fill();
        ctx.stroke();
      }

      // Crisp energy shots
      for (const b of bullets) {
        ctx.strokeStyle = PLAYERS[b.owner].color;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x - b.vx * 0.045, b.y - b.vy * 0.045);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = PLAYERS[b.owner].color;
        ctx.strokeStyle = PLAYERS[b.owner].stroke;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(b.x - 2, b.y - 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (activeMode === 'kutu') {
      // Big, super-clean 10x10 Zigzag (1 -> 100) Board with 4 selectable cached themes!
      const themeStyles = {
        uzay: {
          frameTop: '#6366f1',
          frameBot: '#312e81',
          frameRim: '#7dd3fc',
          tilePalette: ['#eef2ff', '#e0e7ff', '#f3e8ff', '#e0f2fe'],
        },
        doga: {
          frameTop: '#16a34a',
          frameBot: '#14532d',
          frameRim: '#fef08a',
          tilePalette: ['#f0fdf4', '#dcfce7', '#fefce8', '#e0f2fe'],
        },
        seker: {
          frameTop: '#ec4899',
          frameBot: '#9d174d',
          frameRim: '#fef08a',
          tilePalette: ['#fff1f2', '#fce7f3', '#fef9c3', '#e0f2fe'],
        },
        col: {
          frameTop: '#d97706',
          frameBot: '#78350f',
          frameRim: '#fef9c3',
          tilePalette: ['#fffbeb', '#fef3c7', '#ffedd5', '#fde68a'],
        },
      };
      const { frameTop, frameBot, frameRim, tilePalette } = themeStyles[kutuTheme];
      const bgW = Math.max(1, Math.round(worldW));
      const bgH = Math.max(1, Math.round(worldH));
      const nextBgKey = `${kutuTheme}:${bgW}x${bgH}`;

      if (!kutuBgCache || kutuBgCacheKey !== nextBgKey) {
        const off = document.createElement('canvas');
        off.width = bgW;
        off.height = bgH;
        const bctx = off.getContext('2d');
        if (bctx) {
          if (kutuTheme === 'uzay') {
            const bg = bctx.createRadialGradient(worldW * 0.25, worldH * 0.2, 20, worldW * 0.5, worldH * 0.5, Math.max(worldW, worldH));
            bg.addColorStop(0, '#4338ca');
            bg.addColorStop(0.45, '#1e1b4b');
            bg.addColorStop(1, '#020617');
            bctx.fillStyle = bg;
            bctx.fillRect(0, 0, worldW, worldH);
            // Colorful nebula clouds
            const n1 = bctx.createRadialGradient(worldW * 0.14, worldH * 0.72, 10, worldW * 0.14, worldH * 0.72, 170);
            n1.addColorStop(0, 'rgba(217,70,239,0.38)');
            n1.addColorStop(1, 'transparent');
            bctx.fillStyle = n1;
            bctx.fillRect(0, 0, worldW, worldH);
            const n2 = bctx.createRadialGradient(worldW * 0.88, worldH * 0.24, 10, worldW * 0.88, worldH * 0.24, 190);
            n2.addColorStop(0, 'rgba(34,211,238,0.32)');
            n2.addColorStop(1, 'transparent');
            bctx.fillStyle = n2;
            bctx.fillRect(0, 0, worldW, worldH);
            // Rich starfield
            for (let i = 0; i < 64; i++) {
              const sx = (((i * 197 + 41) % 1000) / 1000) * worldW;
              const sy = (((i * 131 + 17) % 1000) / 1000) * worldH;
              bctx.fillStyle = i % 5 === 0 ? '#fde047' : i % 3 === 0 ? '#bae6fd' : '#ffffff';
              bctx.beginPath();
              bctx.arc(sx, sy, i % 7 === 0 ? 2.8 : 1.5, 0, Math.PI * 2);
              bctx.fill();
            }
            // Ringed Saturn planet (left)
            bctx.save();
            bctx.translate(worldW * 0.08, worldH * 0.24);
            bctx.strokeStyle = 'rgba(125,211,252,0.72)';
            bctx.lineWidth = 6;
            bctx.beginPath();
            bctx.ellipse(0, 0, 56, 15, -0.32, 0, Math.PI * 2);
            bctx.stroke();
            const pg = bctx.createRadialGradient(-10, -10, 4, 0, 0, 34);
            pg.addColorStop(0, '#f0abfc');
            pg.addColorStop(0.6, '#7e22ce');
            pg.addColorStop(1, '#3b0764');
            bctx.fillStyle = pg;
            bctx.beginPath();
            bctx.arc(0, 0, 30, 0, Math.PI * 2);
            bctx.fill();
            bctx.restore();
            // Distant crescent moon (bottom-right)
            bctx.fillStyle = '#fef9c3';
            bctx.beginPath();
            bctx.arc(worldW * 0.91, worldH * 0.8, 22, 0, Math.PI * 2);
            bctx.fill();
            bctx.fillStyle = '#0f172a';
            bctx.beginPath();
            bctx.arc(worldW * 0.91 - 8, worldH * 0.8 - 6, 18, 0, Math.PI * 2);
            bctx.fill();
          } else if (kutuTheme === 'doga') {
            const bg = bctx.createLinearGradient(0, 0, 0, worldH);
            bg.addColorStop(0, '#38bdf8');
            bg.addColorStop(0.45, '#bae6fd');
            bg.addColorStop(0.62, '#86efac');
            bg.addColorStop(1, '#15803d');
            bctx.fillStyle = bg;
            bctx.fillRect(0, 0, worldW, worldH);
            // Radiant sun
            const sunG = bctx.createRadialGradient(worldW * 0.08, worldH * 0.14, 10, worldW * 0.08, worldH * 0.14, 95);
            sunG.addColorStop(0, '#fef9c3');
            sunG.addColorStop(0.4, 'rgba(253,224,71,0.75)');
            sunG.addColorStop(1, 'transparent');
            bctx.fillStyle = sunG;
            bctx.beginPath();
            bctx.arc(worldW * 0.08, worldH * 0.14, 95, 0, Math.PI * 2);
            bctx.fill();
            // Fluffy sky clouds
            bctx.fillStyle = 'rgba(255,255,255,0.86)';
            [
              [worldW * 0.12, worldH * 0.34, 24],
              [worldW * 0.88, worldH * 0.18, 28],
            ].forEach(([cxC, cyC, rC]) => {
              bctx.beginPath();
              bctx.arc(cxC - rC * 0.7, cyC, rC * 0.72, 0, Math.PI * 2);
              bctx.arc(cxC + rC * 0.7, cyC, rC * 0.72, 0, Math.PI * 2);
              bctx.arc(cxC, cyC - rC * 0.3, rC, 0, Math.PI * 2);
              bctx.fill();
            });
            // Rolling emerald hills
            bctx.fillStyle = '#16a34a';
            bctx.beginPath();
            bctx.arc(worldW * 0.12, worldH * 1.02, worldH * 0.45, Math.PI, 0);
            bctx.arc(worldW * 0.88, worldH * 1.05, worldH * 0.48, Math.PI, 0);
            bctx.fill();
            // Pine tree silhouettes on left & right
            bctx.fillStyle = '#14532d';
            [
              [worldW * 0.05, worldH * 0.62],
              [worldW * 0.11, worldH * 0.72],
              [worldW * 0.92, worldH * 0.66],
            ].forEach(([tx, ty]) => {
              bctx.beginPath();
              bctx.moveTo(tx, ty - 42);
              bctx.lineTo(tx - 20, ty);
              bctx.lineTo(tx + 20, ty);
              bctx.closePath();
              bctx.fill();
            });
          } else if (kutuTheme === 'seker') {
            const bg = bctx.createLinearGradient(0, 0, worldW, worldH);
            bg.addColorStop(0, '#f9a8d4');
            bg.addColorStop(0.42, '#fef08a');
            bg.addColorStop(0.75, '#a5f3fc');
            bg.addColorStop(1, '#f472b6');
            bctx.fillStyle = bg;
            bctx.fillRect(0, 0, worldW, worldH);
            // Giant rainbow arch behind the board!
            const rbColors = ['#ef4444', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a855f7'];
            rbColors.forEach((col, bi) => {
              bctx.strokeStyle = col;
              bctx.globalAlpha = 0.35;
              bctx.lineWidth = 14;
              bctx.beginPath();
              bctx.arc(worldW * 0.5, worldH * 1.02, worldW * 0.48 - bi * 13, Math.PI, 0);
              bctx.stroke();
            });
            bctx.globalAlpha = 1;
            // Giant striped lollipops on left & right!
            [
              [worldW * 0.06, worldH * 0.48, '#ec4899'],
              [worldW * 0.92, worldH * 0.36, '#38bdf8'],
            ].forEach(([lx, ly, col]) => {
              bctx.fillStyle = '#ffffff';
              bctx.fillRect((lx as number) - 4, ly as number, 8, 90);
              bctx.fillStyle = col as string;
              bctx.strokeStyle = '#ffffff';
              bctx.lineWidth = 5;
              bctx.beginPath();
              bctx.arc(lx as number, ly as number, 28, 0, Math.PI * 2);
              bctx.fill();
              bctx.stroke();
            });
          } else {
            const bg = bctx.createLinearGradient(0, 0, 0, worldH);
            bg.addColorStop(0, '#c2410c');
            bg.addColorStop(0.38, '#fb923c');
            bg.addColorStop(0.68, '#fde68a');
            bg.addColorStop(1, '#b45309');
            bctx.fillStyle = bg;
            bctx.fillRect(0, 0, worldW, worldH);
            // Giant golden desert sunset sun
            const sunD = bctx.createRadialGradient(worldW * 0.09, worldH * 0.22, 8, worldW * 0.09, worldH * 0.22, 82);
            sunD.addColorStop(0, '#fffbeb');
            sunD.addColorStop(0.45, 'rgba(254,240,138,0.8)');
            sunD.addColorStop(1, 'transparent');
            bctx.fillStyle = sunD;
            bctx.beginPath();
            bctx.arc(worldW * 0.09, worldH * 0.22, 82, 0, Math.PI * 2);
            bctx.fill();
            // Distant pyramids (left & right)
            bctx.fillStyle = '#d97706';
            bctx.beginPath();
            bctx.moveTo(0, worldH * 0.82);
            bctx.lineTo(worldW * 0.09, worldH * 0.46);
            bctx.lineTo(worldW * 0.22, worldH * 0.82);
            bctx.fill();
            bctx.fillStyle = '#92400e';
            bctx.beginPath();
            bctx.moveTo(worldW * 0.09, worldH * 0.46);
            bctx.lineTo(worldW * 0.14, worldH * 0.82);
            bctx.lineTo(worldW * 0.22, worldH * 0.82);
            bctx.fill();
            // Right pyramid
            bctx.fillStyle = '#b45309';
            bctx.beginPath();
            bctx.moveTo(worldW * 0.82, worldH * 0.85);
            bctx.lineTo(worldW * 0.92, worldH * 0.56);
            bctx.lineTo(worldW, worldH * 0.85);
            bctx.fill();
            // Rolling golden dunes
            bctx.fillStyle = '#eab308';
            bctx.beginPath();
            bctx.moveTo(0, worldH * 0.82);
            bctx.quadraticCurveTo(worldW * 0.25, worldH * 0.72, worldW * 0.5, worldH * 0.85);
            bctx.quadraticCurveTo(worldW * 0.78, worldH * 0.74, worldW, worldH * 0.86);
            bctx.lineTo(worldW, worldH);
            bctx.lineTo(0, worldH);
            bctx.fill();
          }
        }
        kutuBgCache = off;
        kutuBgCacheKey = nextBgKey;
      }

      if (kutuBgCache) {
        ctx.drawImage(kutuBgCache, 0, 0, worldW, worldH);
      }

      // HUGE clean board filling maximum space just like 2-3-4 Player Games!
      const sidePanelReserve = worldW > 680 ? 186 : 0;
      const bottomReserve = worldW > 680 ? 12 : 164;
      const boardSize = Math.max(240, Math.min(worldW - sidePanelReserve - 24, worldH - bottomReserve - 12));
      const bx0 = worldW > 680 ? Math.max(12, (worldW - sidePanelReserve - boardSize) / 2) : (worldW - boardSize) / 2;
      const by0 = Math.max(6, (worldH - bottomReserve - boardSize) / 2);
      const cell = boardSize / 10;

      // Clean frame & drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.roundRect(bx0 - 6, by0 + 2, boardSize + 18, boardSize + 18, 16);
      ctx.fill();

      const fg = ctx.createLinearGradient(bx0, by0 - 8, bx0, by0 + boardSize + 8);
      fg.addColorStop(0, frameTop);
      fg.addColorStop(1, frameBot);
      ctx.fillStyle = fg;
      ctx.strokeStyle = frameRim;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(bx0 - 8, by0 - 8, boardSize + 16, boardSize + 16, 14);
      ctx.fill();
      ctx.stroke();

      // 100 clean, spacious, super-readable numbered squares (1 -> 100)
      for (let sq = 1; sq <= 100; sq++) {
        const { col, row } = squareToGrid(sq);
        const x = bx0 + col * cell;
        const y = by0 + row * cell;
        ctx.fillStyle = sq === 100 ? '#facc15' : sq === 1 ? '#4ade80' : tilePalette[(col + row) % tilePalette.length];
        ctx.fillRect(x, y, cell, cell);
        ctx.strokeStyle = 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, cell, cell);

        ctx.fillStyle = sq === 100 ? '#78350f' : sq === 1 ? '#052e16' : '#0f172a';
        ctx.font = `900 ${Math.max(10, Math.floor(cell * 0.34))}px system-ui, sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(sq), x + 4, y + 3);
      }

      const centerOf = (sq: number): [number, number] => {
        const { col, row } = squareToGrid(sq);
        return [bx0 + (col + 0.5) * cell, by0 + (row + 0.5) * cell];
      };

      // Theme-matched forward boosts (Roket / Sarmaşık / Şeker Köprü / Sihirli Halı)!
      const railColor =
        kutuTheme === 'uzay'
          ? '#38bdf8'
          : kutuTheme === 'doga'
            ? '#16a34a'
            : kutuTheme === 'seker'
              ? '#ec4899'
              : '#d97706';
      const rungColor =
        kutuTheme === 'uzay'
          ? '#e0f2fe'
          : kutuTheme === 'doga'
            ? '#86efac'
            : kutuTheme === 'seker'
              ? '#fef08a'
              : '#fef9c3';

      for (const [fromS, to] of Object.entries(BOARD_LADDERS)) {
        const [x1, y1] = centerOf(Number(fromS));
        const [x2, y2] = centerOf(to);
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const nx = -Math.sin(ang) * (cell * 0.16);
        const ny = Math.cos(ang) * (cell * 0.16);

        // Soft glowing trail
        ctx.strokeStyle = railColor;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = Math.max(8, cell * 0.3);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.strokeStyle = railColor;
        ctx.lineWidth = Math.max(3.5, cell * 0.09);
        ctx.beginPath();
        ctx.moveTo(x1 + nx, y1 + ny);
        ctx.lineTo(x2 + nx, y2 + ny);
        ctx.moveTo(x1 - nx, y1 - ny);
        ctx.lineTo(x2 - nx, y2 - ny);
        ctx.stroke();

        const rungs = Math.max(3, Math.floor(Math.hypot(x2 - x1, y2 - y1) / (cell * 0.45)));
        ctx.strokeStyle = rungColor;
        ctx.lineWidth = Math.max(2.4, cell * 0.065);
        for (let r = 1; r < rungs; r++) {
          const t = r / rungs;
          const rx = x1 + (x2 - x1) * t;
          const ry = y1 + (y2 - y1) * t;
          ctx.beginPath();
          ctx.moveTo(rx + nx, ry + ny);
          ctx.lineTo(rx - nx, ry - ny);
          ctx.stroke();
        }
        // Bright launch pad badge at start square
        ctx.fillStyle = railColor;
        ctx.beginPath();
        ctx.arc(x1, y1, Math.max(5.5, cell * 0.14), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x1, y1 - cell * 0.07);
        ctx.lineTo(x1 - cell * 0.06, y1 + cell * 0.05);
        ctx.lineTo(x1 + cell * 0.06, y1 + cell * 0.05);
        ctx.closePath();
        ctx.fill();
      }

      // Hovering Uçan Robo (NO red dashed line clutter! Just crisp robot + tiny target square badge!)
      for (const [fromS, to] of Object.entries(BOARD_SNAKES)) {
        const from = Number(fromS);
        const [hx, hy] = centerOf(from);
        const rr = Math.max(7, cell * 0.17);
        const ry = hy;

        // Jetpack flame underneath
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(hx - rr * 0.42, ry + rr * 0.78);
        ctx.lineTo(hx + rr * 0.42, ry + rr * 0.78);
        ctx.lineTo(hx, ry + rr * 1.45);
        ctx.closePath();
        ctx.fill();
        // Side mini-wings
        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#7c2d12';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(hx - rr * 1.12, ry, rr * 0.48, rr * 0.24, -0.3, 0, Math.PI * 2);
        ctx.ellipse(hx + rr * 1.12, ry, rr * 0.48, rr * 0.24, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Antenna
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hx, ry - rr);
        ctx.lineTo(hx, ry - rr * 1.42);
        ctx.stroke();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(hx, ry - rr * 1.46, rr * 0.22, 0, Math.PI * 2);
        ctx.fill();
        // Lightweight metallic silver robot head
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.roundRect(hx - rr, ry - rr * 0.86, rr * 2, rr * 1.72, rr * 0.55);
        ctx.fill();
        ctx.stroke();
        // Glowing visor eyes
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(hx - rr * 0.7, ry - rr * 0.34, rr * 1.4, rr * 0.64, 3);
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(hx - rr * 0.3, ry - rr * 0.02, rr * 0.17, 0, Math.PI * 2);
        ctx.arc(hx + rr * 0.3, ry - rr * 0.02, rr * 0.17, 0, Math.PI * 2);
        ctx.fill();

        // Compact target square badge (e.g. "→34") instead of a messy line!
        ctx.fillStyle = 'rgba(15,23,42,0.82)';
        ctx.beginPath();
        ctx.roundRect(hx - 14, ry + rr * 1.05, 28, 12, 6);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = '800 8.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`→${to}`, hx, ry + rr * 1.05 + 6);
      }

      // Glossy 3D glass-domed player tokens
      const count = activePlayerCount();
      const offsets: Array<[number, number]> = [
        [-cell * 0.2, -cell * 0.12],
        [cell * 0.2, -cell * 0.12],
        [-cell * 0.2, cell * 0.2],
        [cell * 0.2, cell * 0.2],
      ];
      for (let i = 0; i < count; i++) {
        const [cxSq, cySq] = centerOf(boardPositions[i]);
        const [ox, oy] = offsets[i] || [0, 0];
        const px = cxSq + ox;
        const py = cySq + oy;
        const r = Math.max(7.5, cell * 0.23);
        ctx.fillStyle = 'rgba(15,23,42,0.34)';
        ctx.beginPath();
        ctx.arc(px + 2, py + 3, r, 0, Math.PI * 2);
        ctx.fill();
        const tg = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, r * 0.1, px, py, r);
        tg.addColorStop(0, '#ffffff');
        tg.addColorStop(0.35, PLAYERS[i].color);
        tg.addColorStop(1, PLAYERS[i].stroke);
        ctx.fillStyle = tg;
        ctx.strokeStyle = i === boardTurn ? '#fef08a' : '#0f172a';
        ctx.lineWidth = i === boardTurn ? 3.2 : 1.8;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${Math.max(8, Math.floor(r * 0.92))}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), px, py + 0.5);
      }

      // Falling Bombardment bombs + crystal-clear ground landing target circles!
      for (const bm of parkourBombs) {
        const prog = 1 - Math.max(0, bm.timer / bm.maxTimer);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = 'rgba(239,68,68,0.18)';
        ctx.beginPath();
        ctx.arc(bm.x, bm.y, bm.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Shrinking/filling inner ring so player sees exact impact timing!
        ctx.fillStyle = 'rgba(239,68,68,0.42)';
        ctx.beginPath();
        ctx.arc(bm.x, bm.y, bm.r * prog, 0, Math.PI * 2);
        ctx.fill();
        // Falling black bomb with glowing fuse above the target
        const by = bm.y - (1 - prog) * 185;
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bm.x, by, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(bm.x + 6, by - 11, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return;
    } else if (activeMode === 'asci') {
      // Cached kitchen checkerboard floor & wooden counter for silky 60fps!
      const bgW = Math.max(1, Math.round(worldW));
      const bgH = Math.max(1, Math.round(worldH));
      const asciKey = `asci:${bgW}x${bgH}`;
      if (!modeBgCache || modeBgCacheKey !== asciKey) {
        const off = document.createElement('canvas');
        off.width = bgW;
        off.height = bgH;
        const bctx = off.getContext('2d');
        if (bctx) {
          const tile = 48;
          for (let y = 0; y < worldH; y += tile) {
            for (let x = 0; x < worldW; x += tile) {
              bctx.fillStyle = ((x / tile + y / tile) | 0) % 2 === 0 ? '#fffbeb' : '#fed7aa';
              bctx.fillRect(x, y, tile, tile);
            }
          }
          bctx.fillStyle = 'rgba(15,23,42,0.22)';
          bctx.fillRect(0, 74, worldW, 12);
          const cg = bctx.createLinearGradient(0, 0, 0, 74);
          cg.addColorStop(0, '#b45309');
          cg.addColorStop(1, '#78350f');
          bctx.fillStyle = cg;
          bctx.fillRect(0, 0, worldW, 74);
        }
        modeBgCache = off;
        modeBgCacheKey = asciKey;
      }
      if (modeBgCache) ctx.drawImage(modeBgCache, 0, 0, worldW, worldH);

      const bannerW = Math.min(320, worldW - 24);
      ctx.fillStyle = '#fef9c3';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(worldW / 2 - bannerW / 2, 10, bannerW, 54, 16);
      ctx.fill();
      ctx.stroke();
      drawFoodBadge(wantedFood, worldW / 2 - bannerW / 2 + 34, 37, 20);
      ctx.fillStyle = '#78350f';
      ctx.font = '900 14px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`İSTENEN: ${FOOD_META[wantedFood].label.toUpperCase()}`, worldW / 2 - bannerW / 2 + 64, 37);

      for (const f of foods) {
        drawFoodBadge(f.kind, f.x, f.y, 26);
      }
    } else if (activeMode === 'parkour') {
      // Top-down walking obstacle Parkour (Spikes -> Sawblades -> Lake & Bridges -> Double Saws -> Finish)!
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, worldW, worldH);

      const scale = worldH / PK_H;
      const viewW = worldW / scale;
      const focusIdx = roomRole === 'guest' ? mySlot : 0;
      const focusP = playersState[focusIdx] || playersState[0];
      if (focusP) {
        const targetCam = Math.max(0, Math.min(PK_W - viewW, focusP.x - viewW * 0.36));
        parkourCamX += (targetCam - parkourCamX) * 0.28;
        if (focusP.x > parkourCamX + viewW - 80) parkourCamX = Math.min(PK_W - viewW, focusP.x - viewW + 80);
        if (focusP.x < parkourCamX + 40) parkourCamX = Math.max(0, focusP.x - 40);
      }

      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-parkourCamX, 0);

      // Stone obstacle course track
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, 56, PK_W, PK_H - 112);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 6;
      ctx.strokeRect(0, 56, PK_W, PK_H - 112);

      // Stage dividers on track
      ctx.fillStyle = '#94a3b8';
      [640, 1265, 1915, 2460, 3085, 3555, 3985, 4485, 5140, 5880, 6815, 7540].forEach((sx) =>
        ctx.fillRect(sx - 3, 56, 6, PK_H - 112),
      );

      // Bombardment danger zone floor tints
      ctx.fillStyle = 'rgba(239,68,68,0.09)';
      ctx.fillRect(3130, 56, 410, PK_H - 112);
      ctx.fillRect(6880, 56, 600, PK_H - 112);

      // Draw lakes & swimming pool first, then bridges/islands, then traps, checkpoints, finish!
      for (const pl of parkourPlats) {
        if (pl.kind === 'lake' || pl.kind === 'swim') {
          ctx.fillStyle = pl.kind === 'swim' ? '#0ea5e9' : '#0284c7';
          ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
          ctx.fillStyle = 'rgba(186,230,253,0.35)';
          for (let wy = pl.y + 30; wy < pl.y + pl.h - 20; wy += 64) {
            ctx.fillRect(pl.x + 24, wy, pl.w - 48, 8);
          }
        }
      }
      for (const pl of parkourPlats) {
        if (pl.kind === 'bridge' || pl.kind === 'island') {
          ctx.fillStyle = pl.kind === 'bridge' ? '#b45309' : '#94a3b8';
          ctx.strokeStyle = pl.kind === 'bridge' ? '#451a03' : '#334155';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 10);
          ctx.fill();
          ctx.stroke();
          if (pl.kind === 'bridge') {
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2;
            for (let px = pl.x + 18; px < pl.x + pl.w - 8; px += 22) {
              ctx.beginPath();
              ctx.moveTo(px, pl.y + 4);
              ctx.lineTo(px, pl.y + pl.h - 4);
              ctx.stroke();
            }
          }
        } else if (pl.kind === 'spike') {
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 6);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          for (let sy = pl.y + 14; sy < pl.y + pl.h - 10; sy += 26) {
            ctx.beginPath();
            ctx.moveTo(pl.x + 8, sy);
            ctx.lineTo(pl.x + pl.w / 2, sy - 10);
            ctx.lineTo(pl.x + pl.w - 8, sy);
            ctx.lineTo(pl.x + pl.w / 2, sy + 10);
            ctx.closePath();
            ctx.fill();
          }
        } else if (pl.kind === 'trampoline') {
          // Deadly Trampoline (neon rim + X hazard warning)
          const cxT = pl.x + pl.w / 2;
          const cyT = pl.y + pl.h / 2;
          const rt = pl.r || 30;
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cxT, cyT, rt, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.arc(cxT, cyT, rt * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cxT - 9, cyT - 9);
          ctx.lineTo(cxT + 9, cyT + 9);
          ctx.moveTo(cxT + 9, cyT - 9);
          ctx.lineTo(cxT - 9, cyT + 9);
          ctx.stroke();
        } else if (pl.kind === 'crusher') {
          // Iron Crusher (Demir Ezici) - 2 heavy steel jaws slamming top & bottom!
          const gap = pl.gap ?? 110;
          const mid = PK_H / 2;
          const topH = Math.max(8, mid - gap / 2 - 56);
          const botY = mid + gap / 2;
          const botH = Math.max(8, PK_H - 56 - botY);
          ctx.fillStyle = '#475569';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 3;
          ctx.fillRect(pl.x, 56, pl.w, topH);
          ctx.strokeRect(pl.x, 56, pl.w, topH);
          ctx.fillRect(pl.x, botY, pl.w, botH);
          ctx.strokeRect(pl.x, botY, pl.w, botH);
          // Metallic teeth stripes on crusher jaws
          ctx.fillStyle = '#facc15';
          ctx.fillRect(pl.x + 4, 56 + topH - 8, pl.w - 8, 6);
          ctx.fillRect(pl.x + 4, botY + 2, pl.w - 8, 6);
        } else if (pl.kind === 'banana') {
          // Bright yellow curved banana peel trap!
          const cxB = pl.x + pl.w / 2;
          const cyB = pl.y + pl.h / 2;
          ctx.fillStyle = 'rgba(15,23,42,0.22)';
          ctx.beginPath();
          ctx.ellipse(cxB + 2, cyB + 10, 18, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#854d0e';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cxB - 16, cyB + 6);
          ctx.quadraticCurveTo(cxB, cyB - 18, cxB + 18, cyB + 4);
          ctx.quadraticCurveTo(cxB, cyB - 4, cxB - 16, cyB + 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#78350f';
          ctx.fillRect(cxB + 14, cyB + 1, 5, 5);
        } else if (pl.kind === 'quizBoard') {
          // Chalkboard showing the math question!
          ctx.fillStyle = '#14532d';
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 18px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pl.label || '', pl.x + pl.w / 2, pl.y + pl.h / 2);
        } else if (pl.kind === 'quizPad') {
          // Answer choice pad on floor (neutral color so you have to think!)
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 14);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 28px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pl.label || '', pl.x + pl.w / 2, pl.y + pl.h / 2);
        } else if (pl.kind === 'checkpoint') {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(pl.x + 4, pl.y, 5, pl.h);
          const reached = focusP && focusP.cpX >= pl.x;
          ctx.fillStyle = reached ? '#22c55e' : '#facc15';
          ctx.beginPath();
          ctx.moveTo(pl.x + 9, pl.y + 2);
          ctx.lineTo(pl.x + 36, pl.y + 14);
          ctx.lineTo(pl.x + 9, pl.y + 26);
          ctx.closePath();
          ctx.fill();
        } else if (pl.kind === 'finish') {
          for (let fy = pl.y; fy < pl.y + pl.h; fy += 24) {
            ctx.fillStyle = (Math.floor(fy / 24) % 2 === 0) ? '#0f172a' : '#ffffff';
            ctx.fillRect(pl.x, fy, 24, 24);
            ctx.fillStyle = (Math.floor(fy / 24) % 2 === 1) ? '#0f172a' : '#ffffff';
            ctx.fillRect(pl.x + 24, fy, 24, 24);
          }
        }
      }

      // Draw all players clearly in Parkour (NO fog in Parkour!)
      for (const p of playersState) {
        drawGuy(p, 1);
      }

      // Spinning metal sawblades & patrolling swimming sharks!
      const spin = performance.now() * 0.012;
      for (const pl of parkourPlats) {
        if (pl.kind === 'shark') {
          const r = pl.r || 26;
          ctx.save();
          ctx.translate(pl.x, pl.y);
          // Shark body
          ctx.fillStyle = '#64748b';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.1, r * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Dorsal fin
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.moveTo(-6, -r * 0.5);
          ctx.lineTo(2, -r * 1.15);
          ctx.lineTo(10, -r * 0.45);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Sharp white teeth & eye
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-r * 0.52, -4, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(-r * 0.54, -4, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(-r * 0.8, 5);
          ctx.lineTo(-r * 0.65, 11);
          ctx.lineTo(-r * 0.5, 5);
          ctx.lineTo(-r * 0.35, 11);
          ctx.lineTo(-r * 0.2, 5);
          ctx.fill();
          ctx.restore();
          continue;
        }
        if (pl.kind !== 'saw') continue;
        const r = pl.r || 28;
        ctx.save();
        ctx.translate(pl.x, pl.y);
        ctx.rotate(spin);
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let t = 0; t < 16; t++) {
          const ang = (t / 16) * Math.PI * 2;
          const rad = t % 2 === 0 ? r : r * 0.68;
          if (t === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Falling Bombardment bombs + crystal-clear ground landing target circles!
      for (const bm of parkourBombs) {
        const prog = 1 - Math.max(0, bm.timer / bm.maxTimer);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.6;
        ctx.fillStyle = 'rgba(239,68,68,0.18)';
        ctx.beginPath();
        ctx.arc(bm.x, bm.y, bm.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Shrinking/filling inner ring so player sees exact impact timing!
        ctx.fillStyle = 'rgba(239,68,68,0.42)';
        ctx.beginPath();
        ctx.arc(bm.x, bm.y, bm.r * prog, 0, Math.PI * 2);
        ctx.fill();
        // Falling black bomb with glowing fuse above the target
        const by = bm.y - (1 - prog) * 185;
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bm.x, by, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(bm.x + 6, by - 11, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Top race progress bar
      const barW = Math.min(340, worldW - 40);
      const bx = worldW / 2 - barW / 2;
      ctx.fillStyle = 'rgba(15,23,42,0.72)';
      ctx.beginPath();
      ctx.roundRect(bx, 10, barW, 18, 9);
      ctx.fill();
      for (const p of playersState) {
        const px = bx + 8 + Math.min(1, Math.max(0, p.x / 8050)) * (barW - 16);
        ctx.fillStyle = PLAYERS[p.idx].color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, 19, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      return;
    } else if (activeMode === 'labirent') {
      // Long Parkour-style scrolling 234-style neon maze with Gold at the end!
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, worldW, worldH);

      const scale = worldH / MAZE_H;
      const viewW = worldW / scale;
      const mazeFocusIdx = roomRole === 'guest' ? mySlot : 0;
      const me = playersState[mazeFocusIdx] || playersState[0];
      if (me) {
        const targetCam = Math.max(0, Math.min(MAZE_W - viewW, me.x - viewW * 0.36));
        mazeCamX += (targetCam - mazeCamX) * 0.28;
        if (me.x > mazeCamX + viewW - 80) mazeCamX = Math.min(MAZE_W - viewW, me.x - viewW + 80);
        if (me.x < mazeCamX + 40) mazeCamX = Math.max(0, me.x - 40);
      }

      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-mazeCamX, 0);

      ctx.strokeStyle = 'rgba(56,189,248,0.12)';
      ctx.lineWidth = 1;
      const gridStart = Math.floor(mazeCamX / 44) * 44;
      for (let x = gridStart; x < mazeCamX + viewW + 44; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, MAZE_H);
        ctx.stroke();
      }
      // Maze walls (culled to viewport for 60fps)
      for (const w of walls) {
        if (w.x + w.w < mazeCamX - 40 || w.x > mazeCamX + viewW + 40) continue;
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(w.x, w.y, w.w, w.h, 3);
        ctx.fill();
        ctx.stroke();
      }

      // Gleaming Fun-Hay style Gold Coin at the end of the maze (no text!)
      if (mazeGoalX >= mazeCamX - 60 && mazeGoalX <= mazeCamX + viewW + 60) {
        const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.12;
        ctx.fillStyle = 'rgba(250,204,21,0.32)';
        ctx.beginPath();
        ctx.arc(mazeGoalX, mazeGoalY, 34 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(mazeGoalX, mazeGoalY, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mazeGoalX, mazeGoalY, 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.ellipse(mazeGoalX - 6, mazeGoalY - 7, 5, 3, -0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#a16207';
        ctx.beginPath();
        ctx.roundRect(mazeGoalX - 2.5, mazeGoalY - 8, 5, 16, 2);
        ctx.fill();
      }
      ctx.restore();

      const sightR = 132 * scale;
      // 100% solid smoke/fog overlay in viewport space — ZERO wall silhouette visible ahead!
      if (me) {
        const fw = Math.max(1, Math.round(worldW));
        const fh = Math.max(1, Math.round(worldH));
        if (!mazeFogCanvas || mazeFogCanvas.width !== fw || mazeFogCanvas.height !== fh) {
          mazeFogCanvas = document.createElement('canvas');
          mazeFogCanvas.width = fw;
          mazeFogCanvas.height = fh;
        }
        const fctx = mazeFogCanvas.getContext('2d');
        const mx = (me.x - mazeCamX) * scale;
        const my = me.y * scale;
        if (fctx) {
          fctx.globalCompositeOperation = 'source-over';
          fctx.clearRect(0, 0, fw, fh);
          fctx.fillStyle = '#0f172a';
          fctx.fillRect(0, 0, fw, fh);
          fctx.globalCompositeOperation = 'destination-out';
          const fogHole = fctx.createRadialGradient(mx, my, sightR * 0.48, mx, my, sightR);
          fogHole.addColorStop(0, 'rgba(0,0,0,1)');
          fogHole.addColorStop(0.75, 'rgba(0,0,0,0.88)');
          fogHole.addColorStop(1, 'rgba(0,0,0,0)');
          fctx.fillStyle = fogHole;
          fctx.beginPath();
          fctx.arc(mx, my, sightR, 0, Math.PI * 2);
          fctx.fill();
          fctx.globalCompositeOperation = 'source-over';
        }
        ctx.drawImage(mazeFogCanvas, 0, 0, worldW, worldH);
      }

      // Draw all players brightly with a soft glow on top of the fog!
      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-mazeCamX, 0);
      for (const p of playersState) {
        if (p.x < mazeCamX - 40 || p.x > mazeCamX + viewW + 40) continue;
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 26, 0, Math.PI * 2);
        ctx.fill();
        drawGuy(p, 1);
      }
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Top race progress bar toward the Gold!
      const barW = Math.min(340, worldW - 40);
      const bx = worldW / 2 - barW / 2;
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      ctx.beginPath();
      ctx.roundRect(bx, 10, barW, 18, 9);
      ctx.fill();
      // Gold coin marker at the end of the bar
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx + barW - 9, 19, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const p of playersState) {
        const px = bx + 8 + Math.min(1, Math.max(0, p.x / mazeGoalX)) * (barW - 20);
        ctx.fillStyle = PLAYERS[p.idx].color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, 19, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      return;
    } else if (activeMode === 'tavuk') {
      // Tavuk Parkuru: Gravity-flip Chicken Runner!
      const sky = ctx.createLinearGradient(0, 0, 0, worldH);
      sky.addColorStop(0, '#bae6fd');
      sky.addColorStop(0.55, '#e0f2fe');
      sky.addColorStop(1, '#fef9c3');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, worldW, worldH);

      const scale = worldH / TAVUK_H;
      const viewW = worldW / scale;
      const focusIdx = roomRole === 'guest' ? mySlot : 0;
      const focusP = playersState[focusIdx] || playersState[0];
      if (focusP) {
        const targetCam = Math.max(0, Math.min(TAVUK_W - viewW, focusP.x - viewW * 0.28));
        tavukCamX += (targetCam - tavukCamX) * 0.38;
        if (focusP.x > tavukCamX + viewW - 80) tavukCamX = Math.min(TAVUK_W - viewW, focusP.x - viewW + 80);
        if (focusP.x < tavukCamX + 40) tavukCamX = Math.max(0, focusP.x - 40);
      }

      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-tavukCamX, 0);

      // Soft scrolling farm hills in the background
      ctx.fillStyle = 'rgba(134, 239, 172, 0.38)';
      for (let hx = Math.floor(tavukCamX / 320) * 320; hx < tavukCamX + viewW + 320; hx += 320) {
        ctx.beginPath();
        ctx.arc(hx + 160, TAVUK_FLOOR_Y + 30, 180, Math.PI, 0);
        ctx.fill();
      }

      // Solid ceiling & floor tracks (with pits cut out!)
      ctx.fillStyle = '#15803d';
      ctx.fillRect(tavukCamX - 20, TAVUK_FLOOR_Y, viewW + 40, TAVUK_H - TAVUK_FLOOR_Y);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(tavukCamX - 20, TAVUK_FLOOR_Y, viewW + 40, 16);

      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(tavukCamX - 20, 0, viewW + 40, TAVUK_CEIL_Y);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(tavukCamX - 20, TAVUK_CEIL_Y - 16, viewW + 40, 16);

      // Draw pits, spikes, saws, checkpoints, and finish gate!
      const spin = performance.now() * 0.012;
      for (const h of tavukHazards) {
        if (h.x + h.w < tavukCamX - 60 || h.x > tavukCamX + viewW + 60) continue;
        if (h.kind === 'pit') {
          ctx.fillStyle = '#e0f2fe';
          if (h.side === 'floor') ctx.fillRect(h.x, TAVUK_FLOOR_Y - 2, h.w, TAVUK_H - TAVUK_FLOOR_Y + 4);
          else ctx.fillRect(h.x, 0, h.w, TAVUK_CEIL_Y + 2);
        } else if (h.kind === 'spike') {
          ctx.fillStyle = '#ef4444';
          ctx.strokeStyle = '#7f1d1d';
          ctx.lineWidth = 2;
          const step = 22;
          for (let sx = h.x; sx < h.x + h.w - 10; sx += step) {
            ctx.beginPath();
            if (h.side === 'floor') {
              ctx.moveTo(sx, TAVUK_FLOOR_Y);
              ctx.lineTo(sx + step * 0.5, TAVUK_FLOOR_Y - 28);
              ctx.lineTo(sx + step, TAVUK_FLOOR_Y);
            } else {
              ctx.moveTo(sx, TAVUK_CEIL_Y);
              ctx.lineTo(sx + step * 0.5, TAVUK_CEIL_Y + 28);
              ctx.lineTo(sx + step, TAVUK_CEIL_Y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        } else if (h.kind === 'saw') {
          const r = h.r || 28;
          ctx.save();
          ctx.translate(h.x, h.y ?? 270);
          ctx.rotate(spin);
          ctx.fillStyle = '#cbd5e1';
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let t = 0; t < 16; t++) {
            const ang = (t / 16) * Math.PI * 2;
            const rad = t % 2 === 0 ? r : r * 0.68;
            if (t === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (h.kind === 'checkpoint') {
          ctx.fillStyle = 'rgba(74,222,128,0.22)';
          ctx.fillRect(h.x - 4, TAVUK_CEIL_Y, 8, TAVUK_FLOOR_Y - TAVUK_CEIL_Y);
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(h.x, 270, 14, 0, Math.PI * 2);
          ctx.fill();
        } else if (h.kind === 'finish') {
          for (let fy = TAVUK_CEIL_Y; fy < TAVUK_FLOOR_Y; fy += 24) {
            ctx.fillStyle = (Math.floor(fy / 24) % 2 === 0) ? '#0f172a' : '#ffffff';
            ctx.fillRect(h.x, fy, 22, 24);
            ctx.fillStyle = (Math.floor(fy / 24) % 2 === 1) ? '#0f172a' : '#ffffff';
            ctx.fillRect(h.x + 22, fy, 22, 24);
          }
        }
      }

      // Draw each player as a cute colored Chicken!
      for (const p of playersState) {
        const g = tavukGrav[p.idx] || 1;
        const cfg = PLAYERS[p.idx];
        const legSwing = Math.sin(p.bobPhase) * 6;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(1, g);

        // Legs
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-4, 10);
        ctx.lineTo(-4 + legSwing, 20);
        ctx.moveTo(5, 10);
        ctx.lineTo(5 - legSwing, 20);
        ctx.stroke();

        // Team-colored highlight ring for local player
        if (p.idx === focusIdx) {
          ctx.strokeStyle = 'rgba(250,204,21,0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Plump chicken body
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = cfg.stroke;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(-2, 2, 16, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Team-colored wing
        ctx.fillStyle = cfg.color;
        ctx.beginPath();
        ctx.ellipse(-5, 3, 8, 5.5, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(10, -8, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Red comb (ibik)
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(7, -18, 3.5, 0, Math.PI * 2);
        ctx.arc(11, -19, 3.8, 0, Math.PI * 2);
        ctx.arc(15, -17, 3, 0, Math.PI * 2);
        ctx.fill();

        // Orange beak (gaga)
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(18, -10);
        ctx.lineTo(26, -7);
        ctx.lineTo(18, -4);
        ctx.closePath();
        ctx.fill();

        // Eye
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(13, -10, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Helpful center prompt at start of round
      if (roundTimer > 113) {
        ctx.fillStyle = 'rgba(15,23,42,0.72)';
        ctx.beginPath();
        ctx.roundRect(worldW / 2 - 145, worldH / 2 - 22, 290, 44, 14);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.font = '900 14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORTAYA BAS: YUKARI / AŞAĞI!', worldW / 2, worldH / 2);
      }

      // Top race progress bar
      const barW = Math.min(340, worldW - 40);
      const bx = worldW / 2 - barW / 2;
      ctx.fillStyle = 'rgba(15,23,42,0.76)';
      ctx.beginPath();
      ctx.roundRect(bx, 10, barW, 18, 9);
      ctx.fill();
      for (const p of playersState) {
        const px = bx + 8 + Math.min(1, Math.max(0, p.x / 6020)) * (barW - 16);
        ctx.fillStyle = PLAYERS[p.idx].color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, 19, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      return;
    } else if (activeMode === 'hidrojen') {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, worldW, worldH);

      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(26, 26, worldW - 52, worldH - 52, 42);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([18, 16]);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(86, 86, worldW - 172, worldH - 172, 26);
      ctx.stroke();
      ctx.restore();

      const ix0 = worldW * 0.24;
      const ix1 = worldW * 0.76;
      const iy0 = 148;
      const iy1 = worldH - 148;
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(ix0, iy0, ix1 - ix0, iy1 - iy0, 26);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '900 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('REFLEX PİSTİ', worldW * 0.5, worldH * 0.5 - 10);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 13px system-ui, sans-serif';
      ctx.fillText('5 TURU İLK BİTİREN KAZANIR!', worldW * 0.5, worldH * 0.5 + 16);

      const finishX = worldW * 0.52;
      for (let fy = iy1 + 4; fy < worldH - 30; fy += 16) {
        ctx.fillStyle = Math.floor(fy / 16) % 2 === 0 ? '#ffffff' : '#0f172a';
        ctx.fillRect(finishX - 10, fy, 10, 16);
        ctx.fillStyle = Math.floor(fy / 16) % 2 === 1 ? '#ffffff' : '#0f172a';
        ctx.fillRect(finishX, fy, 10, 16);
      }

      // Gleaming Fun-Hay style Gold Coins on the track (no text!)
      for (const f of h2Pickups) {
        if (!f.active) continue;
        ctx.fillStyle = 'rgba(250,204,21,0.28)';
        ctx.beginPath();
        ctx.arc(f.x, f.y, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.ellipse(f.x - 3.5, f.y - 4.5, 3.2, 2, -0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#a16207';
        ctx.beginPath();
        ctx.roundRect(f.x - 1.8, f.y - 5.5, 3.6, 11, 1.5);
        ctx.fill();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const p of playersState) {
        const cfg = PLAYERS[p.idx];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-13, -13, 8, 4);
        ctx.fillRect(5, -13, 8, 4);
        ctx.fillRect(-13, 9, 8, 4);
        ctx.fillRect(5, 9, 8, 4);

        ctx.fillStyle = cfg.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-18, -10, 36, 20, 7);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(-5, -6, 14, 12, 4);
        ctx.fill();
        ctx.fillStyle = '#67e8f9';
        ctx.fillRect(-15, -3, 7, 6);

        ctx.restore();
      }

      // Top-left corner lap counter (0/5 -> 1/5 -> ... -> 5/5)
      const myIdx = roomRole === 'guest' ? mySlot : 0;
      const myLap = Math.min(5, carLap[myIdx] || 0);
      ctx.fillStyle = 'rgba(15,23,42,0.84)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(14, 14, 118, 36, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = '900 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`TUR: ${myLap}/5`, 73, 32);
      return;
    } else if (activeMode === 'hafiza') {
      const bg = ctx.createLinearGradient(0, 0, 0, worldH);
      bg.addColorStop(0, '#3b0764');
      bg.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, worldW, worldH);

      const turnP = PLAYERS[memTurn] || PLAYERS[0];
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      ctx.beginPath();
      ctx.roundRect(worldW / 2 - 150, 12, 300, 34, 12);
      ctx.fill();
      ctx.fillStyle = turnP.color;
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`SIRA: ${isBotPlayer(memTurn) ? 'BOT' : `O${memTurn + 1}`} ${turnP.name.toUpperCase()}`, worldW / 2, 29);

      // Top-left 10-round badge!
      ctx.fillStyle = 'rgba(15,23,42,0.84)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(14, 14, 126, 36, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = '900 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`TUR: ${memRound}/10`, 77, 32);

      const cols = 4;
      const rows = 3;
      const cardW = Math.min(120, (worldW - 100) / cols - 12);
      const cardH = Math.min(112, (worldH - 135) / rows - 10);
      const gap = 12;
      const gridW = cols * cardW + (cols - 1) * gap;
      const gridH = rows * cardH + (rows - 1) * gap;
      const gx0 = (worldW - gridW) / 2;
      const gy0 = 62 + (worldH - 72 - gridH) / 2;

      const pairColors = ['#facc15', '#f43f5e', '#38bdf8', '#4ade80', '#a855f7', '#fb923c'];
      const pairLabels = ['YILDIZ', 'KALP', 'ELMAS', 'YAPRAK', 'TAÇ', 'GÜNEŞ'];

      for (let idx = 0; idx < 12; idx++) {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = gx0 + c * (cardW + gap);
        const y = gy0 + r * (cardH + gap);
        const isOpen = memMatched[idx] || memFlipped.includes(idx);

        ctx.fillStyle = memMatched[idx] ? '#dcfce7' : isOpen ? '#ffffff' : '#0f172a';
        ctx.strokeStyle =
          idx === memCursor && !isBotPlayer(memTurn)
            ? '#fde047'
            : memMatched[idx]
              ? '#22c55e'
              : isOpen
                ? '#ec4899'
                : '#6366f1';
        ctx.lineWidth = idx === memCursor && !isBotPlayer(memTurn) ? 3.5 : 2.5;
        ctx.beginPath();
        ctx.roundRect(x, y, cardW, cardH, 12);
        ctx.fill();
        ctx.stroke();

        if (isOpen) {
          const kind = memCards[idx] ?? 0;
          const col = pairColors[kind % pairColors.length];
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(x + cardW / 2, y + cardH / 2 - 7, Math.min(cardW, cardH) * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = '900 10px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pairLabels[kind % pairLabels.length], x + cardW / 2, y + cardH - 15);
        } else {
          ctx.fillStyle = '#818cf8';
          ctx.font = '900 24px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', x + cardW / 2, y + cardH / 2);
        }
      }

      for (let i = 0; i < playersState.length; i++) {
        const p = playersState[i];
        const cfg = PLAYERS[p.idx];
        const sx = i % 2 === 0 ? 14 : worldW - 102;
        const sy = i < 2 ? (i === 0 ? 58 : 14) : worldH - 46;
        ctx.fillStyle = 'rgba(15,23,42,0.82)';
        ctx.strokeStyle = i === memTurn ? '#fde047' : cfg.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sx, sy, 88, 32, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${isBotPlayer(i) ? 'BOT' : `O${i + 1}`}: ${p.roundScore}`, sx + 44, sy + 16);
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return;
    } else if (activeMode === 'kus') {
      const sky = ctx.createLinearGradient(0, 0, 0, worldH);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.7, '#7dd3fc');
      sky.addColorStop(1, '#dcfce7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, worldW, worldH);

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(worldW * 0.25, worldH + 40, 190, Math.PI, 0);
      ctx.arc(worldW * 0.75, worldH + 55, 220, Math.PI, 0);
      ctx.fill();

      for (const b of kusBirds) {
        const dir = b.vx >= 0 ? 1 : -1;
        const flap = Math.sin(b.wing) * 10;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.scale(dir, 1);

        ctx.fillStyle = b.gold ? '#fef08a' : '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.lineTo(-12, -14 + flap);
        ctx.lineTo(6, -2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = b.color;
        ctx.strokeStyle = b.gold ? '#92400e' : '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r * 0.85, b.r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(b.r * 0.75, -3);
        ctx.lineTo(b.r * 1.15, 0);
        ctx.lineTo(b.r * 0.75, 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(b.r * 0.38, -3, 2.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (const p of playersState) {
        const cfg = PLAYERS[p.idx];
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p.x - 23, p.y);
        ctx.lineTo(p.x - 9, p.y);
        ctx.moveTo(p.x + 9, p.y);
        ctx.lineTo(p.x + 23, p.y);
        ctx.moveTo(p.x, p.y - 23);
        ctx.lineTo(p.x, p.y - 9);
        ctx.moveTo(p.x, p.y + 9);
        ctx.lineTo(p.x, p.y + 23);
        ctx.stroke();
      }

      for (let i = 0; i < playersState.length; i++) {
        const p = playersState[i];
        const cfg = PLAYERS[p.idx];
        const sx = 14 + i * 96;
        ctx.fillStyle = 'rgba(15,23,42,0.8)';
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sx, 12, 86, 30, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${isBotPlayer(i) ? 'BOT' : `O${i + 1}`}: ${p.roundScore}`, sx + 43, 27);
      }
      return;
    } else if (activeMode === 'gures') {
      // Sumo / Güreş Wrestling Ring Arena!
      const bg = ctx.createRadialGradient(worldW / 2, worldH / 2, 40, worldW / 2, worldH / 2, worldW * 0.6);
      bg.addColorStop(0, '#1e293b');
      bg.addColorStop(1, '#0f172a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, worldW, worldH);

      const ringR = Math.min(worldW, worldH) * 0.42;
      const rcx = worldW / 2;
      const rcy = worldH / 2;

      // Red outer ring danger border + warm wrestling mat
      ctx.fillStyle = '#fde68a';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(rcx, rcy, ringR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(180,83,9,0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rcx, rcy, ringR * 0.55, 0, Math.PI * 2);
      ctx.stroke();

      for (const p of playersState) {
        if (!p.alive) continue;
        drawGuy(p, 1);
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return;
    } else if (activeMode === 'kedi') {
      const bg = ctx.createLinearGradient(0, 0, 0, worldH);
      bg.addColorStop(0, '#fff7ed');
      bg.addColorStop(1, '#fed7aa');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, worldW, worldH);

      ctx.fillStyle = 'rgba(15,23,42,0.86)';
      ctx.beginPath();
      ctx.roundRect(14, 14, 114, 34, 12);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.font = '900 14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`TUR: ${kediRound}/5`, 71, 31);

      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(worldW / 2 - 115, 14, 230, 38, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 13px system-ui, sans-serif';
      ctx.fillText('SESİ TEKRAR ÇAL', worldW / 2, 33);

      ctx.fillStyle = '#7c2d12';
      ctx.font = '900 16px system-ui, sans-serif';
      ctx.fillText(kediMsg, worldW / 2, 74);

      const catDefs = [
        { name: 'Miyav', sub: 'Minik Kedi (1)', body: '#fdba74', ear: '#fb923c', card: '#fffbeb' },
        { name: 'Meow', sub: 'Şişko Kedi (2)', body: '#94a3b8', ear: '#64748b', card: '#f8fafc' },
        { name: 'Mrrr', sub: 'Mırıl Kedi (3)', body: '#fbcfe8', ear: '#f472b6', card: '#fdf2f8' },
        { name: 'Miiiieew', sub: 'Uzun Miyav (4)', body: '#fca5a5', ear: '#ef4444', card: '#fef2f2' },
      ];
      const cw = Math.min(185, (worldW - 90) / 2);
      const ch = Math.min(155, (worldH - 165) / 2);
      const gap = 18;
      const x0 = worldW / 2 - cw - gap / 2;
      const y0 = 96;

      for (let i = 0; i < 4; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = x0 + col * (cw + gap);
        const y = y0 + row * (ch + gap);
        const cd = catDefs[i];
        const isCorrectReveal = kediRevealTimer > 0 && i === kediTarget;

        ctx.fillStyle = isCorrectReveal ? '#bbf7d0' : cd.card;
        ctx.strokeStyle = isCorrectReveal ? '#16a34a' : '#f97316';
        ctx.lineWidth = isCorrectReveal ? 4 : 2.5;
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 16);
        ctx.fill();
        ctx.stroke();

        const cxC = x + cw / 2;
        const cyC = y + ch * 0.42;
        ctx.fillStyle = cd.ear;
        ctx.beginPath();
        ctx.moveTo(cxC - 26, cyC - 8);
        ctx.lineTo(cxC - 22, cyC - 34);
        ctx.lineTo(cxC - 6, cyC - 20);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cxC + 26, cyC - 8);
        ctx.lineTo(cxC + 22, cyC - 34);
        ctx.lineTo(cxC + 6, cyC - 20);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = cd.body;
        ctx.strokeStyle = '#431407';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cxC, cyC, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(cxC - 9, cyC - 3, 3.2, 0, Math.PI * 2);
        ctx.arc(cxC + 9, cyC - 3, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.moveTo(cxC - 4, cyC + 4);
        ctx.lineTo(cxC + 4, cyC + 4);
        ctx.lineTo(cxC, cyC + 9);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 14px system-ui, sans-serif';
        ctx.fillText(cd.name, cxC, y + ch - 30);
        ctx.fillStyle = '#9a3412';
        ctx.font = '700 11px system-ui, sans-serif';
        ctx.fillText(cd.sub, cxC, y + ch - 14);
      }

      for (let i = 0; i < playersState.length; i++) {
        const p = playersState[i];
        const cfg = PLAYERS[p.idx];
        const sx = worldW / 2 - (playersState.length * 94) / 2 + i * 94;
        ctx.fillStyle = 'rgba(15,23,42,0.84)';
        ctx.strokeStyle = kediWinnerIdx === p.idx ? '#4ade80' : cfg.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sx, worldH - 42, 86, 30, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 12px system-ui, sans-serif';
        ctx.fillText(`${isBotPlayer(i) ? 'BOT' : `O${i + 1}`}: ${p.roundScore}`, sx + 43, worldH - 27);
      }
      return;
    } else if (activeMode === 'flying') {
      const sky = ctx.createLinearGradient(0, 0, 0, worldH);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.6, '#7dd3fc');
      sky.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, worldW, worldH);

      // Pipes
      for (const fp of flyPipes) {
        const topH = fp.gapY - fp.gapH / 2;
        const botY = fp.gapY + fp.gapH / 2;
        ctx.fillStyle = '#22c55e';
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 3;
        ctx.fillRect(fp.x, 0, fp.w, topH);
        ctx.strokeRect(fp.x, -4, fp.w, topH + 4);
        ctx.fillRect(fp.x - 4, topH - 18, fp.w + 8, 18);
        ctx.strokeRect(fp.x - 4, topH - 18, fp.w + 8, 18);

        ctx.fillRect(fp.x, botY, fp.w, worldH - botY);
        ctx.strokeRect(fp.x, botY, fp.w, worldH - botY + 4);
        ctx.fillRect(fp.x - 4, botY, fp.w + 8, 18);
        ctx.strokeRect(fp.x - 4, botY, fp.w + 8, 18);
      }

      // Weather Guys riding inside HUGE mini UFOs with a big glass dome!
      for (const p of playersState) {
        if (!p.alive) continue;
        const ufoY = p.y + 18;
        // Glowing thruster beam underneath UFO
        ctx.fillStyle = 'rgba(56,189,248,0.35)';
        ctx.beginPath();
        ctx.moveTo(p.x - 24, ufoY + 8);
        ctx.lineTo(p.x + 24, ufoY + 8);
        ctx.lineTo(p.x + 34, ufoY + 26);
        ctx.lineTo(p.x - 34, ufoY + 26);
        ctx.closePath();
        ctx.fill();

        // Compact Weather Guy so its head fits completely inside the big glass dome
        const origY = p.y;
        p.y = origY + 5;
        drawGuy(p, 0.48);
        p.y = origY;

        // Translucent big glass dome over the character
        ctx.fillStyle = 'rgba(224,242,254,0.38)';
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(p.x, ufoY - 5, 30, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Glass dome shine highlight
        ctx.strokeStyle = 'rgba(255,255,255,0.88)';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(p.x, ufoY - 5, 22, Math.PI * 1.15, Math.PI * 1.45);
        ctx.stroke();

        // Huge UFO saucer body
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(p.x, ufoY, 48, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Pulsing colored UFO rim lights
        const lightPulse = Math.floor(performance.now() / 160) % 2 === 0;
        for (let lx = -34; lx <= 34; lx += 17) {
          ctx.fillStyle = (lx === 0 ? lightPulse : !lightPulse) ? '#fde047' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(p.x + lx, ufoY + 2.5, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return;
    } else {
      // Giant sunlit 3D forest glade (Saklambaç Oyunu) with smooth camera follow!
      const sak = getSakSize();
      const focusIdx = roomRole === 'guest' ? mySlot : 0;
      const focusP = playersState[focusIdx] || playersState[0];
      if (focusP) {
        const targetX = Math.max(0, Math.min(sak.w - worldW, focusP.x - worldW / 2));
        const targetY = Math.max(0, Math.min(sak.h - worldH, focusP.y - worldH / 2));
        sakCamX += (targetX - sakCamX) * 0.14;
        sakCamY += (targetY - sakCamY) * 0.14;
      }
      ctx.save();
      ctx.translate(-sakCamX, -sakCamY);

      const g = ctx.createRadialGradient(sak.w * 0.5, sak.h * 0.45, 80, sak.w * 0.5, sak.h * 0.5, Math.max(sak.w, sak.h) * 0.72);
      g.addColorStop(0, '#22c55e');
      g.addColorStop(0.58, '#15803d');
      g.addColorStop(1, '#052e16');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, sak.w, sak.h);

      // Crossing forest dirt paths
      ctx.strokeStyle = 'rgba(217,119,6,0.28)';
      ctx.lineWidth = 44;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sak.w * 0.08, sak.h * 0.5);
      ctx.lineTo(sak.w * 0.92, sak.h * 0.5);
      ctx.moveTo(sak.w * 0.5, sak.h * 0.08);
      ctx.lineTo(sak.w * 0.5, sak.h * 0.92);
      ctx.stroke();

      // Warm sun dappled spots
      ctx.fillStyle = 'rgba(254,249,195,0.12)';
      ctx.beginPath();
      ctx.ellipse(sak.w * 0.25, sak.h * 0.3, 180, 110, -0.3, 0, Math.PI * 2);
      ctx.ellipse(sak.w * 0.75, sak.h * 0.65, 200, 120, 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Wooden boundary fence
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, sak.w - 20, sak.h - 20);
    }

    // Draw players
    for (const p of playersState) {
      if ((activeMode === 'dev' || activeMode === 'tank') && !p.alive) continue;
      if (activeMode === 'saklambac' && p.found) continue;
      let alpha = 1;
      if (activeMode === 'saklambac' && p.idx !== seekerIdx) {
        const insideSpot = hidingSpots.find((h) => Math.hypot(p.x - h.x, p.y - h.y) < h.r);
        if (insideSpot) {
          alpha = insideSpot.kind === 'secret' || insideSpot.kind === 'tent' ? 0.08 : 0.22;
        }
      }
      drawGuy(p, alpha);
    }

    // Detailed 3D shaded hiding spots on top of hiders!
    if (activeMode === 'saklambac') {
      for (const h of hidingSpots) {
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.ellipse(h.x + 4, h.y + h.r * 0.68, h.r * 0.92, h.r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        if (h.kind === 'bush') {
          const bg = ctx.createRadialGradient(h.x - 10, h.y - 12, 4, h.x, h.y, h.r);
          bg.addColorStop(0, '#86efac');
          bg.addColorStop(0.55, '#22c55e');
          bg.addColorStop(1, '#14532d');
          ctx.fillStyle = bg;
          ctx.strokeStyle = '#052e16';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.arc(h.x - 14, h.y - 6, 4.5, 0, Math.PI * 2);
          ctx.arc(h.x + 12, h.y + 8, 4, 0, Math.PI * 2);
          ctx.arc(h.x + 6, h.y - 16, 3.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (h.kind === 'tree') {
          // Giant oak tree canopy with trunk base
          ctx.fillStyle = '#78350f';
          ctx.fillRect(h.x - 9, h.y + h.r * 0.25, 18, h.r * 0.55);
          const tg = ctx.createRadialGradient(h.x - 14, h.y - 16, 8, h.x, h.y - 4, h.r);
          tg.addColorStop(0, '#4ade80');
          tg.addColorStop(0.6, '#15803d');
          tg.addColorStop(1, '#052e16');
          ctx.fillStyle = tg;
          ctx.strokeStyle = '#052e16';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y - 4, h.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (h.kind === 'rock') {
          // Mossy hollow boulder / cave
          const rg = ctx.createRadialGradient(h.x - 10, h.y - 12, 6, h.x, h.y, h.r);
          rg.addColorStop(0, '#cbd5e1');
          rg.addColorStop(0.6, '#64748b');
          rg.addColorStop(1, '#334155');
          ctx.fillStyle = rg;
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r * 0.92, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(h.x, h.y + 10, h.r * 0.42, Math.PI, 0);
          ctx.fill();
        } else if (h.kind === 'barrel') {
          // Round 3D oak barrel
          const brg = ctx.createRadialGradient(h.x - 8, h.y - 8, 4, h.x, h.y, h.r);
          brg.addColorStop(0, '#f59e0b');
          brg.addColorStop(0.65, '#b45309');
          brg.addColorStop(1, '#78350f');
          ctx.fillStyle = brg;
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r * 0.56, 0, Math.PI * 2);
          ctx.stroke();
        } else if (h.kind === 'tent') {
          // Camo forest tent (harder hiding spot!)
          ctx.fillStyle = '#166534';
          ctx.strokeStyle = '#052e16';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(h.x, h.y - h.r);
          ctx.lineTo(h.x + h.r * 0.95, h.y + h.r * 0.78);
          ctx.lineTo(h.x - h.r * 0.95, h.y + h.r * 0.78);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#052e16';
          ctx.beginPath();
          ctx.moveTo(h.x, h.y - 4);
          ctx.lineTo(h.x + 14, h.y + h.r * 0.78);
          ctx.lineTo(h.x - 14, h.y + h.r * 0.78);
          ctx.closePath();
          ctx.fill();
        } else if (h.kind === 'secret') {
          // Secret hollow log / deep shadow thicket (hardest to spot!)
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = '#022c22';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#14532d';
          ctx.beginPath();
          ctx.arc(h.x - 12, h.y - 10, h.r * 0.5, 0, Math.PI * 2);
          ctx.arc(h.x + 12, h.y + 8, h.r * 0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.font = '900 10px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('GİZLİ', h.x, h.y + 4);
        } else if (h.kind === 'cloud') {
          const cg = ctx.createRadialGradient(h.x - 12, h.y - 14, 6, h.x, h.y, h.r);
          cg.addColorStop(0, '#ffffff');
          cg.addColorStop(0.7, '#e0f2fe');
          cg.addColorStop(1, '#7dd3fc');
          ctx.fillStyle = cg;
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          const xg = ctx.createLinearGradient(h.x - h.r, h.y - h.r, h.x + h.r, h.y + h.r);
          xg.addColorStop(0, '#fbbf24');
          xg.addColorStop(0.55, '#b45309');
          xg.addColorStop(1, '#78350f');
          ctx.fillStyle = xg;
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.roundRect(h.x - h.r * 0.85, h.y - h.r * 0.85, h.r * 1.7, h.r * 1.7, 12);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = 'rgba(254,243,199,0.5)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(h.x - h.r * 0.65, h.y - h.r * 0.65);
          ctx.lineTo(h.x + h.r * 0.65, h.y + h.r * 0.65);
          ctx.moveTo(h.x + h.r * 0.65, h.y - h.r * 0.65);
          ctx.lineTo(h.x - h.r * 0.65, h.y + h.r * 0.65);
          ctx.stroke();
        }
      }
    }

    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (activeMode === 'saklambac') {
      ctx.restore();
      // Compact top-right radar minimap for the huge Saklambaç map!
      const sak = getSakSize();
      const mw = 132;
      const mh = 82;
      const mx = worldW - mw - 12;
      const my = 12;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(mx, my, mw, mh, 10);
      ctx.fill();
      ctx.stroke();
      for (const h of hidingSpots) {
        ctx.fillStyle = h.kind === 'secret' || h.kind === 'tent' ? '#fde047' : '#86efac';
        ctx.beginPath();
        ctx.arc(mx + (h.x / sak.w) * mw, my + (h.y / sak.h) * mh, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      const me = playersState[0];
      if (me) {
        ctx.fillStyle = PLAYERS[0].color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(mx + (me.x / sak.w) * mw, my + (me.y / sak.h) * mh, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  };

  const loop = (ts: number): void => {
    if (!alive) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTime) / 1000 || 0.016));
    lastTime = ts;
    updateGame(dt);
    drawScene();
    rafId = requestAnimationFrame(loop);
  };

  const guessKedi = (playerIdx: number, catIdx: number): void => {
    if (screen !== 'playing' || activeMode !== 'kedi' || kediRevealTimer > 0) return;
    const p = playersState[playerIdx];
    if (!p || p.fireCd > 0) return;
    if (catIdx === kediTarget) {
      p.roundScore += 1;
      kediWinnerIdx = playerIdx;
      kediRevealTimer = 1.25;
      kediMsg = `${isBotPlayer(playerIdx) ? 'BOT' : `O${playerIdx + 1}`} DOĞRU BİLDİ!`;
      playTone(880, 0.12);
      spawnBurst(worldW / 2, worldH / 2, '#4ade80', 16, 180);
    } else {
      p.fireCd = 0.9;
      if (!isBotPlayer(playerIdx)) {
        kediMsg = 'Yanlış kedi! Tekrar dene!';
        playTone(210, 0.09);
      }
    }
  };

  const flipMemCard = (idx: number): void => {
    if (screen !== 'playing' || activeMode !== 'hafiza') return;
    if (memLockTimer > 0 || idx < 0 || idx >= 12) return;
    if (memMatched[idx] || memFlipped.includes(idx)) return;
    memFlipped.push(idx);
    if (Math.random() < 0.4) memKnown[idx] = memCards[idx];
    playTone(540, 0.06);
    if (memFlipped.length === 2) {
      const [a, b] = memFlipped;
      if (memCards[a] === memCards[b]) {
        memMatched[a] = true;
        memMatched[b] = true;
        memFlipped = [];
        const cp = playersState[memTurn];
        if (cp) cp.roundScore += 1;
        playTone(840, 0.12);
        spawnBurst(worldW / 2, worldH / 2, '#fde047', 14, 180);
      } else {
        memLockTimer = 0.85;
      }
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      if (screen === 'playing') e.preventDefault();
    }
    if (screen === 'playing' && activeMode === 'kutu' && (e.code === 'Space' || e.code === 'Enter')) {
      if (!isBotPlayer(boardTurn)) triggerDiceRoll(undefined, true);
      return;
    }
    if (screen === 'playing' && activeMode === 'hafiza' && !isBotPlayer(memTurn)) {
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { memCursor = (memCursor + 1) % 12; return; }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { memCursor = (memCursor + 11) % 12; return; }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { memCursor = (memCursor + 4) % 12; return; }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') { memCursor = (memCursor + 8) % 12; return; }
      if (e.code === 'Space' || e.code === 'Enter') { flipMemCard(memCursor); return; }
    }
    if (screen === 'playing' && activeMode === 'kedi') {
      const idx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
      if (e.code === 'Digit1') { guessKedi(idx, 0); return; }
      if (e.code === 'Digit2') { guessKedi(idx, 1); return; }
      if (e.code === 'Digit3') { guessKedi(idx, 2); return; }
      if (e.code === 'Digit4') { guessKedi(idx, 3); return; }
      if (e.code === 'Space') { playCatSound(kediTarget); return; }
    }
    keys.add(e.code);
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  const onResize = () => resizeCanvas();
  const onOrientation = () => {
    setTimeout(resizeCanvas, 120);
  };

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
    playTone(460, 0.06);
  });

  btnChat.addEventListener('click', () => {
    chatOpen = !chatOpen;
    if (chatOpen) unreadChat = 0;
    renderChatPanel();
    playTone(540, 0.05);
  });

  btnCreateRoom.addEventListener('click', () => {
    ipModalMode = 'create';
    ipModalOpen = true;
    renderIpModal();
  });

  btnIp.addEventListener('click', () => {
    ipModalMode = 'join';
    ipModalOpen = true;
    renderIpModal();
  });

  btnStart.addEventListener('click', () => {
    if (roomRole !== 'host') return;
    if (!everyoneJoined() && roomMembers.length !== 1) return;
    cupMode = false;
    if (selectedMenuMode === 'kutu') {
      screen = 'kutuTheme';
      renderOverlay();
      return;
    }
    startRound(selectedMenuMode, true);
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (screen !== 'playing') return;
    if (activeMode === 'hafiza') {
      if (isBotPlayer(memTurn) || memLockTimer > 0) return;
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * worldW;
      const cy = ((e.clientY - rect.top) / rect.height) * worldH;
      const cols = 4;
      const rows = 3;
      const cardW = Math.min(120, (worldW - 100) / cols - 12);
      const cardH = Math.min(112, (worldH - 135) / rows - 10);
      const gap = 12;
      const gridW = cols * cardW + (cols - 1) * gap;
      const gridH = rows * cardH + (rows - 1) * gap;
      const gx0 = (worldW - gridW) / 2;
      const gy0 = 62 + (worldH - 72 - gridH) / 2;
      for (let idx = 0; idx < 12; idx++) {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = gx0 + c * (cardW + gap);
        const y = gy0 + r * (cardH + gap);
        if (cx >= x && cx <= x + cardW && cy >= y && cy <= y + cardH) {
          memCursor = idx;
          flipMemCard(idx);
          break;
        }
      }
      return;
    }
    if (activeMode === 'kedi') {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * worldW;
      const cy = ((e.clientY - rect.top) / rect.height) * worldH;
      if (cx >= worldW / 2 - 115 && cx <= worldW / 2 + 115 && cy >= 14 && cy <= 52) {
        playCatSound(kediTarget);
        return;
      }
      const cw = Math.min(185, (worldW - 90) / 2);
      const ch = Math.min(155, (worldH - 165) / 2);
      const gap = 18;
      const x0 = worldW / 2 - cw - gap / 2;
      const y0 = 96;
      const pIdx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
      for (let i = 0; i < 4; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = x0 + col * (cw + gap);
        const y = y0 + row * (ch + gap);
        if (cx >= x && cx <= x + cw && cy >= y && cy <= y + ch) {
          guessKedi(pIdx, i);
          break;
        }
      }
      return;
    }
    if (activeMode === 'kus') {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * worldW;
      const cy = ((e.clientY - rect.top) / rect.height) * worldH;
      const idx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
      const p = playersState[idx];
      if (p) {
        p.x = Math.max(24, Math.min(worldW - 24, cx));
        p.y = Math.max(54, Math.min(worldH - 44, cy));
        p.touchFire = true;
      }
      return;
    }
    if (activeMode !== 'tavuk' && activeMode !== 'flying') return;
    e.preventDefault();
    const idx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
    if (playersState[idx]) playersState[idx].touchFire = true;
  });
  const clearCanvasTavukTap = () => {
    if (activeMode !== 'tavuk' && activeMode !== 'kus' && activeMode !== 'flying') return;
    const idx = roomRole === 'guest' ? Math.min(activePlayerCount() - 1, Math.max(0, mySlot)) : 0;
    if (playersState[idx]) playersState[idx].touchFire = false;
  };
  canvas.addEventListener('pointerup', clearCanvasTavukTap);
  canvas.addEventListener('pointercancel', clearCanvasTavukTap);

  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onOrientation);

  resizeCanvas();
  syncPadsButton();
  renderOverlay();
  lastTime = performance.now();
  rafId = requestAnimationFrame(loop);

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    closeChannel();
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onOrientation);
    root.remove();
  };
}
