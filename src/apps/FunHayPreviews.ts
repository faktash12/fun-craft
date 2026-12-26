import type { GoodId } from './FunHayGame';
import {
  drawCustomChicken,
  drawCustomCow,
  drawCustomGoat,
  drawCustomLamb,
  drawCustomPet,
  drawCustomPig,
  drawCustomPondFish,
  drawCustomSheep,
  type AnimalKind,
  type FarmAnimalAgent,
  type PetAgent,
  type PetKind,
} from './FunHayAnimals';

export type PreviewKey =
  | GoodId
  | 'chickenPen'
  | 'cowPen'
  | 'pigPen'
  | 'sheepPen'
  | 'lambPen'
  | 'goatPen'
  | PetKind
  | 'well'
  | 'fertilizer'
  | 'feedPack'
  | 'flowerArch'
  | 'scarecrow'
  | 'fountain'
  | 'picnicTable'
  | 'windmillMini'
  | 'goldenStatue'
  | 'tractor'
  | 'ship'
  | 'bakery'
  | 'bbq'
  | 'dairy'
  | 'sweetShop'
  | 'pastryShop'
  | 'mine'
  | 'sushiBar'
  | 'yogurtShop'
  | 'fishery'
  | 'kebabShop'
  | 'juiceBar'
  | 'iceCreamParlor'
  | 'coffeeShop'
  | 'pharmacy'
  | 'cookieShop'
  | 'pastaShop'
  | 'greengrocer'
  | 'flourMarket';

function dummyAgent(kind: AnimalKind, x: number, y: number): FarmAnimalAgent {
  return {
    kind,
    x,
    y,
    targetX: x,
    targetY: y,
    facing: 1,
    speed: 0,
    waitUntil: Number.MAX_SAFE_INTEGER,
    walkPhase: 0,
    actionPhase: 0,
    blinkUntil: 0,
    nextBlinkAt: Number.MAX_SAFE_INTEGER,
    seed: 1,
  };
}

function dummyPet(kind: PetKind, x: number, y: number): PetAgent {
  return {
    kind,
    bounds: { x: 0, y: 0, w: 150, h: 68 },
    x,
    y,
    targetX: x,
    targetY: y,
    facing: 1,
    speed: 0,
    waitUntil: Number.MAX_SAFE_INTEGER,
    walkPhase: 0,
    blinkUntil: 0,
    nextBlinkAt: Number.MAX_SAFE_INTEGER,
    seed: 1,
    jumpUntil: 0,
  };
}

/**
 * Renders a crisp, emoji-free Canvas 2D visual preview for any Fun-Hay good or shop item.
 */
