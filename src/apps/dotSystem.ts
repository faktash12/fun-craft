/**
 * Shared Dot companion system (32 finely shaded 20x20 miniature-pixel characters).
 * Rendered at an exact 5x integer scale (100x100px on desktop) with every
 * character's feet/base resting strictly on row 19 (0px gap from bottom edge).
 * On a 5% chance roll, the active Dot casually walks along the bottom floor.
 */

export type DotId =
  | 'blue'
  | 'gold'
  | 'potato'
  | 'pink'
  | 'farmer'
  | 'mc'
  | 'mouse'
  | 'goldfish'
  | 'cat'
  | 'chocolate'
  | 'corn'
  | 'fire'
  | 'phone'
  | 'space'
  | 'ice'
  | 'burger'
  | 'star'
  | 'camel'
  | 'bear'
  | 'goldIngot'
  | 'owl'
  | 'trFlag'
  | 'euFlag'
  | 'pyramid'
  | 'usFlag'
  | 'aizonai'
  | 'dog'
  | 'eiffel'
  | 'pagoda'
  | 'everest'
  | 'anitkabir'
  | 'canakkale';

export interface DotDef {
  id: DotId;
  name: string;
  cost: number;
  desc: string;
  draw: (p: PxBuf) => void;
}

interface DotSaveState {
  stars: number;
  seeded: boolean;
  ownedIds: DotId[];
  selectedId: DotId | null;
}

const DOT_SAVE_KEY = 'funday_dot_save_v1';
const GRID = 20;

export type DotMood = 'normal' | 'blink' | 'winkRight' | 'sleep' | 'happy';
export type DotFrame = 0 | 1 | 2 | 3;

/** Lightweight 20x20 integer pixel buffer for crisp, symmetric, shaded dot sprites. */
class PxBuf {
  private cells: (string | null)[];
  private mood: DotMood;

  constructor(mood: DotMood = 'normal') {
    this.cells = new Array<string | null>(GRID * GRID).fill(null);
    this.mood = mood;
  }

  set(x: number, y: number, color: string | null): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= GRID || iy < 0 || iy >= GRID) return;
    this.cells[iy * GRID + ix] = color;
  }

  get(x: number, y: number): string | null {
    if (x < 0 || x >= GRID || y < 0 || y >= GRID) return null;
    return this.cells[y * GRID + x];
  }

  rect(x: number, y: number, w: number, h: number, color: string): void {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        this.set(x + dx, y + dy, color);
      }
    }
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, color: string): void {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        if (nx * nx + ny * ny <= 1.0) {
          this.set(x, y, color);
        }
      }
    }
  }

  shadedEllipse(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    mid: string,
    light: string,
    dark: string,
  ): void {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        const d = nx * nx + ny * ny;
        if (d <= 1.0) {
          if (nx < -0.18 && ny < -0.18 && d < 0.72) {
            this.set(x, y, light);
          } else if (ny > 0.36 || nx > 0.48) {
            this.set(x, y, dark);
          } else {
            this.set(x, y, mid);
          }
        }
      }
    }
  }

  outline(color: string): void {
    const toMark: [number, number][] = [];
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (this.get(x, y) !== null) continue;
        if (
          this.get(x - 1, y) !== null ||
          this.get(x + 1, y) !== null ||
          this.get(x, y - 1) !== null ||
          this.get(x, y + 1) !== null
        ) {
          toMark.push([x, y]);
        }
      }
    }
    for (const [x, y] of toMark) this.set(x, y, color);
  }

  glossyEyes(lx: number, rx: number, y: number, eyeCol = '#0f172a'): void {
    if (this.mood === 'blink' || this.mood === 'sleep') {
      // Soft closed horizontal eye lines
      this.rect(lx, y + 2, 2, 1, eyeCol);
      this.rect(rx, y + 2, 2, 1, eyeCol);
      return;
    }
    if (this.mood === 'winkRight') {
      // Left eye stays open & glossy, RIGHT eye winks closed!
      this.rect(lx, y, 2, 3, eyeCol);
      this.set(lx, y, '#ffffff');
      this.rect(rx, y + 2, 2, 1, eyeCol);
      return;
    }
    if (this.mood === 'happy') {
      // Joyful upturned ^ ^ pixel eyes
      this.set(lx, y + 1, eyeCol);
      this.set(lx + 1, y, eyeCol);
      this.set(lx + 2, y + 1, eyeCol);
      this.set(rx - 1, y + 1, eyeCol);
      this.set(rx, y, eyeCol);
      this.set(rx + 1, y + 1, eyeCol);
      return;
    }
    this.rect(lx, y, 2, 3, eyeCol);
    this.rect(rx, y, 2, 3, eyeCol);
    this.set(lx, y, '#ffffff');
    this.set(rx, y, '#ffffff');
  }

  feet(color: string, dark: string): void {
    this.rect(5, 17, 3, 2, color);
    this.rect(12, 17, 3, 2, color);
    this.rect(5, 18, 3, 1, dark);
    this.rect(12, 18, 3, 1, dark);
  }

  /** Shift sprite vertically so its lowest opaque pixel rests strictly on row 19 (0px gap). */
  snapToFloor(): void {
    let maxY = -1;
    for (let y = GRID - 1; y >= 0; y--) {
      for (let x = 0; x < GRID; x++) {
        if (this.get(x, y) !== null) {
          maxY = y;
          break;
        }
      }
      if (maxY !== -1) break;
    }
    if (maxY < 0 || maxY === GRID - 1) return;
    const shift = GRID - 1 - maxY;
    for (let y = GRID - 1; y >= 0; y--) {
      for (let x = 0; x < GRID; x++) {
        this.cells[y * GRID + x] = y - shift >= 0 ? this.cells[(y - shift) * GRID + x] : null;
      }
    }
  }

  /**
   * Animate walking feet (1 = left step, 2 = right step) or right-foot kick/wag (3).
   * The planted foot stays strictly on row 19 (0px gap from bottom edge).
   */
  applyWalkFrame(frame: DotFrame): void {
    this.snapToFloor();
    if (frame === 0) return;
    if (frame === 3) {
      // Kick/wag RIGHT foot noticeably out & up while left foot holds firm!
      const footRows: [number, number, string][] = [];
      for (let y = GRID - 2; y < GRID; y++) {
        for (let x = 10; x < GRID; x++) {
          const col = this.cells[y * GRID + x];
          if (col) footRows.push([x, y, col]);
          this.cells[y * GRID + x] = null;
        }
      }
      for (const [x, y, col] of footRows) {
        this.set(x + 2, y - 1, col);
      }
      return;
    }
    const isLeft = frame === 1;
    const startX = isLeft ? 0 : 10;
    const endX = isLeft ? 10 : GRID;
    const dx = isLeft ? -1 : 1;
    const footRows: [number, number, string][] = [];
    for (let y = GRID - 2; y < GRID; y++) {
      for (let x = startX; x < endX; x++) {
        const col = this.cells[y * GRID + x];
        if (col) footRows.push([x, y, col]);
        this.cells[y * GRID + x] = null;
      }
    }
    for (const [x, y, col] of footRows) {
      this.set(x + dx, y - 1, col);
    }
  }

  toSvgRects(walkFrame: DotFrame = 0): string {
    this.applyWalkFrame(walkFrame);
    let out = '';
    for (let y = 0; y < GRID; y++) {
      let x = 0;
      while (x < GRID) {
        const col = this.cells[y * GRID + x];
        if (!col) {
          x++;
          continue;
        }
        let run = 1;
        while (x + run < GRID && this.cells[y * GRID + x + run] === col) run++;
        out += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${col}"/>`;
        x += run;
      }
    }
    return out;
  }
}

