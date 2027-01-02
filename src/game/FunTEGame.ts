import * as THREE from 'three';
import {
  BLOCK_DEFS,
  BLOCK_ID,
  CHUNK_SIZE,
  HOTBAR_ORDER,
  MINIMAP_RANGE,
  WORLD_Y,
  getBlockDef,
} from '../constants/blocks';
import {
  playArrowSound,
  playBreakSound,
  playCraftSound,
  playCreeperHissSound,
  playEggSound,
  playExplosionSound,
  playHurtSound,
  playJumpSound,
  playMobBonkSound,
  playPlaceSound,
  toggleSoundMuted,
} from '../utils/sound';
import { BlockTextureBundle, createBlockTextures } from '../utils/textures';
import { AnimalSpawn, MonsterSpawn, VoxelWorld, chunkKey, worldToChunk } from '../world/voxelWorld';
import {
  PLAYER_CHARACTERS,
  PlayerCharacterId,
  createArrowModel,
  createBlazeModel,
  createCatModel,
  createCaveSpiderModel,
  createChickenModel,
  createCowModel,
  createCreeperModel,
  createDogModel,
  createEggModel,
  createEnderDragonModel,
  createEndermanModel,
  createIronGolemModel,
  createPandaModel,
  createPigModel,
  createPlayerModel,
  createSheepModel,
  createSkeletonModel,
  createSpiderModel,
  createVillagerModel,
  createWardenModel,
  createZombieModel,
} from './models3d';

interface Animal3D {
  kind: AnimalSpawn['kind'];
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vy: number;
  yaw: number;
  speed: number;
  hp: number;
  maxHp: number;
  soundText: string;
  isIdle: boolean;
  nextDecisionAt: number;
  nextEggAt: number;
}

interface Villager3D {
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vy: number;
  yaw: number;
  hp: number;
  isIdle: boolean;
  nextDecisionAt: number;
}

interface IronGolem3D {
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vy: number;
  yaw: number;
  hp: number;
  maxHp: number;
  active: boolean;
  respawnAt: number;
  angryAtPlayerUntil: number;
  nextAttackAt: number;
  nextDecisionAt: number;
}

interface Egg3D {
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vy: number;
}

interface Monster3D {
  kind: MonsterSpawn['kind'];
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vy: number;
  yaw: number;
  hp: number;
  maxHp: number;
  homeX: number;
  homeY: number;
  homeZ: number;
  active: boolean;
  respawnAt: number;
  nextDecisionAt: number;
  nextAttackAt: number;
  fuseTimer: number;
  nextBurnTickAt: number;
  provokedUntil: number;
  nextTeleportAt: number;
  underground: boolean;
}

interface EnderDragon3D {
  mesh: THREE.Group;
  active: boolean;
  hp: number;
  maxHp: number;
  angle: number;
  swoopPhase: number;
  x: number;
  y: number;
  z: number;
  nextAttackAt: number;
}

interface Arrow3D {
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  isFireball?: boolean;
}

interface Particle3D {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

interface Coord {
  x: number;
  y: number;
  z: number;
}

type CameraMode = 'back' | 'side' | 'first';
type PickaxeTier = 0 | 1 | 2 | 3 | 4; // 0: El, 1: Tahta, 2: Taş, 3: Demir, 4: Elmas Kazma
type SwordTier = 'none' | 'wood' | 'stone' | 'iron' | 'gold' | 'diamond';

const MAX_REACH = 6.5;
const MAX_HP = 10;
const MAX_HUNGER = 10;
const MAX_OXYGEN = 10;
const DRAGON_RESPAWN_MS = 90 * 60 * 1000; // 1.5 saat (1-2 saat arası yeniden doğma)

export class FunTEGame {
  private readonly container: HTMLElement;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private world: VoxelWorld;
  private static readonly RENDER_RADIUS = 2;

  private overworld!: VoxelWorld;
  private netherWorld!: VoxelWorld;
  private endWorld!: VoxelWorld;
  private dimension: 'overworld' | 'nether' | 'end' = 'overworld';
  private overworldReturnPos = { x: 0.5, y: 15, z: 0.5 };
  private portalCooldownUntil = 0;
  private readonly textures: BlockTextureBundle;

  private readonly unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly torchGeo = new THREE.BoxGeometry(0.22, 0.72, 0.22);
  private readonly bambooGeo = new THREE.BoxGeometry(0.15, 1, 0.15);
  private readonly bedGeo = new THREE.BoxGeometry(1, 0.56, 1);
  private readonly saplingGeo = new THREE.BoxGeometry(0.42, 0.72, 0.42);
  private readonly dragonEggGeo = new THREE.BoxGeometry(0.68, 0.88, 0.68);
  private readonly pendingSaplings: Array<{ x: number; y: number; z: number; growAt: number }> = [];
  private dragonEggUnclaimed = false;
  private readonly dragonEggPos = { x: 6, y: 14, z: 3 };
  private dragonRespawnAt = 0;
  private readonly chunkMeshes = new Map<
    string,
    { group: THREE.Group; meshes: THREE.InstancedMesh[]; coords: Map<THREE.InstancedMesh, Coord[]> }
  >();
  private readonly activeTorchLights: THREE.PointLight[] = [];
  private lastTorchUpdateAt = 0;
  private readonly cursorMesh: THREE.LineSegments;
  private readonly cursorMat = new THREE.LineBasicMaterial({ color: 0x22c55e });

  private readonly hemiLight: THREE.HemisphereLight;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly sunGroup = new THREE.Group();
  private readonly moonGroup = new THREE.Group();
  private readonly stars: THREE.Points;
  private readonly clouds: THREE.Mesh[] = [];
  private readonly rainGroup = new THREE.Group();
  private readonly rainDrops: THREE.Mesh[] = [];
  private rainDropMat!: THREE.MeshBasicMaterial;

  private steveMesh: THREE.Group;
  private selectedChar: PlayerCharacterId = 'steve';
  private selectedVersion: 'v3.0' | 'v2.0' | 'v1.0' = 'v3.0';
  private playerX = 0.5;
  private playerY = 15;
  private playerZ = 0.5;
  private playerVy = 0;
  private playerOnGround = false;
  private jumpsUsed = 0;
  private isFlying = false;
  private lastSpaceTapAt = 0;
  private walkPhase = 0;
  private armSwingUntil = 0;
  private camYaw = Math.PI;
  private camPitch = 0.14;
  private camMode: CameraMode = 'back';

  private hp = MAX_HP;
  private hunger = MAX_HUNGER;
  private hungerDrainAcc = 0;
  private oxygen = MAX_OXYGEN;
  private oxygenDrainAcc = 0;
  private drownTickAcc = 0;
  private inWater = false;
  private headUnderwater = false;
  private swimTilt = 0;
  private lastSplashAt = 0;
  private enderDragon: EnderDragon3D | null = null;
  private pickaxeTier: PickaxeTier = 0;
  private unlockedPickaxeTier: PickaxeTier = 0;
  private activeSword: SwordTier = 'none';
  private unlockedWoodSword = false;
  private unlockedStoneSword = false;
  private unlockedIronSword = false;
  private unlockedGoldSword = false;
  private unlockedDiamondSword = false;
  private hasSledgehammer = false;
  private craftPad: number[] = [];
  private isHardcore = false;
  private isCreative = false;
  private isSecretGodMode = false;
  private isDead = false;
  private invulnerableUntil = 0;

  private get isImmortal(): boolean {
    return this.isCreative || this.isSecretGodMode;
  }

  private readonly animals: Animal3D[] = [];
  private readonly villagers: Villager3D[] = [];
  private golem: IronGolem3D | null = null;
  private readonly eggs: Egg3D[] = [];
  private readonly monsters: Monster3D[] = [];
  private readonly arrows: Arrow3D[] = [];
  private readonly particles: Particle3D[] = [];

  private readonly inventory = new Map<number, number>();
  private readonly chestStorage = new Map<number, number>();
  private hotbarBlocks: number[] = [...HOTBAR_ORDER];
  private selectedHotbarIdx = 0;
  private placeMode = false;
  private isPlaying = false;
  private modalOpen = false;
  private externalAppPaused = false;
  private lang: 'tr' | 'en' | 'au' = 'tr';
  private eggsCollected = 0;
  private applesCollected = 0;
  private omeletsCollected = 0;

  private dayTime = 0.16;
  private isDaylight = true;
  private isRaining = false;
  private weatherState: 'clear' | 'rain' | 'snow' = 'clear';
  private weatherCountdown = 110;
  private season: 'summer' | 'winter' = 'summer';
  private minimapDirty = true;
  private lastMinimapAt = 0;
  private lastMinimapX = Number.NaN;
  private lastMinimapZ = Number.NaN;
  private readonly minimapBaseCanvas = document.createElement('canvas');

  private readonly keys = new Set<string>();
  private joyX = 0;
  private joyY = 0;
  private joyPointerId: number | null = null;
  private pointerDown = false;
  private pointerMoved = false;
  private pointerButton = 0;
  private pointerStartX = 0;
  private pointerStartY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private holdProgress = 0;
  private holdConsumed = false;
  private holdTargetKey = '';
  private lastMineParticleAt = 0;
  private mouseNdc = new THREE.Vector2(0, 0);
  private readonly raycaster = new THREE.Raycaster();

  // HUD Elemanları
  private readonly hudTop = document.getElementById('hud-top')!;
  private readonly hotbarWrap = document.getElementById('hotbar-wrap')!;
  private readonly hotbarEl = document.getElementById('hotbar')!;
  private readonly holdBarWrap = document.getElementById('hold-bar-wrap')!;
  private readonly holdBarLabel = document.getElementById('hold-bar-label')!;
  private readonly holdBarFill = document.getElementById('hold-bar-fill')!;
  private readonly selectedNameEl = document.getElementById('selected-name')!;
  private readonly menuOverlay = document.getElementById('menu-overlay')!;
  private readonly deathOverlay = document.getElementById('death-overlay')!;
  private readonly deathTitleEl = document.getElementById('death-title')!;
  private readonly deathReasonEl = document.getElementById('death-reason')!;
  private readonly victoryOverlay = document.getElementById('victory-overlay')!;
  private readonly victoryStatsEl = document.getElementById('victory-stats')!;
  private readonly btnVictoryMenu = document.getElementById('btn-victory-menu')!;
  private readonly btnVictoryContinue = document.getElementById('btn-victory-continue')!;
  private readonly craftModal = document.getElementById('craft-modal')!;
  private readonly craftTitleEl = document.getElementById('craft-title')!;
  private readonly craftListEl = document.getElementById('craft-list')!;
  private readonly chestModal = document.getElementById('chest-modal')!;
  private readonly chestTitleEl = document.getElementById('chest-title')!;
  private readonly chestListEl = document.getElementById('chest-list')!;
  private readonly crosshairEl = document.getElementById('crosshair')!;
  private readonly underwaterTintEl = document.getElementById('underwater-tint')!;
  private readonly toastEl = document.getElementById('toast')!;
  private readonly lootFeedEl = document.getElementById('loot-feed')!;
  private readonly chatWrapEl = document.getElementById('chat-wrap')!;
  private readonly chatMessagesEl = document.getElementById('chat-messages')!;
  private readonly chatFormEl = document.getElementById('chat-form') as HTMLFormElement;
  private readonly chatInputEl = document.getElementById('chat-input') as HTMLInputElement;
  private readonly btnChatClose = document.getElementById('btn-chat-close')!;
  private readonly btnChat = document.getElementById('btn-chat')!;
  private readonly brandEl = document.querySelector('.brand') as HTMLElement;

  private readonly statHeartsEl = document.getElementById('stat-hearts')!;
  private readonly statHungerEl = document.getElementById('stat-hunger')!;
  private readonly statOxygenEl = document.getElementById('stat-oxygen')!;
  private readonly dragonBarWrap = document.getElementById('dragon-bar-wrap')!;
  private readonly dragonBarLabel = document.getElementById('dragon-bar-label')!;
  private readonly dragonBarFill = document.getElementById('dragon-bar-fill')!;
  private readonly statToolEl = document.getElementById('stat-tool')!;
  private readonly statFoodEl = document.getElementById('stat-food')!;
  private readonly statEggsEl = document.getElementById('stat-eggs')!;
  private readonly statDiamondsEl = document.getElementById('stat-diamonds')!;
  private readonly statTimeEl = document.getElementById('stat-time')!;
  private readonly statWeatherEl = document.getElementById('stat-weather')!;

  private readonly btnMode = document.getElementById('btn-mode')!;
  private readonly btnCam = document.getElementById('btn-cam')!;
  private readonly btnCraft = document.getElementById('btn-craft')!;
  private readonly btnEat = document.getElementById('btn-eat')!;
  private readonly btnMap = document.getElementById('btn-map')!;
  private readonly btnSound = document.getElementById('btn-sound')!;
  private readonly minimapWrap = document.getElementById('minimap-wrap')!;
  private readonly minimapCanvas = document.getElementById('minimap') as HTMLCanvasElement;
  private readonly minimapCtx = this.minimapCanvas.getContext('2d')!;
  private readonly minimapLabel = document.getElementById('minimap-label')!;
  private readonly invModal = document.getElementById('inv-modal')!;
  private readonly invRecipesEl = document.getElementById('inv-recipes')!;
  private readonly invToolsEl = document.getElementById('inv-tools')!;
  private readonly invExtrasEl = document.getElementById('inv-extras')!;
  private readonly invOresEl = document.getElementById('inv-ores')!;
  private readonly invFoodEl = document.getElementById('inv-food')!;
  private readonly invBlocksEl = document.getElementById('inv-blocks')!;
  private readonly btnInvClose = document.getElementById('btn-inv-close')!;
  private readonly btnPlay = document.getElementById('btn-play')!;
  private readonly btnMenuAdminReq = document.getElementById('btn-menu-admin-req')!;
  private readonly btnSettings = document.getElementById('btn-settings')!;
  private readonly settingsModal = document.getElementById('settings-modal')!;
  private readonly btnSettingsClose = document.getElementById('btn-settings-close')!;
  private readonly btnSetLangTr = document.getElementById('btn-set-lang-tr')!;
  private readonly btnSetLangEn = document.getElementById('btn-set-lang-en')!;
  private readonly btnSetLangAu = document.getElementById('btn-set-lang-au')!;
  private readonly btnSetModeNormal = document.getElementById('btn-set-mode-normal')!;
  private readonly btnSetModeCreative = document.getElementById('btn-set-mode-creative')!;
  private readonly btnSetSound = document.getElementById('btn-set-sound')!;
  private readonly btnSetCam = document.getElementById('btn-set-cam')!;
  private readonly btnSetMap = document.getElementById('btn-set-map')!;
  private readonly btnSetMenu = document.getElementById('btn-set-menu')!;
  private readonly btnAdminRequest = document.getElementById('btn-admin-request')!;
  private readonly adminRequestBox = document.getElementById('admin-request-box')!;
  private readonly adminRequestSub = document.getElementById('admin-request-sub')!;
  private readonly adminRequestForm = document.getElementById('admin-request-form') as HTMLFormElement;
  private readonly adminRequestInput = document.getElementById('admin-request-input') as HTMLInputElement;
  private readonly adminRequestList = document.getElementById('admin-request-list')!;
  private readonly btnInstall = document.getElementById('btn-install')!;
  private readonly btnRespawn = document.getElementById('btn-respawn')!;
  private readonly btnLangTr = document.getElementById('btn-lang-tr')!;
  private readonly btnLangEn = document.getElementById('btn-lang-en')!;
  private readonly btnLangAu = document.getElementById('btn-lang-au')!;
  private readonly btnModeNormal = document.getElementById('btn-mode-normal')!;
  private readonly btnModeHardcore = document.getElementById('btn-mode-hardcore')!;
  private readonly btnModeCreative = document.getElementById('btn-mode-creative')!;
  private readonly seedInput = document.getElementById('seed-input') as HTMLInputElement;
  private readonly btnSeedRand = document.getElementById('btn-seed-rand')!;
  private readonly charPickerEl = document.getElementById('char-picker')!;
  private readonly settingsCharPickerEl = document.getElementById('settings-char-picker')!;
  private readonly btnCharPrev = document.getElementById('btn-char-prev')!;
  private readonly btnCharNext = document.getElementById('btn-char-next')!;
  private readonly versionSelectEl = document.getElementById('version-select') as HTMLSelectElement;
  private readonly settingsVersionSelectEl = document.getElementById('settings-version-select') as HTMLSelectElement;
  private readonly btnCraftClose = document.getElementById('btn-craft-close')!;
  private readonly btnChestClose = document.getElementById('btn-chest-close')!;

  private hotbarSlotEls: HTMLDivElement[] = [];
  private hotbarImgEls: HTMLImageElement[] = [];
  private hotbarCountEls: HTMLSpanElement[] = [];
  private toastTimer = 0;
  private deferredInstallPrompt: { prompt: () => Promise<void> } | null = null;
  private adminRequests: string[] = [];
  private chatOpen = false;

  private lastFrameTime = performance.now();
  private rafId = 0;
  private disposed = false;

  // Her kare bellek ayrımını önlemek için yeniden kullanılan yardımcı nesneler (60fps performans)
  private readonly _dummyObj = new THREE.Object3D();
  private readonly _tmpColor = new THREE.Color();
  private readonly _skyDayColor = new THREE.Color();
  private readonly _skySunsetColor = new THREE.Color(0xf97316);
  private readonly _skyNightColor = new THREE.Color(0x091124);
  private readonly _tmpDir = new THREE.Vector3();
  private readonly _tmpVec = new THREE.Vector3();
  private readonly _centerNdc = new THREE.Vector2(0, 0);
  private readonly _particleGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
  private chunkRevision = 0;
  private cachedMeshKey = '';
  private cachedNearbyMeshes: THREE.InstancedMesh[] = [];
  private lastHoverAt = 0;

  constructor(container: HTMLElement) {
    this.container = container;
    this.camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      240,
    );

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
    container.appendChild(this.renderer.domElement);

    this.textures = createBlockTextures();
    this.world = new VoxelWorld(this.seedInput.value);

    this.scene.background = new THREE.Color(0x7ec8ff);
    this.scene.fog = new THREE.Fog(0x7ec8ff, 22, 38);

