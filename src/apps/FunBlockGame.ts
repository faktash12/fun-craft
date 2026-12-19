import { iconStar } from './customIcons';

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
}

const GRID_SIZE = 8;
const SAVE_KEY = 'funblock_save_v1';

const COLORS: ColorStyle[] = [
  { id: 'cyan', main: '#38bdf8', light: '#bae6fd', dark: '#0284c7' },
  { id: 'yellow', main: '#facc15', light: '#fef08a', dark: '#ca8a04' },
  { id: 'purple', main: '#a855f7', light: '#e9d5ff', dark: '#7e22ce' },
  { id: 'green', main: '#22c55e', light: '#bbf7d0', dark: '#15803d' },
  { id: 'orange', main: '#f97316', light: '#fed7aa', dark: '#c2410c' },
  { id: 'red', main: '#f43f5e', light: '#fecdd3', dark: '#be123c' },
  { id: 'blue', main: '#3b82f6', light: '#bfdbfe', dark: '#1d4ed8' },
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

interface BoardThemeDef {
  id: BoardThemeId;
  name: string;
  cost: number;
  stageBg: string;
  boardFill: string;
  boardStroke: string;
  cellFill: string;
  swatch: string;
}

interface BlockStyleDef {
  id: BlockStyleId;
  name: string;
  cost: number;
}

interface FunBlockSave {
  highScore: number;
  lang: FunBlockLang;
  stars: number;
  ownedThemes: BoardThemeId[];
  selectedTheme: BoardThemeId;
  ownedStyles: BlockStyleId[];
  selectedStyle: BlockStyleId;
  paperPricedV2?: boolean;
}

const DEFAULT_BOARD_THEME: BoardThemeDef = {
  id: 'default',
  name: 'Standart',
  cost: 0,
  stageBg: 'radial-gradient(circle at 50% 15%, #1e40af 0%, #0f172a 65%, #020617 100%)',
  boardFill: '#0b1633',
  boardStroke: '#38bdf8',
  cellFill: 'rgba(30, 58, 138, 0.42)',
  swatch: 'linear-gradient(135deg, #2563eb, #0f172a)',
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
  },
];

