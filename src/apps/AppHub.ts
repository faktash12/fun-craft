import { mountFunHayGame } from './FunHayGame';
import { mountJupiter2011Game } from './Jupiter2011Game';
import { mountFunBallGame } from './FunBallGame';
import { mountFunBlockGame } from './FunBlockGame';
import { mountFunMusicGame } from './FunMusicGame';
import { mountWeatherGuysGame } from './WeatherGuysGame';
import { appTileSvg, iconStar } from './customIcons';
import {
  DOT_CHARS,
  type DotFrame,
  type DotMood,
  awardDotStars,
  buyOrSelectDot,
  dotPixelSvg,
  hideActiveDot,
  loadDotSave,
  onDotChange,
} from './dotSystem';

export type MiniAppId = 'funcraft' | 'funhay' | 'jupiter2011' | 'funball' | 'funblock' | 'funmusic' | 'weatherguys' | 'paint' | 'piano' | 'snake' | 'notes';

interface AppDef {
  id: MiniAppId;
  title: string;
  desc: string;
  iconImg?: string;
  accent: string;
}

interface StickyNote {
  id: string;
  text: string;
  color: string;
}

const APPS: AppDef[] = [
  {
    id: 'funcraft',
    title: 'Fun-Craft',
    desc: '3D Blok İnşa & Macera',
    iconImg: './icon.svg',
    accent: 'linear-gradient(135deg, #16a34a, #0f766e)',
  },
  {
    id: 'funhay',
    title: 'Fun-Hay',
    desc: 'Çiftlik, Tarla & Hayvan Oyunu',
    iconImg: './fun-hay-icon.svg',
    accent: 'linear-gradient(135deg, #d97706, #b91c1c)',
  },
  {
    id: 'jupiter2011',
    title: 'Rocket-Gun',
    desc: 'Dünya, Ay & Jüpiter Roket Macerası',
    iconImg: './rocket-gun-icon.svg',
    accent: 'linear-gradient(135deg, #4f46e5, #c2410c)',
  },
  {
    id: 'funball',
    title: 'Fun-Ball',
    desc: 'Mavi Kral Topu · Zıplama & Macera',
    iconImg: './fun-ball-icon.svg',
    accent: 'linear-gradient(135deg, #2563eb, #16a34a)',
  },
  {
    id: 'funblock',
    title: 'Fun-Block',
    desc: 'Block Blast! · Sürükle, Patlat & Kombo',
    iconImg: './fun-ris-icon.svg',
    accent: 'linear-gradient(135deg, #2563eb, #facc15)',
  },
  {
    id: 'funmusic',
    title: 'Fun-Music',
    desc: 'Canavar Adası · Şarkı, Kuluçka & Besle',
    iconImg: './fun-music-icon.svg',
    accent: 'linear-gradient(135deg, #22c55e, #0ea5e9)',
  },
  {
    id: 'weatherguys',
    title: 'Weather Guys',
    desc: '2-3-4 Kişilik Hava Yarışı & Parti!',
    iconImg: './weather-guys-icon.svg',
    accent: 'linear-gradient(135deg, #0ea5e9, #facc15)',
  },
  {
    id: 'paint',
    title: 'Çizim Defteri',
    desc: 'Resim Çiz & Boya',
    accent: 'linear-gradient(135deg, #ec4899, #f59e0b)',
  },
  {
    id: 'piano',
    title: 'Mini Piyano',
    desc: 'Müzik Çal & Dinle',
    accent: 'linear-gradient(135deg, #6366f1, #06b6d4)',
  },
  {
    id: 'snake',
    title: 'Yılan Oyunu',
    desc: 'Elma Ye & Rekor Kır',
    accent: 'linear-gradient(135deg, #22c55e, #65a30d)',
  },
  {
    id: 'notes',
    title: 'Not Defteri',
    desc: 'Notlar & Gizli Kodlar',
    accent: 'linear-gradient(135deg, #eab308, #f97316)',
  },
];

const SNAKE_HIGH_KEY = 'funcraft_snake_high';
const NOTES_STORAGE_KEY = 'funcraft_notes_v1';

const DEFAULT_NOTES: StickyNote[] = [
  {
    id: 'n1',
    text: 'Gizli Dünya Kodu: 1223\nUçuş modu + tek vuruşta avlanma + sınırsız blok!',
    color: '#fef08a',
  },
  {
    id: 'n2',
    text: 'Hızlı Tuşlar: T Sohbet · C Çalışma Masası · M Harita · G Yemek Ye',
    color: '#bae6fd',
  },
];

export interface AppHubOptions {
  onPauseGame: (paused: boolean) => void;
}

/**
 * 6-in-1 App Switcher ("Fun-Hub") allowing seamless switching between Fun-Craft and 5 mini-apps.
 */
export class AppHub {
  private readonly onPauseGame: (paused: boolean) => void;
  private readonly btnHomeScreen = document.getElementById('btn-home-screen') as HTMLButtonElement;
  private readonly btnDotShop = document.getElementById('btn-dot-shop') as HTMLButtonElement;
  private readonly dotOverlay = document.getElementById('dot-shop-overlay') as HTMLDivElement;
  private readonly dotShopTitle = document.getElementById('dot-shop-title') as HTMLHeadingElement;
  private readonly dotShopGrid = document.getElementById('dot-shop-grid') as HTMLDivElement;
  private readonly btnDotClose = document.getElementById('btn-dot-close') as HTMLButtonElement;
  private readonly btnDotHide = document.getElementById('btn-dot-hide') as HTMLButtonElement;
  private readonly dotCompanion = document.getElementById('dot-companion') as HTMLButtonElement;
  private readonly homeOverlay = document.getElementById('home-funday-overlay') as HTMLDivElement;
  private readonly btnOpenFunDayApp = document.getElementById('btn-open-funday-app') as HTMLButtonElement;
  private readonly btnOpenHub = document.getElementById('btn-open-hub') as HTMLButtonElement;
  private readonly btnHubHome = document.getElementById('btn-hub-home') as HTMLButtonElement;
  private readonly btnHubClose = document.getElementById('btn-hub-close') as HTMLButtonElement;
  private readonly hubOverlay = document.getElementById('app-hub-overlay') as HTMLDivElement;
  private readonly hubGrid = document.getElementById('app-hub-grid') as HTMLDivElement;
  private readonly miniStage = document.getElementById('mini-app-stage') as HTMLDivElement;
  private readonly miniHeaderTitle = document.getElementById('mini-app-header-title') as HTMLDivElement;
  private readonly miniBody = document.getElementById('mini-app-body') as HTMLDivElement;

