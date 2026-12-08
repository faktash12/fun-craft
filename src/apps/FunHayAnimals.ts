export type AnimalKind = 'chicken' | 'cow' | 'pig' | 'sheep' | 'lamb' | 'goat';
export type PetKind = 'cat' | 'tabbyCat' | 'dog' | 'chick' | 'horse' | 'bayHorse' | 'rabbit';

export interface PenBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FarmAnimalAgent {
  kind: AnimalKind;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  facing: 1 | -1;
  speed: number;
  waitUntil: number;
  walkPhase: number;
  actionPhase: number;
  blinkUntil: number;
  nextBlinkAt: number;
  seed: number;
}

export interface PetAgent {
  kind: PetKind;
  bounds: PenBounds;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  facing: 1 | -1;
  speed: number;
  waitUntil: number;
  walkPhase: number;
  blinkUntil: number;
  nextBlinkAt: number;
  seed: number;
  jumpUntil: number;
}

function pastureBox(pen: PenBounds): { minX: number; maxX: number; minY: number; maxY: number } {
  return {
    minX: pen.x + 36,
    maxX: pen.x + pen.w - 36,
    minY: pen.y + 34,
    maxY: pen.y + pen.h - 46,
  };
}

function randomPointInPen(pen: PenBounds): { x: number; y: number } {
  const b = pastureBox(pen);
  return {
    x: b.minX + Math.random() * Math.max(10, b.maxX - b.minX),
    y: b.minY + Math.random() * Math.max(8, b.maxY - b.minY),
  };
}

/**
 * Creates autonomous roaming farm animal agents inside each pasture pen.
 */
export function createFarmAnimalAgents(pens: Record<AnimalKind, PenBounds>): FarmAnimalAgent[] {
  const now = Date.now();
  const agents: FarmAnimalAgent[] = [];

  const specs: Array<{ kind: AnimalKind; count: number; speed: number }> = [
    { kind: 'chicken', count: 4, speed: 34 },
    { kind: 'cow', count: 3, speed: 22 },
    { kind: 'pig', count: 3, speed: 28 },
    { kind: 'sheep', count: 4, speed: 26 },
    { kind: 'lamb', count: 4, speed: 32 },
    { kind: 'goat', count: 3, speed: 30 },
  ];

  let idx = 0;
  for (const s of specs) {
    const pen = pens[s.kind];
    const b = pastureBox(pen);
    for (let i = 0; i < s.count; i++) {
      const startX = b.minX + ((b.maxX - b.minX) * (i + 0.5)) / s.count;
      const startY = b.minY + ((b.maxY - b.minY) * ((i % 2 === 0 ? 0.38 : 0.72)));
      const nextPt = randomPointInPen(pen);
      agents.push({
        kind: s.kind,
        x: startX,
        y: startY,
        targetX: nextPt.x,
        targetY: nextPt.y,
        facing: i % 2 === 0 ? 1 : -1,
        speed: s.speed + (i % 2) * 4,
        waitUntil: now + 600 + i * 500,
        walkPhase: idx * 1.4,
        actionPhase: idx * 0.9,
        blinkUntil: 0,
        nextBlinkAt: now + 1800 + idx * 600,
        seed: idx + 1,
      });
      idx++;
    }
  }
  return agents;
}

/**
 * Adds one extra roaming farm animal to an existing pasture pen.
 */
export function addFarmAnimalAgent(agents: FarmAnimalAgent[], kind: AnimalKind, pen: PenBounds): void {
  const now = Date.now();
  const pt = randomPointInPen(pen);
  const nextPt = randomPointInPen(pen);
  const speedMap: Record<AnimalKind, number> = {
    chicken: 34,
    cow: 22,
    pig: 28,
    sheep: 26,
    lamb: 32,
    goat: 30,
  };
  agents.push({
    kind,
    x: pt.x,
    y: pt.y,
    targetX: nextPt.x,
    targetY: nextPt.y,
    facing: Math.random() > 0.5 ? 1 : -1,
    speed: speedMap[kind],
    waitUntil: now + 400,
    walkPhase: Math.random() * 6,
    actionPhase: Math.random() * 6,
    blinkUntil: 0,
    nextBlinkAt: now + 1500,
    seed: agents.length + 1,
  });
}

/**
 * Updates wandering, grazing/pecking pauses, facing direction, and natural blinking.
 */