export function createItemPreview(key: PreviewKey): HTMLCanvasElement {
  const w = 150;
  const h = 68;
  const dpr = 2;
  const canvas = document.createElement('canvas');
  canvas.className = 'fh-preview-canvas';
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);

  // Soft sunlit sky & meadow band
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#fef9c3');
  bg.addColorStop(0.68, '#fef3c7');
  bg.addColorStop(1, '#dcfce7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2 + 2;

  switch (key) {
    case 'wheat': {
      // Golden wheat sheaf tied with red ribbon
      for (let i = -3; i <= 3; i++) {
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx + i * 3, cy + 20);
        ctx.quadraticCurveTo(cx + i * 4, cy, cx + i * 7, cy - 16);
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(cx + i * 7, cy - 16, 4.2, 8.2, i * 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 11, cy + 5, 22, 5);
      break;
    }

    case 'corn': {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(-10, 6, 8, 18, -0.35, 0, Math.PI * 2);
      ctx.ellipse(10, 6, 8, 18, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.beginPath();
      ctx.ellipse(0, -2, 10, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      for (let ky = -14; ky <= 8; ky += 7) {
        for (let kx = -4; kx <= 4; kx += 4) {
          ctx.beginPath();
          ctx.arc(kx, ky, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      break;
    }

    case 'carrot': {
      for (const [ox, ang] of [
        [-16, -0.25],
        [0, 0],
        [16, 0.25],
      ]) {
        ctx.save();
        ctx.translate(cx + ox, cy + 2);
        ctx.rotate(ang);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(-3, -17, 3.2, 7.5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(3, -17, 3.2, 7.5, 0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f97316';
        ctx.strokeStyle = '#c2410c';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-6.5, -10);
        ctx.lineTo(6.5, -10);
        ctx.lineTo(0, 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'tomato': {
      for (const [tx, ty, tr] of [
        [cx - 12, cy + 4, 13],
        [cx + 12, cy + 2, 14],
      ]) {
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(tx, ty, tr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.beginPath();
        ctx.ellipse(tx - 4, ty - 4, 3.2, 2, -0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.moveTo(tx, ty - tr + 1);
        ctx.lineTo(tx - 6, ty - tr - 5);
        ctx.lineTo(tx, ty - tr - 2);
        ctx.lineTo(tx + 6, ty - tr - 5);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'potato': {
      for (const [px, py, rx, ry, rot] of [
        [cx - 14, cy + 5, 13, 9, -0.2],
        [cx + 13, cy + 6, 12, 9, 0.25],
        [cx, cy - 5, 14, 10, 0.08],
      ]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.ellipse(-4, -3, 3.5, 1.5, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.arc(4, 2, 1.2, 0, Math.PI * 2);
        ctx.arc(-5, 3, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'pumpkin': {
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(cx - 3, cy - 22, 6, 10, 2);
      ctx.fill();
      ctx.stroke();

      for (const [ox, rx, col] of [
        [-11, 12, '#ea580c'],
        [11, 12, '#ea580c'],
        [0, 14, '#f97316'],
      ] as Array<[number, number, string]>) {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(cx + ox, cy + 3, rx, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.ellipse(cx - 4, cy - 3, 3, 7, -0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pepper': {
      for (const [px, col, dark] of [
        [cx - 12, '#ef4444', '#991b1b'],
        [cx + 12, '#facc15', '#a16207'],
      ] as Array<[number, string, string]>) {
        ctx.fillStyle = '#15803d';
        ctx.fillRect(px - 2, cy - 20, 4, 8);
        ctx.fillStyle = col;
        ctx.strokeStyle = dark;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(px - 10, cy - 13, 20, 26, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(px - 6, cy - 8, 3, 14);
      }
      break;
    }

    case 'strawberry': {
      for (const [bx, by, sc] of [
        [cx - 16, cy + 2, 0.85],
        [cx + 16, cy + 2, 0.85],
        [cx, cy + 4, 1.05],
      ]) {
        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(sc, sc);
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-10, -8);
        ctx.quadraticCurveTo(0, -13, 10, -8);
        ctx.quadraticCurveTo(12, 8, 0, 14);
        ctx.quadraticCurveTo(-12, 8, -10, -8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(-4, -10, 5, 2.5, -0.3, 0, Math.PI * 2);
        ctx.ellipse(4, -10, 5, 2.5, 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fef08a';
        for (const [sx, sy] of [
          [-4, -2],
          [4, -2],
          [0, 3],
          [-3, 7],
          [3, 7],
        ]) {
          ctx.beginPath();
          ctx.arc(sx, sy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      break;
    }

    case 'kiwi': {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx - 12, cy + 4, 13, 10, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.ellipse(cx + 12, cy + 3, 14, 12, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(cx + 12, cy + 3, 11, 9, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ecfccb';
      ctx.beginPath();
      ctx.ellipse(cx + 12, cy + 3, 4, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        ctx.beginPath();
        ctx.arc(cx + 12 + Math.cos(a) * 6.5, cy + 3 + Math.sin(a) * 5, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'watermelon': {
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx - 11, cy + 3, 16, 13, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#14532d';
      ctx.beginPath();
      ctx.moveTo(cx - 19, cy - 5);
      ctx.quadraticCurveTo(cx - 11, cy + 3, cx - 19, cy + 12);
      ctx.moveTo(cx - 9, cy - 9);
      ctx.quadraticCurveTo(cx - 2, cy + 3, cx - 9, cy + 15);
      ctx.stroke();

      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(cx + 12, cy + 2, 15, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx + 12, cy + 2, 12.2, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      for (const sx of [7, 12, 17]) {
        ctx.beginPath();
        ctx.arc(cx + sx, cy + 7, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'papaya': {
      ctx.fillStyle = '#65a30d';
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx - 11, cy + 2, 11, 16, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fb923c';
      ctx.strokeStyle = '#c2410c';
      ctx.beginPath();
      ctx.ellipse(cx + 11, cy + 2, 11, 16, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      for (const [sx, sy] of [
        [9, -3],
        [13, -1],
        [10, 3],
        [14, 5],
        [11, 8],
      ]) {
        ctx.beginPath();
        ctx.arc(cx + sx, cy + sy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'pineapple': {
      ctx.fillStyle = '#16a34a';
      for (const [ang, len] of [
        [-0.45, 16],
        [0, 20],
        [0.45, 16],
      ]) {
        ctx.save();
        ctx.translate(cx, cy - 10);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(-4, 2);
        ctx.lineTo(0, -len);
        ctx.lineTo(4, 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 5, 13, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - 9, cy - 3);
      ctx.lineTo(cx + 9, cy + 13);
      ctx.moveTo(cx + 9, cy - 3);
      ctx.lineTo(cx - 9, cy + 13);
      ctx.stroke();
      break;
    }

    case 'nettle': {
      for (const [lx, ly, ang] of [
        [cx - 12, cy + 2, -0.35],
        [cx + 12, cy + 2, 0.35],
        [cx, cy - 2, 0],
      ]) {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(ang);
        ctx.fillStyle = '#16a34a';
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(8, -5);
        ctx.lineTo(6, 0);
        ctx.lineTo(9, 6);
        ctx.lineTo(0, 14);
        ctx.lineTo(-9, 6);
        ctx.lineTo(-6, 0);
        ctx.lineTo(-8, -5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'melon': {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(cx - 2, cy - 21, 4, 8);
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 21, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 12, 14.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx, cy + 3, 5, 14.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'mushroom': {
      for (const [mx, my, sc, capCol] of [
        [cx - 13, cy + 6, 0.9, '#ef4444'],
        [cx + 12, cy + 4, 1.05, '#b45309'],
      ] as Array<[number, number, number, string]>) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.scale(sc, sc);
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-5, -4, 10, 14, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = capCol;
        ctx.beginPath();
        ctx.arc(0, -4, 13, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-5, -10, 2.2, 0, Math.PI * 2);
        ctx.arc(4, -9, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'hazelnut': {
      for (const [nx, ny, rot] of [
        [cx - 13, cy + 5, -0.25],
        [cx + 13, cy + 5, 0.25],
        [cx, cy - 3, 0],
      ]) {
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(rot);
        ctx.fillStyle = '#92400e';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.ellipse(0, 4, 7.5, 4, 0, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.moveTo(-8, -3);
        ctx.lineTo(0, -11);
        ctx.lineTo(8, -3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'peanut': {
      for (const [px, py, rot] of [
        [cx - 10, cy + 4, -0.3],
        [cx + 11, cy + 2, 0.25],
      ]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.fillStyle = '#eab308';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(-6, 0, 7.5, 0, Math.PI * 2);
        ctx.arc(6, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(-5, -1, 1.1, 0, Math.PI * 2);
        ctx.arc(5, 1, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'walnut': {
      for (const [wx, wy] of [
        [cx - 12, cy + 3],
        [cx + 12, cy + 3],
      ]) {
        ctx.fillStyle = '#a16207';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.ellipse(wx, wy, 11.5, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(wx, wy - 12);
        ctx.lineTo(wx, wy + 12);
        ctx.moveTo(wx - 7, wy - 3);
        ctx.lineTo(wx - 2, wy);
        ctx.moveTo(wx + 7, wy + 2);
        ctx.lineTo(wx + 2, wy - 1);
        ctx.stroke();
      }
      break;
    }

    case 'passionFruit': {
      // Whole glossy deep-purple passion fruit + halved cross-section with orange pulp & black seeds
      ctx.fillStyle = '#6b215f';
      ctx.strokeStyle = '#4a044e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx - 15, cy + 2, 13, 15, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx - 19, cy - 4, 3, 6, -0.3, 0, Math.PI * 2);
      ctx.fill();

      // Cut half
      ctx.fillStyle = '#701a75';
      ctx.strokeStyle = '#4a044e';
      ctx.beginPath();
      ctx.arc(cx + 13, cy + 3, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(cx + 13, cy + 3, 12.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx + 13, cy + 3, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e1b4b';
      for (const [sx, sy] of [
        [cx + 9, cy - 2],
        [cx + 16, cy - 1],
        [cx + 12, cy + 3],
        [cx + 18, cy + 4],
        [cx + 8, cy + 6],
        [cx + 14, cy + 8],
        [cx + 13, cy - 5],
      ]) {
        ctx.beginPath();
        ctx.ellipse(sx, sy, 1.4, 2.1, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'starFruit': {
      // Ribbed golden carambola + signature 5-pointed star slice
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.ellipse(cx - 14, cy + 2, 12, 17, -0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#84cc16';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 14);
      ctx.quadraticCurveTo(cx - 9, cy + 2, cx - 12, cy + 18);
      ctx.moveTo(cx - 21, cy - 10);
      ctx.quadraticCurveTo(cx - 15, cy + 2, cx - 18, cy + 14);
      ctx.stroke();

      // 5-pointed star cross-section slice
      ctx.save();
      ctx.translate(cx + 15, cy + 4);
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#84cc16';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 16 : 8.5;
        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400e';
      for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * 4.5, Math.sin(ang) * 4.5, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      break;
    }

    case 'snakeArum': {
      // Spotted arrowhead Arum leaves, pale greenish-cream spathe, scarlet-red berry cluster cob
      for (const [lx, rot] of [
        [cx - 15, -0.45],
        [cx + 15, 0.45],
      ]) {
        ctx.save();
        ctx.translate(lx, cy + 4);
        ctx.rotate(rot);
        ctx.fillStyle = '#15803d';
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(10, 6);
        ctx.lineTo(3, 12);
        ctx.lineTo(0, 5);
        ctx.lineTo(-3, 12);
        ctx.lineTo(-10, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4c1d95';
        ctx.beginPath();
        ctx.arc(-2, -3, 1.5, 0, Math.PI * 2);
        ctx.arc(3, 1, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#ecfccb';
      ctx.strokeStyle = '#65a30d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy + 16);
      ctx.quadraticCurveTo(cx - 13, cy + 2, cx, cy - 6);
      ctx.quadraticCurveTo(cx + 13, cy + 2, cx + 8, cy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(cx - 2, cy + 8, 4, 12);
      const berries: Array<[number, number, string]> = [
        [cx - 4, cy + 6, '#dc2626'],
        [cx + 4, cy + 6, '#ef4444'],
        [cx, cy + 3, '#f97316'],
        [cx - 5, cy, '#ef4444'],
        [cx + 5, cy, '#dc2626'],
        [cx, cy - 3, '#ef4444'],
        [cx - 4, cy - 7, '#f97316'],
        [cx + 4, cy - 7, '#ef4444'],
        [cx, cy - 11, '#dc2626'],
        [cx - 3, cy - 14, '#ef4444'],
        [cx + 3, cy - 14, '#f97316'],
        [cx, cy - 18, '#dc2626'],
      ];
      for (const [bx, by, col] of berries) {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.beginPath();
        ctx.arc(bx - 1.1, by - 1.1, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'dragonArum': {
      // Dracunculus vulgaris: palmate green base leaves, dramatic velvety deep-burgundy spathe & tall dark blade spadix + bright orange-red berry cob
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.4;
      for (const ang of [-0.6, -0.25, 0.25, 0.6]) {
        ctx.save();
        ctx.translate(cx - 8, cy + 14);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.ellipse(0, -10, 3.5, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Deep burgundy fluted spathe hood
      ctx.fillStyle = '#6b0f3b';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy + 16);
      ctx.quadraticCurveTo(cx - 24, cy - 4, cx - 10, cy - 16);
      ctx.quadraticCurveTo(cx - 8, cy - 6, cx + 6, cy - 12);
      ctx.quadraticCurveTo(cx + 10, cy + 4, cx - 8, cy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Sharp blade-like dark plum spadix spear
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#4c0519';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy + 8);
      ctx.lineTo(cx - 8, cy - 23);
      ctx.lineTo(cx - 5, cy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cylindrical orange-red berry cob beside it
      for (const [bx, by, col] of [
        [cx + 15, cy + 10, '#ea580c'],
        [cx + 21, cy + 10, '#ef4444'],
        [cx + 18, cy + 5, '#f97316'],
        [cx + 14, cy + 1, '#ef4444'],
        [cx + 22, cy + 1, '#ea580c'],
        [cx + 18, cy - 4, '#ef4444'],
        [cx + 15, cy - 8, '#f97316'],
        [cx + 21, cy - 8, '#dc2626'],
        [cx + 18, cy - 13, '#ea580c'],
      ] as Array<[number, number, string]>) {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#7c2d12';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'apple': {
      // Two glossy bright-red apples with brown stems & green leaves
      for (const [ax, ay, rot] of [
        [cx - 12, cy + 4, -0.1],
        [cx + 12, cy + 4, 0.1],
      ]) {
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(rot);
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(-4, 0, 9.5, 0, Math.PI * 2);
        ctx.arc(4, 0, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(0, 1, 12.5, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.ellipse(-4, -4, 2.5, 4.5, -0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(-1.5, -15, 3, 6);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(5, -13, 5.5, 2.8, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'cucumber': {
      // Crisp dark-green striped cucumbers + fresh pale slice
      ctx.save();
      ctx.translate(cx - 8, cy + 2);
      ctx.rotate(-0.3);
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.roundRect(-22, -7, 44, 14, 7);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-15, -2);
      ctx.lineTo(15, -2);
      ctx.moveTo(-14, 3);
      ctx.lineTo(14, 3);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 9, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dcfce7';
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 9, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 9, 3.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'zucchini': {
      // Sleek light-green Turkish kabak with woody stem & creamy slice
      ctx.save();
      ctx.translate(cx - 5, cy + 2);
      ctx.rotate(-0.2);
      ctx.fillStyle = '#bef264';
      ctx.strokeStyle = '#4d7c0f';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#65a30d';
      ctx.fillRect(19, -3, 6, 6);
      ctx.restore();

      ctx.fillStyle = '#a3e635';
      ctx.strokeStyle = '#4d7c0f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 11, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 11, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'cabbage': {
      // Lush layered green cabbage head with curved outer leaves
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 12, cy + 4, 13, 0, Math.PI * 2);
      ctx.arc(cx + 12, cy + 4, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#dcfce7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 4, cy + 2, 9, -0.5, Math.PI * 0.9);
      ctx.arc(cx + 5, cy, 8, Math.PI * 0.7, Math.PI * 1.9);
      ctx.stroke();
      break;
    }

    case 'redCabbage': {
      // Rich royal-purple & magenta layered red cabbage with crisp lavender veins
      ctx.fillStyle = '#7e22ce';
      ctx.strokeStyle = '#4c1d95';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 12, cy + 4, 13, 0, Math.PI * 2);
      ctx.arc(cx + 12, cy + 4, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#f3e8ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 4, cy + 2, 9, -0.5, Math.PI * 0.9);
      ctx.arc(cx + 5, cy, 8, Math.PI * 0.7, Math.PI * 1.9);
      ctx.stroke();
      break;
    }

    case 'quince': {
      // Two golden-yellow pear-shaped quinces with fuzzy warm glow & green leaves
      for (const [qx, qy, rot] of [
        [cx - 12, cy + 4, -0.12],
        [cx + 12, cy + 4, 0.12],
      ]) {
        ctx.save();
        ctx.translate(qx, qy);
        ctx.rotate(rot);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 4, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -5, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.ellipse(-4, -3, 2.5, 4.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-1.5, -16, 3, 5);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(5, -13, 5, 2.6, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'dragonFruit': {
      // Hot-pink scaly dragon fruit with lime tips + halved white flesh speckled with tiny black seeds
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#9d174d';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.ellipse(cx - 14, cy + 2, 12.5, 16, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#84cc16';
      for (const [fx, fy] of [
        [cx - 24, cy - 5],
        [cx - 19, cy + 9],
        [cx - 5, cy - 8],
        [cx - 14, cy - 16],
      ]) {
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx - 4, fy - 5);
        ctx.lineTo(fx + 3, fy - 2);
        ctx.closePath();
        ctx.fill();
      }

      // Halved white dragon fruit slice
      ctx.fillStyle = '#db2777';
      ctx.strokeStyle = '#9d174d';
      ctx.beginPath();
      ctx.arc(cx + 14, cy + 4, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx + 14, cy + 4, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      for (const [sx, sy] of [
        [cx + 10, cy],
        [cx + 17, cy + 1],
        [cx + 14, cy + 4],
        [cx + 11, cy + 8],
        [cx + 18, cy + 7],
        [cx + 14, cy - 2],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'peach': {
      // Soft fuzzy golden-peach fruit with rosy blush and green leaf
      ctx.fillStyle = '#fb923c';
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx - 5, cy + 4, 15, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy + 4, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.ellipse(cx - 7, cy + 1, 8, 9, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(cx + 9, cy - 12, 10, 4.5, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 1.5, cy - 16, 3, 8);
      break;
    }

    case 'cherry': {
      // Twin glossy ruby cherries on arching green stems
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.quadraticCurveTo(cx - 6, cy - 4, cx - 12, cy + 6);
      ctx.moveTo(cx, cy - 16);
      ctx.quadraticCurveTo(cx + 6, cy - 4, cx + 12, cy + 6);
      ctx.stroke();
      for (const [bx, by] of [[cx - 12, cy + 8], [cx + 12, cy + 8]]) {
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fecaca';
        ctx.beginPath();
        ctx.arc(bx - 3.5, by - 3.5, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'tangerine': {
      // Plump bright winter mandarin/tangerine with green stem leaf
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 19, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fdba74';
      ctx.beginPath();
      ctx.ellipse(cx - 7, cy - 2, 7, 5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(cx + 8, cy - 11, 9, 4.2, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - 1.5, cy - 15, 3, 6);
      break;
    }

    case 'pomegranate': {
      // Jewel-red winter pomegranate with royal crown calyx & ruby seeds
      ctx.fillStyle = '#be123c';
      ctx.strokeStyle = '#881337';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9f1239';
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 11);
      ctx.lineTo(cx - 5, cy - 18);
      ctx.lineTo(cx, cy - 14);
      ctx.lineTo(cx + 5, cy - 18);
      ctx.lineTo(cx + 7, cy - 11);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fda4af';
      for (const [sx, sy] of [[cx - 5, cy + 2], [cx + 4, cy + 3], [cx - 1, cy + 9]]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'pistachio': {
      // Cracked cream pistachio shells showing bright green kernels
      for (const [px, py, rot] of [[cx - 12, cy + 3, -0.2], [cx + 12, cy + 3, 0.2], [cx, cy - 6, 0]]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.strokeStyle = '#166534';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 1, 4.8, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'grassHerb': {
      // Lush fresh tuft of meadow grass blades
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (const [dx, h, bend] of [[-18, 28, -8], [-9, 38, -4], [0, 34, 2], [9, 40, 6], [18, 28, 10]]) {
        ctx.strokeStyle = dx % 2 === 0 ? '#16a34a' : '#22c55e';
        ctx.beginPath();
        ctx.moveTo(cx + dx * 0.45, cy + 18);
        ctx.quadraticCurveTo(cx + dx, cy + 18 - h * 0.5, cx + dx + bend, cy + 18 - h);
        ctx.stroke();
      }
      break;
    }

    case 'mint': {
      // Fresh fragrant emerald mint sprig
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 18);
      ctx.lineTo(cx, cy - 12);
      ctx.stroke();
      for (const [mx, my, ang, rw, rh] of [
        [cx - 12, cy + 4, -0.45, 13, 7],
        [cx + 12, cy + 4, 0.45, 13, 7],
        [cx - 10, cy - 7, -0.6, 11, 6],
        [cx + 10, cy - 7, 0.6, 11, 6],
        [cx, cy - 15, 0, 8, 10],
      ]) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(ang);
        ctx.fillStyle = '#10b981';
        ctx.strokeStyle = '#065f46';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'fig': {
      // Whole royal-purple teardrop fig + sliced pink seedy fig
      ctx.fillStyle = '#6b21a8';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx - 12, cy + 4, 13, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath();
      ctx.ellipse(cx + 13, cy + 4, 13, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.ellipse(cx + 13, cy + 6, 9, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      for (const [sx, sy] of [[cx + 10, cy + 4], [cx + 15, cy + 3], [cx + 12, cy + 9], [cx + 16, cy + 8]]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'olive':
    case 'greenOlive': {
      // Glossy plump black or green olives on a twig
      ctx.strokeStyle = '#3f6212';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy - 10);
      ctx.quadraticCurveTo(cx, cy - 16, cx + 22, cy - 8);
      ctx.stroke();
      for (const [ox, oy] of [[cx - 14, cy + 4], [cx, cy + 9], [cx + 14, cy + 3]]) {
        ctx.fillStyle = key === 'olive' ? '#1e1b4b' : '#65a30d';
        ctx.strokeStyle = key === 'olive' ? '#0f172a' : '#365314';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(ox, oy, 9.5, 12, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(ox - 3, oy - 4, 2.5, 4, 0.2, 0, Math.PI * 2);
        ctx.fill();
        if (key === 'greenOlive') {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(ox, oy + 4, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'lemon': {
      // Bright sunny yellow oval lemon with green leaf
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 21, 15, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 21, cy + 7, 4, 0, Math.PI * 2);
      ctx.arc(cx + 21, cy - 1, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.ellipse(cx - 5, cy - 3, 9, 4.5, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(cx + 9, cy - 13, 10, 4.5, -0.45, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'banana': {
      // Cheerful curved golden-yellow banana bunch
      for (const [dx, rot] of [[-12, -0.2], [0, 0], [12, 0.2]]) {
        ctx.save();
        ctx.translate(cx + dx, cy + 2);
        ctx.rotate(rot);
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, -4, 17, 0.55, 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, -4, 17, 0.55, 2.15);
        ctx.stroke();
        ctx.fillStyle = '#451a03';
        ctx.fillRect(-11, 10, 3.5, 3.5);
        ctx.restore();
      }
      break;
    }

    case 'durian': {
      // Spiky tropical yellow-green durian fruit
      ctx.fillStyle = '#84cc16';
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? 22 : 15;
        const dx = cx + Math.cos(a) * r;
        const dy = cy + 3 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(dx, dy);
        else ctx.lineTo(dx, dy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 2.5, cy - 21, 5, 8);
      break;
    }

    case 'fruit67': {
      // Blue apple with bold navy-blue "67" text right on it!
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 2.5, cy - 20, 5, 10);
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(cx + 10, cy - 15, 9.5, 4.5, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx - 5, cy + 4, 15.5, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy + 4, 15.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.ellipse(cx - 8, cy - 4, 6, 4.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '900 18px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('67', cx, cy + 6);
      break;
    }

    case 'egg': {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 30, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (const [ex, ey, rot] of [
        [cx - 12, cy + 1, -0.25],
        [cx + 12, cy + 1, 0.25],
        [cx, cy - 2, 0],
      ]) {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(rot);
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-2.5, -4, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'milk': {
      // Milk bottle + silver pail
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy - 10, 18, 28, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 22, cy - 2, 14, 18);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 20, cy - 15, 10, 5);

      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(cx + 2, cy - 8);
      ctx.lineTo(cx + 26, cy - 8);
      ctx.lineTo(cx + 22, cy + 18);
      ctx.lineTo(cx + 6, cy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx + 14, cy - 8, 12, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'wool': {
      // Fluffy stacked yarn / wool rolls
      for (const [wx, wy, col] of [
        [cx - 14, cy + 6, '#f8fafc'],
        [cx + 14, cy + 6, '#e2e8f0'],
        [cx, cy - 7, '#fffbeb'],
      ] as Array<[number, number, string]>) {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(wx, wy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(wx, wy, 7, 0.2, Math.PI * 1.4);
        ctx.stroke();
      }
      break;
    }

    case 'bread': {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 28, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 1, 22, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2.4;
      for (const sx of [-11, 0, 11]) {
        ctx.beginPath();
        ctx.moveTo(cx + sx - 3, cy - 8);
        ctx.lineTo(cx + sx + 4, cy + 1);
        ctx.stroke();
      }
      break;
    }

    case 'cornbread': {
      // Golden cornbread wedge with butter pat
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 14);
      ctx.lineTo(cx + 24, cy + 14);
      ctx.lineTo(cx + 18, cy - 12);
      ctx.lineTo(cx - 18, cy - 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef9c3';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.3;
      ctx.fillRect(cx - 6, cy - 15, 12, 7);
      ctx.strokeRect(cx - 6, cy - 15, 12, 7);
      break;
    }

    case 'catTongue': {
      // Layered golden ladyfinger dessert ("Kedi Dili Tatlısı") with cream, cocoa dust & berry on plate
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16, 30, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Golden ladyfinger biscuits (lower & upper rows)
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.4;
      for (const bx of [-18, -6, 6]) {
        ctx.beginPath();
        ctx.roundRect(cx + bx, cy + 5, 11, 10, 4);
        ctx.fill();
        ctx.stroke();
      }
      // Creamy vanilla middle layer
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#d6d3d1';
      ctx.beginPath();
      ctx.roundRect(cx - 21, cy - 2, 42, 8, 4);
      ctx.fill();
      ctx.stroke();
      // Upper ladyfinger biscuits
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#92400e';
      for (const bx of [-17, -5, 7]) {
        ctx.beginPath();
        ctx.roundRect(cx + bx, cy - 10, 10.5, 9, 4);
        ctx.fill();
        ctx.stroke();
      }
      // Cocoa powder drizzle & tiny ruby berry on top
      ctx.fillStyle = '#78350f';
      for (const [dx, dy] of [[-12, -10], [-4, -11], [4, -10], [11, -11], [0, -8]]) {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.arc(cx, cy - 15, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'bananaCake': {
      // Golden banana sponge cake with cream swirl & yellow banana slices
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 17, 29, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 21, cy - 6, 42, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 10, 44, 10, 5);
      ctx.fill();
      ctx.stroke();
      for (const bx of [-11, 0, 11]) {
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx + bx, cy - 11, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'chocoCake': {
      // Rich layered chocolate cake with glossy drip frosting & curls
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 17, 29, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 21, cy - 6, 42, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5c2d16';
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 10, 44, 11, 5);
      ctx.fill();
      ctx.stroke();
      // Chocolate drips & cream cherry
      ctx.fillStyle = '#5c2d16';
      for (const dx of [-13, -3, 7, 15]) {
        ctx.beginPath();
        ctx.roundRect(cx + dx, cy - 1, 5, 7 + (Math.abs(dx) % 4), 2.5);
        ctx.fill();
      }
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.arc(cx, cy - 13, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'cake': {
      // Layered frosted strawberry cake
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 17, 28, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fbcfe8';
      ctx.strokeStyle = '#be185d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 21, cy - 6, 42, 22, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 10, 44, 10, 5);
      ctx.fill();
      ctx.stroke();

      for (const sx of [-10, 0, 10]) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(cx + sx, cy - 13, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'bacon': {
      // Wooden cutting board with 3 wavy smoked Pastirma / bacon strips
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 28, cy - 12, 56, 30, 7);
      ctx.fill();
      ctx.stroke();

      for (const py of [-6, 1, 8]) {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(cx - 21, cy + py - 2, 42, 5);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(cx - 21, cy + py, 42, 1.8);
      }
      break;
    }

    case 'goatMilk': {
      // Rustic ceramic pitcher with frothy white goat milk top
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 11, 28, 30, 8);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 3, 7, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 11, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'fish': {
      // Water pool with shimmering river fish
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 42, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy + 2);
      ctx.scale(1.6, 1.6);
      drawCustomPondFish(ctx, 0, 0, 1, '#f97316', 0.4);
      ctx.restore();
      break;
    }

    case 'water': {
      // Crystal-clear water droplet + rippling pool ring
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16, 20, 5, 0, 0, Math.PI * 2);
      ctx.stroke();

      const grad = ctx.createRadialGradient(cx - 4, cy - 4, 2, cx, cy + 2, 18);
      grad.addColorStop(0, '#e0f2fe');
      grad.addColorStop(0.45, '#38bdf8');
      grad.addColorStop(1, '#0284c7');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 20);
      ctx.bezierCurveTo(cx + 16, cy - 2, cx + 16, cy + 14, cx, cy + 14);
      ctx.bezierCurveTo(cx - 16, cy + 14, cx - 16, cy - 2, cx, cy - 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.ellipse(cx - 5, cy + 1, 2.5, 5.5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'lambMeat': {
      // Wooden cutting board holding 2 seared lamb chops with bone handles
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 28, cy - 10, 56, 28, 7);
      ctx.fill();
      ctx.stroke();

      for (const lx of [-10, 10]) {
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(cx + lx - 3, cy - 17, 6, 12, 2.5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.ellipse(cx + lx, cy + 4, 9.5, 7.5, 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fca5a5';
        ctx.beginPath();
        ctx.ellipse(cx + lx - 1, cy + 3, 4.5, 2.5, 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 4, 4, 2, -0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'chickenPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomChicken(ctx, dummyAgent('chicken', cx, cy + 8), false, 0, 0);
      break;
    }

    case 'cowPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomCow(ctx, dummyAgent('cow', cx, cy + 6), false, 0, 0);
      break;
    }

    case 'pigPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomPig(ctx, dummyAgent('pig', cx, cy + 4), false, 0, 0);
      break;
    }

    case 'sheepPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomSheep(ctx, dummyAgent('sheep', cx, cy + 4), false, 0, 0);
      break;
    }

    case 'lambPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomLamb(ctx, dummyAgent('lamb', cx, cy + 4), false, 0, 0);
      break;
    }

    case 'goatPen': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 18, w - 20, h - 24);
      drawCustomGoat(ctx, dummyAgent('goat', cx, cy + 4), false, 0, 0);
      break;
    }

    case 'well': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(10, 18, w - 20, h - 24);
      ctx.strokeStyle = '#65a30d';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 18, w - 20, h - 24);

      // Stone well base
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 18, cy + 2, 36, 20, 6);
      ctx.fill();
      ctx.stroke();

      // Blue water inside well
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Posts & bucket
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 15, cy - 16, 4, 20);
      ctx.fillRect(cx + 11, cy - 16, 4, 20);
      ctx.fillRect(cx - 15, cy - 14, 30, 3);
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 11);
      ctx.lineTo(cx, cy - 3);
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx - 4, cy - 3, 8, 6);

      // Red-brown roof
      ctx.fillStyle = '#b91c1c';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy - 13);
      ctx.lineTo(cx, cy - 28);
      ctx.lineTo(cx + 22, cy - 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'fertilizer': {
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 17, cy - 14, 34, 32, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      for (const [sx, sy] of [
        [cx - 24, cy - 12],
        [cx + 24, cy - 8],
        [cx + 20, cy + 12],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'feedPack': {
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy - 4, 48, 22, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.4;
      for (const bx of [-14, -4, 6, 15]) {
        ctx.beginPath();
        ctx.ellipse(cx + bx, cy - 11, 4.5, 9, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'flowerArch': {
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy + 16, 22, Math.PI, 0);
      ctx.stroke();
      const blooms: Array<[number, number, string]> = [
        [cx - 20, cy + 2, '#f43f5e'],
        [cx - 12, cy - 5, '#facc15'],
        [cx, cy - 8, '#ec4899'],
        [cx + 12, cy - 5, '#fb923c'],
        [cx + 20, cy + 2, '#f43f5e'],
      ];
      for (const [bx, by, col] of blooms) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'scarecrow': {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 2.5, cy - 10, 5, 32);
      ctx.fillRect(cx - 18, cy - 2, 36, 4);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(cx - 8, cy - 4, 16, 16);
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(cx, cy - 13, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 18, 12, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - 6, cy - 26, 12, 8);
      break;
    }

    case 'fountain': {
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 11, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(cx - 5, cy - 8, 10, 19);
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx - 8, cy - 6, 8, Math.PI, Math.PI * 1.85);
      ctx.arc(cx + 8, cy - 6, 8, Math.PI * 1.15, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'picnicTable': {
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.6;
      ctx.fillRect(cx - 24, cy + 6, 48, 5);
      ctx.fillRect(cx - 20, cy - 4, 40, 6);
      ctx.strokeRect(cx - 20, cy - 4, 40, 6);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 10, cy - 4, 20, 4);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - 16, cy + 2, 5, 16);
      ctx.fillRect(cx + 11, cy + 2, 5, 16);
      break;
    }

    case 'windmillMini': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy + 18);
      ctx.lineTo(cx - 6, cy - 10);
      ctx.lineTo(cx + 6, cy - 10);
      ctx.lineTo(cx + 11, cy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(cx - 9, cy - 10);
      ctx.lineTo(cx, cy - 22);
      ctx.lineTo(cx + 9, cy - 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 18);
      ctx.lineTo(cx + 16, cy + 6);
      ctx.moveTo(cx + 16, cy - 18);
      ctx.lineTo(cx - 16, cy + 6);
      ctx.stroke();
      break;
    }

    case 'goldenStatue': {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.fillRect(cx - 14, cy + 6, 28, 12);
      ctx.strokeRect(cx - 14, cy + 6, 28, 12);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 20);
      ctx.lineTo(cx + 6, cy - 8);
      ctx.lineTo(cx + 18, cy - 6);
      ctx.lineTo(cx + 8, cy + 2);
      ctx.lineTo(cx + 11, cy + 12);
      ctx.lineTo(cx, cy + 6);
      ctx.lineTo(cx - 11, cy + 12);
      ctx.lineTo(cx - 8, cy + 2);
      ctx.lineTo(cx - 18, cy - 6);
      ctx.lineTo(cx - 6, cy - 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'tractor': {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 2, 36, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(cx - 18, cy - 16, 16, 14);
      ctx.strokeRect(cx - 18, cy - 16, 16, 14);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx - 13, cy + 14, 10, 0, Math.PI * 2);
      ctx.arc(cx + 12, cy + 16, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx - 13, cy + 14, 4, 0, Math.PI * 2);
      ctx.arc(cx + 12, cy + 16, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'ship': {
      // Sea water waves underneath
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(cx - 38, cy + 14, 76, 12);
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 18, cy + 16, 8, Math.PI, Math.PI * 2);
      ctx.arc(cx, cy + 16, 8, Math.PI, Math.PI * 2);
      ctx.arc(cx + 18, cy + 16, 8, Math.PI, Math.PI * 2);
      ctx.stroke();

      // White cabin & red-striped funnel
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 10, 22, 14, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 6, cy - 22, 7, 12);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx - 6, cy - 22, 7, 3);

      // Mast & small white sail
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx + 10, cy - 24, 3, 28);
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx + 13, cy - 22);
      ctx.lineTo(cx + 25, cy - 12);
      ctx.lineTo(cx + 13, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hull
      ctx.fillStyle = '#1e3a8a';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy + 3);
      ctx.lineTo(cx + 28, cy + 3);
      ctx.lineTo(cx + 20, cy + 15);
      ctx.lineTo(cx - 22, cy + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      for (const px of [-12, 0, 12]) {
        ctx.beginPath();
        ctx.arc(cx + px, cy + 8, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'cat':
    case 'tabbyCat':
    case 'dog':
    case 'chick':
    case 'rabbit':
    case 'horse':
    case 'bayHorse': {
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(0, cy + 8, w, h);
      const yOffset = key === 'horse' || key === 'bayHorse' ? 3 : key === 'chick' ? 8 : 5;
      const sc = key === 'chick' ? 1.35 : key === 'rabbit' || key === 'cat' || key === 'tabbyCat' ? 1.15 : 1;
      ctx.save();
      ctx.translate(cx, cy + yOffset);
      ctx.scale(sc, sc);
      drawCustomPet(ctx, dummyPet(key, 0, 0), 0, 0);
      ctx.restore();
      break;
    }

    case 'grilledLamb': {
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 5, 25, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const lx of [-10, 10]) {
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.ellipse(cx + lx, cy + 3, 9, 6.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx + lx - 5, cy + 1);
        ctx.lineTo(cx + lx + 5, cy + 5);
        ctx.stroke();
      }
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(cx, cy - 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'crispyBacon': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 5, 24, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const by of [-2, 6]) {
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(cx - 16, cy + by, 32, 4.5);
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(cx - 16, cy + by + 1.5, 32, 1.5);
      }
      break;
    }

    case 'grilledFish': {
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 26, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(cx - 2, cy + 4, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx + 12, cy + 4);
      ctx.lineTo(cx + 21, cy - 2);
      ctx.lineTo(cx + 21, cy + 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx - 12, cy + 8, 4.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'butter': {
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy + 6, 48, 9, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.roundRect(cx - 16, cy - 8, 32, 16, 4);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'cheese': {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy + 13);
      ctx.lineTo(cx + 22, cy + 13);
      ctx.lineTo(cx + 14, cy - 12);
      ctx.lineTo(cx - 18, cy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ca8a04';
      for (const [hx, hy, hr] of [
        [cx - 4, cy + 5, 3],
        [cx + 8, cy + 3, 2.5],
        [cx + 3, cy - 3, 2],
      ]) {
        ctx.beginPath();
        ctx.arc(hx, hy, hr, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'candy': {
      for (const [lx, col] of [
        [cx - 13, '#ec4899'],
        [cx + 13, '#38bdf8'],
      ] as Array<[number, string]>) {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(lx - 1.5, cy + 2, 3, 18);
        ctx.fillStyle = col;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(lx, cy - 6, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'iceCream': {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy - 1);
      ctx.lineTo(cx + 11, cy - 1);
      ctx.lineTo(cx, cy + 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbcfe8';
      ctx.strokeStyle = '#be185d';
      ctx.beginPath();
      ctx.arc(cx - 6, cy - 5, 8.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy - 5, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(cx, cy - 13, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx, cy - 22, 3.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pumpkinPie': {
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 24, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 19, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'creamCake': {
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 21, cy - 6, 42, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400e';
      ctx.fillRect(cx - 21, cy - 8, 42, 6);
      ctx.fillStyle = '#ffffff';
      for (const sx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.arc(cx + sx, cy - 11, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'silverOre':
    case 'goldOre': {
      const isGold = key === 'goldOre';
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy + 14);
      ctx.lineTo(cx - 14, cy - 10);
      ctx.lineTo(cx + 4, cy - 16);
      ctx.lineTo(cx + 22, cy + 4);
      ctx.lineTo(cx + 16, cy + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isGold ? '#facc15' : '#e2e8f0';
      ctx.strokeStyle = isGold ? '#ca8a04' : '#94a3b8';
      for (const [nx, ny, nr] of [
        [cx - 5, cy, 5.5],
        [cx + 8, cy + 4, 4.5],
        [cx + 2, cy - 7, 4],
      ]) {
        ctx.beginPath();
        ctx.arc(nx, ny, nr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'sushiRoll': {
      // Slate sushi tray with 3 maki rolls and chopsticks
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 30, cy - 6, 60, 24, 6);
      ctx.fill();
      ctx.stroke();

      for (const sx of [cx - 17, cx, cx + 17]) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(sx, cy + 5, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(sx, cy + 5, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.arc(sx - 1.5, cy + 4.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(sx + 1.8, cy + 6, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy - 13);
      ctx.lineTo(cx + 22, cy - 11);
      ctx.moveTo(cx - 24, cy - 9);
      ctx.lineTo(cx + 22, cy - 8);
      ctx.stroke();
      break;
    }

    case 'salmonSushi': {
      // Wooden board with 2 salmon nigiri & green wasabi
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 30, cy - 5, 60, 24, 5);
      ctx.fill();
      ctx.stroke();

      for (const nx of [cx - 13, cx + 11]) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(nx - 10, cy + 2, 20, 10, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fb7185';
        ctx.strokeStyle = '#e11d48';
        ctx.beginPath();
        ctx.ellipse(nx, cy + 1, 11, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(nx - 2, cy - 4, 4, 15);
      }
      ctx.fillStyle = '#84cc16';
      ctx.beginPath();
      ctx.arc(cx + 24, cy + 12, 3.6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'plainYogurt': {
      // Terracotta bowl filled with creamy white yogurt & wooden spoon
      ctx.fillStyle = '#c2410c';
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 21, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, 20, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 1, 10, 0.2, Math.PI * 1.4);
      ctx.stroke();

      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + 8, cy + 1);
      ctx.lineTo(cx + 21, cy - 14);
      ctx.stroke();
      break;
    }

    case 'fruitYogurt': {
      // Layered berry yogurt cup with fresh berries and mint leaf
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 15, cy - 8);
      ctx.lineTo(cx + 15, cy - 8);
      ctx.lineTo(cx + 11, cy + 18);
      ctx.lineTo(cx - 11, cy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f472b6';
      ctx.fillRect(cx - 11, cy + 6, 22, 10);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 13, cy - 6, 26, 12);

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 9, 4.5, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy - 9, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 14, 5, 2.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'tropicalYogurt': {
      // Sky-blue bowl with yogurt, golden passion fruit drizzle, black seeds & star garnish
      ctx.fillStyle = '#0284c7';
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy + 3, 21, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 20, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.ellipse(cx - 2, cy + 2, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e1b4b';
      for (const [sx, sy] of [
        [cx - 6, cy + 1],
        [cx, cy + 3],
        [cx + 4, cy + 1],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx + 12, cy - 7, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'friedFish': {
      // Cast-iron skillet with golden pan-fried fish & lemon wedge
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.8;
      ctx.fillRect(cx + 18, cy + 2, 15, 5);
      ctx.beginPath();
      ctx.ellipse(cx - 3, cy + 4, 24, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#92400e';
      ctx.beginPath();
      ctx.ellipse(cx - 5, cy + 4, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 8, cy + 4);
      ctx.lineTo(cx + 16, cy - 2);
      ctx.lineTo(cx + 16, cy + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx - 12, cy + 11, 4.5, 0, Math.PI);
      ctx.fill();
      break;
    }

    case 'bakedFish': {
      // Baking tray with roasted herb fish & cherry tomatoes
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 27, cy - 9, 54, 26, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ea580c';
      ctx.strokeStyle = '#9a3412';
      ctx.beginPath();
      ctx.ellipse(cx - 3, cy + 4, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 16, cy - 2, 3.2, 0, Math.PI * 2);
      ctx.arc(cx + 16, cy + 9, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(cx, cy + 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'fishStew': {
      // Warm clay stew pot with orange broth, fish chunks & steam
      ctx.fillStyle = '#9a3412';
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 20, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#7c2d12';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 20, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.roundRect(cx - 10, cy, 8, 5, 2);
      ctx.roundRect(cx + 3, cy + 1, 7, 5, 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(cx - 1, cy + 5, 2.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'adanaKebab': {
      // Oval white plate with 2 long spicy reddish-brown grilled skewers & lavash flatbread
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 5, 31, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(cx - 6, cy + 4, 14, 8, -0.2, 0, Math.PI * 2);
      ctx.fill();

      for (const ky of [-3, 5]) {
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 26, cy + ky);
        ctx.lineTo(cx + 26, cy + ky);
        ctx.stroke();

        ctx.fillStyle = '#991b1b';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(cx - 19, cy + ky - 3, 38, 6, 3);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(cx + 16, cy + 12, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 16, cy + 12, 3.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'shishKebab': {
      // Wooden platter with 2 metal skewers of seared lamb, pepper & tomato
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 30, cy - 8, 60, 26, 6);
      ctx.fill();
      ctx.stroke();

      for (const sy of [-1, 10]) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 25, cy + sy);
        ctx.lineTo(cx + 25, cy + sy);
        ctx.stroke();

        for (const [px, col] of [
          [cx - 14, '#7c2d12'],
          [cx - 4, '#22c55e'],
          [cx + 5, '#7c2d12'],
          [cx + 14, '#ef4444'],
        ] as Array<[number, string]>) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.roundRect(px - 4, cy + sy - 4, 8, 8, 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'carrotJuice': {
      // Tall glass filled with vibrant orange carrot juice, straw & mini carrot garnish
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx + 4, cy - 10);
      ctx.lineTo(cx + 14, cy - 22);
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy - 11);
      ctx.lineTo(cx + 14, cy - 11);
      ctx.lineTo(cx + 10, cy + 19);
      ctx.lineTo(cx - 10, cy + 19);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy - 4);
      ctx.lineTo(cx + 12, cy - 4);
      ctx.lineTo(cx + 9, cy + 17);
      ctx.lineTo(cx - 9, cy + 17);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx - 12, cy - 13, 4.5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'watermelonJuice': {
      // Refreshing crimson-red watermelon glass with ice, mint & dark seeds
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx + 4, cy - 10);
      ctx.lineTo(cx + 14, cy - 22);
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 10, 28, 29, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(cx - 12, cy - 4, 24, 21);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillRect(cx - 8, cy - 1, 6, 6);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx + 4, cy + 4, 1.4, 0, Math.PI * 2);
      ctx.arc(cx - 2, cy + 10, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx - 11, cy - 12, 5, 2.6, -0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'tropicalJuice': {
      // Sunset-amber tropical goblet topped with mini golden star garnish & straw
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx + 4, cy - 10);
      ctx.lineTo(cx + 14, cy - 22);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy - 10);
      ctx.lineTo(cx + 16, cy - 10);
      ctx.quadraticCurveTo(cx + 12, cy + 12, cx, cy + 14);
      ctx.quadraticCurveTo(cx - 12, cy + 12, cx - 16, cy - 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(cx - 2, cy + 14, 4, 6);
      ctx.fillRect(cx - 10, cy + 19, 20, 3);

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#84cc16';
      ctx.beginPath();
      ctx.arc(cx - 13, cy - 11, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'vanillaIceCream': {
      // Crispy waffle cone with 2 creamy vanilla scoops & caramel swirl
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy);
      ctx.lineTo(cx + 11, cy);
      ctx.lineTo(cx, cy + 21);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 4, 8, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy - 4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 12, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy - 14);
      ctx.quadraticCurveTo(cx, cy - 8, cx + 5, cy - 14);
      ctx.stroke();
      break;
    }

    case 'kiwiSorbet': {
      // Sundae dish with vibrant green kiwi scoops, black seeds & kiwi slice
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 19, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#84cc16';
      ctx.strokeStyle = '#4d7c0f';
      ctx.beginPath();
      ctx.arc(cx - 6, cy - 1, 8.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy - 1, 8.5, 0, Math.PI * 2);
      ctx.arc(cx, cy - 9, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      for (const [kx, ky] of [
        [cx - 3, cy - 9],
        [cx + 3, cy - 8],
        [cx - 7, cy],
        [cx + 7, cy],
      ]) {
        ctx.beginPath();
        ctx.arc(kx, ky, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'melonIceCream': {
      // Golden melon ice cream scoops in bowl with wafer stick
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx + 7, cy - 16, 4, 18);

      ctx.fillStyle = '#fbcfe8';
      ctx.strokeStyle = '#be185d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 5, 19, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.arc(cx - 6, cy - 1, 8.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy - 1, 8.5, 0, Math.PI * 2);
      ctx.arc(cx, cy - 9, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'turkishCoffee': {
      // Ornate copper/porcelain fincan cup on saucer with dark frothy coffee & steam
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 13, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(cx - 13, cy - 6, 26, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 14, cy + 4, 5.5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 6, 12, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.75)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 12);
      ctx.quadraticCurveTo(cx - 7, cy - 17, cx - 3, cy - 22);
      ctx.moveTo(cx + 4, cy - 12);
      ctx.quadraticCurveTo(cx + 7, cy - 17, cx + 3, cy - 22);
      ctx.stroke();
      break;
    }

    case 'milkLatte': {
      // Warm mug with layered espresso & creamy milk foam heart
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 7, 28, 24, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 15, cy + 4, 6, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 7, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(cx - 2.5, cy - 7, 2.5, 0, Math.PI * 2);
      ctx.arc(cx + 2.5, cy - 7, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'hazelnutCoffee': {
      // Brown café cup on saucer with 2 roasted hazelnuts beside it
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx - 2, cy + 13, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(cx - 15, cy - 6, 26, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.ellipse(cx - 2, cy - 6, 12, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      for (const hx of [cx + 16, cx + 22]) {
        ctx.fillStyle = '#92400e';
        ctx.strokeStyle = '#451a03';
        ctx.beginPath();
        ctx.arc(hx, cy + 12, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'vitaminSyrup': {
      // Amber apothecary bottle with white label & red medical cross
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.5;
      ctx.fillRect(cx - 6, cy - 20, 12, 6);
      ctx.strokeRect(cx - 6, cy - 20, 12, 6);

      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 13, cy - 13, 26, 32, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 10, cy - 4, 20, 16);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 2, cy - 1, 4, 10);
      ctx.fillRect(cx - 5, cy + 2, 10, 4);
      break;
    }

    case 'herbalTea': {
      // Clear glass teacup with emerald nettle tea & green leaf
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.roundRect(cx - 15, cy - 6, 30, 22, 7);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 16, cy + 4, 5.5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      ctx.fillStyle = '#16a34a';
      ctx.fillRect(cx - 12, cy, 24, 13);
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 1, 11, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'healingBalm': {
      // Round apothecary green & cream salve jar with botanical leaf emblem
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 17, cy - 5, 34, 22, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.roundRect(cx - 19, cy - 12, 38, 8, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(cx - 11, cy, 22, 12);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 5, 3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'chocoCookie': {
      // Warm golden plate with 2 chocolate-chip cookies
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, 28, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (const [kx, ky] of [
        [cx - 10, cy + 3],
        [cx + 10, cy + 1],
      ]) {
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(kx, ky, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#451a03';
        for (const [dx, dy] of [
          [-4, -3],
          [4, -2],
          [0, 3],
          [-4, 5],
          [5, 4],
        ]) {
          ctx.beginPath();
          ctx.arc(kx + dx, ky + dy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'appleCookie': {
      // Crispy golden apple-filled cookies with red apple glaze
      for (const [kx, ky] of [
        [cx - 12, cy + 4],
        [cx + 12, cy + 2],
      ]) {
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(kx, ky, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(kx, ky, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(kx + 4, ky - 4, 3, 1.6, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'hazelnutCookie': {
      // Dark cocoa hazelnut cookies topped with roasted hazelnut halves
      for (const [kx, ky] of [
        [cx - 12, cy + 4],
        [cx + 12, cy + 2],
      ]) {
        ctx.fillStyle = '#78350f';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(kx, ky, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(kx, ky, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'tomatoPasta': {
      // Deep white bowl filled with golden spaghetti, red tomato sauce & green basil leaf
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 22, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 21, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 11, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx + 2, cy - 2, 4.5, 2.2, -0.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'cheesePasta': {
      // Warm ceramic pasta bowl with creamy cheddar cheese swirl & herbs
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 22, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ca8a04';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 21, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 9, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(cx - 4, cy + 2, 1.6, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy + 4, 1.6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'mushroomPasta': {
      // Creamy mushroom pasta bowl with sliced mushrooms
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 22, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 21, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      for (const [mx, my] of [
        [cx - 7, cy + 1],
        [cx + 6, cy + 3],
        [cx, cy + 5],
      ]) {
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.arc(mx, my, 4, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'fruitBasket': {
      // Woven basket brimming with red apples, strawberries & green leaves
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy);
      ctx.lineTo(cx + 22, cy);
      ctx.lineTo(cx + 16, cy + 18);
      ctx.lineTo(cx - 16, cy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 8, cy - 3, 7, 0, Math.PI * 2);
      ctx.arc(cx + 8, cy - 3, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx - 13, cy - 9, 5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(cx + 13, cy - 9, 5, 2.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'freshSalad': {
      // Fresh green bowl of crisp cucumber, tomato & carrot slices
      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 21, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 3, 20, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 7, cy + 1, 4, 0, Math.PI * 2);
      ctx.arc(cx + 8, cy + 4, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(cx + 2, cy - 1, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'veggieCrate': {
      // Wooden harvest crate packed with cabbage, zucchini & potato
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy - 2, 48, 21, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(cx - 10, cy - 5, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#bef264';
      ctx.beginPath();
      ctx.ellipse(cx + 8, cy - 4, 9, 5, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'toast': {
      // Golden toasted sandwich triangles with melted cheese & red tomato
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy + 14);
      ctx.lineTo(cx + 20, cy + 14);
      ctx.lineTo(cx + 16, cy - 14);
      ctx.lineTo(cx - 16, cy - 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.fillRect(cx - 14, cy + 2, 28, 6);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 12, cy - 2, 24, 4);

      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 10);
      ctx.lineTo(cx + 8, cy - 4);
      ctx.moveTo(cx - 8, cy - 4);
      ctx.lineTo(cx + 8, cy - 10);
      ctx.stroke();
      break;
    }

    case 'pogaca': {
      // Fluffy golden baked savory Turkish poğaça buns on plate
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 11, 28, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      for (const [px, py] of [
        [cx - 11, cy + 3],
        [cx + 11, cy + 3],
        [cx, cy - 4],
      ]) {
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(px, py, 11, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(px - 2, py - 2, 1, 0, Math.PI * 2);
        ctx.arc(px + 2, py - 1, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'jamBread': {
      // Golden toast slice topped with glossy bright-red strawberry jam
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 18, cy - 13, 36, 30, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 9, 28, 22, 5);
      ctx.fill();

      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 11, 8.5, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(cx - 3, cy - 2, 2.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'chocoBread': {
      // Golden toast slice spread thick with rich hazelnut chocolate cream
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 18, cy - 13, 36, 30, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.roundRect(cx - 14, cy - 9, 28, 22, 5);
      ctx.fill();

      ctx.fillStyle = '#5c2d16';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 11, 8.5, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx - 5, cy - 1);
      ctx.quadraticCurveTo(cx, cy + 5, cx + 6, cy);
      ctx.stroke();
      break;
    }

    case 'bakery': {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 2);
      ctx.lineTo(cx, cy - 22);
      ctx.lineTo(cx + 26, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(cx, cy + 16, 8, Math.PI, 0);
      ctx.fill();
      break;
    }

    case 'bbq': {
      ctx.fillStyle = '#334155';
      ctx.fillRect(cx - 14, cy + 4, 4, 16);
      ctx.fillRect(cx + 10, cy + 4, 4, 16);
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 18, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.fillRect(cx - 14, cy - 2, 28, 4);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 12, 4, 0, Math.PI * 2);
      ctx.arc(cx + 5, cy - 18, 5, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'dairy': {
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(cx - 25, cy - 2);
      ctx.lineTo(cx, cy - 22);
      ctx.lineTo(cx + 25, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(cx - 8, cy + 3, 16, 10);
      break;
    }

    case 'sweetShop': {
      ctx.fillStyle = '#fce7f3';
      ctx.strokeStyle = '#be185d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#ec4899' : '#ffffff';
        ctx.fillRect(cx - 24 + i * 12, cy - 14, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 14, 48, 10);
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(cx, cy - 20, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pastryShop': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#ffffff';
        ctx.fillRect(cx - 24 + i * 12, cy - 14, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 14, 48, 10);
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(cx - 8, cy + 4, 16, 9);
      break;
    }

    case 'mine': {
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy + 18);
      ctx.lineTo(cx - 18, cy - 18);
      ctx.lineTo(cx + 18, cy - 18);
      ctx.lineTo(cx + 28, cy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(cx, cy + 18, 14, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx - 10, cy - 8, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'sushiBar': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy - 2, 48, 22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#134e4a';
      ctx.strokeStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(cx - 30, cy - 2);
      ctx.quadraticCurveTo(cx, cy - 26, cx + 30, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 18, cy + 3, 4, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy + 3, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'yogurtShop': {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#ffffff';
        ctx.fillRect(cx - 24 + i * 12, cy - 13, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(cx, cy - 19, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'fishery': {
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx + 11, cy - 24, 8, 14);
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 23, cy - 4, 46, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath();
      ctx.moveTo(cx - 27, cy - 2);
      ctx.lineTo(cx, cy - 22);
      ctx.lineTo(cx + 27, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 7, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'kebabShop': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 2);
      ctx.lineTo(cx, cy - 22);
      ctx.lineTo(cx + 26, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.fillRect(cx - 10, cy + 5, 20, 10);
      break;
    }

    case 'juiceBar': {
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#ea580c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#f97316' : '#22c55e';
        ctx.fillRect(cx - 24 + i * 12, cy - 13, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx, cy - 19, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'iceCreamParlor': {
      ctx.fillStyle = '#fbcfe8';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#ec4899' : '#38bdf8';
        ctx.fillRect(cx - 24 + i * 12, cy - 13, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(cx, cy - 19, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'coffeeShop': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#78350f' : '#fef3c7';
        ctx.fillRect(cx - 24 + i * 12, cy - 13, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(cx - 6, cy - 22, 12, 7);
      break;
    }

    case 'pharmacy': {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 2);
      ctx.lineTo(cx, cy - 20);
      ctx.lineTo(cx + 26, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(cx - 2.5, cy + 1, 5, 13);
      ctx.fillRect(cx - 6.5, cy + 5, 13, 5);
      break;
    }

    case 'cookieShop': {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 4, 44, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 2);
      ctx.lineTo(cx, cy - 20);
      ctx.lineTo(cx + 26, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(cx - 2, cy - 19, 1.3, 0, Math.PI * 2);
      ctx.arc(cx + 2, cy - 17, 1.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pastaShop': {
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 0 ? '#16a34a' : i === 1 ? '#ffffff' : '#dc2626';
        ctx.fillRect(cx - 24 + i * 16, cy - 13, 16, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'greengrocer': {
      ctx.fillStyle = '#fef9c3';
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 22, cy - 3, 44, 23, 5);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#facc15';
        ctx.fillRect(cx - 24 + i * 12, cy - 13, 12, 10);
      }
      ctx.strokeRect(cx - 24, cy - 13, 48, 10);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 8, cy + 10, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(cx + 8, cy + 10, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'flourMarket': {
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 23, cy - 4, 46, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 2);
      ctx.lineTo(cx, cy - 21);
      ctx.lineTo(cx + 26, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(cx - 9, cy + 4, 18, 12, 3);
      ctx.fill();
      break;
    }
  }

  return canvas;
}
