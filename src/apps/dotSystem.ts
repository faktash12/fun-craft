/**
 * Shared Dot companion system (64x64 crisp pixel-art corner characters).
 * Stars earned across Fun-Block, Fun-Ball, Rocket-Gun, and Snake feed into
 * the shared Dot star bank without deducting from any game's own shop balance.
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
  /** 16x16 pixel grid rows; '.' is transparent, letters index palette */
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
    desc: 'Sevimli mavi pikselli arkadaş!',
    palette: { b: '#38bdf8', d: '#0284c7', l: '#bae6fd', e: '#0f172a', p: '#fb7185', y: '#fde047' },
    grid: [
      '.......yy.......',
      '.......dd.......',
      '....dddddddd....',
      '...dbbbbbbbbd...',
      '..dbblbbbbbbbd..',
      '..dbbbbbbbbbbd..',
      '..dbbeebbeebbd..',
      '..dbbeebbeebbd..',
      '..dbpbbbbbbpbd..',
      '..dbbbbeebbbbd..',
      '..dbbbbbbbbbbd..',
      '...dbbbbbbbbd...',
      '...dddddddddd...',
      '....dd....dd....',
      '....ee....ee....',
      '................',
    ],
  },
  {
    id: 'gold',
    name: 'Kral Dot',
    cost: 15,
    desc: 'Altın kral taçlı mutlu Dot!',
    palette: { y: '#facc15', o: '#b45309', l: '#fef9c3', r: '#ef4444', e: '#0f172a', p: '#fb7185' },
    grid: [
      '...y...y...y....',
      '...yy.yyy.yy....',
      '...yyyyryyyy....',
      '...oooooooooo...',
      '...oyyyyyyyyo...',
      '..oyyllyyyyyyo..',
      '..oyyeeyyeeyyo..',
      '..oyyeeyyeeyyo..',
      '..oypyyyyyypyo..',
      '..oyyyyeeyyyyo..',
      '..oyyyyyyyyyyo..',
      '...oyyyyyyyyo...',
      '...oooooooooo...',
      '....oo....oo....',
      '....ee....ee....',
      '................',
    ],
  },
  {
    id: 'pink',
    name: 'Fiyonklu Dot',
    cost: 25,
    desc: 'Kurdeleli tatlı pembe Dot!',
    palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', w: '#ffffff', e: '#0f172a', r: '#f43f5e' },
    grid: [
      '...rr..rr..rr...',
      '..rrrlrrrrlrrr..',
      '...dd.dddd.dd...',
      '...dppppppppd...',
      '..dpplpppppppd..',
      '..dppppppppppd..',
      '..dppeeppeeppd..',
      '..dpweppwpeppd..',
      '..drrppppppprd..',
      '..dppppeeppppd..',
      '..dppppppppppd..',
      '...dppppppppd...',
      '...dddddddddd...',
      '....dd....dd....',
      '....ee....ee....',
      '................',
    ],
  },
  {
    id: 'farmer',
    name: 'Çiftçi Dot',
    cost: 30,
    desc: 'Hasır şapkalı tatlı çiftçi Dot!',
    palette: {
      h: '#facc15',
      s: '#ca8a04',
      r: '#dc2626',
      f: '#fed7aa',
      e: '#0f172a',
      p: '#fb7185',
      b: '#2563eb',
      d: '#1e3a8a',
      w: '#fef08a',
      g: '#22c55e',
    },
    grid: [
      '....hhhhhhhh....',
      '...hshhhhhhsh...',
      '...rrrrrrrrrr...',
      '.hshhhhhhhhhhsh.',
      '..dddddddddddd..',
      '...dffffffffd...',
      '...dfefffeffd...',
      '...dfefffeffd...',
      '...dfpffffpfd...',
      '...dffffffffd.w.',
      '...dbwbbbbwbd.w.',
      '...dbbbbbbbbdgg.',
      '...ddddddddddg..',
      '....dd....dd....',
      '....ee....ee....',
      '................',
    ],
  },
  {
    id: 'mc',
    name: 'Blok Dot',
    cost: 35,
    desc: 'Yeşil pikselli dost blok Dot!',
    palette: { g: '#22c55e', l: '#86efac', d: '#15803d', o: '#052e16', e: '#0f172a' },
    grid: [
      '................',
      '..oooooooooooo..',
      '..olggglggglgo..',
      '..oggggggggggo..',
      '..ogeeegeeeego..',
      '..ogeeegeeeego..',
      '..ogeeegeeeego..',
      '..oggggeeggggo..',
      '..oggggeeggggo..',
      '..oggeeeeeeggo..',
      '..oggeeggeeggo..',
      '..oggeeggeeggo..',
      '..odddgddgdddo..',
      '..oooooooooooo..',
      '...oo......oo...',
      '................',
    ],
  },
  {
    id: 'cat',
    name: 'Kedi Dot',
    cost: 45,
    desc: 'Kulaklı ve bıyıklı turuncu kedi Dot!',
    palette: { o: '#fb923c', d: '#9a3412', l: '#fed7aa', p: '#fb7185', e: '#0f172a', w: '#fff7ed' },
    grid: [
      '..dd........dd..',
      '..dod......dod..',
      '..dooddddddoood.',
      '..doooooloooood.',
      '..doooooooooood.',
      '..doeoeoooeoeod.',
      '..doooooooooood.',
      '..dwwwoppowwwod.',
      '..doooddddooood.',
      '..doooowwoooood.',
      '..doooooooooood.',
      '...doooooooood..',
      '...dddddddddd...',
      '....dd....dd..d.',
      '....ee....ee.d..',
      '................',
    ],
  },
  {
    id: 'space',
    name: 'Uzay Dot',
    cost: 60,
    desc: 'Kasklı astronot uzay Dot!',
    palette: { w: '#f8fafc', s: '#cbd5e1', d: '#334155', c: '#22d3ee', l: '#cffafe', o: '#f97316', e: '#0f172a' },
    grid: [
      '.......oo.......',
      '.......ss.......',
      '...dddddddddd...',
      '..dwwwwwwwwwwd..',
      '..dwwlccccwwd...',
      '..dwccclcccwd...',
      '..dwceeccecwd...',
      '..dwcccccccwd...',
      '..dwsddddddswd..',
      '..dwwoowwoowd...',
      '..dwwwwwwwwwwd..',
      '...dssddddssd...',
      '...dddddddddd...',
      '....ss....ss....',
      '....oo....oo....',
      '................',
    ],
  },
  {
    id: 'admin',
    name: 'Admin Dot',
    cost: 80,
    desc: 'Kırmızı-altın pelerinli süper Admin!',
    palette: { r: '#ef4444', d: '#7f1d1d', y: '#facc15', l: '#fef08a', e: '#0f172a', w: '#ffffff' },
    grid: [
      '...y...y...y....',
      '...yy.yyy.yy....',
      '...yyyylyyyy....',
      '...dddddddddd...',
      '..drrrrrrrrrrd..',
      '..drryyyyyyrrd..',
      '..drylwlwlwyrd..',
      '..drryyyyyyrrd..',
      '..drrrrrrrrrrd..',
      '.drrryyyyyyrrrd.',
      '.drdrrrrrrrdrd..',
      '..ddrrrrrrrdd...',
      '...dddddddddd...',
      '....yy....yy....',
      '....ee....ee....',
      '................',
    ],
  },
  {
    id: 'hacker',
    name: 'Hacker Dot',
    cost: 100,
    desc: 'Yeşil matriks gözlüklü Hacker!',
    palette: { k: '#0f172a', d: '#1e293b', g: '#22c55e', l: '#86efac', s: '#052e16' },
    grid: [
      '....gggggggg....',
      '...gkkkkkkkkd...',
      '..gkkkkkkkkkkd..',
      '..gkdkgkkdkgkd..',
      '..gkgllggllgkd..',
      '..gkgllggllgkd..',
      '..gkggggggggkd..',
      '..gkkkkkkkkkkd..',
      '..gkkggkkggkkd..',
      '..gkkkggggkkkd..',
      '..gkkkkkkkkkkd..',
      '...gssssssssd...',
      '...gggggggggg...',
      '....kk....kk....',
      '....gg....gg....',
      '................',
    ],
  },
  {
    id: 'boss',
    name: 'Bonus Boss Dot',
    cost: 150,
    desc: 'Efsane gökkuşağı kral Dot!',
    palette: {
      y: '#facc15',
      o: '#92400e',
      r: '#f43f5e',
      c: '#22d3ee',
      p: '#a855f7',
      g: '#22c55e',
      l: '#ffffff',
      e: '#0f172a',
    },
    grid: [
      '..yy...y...yy...',
      '..yyyyyyyyyyy...',
      '...yyrryyccyy...',
      '...oooooooooo...',
      '..orrrppppcggo..',
      '..orrrlpppcggo..',
      '..opeyyeeyyego..',
      '..opeyyeeyyego..',
      '..occrryyppggo..',
      '..oggppyyrrcco..',
      '..opprrggccyyo..',
      '...oyyyyyyyyo...',
      '...oooooooooo...',
      '....yy....yy....',
      '....rr....cc....',
      '................',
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
 * Renders a crisp 64x64 pixel-art SVG for the given Dot character.
 * Uses a real 16x16 pixel grid scaled cleanly by 4x (crispEdges).
 */
export function dotPixelSvg(id: DotId, size = 64): string {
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
  return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
