import * as THREE from 'three';
import { BLOCK_ID } from '../constants/blocks';

export interface ToolIconBundle {
  woodenPickaxe: string;
  stonePickaxe: string;
  ironPickaxe: string;
  diamondPickaxe: string;
  woodSword: string;
  stoneSword: string;
  ironSword: string;
  goldSword: string;
  diamondSword: string;
  sledgehammer: string;
}

export interface BlockTextureBundle {
  materials: Map<number, THREE.Material | THREE.Material[]>;
  iconDataUrls: Map<number, string>;
  toolIcons: ToolIconBundle;
}

const TEX_SIZE = 32;

function createPixelCanvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_SIZE;
  canvas.height = TEX_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context alınamadı');
  }
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function toThreeTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvasTexture(draw: (ctx: CanvasRenderingContext2D) => void): {
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
  dataUrl: string;
} {
  const [canvas, ctx] = createPixelCanvas();
  draw(ctx);
  return {
    canvas,
    texture: toThreeTexture(canvas),
    dataUrl: canvas.toDataURL(),
  };
}

function drawGrassTop(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#4eb44f');
  for (let i = 0; i < 24; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 11) % 8) * 4, 4, 4, i % 2 === 0 ? '#67d168' : '#3d993e');
  }
}

function drawGrassSide(ctx: CanvasRenderingContext2D): void {
  drawDirt(ctx);
  px(ctx, 0, 0, TEX_SIZE, 8, '#4eb44f');
  px(ctx, 0, 0, TEX_SIZE, 3, '#67d168');
  for (let x = 0; x < TEX_SIZE; x += 4) {
    px(ctx, x, 8, 4, (x / 4) % 2 === 0 ? 4 : 2, '#3d993e');
  }
}

function drawDirt(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#82502a');
  for (let i = 0; i < 20; i++) {
    px(ctx, ((i * 9) % 8) * 4, ((i * 13) % 8) * 4, 4, 4, i % 2 === 0 ? '#683d1e' : '#9c6538');
  }
}

function drawStone(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#838791');
  for (let i = 0; i < 18; i++) {
    px(ctx, ((i * 5) % 7) * 4 + 2, ((i * 11) % 7) * 4 + 2, 6, 4, i % 2 === 0 ? '#6c707a' : '#999da8');
  }
  px(ctx, 4, 14, 10, 2, '#5c6069');
  px(ctx, 16, 24, 10, 2, '#5c6069');
}

function drawWood(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#74451f');
  for (let x = 0; x < TEX_SIZE; x += 4) {
    px(ctx, x, 0, 2, TEX_SIZE, x % 8 === 0 ? '#593314' : '#8b572b');
  }
}

function drawLeaves(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#2e8b48');
  for (let y = 0; y < TEX_SIZE; y += 4) {
    for (let x = 0; x < TEX_SIZE; x += 4) {
      if ((x + y) % 8 === 0) {
        px(ctx, x, y, 4, 4, '#3fb25e');
      } else if ((x * 3 + y) % 12 === 0) {
        px(ctx, x, y, 4, 4, '#1e6934');
      }
    }
  }
}

function drawPlanks(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#cfa062');
  for (let y = 0; y < TEX_SIZE; y += 8) {
    px(ctx, 0, y, TEX_SIZE, 2, '#9a6b35');
    px(ctx, 0, y + 2, TEX_SIZE, 2, '#dfb477');
  }
  px(ctx, 15, 2, 2, 6, '#9a6b35');
  px(ctx, 7, 10, 2, 6, '#9a6b35');
  px(ctx, 23, 18, 2, 6, '#9a6b35');
  px(ctx, 11, 26, 2, 6, '#9a6b35');
}

function drawIronSheet(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#96a9bc');
  for (let x = 0; x < TEX_SIZE; x += 4) {
    px(ctx, x, 0, 2, TEX_SIZE, x % 8 === 0 ? '#d8e5f2' : '#647689');
  }
  px(ctx, 0, 0, TEX_SIZE, 3, '#c1d3e4');
  px(ctx, 0, TEX_SIZE - 3, TEX_SIZE, 3, '#526273');
  for (const rx of [4, 12, 20, 28]) {
    px(ctx, rx, 4, 2, 2, '#3a4654');
    px(ctx, rx, TEX_SIZE - 6, 2, 2, '#3a4654');
  }
}

function drawDiamondOre(ctx: CanvasRenderingContext2D): void {
  drawStone(ctx);
  px(ctx, 5, 6, 6, 6, '#06b6d4');
  px(ctx, 7, 7, 3, 3, '#a5f3fc');
  px(ctx, 19, 8, 6, 5, '#22d3ee');
  px(ctx, 20, 9, 2, 2, '#ffffff');
  px(ctx, 10, 20, 7, 6, '#06b6d4');
  px(ctx, 12, 21, 3, 3, '#cffafe');
  px(ctx, 22, 21, 5, 5, '#22d3ee');
}