const BLOCK_STYLES: BlockStyleDef[] = [
  { id: 'jewel', name: 'Parlak Taş', cost: 0 },
  { id: 'neonGlow', name: 'Neon Parıltı', cost: 8 },
  { id: 'candy', name: 'Şeker Blok', cost: 14 },
  { id: 'rainbow', name: 'Gökkuşağı', cost: 20 },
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

    return {
      highScore: Number.isFinite(val) && val > 0 ? Math.floor(val) : 0,
      lang,
      stars: Number.isFinite(starsVal) && starsVal > 0 ? Math.floor(starsVal) : 0,
      ownedThemes,
      selectedTheme,
      ownedStyles,
      selectedStyle,
      paperPricedV2: true,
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

  // Top Header Bar (clean: ONLY big Rekor!)
  const topBar = document.createElement('div');
  topBar.className = 'fbl-topbar';
  const pillHigh = document.createElement('div');
  pillHigh.className = 'fbl-pill fbl-high-pill';
  topBar.append(pillHigh);

  // Bottom "geri <" button (visible ONLY while playing, returns to Start Screen!)
  const btnBackMenu = document.createElement('button');
  btnBackMenu.type = 'button';
  btnBackMenu.className = 'fbl-back-btn hidden';
  btnBackMenu.textContent = 'geri <';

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
  startCard.className = 'fbl-card';
  const heroRow = document.createElement('div');
  heroRow.className = 'fbl-title-row';
  const logoImg = document.createElement('img');
  logoImg.src = './fun-ris-icon.svg';
  logoImg.alt = 'Fun-Block';
  logoImg.className = 'fbl-logo';
  const titleWrap = document.createElement('div');
  const titleH1 = document.createElement('h1');
  titleH1.className = 'fbl-title';
  titleH1.textContent = 'FUN-BLOCK';
  const titleSub = document.createElement('div');
  titleSub.className = 'fbl-sub';
  titleSub.textContent = 'Block Blast! Tarzı · Fareyle Sürükle, Patlat & Kombo Yap!';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(logoImg, titleWrap);

  const highBadge = document.createElement('div');
  highBadge.className = 'fbl-high-badge';
  const menuLangWrap = document.createElement('div');
  menuLangWrap.className = 'fbl-lang-group fbl-menu-lang';
  const btnStart = document.createElement('button');
  btnStart.type = 'button';
  btnStart.className = 'fbl-play-btn';
  const hintDiv = document.createElement('div');
  hintDiv.className = 'fbl-hint';
  startCard.append(heroRow, highBadge, menuLangWrap, btnStart, hintDiv);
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

  stage.append(topBar, canvas, btnBackMenu, startOverlay, endOverlay);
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

    const topPad = 62;
    const trayH = Math.max(106, Math.min(136, screenH * 0.2));
    const availBoardH = Math.max(260, screenH - topPad - trayH - 22);
    const availBoardW = Math.max(260, screenW - 28);
    const boardPixel = Math.min(availBoardH, availBoardW, 600);
    cellSize = Math.floor(boardPixel / GRID_SIZE);
    const actualBoard = cellSize * GRID_SIZE;
    boardX = Math.floor((screenW - actualBoard) / 2);
    boardY = Math.floor(topPad + (availBoardH - actualBoard) * 0.45);

    trayY = boardY + actualBoard + 16;
    const totalTrayW = Math.min(screenW - 24, Math.max(actualBoard + 20, 360));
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
  let combo = 0; // 0..6 (displays KOMBO-1 .. KOMBO-6!)
  let bestCombo = 0;
  let draggingIdx: number | null = null;
  let dragX = 0;
  let dragY = 0;
  const particles: FxParticle[] = [];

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

  const refillTray = () => {
    const next: TrayPiece[] = [];
    for (let i = 0; i < 3; i++) {
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      next.push({ shape, color: randomColor(), used: false });
    }
    // Be friendly: ensure at least 1 of the 3 pieces can fit on the current board if possible
    if (!next.some((p) => shapeFitsAnywhere(p.shape))) {
      const fitting = SHAPES.filter((s) => shapeFitsAnywhere(s));
      if (fitting.length > 0) {
        next[0] = {
          shape: fitting[Math.floor(Math.random() * fitting.length)],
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

  const getActiveTheme = (): BoardThemeDef =>
    BOARD_THEMES.find((th) => th.id === save.selectedTheme) ?? DEFAULT_BOARD_THEME;

  const renderMarket = () => {
    btnCornerMarket.innerHTML = `Market (${save.stars} ${iconStar(14)})`;
    marketPanel.classList.toggle('hidden', !showMarket);
    startCard.classList.toggle('hidden', showMarket);
    if (!showMarket) return;

    marketTitle.innerHTML = `Fun-Block Marketi · ${save.stars} ${iconStar(15)}`;
    marketBody.innerHTML = '';

    const themeSec = document.createElement('div');
    themeSec.className = 'fbl-market-sec';
    themeSec.textContent = 'Tahta Temaları';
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
      card.append(sw, nm, btn);
      themeGrid.appendChild(card);
    }

    const styleSec = document.createElement('div');
    styleSec.className = 'fbl-market-sec';
    styleSec.textContent = 'Blok Stilleri';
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
      card.append(ic, nm, btn);
      styleGrid.appendChild(card);
    }

    marketBody.append(themeSec, themeGrid, styleSec, styleGrid);
  };

  const syncHud = () => {
    const t = FBL_TEXT[lang];
    stage.style.background = getActiveTheme().stageBg;
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    endOverlay.classList.toggle('hidden', mode !== 'gameover');
    btnBackMenu.classList.toggle('hidden', mode !== 'playing');

    titleSub.textContent = t.sub;
    btnStart.textContent = t.play;
    hintDiv.textContent = t.hint;
    endTitle.textContent = t.gameOver;
    btnRetry.textContent = t.retry;
    highBadge.textContent = `${t.highBadge}: ${highScore}`;
    pillHigh.textContent = `${t.best}: ${highScore}`;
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
    combo = 0;
    bestCombo = 0;
    draggingIdx = null;
    particles.length = 0;
    refillTray();
    mode = 'playing';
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

      const toClear = new Set<string>();
      for (const r of fullRows) {
        for (let c = 0; c < GRID_SIZE; c++) toClear.add(`${r},${c}`);
      }
      for (const c of fullCols) {
        for (let r = 0; r < GRID_SIZE; r++) toClear.add(`${r},${c}`);
      }

      for (const key of toClear) {
        const [rStr, cStr] = key.split(',');
        const r = Number(rStr);
        const c = Number(cStr);
        const colStyle = grid[r][c];
        grid[r][c] = null;
        const cx = boardX + (c + 0.5) * cellSize;
        const cy = boardY + (r + 0.5) * cellSize;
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

      const bonus = totalLines * 100 * combo;
      score += bonus;
      save.stars += totalLines * combo;
      persistSave();

      const t = FBL_TEXT[lang];
      const comboColors = ['', '#38bdf8', '#4ade80', '#facc15', '#fb923c', '#f472b6', '#fde047'];
      const popupX = boardX + (GRID_SIZE * cellSize) / 2;
      const popupY = boardY + (GRID_SIZE * cellSize) * 0.45;
      particles.push({
        x: popupX,
        y: popupY,
        vx: 0,
        vy: -54,
        size: 30 + combo * 2,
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
      playNote(220, 0.3);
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

  btnStart.addEventListener('click', startGame);
  btnRetry.addEventListener('click', startGame);
  btnBackMenu.addEventListener('click', () => {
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
    const pad = Math.max(1.5, size * 0.05);
    const rad = Math.max(4, size * 0.16);
    const bx = x + pad;
    const by = y + pad;
    const bw = size - pad * 2;
    const bh = size - pad * 2;

    if (glow || save.selectedStyle === 'neonGlow') {
      ctx.shadowColor = save.selectedStyle === 'neonGlow' ? style.main : '#fde047';
      ctx.shadowBlur = save.selectedStyle === 'neonGlow' ? 12 : 14;
    }

    if (save.selectedStyle === 'rainbow') {
      const grad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      grad.addColorStop(0, '#f43f5e');
      grad.addColorStop(0.35, '#facc15');
      grad.addColorStop(0.7, '#22c55e');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
    } else if (save.selectedStyle === 'candy') {
      ctx.fillStyle = style.light;
    } else {
      ctx.fillStyle = style.main;
    }
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, save.selectedStyle === 'candy' ? rad * 1.5 : rad);
    ctx.fill();

    // Top-left glossy bevel
    ctx.fillStyle = style.light;
    ctx.beginPath();
    ctx.roundRect(bx + 2, by + 2, bw - 4, Math.max(3, bh * 0.22), rad * 0.6);
    ctx.fill();

    // Bottom-right dark bevel
    ctx.fillStyle = style.dark;
    ctx.fillRect(bx + 3, by + bh - Math.max(3, bh * 0.14), bw - 6, Math.max(2.5, bh * 0.12));

    // Crisp inner border
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, rad);
    ctx.stroke();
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
      if (!p.text) p.vy += 320 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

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

    // Draw 8x8 Board Frame (uses active Market Theme!)
    const boardPixel = cellSize * GRID_SIZE;
    ctx.fillStyle = activeTheme.boardFill;
    ctx.strokeStyle = activeTheme.boardStroke;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(boardX - 8, boardY - 8, boardPixel + 16, boardPixel + 16, 18);
    ctx.fill();
    ctx.stroke();

    // Compute live hover placement & clear preview while dragging
    const hoverAnchor = draggingIdx !== null ? getHoverAnchor(draggingIdx, dragX, dragY) : null;
    const clearPreview =
      draggingIdx !== null && hoverAnchor
        ? findClearPreview(tray[draggingIdx].shape, hoverAnchor.row, hoverAnchor.col)
        : { rows: new Set<number>(), cols: new Set<number>() };

    // Draw empty cells & filled cells
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cx = boardX + c * cellSize;
        const cy = boardY + r * cellSize;
        const willClear = clearPreview.rows.has(r) || clearPreview.cols.has(c);

        ctx.fillStyle = willClear ? 'rgba(250, 204, 21, 0.25)' : activeTheme.cellFill;
        ctx.beginPath();
        ctx.roundRect(cx + 2, cy + 2, cellSize - 4, cellSize - 4, 6);
        ctx.fill();

        const filled = grid[r]?.[c];
        if (filled) {
          drawGlossyBlock(cx, cy, cellSize, filled, 1, willClear);
        }
      }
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
          0.45,
          true,
        );
      }
    }

    // Draw 3-piece Bottom Tray
    const trayCell = Math.min(24, Math.floor(cellSize * 0.54));
    for (let i = 0; i < 3; i++) {
      const slotX = trayStartX + i * traySlotW;
      const slotCenterX = slotX + traySlotW / 2;
      const slotCenterY = trayY + 56;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(slotX + 6, trayY, traySlotW - 12, 112, 16);
      ctx.fill();
      ctx.stroke();

      const piece = tray[i];
      if (!piece || piece.used || draggingIdx === i) continue;
      const pw = piece.shape.cols * trayCell;
      const ph = piece.shape.rows * trayCell;
      const ox = slotCenterX - pw / 2;
      const oy = slotCenterY - ph / 2;
      for (const [dr, dc] of piece.shape.cells) {
        drawGlossyBlock(ox + dc * trayCell, oy + dr * trayCell, trayCell, piece.color);
      }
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

    // Draw shatter particles & Kombo-1..Kombo-6 celebratory popups
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      if (p.text) {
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

    rafId = requestAnimationFrame(loop);
  };

  syncHud();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', computeLayout);
    stage.remove();
  };
}
