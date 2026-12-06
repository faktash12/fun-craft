import * as THREE from 'three';

function box(w: number, h: number, d: number, color: number): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshLambertMaterial({ color });
  return new THREE.Mesh(geo, mat);
}

function makeNameBadge(text: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 44;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.beginPath();
    ctx.roundRect(14, 6, 132, 32, 8);
    ctx.fill();
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 80, 23);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.2, 0.34, 1);
  return sprite;
}

export type PlayerCharacterId = 'steve' | 'alex' | 'kai' | 'sunny' | 'noor' | 'makena';

export interface CharacterMeta {
  id: PlayerCharacterId;
  name: string;
  emoji: string;
}

export const PLAYER_CHARACTERS: CharacterMeta[] = [
  { id: 'steve', name: 'Steve', emoji: '🧑' },
  { id: 'alex', name: 'Alex', emoji: '🧑‍🦰' },
  { id: 'kai', name: 'Kai', emoji: '🧑🏽' },
  { id: 'sunny', name: 'Sunny', emoji: '🧑🏻‍🎨' },
  { id: 'noor', name: 'Noor', emoji: '🧑🏾' },
  { id: 'makena', name: 'Makena', emoji: '🧑🏿' },
];

interface CharPalette {
  skin: number;
  shirt: number;
  sleeve: number;
  pants: number;
  boots: number;
  hair: number;
  hairAccent: number;
  eye: number;
  mouth: number;
  belt: number;
  armWidth: number;
  hairStyle: 'steve' | 'alex' | 'kai' | 'sunny' | 'noor' | 'makena';
  beard?: boolean;
}

const CHAR_PALETTES: Record<PlayerCharacterId, CharPalette> = {
  steve: {
    skin: 0xe6b58f,
    shirt: 0x06b6d4,
    sleeve: 0x0891b2,
    pants: 0x2563eb,
    boots: 0x334155,
    hair: 0x3f2312,
    hairAccent: 0x5c361d,
    eye: 0x1e3a8a,
    mouth: 0x8b4c33,
    belt: 0x1e293b,
    armWidth: 0.2,
    hairStyle: 'steve',
    beard: true,
  },
  alex: {
    skin: 0xf7cbb0,
    shirt: 0x4d7c0f,
    sleeve: 0x65a30d,
    pants: 0x573b24,
    boots: 0x292524,
    hair: 0xd96b27,
    hairAccent: 0xf59e0b,
    eye: 0x15803d,
    mouth: 0xc26d5a,
    belt: 0x3f2312,
    armWidth: 0.16,
    hairStyle: 'alex',
  },
  kai: {
    skin: 0xd9a173,
    shirt: 0xea580c,
    sleeve: 0xf97316,
    pants: 0x334155,
    boots: 0x1e293b,
    hair: 0x1e1b18,
    hairAccent: 0x3f3730,
    eye: 0x451a03,
    mouth: 0x9a5b40,
    belt: 0x78350f,
    armWidth: 0.2,
    hairStyle: 'kai',
  },
  sunny: {
    skin: 0xf5cba8,
    shirt: 0xec4899,
    sleeve: 0xdb2777,
    pants: 0x1d4ed8,
    boots: 0x475569,
    hair: 0xca8a04,
    hairAccent: 0xfacc15,
    eye: 0x0284c7,
    mouth: 0xc05a65,
    belt: 0xbe185d,
    armWidth: 0.17,
    hairStyle: 'sunny',
  },
  noor: {
    skin: 0xb97a56,
    shirt: 0x7c3aed,
    sleeve: 0x6d28d9,
    pants: 0x1e293b,
    boots: 0x0f172a,
    hair: 0x1c1917,
    hairAccent: 0x44403c,
    eye: 0x1e1b18,
    mouth: 0x7c4333,
    belt: 0x4c1d95,
    armWidth: 0.18,
    hairStyle: 'noor',
  },
  makena: {
    skin: 0x7a492e,
    shirt: 0xf59e0b,
    sleeve: 0xd97706,
    pants: 0x15803d,
    boots: 0x3f2312,
    hair: 0x171412,
    hairAccent: 0x332b26,
    eye: 0x0f172a,
    mouth: 0x5c2e22,
    belt: 0x78350f,
    armWidth: 0.18,
    hairStyle: 'makena',
  },
};