export const DOT_CHARS: DotDef[] = [
  {
    id: 'blue',
    name: 'Mavi Dot',
    cost: 5,
    desc: 'Minik pikselli sevimli mavi dost!',
    draw(p) {
      p.rect(9, 1, 2, 3, '#0284c7');
      p.ellipse(10, 1.5, 1.6, 1.2, '#facc15');
      p.feet('#0284c7', '#0c4a6e');
      p.shadedEllipse(10, 10.5, 7.2, 6.8, '#38bdf8', '#bae6fd', '#0284c7');
      p.outline('#0c4a6e');
      p.glossyEyes(6, 12, 9);
      p.rect(5, 12, 2, 1, '#fb7185');
      p.rect(13, 12, 2, 1, '#fb7185');
      p.rect(9, 12, 2, 1, '#0c4a6e');
    },
  },
  {
    id: 'gold',
    name: 'Kral Dot',
    cost: 15,
    desc: 'Altın taçlı parlak pikselli Dot!',
    draw(p) {
      p.feet('#d97706', '#78350f');
      p.shadedEllipse(10, 11.2, 6.8, 6.2, '#facc15', '#fef9c3', '#d97706');
      // Crown
      p.rect(5, 3, 10, 3, '#facc15');
      p.rect(5, 1, 2, 2, '#facc15');
      p.rect(9, 1, 2, 2, '#fef08a');
      p.rect(13, 1, 2, 2, '#facc15');
      p.rect(9, 4, 2, 1, '#ef4444');
      p.set(6, 4, '#38bdf8');
      p.set(13, 4, '#38bdf8');
      p.outline('#78350f');
      p.glossyEyes(6, 12, 10);
      p.rect(5, 13, 2, 1, '#fb7185');
      p.rect(13, 13, 2, 1, '#fb7185');
      p.rect(9, 13, 2, 1, '#92400e');
    },
  },
  {
    id: 'potato',
    name: 'Patates Dot',
    cost: 20,
    desc: 'Benekli, tombiş ve güleryüzlü patates Dot!',
    draw(p) {
      p.feet('#78350f', '#451a03');
      // Plump golden-brown potato body
      p.shadedEllipse(10, 11.2, 6.4, 6.1, '#d99b43', '#f3cf86', '#a46825');
      // Subtle potato dimples/specks
      p.set(6, 6, '#9c6122');
      p.set(13, 7, '#9c6122');
      p.set(14, 13, '#9c6122');
      p.set(7, 15, '#9c6122');
      p.set(12, 15, '#9c6122');
      p.outline('#451a03');
      p.glossyEyes(6, 12, 9, '#0f172a');
      p.set(5, 12, '#fb7185');
      p.set(14, 12, '#fb7185');
      p.rect(9, 12, 2, 1, '#451a03');
    },
  },
  {
    id: 'pink',
    name: 'Fiyonklu Dot',
    cost: 25,
    desc: 'Kadife kurdeleli tatlı pembe Dot!',
    draw(p) {
      p.feet('#db2777', '#831843');
      p.shadedEllipse(10, 11, 7, 6.3, '#f472b6', '#fbcfe8', '#db2777');
      // Cute ribbon bow on top
      p.ellipse(7, 4, 2.6, 2.0, '#e11d48');
      p.ellipse(13, 4, 2.6, 2.0, '#e11d48');
      p.rect(9, 3, 2, 2, '#fbcfe8');
      p.outline('#831843');
      p.glossyEyes(6, 12, 10);
      p.rect(5, 13, 2, 1, '#fb7185');
      p.rect(13, 13, 2, 1, '#fb7185');
      p.rect(9, 13, 2, 1, '#831843');
    },
  },
  {
    id: 'farmer',
    name: 'Çiftçi Dot',
    cost: 30,
    desc: 'Hasır şapkalı tatlı çiftçi Dot!',
    draw(p) {
      // Wheat stalk on right
      p.rect(17, 7, 1, 10, '#16a34a');
      p.rect(16, 6, 2, 3, '#facc15');
      p.set(17, 5, '#fef08a');
      p.feet('#78350f', '#451a03');
      // Blue overalls body + skin head
      p.rect(5, 12, 10, 6, '#2563eb');
      p.rect(5, 15, 10, 3, '#1d4ed8');
      p.rect(6, 12, 2, 2, '#1e3a8a');
      p.rect(12, 12, 2, 2, '#1e3a8a');
      p.set(7, 13, '#facc15');
      p.set(12, 13, '#facc15');
      p.shadedEllipse(10, 9.2, 5.4, 4.4, '#fdba74', '#fed7aa', '#ea580c');
      // Straw hat
      p.rect(3, 5, 14, 2, '#eab308');
      p.rect(5, 2, 10, 3, '#facc15');
      p.rect(5, 4, 10, 1, '#dc2626');
      p.rect(6, 2, 4, 1, '#fef08a');
      p.outline('#451a03');
      p.glossyEyes(7, 11, 8, '#1c1917');
      p.set(6, 11, '#fb7185');
      p.set(13, 11, '#fb7185');
    },
  },
  {
    id: 'mc',
    name: 'Blok Dot',
    cost: 35,
    desc: 'Gölgeli minik pikselli blok dost!',
    draw(p) {
      p.rect(4, 15, 4, 3, '#15803d');
      p.rect(12, 15, 4, 3, '#15803d');
      // Blocky head
      p.rect(4, 3, 12, 12, '#22c55e');
      // Subtle moss pixel texture
      p.rect(5, 4, 3, 2, '#4ade80');
      p.rect(10, 5, 3, 2, '#86efac');
      p.rect(13, 4, 2, 3, '#4ade80');
      p.rect(5, 11, 3, 2, '#16a34a');
      p.rect(12, 12, 3, 2, '#15803d');
      p.rect(8, 13, 4, 2, '#16a34a');
      // Friendly Creeper-style face
      p.rect(6, 6, 3, 3, '#052e16');
      p.rect(11, 6, 3, 3, '#052e16');
      p.rect(9, 9, 2, 3, '#052e16');
      p.rect(7, 11, 6, 2, '#052e16');
      p.rect(7, 13, 2, 1, '#052e16');
      p.rect(11, 13, 2, 1, '#052e16');
      p.outline('#052e16');
    },
  },
  {
    id: 'mouse',
    name: 'Fare Dot',
    cost: 40,
    desc: 'Fareler gibi minik, kocaman kulaklı sevimli dost!',
    draw(p) {
      // Cute curled pink tail (kept above foot rows so walking only moves paws)
      p.set(15, 16, '#f472b6');
      p.set(16, 16, '#f9a8d4');
      p.set(17, 15, '#f9a8d4');
      p.set(17, 14, '#f472b6');
      p.set(18, 13, '#f9a8d4');
      // Petite pink paws
      p.rect(6, 17, 2, 2, '#f9a8d4');
      p.rect(12, 17, 2, 2, '#f9a8d4');
      p.rect(6, 18, 2, 1, '#db2777');
      p.rect(12, 18, 2, 1, '#db2777');
      // Plump, low, small gray mouse body (deliberately shorter like a real mouse!)
      p.shadedEllipse(10, 14.0, 5.4, 3.6, '#9ca3af', '#e5e7eb', '#6b7280');
      // Soft belly highlight
      p.ellipse(10, 15.8, 2.5, 1.4, '#f3f4f6');
      // Big round ears with pink inner centers
      p.ellipse(6.2, 9.6, 2.3, 2.2, '#9ca3af');
      p.ellipse(13.8, 9.6, 2.3, 2.2, '#9ca3af');
      p.ellipse(6.2, 9.8, 1.2, 1.1, '#fda4af');
      p.ellipse(13.8, 9.8, 1.2, 1.1, '#fda4af');
      // Dark soft fur outline
      p.outline('#374151');
      // Glossy eyes, pink nose, and tiny white whiskers
      p.glossyEyes(6, 12, 12, '#0f172a');
      p.rect(9, 14, 2, 1, '#fb7185');
      p.rect(3, 14, 2, 1, '#f9fafb');
      p.rect(15, 14, 2, 1, '#f9fafb');
    },
  },
  {
    id: 'goldfish',
    name: 'Japon Balığı Dot',
    cost: 42,
    desc: 'Turuncu pullu, kıvrık kuyruklu tatlı Japon balığı Dot!',
    draw(p) {
      // Lower flowing fins resting on floor
      p.rect(5, 16, 3, 2, '#fdba74');
      p.rect(10, 16, 3, 2, '#fdba74');
      // Flowing fan tail on the right
      p.rect(14, 8, 2, 7, '#fb923c');
      p.rect(16, 7, 2, 9, '#fdba74');
      p.set(18, 7, '#ffedd5');
      p.set(18, 15, '#ffedd5');
      // Cute dorsal fin on top
      p.rect(6, 5, 5, 2, '#fb923c');
      p.rect(7, 4, 3, 1, '#fdba74');
      // Plump bright orange fish body
      p.shadedEllipse(8.8, 11.4, 5.8, 4.7, '#f97316', '#fde68a', '#ea580c');
      // Creamy belly highlight
      p.ellipse(8.2, 14.0, 3.6, 1.5, '#ffedd5');
      p.outline('#7c2d12');
      // Expressive fish face (cute pair of eyes & tiny bubble!)
      p.glossyEyes(4, 9, 9, '#0f172a');
      p.set(4, 12, '#fb7185');
      p.set(10, 12, '#fb7185');
      // Tiny sky-blue floating water bubble on left
      p.set(1, 7, '#bae6fd');
      p.set(2, 6, '#e0f2fe');
    },
  },
  {
    id: 'cat',
    name: 'Kedi Dot',
    cost: 45,
    desc: 'Kulaklı, bıyıklı tatlı turuncu kedi!',
    draw(p) {
      // Cute curled tail
      p.rect(16, 13, 2, 4, '#ea580c');
      p.rect(17, 11, 1, 3, '#fb923c');
      p.feet('#c2410c', '#7c2d12');
      p.shadedEllipse(10, 11, 6.8, 6.1, '#fb923c', '#fed7aa', '#ea580c');
      // Pointy ears
      p.rect(4, 3, 3, 4, '#fb923c');
      p.rect(5, 4, 1, 2, '#fda4af');
      p.rect(13, 3, 3, 4, '#fb923c');
      p.rect(14, 4, 1, 2, '#fda4af');
      // Cream muzzle & forehead stripes
      p.rect(9, 5, 2, 2, '#c2410c');
      p.ellipse(10, 12.5, 3.2, 2.1, '#fff7ed');
      p.outline('#7c2d12');
      p.glossyEyes(6, 12, 9, '#1c1917');
      p.rect(9, 11, 2, 1, '#fb7185');
      p.rect(9, 12, 2, 1, '#7c2d12');
      p.rect(3, 11, 2, 1, '#fff7ed');
      p.rect(15, 11, 2, 1, '#fff7ed');
    },
  },
  {
    id: 'chocolate',
    name: 'Çikolata Dot',
    cost: 48,
    desc: 'Kareli sütlü, kırmızı paketli tatlı çikolata Dot!',
    draw(p) {
      p.feet('#5c2d16', '#2e1509');
      // Rich milk-chocolate bar
      p.rect(4, 3, 12, 14, '#6f3618');
      // Raised square chocolate blocks on top
      p.rect(5, 4, 4, 3, '#8c4720');
      p.rect(5, 4, 4, 1, '#a85b2c');
      p.rect(11, 4, 4, 3, '#8c4720');
      p.rect(11, 4, 4, 1, '#a85b2c');
      // Smooth mid bar for cute face
      p.rect(5, 8, 10, 4, '#8c4720');
      // Shiny red foil wrapper on bottom with silver rim
      p.rect(4, 13, 12, 4, '#dc2626');
      p.rect(4, 13, 12, 1, '#e5e7eb');
      p.rect(4, 16, 12, 1, '#b91c1c');
      p.outline('#2e1509');
      p.glossyEyes(6, 12, 8, '#0f172a');
      p.set(5, 11, '#fb7185');
      p.set(14, 11, '#fb7185');
      p.rect(9, 11, 2, 1, '#fde68a');
    },
  },
  {
    id: 'corn',
    name: 'Mısır Dot',
    cost: 50,
    desc: 'Yeşil yapraklı altın sarısı tatlı mısır Dot!',
    draw(p) {
      p.feet('#15803d', '#052e16');
      // Tall golden corn cob
      p.shadedEllipse(10, 9.2, 4.9, 7.1, '#facc15', '#fef9c3', '#eab308');
      // Subtle kernel texture spots
      p.set(8, 4, '#ca8a04');
      p.set(11, 4, '#ca8a04');
      p.set(9, 6, '#ca8a04');
      p.set(12, 6, '#ca8a04');
      p.set(8, 12, '#ca8a04');
      p.set(11, 12, '#ca8a04');
      // Green leafy husks cradling the bottom & sides
      p.rect(5, 13, 10, 4, '#22c55e');
      p.rect(8, 13, 4, 1, '#4ade80');
      p.rect(4, 10, 2, 5, '#16a34a');
      p.set(3, 9, '#4ade80');
      p.rect(4, 12, 1, 2, '#4ade80');
      p.rect(14, 10, 2, 5, '#16a34a');
      p.set(16, 9, '#4ade80');
      p.rect(15, 12, 1, 2, '#4ade80');
      p.outline('#052e16');
      p.glossyEyes(6, 12, 8, '#0f172a');
      p.set(6, 11, '#fb7185');
      p.set(13, 11, '#fb7185');
      p.rect(9, 11, 2, 1, '#78350f');
    },
  },
  {
    id: 'fire',
    name: 'Ateş Dot',
    cost: 55,
    desc: 'Parlak alevli sıcak pikselli Dot!',
    draw(p) {
      p.feet('#b91c1c', '#7f1d1d');
      // Layered flame tips on top!
      p.rect(9, 1, 2, 3, '#ef4444');
      p.rect(8, 3, 4, 2, '#f97316');
      p.rect(5, 3, 2, 3, '#ef4444');
      p.rect(13, 3, 2, 3, '#ef4444');
      p.rect(6, 5, 2, 2, '#f97316');
      p.rect(12, 5, 2, 2, '#f97316');
      // Shaded fiery body
      p.shadedEllipse(10, 11.4, 7.1, 6.3, '#f97316', '#fde047', '#dc2626');
      // Bright inner yellow flame belly
      p.ellipse(10, 12.2, 4.2, 4.1, '#facc15');
      p.ellipse(10, 13.0, 2.3, 2.3, '#fef9c3');
      // Soft ember outline
      p.outline('#7c2d12');
      p.glossyEyes(6, 12, 9, '#1c1917');
      p.rect(5, 12, 2, 1, '#fb7185');
      p.rect(13, 12, 2, 1, '#fb7185');
      p.rect(9, 12, 2, 1, '#7c2d12');
    },
  },
  {
    id: 'phone',
    name: 'Telefon Dot',
    cost: 58,
    desc: 'Parlak ekranlı, renkli uygulamalı akıllı telefon Dot!',
    draw(p) {
      p.feet('#334155', '#0f172a');
      // Rounded smartphone casing
      p.rect(4, 2, 12, 15, '#1e293b');
      p.rect(5, 2, 10, 1, '#475569');
      // Speaker slot & home button
      p.rect(8, 3, 4, 1, '#64748b');
      p.rect(9, 15, 2, 1, '#94a3b8');
      // Glowing sky-blue screen
      p.rect(5, 5, 10, 9, '#38bdf8');
      p.rect(6, 5, 4, 3, '#bae6fd');
      // Colorful mini app icon dots at bottom of screen
      p.set(6, 12, '#ef4444');
      p.set(8, 12, '#22c55e');
      p.set(10, 12, '#facc15');
      p.set(12, 12, '#ec4899');
      p.outline('#0f172a');
      // Cute face right on the glowing screen!
      p.glossyEyes(6, 12, 7, '#0f172a');
      p.rect(9, 10, 2, 1, '#0c4a6e');
    },
  },
  {
    id: 'space',
    name: 'Uzay Dot',
    cost: 60,
    desc: 'Cam vizörlü minik astronot Dot!',
    draw(p) {
      p.rect(9, 1, 2, 2, '#f97316');
      p.rect(9, 3, 2, 1, '#94a3b8');
      p.feet('#cbd5e1', '#334155');
      p.shadedEllipse(10, 11, 7.2, 6.5, '#f8fafc', '#ffffff', '#cbd5e1');
      // Glowing curved cyan glass visor
      p.ellipse(10, 9.5, 4.9, 3.6, '#06b6d4');
      p.rect(6, 7, 3, 2, '#cffafe');
      p.set(7, 6, '#ffffff');
      p.rect(6, 10, 8, 2, '#0e7490');
      // Suit control buttons
      p.rect(7, 14, 2, 1, '#f97316');
      p.rect(10, 14, 2, 1, '#22c55e');
      p.outline('#1e293b');
      p.glossyEyes(7, 11, 8, '#0f172a');
    },
  },
  {
    id: 'ice',
    name: 'Buz Dot',
    cost: 62,
    desc: 'Pırıl pırıl parlayan soğuk buz küpü Dot!',
    draw(p) {
      p.feet('#0284c7', '#0c4a6e');
      // Sparkling translucent-style ice block
      p.rect(4, 4, 12, 13, '#38bdf8');
      p.rect(5, 4, 10, 10, '#7dd3fc');
      p.rect(4, 14, 12, 3, '#0284c7');
      // Crisp white diagonal shine streaks
      p.rect(5, 5, 4, 2, '#e0f2fe');
      p.set(6, 5, '#ffffff');
      p.set(5, 7, '#e0f2fe');
      p.set(13, 6, '#e0f2fe');
      p.set(12, 7, '#bae6fd');
      // Frosty sparkle highlight on top-left corner
      p.set(3, 4, '#e0f2fe');
      p.outline('#0c4a6e');
      p.glossyEyes(6, 12, 9, '#0c4a6e');
      p.set(5, 12, '#fb7185');
      p.set(14, 12, '#fb7185');
      p.rect(9, 12, 2, 1, '#0c4a6e');
    },
  },
  {
    id: 'burger',
    name: 'Funburger Dot',
    cost: 65,
    desc: 'Susamlı, peynirli nefis mini burger Dot!',
    draw(p) {
      p.feet('#b45309', '#451a03');
      // Golden fluffy sesame top bun
      p.shadedEllipse(10, 7.8, 6.8, 4.4, '#f59e0b', '#fde68a', '#d97706');
      // Bottom bun
      p.rect(4, 15, 12, 3, '#d97706');
      p.rect(5, 17, 10, 1, '#b45309');
      // Juicy patty
      p.rect(3, 13, 14, 2, '#78350f');
      p.rect(4, 13, 12, 1, '#92400e');
      // Melted cheese wave
      p.rect(3, 11, 14, 2, '#facc15');
      p.set(5, 13, '#facc15');
      p.set(13, 13, '#facc15');
      // Fresh green lettuce ruffle
      p.rect(3, 10, 14, 1, '#22c55e');
      p.set(4, 11, '#4ade80');
      p.set(9, 11, '#4ade80');
      p.set(15, 11, '#4ade80');
      // Sesame seeds on crown
      p.set(7, 4, '#fef9c3');
      p.set(10, 4, '#fef9c3');
      p.set(13, 4, '#fef9c3');
      p.outline('#451a03');
      p.glossyEyes(6, 12, 6, '#0f172a');
      p.set(5, 9, '#fb7185');
      p.set(14, 9, '#fb7185');
      p.rect(9, 8, 2, 1, '#78350f');
    },
  },
  {
    id: 'star',
    name: 'Yıldız Dot',
    cost: 70,
    desc: 'Işıltılı altın pikselli yıldız Dot!',
    draw(p) {
      // Crisp 5-point chunky star silhouette
      p.rect(9, 2, 2, 3, '#facc15');
      p.rect(8, 5, 4, 2, '#facc15');
      p.rect(2, 7, 16, 2, '#facc15');
      p.rect(3, 9, 14, 2, '#facc15');
      p.rect(5, 11, 10, 3, '#facc15');
      p.rect(4, 14, 4, 3, '#f59e0b');
      p.rect(12, 14, 4, 3, '#f59e0b');
      p.rect(3, 17, 3, 2, '#d97706');
      p.rect(14, 17, 3, 2, '#d97706');
      // Glossy top-left highlights
      p.rect(9, 3, 1, 3, '#fef9c3');
      p.rect(4, 7, 5, 1, '#fef9c3');
      p.rect(6, 8, 4, 2, '#fef08a');
      p.outline('#92400e');
      p.glossyEyes(6, 12, 9, '#1c1917');
      p.rect(5, 12, 2, 1, '#fb7185');
      p.rect(13, 12, 2, 1, '#fb7185');
      p.rect(9, 12, 2, 1, '#92400e');
    },
  },
  {
    id: 'camel',
    name: 'Deve Dot',
    cost: 75,
    desc: 'Çift hörgüçlü sevimli çöl devesi Dot!',
    draw(p) {
      // Sturdy desert legs
      p.rect(4, 14, 2, 5, '#d97706');
      p.rect(8, 15, 2, 4, '#b45309');
      p.rect(12, 14, 2, 5, '#d97706');
      p.rect(15, 15, 2, 4, '#b45309');
      p.rect(4, 18, 2, 1, '#78350f');
      p.rect(8, 18, 2, 1, '#78350f');
      p.rect(12, 18, 2, 1, '#78350f');
      p.rect(15, 18, 2, 1, '#78350f');
      // Plump body
      p.shadedEllipse(10.5, 12.2, 6.1, 3.2, '#f59e0b', '#fde68a', '#b45309');
      // Two classic humps
      p.ellipse(8.2, 8.4, 2.3, 2.5, '#d97706');
      p.ellipse(7.8, 7.8, 1.2, 1.1, '#fde68a');
      p.ellipse(13.2, 8.4, 2.3, 2.5, '#d97706');
      p.ellipse(12.8, 7.8, 1.2, 1.1, '#fde68a');
      // Cute tail on right
      p.set(17, 11, '#b45309');
      p.set(18, 12, '#78350f');
      // Long neck + friendly camel head on left
      p.rect(3, 6, 3, 6, '#f59e0b');
      p.rect(5, 7, 1, 5, '#d97706');
      p.shadedEllipse(4.2, 5.4, 2.7, 2.0, '#f59e0b', '#fde68a', '#d97706');
      p.set(5, 2, '#d97706');
      p.set(6, 3, '#b45309');
      p.outline('#451a03');
      // Cute side eye & rosy cheek
      p.set(3, 5, '#0f172a');
      p.set(3, 4, '#ffffff');
      p.set(2, 6, '#fb7185');
    },
  },
  {
    id: 'bear',
    name: 'Ayı Dot',
    cost: 80,
    desc: 'Yuvarlak kulaklı, pofuduk kahverengi ayı Dot!',
    draw(p) {
      p.feet('#78350f', '#451a03');
      // Chubby shaded teddy bear body
      p.shadedEllipse(10, 11.4, 7.0, 6.2, '#92400e', '#c26d27', '#78350f');
      // Cozy round teddy ears with soft tan insides
      p.ellipse(5.2, 4.8, 2.5, 2.4, '#92400e');
      p.ellipse(14.8, 4.8, 2.5, 2.4, '#92400e');
      p.ellipse(5.2, 5.0, 1.3, 1.2, '#fde68a');
      p.ellipse(14.8, 5.0, 1.3, 1.2, '#fde68a');
      // Warm honey-tan belly patch
      p.ellipse(10, 15.0, 3.6, 2.2, '#fde68a');
      // Cream muzzle
      p.ellipse(10, 11.6, 3.1, 2.1, '#fef3c7');
      // Dark chocolate outline
      p.outline('#451a03');
      // Glossy eyes, rosy cheeks, button nose & tiny smile
      p.glossyEyes(6, 12, 8, '#0f172a');
      p.set(5, 11, '#fb7185');
      p.set(14, 11, '#fb7185');
      p.rect(9, 10, 2, 1, '#1c1917');
      p.rect(9, 12, 2, 1, '#451a03');
    },
  },
  {
    id: 'goldIngot',
    name: 'Altın Dot',
    cost: 85,
    desc: 'Işıltılı parlak külçe altın Dot!',
    draw(p) {
      p.feet('#b45309', '#451a03');
      // Sparkling beveled gold bullion bar
      p.rect(5, 5, 10, 1, '#fef9c3');
      p.rect(4, 6, 12, 2, '#fde047');
      p.rect(3, 8, 14, 6, '#facc15');
      p.rect(3, 14, 14, 3, '#eab308');
      p.rect(3, 16, 14, 1, '#ca8a04');
      // Diagonal metallic white/yellow shine
      p.rect(5, 8, 2, 5, '#fef08a');
      p.set(6, 7, '#ffffff');
      p.set(13, 6, '#fef9c3');
      p.outline('#78350f');
      // Floating shine glint pixels
      p.set(2, 4, '#fef08a');
      p.set(17, 5, '#fef9c3');
      p.glossyEyes(6, 12, 9, '#1c1917');
      p.set(5, 12, '#fb7185');
      p.set(14, 12, '#fb7185');
      p.rect(9, 12, 2, 1, '#78350f');
    },
  },
  {
    id: 'owl',
    name: 'Baykuş Dot',
    cost: 90,
    desc: 'Kocaman gözlü sevimli baykuş Dot!',
    draw(p) {
      p.rect(6, 17, 2, 2, '#f59e0b');
      p.rect(12, 17, 2, 2, '#f59e0b');
      // Cozy wings & feathered body
      p.shadedEllipse(10, 11, 7.1, 6.6, '#b45309', '#d97706', '#78350f');
      // Little ear tufts
      p.rect(4, 3, 3, 3, '#92400e');
      p.rect(13, 3, 3, 3, '#92400e');
      // Cream tummy feathers
      p.ellipse(10, 13.8, 3.8, 3.2, '#fde68a');
      p.set(8, 13, '#d97706');
      p.set(11, 13, '#d97706');
      p.set(9, 15, '#d97706');
      // Big expressive white eye rings
      p.ellipse(7, 8.8, 2.5, 2.5, '#fffbeb');
      p.ellipse(13, 8.8, 2.5, 2.5, '#fffbeb');
      // Golden beak
      p.rect(9, 10, 2, 2, '#f59e0b');
      p.outline('#451a03');
      p.glossyEyes(6, 12, 8, '#0f172a');
    },
  },
  {
    id: 'trFlag',
    name: 'Türk Bayrağı Dot',
    cost: 95,
    desc: 'Al yıldızlı, beyaz hilalli şanlı Türk bayrağı Dot!',
    draw(p) {
      // Wooden flagpole + gold finial + stand base
      p.rect(2, 2, 2, 16, '#92400e');
      p.rect(2, 2, 1, 16, '#d97706');
      p.rect(2, 1, 2, 1, '#facc15');
      p.rect(1, 17, 4, 2, '#78350f');
      // Crimson red flag body
      p.rect(4, 3, 15, 11, '#dc2626');
      p.rect(4, 12, 15, 2, '#b91c1c');
      // Crisp white crescent (hilal)
      p.ellipse(9.2, 8.2, 2.9, 2.9, '#ffffff');
      p.ellipse(10.1, 8.2, 2.2, 2.3, '#dc2626');
      // Crisp white star (yıldız)
      p.set(14, 7, '#ffffff');
      p.rect(13, 8, 3, 1, '#ffffff');
      p.set(14, 9, '#ffffff');
      p.set(15, 9, '#ffffff');
      p.outline('#450a0a');
    },
  },
  {
    id: 'euFlag',
    name: 'Avrupa Bayrağı Dot',
    cost: 98,
    desc: 'Mavi zeminli altın yıldızlı Avrupa bayrağı Dot!',
    draw(p) {
      // Wooden flagpole + gold finial + stand base
      p.rect(2, 2, 2, 16, '#92400e');
      p.rect(2, 2, 1, 16, '#d97706');
      p.rect(2, 1, 2, 1, '#facc15');
      p.rect(1, 17, 4, 2, '#78350f');
      // Royal blue flag body
      p.rect(4, 3, 15, 11, '#1d4ed8');
      p.rect(4, 12, 15, 2, '#1e3a8a');
      // Circular ring of golden stars
      const stars: [number, number][] = [
        [11, 5],
        [13, 6],
        [14, 8],
        [13, 10],
        [11, 11],
        [9, 10],
        [8, 8],
        [9, 6],
      ];
      for (const [sx, sy] of stars) p.set(sx, sy, '#facc15');
      p.outline('#172554');
    },
  },
  {
    id: 'pyramid',
    name: 'Mısır Piramidi Dot',
    cost: 100,
    desc: 'Altın kum taşlı antik piramit Dot!',
    draw(p) {
      // Build stepped golden Egyptian pyramid (sunlit left, shaded right)
      for (let y = 2; y <= 18; y++) {
        const half = Math.min(8, Math.floor((y - 2) / 2) + 1);
        for (let x = 10 - half; x < 10 + half; x++) {
          const isLit = x < 10;
          const isCourse = y === 6 || y === 10 || y === 14;
          let col = isLit ? '#facc15' : '#d97706';
          if (isLit && x === 10 - half) col = '#fef08a';
          if (!isLit && x === 10 + half - 1) col = '#b45309';
          if (isCourse) col = isLit ? '#eab308' : '#b45309';
          p.set(x, y, col);
        }
      }
      // Small arched doorway at base
      p.rect(9, 15, 2, 4, '#451a03');
      p.rect(9, 14, 2, 1, '#78350f');
      p.outline('#451a03');
      // Friendly cute face on the sunny pyramid wall
      p.glossyEyes(6, 12, 10, '#1c1917');
      p.set(5, 13, '#fb7185');
      p.set(14, 13, '#fb7185');
    },
  },
  {
    id: 'usFlag',
    name: 'Amerikan Bayrağı Dot',
    cost: 105,
    desc: 'Kırmızı-beyaz çizgili, yıldızlı Amerikan bayrağı Dot!',
    draw(p) {
      // Wooden flagpole + gold finial + stand base
      p.rect(2, 2, 2, 16, '#92400e');
      p.rect(2, 2, 1, 16, '#d97706');
      p.rect(2, 1, 2, 1, '#facc15');
      p.rect(1, 17, 4, 2, '#78350f');
      // Red & white horizontal stripes
      for (let y = 3; y <= 13; y++) {
        p.rect(4, y, 15, 1, y % 2 === 1 ? '#dc2626' : '#f8fafc');
      }
      // Dark blue canton + white star dots
      p.rect(4, 3, 7, 6, '#1e3a8a');
      for (const [sx, sy] of [
        [5, 4],
        [7, 4],
        [9, 4],
        [6, 6],
        [8, 6],
        [5, 7],
        [7, 7],
        [9, 7],
      ]) {
        p.set(sx, sy, '#ffffff');
      }
      p.outline('#1e293b');
    },
  },
  {
    id: 'aizonai',
    name: 'Aizonai Dot',
    cost: 110,
    desc: 'Antik mermer sütunlu ünlü Aizanoi Zeus Tapınağı Dot!',
    draw(p) {
      // Stepped stone foundation
      p.rect(2, 16, 16, 2, '#d6d3d1');
      p.rect(3, 15, 14, 1, '#e7e5e4');
      // Dark inner sanctuary behind marble columns
      p.rect(4, 8, 12, 7, '#57534e');
      // Four tall fluted ivory marble columns
      for (const cx of [4, 7, 11, 14]) {
        p.rect(cx, 8, 2, 7, '#f5f5f4');
        p.rect(cx + 1, 8, 1, 7, '#d6d3d1');
      }
      // Architrave beam above columns
      p.rect(2, 6, 16, 2, '#fef9c3');
      p.rect(2, 7, 16, 1, '#d6d3d1');
      // Classic Greek triangular pediment roof
      p.rect(4, 5, 12, 1, '#f5f5f4');
      p.rect(6, 4, 8, 1, '#fef9c3');
      p.rect(8, 3, 4, 1, '#ffffff');
      p.outline('#44403c');
      // Cute friendly eyes peeking out from the temple pediment!
      p.glossyEyes(6, 12, 10, '#1c1917');
    },
  },
  {
    id: 'dog',
    name: 'Köpek Dot',
    cost: 120,
    desc: 'Sarkık kulaklı mutlu köpek Dot!',
    draw(p) {
      // Cute wagging tail
      p.rect(16, 12, 2, 3, '#d97706');
      p.feet('#92400e', '#451a03');
      // Head & body
      p.shadedEllipse(10, 11, 6.5, 6.1, '#d97706', '#fde68a', '#b45309');
      // Floppy puppy ears
      p.rect(2, 6, 3, 6, '#78350f');
      p.rect(15, 6, 3, 6, '#78350f');
      // Cream snout
      p.ellipse(10, 12.6, 3.4, 2.4, '#fffbeb');
      // Happy nose & rosy tongue
      p.rect(9, 11, 2, 1, '#1c1917');
      p.rect(9, 13, 2, 2, '#fb7185');
      p.outline('#451a03');
      p.glossyEyes(6, 12, 8, '#1c1917');
    },
  },
  {
    id: 'eiffel',
    name: 'Eyfel Kulesi Dot',
    cost: 125,
    desc: 'Paris simgesi uzun ve zarif Eyfel Kulesi Dot!',
    draw(p) {
      // Spire tip
      p.rect(9, 1, 2, 2, '#d97706');
      p.set(9, 1, '#fef08a');
      // Upper lattice tower
      p.rect(9, 3, 2, 4, '#b45309');
      // Top observation deck
      p.rect(7, 7, 6, 1, '#d97706');
      // Middle tapered iron body
      p.rect(8, 8, 4, 4, '#b45309');
      p.rect(7, 10, 6, 2, '#d97706');
      // Lower observation deck
      p.rect(6, 12, 8, 2, '#f59e0b');
      // Iconic sweeping base legs with open arch!
      p.rect(5, 14, 3, 2, '#b45309');
      p.rect(12, 14, 3, 2, '#b45309');
      p.rect(4, 16, 3, 2, '#92400e');
      p.rect(13, 16, 3, 2, '#92400e');
      p.rect(3, 17, 3, 1, '#78350f');
      p.rect(14, 17, 3, 1, '#78350f');
      p.outline('#451a03');
      // Cute shiny eyes on the middle deck
      p.glossyEyes(6, 12, 11, '#1c1917');
    },
  },
  {
    id: 'pagoda',
    name: 'Japon İmparator Kulesi Dot',
    cost: 130,
    desc: 'Kırmızı duvarlı, katlı Japon imparator kulesi Dot!',
    draw(p) {
      // Golden spire finial
      p.rect(9, 1, 2, 3, '#facc15');
      p.set(9, 1, '#fef9c3');
      // Tier 1 (topmost red room & sweeping dark roof)
      p.rect(7, 4, 6, 1, '#1e293b');
      p.rect(5, 5, 10, 1, '#334155');
      p.rect(7, 6, 6, 2, '#dc2626');
      p.set(9, 6, '#fef08a');
      // Tier 2 (middle)
      p.rect(5, 8, 10, 1, '#1e293b');
      p.rect(3, 9, 14, 1, '#334155');
      p.rect(6, 10, 8, 2, '#dc2626');
      p.set(7, 10, '#fef08a');
      p.set(12, 10, '#fef08a');
      // Tier 3 (wide lower hall)
      p.rect(4, 12, 12, 1, '#1e293b');
      p.rect(2, 13, 16, 1, '#334155');
      p.rect(5, 14, 10, 3, '#b91c1c');
      p.rect(5, 14, 10, 1, '#dc2626');
      // Golden base platform
      p.rect(4, 17, 12, 1, '#78350f');
      p.outline('#0f172a');
      p.glossyEyes(6, 12, 14, '#1c1917');
    },
  },
  {
    id: 'everest',
    name: 'Everest Dağı Dot',
    cost: 140,
    desc: 'Karlı zirvesi ve bayrağıyla dev Everest Dağı Dot!',
    draw(p) {
      // Tiny red summit climber flag!
      p.rect(10, 1, 1, 3, '#1e293b');
      p.rect(11, 1, 2, 1, '#ef4444');
      // Towering mountain triangle silhouette (snow summit + rocky slopes)
      for (let y = 3; y <= 18; y++) {
        const half = Math.min(8, Math.floor((y - 3) * 0.56) + 1);
        for (let x = 10 - half; x < 10 + half; x++) {
          const isLit = x < 10;
          const isSnow = y <= 9 || (y === 10 && (x === 7 || x === 9 || x === 11 || x === 12));
          if (isSnow) {
            p.set(x, y, isLit ? '#ffffff' : '#bae6fd');
          } else {
            p.set(x, y, isLit ? '#64748b' : '#475569');
          }
        }
      }
      // Subtle icy rock ridges
      p.set(6, 14, '#334155');
      p.set(13, 15, '#334155');
      p.set(14, 16, '#334155');
      p.outline('#1e293b');
      // Cute happy glossy eyes on the snowy mountain face
      p.glossyEyes(6, 12, 12, '#0f172a');
      p.set(5, 15, '#fb7185');
      p.set(14, 15, '#fb7185');
    },
  },
  {
    id: 'anitkabir',
    name: 'Anıtkabir Dot',
    cost: 150,
    desc: 'Sütunlu mermer anıt mezarı ile Anıtkabir Dot!',
    draw(p) {
      // Grand stepped travertine stone base
      p.rect(1, 17, 18, 2, '#d6d3d1');
      p.rect(2, 15, 16, 2, '#e7e5e4');
      // Recessed Hall of Honor interior
      p.rect(3, 8, 14, 7, '#78716c');
      // Iconic row of tall slender travertine columns
      for (const cx of [3, 5, 7, 9, 11, 13, 15]) {
        p.rect(cx, 8, 1, 7, '#fef3c7');
      }
      // Monumental wide flat roof frieze
      p.rect(2, 5, 16, 3, '#fef3c7');
      p.rect(2, 5, 16, 1, '#ffffff');
      p.rect(2, 7, 16, 1, '#d6d3d1');
      // Subtle relief accents on frieze
      for (const rx of [4, 8, 12, 15]) p.set(rx, 6, '#d6d3d1');
      // Warm honor glow at doorway center
      p.set(10, 14, '#facc15');
      p.outline('#44403c');
    },
  },
  {
    id: 'canakkale',
    name: 'Çanakkale Dot',
    cost: 155,
    desc: 'Dört ayak üstünde yükselen Çanakkale Şehitleri Abidesi Dot!',
    draw(p) {
      // Grand stepped memorial terrace
      p.rect(2, 17, 16, 2, '#d6d3d1');
      p.rect(3, 16, 14, 1, '#f5f5f4');
      // Monumental open-arch legs
      p.rect(4, 6, 3, 10, '#f5f5f4');
      p.rect(6, 6, 1, 10, '#d6d3d1');
      p.rect(13, 6, 3, 10, '#f5f5f4');
      p.rect(13, 6, 1, 10, '#d6d3d1');
      // Honor plaque/flame accent beneath arch
      p.rect(9, 14, 2, 2, '#dc2626');
      p.set(9, 13, '#facc15');
      // Wide overhanging flat canopy roof
      p.rect(2, 3, 16, 3, '#fef3c7');
      p.rect(2, 3, 16, 1, '#ffffff');
      p.rect(3, 6, 14, 1, '#a8a29e');
      p.outline('#44403c');
    },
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

const svgCache = new Map<string, string>();

/**
 * Renders a crisp miniature-pixel 20x20 SVG for the given Dot character.
 * Scales cleanly to exactly 100x100px (5px per pixel) with 0px bottom gap.
 */
export function dotPixelSvg(
  id: DotId,
  size = 100,
  walkFrame: DotFrame = 0,
  mood: DotMood = 'normal',
): string {
  const key = `${id}:${size}:${walkFrame}:${mood}`;
  const cached = svgCache.get(key);
  if (cached) return cached;
  const def = DOT_CHARS.find((d) => d.id === id);
  if (!def) return '';
  const buf = new PxBuf(mood);
  def.draw(buf);
  const svg = `<svg viewBox="0 0 ${GRID} ${GRID}" width="${size}" height="${size}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${buf.toSvgRects(walkFrame)}</svg>`;
  svgCache.set(key, svg);
  return svg;
}
