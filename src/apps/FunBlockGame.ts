import { iconCrown, iconStar } from './customIcons';
import { awardDotStars } from './dotSystem';

interface ColorStyle {
  id: string;
  main: string;
  light: string;
  dark: string;
}

interface ShapeDef {
  cells: [number, number][]; // [row, col]
  rows: number;
  cols: number;
}

interface TrayPiece {
  shape: ShapeDef;
  color: ColorStyle;
  used: boolean;
}

interface FxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  text?: string;
  kind?: 'square' | 'paint' | 'diamond' | 'ring' | 'star' | 'code';
  rot?: number;
  vRot?: number;
}

interface BlastBanner {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  kind: 'adminBlast' | 'hackerBlast' | 'bonusFlash';
}

const GRID_SIZE = 8;
const SAVE_KEY = 'funblock_save_v1';

const COLORS: ColorStyle[] = [
  { id: 'cyan', main: '#1ecbe1', light: '#99f3ff', dark: '#0b87a1' },
  { id: 'yellow', main: '#f7c522', light: '#ffef96', dark: '#b8860b' },
  { id: 'purple', main: '#9b5de5', light: '#dec4ff', dark: '#6228a8' },
  { id: 'green', main: '#52cf3a', light: '#b5f5a4', dark: '#278f16' },
  { id: 'orange', main: '#ff8a24', light: '#ffd4a3', dark: '#be5205' },
  { id: 'red', main: '#f04256', light: '#ffb3bc', dark: '#a91b2d' },
  { id: 'blue', main: '#387df5', light: '#a9c8ff', dark: '#1749a8' },
];

function makeShape(rows: number[][]): ShapeDef {
  const cells: [number, number][] = [];
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      if (rows[r][c]) cells.push([r, c]);
    }
  }
  return { cells, rows: rows.length, cols: rows[0].length };
}

// Authentic Block Blast! polyomino catalog (no rotation)
const SHAPES: ShapeDef[] = [
  makeShape([[1]]),
  makeShape([[1, 1]]),
  makeShape([[1], [1]]),
  makeShape([[1, 1, 1]]),
  makeShape([[1], [1], [1]]),
  makeShape([[1, 1, 1, 1]]),
  makeShape([[1], [1], [1], [1]]),
  makeShape([[1, 1, 1, 1, 1]]),
  makeShape([[1], [1], [1], [1], [1]]),
  makeShape([
    [1, 1],
    [1, 1],
  ]),
  makeShape([
    [1, 1, 1],
    [1, 1, 1],
    [1, 1, 1],
  ]),
  makeShape([
    [1, 1, 1],
    [1, 1, 1],
  ]),
  makeShape([
    [1, 1],
    [1, 1],
    [1, 1],
  ]),
  makeShape([
    [1, 0],
    [1, 1],
  ]),
  makeShape([
    [0, 1],
    [1, 1],
  ]),
  makeShape([
    [1, 1],
    [1, 0],
  ]),
  makeShape([
    [1, 1],
    [0, 1],
  ]),
  makeShape([
    [1, 0, 0],
    [1, 0, 0],
    [1, 1, 1],
  ]),
  makeShape([
    [0, 0, 1],
    [0, 0, 1],
    [1, 1, 1],
  ]),
  makeShape([
    [1, 1, 1],
    [1, 0, 0],
    [1, 0, 0],
  ]),
  makeShape([
    [1, 1, 1],
    [0, 0, 1],
    [0, 0, 1],
  ]),
  makeShape([
    [0, 1, 0],
    [1, 1, 1],
  ]),
  makeShape([
    [1, 1, 1],
    [0, 1, 0],
  ]),
  makeShape([
    [1, 1, 0],
    [0, 1, 1],
  ]),
  makeShape([
    [0, 1, 1],
    [1, 1, 0],
  ]),
];

type FunBlockLang = 'tr' | 'en' | 'au';
type BoardThemeId =
  | 'default'
  | 'paper'
  | 'fancyPink'
  | 'goldYellow'
  | 'diamondBlue'
  | 'amethystPurple'
  | 'minecraft'
  | 'roblox'
  | 'adminPlan'
  | 'hackerPlan'
  | 'bonusBossPlan';
type BlockStyleId = 'jewel' | 'neonGlow' | 'candy' | 'rainbow';
type BlastAnimId =
  | 'classic'
  | 'paintBrush'
  | 'neonTexture'
  | 'mcDiamonds'
  | 'adminBlast'
  | 'hackerBlast'
  | 'bonusFlash';

interface BoardThemeDef {
  id: BoardThemeId;
  name: string;
  cost: number;
  stageBg: string;
  boardFill: string;
  boardStroke: string;
  cellFill: string;
  swatch: string;
  luckPct: number;
}

interface BlockStyleDef {
  id: BlockStyleId;
  name: string;
  cost: number;
  luckPct: number;
}

interface BlastAnimDef {
  id: BlastAnimId;
  name: string;
  cost: number;
  luckPct: number;
}

interface SavedRunState {
  score: number;
  runStars: number;
  runStartRecord: number;
  combo: number;
  bestCombo: number;
  grid: (string | null)[][];
  tray: { shapeIdx: number; colorId: string; used: boolean }[];
}

interface FunBlockSave {
  highScore: number;
  lang: FunBlockLang;
  stars: number;
  ownedThemes: BoardThemeId[];
  selectedTheme: BoardThemeId;
  ownedStyles: BlockStyleId[];
  selectedStyle: BlockStyleId;
  ownedAnims: BlastAnimId[];
  selectedAnim: BlastAnimId;
  paperPricedV2?: boolean;
  activeGame?: SavedRunState | null;
}

const DEFAULT_BOARD_THEME: BoardThemeDef = {
  id: 'default',
  name: 'Standart',
  cost: 0,
  stageBg: 'linear-gradient(180deg, #4b74e8 0%, #3a5fd0 42%, #2c4ba6 100%)',
  boardFill: '#1a2549',
  boardStroke: '#243568',
  cellFill: '#23315c',
  swatch: 'linear-gradient(135deg, #4b74e8, #2c4ba6)',
  luckPct: 0,
};

const BOARD_THEMES: BoardThemeDef[] = [
  {
    id: 'paper',
    name: 'Kağıt',
    cost: 2,
    stageBg: 'linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%)',
    boardFill: '#fffef7',
    boardStroke: '#92400e',
    cellFill: 'rgba(180, 83, 9, 0.14)',
    swatch: 'linear-gradient(135deg, #ffffff, #fde68a)',
    luckPct: 5,
  },
  {
    id: 'fancyPink',
    name: 'Süslü Pembe',
    cost: 6,
    stageBg: 'radial-gradient(circle at 50% 20%, #fbcfe8 0%, #f472b6 55%, #be185d 100%)',
    boardFill: '#4a0d2e',
    boardStroke: '#fbcfe8',
    cellFill: 'rgba(244, 114, 182, 0.28)',
    swatch: 'linear-gradient(135deg, #fbcfe8, #ec4899)',
    luckPct: 8,
  },
  {
    id: 'goldYellow',
    name: 'Altın Sarısı',
    cost: 10,
    stageBg: 'radial-gradient(circle at 50% 15%, #fef08a 0%, #ca8a04 58%, #422006 100%)',
    boardFill: '#291704',
    boardStroke: '#fde047',
    cellFill: 'rgba(250, 204, 21, 0.24)',
    swatch: 'linear-gradient(135deg, #fef08a, #ca8a04)',
    luckPct: 12,
  },
  {
    id: 'diamondBlue',
    name: 'Elmas Mavisi',
    cost: 14,
    stageBg: 'radial-gradient(circle at 50% 15%, #67e8f9 0%, #0284c7 55%, #082f49 100%)',
    boardFill: '#08263d',
    boardStroke: '#67e8f9',
    cellFill: 'rgba(56, 189, 248, 0.28)',
    swatch: 'linear-gradient(135deg, #a5f3fc, #0284c7)',
    luckPct: 16,
  },
  {
    id: 'amethystPurple',
    name: 'Ametist Moru',
    cost: 18,
    stageBg: 'radial-gradient(circle at 50% 15%, #d8b4fe 0%, #7e22ce 55%, #2e1065 100%)',
    boardFill: '#220b45',
    boardStroke: '#d8b4fe',
    cellFill: 'rgba(192, 132, 252, 0.26)',
    swatch: 'linear-gradient(135deg, #e9d5ff, #7e22ce)',
    luckPct: 20,
  },
  {
    id: 'minecraft',
    name: 'Minecraft Resmi',
    cost: 24,
    stageBg: 'linear-gradient(180deg, #38bdf8 0%, #bae6fd 58%, #22c55e 58%, #15803d 70%, #78350f 70%, #451a03 100%)',
    boardFill: '#1f2937',
    boardStroke: '#4ade80',
    cellFill: 'rgba(74, 222, 128, 0.22)',
    swatch: 'linear-gradient(180deg, #22c55e 40%, #78350f 40%)',
    luckPct: 25,
  },
  {
    id: 'roblox',
    name: 'Roblox Resmi',
    cost: 30,
    stageBg: 'radial-gradient(circle at 50% 18%, #e2e8f0 0%, #475569 52%, #0f172a 100%)',
    boardFill: '#1e293b',
    boardStroke: '#ef4444',
    cellFill: 'rgba(239, 68, 68, 0.2)',
    swatch: 'linear-gradient(135deg, #ef4444, #1e293b)',
    luckPct: 30,
  },
  {
    id: 'adminPlan',
    name: 'Admin Planı',
    cost: 40,
    stageBg: 'radial-gradient(circle at 50% 15%, #991b1b 0%, #450a0a 55%, #090d1f 100%)',
    boardFill: '#1c0810',
    boardStroke: '#facc15',
    cellFill: 'rgba(244, 63, 94, 0.24)',
    swatch: 'linear-gradient(135deg, #ef4444, #facc15)',
    luckPct: 35,
  },
  {
    id: 'hackerPlan',
    name: 'Hacker Planı',
    cost: 50,
    stageBg: 'radial-gradient(circle at 50% 15%, #052e16 0%, #020617 70%, #000000 100%)',
    boardFill: '#021208',
    boardStroke: '#22c55e',
    cellFill: 'rgba(34, 197, 94, 0.2)',
    swatch: 'linear-gradient(135deg, #22c55e, #020617)',
    luckPct: 40,
  },
  {
    id: 'bonusBossPlan',
    name: 'Bonus Boss Planı',
    cost: 65,
    stageBg: 'radial-gradient(circle at 50% 15%, #7e22ce 0%, #991b1b 52%, #0f172a 100%)',
    boardFill: '#190a29',
    boardStroke: '#fde047',
    cellFill: 'rgba(250, 204, 21, 0.22)',
    swatch: 'linear-gradient(135deg, #a855f7, #ef4444, #facc15)',
    luckPct: 45,
  },
];

const BLOCK_STYLES: BlockStyleDef[] = [
  { id: 'jewel', name: 'Parlak Taş', cost: 0, luckPct: 0 },
  { id: 'neonGlow', name: 'Neon Parıltı', cost: 8, luckPct: 8 },
  { id: 'candy', name: 'Şeker Blok', cost: 14, luckPct: 16 },
  { id: 'rainbow', name: 'Gökkuşağı', cost: 20, luckPct: 25 },
];

