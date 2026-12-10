type PieceType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

interface PieceDef {
  type: PieceType;
  color: string;
  light: string;
  dark: string;
  matrix: number[][];
}

interface ActivePiece {
  def: PieceDef;
  matrix: number[][];
  x: number;
  y: number;
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  text?: string;
}

const COLS = 10;
const ROWS = 20;
const SAVE_KEY = 'funris_save_v1';

const PIECES: Record<PieceType, PieceDef> = {
  I: {
    type: 'I',
    color: '#22d3ee',
    light: '#a5f3fc',
    dark: '#0e7490',
    matrix: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  O: {
    type: 'O',
    color: '#facc15',
    light: '#fef08a',
    dark: '#a16207',
    matrix: [
      [1, 1],
      [1, 1],
    ],
  },
  T: {
    type: 'T',
    color: '#a855f7',
    light: '#e9d5ff',
    dark: '#6b21a8',
    matrix: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  S: {
    type: 'S',
    color: '#22c55e',
    light: '#bbf7d0',
    dark: '#15803d',
    matrix: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  Z: {
    type: 'Z',
    color: '#f43f5e',
    light: '#fecdd3',
    dark: '#be123c',
    matrix: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
  J: {
    type: 'J',
    color: '#3b82f6',
    light: '#bfdbfe',
    dark: '#1d4ed8',
    matrix: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  L: {
    type: 'L',
    color: '#f97316',
    light: '#fed7aa',
    dark: '#c2410c',
    matrix: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
};

const PIECE_TYPES: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

function cloneMatrix(m: number[][]): number[][] {
  return m.map((row) => [...row]);
}

function rotateCW(m: number[][]): number[][] {
  const n = m.length;
  const out: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      out[c][n - 1 - r] = m[r][c];
    }
  }
  return out;
}

function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return 0;
    const val = Number(JSON.parse(raw)?.highScore ?? 0);
    return Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(highScore: number): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ highScore }));
  } catch {
    // ignore storage errors
  }
}

/**
 * Mounts the fullscreen Fun-Ris Tetris game with ghost piece, next/hold previews,
 * colorful beveled blocks, line-clear effects, keyboard + on-screen touch controls.
 */