export function updateFarmAnimalAgents(
  agents: FarmAnimalAgent[],
  pens: Record<AnimalKind, PenBounds>,
  dt: number,
  now: number,
  unlocked: Record<AnimalKind, boolean>,
): void {
  for (const a of agents) {
    if (now >= a.nextBlinkAt) {
      a.blinkUntil = now + 140;
      a.nextBlinkAt = now + 2200 + Math.random() * 2800;
    }

    if (!unlocked[a.kind]) continue;

    a.actionPhase += dt * 3.5;
    if (now < a.waitUntil) continue;

    const dx = a.targetX - a.x;
    const dy = a.targetY - a.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 4) {
      a.waitUntil = now + 1200 + Math.random() * 2000;
      const nextPt = randomPointInPen(pens[a.kind]);
      a.targetX = nextPt.x;
      a.targetY = nextPt.y;
      continue;
    }

    if (Math.abs(dx) > 1.5) {
      a.facing = dx >= 0 ? 1 : -1;
    }
    const step = Math.min(dist, a.speed * dt);
    a.x += (dx / dist) * step;
    a.y += (dy / dist) * step;
    a.walkPhase += dt * (a.kind === 'chicken' ? 11 : 7);
  }
}

function drawEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, blinking: boolean): void {
  if (blinking) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.stroke();
    return;
  }
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - r * 0.32, y - r * 0.35, Math.max(0.8, r * 0.38), 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws an illustrated Hay Day-style chicken with flapping wings, pecking bob, comb, and wattle.
 */
