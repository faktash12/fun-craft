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
type BoardThemeId = 'classic' | 'neon' | 'emerald' | 'sunset' | 'gold';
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
  icon: string;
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
}

const BOARD_THEMES: BoardThemeDef[] = [
  {
    id: 'classic',
    name: 'Klasik Mavi',
    cost: 0,
    stageBg: 'radial-gradient(circle at 50% 15%, #1e40af 0%, #0f172a 65%, #020617 100%)',
    boardFill: '#0b1633',
    boardStroke: '#38bdf8',
    cellFill: 'rgba(30, 58, 138, 0.42)',
    swatch: 'linear-gradient(135deg, #2563eb, #0f172a)',
  },
  {
    id: 'neon',
    name: 'Neon Mor',
    cost: 5,
    stageBg: 'radial-gradient(circle at 50% 15%, #6d28d9 0%, #1e1b4b 65%, #090d1f 100%)',
    boardFill: '#181036',
    boardStroke: '#c084fc',
    cellFill: 'rgba(109, 40, 217, 0.35)',
    swatch: 'linear-gradient(135deg, #a855f7, #312e81)',
  },
  {
    id: 'emerald',
    name: 'Zümrüt Orman',
    cost: 10,
    stageBg: 'radial-gradient(circle at 50% 15%, #047857 0%, #064e3b 65%, #022c22 100%)',
    boardFill: '#042f2e',
    boardStroke: '#34d399',
    cellFill: 'rgba(16, 185, 129, 0.25)',
    swatch: 'linear-gradient(135deg, #22c55e, #064e3b)',
  },
  {
    id: 'sunset',
    name: 'Gün Batımı',
    cost: 15,
    stageBg: 'radial-gradient(circle at 50% 15%, #c2410c 0%, #431407 65%, #1c0a04 100%)',
    boardFill: '#2a1208',
    boardStroke: '#fb923c',
    cellFill: 'rgba(234, 88, 12, 0.28)',
    swatch: 'linear-gradient(135deg, #f97316, #7c2d12)',
  },
  {
    id: 'gold',
    name: 'Altın Kraliyet',
    cost: 25,
    stageBg: 'radial-gradient(circle at 50% 15%, #a16207 0%, #422006 65%, #1c1002 100%)',
    boardFill: '#241604',
    boardStroke: '#fde047',
    cellFill: 'rgba(250, 204, 21, 0.2)',
    swatch: 'linear-gradient(135deg, #fde047, #a16207)',
  },
];

const BLOCK_STYLES: BlockStyleDef[] = [
  { id: 'jewel', name: 'Parlak Taş', icon: '💎', cost: 0 },
  { id: 'neonGlow', name: 'Neon Parıltı', icon: '⚡', cost: 8 },
  { id: 'candy', name: 'Şeker Blok', icon: '🍬', cost: 14 },
  { id: 'rainbow', name: 'Gökkuşağı', icon: '🌈', cost: 20 },
];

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
    play: '▶ OYNA',
    hint: 'Alttaki blokları fareyle tutup 8×8 tahtaya bırak · Satır/sütun doldurunca Kombo-1 → Kombo-6 kazan!',
    score: 'Skor',
    best: 'Rekor',
    highBadge: 'En Yüksek Skor',
    comboLabel: 'Kombo',
    comboWord: 'KOMBO',
    restart: '🔄 Baştan',
    gameOver: '💥 Yer Kalmadı!',
    retry: '🔄 Tekrar Oyna',
    endScore: 'Skorun',
    endBestCombo: 'En İyi Kombo',
  },
  en: {
    sub: 'Block Blast! Style · Drag, Blast & Build Combos!',
    play: '▶ PLAY',
    hint: 'Drag blocks from the bottom tray onto the 8×8 board · Clear rows or columns for Combo-1 → Combo-6!',
    score: 'Score',
    best: 'Best',
    highBadge: 'High Score',
    comboLabel: 'Combo',
    comboWord: 'COMBO',
    restart: '🔄 Restart',
    gameOver: '💥 No Space Left!',
    retry: '🔄 Play Again',
    endScore: 'Your Score',
    endBestCombo: 'Best Combo',
  },
  au: {
    sub: 'Block Blast! Mate · Drag, Smash & Score Ripper Combos!',
    play: '▶ PLAY MATE',
    hint: 'Drag blocks onto the 8×8 board · Clear rows or columns for Combo-1 → Combo-6!',
    score: 'Score',
    best: 'Top Score',
    highBadge: 'Ripper Record',
    comboLabel: 'Combo',
    comboWord: 'COMBO',
    restart: '🔄 Again',
    gameOver: '💥 Out of Room, Mate!',
    retry: '🔄 Go Again',
    endScore: 'Your Score',
    endBestCombo: 'Best Combo',
  },
};