export function createPlayerModel(charId: PlayerCharacterId = 'steve', showNameBadge = true): THREE.Group {
  const pal = CHAR_PALETTES[charId];
  const meta = PLAYER_CHARACTERS.find((c) => c.id === charId) ?? PLAYER_CHARACTERS[0];
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 0.85, 0);
  root.add(bodyPivot);
  const poseGroup = new THREE.Group();
  poseGroup.position.set(0, -0.85, 0);
  bodyPivot.add(poseGroup);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.14, 0.65, 0);
  const leftLeg = box(0.24, 0.49, 0.24, pal.pants);
  leftLeg.position.y = -0.245;
  const leftBoot = box(0.25, 0.16, 0.26, pal.boots);
  leftBoot.position.y = -0.57;
  leftLegPivot.add(leftLeg, leftBoot);
  poseGroup.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.14, 0.65, 0);
  const rightLeg = box(0.24, 0.49, 0.24, pal.pants);
  rightLeg.position.y = -0.245;
  const rightBoot = box(0.25, 0.16, 0.26, pal.boots);
  rightBoot.position.y = -0.57;
  rightLegPivot.add(rightLeg, rightBoot);
  poseGroup.add(rightLegPivot);

  const torso = box(0.52, 0.68, 0.28, pal.shirt);
  torso.position.set(0, 0.99, 0);
  const belt = box(0.53, 0.09, 0.30, pal.belt);
  belt.position.set(0, 0.69, 0);
  poseGroup.add(torso, belt);

  const armX = 0.26 + pal.armWidth * 0.5;
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-armX, 1.3, 0);
  const leftArmSleeve = box(pal.armWidth, 0.22, 0.22, pal.sleeve);
  leftArmSleeve.position.y = -0.11;
  const leftArmSkin = box(pal.armWidth, 0.42, 0.22, pal.skin);
  leftArmSkin.position.y = -0.43;
  leftArmPivot.add(leftArmSleeve, leftArmSkin);
  poseGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(armX, 1.3, 0);
  const rightArmSleeve = box(pal.armWidth, 0.22, 0.22, pal.sleeve);
  rightArmSleeve.position.y = -0.11;
  const rightArmSkin = box(pal.armWidth, 0.42, 0.22, pal.skin);
  rightArmSkin.position.y = -0.43;
  rightArmPivot.add(rightArmSleeve, rightArmSkin);

  // Elindeki 3D Aletler (Tahta Kazma, Taş Kazma, Elmas Kılıç, Süper Balyoz)
  const makeToolPick = (headColor: number): THREE.Group => {
    const t = new THREE.Group();
    const stick = box(0.06, 0.06, 0.56, 0x8b5a2b);
    stick.position.set(0, 0, 0.24);
    const head = box(0.42, 0.08, 0.1, headColor);
    head.position.set(0, 0, 0.48);
    t.add(stick, head);
    t.position.set(0, -0.58, 0.06);
    t.rotation.x = 0.25;
    t.visible = false;
    return t;
  };
  const woodenPickaxeMesh = makeToolPick(0xcfa062);
  const stonePickaxeMesh = makeToolPick(0x94a3b8);
  const ironPickaxeMesh = makeToolPick(0xe2e8f0);
  const diamondPickaxeMesh = makeToolPick(0x22d3ee);

  const makeSword = (guardColor: number, bladeColor: number): THREE.Group => {
    const sw = new THREE.Group();
    const stick = box(0.06, 0.06, 0.22, 0x78350f);
    stick.position.set(0, 0, 0.12);
    const guard = box(0.22, 0.07, 0.06, guardColor);
    guard.position.set(0, 0, 0.24);
    const blade = box(0.07, 0.08, 0.54, bladeColor);
    blade.position.set(0, 0, 0.54);
    sw.add(stick, guard, blade);
    sw.position.set(0, -0.58, 0.06);
    sw.rotation.x = 0.2;
    sw.visible = false;
    return sw;
  };

  const woodSwordMesh = makeSword(0xa16207, 0xcfa062);
  const stoneSwordMesh = makeSword(0x475569, 0x94a3b8);
  const ironSwordMesh = makeSword(0x64748b, 0xf1f5f9);
  const goldSwordMesh = makeSword(0xb45309, 0xfacc15);
  const diamondSwordMesh = makeSword(0x155e75, 0x22d3ee);

  const sledgehammerMesh = new THREE.Group();
  const shStick = box(0.07, 0.07, 0.58, 0x78350f);
  shStick.position.set(0, 0, 0.26);
  const shHead = box(0.28, 0.22, 0.24, 0x64748b);
  shHead.position.set(0, 0, 0.52);
  sledgehammerMesh.add(shStick, shHead);
  sledgehammerMesh.position.set(0, -0.58, 0.06);
  sledgehammerMesh.rotation.x = 0.25;
  sledgehammerMesh.visible = false;

  rightArmPivot.add(
    woodenPickaxeMesh,
    stonePickaxeMesh,
    ironPickaxeMesh,
    diamondPickaxeMesh,
    woodSwordMesh,
    stoneSwordMesh,
    ironSwordMesh,
    goldSwordMesh,
    diamondSwordMesh,
    sledgehammerMesh,
  );
  poseGroup.add(rightArmPivot);

  const collar = box(0.36, 0.08, 0.28, pal.sleeve);
  collar.position.set(0, 1.33, 0);
  const neck = box(0.2, 0.14, 0.2, pal.skin);
  neck.position.set(0, 1.37, 0);
  const head = box(0.46, 0.46, 0.46, pal.skin);
  head.position.set(0, 1.63, 0);

  // Yüz detayları: beyaz göz akı + renkli iris + kaşlar + ağız
  const scleraL = box(0.11, 0.065, 0.03, 0xffffff);
  scleraL.position.set(-0.11, 1.64, 0.232);
  const eyeL = box(0.06, 0.065, 0.032, pal.eye);
  eyeL.position.set(-0.095, 1.64, 0.235);
  const scleraR = box(0.11, 0.065, 0.03, 0xffffff);
  scleraR.position.set(0.11, 1.64, 0.232);
  const eyeR = box(0.06, 0.065, 0.032, pal.eye);
  eyeR.position.set(0.095, 1.64, 0.235);
  const browL = box(0.12, 0.035, 0.035, pal.hair);
  browL.position.set(-0.11, 1.70, 0.236);
  const browR = box(0.12, 0.035, 0.035, pal.hair);
  browR.position.set(0.11, 1.70, 0.236);
  const mouth = box(0.15, 0.045, 0.03, pal.mouth);
  mouth.position.set(0, 1.50, 0.233);
  poseGroup.add(collar, neck, head, scleraL, eyeL, scleraR, eyeR, browL, browR, mouth);

  if (pal.beard) {
    const goatee = box(0.22, 0.075, 0.032, pal.hair);
    goatee.position.set(0, 1.44, 0.231);
    poseGroup.add(goatee);
  }

  // Çok katmanlı, karakterine özel 3D saç modeli
  const hairTop = box(0.50, 0.13, 0.50, pal.hair);
  hairTop.position.set(0, 1.84, 0);
  const hairBack = box(0.50, 0.44, 0.11, pal.hair);
  hairBack.position.set(0, 1.65, -0.22);
  const hairSideL = box(0.08, 0.22, 0.26, pal.hair);
  hairSideL.position.set(-0.23, 1.72, -0.05);
  const hairSideR = box(0.08, 0.22, 0.26, pal.hair);
  hairSideR.position.set(0.23, 1.72, -0.05);
  poseGroup.add(hairTop, hairBack, hairSideL, hairSideR);

  if (pal.hairStyle === 'steve') {
    const bangs = box(0.49, 0.08, 0.09, pal.hair);
    bangs.position.set(0, 1.80, 0.22);
    const tuft = box(0.16, 0.06, 0.14, pal.hairAccent);
    tuft.position.set(0.08, 1.88, 0.14);
    poseGroup.add(bangs, tuft);
  } else if (pal.hairStyle === 'alex') {
    const bangs = box(0.42, 0.09, 0.10, pal.hair);
    bangs.position.set(0.04, 1.79, 0.22);
    const sideLockL = box(0.11, 0.44, 0.16, pal.hair);
    sideLockL.position.set(-0.24, 1.54, 0.04);
    const braidFront = box(0.12, 0.36, 0.11, pal.hairAccent);
    braidFront.position.set(-0.21, 1.24, 0.15);
    const ponytail = box(0.28, 0.34, 0.14, pal.hairAccent);
    ponytail.position.set(0, 1.38, -0.22);
    poseGroup.add(bangs, sideLockL, braidFront, ponytail);
  } else if (pal.hairStyle === 'kai') {
    const curlTop = box(0.48, 0.11, 0.44, pal.hairAccent);
    curlTop.position.set(0, 1.91, 0.03);
    const swoop = box(0.26, 0.10, 0.12, pal.hair);
    swoop.position.set(-0.08, 1.80, 0.22);
    poseGroup.add(curlTop, swoop);
  } else if (pal.hairStyle === 'sunny') {
    const bangs = box(0.48, 0.08, 0.09, pal.hairAccent);
    bangs.position.set(0, 1.79, 0.22);
    const bobL = box(0.11, 0.38, 0.22, pal.hair);
    bobL.position.set(-0.24, 1.58, 0);
    const bobR = box(0.11, 0.38, 0.22, pal.hair);
    bobR.position.set(0.24, 1.58, 0);
    poseGroup.add(bangs, bobL, bobR);
  } else if (pal.hairStyle === 'noor') {
    const crown = box(0.50, 0.14, 0.48, pal.hairAccent);
    crown.position.set(0, 1.90, -0.02);
    const locL = box(0.11, 0.40, 0.16, pal.hair);
    locL.position.set(-0.24, 1.56, 0.04);
    const locR = box(0.11, 0.40, 0.16, pal.hair);
    locR.position.set(0.24, 1.56, 0.04);
    const braidBack = box(0.36, 0.26, 0.14, pal.hairAccent);
    braidBack.position.set(0, 1.36, -0.22);
    poseGroup.add(crown, locL, locR, braidBack);
  } else if (pal.hairStyle === 'makena') {
    const afroCrown = box(0.56, 0.22, 0.56, pal.hair);
    afroCrown.position.set(0, 1.92, -0.02);
    const puffL = box(0.14, 0.24, 0.30, pal.hairAccent);
    puffL.position.set(-0.27, 1.78, -0.02);
    const puffR = box(0.14, 0.24, 0.30, pal.hairAccent);
    puffR.position.set(0.27, 1.78, -0.02);
    poseGroup.add(afroCrown, puffL, puffR);
  }

  if (showNameBadge) {
    const badge = makeNameBadge(meta.name);
    badge.position.set(0, 2.22, 0);
    root.add(badge);
  }

  root.userData = {
    bodyPivot,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    tools: {
      woodenPickaxeMesh,
      stonePickaxeMesh,
      ironPickaxeMesh,
      diamondPickaxeMesh,
      woodSwordMesh,
      stoneSwordMesh,
      ironSwordMesh,
      goldSwordMesh,
      diamondSwordMesh,
      sledgehammerMesh,
    },
  };
  return root;
}

