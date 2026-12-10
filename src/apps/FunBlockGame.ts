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

type FunBlockLang = 'tr' | 'en' | 'de';

interface FunBlockSave {
  highScore: number;
  lang: FunBlockLang;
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
  de: {
    sub: 'Block Blast! Stil · Ziehen, Sprengen & Kombos!',
    play: '▶ SPIELEN',
    hint: 'Ziehe Blöcke mit der Maus auf das 8×8-Feld · Volle Reihen/Spalten geben Kombo-1 → Kombo-6!',
    score: 'Punkte',
    best: 'Rekord',
    highBadge: 'Bester Rekord',
    comboLabel: 'Kombo',
    comboWord: 'KOMBO',
    restart: '🔄 Neu',
    gameOver: '💥 Kein Platz mehr!',
    retry: '🔄 Nochmal',
    endScore: 'Punkte',
    endBestCombo: 'Beste Kombo',
  },
};

function loadSave(): FunBlockSave {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { highScore: 0, lang: 'tr' };
    const parsed = JSON.parse(raw) as Partial<FunBlockSave>;
    const val = Number(parsed?.highScore ?? 0);
    const lang: FunBlockLang = parsed?.lang === 'en' || parsed?.lang === 'de' ? parsed.lang : 'tr';
    return { highScore: Number.isFinite(val) && val > 0 ? Math.floor(val) : 0, lang };
  } catch {
    return { highScore: 0, lang: 'tr' };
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
  const saved = loadSave();
  let highScore = saved.highScore;
  let lang: FunBlockLang = saved.lang;

  const stage = document.createElement('div');
  stage.className = 'fbl-stage';

  // Top Header Bar
  const topBar = document.createElement('div');
  topBar.className = 'fbl-topbar';
  const pillScore = document.createElement('div');
  pillScore.className = 'fbl-pill fbl-score-pill';
  const pillHigh = document.createElement('div');
  pillHigh.className = 'fbl-pill fbl-high-pill';
  const pillCombo = document.createElement('div');
  pillCombo.className = 'fbl-pill fbl-combo-pill';
  const btnRestart = document.createElement('button');
  btnRestart.type = 'button';
  btnRestart.className = 'fbl-restart-btn';
  const topLangWrap = document.createElement('div');
  topLangWrap.className = 'fbl-lang-group';
  topBar.append(pillScore, pillHigh, pillCombo, btnRestart, topLangWrap);

  // Full interactive canvas (renders 8x8 board + 3-piece bottom tray + dragged piece + particles)
  const canvas = document.createElement('canvas');
  canvas.className = 'fbl-canvas';
  const ctx = canvas.getContext('2d')!;

  // Start Overlay
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fbl-overlay';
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
  startOverlay.appendChild(startCard);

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

  stage.append(topBar, canvas, startOverlay, endOverlay);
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

    const topPad = 68;
    const trayH = Math.max(120, Math.min(165, screenH * 0.23));
    const availBoardH = Math.max(240, screenH - topPad - trayH - 26);
    const availBoardW = Math.max(240, screenW - 36);
    const boardPixel = Math.min(availBoardH, availBoardW, 460);
    cellSize = Math.floor(boardPixel / GRID_SIZE);
    const actualBoard = cellSize * GRID_SIZE;
    boardX = Math.floor((screenW - actualBoard) / 2);
    boardY = Math.floor(topPad + (availBoardH - actualBoard) * 0.45);

    trayY = boardY + actualBoard + 22;
    const totalTrayW = Math.min(screenW - 24, Math.max(actualBoard + 40, 360));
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
      ['de', '🇩🇪 DE'],
    ] as [FunBlockLang, string][]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fbl-lang-btn';
      b.textContent = label;
      b.addEventListener('click', () => {
        lang = code;
        writeSave({ highScore, lang });
        playNote(587.33, 0.08);
        syncHud();
      });
      parent.appendChild(b);
      langButtons.push({ code, el: b });
    }
  };
  buildLangButtons(topLangWrap);
  buildLangButtons(menuLangWrap);

  const syncHud = () => {
    const t = FBL_TEXT[lang];
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    endOverlay.classList.toggle('hidden', mode !== 'gameover');

    titleSub.textContent = t.sub;
    btnStart.textContent = t.play;
    hintDiv.textContent = t.hint;
    btnRestart.textContent = t.restart;
    endTitle.textContent = t.gameOver;
    btnRetry.textContent = t.retry;
    highBadge.textContent = `🏆 ${t.highBadge}: ${highScore}`;
    pillScore.textContent = `⭐ ${t.score}: ${score}`;
    pillHigh.textContent = `🏆 ${t.best}: ${highScore}`;
    pillCombo.textContent = combo > 0 ? `⚡ ${t.comboWord}-${combo}!` : `✨ ${t.comboLabel}: 0`;
    pillCombo.classList.toggle('hot', combo >= 3);
    if (mode === 'gameover') {
      endSub.textContent = `${t.endScore}: ${score}  ·  ${t.endBestCombo}: ${t.comboWord}-${bestCombo}  ·  ${t.best}: ${highScore}`;
    }
    for (const item of langButtons) {
      item.el.classList.toggle('active', item.code === lang);
    }
  };

  const startGame = () => {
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
      writeSave({ highScore, lang });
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
  btnRestart.addEventListener('click', startGame);
  btnRetry.addEventListener('click', startGame);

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

    if (glow) {
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 14;
    }

    ctx.fillStyle = style.main;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, rad);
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

    // Draw 8x8 Board Frame
    const boardPixel = cellSize * GRID_SIZE;
    ctx.fillStyle = '#0b1633';
    ctx.strokeStyle = '#38bdf8';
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

        ctx.fillStyle = willClear ? 'rgba(250, 204, 21, 0.25)' : 'rgba(30, 58, 138, 0.42)';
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
