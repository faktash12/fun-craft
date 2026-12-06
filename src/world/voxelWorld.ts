import { BLOCK_ID, CHUNK_SIZE, WORLD_Y, getBlockDef } from '../constants/blocks';

export type BiomeKind = 'meadow' | 'pine' | 'snow' | 'desert' | 'bamboo' | 'sea';

export interface MineLightPos {
  x: number;
  y: number;
  z: number;
}

export interface MonsterSpawn {
  kind: 'spider' | 'cave_spider' | 'zombie' | 'skeleton' | 'creeper' | 'enderman' | 'blaze' | 'warden';
  x: number;
  y: number;
  z: number;
}

export interface AnimalSpawn {
  kind: 'chicken' | 'cow' | 'sheep' | 'pig' | 'dog' | 'cat' | 'panda';
  x: number;
  y: number;
  z: number;
}

export interface VillagerSpawn {
  x: number;
  y: number;
  z: number;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1337;
}

function hash2D(seed: number, x: number, z: number): number {
  let h = seed ^ Math.imul(x, 374761393) ^ Math.imul(z, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function hash3D(seed: number, x: number, y: number, z: number): number {
  let h = seed ^ Math.imul(x, 374761393) ^ Math.imul(y, 1442695041) ^ Math.imul(z, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function noise2D(seed: number, x: number, z: number): number {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = smoothstep(x - x0);
  const fz = smoothstep(z - z0);

  const v00 = hash2D(seed, x0, z0);
  const v10 = hash2D(seed, x0 + 1, z0);
  const v01 = hash2D(seed, x0, z0 + 1);
  const v11 = hash2D(seed, x0 + 1, z0 + 1);

  const nx0 = v00 + (v10 - v00) * fx;
  const nx1 = v01 + (v11 - v01) * fx;
  return nx0 + (nx1 - nx0) * fz;
}

export function chunkKey(cx: number, cz: number): string {
  return `${cx},${cz}`;
}

export function worldToChunk(w: number): number {
  return Math.floor(w / CHUNK_SIZE);
}

export function worldToLocal(w: number): number {
  return ((w % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
}

export class VoxelWorld {
  readonly chunks = new Map<string, Int8Array>();
  readonly chunkTorches = new Map<string, MineLightPos[]>();
  readonly monsterSpawns: MonsterSpawn[] = [];
  readonly animalSpawns: AnimalSpawn[] = [];
  readonly villagerSpawns: VillagerSpawn[] = [];
  readonly golemSpawn: VillagerSpawn = { x: -2.5, y: 15, z: -9.5 };
  readonly villageCenter = { x: -2.5, z: -9.5 };
  readonly villageRadius = 11.5;
  readonly spawnPos = { x: 0.5, y: 15, z: 0.5 };
  readonly seedCode: string;
  readonly seedNum: number;
  readonly dimension: 'overworld' | 'nether' | 'end';

  constructor(seedCode = 'FUNCRAFT-1', dimension: 'overworld' | 'nether' | 'end' = 'overworld') {
    this.seedCode = seedCode.trim() || 'FUNCRAFT-1';
    this.dimension = dimension;
    const salt = dimension === 'nether' ? ':NETHER' : dimension === 'end' ? ':END' : '';
    this.seedNum = hashString(this.seedCode + salt);

    if (dimension === 'nether') {
      this.spawnPos = { x: 0.5, y: 14, z: 0.5 };
      this.monsterSpawns.push(
        { kind: 'blaze', x: -7.5, y: 14, z: -4.5 },
        { kind: 'blaze', x: 8.5, y: 14, z: 4.5 },
        { kind: 'skeleton', x: 0.5, y: 14, z: -10.5 },
      );
    } else if (dimension === 'end') {
      this.spawnPos = { x: 0.5, y: 14, z: 0.5 };
      this.ensureChunksAround(this.spawnPos.x, this.spawnPos.z, 2);
      this.monsterSpawns.push(
        { kind: 'enderman', x: -10.5, y: 14, z: -6.5 },
        { kind: 'enderman', x: 11.5, y: 14, z: -8.5 },
      );
    } else {
      this.ensureChunksAround(this.spawnPos.x, this.spawnPos.z, 2);
      this.initStarterEntities();
    }
  }

  private initStarterEntities(): void {
    const surfaceAnimals: Array<[AnimalSpawn['kind'], number, number]> = [
      ['chicken', -12, -10],
      ['cow', -15, 8],
      ['sheep', 14, 12],
      ['panda', -20, -6],
    ];

    for (const [kind, ax, az] of surfaceAnimals) {
      const sy = this.getSurfaceY(ax, az);
      this.animalSpawns.push({ kind, x: ax + 0.5, y: sy + 1.1, z: az + 0.5 });
    }

    for (const [vx, vz] of [
      [-11, -7],
      [-4, -9],
      [7, -7],
    ]) {
      const sy = this.getSurfaceY(vx, vz);
      this.villagerSpawns.push({ x: vx + 0.5, y: sy + 1.1, z: vz + 0.5 });
    }

    const gSy = this.getSurfaceY(-3, -10);
    this.golemSpawn.x = this.villageCenter.x;
    this.golemSpawn.y = gSy + 1.1;
    this.golemSpawn.z = this.villageCenter.z;

    this.monsterSpawns.push(
      { kind: 'cave_spider', x: 25.5, y: 6.2, z: 9.5 },
      { kind: 'enderman', x: 26.5, y: 6.1, z: 6.5 },
      { kind: 'warden', x: -15.5, y: 5.1, z: 7.5 },
      { kind: 'creeper', x: -24.5, y: (this.getSurfaceY(-25, -18) ?? 13) + 1.2, z: -18.5 },
    );
  }

  inBounds(_x: number, y: number, _z: number): boolean {
    return y >= 0 && y < WORLD_Y;
  }

  private localIdx(lx: number, y: number, lz: number): number {
    return lx + lz * CHUNK_SIZE + y * CHUNK_SIZE * CHUNK_SIZE;
  }

  getBiomeAt(wx: number, wz: number): BiomeKind {
    if (wx >= -28 && wx <= -17 && wz >= -14 && wz <= 2) return 'bamboo';
    if (Math.hypot(wx, wz) < 24) return 'meadow';

    const temp = noise2D(this.seedNum + 101, wx * 0.022, wz * 0.022);
    const moist = noise2D(this.seedNum + 202, wx * 0.022, wz * 0.022);
    const ocean = noise2D(this.seedNum + 303, wx * 0.018, wz * 0.018);

    if (ocean < 0.15) return 'sea';
    if (temp > 0.64 && moist < 0.48) return 'desert';
    if (temp < 0.34) return 'snow';
    if (moist > 0.64 && temp >= 0.45) return 'bamboo';
    if (moist > 0.48 && temp < 0.56) return 'pine';
    return 'meadow';
  }

  getSurfaceY(wx: number, wz: number): number {
    if (this.dimension === 'nether') {
      if (Math.hypot(wx, wz) < 6) return 12;
      const n = noise2D(this.seedNum + 404, wx * 0.09, wz * 0.09);
      return Math.max(10, Math.min(18, Math.round(11 + n * 7)));
    }
    if (this.dimension === 'end') {
      if (Math.hypot(wx, wz) < 16) return 12;
      const n = noise2D(this.seedNum + 455, wx * 0.08, wz * 0.08);
      return Math.max(11, Math.min(16, Math.round(11 + n * 5)));
    }

    if (wx >= -16 && wx <= 28 && wz >= -16 && wz <= 14) return 13;
    const biome = this.getBiomeAt(wx, wz);
    if (biome === 'sea') return 10;

    const h1 = noise2D(this.seedNum + 505, wx * 0.055, wz * 0.055);
    const h2 = noise2D(this.seedNum + 606, wx * 0.14, wz * 0.14);
    const base = 11 + h1 * 7 + h2 * 2;
    return Math.max(10, Math.min(20, Math.round(base)));
  }

  private isMeadowPond(wx: number, wz: number): boolean {
    return Math.hypot((wx - 11) / 3.4, wz / 3.0) <= 1;
  }

  ensureChunk(cx: number, cz: number): Int8Array {
    const key = chunkKey(cx, cz);
    const existing = this.chunks.get(key);
    if (existing) return existing;

    const chunk = new Int8Array(CHUNK_SIZE * WORLD_Y * CHUNK_SIZE).fill(BLOCK_ID.EMPTY);
    const torches: MineLightPos[] = [];

    if (this.dimension === 'nether') {
      this.generateNetherChunk(chunk, torches, cx, cz);
    } else if (this.dimension === 'end') {
      this.generateEndChunk(chunk, torches, cx, cz);
    } else {
      this.generateOverworldChunk(chunk, torches, cx, cz);
    }

    this.chunks.set(key, chunk);
    if (torches.length > 0) {
      this.chunkTorches.set(key, torches);
    }
    return chunk;
  }

  ensureChunksAround(wx: number, wz: number, radiusChunks: number): string[] {
    const pcx = worldToChunk(Math.floor(wx));
    const pcz = worldToChunk(Math.floor(wz));
    const created: string[] = [];

    for (let cx = pcx - radiusChunks; cx <= pcx + radiusChunks; cx++) {
      for (let cz = pcz - radiusChunks; cz <= pcz + radiusChunks; cz++) {
        const key = chunkKey(cx, cz);
        if (!this.chunks.has(key)) {
          this.ensureChunk(cx, cz);
          created.push(key);
        }
      }
    }
    return created;
  }

  private setLocal(chunk: Int8Array, lx: number, y: number, lz: number, id: number): void {
    if (lx < 0 || lx >= CHUNK_SIZE || lz < 0 || lz >= CHUNK_SIZE || y < 0 || y >= WORLD_Y) return;
    chunk[this.localIdx(lx, y, lz)] = id;
  }

  private getLocal(chunk: Int8Array, lx: number, y: number, lz: number): number {
    if (lx < 0 || lx >= CHUNK_SIZE || lz < 0 || lz >= CHUNK_SIZE || y < 0 || y >= WORLD_Y) {
      return BLOCK_ID.EMPTY;
    }
    return chunk[this.localIdx(lx, y, lz)];
  }

  private generateOverworldChunk(chunk: Int8Array, torches: MineLightPos[], cx: number, cz: number): void {
    const baseX = cx * CHUNK_SIZE;
    const baseZ = cz * CHUNK_SIZE;

    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wx = baseX + lx;
        const wz = baseZ + lz;
        const biome = this.getBiomeAt(wx, wz);
        const pond = this.isMeadowPond(wx, wz);
        let sy = this.getSurfaceY(wx, wz);
        if (pond) sy = 10;

        for (let y = 0; y <= sy; y++) {
          if (y === 0) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.BEDROCK);
          } else if (y === sy) {
            this.setLocal(
              chunk,
              lx,
              y,
              lz,
              biome === 'sea' || biome === 'desert' || pond
                ? BLOCK_ID.SAND
                : biome === 'snow'
                  ? BLOCK_ID.SNOW
                  : BLOCK_ID.GRASS,
            );
          } else if (y >= sy - 2) {
            this.setLocal(
              chunk,
              lx,
              y,
              lz,
              biome === 'sea' || biome === 'desert' || pond ? BLOCK_ID.SAND : BLOCK_ID.DIRT,
            );
          } else {
            const h = hash3D(this.seedNum + 707, wx, y, wz);
            if (y <= 4 && h < 0.028) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.DIAMOND_ORE);
            } else if (y <= 5 && h >= 0.028 && h < 0.048) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMERALD_ORE);
            } else if (y <= 6 && h >= 0.048 && h < 0.085) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.GOLD_ORE);
            } else if (y <= 7 && h >= 0.085 && h < 0.125) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.LAPIS_ORE);
            } else if (y <= 9 && h >= 0.125 && h < 0.195) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.IRON_ORE);
            } else if (y <= 10 && h >= 0.195 && h < 0.26) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.COPPER_ORE);
            } else if (y <= 11 && h >= 0.26 && h < 0.335) {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.COAL_ORE);
            } else {
              this.setLocal(chunk, lx, y, lz, BLOCK_ID.STONE);
            }
          }
        }

        if (biome === 'sea' || pond) {
          this.setLocal(chunk, lx, 9, lz, BLOCK_ID.SAND);
          this.setLocal(chunk, lx, 10, lz, BLOCK_ID.WATER);
          this.setLocal(chunk, lx, 11, lz, BLOCK_ID.WATER);
          this.setLocal(chunk, lx, 12, lz, BLOCK_ID.WATER);
          this.setLocal(chunk, lx, 13, lz, biome === 'snow' ? BLOCK_ID.ICE : BLOCK_ID.WATER);
        }

        // Sürekli yeraltı maden tünelleri (y = 5..8), Deep Dark Warden mağarası + yüzeye inen mağara merdiveni ve alt kat bağlantı tüneli
        const inWardenCave = wx >= -18 && wx <= -12 && wz >= 4 && wz <= 10;
        const inWardenTunnel = wx >= -12 && wx <= 20 && wz >= 6 && wz <= 8;
        const inWardenStair = wx >= -16 && wx <= -15 && wz >= 11 && wz <= 18;
        const inStarterCave =
          inWardenCave ||
          inWardenTunnel ||
          (wx >= 24 && wx <= 27 && wz >= 8 && wz <= 11) ||
          (wx >= -16 && wx <= -13 && wz >= 5 && wz <= 8) ||
          (wx >= 13 && wx <= 16 && wz >= -14 && wz <= -11);
        const mineRidge = Math.abs(noise2D(this.seedNum + 808, wx * 0.08, wz * 0.08) - 0.5);
        if (inWardenStair) {
          const step = 18 - wz;
          const stepY = Math.max(5, 12 - step);
          this.setLocal(chunk, lx, stepY, lz, BLOCK_ID.STONE);
          for (let y = stepY + 1; y <= Math.min(WORLD_Y - 1, stepY + 5); y++) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
          }
          if (wx === -16 && (wz === 17 || wz === 13)) {
            this.setLocal(chunk, lx, stepY + 2, lz, BLOCK_ID.TORCH);
            torches.push({ x: wx + 0.5, y: stepY + 2.7, z: wz + 0.5 });
          }
        } else if (inStarterCave || (mineRidge < 0.052 && Math.hypot(wx, wz) > 6)) {
          if (inWardenCave) {
            this.setLocal(chunk, lx, 4, lz, (wx + wz) % 2 === 0 ? BLOCK_ID.OBSIDIAN : BLOCK_ID.STONE);
          } else if (inWardenTunnel) {
            this.setLocal(chunk, lx, 4, lz, BLOCK_ID.STONE);
          }
          for (let y = 5; y <= 8; y++) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
          }
          if (inWardenCave && (wx === -18 || wx === -12) && (wz === 4 || wz === 10)) {
            this.setLocal(chunk, lx, 5, lz, BLOCK_ID.TORCH);
            torches.push({ x: wx + 0.5, y: 5.7, z: wz + 0.5 });
          } else if (inWardenTunnel && wz === 6 && Math.abs(wx) % 6 === 0) {
            this.setLocal(chunk, lx, 6, lz, BLOCK_ID.TORCH);
            torches.push({ x: wx + 0.5, y: 6.7, z: wz + 0.5 });
          } else if (
            !inWardenCave &&
            !inWardenTunnel &&
            ((Math.abs(wx) % 10 === 0 && Math.abs(wz) % 10 === 0) || (inStarterCave && wx % 3 === 0 && wz % 3 === 0))
          ) {
            this.setLocal(chunk, lx, 5, lz, BLOCK_ID.TORCH);
            torches.push({ x: wx + 0.5, y: 5.7, z: wz + 0.5 });
          } else if (!inStarterCave && hash2D(this.seedNum + 811, wx, wz) < 0.04) {
            this.setLocal(chunk, lx, 4, lz, BLOCK_ID.LAVA);
          }
        }
      }
    }

    // Başlangıç chunkları yakını doğal meşe ağaçları (köy evlerinin dışında)
    if (cx === -1 && cz === -1) {
      this.buildVillageWest(chunk, torches, baseX, baseZ);
      this.placeOakInChunk(chunk, 2, 13, baseX, baseZ); // (-14, -3)
    } else if (cx === 0 && cz === -1) {
      this.buildVillageEast(chunk, torches, baseX, baseZ);
      this.placeOakInChunk(chunk, 13, 4, baseX, baseZ); // (13, -12)
    }

    // Her chunk içinde doğal, organik dağılımlı ağaçlar / çamlar / bambular
    for (let gx = 3; gx <= CHUNK_SIZE - 4; gx += 4) {
      for (let gz = 3; gz <= CHUNK_SIZE - 4; gz += 4) {
        const jx = Math.floor(hash2D(this.seedNum + 919, baseX + gx, baseZ + gz) * 3) - 1;
        const jz = Math.floor(hash2D(this.seedNum + 929, baseX + gx, baseZ + gz) * 3) - 1;
        const lx = Math.max(2, Math.min(CHUNK_SIZE - 3, gx + jx));
        const lz = Math.max(2, Math.min(CHUNK_SIZE - 3, gz + jz));
        const wx = baseX + lx;
        const wz = baseZ + lz;
        if (Math.hypot(wx, wz) < 13) continue;
        if (wx >= -16 && wx <= 12 && wz >= -16 && wz <= -4) continue;
        if (this.isMeadowPond(wx, wz)) continue;

        const biome = this.getBiomeAt(wx, wz);
        if (biome === 'sea' || biome === 'desert') continue;

        const chance = hash2D(this.seedNum + 909, wx, wz);
        if (biome === 'bamboo' && chance < 0.42) {
          this.placeBambooInChunk(chunk, lx, lz, wx, wz);
        } else if (biome === 'pine' && chance < 0.24) {
          this.placePineInChunk(chunk, lx, lz, wx, wz);
        } else if (biome === 'meadow' && chance < 0.12) {
          this.placeOakInChunk(chunk, lx, lz, baseX, baseZ);
        } else if (biome === 'snow' && chance < 0.10) {
          this.placePineInChunk(chunk, lx, lz, wx, wz);
        }
      }
    }

    // Tek doğal maden girişi (başlangıç yanındaki chunk (1, 0)) — dünya rastgele portal/maden ile dolmasın
    if (cx === 1 && cz === 0) {
      this.buildMineEntranceWithEndPortal(chunk, torches, baseX, baseZ);
    }
  }

  private buildVillageHouse(
    chunk: Int8Array,
    torches: MineLightPos[],
    baseX: number,
    baseZ: number,
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number,
    doorLxStart: number,
    doorLxEnd: number,
    roofId: number,
    roofPeakId: number,
    torchPos: [number, number],
  ): void {
    const sy = 13;
    const midZ = Math.floor((minZ + maxZ) / 2);

    for (let lx = minX; lx <= maxX; lx++) {
      for (let lz = minZ; lz <= maxZ; lz++) {
        this.setLocal(chunk, lx, sy, lz, BLOCK_ID.STONE);
        const isEdgeX = lx === minX || lx === maxX;
        const isEdgeZ = lz === minZ || lz === maxZ;
        const isCorner = isEdgeX && isEdgeZ;

        for (let y = sy + 1; y <= sy + 3; y++) {
          if (!isEdgeX && !isEdgeZ) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
            continue;
          }
          const isDoor = lz === maxZ && lx >= doorLxStart && lx <= doorLxEnd && y <= sy + 2;
          const isWindow = isEdgeX && lz === midZ && y === sy + 2;
          if (isDoor || isWindow) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
          } else {
            this.setLocal(chunk, lx, y, lz, isCorner ? BLOCK_ID.WOOD : BLOCK_ID.PLANKS);
          }
        }
        this.setLocal(chunk, lx, sy + 4, lz, roofId);
      }
    }

    for (let lx = minX + 1; lx <= maxX - 1; lx++) {
      for (let lz = minZ + 1; lz <= maxZ - 1; lz++) {
        this.setLocal(chunk, lx, sy + 5, lz, roofPeakId);
      }
    }

    const [tx, tz] = torchPos;
    this.setLocal(chunk, tx, sy + 3, tz, BLOCK_ID.TORCH);
    torches.push({ x: baseX + tx + 0.5, y: sy + 3.7, z: baseZ + tz + 0.5 });
  }

  private buildVillageWest(
    chunk: Int8Array,
    torches: MineLightPos[],
    baseX: number,
    baseZ: number,
  ): void {
    const sy = 13;
    // Ev 1 (Batı köylü evi)
    this.buildVillageHouse(chunk, torches, baseX, baseZ, 2, 7, 2, 7, 4, 5, BLOCK_ID.BRICK, BLOCK_ID.BRICK, [4, 6]);
    this.setLocal(chunk, 3, sy + 1, 3, BLOCK_ID.BED);
    this.setLocal(chunk, 6, sy + 1, 3, BLOCK_ID.CRAFTING_TABLE);
    this.setLocal(chunk, 3, sy + 1, 8, BLOCK_ID.FLOWER_POT);

    // Ev 2 (Meydan kuzeyi köylü evi)
    this.buildVillageHouse(
      chunk,
      torches,
      baseX,
      baseZ,
      10,
      14,
      1,
      5,
      12,
      12,
      BLOCK_ID.PLANKS,
      BLOCK_ID.WOOD,
      [12, 4],
    );
    this.setLocal(chunk, 11, sy + 1, 2, BLOCK_ID.BOOKSHELF);
    this.setLocal(chunk, 13, sy + 1, 2, BLOCK_ID.CHEST);

    // Köy yolu ve fener direği
    for (let lx = 3; lx <= 15; lx++) {
      for (let lz = 8; lz <= 10; lz++) {
        this.setLocal(chunk, lx, sy, lz, (lx + lz) % 2 === 0 ? BLOCK_ID.STONE : BLOCK_ID.SAND);
      }
    }
    this.setLocal(chunk, 9, sy + 1, 7, BLOCK_ID.WOOD);
    this.setLocal(chunk, 9, sy + 2, 7, BLOCK_ID.WOOD);
    this.setLocal(chunk, 9, sy + 3, 7, BLOCK_ID.LANTERN);
    torches.push({ x: baseX + 9.5, y: sy + 3.5, z: baseZ + 7.5 });
  }

  private buildVillageEast(
    chunk: Int8Array,
    torches: MineLightPos[],
    baseX: number,
    baseZ: number,
  ): void {
    const sy = 13;
    // Ev 3 (Doğu köylü evi)
    this.buildVillageHouse(chunk, torches, baseX, baseZ, 4, 10, 2, 7, 7, 7, BLOCK_ID.BRICK, BLOCK_ID.BRICK, [7, 6]);
    this.setLocal(chunk, 5, sy + 1, 3, BLOCK_ID.BED);
    this.setLocal(chunk, 9, sy + 1, 3, BLOCK_ID.CHEST);
    this.setLocal(chunk, 9, sy + 1, 6, BLOCK_ID.FLOWER_POT);

    // Bağlantı köy yolu ve güney giriş patikası
    for (let lx = 0; lx <= 9; lx++) {
      for (let lz = 8; lz <= 10; lz++) {
        this.setLocal(chunk, lx, sy, lz, (lx + lz) % 2 === 0 ? BLOCK_ID.STONE : BLOCK_ID.SAND);
      }
    }
    for (let lx = 0; lx <= 1; lx++) {
      for (let lz = 11; lz <= 13; lz++) {
        this.setLocal(chunk, lx, sy, lz, (lx + lz) % 2 === 0 ? BLOCK_ID.STONE : BLOCK_ID.SAND);
      }
    }
  }

  private buildMineEntranceWithEndPortal(
    chunk: Int8Array,
    torches: MineLightPos[],
    baseX: number,
    baseZ: number,
  ): void {
    const sy = Math.max(12, Math.min(18, this.getSurfaceY(baseX + 7, baseZ + 7)));

    // Temiz giriş terası + maden ağzı
    for (let lx = 3; lx <= 12; lx++) {
      for (let lz = 3; lz <= 12; lz++) {
        for (let y = sy; y <= Math.min(WORLD_Y - 1, sy + 6); y++) {
          if (y === sy) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.STONE);
          } else {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
          }
        }
      }
    }

    // Doğal taş giriş kemeri ve ahşap destek direkleri (cevherler sadece gerçekçi yeraltı derinliğinde çıkar!)
    for (let dy = 1; dy <= 4; dy++) {
      this.setLocal(chunk, 4, sy + dy, 4, dy <= 3 ? BLOCK_ID.WOOD : BLOCK_ID.STONE);
      this.setLocal(chunk, 10, sy + dy, 4, dy <= 3 ? BLOCK_ID.WOOD : BLOCK_ID.STONE);
      this.setLocal(chunk, 4, sy + dy, 10, BLOCK_ID.STONE);
      this.setLocal(chunk, 10, sy + dy, 10, BLOCK_ID.STONE);
    }
    for (let lx = 4; lx <= 10; lx++) {
      this.setLocal(chunk, lx, sy + 4, 4, BLOCK_ID.WOOD);
    }
    this.setLocal(chunk, 4, sy + 2, 3, BLOCK_ID.TORCH);
    this.setLocal(chunk, 10, sy + 2, 3, BLOCK_ID.TORCH);
    torches.push({ x: baseX + 4.5, y: sy + 2.7, z: baseZ + 3.5 });
    torches.push({ x: baseX + 10.5, y: sy + 2.7, z: baseZ + 3.5 });

    // Yeraltı alt kat maden tüneline inen taş merdiven (lx = 11..12, sy -> lowerY = 6)
    const lowerY = 6;
    const stairSteps = Math.max(6, sy - lowerY);
    for (let step = 0; step <= stairSteps; step++) {
      const sz = Math.min(13, 2 + step);
      const stepY = Math.max(lowerY, sy - step);
      for (let clearY = stepY + 1; clearY <= stepY + 4; clearY++) {
        this.setLocal(chunk, 11, clearY, sz, BLOCK_ID.EMPTY);
        this.setLocal(chunk, 12, clearY, sz, BLOCK_ID.EMPTY);
      }
      this.setLocal(chunk, 11, stepY, sz, BLOCK_ID.STONE);
      this.setLocal(chunk, 12, stepY, sz, BLOCK_ID.STONE);
      if (step === 4) {
        this.setLocal(chunk, 13, stepY + 2, sz, BLOCK_ID.TORCH);
        torches.push({ x: baseX + 13.3, y: stepY + 2.6, z: baseZ + sz + 0.5 });
      }
    }

    // Alt kat maden odası (y = 6): merdivenin dibinden geçilen taş salon
    for (let lx = 4; lx <= 12; lx++) {
      for (let lz = 4; lz <= 12; lz++) {
        this.setLocal(chunk, lx, lowerY - 1, lz, BLOCK_ID.STONE);
        for (let y = lowerY; y <= lowerY + 4; y++) {
          this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMPTY);
        }
      }
    }
    const roomTorchCoords: Array<[number, number]> = [
      [4, 4],
      [10, 4],
      [4, 10],
      [10, 10],
    ];
    for (const [tx, tz] of roomTorchCoords) {
      this.setLocal(chunk, tx, lowerY + 2, tz, BLOCK_ID.TORCH);
      torches.push({ x: baseX + tx + 0.5, y: lowerY + 2.7, z: baseZ + tz + 0.5 });
    }

    // Alt kat madendeki DÜMDÜZ TAM 12 blokluk End Portalı (çerçeve tam, sadece 1-4 göz takılı, ortası boş!)
    const px0 = 5;
    const pz0 = 5;
    const sideCoords: Array<[number, number]> = [];
    for (let dx = 0; dx < 5; dx++) {
      for (let dz = 0; dz < 5; dz++) {
        const isEdge = dx === 0 || dx === 4 || dz === 0 || dz === 4;
        const isCorner = (dx === 0 || dx === 4) && (dz === 0 || dz === 4);
        if (isEdge && !isCorner) {
          sideCoords.push([dx, dz]);
        }
      }
    }

    const prefillCount = 1 + (Math.floor(hash2D(this.seedNum + 888, baseX, baseZ) * 1000) % 4);
    const filledSet = new Set<string>();
    const startOffset = Math.floor(hash2D(this.seedNum + 999, baseX, baseZ) * sideCoords.length);
    for (let k = 0; k < prefillCount; k++) {
      const [fx, fz] = sideCoords[(startOffset + k * 3) % sideCoords.length];
      filledSet.add(`${fx},${fz}`);
    }

    for (let dx = 0; dx < 5; dx++) {
      for (let dz = 0; dz < 5; dz++) {
        const isEdge = dx === 0 || dx === 4 || dz === 0 || dz === 4;
        const isCorner = (dx === 0 || dx === 4) && (dz === 0 || dz === 4);
        this.setLocal(
          chunk,
          px0 + dx,
          lowerY - 1,
          pz0 + dz,
          isEdge && !isCorner ? BLOCK_ID.END_STONE : BLOCK_ID.STONE,
        );
        if (isEdge && !isCorner) {
          const key = `${dx},${dz}`;
          this.setLocal(
            chunk,
            px0 + dx,
            lowerY,
            pz0 + dz,
            filledSet.has(key) ? BLOCK_ID.END_PORTAL_FRAME_FILLED : BLOCK_ID.END_PORTAL_FRAME,
          );
        } else {
          // Köşeler ve 3x3 portal merkezi boş bırakılır — 12 End Gözü takılana kadar portal oluşmaz
          this.setLocal(chunk, px0 + dx, lowerY, pz0 + dz, BLOCK_ID.EMPTY);
        }
      }
    }
  }

  private generateEndChunk(chunk: Int8Array, torches: MineLightPos[], cx: number, cz: number): void {
    const baseX = cx * CHUNK_SIZE;
    const baseZ = cz * CHUNK_SIZE;

    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wx = baseX + lx;
        const wz = baseZ + lz;
        const dist = Math.hypot(wx, wz);
        const islandNoise = noise2D(this.seedNum + 1515, wx * 0.06, wz * 0.06);
        if (dist > 24 && islandNoise < 0.38) continue;

        const sy = this.getSurfaceY(wx, wz);
        const bottom = dist <= 24 ? 6 : 9;
        for (let y = bottom; y <= sy; y++) {
          const h = hash3D(this.seedNum + 1616, wx, y, wz);
          if (h < 0.035) this.setLocal(chunk, lx, y, lz, BLOCK_ID.EMERALD_ORE);
          else if (h < 0.065) this.setLocal(chunk, lx, y, lz, BLOCK_ID.LAPIS_ORE);
          else this.setLocal(chunk, lx, y, lz, BLOCK_ID.END_STONE);
        }
      }
    }

    // Obsidyen kuleler
    if ((cx !== 0 || cz !== 0) && hash2D(this.seedNum + 1717, cx, cz) < 0.35) {
      const sy = this.getSurfaceY(baseX + 8, baseZ + 8);
      if (this.getLocal(chunk, 8, sy, 8) !== BLOCK_ID.EMPTY) {
        const h = 4 + (Math.abs(cx + cz) % 4);
        for (let dy = 1; dy <= h; dy++) {
          this.setLocal(chunk, 8, sy + dy, 8, BLOCK_ID.OBSIDIAN);
        }
        this.setLocal(chunk, 8, sy + h + 1, 8, BLOCK_ID.GLOWSTONE);
        torches.push({ x: baseX + 8.5, y: sy + h + 1.5, z: baseZ + 8.5 });
      }
    }

    // Başlangıç adasında dönüş End Portalı
    if (cx === 0 && cz === 0) {
      for (let dx = 0; dx < 5; dx++) {
        for (let dz = 0; dz < 5; dz++) {
          const isEdge = dx === 0 || dx === 4 || dz === 0 || dz === 4;
          const isCorner = (dx === 0 || dx === 4) && (dz === 0 || dz === 4);
          if (isCorner) continue;
          this.setLocal(chunk, 4 + dx, 12, 4 + dz, BLOCK_ID.END_STONE);
          this.setLocal(
            chunk,
            4 + dx,
            13,
            4 + dz,
            isEdge ? BLOCK_ID.END_PORTAL_FRAME_FILLED : BLOCK_ID.END_PORTAL,
          );
        }
      }
    }
  }

  private generateNetherChunk(chunk: Int8Array, torches: MineLightPos[], cx: number, cz: number): void {
    const baseX = cx * CHUNK_SIZE;
    const baseZ = cz * CHUNK_SIZE;

    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wx = baseX + lx;
        const wz = baseZ + lz;
        const sy = this.getSurfaceY(wx, wz);

        for (let y = 0; y <= sy; y++) {
          if (y === 0) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.BEDROCK);
          } else if (sy === 10 && Math.hypot(wx, wz) > 9 && y >= 9) {
            this.setLocal(chunk, lx, y, lz, BLOCK_ID.LAVA);
          } else {
            const h = hash3D(this.seedNum + 1111, wx, y, wz);
            if (h < 0.05) this.setLocal(chunk, lx, y, lz, BLOCK_ID.GLOWSTONE);
            else if (h < 0.09) this.setLocal(chunk, lx, y, lz, BLOCK_ID.GOLD_ORE);
            else if (h < 0.115) this.setLocal(chunk, lx, y, lz, BLOCK_ID.DIAMOND_ORE);
            else this.setLocal(chunk, lx, y, lz, BLOCK_ID.NETHERRACK);
          }
        }

        if (lx === 8 && lz === 8 && hash2D(this.seedNum + 1212, cx, cz) < 0.35) {
          this.setLocal(chunk, lx, sy + 1, lz, BLOCK_ID.NETHERRACK);
          this.setLocal(chunk, lx, sy + 2, lz, BLOCK_ID.GLOWSTONE);
          this.setLocal(chunk, lx, sy + 3, lz, BLOCK_ID.GLOWSTONE);
          torches.push({ x: wx + 0.5, y: sy + 3.3, z: wz + 0.5 });
        }
      }
    }

    if (cx === 0 && cz === 0) {
      this.buildLocalPortal(chunk, 4, 13, 5);
    }
  }

  private placeOakInChunk(chunk: Int8Array, lx: number, lz: number, baseX: number, baseZ: number): void {
    const sy = this.getSurfaceY(baseX + lx, baseZ + lz);
    const height = 4;
    for (let i = 1; i <= height; i++) {
      this.setLocal(chunk, lx, sy + i, lz, BLOCK_ID.WOOD);
    }
    const topY = sy + height;
    for (let dy = -1; dy <= 1; dy++) {
      const r = dy === 1 ? 1 : 2;
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          if (Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
          if (this.getLocal(chunk, lx + dx, topY + dy, lz + dz) === BLOCK_ID.EMPTY) {
            this.setLocal(chunk, lx + dx, topY + dy, lz + dz, BLOCK_ID.LEAVES);
          }
        }
      }
    }
  }

  private placePineInChunk(chunk: Int8Array, lx: number, lz: number, wx: number, wz: number): void {
    const sy = this.getSurfaceY(wx, wz);
    const height = 5;
    for (let i = 1; i <= height; i++) {
      this.setLocal(chunk, lx, sy + i, lz, BLOCK_ID.WOOD);
    }
    for (let layer = 0; layer < 4; layer++) {
      const by = sy + 2 + layer;
      const r = layer === 0 || layer === 2 ? 2 : layer === 1 ? 1 : 0;
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          if (r === 2 && Math.abs(dx) + Math.abs(dz) > 2) continue;
          if (this.getLocal(chunk, lx + dx, by, lz + dz) === BLOCK_ID.EMPTY) {
            this.setLocal(chunk, lx + dx, by, lz + dz, BLOCK_ID.PINE_LEAVES);
          }
        }
      }
    }
    this.setLocal(chunk, lx, sy + height + 1, lz, BLOCK_ID.PINE_LEAVES);
  }

  private placeBambooInChunk(chunk: Int8Array, lx: number, lz: number, wx: number, wz: number): void {
    const sy = this.getSurfaceY(wx, wz);
    const height = 4 + Math.floor(hash2D(this.seedNum + 1313, wx, wz) * 4);
    for (let i = 1; i <= height; i++) {
      this.setLocal(chunk, lx, sy + i, lz, BLOCK_ID.BAMBOO);
    }
  }

  private buildLocalPortal(chunk: Int8Array, x0: number, y0: number, z0: number): void {
    for (let dx = -1; dx <= 4; dx++) {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dz = -2; dz <= 2; dz++) {
          this.setLocal(chunk, x0 + dx, y0 + dy, z0 + dz, BLOCK_ID.EMPTY);
        }
      }
    }
    for (let dx = 0; dx < 4; dx++) {
      this.setLocal(chunk, x0 + dx, y0 - 1, z0, BLOCK_ID.OBSIDIAN);
      this.setLocal(chunk, x0 + dx, y0, z0, BLOCK_ID.OBSIDIAN);
      this.setLocal(chunk, x0 + dx, y0 + 4, z0, BLOCK_ID.OBSIDIAN);
    }
    for (let dy = 1; dy <= 3; dy++) {
      this.setLocal(chunk, x0, y0 + dy, z0, BLOCK_ID.OBSIDIAN);
      this.setLocal(chunk, x0 + 3, y0 + dy, z0, BLOCK_ID.OBSIDIAN);
      this.setLocal(chunk, x0 + 1, y0 + dy, z0, BLOCK_ID.NETHER_PORTAL);
      this.setLocal(chunk, x0 + 2, y0 + dy, z0, BLOCK_ID.NETHER_PORTAL);
    }
  }

  get(wx: number, wy: number, wz: number): number {
    if (wy < 0 || wy >= WORLD_Y) return BLOCK_ID.EMPTY;
    const cx = worldToChunk(wx);
    const cz = worldToChunk(wz);
    const chunk = this.chunks.get(chunkKey(cx, cz));
    if (!chunk) return BLOCK_ID.EMPTY;
    return chunk[this.localIdx(worldToLocal(wx), wy, worldToLocal(wz))];
  }

  set(wx: number, wy: number, wz: number, id: number): void {
    if (wy < 0 || wy >= WORLD_Y) return;
    const cx = worldToChunk(wx);
    const cz = worldToChunk(wz);
    const chunk = this.ensureChunk(cx, cz);
    chunk[this.localIdx(worldToLocal(wx), wy, worldToLocal(wz))] = id;
  }

  isSolid(wx: number, wy: number, wz: number): boolean {
    const id = this.get(wx, wy, wz);
    return (
      id !== BLOCK_ID.EMPTY &&
      id !== BLOCK_ID.TORCH &&
      id !== BLOCK_ID.LAVA &&
      id !== BLOCK_ID.NETHER_PORTAL &&
      id !== BLOCK_ID.END_PORTAL &&
      id !== BLOCK_ID.WATER &&
      id !== BLOCK_ID.SAPLING &&
      id !== BLOCK_ID.ROSE &&
      id !== BLOCK_ID.ENDER_PEARL &&
      id !== BLOCK_ID.BLAZE_ROD &&
      id !== BLOCK_ID.EYE_OF_ENDER &&
      id !== BLOCK_ID.SUGAR &&
      id !== BLOCK_ID.PAPER &&
      id !== BLOCK_ID.MAP
    );
  }

  hasRoofAbove(x: number, y: number, z: number): boolean {
    const bx = Math.floor(x);
    const bz = Math.floor(z);
    const startY = Math.floor(y) + 2;
    for (let cy = startY; cy < WORLD_Y; cy++) {
      if (this.isSolid(bx, cy, bz)) return true;
    }
    return false;
  }

  isExposed(wx: number, wy: number, wz: number): boolean {
    const id = this.get(wx, wy, wz);
    if (id === BLOCK_ID.EMPTY) return false;
    if (
      id === BLOCK_ID.TORCH ||
      id === BLOCK_ID.LAVA ||
      id === BLOCK_ID.NETHER_PORTAL ||
      id === BLOCK_ID.END_PORTAL ||
      id === BLOCK_ID.WATER ||
      id === BLOCK_ID.ICE ||
      id === BLOCK_ID.DRAGON_EGG ||
      id === BLOCK_ID.BAMBOO ||
      id === BLOCK_ID.BED ||
      id === BLOCK_ID.LANTERN ||
      id === BLOCK_ID.FLOWER_POT ||
      id === BLOCK_ID.SAPLING ||
      id === BLOCK_ID.ROSE
    ) {
      return true;
    }
    const dirs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    for (const [dx, dy, dz] of dirs) {
      const nb = this.get(wx + dx, wy + dy, wz + dz);
      if (
        nb === BLOCK_ID.EMPTY ||
        nb === BLOCK_ID.TORCH ||
        nb === BLOCK_ID.LAVA ||
        nb === BLOCK_ID.NETHER_PORTAL ||
        nb === BLOCK_ID.END_PORTAL ||
        nb === BLOCK_ID.WATER ||
        nb === BLOCK_ID.ICE ||
        nb === BLOCK_ID.DRAGON_EGG ||
        nb === BLOCK_ID.BAMBOO ||
        nb === BLOCK_ID.BED ||
        nb === BLOCK_ID.LANTERN ||
        nb === BLOCK_ID.FLOWER_POT ||
        nb === BLOCK_ID.SAPLING ||
        nb === BLOCK_ID.ROSE
      ) {
        return true;
      }
    }
    return false;
  }

  getTopColorHex(wx: number, wz: number): string {
    const cx = worldToChunk(wx);
    const cz = worldToChunk(wz);
    const chunk = this.chunks.get(chunkKey(cx, cz));
    if (chunk) {
      const lx = worldToLocal(wx);
      const lz = worldToLocal(wz);
      for (let y = WORLD_Y - 1; y >= 0; y--) {
        const id = chunk[this.localIdx(lx, y, lz)];
        if (id === BLOCK_ID.EMPTY) continue;
        const hex = getBlockDef(id)?.color ?? 0x4eb44f;
        return `#${hex.toString(16).padStart(6, '0')}`;
      }
    }

    if (this.dimension === 'nether') return '#7f1d1d';
    if (this.dimension === 'end') return '#fef3c7';
    const biome = this.getBiomeAt(wx, wz);
    if (biome === 'sea') return '#0ea5e9';
    if (biome === 'desert') return '#fde68a';
    if (biome === 'snow') return '#f8fafc';
    if (biome === 'pine') return '#166534';
    if (biome === 'bamboo') return '#65a30d';
    return '#4caf50';
  }
}