export function createSteveModel(): THREE.Group {
  return createPlayerModel('steve', true);
}

export function createChickenModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.42, 0.34, 0.52, 0xf8fafc);
  body.position.set(0, 0.32, 0);
  const head = box(0.28, 0.28, 0.28, 0xffffff);
  head.position.set(0, 0.56, 0.22);
  const eyeL = box(0.05, 0.05, 0.03, 0x0f172a);
  eyeL.position.set(-0.08, 0.6, 0.36);
  const eyeR = box(0.05, 0.05, 0.03, 0x0f172a);
  eyeR.position.set(0.08, 0.6, 0.36);
  const beak = box(0.14, 0.08, 0.14, 0xfacc15);
  beak.position.set(0, 0.53, 0.4);
  const wattle = box(0.08, 0.1, 0.08, 0xef4444);
  wattle.position.set(0, 0.44, 0.35);
  const legL = box(0.07, 0.18, 0.07, 0xf59e0b);
  legL.position.set(-0.1, 0.09, 0);
  const legR = box(0.07, 0.18, 0.07, 0xf59e0b);
  legR.position.set(0.1, 0.09, 0);
  g.add(body, head, eyeL, eyeR, beak, wattle, legL, legR);
  return g;
}

export function createEggModel(): THREE.Group {
  const g = new THREE.Group();
  const shell = box(0.24, 0.3, 0.24, 0xfef3c7);
  shell.position.y = 0.16;
  const top = box(0.16, 0.06, 0.16, 0xffffff);
  top.position.y = 0.33;
  g.add(shell, top);
  return g;
}