function drawGoldOre(ctx: CanvasRenderingContext2D): void {
  drawStone(ctx);
  px(ctx, 6, 6, 6, 5, '#eab308');
  px(ctx, 8, 7, 3, 2, '#fef08a');
  px(ctx, 18, 10, 6, 6, '#facc15');
  px(ctx, 19, 11, 2, 2, '#fef9c3');
  px(ctx, 10, 20, 7, 5, '#eab308');
  px(ctx, 21, 21, 5, 5, '#fde047');
}

function drawBrick(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#d6cfc7');
  for (let row = 0; row < 4; row++) {
    const y = row * 8;
    if (row % 2 === 0) {
      px(ctx, 1, y + 1, 14, 6, '#b84b3e');
      px(ctx, 17, y + 1, 14, 6, '#a93f33');
    } else {
      px(ctx, 0, y + 1, 6, 6, '#a93f33');
      px(ctx, 8, y + 1, 14, 6, '#c25447');
      px(ctx, 24, y + 1, 8, 6, '#b84b3e');
    }
  }
}

function drawBedrock(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#2e313a');
  for (let i = 0; i < 20; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 11) % 8) * 4, 4, 4, i % 2 === 0 ? '#1b1d24' : '#4a4e5c');
  }
}

function drawLava(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#ea580c');
  for (let i = 0; i < 16; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 5) % 8) * 4, 6, 4, i % 2 === 0 ? '#facc15' : '#dc2626');
  }
}

function drawTorchIcon(ctx: CanvasRenderingContext2D): void {
  px(ctx, 13, 12, 6, 18, '#8b572b');
  px(ctx, 12, 6, 8, 7, '#f97316');
  px(ctx, 13, 4, 6, 6, '#fde047');
  px(ctx, 14, 6, 4, 3, '#ffffff');
}

function drawCraftingTop(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#8b5a2b');
  px(ctx, 3, 3, 26, 26, '#cfa062');
  for (let i = 1; i <= 2; i++) {
    px(ctx, 3 + i * 8, 3, 2, 26, '#593314');
    px(ctx, 3, 3 + i * 8, 26, 2, '#593314');
  }
}

function drawCraftingSide(ctx: CanvasRenderingContext2D): void {
  drawPlanks(ctx);
  px(ctx, 0, 0, TEX_SIZE, 6, '#7c4a21');
  px(ctx, 6, 10, 6, 16, '#94a3b8');
  px(ctx, 18, 10, 8, 5, '#64748b');
  px(ctx, 21, 15, 2, 11, '#593314');
}

function drawChestFront(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#b47436');
  px(ctx, 0, 0, TEX_SIZE, 3, '#6b3e14');
  px(ctx, 0, TEX_SIZE - 3, TEX_SIZE, 3, '#6b3e14');
  px(ctx, 0, 0, 3, TEX_SIZE, '#6b3e14');
  px(ctx, TEX_SIZE - 3, 0, 3, TEX_SIZE, '#6b3e14');
  px(ctx, 0, 10, TEX_SIZE, 3, '#451a03'); // kapak çizgisi
  px(ctx, 13, 8, 6, 7, '#e2e8f0'); // gümüş kilit mandalı
  px(ctx, 15, 11, 2, 3, '#334155');
}

function drawChestSide(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#a8692f');
  px(ctx, 0, 0, TEX_SIZE, 3, '#6b3e14');
  px(ctx, 0, TEX_SIZE - 3, TEX_SIZE, 3, '#6b3e14');
  px(ctx, 0, 10, TEX_SIZE, 3, '#451a03');
}

function drawBamboo(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#65a30d');
  px(ctx, 6, 0, 20, TEX_SIZE, '#84cc16');
  px(ctx, 10, 0, 6, TEX_SIZE, '#a3e635');
  px(ctx, 6, 10, 20, 3, '#3f6212');
  px(ctx, 6, 22, 20, 3, '#3f6212');
}

function drawPineLeaves(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#14532d');
  for (let y = 0; y < TEX_SIZE; y += 4) {
    for (let x = 0; x < TEX_SIZE; x += 4) {
      if ((x + y) % 8 === 0) {
        px(ctx, x, y, 4, 4, '#166534');
      } else if ((x * 3 + y) % 12 === 0) {
        px(ctx, x, y, 4, 4, '#052e16');
      }
    }
  }
}

function drawSand(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#fde68a');
  for (let i = 0; i < 18; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 11) % 8) * 4, 4, 4, i % 2 === 0 ? '#fcd34d' : '#fef3c7');
  }
}

function drawWater(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#0284c7');
  px(ctx, 4, 6, 10, 3, '#38bdf8');
  px(ctx, 16, 18, 12, 3, '#7dd3fc');
}

function drawSnow(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#ffffff');
}