export function drawCustomChicken(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const isPecking = !isWalking && Math.sin(agent.actionPhase + agent.seed) > 0.35;
  const hop = isReady ? Math.abs(Math.sin(tSec * 5.2 + agent.seed)) * 4.5 : isWalking ? Math.abs(Math.sin(agent.walkPhase)) * 1.8 : 0;
  const stepSwing = isWalking ? Math.sin(agent.walkPhase) * 3.5 : 0;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 12, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -hop);

  // Orange stepping legs & toes
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-3, 2);
  ctx.lineTo(-3 - stepSwing, 7.5);
  ctx.moveTo(3, 2);
  ctx.lineTo(3 + stepSwing, 7.5);
  ctx.stroke();

  // Plump tail feathers
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-8, -2);
  ctx.quadraticCurveTo(-16, -9, -12, 1);
  ctx.quadraticCurveTo(-17, -2, -10, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Plump cream body
  ctx.fillStyle = '#fffbeb';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, -1, 10.5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Flapping wing
  const wingTilt = isReady ? Math.sin(tSec * 12 + agent.seed) * 0.35 : -0.1;
  ctx.save();
  ctx.translate(-1, -1);
  ctx.rotate(wingTilt);
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 6, 4.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Bobbing head (pecks down when idle)
  ctx.save();
  ctx.translate(7, -6);
  ctx.rotate(isPecking ? 0.55 : 0);

  // Red comb on top
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-1, -6.5, 2.6, 0, Math.PI * 2);
  ctx.arc(2, -7, 2.8, 0, Math.PI * 2);
  ctx.arc(4.8, -5.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Head circle
  ctx.fillStyle = '#fffbeb';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(1.5, -1, 5.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red wattle under chin
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.ellipse(4.5, 3.8, 2, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Orange beak
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(6.5, -2.5);
  ctx.lineTo(11.5, -0.5);
  ctx.lineTo(6.5, 1.5);
  ctx.closePath();
  ctx.fill();

  // Eye
  drawEye(ctx, 3.5, -2, 1.7, blinking);
  ctx.restore();
  ctx.restore();
}

/**
 * Draws an illustrated Hay Day-style spotted cow with golden bell, snout, horns, and swishing tail.
 */
export function drawCustomCow(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const isGrazing = !isWalking && Math.sin(agent.actionPhase + agent.seed) > 0.25;
  const bob = isReady ? Math.abs(Math.sin(tSec * 4.2 + agent.seed)) * 3.5 : isWalking ? Math.abs(Math.sin(agent.walkPhase)) * 1.4 : 0;
  const legSwing = isWalking ? Math.sin(agent.walkPhase) * 3.2 : 0;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  // Soft shadow
  ctx.fillStyle = 'rgba(20, 83, 45, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -bob);

  // Swishing tail
  const tailSwish = Math.sin(tSec * 4 + agent.seed) * 4;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-17, -4);
  ctx.quadraticCurveTo(-23, 2, -21 + tailSwish * 0.4, 8);
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.ellipse(-21 + tailSwish * 0.4, 9, 2.8, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // 4 legs with hooves
  const legXs = [-12, -6, 6, 12];
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const footX = legXs[i] + dir * legSwing * 0.6;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legXs[i], 3);
    ctx.lineTo(footX, 11.5);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.fillRect(footX - 2.3, 10, 4.6, 2.5);
  }

  // Pink udder
  ctx.fillStyle = '#f9a8d4';
  ctx.strokeStyle = '#db2777';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(-5, 6.5, 5.5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Chubby white cow body
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.ellipse(-1, -3, 18, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute cow spots
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.ellipse(-8, -6, 5, 3.8, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(2, -1, 4.5, 4.2, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Red collar + golden cowbell
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(11, -10);
  ctx.lineTo(13, 3);
  ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(13.5, 5.2, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head (tilts slightly down to graze)
  ctx.save();
  ctx.translate(15, -7);
  ctx.rotate(isGrazing ? 0.35 : 0);

  // Floppy ears
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-4, -5, 4.8, 2.3, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream horns
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-2, -7);
  ctx.quadraticCurveTo(-4, -13, 0, -12);
  ctx.quadraticCurveTo(1, -9, 1, -7);
  ctx.fill();
  ctx.stroke();

  // Main face
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(3, -1, 8.2, 7.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eye patch & shiny eye
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(4, -3.5, 3.2, 0, Math.PI * 2);
  ctx.fill();
  drawEye(ctx, 4.2, -3.6, 1.9, blinking);

  // Big pink snout + nostrils
  ctx.fillStyle = '#fbcfe8';
  ctx.strokeStyle = '#db2777';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(7.5, 2.5, 5.5, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#9d174d';
  ctx.beginPath();
  ctx.arc(6.5, 2, 1.1, 0, Math.PI * 2);
  ctx.arc(9.8, 2.2, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

/**
 * Draws a fluffy Hay Day-style sheep with cloud-like wool circles and expressive face.
 */
export function drawCustomSheep(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const bob = isReady ? Math.abs(Math.sin(tSec * 4.8 + agent.seed)) * 3.5 : isWalking ? Math.abs(Math.sin(agent.walkPhase)) * 1.5 : 0;
  const legSwing = isWalking ? Math.sin(agent.walkPhase) * 3 : 0;
  const blinking = now < agent.blinkUntil;
  const woolScale = isReady ? 1.12 : 1.0;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  // Soft shadow
  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -bob);

  // 4 dark legs
  const legXs = [-8, -3, 3, 8];
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legXs[i], 3);
    ctx.lineTo(legXs[i] + dir * legSwing * 0.6, 9.5);
    ctx.stroke();
  }

  // Overlapping fluffy cloud wool circles
  ctx.save();
  ctx.scale(woolScale, woolScale);
  const puffs: Array<[number, number, number]> = [
    [-9, -2, 6.2],
    [-4, -7, 6.8],
    [3, -7, 6.8],
    [8, -2, 6.2],
    [4, 2.5, 6.2],
    [-4, 2.5, 6.2],
    [0, -2, 7.8],
  ];
  ctx.fillStyle = isReady ? '#fffbeb' : '#f8fafc';
  ctx.strokeStyle = isReady ? '#fbbf24' : '#94a3b8';
  ctx.lineWidth = 1.6;
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = isReady ? '#fffbeb' : '#f8fafc';
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(px, py, Math.max(2, pr - 1.2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Cute charcoal face + floppy ear + wool forehead tuft
  ctx.save();
  ctx.translate(11, -3);
  ctx.fillStyle = '#334155';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-4, -3, 4.2, 2.1, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(1, 0, 5.8, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wool tuft on forehead
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(0, -5, 3.6, 0, Math.PI * 2);
  ctx.arc(2.5, -4.5, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Bright eye (white sclera + dark pupil so it stands out on dark face)
  if (blinking) {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1.2, -1);
    ctx.lineTo(4.2, -1);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(2.8, -1, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(3.2, -1, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

/**
 * Draws a custom-illustrated swimming duck with animated water wake in the farm pond.
 */
export function drawCustomPondDuck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  tSec: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  // Animated water wake rings behind duck
  const rip = Math.sin(tSec * 4) * 2.5;
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 6, 17 + rip, 5.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.scale(facing, 1);
  const bob = Math.sin(tSec * 3.8) * 1.4;
  ctx.translate(0, bob);

  // Duck body
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 1, 12, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Upward tail tip
  ctx.beginPath();
  ctx.moveTo(-10, -1);
  ctx.lineTo(-15, -6);
  ctx.lineTo(-7, -3);
  ctx.closePath();
  ctx.fill();

  // Wing
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.ellipse(-1, 1.5, 6.5, 4, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(8.5, -5.5, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Orange duck bill
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.ellipse(15, -4.8, 4.2, 2, 0.1, 0, Math.PI * 2);
  ctx.fill();

  drawEye(ctx, 10, -6.5, 1.5, false);
  ctx.restore();
}

/**
 * Draws an illustrated pink farm pig with curly tail, floppy ears, oval snout, and trotting trotters.
 */
export function drawCustomPig(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const bob = isReady ? Math.abs(Math.sin(tSec * 4.8 + agent.seed)) * 4 : isWalking ? Math.abs(Math.sin(agent.walkPhase)) * 1.5 : 0;
  const legSwing = isWalking ? Math.sin(agent.walkPhase) * 3.2 : 0;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  // Soft shadow
  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 16, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -bob);

  // Curly pink tail
  ctx.strokeStyle = '#db2777';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(-14, -2);
  ctx.bezierCurveTo(-21, -8, -22, 2, -17, 1);
  ctx.stroke();

  // 4 trotting legs with dark hooves
  const legXs = [-9, -4, 4, 9];
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const footX = legXs[i] + dir * legSwing * 0.6;
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legXs[i], 2);
    ctx.lineTo(footX, 9.5);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.fillRect(footX - 2, 8, 4, 2.2);
  }

  // Plump pink pig body
  ctx.fillStyle = '#fda4af';
  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-1, -2, 15, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute muddy/rosy cheek spot
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.ellipse(-5, -5, 4.5, 3, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.save();
  ctx.translate(12, -5);
  // Floppy pig ear
  ctx.fillStyle = '#fb7185';
  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-3, -6, 4.4, 2.6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face
  ctx.fillStyle = '#fecdd3';
  ctx.beginPath();
  ctx.arc(1, 0, 7.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pink oval snout + nostrils
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.ellipse(7.2, 1.5, 4.2, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#881337';
  ctx.beginPath();
  ctx.arc(6.5, 1.2, 1, 0, Math.PI * 2);
  ctx.arc(9, 1.4, 1, 0, Math.PI * 2);
  ctx.fill();

  drawEye(ctx, 2.8, -2.5, 1.7, blinking);
  ctx.restore();
  ctx.restore();
}

/**
 * Draws an illustrated farm goat with curved horns, goatee beard, floppy ears, and tail.
 */
export function drawCustomGoat(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const isGrazing = !isWalking && Math.sin(agent.actionPhase + agent.seed) > 0.3;
  const bob = isReady ? Math.abs(Math.sin(tSec * 4.6 + agent.seed)) * 3.8 : isWalking ? Math.abs(Math.sin(agent.walkPhase)) * 1.6 : 0;
  const legSwing = isWalking ? Math.sin(agent.walkPhase) * 3.2 : 0;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -bob);

  // Perky goat tail
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-14, -6, 3.8, 2.2, -0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 4 slender legs with hooves
  const legXs = [-8, -3, 3, 8];
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const footX = legXs[i] + dir * legSwing * 0.6;
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legXs[i], 2);
    ctx.lineTo(footX, 9.5);
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.fillRect(footX - 1.8, 8, 3.6, 2);
  }

  // Cream/tan goat body
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, -2, 14, 8.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tan saddle patch
  ctx.fillStyle = '#d6d3d1';
  ctx.beginPath();
  ctx.ellipse(-2, -4, 6.5, 4.2, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Head + horns + goatee beard
  ctx.save();
  ctx.translate(12, -7);
  ctx.rotate(isGrazing ? 0.35 : 0);

  // Curved brown horns
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-1, -5);
  ctx.quadraticCurveTo(-5, -13, -10, -10);
  ctx.moveTo(2, -5);
  ctx.quadraticCurveTo(0, -13, -5, -11);
  ctx.stroke();

  // Floppy ear
  ctx.fillStyle = '#e7e5e4';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(-3.5, -2, 4.5, 2, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Goatee beard
  ctx.fillStyle = '#e7e5e4';
  ctx.beginPath();
  ctx.moveTo(2, 4);
  ctx.lineTo(6.5, 4);
  ctx.lineTo(4.2, 9.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head oval
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.ellipse(2, 0, 6.5, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  drawEye(ctx, 3.8, -1.2, 1.6, blinking);
  ctx.restore();
  ctx.restore();
}

/**
 * Draws a custom-illustrated swimming fish inside the pond with swishing tail & water ripples.
 */
export function drawCustomPondFish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  bodyColor: string,
  tSec: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  // Faint water ripple around swimming fish
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(0, 2, 14 + Math.sin(tSec * 4) * 2, 5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.scale(facing, 1);
  const tailWag = Math.sin(tSec * 9) * 3;

  // Tail fin
  ctx.fillStyle = bodyColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(-14, -5 + tailWag * 0.4);
  ctx.lineTo(-14, 5 + tailWag * 0.4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Top dorsal fin
  ctx.beginPath();
  ctx.moveTo(-2, -4);
  ctx.lineTo(-6, -8);
  ctx.lineTo(3, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fish body
  ctx.beginPath();
  ctx.ellipse(0, 0, 8.5, 4.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  drawEye(ctx, 4.5, -1, 1.2, false);
  ctx.restore();
}

/**
 * Draws an illustrated playful baby lamb with fluffy cream fleece, rosy inner ears, and big bright eyes.
 */
export function drawCustomLamb(
  ctx: CanvasRenderingContext2D,
  agent: FarmAnimalAgent,
  isReady: boolean,
  now: number,
  tSec: number,
): void {
  const isWalking = now >= agent.waitUntil;
  const playfulHop = isReady
    ? Math.abs(Math.sin(tSec * 6.0 + agent.seed)) * 4.5
    : isWalking
      ? Math.abs(Math.sin(agent.walkPhase)) * 2.2
      : Math.max(0, Math.sin(tSec * 3.5 + agent.seed)) * 1.4;
  const legSwing = isWalking ? Math.sin(agent.walkPhase) * 2.6 : 0;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y);

  // Soft shadow
  ctx.fillStyle = 'rgba(20, 83, 45, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 8.5, 11.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);
  ctx.translate(0, -playfulHop);

  // 4 small dark-hoofed legs
  const legXs = [-6, -2.5, 2.5, 6];
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legXs[i], 2);
    ctx.lineTo(legXs[i] + dir * legSwing * 0.6, 7.8);
    ctx.stroke();
  }

  // Soft cream fluffy lamb wool cloud
  const puffs: Array<[number, number, number]> = [
    [-7, -1.5, 5],
    [-3, -5.5, 5.4],
    [2.5, -5.5, 5.4],
    [6.5, -1.5, 5],
    [3, 2, 5],
    [-3, 2, 5],
    [0, -1.5, 6.2],
  ];
  ctx.fillStyle = isReady ? '#fffbeb' : '#fef9c3';
  ctx.strokeStyle = isReady ? '#f472b6' : '#d6d3d1';
  ctx.lineWidth = 1.4;
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = isReady ? '#fffbeb' : '#fef9c3';
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(px, py, Math.max(1.8, pr - 1.1), 0, Math.PI * 2);
    ctx.fill();
  }

  // Adorable warm cream lamb face + rosy inner ears + tuft
  ctx.save();
  ctx.translate(9, -2.8);

  // Ear + pink inner ear
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(-3.5, -2.5, 3.8, 1.9, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fda4af';
  ctx.beginPath();
  ctx.ellipse(-3.5, -2.5, 2.2, 0.9, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // Head circle
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0.8, 0, 5.2, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Woolly forehead tuft
  ctx.fillStyle = '#fffbeb';
  ctx.beginPath();
  ctx.arc(0, -4.4, 3, 0, Math.PI * 2);
  ctx.arc(2.2, -4, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Rosy cheek + big sparkling eye
  ctx.fillStyle = '#fda4af';
  ctx.beginPath();
  ctx.arc(2.6, 1.5, 1.4, 0, Math.PI * 2);
  ctx.fill();

  drawEye(ctx, 2.8, -0.8, 1.6, blinking);
  ctx.restore();
  ctx.restore();
}

/**
 * Draws a harvestable farm prop (egg nest, milk bucket, wool basket, fleece bundle, bacon board, or goat milk pitcher) when a pen is ready.
 */
export function drawPenReadyProp(
  ctx: CanvasRenderingContext2D,
  kind: AnimalKind,
  x: number,
  y: number,
  tSec: number,
): void {
  const bob = Math.sin(tSec * 5) * 2.5;
  ctx.save();
  ctx.translate(x, y + bob);

  if (kind === 'chicken') {
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 4, 12, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = '#b45309';
    ctx.beginPath();
    ctx.ellipse(-4, 0, 4.2, 5.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(4, 0, 4.2, 5.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'cow') {
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, -5);
    ctx.lineTo(8, -5);
    ctx.lineTo(6.5, 8);
    ctx.lineTo(-6.5, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, -5, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'pig') {
    // Wooden board with 2 smoked Pastirma / bacon strips
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(-11, -3, 22, 10, 4);
    ctx.fill();
    ctx.stroke();

    for (const py of [-1, 3]) {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-8, py, 16, 3);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-8, py + 1, 16, 1);
    }
  } else if (kind === 'goat') {
    // Cream ceramic goat-milk pitcher
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-6, -6, 12, 14, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, -6, 5.5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'lamb') {
    // Wooden platter holding 2 rosy seared lamb chops with bone handles
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(-11, -3, 22, 11, 4);
    ctx.fill();
    ctx.stroke();

    for (const lx of [-4, 4]) {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(lx - 1.5, -7, 3, 6, 1.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.ellipse(lx, 2, 4.4, 3.6, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fca5a5';
      ctx.beginPath();
      ctx.ellipse(lx - 0.5, 1.4, 2, 1.2, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.lineTo(9, 0);
    ctx.lineTo(7, 8);
    ctx.lineTo(-7, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(-3, -2, 4.5, 0, Math.PI * 2);
    ctx.arc(3, -2, 4.5, 0, Math.PI * 2);
    ctx.arc(0, -5, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Creates a free-roaming farm pet or horse agent inside the given meadow bounds.
 */
export function createPetAgent(kind: PetKind, bounds: PenBounds, seed: number): PetAgent {
  const now = Date.now();
  const padX = Math.min(40, bounds.w * 0.2);
  const padY = Math.min(20, bounds.h * 0.2);
  const rx = bounds.x + padX + Math.random() * Math.max(10, bounds.w - padX * 2);
  const ry = bounds.y + padY + Math.random() * Math.max(10, bounds.h - padY * 2);
  const speedMap: Record<PetKind, number> = {
    chick: 36,
    rabbit: 42,
    cat: 38,
    tabbyCat: 40,
    dog: 48,
    horse: 52,
    bayHorse: 56,
  };
  return {
    kind,
    bounds,
    x: rx,
    y: ry,
    targetX: rx,
    targetY: ry,
    facing: seed % 2 === 0 ? 1 : -1,
    speed: speedMap[kind],
    waitUntil: now + 500 + (seed % 5) * 300,
    walkPhase: seed * 1.1,
    blinkUntil: 0,
    nextBlinkAt: now + 1800 + (seed % 4) * 500,
    seed,
    jumpUntil: 0,
  };
}

/**
 * Updates wandering, pausing, and blinking for free-roaming farm pets & horses.
 */
export function updatePetAgents(pets: PetAgent[], dt: number, now: number): void {
  for (const p of pets) {
    if (now >= p.nextBlinkAt) {
      p.blinkUntil = now + 140;
      p.nextBlinkAt = now + 2600 + ((p.seed * 613) % 2400);
    }
    if (now < p.waitUntil) continue;

    const dx = p.targetX - p.x;
    const dy = p.targetY - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 4) {
      p.waitUntil = now + 900 + Math.random() * 1900;
      const padX = Math.min(40, p.bounds.w * 0.2);
      const padY = Math.min(20, p.bounds.h * 0.2);
      p.targetX = p.bounds.x + padX + Math.random() * Math.max(10, p.bounds.w - padX * 2);
      p.targetY = p.bounds.y + padY + Math.random() * Math.max(10, p.bounds.h - padY * 2);
      continue;
    }

    const step = Math.min(dist, p.speed * dt);
    p.x += (dx / dist) * step;
    p.y += (dy / dist) * step;
    if (Math.abs(dx) > 1.5) {
      p.facing = dx >= 0 ? 1 : -1;
    }
    p.walkPhase += dt * (p.speed * 0.24);
  }
}

function drawCustomCatVariant(
  ctx: CanvasRenderingContext2D,
  agent: PetAgent,
  isTabby: boolean,
  now: number,
  tSec: number,
): void {
  const walking = now >= agent.waitUntil;
  const stride = walking ? Math.sin(agent.walkPhase) * 4.5 : 0;
  const hop = agent.jumpUntil > now ? Math.sin(((agent.jumpUntil - now) / 450) * Math.PI) * 14 : 0;
  const bob = (walking ? Math.abs(Math.sin(agent.walkPhase)) * 1.8 : Math.sin(tSec * 2 + agent.seed) * 0.7) + hop;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y - bob);
  ctx.fillStyle = 'rgba(20, 83, 45, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 12 + bob * 0.6, 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);

  const fur = isTabby ? '#a8a29e' : '#fed7aa';
  const dark = isTabby ? '#44403c' : '#c2410c';
  const belly = isTabby ? '#f5f5f4' : '#fffbeb';

  // Curling tail
  const wag = Math.sin(tSec * 3.5 + agent.seed) * 4;
  ctx.strokeStyle = fur;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, 2);
  ctx.quadraticCurveTo(-20, -6 + wag, -16, -15 + wag * 0.5);
  ctx.stroke();
  if (isTabby) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -4 + wag * 0.5);
    ctx.lineTo(-14, -7 + wag * 0.5);
    ctx.stroke();
  }

  // Paws
  ctx.fillStyle = belly;
  ctx.strokeStyle = dark;
  ctx.lineWidth = 1.4;
  for (const [lx, off] of [
    [-8, stride * 0.7],
    [-2, -stride * 0.7],
    [4, stride * 0.7],
    [9, -stride * 0.7],
  ]) {
    ctx.beginPath();
    ctx.roundRect(lx - 2.2, 5 + off * 0.4, 4.4, 8, 2);
    ctx.fill();
    ctx.stroke();
  }

  // Body
  ctx.fillStyle = fur;
  ctx.strokeStyle = dark;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 1, 13, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (isTabby) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.7;
    for (const sx of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(sx, -6);
      ctx.lineTo(sx - 1.5, 1);
      ctx.stroke();
    }
  }

  // Head + pointed ears
  ctx.save();
  ctx.translate(10, -7);
  ctx.fillStyle = fur;
  ctx.strokeStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-6, -4);
  ctx.lineTo(-4, -14);
  ctx.lineTo(1, -7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(1, -7);
  ctx.lineTo(6, -14);
  ctx.lineTo(7, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Muzzle
  ctx.fillStyle = belly;
  ctx.beginPath();
  ctx.ellipse(3.5, 2.5, 4, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes & pink nose
  if (blinking) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1.5, -1.5);
    ctx.lineTo(4.5, -1.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(3, -1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(3.3, -1.5, 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(6.5, 1.5, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Whiskers
  ctx.strokeStyle = dark;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(6, 2);
  ctx.lineTo(12, 0.5);
  ctx.moveTo(6, 3.2);
  ctx.lineTo(12, 4);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawCustomDog(ctx: CanvasRenderingContext2D, agent: PetAgent, now: number, tSec: number): void {
  const walking = now >= agent.waitUntil;
  const stride = walking ? Math.sin(agent.walkPhase) * 5.5 : 0;
  const hop = agent.jumpUntil > now ? Math.sin(((agent.jumpUntil - now) / 450) * Math.PI) * 15 : 0;
  const bob = (walking ? Math.abs(Math.sin(agent.walkPhase)) * 2 : Math.sin(tSec * 2.5 + agent.seed) * 0.8) + hop;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y - bob);
  ctx.fillStyle = 'rgba(20, 83, 45, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 14 + bob * 0.6, 18, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);

  // Wagging tail
  const wag = Math.sin(tSec * 8 + agent.seed) * 5;
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.quadraticCurveTo(-22, -8 + wag, -19, -15 + wag * 0.6);
  ctx.stroke();

  // Legs
  ctx.fillStyle = '#d97706';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.6;
  for (const [lx, off] of [
    [-9, stride],
    [-2, -stride],
    [5, stride],
    [10, -stride],
  ]) {
    ctx.beginPath();
    ctx.roundRect(lx - 2.5, 5 + off * 0.4, 5, 10, 2);
    ctx.fill();
    ctx.stroke();
  }

  // Body
  ctx.fillStyle = '#f59e0b';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 1, 15, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red collar
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(8, -5);
  ctx.lineTo(13, 4);
  ctx.stroke();

  // Head & floppy ear
  ctx.save();
  ctx.translate(12, -8);
  ctx.fillStyle = '#f59e0b';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.ellipse(5, 2.5, 5, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Floppy ear
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.ellipse(-3.5, 1, 3.8, 7.5, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Nose + tongue
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(9.5, 1, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.ellipse(7, 5.5, 2, 2.8, 0.2, 0, Math.PI * 2);
  ctx.fill();

  if (blinking) {
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1.5, -2.5);
    ctx.lineTo(4.5, -2.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(3, -2.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

function drawCustomChick(ctx: CanvasRenderingContext2D, agent: PetAgent, now: number, tSec: number): void {
  const walking = now >= agent.waitUntil;
  const hop = agent.jumpUntil > now ? Math.sin(((agent.jumpUntil - now) / 450) * Math.PI) * 14 : 0;
  const bob = (walking ? Math.abs(Math.sin(agent.walkPhase * 1.4)) * 3.5 : Math.sin(tSec * 3.2 + agent.seed) * 1) + hop;

  ctx.save();
  ctx.translate(agent.x, agent.y - bob);
  ctx.fillStyle = 'rgba(20, 83, 45, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 10 + bob * 0.6, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);

  // Tiny orange feet
  ctx.strokeStyle = '#ea580c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, 6);
  ctx.lineTo(-2, 10);
  ctx.moveTo(3, 6);
  ctx.lineTo(3, 10);
  ctx.stroke();

  // Fluffy yellow body & head
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-1, 1, 8.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(4.5, -6, 6.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tuft + wing + beak + eye
  ctx.beginPath();
  ctx.moveTo(3, -12);
  ctx.lineTo(5, -16);
  ctx.lineTo(6.5, -12);
  ctx.fill();

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.ellipse(-2, 1, 5, 3.2, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(10, -6.5);
  ctx.lineTo(14.5, -5);
  ctx.lineTo(10, -3.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(6.5, -7, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCustomRabbit(ctx: CanvasRenderingContext2D, agent: PetAgent, now: number, tSec: number): void {
  const walking = now >= agent.waitUntil;
  const hop = agent.jumpUntil > now ? Math.sin(((agent.jumpUntil - now) / 450) * Math.PI) * 16 : 0;
  const bob = (walking ? Math.abs(Math.sin(agent.walkPhase * 1.2)) * 5 : Math.sin(tSec * 2 + agent.seed) * 0.8) + hop;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y - bob);
  ctx.fillStyle = 'rgba(20, 83, 45, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 12 + bob * 0.6, 13, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);

  // Cotton tail
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-11, 2, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Body
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.ellipse(-1, 2, 11, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Long ears + head
  ctx.save();
  ctx.translate(7, -6);
  for (const [ex, rot] of [
    [-2.5, -0.25],
    [1.5, 0.12],
  ]) {
    ctx.save();
    ctx.translate(ex, -6);
    ctx.rotate(rot);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.ellipse(0, -6, 3, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(0, -5.5, 1.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(0, 0, 6.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (!blinking) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(2.8, -1, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(6.2, 1, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

function drawCustomHorseVariant(
  ctx: CanvasRenderingContext2D,
  agent: PetAgent,
  isBay: boolean,
  now: number,
  tSec: number,
): void {
  const walking = now >= agent.waitUntil;
  const stride = walking ? Math.sin(agent.walkPhase) * 8 : 0;
  const hop = agent.jumpUntil > now ? Math.sin(((agent.jumpUntil - now) / 450) * Math.PI) * 16 : 0;
  const bob = (walking ? Math.abs(Math.sin(agent.walkPhase)) * 2.5 : Math.sin(tSec * 2 + agent.seed) * 0.8) + hop;
  const blinking = now < agent.blinkUntil;

  ctx.save();
  ctx.translate(agent.x, agent.y - bob);
  ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 22 + bob * 0.6, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(agent.facing, 1);

  const coat = isBay ? '#92400e' : '#f8fafc';
  const outline = isBay ? '#451a03' : '#64748b';
  const mane = isBay ? '#1e293b' : '#cbd5e1';

  // Flowing tail
  ctx.fillStyle = mane;
  ctx.beginPath();
  ctx.moveTo(-21, -4);
  ctx.quadraticCurveTo(-32, 2 + Math.sin(tSec * 3) * 3, -28, 16);
  ctx.quadraticCurveTo(-22, 10, -19, 1);
  ctx.closePath();
  ctx.fill();

  // Legs with hooves
  for (const [lx, off] of [
    [-14, stride],
    [-5, -stride],
    [8, stride],
    [16, -stride],
  ]) {
    ctx.fillStyle = isBay ? '#1e293b' : coat;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(lx - 3, 5 + off * 0.35, 6, 16, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(lx - 3, 18 + off * 0.35, 6, 3.5);
  }

  // Barrel body
  ctx.fillStyle = coat;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Neck + mane + horse head
  ctx.save();
  ctx.translate(16, -12);
  ctx.fillStyle = coat;
  ctx.strokeStyle = outline;
  ctx.beginPath();
  ctx.moveTo(-6, 8);
  ctx.lineTo(1, -10);
  ctx.lineTo(9, -6);
  ctx.lineTo(4, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mane crest
  ctx.fillStyle = mane;
  ctx.beginPath();
  ctx.moveTo(-4, 6);
  ctx.lineTo(1, -11);
  ctx.lineTo(-2, -13);
  ctx.lineTo(-8, 4);
  ctx.closePath();
  ctx.fill();

  // Muzzle/head
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.ellipse(9, -8, 11, 6.2, 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forehead star on bay horse
  if (isBay) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(6, -11, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ear
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(2, -13);
  ctx.lineTo(4, -21);
  ctx.lineTo(8, -13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eye & nostril
  if (!blinking) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(7.5, -10, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = outline;
  ctx.beginPath();
  ctx.arc(16.5, -4.5, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

/**
 * Dispatches drawing for any free-roaming farm pet or horse.
 */
export function drawCustomPet(ctx: CanvasRenderingContext2D, agent: PetAgent, now: number, tSec: number): void {
  switch (agent.kind) {
    case 'cat':
      drawCustomCatVariant(ctx, agent, false, now, tSec);
      break;
    case 'tabbyCat':
      drawCustomCatVariant(ctx, agent, true, now, tSec);
      break;
    case 'dog':
      drawCustomDog(ctx, agent, now, tSec);
      break;
    case 'chick':
      drawCustomChick(ctx, agent, now, tSec);
      break;
    case 'rabbit':
      drawCustomRabbit(ctx, agent, now, tSec);
      break;
    case 'horse':
      drawCustomHorseVariant(ctx, agent, false, now, tSec);
      break;
    case 'bayHorse':
      drawCustomHorseVariant(ctx, agent, true, now, tSec);
      break;
  }
}