export function createCowModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.66, 0.56, 0.96, 0xf8fafc);
  body.position.set(0, 0.62, 0);
  const spot1 = box(0.68, 0.26, 0.32, 0x3b2a22);
  spot1.position.set(0, 0.68, -0.15);
  const head = box(0.46, 0.44, 0.42, 0xf1f5f9);
  head.position.set(0, 0.8, 0.62);
  const eyeL = box(0.08, 0.08, 0.03, 0x0f172a);
  eyeL.position.set(-0.14, 0.88, 0.83);
  const eyeR = box(0.08, 0.08, 0.03, 0x0f172a);
  eyeR.position.set(0.14, 0.88, 0.83);
  const snout = box(0.32, 0.18, 0.1, 0xf4b6c2);
  snout.position.set(0, 0.68, 0.85);
  const nostrilL = box(0.05, 0.05, 0.03, 0x881337);
  nostrilL.position.set(-0.08, 0.7, 0.91);
  const nostrilR = box(0.05, 0.05, 0.03, 0x881337);
  nostrilR.position.set(0.08, 0.7, 0.91);
  const hornL = box(0.08, 0.14, 0.08, 0xcbd5e1);
  hornL.position.set(-0.22, 1.04, 0.58);
  const hornR = box(0.08, 0.14, 0.08, 0xcbd5e1);
  hornR.position.set(0.22, 1.04, 0.58);
  g.add(body, spot1, head, eyeL, eyeR, snout, nostrilL, nostrilR, hornL, hornR);
  for (const [lx, lz] of [
    [-0.2, 0.32],
    [0.2, 0.32],
    [-0.2, -0.32],
    [0.2, -0.32],
  ]) {
    const leg = box(0.18, 0.36, 0.18, 0x3b2a22);
    leg.position.set(lx, 0.18, lz);
    g.add(leg);
  }
  return g;
}

export function createSheepModel(): THREE.Group {
  const g = new THREE.Group();
  const wool = box(0.64, 0.54, 0.84, 0xffffff);
  wool.position.set(0, 0.58, 0);
  const head = box(0.4, 0.38, 0.38, 0xfbd3b6);
  head.position.set(0, 0.72, 0.52);
  const cap = box(0.42, 0.14, 0.4, 0xf1f5f9);
  cap.position.set(0, 0.88, 0.5);
  const eyeL = box(0.07, 0.07, 0.03, 0x0f172a);
  eyeL.position.set(-0.11, 0.75, 0.72);
  const eyeR = box(0.07, 0.07, 0.03, 0x0f172a);
  eyeR.position.set(0.11, 0.75, 0.72);
  const mouth = box(0.12, 0.05, 0.03, 0xf472b6);
  mouth.position.set(0, 0.62, 0.72);
  g.add(wool, head, cap, eyeL, eyeR, mouth);
  for (const [lx, lz] of [
    [-0.18, 0.28],
    [0.18, 0.28],
    [-0.18, -0.28],
    [0.18, -0.28],
  ]) {
    const leg = box(0.16, 0.32, 0.16, 0x94a3b8);
    leg.position.set(lx, 0.16, lz);
    g.add(leg);
  }
  return g;
}

export function createPigModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.56, 0.46, 0.82, 0xf48fb1);
  body.position.set(0, 0.5, 0);
  const head = box(0.42, 0.4, 0.4, 0xf8bbd0);
  head.position.set(0, 0.64, 0.5);
  const eyeL = box(0.07, 0.07, 0.03, 0x0f172a);
  eyeL.position.set(-0.12, 0.7, 0.71);
  const eyeR = box(0.07, 0.07, 0.03, 0x0f172a);
  eyeR.position.set(0.12, 0.7, 0.71);
  const snout = box(0.24, 0.16, 0.12, 0xec407a);
  snout.position.set(0, 0.56, 0.72);
  const nostrilL = box(0.05, 0.05, 0.03, 0x881337);
  nostrilL.position.set(-0.06, 0.57, 0.79);
  const nostrilR = box(0.05, 0.05, 0.03, 0x881337);
  nostrilR.position.set(0.06, 0.57, 0.79);
  g.add(body, head, eyeL, eyeR, snout, nostrilL, nostrilR);
  for (const [lx, lz] of [
    [-0.18, 0.26],
    [0.18, 0.26],
    [-0.18, -0.26],
    [0.18, -0.26],
  ]) {
    const leg = box(0.15, 0.28, 0.15, 0xf48fb1);
    leg.position.set(lx, 0.14, lz);
    g.add(leg);
  }
  return g;
}

export function createDogModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.42, 0.36, 0.68, 0xd6d3d1);
  body.position.set(0, 0.44, 0);
  const collar = box(0.44, 0.1, 0.12, 0xef4444);
  collar.position.set(0, 0.48, 0.34);
  const head = box(0.36, 0.34, 0.34, 0xe7e5e4);
  head.position.set(0, 0.62, 0.44);
  const eyeL = box(0.06, 0.06, 0.03, 0x0f172a);
  eyeL.position.set(-0.1, 0.67, 0.62);
  const eyeR = box(0.06, 0.06, 0.03, 0x0f172a);
  eyeR.position.set(0.1, 0.67, 0.62);
  const nose = box(0.16, 0.1, 0.12, 0x1e293b);
  nose.position.set(0, 0.55, 0.64);
  const earL = box(0.1, 0.14, 0.08, 0xa8a29e);
  earL.position.set(-0.13, 0.82, 0.4);
  const earR = box(0.1, 0.14, 0.08, 0xa8a29e);
  earR.position.set(0.13, 0.82, 0.4);
  const tail = box(0.1, 0.1, 0.3, 0xa8a29e);
  tail.position.set(0, 0.56, -0.44);
  g.add(body, collar, head, eyeL, eyeR, nose, earL, earR, tail);
  for (const [lx, lz] of [
    [-0.14, 0.22],
    [0.14, 0.22],
    [-0.14, -0.22],
    [0.14, -0.22],
  ]) {
    const leg = box(0.12, 0.28, 0.12, 0xa8a29e);
    leg.position.set(lx, 0.14, lz);
    g.add(leg);
  }
  return g;
}