export function mountFunRisGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  let highScore = loadHighScore();

  const stage = document.createElement('div');
  stage.className = 'fr-stage';

  // Main layout: left panel (Hold + Stats), center board canvas, right panel (Next + Controls)
  const layout = document.createElement('div');
  layout.className = 'fr-layout';

  // Left Info Panel
  const leftCol = document.createElement('div');
  leftCol.className = 'fr-side-col';

  const holdBox = document.createElement('div');
  holdBox.className = 'fr-box';
  const holdTitle = document.createElement('div');
  holdTitle.className = 'fr-box-title';
  holdTitle.textContent = 'TUT (C)';
  const holdCanvas = document.createElement('canvas');
  holdCanvas.width = 112;
  holdCanvas.height = 84;
  holdCanvas.className = 'fr-mini-canvas';
  const holdCtx = holdCanvas.getContext('2d')!;
  holdBox.append(holdTitle, holdCanvas);

  const statsBox = document.createElement('div');
  statsBox.className = 'fr-box fr-stats-box';
  const scoreVal = document.createElement('div');
  scoreVal.className = 'fr-stat-row';
  const highVal = document.createElement('div');
  highVal.className = 'fr-stat-row';
  const levelVal = document.createElement('div');
  levelVal.className = 'fr-stat-row';
  const linesVal = document.createElement('div');
  linesVal.className = 'fr-stat-row';
  statsBox.append(scoreVal, highVal, levelVal, linesVal);

  leftCol.append(holdBox, statsBox);

  // Center Board Canvas
  const boardWrap = document.createElement('div');
  boardWrap.className = 'fr-board-wrap';
  const canvas = document.createElement('canvas');
  canvas.className = 'fr-board-canvas';
  const ctx = canvas.getContext('2d')!;
  boardWrap.appendChild(canvas);

  // Right Info + Controls Panel
  const rightCol = document.createElement('div');
  rightCol.className = 'fr-side-col';

  const nextBox = document.createElement('div');
  nextBox.className = 'fr-box';
  const nextTitle = document.createElement('div');
  nextTitle.className = 'fr-box-title';
  nextTitle.textContent = 'SIRADAKİ';
  const nextCanvas = document.createElement('canvas');
  nextCanvas.width = 112;
  nextCanvas.height = 84;
  nextCanvas.className = 'fr-mini-canvas';
  const nextCtx = nextCanvas.getContext('2d')!;
  nextBox.append(nextTitle, nextCanvas);

  const actionBox = document.createElement('div');
  actionBox.className = 'fr-box fr-btn-stack';
  const btnPause = document.createElement('button');
  btnPause.type = 'button';
  btnPause.className = 'fr-side-btn';
  btnPause.textContent = '⏸ Duraklat';
  const btnHold = document.createElement('button');
  btnHold.type = 'button';
  btnHold.className = 'fr-side-btn';
  btnHold.textContent = '📦 Parça Tut';
  const btnRestart = document.createElement('button');
  btnRestart.type = 'button';
  btnRestart.className = 'fr-side-btn fr-restart-btn';
  btnRestart.textContent = '🔄 Baştan';
  actionBox.append(btnPause, btnHold, btnRestart);

  rightCol.append(nextBox, actionBox);

  layout.append(leftCol, boardWrap, rightCol);

  // Bottom Kid-Friendly Touch / Mouse Controls
  const touchRow = document.createElement('div');
  touchRow.className = 'fr-touch-row hidden';
  const btnLeft = document.createElement('button');
  btnLeft.type = 'button';
  btnLeft.className = 'fr-ctrl-btn';
  btnLeft.textContent = '◀';
  const btnRotate = document.createElement('button');
  btnRotate.type = 'button';
  btnRotate.className = 'fr-ctrl-btn fr-rot-btn';
  btnRotate.textContent = '↻ Döndür';
  const btnRight = document.createElement('button');
  btnRight.type = 'button';
  btnRight.className = 'fr-ctrl-btn';
  btnRight.textContent = '▶';
  const btnSoftDown = document.createElement('button');
  btnSoftDown.type = 'button';
  btnSoftDown.className = 'fr-ctrl-btn';
  btnSoftDown.textContent = '▼';
  const btnHardDrop = document.createElement('button');
  btnHardDrop.type = 'button';
  btnHardDrop.className = 'fr-ctrl-btn fr-drop-btn';
  btnHardDrop.textContent = '⬇ İndir';
  touchRow.append(btnLeft, btnRotate, btnRight, btnSoftDown, btnHardDrop);

  // Start Overlay
  const startOverlay = document.createElement('div');
  startOverlay.className = 'fr-overlay';
  const startCard = document.createElement('div');
  startCard.className = 'fr-card';
  const heroRow = document.createElement('div');
  heroRow.className = 'fr-title-row';
  const logoImg = document.createElement('img');
  logoImg.src = './fun-ris-icon.svg';
  logoImg.alt = 'Fun-Ris';
  logoImg.className = 'fr-logo';
  const titleWrap = document.createElement('div');
  const titleH1 = document.createElement('h1');
  titleH1.className = 'fr-title';
  titleH1.textContent = 'FUN-RİS';
  const titleSub = document.createElement('div');
  titleSub.className = 'fr-sub';
  titleSub.textContent = 'Renkli Blokları Diz · Satırları Patlat!';
  titleWrap.append(titleH1, titleSub);
  heroRow.append(logoImg, titleWrap);

  const highBadge = document.createElement('div');
  highBadge.className = 'fr-high-badge';

  const btnStart = document.createElement('button');
  btnStart.type = 'button';
  btnStart.className = 'fr-play-btn';
  btnStart.textContent = '▶ OYNA';

  const hintEl = document.createElement('div');
  hintEl.className = 'fr-hint';
  hintEl.textContent = '◀ ▶ Kaydır · ⬆ Döndür · ▼ Yavaş İn · Boşluk: Hızlı İndir · C: Tut';

  startCard.append(heroRow, highBadge, btnStart, hintEl);
  startOverlay.appendChild(startCard);

  // Game Over / Pause Overlay
  const endOverlay = document.createElement('div');
  endOverlay.className = 'fr-overlay hidden';
  const endCard = document.createElement('div');
  endCard.className = 'fr-card';
  const endTitle = document.createElement('h2');
  endTitle.className = 'fr-end-title';
  const endSub = document.createElement('div');
  endSub.className = 'fr-end-sub';
  const btnEndAction = document.createElement('button');
  btnEndAction.type = 'button';
  btnEndAction.className = 'fr-play-btn';
  endCard.append(endTitle, endSub, btnEndAction);
  endOverlay.appendChild(endCard);

  stage.append(layout, touchRow, startOverlay, endOverlay);
  container.appendChild(stage);

  // Dynamic Sizing
  let cellSize = 28;
  let dpr = 1;
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const availH = Math.max(320, rect.height - 115);
    const availW = Math.max(200, rect.width - 280);
    cellSize = Math.max(16, Math.min(34, Math.floor(Math.min(availH / ROWS, availW / COLS))));
    const bw = cellSize * COLS;
    const bh = cellSize * ROWS;
    canvas.style.width = `${bw}px`;
    canvas.style.height = `${bh}px`;
    canvas.width = Math.round(bw * dpr);
    canvas.height = Math.round(bh * dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  // Game State
  let mode: 'menu' | 'playing' | 'paused' | 'gameover' = 'menu';
  let board: (PieceType | null)[][] = [];
  let bag: PieceType[] = [];
  let current: ActivePiece | null = null;
  let nextType: PieceType = 'T';
  let holdType: PieceType | null = null;
  let holdUsed = false;
  let score = 0;
  let lines = 0;
  let level = 1;
  let dropAccum = 0;
  const sparkles: Sparkle[] = [];

  const refillBag = () => {
    const nextBag = [...PIECE_TYPES];
    for (let i = nextBag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nextBag[i], nextBag[j]] = [nextBag[j], nextBag[i]];
    }
    bag.push(...nextBag);
  };

  const popType = (): PieceType => {
    if (bag.length === 0) refillBag();
    return bag.shift()!;
  };

  const collides = (mat: number[][], px: number, py: number): boolean => {
    for (let r = 0; r < mat.length; r++) {
      for (let c = 0; c < mat[r].length; c++) {
        if (!mat[r][c]) continue;
        const bx = px + c;
        const by = py + r;
        if (bx < 0 || bx >= COLS || by >= ROWS) return true;
        if (by >= 0 && board[by][bx] !== null) return true;
      }
    }
    return false;
  };

  const drawBevelBlock = (
    targetCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    def: PieceDef,
    alpha = 1,
  ) => {
    targetCtx.save();
    targetCtx.globalAlpha = alpha;
    targetCtx.fillStyle = def.color;
    targetCtx.beginPath();
    targetCtx.roundRect(x + 1, y + 1, size - 2, size - 2, Math.max(3, size * 0.16));
    targetCtx.fill();

    // Top/left light bevel
    targetCtx.fillStyle = def.light;
    targetCtx.fillRect(x + 2, y + 2, size - 5, Math.max(2, size * 0.14));
    targetCtx.fillRect(x + 2, y + 2, Math.max(2, size * 0.14), size - 5);

    // Bottom/right dark bevel
    targetCtx.fillStyle = def.dark;
    targetCtx.fillRect(x + 3, y + size - Math.max(3, size * 0.16), size - 4, Math.max(2, size * 0.14));
    targetCtx.fillRect(x + size - Math.max(3, size * 0.16), y + 3, Math.max(2, size * 0.14), size - 4);
    targetCtx.restore();
  };

  const drawPreview = (targetCtx: CanvasRenderingContext2D, type: PieceType | null) => {
    targetCtx.clearRect(0, 0, 112, 84);
    if (!type) return;
    const def = PIECES[type];
    const m = def.matrix;
    let minR = m.length;
    let maxR = -1;
    let minC = m[0].length;
    let maxC = -1;
    for (let r = 0; r < m.length; r++) {
      for (let c = 0; c < m[r].length; c++) {
        if (m[r][c]) {
          minR = Math.min(minR, r);
          maxR = Math.max(maxR, r);
          minC = Math.min(minC, c);
          maxC = Math.max(maxC, c);
        }
      }
    }
    const pw = maxC - minC + 1;
    const ph = maxR - minR + 1;
    const s = 22;
    const ox = Math.floor((112 - pw * s) / 2);
    const oy = Math.floor((84 - ph * s) / 2);
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        if (m[r][c]) {
          drawBevelBlock(targetCtx, ox + (c - minC) * s, oy + (r - minR) * s, s, def);
        }
      }
    }
  };

  const syncUi = () => {
    startOverlay.classList.toggle('hidden', mode !== 'menu');
    endOverlay.classList.toggle('hidden', mode !== 'paused' && mode !== 'gameover');
    touchRow.classList.toggle('hidden', mode !== 'playing');

    highBadge.textContent = `🏆 En Yüksek Skor: ${highScore}`;
    scoreVal.textContent = `Skor: ${score}`;
    highVal.textContent = `Rekor: ${highScore}`;
    levelVal.textContent = `Seviye: ${level}`;
    linesVal.textContent = `Satır: ${lines}`;
    btnPause.textContent = mode === 'paused' ? '▶ Devam Et' : '⏸ Duraklat';

    drawPreview(nextCtx, mode === 'menu' ? null : nextType);
    drawPreview(holdCtx, holdType);
  };

  const spawnPiece = (forcedType?: PieceType) => {
    const type = forcedType ?? nextType;
    if (!forcedType) {
      nextType = popType();
    }
    const def = PIECES[type];
    const mat = cloneMatrix(def.matrix);
    const startX = Math.floor((COLS - mat[0].length) / 2);
    const startY = type === 'I' ? -1 : 0;
    current = { def, matrix: mat, x: startX, y: startY };
    holdUsed = false;

    if (collides(mat, startX, startY)) {
      mode = 'gameover';
      if (score > highScore) {
        highScore = score;
        saveHighScore(highScore);
      }
      endTitle.textContent = '🎮 Oyun Bitti!';
      endSub.textContent = `Skorun: ${score}  ·  Temizlenen Satır: ${lines}  ·  Rekor: ${highScore}`;
      btnEndAction.textContent = '🔄 Tekrar Oyna';
      playNote(220, 0.3);
    }
    syncUi();
  };

  const clearLines = () => {
    const clearedRows: number[] = [];
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r].every((cell) => cell !== null)) {
        clearedRows.push(r);
      }
    }
    if (clearedRows.length === 0) return;

    for (const r of clearedRows) {
      for (let c = 0; c < COLS; c++) {
        const cellType = board[r][c];
        const col = cellType ? PIECES[cellType].color : '#fde047';
        sparkles.push({
          x: (c + 0.5) * cellSize,
          y: (r + 0.5) * cellSize,
          vx: (Math.random() - 0.5) * 180,
          vy: -70 - Math.random() * 110,
          life: 0.65,
          maxLife: 0.65,
          color: col,
        });
      }
    }

    board = board.filter((_, idx) => !clearedRows.includes(idx));
    while (board.length < ROWS) {
      board.unshift(Array(COLS).fill(null));
    }

    const cnt = clearedRows.length;
    const ptsTable = [0, 100, 300, 500, 800];
    score += (ptsTable[cnt] ?? 800) * level;
    lines += cnt;
    level = Math.min(15, 1 + Math.floor(lines / 8));
    if (score > highScore) {
      highScore = score;
      saveHighScore(highScore);
    }

    const labels = ['', 'TEMİZ! +100', 'İKİLİ! +300', 'ÜÇLÜ! +500', 'FUN-RİS! 🎉'];
    sparkles.push({
      x: (COLS * cellSize) / 2,
      y: Math.max(40, clearedRows[0] * cellSize),
      vx: 0,
      vy: -55,
      life: 1.0,
      maxLife: 1.0,
      color: '#fde047',
      text: labels[cnt] ?? 'SÜPER!',
    });
    playNote(cnt >= 4 ? 880 : 523.25 + cnt * 80, 0.2);
  };

  const lockCurrent = () => {
    if (!current) return;
    const { matrix, x, y, def } = current;
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix[r].length; c++) {
        if (matrix[r][c] && y + r >= 0 && y + r < ROWS && x + c >= 0 && x + c < COLS) {
          board[y + r][x + c] = def.type;
        }
      }
    }
    playNote(330, 0.05);
    clearLines();
    spawnPiece();
  };

  const movePiece = (dx: number, dy: number): boolean => {
    if (!current || mode !== 'playing') return false;
    if (!collides(current.matrix, current.x + dx, current.y + dy)) {
      current.x += dx;
      current.y += dy;
      return true;
    }
    if (dy > 0) {
      lockCurrent();
    }
    return false;
  };

  const rotatePiece = () => {
    if (!current || mode !== 'playing') return;
    const rotated = rotateCW(current.matrix);
    for (const kick of [0, -1, 1, -2, 2]) {
      if (!collides(rotated, current.x + kick, current.y)) {
        current.matrix = rotated;
        current.x += kick;
        playNote(587.33, 0.05);
        return;
      }
    }
  };

  const hardDrop = () => {
    if (!current || mode !== 'playing') return;
    let dropped = 0;
    while (!collides(current.matrix, current.x, current.y + 1)) {
      current.y += 1;
      dropped += 1;
    }
    score += dropped * 2;
    if (score > highScore) {
      highScore = score;
      saveHighScore(highScore);
    }
    lockCurrent();
  };

  const holdCurrent = () => {
    if (!current || mode !== 'playing' || holdUsed) return;
    const curType = current.def.type;
    if (holdType === null) {
      holdType = curType;
      spawnPiece();
    } else {
      const swap = holdType;
      holdType = curType;
      spawnPiece(swap);
    }
    holdUsed = true;
    playNote(440, 0.08);
    syncUi();
  };

  const startGame = () => {
    board = Array.from({ length: ROWS }, () => Array<PieceType | null>(COLS).fill(null));
    bag = [];
    refillBag();
    nextType = popType();
    holdType = null;
    holdUsed = false;
    score = 0;
    lines = 0;
    level = 1;
    dropAccum = 0;
    sparkles.length = 0;
    mode = 'playing';
    playNote(523.25, 0.14);
    spawnPiece();
  };

  const togglePause = () => {
    if (mode === 'playing') {
      mode = 'paused';
      endTitle.textContent = '⏸ Duraklatıldı';
      endSub.textContent = `Skor: ${score} · Seviye: ${level}`;
      btnEndAction.textContent = '▶ Devam Et';
      syncUi();
    } else if (mode === 'paused') {
      mode = 'playing';
      syncUi();
    }
  };

  btnStart.addEventListener('click', startGame);
  btnRestart.addEventListener('click', startGame);
  btnPause.addEventListener('click', togglePause);
  btnHold.addEventListener('click', holdCurrent);
  btnEndAction.addEventListener('click', () => {
    if (mode === 'paused') togglePause();
    else startGame();
  });

  btnLeft.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    movePiece(-1, 0);
  });
  btnRight.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    movePiece(1, 0);
  });
  btnRotate.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    rotatePiece();
  });
  btnSoftDown.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (movePiece(0, 1)) score += 1;
    syncUi();
  });
  btnHardDrop.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    hardDrop();
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (mode === 'paused' && (e.code === 'KeyP' || e.code === 'Escape')) {
      e.preventDefault();
      togglePause();
      return;
    }
    if (mode !== 'playing') return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      movePiece(-1, 0);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      movePiece(1, 0);
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      if (movePiece(0, 1)) {
        score += 1;
        syncUi();
      }
    } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      rotatePiece();
    } else if (e.code === 'Space') {
      e.preventDefault();
      hardDrop();
    } else if (e.code === 'KeyC' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      e.preventDefault();
      holdCurrent();
    } else if (e.code === 'KeyP') {
      e.preventDefault();
      togglePause();
    }
  };
  window.addEventListener('keydown', onKeyDown);

  let rafId = 0;
  let lastTs = performance.now();

  const loop = (ts: number) => {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (mode === 'playing') {
      const dropInterval = Math.max(0.11, 0.78 - (level - 1) * 0.05);
      dropAccum += dt;
      if (dropAccum >= dropInterval) {
        dropAccum = 0;
        movePiece(0, 1);
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.life -= dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      if (!sp.text) sp.vy += 260 * dt;
      if (sp.life <= 0) sparkles.splice(i, 1);
    }

    // Draw Board
    const bw = COLS * cellSize;
    const bh = ROWS * cellSize;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, bw, bh);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * cellSize, 0);
      ctx.lineTo(c * cellSize, bh);
      ctx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * cellSize);
      ctx.lineTo(bw, r * cellSize);
      ctx.stroke();
    }

    // Locked blocks
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < COLS; c++) {
        const t = board[r][c];
        if (t) {
          drawBevelBlock(ctx, c * cellSize, r * cellSize, cellSize, PIECES[t]);
        }
      }
    }

    // Ghost piece + Active piece
    if (current && (mode === 'playing' || mode === 'paused')) {
      let ghostY = current.y;
      while (!collides(current.matrix, current.x, ghostY + 1)) {
        ghostY += 1;
      }
      for (let r = 0; r < current.matrix.length; r++) {
        for (let c = 0; c < current.matrix[r].length; c++) {
          if (!current.matrix[r][c]) continue;
          if (ghostY + r >= 0) {
            drawBevelBlock(
              ctx,
              (current.x + c) * cellSize,
              (ghostY + r) * cellSize,
              cellSize,
              current.def,
              0.22,
            );
          }
          if (current.y + r >= 0) {
            drawBevelBlock(
              ctx,
              (current.x + c) * cellSize,
              (current.y + r) * cellSize,
              cellSize,
              current.def,
              1,
            );
          }
        }
      }
    }

    // Sparkles & Line-clear Popups
    for (const sp of sparkles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, sp.life / sp.maxLife));
      if (sp.text) {
        ctx.font = '900 18px system-ui';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4;
        ctx.strokeText(sp.text, sp.x, sp.y);
        ctx.fillStyle = sp.color;
        ctx.fillText(sp.text, sp.x, sp.y);
      } else {
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  };

  syncUi();
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKeyDown);
    stage.remove();
  };
}
