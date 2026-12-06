export const CHUNK_SIZE = 16;
export const WORLD_Y = 26;
export const MINIMAP_RANGE = 48;

export const BLOCK_ID = {
  EMPTY: -1,
  GRASS: 0,
  DIRT: 1,
  STONE: 2,
  WOOD: 3,
  LEAVES: 4,
  PLANKS: 5,
  IRON_SHEET: 6,
  DIAMOND_ORE: 7,
  BRICK: 8,
  BEDROCK: 9,
  GOLD_ORE: 10,
  TORCH: 11,
  LAVA: 12,
  CRAFTING_TABLE: 13,
  CHEST: 14,
  BAMBOO: 15,
  PINE_LEAVES: 16,
  SAND: 17,
  WATER: 18,
  SNOW: 19,
  CONCRETE: 20,
  OBSIDIAN: 21,
  NETHER_PORTAL: 22,
  NETHERRACK: 23,
  GLOWSTONE: 24,
  END_PORTAL_FRAME: 25,
  END_PORTAL: 26,
  END_STONE: 27,
  COAL_ORE: 28,
  COPPER_ORE: 29,
  IRON_ORE: 30,
  LAPIS_ORE: 31,
  EMERALD_ORE: 32,
  BED: 33,
  LANTERN: 34,
  BOOKSHELF: 35,
  FLOWER_POT: 36,
  GOLD_BLOCK: 37,
  SAPLING: 38,
  IRON_INGOT: 39,
  ROSE: 40,
  ENDER_PEARL: 41,
  ICE: 42,
  DRAGON_EGG: 43,
  END_PORTAL_FRAME_FILLED: 44,
  BLAZE_ROD: 45,
  EYE_OF_ENDER: 46,
  SUGAR: 47,
  PAPER: 48,
  MAP: 49,
} as const;

export interface BlockDef {
  id: number;
  name: string;
  color: number;
  breakable: boolean;
  solid: boolean;
  initialCount: number;
}

export const BLOCK_DEFS: BlockDef[] = [
  { id: BLOCK_ID.GRASS, name: 'Çimen', color: 0x4caf50, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.DIRT, name: 'Toprak', color: 0x8d5524, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.STONE, name: 'Taş', color: 0x80848e, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.WOOD, name: 'Odun', color: 0x7c4a21, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.LEAVES, name: 'Yaprak', color: 0x2e8b57, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.PLANKS, name: 'Tahta', color: 0xc8965a, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.IRON_SHEET, name: 'Demir Sac', color: 0x9eb2c4, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.DIAMOND_ORE, name: 'Elmas', color: 0x22d3ee, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BRICK, name: 'Tuğla', color: 0xb94a3e, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BEDROCK, name: 'Katman Kayası', color: 0x33363f, breakable: false, solid: true, initialCount: 0 },
  { id: BLOCK_ID.GOLD_ORE, name: 'Altın', color: 0xfacc15, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.TORCH, name: 'Meşale', color: 0xfef08a, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.LAVA, name: 'Lav', color: 0xf97316, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.CRAFTING_TABLE, name: 'Çalışma Masası', color: 0xa16207, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.CHEST, name: 'Sandık', color: 0xb45309, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BAMBOO, name: 'Bambu', color: 0x84cc16, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.PINE_LEAVES, name: 'Çam Yaprağı', color: 0x14532d, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.SAND, name: 'Kum', color: 0xfde68a, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.WATER, name: 'Su', color: 0x0ea5e9, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.SNOW, name: 'Kar', color: 0xf8fafc, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.CONCRETE, name: 'Beton', color: 0x94a3b8, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.OBSIDIAN, name: 'Obsidyen', color: 0x312e81, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.NETHER_PORTAL, name: 'Nether Portalı', color: 0xa855f7, breakable: false, solid: false, initialCount: 0 },
  { id: BLOCK_ID.NETHERRACK, name: 'Nether Taşı', color: 0x7f1d1d, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.GLOWSTONE, name: 'Işık Taşı', color: 0xfef08a, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.END_PORTAL_FRAME, name: 'End Portal Çerçevesi', color: 0x34d399, breakable: false, solid: true, initialCount: 0 },
  { id: BLOCK_ID.END_PORTAL, name: 'End Portalı', color: 0x1e1b4b, breakable: false, solid: false, initialCount: 0 },
  { id: BLOCK_ID.END_STONE, name: 'End Taşı', color: 0xfef3c7, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.COAL_ORE, name: 'Kömür', color: 0x334155, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.COPPER_ORE, name: 'Bakır', color: 0xea580c, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.IRON_ORE, name: 'Demir', color: 0xd6b89c, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.LAPIS_ORE, name: 'Lapis', color: 0x2563eb, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.EMERALD_ORE, name: 'Zümrüt', color: 0x10b981, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BED, name: 'Yatak', color: 0xef4444, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.LANTERN, name: 'Fener', color: 0xfbbf24, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BOOKSHELF, name: 'Kitaplık', color: 0x92400e, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.FLOWER_POT, name: 'Çiçek Saksısı', color: 0xf43f5e, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.GOLD_BLOCK, name: 'Altın Blok', color: 0xfacc15, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.SAPLING, name: 'Fidan', color: 0x4ade80, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.IRON_INGOT, name: 'Erimiş Demir', color: 0xe2e8f0, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.ROSE, name: 'Gül', color: 0xe11d48, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.ENDER_PEARL, name: 'Ender İncisi', color: 0x0d9488, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.ICE, name: 'Buz', color: 0x93c5fd, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.DRAGON_EGG, name: 'Ejderha Yumurtası', color: 0x581c87, breakable: true, solid: true, initialCount: 0 },
  { id: BLOCK_ID.END_PORTAL_FRAME_FILLED, name: 'End Portalı Çerçevesi (Dolu)', color: 0x10b981, breakable: false, solid: true, initialCount: 0 },
  { id: BLOCK_ID.BLAZE_ROD, name: 'Blaze Çubuğu', color: 0xf59e0b, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.EYE_OF_ENDER, name: 'End Gözü', color: 0x14b8a6, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.SUGAR, name: 'Şeker', color: 0xf8fafc, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.PAPER, name: 'Kağıt', color: 0xf1f5f9, breakable: true, solid: false, initialCount: 0 },
  { id: BLOCK_ID.MAP, name: 'Harita', color: 0xfde68a, breakable: true, solid: false, initialCount: 0 },
];

export const HOTBAR_ORDER: number[] = [
  BLOCK_ID.PLANKS,
  BLOCK_ID.IRON_SHEET,
  BLOCK_ID.CONCRETE,
  BLOCK_ID.CRAFTING_TABLE,
  BLOCK_ID.CHEST,
  BLOCK_ID.WOOD,
  BLOCK_ID.STONE,
  BLOCK_ID.SAND,
  BLOCK_ID.DIAMOND_ORE,
];

const BLOCK_MAP = new Map<number, BlockDef>(BLOCK_DEFS.map((b) => [b.id, b]));

export function getBlockDef(id: number): BlockDef | undefined {
  return BLOCK_MAP.get(id);
}