export function createCatModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.34, 0.3, 0.58, 0xfb923c);
  body.position.set(0, 0.36, 0);
  const head = box(0.3, 0.28, 0.28, 0xfdba74);
  head.position.set(0, 0.52, 0.38);
  const eyeL = box(0.06, 0.06, 0.03, 0x16a34a);
  eyeL.position.set(-0.08, 0.56, 0.53);
  const eyeR = box(0.06, 0.06, 0.03, 0x16a34a);
  eyeR.position.set(0.08, 0.56, 0.53);
  const nose = box(0.08, 0.05, 0.03, 0xf43f5e);
  nose.position.set(0, 0.48, 0.53);
  const earL = box(0.08, 0.1, 0.06, 0xea580c);
  earL.position.set(-0.1, 0.69, 0.36);
  const earR = box(0.08, 0.1, 0.06, 0xea580c);
  earR.position.set(0.1, 0.69, 0.36);
  const tail = box(0.08, 0.28, 0.08, 0xea580c);
  tail.position.set(0, 0.5, -0.34);
  g.add(body, head, eyeL, eyeR, nose, earL, earR, tail);
  for (const [lx, lz] of [
    [-0.11, 0.18],
    [0.11, 0.18],
    [-0.11, -0.18],
    [0.11, -0.18],
  ]) {
    const leg = box(0.1, 0.22, 0.1, 0xfdba74);
    leg.position.set(lx, 0.11, lz);
    g.add(leg);
  }
  return g;
}

export function createZombieModel(): THREE.Group {
  const g = new THREE.Group();
  const legL = box(0.22, 0.62, 0.22, 0x312e81);
  legL.position.set(-0.14, 0.31, 0);
  const legR = box(0.22, 0.62, 0.22, 0x312e81);
  legR.position.set(0.14, 0.31, 0);
  const torso = box(0.5, 0.66, 0.26, 0x0d9488);
  torso.position.set(0, 0.95, 0);
  const armL = box(0.18, 0.18, 0.58, 0x4ade80);
  armL.position.set(-0.34, 1.15, 0.24);
  const armR = box(0.18, 0.18, 0.58, 0x4ade80);
  armR.position.set(0.34, 1.15, 0.24);
  const head = box(0.46, 0.46, 0.46, 0x22c55e);
  head.position.set(0, 1.52, 0);
  const eyeL = box(0.09, 0.06, 0.03, 0x0f172a);
  eyeL.position.set(-0.1, 1.55, 0.24);
  const eyeR = box(0.09, 0.06, 0.03, 0x0f172a);
  eyeR.position.set(0.1, 1.55, 0.24);

  // Güneşte yanınca beliren alev parçaları
  const fireGroup = new THREE.Group();
  const f1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.96, 0.6),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.72 }),
  );
  f1.position.y = 1.05;
  const f2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.62, 0.42),
    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 }),
  );
  f2.position.y = 1.65;
  const f3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.45, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.78 }),
  );
  f3.position.set(0.1, 1.35, 0.14);
  fireGroup.add(f1, f2, f3);
  fireGroup.visible = false;

  g.add(legL, legR, torso, armL, armR, head, eyeL, eyeR, fireGroup);
  g.userData.fireGroup = fireGroup;
  return g;
}

export function createSkeletonModel(): THREE.Group {
  const g = new THREE.Group();
  const legL = box(0.14, 0.64, 0.14, 0xe2e8f0);
  legL.position.set(-0.14, 0.32, 0);
  const legR = box(0.14, 0.64, 0.14, 0xe2e8f0);
  legR.position.set(0.14, 0.32, 0);
  const torso = box(0.42, 0.62, 0.22, 0xcbd5e1);
  torso.position.set(0, 0.95, 0);
  const armL = box(0.12, 0.12, 0.54, 0xf1f5f9);
  armL.position.set(-0.29, 1.12, 0.22);
  const armR = box(0.12, 0.12, 0.54, 0xf1f5f9);
  armR.position.set(0.29, 1.12, 0.22);

  // Elindeki büyük Minecraft yayı + ipi + hazır oku
  const bowGroup = new THREE.Group();
  bowGroup.position.set(0.26, 1.12, 0.54);
  const bowMid = box(0.08, 0.42, 0.08, 0x92400e);
  const bowTop = box(0.08, 0.24, 0.08, 0x78350f);
  bowTop.position.set(0, 0.28, -0.09);
  bowTop.rotation.x = 0.55;
  const bowBot = box(0.08, 0.24, 0.08, 0x78350f);
  bowBot.position.set(0, -0.28, -0.09);
  bowBot.rotation.x = -0.55;
  const bowString = box(0.02, 0.66, 0.02, 0xf8fafc);
  bowString.position.set(0, 0, -0.15);
  const loadedArrow = box(0.05, 0.05, 0.48, 0xfef08a);
  loadedArrow.position.set(0, 0, 0.08);
  bowGroup.add(bowMid, bowTop, bowBot, bowString, loadedArrow);

  const skull = box(0.44, 0.44, 0.44, 0xf8fafc);
  skull.position.set(0, 1.5, 0);
  const eyeL = box(0.1, 0.08, 0.03, 0x0f172a);
  eyeL.position.set(-0.1, 1.54, 0.23);
  const eyeR = box(0.1, 0.08, 0.03, 0x0f172a);
  eyeR.position.set(0.1, 1.54, 0.23);

  const fireGroup = new THREE.Group();
  const f1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.88, 0.52),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.65 }),
  );
  f1.position.y = 1.05;
  const f2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.52, 0.36),
    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.8 }),
  );
  f2.position.y = 1.65;
  fireGroup.add(f1, f2);
  fireGroup.visible = false;

  g.add(legL, legR, torso, armL, armR, bowGroup, skull, eyeL, eyeR, fireGroup);
  g.userData.fireGroup = fireGroup;
  return g;
}