function drawConcrete(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#94a3b8');
  px(ctx, 0, 0, TEX_SIZE, 2, '#cbd5e1');
  px(ctx, 0, TEX_SIZE - 2, TEX_SIZE, 2, '#64748b');
  for (let i = 0; i < 12; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 9) % 8) * 4, 3, 3, i % 2 === 0 ? '#7c8b9e' : '#a8b6c7');
  }
}

function drawObsidian(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#110c1f');
  for (let i = 0; i < 18; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 11) % 8) * 4, 4, 4, i % 3 === 0 ? '#4c1d95' : '#1e1633');
  }
}

function drawNetherPortal(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#7e22ce');
  for (let i = 0; i < 20; i++) {
    px(ctx, ((i * 5) % 8) * 4, ((i * 9) % 8) * 4, 6, 4, i % 2 === 0 ? '#c084fc' : '#a855f7');
  }
  px(ctx, 8, 8, 16, 16, '#d8b4fe');
}

function drawNetherrack(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#6b1d1d');
  for (let i = 0; i < 20; i++) {
    px(ctx, ((i * 9) % 8) * 4, ((i * 5) % 8) * 4, 4, 4, i % 2 === 0 ? '#450a0a' : '#991b1b');
  }
}

function drawGlowstone(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#d97706');
  for (let i = 0; i < 16; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 13) % 8) * 4, 5, 5, i % 2 === 0 ? '#fef08a' : '#f59e0b');
  }
}

function drawOreFleck(
  ctx: CanvasRenderingContext2D,
  primary: string,
  highlight: string,
): void {
  drawStone(ctx);
  px(ctx, 5, 5, 6, 5, primary);
  px(ctx, 7, 6, 3, 2, highlight);
  px(ctx, 19, 7, 7, 6, primary);
  px(ctx, 21, 9, 2, 2, highlight);
  px(ctx, 9, 18, 7, 6, primary);
  px(ctx, 11, 20, 3, 2, highlight);
  px(ctx, 21, 22, 6, 5, primary);
  px(ctx, 22, 23, 2, 2, highlight);
}

function drawEndStone(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#fef3c7');
  for (let i = 0; i < 20; i++) {
    px(ctx, ((i * 7) % 8) * 4, ((i * 11) % 8) * 4, 5, 4, i % 2 === 0 ? '#fde68a' : '#e5d39b');
  }
}

function drawEndPortalFrameTop(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#0f766e');
  px(ctx, 3, 3, 26, 26, '#34d399');
  px(ctx, 7, 7, 18, 18, '#fef3c7');
  // Boş derin yuva (End Gözü yerleştirilmemiş)
  px(ctx, 10, 10, 12, 12, '#1e293b');
  px(ctx, 12, 12, 8, 8, '#020617');
}

function drawEndPortalFrameFilledTop(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#0f766e');
  px(ctx, 3, 3, 26, 26, '#34d399');
  px(ctx, 7, 7, 18, 18, '#fef3c7');
  // Parlayan End Gözü yerleştirilmiş yuva
  px(ctx, 10, 10, 12, 12, '#047857');
  px(ctx, 12, 12, 8, 8, '#10b981');
  px(ctx, 14, 12, 4, 8, '#a7f3d0');
  px(ctx, 15, 13, 2, 6, '#022c22');
}

function drawEndPortalFrameSide(ctx: CanvasRenderingContext2D): void {
  drawEndStone(ctx);
  px(ctx, 0, 0, TEX_SIZE, 10, '#0f766e');
  px(ctx, 2, 2, TEX_SIZE - 4, 5, '#34d399');
}

function drawEndPortal(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#09071a');
  for (let i = 0; i < 24; i++) {
    px(
      ctx,
      ((i * 5) % 8) * 4 + 1,
      ((i * 11) % 8) * 4 + 1,
      2,
      2,
      i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#34d399' : '#c084fc',
    );
  }
}

function drawBedTop(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#dc2626');
  px(ctx, 0, 0, TEX_SIZE, 10, '#f8fafc');
  px(ctx, 2, 2, TEX_SIZE - 4, 6, '#e2e8f0');
  px(ctx, 0, 10, TEX_SIZE, 3, '#b91c1c');
  px(ctx, 4, 15, TEX_SIZE - 8, 12, '#ef4444');
}

function drawBedSide(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#dc2626');
  px(ctx, 0, 0, 10, TEX_SIZE - 10, '#f8fafc');
  px(ctx, 0, TEX_SIZE - 10, TEX_SIZE, 10, '#9a6b35');
  px(ctx, 2, TEX_SIZE - 8, 4, 8, '#7c4a21');
  px(ctx, TEX_SIZE - 6, TEX_SIZE - 8, 4, 8, '#7c4a21');
}

