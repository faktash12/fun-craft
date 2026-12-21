/**
 * Shared Dot companion system (grounded chunky 12x12 shaded pixel-art corner characters).
 * Every character's feet/base sit on the very last pixel row (row 11) so there is 0px gap
 * between the character and the bottom edge of the screen.
 */

export type DotId =
  | 'blue'
  | 'gold'
  | 'pink'
  | 'farmer'
  | 'mc'
  | 'cat'
  | 'space'
  | 'admin'
  | 'hacker'
  | 'boss';

export interface DotDef {
  id: DotId;
  name: string;
  cost: number;
  desc: string;
  /** 12x12 pixel grid rows; '.' is transparent, row 11 is strictly grounded (0px bottom gap) */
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
    desc: 'Parlak mavi pikselli dost!',
    palette: {
      o: '#0c4a6e',
      d: '#0284c7',
      m: '#38bdf8',
      l: '#bae6fd',
      w: '#ffffff',
      e: '#0f172a',
      p: '#fb7185',
      y: '#facc15',
    },
    grid: [
      '.....yy.....',
      '...ooodooo..',
      '..ollmmmdo..',
      '.olmmmmmmmo.',
      '.ommwewmewo.',
      '.ommeemmeeo.',
      '.ompmmmmpmo.',
      '.ommmddmmmo.',
      '.odmmmmmdmo.',
      '..oddddddo..',
      '..ood..doo..',
      '..ooo..ooo..',
    ],
  },
  {
    id: 'gold',
    name: 'Kral Dot',
    cost: 15,
    desc: 'Altın taçlı parlak Dot!',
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
      '..m..m..m...',
      '..mmrmlmmm..',
      '..ooommooo..',
      '..ollmmmmdo.',
      '.olmmmmmmmo.',
      '.ommwewmewo.',
      '.ommeemmeeo.',
      '.ompmmmmpmo.',
      '.odmmddmmdo.',
      '..oddddddo..',
      '..ood..doo..',
      '..ooo..ooo..',
    ],
  },
  {
    id: 'pink',
    name: 'Fiyonklu Dot',
    cost: 25,
    desc: 'Kadife kurdeleli tatlı Dot!',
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
      '..rr.oo.rr..',
      '..rlrrrrlr..',
      '..oooooroo..',
      '.ollmmmmmmo.',
      '.olmmmmmmmo.',
      '.ommwewmewo.',
      '.ommeemmeeo.',
      '.omrmmmmrmo.',
      '.odmmddmmdo.',
      '..oddddddo..',
      '..ood..doo..',
      '..ooo..ooo..',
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
      d: '#1d4ed8',
      k: '#1e3a8a',
      g: '#16a34a',
      w: '#fef08a',
    },
    grid: [
      '...hhhhhh...',
      '..hshhhhsh..',
      '..rrrrrrrr..',
      '.hshhhhhhsh.',
      '..ooffffoo..',
      '..oflffflo..',
      '..ofeffefo..',
      '..ofpffpfo.w',
      '..obwbbwbo.w',
      '..odbbbbdo.g',
      '..ook..koo.g',
      '..ooo..ooo..',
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
      '.oooooooooo.',
      '.oltmmdmtmo.',
      '.omtmmmtmmo.',
      '.omeemmeemo.',
      '.omeemmeemo.',
      '.ommmmmmmoo.',
      '.omdmeemdmo.',
      '.omddmmdmdo.',
      '.omdeeededo.',
      '.odmdmmdddo.',
      '.oodo..odoo.',
      '.oooo..oooo.',
    ],
  },
  {
    id: 'cat',
    name: 'Kedi Dot',
    cost: 45,
    desc: 'Yumuşak tüylü kedi Dot!',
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
      '.oo......oo.',
      '.omo....omo.',
      '.omooooooom.',
      '.olmdmdmdmo.',
      '.ommmllmmoo.',
      '.omeommoeoo.',
      '.owwoppowwo.',
      '.ommmwwmmmo.',
      '.odmmmmmmmd.',
      '..oddddddd..',
      '..ood..doo.o',
      '..ooo..oooo.',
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
      c: '#06b6d4',
      b: '#0e7490',
      l: '#cffafe',
      r: '#f97316',
      e: '#0f172a',
    },
    grid: [
      '.....rr.....',
      '...oowwoo...',
      '..owwwwwws..',
      '.owwllllccs.',
      '.owcllcccbs.',
      '.owcceccbes.',
      '.owccccccbs.',
      '.owssrrsswo.',
      '.oswwwwwwso.',
      '..osssssso..',
      '..oos..soo..',
      '..ooo..ooo..',
    ],
  },
  {
    id: 'admin',
    name: 'Admin Dot',
    cost: 80,
    desc: 'Zırhlı kırmızı-altın Admin!',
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
      '..y..g..y...',
      '..yygyyyy...',
      '..ooommooo..',
      '.ollmmmmmdo.',
      '.omyyyyyyyo.',
      '.omywgwgywo.',
      '.omyyyyyyyo.',
      '.odmmmmmmmo.',
      'ooommyymmmoo',
      'oooddddddooo',
      '..ooy..yoo..',
      '..ooo..ooo..',
    ],
  },
  {
    id: 'hacker',
    name: 'Hacker Dot',
    cost: 100,
    desc: 'Neon vizörlü gölgeli Hacker!',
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
      '...gggggg...',
      '..gksssskg..',
      '.gkskkkkskg.',
      '.gkkdggdkkg.',
      '.gkgwggwgkg.',
      '.gkgllgllkg.',
      '.gkkggggkkg.',
      '.gskkkkkksg.',
      '.gkskggkskg.',
      '..gddddddg..',
      '..gkk..kkg..',
      '..ggg..ggg..',
    ],
  },
  {
    id: 'boss',
    name: 'Bonus Boss Dot',
    cost: 150,
    desc: 'Işıltılı gökkuşağı kral Dot!',
    palette: {
      o: '#1e1b4b',
      y: '#facc15',
      g: '#fef08a',
      r: '#f43f5e',
      a: '#fb923c',
      b: '#38bdf8',
      p: '#a855f7',
      c: '#22c55e',
      w: '#ffffff',
      e: '#0f172a',
    },
    grid: [
      '.yy..gg..yy.',
      '.yrygyybygy.',
      '..ooyyyooo..',
      '.orrrppbbbo.',
      '.orrwppccco.',
      '.oaeyyeeypo.',
      '.oaeyyeeypo.',
      '.obbrraappo.',
      '.occyybbppo.',
      '..oorrrroo..',
      '..ooy..yoo..',
      '..rrr..bbb..',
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
 * Renders a crisp chunky 12x12 pixel-art SVG for the given Dot character.
 * Feet sit strictly on the bottom edge (row 11) for 0px ground contact.
 */
export function dotPixelSvg(id: DotId, size = 60): string {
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
  return `<svg viewBox="0 0 12 12" width="${size}" height="${size}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${rects}</svg>`;
}