export function createSpiderModel(): THREE.Group {
  const g = new THREE.Group();
  const abdomen = box(0.56, 0.38, 0.64, 0x1e293b);
  abdomen.position.set(0, 0.34, -0.25);
  const head = box(0.4, 0.32, 0.36, 0x0f172a);
  head.position.set(0, 0.32, 0.24);
  const eyeL = box(0.09, 0.07, 0.04, 0xef4444);
  eyeL.position.set(-0.1, 0.36, 0.43);
  const eyeR = box(0.09, 0.07, 0.04, 0xef4444);
  eyeR.position.set(0.1, 0.36, 0.43);
  g.add(abdomen, head, eyeL, eyeR);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const leg = box(0.46, 0.08, 0.08, 0x334155);
      leg.position.set(side * 0.42, 0.22, -0.25 + i * 0.18);
      leg.rotation.z = side * -0.45;
      g.add(leg);
    }
  }
  return g;
}

export function createCreeperModel(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshLambertMaterial({ color: 0x22c55e });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.78, 0.28), bodyMat);
  body.position.set(0, 0.72, 0);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), bodyMat);
  head.position.set(0, 1.35, 0);

  const footFL = box(0.22, 0.34, 0.2, 0x16a34a);
  footFL.position.set(-0.14, 0.17, 0.14);
  const footFR = box(0.22, 0.34, 0.2, 0x16a34a);
  footFR.position.set(0.14, 0.17, 0.14);
  const footBL = box(0.22, 0.34, 0.2, 0x16a34a);
  footBL.position.set(-0.14, 0.17, -0.14);
  const footBR = box(0.22, 0.34, 0.2, 0x16a34a);
  footBR.position.set(0.14, 0.17, -0.14);

  // Creeper yüzü
  const eyeL = box(0.1, 0.1, 0.03, 0x0f172a);
  eyeL.position.set(-0.11, 1.41, 0.25);
  const eyeR = box(0.1, 0.1, 0.03, 0x0f172a);
  eyeR.position.set(0.11, 1.41, 0.25);
  const mouthTop = box(0.14, 0.09, 0.03, 0x0f172a);
  mouthTop.position.set(0, 1.29, 0.25);
  const mouthL = box(0.07, 0.11, 0.03, 0x0f172a);
  mouthL.position.set(-0.09, 1.22, 0.25);
  const mouthR = box(0.07, 0.11, 0.03, 0x0f172a);
  mouthR.position.set(0.09, 1.22, 0.25);

  g.add(body, head, footFL, footFR, footBL, footBR, eyeL, eyeR, mouthTop, mouthL, mouthR);
  g.userData.bodyMat = bodyMat;
  return g;
}

export function createArrowModel(): THREE.Group {
  const g = new THREE.Group();
  const shaft = box(0.06, 0.06, 0.62, 0x78350f);
  const tip = box(0.1, 0.1, 0.14, 0xcbd5e1);
  tip.position.z = 0.34;
  const fletch = box(0.14, 0.14, 0.1, 0xf8fafc);
  fletch.position.z = -0.3;
  g.add(shaft, tip, fletch);
  return g;
}

export function createVillagerModel(): THREE.Group {
  const g = new THREE.Group();
  const robe = box(0.52, 0.88, 0.32, 0x7c4a21);
  robe.position.set(0, 0.68, 0);
  const footL = box(0.2, 0.26, 0.24, 0x451a03);
  footL.position.set(-0.13, 0.13, 0);
  const footR = box(0.2, 0.26, 0.24, 0x451a03);
  footR.position.set(0.13, 0.13, 0);
  const arms = box(0.68, 0.22, 0.24, 0x9a5b25);
  arms.position.set(0, 0.96, 0.18);
  const head = box(0.44, 0.52, 0.44, 0xe8b490);
  head.position.set(0, 1.46, 0);
  const brow = box(0.4, 0.06, 0.04, 0x451a03);
  brow.position.set(0, 1.56, 0.23);
  const eyeL = box(0.08, 0.07, 0.03, 0x16a34a);
  eyeL.position.set(-0.1, 1.49, 0.23);
  const eyeR = box(0.08, 0.07, 0.03, 0x16a34a);
  eyeR.position.set(0.1, 1.49, 0.23);
  const nose = box(0.12, 0.22, 0.14, 0xd49b75);
  nose.position.set(0, 1.38, 0.27);
  g.add(robe, footL, footR, arms, head, brow, eyeL, eyeR, nose);
  return g;
}