  private activeApp: MiniAppId = 'funcraft';
  private homeOpen = true;
  private hubOpen = false;
  private dotOpen = false;
  private audioCtx: AudioContext | null = null;
  private miniCleanup: (() => void) | null = null;
  private launchLoaderEl: HTMLDivElement | null = null;
  private launchLoaderTimer: number | null = null;
  private launchLoaderFadeTimer: number | null = null;
  private dotX = 0;
  private dotWalking = false;
  private dotDragging = false;
  private dotWalkTimer: number | null = null;
  private dotStopTimer: number | null = null;
  private dotStepTimer: number | null = null;
  private dotActionTimer: number | null = null;
  private dotSleepUntil = 0;
  private dotReacting = false;
  private dotStepFrame: DotFrame = 0;
  private dotMood: DotMood = 'normal';
  private dotFacing: 1 | -1 = 1;

  constructor(options: AppHubOptions) {
    this.onPauseGame = options.onPauseGame;
    this.renderHubGrid();
    this.renderDotCompanion();
    this.bindGlobalEvents();
    this.syncPauseState();
    this.startDotWalkLoop();
    onDotChange(() => {
      this.renderDotCompanion();
      if (this.dotOpen) this.renderDotShop();
    });
  }

  private setDotFrame(frame: DotFrame, mood: DotMood = this.dotMood): void {
    const ds = loadDotSave();
    if (!ds.selectedId) return;
    this.dotStepFrame = frame;
    this.dotMood = mood;
    this.dotCompanion.innerHTML = dotPixelSvg(ds.selectedId, 100, frame, mood);
    const svg = this.dotCompanion.querySelector('svg');
    if (svg) svg.style.transform = this.dotFacing < 0 ? 'scaleX(-1)' : 'scaleX(1)';
  }

  private triggerPlasticSquish(): void {
    this.dotCompanion.classList.remove('hop', 'plastic-squish');
    void this.dotCompanion.offsetWidth;
    this.dotCompanion.classList.add('plastic-squish');
  }

  private stopDotWalk(): void {
    if (this.dotStopTimer !== null) {
      window.clearTimeout(this.dotStopTimer);
      this.dotStopTimer = null;
    }
    if (this.dotStepTimer !== null) {
      window.clearInterval(this.dotStepTimer);
      this.dotStepTimer = null;
    }
    if (this.dotActionTimer !== null) {
      window.clearTimeout(this.dotActionTimer);
      this.dotActionTimer = null;
    }
    this.dotWalking = false;
    this.dotReacting = false;
    this.dotCompanion.classList.remove('walking', 'lying', 'climbing-left', 'climbing-right');
    const keepSleep = Date.now() < this.dotSleepUntil;
    this.setDotFrame(0, keepSleep ? 'sleep' : 'normal');
  }

  private runDotReaction(
    kind: 'jump' | 'winkRight' | 'sleep' | 'jumpSleep' | 'wagRightFoot' | 'happy',
  ): void {
    if (this.dotCompanion.classList.contains('hidden') || this.dotDragging) return;
    this.stopDotWalk();
    this.dotReacting = true;

    if (kind === 'winkRight') {
      // Cute right-eye wink (left eye stays open, right eye winks)!
      this.setDotFrame(0, 'winkRight');
      this.dotActionTimer = window.setTimeout(() => {
        this.setDotFrame(0, 'normal');
        this.dotActionTimer = window.setTimeout(() => {
          this.setDotFrame(0, 'winkRight');
          this.dotActionTimer = window.setTimeout(() => {
            this.dotReacting = false;
            this.setDotFrame(0, 'normal');
          }, 260);
        }, 140);
      }, 280);
      return;
    }

    if (kind === 'sleep') {
      // Close both eyes peacefully for 1 full minute (60,000 ms)!
      this.dotSleepUntil = Date.now() + 60_000;
      this.dotReacting = false;
      this.setDotFrame(0, 'sleep');
      this.dotActionTimer = window.setTimeout(() => {
        if (Date.now() >= this.dotSleepUntil && !this.dotDragging) {
          this.dotSleepUntil = 0;
          this.setDotFrame(0, 'normal');
        }
      }, 60_050);
      return;
    }

    if (kind === 'jumpSleep') {
      // Jump up, land with plastic squish, then close both eyes for 1 full minute!
      this.setDotFrame(0, 'happy');
      this.playSimpleChime(659.25, 0.12);
      this.dotCompanion.style.transition = 'bottom 230ms cubic-bezier(0.18, 0.9, 0.38, 1)';
      this.dotCompanion.style.bottom = '86px';
      this.dotActionTimer = window.setTimeout(() => {
        this.dotCompanion.style.transition = 'bottom 210ms cubic-bezier(0.55, 0.05, 0.85, 0.3)';
        this.dotCompanion.style.bottom = '0px';
        this.dotActionTimer = window.setTimeout(() => {
          this.triggerPlasticSquish();
          this.dotSleepUntil = Date.now() + 60_000;
          this.dotReacting = false;
          this.setDotFrame(0, 'sleep');
          this.dotActionTimer = window.setTimeout(() => {
            if (Date.now() >= this.dotSleepUntil && !this.dotDragging) {
              this.dotSleepUntil = 0;
              this.setDotFrame(0, 'normal');
            }
          }, 60_050);
        }, 215);
      }, 240);
      return;
    }

    if (kind === 'happy') {
      this.setDotFrame(0, 'happy');
      this.playSimpleChime(783.99, 0.1);
      this.dotCompanion.style.transition = 'bottom 180ms cubic-bezier(0.2, 0.9, 0.4, 1)';
      this.dotCompanion.style.bottom = '36px';
      this.dotActionTimer = window.setTimeout(() => {
        this.dotCompanion.style.transition = 'bottom 170ms cubic-bezier(0.55, 0.05, 0.85, 0.3)';
        this.dotCompanion.style.bottom = '0px';
        this.dotActionTimer = window.setTimeout(() => {
          this.triggerPlasticSquish();
          this.dotActionTimer = window.setTimeout(() => {
            this.dotReacting = false;
            this.setDotFrame(0, 'normal');
          }, 1600);
        }, 175);
      }, 200);
      return;
    }

    if (kind === 'jump') {
      this.setDotFrame(0, 'happy');
      this.playSimpleChime(659.25, 0.12);
      this.dotCompanion.style.transition = 'bottom 230ms cubic-bezier(0.18, 0.9, 0.38, 1)';
      this.dotCompanion.style.bottom = '90px';
      this.dotActionTimer = window.setTimeout(() => {
        this.dotCompanion.style.transition = 'bottom 210ms cubic-bezier(0.55, 0.05, 0.85, 0.3)';
        this.dotCompanion.style.bottom = '0px';
        this.dotActionTimer = window.setTimeout(() => {
          this.triggerPlasticSquish();
          this.dotReacting = false;
          this.setDotFrame(0, 'normal');
        }, 215);
      }, 240);
      return;
    }

    if (kind === 'wagRightFoot') {
      let count = 0;
      this.setDotFrame(3, 'happy');
      this.dotStepTimer = window.setInterval(() => {
        count += 1;
        if (count >= 8 || !this.dotReacting) {
          this.stopDotWalk();
          return;
        }
        this.setDotFrame(count % 2 === 0 ? 3 : 0, 'happy');
      }, 220);
    }
  }