function loadSave(): FunBlockSave {
  const fallback: FunBlockSave = {
    highScore: 0,
    lang: 'tr',
    stars: 0,
    ownedThemes: ['classic'],
    selectedTheme: 'classic',
    ownedStyles: ['jewel'],
    selectedStyle: 'jewel',
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<FunBlockSave>;
    const val = Number(parsed?.highScore ?? 0);
    const lang: FunBlockLang = parsed?.lang === 'en' || parsed?.lang === 'au' ? parsed.lang : 'tr';
    const starsVal = Number(parsed?.stars ?? 0);

    const validThemes = new Set<BoardThemeId>(BOARD_THEMES.map((t) => t.id));
    const ownedThemes = Array.isArray(parsed.ownedThemes)
      ? parsed.ownedThemes.filter((id): id is BoardThemeId => validThemes.has(id as BoardThemeId))
      : [];
    if (!ownedThemes.includes('classic')) ownedThemes.unshift('classic');
    const selectedTheme =
      parsed.selectedTheme && ownedThemes.includes(parsed.selectedTheme) ? parsed.selectedTheme : 'classic';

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
  btnCornerMarket.textContent = '🛒 Market';

  const marketPanel = document.createElement('div');
  marketPanel.className = 'fbl-market-panel hidden';
  const marketHeader = document.createElement('div');
  marketHeader.className = 'fbl-market-header';
  const marketTitle = document.createElement('div');
  marketTitle.className = 'fbl-market-title';
  const btnCloseMarket = document.createElement('button');
  btnCloseMarket.type = 'button';
  btnCloseMarket.className = 'fbl-market-close';
  btnCloseMarket.textContent = '✖ Kapat';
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
  endTitle.textContent = '💥 Yer Kalmadı!';
  const endSub = document.createElement('div');
  endSub.className = 'fbl-end-sub';
  const btnRetry = document.createElement('button');
  btnRetry.type = 'button';
  btnRetry.className = 'fbl-play-btn';
  btnRetry.textContent = '🔄 Tekrar Oyna';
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
      ['tr', '🇹🇷 TR'],
      ['en', '🇬🇧 EN'],
      ['au', '🇦🇺 AV'],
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
    BOARD_THEMES.find((th) => th.id === save.selectedTheme) ?? BOARD_THEMES[0];

  const renderMarket = () => {
    btnCornerMarket.textContent = `🛒 Market (⭐ ${save.stars})`;
    marketPanel.classList.toggle('hidden', !showMarket);
    startCard.classList.toggle('hidden', showMarket);
    if (!showMarket) return;

    marketTitle.textContent = `🛒 Fun-Block Marketi · ⭐ ${save.stars} Yıldız`;
    marketBody.innerHTML = '';

    const themeSec = document.createElement('div');
    themeSec.className = 'fbl-market-sec';
    themeSec.textContent = '🎨 Tahta Temaları';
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
      const nm = document.createElement('div');
      nm.className = 'fbl-market-name';
      nm.textContent = th.name;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fbl-market-buy active' : 'fbl-market-buy';
      if (selected) btn.textContent = 'Seçili ✓';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.textContent = `${th.cost} ⭐`;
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
    styleSec.textContent = '✨ Blok Stilleri';
    const styleGrid = document.createElement('div');
    styleGrid.className = 'fbl-market-grid';
    for (const st of BLOCK_STYLES) {
      const owned = save.ownedStyles.includes(st.id);
      const selected = save.selectedStyle === st.id;
      const card = document.createElement('div');
      card.className = `fbl-market-card${selected ? ' selected' : ''}`;
      const ic = document.createElement('div');
      ic.className = 'fbl-style-icon';
      ic.textContent = st.icon;
      const nm = document.createElement('div');
      nm.className = 'fbl-market-name';
      nm.textContent = st.name;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = selected ? 'fbl-market-buy active' : 'fbl-market-buy';
      if (selected) btn.textContent = 'Seçili ✓';
      else if (owned) btn.textContent = 'Seç';
      else {
        btn.textContent = `${st.cost} ⭐`;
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
    highBadge.textContent = `🏆 ${t.highBadge}: ${highScore}`;
    pillHigh.textContent = `🏆 ${t.best}: ${highScore}`;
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
      const comboIcons = ['', '✨', '⭐', '⚡', '💥', '🌟', '👑'];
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
        text: `${t.comboWord}-${combo}! ${comboIcons[combo] ?? '⭐'} +${bonus}`,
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

    // Draw 8x8 Board Frame (uses active Market Theme!)
    const activeTheme = getActiveTheme();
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