const BLAST_ANIMS: BlastAnimDef[] = [
  { id: 'classic', name: 'Klasik Blast', cost: 0, luckPct: 0 },
  { id: 'paintBrush', name: 'Fırça Boyası', cost: 10, luckPct: 5 },
  { id: 'neonTexture', name: 'Neon Doku', cost: 16, luckPct: 10 },
  { id: 'mcDiamonds', name: 'Minecraft Elmasları', cost: 24, luckPct: 15 },
  { id: 'adminBlast', name: 'Admin Blastı!', cost: 32, luckPct: 20 },
  { id: 'hackerBlast', name: 'Hacker Blastı', cost: 40, luckPct: 25 },
  { id: 'bonusFlash', name: 'Bonus Flaş', cost: 50, luckPct: 30 },
];

function getThemeShapeSvg(id: BoardThemeId): string {
  switch (id) {
    case 'paper':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <rect x="6" y="4" width="24" height="28" rx="3" fill="#fffef7" stroke="#92400e" stroke-width="2"/>
        <line x1="12" y1="5" x2="12" y2="31" stroke="#f43f5e" stroke-width="1.4"/>
        <line x1="9" y1="12" x2="27" y2="12" stroke="#60a5fa" stroke-width="1.2"/>
        <line x1="9" y1="18" x2="27" y2="18" stroke="#60a5fa" stroke-width="1.2"/>
        <line x1="9" y1="24" x2="27" y2="24" stroke="#60a5fa" stroke-width="1.2"/>
      </svg>`;
    case 'fancyPink':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <path d="M18 18 L8 10 Q4 18 8 26 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M18 18 L28 10 Q32 18 28 26 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="18" cy="18" r="4.2" fill="#f472b6" stroke="#9d174d" stroke-width="1.6"/>
        <path d="M15 22 L12 31 L16 28 M21 22 L24 31 L20 28" stroke="#fbcfe8" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>`;
    case 'goldYellow':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <path d="M6 25 L5 12 L13 18 L18 8 L23 18 L31 12 L30 25 Z" fill="#fde047" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
        <rect x="7" y="25" width="22" height="4" rx="1.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
      </svg>`;
    case 'diamondBlue':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <polygon points="11,8 25,8 31,16 18,30 5,16" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="11,8 25,8 22,16 14,16" fill="#bae6fd"/>
        <line x1="5" y1="16" x2="31" y2="16" stroke="#0c4a6e" stroke-width="1.3"/>
      </svg>`;
    case 'amethystPurple':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <polygon points="18,4 25,13 23,30 13,30 11,13" fill="#a855f7" stroke="#3b0764" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="9,15 14,20 13,30 7,30" fill="#d8b4fe" stroke="#3b0764" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="27,16 22,21 23,30 29,30" fill="#c084fc" stroke="#3b0764" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`;
    case 'minecraft':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <rect x="6" y="6" width="24" height="24" rx="2" fill="#22c55e" stroke="#052e16" stroke-width="2"/>
        <rect x="10" y="11" width="5" height="5" fill="#0f172a"/>
        <rect x="21" y="11" width="5" height="5" fill="#0f172a"/>
        <rect x="15" y="16" width="6" height="6" fill="#0f172a"/>
        <rect x="12" y="20" width="4" height="7" fill="#0f172a"/>
        <rect x="20" y="20" width="4" height="7" fill="#0f172a"/>
      </svg>`;
    case 'roblox':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <g transform="rotate(-14 18 18)">
          <rect x="7" y="7" width="22" height="22" rx="3" fill="#ef4444" stroke="#ffffff" stroke-width="2.2"/>
          <rect x="14.5" y="14.5" width="7" height="7" fill="#0f172a"/>
        </g>
      </svg>`;
    case 'adminPlan':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <path d="M18 4 L30 9 V18 C30 25 24 29 18 32 C12 29 6 25 6 18 V9 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M12 18 L16.5 22.5 L24 14" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    case 'hackerPlan':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <rect x="4" y="6" width="28" height="24" rx="3" fill="#020617" stroke="#22c55e" stroke-width="2"/>
        <polyline points="9,14 14,18 9,22" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="17" y1="22" x2="26" y2="22" stroke="#22c55e" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    case 'bonusBossPlan':
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <polygon points="8,14 6,6 13,11 23,11 30,6 28,14 30,26 18,31 6,26" fill="#7e22ce" stroke="#fde047" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="10,18 16,20 11,22" fill="#fde047"/>
        <polygon points="26,18 20,20 25,22" fill="#fde047"/>
        <line x1="13" y1="26" x2="23" y2="26" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
        <rect x="6" y="6" width="11" height="11" rx="2.5" fill="#38bdf8"/>
        <rect x="19" y="6" width="11" height="11" rx="2.5" fill="#facc15"/>
        <rect x="6" y="19" width="11" height="11" rx="2.5" fill="#22c55e"/>
        <rect x="19" y="19" width="11" height="11" rx="2.5" fill="#a855f7"/>
      </svg>`;
  }
}