  private startDotWalkLoop(): void {
    if (this.dotWalkTimer !== null) return;
    this.dotWalkTimer = window.setInterval(() => {
      if (this.dotCompanion.classList.contains('hidden') || this.dotWalking || this.dotDragging || this.dotReacting) {
        return;
      }
      // If currently sleeping for 1 minute, stay calmly asleep until time expires!
      if (Date.now() < this.dotSleepUntil) {
        if (this.dotMood !== 'sleep') this.setDotFrame(0, 'sleep');
        return;
      }
      if (this.dotSleepUntil > 0) {
        this.dotSleepUntil = 0;
        this.setDotFrame(0, 'normal');
      }

      const roll = Math.random();
      // Exactly 5% chance to walk along the bottom edge (still 0px grounded!)
      if (roll < 0.05) {
        const w = this.dotCompanion.offsetWidth || 100;
        const maxX = Math.max(0, window.innerWidth - w);
        if (maxX <= 12) return;
        const targetX = Math.round(Math.random() * maxX);
        const dist = Math.abs(targetX - this.dotX);
        if (dist < 24) return;
        const durMs = Math.max(900, Math.min(4800, Math.round(dist * 7)));
        this.dotFacing = targetX < this.dotX ? -1 : 1;
        this.dotWalking = true;
        this.dotCompanion.style.transition = `left ${durMs}ms linear`;
        this.dotCompanion.style.left = `${targetX}px`;
        this.dotCompanion.classList.add('walking');
        this.dotX = targetX;
        // Alternate left/right pixel feet while walking!
        this.setDotFrame(1, 'normal');
        if (this.dotStepTimer !== null) window.clearInterval(this.dotStepTimer);
        this.dotStepTimer = window.setInterval(() => {
          if (!this.dotWalking) return;
          this.setDotFrame(this.dotStepFrame === 1 ? 2 : 1, 'normal');
        }, 170);
        if (this.dotStopTimer !== null) window.clearTimeout(this.dotStopTimer);
        this.dotStopTimer = window.setTimeout(() => {
          this.stopDotWalk();
        }, durMs + 60);
        return;
      }

      // Otherwise ~14% chance for a fun cute reaction (no lying, no climbing)!
      if (roll < 0.19) {
        const pool: Array<'jump' | 'winkRight' | 'sleep' | 'jumpSleep' | 'wagRightFoot' | 'happy'> = [
          'jump',
          'winkRight',
          'winkRight',
          'sleep',
          'jumpSleep',
          'wagRightFoot',
          'happy',
        ];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        this.runDotReaction(pick);
      }
    }, 3000);
  }