export function createIronGolemModel(): THREE.Group {
  const g = new THREE.Group();
  const legL = box(0.32, 0.9, 0.32, 0xcbd5e1);
  legL.position.set(-0.24, 0.45, 0);
  const legR = box(0.32, 0.9, 0.32, 0xcbd5e1);
  legR.position.set(0.24, 0.45, 0);
  const waist = box(0.64, 0.32, 0.36, 0x94a3b8);
  waist.position.set(0, 1.06, 0);
  const chest = box(1.02, 0.72, 0.52, 0xe2e8f0);
  chest.position.set(0, 1.58, 0);
  const vine = box(0.35, 0.55, 0.54, 0x22c55e);
  vine.position.set(-0.22, 1.54, 0);
  const armL = box(0.26, 1.25, 0.28, 0xcbd5e1);
  armL.position.set(-0.66, 1.28, 0);
  const armR = box(0.26, 1.25, 0.28, 0xcbd5e1);
  armR.position.set(0.66, 1.28, 0);
  const head = box(0.5, 0.56, 0.48, 0xf1f5f9);
  head.position.set(0, 2.22, 0.08);
  const nose = box(0.14, 0.24, 0.14, 0xcbd5e1);
  nose.position.set(0, 2.12, 0.35);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.04), eyeMat);
  eyeL.position.set(-0.12, 2.28, 0.33);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.04), eyeMat);
  eyeR.position.set(0.12, 2.28, 0.33);

  g.add(legL, legR, waist, chest, vine, armL, armR, head, nose, eyeL, eyeR);
  g.userData.eyeMat = eyeMat;
  return g;
}

export function createPandaModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(0.7, 0.58, 0.94, 0xf8fafc);
  body.position.set(0, 0.58, 0);
  const band = box(0.72, 0.59, 0.3, 0x111827);
  band.position.set(0, 0.58, 0.24);

  const head = box(0.56, 0.5, 0.48, 0xf8fafc);
  head.position.set(0, 0.82, 0.62);
  const earL = box(0.16, 0.16, 0.1, 0x111827);
  earL.position.set(-0.24, 1.1, 0.56);
  const earR = box(0.16, 0.16, 0.1, 0x111827);
  earR.position.set(0.24, 1.1, 0.56);
  const patchL = box(0.15, 0.14, 0.04, 0x111827);
  patchL.position.set(-0.13, 0.86, 0.86);
  const patchR = box(0.15, 0.14, 0.04, 0x111827);
  patchR.position.set(0.13, 0.86, 0.86);
  const eyeL = box(0.06, 0.06, 0.03, 0xffffff);
  eyeL.position.set(-0.13, 0.87, 0.88);
  const eyeR = box(0.06, 0.06, 0.03, 0xffffff);
  eyeR.position.set(0.13, 0.87, 0.88);
  const nose = box(0.14, 0.09, 0.06, 0x111827);
  nose.position.set(0, 0.72, 0.88);
  g.add(body, band, head, earL, earR, patchL, patchR, eyeL, eyeR, nose);

  for (const [lx, lz] of [
    [-0.22, 0.3],
    [0.22, 0.3],
    [-0.22, -0.3],
    [0.22, -0.3],
  ]) {
    const leg = box(0.2, 0.34, 0.2, 0x111827);
    leg.position.set(lx, 0.17, lz);
    g.add(leg);
  }
  return g;
}

export function createCaveSpiderModel(): THREE.Group {
  const g = new THREE.Group();
  const abdomen = box(0.42, 0.28, 0.48, 0x0f3d3e);
  abdomen.position.set(0, 0.26, -0.18);
  const head = box(0.3, 0.24, 0.28, 0x115e59);
  head.position.set(0, 0.24, 0.18);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.03), eyeMat);
  eyeL.position.set(-0.08, 0.28, 0.32);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.03), eyeMat);
  eyeR.position.set(0.08, 0.28, 0.32);
  g.add(abdomen, head, eyeL, eyeR);

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const leg = box(0.36, 0.06, 0.06, 0x134e4a);
      leg.position.set(side * 0.31, 0.16, -0.18 + i * 0.13);
      leg.rotation.z = side * -0.45;
      g.add(leg);
    }
  }
  return g;
}

export function createEndermanModel(): THREE.Group {
  const g = new THREE.Group();
  const legL = box(0.13, 1.36, 0.13, 0x0b0b12);
  legL.position.set(-0.12, 0.68, 0);
  const legR = box(0.13, 1.36, 0.13, 0x0b0b12);
  legR.position.set(0.12, 0.68, 0);

  const torso = box(0.44, 0.72, 0.22, 0x11111b);
  torso.position.set(0, 1.72, 0);

  const armL = box(0.11, 1.32, 0.11, 0x0b0b12);
  armL.position.set(-0.29, 1.42, 0);
  const armR = box(0.11, 1.32, 0.11, 0x0b0b12);
  armR.position.set(0.29, 1.42, 0);

  const neck = box(0.16, 0.12, 0.16, 0x0b0b12);
  neck.position.set(0, 2.14, 0);
  const head = box(0.44, 0.44, 0.44, 0x0b0b12);
  head.position.set(0, 2.42, 0);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.03), eyeMat);
  eyeL.position.set(-0.11, 2.44, 0.23);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.03), eyeMat);
  eyeR.position.set(0.11, 2.44, 0.23);

  g.add(legL, legR, torso, armL, armR, neck, head, eyeL, eyeR);
  g.userData = { headY: 2.44, eyeMat };
  return g;
}