    this.hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.9);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.05);
    this.scene.add(this.sunLight);

    for (let i = 0; i < 4; i++) {
      const torchLight = new THREE.PointLight(0xffb74d, 0, 13, 1.5);
      this.scene.add(torchLight);
      this.activeTorchLights.push(torchLight);
    }

    const sunCore = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 4.8, 4.8),
      new THREE.MeshBasicMaterial({ color: 0xfde047, fog: false }),
    );
    const sunHalo = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 6.2, 6.2),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.35, fog: false }),
    );
    this.sunGroup.add(sunCore, sunHalo);

    const moonCore = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 4.2, 4.2),
      new THREE.MeshBasicMaterial({ color: 0xf1f5f9, fog: false }),
    );
    const moonHalo = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 5.5, 5.5),
      new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.3, fog: false }),
    );
    this.moonGroup.add(moonCore, moonHalo);

    this.scene.add(this.sunGroup, this.moonGroup);
    this.stars = this.createStars();
    this.scene.add(this.stars);
    this.createClouds();
    this.createRainDrops();

    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02));
    this.cursorMesh = new THREE.LineSegments(edges, this.cursorMat);
    this.cursorMesh.visible = false;
    this.scene.add(this.cursorMesh);

    this.steveMesh = createPlayerModel(this.selectedChar, true);
    this.scene.add(this.steveMesh);

    this.loadWorld(this.seedInput.value);
    this.buildHotbarUI();
    this.bindEvents();
    this.refreshHUD();

    this.rafId = requestAnimationFrame(this.loop);
  }

  private loadWorld(seedCode: string): void {
    // Eski varlıkları temizle
    this.clearAllChunkMeshes();
    this.clearTorchLights();
    for (const a of this.animals) this.scene.remove(a.mesh);
    this.animals.length = 0;
    for (const v of this.villagers) this.scene.remove(v.mesh);
    this.villagers.length = 0;
    if (this.golem) {
      this.scene.remove(this.golem.mesh);
      this.golem = null;
    }
    for (const e of this.eggs) this.scene.remove(e.mesh);
    this.eggs.length = 0;
    for (const m of this.monsters) this.scene.remove(m.mesh);
    this.monsters.length = 0;
    for (const ar of this.arrows) this.scene.remove(ar.mesh);
    this.arrows.length = 0;
    if (this.enderDragon) {
      this.scene.remove(this.enderDragon.mesh);
      this.enderDragon = null;
    }

    this.inventory.clear();
    this.chestStorage.clear();
    const trimmedSeed = seedCode.trim();
    this.isSecretGodMode = trimmedSeed === '1223';

    for (const def of BLOCK_DEFS) {
      this.inventory.set(def.id, this.isSecretGodMode && def.breakable ? 99 : def.initialCount);
      this.chestStorage.set(def.id, 0);
    }

    this.hp = MAX_HP;
    this.hunger = MAX_HUNGER;
    this.oxygen = MAX_OXYGEN;
    this.oxygenDrainAcc = 0;
    this.drownTickAcc = 0;
    this.inWater = false;
    this.headUnderwater = false;
    this.swimTilt = 0;
    this.underwaterTintEl.className = 'hidden';
    this.pendingSaplings.length = 0;
    this.dragonEggUnclaimed = false;
    this.dragonRespawnAt = 0;
    this.pickaxeTier = this.isSecretGodMode ? 4 : 0;
    this.unlockedPickaxeTier = this.isSecretGodMode ? 4 : 0;
    this.activeSword = this.isSecretGodMode ? 'diamond' : 'none';
    this.unlockedWoodSword = this.isSecretGodMode;
    this.unlockedStoneSword = this.isSecretGodMode;
    this.unlockedIronSword = this.isSecretGodMode;
    this.unlockedGoldSword = this.isSecretGodMode;
    this.unlockedDiamondSword = this.isSecretGodMode;
    this.hasSledgehammer = this.isSecretGodMode;
    this.craftPad = [];
    this.pointerDown = false;
    this.holdProgress = 0;
    this.holdConsumed = false;
    this.holdTargetKey = '';
    this.holdBarWrap.classList.add('hidden');
    this.lootFeedEl.innerHTML = '';
    this.chatMessagesEl.innerHTML = '';
    this.chatOpen = false;
    this.isFlying = false;
    this.jumpsUsed = 0;
    this.eggsCollected = this.isSecretGodMode ? 99 : 0;
    this.applesCollected = this.isSecretGodMode ? 99 : 0;
    this.omeletsCollected = this.isSecretGodMode ? 99 : 0;
    this.isDead = false;
    this.victoryOverlay.classList.add('hidden');
    this.dimension = 'overworld';
    this.portalCooldownUntil = 0;
    for (const c of this.clouds) c.visible = true;
    this.statWeatherEl.textContent = '🌤️ Açık';
    this.dayTime = 0.16;
    this.isRaining = false;
    this.weatherState = 'clear';
    this.weatherCountdown = 110 + Math.random() * 60;
    this.season = 'summer';
    this.applyPrecipitationVisuals();
    this.hotbarBlocks = [...HOTBAR_ORDER];
    this.minimapDirty = true;
    this.lastMinimapX = Number.NaN;
    this.lastMinimapZ = Number.NaN;

    this.overworld = new VoxelWorld(seedCode, 'overworld');
    this.netherWorld = new VoxelWorld(seedCode, 'nether');
    this.endWorld = new VoxelWorld(seedCode, 'end');
    this.world = this.overworld;

    this.playerX = this.world.spawnPos.x;
    this.playerY = this.world.spawnPos.y;
    this.playerZ = this.world.spawnPos.z;
    this.playerVy = 0;
    this.jumpsUsed = 0;
    this.isFlying = false;
    this.steveMesh.position.set(this.playerX, this.playerY, this.playerZ);

    this.syncChunks(25);
    this.updateNearestTorchLights(true);

    this.spawnAnimals();
    this.spawnVillagersAndGolem();
    this.spawnMonsters();
    this.initEnderDragon();
    this.buildHotbarUI();
    this.refreshHUD();
  }

  private createStars(): THREE.Points {
    const positions: number[] = [];
    for (let i = 0; i < 240; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.45;
      const r = 92;
      positions.push(
        r * Math.sin(phi) * Math.cos(theta),
        14 + r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.85,
      transparent: true,
      opacity: 0,
      fog: false,
    });
    return new THREE.Points(geo, mat);
  }

  private createClouds(): void {
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 16; i++) {
      const cloud = new THREE.Mesh(new THREE.BoxGeometry(6 + (i % 3) * 2, 1.1, 3.6), cloudMat);
      cloud.position.set(((i * 23) % 104) - 52, 25 + (i % 2) * 1.5, ((i * 31) % 104) - 52);
      this.clouds.push(cloud);
      this.scene.add(cloud);
    }
  }

  private createRainDrops(): void {
    const geo = new THREE.BoxGeometry(0.05, 0.75, 0.05);
    const mat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72 });
    this.rainDropMat = mat;
    for (let i = 0; i < 100; i++) {
      const drop = new THREE.Mesh(geo, mat);
      drop.position.set(
        (Math.random() - 0.5) * 32,
        14 + Math.random() * 14,
        (Math.random() - 0.5) * 32,
      );
      this.rainDrops.push(drop);
      this.rainGroup.add(drop);
    }
    this.rainGroup.visible = false;
    this.scene.add(this.rainGroup);
  }

  private applyPrecipitationVisuals(): void {
    if (this.dimension !== 'overworld' || this.weatherState === 'clear') {
      this.rainGroup.visible = false;
      return;
    }
    this.rainGroup.visible = true;
    if (this.weatherState === 'snow') {
      this.rainDropMat.color.setHex(0xffffff);
      this.rainDropMat.opacity = 0.92;
      for (const drop of this.rainDrops) {
        drop.scale.set(3.4, 0.24, 3.4);
      }
    } else {
      this.rainDropMat.color.setHex(0xbae6fd);
      this.rainDropMat.opacity = 0.72;
      for (const drop of this.rainDrops) {
        drop.scale.set(1, 1, 1);
      }
    }
  }

  private disposeChunkMesh(key: string): void {
    const entry = this.chunkMeshes.get(key);
    if (!entry) return;
    this.scene.remove(entry.group);
    for (const mesh of entry.meshes) {
      mesh.dispose();
    }
    this.chunkMeshes.delete(key);
    this.chunkRevision++;
  }

  private clearAllChunkMeshes(): void {
    for (const key of Array.from(this.chunkMeshes.keys())) {
      this.disposeChunkMesh(key);
    }
  }

  private freezeChunkSurfaceWater(cx: number, cz: number, freeze: boolean): boolean {
    let changed = false;
    const baseX = cx * CHUNK_SIZE;
    const baseZ = cz * CHUNK_SIZE;
    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      const wx = baseX + lx;
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wz = baseZ + lz;
        if (freeze) {
          if (this.overworld.get(wx, 13, wz) === BLOCK_ID.WATER && this.overworld.get(wx, 14, wz) === BLOCK_ID.EMPTY) {
            this.overworld.set(wx, 13, wz, BLOCK_ID.ICE);
            changed = true;
          }
        } else {
          if (
            this.overworld.get(wx, 13, wz) === BLOCK_ID.ICE &&
            this.overworld.getBiomeAt(wx, wz) !== 'snow' &&
            this.overworld.get(wx, 12, wz) === BLOCK_ID.WATER
          ) {
            this.overworld.set(wx, 13, wz, BLOCK_ID.WATER);
            changed = true;
          }
        }
      }
    }
    return changed;
  }

  private setSeason(next: 'summer' | 'winter', silent = false): void {
    this.season = next;

    if (this.dimension === 'overworld') {
      for (const key of Array.from(this.chunkMeshes.keys())) {
        const [cxStr, czStr] = key.split(',');
        const cx = Number(cxStr);
        const cz = Number(czStr);
        if (this.freezeChunkSurfaceWater(cx, cz, next === 'winter')) {
          this.buildChunkMesh(cx, cz);
        }
      }
      this.minimapDirty = true;
      this.statWeatherEl.textContent =
        this.weatherState === 'snow'
          ? '🌨️ Kar & Kış'
          : this.weatherState === 'rain'
            ? '🌧️ Yağmurlu'
            : next === 'winter'
              ? '❄️ Kış'
              : '🌤️ Açık';
      if (!silent) {
        this.showToast(
          next === 'winter'
            ? '❄️ Kış geldi! Sular donup Buza dönüştü!'
            : '☀️ Yaz geldi! Buzlar eriyip tekrar su oldu!',
        );
      }
    }
  }

  private buildChunkMesh(cx: number, cz: number): void {
    const key = chunkKey(cx, cz);
    this.disposeChunkMesh(key);

    // Komşu chunk'ların sınır yüzeyi kontrolleri doğru olsun diye 3x3 chunk verisini hazırla
    const baseX = cx * CHUNK_SIZE;
    const baseZ = cz * CHUNK_SIZE;
    this.world.ensureChunksAround(baseX + CHUNK_SIZE * 0.5, baseZ + CHUNK_SIZE * 0.5, 1);
    if (this.dimension === 'overworld' && this.season === 'winter') {
      this.freezeChunkSurfaceWater(cx, cz, true);
    }

    const byBlock = new Map<number, Coord[]>();
    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      const wx = baseX + lx;
      for (let lz = 0; lz < CHUNK_SIZE; lz++) {
        const wz = baseZ + lz;
        for (let y = 0; y < WORLD_Y; y++) {
          const id = this.world.get(wx, y, wz);
          if (id === BLOCK_ID.EMPTY) continue;
          if (!this.world.isExposed(wx, y, wz)) continue;
          let list = byBlock.get(id);
          if (!list) {
            list = [];
            byBlock.set(id, list);
          }
          list.push({ x: wx, y, z: wz });
        }
      }
    }

    const group = new THREE.Group();
    const meshes: THREE.InstancedMesh[] = [];
    const coords = new Map<THREE.InstancedMesh, Coord[]>();
    const dummy = this._dummyObj;
    const chunkSphere = new THREE.Sphere(
      new THREE.Vector3(baseX + CHUNK_SIZE * 0.5, WORLD_Y * 0.5, baseZ + CHUNK_SIZE * 0.5),
      20,
    );

    for (const [blockId, list] of byBlock.entries()) {
      const mat = this.textures.materials.get(blockId);
      if (!mat || list.length === 0) continue;
      const geo =
        blockId === BLOCK_ID.TORCH
          ? this.torchGeo
          : blockId === BLOCK_ID.BAMBOO
            ? this.bambooGeo
            : blockId === BLOCK_ID.BED
              ? this.bedGeo
              : blockId === BLOCK_ID.SAPLING || blockId === BLOCK_ID.ROSE
                ? this.saplingGeo
                : blockId === BLOCK_ID.DRAGON_EGG
                  ? this.dragonEggGeo
                  : this.unitBoxGeo;
      const mesh = new THREE.InstancedMesh(geo, mat, list.length);
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        const yOff =
          blockId === BLOCK_ID.TORCH || blockId === BLOCK_ID.SAPLING || blockId === BLOCK_ID.ROSE
            ? 0.36
            : blockId === BLOCK_ID.BED
              ? 0.28
              : blockId === BLOCK_ID.DRAGON_EGG
                ? 0.44
                : 0.5;
        dummy.position.set(c.x + 0.5, c.y + yOff, c.z + 0.5);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.count = list.length;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = chunkSphere;
      mesh.frustumCulled = true;
      mesh.userData = { blockId };
      group.add(mesh);
      meshes.push(mesh);
      coords.set(mesh, list);
    }

    this.scene.add(group);
    this.chunkMeshes.set(key, { group, meshes, coords });
    this.chunkRevision++;
  }

  private rebuildChunkAndNeighbors(wx: number, wz: number): void {
    const cx = worldToChunk(wx);
    const cz = worldToChunk(wz);
    const lx = ((wx % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const lz = ((wz % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;

    const toRebuild = new Set<string>([`${cx},${cz}`]);
    if (lx === 0) toRebuild.add(`${cx - 1},${cz}`);
    if (lx === CHUNK_SIZE - 1) toRebuild.add(`${cx + 1},${cz}`);
    if (lz === 0) toRebuild.add(`${cx},${cz - 1}`);
    if (lz === CHUNK_SIZE - 1) toRebuild.add(`${cx},${cz + 1}`);

    for (const pair of toRebuild) {
      const [rcx, rcz] = pair.split(',').map(Number);
      if (this.chunkMeshes.has(chunkKey(rcx, rcz))) {
        this.buildChunkMesh(rcx, rcz);
      }
    }
  }

  private syncChunks(maxNewPerFrame = 4): void {
    const pcx = worldToChunk(Math.floor(this.playerX));
    const pcz = worldToChunk(Math.floor(this.playerZ));
    const r = FunTEGame.RENDER_RADIUS;
    const unloadR = r + 1;

    for (const key of Array.from(this.chunkMeshes.keys())) {
      const [cxStr, czStr] = key.split(',');
      const cx = Number(cxStr);
      const cz = Number(czStr);
      if (Math.abs(cx - pcx) > unloadR || Math.abs(cz - pcz) > unloadR) {
        this.disposeChunkMesh(key);
      }
    }

    const missing: Array<{ cx: number; cz: number; dist2: number }> = [];
    for (let cx = pcx - r; cx <= pcx + r; cx++) {
      for (let cz = pcz - r; cz <= pcz + r; cz++) {
        if (!this.chunkMeshes.has(chunkKey(cx, cz))) {
          const dx = cx - pcx;
          const dz = cz - pcz;
          missing.push({ cx, cz, dist2: dx * dx + dz * dz });
        }
      }
    }

    if (missing.length === 0) return;
    missing.sort((a, b) => a.dist2 - b.dist2);
    const count = Math.min(maxNewPerFrame, missing.length);
    for (let i = 0; i < count; i++) {
      this.buildChunkMesh(missing[i].cx, missing[i].cz);
    }
  }

  private collectNearbyBlockMeshes(): THREE.InstancedMesh[] {
    const pcx = worldToChunk(Math.floor(this.playerX));
    const pcz = worldToChunk(Math.floor(this.playerZ));
    const cacheKey = `${pcx},${pcz},${this.chunkRevision}`;
    if (this.cachedMeshKey === cacheKey) {
      return this.cachedNearbyMeshes;
    }
    const meshes: THREE.InstancedMesh[] = [];
    for (let cx = pcx - 1; cx <= pcx + 1; cx++) {
      for (let cz = pcz - 1; cz <= pcz + 1; cz++) {
        const entry = this.chunkMeshes.get(chunkKey(cx, cz));
        if (entry) {
          for (const m of entry.meshes) meshes.push(m);
        }
      }
    }
    this.cachedMeshKey = cacheKey;
    this.cachedNearbyMeshes = meshes;
    return meshes;
  }

  private getCoordForHit(instMesh: THREE.InstancedMesh, instanceId: number): Coord | undefined {
    const pcx = worldToChunk(Math.floor(this.playerX));
    const pcz = worldToChunk(Math.floor(this.playerZ));
    for (let cx = pcx - 1; cx <= pcx + 1; cx++) {
      for (let cz = pcz - 1; cz <= pcz + 1; cz++) {
        const entry = this.chunkMeshes.get(chunkKey(cx, cz));
        const list = entry?.coords.get(instMesh);
        if (list) return list[instanceId];
      }
    }
    return undefined;
  }

  private clearTorchLights(): void {
    for (const light of this.activeTorchLights) {
      light.intensity = 0;
    }
  }

  private registerTorchLight(wx: number, wy: number, wz: number): void {
    const key = chunkKey(worldToChunk(wx), worldToChunk(wz));
    let list = this.world.chunkTorches.get(key);
    if (!list) {
      list = [];
      this.world.chunkTorches.set(key, list);
    }
    list.push({ x: wx + 0.5, y: wy + 0.7, z: wz + 0.5 });
    this.updateNearestTorchLights(true);
  }

  private unregisterTorchLight(wx: number, wy: number, wz: number): void {
    const key = chunkKey(worldToChunk(wx), worldToChunk(wz));
    const list = this.world.chunkTorches.get(key);
    if (list) {
      const tx = wx + 0.5;
      const ty = wy + 0.7;
      const tz = wz + 0.5;
      const idx = list.findIndex((t) => Math.abs(t.x - tx) < 0.1 && Math.abs(t.y - ty) < 0.1 && Math.abs(t.z - tz) < 0.1);
      if (idx >= 0) list.splice(idx, 1);
    }
    this.updateNearestTorchLights(true);
  }

  private updateNearestTorchLights(force = false): void {
    const now = performance.now();
    if (!force && now - this.lastTorchUpdateAt < 350) return;
    this.lastTorchUpdateAt = now;

    const pcx = worldToChunk(Math.floor(this.playerX));
    const pcz = worldToChunk(Math.floor(this.playerZ));
    const candidates: Array<{ x: number; y: number; z: number; dist2: number }> = [];
    for (let cx = pcx - 1; cx <= pcx + 1; cx++) {
      for (let cz = pcz - 1; cz <= pcz + 1; cz++) {
        const list = this.world.chunkTorches.get(chunkKey(cx, cz));
        if (!list) continue;
        for (const t of list) {
          const dx = t.x - this.playerX;
          const dy = t.y - (this.playerY + 1);
          const dz = t.z - this.playerZ;
          const dist2 = dx * dx + dy * dy + dz * dz;
          if (dist2 <= 32 * 32) {
            candidates.push({ x: t.x, y: t.y, z: t.z, dist2 });
          }
        }
      }
    }

    candidates.sort((a, b) => a.dist2 - b.dist2);
    const maxLights = Math.min(this.activeTorchLights.length, candidates.length);
    for (let i = 0; i < this.activeTorchLights.length; i++) {
      const light = this.activeTorchLights[i];
      if (i < maxLights) {
        light.position.set(candidates[i].x, candidates[i].y, candidates[i].z);
        light.intensity = 4.2;
      } else {
        light.intensity = 0;
      }
    }
  }

  private spawnAnimals(): void {
    const meta: Record<AnimalSpawn['kind'], { speed: number; sound: string; factory: () => THREE.Group }> = {
      chicken: { speed: 0.36, sound: 'Gıt gıt! 🐔', factory: createChickenModel },
      cow: { speed: 0.28, sound: 'Möö! 🐄', factory: createCowModel },
      sheep: { speed: 0.30, sound: 'Mee! 🐑', factory: createSheepModel },
      pig: { speed: 0.30, sound: 'Oink! 🐷', factory: createPigModel },
      dog: { speed: 0.68, sound: 'Hav hav! 🐶', factory: createDogModel },
      cat: { speed: 0.45, sound: 'Miyav! 🐱', factory: createCatModel },
      panda: { speed: 0.26, sound: 'Mırıl mırıl! 🐼', factory: createPandaModel },
    };

    const now = performance.now();
    for (let i = 0; i < this.world.animalSpawns.length; i++) {
      const sp = this.world.animalSpawns[i];
      const info = meta[sp.kind];
      const mesh = info.factory();
      mesh.position.set(sp.x, sp.y, sp.z);
      mesh.visible = this.isPlaying;
      mesh.userData = { entityType: 'animal', index: i };
      this.scene.add(mesh);

      const animalHp = 10;
      this.animals.push({
        kind: sp.kind,
        mesh,
        x: sp.x,
        y: sp.y,
        z: sp.z,
        vy: 0,
        yaw: Math.random() * Math.PI * 2,
        speed: info.speed,
        hp: animalHp,
        maxHp: animalHp,
        soundText: info.sound,
        isIdle: i % 2 === 0,
        nextDecisionAt: now + 800 + i * 250,
        nextEggAt: now + 18000 + i * 3000,
      });
    }
  }

  private spawnVillagersAndGolem(): void {
    const now = performance.now();
    for (let i = 0; i < this.world.villagerSpawns.length; i++) {
      const sp = this.world.villagerSpawns[i];
      const mesh = createVillagerModel();
      mesh.position.set(sp.x, sp.y, sp.z);
      mesh.visible = this.isPlaying;
      mesh.userData = { entityType: 'villager', index: i };
      this.scene.add(mesh);
      this.villagers.push({
        mesh,
        x: sp.x,
        y: sp.y,
        z: sp.z,
        vy: 0,
        yaw: Math.random() * Math.PI * 2,
        hp: 4,
        isIdle: false,
        nextDecisionAt: now + 1200 + i * 400,
      });
    }

    const gMesh = createIronGolemModel();
    const gs = this.world.golemSpawn;
    gMesh.position.set(gs.x, gs.y, gs.z);
    gMesh.visible = this.isPlaying;
    gMesh.userData = { ...gMesh.userData, entityType: 'golem' };
    this.scene.add(gMesh);
    this.golem = {
      mesh: gMesh,
      x: gs.x,
      y: gs.y,
      z: gs.z,
      vy: 0,
      yaw: 0,
      hp: 10,
      maxHp: 10,
      active: true,
      respawnAt: 0,
      angryAtPlayerUntil: 0,
      nextAttackAt: 0,
      nextDecisionAt: now + 1500,
    };
  }

  private setPlayerCharacter(charId: PlayerCharacterId, showMsg = true): void {
    this.selectedChar = charId;
    const oldPos = this.steveMesh.position.clone();
    const oldRotY = this.steveMesh.rotation.y;
    const oldVis = this.steveMesh.visible;
    this.scene.remove(this.steveMesh);
    this.steveMesh = createPlayerModel(charId, true);
    this.steveMesh.position.copy(oldPos);
    this.steveMesh.rotation.y = oldRotY;
    this.steveMesh.visible = oldVis;
    this.scene.add(this.steveMesh);
    this.updateSteveHeldTool();

    for (const root of [this.charPickerEl, this.settingsCharPickerEl]) {
      root.querySelectorAll<HTMLButtonElement>('.char-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.char === charId);
      });
    }
    if (showMsg) {
      const meta = PLAYER_CHARACTERS.find((c) => c.id === charId);
      if (meta) {
        this.showToast(`${meta.emoji} Karakter seçildi: ${meta.name}!`);
      }
    }
  }

  private setGameVersion(ver: 'v3.0' | 'v2.0' | 'v1.0', notify = true): void {
    this.selectedVersion = ver;
    this.versionSelectEl.value = ver;
    this.settingsVersionSelectEl.value = ver;
    this.brandEl.textContent = ver === 'v3.0' ? 'Fun-Craft' : `Fun-Craft ${ver}`;
    if (notify) {
      this.showToast(`🎮 Oyun Sürümü seçildi: ${ver}`);
    }
  }

  private setChatOpen(open: boolean, focusInput = false): void {
    this.chatOpen = open;
    this.chatWrapEl.classList.toggle('hidden', !this.isPlaying || !this.chatOpen);
    if (open && focusInput) {
      this.chatInputEl.focus();
    } else if (!open) {
      this.chatInputEl.blur();
    }
  }

  private spawnMonsters(): void {
    const factories: Record<MonsterSpawn['kind'], () => THREE.Group> = {
      zombie: createZombieModel,
      skeleton: createSkeletonModel,
      spider: createSpiderModel,
      cave_spider: createCaveSpiderModel,
      creeper: createCreeperModel,
      enderman: createEndermanModel,
      blaze: createBlazeModel,
      warden: createWardenModel,
    };

    const now = performance.now();
    for (let i = 0; i < this.world.monsterSpawns.length; i++) {
      const sp = this.world.monsterSpawns[i];
      const mesh = factories[sp.kind]();
      mesh.position.set(sp.x, sp.y, sp.z);
      mesh.visible = this.isPlaying;
      mesh.userData = { ...mesh.userData, entityType: 'monster', index: i };
      this.scene.add(mesh);

      const maxHp =
        sp.kind === 'warden'
          ? 500
          : sp.kind === 'enderman'
            ? 14
            : sp.kind === 'blaze'
              ? 10
              : sp.kind === 'cave_spider'
                ? 6
                : 8;
      this.monsters.push({
        kind: sp.kind,
        mesh,
        x: sp.x,
        y: sp.y,
        z: sp.z,
        vy: 0,
        yaw: Math.random() * Math.PI * 2,
        hp: maxHp,
        maxHp,
        homeX: sp.x,
        homeY: sp.y,
        homeZ: sp.z,
        active: true,
        respawnAt: 0,
        nextDecisionAt: now + 900,
        nextAttackAt: now + 2000,
        fuseTimer: 0,
        nextBurnTickAt: now + 1000,
        provokedUntil: 0,
        nextTeleportAt: now + 3500 + Math.random() * 4000,
        underground: sp.y < 10,
      });
    }
  }

  private initEnderDragon(): void {
    const mesh = createEnderDragonModel();
    mesh.position.set(0, 20, -14);
    mesh.visible = this.dimension === 'end';
    this.scene.add(mesh);
    this.enderDragon = {
      mesh,
      active: true,
      hp: 100,
      maxHp: 100,
      angle: 0,
      swoopPhase: 0,
      x: 0,
      y: 20,
      z: -14,
      nextAttackAt: 0,
    };
    this.updateDragonBar();
  }

  private updateDragonBar(): void {
    if (!this.enderDragon || !this.enderDragon.active || this.dimension !== 'end' || !this.isPlaying) {
      this.dragonBarWrap.classList.add('hidden');
      return;
    }
    this.dragonBarWrap.classList.remove('hidden');
    this.dragonBarWrap.style.borderColor = '#a855f7';
    this.dragonBarLabel.textContent = '🐉 Ender Ejderhası';
    const pct = Math.max(0, Math.min(100, (this.enderDragon.hp / this.enderDragon.maxHp) * 100));
    this.dragonBarFill.style.width = `${pct}%`;
    this.dragonBarFill.style.background = 'linear-gradient(90deg, #9333ea, #e879f9)';
  }

  private buildHotbarUI(): void {
    this.hotbarEl.innerHTML = '';
    this.hotbarSlotEls = [];
    this.hotbarImgEls = [];
    this.hotbarCountEls = [];

    this.hotbarBlocks.forEach((blockId, idx) => {
      const slot = document.createElement('div');
      slot.className = 'hotbar-slot';

      const img = document.createElement('img');
      img.src = this.textures.iconDataUrls.get(blockId) ?? '';
      img.alt = getBlockDef(blockId)?.name ?? '';

      const count = document.createElement('span');
      count.className = 'slot-count';
      count.textContent = `${this.inventory.get(blockId) ?? 0}`;

      slot.append(img, count);
      slot.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedHotbarIdx = idx;
        this.refreshHUD();
      });

      this.hotbarEl.appendChild(slot);
      this.hotbarSlotEls.push(slot);
      this.hotbarImgEls.push(img);
      this.hotbarCountEls.push(count);
    });

    // Yan yana üç nokta kutucuğu (•••) — tüm eşyalar, yatak, çalışma masası, kılıçlar & madenler
    const moreBtn = document.createElement('button');
    moreBtn.id = 'btn-inv-more';
    moreBtn.className = 'hotbar-more-btn';
    moreBtn.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    moreBtn.title = 'Eşyalar, Kılıçlar, Yatak & Madenler (I)';
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      moreBtn.blur();
      this.openInventoryModal();
    });
    this.hotbarEl.appendChild(moreBtn);
  }

  private refreshHUD(): void {
    this.hotbarSlotEls.forEach((slot, idx) => {
      slot.classList.toggle('active', idx === this.selectedHotbarIdx);
      const id = this.hotbarBlocks[idx];
      const cnt = this.inventory.get(id) ?? 0;
      this.hotbarImgEls[idx].style.visibility = cnt > 0 ? 'visible' : 'hidden';
      this.hotbarCountEls[idx].textContent = cnt > 0 ? `${cnt}` : '';
    });

    const selectedId = this.hotbarBlocks[this.selectedHotbarIdx];
    const selectedCnt = this.inventory.get(selectedId) ?? 0;
    const zoneName = this.getCurrentBiomeName();
    this.selectedNameEl.textContent = `${zoneName} • ${
      selectedCnt > 0 ? (getBlockDef(selectedId)?.name ?? '') : 'Boş'
    }`;

    const fullHearts = Math.max(0, Math.min(MAX_HP, Math.ceil(this.hp)));
    this.statHeartsEl.textContent = this.isImmortal
      ? '💖'.repeat(MAX_HP) + ' ✨'
      : '❤️'.repeat(fullHearts) + '🖤'.repeat(MAX_HP - fullHearts);

    const fullHunger = Math.max(0, Math.min(MAX_HUNGER, Math.floor(this.hunger)));
    this.statHungerEl.textContent =
      '🍗'.repeat(fullHunger) + '🦴'.repeat(MAX_HUNGER - fullHunger);

    const showOxy = this.headUnderwater || this.oxygen < MAX_OXYGEN;
    this.statOxygenEl.classList.toggle('hidden', !showOxy);
    if (showOxy) {
      const fullOxy = Math.ceil(this.oxygen / 2);
      this.statOxygenEl.textContent =
        '🫧'.repeat(Math.max(0, fullOxy)) + '○'.repeat(Math.max(0, 5 - fullOxy));
    }
    this.updateDragonBar();

    const swordLabels: Record<SwordTier, string> = {
      none: '',
      wood: '⚔️ Tahta Kılıç',
      stone: '⚔️ Taş Kılıç',
      iron: '⚔️ Demir Kılıç',
      gold: '⚔️ Altın Kılıç',
      diamond: '⚔️ Elmas Kılıç',
    };
    const toolLabel = this.hasSledgehammer
      ? '🔨 Süper Balyoz'
      : this.activeSword !== 'none'
        ? swordLabels[this.activeSword]
        : this.pickaxeTier === 4
          ? '⛏️ Elmas Kazma'
          : this.pickaxeTier === 3
            ? '⛏️ Demir Kazma'
            : this.pickaxeTier === 2
              ? '⛏️ Taş Kazma'
              : this.pickaxeTier === 1
                ? '⛏️ Tahta Kazma'
                : '✋ El';
    this.statToolEl.textContent = toolLabel;
    this.updateSteveHeldTool();

    this.statFoodEl.textContent = `🍎 ${this.applesCollected + this.omeletsCollected}`;
    this.statEggsEl.textContent = `🥚 ${this.eggsCollected}`;
    this.statDiamondsEl.textContent = `💎 ${this.inventory.get(BLOCK_ID.DIAMOND_ORE) ?? 0}`;

    this.btnMode.textContent = this.placeMode
      ? this.lang === 'tr'
        ? '🧱 Blok Koy (F)'
        : '🧱 Place (F)'
      : this.lang === 'tr'
        ? '🔨 Kır / Savaş (F)'
        : '🔨 Break / Fight (F)';

    const camLabels: Record<CameraMode, string> = {
      back: this.lang === 'tr' ? '👁️ Arka Açı (V)' : '👁️ Back (V)',
      side: this.lang === 'tr' ? '👁️ Yan Açı (V)' : '👁️ Side (V)',
      first: this.lang === 'tr' ? '👁️ 1. Şahıs (V)' : '👁️ 1st Person (V)',
    };
    this.btnCam.textContent = camLabels[this.camMode];
    this.btnMap.textContent = '🗺️ Harita (M)';
    this.brandEl.textContent =
      this.selectedVersion === 'v3.0' ? 'Fun-Craft' : `Fun-Craft ${this.selectedVersion}`;
    this.minimapWrap.classList.toggle('hidden', !this.isPlaying);
    this.lootFeedEl.classList.toggle('hidden', !this.isPlaying);
    this.chatWrapEl.classList.toggle('hidden', !this.isPlaying || !this.chatOpen);
    this.crosshairEl.classList.toggle('hidden', !this.isPlaying || this.camMode !== 'first');
  }

  private updateSteveHeldTool(): void {
    const tools = this.steveMesh.userData.tools as
      | {
          woodenPickaxeMesh: THREE.Group;
          stonePickaxeMesh: THREE.Group;
          ironPickaxeMesh: THREE.Group;
          diamondPickaxeMesh: THREE.Group;
          woodSwordMesh: THREE.Group;
          stoneSwordMesh: THREE.Group;
          ironSwordMesh: THREE.Group;
          goldSwordMesh: THREE.Group;
          diamondSwordMesh: THREE.Group;
          sledgehammerMesh: THREE.Group;
        }
      | undefined;
    if (!tools) return;
    tools.sledgehammerMesh.visible = this.hasSledgehammer;
    const sw = this.hasSledgehammer ? 'none' : this.activeSword;
    tools.woodSwordMesh.visible = sw === 'wood';
    tools.stoneSwordMesh.visible = sw === 'stone';
    tools.ironSwordMesh.visible = sw === 'iron';
    tools.goldSwordMesh.visible = sw === 'gold';
    tools.diamondSwordMesh.visible = sw === 'diamond';
    const showPick = !this.hasSledgehammer && sw === 'none';
    tools.diamondPickaxeMesh.visible = showPick && this.pickaxeTier === 4;
    tools.ironPickaxeMesh.visible = showPick && this.pickaxeTier === 3;
    tools.stonePickaxeMesh.visible = showPick && this.pickaxeTier === 2;
    tools.woodenPickaxeMesh.visible = showPick && this.pickaxeTier === 1;
  }

  private getCurrentBiomeName(): string {
    if (this.dimension === 'nether') return '🔥 Nether';
    if (this.dimension === 'end') return '🌌 End';
    if (this.playerY < 10.5) return this.lang === 'au' ? '⛏️ Outback Mine' : this.lang === 'en' ? '⛏️ Mine' : '⛏️ Maden';
    const biome = this.world.getBiomeAt(Math.floor(this.playerX), Math.floor(this.playerZ));
    if (this.lang === 'au') {
      const namesAu: Record<string, string> = {
        sea: '🌊 Coral Sea',
        desert: '🏜️ Outback Desert',
        snow: '❄️ Snowy Peaks',
        pine: '🌲 Bush Pine',
        bamboo: '🎋 Bamboo Creek',
        meadow: '🌿 Bush Meadow',
      };
      return namesAu[biome] ?? '🌿 Bush Meadow';
    }
    if (this.lang === 'en') {
      const namesEn: Record<string, string> = {
        sea: '🌊 Sea',
        desert: '🏜️ Desert',
        snow: '❄️ Snow',
        pine: '🌲 Pine Forest',
        bamboo: '🎋 Bamboo Forest',
        meadow: '🌿 Meadow',
      };
      return namesEn[biome] ?? '🌿 Meadow';
    }
    const namesTr: Record<string, string> = {
      sea: '🌊 Deniz Bölgesi',
      desert: '🏜️ Çöl Bölgesi',
      snow: '❄️ Kar Bölgesi',
      pine: '🌲 Çam Bölgesi',
      bamboo: '🎋 Bambu Bölgesi',
      meadow: '🌿 Çayır',
    };
    return namesTr[biome] ?? '🌿 Çayır';
  }

  private canBreakWithCurrentTool(blockId: number): boolean {
    if (
      blockId === BLOCK_ID.BEDROCK ||
      blockId === BLOCK_ID.NETHER_PORTAL ||
      blockId === BLOCK_ID.END_PORTAL ||
      blockId === BLOCK_ID.END_PORTAL_FRAME ||
      blockId === BLOCK_ID.END_PORTAL_FRAME_FILLED ||
      blockId === BLOCK_ID.WATER ||
      blockId === BLOCK_ID.LAVA
    ) {
      return false;
    }
    if (this.isImmortal || this.hasSledgehammer) return true;

    const activePick = this.activeSword === 'none' ? this.pickaxeTier : 0;
    if (
      blockId === BLOCK_ID.STONE ||
      blockId === BLOCK_ID.COAL_ORE ||
      blockId === BLOCK_ID.NETHERRACK ||
      blockId === BLOCK_ID.END_STONE ||
      blockId === BLOCK_ID.BRICK ||
      blockId === BLOCK_ID.CONCRETE ||
      blockId === BLOCK_ID.LANTERN
    ) {
      return activePick >= 1;
    }
    if (
      blockId === BLOCK_ID.IRON_ORE ||
      blockId === BLOCK_ID.COPPER_ORE ||
      blockId === BLOCK_ID.LAPIS_ORE ||
      blockId === BLOCK_ID.IRON_SHEET
    ) {
      return activePick >= 2;
    }
    if (
      blockId === BLOCK_ID.GOLD_ORE ||
      blockId === BLOCK_ID.DIAMOND_ORE ||
      blockId === BLOCK_ID.EMERALD_ORE ||
      blockId === BLOCK_ID.GOLD_BLOCK
    ) {
      return activePick >= 3;
    }
    if (blockId === BLOCK_ID.OBSIDIAN) {
      return activePick >= 4;
    }
    return true;
  }

  private switchDimension(now: number, targetDim: 'overworld' | 'nether' | 'end'): void {
    this.portalCooldownUntil = now + 3500;
    const prevDim = this.dimension;
    if (prevDim === 'overworld' && targetDim !== 'overworld') {
      this.overworldReturnPos = { x: this.playerX, y: this.playerY + 0.5, z: this.playerZ - 2.2 };
    }

    let leftWithoutEgg = false;
    if (prevDim === 'end' && targetDim !== 'end' && this.dragonEggUnclaimed) {
      this.endWorld.set(this.dragonEggPos.x, this.dragonEggPos.y, this.dragonEggPos.z, BLOCK_ID.EMPTY);
      this.dragonEggUnclaimed = false;
      leftWithoutEgg = true;
    }

    this.dimension = targetDim;
    this.world =
      targetDim === 'nether' ? this.netherWorld : targetDim === 'end' ? this.endWorld : this.overworld;
    this.minimapDirty = true;
    this.lastMinimapX = Number.NaN;
    this.lastMinimapZ = Number.NaN;

    this.clearAllChunkMeshes();
    this.clearTorchLights();
    for (const m of this.monsters) this.scene.remove(m.mesh);
    this.monsters.length = 0;
    for (const ar of this.arrows) this.scene.remove(ar.mesh);
    this.arrows.length = 0;
    for (const e of this.eggs) this.scene.remove(e.mesh);
    this.eggs.length = 0;

    const inOverworld = this.dimension === 'overworld';
    for (const a of this.animals) a.mesh.visible = inOverworld;
    for (const v of this.villagers) v.mesh.visible = inOverworld;
    if (this.golem) this.golem.mesh.visible = inOverworld;
    for (const c of this.clouds) c.visible = inOverworld;

    if (leftWithoutEgg) {
      this.respawnEnderDragon(false);
    } else if (
      this.enderDragon &&
      !this.enderDragon.active &&
      !this.dragonEggUnclaimed &&
      this.dragonRespawnAt > 0 &&
      Date.now() >= this.dragonRespawnAt
    ) {
      this.respawnEnderDragon(false);
    }

    if (this.enderDragon) {
      this.enderDragon.mesh.visible = this.dimension === 'end' && this.enderDragon.active;
    }

    if (targetDim === 'nether') {
      this.rainGroup.visible = false;
      this.playerX = this.netherWorld.spawnPos.x;
      this.playerY = this.netherWorld.spawnPos.y;
      this.playerZ = this.netherWorld.spawnPos.z;
      this.showToast('🔥 NADİR NETHER PORTALI! Nether dünyasına geçtin!');
    } else if (targetDim === 'end') {
      this.rainGroup.visible = false;
      this.playerX = this.endWorld.spawnPos.x;
      this.playerY = this.endWorld.spawnPos.y;
      this.playerZ = this.endWorld.spawnPos.z;
      this.showToast(
        this.enderDragon?.active
          ? '🌌 END PORTALI! Gizemli End dünyasına geçtin!'
          : '🌌 End dünyasına döndün! Ejderha daha sonra yeniden doğacak.',
      );
    } else {
      this.playerX = this.overworldReturnPos.x;
      this.playerY = this.overworldReturnPos.y;
      this.playerZ = this.overworldReturnPos.z;
      this.applyPrecipitationVisuals();
      this.statWeatherEl.textContent =
        this.weatherState === 'snow'
          ? '🌨️ Kar & Kış'
          : this.weatherState === 'rain'
            ? '🌧️ Yağmurlu'
            : '🌤️ Açık';
      this.showToast(
        leftWithoutEgg
          ? '🐉 Ejderha Yumurtasını almadan gittin! Ender Ejderhası End’de tekrar doğdu!'
          : '🌿 Ana dünyaya geri döndün!',
      );
    }
    this.playerVy = 0;
    this.jumpsUsed = 0;
    this.isFlying = false;
    this.syncChunks(25);
    this.updateNearestTorchLights(true);
    this.spawnMonsters();
    playCraftSound();
    this.refreshHUD();
  }

  private startGame(): void {
    (document.activeElement as HTMLElement | null)?.blur();
    this.loadWorld(this.seedInput.value);
    this.isPlaying = true;
    this.camYaw = Math.PI;
    this.camPitch = 0.14;
    this.setChatOpen(false);
    this.menuOverlay.classList.add('hidden');
    this.hudTop.classList.remove('hidden');
    this.hotbarWrap.classList.remove('hidden');
    this.minimapWrap.classList.remove('hidden');
    this.refreshHUD();
    this.renderMinimap();
    this.showToast(
      this.isSecretGodMode
        ? '👑 1223 AKTİF! Ölümsüzsün, 2×Space ile Uçabilir ve Hayvanları Tekte Yenebilirsin!'
        : this.isCreative
          ? '✨ YARATICILIK MODU! Ölümsüzsün ve 2×Space ile Uçabilirsin!'
          : this.isHardcore
            ? '💀 HARDCORE BAŞLADI! Ölürsen yeniden doğamazsın! Önce ağaçtan Odun kır!'
            : '🌿 Geniş dünyada hoş geldin! Ağaçtan odun kır veya ••• ile tariflere bak!',
    );
  }

  private respawnPlayer(): void {
    (document.activeElement as HTMLElement | null)?.blur();
    if (this.isHardcore) {
      this.deathOverlay.classList.add('hidden');
      this.hudTop.classList.add('hidden');
      this.hotbarWrap.classList.add('hidden');
      this.minimapWrap.classList.add('hidden');
      this.lootFeedEl.classList.add('hidden');
      this.chatWrapEl.classList.add('hidden');
      this.settingsModal.classList.add('hidden');
      this.isPlaying = false;
      this.menuOverlay.classList.remove('hidden');
      this.loadWorld(`HARDCORE-${Math.floor(100 + Math.random() * 900)}`);
      return;
    }
    this.isDead = false;
    this.pointerDown = false;
    this.holdProgress = 0;
    this.holdConsumed = false;
    this.holdTargetKey = '';
    this.holdBarWrap.classList.add('hidden');
    this.lootFeedEl.innerHTML = '';
    this.chatMessagesEl.innerHTML = '';
    this.chatOpen = false;
    this.isFlying = false;
    this.jumpsUsed = 0;
    this.hp = MAX_HP;
    this.hunger = MAX_HUNGER;
    this.oxygen = MAX_OXYGEN;
    this.oxygenDrainAcc = 0;
    this.drownTickAcc = 0;
    this.inWater = false;
    this.headUnderwater = false;
    this.swimTilt = 0;
    this.underwaterTintEl.className = 'hidden';

    const cameFromOtherDim = this.dimension !== 'overworld';
    this.dimension = 'overworld';
    this.world = this.overworld;
    this.portalCooldownUntil = performance.now() + 2500;
    this.playerX = this.overworld.spawnPos.x;
    this.playerY = this.overworld.spawnPos.y;
    this.playerZ = this.overworld.spawnPos.z;
    this.playerVy = 0;
    this.jumpsUsed = 0;
    this.isFlying = false;
    this.minimapDirty = true;
    this.lastMinimapX = Number.NaN;
    this.lastMinimapZ = Number.NaN;

    if (cameFromOtherDim) {
      this.clearAllChunkMeshes();
      this.clearTorchLights();
      for (const m of this.monsters) this.scene.remove(m.mesh);
      this.monsters.length = 0;
      for (const ar of this.arrows) this.scene.remove(ar.mesh);
      this.arrows.length = 0;
      for (const e of this.eggs) this.scene.remove(e.mesh);
      this.eggs.length = 0;
      for (const a of this.animals) a.mesh.visible = true;
      for (const v of this.villagers) v.mesh.visible = true;
      if (this.golem) this.golem.mesh.visible = this.golem.active;
      for (const c of this.clouds) c.visible = true;
      if (this.enderDragon) this.enderDragon.mesh.visible = false;
      this.applyPrecipitationVisuals();
      this.statWeatherEl.textContent =
        this.weatherState === 'snow'
          ? '🌨️ Kar & Kış'
          : this.weatherState === 'rain'
            ? '🌧️ Yağmurlu'
            : '🌤️ Açık';
      this.syncChunks(25);
      this.updateNearestTorchLights(true);
      this.spawnMonsters();
    } else {
      this.syncChunks(25);
      this.updateNearestTorchLights(true);
    }

    this.invulnerableUntil = performance.now() + 2500;
    this.deathOverlay.classList.add('hidden');
    this.refreshHUD();
    this.renderMinimap();
    this.showToast('🌿 Ana dünyada yeniden doğdun!');
  }

  private damagePlayer(amount: number, reason: string, silentHurt = false): void {
    if (this.isImmortal || this.isDead || !this.isPlaying || performance.now() < this.invulnerableUntil) return;
    this.invulnerableUntil = performance.now() + 850;
    const dmg = this.isHardcore ? amount + 1 : amount;
    this.hp = Math.max(0, this.hp - dmg);
    if (!silentHurt) {
      playHurtSound();
    }
    this.refreshHUD();

    if (this.hp <= 0) {
      this.isDead = true;
      this.pointerDown = false;
      this.holdProgress = 0;
      this.holdTargetKey = '';
      this.holdBarWrap.classList.add('hidden');
      this.deathTitleEl.textContent = this.isHardcore ? '💀 HARDCORE BİTTİ!' : '💀 ÖLDÜN!';
      this.deathReasonEl.textContent = this.isHardcore
        ? `${reason} Hardcore modda yeniden doğulamazsın!`
        : reason;
      this.btnRespawn.textContent = this.isHardcore ? '🌍 Yeni Dünya Başlat' : '🔄 Yeniden Doğ';
      this.deathOverlay.classList.remove('hidden');
    } else {
      this.showToast(`${reason} (-${dmg} ❤️)`);
    }
  }

  private eatFood(): void {
    if (this.hunger >= MAX_HUNGER && this.hp >= MAX_HP) {
      this.showToast('Karnın da canın da tamamen dolu!');
      return;
    }
    if (this.omeletsCollected > 0) {
      this.omeletsCollected -= 1;
      this.hunger = Math.min(MAX_HUNGER, this.hunger + 4);
      this.hp = Math.min(MAX_HP, this.hp + 4);
      playEggSound();
      this.refreshHUD();
      this.showToast('🍳 Omlet yedin! (+4 ❤️ ve +4 🍗)');
      return;
    }
    if (this.applesCollected > 0) {
      this.applesCollected -= 1;
      this.hunger = Math.min(MAX_HUNGER, this.hunger + 2);
      this.hp = Math.min(MAX_HP, this.hp + 2);
      playEggSound();
      this.refreshHUD();
      this.showToast('🍎 Elma yedin! (+2 ❤️ ve +2 🍗)');
      return;
    }
    if (this.eggsCollected > 0) {
      this.eggsCollected -= 1;
      this.hunger = Math.min(MAX_HUNGER, this.hunger + 2);
      this.hp = Math.min(MAX_HP, this.hp + 1);
      playEggSound();
      this.refreshHUD();
      this.showToast('🥚 Yumurta yedin! (+1 ❤️ ve +2 🍗)');
      return;
    }
    this.showToast('Yemeğin yok! Ağaç yaprağından Elma veya tavuktan Yumurta topla!');
  }

  private openCraftingModal(atTable: boolean): void {
    this.modalOpen = true;
    this.chestModal.classList.add('hidden');
    this.invModal.classList.add('hidden');
    this.settingsModal.classList.add('hidden');
    this.craftModal.classList.remove('hidden');
    this.craftTitleEl.textContent = atTable
      ? '⚒️ Çalışma Masası (9 Blokluk Üretim Alanı)'
      : '⚒️ 9 Blokluk Üretim Alanı';
    this.renderCraftGrid(atTable);
  }

  private evaluateCraftPad(): { label: string; apply: () => void } | null {
    const n = this.craftPad.length;
    if (n === 0) return null;

    const countOf = (id: number) => this.craftPad.filter((x) => x === id).length;
    const hasWood = countOf(BLOCK_ID.WOOD) > 0;
    const hasPlanks = countOf(BLOCK_ID.PLANKS) > 0;
    const hasStoneOrConcrete = countOf(BLOCK_ID.STONE) + countOf(BLOCK_ID.CONCRETE) > 0;
    const hasSand = countOf(BLOCK_ID.SAND) > 0;
    const hasDiamond = countOf(BLOCK_ID.DIAMOND_ORE) > 0;
    const hasBlazeRod = countOf(BLOCK_ID.BLAZE_ROD) > 0;
    const hasEnderPearl = countOf(BLOCK_ID.ENDER_PEARL) > 0;

    if (n === 1) {
      if (hasWood) {
        return {
          label: '🪵 4 Tahta Blok',
          apply: () => this.addInv(BLOCK_ID.PLANKS, 4),
        };
      }
      if (countOf(BLOCK_ID.BAMBOO) === 1) {
        return {
          label: '🍬 1 Şeker (Bambu)',
          apply: () => this.addInv(BLOCK_ID.SUGAR, 1),
        };
      }
      if (hasStoneOrConcrete) {
        return {
          label: '🔩 2 Demir Sac',
          apply: () => this.addInv(BLOCK_ID.IRON_SHEET, 2),
        };
      }
      return {
        label: '🔥 2 Meşale',
        apply: () => this.addInv(BLOCK_ID.TORCH, 2),
      };
    }

    // 2 blok koyunca ona özgü üretim!
    if (n === 2) {
      if (countOf(BLOCK_ID.SUGAR) === 2) {
        return {
          label: '📄 1 Kağıt (2 Şeker)',
          apply: () => this.addInv(BLOCK_ID.PAPER, 1),
        };
      }
      if (hasBlazeRod && hasEnderPearl) {
        return {
          label: '👁️ 2 End Gözü (Blaze + İnci)',
          apply: () => {
            this.addInv(BLOCK_ID.EYE_OF_ENDER, 2);
            const idx = this.hotbarBlocks.indexOf(BLOCK_ID.EYE_OF_ENDER);
            if (idx >= 0) {
              this.selectedHotbarIdx = idx;
            } else {
              this.hotbarBlocks[this.selectedHotbarIdx] = BLOCK_ID.EYE_OF_ENDER;
              this.buildHotbarUI();
            }
          },
        };
      }
      if (hasPlanks && hasDiamond) {
        return {
          label: '⚔️ Elmas Kılıç',
          apply: () => {
            this.unlockedDiamondSword = true;
            this.activeSword = 'diamond';
            this.hasSledgehammer = false;
          },
        };
      }
      if (hasPlanks && countOf(BLOCK_ID.GOLD_ORE) > 0) {
        return {
          label: '⚔️ Altın Kılıç',
          apply: () => {
            this.unlockedGoldSword = true;
            this.activeSword = 'gold';
            this.hasSledgehammer = false;
          },
        };
      }
      if (hasPlanks && countOf(BLOCK_ID.IRON_ORE) + countOf(BLOCK_ID.IRON_INGOT) > 0) {
        return {
          label: '⚔️ Demir Kılıç',
          apply: () => {
            this.unlockedIronSword = true;
            this.activeSword = 'iron';
            this.hasSledgehammer = false;
          },
        };
      }
      if (hasPlanks && hasStoneOrConcrete) {
        return {
          label: '⚔️ Taş Kılıç',
          apply: () => {
            this.unlockedStoneSword = true;
            this.activeSword = 'stone';
            this.hasSledgehammer = false;
          },
        };
      }
      if (hasWood && hasPlanks) {
        return {
          label: '⚔️ Tahta Kılıç',
          apply: () => {
            this.unlockedWoodSword = true;
            this.activeSword = 'wood';
            this.hasSledgehammer = false;
          },
        };
      }
      if (countOf(BLOCK_ID.PLANKS) === 2) {
        return {
          label: '⛏️ Tahta Kazma',
          apply: () => {
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 1) as PickaxeTier;
            this.pickaxeTier = 1;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
          },
        };
      }
      if (countOf(BLOCK_ID.DIAMOND_ORE) === 2) {
        return {
          label: '⛏️ Elmas Kazma',
          apply: () => {
            this.unlockedPickaxeTier = 4;
            this.pickaxeTier = 4;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
          },
        };
      }
      if (hasSand && hasStoneOrConcrete) {
        return {
          label: '🧱 4 Beton Blok',
          apply: () => {
            this.addInv(BLOCK_ID.CONCRETE, 4);
            this.selectedHotbarIdx = HOTBAR_ORDER.indexOf(BLOCK_ID.CONCRETE);
          },
        };
      }
      if (
        countOf(BLOCK_ID.TORCH) > 0 &&
        countOf(BLOCK_ID.IRON_ORE) + countOf(BLOCK_ID.IRON_SHEET) + countOf(BLOCK_ID.IRON_INGOT) > 0
      ) {
        return {
          label: '🏮 Fener',
          apply: () => {
            this.addInv(BLOCK_ID.LANTERN, 1);
          },
        };
      }
      if (countOf(BLOCK_ID.GOLD_ORE) === 2) {
        return {
          label: '🟨 Altın Blok',
          apply: () => {
            this.addInv(BLOCK_ID.GOLD_BLOCK, 1);
          },
        };
      }
      return {
        label: '⛏️ Tahta Kazma (2 Blok Özel)',
        apply: () => {
          this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 1) as PickaxeTier;
          this.pickaxeTier = Math.max(this.pickaxeTier, 1) as PickaxeTier;
          this.activeSword = 'none';
        },
      };
    }

    if (n === 3) {
      if (countOf(BLOCK_ID.PLANKS) === 3) {
        return {
          label: '🛏️ Yatak',
          apply: () => {
            this.addInv(BLOCK_ID.BED, 1);
          },
        };
      }
      if (countOf(BLOCK_ID.WOOD) === 3) {
        return {
          label: '⚒️ Çalışma Masası (3 Kütük)',
          apply: () => {
            this.addInv(BLOCK_ID.CRAFTING_TABLE, 1);
            this.selectedHotbarIdx = HOTBAR_ORDER.indexOf(BLOCK_ID.CRAFTING_TABLE);
          },
        };
      }
      if (countOf(BLOCK_ID.DIAMOND_ORE) >= 2) {
        return {
          label: '⛏️ Elmas Kazma (Obsidyen kırar!)',
          apply: () => {
            this.unlockedPickaxeTier = 4;
            this.pickaxeTier = 4;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
          },
        };
      }
      if (countOf(BLOCK_ID.IRON_ORE) + countOf(BLOCK_ID.IRON_INGOT) >= 2) {
        return {
          label: '⛏️ Demir Kazma (Elmas/Altın kırar!)',
          apply: () => {
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 3) as PickaxeTier;
            this.pickaxeTier = Math.max(this.pickaxeTier, 3) as PickaxeTier;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
          },
        };
      }
      if (countOf(BLOCK_ID.STONE) >= 2 || countOf(BLOCK_ID.CONCRETE) >= 2) {
        return {
          label: '⛏️ Taş Kazma (Demir/Bakır kırar!)',
          apply: () => {
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 2) as PickaxeTier;
            this.pickaxeTier = Math.max(this.pickaxeTier, 2) as PickaxeTier;
            this.activeSword = 'none';
          },
        };
      }
      return {
        label: '⚔️ Demir Kılıç + 4 Tahta',
        apply: () => {
          this.unlockedIronSword = true;
          this.activeSword = 'iron';
          this.hasSledgehammer = false;
          this.addInv(BLOCK_ID.PLANKS, 4);
        },
      };
    }

    if (n === 4) {
      if (countOf(BLOCK_ID.PLANKS) === 4) {
        return {
          label: '📚 Kitaplık',
          apply: () => {
            this.addInv(BLOCK_ID.BOOKSHELF, 1);
          },
        };
      }
      return {
        label: '📦 Sandık + 2 Beton',
        apply: () => {
          this.addInv(BLOCK_ID.CHEST, 1);
          this.addInv(BLOCK_ID.CONCRETE, 2);
          this.selectedHotbarIdx = HOTBAR_ORDER.indexOf(BLOCK_ID.CHEST);
        },
      };
    }

    // 5 blok koyunca ayrı sürpriz eşya: Süper Balyoz!
    if (n === 5) {
      return {
        label: '🔨 Süper Balyoz (5 Blok Sürprizi!)',
        apply: () => {
          this.hasSledgehammer = true;
          this.activeSword = 'none';
          this.pickaxeTier = Math.max(this.pickaxeTier, 2) as PickaxeTier;
        },
      };
    }

    if (n === 9 && countOf(BLOCK_ID.PAPER) === 9) {
      return {
        label: '🗺️ Dünya Haritası (9 Kağıt)',
        apply: () => {
          this.addInv(BLOCK_ID.MAP, 1);
          this.minimapWrap.classList.remove('hidden');
          this.renderMinimap();
          this.showToast('🗺️ Harita eşyası üretildi! Sağ altta harita daima açık (M ile büyüt)!');
        },
      };
    }

    // 6-9 blok: Büyük Karışım Ödülü!
    return {
      label: n === 9 ? '👑 9 Blok Kral Paketi (Balyoz + Elmas Kılıç)' : '🎁 Süper Karışım (Elmas Kılıç + 4 Demir Sac)',
      apply: () => {
        this.unlockedDiamondSword = true;
        this.activeSword = 'diamond';
        if (n === 9) {
          this.hasSledgehammer = true;
          this.pickaxeTier = 3;
          this.addInv(BLOCK_ID.PLANKS, 4);
        } else {
          this.addInv(BLOCK_ID.IRON_SHEET, 4);
        }
      },
    };
  }

  private ensureBlockInHotbar(blockId: number): void {
    if (this.hotbarBlocks.includes(blockId)) return;
    const emptyIdx = this.hotbarBlocks.findIndex((id) => (this.inventory.get(id) ?? 0) <= 0);
    if (emptyIdx >= 0) {
      this.hotbarBlocks[emptyIdx] = blockId;
      if (this.hotbarImgEls[emptyIdx]) {
        this.hotbarImgEls[emptyIdx].src = this.textures.iconDataUrls.get(blockId) ?? '';
        this.hotbarImgEls[emptyIdx].alt = getBlockDef(blockId)?.name ?? '';
      }
    }
  }

  private showLootGain(label: string, colorHex: number, count = 1, iconUrl?: string): void {
    if (!this.isPlaying) return;
    const r = (colorHex >> 16) & 255;
    const g = (colorHex >> 8) & 255;
    const b = colorHex & 255;

    const pill = document.createElement('div');
    pill.className = 'loot-pill';
    pill.style.background = `linear-gradient(90deg, rgba(${r}, ${g}, ${b}, 0.34), rgba(15, 23, 42, 0.88))`;
    pill.style.borderColor = `rgba(${r}, ${g}, ${b}, 0.9)`;
    pill.style.boxShadow = `inset 4px 0 0 rgb(${r}, ${g}, ${b})`;

    if (iconUrl) {
      const img = document.createElement('img');
      img.src = iconUrl;
      img.alt = label;
      pill.appendChild(img);
    }
    const textSpan = document.createElement('span');
    textSpan.textContent = count > 1 ? `+${count} ${label} kazandın!` : `${label} kazandın!`;
    pill.appendChild(textSpan);

    this.lootFeedEl.appendChild(pill);
    while (this.lootFeedEl.children.length > 5) {
      this.lootFeedEl.removeChild(this.lootFeedEl.firstElementChild!);
    }
    window.setTimeout(() => pill.classList.add('loot-fade'), 3100);
    window.setTimeout(() => {
      if (pill.parentNode === this.lootFeedEl) {
        this.lootFeedEl.removeChild(pill);
      }
    }, 3600);
  }

  private addChatMessage(text: string, kind: 'system' | 'npc' | 'player' = 'system'): void {
    const line = document.createElement('div');
    line.className = `chat-line ${kind}`;
    line.textContent = text;
    this.chatMessagesEl.appendChild(line);
    while (this.chatMessagesEl.children.length > 24) {
      this.chatMessagesEl.removeChild(this.chatMessagesEl.firstElementChild!);
    }
    this.chatMessagesEl.scrollTop = this.chatMessagesEl.scrollHeight;
  }

  private handleChatSubmit(rawText: string): void {
    const text = rawText.trim();
    if (!text) return;
    const charMeta = PLAYER_CHARACTERS.find((c) => c.id === this.selectedChar) ?? PLAYER_CHARACTERS[0];
    this.addChatMessage(`${charMeta.emoji} ${charMeta.name}: ${text}`, 'player');

    const lower = text.toLowerCase();
    if (lower.startsWith('/')) {
      const [cmd, ...args] = lower.slice(1).split(/\s+/);
      if (cmd === 'yardım' || cmd === 'yardim' || cmd === 'help') {
        this.addChatMessage(
          '🎮 Komutlar: /gündüz, /gece, /yağmur, /kar, /açık, /ev, /warden, /maden, /yaratıcılık, /normal, /can, /ver elmas',
          'system',
        );
        return;
      }
      if (cmd === 'gündüz' || cmd === 'gunduz' || cmd === 'day') {
        this.dayTime = 0.18;
        this.addChatMessage('☀️ Zaman gündüz yapıldı!', 'system');
        return;
      }
      if (cmd === 'gece' || cmd === 'night') {
        this.dayTime = 0.72;
        this.addChatMessage('🌙 Zaman gece yapıldı!', 'system');
        return;
      }
      if (cmd === 'yağmur' || cmd === 'yagmur' || cmd === 'rain') {
        if (this.dimension === 'overworld') {
          this.weatherState = 'rain';
          this.season = 'summer';
          this.isRaining = true;
          this.weatherCountdown = 55;
          this.applyPrecipitationVisuals();
        }
        this.addChatMessage('🌧️ Yağmur başladı!', 'system');
        return;
      }
      if (cmd === 'kar' || cmd === 'snow') {
        if (this.dimension === 'overworld') {
          this.weatherState = 'snow';
          this.season = 'winter';
          this.isRaining = false;
          this.weatherCountdown = 55;
          this.applyPrecipitationVisuals();
        }
        this.addChatMessage('🌨️ Kar yağışı ve kış başladı!', 'system');
        return;
      }
      if (cmd === 'açık' || cmd === 'acik' || cmd === 'clear') {
        if (this.dimension === 'overworld') {
          this.weatherState = 'clear';
          this.season = 'summer';
          this.isRaining = false;
          this.weatherCountdown = 110;
          this.applyPrecipitationVisuals();
        }
        this.addChatMessage('🌤️ Hava açıldı!', 'system');
        return;
      }
      if (cmd === 'ev' || cmd === 'spawn') {
        this.playerX = this.world.spawnPos.x;
        this.playerY = this.world.spawnPos.y;
        this.playerZ = this.world.spawnPos.z;
        this.playerVy = 0;
        this.jumpsUsed = 0;
        this.renderMinimap();
        this.addChatMessage('🏠 Başlangıç noktasına ışınlandın!', 'system');
        return;
      }
      if (cmd === 'warden') {
        const w = this.monsters.find((m) => m.kind === 'warden');
        if (w && w.active) {
          this.addChatMessage(
            `🌑 Warden yeraltında X:${Math.floor(w.x)}, Z:${Math.floor(w.z)} konumunda! Yüzey giriş merdiveni: X:-15, Z:18.`,
            'system',
          );
        } else {
          this.addChatMessage('🌑 Warden şu an yenilmiş durumda, birazdan yeraltı odasında yeniden doğacak!', 'system');
        }
        return;
      }
      if (cmd === 'maden' || cmd === 'end') {
        this.addChatMessage(
          '⛏️ Maden girişi doğuda (X:20, Z:6)! Alt katta 12 gözlü End Portalı ve batıya giden Warden tüneli var.',
          'system',
        );
        return;
      }
      if (cmd === 'yaratıcılık' || cmd === 'yaraticilik' || cmd === 'creative') {
        this.isCreative = true;
        this.isHardcore = false;
        this.refreshHUD();
        this.addChatMessage('✨ Yaratıcılık modu açıldı (Ölümsüzsün)!', 'system');
        return;
      }
      if (cmd === 'normal' || cmd === 'hayatta' || cmd === 'survival') {
        this.isCreative = false;
        this.refreshHUD();
        this.addChatMessage('🌿 Normal hayatta kalma moduna geçildi!', 'system');
        return;
      }
      if (cmd === 'can' || cmd === 'heal') {
        if (this.isImmortal) {
          this.hp = MAX_HP;
          this.hunger = MAX_HUNGER;
          this.refreshHUD();
          this.addChatMessage(`💖 Can ve açlık tamamen dolduruldu! (❤️ ${this.hp}/${MAX_HP})`, 'system');
        } else {
          this.addChatMessage(`❤️ Can: ${this.hp}/${MAX_HP} • 🍗 Açlık: ${this.hunger}/${MAX_HUNGER}`, 'system');
        }
        return;
      }
      if (cmd === 'ver' || cmd === 'give') {
        if (!this.isImmortal) {
          this.addChatMessage('🔒 Eşya verme komutu Yaratıcılık modunda (/yaratıcılık) çalışır!', 'system');
          return;
        }
        const q = args.join(' ');
        const giveMap: Array<[string, number]> = [
          ['elmas', BLOCK_ID.DIAMOND_ORE],
          ['odun', BLOCK_ID.WOOD],
          ['taş', BLOCK_ID.STONE],
          ['tas', BLOCK_ID.STONE],
          ['toprak', BLOCK_ID.DIRT],
          ['obsidyen', BLOCK_ID.OBSIDIAN],
          ['meşale', BLOCK_ID.TORCH],
          ['mesale', BLOCK_ID.TORCH],
          ['göz', BLOCK_ID.EYE_OF_ENDER],
          ['goz', BLOCK_ID.EYE_OF_ENDER],
          ['bambu', BLOCK_ID.BAMBOO],
          ['altın', BLOCK_ID.GOLD_ORE],
          ['altin', BLOCK_ID.GOLD_ORE],
          ['demir', BLOCK_ID.IRON_ORE],
        ];
        const match = giveMap.find(([key]) => q.includes(key));
        if (match) {
          this.addInv(match[1], 16);
          this.refreshHUD();
          this.addChatMessage(`🎁 Çantana +16 ${getBlockDef(match[1])?.name ?? 'Eşya'} eklendi!`, 'system');
        } else {
          this.addChatMessage('❓ Örnek: /ver elmas, /ver odun, /ver taş, /ver obsidyen, /ver göz', 'system');
        }
        return;
      }
      this.addChatMessage('❓ Bilinmeyen komut! Komutları görmek için /yardım yaz.', 'system');
      return;
    }
  }

  private addInv(blockId: number, delta: number, silent = false): void {
    this.inventory.set(blockId, (this.inventory.get(blockId) ?? 0) + delta);
    if (delta > 0) {
      this.ensureBlockInHotbar(blockId);
      if (!silent && this.isPlaying) {
        const def = getBlockDef(blockId);
        if (def) {
          this.showLootGain(def.name, def.color, delta, this.textures.iconDataUrls.get(blockId));
        }
      }
    }
  }

  private returnCraftPadToBag(): void {
    for (const id of this.craftPad) {
      this.addInv(id, 1, true);
    }
    this.craftPad = [];
  }

  private renderCraftGrid(atTable: boolean): void {
    this.craftListEl.innerHTML = '';

    const box = document.createElement('div');
    box.className = 'craft-grid-box';

    const topRow = document.createElement('div');
    topRow.className = 'craft-grid-row';

    // 9'lu (3x3) blok koyma alanı
    const slotsEl = document.createElement('div');
    slotsEl.className = 'craft-slots';

    for (let i = 0; i < 9; i++) {
      const slot = document.createElement('div');
      slot.className = 'craft-slot';
      const bid = this.craftPad[i];
      if (bid !== undefined) {
        const img = document.createElement('img');
        img.src = this.textures.iconDataUrls.get(bid) ?? '';
        img.title = 'Geri almak için tıkla';
        slot.appendChild(img);
        slot.addEventListener('click', () => {
          this.craftPad.splice(i, 1);
          this.addInv(bid, 1, true);
          this.refreshHUD();
          this.renderCraftGrid(atTable);
        });
      }
      slotsEl.appendChild(slot);
    }

    const arrow = document.createElement('div');
    arrow.style.fontSize = '24px';
    arrow.style.fontWeight = '900';
    arrow.textContent = '➜';

    const preview = document.createElement('div');
    preview.className = 'craft-preview';

    const result = this.evaluateCraftPad();
    const resText = document.createElement('div');
    resText.style.fontWeight = '800';
    resText.style.fontSize = '14px';
    resText.style.color = '#fef08a';
    resText.textContent = result
      ? result.label
      : 'Blok seçip 9’lu alana koy (2 blok = özel, 5 blok = Balyoz!)';

    const craftBtn = document.createElement('button');
    craftBtn.className = 'craft-action';
    craftBtn.textContent = `✨ ÜRET (${this.craftPad.length}/9)`;
    craftBtn.disabled = !result;
    craftBtn.addEventListener('click', () => {
      if (!result) return;
      result.apply();
      if (/Kazma|Kılıç|Balyoz/.test(result.label)) {
        this.showLootGain(result.label, 0x38bdf8, 1);
      }
      this.craftPad = [];
      playCraftSound();
      this.refreshHUD();
      this.renderCraftGrid(atTable);
      this.showToast(`🎉 Üretildi: ${result.label}`);
    });

    preview.append(resText, craftBtn);
    topRow.append(slotsEl, arrow, preview);

    // Çantadaki bloklar (tıklayıp 9'lu alana koy)
    const bagTitle = document.createElement('div');
    bagTitle.style.fontSize = '12px';
    bagTitle.style.fontWeight = '700';
    bagTitle.style.marginBottom = '6px';
    bagTitle.textContent = 'Çantandan blok seçip çalışma alanına ekle:';

    const bagEl = document.createElement('div');
    bagEl.className = 'craft-bag';

    for (const def of BLOCK_DEFS) {
      const cnt = this.inventory.get(def.id) ?? 0;
      if (cnt <= 0) continue;
      const bBtn = document.createElement('button');
      bBtn.className = 'craft-bag-btn';
      const icon = document.createElement('img');
      icon.src = this.textures.iconDataUrls.get(def.id) ?? '';
      const lbl = document.createElement('span');
      lbl.textContent = `${def.name} (${cnt})`;
      bBtn.append(icon, lbl);
      bBtn.disabled = this.craftPad.length >= 9;
      bBtn.addEventListener('click', () => {
        if (this.craftPad.length >= 9) return;
        this.addInv(def.id, -1);
        this.craftPad.push(def.id);
        this.refreshHUD();
        this.renderCraftGrid(atTable);
      });
      bagEl.appendChild(bBtn);
    }

    if (bagEl.children.length === 0 && this.craftPad.length === 0) {
      bagEl.textContent = 'Çantan boş! Önce dünyadan odun, taş, toprak veya kum kır.';
    }

    box.append(topRow, bagTitle, bagEl);
    this.craftListEl.appendChild(box);
    const guideEl = document.createElement('div');
    this.renderRecipeGuide(guideEl, 'craft', atTable);
    this.craftListEl.appendChild(guideEl);
  }

  private renderRecipeGuide(container: HTMLElement, mode: 'inv' | 'craft', atTable = false): void {
    container.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'recipe-guide-box';

    if (mode === 'inv') {
      const openBtn = document.createElement('button');
      openBtn.className = 'recipe-open-craft-btn';
      openBtn.textContent = '⚒️ Çalışma Masasını Aç ve Üret (C)';
      openBtn.addEventListener('click', () => {
        this.openCraftingModal(false);
      });
      box.appendChild(openBtn);
    } else {
      const heading = document.createElement('div');
      heading.style.fontSize = '12px';
      heading.style.fontWeight = '800';
      heading.style.color = '#fef08a';
      heading.style.marginBottom = '6px';
      heading.textContent = '📖 Çalışma Masasında Neler Yapılır? (Tıklayıp malzemeyi koy):';
      box.appendChild(heading);
    }

    const list = document.createElement('div');
    list.className = 'recipe-list';

    const recipes: Array<{ title: string; formula: string; ingredients: number[] }> = [
      { title: '🪵 4 Tahta', formula: '1 Odun', ingredients: [BLOCK_ID.WOOD] },
      { title: '⛏️ Tahta Kazma', formula: '2 Tahta', ingredients: [BLOCK_ID.PLANKS, BLOCK_ID.PLANKS] },
      { title: '⚔️ Tahta Kılıç', formula: '1 Odun + 1 Tahta', ingredients: [BLOCK_ID.WOOD, BLOCK_ID.PLANKS] },
      { title: '⚔️ Taş Kılıç', formula: '1 Taş + 1 Tahta', ingredients: [BLOCK_ID.STONE, BLOCK_ID.PLANKS] },
      { title: '⛏️ Taş Kazma', formula: '2 Taş + 1 Tahta', ingredients: [BLOCK_ID.STONE, BLOCK_ID.STONE, BLOCK_ID.PLANKS] },
      { title: '⚔️ Demir Kılıç', formula: '1 Demir + 1 Tahta', ingredients: [BLOCK_ID.IRON_ORE, BLOCK_ID.PLANKS] },
      { title: '⛏️ Demir Kazma', formula: '2 Demir + 1 Tahta', ingredients: [BLOCK_ID.IRON_ORE, BLOCK_ID.IRON_ORE, BLOCK_ID.PLANKS] },
      { title: '💎 Elmas Kazma', formula: '2 Elmas', ingredients: [BLOCK_ID.DIAMOND_ORE, BLOCK_ID.DIAMOND_ORE] },
      { title: '⚔️ Altın Kılıç', formula: '1 Altın + 1 Tahta', ingredients: [BLOCK_ID.GOLD_ORE, BLOCK_ID.PLANKS] },
      { title: '⚔️ Elmas Kılıç', formula: '1 Elmas + 1 Tahta', ingredients: [BLOCK_ID.DIAMOND_ORE, BLOCK_ID.PLANKS] },
      { title: '🛏️ Yatak', formula: '3 Tahta', ingredients: [BLOCK_ID.PLANKS, BLOCK_ID.PLANKS, BLOCK_ID.PLANKS] },
      { title: '⚒️ Çalışma Masası', formula: '3 Kütük (Odun)', ingredients: [BLOCK_ID.WOOD, BLOCK_ID.WOOD, BLOCK_ID.WOOD] },
      { title: '📚 Kitaplık', formula: '4 Tahta', ingredients: [BLOCK_ID.PLANKS, BLOCK_ID.PLANKS, BLOCK_ID.PLANKS, BLOCK_ID.PLANKS] },
      { title: '🍬 1 Şeker', formula: '1 Bambu', ingredients: [BLOCK_ID.BAMBOO] },
      { title: '📄 1 Kağıt', formula: '2 Şeker', ingredients: [BLOCK_ID.SUGAR, BLOCK_ID.SUGAR] },
      {
        title: '🗺️ Harita',
        formula: '9 Kağıt',
        ingredients: [
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
          BLOCK_ID.PAPER,
        ],
      },
      { title: '📦 Sandık', formula: '4 Odun / 4 Blok', ingredients: [BLOCK_ID.WOOD, BLOCK_ID.WOOD, BLOCK_ID.WOOD, BLOCK_ID.WOOD] },
      { title: '👁️ 2 End Gözü', formula: '1 Blaze Çubuğu + 1 İnci', ingredients: [BLOCK_ID.BLAZE_ROD, BLOCK_ID.ENDER_PEARL] },
      { title: '🧱 4 Beton', formula: '1 Kum + 1 Taş', ingredients: [BLOCK_ID.SAND, BLOCK_ID.STONE] },
      { title: '🔩 2 Demir Sac', formula: '1 Taş', ingredients: [BLOCK_ID.STONE] },
      { title: '🔥 2 Meşale', formula: '1 Kömür / 1 Blok', ingredients: [BLOCK_ID.COAL_ORE] },
      { title: '🏮 Fener', formula: '1 Meşale + 1 Demir Sac', ingredients: [BLOCK_ID.TORCH, BLOCK_ID.IRON_SHEET] },
      { title: '🟨 Altın Blok', formula: '2 Altın', ingredients: [BLOCK_ID.GOLD_ORE, BLOCK_ID.GOLD_ORE] },
      { title: '🔨 Süper Balyoz', formula: 'Herhangi 5 Blok', ingredients: [] },
    ];

    for (const r of recipes) {
      const btn = document.createElement('button');
      btn.className = 'recipe-row';
      btn.innerHTML = `<span>${r.title}</span><small>${r.formula}</small>`;
      btn.addEventListener('click', () => {
        if (mode === 'inv') {
          this.openCraftingModal(false);
          this.showToast(`📖 Tarif: ${r.formula} ➜ ${r.title}`);
          return;
        }
        if (r.ingredients.length === 0) {
          this.showToast('🔨 Çantandan herhangi 5 bloğu çalışma alanına koyunca Süper Balyoz olur!');
          return;
        }
        this.returnCraftPadToBag();
        const tempAvail = new Map<number, number>();
        const picked: number[] = [];
        let ok = true;
        for (const reqId of r.ingredients) {
          const cur = tempAvail.get(reqId) ?? (this.inventory.get(reqId) ?? 0);
          if (cur > 0) {
            tempAvail.set(reqId, cur - 1);
            picked.push(reqId);
          } else if (reqId === BLOCK_ID.IRON_ORE) {
            const ingotCur =
              tempAvail.get(BLOCK_ID.IRON_INGOT) ?? (this.inventory.get(BLOCK_ID.IRON_INGOT) ?? 0);
            if (ingotCur > 0) {
              tempAvail.set(BLOCK_ID.IRON_INGOT, ingotCur - 1);
              picked.push(BLOCK_ID.IRON_INGOT);
            } else {
              ok = false;
              break;
            }
          } else {
            ok = false;
            break;
          }
        }
        if (ok) {
          for (const pid of picked) {
            this.addInv(pid, -1);
            this.craftPad.push(pid);
          }
          this.refreshHUD();
          this.renderCraftGrid(atTable);
        } else {
          this.renderCraftGrid(atTable);
          this.showToast(`❗ Eksik malzeme! Gerekli: ${r.formula}`);
        }
      });
      list.appendChild(btn);
    }

    box.appendChild(list);
    container.appendChild(box);
  }

  private openChestModal(): void {
    this.modalOpen = true;
    this.craftModal.classList.add('hidden');
    this.invModal.classList.add('hidden');
    this.chestModal.classList.remove('hidden');
    this.chestTitleEl.textContent = '📦 Sandık (Eşya Sakla / Al)';
    this.renderChestItems();
  }

  private renderChestItems(): void {
    this.chestListEl.innerHTML = '';
    for (const def of BLOCK_DEFS) {
      if (!def.breakable) continue;
      const id = def.id;
      const invCnt = this.inventory.get(id) ?? 0;
      const chestCnt = this.chestStorage.get(id) ?? 0;
      if (invCnt === 0 && chestCnt === 0) continue;

      const row = document.createElement('div');
      row.className = 'craft-row';

      const info = document.createElement('span');
      info.textContent = `${def.name} — Çanta: ${invCnt} | Sandık: ${chestCnt}`;

      const btns = document.createElement('div');
      btns.style.display = 'flex';
      btns.style.gap = '6px';

      const putBtn = document.createElement('button');
      putBtn.className = 'craft-action';
      putBtn.textContent = 'Koy (+1)';
      putBtn.disabled = invCnt <= 0;
      putBtn.addEventListener('click', () => {
        this.inventory.set(id, invCnt - 1);
        this.chestStorage.set(id, chestCnt + 1);
        this.refreshHUD();
        this.renderChestItems();
      });

      const takeBtn = document.createElement('button');
      takeBtn.className = 'craft-action';
      takeBtn.textContent = 'Al (+1)';
      takeBtn.disabled = chestCnt <= 0;
      takeBtn.addEventListener('click', () => {
        this.chestStorage.set(id, chestCnt - 1);
        this.inventory.set(id, invCnt + 1);
        this.refreshHUD();
        this.renderChestItems();
      });

      btns.append(putBtn, takeBtn);
      row.append(info, btns);
      this.chestListEl.appendChild(row);
    }

    if (this.chestListEl.children.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'craft-row';
      empty.textContent = 'Sandık ve çanta şu an boş!';
      this.chestListEl.appendChild(empty);
    }
  }

  private openInventoryModal(): void {
    this.modalOpen = true;
    this.craftModal.classList.add('hidden');
    this.chestModal.classList.add('hidden');
    this.invModal.classList.remove('hidden');
    this.renderInventoryModal();
  }

  private renderInventoryModal(): void {
    this.renderRecipeGuide(this.invRecipesEl, 'inv');

    const woodCount = this.inventory.get(BLOCK_ID.WOOD) ?? 0;
    const planksCount = this.inventory.get(BLOCK_ID.PLANKS) ?? 0;
    const stoneCount = (this.inventory.get(BLOCK_ID.STONE) ?? 0) + (this.inventory.get(BLOCK_ID.CONCRETE) ?? 0);
    const ironCount = this.inventory.get(BLOCK_ID.IRON_ORE) ?? 0;
    const ironIngotCount = this.inventory.get(BLOCK_ID.IRON_INGOT) ?? 0;
    const ironTotal = ironCount + ironIngotCount;
    const goldCount = this.inventory.get(BLOCK_ID.GOLD_ORE) ?? 0;
    const diamondCount = this.inventory.get(BLOCK_ID.DIAMOND_ORE) ?? 0;

    // 1. Kılıçlar & Aletler (Başlangıçta hepsi 0 — kendin toplayıp üretirsin!)
    this.invToolsEl.innerHTML = '';
    const equipSword = (tier: Exclude<SwordTier, 'none'>, title: string) => {
      this.activeSword = tier;
      this.hasSledgehammer = false;
      this.refreshHUD();
      this.renderInventoryModal();
      this.showToast(`⚔️ ${title} eline alındı!`);
    };

    const consumeIron = (needed: number) => {
      let left = needed;
      const takeOre = Math.min(ironCount, left);
      if (takeOre > 0) {
        this.inventory.set(BLOCK_ID.IRON_ORE, ironCount - takeOre);
        left -= takeOre;
      }
      if (left > 0) {
        this.inventory.set(BLOCK_ID.IRON_INGOT, Math.max(0, ironIngotCount - left));
      }
    };

    const toolCards: Array<{
      name: string;
      status: string;
      icon: string;
      equipped: boolean;
      onClick: () => void;
    }> = [
      {
        name: 'Tahta Kılıç',
        status: this.unlockedWoodSword
          ? '✅ Adet: 1 (Hazır)'
          : woodCount >= 1 && planksCount >= 1
            ? '🔨 Üret (1 Odun + 1 Tahta)'
            : '🔒 Adet: 0 (1 Odun + 1 Tahta)',
        icon: this.textures.toolIcons.woodSword,
        equipped: !this.hasSledgehammer && this.activeSword === 'wood',
        onClick: () => {
          if (this.unlockedWoodSword) {
            equipSword('wood', 'Tahta Kılıç');
          } else if (woodCount >= 1 && planksCount >= 1) {
            this.inventory.set(BLOCK_ID.WOOD, woodCount - 1);
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedWoodSword = true;
            playCraftSound();
            this.showLootGain('Tahta Kılıç', 0xcfa062, 1, this.textures.toolIcons.woodSword);
            equipSword('wood', 'Tahta Kılıç');
          } else {
            this.showToast('Tahta Kılıç için 1 Odun + 1 Tahta toplayıp Çalışma Masasında (C) üret!');
          }
        },
      },
      {
        name: 'Taş Kılıç',
        status: this.unlockedStoneSword
          ? '✅ Adet: 1 (Hazır)'
          : stoneCount >= 1 && planksCount >= 1
            ? '🔨 Üret (1 Taş + 1 Tahta)'
            : '🔒 Adet: 0 (1 Taş + 1 Tahta)',
        icon: this.textures.toolIcons.stoneSword,
        equipped: !this.hasSledgehammer && this.activeSword === 'stone',
        onClick: () => {
          if (this.unlockedStoneSword) {
            equipSword('stone', 'Taş Kılıç');
          } else if ((this.inventory.get(BLOCK_ID.STONE) ?? 0) >= 1 && planksCount >= 1) {
            this.inventory.set(BLOCK_ID.STONE, (this.inventory.get(BLOCK_ID.STONE) ?? 0) - 1);
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedStoneSword = true;
            playCraftSound();
            this.showLootGain('Taş Kılıç', 0x94a3b8, 1, this.textures.toolIcons.stoneSword);
            equipSword('stone', 'Taş Kılıç');
          } else {
            this.showToast('Taş Kılıç için 1 Taş + 1 Tahta toplayıp Çalışma Masasında (C) üret!');
          }
        },
      },
      {
        name: 'Demir Kılıç',
        status: this.unlockedIronSword
          ? '✅ Adet: 1 (Güçlü Savaş)'
          : ironTotal >= 1 && planksCount >= 1
            ? '🔨 Üret (1 Demir + 1 Tahta)'
            : '🔒 Adet: 0 (1 Demir + 1 Tahta)',
        icon: this.textures.toolIcons.ironSword,
        equipped: !this.hasSledgehammer && this.activeSword === 'iron',
        onClick: () => {
          if (this.unlockedIronSword) {
            equipSword('iron', 'Demir Kılıç');
          } else if (ironTotal >= 1 && planksCount >= 1) {
            consumeIron(1);
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedIronSword = true;
            playCraftSound();
            this.showLootGain('Demir Kılıç', 0xf1f5f9, 1, this.textures.toolIcons.ironSword);
            equipSword('iron', 'Demir Kılıç');
          } else {
            this.showToast('Demir Kılıç için 1 Demir + 1 Tahta toplayıp Çalışma Masasında (C) üret!');
          }
        },
      },
      {
        name: 'Altın Kılıç',
        status: this.unlockedGoldSword
          ? '✅ Adet: 1 (Parlak Kılıç)'
          : goldCount >= 1 && planksCount >= 1
            ? '🔨 Üret (1 Altın + 1 Tahta)'
            : '🔒 Adet: 0 (1 Altın + 1 Tahta)',
        icon: this.textures.toolIcons.goldSword,
        equipped: !this.hasSledgehammer && this.activeSword === 'gold',
        onClick: () => {
          if (this.unlockedGoldSword) {
            equipSword('gold', 'Altın Kılıç');
          } else if (goldCount >= 1 && planksCount >= 1) {
            this.inventory.set(BLOCK_ID.GOLD_ORE, goldCount - 1);
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedGoldSword = true;
            playCraftSound();
            this.showLootGain('Altın Kılıç', 0xfacc15, 1, this.textures.toolIcons.goldSword);
            equipSword('gold', 'Altın Kılıç');
          } else {
            this.showToast('Altın Kılıç için 1 Altın + 1 Tahta toplayıp Çalışma Masasında (C) üret!');
          }
        },
      },
      {
        name: 'Elmas Kılıç',
        status: this.unlockedDiamondSword
          ? '✅ Adet: 1 (En Güçlü)'
          : diamondCount >= 1 && planksCount >= 1
            ? '🔨 Üret (1 Elmas + 1 Tahta)'
            : '🔒 Adet: 0 (1 Elmas + 1 Tahta)',
        icon: this.textures.toolIcons.diamondSword,
        equipped: !this.hasSledgehammer && this.activeSword === 'diamond',
        onClick: () => {
          if (this.unlockedDiamondSword) {
            equipSword('diamond', 'Elmas Kılıç');
          } else if (diamondCount >= 1 && planksCount >= 1) {
            this.inventory.set(BLOCK_ID.DIAMOND_ORE, diamondCount - 1);
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedDiamondSword = true;
            playCraftSound();
            this.showLootGain('Elmas Kılıç', 0x22d3ee, 1, this.textures.toolIcons.diamondSword);
            equipSword('diamond', 'Elmas Kılıç');
          } else {
            this.showToast('Elmas Kılıç için madenden 1 Elmas + 1 Tahta topla!');
          }
        },
      },
      {
        name: 'Tahta Kazma',
        status:
          this.unlockedPickaxeTier >= 1
            ? '✅ Adet: 1 (Taş/Kömür/Nether)'
            : planksCount >= 2
              ? '🔨 Üret (2 Tahta)'
              : '🔒 Adet: 0 (2 Tahta)',
        icon: this.textures.toolIcons.woodenPickaxe,
        equipped: !this.hasSledgehammer && this.activeSword === 'none' && this.pickaxeTier === 1,
        onClick: () => {
          if (this.unlockedPickaxeTier >= 1) {
            this.pickaxeTier = 1;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Tahta Kazma eline alındı!');
          } else if (planksCount >= 2) {
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 2);
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 1) as PickaxeTier;
            this.pickaxeTier = 1;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            playCraftSound();
            this.showLootGain('Tahta Kazma', 0xcfa062, 1, this.textures.toolIcons.woodenPickaxe);
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Tahta Kazma üretildi ve Steve’in eline verildi!');
          } else {
            this.showToast('Tahta Kazma için en az 2 Tahta topla (Ağaç kır -> C)!');
          }
        },
      },
      {
        name: 'Taş Kazma',
        status:
          this.unlockedPickaxeTier >= 2
            ? '✅ Adet: 1 (Demir/Bakır/Lapis)'
            : stoneCount >= 2 && planksCount >= 1
              ? '🔨 Üret (2 Taş + 1 Tahta)'
              : '🔒 Adet: 0 (2 Taş + 1 Tahta)',
        icon: this.textures.toolIcons.stonePickaxe,
        equipped: !this.hasSledgehammer && this.activeSword === 'none' && this.pickaxeTier === 2,
        onClick: () => {
          if (this.unlockedPickaxeTier >= 2) {
            this.pickaxeTier = 2;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Taş Kazma eline alındı!');
          } else if (stoneCount >= 2 && planksCount >= 1) {
            const st = this.inventory.get(BLOCK_ID.STONE) ?? 0;
            if (st >= 2) this.inventory.set(BLOCK_ID.STONE, st - 2);
            else {
              const rem = 2 - st;
              this.inventory.set(BLOCK_ID.STONE, 0);
              this.inventory.set(BLOCK_ID.CONCRETE, Math.max(0, (this.inventory.get(BLOCK_ID.CONCRETE) ?? 0) - rem));
            }
            this.inventory.set(BLOCK_ID.PLANKS, planksCount - 1);
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 2) as PickaxeTier;
            this.pickaxeTier = 2;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            playCraftSound();
            this.showLootGain('Taş Kazma', 0x94a3b8, 1, this.textures.toolIcons.stonePickaxe);
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Taş Kazma üretildi! Artık Demir ve Bakır kazabilirsin!');
          } else {
            this.showToast('Taş Kazma için 2 Taş + 1 Tahta topla (veya C ile üret)!');
          }
        },
      },
      {
        name: 'Demir Kazma',
        status:
          this.unlockedPickaxeTier >= 3
            ? '✅ Adet: 1 (Elmas/Altın/Zümrüt)'
            : ironTotal >= 2
              ? '🔨 Üret (2 Demir)'
              : '🔒 Adet: 0 (2 Demir)',
        icon: this.textures.toolIcons.ironPickaxe,
        equipped: !this.hasSledgehammer && this.activeSword === 'none' && this.pickaxeTier === 3,
        onClick: () => {
          if (this.unlockedPickaxeTier >= 3) {
            this.pickaxeTier = 3;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Demir Kazma eline alındı!');
          } else if (ironTotal >= 2) {
            consumeIron(2);
            this.unlockedPickaxeTier = Math.max(this.unlockedPickaxeTier, 3) as PickaxeTier;
            this.pickaxeTier = 3;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            playCraftSound();
            this.showLootGain('Demir Kazma', 0xe2e8f0, 1, this.textures.toolIcons.ironPickaxe);
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('⛏️ Demir Kazma üretildi! Artık Elmas ve Altın kazabilirsin!');
          } else {
            this.showToast('Demir Kazma için madenden 2 Demir cevheri kaz!');
          }
        },
      },
      {
        name: 'Elmas Kazma',
        status:
          this.unlockedPickaxeTier >= 4
            ? '✅ Adet: 1 (Obsidyen kırar)'
            : diamondCount >= 2
              ? '🔨 Üret (2 Elmas)'
              : '🔒 Adet: 0 (2 Elmas)',
        icon: this.textures.toolIcons.diamondPickaxe,
        equipped: !this.hasSledgehammer && this.activeSword === 'none' && this.pickaxeTier === 4,
        onClick: () => {
          if (this.unlockedPickaxeTier >= 4) {
            this.pickaxeTier = 4;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('💎 Elmas Kazma eline alındı!');
          } else if (diamondCount >= 2) {
            this.inventory.set(BLOCK_ID.DIAMOND_ORE, diamondCount - 2);
            this.unlockedPickaxeTier = 4;
            this.pickaxeTier = 4;
            this.activeSword = 'none';
            this.hasSledgehammer = false;
            playCraftSound();
            this.showLootGain('Elmas Kazma', 0x22d3ee, 1, this.textures.toolIcons.diamondPickaxe);
            this.refreshHUD();
            this.renderInventoryModal();
            this.showToast('💎 Elmas Kazma üretildi! Artık Obsidyen bile kırabilirsin!');
          } else {
            this.showToast('Elmas Kazma için madenden 2 Elmas topla!');
          }
        },
      },
      {
        name: 'Süper Balyoz',
        status: this.hasSledgehammer ? '✅ Adet: 1 (Her şeyi kırar)' : '🔒 Adet: 0 (Masada 5 Blok)',
        icon: this.textures.toolIcons.sledgehammer,
        equipped: this.hasSledgehammer,
        onClick: () => {
          if (this.hasSledgehammer) {
            this.activeSword = 'none';
            this.refreshHUD();
            this.renderInventoryModal();
          } else {
            this.showToast('Süper Balyoz için Çalışma Masasında 5 blok birleştir!');
          }
        },
      },
    ];

    for (const tc of toolCards) {
      const card = document.createElement('button');
      card.className = `inv-item${tc.equipped ? ' equipped' : ''}`;
      const img = document.createElement('img');
      img.src = tc.icon;
      const box = document.createElement('div');
      box.innerHTML = `<div>${tc.name}</div><div style="font-size:11px;color:#cbd5e1">${tc.status}</div>`;
      card.append(img, box);
      card.addEventListener('click', tc.onClick);
      this.invToolsEl.appendChild(card);
    }

    const renderOwnedItemCard = (targetEl: HTMLElement, id: number, prefix: string, emptyHint: string) => {
      const def = getBlockDef(id);
      if (!def) return;
      const cnt = this.inventory.get(id) ?? 0;
      const card = document.createElement('button');
      card.className = 'inv-item';
      card.style.opacity = cnt > 0 ? '1' : '0.48';
      const img = document.createElement('img');
      img.src = this.textures.iconDataUrls.get(id) ?? '';
      const info = document.createElement('div');
      info.innerHTML = `<div>${def.name}</div><div style="font-size:11px;color:${cnt > 0 ? '#fde047' : '#94a3b8'}">Adet: ${cnt}</div>`;
      card.append(img, info);
      card.addEventListener('click', () => {
        if (cnt <= 0) {
          this.showToast(`🔒 Çantanda 0 ${def.name} var! ${emptyHint}`);
          return;
        }
        const existingIdx = this.hotbarBlocks.indexOf(id);
        if (existingIdx >= 0) {
          this.selectedHotbarIdx = existingIdx;
        } else {
          this.hotbarBlocks[this.selectedHotbarIdx] = id;
          this.buildHotbarUI();
        }
        this.refreshHUD();
        this.closeModals();
        this.showToast(`${prefix} ${def.name} eline alındı!`);
      });
      targetEl.appendChild(card);
    };

    // 2. Eşya & Dekorasyon (Başlangıçta hepsi 0 — kendin topla veya Çalışma Masasında üret!)
    const extraIds: number[] = [
      BLOCK_ID.BED,
      BLOCK_ID.CRAFTING_TABLE,
      BLOCK_ID.CHEST,
      BLOCK_ID.LANTERN,
      BLOCK_ID.BOOKSHELF,
      BLOCK_ID.FLOWER_POT,
      BLOCK_ID.GOLD_BLOCK,
      BLOCK_ID.TORCH,
      BLOCK_ID.ROSE,
      BLOCK_ID.SAPLING,
      BLOCK_ID.SUGAR,
      BLOCK_ID.PAPER,
      BLOCK_ID.MAP,
    ];
    this.invExtrasEl.innerHTML = '';
    for (const id of extraIds) {
      renderOwnedItemCard(
        this.invExtrasEl,
        id,
        '🛋️',
        'Önce kendin topla veya Çalışma Masasında (C) üret!',
      );
    }

    // 3. Madenler & Cevherler
    const oreIds: number[] = [
      BLOCK_ID.COAL_ORE,
      BLOCK_ID.COPPER_ORE,
      BLOCK_ID.IRON_ORE,
      BLOCK_ID.IRON_INGOT,
      BLOCK_ID.LAPIS_ORE,
      BLOCK_ID.GOLD_ORE,
      BLOCK_ID.EMERALD_ORE,
      BLOCK_ID.DIAMOND_ORE,
      BLOCK_ID.ENDER_PEARL,
      BLOCK_ID.BLAZE_ROD,
      BLOCK_ID.EYE_OF_ENDER,
      BLOCK_ID.DRAGON_EGG,
      BLOCK_ID.STONE,
    ];
    this.invOresEl.innerHTML = '';
    for (const id of oreIds) {
      renderOwnedItemCard(this.invOresEl, id, '⛏️', 'Önce dünyadan kendin topla!');
    }

    // 4. Yiyecekler
    this.invFoodEl.innerHTML = '';
    for (const [label, cnt] of [
      ['🍎 Elma', this.applesCollected],
      ['🥚 Yumurta', this.eggsCollected],
      ['🍳 Omlet', this.omeletsCollected],
    ] as Array<[string, number]>) {
      const card = document.createElement('button');
      card.className = 'inv-item';
      card.innerHTML = `<div>${label}: <strong>${cnt}</strong></div>`;
      card.addEventListener('click', () => {
        this.eatFood();
        this.renderInventoryModal();
      });
      this.invFoodEl.appendChild(card);
    }

    // 5. Diğer Bloklar
    const specialSet = new Set<number>([...extraIds, ...oreIds]);
    this.invBlocksEl.innerHTML = '';
    for (const def of BLOCK_DEFS) {
      if (!def.breakable || specialSet.has(def.id)) continue;
      renderOwnedItemCard(this.invBlocksEl, def.id, '🎒', 'Önce dünyadan kendin topla!');
    }
  }

  private bakeMinimapTerrain(centerX: number, centerZ: number): void {
    const size = MINIMAP_RANGE * 2;
    this.minimapBaseCanvas.width = size;
    this.minimapBaseCanvas.height = size;
    const ctx = this.minimapBaseCanvas.getContext('2d');
    if (!ctx) return;

    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    for (let gz = 0; gz < size; gz++) {
      const wz = centerZ - MINIMAP_RANGE + gz;
      for (let gx = 0; gx < size; gx++) {
        const wx = centerX - MINIMAP_RANGE + gx;
        const hexStr = this.world.getTopColorHex(wx, wz);
        const raw = Number.parseInt(hexStr.slice(1), 16);
        let r = (raw >> 16) & 255;
        let g = (raw >> 8) & 255;
        let b = raw & 255;

        const hHere = this.world.getSurfaceY(wx, wz);
        const hNW = this.world.getSurfaceY(wx - 1, wz - 1);
        const shade = Math.max(0.74, Math.min(1.22, 1 + (hHere - hNW) * 0.14));
        const checker = ((wx + wz) & 1) === 0 ? 1.03 : 0.97;
        r = Math.min(255, Math.round(r * shade * checker));
        g = Math.min(255, Math.round(g * shade * checker));
        b = Math.min(255, Math.round(b * shade * checker));

        const idx = (gz * size + gx) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    this.minimapDirty = false;
    this.lastMinimapX = centerX;
    this.lastMinimapZ = centerZ;
  }

  private renderMinimap(): void {
    if (!this.isPlaying) return;
    const size = MINIMAP_RANGE * 2;
    if (this.minimapCanvas.width !== size || this.minimapCanvas.height !== size) {
      this.minimapCanvas.width = size;
      this.minimapCanvas.height = size;
    }

    const px = Math.floor(this.playerX);
    const pz = Math.floor(this.playerZ);
    if (
      this.minimapDirty ||
      Number.isNaN(this.lastMinimapX) ||
      Math.abs(px - this.lastMinimapX) >= 3 ||
      Math.abs(pz - this.lastMinimapZ) >= 3
    ) {
      this.bakeMinimapTerrain(px, pz);
    }

    this.minimapCtx.clearRect(0, 0, size, size);
    this.minimapCtx.drawImage(this.minimapBaseCanvas, 0, 0);

    // Ev / başlangıç noktası (0, 0) pusula işareti (uzaklaşınca kenara sabitlenir)
    const hx = Math.max(2, Math.min(size - 3, Math.round(this.world.spawnPos.x - px + MINIMAP_RANGE)));
    const hz = Math.max(2, Math.min(size - 3, Math.round(this.world.spawnPos.z - pz + MINIMAP_RANGE)));
    this.minimapCtx.fillStyle = '#0f172a';
    this.minimapCtx.fillRect(hx - 2, hz - 2, 5, 5);
    this.minimapCtx.fillStyle = '#fde047';
    this.minimapCtx.fillRect(hx - 1, hz - 1, 3, 3);

    // Köylüler & Demir Golem (harita görüşü içindeyken)
    if (this.dimension === 'overworld') {
      this.minimapCtx.fillStyle = '#f97316';
      for (const v of this.villagers) {
        const vx = Math.round(v.x - px + MINIMAP_RANGE);
        const vz = Math.round(v.z - pz + MINIMAP_RANGE);
        if (vx >= 0 && vx < size && vz >= 0 && vz < size) {
          this.minimapCtx.fillRect(vx, vz, 2, 2);
        }
      }
      if (this.golem) {
        const gx = Math.round(this.golem.x - px + MINIMAP_RANGE);
        const gz = Math.round(this.golem.z - pz + MINIMAP_RANGE);
        if (gx >= 0 && gx < size && gz >= 0 && gz < size) {
          this.minimapCtx.fillStyle = '#e2e8f0';
          this.minimapCtx.fillRect(gx - 1, gz - 1, 3, 3);
        }
      }
      for (const m of this.monsters) {
        if (m.kind !== 'warden' || !m.active) continue;
        const wxm = Math.max(2, Math.min(size - 3, Math.round(m.x - px + MINIMAP_RANGE)));
        const wzm = Math.max(2, Math.min(size - 3, Math.round(m.z - pz + MINIMAP_RANGE)));
        this.minimapCtx.fillStyle = '#0f172a';
        this.minimapCtx.fillRect(wxm - 2, wzm - 2, 5, 5);
        this.minimapCtx.fillStyle = '#22d3ee';
        this.minimapCtx.fillRect(wxm - 1, wzm - 1, 3, 3);
      }
    }

    // Steve merkezde + baktığı yön işareti
    const c = MINIMAP_RANGE;
    this.minimapCtx.fillStyle = '#ef4444';
    this.minimapCtx.fillRect(c - 2, c - 2, 4, 4);
    this.minimapCtx.fillStyle = '#ffffff';
    this.minimapCtx.fillRect(c - 1, c - 1, 2, 2);
    const fx = Math.round(c - Math.sin(this.camYaw) * 4);
    const fz = Math.round(c - Math.cos(this.camYaw) * 4);
    this.minimapCtx.fillStyle = '#38bdf8';
    this.minimapCtx.fillRect(fx, fz, 2, 2);

    this.minimapCtx.font = 'bold 8px system-ui, sans-serif';
    this.minimapCtx.textAlign = 'center';
    this.minimapCtx.textBaseline = 'middle';
    this.minimapCtx.fillStyle = 'rgba(248, 250, 252, 0.85)';
    this.minimapCtx.fillText('K', c, 7);
    this.minimapCtx.fillText('G', c, size - 7);
    this.minimapCtx.fillText('B', 7, c);
    this.minimapCtx.fillText('D', size - 7, c);

    this.minimapLabel.textContent =
      this.lang === 'tr' ? `🗺️ Harita · X:${px} Z:${pz}` : `🗺️ Map · X:${px} Z:${pz}`;
  }

  private toggleMapExpand(): void {
    this.minimapWrap.classList.toggle('expanded');
  }

  private loadAdminRequests(): void {
    try {
      const raw = window.localStorage.getItem('funcraft_admin_requests');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.adminRequests = parsed.filter((x): x is string => typeof x === 'string').slice(0, 12);
        }
      }
    } catch {
      this.adminRequests = [];
    }
    this.renderAdminRequests();
  }

  private renderAdminRequests(): void {
    this.adminRequestList.innerHTML = '';
    for (const req of this.adminRequests) {
      const item = document.createElement('div');
      item.className = 'admin-req-item';
      item.textContent = `📩 "${req}" — ⏳ Admin onayı bekleniyor`;
      this.adminRequestList.appendChild(item);
    }
  }

  private submitAdminRequest(rawText: string): void {
    const text = rawText.trim() || 'Yeni güncelleme ve sürpriz özellik isteği!';
    this.adminRequests.unshift(text);
    this.adminRequests = this.adminRequests.slice(0, 12);
    try {
      window.localStorage.setItem('funcraft_admin_requests', JSON.stringify(this.adminRequests));
    } catch {
      // Depolama doluysa bellekten devam et
    }
    this.renderAdminRequests();
    this.adminRequestInput.value = '';
    if (this.isPlaying) {
      this.addChatMessage(`👑 Admin İsteği gönderildi: "${text}"`, 'system');
    }
    this.showToast(`📩 İsteğin Admin’e iletildi: "${text}"`);
  }

  private triggerInstallPrompt(): void {
    this.adminRequestSub.classList.remove('hidden');
    this.adminRequestInput.focus();
    if (this.deferredInstallPrompt) {
      void this.deferredInstallPrompt.prompt();
      this.deferredInstallPrompt = null;
      return;
    }
    this.showToast('📲 Fun-Craft yüklendi/hazır! Aşağıdan Admin’den bir şey isteyebilirsin!');
  }

  private openSettingsModal(showAdminBox = false): void {
    this.modalOpen = true;
    this.keys.clear();
    this.craftModal.classList.add('hidden');
    this.chestModal.classList.add('hidden');
    this.invModal.classList.add('hidden');
    this.settingsModal.classList.remove('hidden');
    this.btnSetLangTr.classList.toggle('active', this.lang === 'tr');
    this.btnSetLangEn.classList.toggle('active', this.lang === 'en');
    this.btnSetLangAu.classList.toggle('active', this.lang === 'au');
    this.btnSetModeNormal.classList.toggle('active', !this.isCreative && !this.isHardcore);
    this.btnSetModeCreative.classList.toggle('active', this.isCreative);
    this.adminRequestBox.classList.toggle('hidden', !showAdminBox);
    this.adminRequestSub.classList.add('hidden');
    this.loadAdminRequests();
  }

  private closeModals(): void {
    this.returnCraftPadToBag();
    this.modalOpen = false;
    this.pointerDown = false;
    this.holdProgress = 0;
    this.holdConsumed = false;
    this.holdTargetKey = '';
    this.holdBarWrap.classList.add('hidden');
    this.craftModal.classList.add('hidden');
    this.chestModal.classList.add('hidden');
    this.invModal.classList.add('hidden');
    this.settingsModal.classList.add('hidden');
    this.refreshHUD();
  }

  private setLanguage(next: 'tr' | 'en' | 'au'): void {
    this.lang = next;
    this.btnLangTr.classList.toggle('active', next === 'tr');
    this.btnLangEn.classList.toggle('active', next === 'en');
    this.btnLangAu.classList.toggle('active', next === 'au');
    if (next === 'au') {
      this.btnPlay.textContent = '▶ PLAY, MATE!';
      this.btnModeCreative.textContent = '✨ Outback Creative';
      this.btnCraft.textContent = '⚒️ Craft (C)';
      this.btnEat.textContent = '🍎 Tucker (G)';
      this.btnChat.textContent = '💬 Yarn (T)';
      this.btnSettings.textContent = '⚙️ Settings';
    } else if (next === 'en') {
      this.btnPlay.textContent = '▶ PLAY';
      this.btnModeCreative.textContent = '✨ Creative';
      this.btnCraft.textContent = '⚒️ Craft (C)';
      this.btnEat.textContent = '🍎 Eat (G)';
      this.btnChat.textContent = '💬 Chat (T)';
      this.btnSettings.textContent = '⚙️ Settings';
    } else {
      this.btnPlay.textContent = '▶ OYNA';
      this.btnModeCreative.textContent = '✨ Yaratıcılık';
      this.btnCraft.textContent = '⚒️ Çalışma Masası (C)';
      this.btnEat.textContent = '🍎 Yemek Ye (G)';
      this.btnChat.textContent = '💬 Sohbet (T)';
      this.btnSettings.textContent = '⚙️ Ayarlar';
    }
    this.refreshHUD();
  }

  private cycleCameraMode(): void {
    if (this.camMode === 'back') {
      this.camMode = 'side';
      this.camYaw = Math.PI * 0.5;
    } else if (this.camMode === 'side') {
      this.camMode = 'first';
    } else {
      this.camMode = 'back';
      this.camYaw = Math.PI;
    }
    this.refreshHUD();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);

    const canvas = this.renderer.domElement;
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('wheel', this.onWheel, { passive: true });

    // Dokunmatik / telefon Minecraft tarzı daire yürüme tuşu (joystick), dönme ve zıplama
    const mobileCtrl = document.getElementById('fc-mobile-controls');
    if (mobileCtrl) {
      const joyEl = document.getElementById('fc-mob-joy');
      const joyKnob = document.getElementById('fc-mob-joy-knob');
      if (joyEl && joyKnob) {
        const updateJoy = (clientX: number, clientY: number) => {
          const rect = joyEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const maxR = rect.width * 0.34;
          let dx = clientX - cx;
          let dy = clientY - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > maxR && dist > 0) {
            dx = (dx / dist) * maxR;
            dy = (dy / dist) * maxR;
          }
          joyKnob.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          const nx = maxR > 0 ? dx / maxR : 0;
          const ny = maxR > 0 ? dy / maxR : 0;
          if (Math.hypot(nx, ny) < 0.08) {
            this.joyX = 0;
            this.joyY = 0;
          } else {
            this.joyX = nx;
            this.joyY = ny;
          }
        };
        const resetJoy = (pid?: number) => {
          if (pid !== undefined && this.joyPointerId !== pid) return;
          this.joyPointerId = null;
          this.joyX = 0;
          this.joyY = 0;
          joyEl.classList.remove('active');
          joyKnob.style.transform = 'translate3d(0px, 0px, 0)';
        };
        joyEl.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (this.joyPointerId !== null) return;
          this.joyPointerId = e.pointerId;
          joyEl.classList.add('active');
          try {
            joyEl.setPointerCapture(e.pointerId);
          } catch {
            // ignore capture error
          }
          updateJoy(e.clientX, e.clientY);
        });
        joyEl.addEventListener('pointermove', (e) => {
          if (this.joyPointerId !== e.pointerId) return;
          e.preventDefault();
          e.stopPropagation();
          updateJoy(e.clientX, e.clientY);
        });
        const endJoy = (e: PointerEvent) => {
          if (this.joyPointerId !== e.pointerId) return;
          e.stopPropagation();
          resetJoy(e.pointerId);
        };
        joyEl.addEventListener('pointerup', endJoy);
        joyEl.addEventListener('pointercancel', endJoy);
        joyEl.addEventListener('lostpointercapture', endJoy);
      }

      mobileCtrl.querySelectorAll<HTMLButtonElement>('[data-fc-key]').forEach((btn) => {
        const code = btn.dataset.fcKey!;
        const press = (e: PointerEvent) => {
          e.preventDefault();
          e.stopPropagation();
          btn.classList.add('pressed');
          this.keys.add(code);
          if (code === 'Space' && this.isPlaying && !this.isDead && !this.modalOpen && !this.inWater) {
            if (this.playerOnGround) {
              this.playerVy = 7.4;
              this.playerOnGround = false;
              this.jumpsUsed = 1;
              playJumpSound();
            } else if (this.jumpsUsed < 2) {
              this.playerVy = 7.4;
              this.jumpsUsed += 1;
              playJumpSound();
            }
          }
          try {
            btn.setPointerCapture(e.pointerId);
          } catch {
            // ignore capture error
          }
        };
        const release = (e: PointerEvent) => {
          e.stopPropagation();
          btn.classList.remove('pressed');
          this.keys.delete(code);
        };
        btn.addEventListener('pointerdown', press);
        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('lostpointercapture', release);
      });
    }

    window.addEventListener('beforeinstallprompt', (e: Event) => {
      e.preventDefault();
      this.deferredInstallPrompt = e as unknown as { prompt: () => Promise<void> };
    });

    this.chatWrapEl.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnChatClose.addEventListener('click', () => this.setChatOpen(false));
    this.btnChat.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.setChatOpen(!this.chatOpen, !this.chatOpen);
    });
    this.chatFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleChatSubmit(this.chatInputEl.value);
      this.chatInputEl.value = '';
      this.chatInputEl.blur();
    });
    this.chatInputEl.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.code === 'Escape') {
        this.setChatOpen(false);
      }
    });

    canvas.addEventListener('click', (e) => {
      if (this.isPlaying || this.modalOpen) return;
      this.updateMouseNdc(e as unknown as PointerEvent);
      this.raycaster.setFromCamera(this.mouseNdc, this.camera);
      const hits = this.raycaster.intersectObject(this.steveMesh, true);
      if (hits.length > 0) {
        const idx = PLAYER_CHARACTERS.findIndex((c) => c.id === this.selectedChar);
        const nextChar = PLAYER_CHARACTERS[(idx + 1) % PLAYER_CHARACTERS.length];
        this.setPlayerCharacter(nextChar.id);
      }
    });

    for (const picker of [this.charPickerEl, this.settingsCharPickerEl]) {
      picker.querySelectorAll<HTMLButtonElement>('.char-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          (e.currentTarget as HTMLButtonElement).blur();
          const cid = btn.dataset.char as PlayerCharacterId | undefined;
          if (cid) this.setPlayerCharacter(cid);
        });
      });
    }
    this.btnCharPrev.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      const idx = PLAYER_CHARACTERS.findIndex((c) => c.id === this.selectedChar);
      const prev = PLAYER_CHARACTERS[(idx - 1 + PLAYER_CHARACTERS.length) % PLAYER_CHARACTERS.length];
      this.setPlayerCharacter(prev.id);
    });
    this.btnCharNext.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      const idx = PLAYER_CHARACTERS.findIndex((c) => c.id === this.selectedChar);
      const next = PLAYER_CHARACTERS[(idx + 1) % PLAYER_CHARACTERS.length];
      this.setPlayerCharacter(next.id);
    });
    this.versionSelectEl.addEventListener('change', () => {
      this.setGameVersion(this.versionSelectEl.value as 'v3.0' | 'v2.0' | 'v1.0');
    });
    this.settingsVersionSelectEl.addEventListener('change', () => {
      this.setGameVersion(this.settingsVersionSelectEl.value as 'v3.0' | 'v2.0' | 'v1.0');
    });

    this.btnPlay.addEventListener('click', () => this.startGame());
    this.btnMenuAdminReq.addEventListener('click', () => this.openSettingsModal(true));
    this.btnSettings.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.openSettingsModal(false);
    });
    this.btnSettingsClose.addEventListener('click', () => this.closeModals());
    this.btnSetLangTr.addEventListener('click', () => {
      this.setLanguage('tr');
      this.openSettingsModal(!this.adminRequestBox.classList.contains('hidden'));
    });
    this.btnSetLangEn.addEventListener('click', () => {
      this.setLanguage('en');
      this.openSettingsModal(!this.adminRequestBox.classList.contains('hidden'));
    });
    this.btnSetLangAu.addEventListener('click', () => {
      this.setLanguage('au');
      this.openSettingsModal(!this.adminRequestBox.classList.contains('hidden'));
    });
    this.btnSetModeNormal.addEventListener('click', () => {
      this.isCreative = false;
      this.isHardcore = false;
      this.btnModeNormal.classList.add('active');
      this.btnModeCreative.classList.remove('active');
      this.btnModeHardcore.classList.remove('active');
      this.refreshHUD();
      this.openSettingsModal(!this.adminRequestBox.classList.contains('hidden'));
      this.showToast('🌿 Normal hayatta kalma moduna geçildi!');
    });
    this.btnSetModeCreative.addEventListener('click', () => {
      this.isCreative = true;
      this.isHardcore = false;
      this.btnModeCreative.classList.add('active');
      this.btnModeNormal.classList.remove('active');
      this.btnModeHardcore.classList.remove('active');
      this.refreshHUD();
      this.openSettingsModal(!this.adminRequestBox.classList.contains('hidden'));
      this.showToast('✨ Yaratıcılık modu açıldı (Ölümsüzsün)!');
    });
    this.btnSetSound.addEventListener('click', () => {
      const muted = toggleSoundMuted();
      this.btnSound.textContent = muted ? '🔇 Sessiz' : '🔊 Ses';
      this.btnSetSound.textContent = muted ? '🔇 Ses Kapalı' : '🔊 Ses Açık';
    });
    this.btnSetCam.addEventListener('click', () => this.cycleCameraMode());
    this.btnSetMap.addEventListener('click', () => this.toggleMapExpand());
    this.btnSetMenu.addEventListener('click', () => {
      this.closeModals();
      this.hudTop.classList.add('hidden');
      this.hotbarWrap.classList.add('hidden');
      this.minimapWrap.classList.add('hidden');
      this.lootFeedEl.classList.add('hidden');
      this.chatOpen = false;
      this.chatWrapEl.classList.add('hidden');
      this.dragonBarWrap.classList.add('hidden');
      this.crosshairEl.classList.add('hidden');
      this.isPlaying = false;
      this.isFlying = false;
      this.menuOverlay.classList.remove('hidden');
    });
    this.btnAdminRequest.addEventListener('click', () => {
      this.adminRequestBox.classList.remove('hidden');
      this.adminRequestSub.classList.add('hidden');
    });
    this.adminRequestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.submitAdminRequest(this.adminRequestInput.value);
    });
    this.adminRequestInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.code === 'Escape') {
        this.closeModals();
      }
    });
    this.btnInstall.addEventListener('click', () => this.triggerInstallPrompt());
    this.btnRespawn.addEventListener('click', () => this.respawnPlayer());
    this.btnVictoryMenu.addEventListener('click', () => {
      this.victoryOverlay.classList.add('hidden');
      this.hudTop.classList.add('hidden');
      this.hotbarWrap.classList.add('hidden');
      this.minimapWrap.classList.add('hidden');
      this.lootFeedEl.classList.add('hidden');
      this.chatWrapEl.classList.add('hidden');
      this.settingsModal.classList.add('hidden');
      this.dragonBarWrap.classList.add('hidden');
      this.crosshairEl.classList.add('hidden');
      this.isPlaying = false;
      this.menuOverlay.classList.remove('hidden');
      this.seedInput.value = `FUNCRAFT-${Math.floor(100 + Math.random() * 900)}`;
      this.loadWorld(this.seedInput.value);
    });
    this.btnVictoryContinue.addEventListener('click', () => {
      this.victoryOverlay.classList.add('hidden');
      this.isPlaying = true;
      this.hudTop.classList.remove('hidden');
      this.hotbarWrap.classList.remove('hidden');
      this.minimapWrap.classList.remove('hidden');
      this.overworldReturnPos = {
        x: this.overworld.spawnPos.x,
        y: this.overworld.spawnPos.y,
        z: this.overworld.spawnPos.z,
      };
      this.switchDimension(performance.now(), 'overworld');
      this.refreshHUD();
    });
    this.btnLangTr.addEventListener('click', () => this.setLanguage('tr'));
    this.btnLangEn.addEventListener('click', () => this.setLanguage('en'));
    this.btnLangAu.addEventListener('click', () => this.setLanguage('au'));

    this.btnModeNormal.addEventListener('click', () => {
      this.isHardcore = false;
      this.isCreative = false;
      this.btnModeNormal.classList.add('active');
      this.btnModeHardcore.classList.remove('active');
      this.btnModeCreative.classList.remove('active');
    });
    this.btnModeHardcore.addEventListener('click', () => {
      this.isHardcore = true;
      this.isCreative = false;
      this.btnModeHardcore.classList.add('active');
      this.btnModeNormal.classList.remove('active');
      this.btnModeCreative.classList.remove('active');
    });
    this.btnModeCreative.addEventListener('click', () => {
      this.isHardcore = false;
      this.isCreative = true;
      this.btnModeCreative.classList.add('active');
      this.btnModeNormal.classList.remove('active');
      this.btnModeHardcore.classList.remove('active');
    });
    this.btnSeedRand.addEventListener('click', () => {
      this.seedInput.value = `FUNCRAFT-${Math.floor(100 + Math.random() * 900)}`;
    });

    this.btnMode.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.placeMode = !this.placeMode;
      this.refreshHUD();
    });
    this.btnCam.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.cycleCameraMode();
    });
    this.btnCraft.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.openCraftingModal(false);
    });
    this.btnEat.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.eatFood();
    });
    this.btnMap.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.toggleMapExpand();
    });
    this.btnSound.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      const muted = toggleSoundMuted();
      this.btnSound.textContent = muted ? '🔇 Sessiz' : '🔊 Ses';
    });
    this.minimapWrap.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleMapExpand();
    });
    this.btnCraftClose.addEventListener('click', () => this.closeModals());
    this.btnChestClose.addEventListener('click', () => this.closeModals());
    this.btnInvClose.addEventListener('click', () => this.closeModals());
  }

  private onResize = (): void => {
    if (this.disposed) return;
    const w = this.container.clientWidth;
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  public setExternalPaused(paused: boolean): void {
    this.externalAppPaused = paused;
    if (paused) {
      this.keys.clear();
      this.pointerDown = false;
      this.holdProgress = 0;
      this.holdConsumed = false;
      this.holdTargetKey = '';
      this.holdBarWrap.classList.add('hidden');
    }
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.externalAppPaused) return;
    if (
      document.activeElement === this.seedInput ||
      document.activeElement === this.chatInputEl ||
      document.activeElement === this.adminRequestInput
    ) {
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
    }

    if (!this.isPlaying && !this.modalOpen && (e.code === 'Space' || e.code === 'Enter')) {
      this.startGame();
      return;
    }
    if (this.isDead && (e.code === 'Space' || e.code === 'Enter')) {
      this.respawnPlayer();
      return;
    }
    if (this.modalOpen && e.code === 'Escape') {
      this.closeModals();
      return;
    }

    if (this.isPlaying && !this.isDead && !this.modalOpen) {
      if (e.code === 'KeyT') {
        e.preventDefault();
        this.keys.clear();
        this.setChatOpen(!this.chatOpen, !this.chatOpen);
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        this.keys.clear();
        this.setChatOpen(true, true);
        this.chatInputEl.value = '/';
        return;
      }
    }

    this.keys.add(e.code);
    if (!this.isPlaying || this.isDead || this.modalOpen) return;

    if (e.code === 'Space' && !e.repeat && !this.inWater) {
      const now = performance.now();
      if (this.isImmortal) {
        const isDoubleTap = now - this.lastSpaceTapAt < 340 || (!this.playerOnGround && this.jumpsUsed >= 1);
        this.lastSpaceTapAt = now;
        if (isDoubleTap) {
          this.isFlying = !this.isFlying;
          this.playerVy = this.isFlying ? 3.5 : 0;
          this.jumpsUsed = 0;
          playJumpSound();
          this.spawnParticles(this.playerX, this.playerY + 0.2, this.playerZ, 0xfef08a, 8);
          this.showToast(
            this.isFlying
              ? '🦅 Uçuş modu açıldı! (Space: Yüksel • Shift: Alçal • 2×Space: İn)'
              : '⬇️ Uçuş modu kapandı!',
          );
        } else if (this.playerOnGround) {
          this.playerVy = 7.4;
          this.playerOnGround = false;
          this.jumpsUsed = 1;
          playJumpSound();
        }
      } else if (this.playerOnGround) {
        this.playerVy = 7.4;
        this.playerOnGround = false;
        this.jumpsUsed = 1;
        playJumpSound();
      } else if (this.jumpsUsed < 2) {
        this.playerVy = 7.4;
        this.jumpsUsed = 2;
        playJumpSound();
        this.spawnParticles(this.playerX, this.playerY + 0.1, this.playerZ, 0xe0f2fe, 6);
      }
    }

    if (e.code === 'KeyF') {
      this.placeMode = !this.placeMode;
      this.refreshHUD();
    } else if (e.code === 'KeyV') {
      this.cycleCameraMode();
    } else if (e.code === 'KeyC') {
      this.openCraftingModal(false);
    } else if (e.code === 'KeyI') {
      this.openInventoryModal();
    } else if (e.code === 'KeyM') {
      this.toggleMapExpand();
    } else if (e.code === 'KeyO') {
      this.openSettingsModal(false);
    } else if (e.code === 'KeyG') {
      this.eatFood();
    } else if (e.code.startsWith('Digit')) {
      const n = Number(e.code.replace('Digit', '')) - 1;
      if (n >= 0 && n < this.hotbarBlocks.length) {
        this.selectedHotbarIdx = n;
        this.refreshHUD();
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
    if (this.externalAppPaused) return;
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (this.externalAppPaused || !this.isPlaying || this.isDead || this.modalOpen) return;
    this.pointerDown = true;
    this.pointerMoved = false;
    this.pointerButton = e.button;
    this.pointerStartX = e.clientX;
    this.pointerStartY = e.clientY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.holdProgress = 0;
    this.holdConsumed = false;
    this.holdTargetKey = '';
    this.updateMouseNdc(e);
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (this.externalAppPaused) return;
    if (this.joyPointerId !== null && e.pointerId === this.joyPointerId) return;
    this.updateMouseNdc(e);
    if (!this.pointerDown || !this.isPlaying || this.isDead || this.modalOpen) return;

    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;

    if (Math.hypot(e.clientX - this.pointerStartX, e.clientY - this.pointerStartY) > 5) {
      this.pointerMoved = true;
    }

    if (this.pointerMoved) {
      this.camYaw -= dx * 0.0075;
      this.camPitch = Math.max(-1.05, Math.min(1.15, this.camPitch + dy * 0.0045));
      this.steveMesh.rotation.y = Math.atan2(-Math.sin(this.camYaw), -Math.cos(this.camYaw));
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (this.externalAppPaused) return;
    if (this.joyPointerId !== null && e.pointerId === this.joyPointerId) return;
    if (!this.pointerDown) return;
    this.pointerDown = false;
    this.holdBarWrap.classList.add('hidden');
    this.holdProgress = 0;
    this.holdTargetKey = '';
    if (!this.isPlaying || this.isDead || this.modalOpen || this.pointerMoved || this.holdConsumed) return;

    this.updateMouseNdc(e);
    const shouldPlace = this.pointerButton === 2 || (this.pointerButton === 0 && this.placeMode);
    this.handleWorldAction(shouldPlace, true);
  };

  private onWheel = (e: WheelEvent): void => {
    if (this.externalAppPaused || !this.isPlaying || this.modalOpen) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    this.selectedHotbarIdx = (this.selectedHotbarIdx + dir + this.hotbarBlocks.length) % this.hotbarBlocks.length;
    this.refreshHUD();
  };

  private updateMouseNdc(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handleWorldAction(shouldPlace: boolean, isQuickTap = false): void {
    this.armSwingUntil = performance.now() + 240;
    const rayOrigin = this.camMode === 'first' ? this._centerNdc : this.mouseNdc;
    this.raycaster.setFromCamera(rayOrigin, this.camera);

    // Demir Golem etkileşimi: Gül verince 1 Erimiş Demir verir; vurunca saldırır ve ölünce 4 Erimiş Demir + 1 Gül düşürür!
    if (this.dimension === 'overworld' && this.golem && this.golem.active) {
      const gHits = this.raycaster.intersectObject(this.golem.mesh, true);
      if (gHits.length > 0 && gHits[0].distance <= MAX_REACH + 10) {
        const heldId = this.hotbarBlocks[this.selectedHotbarIdx];
        const roseCount = this.inventory.get(BLOCK_ID.ROSE) ?? 0;
        if (heldId === BLOCK_ID.ROSE && roseCount > 0) {
          this.inventory.set(BLOCK_ID.ROSE, roseCount - 1);
          this.addInv(BLOCK_ID.IRON_INGOT, 1);
          this.golem.angryAtPlayerUntil = 0;
          this.spawnParticles(this.golem.x, this.golem.y + 1.8, this.golem.z, 0xf43f5e, 8);
          playCraftSound();
          this.refreshHUD();
          this.showToast('🌹 Demir Goleme Gül verdin! Sana +1 Erimiş Demir verdi! 🔩');
          return;
        }
        if (!shouldPlace) {
          const swordDamage: Record<SwordTier, number> = {
            none: 1,
            wood: 2,
            stone: 2,
            iron: 3,
            gold: 3,
            diamond: 4,
          };
          this.golem.hp -= swordDamage[this.activeSword];
          this.golem.angryAtPlayerUntil = performance.now() + 25000;
          playMobBonkSound();
          this.spawnParticles(this.golem.x, this.golem.y + 1.3, this.golem.z, 0xe2e8f0, 8);
          if (this.golem.hp <= 0) {
            this.golem.active = false;
            this.golem.mesh.visible = false;
            this.golem.respawnAt = performance.now() + 30000;
            this.addInv(BLOCK_ID.IRON_INGOT, 4);
            this.addInv(BLOCK_ID.ROSE, 1);
            this.refreshHUD();
            this.showToast('🛡️ Demir Golem yenildi! +4 Erimiş Demir ve +1 Gül çıktı! 🌹');
          } else {
            this.showToast(`🛡️ Demir Goleme vurdun! Sana saldırıyor! (${this.golem.hp}/${this.golem.maxHp})`);
          }
          return;
        }
      }
    }

    // Ender İncisi fırlatarak ışınlanma (sağ tık / F modu)
    if (shouldPlace) {
      const selectedId = this.hotbarBlocks[this.selectedHotbarIdx];
      const pearlCnt = this.inventory.get(BLOCK_ID.ENDER_PEARL) ?? 0;
      if (selectedId === BLOCK_ID.ENDER_PEARL && pearlCnt > 0) {
        this.inventory.set(BLOCK_ID.ENDER_PEARL, pearlCnt - 1);
        this.camera.getWorldDirection(this._tmpDir);
        const tx = Math.floor(this.playerX + this._tmpDir.x * 11);
        const tz = Math.floor(this.playerZ + this._tmpDir.z * 11);
        const sy = this.world.getSurfaceY(tx, tz);
        this.spawnParticles(this.playerX, this.playerY + 1, this.playerZ, 0x14b8a6, 10);
        this.playerX = tx + 0.5;
        this.playerY = sy + 1.05;
        this.playerZ = tz + 0.5;
        this.playerVy = 0;
        this.spawnParticles(this.playerX, this.playerY + 1, this.playerZ, 0x5eead4, 10);
        playCraftSound();
        this.refreshHUD();
        this.showToast('🟣 Ender İncisi ile ışınlandın!');
        return;
      }
    }

    if (!shouldPlace) {
      // 0. End'deyken Ender Ejderhasına saldırı
      if (this.dimension === 'end' && this.enderDragon && this.enderDragon.active) {
        const dHits = this.raycaster.intersectObject(this.enderDragon.mesh, true);
        const dragonDist = Math.hypot(
          this.enderDragon.x - this.playerX,
          this.enderDragon.y - (this.playerY + 1),
          this.enderDragon.z - this.playerZ,
        );
        if ((dHits.length > 0 && dHits[0].distance <= MAX_REACH + 14) || dragonDist <= 5.5) {
          this.attackEnderDragon();
          return;
        }
      }

      // 1. Önce raycast ile canavar kontrolü
      const monsterRoots = this.monsters.filter((m) => m.active).map((m) => m.mesh);
      const mHits = this.raycaster.intersectObjects(monsterRoots, true);
      if (mHits.length > 0 && mHits[0].distance <= MAX_REACH + 10) {
        const hitMonster = this.findMonsterByChild(mHits[0].object);
        if (hitMonster) {
          this.attackMonster(hitMonster);
          return;
        }
      }

      // 2. Köylüye saldırı (Demir Golem sinirlenir ve köylü öldürülebilir)
      const villagerRoots = this.villagers.map((v) => v.mesh);
      const vHits = this.raycaster.intersectObjects(villagerRoots, true);
      if (vHits.length > 0 && vHits[0].distance <= MAX_REACH + 10) {
        const hitV = this.findVillagerByChild(vHits[0].object);
        if (hitV) {
          const swordDmg: Record<SwordTier, number> = {
            none: 1,
            wood: 2,
            stone: 2,
            iron: 3,
            gold: 3,
            diamond: 4,
          };
          hitV.hp -= swordDmg[this.activeSword];
          playMobBonkSound();
          if (this.golem) {
            this.golem.angryAtPlayerUntil = performance.now() + 20000;
          }
          if (hitV.hp <= 0) {
            const idx = this.villagers.indexOf(hitV);
            this.scene.remove(hitV.mesh);
            if (idx >= 0) {
              this.villagers.splice(idx, 1);
              for (let k = idx; k < this.villagers.length; k++) {
                this.villagers[k].mesh.userData.index = k;
              }
            }
            this.addInv(BLOCK_ID.EMERALD_ORE, 1);
            this.refreshHUD();
            this.showToast('💀 Köylü yenildi! +1 Zümrüt çıktı!');
          } else {
            this.showToast(`🚨 Köylüye vurdun (Can: ${hitV.hp}/4)! Demir Golem çok sinirlendi!`);
          }
          return;
        }
      }

      // 3. Hayvana saldırı (hayvanlara vurunca zıplamaz, 10 canlıdır ve 3 vuruşta yenilir)
      const animalRoots = this.animals.map((a) => a.mesh);
      const aHits = this.raycaster.intersectObjects(animalRoots, true);
      if (aHits.length > 0 && aHits[0].distance <= MAX_REACH + 10) {
        const hitAnimal = this.findAnimalByChild(aHits[0].object);
        if (hitAnimal) {
          const animalDmg = this.isSecretGodMode ? hitAnimal.hp : hitAnimal.hp > 6 ? 4 : 3;
          hitAnimal.hp = Math.max(0, hitAnimal.hp - animalDmg);
          hitAnimal.vy = Math.min(0, hitAnimal.vy);
          playMobBonkSound();
          if (hitAnimal.hp <= 0) {
            const idx = this.animals.indexOf(hitAnimal);
            this.scene.remove(hitAnimal.mesh);
            if (idx >= 0) {
              this.animals.splice(idx, 1);
              for (let k = idx; k < this.animals.length; k++) {
                this.animals[k].mesh.userData.index = k;
              }
            }
            if (hitAnimal.kind === 'chicken') {
              this.eggsCollected += 1;
              this.showLootGain('Yumurta', 0xfef3c7, 1);
              this.refreshHUD();
              this.showToast('🍗 Tavuk yenildi! +1 Yumurta çıktı!');
            } else if (hitAnimal.kind === 'cow' || hitAnimal.kind === 'pig' || hitAnimal.kind === 'sheep') {
              this.omeletsCollected += 1;
              this.showLootGain('Yemek', 0xf59e0b, 1);
              this.refreshHUD();
              this.showToast('🥩 Hayvan yenildi! +1 Yemek çıktı!');
            } else if (hitAnimal.kind === 'panda') {
              this.addInv(BLOCK_ID.BAMBOO, 2);
              this.refreshHUD();
              this.showToast('🐼 Panda yenildi! +2 Bambu çıktı!');
            } else {
              this.refreshHUD();
              this.showToast('🎉 Hayvan yenildi!');
            }
          } else {
            this.showToast(`⚔️ Hayvana vurdun! Can: ${hitAnimal.hp}/${hitAnimal.maxHp}`);
          }
          return;
        }
      }

      // 4. Yakın menzil savaş kolaylığı: Eğer Steve'in burnunun dibinde (<= 3.2 blok) bir canavar varsa vur!
      let closestMonster: Monster3D | null = null;
      let closestDist = 3.2;
      for (const m of this.monsters) {
        if (!m.active) continue;
        const d = Math.hypot(m.x - this.playerX, m.y - this.playerY, m.z - this.playerZ);
        if (d < closestDist) {
          closestDist = d;
          closestMonster = m;
        }
      }
      if (closestMonster) {
        this.attackMonster(closestMonster);
        return;
      }
    }

    const meshes = this.collectNearbyBlockMeshes();
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (hits.length === 0) return;

    let hit = hits[0];
    let coord = hit.instanceId !== undefined ? this.getCoordForHit(hit.object as THREE.InstancedMesh, hit.instanceId) : null;
    if (!shouldPlace) {
      for (const candidate of hits) {
        if (candidate.instanceId === undefined) continue;
        const cCoord = this.getCoordForHit(candidate.object as THREE.InstancedMesh, candidate.instanceId);
        if (!cCoord) continue;
        const cid = this.world.get(cCoord.x, cCoord.y, cCoord.z);
        if (cid !== BLOCK_ID.WATER && cid !== BLOCK_ID.LAVA) {
          hit = candidate;
          coord = cCoord;
          break;
        }
      }
    }
    if (!coord) return;

    const dist = Math.hypot(
      coord.x + 0.5 - this.playerX,
      coord.y + 0.5 - (this.playerY + 1),
      coord.z + 0.5 - this.playerZ,
    );
    if (dist > MAX_REACH + 2) {
      this.showToast('🔵 Çok uzakta! Yaklaşınca çerçeve yeşil olur.');
      return;
    }

    const clickedId = this.world.get(coord.x, coord.y, coord.z);

    if (clickedId === BLOCK_ID.END_PORTAL_FRAME) {
      const selectedId = this.hotbarBlocks[this.selectedHotbarIdx];
      const eyeCnt = this.inventory.get(BLOCK_ID.EYE_OF_ENDER) ?? 0;
      if (selectedId === BLOCK_ID.EYE_OF_ENDER && eyeCnt > 0) {
        this.inventory.set(BLOCK_ID.EYE_OF_ENDER, eyeCnt - 1);
        this.world.set(coord.x, coord.y, coord.z, BLOCK_ID.END_PORTAL_FRAME_FILLED);
        this.rebuildChunkAndNeighbors(coord.x, coord.z);
        this.spawnParticles(coord.x + 0.5, coord.y + 0.85, coord.z + 0.5, 0x10b981, 10);
        playCraftSound();
        this.refreshHUD();
        this.tryActivateEndPortal(coord.x, coord.y, coord.z);
      } else {
        this.showToast(
          '🟢 Buraya End Gözü takmalısın! Nether’daki Blaze Çubuğu + Enderman İncisini (C) birleştir!',
        );
      }
      return;
    }
    if (clickedId === BLOCK_ID.END_PORTAL_FRAME_FILLED) {
      this.showToast('👁️ Bu çerçevede End Gözü zaten takılı! Boş olanları tamamla.');
      return;
    }

    // Yerleştirilmiş Çalışma Masasına, Sandığa veya Yatağa sol tıklayınca etkileşim!
    if (!shouldPlace && clickedId === BLOCK_ID.CRAFTING_TABLE) {
      this.openCraftingModal(true);
      return;
    }
    if (!shouldPlace && clickedId === BLOCK_ID.CHEST) {
      this.openChestModal();
      return;
    }
    if (!shouldPlace && clickedId === BLOCK_ID.BED) {
      if (this.dimension !== 'overworld') {
        this.showToast('🛏️ Yatak sadece ana dünyada kullanılabilir!');
        return;
      }
      this.dayTime = 0.16;
      this.hp = MAX_HP;
      this.hunger = MAX_HUNGER;
      this.hungerDrainAcc = 0;
      playCraftSound();
      this.refreshHUD();
      this.showToast('🛏️ Yatağında uyudun! Canın ve açlığın tamamen doldu! ☀️❤️🍗');
      return;
    }
    if (!shouldPlace && clickedId === BLOCK_ID.DRAGON_EGG && this.dimension === 'end' && this.dragonEggUnclaimed) {
      this.claimDragonEgg();
      return;
    }

    if (shouldPlace) {
      const normal = hit.face?.normal;
      if (!normal) return;
      const nx = coord.x + Math.round(normal.x);
      const ny = coord.y + Math.round(normal.y);
      const nz = coord.z + Math.round(normal.z);
      if (!this.world.inBounds(nx, ny, nz)) return;
      if (this.world.get(nx, ny, nz) !== BLOCK_ID.EMPTY) return;

      const selectedId = this.hotbarBlocks[this.selectedHotbarIdx];
      if (selectedId === BLOCK_ID.BLAZE_ROD) {
        this.showToast('🔥 Blaze Çubuğunu Çalışma Masasında (C) Ender İncisi ile birleştirip End Gözü yap!');
        return;
      }
      if (selectedId === BLOCK_ID.EYE_OF_ENDER) {
        this.showToast('👁️ End Gözünü alt kat madendeki boş End Portalı çerçevelerine tıkla!');
        return;
      }
      if (selectedId === BLOCK_ID.SUGAR || selectedId === BLOCK_ID.PAPER || selectedId === BLOCK_ID.MAP) {
        this.showToast(
          selectedId === BLOCK_ID.SUGAR
            ? '🍬 2 Şekeri Çalışma Masasında (C) birleştirip Kağıt yap!'
            : selectedId === BLOCK_ID.PAPER
              ? '📄 9 Kağıdı Çalışma Masasında (C) birleştirip Harita yap!'
              : '🗺️ Haritayı M tuşuyla veya sağ alttan büyütebilirsin!',
        );
        return;
      }
      const def = getBlockDef(selectedId);
      if (def?.solid && this.overlapsEntity(this.playerX, this.playerY, this.playerZ, 0.3, 1.75, nx, ny, nz)) {
        return;
      }

      const count = this.inventory.get(selectedId) ?? 0;
      if (count <= 0) {
        this.showToast('Çantanda bu bloktan yok! Önce kır veya C / ••• ile al.');
        return;
      }

      this.world.set(nx, ny, nz, selectedId);
      this.inventory.set(selectedId, count - 1);
      if (selectedId === BLOCK_ID.TORCH || selectedId === BLOCK_ID.LANTERN) {
        this.registerTorchLight(nx, ny, nz);
      } else if (selectedId === BLOCK_ID.SAPLING) {
        this.pendingSaplings.push({ x: nx, y: ny, z: nz, growAt: performance.now() + 5000 });
        this.showToast('🌱 Fidan diktin! Birazdan ağaç olacak!');
      }

      if (selectedId === BLOCK_ID.WATER || selectedId === BLOCK_ID.LAVA) {
        this.tryMixWaterAndLava(nx, ny, nz, selectedId);
      } else if (selectedId === BLOCK_ID.OBSIDIAN || selectedId === BLOCK_ID.TORCH) {
        this.tryActivateNetherPortal(nx, ny, nz);
      }

      this.minimapDirty = true;
      this.rebuildChunkAndNeighbors(nx, nz);
      this.spawnParticles(nx + 0.5, ny + 0.5, nz + 0.5, def?.color ?? 0xffffff, 6);
      playPlaceSound();
      this.refreshHUD();
      return;
    }

    if (!this.canBreakWithCurrentTool(clickedId)) {
      this.showUnbreakableToast(clickedId);
      return;
    }

    if (isQuickTap) {
      this.showToast('⛏️ Bloğu kırmak için üzerine basılı tut!');
      return;
    }

    this.breakBlockAt(coord, clickedId);
  }

  private showUnbreakableToast(clickedId: number): void {
    if (clickedId === BLOCK_ID.WATER || clickedId === BLOCK_ID.LAVA) {
      this.showToast('💧 Sıvılar (Su ve Lav) kırılamaz!');
      return;
    }
    const swordWarn =
      this.activeSword !== 'none' && this.pickaxeTier > 0
        ? ' (Elinde kılıç var — ••• içinden kazmanı seç!)'
        : '';
    if (clickedId === BLOCK_ID.OBSIDIAN) {
      this.showToast(`🟣 Obsidyeni sadece Elmas Kazma (veya Balyoz) kırar!${swordWarn}`);
    } else if (
      clickedId === BLOCK_ID.GOLD_ORE ||
      clickedId === BLOCK_ID.DIAMOND_ORE ||
      clickedId === BLOCK_ID.EMERALD_ORE ||
      clickedId === BLOCK_ID.GOLD_BLOCK
    ) {
      this.showToast(`🔵 Elmas/Altın/Zümrüt için Demir Kazma (veya Elmas Kazma) gerekli!${swordWarn}`);
    } else if (
      clickedId === BLOCK_ID.IRON_ORE ||
      clickedId === BLOCK_ID.COPPER_ORE ||
      clickedId === BLOCK_ID.LAPIS_ORE ||
      clickedId === BLOCK_ID.IRON_SHEET
    ) {
      this.showToast(`🔵 Demir/Bakır/Lapis için en az Taş Kazma gerekli (2 Taş + 1 Tahta)!${swordWarn}`);
    } else if (
      clickedId === BLOCK_ID.STONE ||
      clickedId === BLOCK_ID.COAL_ORE ||
      clickedId === BLOCK_ID.NETHERRACK ||
      clickedId === BLOCK_ID.END_STONE ||
      clickedId === BLOCK_ID.BRICK ||
      clickedId === BLOCK_ID.CONCRETE ||
      clickedId === BLOCK_ID.LANTERN
    ) {
      this.showToast(`🔵 Taş ve Kömür için Tahta Kazma yapmalısın (••• veya C)!${swordWarn}`);
    } else {
      this.showToast('🔵 Bu blok kırılamaz!');
    }
  }

  private breakBlockAt(coord: Coord, clickedId: number): void {
    const def = getBlockDef(clickedId);
    if (!def) return;

    this.world.set(coord.x, coord.y, coord.z, BLOCK_ID.EMPTY);
    if (clickedId === BLOCK_ID.TORCH || clickedId === BLOCK_ID.LANTERN) {
      this.unregisterTorchLight(coord.x, coord.y, coord.z);
    }
    this.inventory.set(clickedId, (this.inventory.get(clickedId) ?? 0) + 1);
    this.ensureBlockInHotbar(clickedId);
    this.showLootGain(def.name, def.color, 1, this.textures.iconDataUrls.get(clickedId));
    this.minimapDirty = true;
    this.rebuildChunkAndNeighbors(coord.x, coord.z);
    this.spawnParticles(coord.x + 0.5, coord.y + 0.5, coord.z + 0.5, def.color, 9);
    playBreakSound();

    if (clickedId === BLOCK_ID.LEAVES || clickedId === BLOCK_ID.PINE_LEAVES) {
      if (Math.random() < 0.5) {
        this.applesCollected += 1;
        this.showLootGain('Elma', 0xef4444, 1);
        this.showToast('🍎 Yapraktan Elma düştü! Havaya basılı tutarak yiyebilirsin!');
      } else {
        this.addInv(BLOCK_ID.SAPLING, 1);
        this.showToast('🌱 Yapraktan Fidan düştü! Yere dikince ağaç olur!');
      }
    } else if (clickedId === BLOCK_ID.BAMBOO) {
      this.showToast('🎍 Bambu topladın! C ile 1 Bambu➜Şeker, 2 Şeker➜Kağıt, 9 Kağıt➜Harita!');
    } else if (clickedId === BLOCK_ID.DIAMOND_ORE) {
      this.showToast('💎 Madenden Elmas çıkardın!');
    } else if (clickedId === BLOCK_ID.EMERALD_ORE) {
      this.showToast('💚 Zümrüt çıkardın!');
    } else if (clickedId === BLOCK_ID.LAPIS_ORE) {
      this.showToast('🔷 Lapis çıkardın!');
    } else if (clickedId === BLOCK_ID.IRON_ORE) {
      this.showToast('🔩 Demir cevheri çıkardın! (••• ile Demir Kazma yapabilirsin)');
    } else if (clickedId === BLOCK_ID.COPPER_ORE) {
      this.showToast('🟠 Bakır cevheri çıkardın!');
    } else if (clickedId === BLOCK_ID.COAL_ORE) {
      this.showToast('🪨 Kömür çıkardın!');
    } else if (clickedId === BLOCK_ID.GOLD_ORE) {
      this.showToast('✨ Altın cevheri çıkardın!');
    } else if (clickedId === BLOCK_ID.WOOD) {
      this.showToast('🪵 Odun topladın! C ile 3 Kütük➜Çalışma Masası veya 1 Kütük➜Tahta yap!');
    } else if (clickedId === BLOCK_ID.WATER || clickedId === BLOCK_ID.LAVA) {
      this.showToast(
        clickedId === BLOCK_ID.WATER
          ? '💧 Su aldın! Lavın yanına koyunca Obsidyen olur!'
          : '🔥 Lav aldın! Suyun yanına koyunca Obsidyen olur!',
      );
    }
    this.refreshHUD();
  }

  private updateHoldActions(dt: number, now: number): void {
    if (!this.pointerDown || this.pointerMoved || !this.isPlaying || this.isDead || this.modalOpen) {
      this.holdBarWrap.classList.add('hidden');
      this.holdProgress = 0;
      return;
    }

    const shouldPlace = this.pointerButton === 2 || (this.pointerButton === 0 && this.placeMode);
    if (
      shouldPlace &&
      this.hotbarBlocks[this.selectedHotbarIdx] === BLOCK_ID.ENDER_PEARL &&
      (this.inventory.get(BLOCK_ID.ENDER_PEARL) ?? 0) > 0
    ) {
      this.holdBarWrap.classList.add('hidden');
      return;
    }
    const rayOrigin = this.camMode === 'first' ? this._centerNdc : this.mouseNdc;
    this.raycaster.setFromCamera(rayOrigin, this.camera);

    // Önce canlı varlıklar: hayvan/canavar üzerine basılı tutarken arkasındaki blok kırılmasın
    const entityRoots: THREE.Object3D[] = [
      ...this.monsters.filter((m) => m.active).map((m) => m.mesh),
      ...this.animals.map((a) => a.mesh),
      ...this.villagers.map((v) => v.mesh),
    ];
    if (this.golem && this.golem.active) entityRoots.push(this.golem.mesh);
    if (this.dimension === 'end' && this.enderDragon && this.enderDragon.active) {
      entityRoots.push(this.enderDragon.mesh);
    }
    const eHits = this.raycaster.intersectObjects(entityRoots, true);
    if (eHits.length > 0 && eHits[0].distance <= MAX_REACH + 10) {
      this.holdBarWrap.classList.add('hidden');
      return;
    }

    const hits = this.raycaster.intersectObjects(this.collectNearbyBlockMeshes(), false);
    let solidCoord: Coord | null = null;
    for (const h of hits) {
      if (h.instanceId === undefined) continue;
      const c = this.getCoordForHit(h.object as THREE.InstancedMesh, h.instanceId);
      if (!c) continue;
      const bid = this.world.get(c.x, c.y, c.z);
      if (bid === BLOCK_ID.WATER || bid === BLOCK_ID.LAVA) continue;
      solidCoord = c;
      break;
    }
    if (solidCoord) {
      const coord = solidCoord;
      const dist = Math.hypot(
        coord.x + 0.5 - this.playerX,
        coord.y + 0.5 - (this.playerY + 1),
        coord.z + 0.5 - this.playerZ,
      );
      if (dist <= MAX_REACH + 2) {
        if (shouldPlace) {
          this.holdBarWrap.classList.add('hidden');
          return;
        }
        const clickedId = this.world.get(coord.x, coord.y, coord.z);
        if (
          clickedId === BLOCK_ID.CRAFTING_TABLE ||
          clickedId === BLOCK_ID.CHEST ||
          clickedId === BLOCK_ID.BED ||
          clickedId === BLOCK_ID.DRAGON_EGG ||
          clickedId === BLOCK_ID.END_PORTAL_FRAME ||
          clickedId === BLOCK_ID.END_PORTAL_FRAME_FILLED
        ) {
          this.holdBarWrap.classList.add('hidden');
          return;
        }
        if (!this.canBreakWithCurrentTool(clickedId)) {
          if (!this.holdConsumed) {
            this.holdConsumed = true;
            this.showUnbreakableToast(clickedId);
          }
          this.holdBarWrap.classList.add('hidden');
          return;
        }

        const targetKey = `${coord.x},${coord.y},${coord.z}`;
        if (this.holdTargetKey !== targetKey) {
          this.holdTargetKey = targetKey;
          this.holdProgress = 0;
        }

        const duration =
          this.isImmortal
            ? 0.14
            : this.hasSledgehammer || this.pickaxeTier >= 3
              ? 0.22
              : clickedId === BLOCK_ID.STONE ||
                  clickedId === BLOCK_ID.CONCRETE ||
                  clickedId === BLOCK_ID.OBSIDIAN ||
                  clickedId === BLOCK_ID.BRICK ||
                  clickedId === BLOCK_ID.COAL_ORE ||
                  clickedId === BLOCK_ID.COPPER_ORE ||
                  clickedId === BLOCK_ID.IRON_ORE ||
                  clickedId === BLOCK_ID.LAPIS_ORE ||
                  clickedId === BLOCK_ID.GOLD_ORE ||
                  clickedId === BLOCK_ID.EMERALD_ORE ||
                  clickedId === BLOCK_ID.DIAMOND_ORE
                ? 0.55
                : 0.36;

        this.holdProgress += dt;
        this.armSwingUntil = now + 150;
        const def = getBlockDef(clickedId);
        if (now - this.lastMineParticleAt > 120) {
          this.lastMineParticleAt = now;
          this.spawnParticles(coord.x + 0.5, coord.y + 0.5, coord.z + 0.5, def?.color ?? 0xffffff, 3);
        }

        this.holdBarLabel.textContent = `⛏️ ${def?.name ?? 'Blok'} kırılıyor...`;
        this.holdBarFill.style.width = `${Math.min(100, Math.round((this.holdProgress / duration) * 100))}%`;
        this.holdBarWrap.classList.remove('hidden');

        if (this.holdProgress >= duration) {
          this.breakBlockAt(coord, clickedId);
          this.holdConsumed = true;
          this.holdProgress = 0;
          this.holdTargetKey = '';
          this.holdBarWrap.classList.add('hidden');
        }
        return;
      }
    }

    if (hits.length > 0) {
      // Sıvıya basılı tutuyorsa havada yemek yemesin, kırılmaz mesajını göstersin
      const firstHit = hits[0];
      if (firstHit.instanceId !== undefined) {
        const fc = this.getCoordForHit(firstHit.object as THREE.InstancedMesh, firstHit.instanceId);
        if (fc) {
          const fid = this.world.get(fc.x, fc.y, fc.z);
          if (fid === BLOCK_ID.WATER || fid === BLOCK_ID.LAVA) {
            if (!shouldPlace && !this.holdConsumed) {
              this.holdConsumed = true;
              this.showUnbreakableToast(fid);
            }
            this.holdBarWrap.classList.add('hidden');
            return;
          }
        }
      }
    }

    const totalFood = this.applesCollected + this.omeletsCollected + this.eggsCollected;
    if (totalFood > 0 && (this.hunger < MAX_HUNGER || this.hp < MAX_HP)) {
      if (this.holdTargetKey !== 'AIR_EAT') {
        this.holdTargetKey = 'AIR_EAT';
        this.holdProgress = 0;
      }
      this.holdProgress += dt;
      this.armSwingUntil = now + 150;
      const eatDur = 0.75;
      this.holdBarLabel.textContent = '🍎 Yemek yeniyor...';
      this.holdBarFill.style.width = `${Math.min(100, Math.round((this.holdProgress / eatDur) * 100))}%`;
      this.holdBarWrap.classList.remove('hidden');

      if (this.holdProgress >= eatDur) {
        this.eatFood();
        this.holdConsumed = true;
        this.holdProgress = 0;
        this.holdTargetKey = '';
        this.holdBarWrap.classList.add('hidden');
      }
    } else {
      this.holdBarWrap.classList.add('hidden');
      this.holdProgress += dt;
      if (!this.holdConsumed && this.holdProgress >= 0.4) {
        this.holdConsumed = true;
        this.showToast(
          totalFood <= 0
            ? '🍎 Yemek yok! Yaprak kırıp Elma veya tavuktan Yumurta topla!'
            : '❤️🍗 Canın ve açlığın zaten tamamen dolu!',
        );
      }
    }
  }

  private tryMixWaterAndLava(nx: number, ny: number, nz: number, placedId: number): void {
    const dirs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    let created = false;
    for (const [dx, dy, dz] of dirs) {
      const tx = nx + dx;
      const ty = ny + dy;
      const tz = nz + dz;
      const nb = this.world.get(tx, ty, tz);
      if (placedId === BLOCK_ID.WATER && nb === BLOCK_ID.LAVA) {
        this.world.set(tx, ty, tz, BLOCK_ID.OBSIDIAN);
        this.rebuildChunkAndNeighbors(tx, tz);
        this.spawnParticles(tx + 0.5, ty + 0.7, tz + 0.5, 0xe2e8f0, 8);
        created = true;
      } else if (placedId === BLOCK_ID.LAVA && nb === BLOCK_ID.WATER) {
        this.world.set(nx, ny, nz, BLOCK_ID.OBSIDIAN);
        this.spawnParticles(nx + 0.5, ny + 0.7, nz + 0.5, 0xe2e8f0, 8);
        created = true;
      }
    }
    if (created) {
      playCraftSound();
      this.showToast('🟣 Su ile Lav birleşti → Obsidyen oluştu!');
    }
  }

  private tryActivateNetherPortal(cx: number, cy: number, cz: number): void {
    const tryFrame = (x0: number, y0: number, z0: number, alongX: boolean): boolean => {
      for (let i = 0; i < 4; i++) {
        const bx = alongX ? x0 + i : x0;
        const bz = alongX ? z0 : z0 + i;
        if (this.world.get(bx, y0, bz) !== BLOCK_ID.OBSIDIAN) return false;
        if (this.world.get(bx, y0 + 4, bz) !== BLOCK_ID.OBSIDIAN) return false;
      }
      for (let dy = 1; dy <= 3; dy++) {
        const endX = alongX ? x0 + 3 : x0;
        const endZ = alongX ? z0 : z0 + 3;
        if (this.world.get(x0, y0 + dy, z0) !== BLOCK_ID.OBSIDIAN) return false;
        if (this.world.get(endX, y0 + dy, endZ) !== BLOCK_ID.OBSIDIAN) return false;
        for (let i = 1; i <= 2; i++) {
          const ix = alongX ? x0 + i : x0;
          const iz = alongX ? z0 : z0 + i;
          const inside = this.world.get(ix, y0 + dy, iz);
          if (inside !== BLOCK_ID.EMPTY && inside !== BLOCK_ID.TORCH) return false;
        }
      }
      for (let dy = 1; dy <= 3; dy++) {
        for (let i = 1; i <= 2; i++) {
          const ix = alongX ? x0 + i : x0;
          const iz = alongX ? z0 : z0 + i;
          this.unregisterTorchLight(ix, y0 + dy, iz);
          this.world.set(ix, y0 + dy, iz, BLOCK_ID.NETHER_PORTAL);
          this.rebuildChunkAndNeighbors(ix, iz);
        }
      }
      playCraftSound();
      this.showToast('🔥🟣 Kendi Nether Portalını açtın! Mor alana gir!');
      return true;
    };

    for (let dx = -3; dx <= 0; dx++) {
      for (let dy = -4; dy <= 0; dy++) {
        if (tryFrame(cx + dx, cy + dy, cz, true)) return;
      }
    }
    for (let dz = -3; dz <= 0; dz++) {
      for (let dy = -4; dy <= 0; dy++) {
        if (tryFrame(cx, cy + dy, cz + dz, false)) return;
      }
    }
  }

  private tryActivateEndPortal(fx: number, fy: number, fz: number): void {
    for (let ox = -4; ox <= 0; ox++) {
      for (let oz = -4; oz <= 0; oz++) {
        const x0 = fx + ox;
        const z0 = fz + oz;
        let validRing = true;
        let emptyEyes = 0;

        for (let dx = 0; dx < 5 && validRing; dx++) {
          for (let dz = 0; dz < 5; dz++) {
            const isEdge = dx === 0 || dx === 4 || dz === 0 || dz === 4;
            const isCorner = (dx === 0 || dx === 4) && (dz === 0 || dz === 4);
            if (isCorner) continue;

            const id = this.world.get(x0 + dx, fy, z0 + dz);
            if (isEdge) {
              if (id === BLOCK_ID.END_PORTAL_FRAME) {
                emptyEyes++;
              } else if (id !== BLOCK_ID.END_PORTAL_FRAME_FILLED) {
                validRing = false;
                break;
              }
            } else if (id !== BLOCK_ID.EMPTY && id !== BLOCK_ID.END_PORTAL) {
              validRing = false;
              break;
            }
          }
        }

        if (!validRing) continue;

        if (emptyEyes === 0) {
          for (let dx = 1; dx <= 3; dx++) {
            for (let dz = 1; dz <= 3; dz++) {
              this.world.set(x0 + dx, fy, z0 + dz, BLOCK_ID.END_PORTAL);
            }
          }
          this.rebuildChunkAndNeighbors(x0 + 2, z0 + 2);
          this.spawnParticles(x0 + 2.5, fy + 0.9, z0 + 2.5, 0xa855f7, 18);
          playCraftSound();
          this.showToast('🟣✨ END PORTALI AÇILDI! Mor alana atlayıp Ender Ejderhasına git!');
        } else {
          this.showToast(`👁️ End Gözü yerleştirildi! Açılması için ${emptyEyes} göz daha kaldı!`);
        }
        return;
      }
    }
    this.showToast('👁️ End Gözü yerleştirildi!');
  }

  private findMonsterByChild(obj: THREE.Object3D): Monster3D | undefined {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      if (curr.userData?.entityType === 'monster') {
        return this.monsters[curr.userData.index as number];
      }
      curr = curr.parent;
    }
    return undefined;
  }

  private findVillagerByChild(obj: THREE.Object3D): Villager3D | undefined {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      if (curr.userData?.entityType === 'villager') {
        return this.villagers[curr.userData.index as number];
      }
      curr = curr.parent;
    }
    return undefined;
  }

  private findAnimalByChild(obj: THREE.Object3D): Animal3D | undefined {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      if (curr.userData?.entityType === 'animal') {
        return this.animals[curr.userData.index as number];
      }
      curr = curr.parent;
    }
    return undefined;
  }

  private respawnEnderDragon(notify = false): void {
    const d = this.enderDragon;
    if (!d) return;
    d.hp = d.maxHp;
    d.active = true;
    d.angle = 0;
    d.swoopPhase = 0;
    this.dragonRespawnAt = 0;
    d.mesh.visible = this.dimension === 'end';
    this.updateDragonBar();
    if (notify) {
      this.showToast('🐉 Ender Ejderhası tekrar doğdu!');
    }
  }

  private claimDragonEgg(): void {
    if (!this.dragonEggUnclaimed) return;
    this.dragonEggUnclaimed = false;
    this.endWorld.set(this.dragonEggPos.x, this.dragonEggPos.y, this.dragonEggPos.z, BLOCK_ID.EMPTY);
    this.rebuildChunkAndNeighbors(this.dragonEggPos.x, this.dragonEggPos.z);
    this.addInv(BLOCK_ID.DRAGON_EGG, 1);
    this.dragonRespawnAt = Date.now() + DRAGON_RESPAWN_MS;

    this.spawnParticles(
      this.dragonEggPos.x + 0.5,
      this.dragonEggPos.y + 0.6,
      this.dragonEggPos.z + 0.5,
      0xe879f9,
      14,
    );
    playCraftSound();

    this.isPlaying = false;
    this.modalOpen = false;
    this.keys.clear();
    this.hudTop.classList.add('hidden');
    this.hotbarWrap.classList.add('hidden');
    this.minimapWrap.classList.add('hidden');
    this.lootFeedEl.classList.add('hidden');
    this.chatWrapEl.classList.add('hidden');
    this.settingsModal.classList.add('hidden');
    this.dragonBarWrap.classList.add('hidden');
    this.crosshairEl.classList.add('hidden');
    this.craftModal.classList.add('hidden');
    this.chestModal.classList.add('hidden');
    this.invModal.classList.add('hidden');
    this.victoryStatsEl.textContent = `🌍 Dünya: ${this.world.seedCode}  •  🥚 Ejderha Yumurtası: ${this.inventory.get(BLOCK_ID.DRAGON_EGG) ?? 0}  •  💎 Elmas: ${this.inventory.get(BLOCK_ID.DIAMOND_ORE) ?? 0}  •  🔩 Erimiş Demir: ${this.inventory.get(BLOCK_ID.IRON_INGOT) ?? 0}`;
    this.victoryOverlay.classList.remove('hidden');
  }

  private attackEnderDragon(): void {
    const d = this.enderDragon;
    if (!d || !d.active) return;
    // Ender Ejderhası 100 canlıdır: El = 100 vuruş, normal kılıçlar = 50 vuruş, Elmas Kılıç / Süper Balyoz = 10 vuruş!
    const dmg =
      this.hasSledgehammer || this.activeSword === 'diamond'
        ? 10
        : this.activeSword !== 'none'
          ? 2
          : 1;
    d.hp -= dmg;
    playMobBonkSound();
    this.spawnParticles(d.x, d.y, d.z, 0xd946ef, 10);
    if (d.hp <= 0) {
      d.hp = 0;
      d.active = false;
      d.mesh.visible = false;
      this.spawnParticles(d.x, d.y + 1, d.z, 0xfef08a, 18);
      playCraftSound();

      if (this.endWorld.get(this.dragonEggPos.x, this.dragonEggPos.y - 1, this.dragonEggPos.z) === BLOCK_ID.EMPTY) {
        this.endWorld.set(this.dragonEggPos.x, this.dragonEggPos.y - 1, this.dragonEggPos.z, BLOCK_ID.END_STONE);
      }
      this.endWorld.set(this.dragonEggPos.x, this.dragonEggPos.y, this.dragonEggPos.z, BLOCK_ID.DRAGON_EGG);
      this.rebuildChunkAndNeighbors(this.dragonEggPos.x, this.dragonEggPos.z);
      this.dragonEggUnclaimed = true;
      this.dragonRespawnAt = Date.now() + DRAGON_RESPAWN_MS;
      this.showToast('🏆🐉 ENDER EJDERHASINI YENDİN! Ejderha Yumurtasını al — almadan gidersen tekrar doğar!');
    } else {
      this.showToast(`🐉 Ender Ejderhasına vurdun! Can: ${d.hp}/${d.maxHp}`);
    }
    this.updateDragonBar();
  }

  private updateEnderDragon(dt: number, now: number): void {
    const d = this.enderDragon;
    if (!d) return;
    if (!d.active) {
      if (!this.dragonEggUnclaimed && this.dragonRespawnAt > 0 && Date.now() >= this.dragonRespawnAt) {
        this.respawnEnderDragon(true);
      }
      return;
    }
    d.mesh.visible = true;
    d.angle = (d.angle + dt * 0.55) % (Math.PI * 2);
    d.swoopPhase += dt * 0.85;

    const radius = 13.5;
    const swoop = Math.sin(d.swoopPhase) > 0.65 ? -4.2 : 0;
    const tx = Math.cos(d.angle) * radius;
    const tz = Math.sin(d.angle) * radius;
    const ty = 19.2 + Math.sin(d.swoopPhase * 2) * 1.4 + swoop;

    const dx = tx - d.x;
    const dz = tz - d.z;
    d.x = tx;
    d.y = ty;
    d.z = tz;
    d.mesh.position.set(d.x, d.y, d.z);
    d.mesh.rotation.y = Math.atan2(dx, dz);

    const { leftWingPivot, rightWingPivot } = d.mesh.userData as {
      leftWingPivot?: THREE.Group;
      rightWingPivot?: THREE.Group;
    };
    const flap = Math.sin(now * 0.008) * 0.52;
    if (leftWingPivot) leftWingPivot.rotation.z = flap;
    if (rightWingPivot) rightWingPivot.rotation.z = -flap;

    const distToPlayer = Math.hypot(d.x - this.playerX, d.y - (this.playerY + 1), d.z - this.playerZ);
    if (this.isPlaying && !this.isDead && distToPlayer < 2.6 && now >= d.nextAttackAt) {
      d.nextAttackAt = now + 2200;
      this.playerVy = 7.2;
      this.damagePlayer(2, '🐉 Ender Ejderhası çarptı!');
    }
  }

  private teleportEnderman(monster: Monster3D, nearPlayer: boolean): void {
    this.spawnParticles(monster.x, monster.y + 1.4, monster.z, 0xc084fc, 8);
    if (monster.underground && this.dimension === 'overworld') {
      const anchorX = nearPlayer && this.playerY < 10 ? this.playerX : monster.homeX;
      const anchorZ = nearPlayer && this.playerY < 10 ? this.playerZ : monster.homeZ;
      for (let attempt = 0; attempt < 18; attempt++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 2 + Math.random() * 4;
        const rx = Math.floor(anchorX + Math.cos(angle) * dist);
        const rz = Math.floor(anchorZ + Math.sin(angle) * dist);
        for (const ty of [6, 5, 7]) {
          const floorId = this.world.get(rx, ty - 1, rz);
          if (
            floorId !== BLOCK_ID.WATER &&
            floorId !== BLOCK_ID.LAVA &&
            this.world.isSolid(rx, ty - 1, rz) &&
            this.world.get(rx, ty, rz) === BLOCK_ID.EMPTY &&
            this.world.get(rx, ty + 1, rz) === BLOCK_ID.EMPTY &&
            this.world.get(rx, ty + 2, rz) === BLOCK_ID.EMPTY
          ) {
            monster.x = rx + 0.5;
            monster.y = ty + 0.05;
            monster.z = rz + 0.5;
            monster.vy = 0;
            monster.mesh.position.set(monster.x, monster.y, monster.z);
            this.spawnParticles(monster.x, monster.y + 1.4, monster.z, 0xe879f9, 8);
            return;
          }
        }
      }
      return;
    }

    const anchorX = nearPlayer ? this.playerX : monster.x;
    const anchorZ = nearPlayer ? this.playerZ : monster.z;
    for (let attempt = 0; attempt < 6; attempt++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = nearPlayer ? 4 + Math.random() * 5 : 6 + Math.random() * 10;
      const rx = Math.floor(anchorX + Math.cos(angle) * dist);
      const rz = Math.floor(anchorZ + Math.sin(angle) * dist);
      const sy = this.world.getSurfaceY(rx, rz);
      const topId = this.world.get(rx, sy, rz);
      if (topId !== BLOCK_ID.EMPTY && topId !== BLOCK_ID.WATER && topId !== BLOCK_ID.LAVA) {
        monster.x = rx + 0.5;
        monster.y = sy + 1.05;
        monster.z = rz + 0.5;
        monster.vy = 0;
        monster.mesh.position.set(monster.x, monster.y, monster.z);
        this.spawnParticles(monster.x, monster.y + 1.4, monster.z, 0xe879f9, 8);
        return;
      }
    }
  }

  private attackMonster(monster: Monster3D, rewardPlayer = true, overrideDamage?: number): void {
    const swordDamage: Record<SwordTier, number> =
      monster.kind === 'warden'
        ? {
            none: 1,
            wood: 2,
            stone: 2,
            iron: 4,
            gold: 4,
            diamond: 10,
          }
        : {
            none: 1,
            wood: 2,
            stone: 2,
            iron: 3,
            gold: 3,
            diamond: 4,
          };
    const dmg =
      overrideDamage ??
      (monster.kind === 'warden' && this.hasSledgehammer ? 15 : swordDamage[this.activeSword]);
    monster.hp -= dmg;
    if (monster.kind === 'enderman') {
      monster.provokedUntil = performance.now() + 18000;
    }
    const dx = monster.x - this.playerX;
    const dz = monster.z - this.playerZ;
    const len = Math.max(0.1, Math.hypot(dx, dz));
    this.tryMoveEntity(monster, (dx / len) * 0.65, (dz / len) * 0.65, 0.35, 1.7);

    this.spawnParticles(monster.x, monster.y + 0.9, monster.z, 0x4ade80, 8);
    if (rewardPlayer) {
      playMobBonkSound();
    }

    if (monster.hp <= 0) {
      this.defeatMonster(monster, rewardPlayer);
    } else {
      if (rewardPlayer) {
        const names: Record<MonsterSpawn['kind'], string> = {
          spider: 'Örümcek',
          cave_spider: 'Mağara Örümceği',
          skeleton: 'İskelet',
          zombie: 'Zombi',
          creeper: 'Creeper',
          enderman: 'Enderman',
          blaze: 'Blaze',
          warden: 'Warden',
        };
        this.showToast(`⚔️ ${names[monster.kind]} hasar aldı! Can: ${monster.hp}/${monster.maxHp}`);
      }
      if (monster.kind === 'enderman' && Math.random() < 0.75) {
        this.teleportEnderman(monster, true);
      }
    }
    if (monster.kind === 'warden') {
      this.updateDragonBar();
    }
  }

  private defeatMonster(monster: Monster3D, giveReward: boolean): void {
    monster.active = false;
    monster.mesh.visible = false;
    monster.fuseTimer = 0;
    monster.provokedUntil = 0;
    monster.respawnAt = performance.now() + (monster.kind === 'warden' ? 45000 : 14000);

    if (monster.kind === 'warden') {
      this.updateDragonBar();
    }

    if (giveReward) {
      const names: Record<MonsterSpawn['kind'], string> = {
        spider: 'Örümcek',
        cave_spider: 'Mağara Örümceği',
        skeleton: 'İskelet',
        zombie: 'Zombi',
        creeper: 'Creeper',
        enderman: 'Enderman',
        blaze: 'Blaze',
        warden: 'Warden',
      };
      if (monster.kind === 'warden') {
        this.addInv(BLOCK_ID.DIAMOND_ORE, 2);
        this.addInv(BLOCK_ID.EMERALD_ORE, 1);
        this.refreshHUD();
        this.showToast('🏆🌑 WARDEN YENİLDİ! +2 Elmas ve +1 Zümrüt çıktı!');
      } else if (monster.kind === 'enderman') {
        this.addInv(BLOCK_ID.ENDER_PEARL, 1);
        this.refreshHUD();
        this.showToast('🟣 Enderman yenildi! +1 Ender İncisi çıktı!');
      } else if (monster.kind === 'blaze') {
        this.addInv(BLOCK_ID.BLAZE_ROD, 1);
        this.refreshHUD();
        this.showToast('🔥 Blaze yenildi! +1 Blaze Çubuğu çıktı!');
      } else {
        this.showToast(`🎉 ${names[monster.kind]} yenildi!`);
      }
    }
  }

  private explodeCreeper(monster: Monster3D): void {
    playExplosionSound();
    this.spawnParticles(monster.x, monster.y + 0.8, monster.z, 0xfef08a, 18);
    this.spawnParticles(monster.x, monster.y + 0.8, monster.z, 0x4ade80, 14);

    const cx = Math.floor(monster.x);
    const cy = Math.floor(monster.y);
    const cz = Math.floor(monster.z);
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -1; dy <= 2; dy++) {
        for (let dz = -2; dz <= 2; dz++) {
          if (dx * dx + dy * dy + dz * dz <= 4) {
            const bid = this.world.get(cx + dx, cy + dy, cz + dz);
            if (bid !== BLOCK_ID.EMPTY && bid !== BLOCK_ID.BEDROCK) {
              this.world.set(cx + dx, cy + dy, cz + dz, BLOCK_ID.EMPTY);
            }
          }
        }
      }
    }
    this.minimapDirty = true;
    const touchedChunks = new Set<string>();
    for (let dx = -2; dx <= 2; dx += 2) {
      for (let dz = -2; dz <= 2; dz += 2) {
        touchedChunks.add(`${worldToChunk(cx + dx)},${worldToChunk(cz + dz)}`);
      }
    }
    for (const pair of touchedChunks) {
      const [rcx, rcz] = pair.split(',').map(Number);
      if (this.chunkMeshes.has(chunkKey(rcx, rcz))) {
        this.buildChunkMesh(rcx, rcz);
      }
    }

    const dist = Math.hypot(monster.x - this.playerX, monster.y - this.playerY, monster.z - this.playerZ);
    if (dist < 4.5) {
      this.playerVy = 7.5;
      this.damagePlayer(4, '💥 Creeper patladı!', true);
    } else {
      this.showToast('💥 Yakında bir Creeper patladı!');
    }
    this.defeatMonster(monster, false);
  }

  private overlapsEntity(
    ex: number,
    ey: number,
    ez: number,
    hw: number,
    height: number,
    bx: number,
    by: number,
    bz: number,
  ): boolean {
    return (
      ex + hw > bx &&
      ex - hw < bx + 1 &&
      ey + height > by &&
      ey < by + 1 &&
      ez + hw > bz &&
      ez - hw < bz + 1
    );
  }

  private collidesAt(x: number, y: number, z: number, hw: number, height: number): boolean {
    const minX = Math.floor(x - hw);
    const maxX = Math.floor(x + hw);
    const minY = Math.floor(y);
    const maxY = Math.floor(y + height - 0.02);
    const minZ = Math.floor(z - hw);
    const maxZ = Math.floor(z + hw);

    for (let bx = minX; bx <= maxX; bx++) {
      for (let by = minY; by <= maxY; by++) {
        for (let bz = minZ; bz <= maxZ; bz++) {
          if (by < 0 && this.dimension !== 'end') return true;
          if (this.world.isSolid(bx, by, bz)) return true;
        }
      }
    }
    return false;
  }

  private tryMoveEntity(
    ent: { x: number; y: number; z: number },
    dx: number,
    dz: number,
    hw: number,
    height: number,
    autoStep = false,
  ): boolean {
    let blocked = false;
    if (!this.collidesAt(ent.x + dx, ent.y, ent.z, hw, height)) {
      ent.x += dx;
    } else if (autoStep) {
      const stepY = Math.floor(ent.y) + 1.001;
      if (
        !this.collidesAt(ent.x, stepY, ent.z, hw, height) &&
        !this.collidesAt(ent.x + dx, stepY, ent.z, hw, height)
      ) {
        ent.y = stepY;
        ent.x += dx;
      } else {
        blocked = true;
      }
    } else {
      blocked = true;
    }

    if (!this.collidesAt(ent.x, ent.y, ent.z + dz, hw, height)) {
      ent.z += dz;
    } else if (autoStep) {
      const stepY = Math.floor(ent.y) + 1.001;
      if (
        !this.collidesAt(ent.x, stepY, ent.z, hw, height) &&
        !this.collidesAt(ent.x, stepY, ent.z + dz, hw, height)
      ) {
        ent.y = stepY;
        ent.z += dz;
      } else {
        blocked = true;
      }
    } else {
      blocked = true;
    }
    return blocked;
  }

  private loop = (now: number): void => {
    if (this.disposed) return;
    if (this.externalAppPaused) {
      this.lastFrameTime = now;
      this.rafId = requestAnimationFrame(this.loop);
      return;
    }
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    this.updateDayNightAndWeather(dt);
    this.updateClouds(dt);
    this.updateRain(dt);
    this.updatePlayer(dt, now);
    this.updateHoldActions(dt, now);
    this.syncChunks(1);
    this.updateNearestTorchLights();
    if (this.dimension === 'overworld') {
      this.updateAnimals(dt, now);
      this.updateVillagersAndGolem(dt, now);
      this.updateEggs(dt);
      this.updateSaplings(now);
    } else if (this.dimension === 'end') {
      this.updateEnderDragon(dt, now);
    }
    this.updateMonsters(dt, now);
    this.updateArrows(dt);
    this.updateParticles(dt);
    this.updateCamera();
    this.updateHoverCursor(now);
    if (now - this.lastMinimapAt > 260) {
      this.lastMinimapAt = now;
      this.renderMinimap();
    }

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(this.loop);
  };

  private updateDayNightAndWeather(dt: number): void {
    if (this.dimension === 'nether') {
      this.isDaylight = false;
      this.sunGroup.visible = false;
      this.moonGroup.visible = false;
      (this.stars.material as THREE.PointsMaterial).opacity = 0;
      this._tmpColor.setHex(0x450a0a);
      (this.scene.background as THREE.Color).copy(this._tmpColor);
      (this.scene.fog as THREE.Fog).color.copy(this._tmpColor);
      this.hemiLight.intensity = 0.72;
      this.sunLight.intensity = 0.35;
      this.statTimeEl.textContent = '🔥 Nether';
      this.statWeatherEl.textContent = '🌋 Sıcak';
      return;
    }
    if (this.dimension === 'end') {
      this.isDaylight = false;
      this.sunGroup.visible = false;
      this.moonGroup.visible = false;
      this.stars.position.set(this.playerX, 0, this.playerZ);
      (this.stars.material as THREE.PointsMaterial).opacity = 0.95;
      this._tmpColor.setHex(0x130924);
      (this.scene.background as THREE.Color).copy(this._tmpColor);
      (this.scene.fog as THREE.Fog).color.copy(this._tmpColor);
      this.hemiLight.intensity = 0.78;
      this.sunLight.intensity = 0.45;
      this.statTimeEl.textContent = '🌌 End';
      this.statWeatherEl.textContent = '✨ Uzay';
      return;
    }

    // Yavaş gece-gündüz döngüsü (7 dakika)
    this.dayTime = (this.dayTime + dt / 420) % 1;
    const angle = this.dayTime * Math.PI * 2;
    const daylight = Math.max(0, Math.sin(angle));
    this.isDaylight = daylight > 0.25 && this.weatherState === 'clear';

    this.sunGroup.position.set(this.playerX + Math.cos(angle) * 28, 12 + Math.sin(angle) * 18, this.playerZ - 32);
    this.moonGroup.position.set(this.playerX - Math.cos(angle) * 28, 12 - Math.sin(angle) * 18, this.playerZ - 32);
    this.stars.position.set(this.playerX, 0, this.playerZ);
    this.sunGroup.visible = this.sunGroup.position.y > 10;
    this.moonGroup.visible = this.moonGroup.position.y > 10;

    this.sunLight.position.copy(this.sunGroup.position);
    this.sunLight.intensity = 0.16 + daylight * 0.95;
    this.hemiLight.intensity = 0.35 + daylight * 0.62;

    const starMat = this.stars.material as THREE.PointsMaterial;
    starMat.opacity = Math.max(0, (0.35 - daylight) * 2.8);

    const baseSky =
      this.weatherState === 'rain'
        ? 0x5c8ab5
        : this.season === 'winter'
          ? 0xa5d8ff
          : 0x7ec8ff;
    this._skyDayColor.setHex(baseSky);
    if (daylight > 0.25) {
      this._tmpColor.copy(this._skyDayColor).lerp(this._skySunsetColor, Math.max(0, (0.42 - daylight) * 2.5));
    } else {
      this._tmpColor.copy(this._skyNightColor).lerp(this._skySunsetColor, daylight * 3);
    }

    (this.scene.background as THREE.Color).copy(this._tmpColor);
    (this.scene.fog as THREE.Fog).color.copy(this._tmpColor);

    const newTimeLabel =
      daylight < 0.15 ? '🌙 Gece' : daylight < 0.35 ? '🌅 Akşam' : '☀️ Gündüz';
    if (this.statTimeEl.textContent !== newTimeLabel) {
      this.statTimeEl.textContent = newTimeLabel;
    }

    // Doğal hava döngüsü: Yağmur dindiğinde güneşli havaya döner (yağmurdan sonra kar yağmaz); kış/kar ayrı ve nadir gelir!
    if (this.isPlaying && !this.isDead) {
      this.weatherCountdown -= dt;
      if (this.weatherCountdown <= 0) {
        if (this.weatherState === 'clear') {
          if (Math.random() < 0.3) {
            this.weatherState = 'snow';
            this.isRaining = false;
            this.weatherCountdown = 55 + Math.random() * 20;
            this.setSeason('winter', true);
            this.applyPrecipitationVisuals();
            this.showToast('🌨️❄️ Nadir bir kış başladı! Kar yağıyor ve sular buza dönüştü!');
          } else {
            this.weatherState = 'rain';
            this.isRaining = true;
            this.weatherCountdown = 18 + Math.random() * 8;
            this.applyPrecipitationVisuals();
            this.statWeatherEl.textContent = '🌧️ Yağmurlu';
            this.showToast('🌧️ Hafif yağmur başladı!');
          }
        } else if (this.weatherState === 'rain') {
          this.weatherState = 'clear';
          this.isRaining = false;
          this.weatherCountdown = 115 + Math.random() * 65;
          this.applyPrecipitationVisuals();
          this.statWeatherEl.textContent = '🌤️ Açık';
          this.showToast('☀️ Yağmur dindi, hava açıldı!');
        } else {
          this.weatherState = 'clear';
          this.isRaining = false;
          this.weatherCountdown = 120 + Math.random() * 70;
          this.setSeason('summer', true);
          this.applyPrecipitationVisuals();
          this.showToast('☀️ Kar dindi, hava açıldı ve buzlar eridi!');
        }
      }
    }
  }

  private updateClouds(dt: number): void {
    for (const c of this.clouds) {
      c.position.x += 0.7 * dt;
      if (c.position.x > this.playerX + 52) {
        c.position.x -= 104;
      } else if (c.position.x < this.playerX - 52) {
        c.position.x += 104;
      }
      if (c.position.z > this.playerZ + 52) {
        c.position.z -= 104;
      } else if (c.position.z < this.playerZ - 52) {
        c.position.z += 104;
      }
    }
  }

  private updateRain(dt: number): void {
    if (this.dimension !== 'overworld' || this.weatherState === 'clear') return;
    const isSnow = this.weatherState === 'snow';
    const swayClock = performance.now() * 0.002;
    for (let i = 0; i < this.rainDrops.length; i++) {
      const drop = this.rainDrops[i];
      if (isSnow) {
        drop.position.y -= 3.2 * dt;
        drop.position.x += Math.sin(swayClock + i) * 0.85 * dt;
      } else {
        drop.position.y -= 11 * dt;
        drop.position.x -= 1.0 * dt;
      }

      const bx = Math.floor(drop.position.x);
      const by = Math.floor(drop.position.y);
      const bz = Math.floor(drop.position.z);
      if (drop.position.y < 1 || this.world.isSolid(bx, by, bz)) {
        drop.position.set(
          this.playerX + (Math.random() - 0.5) * 28,
          Math.max(this.playerY + 14, 22) + Math.random() * 6,
          this.playerZ + (Math.random() - 0.5) * 28,
        );
      }
    }
  }

  private updatePlayer(dt: number, now: number): void {
    if (!this.isPlaying) {
      this.camYaw = Math.sin(now * 0.00055) * 0.45;
      this.steveMesh.visible = true;
      this.steveMesh.rotation.y = 0;
      return;
    }
    if (this.isDead || this.modalOpen) return;

    if (this.keys.has('KeyQ')) {
      this.camYaw += 2.5 * dt;
      this.steveMesh.rotation.y = Math.atan2(-Math.sin(this.camYaw), -Math.cos(this.camYaw));
    }
    if (this.keys.has('KeyE')) {
      this.camYaw -= 2.5 * dt;
      this.steveMesh.rotation.y = Math.atan2(-Math.sin(this.camYaw), -Math.cos(this.camYaw));
    }

    let forward = -this.joyY;
    let strafe = this.joyX;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;
    // Hem A/D hem Sağ/Sol ok tuşları sağa-sola yürütür!
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafe -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafe += 1;

    const isLiquid = (id: number) => id === BLOCK_ID.WATER || id === BLOCK_ID.LAVA;
    const pxFloor = Math.floor(this.playerX);
    const pzFloor = Math.floor(this.playerZ);
    const preFootBlock = this.world.get(pxFloor, Math.floor(this.playerY + 0.1), pzFloor);
    const preTorsoBlock = this.world.get(pxFloor, Math.floor(this.playerY + 1.0), pzFloor);
    const preHeadBlock = this.world.get(pxFloor, Math.floor(this.playerY + 1.45), pzFloor);
    const groundBelow = this.world.get(pxFloor, Math.floor(this.playerY - 0.1), pzFloor);
    const preInLava = preFootBlock === BLOCK_ID.LAVA || preTorsoBlock === BLOCK_ID.LAVA || preHeadBlock === BLOCK_ID.LAVA;
    this.inWater = isLiquid(preFootBlock) || isLiquid(preTorsoBlock);
    this.headUnderwater = isLiquid(preHeadBlock);

    const sin = Math.sin(this.camYaw);
    const cos = Math.cos(this.camYaw);
    let moveX = -sin * forward + cos * strafe;
    let moveZ = -cos * forward - sin * strafe;
    const len = Math.hypot(moveX, moveZ);

    const speed = this.isFlying
      ? 8.6
      : this.hunger <= 0
        ? preInLava
          ? 1.4
          : this.inWater
            ? 2.4
            : 2.3
        : preInLava
          ? 2.1
          : this.inWater
            ? 4.8
            : groundBelow === BLOCK_ID.ICE
              ? 6.6
              : 5.6;
    let hitWall = false;
    if (len > 0.01) {
      const moveScale = Math.min(1, len);
      moveX = (moveX / len) * speed * moveScale * dt;
      moveZ = (moveZ / len) * speed * moveScale * dt;

      const pRef = { x: this.playerX, y: this.playerY, z: this.playerZ };
      hitWall = this.tryMoveEntity(pRef, moveX, moveZ, 0.28, 1.72, (this.playerOnGround || this.isFlying) && !this.inWater);
      this.playerX = pRef.x;
      this.playerY = pRef.y;
      this.playerZ = pRef.z;

      this.steveMesh.rotation.y = Math.atan2(moveX, moveZ);
      this.walkPhase += dt * (this.hunger <= 0 ? 7 : this.inWater ? 14 : 11);
      if (!this.isImmortal) {
        this.hungerDrainAcc += dt * (this.isHardcore ? 0.012 : 0.005);
      }
    } else {
      this.walkPhase = 0;
    }

    if (this.isImmortal) {
      this.hunger = MAX_HUNGER;
      this.hungerDrainAcc = 0;
    } else if (this.hunger > 0 && this.hungerDrainAcc >= 1) {
      this.hungerDrainAcc -= 1;
      this.hunger -= 1;
      this.refreshHUD();
      if (this.hunger === 0) {
        this.showToast('🍗 Açlığın bitti! Yavaş yürüyorsun, G ile yemek ye!');
      } else if (this.hunger <= 2) {
        this.showToast('🍗 Karnın acıktı! G tuşuyla veya 🍎 butonuyla yemek ye!');
      }
    } else if (this.hunger <= 0 && this.hungerDrainAcc >= 12.0) {
      this.hungerDrainAcc = 0;
      this.damagePlayer(1, '🍗 Açlıktan canın azaldı!');
    }

    const swing = Math.sin(this.walkPhase) * 0.65;
    const { bodyPivot, leftLegPivot, rightLegPivot, leftArmPivot, rightArmPivot } = this.steveMesh.userData as {
      bodyPivot?: THREE.Group;
      leftLegPivot: THREE.Group;
      rightLegPivot: THREE.Group;
      leftArmPivot: THREE.Group;
      rightArmPivot: THREE.Group;
    };

    const targetTilt = this.inWater && !preInLava ? (len > 0.01 ? 1.32 : 0.35) : 0;
    this.swimTilt += (targetTilt - this.swimTilt) * Math.min(1, dt * 10);
    if (bodyPivot) {
      bodyPivot.rotation.x = this.swimTilt;
    }

    if (this.inWater && !preInLava) {
      const swimClock = now * 0.012;
      if (len > 0.01) {
        leftArmPivot.rotation.x = -2.35 + Math.sin(swimClock) * 0.85;
        rightArmPivot.rotation.x =
          now < this.armSwingUntil ? -1.4 : -2.35 - Math.sin(swimClock) * 0.85;
        leftLegPivot.rotation.x = Math.sin(swimClock * 1.6) * 0.55;
        rightLegPivot.rotation.x = -Math.sin(swimClock * 1.6) * 0.55;
        if (now - this.lastSplashAt > 140) {
          this.lastSplashAt = now;
          this.spawnParticles(this.playerX, this.playerY + 0.7, this.playerZ, 0xbae6fd, 3);
        }
      } else {
        leftArmPivot.rotation.x = -1.1 + Math.sin(swimClock * 0.6) * 0.28;
        rightArmPivot.rotation.x =
          now < this.armSwingUntil ? -1.4 : -1.1 - Math.sin(swimClock * 0.6) * 0.28;
        leftLegPivot.rotation.x = Math.sin(swimClock * 0.8) * 0.25;
        rightLegPivot.rotation.x = -Math.sin(swimClock * 0.8) * 0.25;
      }
    } else {
      leftLegPivot.rotation.x = swing;
      rightLegPivot.rotation.x = -swing;
      leftArmPivot.rotation.x = this.inWater ? -1.1 + swing * 0.5 : -swing;
      rightArmPivot.rotation.x = now < this.armSwingUntil ? -1.4 : this.inWater ? -1.1 - swing * 0.5 : swing;
    }

    if (this.isFlying) {
      this.jumpsUsed = 0;
      const goingUp = this.keys.has('Space');
      const goingDown = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      this.playerVy = goingUp ? 6.2 : goingDown ? -6.2 : 0;
    } else if (this.inWater) {
      this.jumpsUsed = 0;
      if (preInLava) {
        if (this.keys.has('Space')) {
          this.playerVy = 4.2;
        } else {
          this.playerVy = Math.max(-2.2, this.playerVy - 6.5 * dt);
        }
      } else {
        const diving =
          this.keys.has('ShiftLeft') ||
          this.keys.has('ShiftRight') ||
          (len > 0.01 && this.camPitch > 0.35);
        const rising = this.keys.has('Space') || (len > 0.01 && this.camPitch < -0.25);
        if (this.keys.has('Space')) {
          if (hitWall && !this.headUnderwater) {
            this.playerVy = 6.2;
          } else {
            this.playerVy = 4.6;
          }
        } else if (diving) {
          this.playerVy = -3.4;
        } else if (rising) {
          this.playerVy = Math.min(3.4, -this.camPitch * 4.5);
        } else if (!this.headUnderwater) {
          const targetVy = Math.sin(now * 0.005) * 0.35;
          this.playerVy += (targetVy - this.playerVy) * Math.min(1, dt * 8);
        } else {
          this.playerVy = Math.max(-0.85, this.playerVy - 2.0 * dt);
        }
      }
    } else {
      if (this.keys.has('Space') && this.playerOnGround) {
        this.playerVy = 7.4;
        this.playerOnGround = false;
        this.jumpsUsed = 1;
        playJumpSound();
      }
      this.playerVy -= 21 * dt;
    }

    const nextY = this.playerY + this.playerVy * dt;
    if (this.collidesAt(this.playerX, nextY, this.playerZ, 0.28, 1.72)) {
      if (this.playerVy < 0) {
        // Düşerken çarpılan bloğun tam üst yüzeyine oturt (asla bloğun içine gömülmez!)
        this.playerY = Math.floor(nextY) + 1.001;
        this.playerOnGround = true;
        this.jumpsUsed = 0;
        if (this.isFlying) {
          this.isFlying = false;
        }
      }
      this.playerVy = 0;
    } else {
      this.playerY = nextY;
      this.playerOnGround = false;
    }

    this.steveMesh.position.set(this.playerX, this.playerY, this.playerZ);
    this.steveMesh.visible = this.camMode !== 'first';

    // End boşluğuna düşme
    if (this.dimension === 'end' && this.playerY < -4) {
      if (this.isImmortal) {
        this.playerX = this.endWorld.spawnPos.x;
        this.playerY = this.endWorld.spawnPos.y;
        this.playerZ = this.endWorld.spawnPos.z;
        this.playerVy = 0;
        return;
      }
      this.invulnerableUntil = 0;
      this.damagePlayer(MAX_HP, '🌌 End boşluğuna düştün!');
      return;
    }

    // Ender Ejderhasının yumurtasına yaklaşınca otomatik al
    if (this.dimension === 'end' && this.dragonEggUnclaimed) {
      const ex = this.dragonEggPos.x + 0.5;
      const ez = this.dragonEggPos.z + 0.5;
      if (Math.hypot(this.playerX - ex, this.playerY - this.dragonEggPos.y, this.playerZ - ez) < 1.6) {
        this.claimDragonEgg();
        return;
      }
    }

    const footBlock = this.world.get(
      Math.floor(this.playerX),
      Math.floor(this.playerY + 0.1),
      Math.floor(this.playerZ),
    );
    const torsoBlock = this.world.get(
      Math.floor(this.playerX),
      Math.floor(this.playerY + 1.0),
      Math.floor(this.playerZ),
    );
    const headBlock = this.world.get(
      Math.floor(this.playerX),
      Math.floor(this.playerY + 1.45),
      Math.floor(this.playerZ),
    );
    this.inWater = isLiquid(footBlock) || isLiquid(torsoBlock);
    this.headUnderwater = isLiquid(headBlock);
    if (headBlock === BLOCK_ID.LAVA) {
      this.underwaterTintEl.className = 'lava';
    } else if (headBlock === BLOCK_ID.WATER) {
      this.underwaterTintEl.className = 'water';
    } else {
      this.underwaterTintEl.className = 'hidden';
    }

    // Sıvı altı oksijen aparatı ve boğulma mekaniği (Su ve Lav içinde)
    if (this.isImmortal) {
      this.oxygen = MAX_OXYGEN;
      this.oxygenDrainAcc = 0;
      this.drownTickAcc = 0;
    } else if (this.headUnderwater) {
      this.drownTickAcc = 0;
      this.oxygenDrainAcc += dt;
      if (this.oxygenDrainAcc >= 1.2) {
        this.oxygenDrainAcc -= 1.2;
        if (this.oxygen > 0) {
          this.oxygen -= 1;
          this.refreshHUD();
          if (this.oxygen === 4) {
            this.showToast('🫧 Sıvının altında nefesin azalıyor! SPACE ile yukarı yüz!');
          }
        } else {
          this.damagePlayer(1, '🫧 Sıvı altında nefesin bitti! Yüzeye çık!');
        }
      }
    } else if (this.oxygen < MAX_OXYGEN) {
      this.oxygenDrainAcc = 0;
      this.drownTickAcc += dt * 3.5;
      if (this.drownTickAcc >= 1) {
        const gain = Math.floor(this.drownTickAcc);
        this.drownTickAcc -= gain;
        this.oxygen = Math.min(MAX_OXYGEN, this.oxygen + gain);
        this.refreshHUD();
      }
    }
    if (footBlock === BLOCK_ID.LAVA || torsoBlock === BLOCK_ID.LAVA || headBlock === BLOCK_ID.LAVA) {
      this.spawnParticles(this.playerX, this.playerY + 0.8, this.playerZ, 0xf97316, 4);
      this.damagePlayer(3, '🔥 Lava girdin! Yanıyorsun!');
    } else if (now >= this.portalCooldownUntil) {
      if (footBlock === BLOCK_ID.NETHER_PORTAL || torsoBlock === BLOCK_ID.NETHER_PORTAL) {
        this.switchDimension(now, this.dimension === 'nether' ? 'overworld' : 'nether');
      } else if (footBlock === BLOCK_ID.END_PORTAL || torsoBlock === BLOCK_ID.END_PORTAL) {
        this.switchDimension(now, this.dimension === 'end' ? 'overworld' : 'end');
      }
    }
  }

  private updateAnimals(dt: number, now: number): void {
    for (const a of this.animals) {
      a.mesh.visible = this.isPlaying;
    }
    if (!this.isPlaying) return;
    for (let i = this.animals.length - 1; i >= 0; i--) {
      const a = this.animals[i];
      const footBlock = this.world.get(Math.floor(a.x), Math.floor(a.y + 0.05), Math.floor(a.z));
      const belowBlock = this.world.get(Math.floor(a.x), Math.floor(a.y - 0.15), Math.floor(a.z));
      if (footBlock === BLOCK_ID.LAVA || belowBlock === BLOCK_ID.LAVA) {
        this.spawnParticles(a.x, a.y + 0.5, a.z, 0xf97316, 8);
        playHurtSound();
        this.scene.remove(a.mesh);
        this.animals.splice(i, 1);
        for (let k = i; k < this.animals.length; k++) {
          this.animals[k].mesh.userData.index = k;
        }
        continue;
      }
      const distPlayer = Math.hypot(this.playerX - a.x, this.playerZ - a.z);
      const inBamboo = this.world.getBiomeAt(Math.floor(a.x), Math.floor(a.z)) === 'bamboo';

      if (a.kind === 'panda') {
        if (distPlayer > 32 || !inBamboo) {
          for (let attempt = 0; attempt < 24; attempt++) {
            const angle = Math.random() * Math.PI * 2;
            const r = 8 + Math.random() * 16;
            const rx = Math.floor(this.playerX + Math.cos(angle) * r);
            const rz = Math.floor(this.playerZ + Math.sin(angle) * r);
            if (this.world.getBiomeAt(rx, rz) === 'bamboo') {
              const sy = this.world.getSurfaceY(rx, rz);
              const topId = this.world.get(rx, sy, rz);
              if (
                topId !== BLOCK_ID.WATER &&
                topId !== BLOCK_ID.LAVA &&
                this.world.get(rx, sy + 1, rz) === BLOCK_ID.EMPTY
              ) {
                a.x = rx + 0.5;
                a.y = sy + 1.05;
                a.z = rz + 0.5;
                a.vy = 0;
                break;
              }
            }
          }
        }
        if (now >= a.nextDecisionAt) {
          a.isIdle = Math.random() < 0.55;
          if (!a.isIdle) {
            a.yaw = Math.random() * Math.PI * 2;
          }
          a.nextDecisionAt = now + 3000 + Math.random() * 3000;
        }
      } else {
        // Bambu ormanında panda dışında hiçbir hayvan bulunmasın
        if (inBamboo) {
          let movedOut = false;
          for (let attempt = 0; attempt < 20; attempt++) {
            const anchorX = attempt < 10 ? this.playerX : 0;
            const anchorZ = attempt < 10 ? this.playerZ : 0;
            const angle = Math.random() * Math.PI * 2;
            const r = 4 + Math.random() * 16;
            const rx = Math.floor(anchorX + Math.cos(angle) * r);
            const rz = Math.floor(anchorZ + Math.sin(angle) * r);
            if (this.world.getBiomeAt(rx, rz) !== 'bamboo') {
              const sy = this.world.getSurfaceY(rx, rz);
              const topId = this.world.get(rx, sy, rz);
              if (topId !== BLOCK_ID.WATER && topId !== BLOCK_ID.LAVA) {
                a.x = rx + 0.5;
                a.y = sy + 1.05;
                a.z = rz + 0.5;
                a.vy = 0;
                movedOut = true;
                break;
              }
            }
          }
          if (!movedOut) {
            const sy = this.world.getSurfaceY(0, 0);
            a.x = 0.5;
            a.y = sy + 1.05;
            a.z = 0.5;
            a.vy = 0;
          }
        }

        if (a.kind === 'dog') {
          if (distPlayer > 28) {
            for (let attempt = 0; attempt < 16; attempt++) {
              const angle = Math.random() * Math.PI * 2;
              const r = 2 + Math.random() * 8;
              const rx = Math.floor(this.playerX + Math.cos(angle) * r);
              const rz = Math.floor(this.playerZ + Math.sin(angle) * r);
              if (this.world.getBiomeAt(rx, rz) !== 'bamboo') {
                const sy = this.world.getSurfaceY(rx, rz);
                const topId = this.world.get(rx, sy, rz);
                if (topId !== BLOCK_ID.WATER && topId !== BLOCK_ID.LAVA) {
                  a.x = rx + 0.5;
                  a.y = sy + 1.05;
                  a.z = rz + 0.5;
                  a.vy = 0;
                  break;
                }
              }
            }
            a.isIdle = false;
          } else {
            const dx = this.playerX - a.x;
            const dz = this.playerZ - a.z;
            if (distPlayer > 3.5 && distPlayer < 16) {
              a.yaw = Math.atan2(dx, dz);
              a.isIdle = false;
            } else if (distPlayer <= 3.5) {
              a.isIdle = true;
            } else {
              a.isIdle = false;
            }
          }
        } else {
          if (distPlayer > 44) {
            for (let attempt = 0; attempt < 16; attempt++) {
              const angle = Math.random() * Math.PI * 2;
              const r = 14 + Math.random() * 14;
              const rx = Math.floor(this.playerX + Math.cos(angle) * r);
              const rz = Math.floor(this.playerZ + Math.sin(angle) * r);
              if (this.world.getBiomeAt(rx, rz) !== 'bamboo') {
                const sy = this.world.getSurfaceY(rx, rz);
                const topId = this.world.get(rx, sy, rz);
                if (topId !== BLOCK_ID.WATER && topId !== BLOCK_ID.LAVA) {
                  a.x = rx + 0.5;
                  a.y = sy + 1.05;
                  a.z = rz + 0.5;
                  a.vy = 0;
                  break;
                }
              }
            }
          }
          if (now >= a.nextDecisionAt) {
            a.isIdle = Math.random() < 0.45;
            if (!a.isIdle) {
              a.yaw = Math.random() * Math.PI * 2;
            }
            a.nextDecisionAt = now + 2400 + Math.random() * 2800;
          }
        }
      }

      if (!a.isIdle) {
        const dx = Math.sin(a.yaw) * a.speed * dt;
        const dz = Math.cos(a.yaw) * a.speed * dt;
        const nextBiome = this.world.getBiomeAt(Math.floor(a.x + dx), Math.floor(a.z + dz));
        const blockedByBiome =
          (a.kind === 'panda' && inBamboo && nextBiome !== 'bamboo') ||
          (a.kind !== 'panda' && nextBiome === 'bamboo');

        if (blockedByBiome) {
          if (a.kind !== 'dog') {
            a.yaw += Math.PI + (Math.random() - 0.5) * 0.8;
          }
        } else {
          const blocked = this.tryMoveEntity(a, dx, dz, 0.3, 0.9, Math.abs(a.vy) < 0.1);
          if (blocked && a.kind !== 'dog') {
            a.yaw += Math.PI + (Math.random() - 0.5) * 0.8;
          }
        }
      }

      a.vy -= 20 * dt;
      const ny = a.y + a.vy * dt;
      if (this.collidesAt(a.x, ny, a.z, 0.3, 0.9)) {
        if (a.vy < 0) a.y = Math.floor(ny) + 1.001;
        a.vy = 0;
      } else {
        a.y = ny;
      }

      a.mesh.position.set(a.x, a.y, a.z);
      a.mesh.rotation.y = a.yaw;

      if (a.kind === 'chicken' && now >= a.nextEggAt) {
        a.nextEggAt = now + 28000 + Math.random() * 20000;
        if (this.eggs.length < 4) {
          const eggMesh = createEggModel();
          eggMesh.position.set(a.x, a.y + 0.1, a.z);
          this.scene.add(eggMesh);
          this.eggs.push({ mesh: eggMesh, x: a.x, y: a.y + 0.1, z: a.z, vy: 2.5 });
        }
      }
    }
  }

  private updateVillagersAndGolem(dt: number, now: number): void {
    const vc = this.world.villageCenter;
    const maxR = this.world.villageRadius;
    const homeDist = Math.hypot(
      this.playerX - this.world.spawnPos.x,
      this.playerZ - this.world.spawnPos.z,
    );
    const villageDist = Math.hypot(this.playerX - vc.x, this.playerZ - vc.z);
    const villageLoaded = this.isPlaying && Math.min(homeDist, villageDist) <= 52;
    for (const v of this.villagers) {
      v.mesh.visible = villageLoaded;
    }
    if (this.golem) {
      this.golem.mesh.visible = villageLoaded && this.golem.active;
    }
    if (!villageLoaded) return;

    for (const v of this.villagers) {
      const vDist = Math.hypot(v.x - vc.x, v.z - vc.z);
      if (vDist > maxR - 1) {
        v.isIdle = false;
        v.yaw = Math.atan2(vc.x - v.x, vc.z - v.z);
      } else if (now >= v.nextDecisionAt) {
        v.isIdle = Math.random() < 0.55;
        if (!v.isIdle) {
          v.yaw = Math.random() * Math.PI * 2;
        }
        v.nextDecisionAt = now + 3200 + Math.random() * 3000;
      }
      if (!v.isIdle) {
        let vxStep = Math.sin(v.yaw) * 0.28 * dt;
        let vzStep = Math.cos(v.yaw) * 0.28 * dt;
        const nextVDist = Math.hypot(v.x + vxStep - vc.x, v.z + vzStep - vc.z);
        if (nextVDist > maxR - 0.5 && nextVDist > vDist) {
          v.yaw = Math.atan2(vc.x - v.x, vc.z - v.z);
          vxStep = Math.sin(v.yaw) * 0.28 * dt;
          vzStep = Math.cos(v.yaw) * 0.28 * dt;
        }
        const blocked = this.tryMoveEntity(
          v,
          vxStep,
          vzStep,
          0.28,
          1.6,
          Math.abs(v.vy) < 0.1,
        );
        if (blocked) {
          v.yaw += Math.PI + (Math.random() - 0.5) * 0.8;
        }
      }

      v.vy -= 20 * dt;
      const ny = v.y + v.vy * dt;
      if (this.collidesAt(v.x, ny, v.z, 0.28, 1.6)) {
        if (v.vy < 0) v.y = Math.floor(ny) + 1.001;
        v.vy = 0;
      } else {
        v.y = ny;
      }
      v.mesh.position.set(v.x, v.y, v.z);
      v.mesh.rotation.y = v.yaw;
    }

    if (!this.golem) return;
    const g = this.golem;
    if (!g.active) {
      if (now >= g.respawnAt) {
        g.x = this.world.golemSpawn.x;
        g.y = this.world.golemSpawn.y;
        g.z = this.world.golemSpawn.z;
        g.vy = 0;
        g.hp = g.maxHp;
        g.angryAtPlayerUntil = 0;
        g.active = true;
        g.mesh.visible = true;
      }
      return;
    }
    const eyeMat = g.mesh.userData.eyeMat as THREE.MeshBasicMaterial | undefined;
    const isAngryAtPlayer = now < g.angryAtPlayerUntil && this.isPlaying && !this.isDead;
    if (eyeMat) {
      eyeMat.color.setHex(isAngryAtPlayer ? 0xef4444 : 0x0f172a);
    }

    let speed = 0.45;
    if (isAngryAtPlayer) {
      const playerInVillage = Math.hypot(this.playerX - vc.x, this.playerZ - vc.z) <= maxR;
      const dx = this.playerX - g.x;
      const dz = this.playerZ - g.z;
      const dist = Math.hypot(dx, this.playerY - g.y, dz);
      if (playerInVillage) {
        g.yaw = Math.atan2(dx, dz);
        speed = 2.6;
        if (dist < 1.8 && now >= g.nextAttackAt) {
          g.nextAttackAt = now + 1100;
          this.playerVy = 8.5;
          this.damagePlayer(4, '🛡️ Demir Golem vurdu!');
        }
      } else {
        g.yaw = Math.atan2(vc.x - g.x, vc.z - g.z);
        speed = Math.hypot(g.x - vc.x, g.z - vc.z) > 2.0 ? 1.1 : 0;
      }
    } else {
      // Sadece köy sınırları içindeki düşmanları (yakındaki canavarları) avlar, köyden ayrılmaz!
      let targetM: Monster3D | null = null;
      let best = 22;
      for (const m of this.monsters) {
        if (!m.active) continue;
        if (m.kind === 'enderman' && now >= m.provokedUntil) continue;
        if (Math.hypot(m.x - vc.x, m.z - vc.z) > maxR + 1.5) continue;
        const d = Math.hypot(m.x - g.x, m.y - g.y, m.z - g.z);
        if (d < best) {
          best = d;
          targetM = m;
        }
      }
      if (targetM) {
        g.yaw = Math.atan2(targetM.x - g.x, targetM.z - g.z);
        speed = 2.6;
        if (best < 2.1 && now >= g.nextAttackAt) {
          g.nextAttackAt = now + 850;
          this.attackMonster(targetM, false, 4);
        }
      } else if (now >= g.nextDecisionAt) {
        g.yaw = Math.random() * Math.PI * 2;
        g.nextDecisionAt = now + 2200 + Math.random() * 2000;
      }
    }

    const curDist = Math.hypot(g.x - vc.x, g.z - vc.z);
    if (curDist > maxR - 1.5) {
      g.yaw = Math.atan2(vc.x - g.x, vc.z - g.z);
    }
    let stepX = Math.sin(g.yaw) * speed * dt;
    let stepZ = Math.cos(g.yaw) * speed * dt;
    const nextDist = Math.hypot(g.x + stepX - vc.x, g.z + stepZ - vc.z);
    if (nextDist > maxR && nextDist > curDist) {
      g.yaw = Math.atan2(vc.x - g.x, vc.z - g.z);
      stepX = Math.sin(g.yaw) * speed * dt;
      stepZ = Math.cos(g.yaw) * speed * dt;
    }

    const gBlocked = this.tryMoveEntity(
      g,
      stepX,
      stepZ,
      0.45,
      2.3,
      Math.abs(g.vy) < 0.1,
    );
    if (gBlocked && !isAngryAtPlayer) {
      g.yaw += Math.PI + (Math.random() - 0.5) * 0.8;
    }

    if (Math.hypot(g.x - vc.x, g.z - vc.z) > maxR + 2) {
      g.x = this.world.golemSpawn.x;
      g.y = this.world.golemSpawn.y;
      g.z = this.world.golemSpawn.z;
      g.vy = 0;
    }

    g.vy -= 20 * dt;
    const ny = g.y + g.vy * dt;
    if (this.collidesAt(g.x, ny, g.z, 0.45, 2.3)) {
      if (g.vy < 0) g.y = Math.floor(ny) + 1.001;
      g.vy = 0;
    } else {
      g.y = ny;
    }
    g.mesh.position.set(g.x, g.y, g.z);
    g.mesh.rotation.y = g.yaw;
  }

  private updateEggs(dt: number): void {
    for (let i = this.eggs.length - 1; i >= 0; i--) {
      const egg = this.eggs[i];
      egg.vy -= 16 * dt;
      const ny = egg.y + egg.vy * dt;
      if (this.collidesAt(egg.x, ny, egg.z, 0.12, 0.3)) {
        if (egg.vy < 0) egg.y = Math.floor(ny) + 1.001;
        egg.vy = 0;
      } else {
        egg.y = ny;
      }
      egg.mesh.position.set(egg.x, egg.y, egg.z);
      egg.mesh.rotation.y += 1.6 * dt;

      if (Math.hypot(egg.x - this.playerX, egg.y - this.playerY, egg.z - this.playerZ) < 1.25) {
        this.scene.remove(egg.mesh);
        this.eggs.splice(i, 1);
        this.eggsCollected += 1;
        this.showLootGain('Yumurta', 0xfef3c7, 1);
        this.refreshHUD();
        playEggSound();
        this.showToast(`🥚 Yumurta topladın! Toplam: ${this.eggsCollected}`);
      }
    }
  }

  private updateSaplings(now: number): void {
    for (let i = this.pendingSaplings.length - 1; i >= 0; i--) {
      const s = this.pendingSaplings[i];
      if (now < s.growAt) continue;
      this.pendingSaplings.splice(i, 1);
      if (this.world.get(s.x, s.y, s.z) !== BLOCK_ID.SAPLING) continue;

      const h = 4;
      for (let dy = 0; dy < h; dy++) {
        this.world.set(s.x, s.y + dy, s.z, BLOCK_ID.WOOD);
      }
      const topY = s.y + h - 1;
      for (let dy = -1; dy <= 1; dy++) {
        const r = dy === 1 ? 1 : 2;
        for (let dx = -r; dx <= r; dx++) {
          for (let dz = -r; dz <= r; dz++) {
            if (Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            if (this.world.get(s.x + dx, topY + dy, s.z + dz) === BLOCK_ID.EMPTY) {
              this.world.set(s.x + dx, topY + dy, s.z + dz, BLOCK_ID.LEAVES);
            }
          }
        }
      }
      this.minimapDirty = true;
      for (let dx = -2; dx <= 2; dx += 2) {
        for (let dz = -2; dz <= 2; dz += 2) {
          this.rebuildChunkAndNeighbors(s.x + dx, s.z + dz);
        }
      }
      this.spawnParticles(s.x + 0.5, s.y + 2, s.z + 0.5, 0x4ade80, 10);
      this.showToast('🌳 Fidanın büyüyüp ağaç oldu!');
    }
  }

  private updateMonsters(dt: number, now: number): void {
    for (const m of this.monsters) {
      if (!this.isPlaying) {
        m.mesh.visible = false;
        continue;
      }
      if (!m.active) {
        if (now >= m.respawnAt) {
          if (!m.underground && Math.hypot(m.homeX - this.playerX, m.homeZ - this.playerZ) > 42) {
            const angle = Math.random() * Math.PI * 2;
            const r = 18 + Math.random() * 10;
            const rx = Math.floor(this.playerX + Math.cos(angle) * r);
            const rz = Math.floor(this.playerZ + Math.sin(angle) * r);
            const sy = this.world.getSurfaceY(rx, rz);
            m.homeX = rx + 0.5;
            m.homeY = sy + 1.1;
            m.homeZ = rz + 0.5;
          }
          m.x = m.homeX;
          m.y = m.homeY;
          m.z = m.homeZ;
          m.vy = 0;
          m.hp = m.maxHp;
          m.fuseTimer = 0;
          m.active = true;
          m.mesh.scale.setScalar(1);
          m.mesh.visible = true;
        }
        continue;
      }

      if (!m.underground && Math.hypot(this.playerX - m.x, this.playerZ - m.z) > 46) {
        const angle = Math.random() * Math.PI * 2;
        const r = 18 + Math.random() * 10;
        const rx = Math.floor(this.playerX + Math.cos(angle) * r);
        const rz = Math.floor(this.playerZ + Math.sin(angle) * r);
        const sy = this.world.getSurfaceY(rx, rz);
        const topId = this.world.get(rx, sy, rz);
        if (topId !== BLOCK_ID.WATER && topId !== BLOCK_ID.LAVA) {
          m.x = rx + 0.5;
          m.y = sy + 1.1;
          m.z = rz + 0.5;
          m.homeX = m.x;
          m.homeY = m.y;
          m.homeZ = m.z;
          m.vy = 0;
        }
      }

      // Zombiler ve İskeletler güneşte açık alandayken yanar!
      if (m.kind === 'zombie' || m.kind === 'skeleton') {
        const sunExposed = this.dimension === 'overworld' && this.isDaylight && !this.world.hasRoofAbove(m.x, m.y, m.z);
        const fireGroup = m.mesh.userData.fireGroup as THREE.Group | undefined;
        if (fireGroup) {
          fireGroup.visible = sunExposed;
          if (sunExposed) {
            fireGroup.scale.set(1, 0.9 + Math.sin(now * 0.02 + m.x) * 0.16, 1);
          }
        }

        if (sunExposed && now >= m.nextBurnTickAt) {
          m.nextBurnTickAt = now + 1300;
          m.hp -= 1;
          this.spawnParticles(m.x, m.y + 1.1, m.z, 0xf97316, 5);
          if (m.hp <= 0) {
            this.defeatMonster(m, false);
            continue;
          }
        }
      }

      const dxP = this.playerX - m.x;
      const dyP = this.playerY - m.y;
      const dzP = this.playerZ - m.z;
      const dist = Math.hypot(dxP, dyP, dzP);

      // Enderman: Gözüne bakmadıkça veya vurmadıkça zarar vermez; ışınlanabilir; sudan/yağmurdan kaçar!
      if (m.kind === 'enderman') {
        const eyeMat = m.mesh.userData.eyeMat as THREE.MeshBasicMaterial | undefined;
        if (eyeMat) {
          eyeMat.color.setHex(now < m.provokedUntil ? 0xff1e56 : 0xe879f9);
        }

        const feetId = this.world.get(Math.floor(m.x), Math.floor(m.y + 0.1), Math.floor(m.z));
        if (feetId === BLOCK_ID.WATER || (this.dimension === 'overworld' && this.isRaining && !this.world.hasRoofAbove(m.x, m.y, m.z))) {
          this.teleportEnderman(m, false);
        }

        if (this.isPlaying && !this.isDead && dist < 22 && now >= m.provokedUntil) {
          const eEyeX = m.x;
          const eEyeY = m.y + 2.44;
          const eEyeZ = m.z;
          const pEyeX = this.playerX;
          const pEyeY = this.playerY + 1.55;
          const pEyeZ = this.playerZ;

          this.camera.getWorldDirection(this._tmpDir);
          this._tmpVec
            .set(eEyeX - this.camera.position.x, eEyeY - this.camera.position.y, eEyeZ - this.camera.position.z)
            .normalize();
          const camLooksAtEyes = this._tmpDir.dot(this._tmpVec) > (this.camMode === 'first' ? 0.92 : 0.94);

          const sfX = -Math.sin(this.camYaw) * Math.cos(this.camPitch);
          const sfY = -Math.sin(this.camPitch);
          const sfZ = -Math.cos(this.camYaw) * Math.cos(this.camPitch);
          const seX = eEyeX - pEyeX;
          const seY = eEyeY - pEyeY;
          const seZ = eEyeZ - pEyeZ;
          const seLen = Math.max(0.01, Math.hypot(seX, seY, seZ));
          const steveDot = (sfX * seX + sfY * seY + sfZ * seZ) / seLen;
          const hLen = Math.max(0.01, Math.hypot(seX, seZ));
          const horizDot = (-Math.sin(this.camYaw) * seX - Math.cos(this.camYaw) * seZ) / hLen;
          const steveLooksAtEyes =
            steveDot > 0.9 || (horizDot > 0.94 && dist < 14 && Math.abs(this.camPitch) < 0.55);

          let mouseLooksAtEyes = false;
          if (this.camMode !== 'first' && dist < 20) {
            this.raycaster.setFromCamera(this.mouseNdc, this.camera);
            const ro = this.raycaster.ray.origin;
            const rd = this.raycaster.ray.direction;
            const rx = eEyeX - ro.x;
            const ry = eEyeY - ro.y;
            const rz = eEyeZ - ro.z;
            const proj = rx * rd.x + ry * rd.y + rz * rd.z;
            const perpSq = rx * rx + ry * ry + rz * rz - proj * proj;
            mouseLooksAtEyes = proj > 0 && perpSq < 0.55 * 0.55;
          }

          const enderDot = (Math.sin(m.yaw) * dxP + Math.cos(m.yaw) * dzP) / hLen;
          const mutualEyeContact = enderDot > 0.78 && horizDot > 0.78 && dist < 14;

          if (camLooksAtEyes || steveLooksAtEyes || mouseLooksAtEyes || mutualEyeContact) {
            m.provokedUntil = now + 22000;
            m.yaw = Math.atan2(dxP, dzP);
            m.nextTeleportAt = now + 2400;
            this.spawnParticles(eEyeX, eEyeY, eEyeZ, 0xff1e56, 8);
            playMobBonkSound();
            this.showToast('🟣👁️ Enderman ile göz göze geldin! Sana saldırıyor!');
          }
        }

        if (now >= m.nextTeleportAt) {
          m.nextTeleportAt = now + (now < m.provokedUntil ? 2600 : 7500) + Math.random() * 2500;
          if (now < m.provokedUntil && dist > 5 && dist < 24) {
            this.teleportEnderman(m, true);
          }
        }
      }

      if (m.kind === 'creeper' && this.isPlaying && !this.isDead) {
        const bodyMat = m.mesh.userData.bodyMat as THREE.MeshLambertMaterial | undefined;
        if (dist < 3.1 || m.fuseTimer > 0) {
          if (m.fuseTimer === 0) {
            playCreeperHissSound();
            this.showToast('⚠️ Creeper tıslıyor! Kaç veya vur!');
          }
          m.fuseTimer += dt;
          const pulse = 1 + Math.sin(m.fuseTimer * 26) * 0.14;
          m.mesh.scale.set(pulse, 1 + m.fuseTimer * 0.15, pulse);
          if (bodyMat) {
            bodyMat.color.setHex(Math.floor(m.fuseTimer * 10) % 2 === 0 ? 0xffffff : 0x22c55e);
          }
          if (m.fuseTimer >= 1.35) {
            if (bodyMat) bodyMat.color.setHex(0x22c55e);
            m.mesh.scale.setScalar(1);
            this.explodeCreeper(m);
            continue;
          }
        } else if (bodyMat) {
          bodyMat.color.setHex(0x22c55e);
          m.mesh.scale.setScalar(1);
        }
      }

      if (m.kind === 'blaze') {
        const rodsGroup = m.mesh.userData.rodsGroup as THREE.Group | undefined;
        if (rodsGroup) {
          rodsGroup.rotation.y += dt * 3.4;
        }
        if (this.dimension === 'nether' && this.isPlaying && !this.isDead && dist < 15 && now >= m.nextAttackAt) {
          m.nextAttackAt = now + (this.isHardcore ? 1800 : 2400);
          m.yaw = Math.atan2(dxP, dzP);
          this.shootBlazeFireball(m);
        }
      }

      if (m.kind === 'skeleton' && this.isPlaying && !this.isDead && dist < 13 && now >= m.nextAttackAt) {
        m.nextAttackAt = now + (this.isHardcore ? 2100 : 2800);
        m.yaw = Math.atan2(dxP, dzP);
        this.shootSkeletonArrow(m);
      }

      if (m.kind === 'warden') {
        const soulMat = m.mesh.userData.soulMat as THREE.MeshBasicMaterial | undefined;
        if (soulMat) {
          const pulse = 0.55 + 0.45 * Math.sin(now * 0.005);
          soulMat.color.setRGB(0.08 * pulse, 0.72 * pulse + 0.15, 0.88 * pulse + 0.1);
        }
      }

      const endermanProvoked = m.kind === 'enderman' && now < m.provokedUntil;
      const aggroDist =
        m.kind === 'enderman' && endermanProvoked
          ? 24
          : m.kind === 'warden' || m.kind === 'blaze'
            ? 14
            : 9.5;
      if (this.isPlaying && !this.isDead && dist < aggroDist && (m.kind !== 'enderman' || endermanProvoked)) {
        m.yaw = Math.atan2(dxP, dzP);
      } else if (now >= m.nextDecisionAt) {
        m.yaw = Math.random() * Math.PI * 2;
        m.nextDecisionAt = now + 1500 + Math.random() * 2000;
      }

      const spd =
        m.kind === 'warden'
          ? dist < 14
            ? 1.55
            : 0.65
          : m.kind === 'enderman'
            ? endermanProvoked
              ? 3.8
              : 1.15
            : m.kind === 'blaze'
              ? dist < 14
                ? 2.0
                : 1.3
              : m.kind === 'cave_spider'
                ? 2.9
                : m.kind === 'spider'
                  ? 2.6
                  : m.kind === 'creeper' && m.fuseTimer > 0
                    ? 0.6
                    : 1.75;
      const mHeight = m.kind === 'warden' ? 2.7 : m.kind === 'enderman' ? 2.65 : 1.5;
      const blocked = this.tryMoveEntity(
        m,
        Math.sin(m.yaw) * spd * dt,
        Math.cos(m.yaw) * spd * dt,
        m.kind === 'warden' ? 0.45 : 0.34,
        mHeight,
        m.kind === 'warden' && Math.abs(m.vy) < 0.1,
      );
      if (blocked && m.kind !== 'warden' && Math.abs(m.vy) < 0.01) {
        m.vy = 6.8;
      } else if (blocked && m.kind === 'warden') {
        m.yaw += Math.PI + (Math.random() - 0.5) * 0.8;
      }

      m.vy -= 20 * dt;
      const ny = m.y + m.vy * dt;
      if (this.collidesAt(m.x, ny, m.z, m.kind === 'warden' ? 0.45 : 0.34, mHeight)) {
        if (m.vy < 0) m.y = Math.floor(ny) + 1.001;
        m.vy = 0;
      } else {
        m.y = ny;
      }

      const mFoot = this.world.get(Math.floor(m.x), Math.floor(m.y + 0.05), Math.floor(m.z));
      const mBelow = this.world.get(Math.floor(m.x), Math.floor(m.y - 0.15), Math.floor(m.z));
      if (m.kind !== 'blaze' && (mFoot === BLOCK_ID.LAVA || mBelow === BLOCK_ID.LAVA)) {
        this.spawnParticles(m.x, m.y + 0.7, m.z, 0xf97316, 8);
        playHurtSound();
        this.defeatMonster(m, false);
        continue;
      }

      m.mesh.position.set(
        endermanProvoked ? m.x + (Math.random() - 0.5) * 0.06 : m.x,
        m.kind === 'blaze' ? m.y + Math.sin(now * 0.005 + m.x) * 0.18 : m.y,
        endermanProvoked ? m.z + (Math.random() - 0.5) * 0.06 : m.z,
      );
      m.mesh.rotation.y = m.yaw;

      const canMelee = m.kind !== 'creeper' && (m.kind !== 'enderman' || endermanProvoked);
      const meleeDist = m.kind === 'warden' ? 1.9 : m.kind === 'enderman' ? 1.65 : 1.2;
      if (canMelee && this.isPlaying && !this.isDead && dist < meleeDist) {
        this.playerVy = m.kind === 'warden' ? 7.2 : 5.5;
        const label =
          m.kind === 'warden'
            ? 'Warden'
            : m.kind === 'cave_spider'
              ? 'Mağara Örümceği'
              : m.kind === 'spider'
                ? 'Örümcek'
                : m.kind === 'skeleton'
                  ? 'İskelet'
                  : m.kind === 'enderman'
                    ? 'Enderman'
                    : m.kind === 'blaze'
                      ? 'Blaze'
                      : 'Zombi';
        this.damagePlayer(m.kind === 'warden' ? 4 : 2, `⚔️ ${label} vurdu!`);
      }
    }
    this.updateDragonBar();
  }

  private shootBlazeFireball(blaze: Monster3D): void {
    const startX = blaze.x;
    const startY = blaze.y + 1.35;
    const startZ = blaze.z;

    const dx = this.playerX - startX;
    const dy = this.playerY + 1.0 - startY;
    const dz = this.playerZ - startZ;
    const dist = Math.max(0.1, Math.hypot(dx, dy, dz));
    const speed = 11.5;

    const group = new THREE.Group();
    const fireCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 0.28),
      new THREE.MeshBasicMaterial({ color: 0xf97316 }),
    );
    const coreCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.16, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xfef08a }),
    );
    group.add(fireCube, coreCube);
    group.position.set(startX, startY, startZ);
    this.scene.add(group);

    this.arrows.push({
      mesh: group,
      x: startX,
      y: startY,
      z: startZ,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed + 0.35,
      vz: (dz / dist) * speed,
      life: 2.8,
      isFireball: true,
    });
    playArrowSound();
  }

  private shootSkeletonArrow(skeleton: Monster3D): void {
    const startX = skeleton.x;
    const startY = skeleton.y + 1.25;
    const startZ = skeleton.z;

    const dx = this.playerX - startX;
    const dy = this.playerY + 1.0 - startY;
    const dz = this.playerZ - startZ;
    const dist = Math.max(0.1, Math.hypot(dx, dy, dz));
    const speed = 13;

    const arrowMesh = createArrowModel();
    arrowMesh.position.set(startX, startY, startZ);
    arrowMesh.lookAt(this.playerX, this.playerY + 1.0, this.playerZ);
    this.scene.add(arrowMesh);

    this.arrows.push({
      mesh: arrowMesh,
      x: startX,
      y: startY,
      z: startZ,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed + 1.2,
      vz: (dz / dist) * speed,
      life: 2.5,
    });
    playArrowSound();
  }

  private updateArrows(dt: number): void {
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.life -= dt;
      a.vy -= (a.isFireball ? 1.2 : 5.5) * dt;
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.z += a.vz * dt;
      a.mesh.position.set(a.x, a.y, a.z);
      if (a.isFireball) {
        a.mesh.rotation.y += 8 * dt;
        a.mesh.rotation.x += 6 * dt;
      }

      const hitBlock = this.world.isSolid(Math.floor(a.x), Math.floor(a.y), Math.floor(a.z));
      const hitPlayer =
        Math.hypot(a.x - this.playerX, a.y - (this.playerY + 0.9), a.z - this.playerZ) < 0.75;

      if (hitPlayer && this.isPlaying && !this.isDead) {
        if (a.isFireball) {
          this.spawnParticles(a.x, a.y, a.z, 0xf97316, 8);
          this.damagePlayer(2, '🔥 Blaze ateş topu isabet etti!');
        } else {
          this.damagePlayer(2, '🏹 İskelet oku isabet etti!');
        }
      }

      if (a.life <= 0 || hitBlock || hitPlayer) {
        if (a.isFireball && hitBlock) {
          this.spawnParticles(a.x, a.y, a.z, 0xf97316, 5);
        }
        this.scene.remove(a.mesh);
        this.arrows.splice(i, 1);
      }
    }
  }

  private spawnParticles(x: number, y: number, z: number, color: number, count: number): void {
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= 48) break;
      const mesh = new THREE.Mesh(this._particleGeo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: (Math.random() - 0.5) * 5,
        vy: 2 + Math.random() * 4,
        vz: (Math.random() - 0.5) * 5,
        life: 0.45,
      });
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      p.vy -= 14 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.scale.setScalar(Math.max(0.1, p.life * 2));
    }
  }

  private updateCamera(): void {
    const eyeX = this.playerX;
    const eyeY = this.playerY + 1.55;
    const eyeZ = this.playerZ;

    if (this.camMode === 'first' && this.isPlaying) {
      this.camera.position.set(eyeX, eyeY, eyeZ);
      const lookX = eyeX - Math.sin(this.camYaw) * Math.cos(this.camPitch);
      const lookY = eyeY - Math.sin(this.camPitch);
      const lookZ = eyeZ - Math.cos(this.camYaw) * Math.cos(this.camPitch);
      this.camera.lookAt(lookX, lookY, lookZ);
      return;
    }

    if (!this.isPlaying) {
      const dist = 3.8;
      const pitch = 0.08;
      const dirX = Math.sin(this.camYaw) * Math.cos(pitch);
      const dirY = Math.sin(pitch);
      const dirZ = Math.cos(this.camYaw) * Math.cos(pitch);
      this.camera.position.set(eyeX + dirX * dist, eyeY - 0.15 + dirY * dist, eyeZ + dirZ * dist);
      this.camera.lookAt(eyeX, eyeY - 0.35, eyeZ);
      return;
    }

    const dist = this.camMode === 'side' ? 7.0 : 6.2;
    const dirX = Math.sin(this.camYaw) * Math.cos(this.camPitch);
    const dirY = Math.sin(this.camPitch);
    const dirZ = Math.cos(this.camYaw) * Math.cos(this.camPitch);

    let camDist = dist;
    for (let step = 1; step <= dist; step += 0.4) {
      const cx = eyeX + dirX * step;
      const cy = eyeY + dirY * step;
      const cz = eyeZ + dirZ * step;
      if (this.world.isSolid(Math.floor(cx), Math.floor(cy), Math.floor(cz))) {
        camDist = Math.max(1.4, step - 0.5);
        break;
      }
    }

    this.camera.position.set(
      eyeX + dirX * camDist,
      Math.max(1.5, eyeY + dirY * camDist),
      eyeZ + dirZ * camDist,
    );
    this.camera.lookAt(eyeX, eyeY - 0.1, eyeZ);
  }

  private updateHoverCursor(now: number): void {
    if (!this.isPlaying || this.isDead || this.modalOpen) {
      this.cursorMesh.visible = false;
      return;
    }
    if (now - this.lastHoverAt < 70) return;
    this.lastHoverAt = now;
    const rayOrigin = this.camMode === 'first' ? this._centerNdc : this.mouseNdc;
    this.raycaster.setFromCamera(rayOrigin, this.camera);
    const hits = this.raycaster.intersectObjects(this.collectNearbyBlockMeshes(), false);

    if (hits.length === 0 || hits[0].instanceId === undefined) {
      this.cursorMesh.visible = false;
      if (!this.placeMode) this.btnMode.className = 'hud-btn btn-blue';
      return;
    }
    const instMesh = hits[0].object as THREE.InstancedMesh;
    const coord = this.getCoordForHit(instMesh, hits[0].instanceId);
    if (!coord) {
      this.cursorMesh.visible = false;
      return;
    }

    const dist = Math.hypot(
      coord.x + 0.5 - this.playerX,
      coord.y + 0.5 - (this.playerY + 1),
      coord.z + 0.5 - this.playerZ,
    );
    const blockId = this.world.get(coord.x, coord.y, coord.z);
    const canAct = this.placeMode
      ? dist <= MAX_REACH + 2
      : dist <= MAX_REACH + 2 && this.canBreakWithCurrentTool(blockId);

    // Mavi olunca kıramazsın, Yeşil olunca kırabilirsin (hem çerçeve hem düğme!)
    this.cursorMat.color.setHex(canAct ? 0x22c55e : 0x38bdf8);
    this.cursorMesh.position.set(coord.x + 0.5, coord.y + 0.5, coord.z + 0.5);
    this.cursorMesh.visible = true;

    if (!this.placeMode) {
      this.btnMode.className = `hud-btn ${canAct ? 'btn-green' : 'btn-blue'}`;
    } else {
      this.btnMode.className = 'hud-btn btn-green';
    }
  }

  private showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
    }, 3600);
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