  private bindGlobalEvents(): void {
    this.btnDotShop.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.playSimpleChime(587.33, 0.12);
      this.setDotOpen(!this.dotOpen);
    });
    this.btnDotClose.addEventListener('click', () => this.setDotOpen(false));
    this.dotOverlay.addEventListener('pointerdown', (e) => {
      if (e.target === this.dotOverlay) this.setDotOpen(false);
    });
    this.btnDotHide.addEventListener('click', () => {
      hideActiveDot();
      this.playSimpleChime(392, 0.1);
    });
    let dragPointerId: number | null = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let dragMoved = false;
    let lastDragX = 0;

    this.dotCompanion.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      e.stopPropagation();
      this.dotCompanion.blur();
      // Cancel any ongoing auto-walk immediately when grabbed
      this.stopDotWalk();
      this.dotDragging = true;
      dragPointerId = e.pointerId;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragX = e.clientX;
      const rect = this.dotCompanion.getBoundingClientRect();
      dragOffsetX = e.clientX - rect.left;
      dragOffsetY = window.innerHeight - rect.bottom - (window.innerHeight - e.clientY);
      this.dotX = rect.left;
      this.dotCompanion.style.transition = 'none';
      this.dotCompanion.style.left = `${rect.left}px`;
      this.dotCompanion.style.bottom = `${Math.max(0, window.innerHeight - rect.bottom)}px`;
      this.dotCompanion.classList.remove('walking', 'hop');
      this.dotCompanion.classList.add('dragging');
      try {
        this.dotCompanion.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture errors
      }
    });

    this.dotCompanion.addEventListener('pointermove', (e) => {
      if (!this.dotDragging || e.pointerId !== dragPointerId) return;
      if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 6) {
        dragMoved = true;
      }
      const w = this.dotCompanion.offsetWidth || 100;
      const h = this.dotCompanion.offsetHeight || 100;
      const nextX = Math.max(0, Math.min(window.innerWidth - w, e.clientX - dragOffsetX));
      const nextBottom = Math.max(0, Math.min(window.innerHeight - h, window.innerHeight - e.clientY + dragOffsetY));
      if (Math.abs(e.clientX - lastDragX) > 2) {
        this.dotFacing = e.clientX < lastDragX ? -1 : 1;
        const svg = this.dotCompanion.querySelector('svg');
        if (svg) svg.style.transform = this.dotFacing < 0 ? 'scaleX(-1)' : 'scaleX(1)';
        lastDragX = e.clientX;
      }
      this.dotX = nextX;
      this.dotCompanion.style.left = `${nextX}px`;
      this.dotCompanion.style.bottom = `${nextBottom}px`;
    });

    const releaseDot = (e: PointerEvent) => {
      if (!this.dotDragging || e.pointerId !== dragPointerId) return;
      this.dotDragging = false;
      dragPointerId = null;
      this.dotCompanion.classList.remove('dragging');
      try {
        this.dotCompanion.releasePointerCapture(e.pointerId);
      } catch {
        // ignore release errors
      }
      const dropHeight = parseFloat(this.dotCompanion.style.bottom) || 0;
      // Drop smoothly back onto the bottom floor (0px gap) with soft plastic-ball landing squish!
      const dropMs = Math.max(150, Math.min(340, Math.round(140 + dropHeight * 0.45)));
      this.dotCompanion.style.transition = `bottom ${dropMs}ms cubic-bezier(0.55, 0.05, 0.85, 0.3)`;
      this.dotCompanion.style.bottom = '0px';
      if (!dragMoved) {
        // Tapping wakes up a sleeping Dot with a happy bounce!
        this.dotSleepUntil = 0;
        this.runDotReaction('happy');
      } else {
        this.playSimpleChime(523.25, 0.08);
        if (dropHeight > 10) {
          window.setTimeout(() => this.triggerPlasticSquish(), dropMs);
        } else {
          this.triggerPlasticSquish();
        }
      }
    };
    this.dotCompanion.addEventListener('pointerup', releaseDot);
    this.dotCompanion.addEventListener('pointercancel', releaseDot);
    this.btnHomeScreen.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.playSimpleChime(523.25, 0.14);
      this.setHomeOpen(true);
    });
    this.btnOpenFunDayApp.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.playSimpleChime(659.25, 0.18);
      this.setHomeOpen(false);
      this.setHubOpen(true);
    });
    this.btnOpenHub.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.setHubOpen(!this.hubOpen);
    });
    this.btnHubHome.addEventListener('click', (e) => {
      (e.currentTarget as HTMLButtonElement).blur();
      this.playSimpleChime(523.25, 0.14);
      this.setHubOpen(false);
      this.setHomeOpen(true);
    });
    this.btnHubClose.addEventListener('click', () => this.setHubOpen(false));
    this.hubOverlay.addEventListener('pointerdown', (e) => {
      if (e.target === this.hubOverlay) {
        this.setHubOpen(false);
      }
    });
    window.addEventListener('keydown', this.onWindowKeyDown);
  }

  private onWindowKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'Escape' && this.dotOpen) {
      e.preventDefault();
      this.setDotOpen(false);
      return;
    }
    if (e.code === 'Escape' && this.hubOpen) {
      e.preventDefault();
      this.setHubOpen(false);
    }
  };

  private setDotOpen(open: boolean): void {
    this.dotOpen = open;
    this.dotOverlay.classList.toggle('hidden', !open);
    if (open) {
      this.hubOpen = false;
      this.hubOverlay.classList.add('hidden');
      this.renderDotShop();
    }
    this.syncPauseState();
  }

  private renderDotCompanion(): void {
    const ds = loadDotSave();
    if (!ds.selectedId) {
      this.stopDotWalk();
      this.dotCompanion.classList.add('hidden');
      this.dotCompanion.classList.remove('walking');
      this.dotCompanion.innerHTML = '';
      this.dotDragging = false;
      this.dotX = 0;
      this.dotCompanion.style.left = '0px';
      this.dotCompanion.style.bottom = '0px';
      return;
    }
    this.dotCompanion.innerHTML = dotPixelSvg(ds.selectedId, 100, this.dotWalking ? this.dotStepFrame : 0);
    const svg = this.dotCompanion.querySelector('svg');
    if (svg) svg.style.transform = this.dotFacing < 0 ? 'scaleX(-1)' : 'scaleX(1)';
    this.dotCompanion.style.left = `${Math.min(this.dotX, Math.max(0, window.innerWidth - (this.dotCompanion.offsetWidth || 100)))}px`;
    this.dotCompanion.classList.remove('hidden');
  }

  private renderDotShop(): void {
    const ds = loadDotSave();
    this.dotShopTitle.innerHTML = `Dot Karakterleri · ${ds.stars} ${iconStar(16)}`;
    this.btnDotHide.classList.toggle('hidden', !ds.selectedId);
    this.dotShopGrid.innerHTML = '';
    for (const def of DOT_CHARS) {
      const owned = ds.ownedIds.includes(def.id);
      const active = ds.selectedId === def.id;
      const card = document.createElement('div');
      card.className = `dot-card${active ? ' active' : ''}`;

      const preview = document.createElement('div');
      preview.className = 'dot-card-preview';
      preview.innerHTML = dotPixelSvg(def.id, 64);

      const name = document.createElement('div');
      name.className = 'dot-card-name';
      name.textContent = def.name;

      const desc = document.createElement('div');
      desc.className = 'dot-card-desc';
      desc.textContent = def.desc;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dot-card-btn${active ? ' active' : owned ? ' owned' : ''}`;
      if (active) {
        btn.textContent = 'Köşede (Kaldır)';
      } else if (owned) {
        btn.textContent = 'Köşeye Ekle';
      } else {
        btn.innerHTML = `${def.cost} ${iconStar(12)}`;
        btn.disabled = ds.stars < def.cost;
      }

      btn.addEventListener('click', () => {
        const res = buyOrSelectDot(def.id);
        if (res.ok) {
          this.playSimpleChime(res.owned ? 783.99 : 659.25, 0.16);
        }
      });

      card.append(preview, name, desc, btn);
      this.dotShopGrid.appendChild(card);
    }
  }

  private setHomeOpen(open: boolean): void {
    this.homeOpen = open;
    this.homeOverlay.classList.toggle('hidden', !open);
    if (open) {
      this.hubOpen = false;
      this.hubOverlay.classList.add('hidden');
      this.dotOpen = false;
      this.dotOverlay.classList.add('hidden');
    }
    this.syncPauseState();
  }

  private setHubOpen(open: boolean): void {
    if (open) {
      this.homeOpen = false;
      this.homeOverlay.classList.add('hidden');
      this.dotOpen = false;
      this.dotOverlay.classList.add('hidden');
    }
    this.hubOpen = open;
    this.hubOverlay.classList.toggle('hidden', !open);
    if (open) {
      this.renderHubGrid();
    }
    this.syncPauseState();
  }

  private syncPauseState(): void {
    const shouldPause = this.homeOpen || this.hubOpen || this.dotOpen || this.activeApp !== 'funcraft';
    this.onPauseGame(shouldPause);
    this.btnHomeScreen.classList.toggle('hidden', this.homeOpen);
  }

  private renderHubGrid(): void {
    this.hubGrid.innerHTML = '';
    for (const app of APPS) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `hub-tile${this.activeApp === app.id ? ' active' : ''}`;

      if (this.activeApp === app.id) {
        const badge = document.createElement('span');
        badge.className = 'hub-tile-badge';
        badge.textContent = 'Açık';
        tile.appendChild(badge);
      }

      const iconWrap = document.createElement('div');
      iconWrap.className = 'hub-tile-icon';
      iconWrap.style.background = app.accent;
      if (app.iconImg) {
        const img = document.createElement('img');
        img.src = app.iconImg;
        img.alt = app.title;
        iconWrap.appendChild(img);
      } else {
        iconWrap.innerHTML = appTileSvg(app.id, 34);
      }

      const title = document.createElement('div');
      title.className = 'hub-tile-title';
      title.textContent = app.title;

      const desc = document.createElement('div');
      desc.className = 'hub-tile-desc';
      desc.textContent = app.desc;

      tile.append(iconWrap, title, desc);
      tile.addEventListener('click', () => this.switchToApp(app.id));
      this.hubGrid.appendChild(tile);
    }
  }

  public switchToApp(appId: MiniAppId): void {
    if (this.miniCleanup) {
      this.miniCleanup();
      this.miniCleanup = null;
    }

    this.activeApp = appId;
    this.homeOpen = false;
    this.homeOverlay.classList.add('hidden');
    this.hubOpen = false;
    this.hubOverlay.classList.add('hidden');

    const def = APPS.find((a) => a.id === appId)!;

    if (appId === 'funcraft') {
      this.miniBody.innerHTML = '';
      this.miniStage.classList.remove('funhay-fullscreen');
      this.miniStage.classList.add('hidden');
      this.showGameLaunchLoader(def);
      this.syncPauseState();
      return;
    }

    if (appId === 'funhay') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./fun-hay-icon.svg" alt="Fun-Hay" /><span>Fun-Hay — Çiftlik Oyunu</span>`;
    } else if (appId === 'jupiter2011') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./rocket-gun-icon.svg" alt="Rocket-Gun" /><span>Rocket-Gun — Uzay Macerası</span>`;
    } else if (appId === 'funball') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./fun-ball-icon.svg" alt="Fun-Ball" /><span>Fun-Ball — Mavi Kral Topu Macerası</span>`;
    } else if (appId === 'funblock') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./fun-ris-icon.svg" alt="Fun-Block" /><span>Fun-Block — Block Blast! Macerası</span>`;
    } else if (appId === 'funmusic') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./fun-music-icon.svg" alt="Fun-Music" /><span>Fun-Music — Canavar Adası</span>`;
    } else if (appId === 'weatherguys') {
      this.miniHeaderTitle.innerHTML = `<img class="mini-header-icon" src="./weather-guys-icon.svg" alt="Weather Guys" /><span>Weather Guys — 2-3-4 Kişilik Parti</span>`;
    } else {
      this.miniHeaderTitle.innerHTML = `${appTileSvg(def.id, 22)}<span>${def.title}</span>`;
    }
    this.miniBody.innerHTML = '';
    this.miniStage.classList.toggle('funhay-fullscreen', appId === 'funhay' || appId === 'jupiter2011' || appId === 'funball' || appId === 'funblock' || appId === 'funmusic' || appId === 'weatherguys');
    this.miniStage.classList.remove('hidden');

    switch (appId) {
      case 'funhay':
        this.miniCleanup = mountFunHayGame(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'jupiter2011':
        this.miniCleanup = mountJupiter2011Game(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'funball':
        this.miniCleanup = mountFunBallGame(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'funblock':
        this.miniCleanup = mountFunBlockGame(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'funmusic':
        this.miniCleanup = mountFunMusicGame(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'weatherguys':
        this.miniCleanup = mountWeatherGuysGame(this.miniBody, (freq, dur) => this.playSimpleChime(freq, dur));
        break;
      case 'paint':
        this.mountPaint();
        break;
      case 'piano':
        this.mountPiano();
        break;
      case 'snake':
        this.mountSnake();
        break;
      case 'notes':
        this.mountNotes();
        break;
    }

    if (appId !== 'funmusic') {
      this.showGameLaunchLoader(def);
    } else {
      this.clearGameLaunchLoader();
    }

    this.syncPauseState();
  }

  private clearGameLaunchLoader(): void {
    if (this.launchLoaderTimer !== null) {
      window.clearInterval(this.launchLoaderTimer);
      this.launchLoaderTimer = null;
    }
    if (this.launchLoaderFadeTimer !== null) {
      window.clearTimeout(this.launchLoaderFadeTimer);
      this.launchLoaderFadeTimer = null;
    }
    if (this.launchLoaderEl) {
      this.launchLoaderEl.remove();
      this.launchLoaderEl = null;
    }
  }

  private showGameLaunchLoader(def: AppDef): void {
    this.clearGameLaunchLoader();

    const stepMessages: Record<MiniAppId, [string, string, string, string]> = {
      funcraft: ['Bloklar diziliyor...', 'Dünya ve ağaçlar kuruluyor...', 'Madenler ve gökyüzü açılıyor...', 'Macera başlıyor!'],
      funhay: ['Tarlalar hazırlanıyor...', 'Hayvanlar uyanıyor...', 'Fırın ve satış tezgahı kuruluyor...', 'Çiftlik açılıyor!'],
      jupiter2011: ['Roket yakıtı doluyor...', 'Yıldızlar ve gezegenler yükleniyor...', 'Sistemler kontrol ediliyor...', 'Fırlatma başlıyor!'],
      funball: ['Parkurlar kuruluyor...', 'Mavi Kral Topu zıplamaya hazır...', 'Yıldızlar yerleştiriliyor...', 'Oyun başlıyor!'],
      funblock: ['Blok tahtası hazırlanıyor...', 'Renkli taşlar diziliyor...', 'Kombolar yükleniyor...', 'Hazırsın!'],
      funmusic: ['Adalar hazırlanıyor...', 'Canavarlar uyanıyor...', 'Kuluçka ve Çiftlik kuruluyor...', 'Şarkı başlıyor!'],
      weatherguys: ['Hava durumları hazırlanıyor...', 'Güneş ve bulutlar yarışıyor...', 'Şimşek arenası kuruluyor...', 'Oyun başlıyor!'],
      paint: ['Tuval hazırlanıyor...', 'Boya kalemleri diziliyor...', 'Renkler karıştırılıyor...', 'Çizmeye başla!'],
      piano: ['Tuşlar akort ediliyor...', 'Notalar hazırlanıyor...', 'Sesler açılıyor...', 'Çalmaya başla!'],
      snake: ['Bahçe hazırlanıyor...', 'Elmalar yerleştiriliyor...', 'Yılan uyanıyor...', 'Başlıyor!'],
      notes: ['Sayfalar açılıyor...', 'Notların getiriliyor...', 'Kalem hazır...', 'Hazırsın!'],
    };

    const msgs = stepMessages[def.id];
    const emblemHtml = def.iconImg
      ? `<img class="app-loader-img" src="${def.iconImg}" alt="${def.title}" />`
      : appTileSvg(def.id, 72);

    const el = document.createElement('div');
    el.className = 'app-launch-loader';
    el.style.setProperty('--app-loader-accent', def.accent);
    el.innerHTML = `
      <div class="fm-loading-bg-rays"></div>
      <div class="fm-loading-card app-loader-card">
        <div class="fm-loading-crest app-loader-crest">${emblemHtml}</div>
        <div class="fm-loading-title">${def.title.toUpperCase()}</div>
        <div class="fm-loading-sub" id="app-loader-step">${msgs[0]}</div>
        <div class="fm-loading-bar-frame">
          <div class="fm-loading-bar-fill app-loader-fill" id="app-loader-fill" style="width: 8%"></div>
        </div>
        <div class="fm-loading-pct" id="app-loader-pct">8%</div>
      </div>
    `;
    document.body.appendChild(el);
    this.launchLoaderEl = el;

    let pct = 8;
    const fillEl = el.querySelector('#app-loader-fill') as HTMLDivElement | null;
    const pctEl = el.querySelector('#app-loader-pct') as HTMLDivElement | null;
    const stepEl = el.querySelector('#app-loader-step') as HTMLDivElement | null;

    this.launchLoaderTimer = window.setInterval(() => {
      pct = Math.min(100, pct + Math.round(11 + Math.random() * 13));
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (stepEl) {
        if (pct < 32) stepEl.textContent = msgs[0];
        else if (pct < 62) stepEl.textContent = msgs[1];
        else if (pct < 90) stepEl.textContent = msgs[2];
        else stepEl.textContent = msgs[3];
      }
      if (pct >= 100) {
        if (this.launchLoaderTimer !== null) {
          window.clearInterval(this.launchLoaderTimer);
          this.launchLoaderTimer = null;
        }
        this.launchLoaderFadeTimer = window.setTimeout(() => {
          el.classList.add('is-done');
          this.launchLoaderFadeTimer = window.setTimeout(() => {
            el.remove();
            if (this.launchLoaderEl === el) this.launchLoaderEl = null;
          }, 420);
        }, 220);
      }
    }, 170);
  }

  private mountPaint(): void {
    const colors = [
      '#0f172a',
      '#ef4444',
      '#f97316',
      '#eab308',
      '#22c55e',
      '#06b6d4',
      '#3b82f6',
      '#a855f7',
      '#ec4899',
      '#ffffff',
    ];
    const sizes = [3, 8, 16, 28];
    let brushColor = '#0f172a';
    let brushSize = 8;
    let erasing = false;

    const panel = document.createElement('div');
    panel.className = 'mini-panel paint-app';

    const toolbar = document.createElement('div');
    toolbar.className = 'paint-toolbar';

    const swatchesWrap = document.createElement('div');
    swatchesWrap.className = 'paint-swatches';
    const swatchBtns: HTMLButtonElement[] = [];

    for (const c of colors) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `paint-swatch${c === brushColor ? ' active' : ''}`;
      btn.style.background = c;
      btn.title = c;
      btn.addEventListener('click', () => {
        brushColor = c;
        erasing = false;
        eraserBtn.classList.remove('active');
        swatchBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
      swatchBtns.push(btn);
      swatchesWrap.appendChild(btn);
    }

    const sizesWrap = document.createElement('div');
    sizesWrap.className = 'paint-sizes';
    const sizeBtns: HTMLButtonElement[] = [];
    for (const sz of sizes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `paint-size-btn${sz === brushSize ? ' active' : ''}`;
      btn.textContent = `${sz}px`;
      btn.addEventListener('click', () => {
        brushSize = sz;
        sizeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
      sizeBtns.push(btn);
      sizesWrap.appendChild(btn);
    }

    const toolsWrap = document.createElement('div');
    toolsWrap.className = 'paint-tools';

    const eraserBtn = document.createElement('button');
    eraserBtn.type = 'button';
    eraserBtn.className = 'mini-btn';
    eraserBtn.textContent = 'Silgi';
    eraserBtn.addEventListener('click', () => {
      erasing = !erasing;
      eraserBtn.classList.toggle('active', erasing);
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'mini-btn danger';
    clearBtn.textContent = 'Temizle';

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'mini-btn primary';
    saveBtn.textContent = 'PNG İndir';

    toolsWrap.append(eraserBtn, clearBtn, saveBtn);
    toolbar.append(swatchesWrap, sizesWrap, toolsWrap);

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'paint-canvas-wrap';
    const canvas = document.createElement('canvas');
    canvas.id = 'paint-canvas';
    canvas.width = 760;
    canvas.height = 440;
    const ctx = canvas.getContext('2d')!;

    const fillWhite = () => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    fillWhite();

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    const getCanvasPos = (e: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [
        ((e.clientX - rect.left) / rect.width) * canvas.width,
        ((e.clientY - rect.top) / rect.height) * canvas.height,
      ];
    };

    const drawStroke = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.strokeStyle = erasing ? '#ffffff' : brushColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const onDown = (e: PointerEvent) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const [x, y] = getCanvasPos(e);
      lastX = x;
      lastY = y;
      drawStroke(x, y, x + 0.01, y + 0.01);
    };
    const onMove = (e: PointerEvent) => {
      if (!drawing) return;
      const [x, y] = getCanvasPos(e);
      drawStroke(lastX, lastY, x, y);
      lastX = x;
      lastY = y;
    };
    const onUp = () => {
      drawing = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    clearBtn.addEventListener('click', fillWhite);
    saveBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'fun-craft-resim.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });

    canvasWrap.appendChild(canvas);
    panel.append(toolbar, canvasWrap);
    this.miniBody.appendChild(panel);
  }

  private playSimpleChime(freq: number, dur = 0.25): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  private getAudioContext(): AudioContext | null {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private mountPiano(): void {
    const whiteKeys = [
      { note: 'Do', freq: 261.63, code: 'KeyA', keyLabel: 'A' },
      { note: 'Re', freq: 293.66, code: 'KeyS', keyLabel: 'S' },
      { note: 'Mi', freq: 329.63, code: 'KeyD', keyLabel: 'D' },
      { note: 'Fa', freq: 349.23, code: 'KeyF', keyLabel: 'F' },
      { note: 'Sol', freq: 392.0, code: 'KeyG', keyLabel: 'G' },
      { note: 'La', freq: 440.0, code: 'KeyH', keyLabel: 'H' },
      { note: 'Si', freq: 493.88, code: 'KeyJ', keyLabel: 'J' },
      { note: 'Do+', freq: 523.25, code: 'KeyK', keyLabel: 'K' },
    ];
    const blackKeys = [
      { note: 'Do#', freq: 277.18, code: 'KeyW', keyLabel: 'W', leftPct: 9.2 },
      { note: 'Re#', freq: 311.13, code: 'KeyE', keyLabel: 'E', leftPct: 21.5 },
      { note: 'Fa#', freq: 369.99, code: 'KeyT', keyLabel: 'T', leftPct: 45.8 },
      { note: 'Sol#', freq: 415.3, code: 'KeyY', keyLabel: 'Y', leftPct: 58.0 },
      { note: 'La#', freq: 466.16, code: 'KeyU', keyLabel: 'U', leftPct: 70.2 },
    ];

    let waveform: OscillatorType = 'triangle';
    const demoTimers: number[] = [];
    const keyBtnMap = new Map<string, HTMLButtonElement>();

    const panel = document.createElement('div');
    panel.className = 'mini-panel piano-app';

    const controls = document.createElement('div');
    controls.className = 'piano-controls';

    const waveGroup = document.createElement('div');
    waveGroup.className = 'piano-group';
    const waves: Array<{ id: OscillatorType; label: string }> = [
      { id: 'triangle', label: 'Piyano' },
      { id: 'square', label: '8-Bit' },
      { id: 'sine', label: 'Org' },
    ];
    const waveBtns: HTMLButtonElement[] = [];
    for (const w of waves) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mini-btn${w.id === waveform ? ' active' : ''}`;
      btn.textContent = w.label;
      btn.addEventListener('click', () => {
        waveform = w.id;
        waveBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
      waveBtns.push(btn);
      waveGroup.appendChild(btn);
    }

    const demoGroup = document.createElement('div');
    demoGroup.className = 'piano-group';
    const clearDemos = () => {
      while (demoTimers.length > 0) {
        window.clearTimeout(demoTimers.pop());
      }
    };

    const playTone = (freq: number, code?: string) => {
      const ctx = this.getAudioContext();
      if (ctx) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = waveform;
        osc.frequency.value = freq;
        const t = ctx.currentTime;
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
      }
      if (code) {
        const btn = keyBtnMap.get(code);
        if (btn) {
          btn.classList.add('pressed');
          window.setTimeout(() => btn.classList.remove('pressed'), 160);
        }
      }
    };

    const playMelody = (notes: Array<[number, string, number]>) => {
      clearDemos();
      let offset = 0;
      for (const [freq, code, dur] of notes) {
        const id = window.setTimeout(() => playTone(freq, code), offset);
        demoTimers.push(id);
        offset += dur;
      }
    };

    const btnTwinkle = document.createElement('button');
    btnTwinkle.type = 'button';
    btnTwinkle.className = 'mini-btn primary';
    btnTwinkle.textContent = 'Mini Yıldız';
    btnTwinkle.addEventListener('click', () =>
      playMelody([
        [261.63, 'KeyA', 300],
        [261.63, 'KeyA', 300],
        [392.0, 'KeyG', 300],
        [392.0, 'KeyG', 300],
        [440.0, 'KeyH', 300],
        [440.0, 'KeyH', 300],
        [392.0, 'KeyG', 520],
        [349.23, 'KeyF', 300],
        [349.23, 'KeyF', 300],
        [329.63, 'KeyD', 300],
        [329.63, 'KeyD', 300],
        [293.66, 'KeyS', 300],
        [293.66, 'KeyS', 300],
        [261.63, 'KeyA', 520],
      ]),
    );

    const btnHappy = document.createElement('button');
    btnHappy.type = 'button';
    btnHappy.className = 'mini-btn primary';
    btnHappy.textContent = 'Neşeli Melodi';
    btnHappy.addEventListener('click', () =>
      playMelody([
        [261.63, 'KeyA', 220],
        [329.63, 'KeyD', 220],
        [392.0, 'KeyG', 220],
        [523.25, 'KeyK', 360],
        [392.0, 'KeyG', 220],
        [523.25, 'KeyK', 480],
      ]),
    );

    demoGroup.append(btnTwinkle, btnHappy);
    controls.append(waveGroup, demoGroup);

    const board = document.createElement('div');
    board.className = 'piano-board';

    for (const k of whiteKeys) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-white-key';
      btn.innerHTML = `<span>${k.note}</span><small>${k.keyLabel}</small>`;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        playTone(k.freq, k.code);
      });
      keyBtnMap.set(k.code, btn);
      board.appendChild(btn);
    }

    for (const k of blackKeys) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-black-key';
      btn.style.left = `${k.leftPct}%`;
      btn.innerHTML = `<span>${k.note}</span><small>${k.keyLabel}</small>`;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        playTone(k.freq, k.code);
      });
      keyBtnMap.set(k.code, btn);
      board.appendChild(btn);
    }

    const hint = document.createElement('div');
    hint.className = 'piano-hint';
    hint.textContent = 'Klavye ile de çalabilirsin: A S D F G H J K (beyaz) · W E T Y U (siyah)';

    const allNotes = new Map<string, number>([
      ...whiteKeys.map((k): [string, number] => [k.code, k.freq]),
      ...blackKeys.map((k): [string, number] => [k.code, k.freq]),
    ]);
    const onKeyDown = (e: KeyboardEvent) => {
      if (this.hubOpen || e.repeat) return;
      const freq = allNotes.get(e.code);
      if (freq !== undefined) {
        playTone(freq, e.code);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    panel.append(controls, board, hint);
    this.miniBody.appendChild(panel);

    this.miniCleanup = () => {
      clearDemos();
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  private mountSnake(): void {
    const gridSize = 20;
    const cellPx = 20;
    let snake: Array<{ x: number; y: number }> = [];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = { x: 14, y: 10 };
    let score = 0;
    let gameOver = false;

    const readHighScore = (): number => {
      try {
        return Number(localStorage.getItem(SNAKE_HIGH_KEY) || '0') || 0;
      } catch {
        return 0;
      }
    };
    let highScore = readHighScore();

    const panel = document.createElement('div');
    panel.className = 'mini-panel snake-app';

    const top = document.createElement('div');
    top.className = 'snake-top';
    const scoreEl = document.createElement('span');
    const highEl = document.createElement('span');
    const restartBtn = document.createElement('button');
    restartBtn.type = 'button';
    restartBtn.className = 'mini-btn primary';
    restartBtn.textContent = 'Yeniden Başlat';
    top.append(scoreEl, highEl, restartBtn);

    const canvas = document.createElement('canvas');
    canvas.id = 'snake-canvas';
    canvas.width = gridSize * cellPx;
    canvas.height = gridSize * cellPx;
    const ctx = canvas.getContext('2d')!;

    const placeFood = () => {
      for (let tries = 0; tries < 200; tries++) {
        const fx = Math.floor(Math.random() * gridSize);
        const fy = Math.floor(Math.random() * gridSize);
        if (!snake.some((s) => s.x === fx && s.y === fy)) {
          food = { x: fx, y: fy };
          return;
        }
      }
    };

    const updateLabels = () => {
      scoreEl.textContent = `Skor: ${score}`;
      highEl.textContent = `Rekor: ${highScore}`;
    };

    const resetGame = () => {
      snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 },
      ];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      score = 0;
      gameOver = false;
      placeFood();
      updateLabels();
      draw();
    };

    const draw = () => {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 1; i < gridSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellPx, 0);
        ctx.lineTo(i * cellPx, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellPx);
        ctx.lineTo(canvas.width, i * cellPx);
        ctx.stroke();
      }

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(food.x * cellPx + cellPx / 2, food.y * cellPx + cellPx / 2, cellPx * 0.4, 0, Math.PI * 2);
      ctx.fill();

      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#4ade80' : '#16a34a';
        ctx.fillRect(seg.x * cellPx + 2, seg.y * cellPx + 2, cellPx - 4, cellPx - 4);
      });

      if (gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 24px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Oyun Bitti!', canvas.width / 2, canvas.height / 2 - 8);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.fillText('Yeniden Başlat butonuna bas', canvas.width / 2, canvas.height / 2 + 20);
      }
    };

    const tick = () => {
      if (this.hubOpen || gameOver) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const hitWall = head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize;
      const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        gameOver = true;
        draw();
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 1;
        awardDotStars(1);
        if (score > highScore) {
          highScore = score;
          try {
            localStorage.setItem(SNAKE_HIGH_KEY, String(highScore));
          } catch {
            // ignore storage quota errors
          }
        }
        placeFood();
        updateLabels();
      } else {
        snake.pop();
      }
      draw();
    };

    const setDirection = (dx: number, dy: number) => {
      if (dx === -dir.x && dy === -dir.y) return;
      nextDir = { x: dx, y: dy };
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (this.hubOpen) return;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        setDirection(0, -1);
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setDirection(0, 1);
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        setDirection(1, 0);
      }
    };

    const dpad = document.createElement('div');
    dpad.className = 'snake-dpad';
    const mkDirBtn = (label: string, dx: number, dy: number) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mini-btn';
      b.textContent = label;
      b.addEventListener('click', () => setDirection(dx, dy));
      return b;
    };
    const row1 = document.createElement('div');
    row1.className = 'snake-dpad-row';
    row1.appendChild(mkDirBtn('↑', 0, -1));
    const row2 = document.createElement('div');
    row2.className = 'snake-dpad-row';
    row2.append(mkDirBtn('←', -1, 0), mkDirBtn('↓', 0, 1), mkDirBtn('→', 1, 0));
    dpad.append(row1, row2);

    restartBtn.addEventListener('click', resetGame);
    window.addEventListener('keydown', onKeyDown);
    const timer = window.setInterval(tick, 120);
    resetGame();

    panel.append(top, canvas, dpad);
    this.miniBody.appendChild(panel);

    this.miniCleanup = () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  private mountNotes(): void {
    const noteColors = ['#fef08a', '#bae6fd', '#bbf7d0', '#fbcfe8'];
    let selectedColor = noteColors[0];

    const loadNotes = (): StickyNote[] => {
      try {
        const raw = localStorage.getItem(NOTES_STORAGE_KEY);
        if (!raw) return [...DEFAULT_NOTES];
        const parsed = JSON.parse(raw) as StickyNote[];
        return Array.isArray(parsed) ? parsed : [...DEFAULT_NOTES];
      } catch {
        return [...DEFAULT_NOTES];
      }
    };

    const saveNotes = (items: StickyNote[]) => {
      try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(items));
      } catch {
        // ignore storage errors
      }
    };

    let notes = loadNotes();

    const panel = document.createElement('div');
    panel.className = 'mini-panel notes-app';

    const form = document.createElement('form');
    form.className = 'notes-form';

    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Yeni bir not yaz (örneğin gizli dünya kodları, yapılacaklar)...';
    textarea.maxLength = 240;

    const formBottom = document.createElement('div');
    formBottom.className = 'notes-form-bottom';

    const colorWrap = document.createElement('div');
    colorWrap.className = 'notes-colors';
    const colorBtns: HTMLButtonElement[] = [];
    for (const col of noteColors) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `notes-color-dot${col === selectedColor ? ' active' : ''}`;
      dot.style.background = col;
      dot.addEventListener('click', () => {
        selectedColor = col;
        colorBtns.forEach((b) => b.classList.toggle('active', b === dot));
      });
      colorBtns.push(dot);
      colorWrap.appendChild(dot);
    }

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.className = 'mini-btn primary';
    addBtn.textContent = '+ Not Ekle';

    formBottom.append(colorWrap, addBtn);
    form.append(textarea, formBottom);

    const listEl = document.createElement('div');
    listEl.className = 'notes-list';

    const renderList = () => {
      listEl.innerHTML = '';
      for (const n of notes) {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.style.background = n.color;

        const textEl = document.createElement('div');
        textEl.textContent = n.text;

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'note-del-btn';
        delBtn.textContent = '×';
        delBtn.title = 'Notu Sil';
        delBtn.addEventListener('click', () => {
          notes = notes.filter((item) => item.id !== n.id);
          saveNotes(notes);
          renderList();
        });

        card.append(textEl, delBtn);
        listEl.appendChild(card);
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = textarea.value.trim();
      if (!text) return;
      notes.unshift({ id: String(Date.now()), text, color: selectedColor });
      saveNotes(notes);
      textarea.value = '';
      renderList();
    });

    renderList();
    panel.append(form, listEl);
    this.miniBody.appendChild(panel);
  }

  public dispose(): void {
    if (this.miniCleanup) {
      this.miniCleanup();
      this.miniCleanup = null;
    }
    window.removeEventListener('keydown', this.onWindowKeyDown);
    if (this.audioCtx) {
      void this.audioCtx.close();
      this.audioCtx = null;
    }
  }
}
