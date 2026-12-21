/**
 * Shared Dot companion system (12 cute chunky 10x10 pixel-art characters).
 * Rendered at an exact 10x integer scale (100x100px on desktop) with every
 * character's feet/base resting strictly on the bottom pixel row (row 9, 0px gap).
 */

export type DotId =
  | 'blue'
  | 'gold'
  | 'pink'
  | 'farmer'
  | 'mc'
  | 'cat'
  | 'space'
  | 'star'
  | 'admin'
  | 'owl'
  | 'hacker'
  | 'dog';

export interface DotDef {
  id: DotId;
  name: string;
  cost: number;
  desc: string;
  /** 10x10 pixel grid rows; '.' is transparent, row 9 is strictly grounded (0px bottom gap) */
  grid: string[];
  palette: Record<string, string>;
}

interface DotSaveState {
  stars: number;
  seeded: boolean;
  ownedIds: DotId[];
  selectedId: DotId | null;
}

const DOT_SAVE_KEY = 'funday_dot_save_v1';

export const DOT_CHARS: DotDef[] = [
  {
    id: 'blue',
    name: 'Mavi Dot',
    cost: 5,
    desc: 'Sevimli mavi pikselli dost!',
    palette: {
      o: '#0c4a6e',
      d: '#0284c7',
      m: '#38bdf8',
      l: '#bae6fd',
      w: '#ffffff',
      e: '#0f172a',
      p: '#fb7185',
    },
    grid: [
      '..oooooo..',
      '.ollmmmmo.',
      '.olmmmmmo.',
      'omwmmwmmdo',
      'omemmemmdo',
      'ompmmmpmmo',
      '.odmddmdo.',
      '.oddddddo.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
  {
    id: 'gold',
    name: 'Kral Dot',
    cost: 15,
    desc: 'Altın kral taçlı mutlu Dot!',
    palette: {
      o: '#78350f',
      d: '#d97706',
      m: '#facc15',
      l: '#fef9c3',
      w: '#ffffff',
      r: '#ef4444',
      e: '#1c1917',
      p: '#fb7185',
    },
    grid: [
      '.m.m..m.m.',
      '.mmrmmrmm.',
      '.oolllloo.',
      'olmmmmmmdo',
      'omwmmwmmdo',
      'omemmemmdo',
      'ompmmmpmmo',
      '.oddddddo.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
  {
    id: 'pink',
    name: 'Fiyonklu Dot',
    cost: 25,
    desc: 'Kurdeleli tatlı pembe Dot!',
    palette: {
      o: '#831843',
      d: '#db2777',
      m: '#f472b6',
      l: '#fbcfe8',
      w: '#ffffff',
      r: '#e11d48',
      e: '#1f2937',
    },
    grid: [
      '..rr..rr..',
      '..rlrrlr..',
      '.ollllloo.',
      'olmmmmmmdo',
      'omwmmwmmdo',
      'omemmemmdo',
      'omrmmmrmmo',
      '.oddddddo.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
  {
    id: 'farmer',
    name: 'Çiftçi Dot',
    cost: 30,
    desc: 'Hasır şapkalı çiftçi Dot!',
    palette: {
      h: '#facc15',
      s: '#ca8a04',
      r: '#dc2626',
      o: '#451a03',
      f: '#fdba74',
      l: '#fed7aa',
      e: '#1c1917',
      p: '#fb7185',
      b: '#2563eb',
      k: '#1e3a8a',
      g: '#16a34a',
      w: '#fef08a',
    },
    grid: [
      '..hhhhhh..',
      '.rrrrrrrr.',
      'hshhhhhhsh',
      '.olfffflo.',
      '.ofeffefo.',
      '.ofpffpfo.',
      '.obwbbwbo.',
      '.obbbbbbo.',
      '..kk..kk..',
      '..oo..oo..',
    ],
  },
  {
    id: 'mc',
    name: 'Blok Dot',
    cost: 35,
    desc: 'Gölgeli yeşil blok Dot!',
    palette: {
      o: '#052e16',
      d: '#15803d',
      m: '#22c55e',
      l: '#86efac',
      t: '#4ade80',
      e: '#0f172a',
    },
    grid: [
      '.oooooooo.',
      '.oltmmdto.',
      '.omeemeeo.',
      '.omeemeeo.',
      '.ommmmmmo.',
      '.omdeedmo.',
      '.omddddmo.',
      '.omdeedmo.',
      '.oooddooo.',
      '.oo....oo.',
    ],
  },
  {
    id: 'cat',
    name: 'Kedi Dot',
    cost: 45,
    desc: 'Kulaklı tatlı turuncu kedi!',
    palette: {
      o: '#7c2d12',
      d: '#c2410c',
      m: '#fb923c',
      l: '#fed7aa',
      w: '#fff7ed',
      p: '#fb7185',
      e: '#1c1917',
    },
    grid: [
      '.oo....oo.',
      '.omo..omo.',
      '.omooooom.',
      'olmdmmdmlo',
      'omeommoeoo',
      'owwoppowwo',
      'ommmwwmmmo',
      '.oddddddo.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
  {
    id: 'space',
    name: 'Uzay Dot',
    cost: 60,
    desc: 'Cam vizörlü astronot Dot!',
    palette: {
      o: '#1e293b',
      s: '#94a3b8',
      w: '#f8fafc',
      c: '#22d3ee',
      b: '#0e7490',
      l: '#cffafe',
      r: '#f97316',
      e: '#0f172a',
    },
    grid: [
      '....rr....',
      '..oowwoo..',
      '.owwllccs.',
      '.owclccbs.',
      '.owceecbs.',
      '.owccccbs.',
      '.owsrrswo.',
      '.oswwwwso.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
  {
    id: 'star',
    name: 'Yıldız Dot',
    cost: 70,
    desc: 'Işıltılı altın yıldız Dot!',
    palette: {
      o: '#92400e',
      d: '#f59e0b',
      m: '#facc15',
      l: '#fef9c3',
      w: '#ffffff',
      e: '#1c1917',
      p: '#fb7185',
    },
    grid: [
      '....mm....',
      '...mlmm...',
      'mmmmmmmmmm',
      '.olmmmmmo.',
      '.omwmmwmo.',
      '.omemmemo.',
      '..ompmpo..',
      '.ommmmmmo.',
      '.omm..mmo.',
      '.oo....oo.',
    ],
  },
  {
    id: 'admin',
    name: 'Admin Dot',
    cost: 80,
    desc: 'Kırmızı-altın süper Admin!',
    palette: {
      o: '#450a0a',
      d: '#991b1b',
      m: '#ef4444',
      l: '#fca5a5',
      y: '#facc15',
      g: '#fef08a',
      w: '#ffffff',
      e: '#0f172a',
    },
    grid: [
      '.y.y..y.y.',
      '.yygyygyy.',
      '.ooollloo.',
      'olmmmmmmdo',
      'omyyyyyymo',
      'omwgmmgwmo',
      'omyyyyyymo',
      'oooddddooo',
      '..yy..yy..',
      '..oo..oo..',
    ],
  },
  {
    id: 'owl',
    name: 'Baykuş Dot',
    cost: 90,
    desc: 'Kocaman gözlü sevimli baykuş!',
    palette: {
      o: '#451a03',
      d: '#78350f',
      m: '#b45309',
      l: '#fde68a',
      w: '#fffbeb',
      y: '#f59e0b',
      e: '#0f172a',
    },
    grid: [
      '.oo....oo.',
      '.omoooomo.',
      'omwwmmwwmo',
      'omwemmewmo',
      'omwwyywwmo',
      'odmllllmdo',
      'odmlwwlmdo',
      '.odlllddo.',
      '..yy..yy..',
      '..oo..oo..',
    ],
  },
  {
    id: 'hacker',
    name: 'Hacker Dot',
    cost: 100,
    desc: 'Neon vizörlü havalı Hacker!',
    palette: {
      o: '#020617',
      k: '#0f172a',
      s: '#1e293b',
      d: '#15803d',
      g: '#22c55e',
      l: '#86efac',
      w: '#dcfce7',
    },
    grid: [
      '..gggggg..',
      '.gksssskg.',
      'gkskkkkskg',
      'gkkdggdkkg',
      'gkgwgwgkkg',
      'gkgllglkkg',
      'gskkkkkksg',
      '.gkggggkg.',
      '..gg..gg..',
      '..kk..kk..',
    ],
  },
  {
    id: 'dog',
    name: 'Köpek Dot',
    cost: 120,
    desc: 'Sarkık kulaklı tatlı köpek!',
    palette: {
      o: '#451a03',
      d: '#92400e',
      m: '#d97706',
      l: '#fde68a',
      w: '#fffbeb',
      p: '#fb7185',
      e: '#1c1917',
    },
    grid: [
      '.oommmmoo.',
      'oomlmmlmoo',
      'omlmmmmldo',
      'omemmmmedo',
      'omwwllwwdo',
      'omwweewmdo',
      '.odwppwdo.',
      '.oddddddo.',
      '..oo..oo..',
      '..oo..oo..',
    ],
  },
];

function readGameStars(): number {
  let total = 0;
  try {
    const fb = JSON.parse(localStorage.getItem('funblock_save_v1') || '{}');
    if (Number.isFinite(fb?.stars) && fb.stars > 0) total += Math.floor(fb.stars);
  } catch {
    // ignore
  }
  try {
    const ball = JSON.parse(localStorage.getItem('funball_save_v1') || '{}');
    if (Number.isFinite(ball?.shopStars) && ball.shopStars > 0) total += Math.floor(ball.shopStars);
  } catch {
    // ignore
  }
  try {
    const jp = JSON.parse(localStorage.getItem('jupiter_2011_save_v1') || '{}');
    if (Number.isFinite(jp?.stars) && jp.stars > 0) total += Math.floor(jp.stars);
  } catch {
    // ignore
  }
  return total;
}

export function loadDotSave(): DotSaveState {
  const validIds = new Set<DotId>(DOT_CHARS.map((d) => d.id));
  try {
    const raw = localStorage.getItem(DOT_SAVE_KEY);
    if (!raw) {
      const seededStars = readGameStars();
      const fresh: DotSaveState = {
        stars: seededStars,
        seeded: true,
        ownedIds: [],
        selectedId: null,
      };
      writeDotSave(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<DotSaveState>;
    const ownedIds = Array.isArray(parsed.ownedIds)
      ? parsed.ownedIds.filter((id): id is DotId => validIds.has(id as DotId))
      : [];
    const selectedId =
      parsed.selectedId && ownedIds.includes(parsed.selectedId) ? parsed.selectedId : null;
    const stars = Number.isFinite(parsed.stars) && (parsed.stars ?? 0) >= 0 ? Math.floor(parsed.stars!) : 0;
    const state: DotSaveState = {
      stars,
      seeded: true,
      ownedIds,
      selectedId,
    };
    if (!parsed.seeded) {
      state.stars = Math.max(state.stars, readGameStars());
      writeDotSave(state);
    }
    return state;
  } catch {
    return { stars: 0, seeded: true, ownedIds: [], selectedId: null };
  }
}

export function writeDotSave(state: DotSaveState): void {
  try {
    localStorage.setItem(DOT_SAVE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

const listeners = new Set<() => void>();

export function onDotChange(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function emitDotChange(): void {
  listeners.forEach((cb) => cb());
}

/** Called whenever a player earns stars in any game (Fun-Block, Fun-Ball, Rocket-Gun, Snake). */
export function awardDotStars(amount: number): void {
  const n = Math.floor(amount);
  if (!Number.isFinite(n) || n <= 0) return;
  const s = loadDotSave();
  s.stars += n;
  writeDotSave(s);
  emitDotChange();
}

export function getDotStars(): number {
  return loadDotSave().stars;
}

export function buyOrSelectDot(id: DotId): { ok: boolean; owned: boolean } {
  const def = DOT_CHARS.find((d) => d.id === id);
  if (!def) return { ok: false, owned: false };
  const s = loadDotSave();
  if (s.ownedIds.includes(id)) {
    s.selectedId = s.selectedId === id ? null : id;
    writeDotSave(s);
    emitDotChange();
    return { ok: true, owned: true };
  }
  if (s.stars < def.cost) return { ok: false, owned: false };
  s.stars -= def.cost;
  s.ownedIds.push(id);
  s.selectedId = id;
  writeDotSave(s);
  emitDotChange();
  return { ok: true, owned: true };
}

export function hideActiveDot(): void {
  const s = loadDotSave();
  s.selectedId = null;
  writeDotSave(s);
  emitDotChange();
}

/**
 * Renders a crisp chunky 10x10 pixel-art SVG for the given Dot character.
 * Scales cleanly to exactly 100x100px (10px per pixel) with 0px bottom gap.
 */
export function dotPixelSvg(id: DotId, size = 100): string {
  const def = DOT_CHARS.find((d) => d.id === id);
  if (!def) return '';
  let rects = '';
  for (let y = 0; y < def.grid.length; y++) {
    const row = def.grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.' || !def.palette[ch]) continue;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${def.palette[ch]}"/>`;
    }
  }
  return `<svg viewBox="0 0 10 10" width="${size}" height="${size}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${rects}</svg>`;
}