function drawLantern(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#1e293b');
  px(ctx, 6, 4, 20, 4, '#475569');
  px(ctx, 6, 24, 20, 4, '#475569');
  px(ctx, 8, 8, 16, 16, '#f59e0b');
  px(ctx, 11, 11, 10, 10, '#fef08a');
  px(ctx, 14, 13, 4, 6, '#ffffff');
}

function drawBookshelfSide(ctx: CanvasRenderingContext2D): void {
  drawPlanks(ctx);
  px(ctx, 2, 4, 28, 10, '#1e293b');
  px(ctx, 2, 18, 28, 10, '#1e293b');
  const bookColors = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#a855f7', '#f97316'];
  for (let i = 0; i < 6; i++) {
    px(ctx, 3 + i * 4.5, 5, 4, 8, bookColors[i]);
    px(ctx, 3 + i * 4.5, 19, 4, 8, bookColors[(i + 3) % bookColors.length]);
  }
}

function drawFlowerPot(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#4eb44f');
  px(ctx, 9, 17, 14, 13, '#b45309');
  px(ctx, 7, 15, 18, 4, '#d97706');
  px(ctx, 15, 7, 2, 9, '#16a34a');
  px(ctx, 11, 4, 10, 7, '#f43f5e');
  px(ctx, 14, 6, 4, 3, '#fde047');
}

function drawGoldBlock(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#facc15');
  px(ctx, 0, 0, TEX_SIZE, 3, '#fef08a');
  px(ctx, 0, TEX_SIZE - 3, TEX_SIZE, 3, '#ca8a04');
  px(ctx, 4, 4, TEX_SIZE - 8, TEX_SIZE - 8, '#eab308');
  px(ctx, 8, 8, 8, 8, '#fef9c3');
}

function drawSapling(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#22c55e');
  px(ctx, 14, 16, 4, 14, '#7c4a21');
  px(ctx, 7, 8, 18, 10, '#4ade80');
  px(ctx, 10, 4, 12, 8, '#86efac');
  px(ctx, 5, 13, 6, 4, '#16a34a');
  px(ctx, 21, 13, 6, 4, '#16a34a');
}

function drawIronIngot(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#64748b');
  px(ctx, 4, 10, 24, 12, '#cbd5e1');
  px(ctx, 6, 8, 20, 4, '#f8fafc');
  px(ctx, 7, 12, 18, 6, '#e2e8f0');
  px(ctx, 4, 20, 24, 3, '#475569');
}

function drawRose(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#166534');
  px(ctx, 14, 14, 4, 16, '#22c55e');
  px(ctx, 9, 20, 6, 3, '#4ade80');
  px(ctx, 17, 18, 6, 3, '#4ade80');
  px(ctx, 9, 5, 14, 11, '#e11d48');
  px(ctx, 11, 3, 10, 5, '#f43f5e');
  px(ctx, 13, 7, 6, 5, '#9f1239');
}

function drawEnderPearl(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#042f2e');
  px(ctx, 6, 6, 20, 20, '#0f766e');
  px(ctx, 9, 9, 14, 14, '#14b8a6');
  px(ctx, 12, 11, 8, 8, '#5eead4');
  px(ctx, 14, 12, 3, 3, '#ffffff');
}

function drawIce(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#7dd3fc');
  px(ctx, 2, 2, TEX_SIZE - 4, TEX_SIZE - 4, '#93c5fd');
  px(ctx, 4, 5, 10, 3, '#e0f2fe');
  px(ctx, 7, 8, 8, 3, '#ffffff');
  px(ctx, 17, 17, 10, 3, '#e0f2fe');
  px(ctx, 20, 20, 6, 3, '#ffffff');
}

function drawDragonEgg(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#090714');
  px(ctx, 8, 2, 16, 4, '#1e1b4b');
  px(ctx, 5, 6, 22, 20, '#131126');
  px(ctx, 7, 26, 18, 4, '#1e1b4b');
  px(ctx, 9, 9, 4, 4, '#a855f7');
  px(ctx, 18, 12, 5, 4, '#d946ef');
  px(ctx, 11, 18, 4, 5, '#7e22ce');
  px(ctx, 19, 21, 4, 4, '#c084fc');
}

function drawBlazeRod(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#1c1008');
  for (let i = 0; i < 6; i++) {
    px(ctx, 6 + i * 3, 22 - i * 3, 5, 5, i % 2 === 0 ? '#f59e0b' : '#fbbf24');
  }
  px(ctx, 20, 6, 6, 6, '#fde047');
  px(ctx, 22, 7, 3, 3, '#fef9c3');
  px(ctx, 5, 22, 4, 4, '#b45309');
}

function drawEyeOfEnder(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#042f2e');
  px(ctx, 6, 6, 20, 20, '#0f766e');
  px(ctx, 9, 9, 14, 14, '#10b981');
  px(ctx, 12, 11, 8, 10, '#a7f3d0');
  px(ctx, 15, 12, 2, 8, '#022c22');
  px(ctx, 11, 12, 2, 2, '#fef08a');
}