export function createEnderDragonModel(): THREE.Group {
  const g = new THREE.Group();
  const body = box(1.3, 0.9, 2.8, 0x111118);
  const chestPlate = box(1.36, 0.25, 2.4, 0x1e293b);
  chestPlate.position.set(0, -0.38, 0);
  g.add(body, chestPlate);

  // Sırt dikenleri
  for (let i = -2; i <= 2; i++) {
    const spine = box(0.16, 0.34, 0.34, 0x475569);
    spine.position.set(0, 0.58, i * 0.52);
    g.add(spine);
  }

  // Boyun ve Ejderha Başı
  const neck = box(0.55, 0.5, 1.1, 0x1e1e2a);
  neck.position.set(0, 0.28, 1.75);
  const head = box(0.84, 0.68, 0.96, 0x0f0f17);
  head.position.set(0, 0.46, 2.58);
  const snout = box(0.58, 0.38, 0.56, 0x181826);
  snout.position.set(0, 0.34, 3.22);
  const hornL = box(0.14, 0.42, 0.16, 0x475569);
  hornL.position.set(-0.28, 0.95, 2.38);
  const hornR = box(0.14, 0.42, 0.16, 0x475569);
  hornR.position.set(0.28, 0.95, 2.38);
  const dEyeMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.06), dEyeMat);
  eyeL.position.set(-0.32, 0.56, 3.06);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.06), dEyeMat);
  eyeR.position.set(0.32, 0.56, 3.06);
  g.add(neck, head, snout, hornL, hornR, eyeL, eyeR);

  // Kuyruk parçaları
  for (let i = 1; i <= 5; i++) {
    const seg = box(0.58 - i * 0.08, 0.48 - i * 0.06, 0.56, i % 2 === 0 ? 0x1e1e2a : 0x0f0f17);
    seg.position.set(0, 0.06 * i, -1.4 - i * 0.52);
    g.add(seg);
  }

  // Kanatlar
  const makeWing = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.65, 0.35, 0.25);
    const armBone = box(2.5, 0.16, 0.22, 0x334155);
    armBone.position.set(side * 1.25, 0, 0.25);
    const membrane = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.05, 1.55),
      new THREE.MeshLambertMaterial({ color: 0x1e1b4b }),
    );
    membrane.position.set(side * 1.35, -0.04, -0.45);
    pivot.add(armBone, membrane);
    return pivot;
  };
  const leftWingPivot = makeWing(-1);
  const rightWingPivot = makeWing(1);
  g.add(leftWingPivot, rightWingPivot);

  g.userData = { leftWingPivot, rightWingPivot };
  return g;
}

export function createBlazeModel(): THREE.Group {
  const g = new THREE.Group();

  // Altın-turuncu uçan Blaze kafası ve alevli çekirdek
  const head = box(0.56, 0.56, 0.56, 0xf59e0b);
  head.position.set(0, 1.38, 0);
  const crown = box(0.42, 0.14, 0.42, 0xb45309);
  crown.position.set(0, 1.7, 0);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.04), eyeMat);
  eyeL.position.set(-0.13, 1.4, 0.29);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.04), eyeMat);
  eyeR.position.set(0.13, 1.4, 0.29);

  const core = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.34, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xfde047 }),
  );
  core.position.set(0, 0.94, 0);
  g.add(head, crown, eyeL, eyeR, core);

  // Etrafında dönen 8 ateşli Blaze çubuğu
  const rodsGroup = new THREE.Group();
  rodsGroup.position.set(0, 1.0, 0);
  const rodMatUpper = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  const rodMatLower = new THREE.MeshBasicMaterial({ color: 0xf97316 });
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const isUpper = i % 2 === 0;
    const radius = isUpper ? 0.52 : 0.4;
    const rod = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.46, 0.1),
      isUpper ? rodMatUpper : rodMatLower,
    );
    rod.position.set(
      Math.cos(angle) * radius,
      isUpper ? 0.2 : -0.22,
      Math.sin(angle) * radius,
    );
    rodsGroup.add(rod);
  }
  g.add(rodsGroup);

  g.userData = { rodsGroup };
  return g;
}

export function createWardenModel(): THREE.Group {
  const g = new THREE.Group();

  // Güçlü derin koyu (Deep Dark) bacaklar ve dev gövde
  const legL = box(0.38, 0.9, 0.38, 0x0c2d3a);
  legL.position.set(-0.26, 0.45, 0);
  const legR = box(0.38, 0.9, 0.38, 0x0c2d3a);
  legR.position.set(0.26, 0.45, 0);

  const torso = box(1.06, 1.12, 0.56, 0x0f3b4c);
  torso.position.set(0, 1.46, 0);

  // Parlayan camgöbeği ruh kalbi + kemik kaburga kafesi
  const soulMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const soulCore = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.58), soulMat);
  soulCore.position.set(0, 1.48, 0.01);
  for (const ry of [1.66, 1.48, 1.30]) {
    const rib = box(0.78, 0.08, 0.60, 0xcbd5e1);
    rib.position.set(0, ry, 0);
    g.add(rib);
  }

  // Uzun ve ağır kollar
  const armL = box(0.32, 1.36, 0.34, 0x0c2d3a);
  armL.position.set(-0.72, 1.30, 0.04);
  const armR = box(0.32, 1.36, 0.34, 0x0c2d3a);
  armR.position.set(0.72, 1.30, 0.04);

  // Gözsüz sculk kafa ve iki parlayan sculk sensör boynuzu
  const head = box(0.68, 0.56, 0.56, 0x0f3b4c);
  head.position.set(0, 2.30, 0.04);
  const mouth = box(0.34, 0.14, 0.04, 0x164e63);
  mouth.position.set(0, 2.18, 0.32);

  const hornL = box(0.14, 0.44, 0.12, 0x1e293b);
  hornL.position.set(-0.36, 2.68, 0.04);
  const hornTipL = new THREE.Mesh(
    new THREE.BoxGeometry(0.20, 0.14, 0.14),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4 }),
  );
  hornTipL.position.set(-0.38, 2.90, 0.04);

  const hornR = box(0.14, 0.44, 0.12, 0x1e293b);
  hornR.position.set(0.36, 2.68, 0.04);
  const hornTipR = new THREE.Mesh(
    new THREE.BoxGeometry(0.20, 0.14, 0.14),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4 }),
  );
  hornTipR.position.set(0.38, 2.90, 0.04);

  g.add(legL, legR, torso, soulCore, armL, armR, head, mouth, hornL, hornTipL, hornR, hornTipR);
  g.userData = { soulMat };
  return g;
}