function getBlockStyleSvg(id: BlockStyleId): string {
  switch (id) {
    case 'neonGlow':
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <rect x="6" y="6" width="24" height="24" rx="6" fill="#082f49" stroke="#22d3ee" stroke-width="3"/>
        <rect x="11" y="11" width="14" height="14" rx="3" fill="#38bdf8" opacity="0.65"/>
      </svg>`;
    case 'candy':
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <rect x="6" y="6" width="24" height="24" rx="9" fill="#fbcfe8" stroke="#db2777" stroke-width="2.2"/>
        <path d="M10 14 Q18 8 26 14" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M10 23 Q18 19 26 23" stroke="#f472b6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`;
    case 'rainbow':
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <defs>
          <linearGradient id="rbBlk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f43f5e"/>
            <stop offset="35%" stop-color="#facc15"/>
            <stop offset="70%" stop-color="#22c55e"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="24" height="24" rx="6" fill="url(#rbBlk)" stroke="#ffffff" stroke-width="2"/>
        <rect x="10" y="10" width="16" height="5" rx="2.5" fill="#ffffff" opacity="0.45"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <rect x="6" y="6" width="24" height="24" rx="5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>
        <rect x="9" y="9" width="18" height="5.5" rx="2.5" fill="#bae6fd"/>
        <rect x="9" y="23" width="18" height="4" rx="2" fill="#0284c7"/>
      </svg>`;
  }
}

function getBlastAnimSvg(id: BlastAnimId): string {
  switch (id) {
    case 'paintBrush':
      return `<svg viewBox="0 0 40 36" width="38" height="34" aria-hidden="true">
        <path d="M5 24 Q14 14 25 20 T35 12" fill="none" stroke="#f43f5e" stroke-width="5" stroke-linecap="round"/>
        <path d="M6 27 Q16 19 26 24 T36 16" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="10" cy="11" r="3" fill="#facc15"/>
        <circle cx="30" cy="27" r="3.2" fill="#22c55e"/>
        <circle cx="20" cy="8" r="2.4" fill="#a855f7"/>
      </svg>`;
    case 'neonTexture':
      return `<svg viewBox="0 0 40 36" width="38" height="34" aria-hidden="true">
        <rect x="3" y="4" width="34" height="28" rx="6" fill="#090d1f" stroke="#22d3ee" stroke-width="2.2"/>
        <line x1="7" y1="18" x2="33" y2="18" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="20" cy="18" r="8" fill="none" stroke="#a3e635" stroke-width="2.2"/>
        <circle cx="20" cy="18" r="3" fill="#e0f2fe"/>
      </svg>`;
    case 'mcDiamonds':
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <polygon points="18,4 29,14 25,29 11,29 7,14" fill="#22d3ee" stroke="#0e7490" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="18,7 25,14 18,22 11,14" fill="#a5f3fc"/>
        <rect x="14" y="10" width="4" height="4" fill="#ffffff"/>
      </svg>`;
    case 'adminBlast':
      return `<svg viewBox="0 0 44 36" width="40" height="34" aria-hidden="true">
        <g transform="rotate(-8 22 18)">
          <text x="22" y="18" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11.5" fill="#ef4444" stroke="#ffffff" stroke-width="0.6">ADMIN</text>
          <line x1="6" y1="22.5" x2="38" y2="22.5" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
          <line x1="9" y1="28" x2="35" y2="28" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      </svg>`;
    case 'hackerBlast':
      return `<svg viewBox="0 0 46 36" width="42" height="34" aria-hidden="true">
        <g transform="rotate(-8 23 18)">
          <text x="23" y="18" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#22c55e">HACKER</text>
          <line x1="5" y1="22.5" x2="41" y2="22.5" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
          <line x1="8" y1="28" x2="38" y2="28" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`;
    case 'bonusFlash':
      return `<svg viewBox="0 0 46 36" width="42" height="34" aria-hidden="true">
        <polygon points="23,2 25,7 30,7.5 26,10.8 27,15.5 23,13 19,15.5 20,10.8 16,7.5 21,7" fill="#facc15" stroke="#92400e" stroke-width="1"/>
        <text x="23" y="23.5" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="9" fill="#fde047">BONUS</text>
        <line x1="8" y1="27" x2="38" y2="27" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="11" y1="31.5" x2="35" y2="31.5" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
        <polygon points="18,4 21,13 31,13 23,19 26,29 18,23 10,29 13,19 5,13 15,13" fill="#fde047" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
  }
}

const FBL_TEXT: Record<
  FunBlockLang,
  {
    sub: string;
    play: string;
    hint: string;
    score: string;
    best: string;
    highBadge: string;
    comboLabel: string;
    comboWord: string;
    restart: string;
    gameOver: string;
    retry: string;
    endScore: string;
    endBestCombo: string;
  }
> = {
  tr: {
    sub: 'Block Blast! Tarzı · Fareyle Sürükle, Patlat & Kombo Yap!',
    play: 'OYNA',
    hint: 'Alttaki blokları fareyle tutup 8×8 tahtaya bırak · Satır/sütun doldurunca Kombo-1 → Kombo-6 kazan!',
    score: 'Skor',
    best: 'Rekor',
    highBadge: 'En Yüksek Skor',
    comboLabel: 'Kombo',
    comboWord: 'KOMBO',
    restart: 'Baştan',
    gameOver: 'Yer Kalmadı!',
    retry: 'Tekrar Oyna',
    endScore: 'Skorun',
    endBestCombo: 'En İyi Kombo',
  },
  en: {
    sub: 'Block Blast! Style · Drag, Blast & Build Combos!',
    play: 'PLAY',
    hint: 'Drag blocks from the bottom tray onto the 8×8 board · Clear rows or columns for Combo-1 → Combo-6!',
    score: 'Score',
    best: 'Best',
    highBadge: 'High Score',
    comboLabel: 'Combo',
    comboWord: 'COMBO',
    restart: 'Restart',
    gameOver: 'No Space Left!',
    retry: 'Play Again',
    endScore: 'Your Score',
    endBestCombo: 'Best Combo',
  },
  au: {
    sub: 'Block Blast! Mate · Drag, Smash & Score Ripper Combos!',
    play: 'PLAY MATE',
    hint: 'Drag blocks onto the 8×8 board · Clear rows or columns for Combo-1 → Combo-6!',
    score: 'Score',
    best: 'Top Score',
    highBadge: 'Ripper Record',
    comboLabel: 'Combo',
    comboWord: 'COMBO',
    restart: 'Again',
    gameOver: 'Out of Room, Mate!',
    retry: 'Go Again',
    endScore: 'Your Score',
    endBestCombo: 'Best Combo',
  },
};

function loadSave(): FunBlockSave {
  const fallback: FunBlockSave = {
    highScore: 0,
    lang: 'tr',
    stars: 0,
    ownedThemes: ['default'],
    selectedTheme: 'default',
    ownedStyles: ['jewel'],
    selectedStyle: 'jewel',
    ownedAnims: ['classic'],
    selectedAnim: 'classic',
    paperPricedV2: true,
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<FunBlockSave>;
    const val = Number(parsed?.highScore ?? 0);
    const lang: FunBlockLang = parsed?.lang === 'en' || parsed?.lang === 'au' ? parsed.lang : 'tr';
    const starsVal = Number(parsed?.stars ?? 0);

    const validThemes = new Set<BoardThemeId>(['default', ...BOARD_THEMES.map((t) => t.id)]);
    let ownedThemes = Array.isArray(parsed.ownedThemes)
      ? parsed.ownedThemes.filter((id): id is BoardThemeId => validThemes.has(id as BoardThemeId))
      : [];
    // Previously 'paper' was auto-granted for free; remove once so it shows as 2 ⭐ in Market
    if (!parsed.paperPricedV2) {
      ownedThemes = ownedThemes.filter((id) => id !== 'paper');
    }
    if (!ownedThemes.includes('default')) ownedThemes.unshift('default');
    const selectedTheme =
      parsed.selectedTheme && ownedThemes.includes(parsed.selectedTheme) ? parsed.selectedTheme : 'default';

    const validStyles = new Set<BlockStyleId>(BLOCK_STYLES.map((s) => s.id));
    const ownedStyles = Array.isArray(parsed.ownedStyles)
      ? parsed.ownedStyles.filter((id): id is BlockStyleId => validStyles.has(id as BlockStyleId))
      : [];
    if (!ownedStyles.includes('jewel')) ownedStyles.unshift('jewel');
    const selectedStyle =
      parsed.selectedStyle && ownedStyles.includes(parsed.selectedStyle) ? parsed.selectedStyle : 'jewel';

    const validAnims = new Set<BlastAnimId>(BLAST_ANIMS.map((a) => a.id));
    const ownedAnims = Array.isArray(parsed.ownedAnims)
      ? parsed.ownedAnims.filter((id): id is BlastAnimId => validAnims.has(id as BlastAnimId))
      : [];
    if (!ownedAnims.includes('classic')) ownedAnims.unshift('classic');
    const selectedAnim =
      parsed.selectedAnim && ownedAnims.includes(parsed.selectedAnim) ? parsed.selectedAnim : 'classic';

    return {
      highScore: Number.isFinite(val) && val > 0 ? Math.floor(val) : 0,
      lang,
      stars: Number.isFinite(starsVal) && starsVal > 0 ? Math.floor(starsVal) : 0,
      ownedThemes,
      selectedTheme,
      ownedStyles,
      selectedStyle,
      ownedAnims,
      selectedAnim,
      paperPricedV2: true,
      activeGame:
        parsed.activeGame &&
        Array.isArray(parsed.activeGame.grid) &&
        parsed.activeGame.grid.length === GRID_SIZE &&
        Array.isArray(parsed.activeGame.tray) &&
        parsed.activeGame.tray.length === 3
          ? parsed.activeGame
          : null,
    };
  } catch {
    return fallback;
  }
}

function writeSave(data: FunBlockSave): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

/**
 * Mounts the Block Blast!-inspired Fun-Block 8x8 mouse drag-and-drop puzzle game
 * with Kombo-1 to Kombo-6 streaks, glowing clear previews, and glossy jewel blocks.
 */
export function mountFunBlockGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  const save = loadSave();
  let highScore = save.highScore;
  let lang: FunBlockLang = save.lang;
  let showMarket = false;

  const persistSave = () => {
    save.highScore = highScore;
    save.lang = lang;
    writeSave(save);
  };

  const stage = document.createElement('div');
  stage.className = 'fbl-stage';

  // Top-left corner: last record (crown sits here until current score beats it!)
  const cornerRecord = document.createElement('div');
  cornerRecord.className = 'fbl-corner-record hidden';
  const cornerCrown = document.createElement('div');
  cornerCrown.className = 'fbl-corner-crown';
  cornerCrown.innerHTML = iconCrown(22);
  const cornerRecordNum = document.createElement('div');
  cornerRecordNum.className = 'fbl-corner-record-num';
  cornerRecordNum.textContent = '0';
  cornerRecord.append(cornerCrown, cornerRecordNum);

  // Top Header Bar (authentic Block Blast!: centered big bold white live Score; crown moves here once record is beaten!)
  const topBar = document.createElement('div');
  topBar.className = 'fbl-topbar';
  const scoreCrown = document.createElement('div');
  scoreCrown.className = 'fbl-score-crown hidden';
  scoreCrown.innerHTML = iconCrown(30);
  const liveScoreEl = document.createElement('div');
  liveScoreEl.className = 'fbl-live-score';
  liveScoreEl.textContent = '0';
  topBar.append(scoreCrown, liveScoreEl);

  // Bottom "geri <" button (visible ONLY while playing, returns to Start Screen!)
  const btnBackMenu = document.createElement('button');
  btnBackMenu.type = 'button';
  btnBackMenu.className = 'fbl-back-btn hidden';
  btnBackMenu.textContent = 'geri <';

  // Bottom-right corner Star Counter (visible ONLY while playing)
  const cornerStars = document.createElement('div');
  cornerStars.className = 'fbl-stars-badge hidden';

  // Full interactive canvas (renders 8x8 board + 3-piece bottom tray + dragged piece + particles)
  const canvas = document.createElement('canvas');
  canvas.className = 'fbl-canvas';
  const ctx = canvas.getContext('2d')!;

  // Start Overlay (with corner Market button — ONLY visible on Start Screen!)
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fbl-overlay';

  const btnCornerMarket = document.createElement('button');
  btnCornerMarket.type = 'button';
  btnCornerMarket.className = 'fbl-corner-market-btn';
  btnCornerMarket.textContent = 'Market';

  const marketPanel = document.createElement('div');
  marketPanel.className = 'fbl-market-panel hidden';
  const marketHeader = document.createElement('div');
  marketHeader.className = 'fbl-market-header';
  const marketTitle = document.createElement('div');
  marketTitle.className = 'fbl-market-title';
  const btnCloseMarket = document.createElement('button');
  btnCloseMarket.type = 'button';
  btnCloseMarket.className = 'fbl-market-close';
  btnCloseMarket.textContent = 'Kapat';
  marketHeader.append(marketTitle, btnCloseMarket);
  const marketBody = document.createElement('div');
  marketBody.className = 'fbl-market-body';
  marketPanel.append(marketHeader, marketBody);

  const startCard = document.createElement('div');
  startCard.className = 'fbl-card fbl-start-stack';
  const heroRow = document.createElement('div');
  heroRow.className = 'fbl-title-row fbl-blast-logo-wrap';
  const crownTop = document.createElement('div');
  crownTop.className = 'fbl-logo-crown';
  crownTop.innerHTML = iconCrown(52);
  const titleWrap = document.createElement('div');
  titleWrap.className = 'fbl-blast-wordmark';
  const wordFun = document.createElement('div');
  wordFun.className = 'fbl-word-line fbl-word-fun';
  wordFun.innerHTML =
    '<span class="fbl-tile-char c-red">F</span><span class="fbl-tile-char c-orange">U</span><span class="fbl-tile-char c-yellow">N</span>';
  const wordBlock = document.createElement('div');
  wordBlock.className = 'fbl-word-line fbl-word-block';
  wordBlock.innerHTML =
    '<span class="fbl-tile-char c-green">B</span><span class="fbl-tile-char c-cyan">L</span><span class="fbl-tile-char c-blue">O</span><span class="fbl-tile-char c-purple">C</span><span class="fbl-tile-char c-orange">K</span>';
  const titleSub = document.createElement('div');
  titleSub.className = 'fbl-sub';
  titleSub.textContent = 'Block Blast!';
  titleWrap.append(wordFun, wordBlock, titleSub);
  heroRow.append(crownTop, titleWrap);

  const highBadge = document.createElement('div');
  highBadge.className = 'fbl-high-badge';
  const menuLangWrap = document.createElement('div');
  menuLangWrap.className = 'fbl-lang-group fbl-menu-lang';
  const btnStart = document.createElement('button');
  btnStart.type = 'button';
  btnStart.className = 'fbl-play-btn';
  const btnNewGame = document.createElement('button');
  btnNewGame.type = 'button';
  btnNewGame.className = 'fbl-newgame-btn hidden';
  btnNewGame.textContent = 'Yeni Oyun';
  const hintDiv = document.createElement('div');
  hintDiv.className = 'fbl-hint';
  startCard.append(heroRow, highBadge, btnStart, btnNewGame, menuLangWrap, hintDiv);
  startOverlay.append(btnCornerMarket, startCard, marketPanel);

  // Game Over Overlay
  const endOverlay = document.createElement('div');
  endOverlay.className = 'fbl-overlay hidden';
  const endCard = document.createElement('div');
  endCard.className = 'fbl-card';
  const endTitle = document.createElement('h2');
  endTitle.className = 'fbl-end-title';
  endTitle.textContent = 'Yer Kalmadı!';
  const endSub = document.createElement('div');
  endSub.className = 'fbl-end-sub';
  const btnRetry = document.createElement('button');
  btnRetry.type = 'button';
  btnRetry.className = 'fbl-play-btn';
  btnRetry.textContent = 'Tekrar Oyna';
  endCard.append(endTitle, endSub, btnRetry);
  endOverlay.appendChild(endCard);

  stage.append(cornerRecord, topBar, canvas, btnBackMenu, cornerStars, startOverlay, endOverlay);
  container.appendChild(stage);

  // Layout geometry (computed dynamically on resize)
  let screenW = 900;
  let screenH = 700;
  let dpr = 1;
  let boardX = 200;
  let boardY = 76;
  let cellSize = 48;
  let trayY = 500;
  let traySlotW = 140;
  let trayStartX = 200;

  const computeLayout = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    screenW = rect.width;
    screenH = rect.height;
    canvas.width = Math.round(screenW * dpr);
    canvas.height = Math.round(screenH * dpr);

    const isPhone = screenW < 540;
    const topPad = isPhone ? 124 : Math.max(96, Math.min(118, screenH * 0.14));
    const bottomPad = isPhone ? 52 : 22;
    const trayH = isPhone ? Math.max(92, Math.min(116, screenH * 0.16)) : Math.max(108, Math.min(142, screenH * 0.19));
    const availBoardH = Math.max(200, screenH - topPad - trayH - bottomPad);
    const availBoardW = Math.max(200, screenW - (isPhone ? 24 : 32));
    const boardPixel = Math.min(availBoardH, availBoardW, 560);
    cellSize = Math.floor(boardPixel / GRID_SIZE);
    const actualBoard = cellSize * GRID_SIZE;
    boardX = Math.floor((screenW - actualBoard) / 2);
    boardY = Math.floor(topPad + (availBoardH - actualBoard) * (isPhone ? 0.25 : 0.35));

    trayY = boardY + actualBoard + (isPhone ? 14 : Math.max(18, Math.min(28, screenH * 0.032)));
    const totalTrayW = isPhone ? Math.max(240, screenW - 16) : Math.min(screenW - 24, Math.max(actualBoard + 26, 360));
    traySlotW = totalTrayW / 3;
    trayStartX = Math.floor((screenW - totalTrayW) / 2);
  };
  computeLayout();
  window.addEventListener('resize', computeLayout);

  // Game State
  let mode: 'menu' | 'playing' | 'gameover' = 'menu';
  let grid: (ColorStyle | null)[][] = [];
  let tray: TrayPiece[] = [];
  let score = 0;
  let runStars = 0;
  let runStartRecord = highScore;
  let combo = 0; // 0..6 (displays KOMBO-1 .. KOMBO-6!)
  let bestCombo = 0;
  let draggingIdx: number | null = null;
  let dragX = 0;
  let dragY = 0;
  const particles: FxParticle[] = [];
  const blastBanners: BlastBanner[] = [];
  const clearFlashes: { isRow: boolean; idx: number; life: number; maxLife: number; color: string }[] = [];
  const cellPops: { r: number; c: number; life: number }[] = [];
  let boardShake = 0;

  const canPlace = (shape: ShapeDef, row: number, col: number): boolean => {
    for (const [dr, dc] of shape.cells) {
      const r = row + dr;
      const c = col + dc;
      if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return false;
      if (grid[r][c] !== null) return false;
    }
    return true;
  };

  const shapeFitsAnywhere = (shape: ShapeDef): boolean => {
    for (let r = 0; r <= GRID_SIZE - shape.rows; r++) {
      for (let c = 0; c <= GRID_SIZE - shape.cols; c++) {
        if (canPlace(shape, r, c)) return true;
      }
    }
    return false;
  };

  const anyTrayPieceFits = (): boolean => {
    for (const p of tray) {
      if (!p.used && shapeFitsAnywhere(p.shape)) return true;
    }
    return false;
  };

  const randomColor = (): ColorStyle => COLORS[Math.floor(Math.random() * COLORS.length)];

  // Difficulty pools:
  // 0..999 (Kolay): small & friendly shapes only (no 3x3, no 1x5, no giant L)
  // 1000..9999 (Orta): balanced mix with medium shapes (occasional big shape)
  // 10000..999,999,999 (Zor): mostly big & tricky shapes (still ensures 1 fits)
  // 1,000,000,000+ (İmkansız): giant shapes only (3x3, 1x5, 5x1, 2x3, 3x2, big L), no easy rescue!
  const ONE_BILLION = 1_000_000_000;
  const EASY_INDICES = [0, 1, 2, 3, 4, 9, 13, 14, 15, 16];
  const MEDIUM_INDICES = [0, 1, 2, 3, 4, 5, 6, 9, 11, 12, 13, 14, 15, 16, 21, 22, 23, 24];
  const HARD_INDICES = [5, 6, 7, 8, 9, 10, 11, 12, 17, 18, 19, 20, 21, 22, 23, 24];
  const IMPOSSIBLE_INDICES = [7, 8, 10, 11, 12, 17, 18, 19, 20];

  const pickShapeForScore = (currentScore: number): ShapeDef => {
    if (currentScore < 1000) {
      return SHAPES[EASY_INDICES[Math.floor(Math.random() * EASY_INDICES.length)]];
    }
    if (currentScore < 10000) {
      if (Math.random() < 0.1) {
        return SHAPES[Math.floor(Math.random() * SHAPES.length)];
      }
      return SHAPES[MEDIUM_INDICES[Math.floor(Math.random() * MEDIUM_INDICES.length)]];
    }
    if (currentScore < ONE_BILLION) {
      if (Math.random() < 0.2) {
        return SHAPES[Math.floor(Math.random() * SHAPES.length)];
      }
      return SHAPES[HARD_INDICES[Math.floor(Math.random() * HARD_INDICES.length)]];
    }
    return SHAPES[IMPOSSIBLE_INDICES[Math.floor(Math.random() * IMPOSSIBLE_INDICES.length)]];
  };

  const getActiveTheme = (): BoardThemeDef =>
    BOARD_THEMES.find((th) => th.id === save.selectedTheme) ?? DEFAULT_BOARD_THEME;

  const getLuckPct = (): number => {
    const thLuck = getActiveTheme().luckPct;
    const stLuck = BLOCK_STYLES.find((s) => s.id === save.selectedStyle)?.luckPct ?? 0;
    const anLuck = BLAST_ANIMS.find((a) => a.id === save.selectedAnim)?.luckPct ?? 0;
    return Math.min(100, thLuck + stLuck + anLuck);
  };

  const canCompleteAnyLine = (shape: ShapeDef): boolean => {
    for (let r = 0; r <= GRID_SIZE - shape.rows; r++) {
      for (let c = 0; c <= GRID_SIZE - shape.cols; c++) {
        if (!canPlace(shape, r, c)) continue;
        const preview = findClearPreview(shape, r, c);
        if (preview.rows.size > 0 || preview.cols.size > 0) return true;
      }
    }
    return false;
  };

  const refillTray = () => {
    const next: TrayPiece[] = [];
    const easyPool = EASY_INDICES.map((i) => SHAPES[i]);
    const luckPct = getLuckPct();
    const luckChance = luckPct / 100;

    for (let i = 0; i < 3; i++) {
      let shape: ShapeDef;
      if (luckChance >= 1) {
        // 100% Şans: always give a super friendly fitting piece, favoring line-clearing pieces!
        const fittingEasy = easyPool.filter((s) => shapeFitsAnywhere(s));
        const clearingEasy = fittingEasy.filter((s) => canCompleteAnyLine(s));
        const pool = clearingEasy.length > 0 ? clearingEasy : fittingEasy.length > 0 ? fittingEasy : easyPool;
        shape = pool[Math.floor(Math.random() * pool.length)];
      } else if (luckChance > 0 && Math.random() < luckChance) {
        // Market luck bonus: upgrade this slot to a friendly fitting piece!
        const fittingEasy = easyPool.filter((s) => shapeFitsAnywhere(s));
        shape =
          fittingEasy.length > 0
            ? fittingEasy[Math.floor(Math.random() * fittingEasy.length)]
            : easyPool[Math.floor(Math.random() * easyPool.length)];
      } else {
        shape = pickShapeForScore(score);
        // Keep 0-1000 extra friendly: try to give fitting easy pieces
        if (score < 1000 && !shapeFitsAnywhere(shape)) {
          const fittingEasy = easyPool.filter((s) => shapeFitsAnywhere(s));
          if (fittingEasy.length > 0) {
            shape = fittingEasy[Math.floor(Math.random() * fittingEasy.length)];
          }
        }
      }
      next.push({ shape, color: randomColor(), used: false });
    }
    // For Kolay / Orta / Zor OR when player has luck bonus, ensure at least 1 piece fits if possible.
    if ((score < ONE_BILLION || luckPct >= 20) && !next.some((p) => shapeFitsAnywhere(p.shape))) {
      const preferred =
        score < 1000 || luckPct >= 50
          ? easyPool
          : score < 10000
            ? MEDIUM_INDICES.map((i) => SHAPES[i])
            : HARD_INDICES.map((i) => SHAPES[i]);
      const fittingPreferred = preferred.filter((s) => shapeFitsAnywhere(s));
      const fittingAll = fittingPreferred.length > 0 ? fittingPreferred : SHAPES.filter((s) => shapeFitsAnywhere(s));
      if (fittingAll.length > 0) {
        next[0] = {
          shape: fittingAll[Math.floor(Math.random() * fittingAll.length)],
          color: randomColor(),
          used: false,
        };
      }
    }
    tray = next;
  };

  const langButtons: { code: FunBlockLang; el: HTMLButtonElement }[] = [];
  const buildLangButtons = (parent: HTMLElement) => {
    for (const [code, label] of [
      ['tr', 'TR'],
      ['en', 'EN'],
      ['au', 'AV'],
    ] as [FunBlockLang, string][]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fbl-lang-btn';
      b.textContent = label;
      b.addEventListener('click', () => {
        lang = code;
        persistSave();
        playNote(587.33, 0.08);
        syncHud();
      });
      parent.appendChild(b);
      langButtons.push({ code, el: b });
    }
  };
  buildLangButtons(menuLangWrap);

  const renderMarket = () => {
    const luckPct = getLuckPct();
    btnCornerMarket.innerHTML = `Market <span class="fbl-mkt-stars">(${save.stars}${iconStar(14)})</span>`;
    marketPanel.classList.toggle('hidden', !showMarket);
    startCard.classList.toggle('hidden', showMarket);
    if (!showMarket) return;

    marketTitle.innerHTML = `Fun-Block Marketi · ${save.stars} ${iconStar(15)} · <span class="fbl-luck-pill">Şans: %${luckPct}</span>`;
    marketBody.innerHTML = '';

    const themeSec = document.createElement('div');
    themeSec.className = 'fbl-market-sec';
    themeSec.textContent = 'Tahta Temaları (Şans Bonusu +%)';
    const themeGrid = document.createElement('div');
    themeGrid.className = 'fbl-market-grid';
    for (const th of BOARD_THEMES) {
      const owned = save.ownedThemes.includes(th.id);
      const selected = save.selectedTheme === th.id;
      const card = document.createElement('div');
      card.className = `fbl-market-card${selected ? ' selected' : ''}`;
      const sw = document.createElement('div');
      sw.className = 'fbl-theme-swatch';
      sw.style.background = th.swatch;
      sw.innerHTML = getThemeShapeSvg(th.id);
      const nm = document.createElement('div');
      nm.className = 'fbl-market-name';
      nm.textContent = th.name;
      const luck = document.createElement('div');
      luck.className = 'fbl-luck-tag';
      luck.textContent = `+${th.luckPct}% Şans`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fbl-market-buy active' : 'fbl-market-buy';
      if (selected) btn.textContent = 'Seçili';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.innerHTML = `${th.cost} ${iconStar(12)}`;
        btn.disabled = save.stars < th.cost;
      }
      btn.addEventListener('click', () => {
        if (owned) {
          save.selectedTheme = th.id;
          persistSave();
          playNote(523.25, 0.12);
          syncHud();
          return;
        }
        if (save.stars < th.cost) return;
        save.stars -= th.cost;
        save.ownedThemes.push(th.id);
        save.selectedTheme = th.id;
        persistSave();
        playNote(783.99, 0.2);
        syncHud();
      });
      card.append(sw, nm, luck, btn);
      themeGrid.appendChild(card);
    }

    const styleSec = document.createElement('div');
    styleSec.className = 'fbl-market-sec';
    styleSec.textContent = 'Blok Stilleri (Şans Bonusu +%)';
    const styleGrid = document.createElement('div');
    styleGrid.className = 'fbl-market-grid';
    for (const st of BLOCK_STYLES) {
      const owned = save.ownedStyles.includes(st.id);
      const selected = save.selectedStyle === st.id;
      const card = document.createElement('div');
      card.className = `fbl-market-card${selected ? ' selected' : ''}`;
      const ic = document.createElement('div');
      ic.className = 'fbl-style-preview';
      ic.innerHTML = getBlockStyleSvg(st.id);
      const nm = document.createElement('div');
      nm.className = 'fbl-market-name';
      nm.textContent = st.name;
      const luck = document.createElement('div');
      luck.className = 'fbl-luck-tag';
      luck.textContent = st.luckPct > 0 ? `+${st.luckPct}% Şans` : 'Başlangıç';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fbl-market-buy active' : 'fbl-market-buy';
      if (selected) btn.textContent = 'Seçili';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.innerHTML = `${st.cost} ${iconStar(12)}`;
        btn.disabled = save.stars < st.cost;
      }
      btn.addEventListener('click', () => {
        if (owned) {
          save.selectedStyle = st.id;
          persistSave();
          playNote(587.33, 0.12);
          syncHud();
          return;
        }
        if (save.stars < st.cost) return;
        save.stars -= st.cost;
        save.ownedStyles.push(st.id);
        save.selectedStyle = st.id;
        persistSave();
        playNote(880, 0.2);
        syncHud();
      });
      card.append(ic, nm, luck, btn);
      styleGrid.appendChild(card);
    }

    const animSec = document.createElement('div');
    animSec.className = 'fbl-market-sec';
    animSec.textContent = 'Blast Animasyonları (Şans Bonusu +%)';
    const animGrid = document.createElement('div');
    animGrid.className = 'fbl-market-grid';
    for (const an of BLAST_ANIMS) {
      const owned = save.ownedAnims.includes(an.id);
      const selected = save.selectedAnim === an.id;
      const card = document.createElement('div');
      card.className = `fbl-market-card${selected ? ' selected' : ''}`;
      const ic = document.createElement('div');
      ic.className = 'fbl-style-preview';
      ic.innerHTML = getBlastAnimSvg(an.id);
      const nm = document.createElement('div');
      nm.className = 'fbl-market-name';
      nm.textContent = an.name;
      const luck = document.createElement('div');
      luck.className = 'fbl-luck-tag';
      luck.textContent = an.luckPct > 0 ? `+${an.luckPct}% Şans` : 'Başlangıç';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fbl-market-buy active' : 'fbl-market-buy';
      if (selected) btn.textContent = 'Seçili';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.innerHTML = `${an.cost} ${iconStar(12)}`;
        btn.disabled = save.stars < an.cost;
      }
      btn.addEventListener('click', () => {
        if (owned) {
          save.selectedAnim = an.id;
          persistSave();
          playNote(659.25, 0.12);
          syncHud();
          return;
        }
        if (save.stars < an.cost) return;
        save.stars -= an.cost;
        save.ownedAnims.push(an.id);
        save.selectedAnim = an.id;
        persistSave();
        playNote(987.77, 0.22);
        syncHud();
      });
      card.append(ic, nm, luck, btn);
      animGrid.appendChild(card);
    }

    marketBody.append(animSec, animGrid, themeSec, themeGrid, styleSec, styleGrid);
  };

  const colorById = (id: string | null): ColorStyle | null =>
    id ? (COLORS.find((c) => c.id === id) ?? COLORS[0]) : null;

  const hasSavedRun = (): boolean => {
    const ag = save.activeGame;
    if (!ag) return false;
    return ag.score > 0 || ag.grid.some((row) => row.some((c) => c !== null));
  };

  const snapshotActiveGame = () => {
    if (grid.length !== GRID_SIZE || tray.length !== 3) return;
    save.activeGame = {
      score,
      runStars,
      runStartRecord,
      combo,
      bestCombo,
      grid: grid.map((row) => row.map((cell) => cell?.id ?? null)),
      tray: tray.map((p) => ({
        shapeIdx: Math.max(0, SHAPES.indexOf(p.shape)),
        colorId: p.color.id,
        used: p.used,
      })),
    };
    persistSave();
  };

  const clearActiveGame = () => {
    save.activeGame = null;
    persistSave();
  };

  const resumeSavedGame = (): boolean => {
    const ag = save.activeGame;
    if (!ag || ag.grid.length !== GRID_SIZE || ag.tray.length !== 3) return false;
    showMarket = false;
    grid = ag.grid.map((row) => row.map((id) => colorById(id)));
    tray = ag.tray.map((item) => ({
      shape: SHAPES[item.shapeIdx] ?? SHAPES[0],
      color: colorById(item.colorId) ?? COLORS[0],
      used: !!item.used,
    }));
    score = Number.isFinite(ag.score) && ag.score >= 0 ? Math.floor(ag.score) : 0;
    runStars = Number.isFinite(ag.runStars) && ag.runStars >= 0 ? Math.floor(ag.runStars) : 0;
    runStartRecord = Number.isFinite(ag.runStartRecord) ? Math.floor(ag.runStartRecord) : highScore;
    combo = Number.isFinite(ag.combo) ? Math.max(0, Math.min(6, Math.floor(ag.combo))) : 0;
    bestCombo = Number.isFinite(ag.bestCombo) ? Math.max(0, Math.min(6, Math.floor(ag.bestCombo))) : 0;
    draggingIdx = null;
    particles.length = 0;
    blastBanners.length = 0;
    clearFlashes.length = 0;
    cellPops.length = 0;
    boardShake = 0;
    mode = 'playing';
    playNote(587.33, 0.14);
    syncHud();
    return true;
  };

  const syncHud = () => {
    const t = FBL_TEXT[lang];
    const theme = getActiveTheme();
    stage.style.background = theme.stageBg;
    stage.classList.toggle('fbl-theme-light', theme.id === 'paper');
    topBar.classList.toggle('hidden', mode !== 'playing');
    cornerRecord.classList.toggle('hidden', mode !== 'playing');
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    endOverlay.classList.toggle('hidden', mode !== 'gameover');
    btnBackMenu.classList.toggle('hidden', mode !== 'playing');
    cornerStars.classList.toggle('hidden', mode !== 'playing');
    cornerStars.innerHTML =
      runStars > 0
        ? `${iconStar(16)} <span>${save.stars}</span> <span class="fbl-stars-run">(+${runStars})</span>`
        : `${iconStar(16)} <span>${save.stars}</span>`;

    const beatRecord = score > runStartRecord;
    const resumable = hasSavedRun();
    titleSub.textContent = t.sub;
    btnStart.textContent = resumable
      ? `${lang === 'tr' ? 'DEVAM ET' : 'CONTINUE'} · ${save.activeGame!.score}`
      : t.play;
    btnNewGame.classList.toggle('hidden', !resumable);
    btnNewGame.textContent = lang === 'tr' ? 'Yeni Oyun' : 'New Game';
    hintDiv.textContent = t.hint;
    endTitle.textContent = t.gameOver;
    btnRetry.textContent = t.retry;
    highBadge.innerHTML = `${iconCrown(24)} <span>${t.best}: ${highScore}</span>`;

    // Corner shows the last record; crown moves onto the live score once beaten!
    cornerRecordNum.textContent = `${runStartRecord}`;
    cornerCrown.classList.toggle('hidden', beatRecord);
    cornerRecord.classList.toggle('beaten', beatRecord);

    scoreCrown.classList.toggle('hidden', !beatRecord);
    liveScoreEl.classList.toggle('is-record', beatRecord);
    liveScoreEl.textContent = `${score}`;
    if (mode === 'gameover') {
      endSub.textContent = `${t.endScore}: ${score}  ·  ${t.endBestCombo}: ${t.comboWord}-${bestCombo}  ·  ${t.best}: ${highScore}`;
    }
    for (const item of langButtons) {
      item.el.classList.toggle('active', item.code === lang);
    }
    renderMarket();
  };

  const startGame = () => {
    showMarket = false;
    grid = Array.from({ length: GRID_SIZE }, () => Array<ColorStyle | null>(GRID_SIZE).fill(null));
    score = 0;
    runStars = 0;
    runStartRecord = highScore;
    combo = 0;
    bestCombo = 0;
    draggingIdx = null;
    particles.length = 0;
    blastBanners.length = 0;
    clearFlashes.length = 0;
    cellPops.length = 0;
    boardShake = 0;
    refillTray();
    mode = 'playing';
    snapshotActiveGame();
    playNote(523.25, 0.14);
    syncHud();
  };

  const getHoverAnchor = (idx: number, px: number, py: number): { row: number; col: number } | null => {
    const piece = tray[idx];
    if (!piece || piece.used) return null;
    // Slight upward offset while dragging so cursor/finger doesn't cover the block
    const liftY = py - 22;
    const pieceW = piece.shape.cols * cellSize;
    const pieceH = piece.shape.rows * cellSize;
    const topLeftX = px - pieceW / 2;
    const topLeftY = liftY - pieceH / 2;
    const col = Math.round((topLeftX - boardX) / cellSize);
    const row = Math.round((topLeftY - boardY) / cellSize);
    if (!canPlace(piece.shape, row, col)) return null;
    return { row, col };
  };

  const findClearPreview = (shape: ShapeDef, row: number, col: number): { rows: Set<number>; cols: Set<number> } => {
    const temp = new Set<string>();
    for (const [dr, dc] of shape.cells) {
      temp.add(`${row + dr},${col + dc}`);
    }
    const fullRows = new Set<number>();
    const fullCols = new Set<number>();
    for (let r = 0; r < GRID_SIZE; r++) {
      let ok = true;
      for (let c = 0; c < GRID_SIZE; c++) {
        if (grid[r][c] === null && !temp.has(`${r},${c}`)) {
          ok = false;
          break;
        }
      }
      if (ok) fullRows.add(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let ok = true;
      for (let r = 0; r < GRID_SIZE; r++) {
        if (grid[r][c] === null && !temp.has(`${r},${c}`)) {
          ok = false;
          break;
        }
      }
      if (ok) fullCols.add(c);
    }
    return { rows: fullRows, cols: fullCols };
  };

  const placePiece = (idx: number, row: number, col: number) => {
    const piece = tray[idx];
    if (!piece || piece.used || !canPlace(piece.shape, row, col)) return;

    for (const [dr, dc] of piece.shape.cells) {
      grid[row + dr][col + dc] = piece.color;
      cellPops.push({ r: row + dr, c: col + dc, life: 0.18 });
    }
    piece.used = true;
    score += piece.shape.cells.length * 10;

    // Check completed rows & columns
    const fullRows: number[] = [];
    const fullCols: number[] = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r].every((cell) => cell !== null)) fullRows.push(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let ok = true;
      for (let r = 0; r < GRID_SIZE; r++) {
        if (grid[r][c] === null) {
          ok = false;
          break;
        }
      }
      if (ok) fullCols.push(c);
    }

    const totalLines = fullRows.length + fullCols.length;
    if (totalLines > 0) {
      // Increment Kombo strictly within Kombo-1 .. Kombo-6!
      combo = Math.min(6, combo + totalLines);
      if (combo > bestCombo) bestCombo = combo;

      const activeAnim = save.selectedAnim;
      const flashColor =
        activeAnim === 'adminBlast'
          ? '#ef4444'
          : activeAnim === 'hackerBlast'
            ? '#22c55e'
            : activeAnim === 'neonTexture'
              ? '#22d3ee'
              : activeAnim === 'bonusFlash'
                ? '#facc15'
                : activeAnim === 'paintBrush'
                  ? '#f472b6'
                  : piece.color.light;

      const toClear = new Set<string>();
      for (const r of fullRows) {
        clearFlashes.push({ isRow: true, idx: r, life: 0.42, maxLife: 0.42, color: flashColor });
        for (let c = 0; c < GRID_SIZE; c++) toClear.add(`${r},${c}`);
      }
      for (const c of fullCols) {
        clearFlashes.push({ isRow: false, idx: c, life: 0.42, maxLife: 0.42, color: flashColor });
        for (let r = 0; r < GRID_SIZE; r++) toClear.add(`${r},${c}`);
      }
      boardShake = Math.min(9, 3 + totalLines * 2.2);

      const paintPalette = ['#f43f5e', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#fb923c'];
      const neonPalette = ['#22d3ee', '#f472b6', '#a3e635', '#818cf8'];

      for (const key of toClear) {
        const [rStr, cStr] = key.split(',');
        const r = Number(rStr);
        const c = Number(cStr);
        const colStyle = grid[r][c];
        grid[r][c] = null;
        const cx = boardX + (c + 0.5) * cellSize;
        const cy = boardY + (r + 0.5) * cellSize;

        if (activeAnim === 'paintBrush') {
          for (let k = 0; k < 4; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 60 + Math.random() * 170;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 65,
              size: 6 + Math.random() * 7,
              color: paintPalette[(r + c + k) % paintPalette.length],
              life: 0.85,
              maxLife: 0.85,
              kind: 'paint',
            });
          }
        } else if (activeAnim === 'neonTexture') {
          particles.push({
            x: cx,
            y: cy,
            vx: 0,
            vy: 0,
            size: cellSize * 0.45,
            color: neonPalette[(r + c) % neonPalette.length],
            life: 0.48,
            maxLife: 0.48,
            kind: 'ring',
          });
          for (let k = 0; k < 3; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 120 + Math.random() * 190;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              size: 4 + Math.random() * 3,
              color: neonPalette[(r + k) % neonPalette.length],
              life: 0.55,
              maxLife: 0.55,
              kind: 'square',
            });
          }
        } else if (activeAnim === 'mcDiamonds') {
          const dropCount = Math.random() < 0.6 ? 2 : 1;
          for (let k = 0; k < dropCount; k++) {
            particles.push({
              x: cx + (Math.random() - 0.5) * 14,
              y: cy + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 150,
              vy: -130 - Math.random() * 130,
              size: 16 + Math.random() * 8,
              color: '#22d3ee',
              life: 1.55,
              maxLife: 1.55,
              kind: 'diamond',
              rot: (Math.random() - 0.5) * 0.6,
              vRot: (Math.random() - 0.5) * 5,
            });
          }
        } else if (activeAnim === 'adminBlast') {
          for (let k = 0; k < 3; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 90 + Math.random() * 180;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 45,
              size: 5 + Math.random() * 5,
              color: k % 2 === 0 ? '#ef4444' : '#fde047',
              life: 0.72,
              maxLife: 0.72,
              kind: 'square',
            });
          }
        } else if (activeAnim === 'hackerBlast') {
          for (let k = 0; k < 2; k++) {
            particles.push({
              x: cx + (Math.random() - 0.5) * 16,
              y: cy,
              vx: (Math.random() - 0.5) * 90,
              vy: -40 + Math.random() * 120,
              size: 13 + Math.random() * 4,
              color: k === 0 ? '#4ade80' : '#22c55e',
              life: 0.95,
              maxLife: 0.95,
              kind: 'code',
              text: Math.random() < 0.5 ? '01' : '10',
            });
          }
        } else if (activeAnim === 'bonusFlash') {
          for (let k = 0; k < 2; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 85 + Math.random() * 175;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 90,
              size: 10 + Math.random() * 7,
              color: k === 0 ? '#fde047' : '#f59e0b',
              life: 1.05,
              maxLife: 1.05,
              kind: 'star',
              rot: Math.random() * Math.PI,
              vRot: (Math.random() - 0.5) * 6,
            });
          }
        } else {
          for (let k = 0; k < 3; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 70 + Math.random() * 140;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 45,
              size: 5 + Math.random() * 4,
              color: colStyle?.main ?? '#fde047',
              life: 0.65,
              maxLife: 0.65,
            });
          }
        }
      }

      const bonus = totalLines * 100 * combo;
      score += bonus;
      const earnedStars = totalLines * combo;
      save.stars += earnedStars;
      runStars += earnedStars;
      awardDotStars(earnedStars);
      persistSave();

      const t = FBL_TEXT[lang];
      const comboColors = ['', '#38bdf8', '#4ade80', '#facc15', '#fb923c', '#f472b6', '#fde047'];
      const popupX = boardX + (GRID_SIZE * cellSize) / 2;
      const popupY = boardY + (GRID_SIZE * cellSize) * 0.45;
      if (activeAnim === 'adminBlast' || activeAnim === 'hackerBlast' || activeAnim === 'bonusFlash') {
        blastBanners.push({
          x: popupX,
          y: popupY,
          life: 1.25,
          maxLife: 1.25,
          kind: activeAnim,
        });
      }
      particles.push({
        x: popupX,
        y:
          activeAnim === 'adminBlast' || activeAnim === 'hackerBlast' || activeAnim === 'bonusFlash'
            ? popupY + 54
            : popupY,
        vx: 0,
        vy: -50,
        size: 28 + combo * 2,
        color: comboColors[combo] ?? '#fde047',
        life: 1.15,
        maxLife: 1.15,
        text: `${t.comboWord}-${combo}! +${bonus}`,
      });

      playNote(440 + combo * 85, 0.22);
    } else {
      combo = 0;
      playNote(349.23, 0.06);
    }

    if (score > highScore) {
      highScore = score;
      persistSave();
    }

    if (tray.every((p) => p.used)) {
      refillTray();
    }

    if (!anyTrayPieceFits()) {
      mode = 'gameover';
      clearActiveGame();
      playNote(220, 0.3);
    } else {
      snapshotActiveGame();
    }

    syncHud();
  };

  // Pointer (Mouse + Touch) Drag-and-Drop Handlers
  const getCanvasPos = (e: PointerEvent): { x: number; y: number } => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: PointerEvent) => {
    if (mode !== 'playing') return;
    const { x, y } = getCanvasPos(e);
    if (y >= trayY - 18) {
      const idx = Math.floor((x - trayStartX) / traySlotW);
      if (idx >= 0 && idx < 3 && tray[idx] && !tray[idx].used) {
        draggingIdx = idx;
        dragX = x;
        dragY = y;
        canvas.setPointerCapture(e.pointerId);
        playNote(493.88, 0.05);
      }
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (draggingIdx === null) return;
    const { x, y } = getCanvasPos(e);
    dragX = x;
    dragY = y;
  };

  const onPointerUp = (e: PointerEvent) => {
    if (draggingIdx === null) return;
    const idx = draggingIdx;
    const { x, y } = getCanvasPos(e);
    const anchor = getHoverAnchor(idx, x, y);
    draggingIdx = null;
    if (anchor) {
      placePiece(idx, anchor.row, anchor.col);
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', () => {
    draggingIdx = null;
  });

  btnStart.addEventListener('click', () => {
    if (!resumeSavedGame()) startGame();
  });
  btnNewGame.addEventListener('click', startGame);
  btnRetry.addEventListener('click', startGame);
  btnBackMenu.addEventListener('click', () => {
    if (mode === 'playing') snapshotActiveGame();
    draggingIdx = null;
    showMarket = false;
    mode = 'menu';
    playNote(440, 0.08);
    syncHud();
  });
  btnCornerMarket.addEventListener('click', () => {
    showMarket = !showMarket;
    playNote(523.25, 0.1);
    renderMarket();
  });
  btnCloseMarket.addEventListener('click', () => {
    showMarket = false;
    playNote(440, 0.08);
    renderMarket();
  });

  const drawGlossyBlock = (
    x: number,
    y: number,
    size: number,
    style: ColorStyle,
    alpha = 1,
    glow = false,
  ) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    const gap = Math.max(1.2, size * 0.032);
    const rad = Math.max(3, size * 0.1);
    const bx = x + gap;
    const by = y + gap;
    const bw = size - gap * 2;
    const bh = size - gap * 2;
    const bev = Math.max(3.2, bw * 0.165);

    if (glow || save.selectedStyle === 'neonGlow') {
      ctx.shadowColor = save.selectedStyle === 'neonGlow' ? style.main : '#fde047';
      ctx.shadowBlur = save.selectedStyle === 'neonGlow' ? 12 : 16;
    }

    // Base rounded square
    if (save.selectedStyle === 'rainbow') {
      const grad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      grad.addColorStop(0, '#f04256');
      grad.addColorStop(0.35, '#f7c522');
      grad.addColorStop(0.7, '#52cf3a');
      grad.addColorStop(1, '#1ecbe1');
      ctx.fillStyle = grad;
    } else if (save.selectedStyle === 'candy') {
      ctx.fillStyle = style.light;
    } else {
      ctx.fillStyle = style.main;
    }
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, save.selectedStyle === 'candy' ? rad * 2.1 : rad);
    ctx.fill();

    // Reset shadow for crisp internal 4-sided Block Blast! jewel bevels
    ctx.shadowBlur = 0;

    if (save.selectedStyle === 'candy') {
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      ctx.beginPath();
      ctx.roundRect(bx + bev * 0.6, by + bev * 0.45, bw - bev * 1.2, Math.max(4, bh * 0.28), rad * 1.4);
      ctx.fill();
      ctx.strokeStyle = style.dark;
      ctx.lineWidth = Math.max(1.4, size * 0.04);
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, rad * 2.1);
      ctx.stroke();
    } else {
      // Clip 4 bevel triangles to rounded outer shape
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, rad);
      ctx.clip();

      // Top bright bevel trapezoid
      ctx.fillStyle = style.light;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw - bev, by + bev);
      ctx.lineTo(bx + bev, by + bev);
      ctx.closePath();
      ctx.fill();

      // Left medium-bright bevel trapezoid
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bev, by + bev);
      ctx.lineTo(bx + bev, by + bh - bev);
      ctx.lineTo(bx, by + bh);
      ctx.closePath();
      ctx.fill();

      // Right medium-dark bevel trapezoid
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.beginPath();
      ctx.moveTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(bx + bw - bev, by + bh - bev);
      ctx.lineTo(bx + bw - bev, by + bev);
      ctx.closePath();
      ctx.fill();

      // Bottom deep shadow bevel trapezoid
      ctx.fillStyle = style.dark;
      ctx.beginPath();
      ctx.moveTo(bx, by + bh);
      ctx.lineTo(bx + bev, by + bh - bev);
      ctx.lineTo(bx + bw - bev, by + bh - bev);
      ctx.lineTo(bx + bw, by + bh);
      ctx.closePath();
      ctx.fill();

      // Crisp inner jewel face with subtle glossy top-to-bottom sheen
      const faceGrad = ctx.createLinearGradient(bx + bev, by + bev, bx + bev, by + bh - bev);
      faceGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
      faceGrad.addColorStop(0.45, 'rgba(255,255,255,0)');
      faceGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = faceGrad;
      ctx.fillRect(bx + bev, by + bev, bw - bev * 2, bh - bev * 2);

      // Tiny bright corner sparkle dot
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.beginPath();
      ctx.roundRect(bx + bev * 0.42, by + bev * 0.36, Math.max(2.4, bev * 0.72), Math.max(1.8, bev * 0.38), 2);
      ctx.fill();

      ctx.restore();

      // Crisp thin outer edge
      ctx.strokeStyle = 'rgba(10, 18, 48, 0.36)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, rad);
      ctx.stroke();
    }

    ctx.restore();
  };

  let rafId = 0;
  let lastTs = performance.now();

  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'diamond') {
        p.vy += 460 * dt;
        p.rot = (p.rot ?? 0) + (p.vRot ?? 0) * dt;
      } else if (p.kind === 'star' || p.kind === 'paint') {
        p.vy += 290 * dt;
        if (p.vRot) p.rot = (p.rot ?? 0) + p.vRot * dt;
      } else if (p.kind === 'ring') {
        p.size += 110 * dt;
      } else if (p.kind === 'code') {
        p.vy += 90 * dt;
      } else if (!p.text) {
        p.vy += 320 * dt;
      }
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = blastBanners.length - 1; i >= 0; i--) {
      blastBanners[i].life -= dt;
      if (blastBanners[i].life <= 0) blastBanners.splice(i, 1);
    }
    for (let i = clearFlashes.length - 1; i >= 0; i--) {
      clearFlashes[i].life -= dt;
      if (clearFlashes[i].life <= 0) clearFlashes.splice(i, 1);
    }
    for (let i = cellPops.length - 1; i >= 0; i--) {
      cellPops[i].life -= dt;
      if (cellPops[i].life <= 0) cellPops.splice(i, 1);
    }
    boardShake = Math.max(0, boardShake - dt * 28);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, screenW, screenH);

    // Draw custom themed background art behind the 8x8 board!
    const activeTheme = getActiveTheme();
    const tSec = ts / 1000;
    ctx.save();
    if (activeTheme.id === 'paper') {
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
      ctx.lineWidth = 1.5;
      for (let y = 32; y < screenH; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(screenW, y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(56, 0);
      ctx.lineTo(56, screenH);
      ctx.stroke();
    } else if (activeTheme.id === 'fancyPink') {
      // Custom canvas-drawn bows, flowers, hearts, 4-point sparkles & butterflies (no emojis!)
      for (let i = 0; i < 14; i++) {
        const ox = ((i * 173) % Math.max(200, screenW - 60)) + 30;
        const oy = ((i * 97 + Math.sin(tSec * 1.4 + i) * 14) % Math.max(200, screenH - 60)) + 30;
        const kind = i % 5;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.globalAlpha = 0.62;
        if (kind === 0) {
          // Ribbon bow
          ctx.fillStyle = '#fbcfe8';
          ctx.strokeStyle = '#9d174d';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-13, -8);
          ctx.quadraticCurveTo(-18, 0, -13, 8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(13, -8);
          ctx.quadraticCurveTo(18, 0, 13, 8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f472b6';
          ctx.beginPath();
          ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (kind === 1) {
          // 5-petal blossom
          ctx.fillStyle = '#fce7f3';
          for (let p = 0; p < 5; p++) {
            const ang = (p * Math.PI * 2) / 5 + tSec * 0.3;
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * 7.5, Math.sin(ang) * 7.5, 5.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 2) {
          // Heart shape
          ctx.fillStyle = '#fb7185';
          ctx.beginPath();
          ctx.moveTo(0, 9);
          ctx.bezierCurveTo(-14, 0, -14, -12, 0, -4);
          ctx.bezierCurveTo(14, -12, 14, 0, 0, 9);
          ctx.fill();
        } else if (kind === 3) {
          // 4-point sparkle
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(0, -12);
          ctx.quadraticCurveTo(1.5, -1.5, 12, 0);
          ctx.quadraticCurveTo(1.5, 1.5, 0, 12);
          ctx.quadraticCurveTo(-1.5, 1.5, -12, 0);
          ctx.quadraticCurveTo(-1.5, -1.5, 0, -12);
          ctx.fill();
        } else {
          // Butterfly silhouette
          const flap = 0.72 + Math.sin(tSec * 5 + i) * 0.25;
          ctx.fillStyle = '#f9a8d4';
          ctx.beginPath();
          ctx.ellipse(-7 * flap, -3, 7 * flap, 5.5, -0.4, 0, Math.PI * 2);
          ctx.ellipse(7 * flap, -3, 7 * flap, 5.5, 0.4, 0, Math.PI * 2);
          ctx.ellipse(-5 * flap, 5, 5 * flap, 4, 0.3, 0, Math.PI * 2);
          ctx.ellipse(5 * flap, 5, 5 * flap, 4, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#831843';
          ctx.fillRect(-1.2, -7, 2.4, 14);
        }
        ctx.restore();
      }
    } else if (activeTheme.id === 'goldYellow') {
      // Shimmering geometric gold diamond facets
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.24)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const gx = i % 2 === 0 ? 58 + (i % 4) * 16 : screenW - 58 - (i % 4) * 16;
        const gy = screenH * (0.2 + ((i * 0.19) % 0.65));
        const r = 18 + Math.sin(tSec * 2 + i) * 4;
        ctx.beginPath();
        ctx.moveTo(gx, gy - r);
        ctx.lineTo(gx + r * 0.85, gy);
        ctx.lineTo(gx, gy + r);
        ctx.lineTo(gx - r * 0.85, gy);
        ctx.closePath();
        ctx.stroke();
      }
    } else if (activeTheme.id === 'diamondBlue') {
      // Faceted floating cyan crystals
      for (let i = 0; i < 8; i++) {
        const dx = i % 2 === 0 ? 48 + (i % 3) * 24 : screenW - 48 - (i % 3) * 24;
        const dy = screenH * (0.18 + ((i * 0.17) % 0.68)) + Math.sin(tSec * 1.8 + i) * 8;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.fillStyle = 'rgba(165, 243, 252, 0.22)';
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-10, -14);
        ctx.lineTo(10, -14);
        ctx.lineTo(18, -3);
        ctx.lineTo(0, 16);
        ctx.lineTo(-18, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (activeTheme.id === 'amethystPurple') {
      // Sharp angular amethyst crystal shards on left & right sides
      const drawCluster = (cx: number, cy: number, flip: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(flip, 1);
        ctx.fillStyle = 'rgba(216, 180, 254, 0.26)';
        ctx.strokeStyle = 'rgba(233, 213, 255, 0.52)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, 24);
        ctx.lineTo(-14, -18);
        ctx.lineTo(2, -34);
        ctx.lineTo(18, -10);
        ctx.lineTo(12, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(14, 24);
        ctx.lineTo(26, -12);
        ctx.lineTo(36, 4);
        ctx.lineTo(26, 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawCluster(36, screenH * 0.42, 1);
      drawCluster(screenW - 36, screenH * 0.42, -1);
    } else if (activeTheme.id === 'minecraft') {
      // Pixel clouds + blocky Minecraft tree on sides
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(40 + ((tSec * 16) % (screenW + 120)) - 60, 48, 92, 22);
      ctx.fillRect(260 + ((tSec * 11) % (screenW + 120)) - 60, 86, 74, 18);
      // Left blocky tree
      ctx.fillStyle = '#78350f';
      ctx.fillRect(36, screenH * 0.44, 24, 96);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(12, screenH * 0.32, 72, 66);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(24, screenH * 0.27, 48, 28);
      // Right blocky Creeper face pixel art
      const rx = screenW - 92;
      const ry = screenH * 0.36;
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(rx, ry, 64, 64);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(rx + 10, ry + 14, 14, 14);
      ctx.fillRect(rx + 40, ry + 14, 14, 14);
      ctx.fillRect(rx + 24, ry + 28, 16, 18);
      ctx.fillRect(rx + 16, ry + 38, 10, 18);
      ctx.fillRect(rx + 38, ry + 38, 10, 18);
    } else if (activeTheme.id === 'roblox') {
      // Classic Roblox studs pattern + tilted red square emblem
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      for (let x = 22; x < screenW; x += 48) {
        for (let y = 22; y < screenH; y += 48) {
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.save();
      ctx.translate(64, screenH * 0.42);
      ctx.rotate(-0.28);
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.fillRect(-30, -30, 60, 60);
      ctx.strokeRect(-30, -30, 60, 60);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();
    } else if (activeTheme.id === 'adminPlan') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.14)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x < screenW; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, screenH);
        ctx.stroke();
      }
      // Left vector crown + ADMIN label
      ctx.save();
      ctx.translate(64, screenH * 0.34);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.34)';
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, 14);
      ctx.lineTo(-26, -10);
      ctx.lineTo(-10, 0);
      ctx.lineTo(0, -18);
      ctx.lineTo(10, 0);
      ctx.lineTo(26, -10);
      ctx.lineTo(24, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.font = '900 18px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('ADMIN', 0, 38);
      ctx.restore();

      // Right vector shield + ADMIN label
      ctx.save();
      ctx.translate(screenW - 64, screenH * 0.34);
      ctx.fillStyle = 'rgba(220, 38, 38, 0.34)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(22, -14);
      ctx.lineTo(22, 4);
      ctx.quadraticCurveTo(22, 20, 0, 28);
      ctx.quadraticCurveTo(-22, 20, -22, 4);
      ctx.lineTo(-22, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.58)';
      ctx.font = '900 18px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('ADMIN', 0, 50);
      ctx.restore();
    } else if (activeTheme.id === 'hackerPlan') {
      ctx.font = '900 16px monospace';
      ctx.fillStyle = 'rgba(34, 197, 94, 0.38)';
      for (let col = 0; col < Math.ceil(screenW / 32); col++) {
        const cx = col * 32 + 8;
        const cy = ((tSec * (70 + (col % 4) * 28) + col * 63) % (screenH + 80)) - 40;
        ctx.fillText(col % 2 === 0 ? '01' : '10', cx, cy);
        ctx.fillText(col % 3 === 0 ? '11' : '00', cx, (cy + 160) % screenH);
      }
    } else if (activeTheme.id === 'bonusBossPlan') {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.2)';
      ctx.lineWidth = 3;
      const pulse = 180 + Math.sin(tSec * 2.6) * 25;
      ctx.beginPath();
      ctx.arc(screenW / 2, screenH / 2, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(screenW / 2, screenH / 2, pulse + 65, 0, Math.PI * 2);
      ctx.stroke();
      // Left horned geometric Boss emblem
      ctx.save();
      ctx.translate(64, screenH * 0.36);
      ctx.fillStyle = 'rgba(126, 34, 206, 0.65)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-22, -8);
      ctx.lineTo(-28, -28);
      ctx.lineTo(-10, -16);
      ctx.lineTo(10, -16);
      ctx.lineTo(28, -28);
      ctx.lineTo(22, -8);
      ctx.lineTo(26, 16);
      ctx.lineTo(0, 26);
      ctx.lineTo(-26, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-16, -2);
      ctx.lineTo(-4, 3);
      ctx.lineTo(-14, 7);
      ctx.closePath();
      ctx.moveTo(16, -2);
      ctx.lineTo(4, 3);
      ctx.lineTo(14, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Right geometric Crown emblem
      ctx.save();
      ctx.translate(screenW - 64, screenH * 0.36);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-24, 16);
      ctx.lineTo(-26, -12);
      ctx.lineTo(-10, 0);
      ctx.lineTo(0, -20);
      ctx.lineTo(10, 0);
      ctx.lineTo(26, -12);
      ctx.lineTo(24, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Subtle micro screen-shake on row/column clears
    const shakeX = boardShake > 0 ? (Math.random() - 0.5) * boardShake * 1.4 : 0;
    const shakeY = boardShake > 0 ? (Math.random() - 0.5) * boardShake * 1.4 : 0;

    // Draw 8x8 Board Frame (authentic Block Blast! deep royal inset frame)
    ctx.save();
    ctx.translate(shakeX, shakeY);
    const boardPixel = cellSize * GRID_SIZE;
    const framePad = Math.max(7, Math.round(cellSize * 0.14));
    ctx.save();
    ctx.shadowColor = 'rgba(10, 20, 60, 0.45)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = activeTheme.boardFill;
    ctx.beginPath();
    ctx.roundRect(boardX - framePad, boardY - framePad, boardPixel + framePad * 2, boardPixel + framePad * 2, 14);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = activeTheme.id === 'default' ? 'rgba(129, 168, 255, 0.28)' : activeTheme.boardStroke;
    ctx.lineWidth = activeTheme.id === 'default' ? 2.5 : 3.5;
    ctx.beginPath();
    ctx.roundRect(boardX - framePad, boardY - framePad, boardPixel + framePad * 2, boardPixel + framePad * 2, 14);
    ctx.stroke();

    // Compute live hover placement & clear preview while dragging
    const hoverAnchor = draggingIdx !== null ? getHoverAnchor(draggingIdx, dragX, dragY) : null;
    const clearPreview =
      draggingIdx !== null && hoverAnchor
        ? findClearPreview(tray[draggingIdx].shape, hoverAnchor.row, hoverAnchor.col)
        : { rows: new Set<number>(), cols: new Set<number>() };

    // On start screen, render a decorative colorful Block Blast! sample mosaic inside the board
    const menuDemoCells: [number, number, number][] = [
      [0, 1, 0], [0, 2, 0], [1, 2, 0], [1, 3, 1], [1, 4, 1], [1, 5, 1],
      [2, 5, 2], [2, 6, 2], [3, 1, 3], [3, 2, 3], [4, 1, 3], [4, 2, 3],
      [3, 5, 4], [4, 5, 4], [4, 6, 4], [5, 0, 5], [5, 1, 5], [5, 2, 5],
      [6, 3, 6], [6, 4, 6], [6, 5, 6], [7, 4, 1], [7, 5, 2], [7, 6, 4],
    ];
    const isMenuDemo = mode === 'menu';

    // Draw empty cells & filled cells
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cx = boardX + c * cellSize;
        const cy = boardY + r * cellSize;
        const willClear = clearPreview.rows.has(r) || clearPreview.cols.has(c);

        const cellGap = Math.max(1.2, cellSize * 0.03);
        ctx.fillStyle = willClear ? 'rgba(254, 240, 138, 0.28)' : activeTheme.cellFill;
        ctx.beginPath();
        ctx.roundRect(cx + cellGap, cy + cellGap, cellSize - cellGap * 2, cellSize - cellGap * 2, 4);
        ctx.fill();

        const filled = isMenuDemo ? null : grid[r]?.[c];
        if (filled) {
          const pop = cellPops.find((cp) => cp.r === r && cp.c === c);
          if (pop) {
            const s = 1 + Math.sin((pop.life / 0.18) * Math.PI) * 0.12;
            ctx.save();
            ctx.translate(cx + cellSize / 2, cy + cellSize / 2);
            ctx.scale(s, s);
            drawGlossyBlock(-cellSize / 2, -cellSize / 2, cellSize, filled, 1, willClear);
            ctx.restore();
          } else {
            drawGlossyBlock(cx, cy, cellSize, filled, 1, willClear);
          }
        }
      }
    }

    if (isMenuDemo) {
      for (const [r, c, colorIdx] of menuDemoCells) {
        drawGlossyBlock(boardX + c * cellSize, boardY + r * cellSize, cellSize, COLORS[colorIdx % COLORS.length], 0.92);
      }
    }

    // Glowing white/gold line flash on cleared rows & columns!
    for (const fl of clearFlashes) {
      const a = Math.max(0, fl.life / fl.maxLife);
      ctx.save();
      ctx.globalAlpha = a * 0.85;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = fl.color;
      ctx.shadowBlur = 18;
      if (fl.isRow) {
        ctx.beginPath();
        ctx.roundRect(boardX, boardY + fl.idx * cellSize + 2, boardPixel, cellSize - 4, 8);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(boardX + fl.idx * cellSize + 2, boardY, cellSize - 4, boardPixel, 8);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw ghost snap preview on board
    if (draggingIdx !== null && hoverAnchor) {
      const piece = tray[draggingIdx];
      for (const [dr, dc] of piece.shape.cells) {
        drawGlossyBlock(
          boardX + (hoverAnchor.col + dc) * cellSize,
          boardY + (hoverAnchor.row + dr) * cellSize,
          cellSize,
          piece.color,
          0.42,
          true,
        );
      }
    }
    ctx.restore(); // end shake translate

    // Draw 3-piece Bottom Tray (authentic Block Blast!: clean floating pieces, NO boxy frames!)
    const isPhoneView = screenW < 540;
    const trayCell = isPhoneView
      ? Math.min(20, Math.floor(cellSize * 0.5))
      : Math.min(27, Math.floor(cellSize * 0.56));
    const trayCenterOffset = isPhoneView ? 44 : 54;
    const menuDemoTray: TrayPiece[] = isMenuDemo
      ? [
          { shape: SHAPES[9], color: COLORS[3], used: false },
          { shape: SHAPES[17], color: COLORS[4], used: false },
          { shape: SHAPES[3], color: COLORS[0], used: false },
        ]
      : tray;
    for (let i = 0; i < 3; i++) {
      const slotX = trayStartX + i * traySlotW;
      const slotCenterX = slotX + traySlotW / 2;
      const slotCenterY = trayY + trayCenterOffset;

      const piece = menuDemoTray[i];
      if (!piece || piece.used || (!isMenuDemo && draggingIdx === i)) continue;
      const pw = piece.shape.cols * trayCell;
      const ph = piece.shape.rows * trayCell;
      const ox = slotCenterX - pw / 2;
      const oy = slotCenterY - ph / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(10, 20, 60, 0.34)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      for (const [dr, dc] of piece.shape.cells) {
        drawGlossyBlock(ox + dc * trayCell, oy + dr * trayCell, trayCell, piece.color, isMenuDemo ? 0.92 : 1);
      }
      ctx.restore();
    }

    // Draw actively dragged piece following the mouse/finger at full board size!
    if (draggingIdx !== null && tray[draggingIdx]) {
      const piece = tray[draggingIdx];
      const pw = piece.shape.cols * cellSize;
      const ph = piece.shape.rows * cellSize;
      const ox = dragX - pw / 2;
      const oy = dragY - 22 - ph / 2;
      for (const [dr, dc] of piece.shape.cells) {
        drawGlossyBlock(ox + dc * cellSize, oy + dr * cellSize, cellSize, piece.color, 0.96, true);
      }
    }

    // Draw shatter particles, Minecraft diamonds, paint drops, neon rings & Kombo popups
    for (const p of particles) {
      ctx.save();
      const frac = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.globalAlpha = p.kind === 'diamond' ? Math.min(1, frac * 1.4) : frac;
      if (p.kind === 'diamond') {
        // Hand-drawn Minecraft cyan diamond tumbling down!
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot ?? 0);
        const s = p.size * 0.5;
        ctx.fillStyle = '#0e7490';
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.85, -s * 0.2);
        ctx.lineTo(s * 0.55, s * 0.85);
        ctx.lineTo(-s * 0.55, s * 0.85);
        ctx.lineTo(-s * 0.85, -s * 0.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.8);
        ctx.lineTo(s * 0.65, -s * 0.15);
        ctx.lineTo(s * 0.4, s * 0.68);
        ctx.lineTo(-s * 0.4, s * 0.68);
        ctx.lineTo(-s * 0.65, -s * 0.15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#a5f3fc';
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.58);
        ctx.lineTo(s * 0.42, -s * 0.12);
        ctx.lineTo(0, s * 0.42);
        ctx.lineTo(-s * 0.42, -s * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-s * 0.22, -s * 0.36, s * 0.26, s * 0.26);
      } else if (p.kind === 'paint') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(p.x - p.size * 0.16, p.y - p.size * 0.18, p.size * 0.18, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 4 * frac + 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'star') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot ?? 0);
        const outer = p.size * 0.58;
        const inner = outer * 0.45;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const r = k % 2 === 0 ? outer : inner;
          const a = (k * Math.PI) / 5 - Math.PI / 2;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === 'code' && p.text) {
        ctx.font = `900 ${p.size}px monospace`;
        ctx.textAlign = 'center';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur = 8;
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else if (p.text) {
        ctx.font = `900 ${p.size}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 6;
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size, 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw double-underlined stamp banners for Admin Blast!, Hacker Blast & Bonus Flaş!
    for (const b of blastBanners) {
      const progress = 1 - b.life / b.maxLife;
      const alpha = progress < 0.7 ? 1 : Math.max(0, (1 - progress) / 0.3);
      const scale = progress < 0.16 ? 0.55 + (progress / 0.16) * 0.58 : progress < 0.28 ? 1.13 - ((progress - 0.16) / 0.12) * 0.13 : 1;
      const riseY = b.y - progress * 24;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(b.x, riseY);
      ctx.rotate(-0.14);
      ctx.scale(scale, scale);

      const isMobile = screenW < 540;
      if (b.kind === 'adminBlast') {
        const fs = isMobile ? 42 : 58;
        ctx.font = `900 italic ${fs}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 18;
        ctx.strokeStyle = '#450a0a';
        ctx.lineWidth = 8;
        ctx.strokeText('ADMIN', 0, -4);
        ctx.fillStyle = '#ef4444';
        ctx.fillText('ADMIN', 0, -4);
        // Two bold underline strokes (100-stamp style!)
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#450a0a';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(-fs * 1.45, fs * 0.42);
        ctx.lineTo(fs * 1.45, fs * 0.34);
        ctx.moveTo(-fs * 1.2, fs * 0.68);
        ctx.lineTo(fs * 1.2, fs * 0.6);
        ctx.stroke();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(-fs * 1.45, fs * 0.42);
        ctx.lineTo(fs * 1.45, fs * 0.34);
        ctx.moveTo(-fs * 1.2, fs * 0.68);
        ctx.lineTo(fs * 1.2, fs * 0.6);
        ctx.stroke();
      } else if (b.kind === 'hackerBlast') {
        const fs = isMobile ? 38 : 54;
        ctx.font = `900 italic ${fs}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur = 18;
        ctx.strokeStyle = '#052e16';
        ctx.lineWidth = 8;
        ctx.strokeText('HACKER', 0, -4);
        ctx.fillStyle = '#22c55e';
        ctx.fillText('HACKER', 0, -4);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#052e16';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(-fs * 1.65, fs * 0.42);
        ctx.lineTo(fs * 1.65, fs * 0.34);
        ctx.moveTo(-fs * 1.38, fs * 0.68);
        ctx.lineTo(fs * 1.38, fs * 0.6);
        ctx.stroke();
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(-fs * 1.65, fs * 0.42);
        ctx.lineTo(fs * 1.65, fs * 0.34);
        ctx.moveTo(-fs * 1.38, fs * 0.68);
        ctx.lineTo(fs * 1.38, fs * 0.6);
        ctx.stroke();
      } else {
        // bonusFlash: Golden star + BONUS COMBO + two bold golden underlines!
        const fs = isMobile ? 30 : 42;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 20;
        // Golden star right above the banner
        const sy = -fs * 0.92;
        const outer = isMobile ? 16 : 22;
        const inner = outer * 0.44;
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const r = k % 2 === 0 ? outer : inner;
          const a = (k * Math.PI) / 5 - Math.PI / 2;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, sy + Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, sy + Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.font = `900 italic ${fs}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 7;
        ctx.strokeText('BONUS COMBO', 0, -2);
        ctx.fillStyle = '#fef08a';
        ctx.fillText('BONUS COMBO', 0, -2);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-fs * 2.45, fs * 0.48);
        ctx.lineTo(fs * 2.45, fs * 0.4);
        ctx.moveTo(-fs * 2.05, fs * 0.78);
        ctx.lineTo(fs * 2.05, fs * 0.7);
        ctx.stroke();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-fs * 2.45, fs * 0.48);
        ctx.lineTo(fs * 2.45, fs * 0.4);
        ctx.moveTo(-fs * 2.05, fs * 0.78);
        ctx.lineTo(fs * 2.05, fs * 0.7);
        ctx.stroke();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    if (mode === 'playing') snapshotActiveGame();
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', computeLayout);
    stage.remove();
  };
}