function drawSugar(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#1e293b');
  px(ctx, 8, 16, 16, 10, '#e2e8f0');
  px(ctx, 10, 10, 12, 8, '#f8fafc');
  px(ctx, 13, 6, 6, 5, '#ffffff');
  px(ctx, 11, 19, 4, 4, '#ffffff');
}

function drawPaper(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#334155');
  px(ctx, 6, 4, 20, 24, '#f8fafc');
  px(ctx, 8, 8, 16, 2, '#cbd5e1');
  px(ctx, 8, 14, 14, 2, '#cbd5e1');
  px(ctx, 8, 20, 12, 2, '#cbd5e1');
}

function drawMapItem(ctx: CanvasRenderingContext2D): void {
  px(ctx, 0, 0, TEX_SIZE, TEX_SIZE, '#78350f');
  px(ctx, 4, 4, 24, 24, '#fef3c7');
  px(ctx, 6, 8, 10, 12, '#4ade80');
  px(ctx, 14, 6, 6, 20, '#38bdf8');
  px(ctx, 20, 10, 6, 14, '#22c55e');
  px(ctx, 20, 18, 4, 4, '#ef4444');
}

function drawPickaxeIcon(ctx: CanvasRenderingContext2D, headColor: string, headShade: string): void {
  for (let i = 0; i < 6; i++) {
    px(ctx, 5 + i * 3, 24 - i * 3, 4, 4, i % 2 === 0 ? '#8b5a2b' : '#a97442');
  }
  px(ctx, 10, 4, 14, 4, headColor);
  px(ctx, 20, 6, 6, 4, headShade);
  px(ctx, 24, 10, 4, 10, headColor);
  px(ctx, 19, 8, 4, 4, headColor);
}

function drawSwordIcon(
  ctx: CanvasRenderingContext2D,
  guardColor = '#155e75',
  bladeDark = '#22d3ee',
  bladeLight = '#67e8f9',
): void {
  px(ctx, 6, 22, 4, 4, '#78350f');
  px(ctx, 9, 19, 4, 4, '#92400e');
  px(ctx, 10, 14, 10, 4, guardColor);
  for (let i = 0; i < 5; i++) {
    px(ctx, 14 + i * 3, 14 - i * 3, 4, 4, i % 2 === 0 ? bladeDark : bladeLight);
  }
}

function drawSledgehammerIcon(ctx: CanvasRenderingContext2D): void {
  for (let i = 0; i < 5; i++) {
    px(ctx, 6 + i * 3, 24 - i * 3, 4, 4, '#78350f');
  }
  px(ctx, 14, 4, 14, 10, '#64748b');
  px(ctx, 16, 6, 10, 4, '#cbd5e1');
  px(ctx, 14, 12, 14, 2, '#334155');
}

export function createBlockTextures(): BlockTextureBundle {
  const materials = new Map<number, THREE.Material | THREE.Material[]>();
  const iconDataUrls = new Map<number, string>();

  const grassTop = makeCanvasTexture(drawGrassTop);
  const grassSide = makeCanvasTexture(drawGrassSide);
  const dirt = makeCanvasTexture(drawDirt);

  materials.set(BLOCK_ID.GRASS, [
    new THREE.MeshLambertMaterial({ map: grassSide.texture }),
    new THREE.MeshLambertMaterial({ map: grassSide.texture }),
    new THREE.MeshLambertMaterial({ map: grassTop.texture }),
    new THREE.MeshLambertMaterial({ map: dirt.texture }),
    new THREE.MeshLambertMaterial({ map: grassSide.texture }),
    new THREE.MeshLambertMaterial({ map: grassSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.GRASS, grassSide.dataUrl);

  const simpleSpecs: Array<[number, (ctx: CanvasRenderingContext2D) => void]> = [
    [BLOCK_ID.DIRT, drawDirt],
    [BLOCK_ID.STONE, drawStone],
    [BLOCK_ID.WOOD, drawWood],
    [BLOCK_ID.LEAVES, drawLeaves],
    [BLOCK_ID.PLANKS, drawPlanks],
    [BLOCK_ID.IRON_SHEET, drawIronSheet],
    [BLOCK_ID.DIAMOND_ORE, drawDiamondOre],
    [BLOCK_ID.BRICK, drawBrick],
    [BLOCK_ID.BEDROCK, drawBedrock],
    [BLOCK_ID.GOLD_ORE, drawGoldOre],
  ];

  for (const [id, drawer] of simpleSpecs) {
    const res = makeCanvasTexture(drawer);
    materials.set(id, new THREE.MeshLambertMaterial({ map: res.texture }));
    iconDataUrls.set(id, res.dataUrl);
  }

  const torchIcon = makeCanvasTexture(drawTorchIcon);
  materials.set(BLOCK_ID.TORCH, new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  iconDataUrls.set(BLOCK_ID.TORCH, torchIcon.dataUrl);

  const lavaRes = makeCanvasTexture(drawLava);
  materials.set(BLOCK_ID.LAVA, new THREE.MeshBasicMaterial({ map: lavaRes.texture }));
  iconDataUrls.set(BLOCK_ID.LAVA, lavaRes.dataUrl);

  const craftTop = makeCanvasTexture(drawCraftingTop);
  const craftSide = makeCanvasTexture(drawCraftingSide);
  const planksRes = makeCanvasTexture(drawPlanks);
  materials.set(BLOCK_ID.CRAFTING_TABLE, [
    new THREE.MeshLambertMaterial({ map: craftSide.texture }),
    new THREE.MeshLambertMaterial({ map: craftSide.texture }),
    new THREE.MeshLambertMaterial({ map: craftTop.texture }),
    new THREE.MeshLambertMaterial({ map: planksRes.texture }),
    new THREE.MeshLambertMaterial({ map: craftSide.texture }),
    new THREE.MeshLambertMaterial({ map: craftSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.CRAFTING_TABLE, craftTop.dataUrl);

  const chestFront = makeCanvasTexture(drawChestFront);
  const chestSide = makeCanvasTexture(drawChestSide);
  materials.set(BLOCK_ID.CHEST, [
    new THREE.MeshLambertMaterial({ map: chestSide.texture }),
    new THREE.MeshLambertMaterial({ map: chestSide.texture }),
    new THREE.MeshLambertMaterial({ map: chestSide.texture }),
    new THREE.MeshLambertMaterial({ map: chestSide.texture }),
    new THREE.MeshLambertMaterial({ map: chestFront.texture }),
    new THREE.MeshLambertMaterial({ map: chestSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.CHEST, chestFront.dataUrl);

  const bambooRes = makeCanvasTexture(drawBamboo);
  materials.set(BLOCK_ID.BAMBOO, new THREE.MeshLambertMaterial({ map: bambooRes.texture }));
  iconDataUrls.set(BLOCK_ID.BAMBOO, bambooRes.dataUrl);

  const pineRes = makeCanvasTexture(drawPineLeaves);
  materials.set(BLOCK_ID.PINE_LEAVES, new THREE.MeshLambertMaterial({ map: pineRes.texture }));
  iconDataUrls.set(BLOCK_ID.PINE_LEAVES, pineRes.dataUrl);

  const sandRes = makeCanvasTexture(drawSand);
  materials.set(BLOCK_ID.SAND, new THREE.MeshLambertMaterial({ map: sandRes.texture }));
  iconDataUrls.set(BLOCK_ID.SAND, sandRes.dataUrl);

  const waterRes = makeCanvasTexture(drawWater);
  materials.set(
    BLOCK_ID.WATER,
    new THREE.MeshLambertMaterial({ map: waterRes.texture, transparent: true, opacity: 0.78 }),
  );
  iconDataUrls.set(BLOCK_ID.WATER, waterRes.dataUrl);

  const snowRes = makeCanvasTexture(drawSnow);
  materials.set(BLOCK_ID.SNOW, new THREE.MeshLambertMaterial({ map: snowRes.texture }));
  iconDataUrls.set(BLOCK_ID.SNOW, snowRes.dataUrl);

  const concreteRes = makeCanvasTexture(drawConcrete);
  materials.set(BLOCK_ID.CONCRETE, new THREE.MeshLambertMaterial({ map: concreteRes.texture }));
  iconDataUrls.set(BLOCK_ID.CONCRETE, concreteRes.dataUrl);

  const obsidianRes = makeCanvasTexture(drawObsidian);
  materials.set(BLOCK_ID.OBSIDIAN, new THREE.MeshLambertMaterial({ map: obsidianRes.texture }));
  iconDataUrls.set(BLOCK_ID.OBSIDIAN, obsidianRes.dataUrl);

  const portalRes = makeCanvasTexture(drawNetherPortal);
  materials.set(
    BLOCK_ID.NETHER_PORTAL,
    new THREE.MeshBasicMaterial({ map: portalRes.texture, transparent: true, opacity: 0.82 }),
  );
  iconDataUrls.set(BLOCK_ID.NETHER_PORTAL, portalRes.dataUrl);

  const netherrackRes = makeCanvasTexture(drawNetherrack);
  materials.set(BLOCK_ID.NETHERRACK, new THREE.MeshLambertMaterial({ map: netherrackRes.texture }));
  iconDataUrls.set(BLOCK_ID.NETHERRACK, netherrackRes.dataUrl);

  const glowRes = makeCanvasTexture(drawGlowstone);
  materials.set(BLOCK_ID.GLOWSTONE, new THREE.MeshBasicMaterial({ map: glowRes.texture }));
  iconDataUrls.set(BLOCK_ID.GLOWSTONE, glowRes.dataUrl);

  const endStoneRes = makeCanvasTexture(drawEndStone);
  materials.set(BLOCK_ID.END_STONE, new THREE.MeshLambertMaterial({ map: endStoneRes.texture }));
  iconDataUrls.set(BLOCK_ID.END_STONE, endStoneRes.dataUrl);

  const endFrameTop = makeCanvasTexture(drawEndPortalFrameTop);
  const endFrameFilledTop = makeCanvasTexture(drawEndPortalFrameFilledTop);
  const endFrameSide = makeCanvasTexture(drawEndPortalFrameSide);
  materials.set(BLOCK_ID.END_PORTAL_FRAME, [
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameTop.texture }),
    new THREE.MeshLambertMaterial({ map: endStoneRes.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.END_PORTAL_FRAME, endFrameTop.dataUrl);

  materials.set(BLOCK_ID.END_PORTAL_FRAME_FILLED, [
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameFilledTop.texture }),
    new THREE.MeshLambertMaterial({ map: endStoneRes.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
    new THREE.MeshLambertMaterial({ map: endFrameSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.END_PORTAL_FRAME_FILLED, endFrameFilledTop.dataUrl);

  const endPortalRes = makeCanvasTexture(drawEndPortal);
  materials.set(
    BLOCK_ID.END_PORTAL,
    new THREE.MeshBasicMaterial({ map: endPortalRes.texture, transparent: true, opacity: 0.9 }),
  );
  iconDataUrls.set(BLOCK_ID.END_PORTAL, endPortalRes.dataUrl);

  const oreSpecs: Array<[number, string, string]> = [
    [BLOCK_ID.COAL_ORE, '#1e293b', '#475569'],
    [BLOCK_ID.COPPER_ORE, '#ea580c', '#2dd4bf'],
    [BLOCK_ID.IRON_ORE, '#d6b89c', '#f8fafc'],
    [BLOCK_ID.LAPIS_ORE, '#1d4ed8', '#60a5fa'],
    [BLOCK_ID.EMERALD_ORE, '#10b981', '#a7f3d0'],
  ];
  for (const [id, c1, c2] of oreSpecs) {
    const res = makeCanvasTexture((ctx) => drawOreFleck(ctx, c1, c2));
    materials.set(id, new THREE.MeshLambertMaterial({ map: res.texture }));
    iconDataUrls.set(id, res.dataUrl);
  }

  const bedTop = makeCanvasTexture(drawBedTop);
  const bedSide = makeCanvasTexture(drawBedSide);
  materials.set(BLOCK_ID.BED, [
    new THREE.MeshLambertMaterial({ map: bedSide.texture }),
    new THREE.MeshLambertMaterial({ map: bedSide.texture }),
    new THREE.MeshLambertMaterial({ map: bedTop.texture }),
    new THREE.MeshLambertMaterial({ map: planksRes.texture }),
    new THREE.MeshLambertMaterial({ map: bedSide.texture }),
    new THREE.MeshLambertMaterial({ map: bedSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.BED, bedTop.dataUrl);

  const lanternRes = makeCanvasTexture(drawLantern);
  materials.set(BLOCK_ID.LANTERN, new THREE.MeshBasicMaterial({ map: lanternRes.texture }));
  iconDataUrls.set(BLOCK_ID.LANTERN, lanternRes.dataUrl);

  const bookshelfSide = makeCanvasTexture(drawBookshelfSide);
  materials.set(BLOCK_ID.BOOKSHELF, [
    new THREE.MeshLambertMaterial({ map: bookshelfSide.texture }),
    new THREE.MeshLambertMaterial({ map: bookshelfSide.texture }),
    new THREE.MeshLambertMaterial({ map: planksRes.texture }),
    new THREE.MeshLambertMaterial({ map: planksRes.texture }),
    new THREE.MeshLambertMaterial({ map: bookshelfSide.texture }),
    new THREE.MeshLambertMaterial({ map: bookshelfSide.texture }),
  ]);
  iconDataUrls.set(BLOCK_ID.BOOKSHELF, bookshelfSide.dataUrl);

  const potRes = makeCanvasTexture(drawFlowerPot);
  materials.set(BLOCK_ID.FLOWER_POT, new THREE.MeshLambertMaterial({ map: potRes.texture }));
  iconDataUrls.set(BLOCK_ID.FLOWER_POT, potRes.dataUrl);

  const goldBlockRes = makeCanvasTexture(drawGoldBlock);
  materials.set(BLOCK_ID.GOLD_BLOCK, new THREE.MeshLambertMaterial({ map: goldBlockRes.texture }));
  iconDataUrls.set(BLOCK_ID.GOLD_BLOCK, goldBlockRes.dataUrl);

  const saplingRes = makeCanvasTexture(drawSapling);
  materials.set(BLOCK_ID.SAPLING, new THREE.MeshLambertMaterial({ map: saplingRes.texture }));
  iconDataUrls.set(BLOCK_ID.SAPLING, saplingRes.dataUrl);

  const ironIngotRes = makeCanvasTexture(drawIronIngot);
  materials.set(BLOCK_ID.IRON_INGOT, new THREE.MeshLambertMaterial({ map: ironIngotRes.texture }));
  iconDataUrls.set(BLOCK_ID.IRON_INGOT, ironIngotRes.dataUrl);

  const roseRes = makeCanvasTexture(drawRose);
  materials.set(BLOCK_ID.ROSE, new THREE.MeshLambertMaterial({ map: roseRes.texture }));
  iconDataUrls.set(BLOCK_ID.ROSE, roseRes.dataUrl);

  const pearlRes = makeCanvasTexture(drawEnderPearl);
  materials.set(BLOCK_ID.ENDER_PEARL, new THREE.MeshBasicMaterial({ map: pearlRes.texture }));
  iconDataUrls.set(BLOCK_ID.ENDER_PEARL, pearlRes.dataUrl);

  const iceRes = makeCanvasTexture(drawIce);
  materials.set(
    BLOCK_ID.ICE,
    new THREE.MeshLambertMaterial({ map: iceRes.texture, transparent: true, opacity: 0.84 }),
  );
  iconDataUrls.set(BLOCK_ID.ICE, iceRes.dataUrl);

  const eggRes = makeCanvasTexture(drawDragonEgg);
  materials.set(BLOCK_ID.DRAGON_EGG, new THREE.MeshBasicMaterial({ map: eggRes.texture }));
  iconDataUrls.set(BLOCK_ID.DRAGON_EGG, eggRes.dataUrl);

  const blazeRodRes = makeCanvasTexture(drawBlazeRod);
  materials.set(BLOCK_ID.BLAZE_ROD, new THREE.MeshBasicMaterial({ map: blazeRodRes.texture }));
  iconDataUrls.set(BLOCK_ID.BLAZE_ROD, blazeRodRes.dataUrl);

  const eyeRes = makeCanvasTexture(drawEyeOfEnder);
  materials.set(BLOCK_ID.EYE_OF_ENDER, new THREE.MeshBasicMaterial({ map: eyeRes.texture }));
  iconDataUrls.set(BLOCK_ID.EYE_OF_ENDER, eyeRes.dataUrl);

  const sugarRes = makeCanvasTexture(drawSugar);
  materials.set(BLOCK_ID.SUGAR, new THREE.MeshBasicMaterial({ map: sugarRes.texture }));
  iconDataUrls.set(BLOCK_ID.SUGAR, sugarRes.dataUrl);

  const paperRes = makeCanvasTexture(drawPaper);
  materials.set(BLOCK_ID.PAPER, new THREE.MeshBasicMaterial({ map: paperRes.texture }));
  iconDataUrls.set(BLOCK_ID.PAPER, paperRes.dataUrl);

  const mapRes = makeCanvasTexture(drawMapItem);
  materials.set(BLOCK_ID.MAP, new THREE.MeshBasicMaterial({ map: mapRes.texture }));
  iconDataUrls.set(BLOCK_ID.MAP, mapRes.dataUrl);

  const toolIcons: ToolIconBundle = {
    woodenPickaxe: makeCanvasTexture((ctx) => drawPickaxeIcon(ctx, '#cfa062', '#9a6b35')).dataUrl,
    stonePickaxe: makeCanvasTexture((ctx) => drawPickaxeIcon(ctx, '#94a3b8', '#64748b')).dataUrl,
    ironPickaxe: makeCanvasTexture((ctx) => drawPickaxeIcon(ctx, '#e2e8f0', '#94a3b8')).dataUrl,
    diamondPickaxe: makeCanvasTexture((ctx) => drawPickaxeIcon(ctx, '#22d3ee', '#0e7490')).dataUrl,
    woodSword: makeCanvasTexture((ctx) => drawSwordIcon(ctx, '#a16207', '#9a6b35', '#cfa062')).dataUrl,
    stoneSword: makeCanvasTexture((ctx) => drawSwordIcon(ctx, '#475569', '#94a3b8', '#cbd5e1')).dataUrl,
    ironSword: makeCanvasTexture((ctx) => drawSwordIcon(ctx, '#64748b', '#cbd5e1', '#f8fafc')).dataUrl,
    goldSword: makeCanvasTexture((ctx) => drawSwordIcon(ctx, '#b45309', '#eab308', '#fef08a')).dataUrl,
    diamondSword: makeCanvasTexture((ctx) => drawSwordIcon(ctx, '#155e75', '#22d3ee', '#67e8f9')).dataUrl,
    sledgehammer: makeCanvasTexture(drawSledgehammerIcon).dataUrl,
  };

  return { materials, iconDataUrls, toolIcons };
}
