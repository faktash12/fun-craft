/**
 * Fun-Music — A cheerful My Singing Monsters-inspired island music game!
 * - 3 musical islands (Bitki Adası, Buz Adası, Lav Adası) with distinct BPM & harmonies
 * - 8 unique hand-crafted SVG singing monsters (zero Unicode emojis!)
 * - Real-time synchronized 16-step Web Audio music loop
 * - Passive coin generation, bakery treats, monster feeding & leveling up
 * - Fast kid-friendly breeding & egg hatching structure (+2 Dot stars per hatch!)
 * - Persistent localStorage save (`funmusic_save_v1`)
 */

import { awardDotStars } from './dotSystem';
import { iconStar } from './customIcons';

type IslandId = 'plant' | 'cold' | 'air' | 'earth' | 'water' | 'fire' | 'gold' | 'sugabush' | 'ethereal' | 'amber' | 'choir' | 'firehaven' | 'fireoasis' | 'storm' | 'kocaev' | 'maden' | 'tarihi' | 'yemek' | 'cehennem' | 'cennet' | 'eterikatolye';
type ElementId = 'plant' | 'cold' | 'earth' | 'water' | 'air' | 'fire' | 'rare' | 'plasma' | 'shadow' | 'mech' | 'crystal' | 'poison' | 'amber' | 'stone' | 'amberstone';

interface MonsterDef {
  id: string;
  name: string;
  role: string;
  element: ElementId;
  elements?: ElementId[]; // optional multi-element list (2, 3, or 4 elements)
  cost: number;
  diamondCost?: number; // if set (>30 for 2/3/4-element), sold for Diamonds instead of Coins!
  baseCoinRate: number; // coins per 3 seconds at lvl 1
  color: string;
  accent: string;
  steps: number[]; // indices 0..15 where this monster sings/plays
  notes: number[]; // frequencies in Hz matching active steps
}

interface PlacedMonster {
  uid: string;
  defId: string;
  island: IslandId;
  level: number;
  xp: number;
  muted: boolean;
  xPct: number; // 12..88
  yPct: number; // 24..74
  pendingCoins: number;
}

interface IncubatingEgg {
  uid: string;
  defId: string;
  island: IslandId;
  readyAt: number;
}

interface PlacedDeco {
  id: string;
  island: IslandId;
  xPct: number;
  yPct: number;
}

interface FunMusicSave {
  coins: number;
  diamonds: number;
  treats: number;
  hasBakery: boolean;
  castleLevel?: number;
  structurePositions?: Record<string, { xPct: number; yPct: number }>;
  unlockedIslands: IslandId[];
  currentIsland: IslandId;
  monsters: PlacedMonster[];
  decorations: PlacedDeco[];
  egg: IncubatingEgg | null;
  hatchedCount: number;
}

interface IslandDef {
  id: IslandId;
  name: string;
  cost: number;
  bpm: number;
  keyShift: number; // multiplier on frequencies
  skyTop: string;
  skyBottom: string;
  grassTop: string;
  grassSide: string;
  accent: string;
}

const SAVE_KEY = 'funmusic_save_v1';
const ISLANDS_KEY = 'funmusic_unlocked_islands_v1';
const VALID_ISLAND_IDS = new Set<IslandId>([
  'plant',
  'cold',
  'air',
  'earth',
  'water',
  'fire',
  'gold',
  'sugabush',
  'ethereal',
  'amber',
  'choir',
  'firehaven',
  'fireoasis',
  'storm',
  'kocaev',
  'maden',
  'tarihi',
  'yemek',
  'cehennem',
  'cennet',
  'eterikatolye',
]);

function readPermanentIslands(): IslandId[] {
  try {
    const raw = localStorage.getItem(ISLANDS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((x): x is IslandId => typeof x === 'string' && VALID_ISLAND_IDS.has(x as IslandId));
  } catch {
    return [];
  }
}

function mergePermanentIslands(base: IslandId[], monsters: PlacedMonster[] = []): IslandId[] {
  const set = new Set<IslandId>(['plant']);
  for (const id of readPermanentIslands()) set.add(id);
  for (const id of base) {
    if (VALID_ISLAND_IDS.has(id)) set.add(id);
  }
  for (const m of monsters) {
    if (VALID_ISLAND_IDS.has(m.island)) set.add(m.island);
  }
  return Array.from(set);
}
const MAX_MONSTERS_PER_ISLAND = 8;
const HATCH_DURATION_MS = 6000;
const WAV_RATE = 22050;

/** Encode mono Float32 samples (-1..1) into a standard 16-bit PCM WAV data URL for universal playback. */
function encodeWavUrl(samples: Float32Array, sampleRate = WAV_RATE): string {
  const len = samples.length;
  const buf = new ArrayBuffer(44 + len * 2);
  const view = new DataView(buf);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + len * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, len * 2, true);
  for (let i = 0; i < len; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const blob = new Blob([buf], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

/** Generate crisp, loud, realistic PCM waveform samples for each singing monster. */
function buildMonsterSamples(defId: string, baseFreq: number, sampleRate = WAV_RATE): Float32Array {
  const makeBiquadBp = (fc: number, q: number) => {
    const w0 = (2 * Math.PI * Math.min(fc, sampleRate * 0.45)) / sampleRate;
    const cosW0 = Math.cos(w0);
    const alpha = Math.sin(w0) / (2 * q);
    const invA0 = 1 / (1 + alpha);
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    return {
      step(x: number, nextFc?: number, nextQ?: number) {
        let a = alpha;
        let c = cosW0;
        let iA0 = invA0;
        if (nextFc !== undefined) {
          const nw0 = (2 * Math.PI * Math.min(Math.max(80, nextFc), sampleRate * 0.45)) / sampleRate;
          c = Math.cos(nw0);
          a = Math.sin(nw0) / (2 * (nextQ ?? q));
          iA0 = 1 / (1 + a);
        }
        const b0 = a * iA0;
        const b2 = -a * iA0;
        const a1 = -2 * c * iA0;
        const a2 = (1 - a) * iA0;
        const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2;
        x2 = x1;
        x1 = x;
        y2 = y1;
        y1 = y;
        return y;
      },
    };
  };

  const addStoneTap = (out: Float32Array, startSec: number, freq: number, amp: number) => {
    const start = Math.floor(startSec * sampleRate);
    const dur = Math.floor(0.11 * sampleRate);
    let phase = 0;
    for (let i = 0; i < dur && start + i < out.length; i++) {
      const t = i / sampleRate;
      const f = freq * (1 + 2.1 * Math.exp(-t * 58));
      phase += (2 * Math.PI * f) / sampleRate;
      const body = Math.sin(phase) * Math.exp(-t * 36);
      const click = (Math.random() * 2 - 1) * Math.sin(2 * Math.PI * 1900 * t) * Math.exp(-t * 110);
      out[start + i] += amp * (body * 0.78 + click * 0.55);
    }
  };

  if (defId === 'davulcu') {
    // Unmistakable double hollow stone-drum head tap: "tık - tık!"
    const out = new Float32Array(Math.floor(0.32 * sampleRate));
    addStoneTap(out, 0.0, Math.max(210, baseFreq * 2.2), 0.92);
    addStoneTap(out, 0.115, Math.max(260, baseFreq * 2.75), 0.85);
    return out;
  }

  if (defId === 'titi') {
    // Formant-synthesized double singing "BAM! BAM!" for Mamut (Mammott style!)
    // Uses sweeping bilabial /b/ -> open /a/ (F1=780, F2=1280) -> closed nasal /m/ formants
    // so it clearly sings "bam bam" instead of a flat "ı ı" hum.
    const out = new Float32Array(Math.floor(0.49 * sampleRate));

    const addBam = (startSec: number, durSec: number, freq: number, amp: number) => {
      const start = Math.floor(startSec * sampleRate);
      const len = Math.floor(durSec * sampleRate);
      const bp1 = makeBiquadBp(780, 5.8);
      const bp2 = makeBiquadBp(1280, 7.2);
      const bp3 = makeBiquadBp(2500, 9.0);
      const bpPop = makeBiquadBp(520, 2.2);
      const bpM = makeBiquadBp(265, 4.2);

      let ph = 0;
      const maxHarm = Math.min(18, Math.floor((sampleRate * 0.42) / Math.max(80, freq)));
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const u = t / durSec;

        // Slight energetic bass pitch bounce on the /b/ release
        const pitchCurve = 1 + 0.12 * Math.exp(-t * 42) - 0.05 * u;
        const vib = 1 + 0.012 * Math.sin(2 * Math.PI * 5.8 * t);
        ph += (2 * Math.PI * freq * pitchCurve * vib) / sampleRate;

        // Warm glottal vocal source (rich enough to excite /a/ formants cleanly)
        let glot = 0;
        for (let h = 1; h <= maxHarm; h++) {
          glot += (Math.sin(h * ph) / Math.pow(h, 0.85)) * 0.52;
        }

        // Bilabial /b/ burst + upward formant sweep into open /a/, then close into nasal /m/
        let f1 = 780;
        let f2 = 1280;
        let mMix = 0;
        let env = 1;
        let pop = 0;

        if (t < 0.014) {
          // Very brief closed-lip voicing before burst
          env = (t / 0.014) * 0.35;
          f1 = 290;
          f2 = 760;
          mMix = 0.8;
        } else if (t < 0.05) {
          // /b/ plosive release sweeping rapidly into open /a/
          const r = (t - 0.014) / 0.036;
          env = 0.55 + 0.45 * r;
          f1 = 300 + (780 - 300) * r;
          f2 = 740 + (1280 - 740) * r;
          mMix = (1 - r) * 0.25;
          if (t < 0.028) {
            const bt = (t - 0.014) / 0.014;
            pop = bpPop.step((Math.random() * 2 - 1) * Math.sin(bt * Math.PI)) * 0.85;
          }
        } else if (u < 0.62) {
          // Strong, unmistakable open /a/ vowel ("BA-")
          env = 1.0;
          f1 = 780;
          f2 = 1280;
          mMix = 0.0;
        } else {
          // Smooth lip closure into warm humming "-M"
          const c = (u - 0.62) / 0.38;
          f1 = 780 + (260 - 780) * c;
          f2 = 1280 + (920 - 1280) * c;
          mMix = Math.min(1, c * 1.15);
          env = (1 - c * 0.65) * Math.max(0, 1 - Math.max(0, c - 0.68) / 0.32);
        }

        const openA =
          bp1.step(glot, f1, 5.8) * 1.18 +
          bp2.step(glot, f2, 7.2) * 0.88 +
          bp3.step(glot, 2500, 9.0) * 0.22;
        const nasalM = bpM.step(glot, 265, 4.2) * 0.85 + Math.sin(ph) * 0.42;
        const vocal = openA * (1 - mMix) + nasalM * mMix + pop + Math.sin(ph) * 0.14;
        out[start + i] += amp * env * vocal;
      }
    };

    const bass = Math.max(105, Math.min(185, baseFreq));
    addBam(0.0, 0.195, bass, 0.9);
    addBam(0.24, 0.215, bass * 1.06, 0.96);

    let peak = 0;
    for (let i = 0; i < out.length; i++) {
      const a = Math.abs(out[i]);
      if (a > peak) peak = a;
    }
    if (peak > 0.001) {
      const gain = 0.94 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= gain;
    }
    return out;
  }

  // Studio-grade realistic human vocal tract synthesizer:
  // Rosenberg glottal pulse + micro-jitter + shimmer + 4 resonant formants + breath aspiration + wooden room echo!
  type HumanSyllable = {
    start: number;
    dur: number;
    pitch: number;
    f1: number;
    f2: number;
    f1End?: number;
    f2End?: number;
    glideFrom?: number; // pitch start ratio for smooth natural slide
    consonant?: 'l' | 'd' | 'h' | 'y' | 'sh' | 'none';
    amp?: number;
  };
  const synthHumanVoice = (
    durSec: number,
    rootHz: number,
    syllables: HumanSyllable[],
    opts?: { warmth?: number; harmonyRatio?: number; breathiness?: number },
  ): Float32Array => {
    const out = new Float32Array(Math.floor(durSec * sampleRate));
    const bp1 = makeBiquadBp(600, 5.4);
    const bp2 = makeBiquadBp(1200, 6.4);
    const bp3 = makeBiquadBp(2550, 8.2);
    const bp4 = makeBiquadBp(3450, 9.2);
    const bp5 = makeBiquadBp(4250, 10.0);
    const bpAsp = makeBiquadBp(1450, 1.7);
    const bpSh = makeBiquadBp(2650, 1.5);
    const warmth = opts?.warmth ?? 1.0;
    const breathiness = opts?.breathiness ?? 0.16;
    const harmRatio = opts?.harmonyRatio ?? 0;

    // Asymmetric Rosenberg-style glottal pulse (real vocal fold open/close shape, natural harmonic rolloff!)
    const glottalPulse = (phaseNorm: number): number => {
      const tp = 0.44;
      const tn = 0.19;
      if (phaseNorm < tp) {
        return 0.5 * (1 - Math.cos((Math.PI * phaseNorm) / tp));
      }
      if (phaseNorm < tp + tn) {
        return Math.cos((Math.PI * (phaseNorm - tp)) / (2 * tn));
      }
      return 0;
    };

    // Pink-noise filter state for silky natural human breath (zero harsh white hiss!)
    let p0 = 0;
    let p1 = 0;
    let p2 = 0;
    let tiltState = 0;

    for (let sIdx = 0; sIdx < syllables.length; sIdx++) {
      const s = syllables[sIdx];
      const isLastSyll = sIdx === syllables.length - 1;
      const s0 = Math.floor(s.start * sampleRate);
      const len = Math.floor(s.dur * sampleRate);
      let ph = 0;
      let ph2 = 0;
      let phH = 0;
      let jitterState = 0;
      let shimmerState = 0;
      const amp = s.amp ?? 1.0;

      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const u = t / s.dur;

        // Micro-jitter & shimmer (human vocal cord organic imperfection!)
        jitterState = jitterState * 0.945 + (Math.random() * 2 - 1) * 0.0032;
        shimmerState = shimmerState * 0.925 + (Math.random() * 2 - 1) * 0.017;

        // Delayed expressive singer's vibrato (blooms naturally after onset!)
        const vibDepth = Math.min(1, Math.max(0, (t - 0.055) / 0.17)) * 0.017;
        const vib = 1 + vibDepth * Math.sin(2 * Math.PI * 5.35 * t);

        // Natural pitch scoop at onset + gentle human exhale pitch-sag at phrase end
        const startRatio = s.glideFrom ?? 0.955;
        const glide = 1 - Math.exp(-t * 13.5);
        const endSag = isLastSyll ? -0.026 * Math.pow(Math.max(0, u - 0.55) / 0.45, 1.8) : 0;
        const f0 = rootHz * s.pitch * (startRatio + (1 - startRatio) * glide + endSag) * vib * (1 + jitterState);

        ph = (ph + f0 / sampleRate) % 1;
        ph2 = (ph2 + (f0 * 1.0036) / sampleRate) % 1;
        if (harmRatio > 0) phH = (phH + (f0 * harmRatio) / sampleRate) % 1;

        const fold1 = glottalPulse(ph) - 0.35;
        const fold2 = glottalPulse(ph2) - 0.35;
        const foldH = harmRatio > 0 ? glottalPulse(phH) - 0.35 : 0;

        // Pink-filtered silky human breath aspiration
        const white = Math.random() * 2 - 1;
        p0 = 0.997 * p0 + white * 0.029;
        p1 = 0.985 * p1 + white * 0.032;
        p2 = 0.95 * p2 + white * 0.048;
        const pink = (p0 + p1 + p2 + white * 0.02) * 3.2;

        // Spectral tilt (warmer human chest tone!)
        const rawSource = fold1 * 0.74 + fold2 * 0.34 + foldH * 0.22;
        tiltState = tiltState * 0.28 + rawSource * 0.72;
        const asp = bpAsp.step(pink) * breathiness * (1 + 0.55 * Math.pow(Math.max(0, u - 0.6) / 0.4, 1.4));
        const source = tiltState + asp;

        // Dynamic formant glide for realistic vowels & consonants
        const f1End = s.f1End ?? s.f1;
        const f2End = s.f2End ?? s.f2;
        let f1 = s.f1 + (f1End - s.f1) * u;
        let f2 = s.f2 + (f2End - s.f2) * u;
        let consNoise = 0;

        if (s.consonant === 'l' && t < 0.062) {
          const k = Math.exp(-t * 40);
          f1 -= 245 * k;
          f2 += 170 * k;
        } else if (s.consonant === 'd' && t < 0.032) {
          const k = 1 - t / 0.032;
          f1 -= 220 * k;
          consNoise = pink * k * 0.14;
        } else if (s.consonant === 'y' && t < 0.078) {
          const k = Math.exp(-t * 26);
          f1 = 300 + (f1 - 300) * (1 - k);
          f2 = 2150 + (f2 - 2150) * (1 - k);
        } else if (s.consonant === 'h' && t < 0.088) {
          const k = Math.sin((t / 0.088) * Math.PI);
          consNoise = bpAsp.step(pink) * k * 0.38;
        } else if (s.consonant === 'sh' && t < 0.072) {
          const k = 1 - t / 0.072;
          consNoise = bpSh.step(pink) * k * 0.42;
        }

        const tract =
          bp1.step(source, Math.max(180, f1), 5.4) * 1.3 * warmth +
          bp2.step(source, Math.max(450, f2), 6.4) * 0.7 +
          bp3.step(source, 2550, 8.2) * 0.24 +
          bp4.step(source, 3450, 9.2) * 0.11 +
          bp5.step(source, 4250, 10.0) * 0.06 +
          tiltState * 0.16 * warmth;

        // Soft organic attack & breathy release envelope
        const atk = Math.min(1, t / (s.consonant === 'h' ? 0.048 : 0.022));
        const rel = Math.pow(Math.max(0, 1 - Math.max(0, u - 0.56) / 0.44), 1.35);
        const env = atk * rel * (1 + shimmerState) * amp;
        out[s0 + i] += Math.tanh((tract + consNoise) * env * 1.48);
      }
    }

    // Warm 5-tap studio hall early reflections with gentle low-pass damping (no metallic ring!)
    const room = new Float32Array(out.length);
    const taps: Array<[number, number]> = [
      [Math.floor(0.024 * sampleRate), 0.17],
      [Math.floor(0.047 * sampleRate), 0.12],
      [Math.floor(0.071 * sampleRate), 0.09],
      [Math.floor(0.099 * sampleRate), 0.06],
      [Math.floor(0.131 * sampleRate), 0.04],
    ];
    let damp = 0;
    for (let i = 0; i < out.length; i++) {
      let wet = 0;
      for (const [d, g] of taps) {
        if (i >= d) wet += out[i - d] * g;
      }
      damp = damp * 0.48 + wet * 0.52;
      room[i] = out[i] + damp;
    }

    let peak = 0;
    for (let i = 0; i < room.length; i++) peak = Math.max(peak, Math.abs(room[i]));
    if (peak > 0.001) {
      const g = 0.92 / peak;
      for (let i = 0; i < room.length; i++) room[i] *= g;
    }
    return room;
  };

  // --- Amber Island (Kehribar Adası) warm volcanic Fire sanctuary voices ---
  if (defId === 'kaynak') {
    // Alevkız (Kayna-inspired): crisp warm stone-ember beat + hearth crackle!
    const out = new Float32Array(Math.floor(0.4 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const hit1 = t < 0.16 ? Math.sin(2 * Math.PI * (140 + 80 * Math.exp(-t * 42)) * t) * Math.exp(-t * 16) * 0.85 : 0;
      const hit2 =
        t >= 0.19 && t < 0.38
          ? Math.sin(2 * Math.PI * (185 + 75 * Math.exp(-(t - 0.19) * 38)) * (t - 0.19)) * Math.exp(-(t - 0.19) * 14) * 0.78
          : 0;
      const crackle = (Math.random() * 2 - 1) * Math.exp(-t * 28) * 0.18;
      out[i] = hit1 + hit2 + crackle;
    }
    return out;
  }

  if (defId === 'kandilav') {
    // Kandilav (Candelavra-inspired): grand glowing pipe-organ chord in G minor!
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.68;
      const env = Math.min(1, t / 0.04) * Math.pow(Math.max(0, 1 - u), 1.1);
      const chord =
        Math.sin(2 * Math.PI * baseFreq * t) * 0.45 +
        Math.sin(2 * Math.PI * baseFreq * 1.189 * t) * 0.32 +
        Math.sin(2 * Math.PI * baseFreq * 1.498 * t) * 0.3 +
        Math.sin(2 * Math.PI * baseFreq * 2.0 * t) * 0.18;
      out[i] = chord * env * 0.76;
    }
    return out;
  }

  if (defId === 'amberfok') {
    // Amberfener: sparkling glowing amber marimba chime!
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    const f = baseFreq * 2;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 9.5);
      out[i] = (Math.sin(2 * Math.PI * f * t) * 0.68 + Math.sin(2 * Math.PI * f * 3.0 * t) * 0.22 * Math.exp(-t * 16)) * env * 0.85;
    }
    return out;
  }

  if (defId === 'kehritambur') {
    // Kehritambur (Drummidary-inspired): mighty resonant taiko-crab drum groove!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const d1 = Math.sin(2 * Math.PI * (82 + 115 * Math.exp(-t * 36)) * t) * Math.exp(-t * 11) * 0.95;
      const d2 =
        t >= 0.22
          ? Math.sin(2 * Math.PI * (105 + 100 * Math.exp(-(t - 0.22) * 38)) * (t - 0.22)) * Math.exp(-(t - 0.22) * 12) * 0.85
          : 0;
      out[i] = Math.tanh(d1 + d2);
    }
    return out;
  }

  if (defId === 'sazkor') {
    // Korçiçek: warm plucked acoustic oud/guitar arpeggio!
    const out = new Float32Array(Math.floor(0.44 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.189, baseFreq * 1.498];
    notes.forEach((f, idx) => {
      const start = Math.floor(idx * 0.045 * sampleRate);
      const len = Math.floor(0.32 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 9.5);
        out[start + i] +=
          env *
          (Math.sin(2 * Math.PI * f * t) * 0.45 +
            Math.sin(4 * Math.PI * f * t) * 0.24 * Math.exp(-t * 14) +
            Math.sin(6 * Math.PI * f * t) * 0.1 * Math.exp(-t * 20));
      }
    });
    return out;
  }

  if (defId === 'buzalev') {
    // Ambermamut (Tuskski-inspired): noble deep golden mammoth brass horn!
    const out = new Float32Array(Math.floor(0.54 * sampleRate));
    const f = Math.max(110, baseFreq * 0.5);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.03) * Math.exp(-Math.max(0, t - 0.16) * 5.2);
      const horn =
        Math.sin(2 * Math.PI * f * t) * 0.58 +
        Math.sin(4 * Math.PI * f * t) * 0.34 +
        Math.sin(6 * Math.PI * f * t) * 0.18 +
        Math.sin(8 * Math.PI * f * t) * 0.09;
      out[i] = Math.tanh(horn * 1.25) * env * 0.8;
    }
    return out;
  }

  if (defId === 'alevkus') {
    // Alevkuş: soaring fiery phoenix flute & chirp melody!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const chirpNotes = [
      [0.0, 0.2, baseFreq * 1.5],
      [0.22, 0.22, baseFreq * 2.0],
    ];
    for (const [st, d, f0] of chirpNotes) {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(d * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const u = t / d;
        const sweep = f0 * (1 + 0.14 * Math.sin(u * Math.PI));
        const env = Math.min(1, t / 0.015) * Math.pow(Math.max(0, 1 - u), 1.1);
        const air = (Math.random() * 2 - 1) * 0.06 * env;
        out[s0 + i] += (Math.sin(2 * Math.PI * sweep * t) * 0.62 + Math.sin(4 * Math.PI * sweep * t) * 0.16 + air) * env * 0.85;
      }
    }
    return out;
  }

  if (defId === 'alevcan') {
    // Alevçan: unmistakable shimmering golden bronze bell ring ("DİNG! DİNG!")
    const durSec = 1.05;
    const out = new Float32Array(Math.floor(durSec * sampleRate));
    const addBellStrike = (startSec: number, root: number, amp: number) => {
      const s0 = Math.floor(startSec * sampleRate);
      const len = Math.floor((durSec - startSec) * sampleRate);
      // Real bronze bell overtone ratios: hum(0.5), prime(1.0), minor-3rd(1.189), tierce(2.0), nominal(2.4), superquint(3.0), high(4.2)
      const partials: Array<[number, number, number]> = [
        [0.5, 0.22, 2.2],
        [1.0, 0.52, 2.8],
        [1.189, 0.24, 3.8],
        [2.0, 0.36, 4.4],
        [2.4, 0.24, 5.8],
        [3.0, 0.18, 7.6],
        [4.2, 0.1, 10.5],
      ];
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const atk = Math.min(1, t / 0.002);
        let s = 0;
        for (const [ratio, gain, decay] of partials) {
          s += Math.sin(2 * Math.PI * root * ratio * t) * gain * Math.exp(-t * decay);
        }
        // Crisp metallic clapper tap at moment of impact
        const tap = t < 0.015 ? (Math.random() * 2 - 1) * Math.exp(-t * 180) * 0.22 : 0;
        out[s0 + i] += (s * atk + tap) * amp;
      }
    };
    const root = Math.max(440, Math.min(880, baseFreq * 2.0));
    addBellStrike(0.0, root, 0.9);
    addBellStrike(0.32, root * 1.122, 0.72);
    let peak = 0;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    if (peak > 0.001) {
      const g = 0.92 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= g;
    }
    return out;
  }

  if (defId === 'alevino') {
    // Alevino: upbeat fiery mini-dino bounce synth groove!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const hits = [
      [0.0, 0.18, baseFreq],
      [0.2, 0.2, baseFreq * 1.189],
    ];
    for (const [st, d, f0] of hits) {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(d * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 10.5);
        const f = f0 * (1 + 0.18 * Math.exp(-t * 28));
        const synth = Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.7 + Math.sin(4 * Math.PI * f * t) * 0.35) * 1.7);
        out[s0 + i] += synth * env * 0.82;
      }
    }
    return out;
  }

  // --- Koro Adası (Choir Island) lush Kral Korosu-style pure voices (zero silly words!) ---
  const synthPureChoir = (durSec: number, rootHz: number, f1: number, f2: number, subMix = 0.2, chord = false): Float32Array => {
    const out = new Float32Array(Math.floor(durSec * sampleRate));
    const bp1 = makeBiquadBp(f1, 4.8);
    const bp2 = makeBiquadBp(f2, 5.8);
    let ph1 = 0;
    let ph2 = 0;
    let ph3 = 0;
    let phSub = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / durSec;
      const vib = 1 + (0.008 + 0.012 * Math.min(1, u * 1.8)) * Math.sin(2 * Math.PI * 5.2 * t);
      const f = rootHz * vib;
      ph1 += (2 * Math.PI * f) / sampleRate;
      ph2 += (2 * Math.PI * f * 1.0038) / sampleRate;
      ph3 += (2 * Math.PI * f * (chord ? 1.25 : 0.9965)) / sampleRate;
      phSub += (2 * Math.PI * f * 0.5) / sampleRate;
      const src =
        Math.sin(ph1) * 0.56 +
        Math.sin(2 * ph1) * 0.28 +
        Math.sin(3 * ph1) * 0.14 +
        Math.sin(ph2) * 0.36 +
        Math.sin(2 * ph2) * 0.18 +
        Math.sin(ph3) * (chord ? 0.34 : 0.28) +
        Math.sin(2 * ph3) * 0.14;
      const env = Math.min(1, t / 0.085) * Math.max(0, 1 - Math.pow(Math.max(0, u - 0.56) / 0.44, 1.55));
      const vox = bp1.step(src, f1, 4.8) * 1.15 + bp2.step(src, f2, 5.8) * 0.52 + Math.sin(ph1) * 0.28 + Math.sin(phSub) * subMix;
      out[i] = Math.tanh(vox * env * 1.12);
    }
    let peak = 0;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    if (peak > 0.001) {
      const g = 0.9 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= g;
    }
    return out;
  };

  if (defId === 'kraltenor') {
    return synthPureChoir(1.05, Math.max(240, Math.min(440, baseFreq)), 320, 680, 0.22, false);
  }
  if (defId === 'melekkoro') {
    return synthPureChoir(1.12, Math.max(360, Math.min(580, baseFreq * 1.25)), 480, 980, 0.08, false);
  }
  if (defId === 'baskoro') {
    return synthPureChoir(1.08, Math.max(98, Math.min(185, baseFreq * 0.5)), 280, 620, 0.36, false);
  }
  if (defId === 'koroarp') {
    // Angelic golden harp arpeggio!
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2.0];
    notes.forEach((f, idx) => {
      const start = Math.floor(idx * 0.075 * sampleRate);
      const len = Math.floor(0.42 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.005) * Math.exp(-t * 6.5);
        out[start + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.56 + Math.sin(4 * Math.PI * f * t) * 0.2 * Math.exp(-t * 10));
      }
    });
    return out;
  }
  if (defId === 'korosef') {
    return synthPureChoir(1.24, Math.max(240, Math.min(420, baseFreq)), 440, 860, 0.24, true);
  }

  // --- Ateş Adası (Fire Haven) authentic MSM voices (140 BPM G-minor!) ---
  if (defId === 'stogg') {
    // Stogg: deep blocky rhythmic bass synth-bark ("toh-toh!")
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const f0 = Math.max(92, baseFreq * 0.5);
    const hits = [0.0, 0.2];
    for (const st of hits) {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(0.18 * sampleRate);
      let ph = 0;
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const f = f0 * (1 + 0.35 * Math.exp(-t * 36));
        ph += (2 * Math.PI * f) / sampleRate;
        const env = Math.min(1, t / 0.006) * Math.exp(-t * 14);
        const raw = Math.sin(ph) * 0.65 + Math.sin(2 * ph) * 0.42 + Math.sin(3 * ph) * 0.22;
        out[s0 + i] += Math.tanh(raw * 1.9) * env * 0.85;
      }
    }
    return out;
  }

  if (defId === 'glowl') {
    // Glowl: soaring warm operatic magma-bird choir ("oooh-oooh")!
    return synthPureChoir(1.06, Math.max(320, Math.min(540, baseFreq * 1.25)), 420, 880, 0.1, false);
  }

  if (defId === 'floogull') {
    // Floogull: bright joyful brass trumpet fanfare!
    const out = new Float32Array(Math.floor(0.48 * sampleRate));
    const notes: Array<[number, number, number]> = [
      [0.0, 0.2, baseFreq],
      [0.23, 0.23, baseFreq * 1.189],
    ];
    for (const [st, d, f] of notes) {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(d * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.018) * Math.exp(-Math.max(0, t - 0.08) * 6.5);
        const brass =
          Math.sin(2 * Math.PI * f * t) * 0.56 +
          Math.sin(4 * Math.PI * f * t) * 0.36 +
          Math.sin(6 * Math.PI * f * t) * 0.2 +
          Math.sin(8 * Math.PI * f * t) * 0.1;
        out[s0 + i] += Math.tanh(brass * 1.35) * env * 0.82;
      }
    }
    return out;
  }

  if (defId === 'repatillo') {
    // Repatillo: fast bouncy wooden xylophone / maraca shell rattle!
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    const taps = [0.0, 0.09, 0.18, 0.27];
    taps.forEach((st, idx) => {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(0.08 * sampleRate);
      const f = baseFreq * (idx % 2 === 0 ? 1.5 : 2.0);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.002) * Math.exp(-t * 36);
        const wood = Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(2 * Math.PI * f * 2.9 * t) * 0.25;
        const click = t < 0.01 ? (Math.random() * 2 - 1) * (1 - t / 0.01) * 0.28 : 0;
        out[s0 + i] += (wood * env + click) * 0.85;
      }
    });
    return out;
  }

  if (defId === 'barrb') {
    // Barrb: deep resonant spiky-cactus choir bass ("boh-rah")!
    return synthPureChoir(0.92, Math.max(120, Math.min(220, baseFreq * 0.5)), 480, 920, 0.3, false);
  }

  if (defId === 'tring') {
    // Tring (Quad-element powerhouse): booming tribal drum + shimmering bronze cymbal crash!
    const out = new Float32Array(Math.floor(0.76 * sampleRate));
    const bpCym = makeBiquadBp(5200, 1.4);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const drum = Math.sin(2 * Math.PI * (76 + 120 * Math.exp(-t * 32)) * t) * Math.exp(-t * 8.5) * 0.9;
      const crash = bpCym.step((Math.random() * 2 - 1) * Math.exp(-t * 3.8)) * 0.55;
      const ring = Math.sin(2 * Math.PI * 1046.5 * t) * Math.exp(-t * 6.5) * 0.14;
      out[i] = Math.tanh(drum + crash + ring);
    }
    let peak = 0;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    if (peak > 0.001) {
      const g = 0.92 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= g;
    }
    return out;
  }

  if (defId === 'alevkiz_fh') {
    // Alevkız (Fire Haven): bright warm fiery harp-chime sparkle!
    const out = new Float32Array(Math.floor(0.52 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.189, baseFreq * 1.498];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.07 * sampleRate);
      const len = Math.floor(0.32 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 8.5);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.56 + Math.sin(4 * Math.PI * f * t) * 0.22);
      }
    });
    return out;
  }

  if (defId === 'alevsiniri') {
    // Alevsiniri: angry stomping fiery bass drum + blazing growl!
    const out = new Float32Array(Math.floor(0.48 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const stomp = Math.sin(2 * Math.PI * (70 + 140 * Math.exp(-t * 36)) * t) * Math.exp(-t * 9.5) * 0.95;
      const fire = (Math.random() * 2 - 1) * Math.exp(-t * 14) * 0.28;
      const grr = Math.sin(2 * Math.PI * Math.max(82, baseFreq * 0.5) * t) * Math.sin(2 * Math.PI * 24 * t) * Math.exp(-t * 8) * 0.45;
      out[i] = Math.tanh((stomp + fire + grr) * 1.4);
    }
    return out;
  }

  if (defId === 'ateskulu') {
    // Ateşkülü: warm smoky ash shaker + soft glowing ember pulse!
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    const bpAsh = makeBiquadBp(2200, 1.8);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const shake = bpAsh.step((Math.random() * 2 - 1) * Math.exp(-t * 14)) * 0.58;
      const pulse = Math.sin(2 * Math.PI * Math.max(110, baseFreq * 0.5) * t) * Math.exp(-t * 9) * 0.48;
      out[i] = Math.tanh((shake + pulse) * 1.25);
    }
    return out;
  }

  // --- Ateş Sığınağı (Fire Oasis) authentic MSM voices (120 BPM Eb-major!) ---
  if (defId === 'boskus') {
    // Boskus: quirky brassy low horn blast!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const f = Math.max(115, baseFreq * 0.5);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.015) * Math.exp(-Math.max(0, t - 0.1) * 7.5);
      const horn =
        Math.sin(2 * Math.PI * f * t) * 0.56 +
        Math.sin(4 * Math.PI * f * t) * 0.36 +
        Math.sin(6 * Math.PI * f * t) * 0.24 +
        Math.sin(8 * Math.PI * f * t) * 0.12;
      out[i] = Math.tanh(horn * 1.35) * env * 0.84;
    }
    return out;
  }

  if (defId === 'whaddle') {
    // Whaddle: bouncy wooden marimba mallet melody!
    const out = new Float32Array(Math.floor(0.44 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.26];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.14 * sampleRate);
      const len = Math.floor(0.24 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 11);
        out[s0 + i] += (Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(2 * Math.PI * f * 3.0 * t) * 0.24 * Math.exp(-t * 20)) * env * 0.88;
      }
    });
    return out;
  }

  if (defId === 'woolabee') {
    // Woolabee: warm airy fluffy-sheep soprano choir!
    return synthPureChoir(0.98, Math.max(300, Math.min(520, baseFreq * 1.12)), 520, 1080, 0.08, false);
  }

  if (defId === 'wynq') {
    // Wynq: rhythmic deep bubbly bass vocal bounce!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const taps = [0.0, 0.15, 0.3];
    taps.forEach((st, idx) => {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(0.14 * sampleRate);
      const f0 = Math.max(95, baseFreq * 0.5) * (idx === 1 ? 1.189 : 1.0);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const f = f0 * (1 + 0.28 * Math.exp(-t * 42));
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 14);
        out[s0 + i] += Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.3) * 1.5) * env * 0.85;
      }
    });
    return out;
  }

  if (defId === 'sneyser') {
    // Sneyser (Quad-element geyser titan): massive warm sub-bass synth + soft steam puff!
    const out = new Float32Array(Math.floor(0.84 * sampleRate));
    const bpSteam = makeBiquadBp(2800, 1.6);
    const f = Math.max(65, baseFreq * 0.25);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.03) * Math.exp(-t * 2.8);
      const sub = Math.sin(2 * Math.PI * f * t) * 0.78 + Math.sin(4 * Math.PI * f * t) * 0.36 + Math.sin(6 * Math.PI * f * t) * 0.14;
      const steam = t < 0.35 ? bpSteam.step((Math.random() * 2 - 1) * Math.exp(-t * 6.5)) * 0.22 : 0;
      out[i] = Math.tanh((sub * env + steam) * 1.35);
    }
    return out;
  }

  if (defId === 'bulbul') {
    // Bülbül (Tweedle): sweet bright whistling bird soprano!
    return synthPureChoir(0.9, Math.max(420, Math.min(680, baseFreq * 1.5)), 620, 1480, 0.04, false);
  }

  if (defId === 'suatesi') {
    // Su Ateşi (Phangler): bubbly warm aquatic bass bounce!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const taps: Array<[number, number]> = [[0.0, baseFreq * 0.5], [0.2, baseFreq * 0.625]];
    for (const [st, f0] of taps) {
      const s0 = Math.floor(st * sampleRate);
      const len = Math.floor(0.2 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const f = Math.max(90, f0) * (1 + 0.45 * Math.exp(-t * 32));
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 11);
        out[s0 + i] += Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(4 * Math.PI * f * t) * 0.3) * 1.4) * env * 0.85;
      }
    }
    return out;
  }

  if (defId === 'suparmagi') {
    // Su Parmağı (Toe Jammer): deep squishy aquatic "bwomp" water bass!
    const out = new Float32Array(Math.floor(0.52 * sampleRate));
    const f0 = Math.max(78, baseFreq * 0.5);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.52;
      // Classic Toe Jammer rounded aquatic dip-and-bloom
      const f = f0 * (0.82 + 0.34 * Math.sin(Math.min(1, u * 1.8) * Math.PI));
      const env = Math.min(1, t / 0.018) * Math.exp(-t * 4.8);
      out[i] = Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.82 + Math.sin(4 * Math.PI * f * t) * 0.22) * 1.2) * env * 0.92;
    }
    return out;
  }

  if (defId === 'alevkiz_oasis') {
    // Alevkız (Fire Oasis): bright cheerful warm flame-harp melody!
    const out = new Float32Array(Math.floor(0.54 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.26, baseFreq * 1.498];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.08 * sampleRate);
      const len = Math.floor(0.32 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 8.0);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.56 + Math.sin(4 * Math.PI * f * t) * 0.22);
      }
    });
    return out;
  }

  if (defId === 'nasrettin') {
    // Nasrettin Canavar: joyful warm Turkish saz / bağlama plucked melody!
    const out = new Float32Array(Math.floor(0.64 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.122, baseFreq * 1.26, baseFreq * 1.498];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.11 * sampleRate);
      const len = Math.floor(0.28 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 9.5);
        const saz =
          Math.sin(2 * Math.PI * f * t) * 0.5 +
          Math.sin(4 * Math.PI * f * t) * 0.34 * Math.exp(-t * 12) +
          Math.sin(6 * Math.PI * f * t) * 0.18 * Math.exp(-t * 18);
        out[s0 + i] += Math.tanh(saz * 1.3) * env * 0.85;
      }
    });
    return out;
  }

  // --- Fırtına Adası (Storm Island) electric thunder & rain voices (136 BPM C-minor!) ---
  if (defId === 'ruzgarci') {
    // Rüzgarcı: swirling airy storm-flute breeze!
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const bpWind = makeBiquadBp(980, 3.2);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.56;
      const env = Math.sin(Math.min(1, u) * Math.PI);
      const wind = bpWind.step((Math.random() * 2 - 1), 760 + 480 * Math.sin(u * Math.PI), 3.2) * 0.38;
      const flute = Math.sin(2 * Math.PI * baseFreq * (1 + 0.02 * Math.sin(2 * Math.PI * 5.2 * t)) * t) * 0.52;
      out[i] = (wind + flute) * env * 0.88;
    }
    return out;
  }

  if (defId === 'simsekdavul') {
    // Şimşek Davul: sharp lightning snap + booming thunder tom!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const zap = t < 0.04 ? (Math.random() * 2 - 1) * Math.exp(-t * 58) * 0.82 : 0;
      const boom = Math.sin(2 * Math.PI * (68 + 145 * Math.exp(-t * 28)) * t) * Math.exp(-t * 9.5) * 0.94;
      out[i] = Math.tanh((zap + boom) * 1.35);
    }
    return out;
  }

  if (defId === 'gokgurultusu') {
    // Gökgürültüsü: deep rolling cloud-thunder bass rumble!
    const out = new Float32Array(Math.floor(0.82 * sampleRate));
    const bpLow = makeBiquadBp(190, 1.5);
    const f = Math.max(65, baseFreq * 0.25);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.04) * Math.exp(-t * 2.6);
      const rumble = bpLow.step((Math.random() * 2 - 1) * 0.9) * 0.72;
      const sub = Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.28;
      out[i] = Math.tanh((rumble + sub) * env * 1.35);
    }
    return out;
  }

  if (defId === 'yagmurcan') {
    // Yağmurçan: sparkling crystalline rain-bell chimes!
    const out = new Float32Array(Math.floor(0.62 * sampleRate));
    const drops = [baseFreq * 1.5, baseFreq * 2.0, baseFreq * 2.4];
    drops.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.1 * sampleRate);
      const len = Math.floor(0.36 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.002) * Math.exp(-t * 7.5);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.56 + Math.sin(4 * Math.PI * f * t) * 0.24);
      }
    });
    return out;
  }

  if (defId === 'firtinakrali') {
    // Fırtına Kralı: epic crowned lightning choir & thunder horn!
    return synthPureChoir(1.18, Math.max(196, Math.min(360, baseFreq)), 420, 920, 0.28, true);
  }

  if (defId === 'simsek') {
    // Şimşek: crackling electric zap + bright lightning synth lead!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const zap = t < 0.06 ? (Math.random() * 2 - 1) * Math.exp(-t * 48) * 0.65 : 0;
      const f = baseFreq * (1 + 0.35 * Math.exp(-t * 24));
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 8.5);
      const wave = Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(4 * Math.PI * f * t) * 0.45) * 1.9);
      out[i] = Math.tanh((zap + wave * env) * 1.15);
    }
    return out;
  }

  if (defId === 'simsekcani') {
    // Şimşek Çanı: shimmering electric storm bronze bell ("ZİNG! DİNG!")
    const durSec = 0.96;
    const out = new Float32Array(Math.floor(durSec * sampleRate));
    const root = Math.max(520, Math.min(960, baseFreq * 2.0));
    const partials: Array<[number, number, number]> = [
      [1.0, 0.52, 2.8],
      [1.5, 0.22, 3.8],
      [2.0, 0.36, 4.4],
      [2.42, 0.24, 5.6],
      [3.0, 0.18, 7.2],
    ];
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const atk = Math.min(1, t / 0.002);
      const zap = t < 0.018 ? (Math.random() * 2 - 1) * Math.exp(-t * 140) * 0.28 : 0;
      let s = 0;
      for (const [r, g, d] of partials) {
        s += Math.sin(2 * Math.PI * root * r * t) * g * Math.exp(-t * d);
      }
      out[i] = s * atk + zap;
    }
    let peak = 0;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    if (peak > 0.001) {
      const g = 0.92 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= g;
    }
    return out;
  }

  // --- Koca Ev (Giant House Island) cozy acoustic home voices (108 BPM G-major!) ---
  if (defId === 'sandalyeci') {
    // Sandalye: warm wooden chair tap / knock rhythm ("tak-tık!")
    const out = new Float32Array(Math.floor(0.24 * sampleRate));
    const bpWood = makeBiquadBp(520, 4.2);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const tap1 = Math.sin(2 * Math.PI * (baseFreq * 1.1 + 180 * Math.exp(-t * 65)) * t) * Math.exp(-t * 28);
      const click = bpWood.step((Math.random() * 2 - 1) * Math.exp(-t * 95)) * 0.65;
      out[i] = Math.tanh((tap1 * 0.85 + click) * 1.3);
    }
    return out;
  }

  if (defId === 'guguksaat') {
    // Guguk Saat: crisp wooden tick-tock + warm grandfather clock bell chime
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    const root = Math.max(392, Math.min(784, baseFreq * 1.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const tick = t < 0.04 ? Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-t * 140) * 0.45 : 0;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 4.4);
      const chime =
        Math.sin(2 * Math.PI * root * t) * 0.54 +
        Math.sin(2 * Math.PI * root * 2.0 * t) * 0.24 * Math.exp(-t * 6.5) +
        Math.sin(2 * Math.PI * root * 3.0 * t) * 0.14 * Math.exp(-t * 10);
      out[i] = Math.tanh((tick + chime * env) * 1.15);
    }
    return out;
  }

  if (defId === 'caydanlik') {
    // Çaydanlık: cozy copper kettle wooden-flute whistle melody!
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const bpAir = makeBiquadBp(baseFreq * 1.9, 5.0);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.56;
      const env = Math.sin(Math.min(1, u) * Math.PI) * (0.85 + 0.15 * Math.sin(2 * Math.PI * 5.6 * t));
      const vib = 1 + 0.012 * Math.sin(2 * Math.PI * 5.4 * t);
      const tone = Math.sin(2 * Math.PI * baseFreq * vib * t) * 0.62 + Math.sin(4 * Math.PI * baseFreq * vib * t) * 0.16;
      const steam = bpAir.step((Math.random() * 2 - 1) * 0.14) * 0.55;
      out[i] = (tone + steam) * env * 0.92;
    }
    return out;
  }

  if (defId === 'sobabas') {
    // Sıcak Soba: warm deep upright bass + tiny cozy fireplace pop!
    const out = new Float32Array(Math.floor(0.52 * sampleRate));
    const f = Math.max(78, Math.min(165, baseFreq * 0.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 4.2);
      const bass = Math.sin(2 * Math.PI * f * t) * 0.78 + Math.sin(4 * Math.PI * f * t) * 0.3 * Math.exp(-t * 7);
      const pop = t > 0.06 && t < 0.078 ? (Math.random() * 2 - 1) * Math.exp(-(t - 0.06) * 210) * 0.35 : 0;
      out[i] = Math.tanh((bass * env + pop) * 1.25);
    }
    return out;
  }

  if (defId === 'kokukitap') {
    // Koca Kitap: shimmering storybook harp arpeggio!
    const out = new Float32Array(Math.floor(0.72 * sampleRate));
    const arp = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2.0];
    arp.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.08 * sampleRate);
      const len = Math.floor(0.42 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 6.8);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.48 + Math.sin(4 * Math.PI * f * t) * 0.18);
      }
    });
    return out;
  }

  if (defId === 'evkrali') {
    // Ev Kralı: grand warm golden-house pure choir harmony!
    return synthPureChoir(1.16, Math.max(196, Math.min(392, baseFreq)), 460, 1020, 0.24, true);
  }

  if (defId === 'kalemci') {
    // Kalem: crisp pencil tap + short paper scribble rhythm ("tık-çız!")
    const out = new Float32Array(Math.floor(0.26 * sampleRate));
    const bpScr = makeBiquadBp(2800, 3.6);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const tap = Math.sin(2 * Math.PI * (baseFreq * 2.2 + 260 * Math.exp(-t * 95)) * t) * Math.exp(-t * 36) * 0.72;
      const scribble =
        t > 0.05 && t < 0.2
          ? bpScr.step((Math.random() * 2 - 1) * Math.sin(((t - 0.05) / 0.15) * Math.PI)) * 0.42
          : 0;
      out[i] = Math.tanh((tap + scribble) * 1.25);
    }
    return out;
  }

  if (defId === 'kagitci') {
    // Kağıt: gentle crisp paper-sheet rustle hi-hat ("hış-hış!")
    const out = new Float32Array(Math.floor(0.2 * sampleRate));
    const bpPaper = makeBiquadBp(4200, 1.8);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 22);
      out[i] = Math.tanh(bpPaper.step((Math.random() * 2 - 1) * 1.1) * env * 1.15);
    }
    return out;
  }

  if (defId === 'masaci') {
    // Masa: deep sturdy wooden table knock / marimba bass ("güm-tak!")
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    const f = Math.max(110, Math.min(260, baseFreq * 0.75));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 8.5);
      const body =
        Math.sin(2 * Math.PI * f * t) * 0.78 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.24 * Math.exp(-t * 14) +
        Math.sin(2 * Math.PI * f * 3.0 * t) * 0.12 * Math.exp(-t * 24);
      out[i] = Math.tanh(body * env * 1.3);
    }
    return out;
  }

  if (defId === 'telefoncu') {
    // Telefon: sweet playful dual-bell telephone ring-chime ("dıt-lıng!")
    const out = new Float32Array(Math.floor(0.48 * sampleRate));
    const f1 = Math.max(520, Math.min(980, baseFreq * 1.5));
    const f2 = f1 * 1.25;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const pulse = (t < 0.14 ? 1 : t > 0.18 && t < 0.34 ? 1 : 0) * Math.exp(-((t % 0.18) * 6.5));
      const ring = Math.sin(2 * Math.PI * f1 * t) * 0.42 + Math.sin(2 * Math.PI * f2 * t) * 0.38;
      out[i] = ring * pulse * 0.9;
    }
    return out;
  }

  if (defId === 'kiyafetci') {
    // Kıyafet: cozy soft fabric shaker + warm kalimba pluck!
    const out = new Float32Array(Math.floor(0.34 * sampleRate));
    const bpSoft = makeBiquadBp(1800, 2.2);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 10);
      const swish = bpSoft.step((Math.random() * 2 - 1) * 0.5) * Math.exp(-t * 18) * 0.55;
      const pluck = Math.sin(2 * Math.PI * baseFreq * t) * 0.62 + Math.sin(4 * Math.PI * baseFreq * t) * 0.18;
      out[i] = Math.tanh((swish + pluck * env) * 1.1);
    }
    return out;
  }

  if (defId === 'yemekci') {
    // Yemek: happy ceramic bowl clink + warm soup bubble pop ("şup-tık!")
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const clink = Math.max(660, Math.min(1320, baseFreq * 2.2));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const bowl = Math.sin(2 * Math.PI * clink * t) * Math.exp(-t * 16) * 0.42;
      const pop =
        t > 0.08 && t < 0.24
          ? Math.sin(2 * Math.PI * (220 + 520 * ((t - 0.08) / 0.16)) * (t - 0.08)) *
            Math.sin(((t - 0.08) / 0.16) * Math.PI) *
            0.52
          : 0;
      out[i] = Math.tanh((bowl + pop) * 1.2);
    }
    return out;
  }

  if (defId === 'peceteci') {
    // Peçete: light airy tissue puff / soft snare ("fış-puf!")
    const out = new Float32Array(Math.floor(0.24 * sampleRate));
    const bpAir = makeBiquadBp(1500, 1.5);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.sin(Math.min(1, t / 0.24) * Math.PI) * Math.exp(-t * 8);
      out[i] = bpAir.step((Math.random() * 2 - 1) * 1.2) * env * 0.92;
    }
    return out;
  }

  if (defId === 'tuvaletci') {
    // Tuvalet: funny bubbly water bloop + crisp cartoon splash-swish ("bılop-şış!")
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    const bpWater = makeBiquadBp(1100, 2.2);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      // Two playful upward bubbles ("bılop-bılop!")
      const b1 =
        t < 0.11
          ? Math.sin(2 * Math.PI * (160 + 480 * (t / 0.11)) * t) * Math.sin((t / 0.11) * Math.PI) * 0.62
          : 0;
      const b2 =
        t > 0.12 && t < 0.23
          ? Math.sin(2 * Math.PI * (220 + 540 * ((t - 0.12) / 0.11)) * (t - 0.12)) *
            Math.sin(((t - 0.12) / 0.11) * Math.PI) *
            0.58
          : 0;
      // Soft rushing flush swirl
      const swirlU = Math.max(0, (t - 0.22) / 0.46);
      const swishEnv = t > 0.22 ? Math.sin(Math.min(1, swirlU) * Math.PI) * 0.44 : 0;
      const swish = bpWater.step((Math.random() * 2 - 1), 620 + 780 * Math.sin(swirlU * Math.PI), 2.4) * swishEnv;
      out[i] = Math.tanh((b1 + b2 + swish) * 1.2);
    }
    return out;
  }

  // --- Maden Adası (Mine Island) gleaming underground cavern voices (118 BPM E-minor!) ---
  if (defId === 'kazmaci') {
    // Kazma: crisp metallic iron pickaxe strike on stone ("tın-çın!")
    const out = new Float32Array(Math.floor(0.32 * sampleRate));
    const root = Math.max(780, Math.min(1480, baseFreq * 2.4));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const clink =
        Math.sin(2 * Math.PI * root * t) * 0.56 * Math.exp(-t * 14) +
        Math.sin(2 * Math.PI * root * 1.63 * t) * 0.34 * Math.exp(-t * 18) +
        Math.sin(2 * Math.PI * root * 2.41 * t) * 0.22 * Math.exp(-t * 28);
      const chip = t < 0.025 ? (Math.random() * 2 - 1) * Math.exp(-t * 120) * 0.36 : 0;
      out[i] = Math.tanh((clink + chip) * 1.25);
    }
    return out;
  }

  if (defId === 'fenerci') {
    // Maden Feneri: warm glowing lantern glass chime!
    const out = new Float32Array(Math.floor(0.62 * sampleRate));
    const root = Math.max(520, Math.min(1040, baseFreq * 1.8));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 4.8);
      out[i] =
        env *
        (Math.sin(2 * Math.PI * root * t) * 0.56 +
          Math.sin(2 * Math.PI * root * 2.0 * t) * 0.24 * Math.exp(-t * 7) +
          Math.sin(2 * Math.PI * root * 3.0 * t) * 0.14 * Math.exp(-t * 11));
    }
    return out;
  }

  if (defId === 'vagoncu') {
    // Maden Vagonu: rolling iron track clatter ("tıkır-güm!")
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    const bpRail = makeBiquadBp(1350, 3.8);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const r1 = t < 0.06 ? Math.sin(2 * Math.PI * 190 * t) * Math.exp(-t * 42) * 0.65 : 0;
      const r2 = t > 0.1 && t < 0.22 ? Math.sin(2 * Math.PI * 140 * (t - 0.1)) * Math.exp(-(t - 0.1) * 26) * 0.78 : 0;
      const clatter = bpRail.step((Math.random() * 2 - 1) * Math.exp(-t * 22)) * 0.48;
      out[i] = Math.tanh((r1 + r2 + clatter) * 1.25);
    }
    return out;
  }

  if (defId === 'altinkaya') {
    // Altın Kaya: deep booming gold-ore cavern bass!
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const f = Math.max(76, Math.min(165, baseFreq * 0.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 4.4);
      const tone = Math.sin(2 * Math.PI * f * t) * 0.8 + Math.sin(4 * Math.PI * f * t) * 0.26 * Math.exp(-t * 8);
      out[i] = Math.tanh(tone * env * 1.3);
    }
    return out;
  }

  if (defId === 'elmasci') {
    // Elmas Kristal: sparkling cyan diamond prism arpeggio!
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    const notes = [baseFreq * 1.5, baseFreq * 2.0, baseFreq * 2.5, baseFreq * 3.0];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.075 * sampleRate);
      const len = Math.floor(0.38 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.002) * Math.exp(-t * 7.8);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.44 + Math.sin(4 * Math.PI * f * t) * 0.16);
      }
    });
    return out;
  }

  if (defId === 'komurcu') {
    // Kömür Golem: punchy deep cavern stone drum!
    const out = new Float32Array(Math.floor(0.4 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const body = Math.sin(2 * Math.PI * (64 + 135 * Math.exp(-t * 32)) * t) * Math.exp(-t * 10) * 0.92;
      const grit = t < 0.03 ? (Math.random() * 2 - 1) * Math.exp(-t * 95) * 0.42 : 0;
      out[i] = Math.tanh((body + grit) * 1.3);
    }
    return out;
  }

  if (defId === 'madenkrali') {
    // Maden Kralı: epic diamond-helmet cavern choir harmony!
    return synthPureChoir(1.18, Math.max(196, Math.min(370, baseFreq)), 440, 980, 0.26, true);
  }

  if (defId === 'zombici') {
    // Zombi: silly playful low cartoon cave-zombie hum ("huu-hıı-grrr!") — pure formant synth, no TTS
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const bp1 = makeBiquadBp(340, 4.2);
    const bp2 = makeBiquadBp(780, 3.8);
    const f0 = Math.max(88, Math.min(180, baseFreq * 0.65));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.56;
      const env = Math.sin(Math.min(1, u) * Math.PI);
      const pitch = f0 * (1 + 0.08 * Math.sin(u * Math.PI * 2) - 0.1 * u);
      const raw =
        Math.sin(2 * Math.PI * pitch * t) * 0.6 +
        Math.sin(4 * Math.PI * pitch * t) * 0.35 +
        Math.sin(6 * Math.PI * pitch * t) * 0.22 +
        (Math.random() * 2 - 1) * 0.06;
      const f = bp1.step(raw) * 0.8 + bp2.step(raw) * 0.42;
      out[i] = Math.tanh(f * env * 2.1);
    }
    return out;
  }

  // --- Tarihi Ada (Historic Island) warm ancient temple & caravan voices (110 BPM D-minor!) ---
  if (defId === 'mamyaci') {
    // Mumya: warm ancient clay hand-drum rhythm!
    const out = new Float32Array(Math.floor(0.28 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const body = Math.sin(2 * Math.PI * (88 + 140 * Math.exp(-t * 36)) * t) * Math.exp(-t * 14) * 0.88;
      const slap = t < 0.025 ? (Math.random() * 2 - 1) * Math.exp(-t * 110) * 0.48 : 0;
      out[i] = Math.tanh((body + slap) * 1.25);
    }
    return out;
  }

  if (defId === 'piramitci') {
    // Piramit: deep echoing ancient temple stone bass!
    const out = new Float32Array(Math.floor(0.62 * sampleRate));
    const f = Math.max(72, Math.min(150, baseFreq * 0.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.8);
      out[i] = Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.8 + Math.sin(4 * Math.PI * f * t) * 0.25) * env * 1.25);
    }
    return out;
  }

  if (defId === 'sovalye') {
    // Şövalye: crisp steel shield & sword clink chime!
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    const root = Math.max(660, Math.min(1380, baseFreq * 2.2));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const clink =
        Math.sin(2 * Math.PI * root * t) * 0.5 * Math.exp(-t * 11) +
        Math.sin(2 * Math.PI * root * 1.48 * t) * 0.34 * Math.exp(-t * 16) +
        Math.sin(2 * Math.PI * root * 2.2 * t) * 0.2 * Math.exp(-t * 24);
      out[i] = Math.tanh(clink * 1.2);
    }
    return out;
  }

  if (defId === 'dinoci') {
    // Dinozor: goofy friendly giant T-Rex boom-boom stomp!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const stomp = Math.sin(2 * Math.PI * (54 + 98 * Math.exp(-t * 22)) * t) * Math.exp(-t * 7.5) * 0.96;
      const thud = t < 0.04 ? (Math.random() * 2 - 1) * Math.exp(-t * 68) * 0.36 : 0;
      out[i] = Math.tanh((stomp + thud) * 1.35);
    }
    return out;
  }

  if (defId === 'mehter') {
    // Mehter Davul: grand booming Ottoman ceremonial march drum!
    const out = new Float32Array(Math.floor(0.52 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const boom = Math.sin(2 * Math.PI * (62 + 115 * Math.exp(-t * 26)) * t) * Math.exp(-t * 6.2) * 0.95;
      const rim = t < 0.02 ? (Math.random() * 2 - 1) * Math.exp(-t * 140) * 0.5 : 0;
      out[i] = Math.tanh((boom + rim) * 1.3);
    }
    return out;
  }

  if (defId === 'saztarihi') {
    // Antik Arp: golden ancient lyre arpeggio!
    const out = new Float32Array(Math.floor(0.72 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.189, baseFreq * 1.5, baseFreq * 2.0];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.08 * sampleRate);
      const len = Math.floor(0.42 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 6.5);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.48 + Math.sin(4 * Math.PI * f * t) * 0.16);
      }
    });
    return out;
  }

  if (defId === 'firavunkral') {
    // Tarih Kralı: majestic golden pharaoh pure choir harmony!
    return synthPureChoir(1.22, Math.max(196, Math.min(350, baseFreq)), 420, 960, 0.28, true);
  }

  if (defId === 'uzundino') {
    // Uzun Dinozor: deep warm gentle Brachiosaurus low horn melody ("huuu-buuu!")
    const out = new Float32Array(Math.floor(0.76 * sampleRate));
    const bpHorn = makeBiquadBp(280, 3.4);
    const f = Math.max(92, Math.min(196, baseFreq * 0.6));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.76;
      const env = Math.sin(Math.min(1, u) * Math.PI);
      const raw =
        Math.sin(2 * Math.PI * f * t) * 0.65 +
        Math.sin(4 * Math.PI * f * t) * 0.34 +
        Math.sin(6 * Math.PI * f * t) * 0.16;
      const warm = bpHorn.step(raw) * 0.9 + raw * 0.28;
      out[i] = Math.tanh(warm * env * 1.45);
    }
    return out;
  }

  if (defId === 'ucandino') {
    // Uçan Dinozor: airy swooping Pterodactyl flute call ("fiyuu-ciyuu!")
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.46;
      const env = Math.sin(Math.min(1, u) * Math.PI);
      const glide = baseFreq * (1.25 - 0.32 * Math.sin(u * Math.PI * 1.15));
      const tone =
        Math.sin(2 * Math.PI * glide * t) * 0.62 +
        Math.sin(4 * Math.PI * glide * t) * 0.18;
      out[i] = tone * env * 0.88;
    }
    return out;
  }

  if (defId === 'firavun') {
    // Firavun: regal golden brass trumpet-horn fanfare!
    const out = new Float32Array(Math.floor(0.66 * sampleRate));
    const bpBrass = makeBiquadBp(760, 2.6);
    const f = Math.max(196, Math.min(440, baseFreq));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const atk = Math.min(1, t / 0.025);
      const env = atk * Math.exp(-t * 2.8);
      let raw = 0;
      for (let h = 1; h <= 5; h++) {
        raw += (Math.sin(2 * Math.PI * f * h * t) / (h * 1.1)) * 0.52;
      }
      out[i] = Math.tanh((bpBrass.step(raw) * 0.8 + raw * 0.35) * env * 1.35);
    }
    return out;
  }

  // --- Yemek Adası (Food Island) happy upbeat kitchen/picnic voices (122 BPM F-major!) ---
  if (defId === 'pizzaci') {
    // Pizza: crisp wood-oven pan tap rhythm!
    const out = new Float32Array(Math.floor(0.24 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const thump = Math.sin(2 * Math.PI * (120 + 200 * Math.exp(-t * 50)) * t) * Math.exp(-t * 22) * 0.82;
      const crisp = t < 0.02 ? (Math.random() * 2 - 1) * Math.exp(-t * 130) * 0.42 : 0;
      out[i] = Math.tanh((thump + crisp) * 1.25);
    }
    return out;
  }

  if (defId === 'burgerci') {
    // Hamburger: bouncy warm kitchen upright bass!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const f = Math.max(82, Math.min(180, baseFreq * 0.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 5.2);
      out[i] = Math.tanh((Math.sin(2 * Math.PI * f * t) * 0.82 + Math.sin(4 * Math.PI * f * t) * 0.28) * env * 1.25);
    }
    return out;
  }

  if (defId === 'dondurmaci') {
    // Dondurma: sparkling frosty glockenspiel chime!
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const root = Math.max(660, Math.min(1380, baseFreq * 2.0));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.002) * Math.exp(-t * 6.0);
      out[i] = env * (Math.sin(2 * Math.PI * root * t) * 0.6 + Math.sin(2 * Math.PI * root * 2.0 * t) * 0.24 * Math.exp(-t * 9));
    }
    return out;
  }

  if (defId === 'pasta') {
    // Doğum Günü Pasta: sweet birthday music-box harp arpeggio!
    const out = new Float32Array(Math.floor(0.68 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2.0];
    notes.forEach((f, idx) => {
      const s0 = Math.floor(idx * 0.075 * sampleRate);
      const len = Math.floor(0.38 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.002) * Math.exp(-t * 6.8);
        out[s0 + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.48 + Math.sin(4 * Math.PI * f * t) * 0.16);
      }
    });
    return out;
  }

  if (defId === 'patatesci') {
    // Patates Kızartması: crispy snappy shaker / hi-hat beats!
    const out = new Float32Array(Math.floor(0.18 * sampleRate));
    const bpCrisp = makeBiquadBp(3800, 2.0);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 28);
      out[i] = Math.tanh(bpCrisp.step((Math.random() * 2 - 1) * 1.15) * env * 1.2);
    }
    return out;
  }

  if (defId === 'donatci') {
    // Donut: cheerful bouncy marimba pluck!
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.002) * Math.exp(-t * 9.5);
      out[i] = env * (Math.sin(2 * Math.PI * baseFreq * t) * 0.68 + Math.sin(4 * Math.PI * baseFreq * t) * 0.2 * Math.exp(-t * 16));
    }
    return out;
  }

  if (defId === 'sefkral') {
    // Şef Kral: joyful golden-kitchen pure choir harmony!
    return synthPureChoir(1.18, Math.max(220, Math.min(410, baseFreq)), 480, 1080, 0.26, true);
  }

  if (defId === 'tavukci') {
    // Tavuk: playful roasted-chicken pan clap + bouncy double cluck beat!
    const out = new Float32Array(Math.floor(0.32 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const b1 = t < 0.1 ? Math.sin(2 * Math.PI * (240 + 260 * Math.exp(-t * 48)) * t) * Math.exp(-t * 28) * 0.72 : 0;
      const b2 =
        t > 0.12 && t < 0.26
          ? Math.sin(2 * Math.PI * (310 + 220 * Math.exp(-(t - 0.12) * 44)) * (t - 0.12)) * Math.exp(-(t - 0.12) * 24) * 0.64
          : 0;
      out[i] = Math.tanh((b1 + b2) * 1.25);
    }
    return out;
  }

  if (defId === 'pilavci') {
    // Pilav: soft fluffy rice-grain shaker rhythm ("çıt-hış!")
    const out = new Float32Array(Math.floor(0.2 * sampleRate));
    const bpRice = makeBiquadBp(3400, 2.2);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 22);
      out[i] = Math.tanh(bpRice.step((Math.random() * 2 - 1) * 1.1) * env * 1.15);
    }
    return out;
  }

  if (defId === 'etci') {
    // Et: juicy grilled steak deep sizzle + warm bass thump!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const bpSiz = makeBiquadBp(4800, 1.4);
    const f = Math.max(82, Math.min(170, baseFreq * 0.5));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const bass = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 7.5) * 0.85;
      const sizzle = t < 0.14 ? bpSiz.step((Math.random() * 2 - 1) * Math.exp(-t * 16)) * 0.34 : 0;
      out[i] = Math.tanh((bass + sizzle) * 1.28);
    }
    return out;
  }

  if (defId === 'corbaci') {
    // Çorba: cozy soup bubble bloop + warm wooden spoon clink!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const clink = Math.max(580, Math.min(1200, baseFreq * 2.0));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const pop =
        t < 0.14
          ? Math.sin(2 * Math.PI * (200 + 420 * (t / 0.14)) * t) * Math.sin((t / 0.14) * Math.PI) * 0.6
          : 0;
      const spoon = t > 0.1 ? Math.sin(2 * Math.PI * clink * (t - 0.1)) * Math.exp(-(t - 0.1) * 14) * 0.48 : 0;
      out[i] = Math.tanh((pop + spoon) * 1.18);
    }
    return out;
  }

  if (defId === 'misirci') {
    // Patlamış Mısır: cheerful triple popcorn pops ("pıt-pat-pıt!")
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    const times = [0, 0.09, 0.21];
    const pitches = [420, 560, 490];
    times.forEach((t0, idx) => {
      const s0 = Math.floor(t0 * sampleRate);
      const len = Math.floor(0.08 * sampleRate);
      for (let i = 0; i < len && s0 + i < out.length; i++) {
        const t = i / sampleRate;
        const p = pitches[idx] * (1 + 1.2 * Math.exp(-t * 85));
        const pop = Math.sin(2 * Math.PI * p * t) * Math.exp(-t * 42) * 0.72;
        const snap = t < 0.015 ? (Math.random() * 2 - 1) * Math.exp(-t * 180) * 0.45 : 0;
        out[s0 + i] += Math.tanh((pop + snap) * 1.2);
      }
    });
    return out;
  }

  if (defId === 'haspatates') {
    // Haşlanmış Patates: soft bouncy warm hollow marimba puff!
    const out = new Float32Array(Math.floor(0.34 * sampleRate));
    const f = Math.max(150, Math.min(340, baseFreq * 0.75));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 9.5);
      out[i] = env * (Math.sin(2 * Math.PI * f * t) * 0.74 + Math.sin(4 * Math.PI * f * t) * 0.2 * Math.exp(-t * 16));
    }
    return out;
  }

  if (defId === 'citcit') {
    // Crisp snappy handclap / snare!
    const out = new Float32Array(Math.floor(0.18 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const burst = Math.exp(-t * 30);
      const snap = Math.exp(-t * 95) * (t < 0.015 ? 1 : 0.4);
      out[i] = (Math.random() * 2 - 1) * (burst * 0.62 + snap * 0.45);
    }
    return out;
  }

  if (defId === 'kralkorosu') {
    // Royal choir monster singing "uuuuuu-wuuuuuuhuuuuuuu!"
    // Smooth /u/ formants (F1=310, F2=660) with a rounded "w" dip-glide and airy "h" breath puff.
    const durSec = 1.18;
    const out = new Float32Array(Math.floor(durSec * sampleRate));
    const root = Math.max(290, Math.min(480, baseFreq));

    const bp1 = makeBiquadBp(310, 4.8);
    const bp2 = makeBiquadBp(660, 6.0);
    const bp3 = makeBiquadBp(2350, 8.0);
    const bpH = makeBiquadBp(1020, 2.0);
    let ph1 = 0;
    let ph2 = 0;
    let ph3 = 0;

    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / durSec;

      // Phrase contour:
      // 0.00-0.36s: "uuuuuu" (warm steady note)
      // 0.36-0.72s: "-wuuuuuu" (rounded lip dip then joyful glide up)
      // 0.72-1.18s: "huuuuuuu" (airy "h" breath puff, soaring peak, gentle royal settle)
      let pitchMult = 1.0;
      let f1 = 310;
      let f2 = 660;
      let env = 1.0;
      let breathH = 0;

      if (t < 0.36) {
        const s = t / 0.36;
        pitchMult = 0.96 + 0.04 * Math.sin(s * Math.PI * 0.5);
        env = Math.min(1, t / 0.055) * (s > 0.85 ? 1 - ((s - 0.85) / 0.15) * 0.36 : 1);
        f1 = 310;
        f2 = 660;
      } else if (t < 0.72) {
        const w = (t - 0.36) / 0.36;
        const glide = 1 - Math.exp(-w * 6.5);
        pitchMult = 0.98 + 0.27 * glide;
        // Rounded /w/ constriction at start of second syllable
        const wDip = Math.exp(-w * 11);
        f1 = 315 - 95 * wDip;
        f2 = 680 - 190 * wDip;
        env = (0.64 + 0.36 * Math.min(1, w / 0.18)) * (w > 0.88 ? 1 - ((w - 0.88) / 0.12) * 0.32 : 1);
      } else {
        const h = (t - 0.72) / (durSec - 0.72);
        // Gentle airy "h" breath right at the transition into "huuuuuuu"
        if (h < 0.16) {
          const bt = h / 0.16;
          breathH = bpH.step((Math.random() * 2 - 1) * Math.sin(bt * Math.PI)) * 0.42;
        }
        pitchMult = 1.25 + 0.1 * Math.sin(Math.min(1, h * 2.2) * Math.PI) - 0.2 * Math.pow(h, 1.35);
        f1 = 325 - 25 * h;
        f2 = 700 - 60 * h;
        env = (0.68 + 0.32 * Math.min(1, h / 0.12)) * Math.max(0, 1 - Math.pow(Math.max(0, h - 0.55) / 0.45, 1.5));
      }

      const vib = 1 + (0.008 + 0.014 * Math.min(1, u * 1.6)) * Math.sin(2 * Math.PI * 5.6 * t);
      const freq = root * pitchMult * vib;
      ph1 += (2 * Math.PI * freq) / sampleRate;
      ph2 += (2 * Math.PI * freq * 1.004) / sampleRate; // subtle second choir voice detune
      ph3 += (2 * Math.PI * freq * 0.5) / sampleRate; // warm soft sub-octave bass choir

      // Soft rich vocal glottal source (smooth roll-off for round "u" choir)
      const g1 =
        Math.sin(ph1) * 0.6 +
        Math.sin(2 * ph1) * 0.34 +
        Math.sin(3 * ph1) * 0.18 +
        Math.sin(4 * ph1) * 0.1 +
        Math.sin(5 * ph1) * 0.05;
      const g2 = Math.sin(ph2) * 0.42 + Math.sin(2 * ph2) * 0.22 + Math.sin(3 * ph2) * 0.1;
      const src = g1 + g2;

      const uVowel =
        bp1.step(src, f1, 4.8) * 1.15 +
        bp2.step(src, f2, 6.0) * 0.55 +
        bp3.step(src, 2350, 8.0) * 0.08 +
        Math.sin(ph1) * 0.28 +
        Math.sin(ph3) * 0.16;

      out[i] = (uVowel + breathH) * env;
    }

    let peak = 0;
    for (let i = 0; i < out.length; i++) {
      const a = Math.abs(out[i]);
      if (a > peak) peak = a;
    }
    if (peak > 0.001) {
      const gain = 0.92 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= gain;
    }
    return out;
  }

  if (defId === 'singir') {
    // Realistic bubbly water sound: crisp water droplets ("blop-plop") + gentle splash trickle!
    const durSec = 0.52;
    const out = new Float32Array(Math.floor(durSec * sampleRate));

    const addDrop = (startSec: number, startFreq: number, riseMult: number, dropDur: number, amp: number) => {
      const start = Math.floor(startSec * sampleRate);
      const len = Math.floor(dropDur * sampleRate);
      let ph = 0;
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const u = t / dropDur;
        // Real Minnaert water-bubble acoustics: frequency sweeps upward as the bubble closes!
        const f = startFreq * (1 + riseMult * u * u);
        ph += (2 * Math.PI * f) / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-u * 5.2);
        out[start + i] += amp * env * Math.sin(ph);
      }
    };

    // Slight pitch variation per island note while keeping it authentically watery
    const ratio = Math.max(0.82, Math.min(1.25, baseFreq / 1174.66));
    addDrop(0.01, 460 * ratio, 1.55, 0.085, 0.85);
    addDrop(0.095, 620 * ratio, 1.45, 0.075, 0.72);
    addDrop(0.185, 390 * ratio, 1.7, 0.095, 0.78);
    addDrop(0.285, 720 * ratio, 1.35, 0.07, 0.62);
    addDrop(0.365, 530 * ratio, 1.5, 0.09, 0.52);

    // Gentle filtered water splash / trickle bed underneath
    const bpSplash1 = makeBiquadBp(1350, 1.6);
    const bpSplash2 = makeBiquadBp(2800, 2.0);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / durSec;
      const noise = Math.random() * 2 - 1;
      const ripple = 0.55 + 0.45 * Math.sin(2 * Math.PI * 14 * t);
      const env = Math.min(1, t / 0.015) * Math.pow(Math.max(0, 1 - u), 1.35);
      const splash = bpSplash1.step(noise) * 0.28 + bpSplash2.step(noise) * 0.14;
      out[i] += splash * env * ripple;
    }

    let peak = 0;
    for (let i = 0; i < out.length; i++) {
      const a = Math.abs(out[i]);
      if (a > peak) peak = a;
    }
    if (peak > 0.001) {
      const gain = 0.92 / peak;
      for (let i = 0; i < out.length; i++) out[i] *= gain;
    }
    return out;
  }

  if (defId === 'firtina') {
    const root = Math.max(255, Math.min(470, baseFreq));
    return synthHumanVoice(
      0.72,
      root,
      [
        { start: 0.0, dur: 0.19, pitch: 1.0, f1: 350, f2: 2150, consonant: 'd', glideFrom: 0.95 },
        { start: 0.22, dur: 0.19, pitch: 1.122, f1: 360, f2: 2220, consonant: 'd', glideFrom: 0.95 },
        { start: 0.44, dur: 0.24, pitch: 1.25, f1: 350, f2: 2180, consonant: 'd', glideFrom: 0.94, amp: 1.04 },
      ],
      { warmth: 0.95, breathiness: 0.18 },
    );
  }

  if (defId === 'piyanos') {
    const out = new Float32Array(Math.floor(0.24 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 14);
      const marimba =
        Math.sin(2 * Math.PI * baseFreq * t) * 0.72 +
        Math.sin(2 * Math.PI * baseFreq * 3.0 * t) * 0.24;
      out[i] = marimba * env * 0.85;
    }
    return out;
  }

  if (defId === 'kaktusdavul') {
    // 2-element (Bitki + Toprak): warm hollow woody bongo double-pop!
    const out = new Float32Array(Math.floor(0.32 * sampleRate));
    const addBongo = (startSec: number, freq: number, amp: number) => {
      const start = Math.floor(startSec * sampleRate);
      const len = Math.floor(0.13 * sampleRate);
      let ph = 0;
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const f = freq * (1 + 1.3 * Math.exp(-t * 48));
        ph += (2 * Math.PI * f) / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t * 24);
        out[start + i] += amp * env * (Math.sin(ph) * 0.8 + Math.sin(2 * ph) * 0.22);
      }
    };
    addBongo(0.0, Math.max(150, baseFreq * 0.9), 0.86);
    addBongo(0.13, Math.max(195, baseFreq * 1.18), 0.78);
    return out;
  }

  if (defId === 'karbulutu') {
    // 2-element (Buz + Hava): dreamy airy snow-flute whisper!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const bpAir = makeBiquadBp(baseFreq * 1.5, 3.2);
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.46;
      const vib = 1 + 0.018 * Math.sin(2 * Math.PI * 6.0 * t);
      ph += (2 * Math.PI * baseFreq * vib) / sampleRate;
      const env = Math.min(1, t / 0.045) * Math.pow(Math.max(0, 1 - u), 1.4);
      const breath = bpAir.step(Math.random() * 2 - 1) * 0.28;
      out[i] = (Math.sin(ph) * 0.68 + Math.sin(2 * ph) * 0.16 + breath) * env * 0.84;
    }
    return out;
  }

  if (defId === 'buharsaz') {
    // 2-element (Su + Lav): bouncy metallic plucked string + light steam puff!
    const out = new Float32Array(Math.floor(0.36 * sampleRate));
    const bpSteam = makeBiquadBp(2400, 1.8);
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      ph += (2 * Math.PI * baseFreq) / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 9.5);
      const pluck =
        Math.sin(ph) * 0.56 +
        Math.sin(2 * ph) * 0.3 * Math.exp(-t * 14) +
        Math.sin(3 * ph) * 0.18 * Math.exp(-t * 20);
      const steam = t < 0.06 ? bpSteam.step(Math.random() * 2 - 1) * 0.22 * (1 - t / 0.06) : 0;
      out[i] = (pluck * env + steam) * 0.9;
    }
    return out;
  }

  if (defId === 'yildizyaprak') {
    // 2-element (Bitki + Su): twinkling 3-note crystal harp arpeggio!
    const out = new Float32Array(Math.floor(0.46 * sampleRate));
    const chord = [baseFreq, baseFreq * 1.25, baseFreq * 1.5];
    chord.forEach((f, idx) => {
      const start = Math.floor(idx * 0.075 * sampleRate);
      const len = Math.floor(0.28 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.005) * Math.exp(-t * 10);
        out[start + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.62 + Math.sin(4 * Math.PI * f * t) * 0.2);
      }
    });
    return out;
  }

  if (defId === 'guneskoro') {
    // 3-element (Bitki + Hava + Lav): sunny soaring choral fanfare triad!
    const out = new Float32Array(Math.floor(0.62 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.62;
      const env = Math.min(1, t / 0.04) * Math.pow(Math.max(0, 1 - u), 1.15);
      const vib = 1 + 0.014 * Math.sin(2 * Math.PI * 5.8 * t);
      const f = baseFreq * vib;
      const triad =
        Math.sin(2 * Math.PI * f * t) * 0.5 +
        Math.sin(2 * Math.PI * f * 1.25 * t) * 0.36 +
        Math.sin(2 * Math.PI * f * 1.5 * t) * 0.3 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.14;
      out[i] = triad * env * 0.68;
    }
    return out;
  }

  if (defId === 'ejderkorosu') {
    // 4-element (Bitki + Buz + Su + Lav): mighty royal dragon-organ bass chord!
    const out = new Float32Array(Math.floor(0.76 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.76;
      const env = Math.min(1, t / 0.03) * Math.pow(Math.max(0, 1 - u), 1.1);
      const f = baseFreq * (1 + 0.04 * Math.exp(-t * 18));
      const epic =
        Math.sin(2 * Math.PI * (f * 0.5) * t) * 0.5 +
        Math.sin(2 * Math.PI * f * t) * 0.44 +
        Math.sin(2 * Math.PI * f * 1.2 * t) * 0.28 +
        Math.sin(2 * Math.PI * f * 1.5 * t) * 0.32 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.18;
      out[i] = Math.tanh(epic * 1.15) * env * 0.86;
    }
    return out;
  }

  if (defId === 'aycicegi') {
    // 2-element (Bitki + Hava): sunny sweet pan-flute chirp
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.38;
      const f = baseFreq * (1 + 0.025 * Math.sin(2 * Math.PI * 6 * t));
      const env = Math.min(1, t / 0.02) * Math.pow(Math.max(0, 1 - u), 1.3);
      out[i] = (Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(4 * Math.PI * f * t) * 0.22) * env * 0.85;
    }
    return out;
  }

  if (defId === 'buzdavul') {
    // 2-element (Buz + Toprak): crisp frosty ice-tom hit
    const out = new Float32Array(Math.floor(0.3 * sampleRate));
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const f = Math.max(120, baseFreq) * (1 + 1.8 * Math.exp(-t * 46));
      ph += (2 * Math.PI * f) / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 17);
      const ice = Math.sin(2 * Math.PI * Math.max(900, baseFreq * 5) * t) * Math.exp(-t * 36) * 0.25;
      out[i] = (Math.sin(ph) * 0.8 + ice) * env * 0.92;
    }
    return out;
  }

  if (defId === 'mercanzir') {
    // 3-element (Su + Toprak + Hava): bright coral marimba double-chime
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    const freqs = [baseFreq, baseFreq * 1.33];
    freqs.forEach((f, idx) => {
      const start = Math.floor(idx * 0.09 * sampleRate);
      const len = Math.floor(0.24 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 12);
        out[start + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(6 * Math.PI * f * t) * 0.2);
      }
    });
    return out;
  }

  if (defId === 'ayyildiz') {
    // 3-element (Buz + Su + Hava): dreamy celestial bell shimmer
    const out = new Float32Array(Math.floor(0.58 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.01) * Math.exp(-t * 4.8);
      const bell =
        Math.sin(2 * Math.PI * baseFreq * t) * 0.58 +
        Math.sin(2 * Math.PI * baseFreq * 1.5 * t) * 0.28 +
        Math.sin(2 * Math.PI * baseFreq * 2.0 * t) * 0.24;
      out[i] = bell * env * 0.76;
    }
    return out;
  }

  if (defId === 'volkandev') {
    // 4-element (Toprak + Lav + Bitki + Su): deep booming volcanic bass horn
    const out = new Float32Array(Math.floor(0.62 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.62;
      const f = Math.max(85, baseFreq * 0.5);
      const env = Math.min(1, t / 0.025) * Math.pow(Math.max(0, 1 - u), 1.25);
      const horn =
        Math.sin(2 * Math.PI * f * t) * 0.64 +
        Math.sin(4 * Math.PI * f * t) * 0.36 +
        Math.sin(6 * Math.PI * f * t) * 0.2;
      out[i] = Math.tanh(horn * 1.2) * env * 0.9;
    }
    return out;
  }

  if (defId === 'gokkusagi') {
    // 4-element (Bitki + Hava + Buz + Su): ascending 4-note rainbow harp!
    const out = new Float32Array(Math.floor(0.56 * sampleRate));
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2.0];
    notes.forEach((f, idx) => {
      const start = Math.floor(idx * 0.07 * sampleRate);
      const len = Math.floor(0.3 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 9.5);
        out[start + i] += env * (Math.sin(2 * Math.PI * f * t) * 0.52 + Math.sin(4 * Math.PI * f * t) * 0.18);
      }
    });
    return out;
  }

  if (defId === 'kristalkral') {
    // 5-element QUINT: majestic shimmering royal crystal choir chord!
    const out = new Float32Array(Math.floor(0.82 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.82;
      const vib = 1 + 0.015 * Math.sin(2 * Math.PI * 5.2 * t);
      const f = baseFreq * vib;
      const env = Math.min(1, t / 0.05) * Math.pow(Math.max(0, 1 - u), 1.08);
      const chord =
        Math.sin(2 * Math.PI * f * t) * 0.45 +
        Math.sin(2 * Math.PI * f * 1.25 * t) * 0.34 +
        Math.sin(2 * Math.PI * f * 1.5 * t) * 0.32 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.24 +
        Math.sin(2 * Math.PI * f * 0.5 * t) * 0.28;
      out[i] = chord * env * 0.72;
    }
    return out;
  }

  if (defId === 'sekercali') {
    // Şekerçalı (Shugabush): bright cheerful acoustic guitar / mandolin strum!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const triad = [baseFreq, baseFreq * 1.25, baseFreq * 1.5];
    triad.forEach((f, idx) => {
      const start = Math.floor(idx * 0.022 * sampleRate);
      const len = Math.floor(0.34 * sampleRate);
      for (let i = 0; i < len && start + i < out.length; i++) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.004) * Math.exp(-t * 8.5);
        out[start + i] +=
          env *
          (Math.sin(2 * Math.PI * f * t) * 0.42 +
            Math.sin(4 * Math.PI * f * t) * 0.22 * Math.exp(-t * 14) +
            Math.sin(6 * Math.PI * f * t) * 0.1 * Math.exp(-t * 20));
      }
    });
    return out;
  }

  if (defId === 'sekerismo') {
    // Şekerismo: snappy candy shaker + upbeat bongo groove!
    const out = new Float32Array(Math.floor(0.28 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const shake = (Math.random() * 2 - 1) * Math.exp(-t * 26) * 0.35;
      const b1 = t < 0.12 ? Math.sin(2 * Math.PI * Math.max(150, baseFreq) * (1 + 1.1 * Math.exp(-t * 45)) * t) * Math.exp(-t * 22) * 0.65 : 0;
      const b2 =
        t >= 0.13 && t < 0.26
          ? Math.sin(2 * Math.PI * Math.max(200, baseFreq * 1.32) * (1 + Math.exp(-(t - 0.13) * 45)) * (t - 0.13)) * Math.exp(-(t - 0.13) * 24) * 0.6
          : 0;
      out[i] = shake + b1 + b2;
    }
    return out;
  }

  if (defId === 'sekersaglak') {
    // Şekersağlak: chunky upbeat electric rock guitar riff!
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    let ph = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      ph += (2 * Math.PI * baseFreq) / sampleRate;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 6.5);
      const raw = Math.sin(ph) * 0.65 + Math.sin(1.5 * ph) * 0.45 + Math.sin(2 * ph) * 0.35;
      out[i] = Math.tanh(raw * 2.1) * env * 0.78;
    }
    return out;
  }

  if (defId === 'sekersoglak') {
    // Şekersoğlak: deep bouncy bass guitar groove!
    const out = new Float32Array(Math.floor(0.42 * sampleRate));
    const f = Math.max(82, baseFreq * 0.5);
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 6.8);
      out[i] = (Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.25) * env * 0.92;
    }
    return out;
  }

  if (defId === 'sekerkutlayan') {
    const root = Math.max(270, Math.min(470, baseFreq));
    return synthHumanVoice(
      0.66,
      root,
      [
        { start: 0.0, dur: 0.26, pitch: 1.0, f1: 580, f2: 1920, consonant: 'y', glideFrom: 0.94 },
        { start: 0.29, dur: 0.34, pitch: 1.25, f1: 420, f2: 860, f1End: 340, f2End: 680, consonant: 'h', glideFrom: 0.93 },
      ],
      { warmth: 1.06, breathiness: 0.15 },
    );
  }

  // --- Ethereal Island (Eterik Ada) cosmic voices ---
  if (defId === 'ghazt') {
    // Plazmak (Ghazt): dreamy floating plasma synth pad!
    const out = new Float32Array(Math.floor(0.64 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.64;
      const env = Math.min(1, t / 0.07) * Math.pow(Math.max(0, 1 - u), 1.25);
      const lfo = 1 + 0.012 * Math.sin(2 * Math.PI * 4.5 * t);
      const f = baseFreq * lfo;
      const pad =
        Math.sin(2 * Math.PI * f * t) * 0.52 +
        Math.sin(2 * Math.PI * f * 1.004 * t) * 0.3 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.18 +
        Math.sin(2 * Math.PI * f * 0.5 * t) * 0.22;
      out[i] = pad * env * 0.68;
    }
    return out;
  }

  if (defId === 'grumpyre') {
    const root = Math.max(92, Math.min(160, baseFreq * 0.5));
    return synthHumanVoice(
      0.62,
      root,
      [
        { start: 0.0, dur: 0.25, pitch: 1.0, f1: 310, f2: 700, consonant: 'sh', glideFrom: 0.92 },
        { start: 0.28, dur: 0.3, pitch: 1.08, f1: 320, f2: 680, consonant: 'sh', glideFrom: 0.93 },
      ],
      { warmth: 1.32, breathiness: 0.14 },
    );
  }

  if (defId === 'reebro') {
    // Mekabeyin (Reebro): crisp robotic mechanical plucked synth!
    const out = new Float32Array(Math.floor(0.24 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 16);
      const sq = Math.tanh(Math.sin(2 * Math.PI * baseFreq * t) * 2.8);
      const ping = Math.sin(2 * Math.PI * baseFreq * 2.5 * t) * Math.exp(-t * 28) * 0.35;
      out[i] = (sq * 0.55 + ping) * env * 0.72;
    }
    return out;
  }

  if (defId === 'jeeode') {
    // Kristaljeod (Jeeode): shimmering struck glass / crystal chime!
    const out = new Float32Array(Math.floor(0.72 * sampleRate));
    const f = baseFreq * 2;
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 4.5);
      const glass =
        Math.sin(2 * Math.PI * f * t) * 0.55 +
        Math.sin(2 * Math.PI * f * 2.002 * t) * 0.25 * Math.exp(-t * 6.5) +
        Math.sin(2 * Math.PI * f * 3.01 * t) * 0.14 * Math.exp(-t * 10);
      out[i] = glass * env * 0.62;
    }
    return out;
  }

  if (defId === 'humbug') {
    // Zehirböcek (Humbug): lively buzzing electric insect string!
    const out = new Float32Array(Math.floor(0.38 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.015) * Math.exp(-t * 5.8);
      const buzz = 1 + 0.04 * Math.sin(2 * Math.PI * 28 * t);
      const f = baseFreq * buzz;
      const saw =
        Math.sin(2 * Math.PI * f * t) * 0.5 +
        Math.sin(4 * Math.PI * f * t) * 0.28 +
        Math.sin(6 * Math.PI * f * t) * 0.16 +
        Math.sin(8 * Math.PI * f * t) * 0.1;
      out[i] = saw * env * 0.72;
    }
    return out;
  }

  if (defId === 'whisp') {
    // Hayaletışık (Whisp): airy haunting cosmic choir "uuh-aah"!
    const out = new Float32Array(Math.floor(0.75 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.75;
      const vib = 1 + 0.018 * Math.sin(2 * Math.PI * 5.2 * t);
      const f = baseFreq * vib;
      const env = Math.sin(Math.min(1, u) * Math.PI) * 0.88;
      const airy = (Math.random() * 2 - 1) * 0.05 * env;
      const tone =
        Math.sin(2 * Math.PI * f * t) * 0.56 +
        Math.sin(2 * Math.PI * f * 1.5 * t) * 0.28 +
        Math.sin(2 * Math.PI * f * 2.0 * t) * 0.14;
      out[i] = tone * env * 0.72 + airy;
    }
    return out;
  }

  if (defId === 'sox') {
    // Yıldıztilki (Sox): silky smooth cosmic saxophone melody!
    const out = new Float32Array(Math.floor(0.54 * sampleRate));
    for (let i = 0; i < out.length; i++) {
      const t = i / sampleRate;
      const u = t / 0.54;
      const vib = 1 + 0.014 * Math.sin(2 * Math.PI * 5.5 * t) * Math.min(1, t / 0.15);
      const f = baseFreq * vib;
      const env = Math.min(1, t / 0.04) * Math.pow(Math.max(0, 1 - u), 0.9);
      const sax =
        Math.sin(2 * Math.PI * f * t) * 0.58 +
        Math.sin(4 * Math.PI * f * t) * 0.28 +
        Math.sin(6 * Math.PI * f * t) * 0.18 +
        Math.sin(8 * Math.PI * f * t) * 0.08;
      out[i] = Math.tanh(sax * 1.4) * env * 0.68;
    }
    return out;
  }

  // Borulu (MSM Furcorn-inspired): realistic human-sung "laa, la-la!" vocal melody!
  const root = Math.max(250, Math.min(470, baseFreq));
  return synthHumanVoice(
    0.66,
    root,
    [
      { start: 0.0, dur: 0.25, pitch: 1.0, f1: 720, f2: 1260, consonant: 'l', glideFrom: 0.94 },
      { start: 0.28, dur: 0.16, pitch: 1.122, f1: 700, f2: 1320, consonant: 'l', glideFrom: 0.96 },
      { start: 0.46, dur: 0.18, pitch: 1.25, f1: 740, f2: 1240, consonant: 'l', glideFrom: 0.95 },
    ],
    { warmth: 1.04, breathiness: 0.16 },
  );
}

const ISLANDS: IslandDef[] = [
  {
    id: 'plant',
    name: 'Bitki Adası',
    cost: 0,
    bpm: 112,
    keyShift: 1.0,
    skyTop: '#38bdf8',
    skyBottom: '#bae6fd',
    grassTop: '#4ade80',
    grassSide: '#15803d',
    accent: '#22c55e',
  },
  {
    id: 'cold',
    name: 'Buz Adası',
    cost: 120,
    bpm: 92,
    keyShift: 1.0,
    skyTop: '#1d4ed8',
    skyBottom: '#bfdbfe',
    grassTop: '#e0f2fe',
    grassSide: '#0284c7',
    accent: '#38bdf8',
  },
  {
    id: 'air',
    name: 'Hava Adası',
    cost: 200,
    bpm: 118,
    keyShift: 1.0,
    skyTop: '#4f46e5',
    skyBottom: '#c7d2fe',
    grassTop: '#f5f3ff',
    grassSide: '#7c3aed',
    accent: '#fbbf24',
  },
  {
    id: 'earth',
    name: 'Toprak Adası',
    cost: 240,
    bpm: 122,
    keyShift: 1.0,
    skyTop: '#92400e',
    skyBottom: '#fde68a',
    grassTop: '#d6d3d1',
    grassSide: '#78350f',
    accent: '#f59e0b',
  },
  {
    id: 'water',
    name: 'Su Adası',
    cost: 260,
    bpm: 104,
    keyShift: 1.0,
    skyTop: '#0369a1',
    skyBottom: '#7dd3fc',
    grassTop: '#bae6fd',
    grassSide: '#0284c7',
    accent: '#06b6d4',
  },
  {
    id: 'fire',
    name: 'Lav Adası',
    cost: 280,
    bpm: 132,
    keyShift: 1.0,
    skyTop: '#9a3412',
    skyBottom: '#fdba74',
    grassTop: '#f59e0b',
    grassSide: '#b45309',
    accent: '#ef4444',
  },
  {
    id: 'gold',
    name: 'Altın Ada',
    cost: 400,
    bpm: 126,
    keyShift: 1.0,
    skyTop: '#78350f',
    skyBottom: '#fef08a',
    grassTop: '#facc15',
    grassSide: '#a16207',
    accent: '#ffffff',
  },
  {
    id: 'sugabush',
    name: 'Şekerçalı Adası',
    cost: 460,
    bpm: 120,
    keyShift: 1.0,
    skyTop: '#be185d',
    skyBottom: '#fbcfe8',
    grassTop: '#86efac',
    grassSide: '#15803d',
    accent: '#f472b6',
  },
  {
    id: 'ethereal',
    name: 'Eterik Ada',
    cost: 520,
    bpm: 140,
    keyShift: 1.0,
    skyTop: '#0f0a2b',
    skyBottom: '#3b1d7a',
    grassTop: '#4c1d95',
    grassSide: '#1e1b4b',
    accent: '#22d3ee',
  },
  {
    id: 'amber',
    name: 'Kehribar Adası',
    cost: 580,
    bpm: 96,
    keyShift: 1.0,
    skyTop: '#451a03',
    skyBottom: '#f59e0b',
    grassTop: '#fbbf24',
    grassSide: '#78350f',
    accent: '#ea580c',
  },
  {
    id: 'choir',
    name: 'Koro Adası',
    cost: 640,
    bpm: 108,
    keyShift: 1.0,
    skyTop: '#1e3a8a',
    skyBottom: '#c4b5fd',
    grassTop: '#f8fafc',
    grassSide: '#a16207',
    accent: '#facc15',
  },
  {
    id: 'firehaven',
    name: 'Ateş Adası',
    cost: 700,
    bpm: 140,
    keyShift: 1.0,
    skyTop: '#4c0519',
    skyBottom: '#fb923c',
    grassTop: '#f97316',
    grassSide: '#7c2d12',
    accent: '#fde047',
  },
  {
    id: 'fireoasis',
    name: 'Ateş Sığınağı',
    cost: 760,
    bpm: 120,
    keyShift: 1.0,
    skyTop: '#581c87',
    skyBottom: '#fb7185',
    grassTop: '#facc15',
    grassSide: '#a16207',
    accent: '#fde047',
  },
  {
    id: 'storm',
    name: 'Fırtına Adası',
    cost: 820,
    bpm: 136,
    keyShift: 1.0,
    skyTop: '#070c16',
    skyBottom: '#1e2c3e',
    grassTop: '#334155',
    grassSide: '#070c16',
    accent: '#7dd3fc',
  },
  {
    id: 'kocaev',
    name: 'Koca Ev',
    cost: 880,
    bpm: 108,
    keyShift: 1.0,
    skyTop: '#fef3c7',
    skyBottom: '#fed7aa',
    grassTop: '#b45309',
    grassSide: '#78350f',
    accent: '#f59e0b',
  },
  {
    id: 'maden',
    name: 'Maden Adası',
    cost: 940,
    bpm: 118,
    keyShift: 1.0,
    skyTop: '#0b0f19',
    skyBottom: '#292524',
    grassTop: '#57534e',
    grassSide: '#1c1917',
    accent: '#22d3ee',
  },
  {
    id: 'tarihi',
    name: 'Tarihi Ada',
    cost: 1000,
    bpm: 110,
    keyShift: 1.0,
    skyTop: '#7c2d12',
    skyBottom: '#fde68a',
    grassTop: '#eab308',
    grassSide: '#92400e',
    accent: '#fef08a',
  },
  {
    id: 'yemek',
    name: 'Yemek Adası',
    cost: 1060,
    bpm: 122,
    keyShift: 1.0,
    skyTop: '#fef2f2',
    skyBottom: '#ffedd5',
    grassTop: '#fde047',
    grassSide: '#9a3412',
    accent: '#f43f5e',
  },
  {
    id: 'cehennem',
    name: 'Cehennem Adası',
    cost: 1120,
    bpm: 126,
    keyShift: 1.0,
    skyTop: '#450a0a',
    skyBottom: '#dc2626',
    grassTop: '#f97316',
    grassSide: '#292524',
    accent: '#fde047',
  },
  {
    id: 'cennet',
    name: 'Cennet Adası',
    cost: 1200,
    bpm: 108,
    keyShift: 1.0,
    skyTop: '#bae6fd',
    skyBottom: '#fef9c3',
    grassTop: '#ffffff',
    grassSide: '#e0f2fe',
    accent: '#facc15',
  },
  {
    id: 'eterikatolye',
    name: 'Eterik Atölye',
    cost: 1280,
    bpm: 124,
    keyShift: 1.0,
    skyTop: '#2e1065',
    skyBottom: '#6b21a8',
    grassTop: '#a855f7',
    grassSide: '#3b0764',
    accent: '#22d3ee',
  },
];

const MONSTERS: MonsterDef[] = [
  {
    id: 'davulcu',
    name: 'Taş Davulu',
    role: 'Taş Davul',
    element: 'stone',
    elements: ['stone'],
    cost: 20,
    baseCoinRate: 3,
    color: '#78716c',
    accent: '#d6d3d1',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [130, 175, 130, 130, 195, 155],
  },
  {
    id: 'titi',
    name: 'Mamut',
    role: 'Bam-Bam Vokal',
    element: 'cold',
    cost: 20,
    baseCoinRate: 3,
    color: '#f8fafc',
    accent: '#e2e8f0',
    steps: [0, 4, 8, 12],
    notes: [130.81, 164.81, 196.0, 146.83],
  },
  {
    id: 'singir',
    name: 'Şıngır',
    role: 'Su Sesi',
    element: 'water',
    cost: 30,
    baseCoinRate: 4,
    color: '#38bdf8',
    accent: '#e0f2fe',
    steps: [2, 6, 10, 14],
    notes: [1046.5, 1318.5, 1174.66, 1567.98],
  },
  {
    id: 'borulu',
    name: 'Borulu',
    role: 'Neşeli Boru',
    element: 'air',
    cost: 45,
    baseCoinRate: 5,
    color: '#facc15',
    accent: '#fef9c3',
    steps: [0, 5, 8, 12],
    notes: [196.0, 261.63, 220.0, 196.0],
  },
  {
    id: 'piyanos',
    name: 'Piyanoş',
    role: 'Ksilofon',
    element: 'plant',
    cost: 65,
    baseCoinRate: 7,
    color: '#a16207',
    accent: '#fde68a',
    steps: [1, 3, 5, 7, 9, 11, 13, 15],
    notes: [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 440.0, 523.25],
  },
  {
    id: 'citcit',
    name: 'Çıtçıt',
    role: 'Alkış & Trampet',
    element: 'water',
    cost: 80,
    baseCoinRate: 8,
    color: '#a78bfa',
    accent: '#ede9fe',
    steps: [4, 12, 15],
    notes: [320, 320, 420],
  },
  {
    id: 'firtina',
    name: 'Fırtına',
    role: 'Yumuşak Koro',
    element: 'air',
    cost: 100,
    baseCoinRate: 10,
    color: '#f472b6',
    accent: '#fce7f3',
    steps: [0, 8],
    notes: [261.63, 293.66],
  },
  {
    id: 'kralkorosu',
    name: 'Kral Korosu',
    role: 'Uuu-Wuuu Koro',
    element: 'rare',
    cost: 150,
    baseCoinRate: 15,
    color: '#fbbf24',
    accent: '#fffbeb',
    steps: [0, 8],
    notes: [392.0, 440.0],
  },
  // Exclusive Kehribar Adası (Amber Island) Fire Sanctuary Band!
  {
    id: 'kaynak',
    name: 'Alevkız',
    role: 'Kor Ritim',
    element: 'fire',
    elements: ['fire', 'amber'],
    cost: 20,
    baseCoinRate: 9,
    color: '#ea580c',
    accent: '#fde047',
    steps: [0, 4, 8, 12],
    notes: [196.0, 233.08, 196.0, 261.63],
  },
  {
    id: 'kandilav',
    name: 'Kandilav',
    role: 'Kehribar Org',
    element: 'fire',
    elements: ['fire', 'amber'],
    cost: 65,
    baseCoinRate: 13,
    color: '#f59e0b',
    accent: '#fef08a',
    steps: [0, 8],
    notes: [293.66, 392.0],
  },
  {
    id: 'amberfok',
    name: 'Amberfener',
    role: 'Amber Çan',
    element: 'fire',
    elements: ['fire', 'amber'],
    cost: 80,
    baseCoinRate: 15,
    color: '#d97706',
    accent: '#38bdf8',
    steps: [2, 6, 10, 14],
    notes: [392.0, 349.23, 311.13, 293.66],
  },
  {
    id: 'kehritambur',
    name: 'Kehritambur',
    role: 'Volkan Davul',
    element: 'fire',
    elements: ['fire', 'amber', 'amberstone'],
    cost: 95,
    baseCoinRate: 18,
    color: '#b45309',
    accent: '#fb923c',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [196.0, 196.0, 233.08, 196.0, 261.63, 233.08],
  },
  {
    id: 'sazkor',
    name: 'Korçiçek',
    role: 'Altın Ud',
    element: 'fire',
    elements: ['fire', 'amber'],
    cost: 110,
    baseCoinRate: 21,
    color: '#65a30d',
    accent: '#fbbf24',
    steps: [1, 5, 9, 13],
    notes: [293.66, 311.13, 349.23, 392.0],
  },
  {
    id: 'buzalev',
    name: 'Ambermamut',
    role: 'Amber Boru',
    element: 'fire',
    elements: ['fire', 'amber'],
    cost: 0,
    diamondCost: 44,
    baseCoinRate: 30,
    color: '#92400e',
    accent: '#fde68a',
    steps: [0, 6, 12],
    notes: [196.0, 233.08, 293.66],
  },
  {
    id: 'alevkus',
    name: 'Alevkuş',
    role: 'Anka Flüt',
    element: 'amber',
    elements: ['fire', 'amber', 'air'],
    cost: 70,
    baseCoinRate: 16,
    color: '#f97316',
    accent: '#fde047',
    steps: [1, 5, 9, 13],
    notes: [392.0, 440.0, 392.0, 349.23],
  },
  {
    id: 'alevcan',
    name: 'Alevçan',
    role: 'Altın Çan',
    element: 'amber',
    elements: ['fire', 'amber'],
    cost: 85,
    baseCoinRate: 18,
    color: '#eab308',
    accent: '#ef4444',
    steps: [0, 4, 8, 12],
    notes: [293.66, 392.0, 349.23, 293.66],
  },
  {
    id: 'alevino',
    name: 'Alevino',
    role: 'Kor Ritim',
    element: 'amber',
    elements: ['fire', 'amber', 'air'],
    cost: 105,
    baseCoinRate: 22,
    color: '#ea580c',
    accent: '#facc15',
    steps: [2, 6, 10, 14],
    notes: [261.63, 293.66, 311.13, 293.66],
  },
  // Exclusive Koro Adası (Choir Island) Royal Concert Choir!
  {
    id: 'kraltenor',
    name: 'Altın Tenor',
    role: 'Tenor Koro',
    element: 'rare',
    cost: 20,
    baseCoinRate: 10,
    color: '#eab308',
    accent: '#fef08a',
    steps: [0, 8],
    notes: [293.66, 369.99],
  },
  {
    id: 'melekkoro',
    name: 'Bulut Soprano',
    role: 'Soprano Koro',
    element: 'rare',
    elements: ['air', 'rare'],
    cost: 60,
    baseCoinRate: 14,
    color: '#e0e7ff',
    accent: '#a78bfa',
    steps: [4, 12],
    notes: [440.0, 369.99],
  },
  {
    id: 'baskoro',
    name: 'Derin Bas',
    role: 'Bas Koro',
    element: 'rare',
    elements: ['earth', 'rare'],
    cost: 75,
    baseCoinRate: 16,
    color: '#7f1d1d',
    accent: '#facc15',
    steps: [0, 8],
    notes: [146.83, 185.0],
  },
  {
    id: 'koroarp',
    name: 'Melek Arpı',
    role: 'Altın Arp',
    element: 'crystal',
    elements: ['air', 'crystal'],
    cost: 95,
    baseCoinRate: 20,
    color: '#38bdf8',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [293.66, 369.99, 440.0, 329.63],
  },
  {
    id: 'korosef',
    name: 'Koro Şefi',
    role: 'Büyük Koro',
    element: 'rare',
    elements: ['rare', 'plasma'],
    cost: 0,
    diamondCost: 46,
    baseCoinRate: 34,
    color: '#4f46e5',
    accent: '#facc15',
    steps: [0, 8],
    notes: [293.66, 440.0],
  },
  // 2-Element Monsters (30+ Elmas!)
  {
    id: 'kaktusdavul',
    name: 'Kaktüs Davul',
    role: 'Bongo Ritim',
    element: 'plant',
    elements: ['plant', 'earth'],
    cost: 55,
    diamondCost: 35,
    baseCoinRate: 8,
    color: '#22c55e',
    accent: '#b45309',
    steps: [1, 5, 9, 13],
    notes: [174.61, 196.0, 174.61, 220.0],
  },
  {
    id: 'karbulutu',
    name: 'Kar Bulutu',
    role: 'Kar Flütü',
    element: 'cold',
    elements: ['cold', 'air'],
    cost: 70,
    diamondCost: 40,
    baseCoinRate: 10,
    color: '#bae6fd',
    accent: '#e0e7ff',
    steps: [2, 6, 10, 14],
    notes: [523.25, 659.25, 587.33, 783.99],
  },
  {
    id: 'buharsaz',
    name: 'Buhar Saz',
    role: 'Buharlı Saz',
    element: 'water',
    elements: ['water', 'fire'],
    cost: 85,
    diamondCost: 45,
    baseCoinRate: 12,
    color: '#14b8a6',
    accent: '#fb923c',
    steps: [0, 3, 6, 10, 12, 15],
    notes: [293.66, 349.23, 392.0, 349.23, 293.66, 440.0],
  },
  {
    id: 'yildizyaprak',
    name: 'Yıldız Yaprak',
    role: 'Kristal Arp',
    element: 'plant',
    elements: ['plant', 'water'],
    cost: 95,
    diamondCost: 50,
    baseCoinRate: 14,
    color: '#10b981',
    accent: '#fde047',
    steps: [0, 6, 12],
    notes: [392.0, 440.0, 523.25],
  },
  // 3-Element Monster (65 Elmas!)
  {
    id: 'guneskoro',
    name: 'Güneş Koro',
    role: 'Güneş Korosu',
    element: 'fire',
    elements: ['plant', 'air', 'fire'],
    cost: 180,
    diamondCost: 65,
    baseCoinRate: 20,
    color: '#fb923c',
    accent: '#fef08a',
    steps: [0, 8],
    notes: [329.63, 392.0],
  },
  // 4-Element Monster (95 Elmas!)
  {
    id: 'ejderkorosu',
    name: 'Ejder Korosu',
    role: 'Efsane Akor',
    element: 'rare',
    elements: ['plant', 'cold', 'water', 'fire'],
    cost: 300,
    diamondCost: 95,
    baseCoinRate: 30,
    color: '#7c3aed',
    accent: '#facc15',
    steps: [0, 10],
    notes: [220.0, 261.63],
  },
  // More 2-Element Monsters (30+ Elmas!)
  {
    id: 'aycicegi',
    name: 'Ayçiçeği',
    role: 'Güneş Flütü',
    element: 'plant',
    elements: ['plant', 'air'],
    cost: 75,
    diamondCost: 38,
    baseCoinRate: 9,
    color: '#facc15',
    accent: '#22c55e',
    steps: [1, 5, 9, 13],
    notes: [392.0, 440.0, 523.25, 440.0],
  },
  {
    id: 'buzdavul',
    name: 'Buz Davulu',
    role: 'Kristal Tom',
    element: 'cold',
    elements: ['cold', 'earth'],
    cost: 85,
    diamondCost: 42,
    baseCoinRate: 11,
    color: '#7dd3fc',
    accent: '#94a3b8',
    steps: [0, 3, 6, 8, 12],
    notes: [165, 210, 180, 165, 230],
  },
  // More 3-Element Monsters (55+ Elmas!)
  {
    id: 'mercanzir',
    name: 'Mercan Zir',
    role: 'Mercan Marimba',
    element: 'water',
    elements: ['water', 'earth', 'air'],
    cost: 150,
    diamondCost: 58,
    baseCoinRate: 17,
    color: '#fb7185',
    accent: '#38bdf8',
    steps: [2, 6, 10, 14],
    notes: [329.63, 392.0, 440.0, 523.25],
  },
  {
    id: 'ayyildiz',
    name: 'Ay Yıldız',
    role: 'Gece Çanı',
    element: 'cold',
    elements: ['cold', 'water', 'air'],
    cost: 170,
    diamondCost: 62,
    baseCoinRate: 19,
    color: '#818cf8',
    accent: '#fef08a',
    steps: [0, 4, 8, 12],
    notes: [523.25, 493.88, 440.0, 392.0],
  },
  // More 4-Element Monsters (80+ Elmas!)
  {
    id: 'volkandev',
    name: 'Volkan Dev',
    role: 'Volkan Borusu',
    element: 'earth',
    elements: ['earth', 'fire', 'plant', 'water'],
    cost: 260,
    diamondCost: 82,
    baseCoinRate: 26,
    color: '#b45309',
    accent: '#ef4444',
    steps: [0, 6, 12],
    notes: [196.0, 220.0, 164.81],
  },
  {
    id: 'gokkusagi',
    name: 'Gökkuşağı',
    role: 'Renkli Arp',
    element: 'air',
    elements: ['plant', 'air', 'cold', 'water'],
    cost: 280,
    diamondCost: 88,
    baseCoinRate: 28,
    color: '#ec4899',
    accent: '#38bdf8',
    steps: [2, 10],
    notes: [392.0, 523.25],
  },
  // 5-Element (QUINT!) Monster (120 Elmas!)
  {
    id: 'kristalkral',
    name: 'Kristal Kral',
    role: '5 Element Korosu',
    element: 'rare',
    elements: ['plant', 'cold', 'air', 'water', 'earth'],
    cost: 420,
    diamondCost: 120,
    baseCoinRate: 40,
    color: '#38bdf8',
    accent: '#facc15',
    steps: [0, 8],
    notes: [261.63, 329.63],
  },
  // Exclusive Şekerçalı Adası (Shugabush Island) Band — ONLY these 5 live on Şekerçalı Adası!
  {
    id: 'sekercali',
    name: 'Şekerçalı',
    role: 'Gitar & Şarkı',
    element: 'plant',
    elements: ['plant', 'air'],
    cost: 20,
    baseCoinRate: 6,
    color: '#22c55e',
    accent: '#f472b6',
    steps: [0, 2, 4, 6, 8, 10, 12, 14],
    notes: [349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23, 293.66],
  },
  {
    id: 'sekerismo',
    name: 'Şekerismo',
    role: 'Şeker Bongo',
    element: 'earth',
    elements: ['plant', 'earth'],
    cost: 45,
    baseCoinRate: 8,
    color: '#f472b6',
    accent: '#fde047',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [175, 220, 190, 175, 240, 200],
  },
  {
    id: 'sekersaglak',
    name: 'Şekersağlak',
    role: 'Rock Gitar',
    element: 'fire',
    elements: ['earth', 'fire'],
    cost: 65,
    baseCoinRate: 11,
    color: '#fb923c',
    accent: '#34d399',
    steps: [0, 4, 7, 8, 12, 15],
    notes: [174.61, 220.0, 196.0, 174.61, 233.08, 261.63],
  },
  {
    id: 'sekersoglak',
    name: 'Şekersoğlak',
    role: 'Bas Gitar',
    element: 'water',
    elements: ['water', 'cold'],
    cost: 80,
    baseCoinRate: 13,
    color: '#06b6d4',
    accent: '#fef08a',
    steps: [0, 4, 8, 12],
    notes: [174.61, 146.83, 130.81, 196.0],
  },
  {
    id: 'sekerkutlayan',
    name: 'Şekerkutlayan',
    role: 'Kutlama Korosu',
    element: 'rare',
    elements: ['plant', 'air', 'water'],
    cost: 110,
    baseCoinRate: 18,
    color: '#ec4899',
    accent: '#fef08a',
    steps: [2, 10],
    notes: [349.23, 440.0],
  },
  // Exclusive Eterik Ada (Ethereal Island) Band — 5 Single-Element + 2 Double-Element Ethereals!
  {
    id: 'ghazt',
    name: 'Plazmak',
    role: 'Plazma Synth',
    element: 'plasma',
    cost: 20,
    baseCoinRate: 8,
    color: '#d946ef',
    accent: '#f0abfc',
    steps: [0, 4, 8, 12],
    notes: [329.63, 415.3, 493.88, 369.99],
  },
  {
    id: 'grumpyre',
    name: 'Gölgeyarasa',
    role: 'Gölge Vokal',
    element: 'shadow',
    cost: 55,
    baseCoinRate: 11,
    color: '#4f46e5',
    accent: '#a5b4fc',
    steps: [0, 6, 8, 14],
    notes: [164.81, 146.83, 123.47, 138.59],
  },
  {
    id: 'reebro',
    name: 'Mekabeyin',
    role: 'Mekanik Ritim',
    element: 'mech',
    cost: 75,
    baseCoinRate: 14,
    color: '#f97316',
    accent: '#cbd5e1',
    steps: [0, 2, 3, 6, 8, 10, 11, 14],
    notes: [246.94, 329.63, 246.94, 415.3, 246.94, 329.63, 277.18, 369.99],
  },
  {
    id: 'jeeode',
    name: 'Kristaljeod',
    role: 'Kristal Çan',
    element: 'crystal',
    cost: 95,
    baseCoinRate: 17,
    color: '#22d3ee',
    accent: '#cffafe',
    steps: [1, 5, 9, 13],
    notes: [329.63, 415.3, 493.88, 311.13],
  },
  {
    id: 'humbug',
    name: 'Zehirböcek',
    role: 'Vızıldayan Bas',
    element: 'poison',
    cost: 120,
    baseCoinRate: 21,
    color: '#84cc16',
    accent: '#3f6212',
    steps: [0, 3, 7, 8, 11, 15],
    notes: [164.81, 207.65, 246.94, 164.81, 220.0, 246.94],
  },
  {
    id: 'whisp',
    name: 'Hayaletışık',
    role: 'Eterik Koro',
    element: 'plasma',
    elements: ['plasma', 'shadow'],
    cost: 0,
    diamondCost: 42,
    baseCoinRate: 28,
    color: '#a855f7',
    accent: '#6366f1',
    steps: [2, 10],
    notes: [415.3, 493.88],
  },
  {
    id: 'sox',
    name: 'Yıldıztilki',
    role: 'Kozmik Saksafon',
    element: 'crystal',
    elements: ['plasma', 'crystal'],
    cost: 0,
    diamondCost: 48,
    baseCoinRate: 32,
    color: '#7c3aed',
    accent: '#22d3ee',
    steps: [0, 3, 6, 10, 12],
    notes: [329.63, 415.3, 493.88, 415.3, 369.99],
  },
  // Exclusive Ateş Adası (Fire Haven) Iconic MSM Sanctuary Band!
  {
    id: 'stogg',
    name: 'Stogg',
    role: 'Kor Bas',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 20,
    baseCoinRate: 10,
    color: '#ea580c',
    accent: '#facc15',
    steps: [0, 4, 8, 12],
    notes: [196.0, 233.08, 196.0, 261.63],
  },
  {
    id: 'glowl',
    name: 'Glowl',
    role: 'Işık Vokal',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 65,
    baseCoinRate: 14,
    color: '#f472b6',
    accent: '#fde047',
    steps: [0, 8],
    notes: [392.0, 349.23],
  },
  {
    id: 'floogull',
    name: 'Floogull',
    role: 'Ateş Trompet',
    element: 'fire',
    elements: ['fire', 'air', 'earth'],
    cost: 85,
    baseCoinRate: 18,
    color: '#eab308',
    accent: '#ea580c',
    steps: [2, 6, 10, 14],
    notes: [293.66, 349.23, 392.0, 311.13],
  },
  {
    id: 'repatillo',
    name: 'Repatillo',
    role: 'Ksilofon Zırh',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 95,
    baseCoinRate: 20,
    color: '#f97316',
    accent: '#fef08a',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [293.66, 349.23, 392.0, 293.66, 311.13, 392.0],
  },
  {
    id: 'barrb',
    name: 'Barrb',
    role: 'Kaktüs Koro',
    element: 'fire',
    elements: ['fire', 'plant'],
    cost: 110,
    baseCoinRate: 23,
    color: '#fb7185',
    accent: '#65a30d',
    steps: [4, 12],
    notes: [196.0, 233.08],
  },
  {
    id: 'tring',
    name: 'Tring',
    role: 'Zil & Davul',
    element: 'fire',
    elements: ['fire', 'air', 'plant', 'earth'],
    cost: 0,
    diamondCost: 48,
    baseCoinRate: 36,
    color: '#b45309',
    accent: '#fde047',
    steps: [0, 8],
    notes: [196.0, 233.08],
  },
  {
    id: 'alevkiz_fh',
    name: 'Alevkız',
    role: 'Kor Arp',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 40,
    baseCoinRate: 12,
    color: '#fb7185',
    accent: '#fde047',
    steps: [1, 5, 9, 13],
    notes: [392.0, 349.23, 293.66, 349.23],
  },
  {
    id: 'alevsiniri',
    name: 'Alevsiniri',
    role: 'Öfkeli Davul',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 75,
    baseCoinRate: 16,
    color: '#dc2626',
    accent: '#facc15',
    steps: [0, 4, 8, 12],
    notes: [196.0, 196.0, 233.08, 196.0],
  },
  {
    id: 'ateskulu',
    name: 'Ateşkülü',
    role: 'Kül Ritim',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 90,
    baseCoinRate: 19,
    color: '#64748b',
    accent: '#fb923c',
    steps: [2, 6, 10, 14],
    notes: [233.08, 261.63, 233.08, 196.0],
  },
  // Exclusive Ateş Sığınağı (Fire Oasis) Blown-Glass Resort Band!
  {
    id: 'boskus',
    name: 'Boskus',
    role: 'Vaha Boru',
    element: 'fire',
    elements: ['fire', 'cold'],
    cost: 20,
    baseCoinRate: 10,
    color: '#3b82f6',
    accent: '#fde047',
    steps: [0, 4, 8, 12],
    notes: [311.13, 261.63, 233.08, 293.66],
  },
  {
    id: 'whaddle',
    name: 'Whaddle',
    role: 'Su Marimba',
    element: 'fire',
    elements: ['fire', 'water'],
    cost: 65,
    baseCoinRate: 14,
    color: '#fb7185',
    accent: '#fb923c',
    steps: [2, 6, 10, 14],
    notes: [311.13, 392.0, 466.16, 392.0],
  },
  {
    id: 'woolabee',
    name: 'Woolabee',
    role: 'Yün Koro',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 85,
    baseCoinRate: 18,
    color: '#fef3c7',
    accent: '#f59e0b',
    steps: [0, 8],
    notes: [311.13, 392.0],
  },
  {
    id: 'wynq',
    name: 'Wynq',
    role: 'Tek Göz Bas',
    element: 'fire',
    elements: ['fire', 'water', 'cold'],
    cost: 105,
    baseCoinRate: 22,
    color: '#c084fc',
    accent: '#f472b6',
    steps: [1, 5, 9, 13],
    notes: [155.56, 196.0, 233.08, 196.0],
  },
  {
    id: 'sneyser',
    name: 'Sneyser',
    role: 'Gayzer Bas',
    element: 'fire',
    elements: ['fire', 'air', 'water', 'cold'],
    cost: 0,
    diamondCost: 50,
    baseCoinRate: 40,
    color: '#0e7490',
    accent: '#67e8f9',
    steps: [0, 8],
    notes: [155.56, 196.0],
  },
  {
    id: 'bulbul',
    name: 'Bülbül',
    role: 'Tweedle Koro',
    element: 'air',
    elements: ['air'],
    cost: 30,
    baseCoinRate: 11,
    color: '#f472b6',
    accent: '#fde047',
    steps: [1, 5, 9, 13],
    notes: [392.0, 466.16, 392.0, 311.13],
  },
  {
    id: 'suatesi',
    name: 'Su Ateşi',
    role: 'Phangler Bas',
    element: 'water',
    elements: ['water', 'fire'],
    cost: 55,
    baseCoinRate: 14,
    color: '#f97316',
    accent: '#38bdf8',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [196.0, 233.08, 196.0, 261.63, 233.08, 196.0],
  },
  {
    id: 'suparmagi',
    name: 'Su Parmağı',
    role: 'Su Bası',
    element: 'water',
    elements: ['water'],
    cost: 35,
    baseCoinRate: 11,
    color: '#38bdf8',
    accent: '#bae6fd',
    steps: [0, 4, 8, 12],
    notes: [155.56, 196.0, 155.56, 233.08],
  },
  {
    id: 'alevkiz_oasis',
    name: 'Alevkız',
    role: 'Alev Arp',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 45,
    baseCoinRate: 13,
    color: '#fb7185',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [311.13, 392.0, 349.23, 311.13],
  },
  {
    id: 'nasrettin',
    name: 'Nasrettin Canavar',
    role: 'Bağlama & Neşe',
    element: 'rare',
    elements: ['rare', 'fire', 'air'],
    cost: 0,
    diamondCost: 52,
    baseCoinRate: 44,
    color: '#0d9488',
    accent: '#fef08a',
    steps: [0, 4, 8, 12],
    notes: [261.63, 293.66, 311.13, 392.0],
  },
  // Exclusive Fırtına Adası (Storm Island) Thunder & Lightning Band!
  {
    id: 'ruzgarci',
    name: 'Rüzgarcı',
    role: 'Kasırga Flüt',
    element: 'air',
    elements: ['air'],
    cost: 20,
    baseCoinRate: 11,
    color: '#94a3b8',
    accent: '#e0f2fe',
    steps: [0, 4, 8, 12],
    notes: [261.63, 311.13, 392.0, 311.13],
  },
  {
    id: 'simsekdavul',
    name: 'Şimşek Davul',
    role: 'Yıldırım Davul',
    element: 'air',
    elements: ['air', 'earth'],
    cost: 65,
    baseCoinRate: 15,
    color: '#334155',
    accent: '#fde047',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [130.81, 130.81, 155.56, 130.81, 196.0, 155.56],
  },
  {
    id: 'gokgurultusu',
    name: 'Gökgürültüsü',
    role: 'Bulut Bas',
    element: 'water',
    elements: ['water', 'air'],
    cost: 85,
    baseCoinRate: 19,
    color: '#1e293b',
    accent: '#38bdf8',
    steps: [0, 8],
    notes: [130.81, 155.56],
  },
  {
    id: 'yagmurcan',
    name: 'Yağmurçan',
    role: 'Yağmur Çanı',
    element: 'water',
    elements: ['water', 'cold'],
    cost: 100,
    baseCoinRate: 23,
    color: '#0284c7',
    accent: '#bae6fd',
    steps: [2, 6, 10, 14],
    notes: [311.13, 392.0, 349.23, 261.63],
  },
  {
    id: 'firtinakrali',
    name: 'Fırtına Kralı',
    role: 'Şimşek Koro',
    element: 'rare',
    elements: ['air', 'water', 'cold', 'rare'],
    cost: 0,
    diamondCost: 54,
    baseCoinRate: 48,
    color: '#4338ca',
    accent: '#fde047',
    steps: [0, 8],
    notes: [261.63, 311.13],
  },
  {
    id: 'simsek',
    name: 'Şimşek',
    role: 'Yıldırım Synth',
    element: 'air',
    elements: ['air', 'rare'],
    cost: 50,
    baseCoinRate: 14,
    color: '#facc15',
    accent: '#38bdf8',
    steps: [1, 5, 9, 13],
    notes: [392.0, 311.13, 261.63, 392.0],
  },
  {
    id: 'simsekcani',
    name: 'Şimşek Çanı',
    role: 'Fırtına Çanı',
    element: 'air',
    elements: ['air', 'water'],
    cost: 75,
    baseCoinRate: 18,
    color: '#38bdf8',
    accent: '#fde047',
    steps: [0, 4, 8, 12],
    notes: [311.13, 392.0, 261.63, 311.13],
  },
  {
    id: 'sandalyeci',
    name: 'Sandalye',
    role: 'Ahşap Tak-Tak',
    element: 'earth',
    elements: ['earth'],
    cost: 20,
    baseCoinRate: 11,
    color: '#b45309',
    accent: '#fde68a',
    steps: [0, 2, 4, 6, 8, 10, 12, 14],
    notes: [196.0, 220.0, 196.0, 246.94, 196.0, 220.0, 246.94, 196.0],
  },
  {
    id: 'guguksaat',
    name: 'Guguk Saat',
    role: 'Saat Çanı',
    element: 'earth',
    elements: ['earth', 'air'],
    cost: 55,
    baseCoinRate: 15,
    color: '#92400e',
    accent: '#facc15',
    steps: [0, 4, 8, 12],
    notes: [392.0, 493.88, 392.0, 587.33],
  },
  {
    id: 'caydanlik',
    name: 'Çaydanlık',
    role: 'Buhar Flüt',
    element: 'water',
    elements: ['water', 'fire'],
    cost: 75,
    baseCoinRate: 18,
    color: '#ea580c',
    accent: '#fed7aa',
    steps: [1, 5, 9, 13],
    notes: [392.0, 440.0, 493.88, 392.0],
  },
  {
    id: 'sobabas',
    name: 'Sıcak Soba',
    role: 'Şömine Bas',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 90,
    baseCoinRate: 21,
    color: '#44403c',
    accent: '#fb923c',
    steps: [0, 6, 8, 14],
    notes: [196.0, 220.0, 146.83, 196.0],
  },
  {
    id: 'kokukitap',
    name: 'Koca Kitap',
    role: 'Masal Arp',
    element: 'plant',
    elements: ['plant', 'air'],
    cost: 110,
    baseCoinRate: 25,
    color: '#7c2d12',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [293.66, 392.0, 493.88, 587.33],
  },
  {
    id: 'evkrali',
    name: 'Ev Kralı',
    role: 'Koca Ev Koro',
    element: 'rare',
    elements: ['earth', 'fire', 'water', 'rare'],
    cost: 0,
    diamondCost: 56,
    baseCoinRate: 50,
    color: '#dc2626',
    accent: '#fde047',
    steps: [0, 8],
    notes: [293.66, 392.0],
  },
  {
    id: 'kalemci',
    name: 'Kalem',
    role: 'Kalem Tık-Çız',
    element: 'earth',
    elements: ['earth', 'plant'],
    cost: 35,
    baseCoinRate: 13,
    color: '#facc15',
    accent: '#ec4899',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [392.0, 440.0, 392.0, 493.88, 392.0, 329.63],
  },
  {
    id: 'kagitci',
    name: 'Kağıt',
    role: 'Hışır Ritim',
    element: 'plant',
    elements: ['plant', 'air'],
    cost: 40,
    baseCoinRate: 14,
    color: '#f8fafc',
    accent: '#94a3b8',
    steps: [1, 3, 5, 7, 9, 11, 13, 15],
    notes: [493.88, 493.88, 587.33, 493.88, 493.88, 587.33, 493.88, 659.25],
  },
  {
    id: 'masaci',
    name: 'Masa',
    role: 'Ahşap Bas',
    element: 'earth',
    elements: ['earth', 'stone'],
    cost: 60,
    baseCoinRate: 16,
    color: '#92400e',
    accent: '#d97706',
    steps: [0, 4, 8, 12],
    notes: [146.83, 196.0, 146.83, 220.0],
  },
  {
    id: 'telefoncu',
    name: 'Telefon',
    role: 'Zil Çanı',
    element: 'air',
    elements: ['air', 'mech'],
    cost: 80,
    baseCoinRate: 19,
    color: '#3b82f6',
    accent: '#fde047',
    steps: [2, 10],
    notes: [587.33, 493.88],
  },
  {
    id: 'kiyafetci',
    name: 'Kıyafet',
    role: 'Tişört Tını',
    element: 'plant',
    elements: ['plant', 'water'],
    cost: 65,
    baseCoinRate: 17,
    color: '#ec4899',
    accent: '#fbcfe8',
    steps: [1, 4, 9, 12],
    notes: [329.63, 392.0, 440.0, 392.0],
  },
  {
    id: 'yemekci',
    name: 'Yemek',
    role: 'Çanak Ritim',
    element: 'fire',
    elements: ['fire', 'plant'],
    cost: 95,
    baseCoinRate: 22,
    color: '#f97316',
    accent: '#fef08a',
    steps: [2, 6, 10, 14],
    notes: [392.0, 493.88, 392.0, 587.33],
  },
  {
    id: 'peceteci',
    name: 'Peçete',
    role: 'Yumuşak Puf',
    element: 'air',
    elements: ['air', 'cold'],
    cost: 45,
    baseCoinRate: 15,
    color: '#ffffff',
    accent: '#bae6fd',
    steps: [4, 12],
    notes: [523.25, 587.33],
  },
  {
    id: 'tuvaletci',
    name: 'Tuvalet',
    role: 'Bılop Sifon',
    element: 'water',
    elements: ['water', 'earth'],
    cost: 120,
    baseCoinRate: 27,
    color: '#e0f2fe',
    accent: '#78350f',
    steps: [0, 7, 15],
    notes: [261.63, 329.63, 196.0],
  },
  {
    id: 'kazmaci',
    name: 'Kazma',
    role: 'Çelik Tın-Çın',
    element: 'stone',
    elements: ['stone'],
    cost: 20,
    baseCoinRate: 11,
    color: '#64748b',
    accent: '#e2e8f0',
    steps: [0, 4, 8, 12, 14],
    notes: [329.63, 392.0, 329.63, 493.88, 392.0],
  },
  {
    id: 'fenerci',
    name: 'Maden Feneri',
    role: 'Işık Çanı',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 50,
    baseCoinRate: 15,
    color: '#f59e0b',
    accent: '#fef08a',
    steps: [2, 6, 10, 14],
    notes: [329.63, 493.88, 392.0, 329.63],
  },
  {
    id: 'vagoncu',
    name: 'Maden Vagonu',
    role: 'Ray Ritim',
    element: 'stone',
    elements: ['stone', 'mech'],
    cost: 70,
    baseCoinRate: 18,
    color: '#475569',
    accent: '#facc15',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [164.81, 164.81, 196.0, 164.81, 246.94, 196.0],
  },
  {
    id: 'altinkaya',
    name: 'Altın Kaya',
    role: 'Mağara Bas',
    element: 'earth',
    elements: ['earth', 'stone'],
    cost: 85,
    baseCoinRate: 21,
    color: '#78716c',
    accent: '#facc15',
    steps: [0, 8],
    notes: [164.81, 123.47],
  },
  {
    id: 'elmasci',
    name: 'Elmas Kristal',
    role: 'Kristal Arp',
    element: 'crystal',
    elements: ['crystal', 'cold'],
    cost: 110,
    baseCoinRate: 25,
    color: '#06b6d4',
    accent: '#cffafe',
    steps: [1, 5, 9, 13],
    notes: [329.63, 392.0, 493.88, 659.25],
  },
  {
    id: 'komurcu',
    name: 'Kömür Golem',
    role: 'Taş Davul',
    element: 'earth',
    elements: ['earth', 'fire'],
    cost: 95,
    baseCoinRate: 22,
    color: '#1c1917',
    accent: '#fb923c',
    steps: [0, 2, 6, 10, 12],
    notes: [164.81, 164.81, 196.0, 164.81, 220.0],
  },
  {
    id: 'madenkrali',
    name: 'Maden Kralı',
    role: 'Elmas Koro',
    element: 'rare',
    elements: ['stone', 'crystal', 'fire', 'rare'],
    cost: 0,
    diamondCost: 58,
    baseCoinRate: 52,
    color: '#0e7490',
    accent: '#fde047',
    steps: [0, 8],
    notes: [246.94, 329.63],
  },
  {
    id: 'zombici',
    name: 'Zombi',
    role: 'Mağara Sesi',
    element: 'shadow',
    elements: ['earth', 'shadow'],
    cost: 80,
    baseCoinRate: 20,
    color: '#4ade80',
    accent: '#2563eb',
    steps: [2, 6, 10, 14],
    notes: [164.81, 196.0, 146.83, 164.81],
  },
  {
    id: 'mamyaci',
    name: 'Mumya',
    role: 'El Davul',
    element: 'earth',
    elements: ['earth'],
    cost: 20,
    baseCoinRate: 12,
    color: '#fef3c7',
    accent: '#d97706',
    steps: [0, 3, 6, 8, 12, 14],
    notes: [146.83, 164.81, 146.83, 196.0, 146.83, 174.61],
  },
  {
    id: 'piramitci',
    name: 'Piramit',
    role: 'Tapınak Bas',
    element: 'stone',
    elements: ['stone', 'earth'],
    cost: 60,
    baseCoinRate: 16,
    color: '#eab308',
    accent: '#78350f',
    steps: [0, 8],
    notes: [146.83, 110.0],
  },
  {
    id: 'sovalye',
    name: 'Şövalye',
    role: 'Kalkan Tın',
    element: 'stone',
    elements: ['stone', 'mech'],
    cost: 75,
    baseCoinRate: 18,
    color: '#94a3b8',
    accent: '#dc2626',
    steps: [2, 6, 10, 14],
    notes: [293.66, 349.23, 440.0, 349.23],
  },
  {
    id: 'dinoci',
    name: 'Dinozor',
    role: 'Güm Adım',
    element: 'plant',
    elements: ['plant', 'earth'],
    cost: 90,
    baseCoinRate: 21,
    color: '#16a34a',
    accent: '#fde047',
    steps: [0, 6, 8, 14],
    notes: [146.83, 130.81, 146.83, 110.0],
  },
  {
    id: 'mehter',
    name: 'Mehter Davul',
    role: 'Büyük Davul',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 85,
    baseCoinRate: 20,
    color: '#dc2626',
    accent: '#fde047',
    steps: [0, 4, 8, 11, 12],
    notes: [146.83, 146.83, 174.61, 146.83, 220.0],
  },
  {
    id: 'saztarihi',
    name: 'Antik Arp',
    role: 'Altın Lir',
    element: 'air',
    elements: ['air', 'plant'],
    cost: 105,
    baseCoinRate: 24,
    color: '#f59e0b',
    accent: '#fef9c3',
    steps: [1, 5, 9, 13],
    notes: [293.66, 349.23, 440.0, 587.33],
  },
  {
    id: 'firavunkral',
    name: 'Tarih Kralı',
    role: 'Antik Koro',
    element: 'rare',
    elements: ['earth', 'stone', 'fire', 'rare'],
    cost: 0,
    diamondCost: 60,
    baseCoinRate: 54,
    color: '#b45309',
    accent: '#fde047',
    steps: [0, 8],
    notes: [220.0, 293.66],
  },
  {
    id: 'uzundino',
    name: 'Uzun Dinozor',
    role: 'Uzun Boyun Bas',
    element: 'plant',
    elements: ['plant', 'earth'],
    cost: 80,
    baseCoinRate: 19,
    color: '#0d9488',
    accent: '#5eead4',
    steps: [0, 8],
    notes: [174.61, 146.83],
  },
  {
    id: 'ucandino',
    name: 'Uçan Dinozor',
    role: 'Kanat Flüt',
    element: 'air',
    elements: ['air', 'earth'],
    cost: 85,
    baseCoinRate: 20,
    color: '#f97316',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [392.0, 440.0, 349.23, 293.66],
  },
  {
    id: 'firavun',
    name: 'Firavun',
    role: 'Altın Boru',
    element: 'earth',
    elements: ['earth', 'fire', 'rare'],
    cost: 115,
    baseCoinRate: 26,
    color: '#1d4ed8',
    accent: '#fde047',
    steps: [0, 6, 12],
    notes: [293.66, 349.23, 440.0],
  },
  {
    id: 'pizzaci',
    name: 'Pizza',
    role: 'Fırın Ritim',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 20,
    baseCoinRate: 12,
    color: '#f59e0b',
    accent: '#dc2626',
    steps: [0, 3, 6, 8, 11, 14],
    notes: [349.23, 392.0, 349.23, 440.0, 349.23, 293.66],
  },
  {
    id: 'burgerci',
    name: 'Hamburger',
    role: 'Mutfak Bas',
    element: 'earth',
    elements: ['earth', 'plant'],
    cost: 55,
    baseCoinRate: 16,
    color: '#d97706',
    accent: '#22c55e',
    steps: [0, 4, 8, 12],
    notes: [174.61, 220.0, 174.61, 261.63],
  },
  {
    id: 'dondurmaci',
    name: 'Dondurma',
    role: 'Buz Çanı',
    element: 'cold',
    elements: ['cold', 'water'],
    cost: 70,
    baseCoinRate: 18,
    color: '#f472b6',
    accent: '#bae6fd',
    steps: [2, 6, 10, 14],
    notes: [349.23, 440.0, 523.25, 440.0],
  },
  {
    id: 'pasta',
    name: 'Doğum Günü Pasta',
    role: 'Tatlı Arp',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 90,
    baseCoinRate: 21,
    color: '#fb7185',
    accent: '#fef08a',
    steps: [1, 5, 9, 13],
    notes: [349.23, 440.0, 523.25, 698.46],
  },
  {
    id: 'patatesci',
    name: 'Patates Kızartması',
    role: 'Çıtır Ritim',
    element: 'fire',
    elements: ['fire', 'stone'],
    cost: 65,
    baseCoinRate: 17,
    color: '#dc2626',
    accent: '#fde047',
    steps: [1, 3, 5, 7, 9, 11, 13, 15],
    notes: [440.0, 440.0, 523.25, 440.0, 440.0, 523.25, 440.0, 587.33],
  },
  {
    id: 'donatci',
    name: 'Donut',
    role: 'Neşeli Marimba',
    element: 'plant',
    elements: ['plant', 'air'],
    cost: 80,
    baseCoinRate: 20,
    color: '#ec4899',
    accent: '#fde047',
    steps: [0, 6, 10, 14],
    notes: [440.0, 392.0, 349.23, 523.25],
  },
  {
    id: 'sefkral',
    name: 'Şef Kral',
    role: 'Mutfak Koro',
    element: 'rare',
    elements: ['fire', 'cold', 'plant', 'rare'],
    cost: 0,
    diamondCost: 62,
    baseCoinRate: 56,
    color: '#f43f5e',
    accent: '#fde047',
    steps: [0, 8],
    notes: [261.63, 349.23],
  },
  {
    id: 'tavukci',
    name: 'Tavuk',
    role: 'Gıt-Gıt Ritim',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 50,
    baseCoinRate: 15,
    color: '#d97706',
    accent: '#fef3c7',
    steps: [0, 6, 10, 14],
    notes: [349.23, 392.0, 349.23, 440.0],
  },
  {
    id: 'pilavci',
    name: 'Pilav',
    role: 'Tane Shaker',
    element: 'plant',
    elements: ['plant', 'earth'],
    cost: 45,
    baseCoinRate: 14,
    color: '#fefce8',
    accent: '#facc15',
    steps: [1, 3, 5, 7, 9, 11, 13, 15],
    notes: [392.0, 392.0, 440.0, 392.0, 392.0, 440.0, 392.0, 523.25],
  },
  {
    id: 'etci',
    name: 'Et',
    role: 'Izgara Bas',
    element: 'fire',
    elements: ['fire', 'stone'],
    cost: 75,
    baseCoinRate: 19,
    color: '#991b1b',
    accent: '#f59e0b',
    steps: [0, 4, 8, 12],
    notes: [174.61, 174.61, 196.0, 146.83],
  },
  {
    id: 'corbaci',
    name: 'Çorba',
    role: 'Kaşık Blop',
    element: 'water',
    elements: ['water', 'fire'],
    cost: 60,
    baseCoinRate: 16,
    color: '#ea580c',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [349.23, 440.0, 392.0, 349.23],
  },
  {
    id: 'misirci',
    name: 'Patlamış Mısır',
    role: 'Pıt-Pat Ritim',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 55,
    baseCoinRate: 16,
    color: '#facc15',
    accent: '#dc2626',
    steps: [2, 8, 13],
    notes: [392.0, 523.25, 440.0],
  },
  {
    id: 'haspatates',
    name: 'Haşlanmış Patates',
    role: 'Yumuşak Tını',
    element: 'earth',
    elements: ['earth', 'water'],
    cost: 40,
    baseCoinRate: 14,
    color: '#ca8a04',
    accent: '#fef08a',
    steps: [0, 5, 10, 14],
    notes: [261.63, 293.66, 349.23, 293.66],
  },
  {
    id: 'magmadavul',
    name: 'Magma Davulu',
    role: 'Obsidyen Bas',
    element: 'stone',
    elements: ['stone', 'fire'],
    cost: 55,
    baseCoinRate: 16,
    color: '#292524',
    accent: '#f97316',
    steps: [0, 4, 8, 12],
    notes: [110.0, 110.0, 130.81, 98.0],
  },
  {
    id: 'korcalgi',
    name: 'Kor Çalgı',
    role: 'Alev Ksilofonu',
    element: 'fire',
    elements: ['fire', 'stone'],
    cost: 70,
    baseCoinRate: 18,
    color: '#ea580c',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [293.66, 349.23, 440.0, 349.23],
  },
  {
    id: 'kizilkanat',
    name: 'Kızıl Kanat',
    role: 'Lav Melodisi',
    element: 'air',
    elements: ['air', 'fire'],
    cost: 85,
    baseCoinRate: 21,
    color: '#dc2626',
    accent: '#fef08a',
    steps: [0, 3, 6, 11, 14],
    notes: [329.63, 392.0, 440.0, 523.25, 440.0],
  },
  {
    id: 'kulperisi',
    name: 'Kül Perisi',
    role: 'Köz Korosu',
    element: 'fire',
    elements: ['fire', 'air'],
    cost: 95,
    baseCoinRate: 24,
    color: '#7c2d12',
    accent: '#fb923c',
    steps: [1, 5, 9, 13],
    notes: [440.0, 523.25, 587.33, 440.0],
  },
  {
    id: 'lavkral',
    name: 'Alev Şeytanı',
    role: 'Cehennem Borusu',
    element: 'fire',
    elements: ['fire', 'earth'],
    cost: 140,
    baseCoinRate: 30,
    color: '#991b1b',
    accent: '#facc15',
    steps: [0, 8, 12],
    notes: [146.83, 196.0, 220.0],
  },
  {
    id: 'zakkumagaci',
    name: 'Zakkum Ağacı',
    role: 'Dikenli Çalı Ritim',
    element: 'plant',
    elements: ['plant', 'fire'],
    cost: 65,
    baseCoinRate: 18,
    color: '#14532d',
    accent: '#fb7185',
    steps: [0, 4, 8, 12],
    notes: [220.0, 261.63, 293.66, 261.63],
  },
  {
    id: 'lavcanavari',
    name: 'Lav',
    role: 'Erimiş Bas',
    element: 'fire',
    elements: ['fire', 'stone'],
    cost: 80,
    baseCoinRate: 21,
    color: '#ea580c',
    accent: '#fde047',
    steps: [0, 6, 10, 14],
    notes: [130.81, 146.83, 164.81, 130.81],
  },
  {
    id: 'kaynarsu',
    name: 'Kaynar Su',
    role: 'Buharlı Fokurtu',
    element: 'water',
    elements: ['water', 'fire'],
    cost: 90,
    baseCoinRate: 23,
    color: '#0ea5e9',
    accent: '#e2e8f0',
    steps: [2, 5, 9, 13],
    notes: [349.23, 392.0, 440.0, 523.25],
  },
  {
    id: 'kulcanavari',
    name: 'Kül',
    role: 'Köz Rüzgarı',
    element: 'air',
    elements: ['air', 'fire'],
    cost: 75,
    baseCoinRate: 20,
    color: '#64748b',
    accent: '#fb923c',
    steps: [1, 7, 11, 15],
    notes: [392.0, 440.0, 523.25, 440.0],
  },
  {
    id: 'yecuc',
    name: 'Yecüc',
    role: 'Kızıl Tam-Tam',
    element: 'earth',
    elements: ['earth', 'fire'],
    cost: 85,
    baseCoinRate: 22,
    color: '#b91c1c',
    accent: '#fde047',
    steps: [0, 3, 8, 11],
    notes: [164.81, 196.0, 164.81, 220.0],
  },
  {
    id: 'mecuc',
    name: 'Mecüc',
    role: 'Gölge Ritim',
    element: 'stone',
    elements: ['stone', 'fire'],
    cost: 90,
    baseCoinRate: 23,
    color: '#7f1d1d',
    accent: '#fb923c',
    steps: [2, 6, 10, 14],
    notes: [196.0, 220.0, 246.94, 196.0],
  },
  {
    id: 'azrail',
    name: 'Azrail',
    role: 'Büyük Çan',
    element: 'air',
    elements: ['air', 'fire'],
    cost: 135,
    baseCoinRate: 30,
    color: '#1e293b',
    accent: '#facc15',
    steps: [0, 8],
    notes: [146.83, 220.0],
  },
  {
    id: 'hacisareti',
    name: 'Haç İşareti',
    role: 'Altın Çan Tınısı',
    element: 'fire',
    elements: ['fire', 'water'],
    cost: 150,
    baseCoinRate: 34,
    color: '#facc15',
    accent: '#dc2626',
    steps: [1, 5, 9, 13],
    notes: [523.25, 659.25, 587.33, 440.0],
  },
  {
    id: 'melekcan',
    name: 'Melek Çanı',
    role: 'Gök Çanı',
    element: 'air',
    elements: ['air', 'water'],
    cost: 60,
    baseCoinRate: 18,
    color: '#fef9c3',
    accent: '#facc15',
    steps: [0, 4, 8, 12],
    notes: [523.25, 659.25, 783.99, 659.25],
  },
  {
    id: 'bulutarp',
    name: 'Bulut Arpı',
    role: 'Yumuşak Arp',
    element: 'air',
    elements: ['air', 'plant'],
    cost: 75,
    baseCoinRate: 21,
    color: '#ffffff',
    accent: '#38bdf8',
    steps: [2, 6, 10, 14],
    notes: [392.0, 493.88, 587.33, 783.99],
  },
  {
    id: 'nurflut',
    name: 'Nur Flütü',
    role: 'Işık Flütü',
    element: 'air',
    elements: ['air', 'cold'],
    cost: 85,
    baseCoinRate: 23,
    color: '#fde047',
    accent: '#bae6fd',
    steps: [1, 5, 9, 13],
    notes: [587.33, 659.25, 783.99, 880.0],
  },
  {
    id: 'gokkusagi',
    name: 'Gökkuşağı',
    role: 'Renkli Ksilofon',
    element: 'water',
    elements: ['water', 'plant'],
    cost: 95,
    baseCoinRate: 25,
    color: '#f472b6',
    accent: '#38bdf8',
    steps: [0, 3, 6, 11, 14],
    notes: [523.25, 587.33, 659.25, 783.99, 659.25],
  },
  {
    id: 'yildizkorosu',
    name: 'Yıldız Korosu',
    role: 'Melek Korosu',
    element: 'air',
    elements: ['air', 'earth'],
    cost: 140,
    baseCoinRate: 32,
    color: '#facc15',
    accent: '#ffffff',
    steps: [0, 8, 12],
    notes: [261.63, 329.63, 392.0],
  },
  {
    id: 'cebrail',
    name: 'Cebrail',
    role: 'Beyaz Kanatlı Arp',
    element: 'air',
    elements: ['air', 'water'],
    cost: 150,
    baseCoinRate: 34,
    color: '#ffffff',
    accent: '#38bdf8',
    steps: [0, 4, 8, 12],
    notes: [523.25, 659.25, 783.99, 1046.5],
  },
  {
    id: 'mikail',
    name: 'Mikail',
    role: 'Bulut & Yağmur Flütü',
    element: 'water',
    elements: ['water', 'air'],
    cost: 155,
    baseCoinRate: 35,
    color: '#38bdf8',
    accent: '#fde047',
    steps: [2, 6, 10, 14],
    notes: [440.0, 523.25, 659.25, 587.33],
  },
  {
    id: 'israfil',
    name: 'İsrafil',
    role: 'Altın Sûr Borusu',
    element: 'air',
    elements: ['air', 'earth'],
    cost: 165,
    baseCoinRate: 38,
    color: '#facc15',
    accent: '#fef9c3',
    steps: [0, 6, 12],
    notes: [293.66, 392.0, 587.33],
  },
  {
    id: 'meyki',
    name: 'Meyki',
    role: 'Plazma Sentez',
    element: 'plasma',
    elements: ['plasma', 'shadow'],
    cost: 70,
    baseCoinRate: 20,
    color: '#c084fc',
    accent: '#22d3ee',
    steps: [0, 3, 6, 10, 14],
    notes: [329.63, 392.0, 493.88, 392.0, 293.66],
  },
  {
    id: 'yoreek',
    name: 'Yoreek',
    role: 'Kristal Bas',
    element: 'plasma',
    elements: ['plasma', 'mech'],
    cost: 85,
    baseCoinRate: 24,
    color: '#22d3ee',
    accent: '#a855f7',
    steps: [0, 4, 8, 12],
    notes: [130.81, 164.81, 146.83, 196.0],
  },
  {
    id: 'gaddzooks',
    name: 'Gaddzooks',
    role: 'Mekanik Davul',
    element: 'shadow',
    elements: ['shadow', 'crystal'],
    cost: 95,
    baseCoinRate: 26,
    color: '#4c1d95',
    accent: '#f472b6',
    steps: [0, 2, 6, 8, 12, 14],
    notes: [110.0, 146.83, 110.0, 164.81, 110.0, 130.81],
  },
  {
    id: 'blarret',
    name: 'Blarret',
    role: 'Neon Flüt',
    element: 'mech',
    elements: ['mech', 'poison'],
    cost: 110,
    baseCoinRate: 29,
    color: '#4ade80',
    accent: '#f472b6',
    steps: [1, 5, 9, 13],
    notes: [440.0, 523.25, 659.25, 587.33],
  },
  {
    id: 'augular',
    name: 'Augular',
    role: 'Cam Çanlar',
    element: 'crystal',
    elements: ['crystal', 'poison'],
    cost: 135,
    baseCoinRate: 34,
    color: '#f472b6',
    accent: '#22d3ee',
    steps: [2, 6, 10, 14],
    notes: [587.33, 783.99, 659.25, 523.25],
  },
];

interface DecoShopItem {
  id: string;
  name: string;
  cost: number;
  desc: string;
  xPct: number;
  yPct: number;
}

const DECO_SHOP_ITEMS: DecoShopItem[] = [
  { id: 'cicekYolu', name: 'Çiçekli Taş', cost: 35, desc: 'Adanı renkli çiçekli taşlarla süsler.', xPct: 34, yPct: 70 },
  { id: 'muzikFeneri', name: 'Müzik Feneri', cost: 50, desc: 'Parlayan 3D fener ekler.', xPct: 62, yPct: 72 },
  { id: 'kristalKule', name: 'Kristal Kule', cost: 65, desc: 'Işıltılı mavi kristal kule.', xPct: 16, yPct: 60 },
  { id: 'altinSahnem', name: 'Altın Nota', cost: 90, desc: 'Büyük altın nota heykeli.', xPct: 84, yPct: 58 },
];

function decoSvg(id: string, size = 44): string {
  switch (id) {
    case 'cicekYolu':
      return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="30" cy="44" rx="22" ry="9" fill="#9ca3af" stroke="#374151" stroke-width="2.4"/>
        <circle cx="18" cy="30" r="8" fill="#f43f5e"/><circle cx="18" cy="30" r="3.2" fill="#fde047"/>
        <circle cx="32" cy="22" r="9" fill="#ec4899"/><circle cx="32" cy="22" r="3.4" fill="#fef08a"/>
        <circle cx="44" cy="32" r="7.5" fill="#fb923c"/><circle cx="44" cy="32" r="3" fill="#fff"/>
      </svg>`;
    case 'muzikFeneri':
      return `<svg viewBox="0 0 60 64" width="${size}" height="${size}" aria-hidden="true">
        <rect x="27" y="28" width="6" height="30" rx="2" fill="#78350f"/>
        <circle cx="30" cy="22" r="14" fill="#fef08a" opacity="0.45"/>
        <rect x="20" y="14" width="20" height="18" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2.4"/>
        <polygon points="16,14 30,4 44,14" fill="#b45309" stroke="#451a03" stroke-width="2"/>
      </svg>`;
    case 'kristalKule':
      return `<svg viewBox="0 0 60 64" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="30,6 44,32 38,56 22,56 16,32" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="30,6 36,32 30,54 24,32" fill="#bae6fd" opacity="0.8"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 60 64" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="30" cy="54" rx="18" ry="6" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <path d="M26 44 V14 L46 9 V36" fill="none" stroke="#facc15" stroke-width="5.5" stroke-linejoin="round"/>
        <circle cx="21" cy="44" r="7" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
        <circle cx="41" cy="36" r="7" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>
      </svg>`;
  }
}

// Hand-crafted MSM castle evolving across ALL 20 levels (Lv.1 crooked hut -> Lv.20 dazzling palace!)
function castleSvg(size = 132, level = 1): string {
  const lv = Math.max(1, Math.min(20, Math.floor(level)));
  const palettes: Array<{ wall: string; wallDark: string; roof: string; roofDark: string; trim: string; win: string; glow: string }> = [
    { wall: '#785233', wallDark: '#4e3420', roof: '#5c4028', roofDark: '#2d1d10', trim: '#a8a29e', win: '#94a3b8', glow: 'rgba(0,0,0,0.34)' }, // 1
    { wall: '#8c6239', wallDark: '#5b3c22', roof: '#713f12', roofDark: '#422006', trim: '#a8a29e', win: '#fde68a', glow: 'rgba(0,0,0,0.34)' }, // 2
    { wall: '#9ca3af', wallDark: '#6b7280', roof: '#b45309', roofDark: '#78350f', trim: '#d6d3d1', win: '#fef08a', glow: 'rgba(0,0,0,0.34)' }, // 3
    { wall: '#a8a29e', wallDark: '#78716c', roof: '#c2410c', roofDark: '#7c2d12', trim: '#e7e5e4', win: '#fef08a', glow: 'rgba(0,0,0,0.34)' }, // 4
    { wall: '#cbd5e1', wallDark: '#64748b', roof: '#dc2626', roofDark: '#7f1d1d', trim: '#94a3b8', win: '#fef08a', glow: 'rgba(0,0,0,0.32)' }, // 5
    { wall: '#cbd5e1', wallDark: '#475569', roof: '#16a34a', roofDark: '#14532d', trim: '#e2e8f0', win: '#fef08a', glow: 'rgba(22,163,74,0.28)' }, // 6
    { wall: '#e2e8f0', wallDark: '#64748b', roof: '#2563eb', roofDark: '#1e3a8a', trim: '#f8fafc', win: '#fef08a', glow: 'rgba(37,99,235,0.3)' }, // 7
    { wall: '#e2e8f0', wallDark: '#64748b', roof: '#7c3aed', roofDark: '#4c1d95', trim: '#fde047', win: '#fef08a', glow: 'rgba(124,58,237,0.32)' }, // 8
    { wall: '#f1f5f9', wallDark: '#64748b', roof: '#db2777', roofDark: '#831843', trim: '#facc15', win: '#fef08a', glow: 'rgba(219,39,119,0.3)' }, // 9
    { wall: '#f1f5f9', wallDark: '#475569', roof: '#0284c7', roofDark: '#0c4a6e', trim: '#facc15', win: '#7dd3fc', glow: 'rgba(14,165,233,0.34)' }, // 10
    { wall: '#f8fafc', wallDark: '#94a3b8', roof: '#0d9488', roofDark: '#115e59', trim: '#facc15', win: '#fef08a', glow: 'rgba(20,184,166,0.36)' }, // 11
    { wall: '#f8fafc', wallDark: '#94a3b8', roof: '#d97706', roofDark: '#78350f', trim: '#fef08a', win: '#fde047', glow: 'rgba(245,158,11,0.38)' }, // 12
    { wall: '#fffbeb', wallDark: '#cbd5e1', roof: '#4f46e5', roofDark: '#1e1b4b', trim: '#facc15', win: '#38bdf8', glow: 'rgba(99,102,241,0.4)' }, // 13
    { wall: '#fffbeb', wallDark: '#fde68a', roof: '#e11d48', roofDark: '#881337', trim: '#facc15', win: '#fef08a', glow: 'rgba(244,63,94,0.4)' }, // 14
    { wall: '#ffffff', wallDark: '#cbd5e1', roof: '#0891b2', roofDark: '#083344', trim: '#facc15', win: '#67e8f9', glow: 'rgba(6,182,212,0.42)' }, // 15
    { wall: '#fefce8', wallDark: '#facc15', roof: '#9333ea', roofDark: '#3b0764', trim: '#ffffff', win: '#e879f9', glow: 'rgba(168,85,247,0.44)' }, // 16
    { wall: '#fef9c3', wallDark: '#eab308', roof: '#0ea5e9', roofDark: '#0c4a6e', trim: '#ffffff', win: '#7dd3fc', glow: 'rgba(56,189,248,0.45)' }, // 17
    { wall: '#fffbeb', wallDark: '#f59e0b', roof: '#ec4899', roofDark: '#831843', trim: '#fef08a', win: '#67e8f9', glow: 'rgba(244,114,182,0.48)' }, // 18
    { wall: '#fef9c3', wallDark: '#d97706', roof: '#22d3ee', roofDark: '#0e7490', trim: '#ffffff', win: '#fef08a', glow: 'rgba(250,204,21,0.5)' }, // 19
    { wall: '#ffffff', wallDark: '#fef08a', roof: '#facc15', roofDark: '#a16207', trim: '#22d3ee', win: '#e879f9', glow: 'rgba(250,204,21,0.62)' }, // 20
  ];
  const p = palettes[lv - 1];
  const stroke = lv >= 12 ? '#78350f' : '#1e293b';

  if (lv === 1) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="38" ry="8" fill="${p.glow}"/>
      <polygon points="24,106 28,56 90,52 96,106" fill="${p.wall}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="30" y1="70" x2="90" y2="67" stroke="${p.wallDark}" stroke-width="2.4"/>
      <line x1="28" y1="86" x2="92" y2="84" stroke="${p.wallDark}" stroke-width="2.4"/>
      <polygon points="14,60 58,30 104,54 94,62 22,64" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="66" y="44" width="18" height="9" rx="1" fill="#8b6343" stroke="${p.roofDark}" stroke-width="1.8" transform="rotate(-8 75 48)"/>
      <rect x="46" y="74" width="24" height="32" rx="2" fill="#3e2715" stroke="#1e1209" stroke-width="2.4"/>
      <rect x="33" y="66" width="10" height="10" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
    </svg>`;
  }

  if (lv === 2) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="40" ry="8" fill="${p.glow}"/>
      <rect x="24" y="50" width="72" height="56" rx="4" fill="${p.wall}" stroke="${stroke}" stroke-width="3"/>
      <polygon points="12,56 60,22 108,56" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="48" y="76" width="24" height="30" rx="3" fill="#451a03" stroke="#1e1209" stroke-width="2.4"/>
      <rect x="30" y="66" width="12" height="12" rx="2" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
      <rect x="78" y="66" width="12" height="12" rx="2" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
    </svg>`;
  }

  if (lv <= 4) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="42" ry="8.5" fill="${p.glow}"/>
      <rect x="${lv === 4 ? 76 : 74}" y="22" width="14" height="30" rx="2" fill="${p.wallDark}" stroke="${stroke}" stroke-width="2.6"/>
      ${lv === 4 ? `<circle cx="83" cy="14" r="5" fill="#e2e8f0" opacity="0.8"/>` : ''}
      <rect x="18" y="48" width="84" height="58" rx="5" fill="${p.wall}" stroke="${stroke}" stroke-width="3"/>
      <polygon points="8,54 60,18 112,54" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M45 106 V78 A15 15 0 0 1 75 78 V106 Z" fill="#78350f" stroke="${stroke}" stroke-width="2.6"/>
      <rect x="26" y="64" width="13" height="13" rx="3" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
      <rect x="81" y="64" width="13" height="13" rx="3" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
      <circle cx="60" cy="40" r="6.5" fill="${p.win}" stroke="${p.roofDark}" stroke-width="2"/>
    </svg>`;
  }

  // Levels 5..20: Progressive multi-tower castle -> grand citadel -> legendary diamond-gold palace!
  const sideTop = Math.max(16, 40 - (lv - 5) * 1.4);
  const keepTop = Math.max(12, 30 - (lv - 5) * 1.1);
  const keepW = lv >= 12 ? 48 : 44;
  const keepX = 60 - keepW / 2;
  const roofPeakSide = Math.max(2, sideTop - 22);
  const roofPeakKeep = Math.max(1, keepTop - 20);
  const hasBanners = lv >= 8;
  const hasTurrets = lv >= 10;
  const hasDome = lv >= 14;
  const hasOrbs = lv >= 16;
  const hasHalo = lv >= 19;

  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
    ${hasHalo ? `<circle cx="60" cy="54" r="54" fill="${p.glow}" opacity="0.55"/>` : ''}
    <ellipse cx="60" cy="110" rx="${Math.min(52, 44 + Math.floor(lv / 3))}" ry="9" fill="${p.glow}"/>
    ${hasOrbs ? `<circle cx="14" cy="14" r="4" fill="#67e8f9" stroke="#fff" stroke-width="1.4"/><circle cx="106" cy="14" r="4" fill="#f0abfc" stroke="#fff" stroke-width="1.4"/>` : ''}
    ${hasTurrets ? `<rect x="2" y="${sideTop + 8}" width="10" height="${108 - (sideTop + 8)}" rx="3" fill="${p.wallDark}" stroke="${stroke}" stroke-width="2"/><rect x="108" y="${sideTop + 8}" width="10" height="${108 - (sideTop + 8)}" rx="3" fill="${p.wallDark}" stroke="${stroke}" stroke-width="2"/>` : ''}
    <rect x="14" y="54" width="92" height="54" rx="5" fill="${p.wall}" stroke="${stroke}" stroke-width="2.8"/>
    <rect x="8" y="${sideTop}" width="22" height="${108 - sideTop}" rx="4" fill="${p.wallDark}" stroke="${stroke}" stroke-width="2.8"/>
    <rect x="90" y="${sideTop}" width="22" height="${108 - sideTop}" rx="4" fill="${p.wallDark}" stroke="${stroke}" stroke-width="2.8"/>
    <rect x="${keepX}" y="${keepTop}" width="${keepW}" height="${108 - keepTop}" rx="5" fill="${p.wall}" stroke="${stroke}" stroke-width="3"/>
    <polygon points="4,${sideTop + 2} 19,${roofPeakSide} 34,${sideTop + 2}" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="86,${sideTop + 2} 101,${roofPeakSide} 116,${sideTop + 2}" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="2.5" stroke-linejoin="round"/>
    ${
      hasDome
        ? `<path d="M${keepX - 4} ${keepTop + 4} Q60 ${roofPeakKeep - 8} ${keepX + keepW + 4} ${keepTop + 4} Z" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="2.8" stroke-linejoin="round"/>
           <polygon points="60,${Math.max(1, roofPeakKeep - 6)} 66,${Math.max(8, roofPeakKeep + 4)} 60,${Math.max(15, roofPeakKeep + 14)} 54,${Math.max(8, roofPeakKeep + 4)}" fill="#f43f5e" stroke="#881337" stroke-width="1.6"/>`
        : `<polygon points="${keepX - 6},${keepTop + 4} 60,${roofPeakKeep} ${keepX + keepW + 6},${keepTop + 4}" fill="${p.roof}" stroke="${p.roofDark}" stroke-width="2.8" stroke-linejoin="round"/>`
    }
    ${lv >= 7 ? `<rect x="30" y="46" width="60" height="5" rx="2" fill="${p.trim}" stroke="${stroke}" stroke-width="1.5"/>` : ''}
    <path d="M44 108 V78 A16 16 0 0 1 76 78 V108 Z" fill="${lv >= 12 ? '#d97706' : '#78350f'}" stroke="${stroke}" stroke-width="2.8"/>
    <circle cx="53" cy="90" r="2.2" fill="#fef08a"/><circle cx="67" cy="90" r="2.2" fill="#fef08a"/>
    <rect x="14" y="${sideTop + 14}" width="10" height="14" rx="5" fill="${p.win}" stroke="${stroke}" stroke-width="1.8"/>
    <rect x="96" y="${sideTop + 14}" width="10" height="14" rx="5" fill="${p.win}" stroke="${stroke}" stroke-width="1.8"/>
    <circle cx="60" cy="${keepTop + 20}" r="${lv >= 13 ? 9 : 7.5}" fill="${p.win}" stroke="${p.trim}" stroke-width="2.4"/>
    ${hasBanners ? `<path d="M19 ${roofPeakSide} L31 ${roofPeakSide + 4} L19 ${roofPeakSide + 9} Z" fill="${p.trim}" stroke="${stroke}" stroke-width="1.4"/><path d="M101 ${roofPeakSide} L89 ${roofPeakSide + 4} L101 ${roofPeakSide + 9} Z" fill="${p.trim}" stroke="${stroke}" stroke-width="1.4"/>` : ''}
    ${lv === 20 ? `<circle cx="38" cy="10" r="3" fill="#fef08a"/><circle cx="82" cy="10" r="3" fill="#fef08a"/><circle cx="60" cy="4" r="3.5" fill="#fff"/>` : ''}
  </svg>`;
}

// Max-quality hand-crafted 3D miniature island emblem SVGs for the Map modal (zero Unicode emojis!)
function islandMapLogoSvg(isl: IslandDef, size = 86): string {
  const landmark = (() => {
    switch (isl.id) {
      case 'plant':
        return `<rect x="27" y="29" width="5" height="14" rx="2" fill="#78350f"/><circle cx="29.5" cy="24" r="10" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
                <rect x="50" y="31" width="4.5" height="12" rx="2" fill="#78350f"/><circle cx="52.5" cy="27" r="8" fill="#4ade80" stroke="#14532d" stroke-width="1.8"/>`;
      case 'cold':
        return `<polygon points="24,42 33,14 42,42" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="44,44 54,20 63,44" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8" stroke-linejoin="round"/>`;
      case 'air':
        return `<ellipse cx="32" cy="28" rx="14" ry="8" fill="#fff" stroke="#a78bfa" stroke-width="2"/>
                <ellipse cx="52" cy="24" rx="11" ry="6.5" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>`;
      case 'earth':
        return `<polygon points="18,44 29,18 44,24 50,44" fill="#a8a29e" stroke="#44403c" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="44,44 52,22 65,44" fill="#b45309" stroke="#451a03" stroke-width="1.8" stroke-linejoin="round"/>`;
      case 'water':
        return `<path d="M22 38 Q32 16 42 38 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
                <path d="M44 40 Q52 22 62 40 Z" fill="#67e8f9" stroke="#0e7490" stroke-width="1.8"/>
                <circle cx="42" cy="20" r="4" fill="#e0f2fe"/>`;
      case 'fire':
        return `<polygon points="22,44 42,10 62,44" fill="#7c2d12" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M35 22 Q42 8 49 22 Z" fill="#f97316"/>
                <path d="M38 19 Q42 12 46 19 Z" fill="#fde047"/>`;
      case 'gold':
        return `<path d="M24 38 L22 18 L34 28 L42 12 L50 28 L62 18 L60 38 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="42" cy="24" r="3" fill="#fff"/>`;
      case 'sugabush':
        return `<rect x="27" y="30" width="5" height="14" rx="2" fill="#78350f"/><circle cx="29.5" cy="24" r="10" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
                <rect x="52" y="28" width="4" height="16" rx="2" fill="#fff" stroke="#be185d" stroke-width="1.4"/><circle cx="54" cy="22" r="8" fill="#ec4899" stroke="#831843" stroke-width="1.8"/>`;
      case 'ethereal':
        return `<polygon points="42,10 54,28 48,44 36,44 30,28" fill="#d946ef" stroke="#f0abfc" stroke-width="2" stroke-linejoin="round"/>
                <ellipse cx="42" cy="28" rx="24" ry="6.5" fill="none" stroke="#22d3ee" stroke-width="2.4" transform="rotate(-16 42 28)"/>`;
      case 'amber':
        return `<polygon points="34,12 46,28 41,44 27,44 22,28" fill="#f59e0b" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 20 C44 12 52 10 58 12 C56 20 49 24 40 20 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.6"/>`;
      case 'choir':
        return `<rect x="22" y="20" width="12" height="24" rx="2" fill="#f8fafc" stroke="#a16207" stroke-width="1.8"/>
                <rect x="50" y="20" width="12" height="24" rx="2" fill="#f8fafc" stroke="#a16207" stroke-width="1.8"/>
                <rect x="19" y="16" width="18" height="5" rx="2" fill="#facc15"/><rect x="47" y="16" width="18" height="5" rx="2" fill="#facc15"/>
                <circle cx="42" cy="14" r="4" fill="#fde047"/>`;
      case 'firehaven':
        return `<path d="M18 44 Q22 14 42 12 Q62 14 66 44 Z" fill="#9a3412" stroke="#450a0a" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 44 Q32 24 42 22 Q52 24 54 44 Z" fill="#f97316"/>
                <path d="M36 44 Q42 26 48 44 Z" fill="#fef08a"/>
                <circle cx="24" cy="20" r="3" fill="#fde047"/>
                <circle cx="60" cy="18" r="2.6" fill="#fb923c"/>`;
      case 'fireoasis':
        return `<path d="M16 44 A26 26 0 0 1 68 44" fill="rgba(103,232,249,0.28)" stroke="#e0f2fe" stroke-width="2.4"/>
                <path d="M28 44 Q30 22 42 22 Q54 22 56 44 Z" fill="#fb7185" stroke="#881337" stroke-width="1.8"/>
                <circle cx="42" cy="18" r="5" fill="#67e8f9" stroke="#e0f2fe" stroke-width="1.6"/>`;
      case 'storm':
        return `<path d="M22 32 A10 10 0 0 1 34 22 A12 12 0 0 1 56 24 A9 9 0 0 1 60 36 H22 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.8"/>
                <polygon points="44,30 34,42 41,42 36,52 50,38 43,38" fill="#fde047" stroke="#ca8a04" stroke-width="1.4" stroke-linejoin="round"/>`;
      case 'kocaev':
        return `<rect x="52" y="12" width="8" height="16" rx="1.5" fill="#9a3412" stroke="#451a03" stroke-width="1.4"/>
                <circle cx="56" cy="8" r="3" fill="#fff" opacity="0.82"/>
                <rect x="20" y="28" width="44" height="22" rx="2" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
                <polygon points="14,30 42,10 70,30" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
                <rect x="37" y="36" width="10" height="14" rx="2" fill="#92400e" stroke="#451a03" stroke-width="1.4"/>
                <rect x="25" y="33" width="8" height="8" rx="1.2" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
                <rect x="51" y="33" width="8" height="8" rx="1.2" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>`;
      case 'maden':
        return `<path d="M18 50 V28 Q42 12 66 28 V50" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
                <rect x="24" y="26" width="36" height="24" rx="4" fill="#0f172a"/>
                <circle cx="42" cy="24" r="4.5" fill="#fde047" stroke="#a16207" stroke-width="1.4"/>
                <polygon points="42,32 52,42 42,50 32,42" fill="#22d3ee" stroke="#cffafe" stroke-width="1.4"/>`;
      case 'tarihi':
        return `<circle cx="58" cy="20" r="8" fill="#fef08a" opacity="0.88"/>
                <polygon points="14,50 38,14 62,50" fill="#eab308" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="38,14 48,50 62,50" fill="#b45309" opacity="0.55"/>
                <rect x="58" y="28" width="9" height="22" rx="1.5" fill="#f1f5f9" stroke="#78350f" stroke-width="1.4"/>`;
      case 'yemek':
        return `<path d="M24 34 H60 L54 50 H30 Z" fill="#d97706" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M20 34 Q24 18 42 18 Q60 18 64 34 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
                <circle cx="42" cy="14" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.4"/>
                <circle cx="32" cy="26" r="2.2" fill="#fde047"/>
                <circle cx="52" cy="26" r="2.2" fill="#38bdf8"/>`;
      case 'cehennem':
        return `<polygon points="14,50 28,16 42,50" fill="#dc2626" stroke="#450a0a" stroke-width="2" stroke-linejoin="round"/>
                <polygon points="40,50 54,18 68,50" fill="#991b1b" stroke="#450a0a" stroke-width="2" stroke-linejoin="round"/>
                <path d="M24 22 Q28 10 32 22 Z" fill="#fde047"/>
                <path d="M50 24 Q54 12 58 24 Z" fill="#f97316"/>
                <path d="M28 48 Q42 36 56 48" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>`;
      case 'cennet':
        return `<ellipse cx="42" cy="18" rx="14" ry="4" fill="none" stroke="#facc15" stroke-width="3"/>
                <path d="M22 48 V28 A20 20 0 0 1 62 28 V48" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="24" cy="40" r="8" fill="#ffffff" opacity="0.9"/>
                <circle cx="60" cy="40" r="8" fill="#ffffff" opacity="0.9"/>`;
      case 'eterikatolye':
        return `<polygon points="42,10 56,30 42,46 28,30" fill="#22d3ee" stroke="#ecfeff" stroke-width="2"/>
                <circle cx="24" cy="36" r="8" fill="none" stroke="#f472b6" stroke-width="3" stroke-dasharray="4 3"/>
                <circle cx="60" cy="36" r="8" fill="none" stroke="#4ade80" stroke-width="3" stroke-dasharray="4 3"/>
                <circle cx="42" cy="28" r="4" fill="#fde047"/>`;
    }
  })();
  return `<svg viewBox="0 0 84 72" width="${size}" height="${Math.round(size * 0.86)}" aria-hidden="true">
    <rect x="2" y="2" width="80" height="68" rx="18" fill="${isl.skyTop}" stroke="${isl.accent}" stroke-width="2.6"/>
    <ellipse cx="42" cy="26" rx="32" ry="18" fill="${isl.skyBottom}" opacity="0.52"/>
    <ellipse cx="42" cy="54" rx="30" ry="10" fill="${isl.grassSide}"/>
    <path d="M12 48 L22 62 Q42 70 62 62 L72 48 Z" fill="${isl.grassSide}" opacity="0.92"/>
    <ellipse cx="42" cy="45" rx="31" ry="11" fill="${isl.grassTop}" stroke="rgba(255,255,255,0.72)" stroke-width="2"/>
    ${landmark}
  </svg>`;
}

function breedingSvg(size = 96): string {
  return `<svg viewBox="0 0 116 106" width="${size}" height="${size}" aria-hidden="true">
    <defs>
      <radialGradient id="fmBreedGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#f9a8d4"/>
        <stop offset="55%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#9d174d"/>
      </radialGradient>
      <linearGradient id="fmWoodGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#78350f"/>
        <stop offset="50%" stop-color="#b45309"/>
        <stop offset="100%" stop-color="#6b2e0e"/>
      </linearGradient>
    </defs>
    <!-- Soft ground shadow -->
    <ellipse cx="58" cy="95" rx="44" ry="8.5" fill="rgba(0,0,0,0.34)"/>
    <!-- Stone & timber arched foundation legs -->
    <path d="M22 92 L28 52 L40 52 L36 92 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M94 92 L88 52 L76 52 L80 92 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="18" y="84" width="22" height="10" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2.4"/>
    <rect x="76" y="84" width="22" height="10" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2.4"/>
    <!-- Organic curved twin drainage pipes leading from upper bowls into center chamber -->
    <path d="M24 34 C24 52 44 54 50 64" fill="none" stroke="url(#fmWoodGrad)" stroke-width="11" stroke-linecap="round"/>
    <path d="M24 34 C24 52 44 54 50 64" fill="none" stroke="#3b1d0a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M92 34 C92 52 72 54 66 64" fill="none" stroke="url(#fmWoodGrad)" stroke-width="11" stroke-linecap="round"/>
    <path d="M92 34 C92 52 72 54 66 64" fill="none" stroke="#3b1d0a" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Central rustic wooden arch beam & mossy vines -->
    <path d="M18 46 Q58 20 98 46" fill="none" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
    <path d="M22 44 Q38 30 58 28 Q78 30 94 44" fill="none" stroke="#22c55e" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round"/>
    <!-- Left & Right MSM parent bowl seats -->
    <ellipse cx="24" cy="30" rx="18" ry="10" fill="#b45309" stroke="#3b1d0a" stroke-width="2.8"/>
    <ellipse cx="24" cy="28" rx="13" ry="6.2" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
    <circle cx="24" cy="27" r="4" fill="#38bdf8" opacity="0.85"/>
    <ellipse cx="92" cy="30" rx="18" ry="10" fill="#b45309" stroke="#3b1d0a" stroke-width="2.8"/>
    <ellipse cx="92" cy="28" rx="13" ry="6.2" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
    <circle cx="92" cy="27" r="4" fill="#a855f7" opacity="0.85"/>
    <!-- Central glowing heart-shaped mixing vessel -->
    <circle cx="58" cy="66" r="21" fill="#475569" stroke="#1e293b" stroke-width="3"/>
    <circle cx="58" cy="66" r="16.5" fill="url(#fmBreedGlow)" stroke="#881337" stroke-width="2.2"/>
    <path d="M58 76 C47 68 46 57 52.5 57 C55.5 57 58 60 58 60 C58 60 60.5 57 63.5 57 C70 57 69 68 58 76 Z" fill="#fff1f2" stroke="#9f1239" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Bubbling magical sparks -->
    <circle cx="51" cy="54" r="2.6" fill="#fef08a"/>
    <circle cx="66" cy="52" r="2" fill="#67e8f9"/>
    <circle cx="58" cy="18" r="5" fill="#f43f5e" stroke="#881337" stroke-width="2"/>
    <line x1="58" y1="23" x2="58" y2="44" stroke="#78350f" stroke-width="2.4"/>
    <!-- Egg output chute -->
    <rect x="49" y="83" width="18" height="11" rx="4" fill="#92400e" stroke="#3b1d0a" stroke-width="2.4"/>
    <ellipse cx="58" cy="89" rx="5.5" ry="3.2" fill="#fef3c7"/>
  </svg>`;
}

function nurserySvg(size = 94, hasEgg = false): string {
  return `<svg viewBox="0 0 112 110" width="${size}" height="${size}" aria-hidden="true">
    <defs>
      <linearGradient id="fmLampBeam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="fmEggGlow" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fdf2f8"/>
        <stop offset="45%" stop-color="#f472b6"/>
        <stop offset="100%" stop-color="#9d174d"/>
      </radialGradient>
    </defs>
    <!-- Soft ground shadow -->
    <ellipse cx="54" cy="98" rx="41" ry="8.5" fill="rgba(0,0,0,0.32)"/>
    <!-- Overhead warming lamp mechanical wooden arm (iconic MSM Nursery!) -->
    <path d="M84 72 L94 34 Q95 14 74 14 L54 14" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M84 72 L94 34 Q95 14 74 14 L54 14" fill="none" stroke="#3b1d0a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Warm light cone shining onto the nest -->
    <polygon points="44,30 64,30 78,66 30,66" fill="url(#fmLampBeam)"/>
    <!-- Overhead heating lamp shade & glowing bulb -->
    <path d="M38 30 C38 16 70 16 70 30 Z" fill="#b45309" stroke="#3b1d0a" stroke-width="2.6"/>
    <ellipse cx="54" cy="30" rx="16" ry="4.5" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="54" cy="31" r="5" fill="#fffbeb"/>
    <!-- Wooden tripod legs -->
    <path d="M26 70 L18 96 M82 70 L90 96 M54 74 L54 96" stroke="#78350f" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M26 70 L18 96 M82 70 L90 96 M54 74 L54 96" stroke="#3b1d0a" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Carved circular timber platform -->
    <rect x="18" y="62" width="72" height="20" rx="9" fill="#b45309" stroke="#3b1d0a" stroke-width="2.8"/>
    <line x1="22" y1="69" x2="86" y2="69" stroke="#78350f" stroke-width="2.2"/>
    <line x1="22" y1="76" x2="86" y2="76" stroke="#78350f" stroke-width="2.2"/>
    <!-- Thick woven twig & golden straw nest rim -->
    <ellipse cx="54" cy="60" rx="36" ry="14" fill="#d97706" stroke="#451a03" stroke-width="2.8"/>
    <ellipse cx="54" cy="59" rx="28" ry="10.5" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
    <path d="M26 59 Q38 66 54 63 Q70 66 82 59" fill="none" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Cozy heart badge on front plank -->
    <path d="M54 84 C43 76 42 66 49 66 C51.5 66 54 69 54 69 C54 69 56.5 66 59 66 C66 66 65 76 54 84 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="49.5" cy="70" rx="2.2" ry="1.4" fill="#fecdd3" opacity="0.88"/>
    ${
      hasEgg
        ? `<path d="M54 32 C65 32 70 46 70 55 C70 63 63 67 54 67 C45 67 38 63 38 55 C38 46 43 32 54 32 Z" fill="url(#fmEggGlow)" stroke="#831843" stroke-width="2.6"/>
           <circle cx="48" cy="45" r="4.2" fill="#fef08a"/>
           <circle cx="60" cy="53" r="3.2" fill="#fff" opacity="0.78"/>
           <circle cx="44" cy="36" r="2.2" fill="#fef08a"/>
           <circle cx="66" cy="38" r="2" fill="#67e8f9"/>`
        : `<path d="M36 59 Q54 47 72 59" fill="none" stroke="#a16207" stroke-width="2.6" stroke-linecap="round"/>
           <path d="M40 60 Q54 53 68 60" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>`
    }
  </svg>`;
}

function bakerySvg(size = 64): string {
  return `<svg viewBox="0 0 76 74" width="${size}" height="${size}" aria-hidden="true">
    <ellipse cx="38" cy="66" rx="26" ry="6" fill="rgba(0,0,0,0.25)"/>
    <rect x="46" y="14" width="12" height="22" rx="2" fill="#78716c" stroke="#292524" stroke-width="2.2"/>
    <circle cx="52" cy="9" r="5" fill="#e2e8f0" opacity="0.85"/>
    <path d="M16 64 V38 A22 22 0 0 1 60 38 V64 Z" fill="#d97706" stroke="#451a03" stroke-width="2.8"/>
    <path d="M18 46 Q38 30 58 46" fill="none" stroke="#fde68a" stroke-width="3" opacity="0.8"/>
    <path d="M26 64 V50 A12 12 0 0 1 50 50 V64 Z" fill="#7f1d1d" stroke="#451a03" stroke-width="2.4"/>
    <ellipse cx="38" cy="59" rx="9" ry="4" fill="#fb923c"/>
    <circle cx="38" cy="57" r="3.5" fill="#fef08a"/>
  </svg>`;
}

function cartIconSvg(size = 15): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M3 4h2.5l2.2 10.5h9.8l2-7.5H6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19" r="1.8" fill="currentColor"/><circle cx="16.5" cy="19" r="1.8" fill="currentColor"/></svg>`;
}

function mapIconSvg(size = 15): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><polygon points="3,6 9,4 15,6 21,4 21,18 15,20 9,18 3,20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="1.8"/></svg>`;
}

function bookIconSvg(size = 15): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v17H6.5A2.5 2.5 0 0 0 4 22.5V5.5Z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M8 7h7M8 11h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

// Cute hand-crafted pink piggy bank SVG (zero Unicode emojis!)
function piggyBankSvg(size = 34): string {
  return `<svg viewBox="0 0 64 56" width="${size}" height="${Math.round(size * 0.875)}" aria-hidden="true">
    <circle cx="32" cy="10" r="7" fill="#facc15" stroke="#92400e" stroke-width="2.2"/>
    <path d="M18 20 L14 10 L25 16 Z" fill="#f472b6" stroke="#831843" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="20" y="42" width="7" height="10" rx="3" fill="#ec4899" stroke="#831843" stroke-width="2.2"/>
    <rect x="38" y="42" width="7" height="10" rx="3" fill="#ec4899" stroke="#831843" stroke-width="2.2"/>
    <ellipse cx="32" cy="30" rx="22" ry="16" fill="#f9a8d4" stroke="#831843" stroke-width="2.8"/>
    <rect x="26" y="16" width="12" height="4" rx="2" fill="#451a03"/>
    <ellipse cx="52" cy="32" rx="7" ry="5.5" fill="#f472b6" stroke="#831843" stroke-width="2.4"/>
    <circle cx="50" cy="31" r="1.4" fill="#831843"/><circle cx="54" cy="31" r="1.4" fill="#831843"/>
    <circle cx="42" cy="24" r="2.8" fill="#0f172a"/><circle cx="41.2" cy="23.2" r="1" fill="#fff"/>
    <path d="M11 28 C5 26 5 35 11 33" fill="none" stroke="#831843" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
}

// Each island has its own completely unique song (different rhythm steps AND melodies!)
const ISLAND_SONGS: Record<IslandId, Record<string, { steps: number[]; notes: number[] }>> = {
  // Bitki Adası — Sunny happy C-major adventure song (112 BPM)
  plant: {
    davulcu: { steps: [0, 3, 6, 8, 11, 14], notes: [130, 175, 130, 130, 195, 155] },
    titi: { steps: [0, 4, 8, 12], notes: [130.81, 164.81, 196.0, 146.83] },
    singir: { steps: [2, 6, 10, 14], notes: [1046.5, 1318.5, 1174.66, 1567.98] },
    borulu: { steps: [0, 5, 8, 12], notes: [196.0, 261.63, 220.0, 196.0] },
    piyanos: {
      steps: [1, 3, 5, 7, 9, 11, 13, 15],
      notes: [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 440.0, 523.25],
    },
    citcit: { steps: [4, 12, 15], notes: [320, 320, 420] },
    firtina: { steps: [0, 8], notes: [261.63, 293.66] },
    kralkorosu: { steps: [0, 8], notes: [392.0, 440.0] },
    kaktusdavul: { steps: [1, 5, 9, 13], notes: [174.61, 196.0, 174.61, 220.0] },
    karbulutu: { steps: [2, 6, 10, 14], notes: [523.25, 659.25, 587.33, 783.99] },
    buharsaz: { steps: [0, 3, 6, 10, 12], notes: [261.63, 329.63, 392.0, 329.63, 261.63] },
    yildizyaprak: { steps: [0, 6, 12], notes: [392.0, 440.0, 523.25] },
    guneskoro: { steps: [0, 8], notes: [329.63, 392.0] },
    ejderkorosu: { steps: [0, 10], notes: [220.0, 261.63] },
    aycicegi: { steps: [1, 5, 9, 13], notes: [392.0, 440.0, 523.25, 440.0] },
    buzdavul: { steps: [0, 3, 6, 8, 12], notes: [165, 210, 180, 165, 230] },
    mercanzir: { steps: [2, 6, 10, 14], notes: [329.63, 392.0, 440.0, 523.25] },
    ayyildiz: { steps: [0, 4, 8, 12], notes: [523.25, 493.88, 440.0, 392.0] },
    volkandev: { steps: [0, 6, 12], notes: [196.0, 220.0, 164.81] },
    gokkusagi: { steps: [2, 10], notes: [392.0, 523.25] },
    kristalkral: { steps: [0, 8], notes: [261.63, 329.63] },
  },
  // Buz Adası — Dreamy shimmering A-minor winter lullaby (92 BPM)
  cold: {
    davulcu: { steps: [0, 6, 12], notes: [110, 145, 125] },
    titi: { steps: [2, 10], notes: [110.0, 130.81] },
    singir: { steps: [0, 3, 8, 11, 15], notes: [1318.5, 1174.66, 1760.0, 1318.5, 1046.5] },
    borulu: { steps: [4, 10, 14], notes: [220.0, 196.0, 164.81] },
    piyanos: {
      steps: [0, 4, 6, 9, 12, 14],
      notes: [440.0, 523.25, 493.88, 392.0, 329.63, 440.0],
    },
    citcit: { steps: [6, 14], notes: [280, 340] },
    firtina: { steps: [4, 12], notes: [220.0, 196.0] },
    kralkorosu: { steps: [2, 10], notes: [329.63, 293.66] },
    kaktusdavul: { steps: [2, 8, 14], notes: [155.56, 174.61, 146.83] },
    karbulutu: { steps: [0, 4, 8, 12], notes: [659.25, 587.33, 523.25, 440.0] },
    buharsaz: { steps: [2, 6, 10, 14], notes: [220.0, 261.63, 293.66, 220.0] },
    yildizyaprak: { steps: [4, 12], notes: [329.63, 392.0] },
    guneskoro: { steps: [4, 12], notes: [293.66, 329.63] },
    ejderkorosu: { steps: [0, 8], notes: [196.0, 220.0] },
    aycicegi: { steps: [2, 6, 10, 14], notes: [329.63, 392.0, 440.0, 329.63] },
    buzdavul: { steps: [0, 6, 12], notes: [130, 170, 145] },
    mercanzir: { steps: [4, 8, 12], notes: [440.0, 392.0, 329.63] },
    ayyildiz: { steps: [2, 6, 10, 14], notes: [659.25, 587.33, 523.25, 440.0] },
    volkandev: { steps: [0, 8], notes: [164.81, 146.83] },
    gokkusagi: { steps: [4, 12], notes: [440.0, 329.63] },
    kristalkral: { steps: [2, 10], notes: [220.0, 261.63] },
  },
  // Hava Adası — Breezy uplifting G-major sky-cloud waltz (118 BPM)
  air: {
    davulcu: { steps: [0, 5, 8, 13], notes: [145, 190, 160, 210] },
    titi: { steps: [0, 6, 12], notes: [196.0, 146.83, 164.81] },
    singir: { steps: [2, 5, 10, 13], notes: [1567.98, 1174.66, 1318.5, 1975.53] },
    borulu: { steps: [0, 3, 7, 10, 14], notes: [293.66, 329.63, 392.0, 329.63, 246.94] },
    piyanos: {
      steps: [1, 4, 6, 9, 11, 13, 15],
      notes: [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88],
    },
    citcit: { steps: [3, 9, 15], notes: [360, 410, 360] },
    firtina: { steps: [0, 6, 12], notes: [392.0, 293.66, 329.63] },
    kralkorosu: { steps: [2, 10], notes: [392.0, 493.88] },
    kaktusdavul: { steps: [2, 6, 10, 14], notes: [185.0, 220.0, 196.0, 246.94] },
    karbulutu: { steps: [1, 5, 9, 13], notes: [587.33, 783.99, 659.25, 587.33] },
    buharsaz: { steps: [0, 4, 8, 12], notes: [293.66, 392.0, 329.63, 293.66] },
    yildizyaprak: { steps: [2, 8, 14], notes: [493.88, 587.33, 392.0] },
    guneskoro: { steps: [0, 6, 12], notes: [392.0, 440.0, 493.88] },
    ejderkorosu: { steps: [2, 10], notes: [246.94, 293.66] },
    aycicegi: { steps: [0, 4, 8, 12], notes: [493.88, 587.33, 659.25, 493.88] },
    buzdavul: { steps: [2, 6, 10, 14], notes: [185, 220, 195, 240] },
    mercanzir: { steps: [1, 5, 9, 13], notes: [392.0, 493.88, 587.33, 493.88] },
    ayyildiz: { steps: [2, 8, 14], notes: [587.33, 659.25, 783.99] },
    volkandev: { steps: [4, 12], notes: [246.94, 196.0] },
    gokkusagi: { steps: [0, 8], notes: [493.88, 587.33] },
    kristalkral: { steps: [0, 8], notes: [293.66, 392.0] },
  },
  // Su Adası — Sparkling underwater F-major bubble groove (104 BPM) — Şıngır's special island!
  water: {
    davulcu: { steps: [0, 4, 7, 10, 14], notes: [138, 172, 138, 185, 155] },
    titi: { steps: [0, 8], notes: [174.61, 130.81] },
    singir: { steps: [0, 2, 5, 8, 11, 14], notes: [1046.5, 1318.5, 1396.91, 1567.98, 1396.91, 1046.5] },
    borulu: { steps: [3, 7, 11, 15], notes: [261.63, 349.23, 329.63, 293.66] },
    piyanos: {
      steps: [1, 3, 6, 8, 10, 13, 15],
      notes: [349.23, 440.0, 523.25, 698.46, 587.33, 523.25, 440.0],
    },
    citcit: { steps: [4, 12], notes: [300, 340] },
    firtina: { steps: [2, 10], notes: [349.23, 261.63] },
    kralkorosu: { steps: [0, 8], notes: [349.23, 440.0] },
    kaktusdavul: { steps: [2, 6, 10, 14], notes: [165.0, 195.0, 175.0, 210.0] },
    karbulutu: { steps: [0, 5, 10, 15], notes: [698.46, 587.33, 523.25, 440.0] },
    buharsaz: { steps: [1, 4, 8, 12], notes: [349.23, 440.0, 392.0, 349.23] },
    yildizyaprak: { steps: [0, 6, 12], notes: [349.23, 440.0, 523.25] },
    guneskoro: { steps: [2, 10], notes: [349.23, 440.0] },
    ejderkorosu: { steps: [0, 8], notes: [174.61, 220.0] },
    aycicegi: { steps: [2, 6, 10, 14], notes: [349.23, 392.0, 440.0, 523.25] },
    buzdavul: { steps: [0, 5, 10, 14], notes: [150, 190, 165, 200] },
    mercanzir: { steps: [0, 4, 8, 12], notes: [349.23, 440.0, 523.25, 440.0] },
    ayyildiz: { steps: [2, 10], notes: [698.46, 523.25] },
    volkandev: { steps: [0, 8], notes: [174.61, 220.0] },
    gokkusagi: { steps: [2, 10], notes: [349.23, 523.25] },
    kristalkral: { steps: [0, 8], notes: [261.63, 349.23] },
  },
  // Toprak Adası — Bold E-minor canyon rock beat (122 BPM)
  earth: {
    davulcu: { steps: [0, 2, 6, 8, 10, 12, 14], notes: [120, 165, 140, 120, 175, 145, 185] },
    titi: { steps: [0, 4, 10, 12], notes: [164.81, 123.47, 146.83, 164.81] },
    singir: { steps: [3, 7, 11, 15], notes: [1318.5, 1174.66, 987.77, 1318.5] },
    borulu: { steps: [0, 6, 9, 13], notes: [246.94, 293.66, 329.63, 246.94] },
    piyanos: {
      steps: [0, 3, 5, 8, 11, 14],
      notes: [329.63, 392.0, 493.88, 659.25, 587.33, 493.88],
    },
    citcit: { steps: [4, 8, 12, 15], notes: [310, 350, 310, 390] },
    firtina: { steps: [0, 8], notes: [329.63, 246.94] },
    kralkorosu: { steps: [4, 12], notes: [329.63, 392.0] },
    kaktusdavul: { steps: [0, 3, 6, 9, 12, 15], notes: [164.81, 196.0, 185.0, 220.0, 164.81, 246.94] },
    karbulutu: { steps: [2, 10], notes: [493.88, 659.25] },
    buharsaz: { steps: [1, 5, 9, 13], notes: [329.63, 392.0, 440.0, 329.63] },
    yildizyaprak: { steps: [4, 12], notes: [392.0, 493.88] },
    guneskoro: { steps: [0, 8], notes: [329.63, 392.0] },
    ejderkorosu: { steps: [4, 12], notes: [164.81, 196.0] },
    aycicegi: { steps: [1, 5, 9, 13], notes: [329.63, 392.0, 493.88, 392.0] },
    buzdavul: { steps: [0, 2, 6, 10, 14], notes: [140, 180, 155, 195, 165] },
    mercanzir: { steps: [2, 6, 10, 14], notes: [493.88, 392.0, 329.63, 493.88] },
    ayyildiz: { steps: [0, 8], notes: [493.88, 659.25] },
    volkandev: { steps: [0, 4, 8, 12], notes: [164.81, 196.0, 164.81, 146.83] },
    gokkusagi: { steps: [4, 12], notes: [329.63, 493.88] },
    kristalkral: { steps: [0, 8], notes: [246.94, 329.63] },
  },
  // Lav Adası — Fast fiery volcanic groove in D Phrygian / harmonic minor (132 BPM)
  fire: {
    davulcu: { steps: [0, 2, 4, 5, 8, 10, 12, 13, 15], notes: [165, 220, 180, 240, 165, 210, 180, 250, 200] },
    titi: { steps: [0, 6, 10, 14], notes: [146.83, 155.56, 185.0, 110.0] },
    singir: { steps: [1, 4, 7, 9, 13, 15], notes: [1174.66, 1479.98, 1396.91, 1864.66, 1479.98, 1174.66] },
    borulu: { steps: [2, 6, 9, 12, 15], notes: [293.66, 311.13, 369.99, 311.13, 293.66] },
    piyanos: {
      steps: [0, 2, 3, 6, 8, 11, 12, 14],
      notes: [587.33, 622.25, 739.99, 880.0, 739.99, 622.25, 587.33, 440.0],
    },
    citcit: { steps: [2, 7, 10, 14, 15], notes: [380, 460, 380, 500, 420] },
    firtina: { steps: [0, 6, 12], notes: [293.66, 311.13, 220.0] },
    kralkorosu: { steps: [4, 12], notes: [440.0, 369.99] },
    kaktusdavul: { steps: [1, 4, 7, 10, 13], notes: [195.0, 220.0, 185.0, 240.0, 210.0] },
    karbulutu: { steps: [2, 6, 10, 14], notes: [587.33, 739.99, 622.25, 587.33] },
    buharsaz: { steps: [0, 2, 5, 8, 11, 14], notes: [293.66, 311.13, 369.99, 440.0, 369.99, 293.66] },
    yildizyaprak: { steps: [0, 8], notes: [440.0, 587.33] },
    guneskoro: { steps: [0, 6, 12], notes: [293.66, 369.99, 440.0] },
    ejderkorosu: { steps: [0, 8], notes: [146.83, 220.0] },
    aycicegi: { steps: [2, 6, 10, 14], notes: [369.99, 440.0, 311.13, 293.66] },
    buzdavul: { steps: [0, 2, 5, 8, 11, 14], notes: [175, 215, 190, 230, 180, 245] },
    mercanzir: { steps: [1, 5, 9, 13], notes: [440.0, 369.99, 311.13, 293.66] },
    ayyildiz: { steps: [0, 8], notes: [587.33, 440.0] },
    volkandev: { steps: [0, 4, 8, 12], notes: [146.83, 185.0, 155.56, 146.83] },
    gokkusagi: { steps: [2, 10], notes: [440.0, 587.33] },
    kristalkral: { steps: [0, 8], notes: [293.66, 369.99] },
  },
  // Altın Ada — Grand sparkling royal Bb-major celebration anthem (126 BPM)
  gold: {
    davulcu: { steps: [0, 4, 6, 8, 12, 14], notes: [146, 196, 165, 146, 210, 175] },
    titi: { steps: [0, 4, 8, 12], notes: [116.54, 146.83, 174.61, 130.81] },
    singir: { steps: [2, 6, 10, 14], notes: [1396.91, 1567.98, 1864.66, 1396.91] },
    borulu: { steps: [0, 3, 6, 10, 14], notes: [233.08, 293.66, 349.23, 392.0, 466.16] },
    piyanos: {
      steps: [0, 2, 4, 7, 8, 10, 12, 15],
      notes: [466.16, 587.33, 698.46, 783.99, 932.33, 783.99, 698.46, 587.33],
    },
    citcit: { steps: [4, 12, 15], notes: [360, 390, 450] },
    firtina: { steps: [0, 8], notes: [233.08, 293.66] },
    kralkorosu: { steps: [0, 8], notes: [466.16, 392.0] },
    kaktusdavul: { steps: [2, 6, 10, 14], notes: [185.0, 220.0, 196.0, 233.08] },
    karbulutu: { steps: [1, 5, 9, 13], notes: [587.33, 698.46, 783.99, 698.46] },
    buharsaz: { steps: [0, 4, 8, 12], notes: [233.08, 349.23, 293.66, 233.08] },
    yildizyaprak: { steps: [2, 8, 14], notes: [466.16, 587.33, 698.46] },
    guneskoro: { steps: [0, 6, 12], notes: [349.23, 466.16, 392.0] },
    ejderkorosu: { steps: [0, 8], notes: [233.08, 174.61] },
    aycicegi: { steps: [1, 5, 9, 13], notes: [466.16, 523.25, 587.33, 698.46] },
    buzdavul: { steps: [0, 4, 8, 12, 14], notes: [165, 210, 180, 225, 195] },
    mercanzir: { steps: [2, 6, 10, 14], notes: [466.16, 587.33, 698.46, 587.33] },
    ayyildiz: { steps: [0, 4, 8, 12], notes: [587.33, 698.46, 783.99, 932.33] },
    volkandev: { steps: [0, 6, 12], notes: [233.08, 196.0, 174.61] },
    gokkusagi: { steps: [2, 10], notes: [466.16, 698.46] },
    kristalkral: { steps: [0, 8], notes: [233.08, 349.23] },
  },
  // Şekerçalı Adası (Shugabush Island) — ONLY the 5 Shugafam stars jam together (120 BPM F-major)!
  sugabush: {
    sekercali: {
      steps: [0, 2, 4, 6, 8, 10, 12, 14],
      notes: [349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23, 293.66],
    },
    sekerismo: { steps: [0, 3, 6, 8, 11, 14], notes: [175, 220, 190, 175, 240, 200] },
    sekersaglak: { steps: [0, 4, 7, 8, 12, 15], notes: [174.61, 220.0, 196.0, 174.61, 233.08, 261.63] },
    sekersoglak: { steps: [0, 4, 8, 12], notes: [174.61, 146.83, 130.81, 196.0] },
    sekerkutlayan: { steps: [2, 10], notes: [349.23, 440.0] },
  },
  // Eterik Ada (Ethereal Island) — 140 BPM E-Major cosmic ambient symphony!
  ethereal: {
    ghazt: { steps: [0, 4, 8, 12], notes: [329.63, 415.3, 493.88, 369.99] },
    grumpyre: { steps: [0, 6, 8, 14], notes: [164.81, 146.83, 123.47, 138.59] },
    reebro: {
      steps: [0, 2, 3, 6, 8, 10, 11, 14],
      notes: [246.94, 329.63, 246.94, 415.3, 246.94, 329.63, 277.18, 369.99],
    },
    jeeode: { steps: [1, 5, 9, 13], notes: [329.63, 415.3, 493.88, 311.13] },
    humbug: { steps: [0, 3, 7, 8, 11, 15], notes: [164.81, 207.65, 246.94, 164.81, 220.0, 246.94] },
    whisp: { steps: [2, 10], notes: [415.3, 493.88] },
    sox: { steps: [0, 3, 6, 10, 12], notes: [329.63, 415.3, 493.88, 415.3, 369.99] },
  },
  // Kehribar Adası (Amber Island) — 96 BPM grand G-Minor Fire Sanctuary symphony!
  amber: {
    kaynak: { steps: [0, 4, 8, 12], notes: [196.0, 233.08, 196.0, 261.63] },
    kandilav: { steps: [0, 8], notes: [293.66, 392.0] },
    amberfok: { steps: [2, 6, 10, 14], notes: [392.0, 349.23, 311.13, 293.66] },
    kehritambur: { steps: [0, 3, 6, 8, 11, 14], notes: [196.0, 196.0, 233.08, 196.0, 261.63, 233.08] },
    sazkor: { steps: [1, 5, 9, 13], notes: [293.66, 311.13, 349.23, 392.0] },
    buzalev: { steps: [0, 6, 12], notes: [196.0, 233.08, 293.66] },
    alevkus: { steps: [1, 5, 9, 13], notes: [392.0, 440.0, 392.0, 349.23] },
    alevcan: { steps: [0, 4, 8, 12], notes: [293.66, 392.0, 349.23, 293.66] },
    alevino: { steps: [2, 6, 10, 14], notes: [261.63, 293.66, 311.13, 293.66] },
  },
  // Koro Adası (Choir Island) — 108 BPM majestic D-Major grand royal choir!
  choir: {
    kralkorosu: { steps: [0, 8], notes: [293.66, 369.99] },
    kraltenor: { steps: [0, 8], notes: [293.66, 369.99] },
    melekkoro: { steps: [4, 12], notes: [440.0, 369.99] },
    baskoro: { steps: [0, 8], notes: [146.83, 185.0] },
    koroarp: { steps: [2, 6, 10, 14], notes: [293.66, 369.99, 440.0, 329.63] },
    korosef: { steps: [0, 8], notes: [293.66, 440.0] },
  },
  // Ateş Adası (Fire Haven) — 140 BPM G-minor volcanic core anthem!
  firehaven: {
    stogg: { steps: [0, 4, 8, 12], notes: [196.0, 233.08, 196.0, 261.63] },
    glowl: { steps: [0, 8], notes: [392.0, 349.23] },
    floogull: { steps: [2, 6, 10, 14], notes: [293.66, 349.23, 392.0, 311.13] },
    repatillo: { steps: [0, 3, 6, 8, 11, 14], notes: [293.66, 349.23, 392.0, 293.66, 311.13, 392.0] },
    barrb: { steps: [4, 12], notes: [196.0, 233.08] },
    tring: { steps: [0, 8], notes: [196.0, 233.08] },
    alevkiz_fh: { steps: [1, 5, 9, 13], notes: [392.0, 349.23, 293.66, 349.23] },
    alevsiniri: { steps: [0, 4, 8, 12], notes: [196.0, 196.0, 233.08, 196.0] },
    ateskulu: { steps: [2, 6, 10, 14], notes: [233.08, 261.63, 233.08, 196.0] },
  },
  // Ateş Sığınağı (Fire Oasis) — 120 BPM Eb-major blown-glass tropical geyser anthem!
  fireoasis: {
    boskus: { steps: [0, 4, 8, 12], notes: [311.13, 261.63, 233.08, 293.66] },
    whaddle: { steps: [2, 6, 10, 14], notes: [311.13, 392.0, 466.16, 392.0] },
    woolabee: { steps: [0, 8], notes: [311.13, 392.0] },
    wynq: { steps: [1, 5, 9, 13], notes: [155.56, 196.0, 233.08, 196.0] },
    sneyser: { steps: [0, 8], notes: [155.56, 196.0] },
    bulbul: { steps: [1, 5, 9, 13], notes: [392.0, 466.16, 392.0, 311.13] },
    suatesi: { steps: [0, 3, 6, 8, 11, 14], notes: [196.0, 233.08, 196.0, 261.63, 233.08, 196.0] },
    suparmagi: { steps: [0, 4, 8, 12], notes: [155.56, 196.0, 155.56, 233.08] },
    titi: { steps: [0, 4, 8, 12], notes: [155.56, 155.56, 196.0, 233.08] },
    alevkiz_oasis: { steps: [2, 6, 10, 14], notes: [311.13, 392.0, 349.23, 311.13] },
    nasrettin: { steps: [0, 4, 8, 12], notes: [261.63, 293.66, 311.13, 392.0] },
  },
  // Fırtına Adası (Storm Island) — 136 BPM C-minor electric thunder anthem!
  storm: {
    firtina: { steps: [0, 8], notes: [261.63, 311.13] },
    ruzgarci: { steps: [0, 4, 8, 12], notes: [261.63, 311.13, 392.0, 311.13] },
    simsekdavul: { steps: [0, 3, 6, 8, 11, 14], notes: [130.81, 130.81, 155.56, 130.81, 196.0, 155.56] },
    gokgurultusu: { steps: [0, 8], notes: [130.81, 155.56] },
    yagmurcan: { steps: [2, 6, 10, 14], notes: [311.13, 392.0, 349.23, 261.63] },
    firtinakrali: { steps: [0, 8], notes: [261.63, 311.13] },
    simsek: { steps: [1, 5, 9, 13], notes: [392.0, 311.13, 261.63, 392.0] },
    simsekcani: { steps: [0, 4, 8, 12], notes: [311.13, 392.0, 261.63, 311.13] },
  },
  kocaev: {
    sandalyeci: { steps: [0, 2, 4, 6, 8, 10, 12, 14], notes: [196.0, 220.0, 196.0, 246.94, 196.0, 220.0, 246.94, 196.0] },
    guguksaat: { steps: [0, 4, 8, 12], notes: [392.0, 493.88, 392.0, 587.33] },
    caydanlik: { steps: [1, 5, 9, 13], notes: [392.0, 440.0, 493.88, 392.0] },
    sobabas: { steps: [0, 6, 8, 14], notes: [196.0, 220.0, 146.83, 196.0] },
    kokukitap: { steps: [2, 6, 10, 14], notes: [293.66, 392.0, 493.88, 587.33] },
    evkrali: { steps: [0, 8], notes: [293.66, 392.0] },
    kalemci: { steps: [0, 3, 6, 8, 11, 14], notes: [392.0, 440.0, 392.0, 493.88, 392.0, 329.63] },
    kagitci: { steps: [1, 3, 5, 7, 9, 11, 13, 15], notes: [493.88, 493.88, 587.33, 493.88, 493.88, 587.33, 493.88, 659.25] },
    masaci: { steps: [0, 4, 8, 12], notes: [146.83, 196.0, 146.83, 220.0] },
    telefoncu: { steps: [2, 10], notes: [587.33, 493.88] },
    kiyafetci: { steps: [1, 4, 9, 12], notes: [329.63, 392.0, 440.0, 392.0] },
    yemekci: { steps: [2, 6, 10, 14], notes: [392.0, 493.88, 392.0, 587.33] },
    peceteci: { steps: [4, 12], notes: [523.25, 587.33] },
    tuvaletci: { steps: [0, 7, 15], notes: [261.63, 329.63, 196.0] },
  },
  maden: {
    kazmaci: { steps: [0, 4, 8, 12, 14], notes: [329.63, 392.0, 329.63, 493.88, 392.0] },
    fenerci: { steps: [2, 6, 10, 14], notes: [329.63, 493.88, 392.0, 329.63] },
    vagoncu: { steps: [0, 3, 6, 8, 11, 14], notes: [164.81, 164.81, 196.0, 164.81, 246.94, 196.0] },
    altinkaya: { steps: [0, 8], notes: [164.81, 123.47] },
    elmasci: { steps: [1, 5, 9, 13], notes: [329.63, 392.0, 493.88, 659.25] },
    komurcu: { steps: [0, 2, 6, 10, 12], notes: [164.81, 164.81, 196.0, 164.81, 220.0] },
    madenkrali: { steps: [0, 8], notes: [246.94, 329.63] },
    zombici: { steps: [2, 6, 10, 14], notes: [164.81, 196.0, 146.83, 164.81] },
  },
  tarihi: {
    mamyaci: { steps: [0, 3, 6, 8, 12, 14], notes: [146.83, 164.81, 146.83, 196.0, 146.83, 174.61] },
    piramitci: { steps: [0, 8], notes: [146.83, 110.0] },
    sovalye: { steps: [2, 6, 10, 14], notes: [293.66, 349.23, 440.0, 349.23] },
    dinoci: { steps: [0, 6, 8, 14], notes: [146.83, 130.81, 146.83, 110.0] },
    mehter: { steps: [0, 4, 8, 11, 12], notes: [146.83, 146.83, 174.61, 146.83, 220.0] },
    saztarihi: { steps: [1, 5, 9, 13], notes: [293.66, 349.23, 440.0, 587.33] },
    firavunkral: { steps: [0, 8], notes: [220.0, 293.66] },
    titi: { steps: [0, 4, 8, 12], notes: [146.83, 174.61, 146.83, 110.0] },
    uzundino: { steps: [0, 8], notes: [174.61, 146.83] },
    ucandino: { steps: [2, 6, 10, 14], notes: [392.0, 440.0, 349.23, 293.66] },
    firavun: { steps: [0, 6, 12], notes: [293.66, 349.23, 440.0] },
  },
  yemek: {
    pizzaci: { steps: [0, 3, 6, 8, 11, 14], notes: [349.23, 392.0, 349.23, 440.0, 349.23, 293.66] },
    burgerci: { steps: [0, 4, 8, 12], notes: [174.61, 220.0, 174.61, 261.63] },
    dondurmaci: { steps: [2, 6, 10, 14], notes: [349.23, 440.0, 523.25, 440.0] },
    pasta: { steps: [1, 5, 9, 13], notes: [349.23, 440.0, 523.25, 698.46] },
    patatesci: { steps: [1, 3, 5, 7, 9, 11, 13, 15], notes: [440.0, 440.0, 523.25, 440.0, 440.0, 523.25, 440.0, 587.33] },
    donatci: { steps: [0, 6, 10, 14], notes: [440.0, 392.0, 349.23, 523.25] },
    sefkral: { steps: [0, 8], notes: [261.63, 349.23] },
    tavukci: { steps: [0, 6, 10, 14], notes: [349.23, 392.0, 349.23, 440.0] },
    pilavci: { steps: [1, 3, 5, 7, 9, 11, 13, 15], notes: [392.0, 392.0, 440.0, 392.0, 392.0, 440.0, 392.0, 523.25] },
    etci: { steps: [0, 4, 8, 12], notes: [174.61, 174.61, 196.0, 146.83] },
    corbaci: { steps: [2, 6, 10, 14], notes: [349.23, 440.0, 392.0, 349.23] },
    misirci: { steps: [2, 8, 13], notes: [392.0, 523.25, 440.0] },
    haspatates: { steps: [0, 5, 10, 14], notes: [261.63, 293.66, 349.23, 293.66] },
  },
  cehennem: {
    magmadavul: { steps: [0, 4, 8, 12], notes: [110.0, 110.0, 130.81, 98.0] },
    korcalgi: { steps: [2, 6, 10, 14], notes: [293.66, 349.23, 440.0, 349.23] },
    kizilkanat: { steps: [0, 3, 6, 11, 14], notes: [329.63, 392.0, 440.0, 523.25, 440.0] },
    kulperisi: { steps: [1, 5, 9, 13], notes: [440.0, 523.25, 587.33, 440.0] },
    lavkral: { steps: [0, 8, 12], notes: [146.83, 196.0, 220.0] },
    zakkumagaci: { steps: [0, 4, 8, 12], notes: [220.0, 261.63, 293.66, 261.63] },
    lavcanavari: { steps: [0, 6, 10, 14], notes: [130.81, 146.83, 164.81, 130.81] },
    kaynarsu: { steps: [2, 5, 9, 13], notes: [349.23, 392.0, 440.0, 523.25] },
    kulcanavari: { steps: [1, 7, 11, 15], notes: [392.0, 440.0, 523.25, 440.0] },
    yecuc: { steps: [0, 3, 8, 11], notes: [164.81, 196.0, 164.81, 220.0] },
    mecuc: { steps: [2, 6, 10, 14], notes: [196.0, 220.0, 246.94, 196.0] },
    azrail: { steps: [0, 8], notes: [146.83, 220.0] },
    hacisareti: { steps: [1, 5, 9, 13], notes: [523.25, 659.25, 587.33, 440.0] },
  },
  cennet: {
    melekcan: { steps: [0, 4, 8, 12], notes: [523.25, 659.25, 783.99, 659.25] },
    bulutarp: { steps: [2, 6, 10, 14], notes: [392.0, 493.88, 587.33, 783.99] },
    nurflut: { steps: [1, 5, 9, 13], notes: [587.33, 659.25, 783.99, 880.0] },
    gokkusagi: { steps: [0, 3, 6, 11, 14], notes: [523.25, 587.33, 659.25, 783.99, 659.25] },
    yildizkorosu: { steps: [0, 8, 12], notes: [261.63, 329.63, 392.0] },
    cebrail: { steps: [0, 4, 8, 12], notes: [523.25, 659.25, 783.99, 1046.5] },
    mikail: { steps: [2, 6, 10, 14], notes: [440.0, 523.25, 659.25, 587.33] },
    israfil: { steps: [0, 6, 12], notes: [293.66, 392.0, 587.33] },
    azrail: { steps: [0, 8], notes: [146.83, 220.0] },
  },
  eterikatolye: {
    meyki: { steps: [0, 3, 6, 10, 14], notes: [329.63, 392.0, 493.88, 392.0, 293.66] },
    yoreek: { steps: [0, 4, 8, 12], notes: [130.81, 164.81, 146.83, 196.0] },
    gaddzooks: { steps: [0, 2, 6, 8, 12, 14], notes: [110.0, 146.83, 110.0, 164.81, 110.0, 130.81] },
    blarret: { steps: [1, 5, 9, 13], notes: [440.0, 523.25, 659.25, 587.33] },
    augular: { steps: [2, 6, 10, 14], notes: [587.33, 783.99, 659.25, 523.25] },
  },
};

function monsterSong(def: MonsterDef, island: IslandId): { steps: number[]; notes: number[] } {
  return ISLAND_SONGS[island]?.[def.id] ?? { steps: def.steps, notes: def.notes };
}

const BREED_RECIPES: Record<string, string> = {
  'davulcu+titi': 'kaktusdavul',
  'borulu+titi': 'karbulutu',
  'citcit+firtina': 'buharsaz',
  'piyanos+singir': 'yildizyaprak',
  'davulcu+piyanos': 'kaktusdavul',
  'borulu+singir': 'citcit',
  'singir+titi': 'karbulutu',
  'borulu+davulcu': 'firtina',
  'citcit+piyanos': 'kralkorosu',
  'firtina+piyanos': 'kralkorosu',
  'davulcu+singir': 'buharsaz',
  'kaktusdavul+yildizyaprak': 'ejderkorosu',
  'buharsaz+karbulutu': 'guneskoro',
  'guneskoro+yildizyaprak': 'ejderkorosu',
  'borulu+piyanos': 'aycicegi',
  'citcit+titi': 'buzdavul',
  'mercanzir+yildizyaprak': 'gokkusagi',
  'buharsaz+davulcu': 'volkandev',
  'aycicegi+singir': 'mercanzir',
  'karbulutu+singir': 'ayyildiz',
  'ejderkorosu+guneskoro': 'kristalkral',
  'sekercali+sekerismo': 'sekersaglak',
  'sekercali+sekersaglak': 'sekersoglak',
  'sekersaglak+sekersoglak': 'sekerkutlayan',
  'sekerismo+sekersoglak': 'sekerkutlayan',
  'ghazt+grumpyre': 'whisp',
  'ghazt+jeeode': 'sox',
  'ghazt+reebro': 'jeeode',
  'grumpyre+humbug': 'reebro',
  'humbug+jeeode': 'whisp',
  'humbug+reebro': 'sox',
  'kaynak+kandilav': 'buzalev',
  'amberfok+kaynak': 'sazkor',
  'kaynak+kehritambur': 'amberfok',
  'amberfok+sazkor': 'buzalev',
  'kandilav+kehritambur': 'sazkor',
  'alevkus+kaynak': 'alevcan',
  'alevcan+kaynak': 'alevino',
  'alevcan+alevkus': 'alevino',
  'kaynak+sazkor': 'alevkus',
  'kraltenor+melekkoro': 'korosef',
  'baskoro+kraltenor': 'koroarp',
  'baskoro+melekkoro': 'koroarp',
  'koroarp+kraltenor': 'korosef',
  'koroarp+melekkoro': 'korosef',
  'kralkorosu+kraltenor': 'korosef',
  'kralkorosu+melekkoro': 'korosef',
  'baskoro+kralkorosu': 'korosef',
  'koroarp+kralkorosu': 'korosef',
  'kraltenor+kraltenor': 'melekkoro',
  'baskoro+korosef': 'koroarp',
  'korosef+kraltenor': 'koroarp',
  'glowl+stogg': 'floogull',
  'repatillo+stogg': 'barrb',
  'barrb+glowl': 'tring',
  'floogull+repatillo': 'tring',
  'barrb+floogull': 'tring',
  'floogull+glowl': 'tring',
  'floogull+stogg': 'tring',
  'barrb+stogg': 'tring',
  'barrb+repatillo': 'tring',
  'alevsiniri+ateskulu': 'tring',
  'alevkiz_fh+stogg': 'alevsiniri',
  'alevkiz_fh+alevsiniri': 'ateskulu',
  'boskus+whaddle': 'woolabee',
  'boskus+woolabee': 'wynq',
  'whaddle+woolabee': 'wynq',
  'boskus+wynq': 'sneyser',
  'whaddle+wynq': 'sneyser',
  'woolabee+wynq': 'sneyser',
  'bulbul+suparmagi': 'whaddle',
  'suatesi+suparmagi': 'sneyser',
  'bulbul+titi': 'woolabee',
  'suatesi+titi': 'wynq',
  'boskus+suatesi': 'nasrettin',
  'alevkiz_oasis+sneyser': 'nasrettin',
  'alevkiz_oasis+suparmagi': 'nasrettin',
  'titi+suparmagi': 'nasrettin',
  'boskus+bulbul': 'alevkiz_oasis',
  'ruzgarci+simsekdavul': 'gokgurultusu',
  'gokgurultusu+ruzgarci': 'yagmurcan',
  'simsekdavul+yagmurcan': 'firtinakrali',
  'gokgurultusu+yagmurcan': 'firtinakrali',
  'firtina+simsekdavul': 'firtinakrali',
  'firtina+gokgurultusu': 'yagmurcan',
  'ruzgarci+simsek': 'simsekcani',
  'simsek+yagmurcan': 'simsekcani',
  'simsek+simsekcani': 'firtinakrali',
  'guguksaat+sandalyeci': 'caydanlik',
  'caydanlik+sandalyeci': 'sobabas',
  'caydanlik+guguksaat': 'kokukitap',
  'guguksaat+sobabas': 'kokukitap',
  'kokukitap+sobabas': 'evkrali',
  'caydanlik+kokukitap': 'evkrali',
  'guguksaat+kokukitap': 'evkrali',
  'kagitci+kalemci': 'masaci',
  'kalemci+sandalyeci': 'kagitci',
  'kagitci+sandalyeci': 'peceteci',
  'masaci+sandalyeci': 'telefoncu',
  'kagitci+kiyafetci': 'peceteci',
  'kalemci+kiyafetci': 'yemekci',
  'masaci+yemekci': 'tuvaletci',
  'peceteci+yemekci': 'tuvaletci',
  'kiyafetci+telefoncu': 'evkrali',
  'telefoncu+tuvaletci': 'evkrali',
  'fenerci+kazmaci': 'vagoncu',
  'kazmaci+vagoncu': 'altinkaya',
  'altinkaya+fenerci': 'komurcu',
  'altinkaya+vagoncu': 'elmasci',
  'elmasci+fenerci': 'madenkrali',
  'elmasci+komurcu': 'madenkrali',
  'altinkaya+elmasci': 'madenkrali',
  'kazmaci+komurcu': 'zombici',
  'fenerci+komurcu': 'zombici',
  'altinkaya+zombici': 'madenkrali',
  'elmasci+zombici': 'madenkrali',
  'mamyaci+piramitci': 'sovalye',
  'mamyaci+sovalye': 'mehter',
  'piramitci+sovalye': 'dinoci',
  'mehter+piramitci': 'saztarihi',
  'dinoci+saztarihi': 'firavunkral',
  'mehter+saztarihi': 'firavunkral',
  'dinoci+mehter': 'firavunkral',
  'dinoci+mamyaci': 'uzundino',
  'dinoci+titi': 'uzundino',
  'saztarihi+titi': 'ucandino',
  'sovalye+ucandino': 'firavun',
  'piramitci+mamyaci': 'firavun',
  'firavun+uzundino': 'firavunkral',
  'firavun+ucandino': 'firavunkral',
  'burgerci+pizzaci': 'patatesci',
  'patatesci+pizzaci': 'dondurmaci',
  'burgerci+dondurmaci': 'donatci',
  'dondurmaci+patatesci': 'pasta',
  'donatci+pasta': 'sefkral',
  'burgerci+pasta': 'sefkral',
  'dondurmaci+donatci': 'sefkral',
  'pilavci+tavukci': 'corbaci',
  'etci+pilavci': 'tavukci',
  'haspatates+pizzaci': 'misirci',
  'corbaci+haspatates': 'pilavci',
  'etci+tavukci': 'corbaci',
  'corbaci+misirci': 'sefkral',
  'etci+misirci': 'sefkral',
  'korcalgi+magmadavul': 'kizilkanat',
  'kizilkanat+korcalgi': 'kulperisi',
  'kizilkanat+kulperisi': 'lavkral',
  'kulperisi+magmadavul': 'lavkral',
  'korcalgi+zakkumagaci': 'lavcanavari',
  'lavcanavari+magmadavul': 'kaynarsu',
  'kulcanavari+zakkumagaci': 'kaynarsu',
  'korcalgi+kulcanavari': 'lavkral',
  'kaynarsu+lavcanavari': 'lavkral',
  'lavcanavari+zakkumagaci': 'yecuc',
  'magmadavul+yecuc': 'mecuc',
  'kulcanavari+mecuc': 'azrail',
  'azrail+kaynarsu': 'hacisareti',
  'mecuc+yecuc': 'azrail',
  'bulutarp+melekcan': 'nurflut',
  'melekcan+nurflut': 'gokkusagi',
  'bulutarp+gokkusagi': 'yildizkorosu',
  'gokkusagi+nurflut': 'yildizkorosu',
  'melekcan+yildizkorosu': 'cebrail',
  'gokkusagi+melekcan': 'mikail',
  'bulutarp+yildizkorosu': 'israfil',
  'cebrail+mikail': 'israfil',
  'israfil+nurflut': 'azrail',
  'meyki+yoreek': 'gaddzooks',
  'gaddzooks+meyki': 'blarret',
  'blarret+yoreek': 'augular',
  'gaddzooks+blarret': 'augular',
};

const SLOT_POSITIONS: Array<[number, number]> = [
  [26, 48],
  [50, 38],
  [74, 48],
  [36, 63],
  [64, 63],
  [18, 60],
  [82, 60],
  [50, 56],
];

const ELEMENT_LABELS: Record<ElementId, string> = {
  plant: 'Bitki',
  cold: 'Buz',
  earth: 'Toprak',
  water: 'Su',
  air: 'Hava',
  fire: 'Lav',
  rare: 'Ender',
  plasma: 'Plazma',
  shadow: 'Gölge',
  mech: 'Mekanik',
  crystal: 'Kristal',
  poison: 'Zehir',
  amber: 'Kehribar',
  stone: 'Taş',
  amberstone: 'Kehribar Taş',
};

const ELEMENT_COLORS: Record<ElementId, string> = {
  plant: '#16a34a',
  cold: '#0ea5e9',
  earth: '#b45309',
  water: '#0284c7',
  air: '#ca8a04',
  fire: '#dc2626',
  rare: '#9333ea',
  plasma: '#c026d3',
  shadow: '#4f46e5',
  mech: '#ea580c',
  crystal: '#0891b2',
  poison: '#65a30d',
  amber: '#d97706',
  stone: '#64748b',
  amberstone: '#b45309',
};

function monsterElements(def: MonsterDef): ElementId[] {
  return def.elements && def.elements.length > 0 ? def.elements : [def.element];
}

function elementIconSvg(el: ElementId, size = 11): string {
  switch (el) {
    case 'plant':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M3 13 C3 6 7 2 13 3 C14 9 10 13 3 13 Z" fill="currentColor"/><path d="M3 13 L10 6" stroke="rgba(0,0,0,0.35)" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    case 'cold':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M8 1.5V14.5M2.3 4.8L13.7 11.2M13.7 4.8L2.3 11.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>`;
    case 'earth':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="8,2 14,13 2,13" fill="currentColor"/><polygon points="8,2 11,8 6,8" fill="rgba(255,255,255,0.45)"/></svg>`;
    case 'water':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M8 1.8 C8 1.8 13 7.6 13 10.6 A5 5 0 0 1 3 10.6 C3 7.6 8 1.8 8 1.8 Z" fill="currentColor"/></svg>`;
    case 'air':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M2 6h8.5a2 2 0 1 0-1.8-2.8M2 9.5h10.5a2 2 0 1 1-1.8 2.8M2 13h5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    case 'fire':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M8.5 1.5 C10 4.5 13 6.2 13 10 A5 5 0 0 1 3 10 C3 7.8 4.2 6 5.5 5 C5.4 6.5 6.4 7.4 7 7 C6.8 4.8 7.5 2.8 8.5 1.5 Z" fill="currentColor"/></svg>`;
    case 'rare':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="8,1.5 10,5.8 14.7,6.3 11.2,9.4 12.2,14 8,11.6 3.8,14 4.8,9.4 1.3,6.3 6,5.8" fill="currentColor"/></svg>`;
    case 'plasma':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><circle cx="8" cy="8" r="3.6" fill="currentColor"/><ellipse cx="8" cy="8" rx="6.6" ry="2.8" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(-25 8 8)"/></svg>`;
    case 'shadow':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M10.5 2 A6 6 0 1 0 13.8 10.6 A4.6 4.6 0 1 1 10.5 2 Z" fill="currentColor"/></svg>`;
    case 'mech':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M7 1.5h2l.5 2a4.6 4.6 0 0 1 1.4.6l1.8-1 1.4 1.4-1 1.8c.3.4.5.9.6 1.4l2 .5v2l-2 .5a4.6 4.6 0 0 1-.6 1.4l1 1.8-1.4 1.4-1.8-1c-.4.3-.9.5-1.4.6l-.5 2H7l-.5-2a4.6 4.6 0 0 1-1.4-.6l-1.8 1-1.4-1.4 1-1.8a4.6 4.6 0 0 1-.6-1.4l-2-.5v-2l2-.5c.1-.5.3-1 .6-1.4l-1-1.8L3.3 3l1.8 1c.4-.3.9-.5 1.4-.6L7 1.5Z" fill="currentColor"/><circle cx="8" cy="8" r="2.2" fill="rgba(0,0,0,0.4)"/></svg>`;
    case 'crystal':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="8,1.2 13.5,6.2 8,14.8 2.5,6.2" fill="currentColor"/><polygon points="8,1.2 10.8,6.2 8,14.8 5.2,6.2" fill="rgba(255,255,255,0.45)"/></svg>`;
    case 'poison':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><path d="M6 2h4v3l3.6 6.4A2.5 2.5 0 0 1 11.4 15H4.6a2.5 2.5 0 0 1-2.2-3.6L6 5V2Z" fill="currentColor"/><circle cx="7" cy="11.2" r="1.2" fill="rgba(0,0,0,0.35)"/><circle cx="10" cy="12.5" r="0.9" fill="rgba(255,255,255,0.6)"/></svg>`;
    case 'amber':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="7,2.4 12,6.4 10.6,13.8 3.4,13.8 2,6.4" fill="#fde047" stroke="#78350f" stroke-width="1"/><polygon points="7,2.4 9.5,6.8 7,13.4 4.5,6.8" fill="#fbbf24"/><path d="M8.5 5.2 C9.5 1.8 12.6 0.8 14.8 1.4 C14.6 3.8 12.4 5.8 8.5 5.2 Z" fill="#4ade80" stroke="#14532d" stroke-width="0.8"/></svg>`;
    case 'stone':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="3,13 2,8 6,3 11,3.5 14,8.5 12.5,13" fill="#cbd5e1" stroke="#334155" stroke-width="1.2" stroke-linejoin="round"/><polygon points="6,3 11,3.5 9,8 4.5,8" fill="#f1f5f9"/></svg>`;
    case 'amberstone':
      return `<svg viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true"><polygon points="2.5,13.5 1.8,8.5 5.5,4 11.5,4.2 14.2,9 12.5,13.5" fill="#94a3b8" stroke="#334155" stroke-width="1.1" stroke-linejoin="round"/><polygon points="8,5 11.2,8.2 9.8,12.5 6.2,12.5 4.8,8.2" fill="#facc15" stroke="#78350f" stroke-width="0.9"/><path d="M9.5 5.2 C10.6 2.2 13 1.4 14.8 2 C14.5 4.2 12.6 5.8 9.5 5.2 Z" fill="#4ade80" stroke="#14532d" stroke-width="0.7"/></svg>`;
  }
}

function renderElementChips(def: MonsterDef): string {
  return `<div class="fm-elem-row">${monsterElements(def)
    .map(
      (el) =>
        `<span class="fm-elem-chip" style="background:${ELEMENT_COLORS[el]}">${elementIconSvg(el, 11)}<span>${ELEMENT_LABELS[el]}</span></span>`,
    )
    .join('')}</div>`;
}

const MAMUT_ALLOWED_ISLANDS: IslandId[] = ['plant', 'earth', 'air', 'cold', 'fireoasis', 'tarihi'];
const WATER_FORBIDDEN_MONSTERS = new Set(['piyanos', 'kralkorosu']);
const PLANT_FORBIDDEN_MONSTERS = new Set([
  'piyanos',
  'kralkorosu',
  'guneskoro',
  'ejderkorosu',
  'volkandev',
  'kristalkral',
]);
const COLD_FORBIDDEN_MONSTERS = new Set([
  'piyanos',
  'kralkorosu',
  'kaktusdavul',
  'guneskoro',
  'ejderkorosu',
  'aycicegi',
  'mercanzir',
  'volkandev',
  'ayyildiz',
]);
const SUGABUSH_ONLY_MONSTERS = new Set([
  'sekercali',
  'sekerismo',
  'sekersaglak',
  'sekersoglak',
  'sekerkutlayan',
]);
const ETHEREAL_ONLY_MONSTERS = new Set([
  'ghazt',
  'grumpyre',
  'reebro',
  'jeeode',
  'humbug',
  'whisp',
  'sox',
]);
const AMBER_ONLY_MONSTERS = new Set([
  'kaynak',
  'kandilav',
  'amberfok',
  'kehritambur',
  'sazkor',
  'buzalev',
  'alevkus',
  'alevcan',
  'alevino',
]);
const CHOIR_ONLY_MONSTERS = new Set([
  'kraltenor',
  'melekkoro',
  'baskoro',
  'koroarp',
  'korosef',
]);
const FIREHAVEN_ONLY_MONSTERS = new Set([
  'stogg',
  'glowl',
  'floogull',
  'repatillo',
  'barrb',
  'tring',
  'alevkiz_fh',
  'alevsiniri',
  'ateskulu',
]);
const FIREOASIS_ONLY_MONSTERS = new Set([
  'boskus',
  'whaddle',
  'woolabee',
  'wynq',
  'sneyser',
  'bulbul',
  'suatesi',
  'suparmagi',
  'alevkiz_oasis',
  'nasrettin',
]);
const STORM_ONLY_MONSTERS = new Set([
  'ruzgarci',
  'simsekdavul',
  'gokgurultusu',
  'yagmurcan',
  'firtinakrali',
  'simsek',
  'simsekcani',
]);
const KOCAEV_ONLY_MONSTERS = new Set([
  'sandalyeci',
  'guguksaat',
  'caydanlik',
  'sobabas',
  'kokukitap',
  'evkrali',
  'kalemci',
  'kagitci',
  'masaci',
  'telefoncu',
  'kiyafetci',
  'yemekci',
  'peceteci',
  'tuvaletci',
]);
const MADEN_ONLY_MONSTERS = new Set([
  'kazmaci',
  'fenerci',
  'vagoncu',
  'altinkaya',
  'elmasci',
  'komurcu',
  'madenkrali',
  'zombici',
]);
const TARIHI_ONLY_MONSTERS = new Set([
  'mamyaci',
  'piramitci',
  'sovalye',
  'dinoci',
  'mehter',
  'saztarihi',
  'firavunkral',
  'uzundino',
  'ucandino',
  'firavun',
]);
const YEMEK_ONLY_MONSTERS = new Set([
  'pizzaci',
  'burgerci',
  'dondurmaci',
  'pasta',
  'patatesci',
  'donatci',
  'sefkral',
  'tavukci',
  'pilavci',
  'etci',
  'corbaci',
  'misirci',
  'haspatates',
]);
const CEHENNEM_ONLY_MONSTERS = new Set([
  'magmadavul',
  'korcalgi',
  'kizilkanat',
  'kulperisi',
  'lavkral',
  'zakkumagaci',
  'lavcanavari',
  'kaynarsu',
  'kulcanavari',
  'yecuc',
  'mecuc',
  'azrail',
  'hacisareti',
]);
const CENNET_ONLY_MONSTERS = new Set([
  'melekcan',
  'bulutarp',
  'nurflut',
  'gokkusagi',
  'yildizkorosu',
  'cebrail',
  'mikail',
  'israfil',
]);
const ETERIKATOLYE_ONLY_MONSTERS = new Set([
  'meyki',
  'yoreek',
  'gaddzooks',
  'blarret',
  'augular',
]);

// Forbidden elements per island (no off-island element monsters in Market, Breeding, or Eggs!)
const ETHEREAL_ELEMENTS: ElementId[] = ['plasma', 'shadow', 'mech', 'crystal', 'poison'];
const ISLAND_FORBIDDEN_ELEMENTS: Partial<Record<IslandId, Set<ElementId>>> = {
  plant: new Set(['fire', 'amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  cold: new Set(['fire', 'amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  air: new Set(['fire', 'amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  water: new Set(['fire', 'amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  fire: new Set(['cold', 'amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  earth: new Set(['amber', 'amberstone', ...ETHEREAL_ELEMENTS]),
  amber: new Set(['plant', 'cold', 'earth', 'water', 'rare', 'stone', ...ETHEREAL_ELEMENTS]),
};

function hasForbiddenElement(def: MonsterDef, island: IslandId): boolean {
  const forbidden = ISLAND_FORBIDDEN_ELEMENTS[island];
  if (!forbidden) return false;
  return monsterElements(def).some((el) => forbidden.has(el));
}

function pickSafeMonsterForIsland(island: IslandId): string {
  const allowed = MONSTERS.filter((m) => isMonsterAllowedOnIsland(m, island));
  if (allowed.length > 0) return allowed[0].id;
  return 'davulcu';
}

function resolveTargetIsland(def: MonsterDef, currentIsland: IslandId): { island: IslandId; moved: boolean } {
  // Altın Ada welcomes EVERY monster!
  if (currentIsland === 'gold') {
    return { island: 'gold', moved: false };
  }
  if (FIREHAVEN_ONLY_MONSTERS.has(def.id)) {
    return { island: 'firehaven', moved: currentIsland !== 'firehaven' };
  }
  if (currentIsland === 'firehaven') {
    return { island: 'plant', moved: true };
  }
  if (FIREOASIS_ONLY_MONSTERS.has(def.id)) {
    return { island: 'fireoasis', moved: currentIsland !== 'fireoasis' };
  }
  if (currentIsland === 'fireoasis' && def.id !== 'titi') {
    return { island: 'plant', moved: true };
  }
  if (STORM_ONLY_MONSTERS.has(def.id)) {
    return { island: 'storm', moved: currentIsland !== 'storm' };
  }
  if (currentIsland === 'storm' && def.id !== 'firtina') {
    return { island: 'plant', moved: true };
  }
  if (KOCAEV_ONLY_MONSTERS.has(def.id)) {
    return { island: 'kocaev', moved: currentIsland !== 'kocaev' };
  }
  if (currentIsland === 'kocaev') {
    return { island: 'plant', moved: true };
  }
  if (MADEN_ONLY_MONSTERS.has(def.id)) {
    return { island: 'maden', moved: currentIsland !== 'maden' };
  }
  if (currentIsland === 'maden') {
    return { island: 'plant', moved: true };
  }
  if (TARIHI_ONLY_MONSTERS.has(def.id)) {
    return { island: 'tarihi', moved: currentIsland !== 'tarihi' };
  }
  if (currentIsland === 'tarihi' && def.id !== 'titi') {
    return { island: 'plant', moved: true };
  }
  if (YEMEK_ONLY_MONSTERS.has(def.id)) {
    return { island: 'yemek', moved: currentIsland !== 'yemek' };
  }
  if (currentIsland === 'yemek') {
    return { island: 'plant', moved: true };
  }
  if (CEHENNEM_ONLY_MONSTERS.has(def.id)) {
    if (def.id === 'azrail' && currentIsland === 'cennet') {
      return { island: 'cennet', moved: false };
    }
    return { island: 'cehennem', moved: currentIsland !== 'cehennem' };
  }
  if (currentIsland === 'cehennem') {
    return { island: 'plant', moved: true };
  }
  if (CENNET_ONLY_MONSTERS.has(def.id)) {
    return { island: 'cennet', moved: currentIsland !== 'cennet' };
  }
  if (currentIsland === 'cennet' && def.id !== 'azrail') {
    return { island: 'plant', moved: true };
  }
  if (ETERIKATOLYE_ONLY_MONSTERS.has(def.id)) {
    return { island: 'eterikatolye', moved: currentIsland !== 'eterikatolye' };
  }
  if (currentIsland === 'eterikatolye') {
    return { island: 'plant', moved: true };
  }
  if (CHOIR_ONLY_MONSTERS.has(def.id)) {
    return { island: 'choir', moved: currentIsland !== 'choir' };
  }
  if (currentIsland === 'choir' && def.id !== 'kralkorosu') {
    return { island: 'plant', moved: true };
  }
  if (AMBER_ONLY_MONSTERS.has(def.id)) {
    return { island: 'amber', moved: currentIsland !== 'amber' };
  }
  if (currentIsland === 'amber') {
    return { island: 'plant', moved: true };
  }
  if (ETHEREAL_ONLY_MONSTERS.has(def.id)) {
    return { island: 'ethereal', moved: currentIsland !== 'ethereal' };
  }
  if (currentIsland === 'ethereal') {
    return { island: 'plant', moved: true };
  }
  if (SUGABUSH_ONLY_MONSTERS.has(def.id)) {
    return { island: 'sugabush', moved: currentIsland !== 'sugabush' };
  }
  if (currentIsland === 'sugabush') {
    return { island: 'plant', moved: true };
  }
  if (def.id === 'singir') {
    return { island: 'water', moved: currentIsland !== 'water' };
  }
  if (def.id === 'titi' && !MAMUT_ALLOWED_ISLANDS.includes(currentIsland)) {
    return { island: 'plant', moved: true };
  }
  if (WATER_FORBIDDEN_MONSTERS.has(def.id) && currentIsland === 'water') {
    return { island: 'earth', moved: true };
  }
  if (PLANT_FORBIDDEN_MONSTERS.has(def.id) && currentIsland === 'plant') {
    return { island: 'earth', moved: true };
  }
  if (COLD_FORBIDDEN_MONSTERS.has(def.id) && currentIsland === 'cold') {
    return { island: 'earth', moved: true };
  }
  if (hasForbiddenElement(def, currentIsland)) {
    return { island: 'earth', moved: currentIsland !== 'earth' };
  }
  return { island: currentIsland, moved: false };
}

function isMonsterAllowedOnIsland(def: MonsterDef, island: IslandId): boolean {
  // Altın Ada welcomes EVERY monster in the game!
  if (island === 'gold') return true;
  // Ateş Adası (Fire Haven) allows ONLY the 6 Fire Haven monsters!
  if (island === 'firehaven') return FIREHAVEN_ONLY_MONSTERS.has(def.id);
  if (FIREHAVEN_ONLY_MONSTERS.has(def.id)) return false;
  // Ateş Sığınağı (Fire Oasis) allows Fire Oasis monsters + beloved Mamut!
  if (island === 'fireoasis') return FIREOASIS_ONLY_MONSTERS.has(def.id) || def.id === 'titi';
  if (FIREOASIS_ONLY_MONSTERS.has(def.id)) return false;
  // Fırtına Adası (Storm Island) allows Storm monsters + beloved Fırtına!
  if (island === 'storm') return STORM_ONLY_MONSTERS.has(def.id) || def.id === 'firtina';
  if (STORM_ONLY_MONSTERS.has(def.id)) return false;
  // Koca Ev (Giant House Island) allows ONLY Koca Ev monsters!
  if (island === 'kocaev') return KOCAEV_ONLY_MONSTERS.has(def.id);
  if (KOCAEV_ONLY_MONSTERS.has(def.id)) return false;
  // Maden Adası (Mine Island) allows ONLY Maden monsters!
  if (island === 'maden') return MADEN_ONLY_MONSTERS.has(def.id);
  if (MADEN_ONLY_MONSTERS.has(def.id)) return false;
  // Tarihi Ada (Historic Island) allows Tarihi monsters + beloved Mamut!
  if (island === 'tarihi') return TARIHI_ONLY_MONSTERS.has(def.id) || def.id === 'titi';
  if (TARIHI_ONLY_MONSTERS.has(def.id)) return false;
  // Yemek Adası (Food Island) allows ONLY Yemek monsters!
  if (island === 'yemek') return YEMEK_ONLY_MONSTERS.has(def.id);
  if (YEMEK_ONLY_MONSTERS.has(def.id)) return false;
  // Cehennem Adası allows ONLY Cehennem monsters!
  if (island === 'cehennem') return CEHENNEM_ONLY_MONSTERS.has(def.id);
  if (CEHENNEM_ONLY_MONSTERS.has(def.id)) return false;
  // Cennet Adası allows Cennet monsters + Azrail!
  if (island === 'cennet') return CENNET_ONLY_MONSTERS.has(def.id) || def.id === 'azrail';
  if (CENNET_ONLY_MONSTERS.has(def.id)) return false;
  // Eterik Atölye allows ONLY Ethereal Workshop monsters!
  if (island === 'eterikatolye') return ETERIKATOLYE_ONLY_MONSTERS.has(def.id);
  if (ETERIKATOLYE_ONLY_MONSTERS.has(def.id)) return false;
  // Koro Adası welcomes the Royal Choir + beloved Kral Korosu!
  if (island === 'choir') return CHOIR_ONLY_MONSTERS.has(def.id) || def.id === 'kralkorosu';
  if (CHOIR_ONLY_MONSTERS.has(def.id)) return false;
  // Kehribar Adası allows ONLY Amber Fire Sanctuary monsters!
  if (island === 'amber') return AMBER_ONLY_MONSTERS.has(def.id);
  if (AMBER_ONLY_MONSTERS.has(def.id)) return false;
  // Eterik Ada allows ONLY Ethereal monsters!
  if (island === 'ethereal') return ETHEREAL_ONLY_MONSTERS.has(def.id);
  if (ETHEREAL_ONLY_MONSTERS.has(def.id)) return false;
  // Şekerçalı Adası allows ONLY the 5 Shugafam monsters!
  if (island === 'sugabush') return SUGABUSH_ONLY_MONSTERS.has(def.id);
  if (SUGABUSH_ONLY_MONSTERS.has(def.id)) return false;
  if (def.id === 'titi' && !MAMUT_ALLOWED_ISLANDS.includes(island)) return false;
  if (WATER_FORBIDDEN_MONSTERS.has(def.id) && island === 'water') return false;
  if (PLANT_FORBIDDEN_MONSTERS.has(def.id) && island === 'plant') return false;
  if (COLD_FORBIDDEN_MONSTERS.has(def.id) && island === 'cold') return false;
  if (hasForbiddenElement(def, island)) return false;
  return true;
}

function marketIslandHint(def: MonsterDef): string {
  if (def.id === 'singir') return 'Su Adası';
  return '';
}

function defById(id: string): MonsterDef {
  return MONSTERS.find((m) => m.id === id) || MONSTERS[0];
}

function islandById(id: IslandId): IslandDef {
  return ISLANDS.find((i) => i.id === id) || ISLANDS[0];
}

function makeUid(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function breedResult(a: string, b: string, island: IslandId): string {
  const pair = [a, b].sort().join('+');
  const recipeId = BREED_RECIPES[pair];
  if (recipeId && isMonsterAllowedOnIsland(defById(recipeId), island)) {
    return recipeId;
  }
  const allowed = MONSTERS.filter((m) => isMonsterAllowedOnIsland(m, island));
  if (allowed.length === 0) return defById(a).id;
  if ((a === 'kralkorosu' || b === 'kralkorosu') && isMonsterAllowedOnIsland(defById('kralkorosu'), island)) {
    return 'kralkorosu';
  }
  return allowed[Math.floor(Math.random() * allowed.length)].id;
}

/** Hand-crafted crisp vector SVG artwork for each singing monster (zero emojis). */
function monsterSvg(defId: string, size = 72): string {
  switch (defId) {
    case 'davulcu':
      // MSM Noggin-inspired chunky stone drum monster ("Taş Davulu")
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="25" ry="6" fill="rgba(0,0,0,0.24)"/>
        <!-- Sturdy stubby stone legs -->
        <rect x="23" y="55" width="11" height="15" rx="5" fill="#57534e" stroke="#292524" stroke-width="2.6"/>
        <rect x="46" y="55" width="11" height="15" rx="5" fill="#57534e" stroke="#292524" stroke-width="2.6"/>
        <!-- Rocky boulder body -->
        <path d="M16 40 C16 24 26 17 40 17 C54 17 64 24 64 40 C64 55 55 61 40 61 C25 61 16 55 16 40 Z" fill="#78716c" stroke="#292524" stroke-width="3" stroke-linejoin="round"/>
        <!-- Flat sunlit rock facets & cracks -->
        <path d="M22 28 L35 21 L52 22 L57 29 L40 27 Z" fill="#a8a29e" opacity="0.72"/>
        <path d="M24 29 L29 36 L26 42" fill="none" stroke="#44403c" stroke-width="2" stroke-linecap="round"/>
        <path d="M55 31 L50 37 L53 43" fill="none" stroke="#44403c" stroke-width="2" stroke-linecap="round"/>
        <!-- Cute tiny moss tuft on rock shoulder -->
        <ellipse cx="26" cy="21" rx="6" ry="3.2" fill="#4ade80" stroke="#14532d" stroke-width="1.4"/>
        <!-- Drumming little rock arms (swing up to tap boulder head: "tık-tık!") -->
        <ellipse class="fm-hand-left" cx="14" cy="44" rx="6" ry="5" fill="#a8a29e" stroke="#292524" stroke-width="2.3"/>
        <ellipse class="fm-hand-right" cx="66" cy="44" rx="6" ry="5" fill="#a8a29e" stroke="#292524" stroke-width="2.3"/>
        <!-- Expressive warm eyes peeking below rocky brow -->
        <circle cx="31" cy="41" r="5" fill="#fef9c3" stroke="#292524" stroke-width="1.8"/>
        <circle cx="31" cy="41" r="2.6" fill="#0f172a"/>
        <circle cx="29.8" cy="39.8" r="1" fill="#ffffff"/>
        <circle cx="49" cy="41" r="5" fill="#fef9c3" stroke="#292524" stroke-width="1.8"/>
        <circle cx="49" cy="41" r="2.6" fill="#0f172a"/>
        <circle cx="47.8" cy="39.8" r="1" fill="#ffffff"/>
        <!-- Singing / drumming rocky mouth -->
        <ellipse class="fm-mouth" cx="40" cy="52" rx="7" ry="4.5" fill="#292524" stroke="#44403c" stroke-width="1.6"/>
      </svg>`;
    case 'titi':
      // MSM Mammott-inspired fluffy white singing mammoth/yeti ("Mamut")
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="26" ry="6" fill="rgba(0,0,0,0.2)"/>
        <!-- Big fluffy white feet -->
        <ellipse cx="27" cy="64" rx="10" ry="6.5" fill="#e2e8f0" stroke="#334155" stroke-width="2.6"/>
        <ellipse cx="53" cy="64" rx="10" ry="6.5" fill="#e2e8f0" stroke="#334155" stroke-width="2.6"/>
        <!-- Chunky fluffy white arms -->
        <ellipse cx="14" cy="47" rx="6.5" ry="10" transform="rotate(14 14 47)" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
        <ellipse cx="66" cy="47" rx="6.5" ry="10" transform="rotate(-14 66 47)" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
        <!-- Fluffy snow-white shaggy body -->
        <path d="M18 39 C15 24 25 14 40 14 C55 14 65 24 62 39 C65 50 58 62 40 62 C22 62 15 50 18 39 Z" fill="#f8fafc" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
        <!-- Top shaggy fur tufts -->
        <circle cx="32" cy="15" r="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="40" cy="13" r="6.5" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <circle cx="48" cy="15" r="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <!-- Erase inner tuft stroke for seamless fluffy silhouette -->
        <ellipse cx="40" cy="23" rx="19" ry="10" fill="#f8fafc"/>
        <!-- Soft icy shadow underside -->
        <ellipse cx="40" cy="54" rx="16" ry="5.5" fill="#e2e8f0" opacity="0.7"/>
        <!-- Cute rosy face & dark glossy eyes -->
        <circle cx="30" cy="36" r="5" fill="#0f172a"/><circle cx="28.3" cy="34.2" r="1.8" fill="#ffffff"/>
        <circle cx="50" cy="36" r="5" fill="#0f172a"/><circle cx="48.3" cy="34.2" r="1.8" fill="#ffffff"/>
        <ellipse cx="22" cy="43" rx="4" ry="2.2" fill="#fbcfe8"/>
        <ellipse cx="58" cy="43" rx="4" ry="2.2" fill="#fbcfe8"/>
        <!-- Wide joyful singing "Bum-Bum!" mouth with cute teeth -->
        <ellipse class="fm-mouth" cx="40" cy="48" rx="10" ry="7" fill="#7f1d1d" stroke="#334155" stroke-width="2.4"/>
        <rect x="33" y="42" width="14" height="3.2" rx="1.4" fill="#ffffff"/>
        <ellipse cx="40" cy="52" rx="5.5" ry="2.8" fill="#fb7185"/>
      </svg>`;
    case 'singir':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="18" ry="5" fill="rgba(0,0,0,0.2)"/>
        <path d="M40 12 L59 38 C64 52 54 66 40 66 C26 66 16 52 21 38 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="32" cy="36" rx="5.5" ry="9" fill="#e0f2fe" opacity="0.75"/>
        <circle cx="32" cy="45" r="4.4" fill="#0f172a"/><circle cx="30.6" cy="43.5" r="1.5" fill="#fff"/>
        <circle cx="48" cy="45" r="4.4" fill="#0f172a"/><circle cx="46.6" cy="43.5" r="1.5" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="6" ry="3.8" fill="#0c4a6e"/>
        <circle cx="63" cy="24" r="4.5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
        <circle cx="17" cy="28" r="3.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
      </svg>`;
    case 'borulu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="20" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <rect x="27" y="59" width="8" height="12" rx="4" fill="#ca8a04" stroke="#713f12" stroke-width="2.3"/>
        <rect x="45" y="59" width="8" height="12" rx="4" fill="#ca8a04" stroke="#713f12" stroke-width="2.3"/>
        <circle cx="40" cy="42" r="22" fill="#facc15" stroke="#713f12" stroke-width="3"/>
        <ellipse cx="32" cy="31" rx="8" ry="5" fill="#fef9c3" opacity="0.8"/>
        <path d="M55 44 L73 36 L73 54 Z" fill="#f59e0b" stroke="#713f12" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="32" cy="39" r="4.5" fill="#0f172a"/><circle cx="30.6" cy="37.4" r="1.6" fill="#fff"/>
        <circle cx="48" cy="39" r="4.5" fill="#0f172a"/><circle cx="46.6" cy="37.4" r="1.6" fill="#fff"/>
        <ellipse class="fm-mouth" cx="46" cy="50" rx="5.5" ry="4" fill="#78350f"/>
      </svg>`;
    case 'piyanos':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="24" ry="6" fill="rgba(0,0,0,0.24)"/>
        <rect x="14" y="28" width="52" height="36" rx="12" fill="#a16207" stroke="#451a03" stroke-width="3"/>
        <rect x="20" y="45" width="7" height="14" rx="2" fill="#fef08a" stroke="#78350f" stroke-width="1.5"/>
        <rect x="29" y="45" width="7" height="14" rx="2" fill="#fde68a" stroke="#78350f" stroke-width="1.5"/>
        <rect x="38" y="45" width="7" height="14" rx="2" fill="#facc15" stroke="#78350f" stroke-width="1.5"/>
        <rect x="47" y="45" width="7" height="14" rx="2" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
        <rect x="56" y="45" width="5" height="14" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="30" cy="36" r="4.3" fill="#0f172a"/><circle cx="28.6" cy="34.6" r="1.5" fill="#fff"/>
        <circle cx="50" cy="36" r="4.3" fill="#0f172a"/><circle cx="48.6" cy="34.6" r="1.5" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="39" rx="4.5" ry="2.8" fill="#451a03"/>
      </svg>`;
    case 'citcit':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <circle cx="27" cy="40" r="15" fill="#a78bfa" stroke="#4c1d95" stroke-width="2.8"/>
        <circle cx="53" cy="40" r="15" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2.8"/>
        <rect x="26" y="54" width="28" height="14" rx="6" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.6"/>
        <circle cx="24" cy="38" r="3.8" fill="#0f172a"/><circle cx="22.8" cy="36.8" r="1.3" fill="#fff"/>
        <circle cx="56" cy="38" r="3.8" fill="#0f172a"/><circle cx="54.8" cy="36.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="6" ry="3.8" fill="#2e1065"/>
        <path d="M18 18 L24 23 M62 18 L56 23" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'firtina':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="23" ry="5.5" fill="rgba(0,0,0,0.18)"/>
        <g fill="#f472b6" stroke="#831843" stroke-width="2.8">
          <circle cx="26" cy="46" r="14"/>
          <circle cx="54" cy="46" r="14"/>
          <circle cx="40" cy="33" r="17"/>
          <ellipse cx="40" cy="50" rx="24" ry="14" stroke="none"/>
        </g>
        <ellipse cx="40" cy="50" rx="24" ry="14" fill="#f9a8d4" opacity="0.65"/>
        <circle cx="31" cy="42" r="4.5" fill="#0f172a"/><circle cx="29.6" cy="40.5" r="1.6" fill="#fff"/>
        <circle cx="49" cy="42" r="4.5" fill="#0f172a"/><circle cx="47.6" cy="40.5" r="1.6" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="7" ry="4.6" fill="#831843"/>
      </svg>`;
    case 'kaktusdavul':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="5.5" fill="rgba(0,0,0,0.2)"/>
        <path d="M22 50 L58 50 L52 68 L28 68 Z" fill="#b45309" stroke="#451a03" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="20" y="45" width="40" height="7" rx="3" fill="#d97706" stroke="#451a03" stroke-width="2.4"/>
        <rect x="28" y="18" width="24" height="29" rx="12" fill="#22c55e" stroke="#14532d" stroke-width="2.6"/>
        <path d="M20 33 C14 33 14 23 21 23 L28 28 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/>
        <path d="M60 33 C66 33 66 23 59 23 L52 28 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/>
        <circle cx="34" cy="30" r="3.8" fill="#0f172a"/><circle cx="32.8" cy="28.8" r="1.2" fill="#fff"/>
        <circle cx="46" cy="30" r="3.8" fill="#0f172a"/><circle cx="44.8" cy="28.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="38" rx="5.5" ry="3.2" fill="#14532d"/>
        <circle cx="40" cy="14" r="4" fill="#f43f5e" stroke="#881337" stroke-width="1.8"/>
      </svg>`;
    case 'karbulutu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="5" fill="rgba(0,0,0,0.16)"/>
        <g fill="#e0f2fe" stroke="#0369a1" stroke-width="2.6">
          <circle cx="24" cy="46" r="13"/>
          <circle cx="56" cy="46" r="13"/>
          <circle cx="40" cy="34" r="18"/>
          <ellipse cx="40" cy="49" rx="24" ry="13" stroke="none"/>
        </g>
        <ellipse cx="40" cy="49" rx="23" ry="12" fill="#f0f9ff" opacity="0.8"/>
        <path d="M40 12 L40 20 M36 16 L44 16" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="32" cy="42" r="4" fill="#0f172a"/><circle cx="30.8" cy="40.8" r="1.3" fill="#fff"/>
        <circle cx="48" cy="42" r="4" fill="#0f172a"/><circle cx="46.8" cy="40.8" r="1.3" fill="#fff"/>
        <ellipse cx="25" cy="47" rx="3.8" ry="2" fill="#93c5fd"/>
        <ellipse cx="55" cy="47" rx="3.8" ry="2" fill="#93c5fd"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3.8" fill="#0c4a6e"/>
      </svg>`;
    case 'buharsaz':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="5.5" fill="rgba(0,0,0,0.2)"/>
        <path d="M54 34 L66 26" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>
        <circle cx="67" cy="20" r="5" fill="#fef9c3" opacity="0.85"/>
        <circle cx="40" cy="45" r="21" fill="#14b8a6" stroke="#134e4a" stroke-width="2.8"/>
        <path d="M23 50 A21 21 0 0 0 57 50 Z" fill="#fb923c"/>
        <rect x="33" y="20" width="14" height="7" rx="3" fill="#facc15" stroke="#78350f" stroke-width="2"/>
        <circle cx="32" cy="41" r="4" fill="#0f172a"/><circle cx="30.8" cy="39.8" r="1.3" fill="#fff"/>
        <circle cx="48" cy="41" r="4" fill="#0f172a"/><circle cx="46.8" cy="39.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3.5" fill="#7c2d12"/>
      </svg>`;
    case 'yildizyaprak':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="20" ry="5" fill="rgba(0,0,0,0.18)"/>
        <path d="M40 16 C20 22 14 48 40 65 C66 48 60 22 40 16 Z" fill="#10b981" stroke="#065f46" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M40 20 L40 62" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
        <polygon points="40,5 43,12 50,12 44,16 46,23 40,19 34,23 36,16 30,12 37,12" fill="#facc15" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="31" cy="41" r="4.1" fill="#0f172a"/><circle cx="29.8" cy="39.8" r="1.3" fill="#fff"/>
        <circle cx="49" cy="41" r="4.1" fill="#0f172a"/><circle cx="47.8" cy="39.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3.6" fill="#064e3b"/>
      </svg>`;
    case 'guneskoro':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="5.5" fill="rgba(0,0,0,0.2)"/>
        <g stroke="#9a3412" stroke-width="2.2" fill="#facc15">
          <polygon points="40,6 45,18 35,18"/>
          <polygon points="14,32 26,28 24,38"/>
          <polygon points="66,32 54,28 56,38"/>
          <polygon points="20,16 30,22 23,28"/>
          <polygon points="60,16 50,22 57,28"/>
        </g>
        <circle cx="40" cy="43" r="22" fill="#fb923c" stroke="#7c2d12" stroke-width="2.8"/>
        <circle cx="40" cy="42" r="14" fill="#fde047" opacity="0.55"/>
        <circle cx="32" cy="40" r="4.2" fill="#0f172a"/><circle cx="30.8" cy="38.8" r="1.4" fill="#fff"/>
        <circle cx="48" cy="40" r="4.2" fill="#0f172a"/><circle cx="46.8" cy="38.8" r="1.4" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="7" ry="4.5" fill="#7c2d12"/>
      </svg>`;
    case 'ejderkorosu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="24" ry="6" fill="rgba(0,0,0,0.26)"/>
        <path d="M18 38 L4 22 L12 46 Z" fill="#38bdf8" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M62 38 L76 22 L68 46 Z" fill="#fb923c" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M26 24 L20 10 L32 20 Z" fill="#facc15" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M54 24 L60 10 L48 20 Z" fill="#facc15" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="40" cy="45" r="22" fill="#7c3aed" stroke="#2e1065" stroke-width="3"/>
        <ellipse cx="40" cy="53" rx="13" ry="10" fill="#10b981" opacity="0.85"/>
        <circle cx="31" cy="39" r="4.4" fill="#fef08a"/><circle cx="31" cy="39" r="2.2" fill="#0f172a"/>
        <circle cx="49" cy="39" r="4.4" fill="#fef08a"/><circle cx="49" cy="39" r="2.2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="7" ry="4" fill="#450a0a"/>
      </svg>`;
    case 'aycicegi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="20" ry="5" fill="rgba(0,0,0,0.2)"/>
        <rect x="37" y="48" width="6" height="20" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
        <circle cx="40" cy="36" r="24" fill="#facc15" stroke="#a16207" stroke-width="2.6"/>
        <circle cx="40" cy="36" r="15" fill="#78350f" stroke="#451a03" stroke-width="2"/>
        <circle cx="34" cy="33" r="3.6" fill="#fef08a"/><circle cx="34" cy="33" r="1.7" fill="#0f172a"/>
        <circle cx="46" cy="33" r="3.6" fill="#fef08a"/><circle cx="46" cy="33" r="1.7" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="42" rx="5.5" ry="3.2" fill="#fde68a"/>
      </svg>`;
    case 'buzdavul':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="22" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <rect x="18" y="34" width="44" height="32" rx="10" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="2.8"/>
        <ellipse cx="40" cy="34" rx="22" ry="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.6"/>
        <circle cx="31" cy="48" r="4" fill="#0f172a"/><circle cx="29.8" cy="46.8" r="1.3" fill="#fff"/>
        <circle cx="49" cy="48" r="4" fill="#0f172a"/><circle cx="47.8" cy="46.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="57" rx="6" ry="3.5" fill="#0c4a6e"/>
      </svg>`;
    case 'mercanzir':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="22" ry="5.5" fill="rgba(0,0,0,0.2)"/>
        <path d="M22 44 C14 30 16 14 26 22 C30 26 32 34 32 42" fill="#fb7185" stroke="#9f1239" stroke-width="2.4"/>
        <path d="M58 44 C66 30 64 14 54 22 C50 26 48 34 48 42" fill="#38bdf8" stroke="#075985" stroke-width="2.4"/>
        <circle cx="40" cy="47" r="20" fill="#f43f5e" stroke="#881337" stroke-width="2.8"/>
        <circle cx="32" cy="44" r="4" fill="#0f172a"/><circle cx="30.8" cy="42.8" r="1.3" fill="#fff"/>
        <circle cx="48" cy="44" r="4" fill="#0f172a"/><circle cx="46.8" cy="42.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6" ry="3.6" fill="#4c0519"/>
      </svg>`;
    case 'ayyildiz':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="21" ry="5" fill="rgba(0,0,0,0.18)"/>
        <path d="M44 16 A24 24 0 1 0 60 56 A18 18 0 1 1 44 16 Z" fill="#818cf8" stroke="#312e81" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="56,16 59,23 66,23 60,27 62,34 56,30 50,34 52,27 46,23 53,23" fill="#fef08a" stroke="#a16207" stroke-width="1.6"/>
        <circle cx="29" cy="41" r="3.8" fill="#0f172a"/><circle cx="28" cy="39.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="34" cy="51" rx="5" ry="3" fill="#1e1b4b"/>
      </svg>`;
    case 'volkandev':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="25" ry="6" fill="rgba(0,0,0,0.26)"/>
        <path d="M12 66 L26 22 L54 22 L68 66 Z" fill="#78350f" stroke="#451a03" stroke-width="2.8" stroke-linejoin="round"/>
        <ellipse cx="40" cy="22" rx="14" ry="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M30 22 L28 38 L34 32 L40 44 L46 31 L52 37 L50 22 Z" fill="#fb923c"/>
        <circle cx="32" cy="48" r="4.2" fill="#fef08a"/><circle cx="32" cy="48" r="2" fill="#0f172a"/>
        <circle cx="48" cy="48" r="4.2" fill="#fef08a"/><circle cx="48" cy="48" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="7.5" ry="4" fill="#450a0a"/>
      </svg>`;
    case 'gokkusagi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="24" ry="5.5" fill="rgba(0,0,0,0.18)"/>
        <path d="M14 54 A26 26 0 0 1 66 54" fill="none" stroke="#ef4444" stroke-width="6"/>
        <path d="M20 54 A20 20 0 0 1 60 54" fill="none" stroke="#facc15" stroke-width="6"/>
        <path d="M26 54 A14 14 0 0 1 54 54" fill="none" stroke="#38bdf8" stroke-width="6"/>
        <circle cx="20" cy="54" r="10" fill="#fff" stroke="#64748b" stroke-width="2"/>
        <circle cx="60" cy="54" r="10" fill="#fff" stroke="#64748b" stroke-width="2"/>
        <circle cx="33" cy="44" r="3.6" fill="#0f172a"/>
        <circle cx="47" cy="44" r="3.6" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="5.5" ry="3.2" fill="#9d174d"/>
      </svg>`;
    case 'sekercali':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="22" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <path d="M18 38 C16 20 30 10 40 16 C50 10 64 20 62 38 C64 56 54 66 40 66 C26 66 16 56 18 38 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.8"/>
        <circle cx="26" cy="24" r="5" fill="#f472b6"/><circle cx="54" cy="24" r="5" fill="#f472b6"/><circle cx="40" cy="18" r="4.5" fill="#fde047"/>
        <circle cx="31" cy="36" r="4" fill="#0f172a"/><circle cx="29.8" cy="34.8" r="1.3" fill="#fff"/>
        <circle cx="49" cy="36" r="4" fill="#0f172a"/><circle cx="47.8" cy="34.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="46" rx="6" ry="3.6" fill="#14532d"/>
        <ellipse cx="48" cy="56" rx="11" ry="8" fill="#d97706" stroke="#78350f" stroke-width="2.2" transform="rotate(-18 48 56)"/>
        <line x1="39" y1="54" x2="22" y2="48" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
    case 'sekerismo':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="22" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <rect x="24" y="12" width="32" height="16" rx="5" fill="#fde047" stroke="#92400e" stroke-width="2.4"/>
        <rect x="18" y="24" width="44" height="6" rx="3" fill="#ec4899" stroke="#831843" stroke-width="2"/>
        <circle cx="40" cy="47" r="20" fill="#f472b6" stroke="#831843" stroke-width="2.8"/>
        <circle cx="32" cy="43" r="4" fill="#0f172a"/><circle cx="30.8" cy="41.8" r="1.3" fill="#fff"/>
        <circle cx="48" cy="43" r="4" fill="#0f172a"/><circle cx="46.8" cy="41.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7" ry="4" fill="#831843"/>
      </svg>`;
    case 'sekersaglak':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="23" ry="5.5" fill="rgba(0,0,0,0.24)"/>
        <polygon points="24,28 20,10 34,24" fill="#34d399" stroke="#065f46" stroke-width="2.2"/>
        <polygon points="56,28 60,10 46,24" fill="#34d399" stroke="#065f46" stroke-width="2.2"/>
        <circle cx="40" cy="46" r="21" fill="#fb923c" stroke="#7c2d12" stroke-width="2.8"/>
        <rect x="23" y="36" width="14" height="9" rx="3" fill="#0f172a"/>
        <rect x="43" y="36" width="14" height="9" rx="3" fill="#0f172a"/>
        <line x1="37" y1="40" x2="43" y2="40" stroke="#0f172a" stroke-width="3"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="7" ry="3.8" fill="#7c2d12"/>
      </svg>`;
    case 'sekersoglak':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="22" ry="5.5" fill="rgba(0,0,0,0.22)"/>
        <circle cx="20" cy="30" r="10" fill="#fef08a" stroke="#a16207" stroke-width="2.2"/>
        <circle cx="60" cy="30" r="10" fill="#fef08a" stroke="#a16207" stroke-width="2.2"/>
        <circle cx="40" cy="46" r="21" fill="#06b6d4" stroke="#0c4a6e" stroke-width="2.8"/>
        <circle cx="31" cy="42" r="4.2" fill="#0f172a"/><circle cx="29.8" cy="40.8" r="1.4" fill="#fff"/>
        <circle cx="49" cy="42" r="4.2" fill="#0f172a"/><circle cx="47.8" cy="40.8" r="1.4" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7" ry="4" fill="#0c4a6e"/>
      </svg>`;
    case 'sekerkutlayan':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="23" ry="5.5" fill="rgba(0,0,0,0.24)"/>
        <path d="M24 26 L20 6 L34 18 L40 4 L46 18 L60 6 L56 26 Z" fill="#fef08a" stroke="#be185d" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="22" fill="#ec4899" stroke="#831843" stroke-width="2.8"/>
        <circle cx="31" cy="42" r="4.3" fill="#fff"/><circle cx="31" cy="42" r="2.2" fill="#0f172a"/>
        <circle cx="49" cy="42" r="4.3" fill="#fff"/><circle cx="49" cy="42" r="2.2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="8" ry="4.8" fill="#4c0519"/>
      </svg>`;
    case 'ghazt':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="20" ry="5" fill="rgba(192,38,211,0.34)"/>
        <circle cx="15" cy="24" r="6" fill="#f0abfc" stroke="#a21caf" stroke-width="2"/>
        <circle cx="65" cy="24" r="6" fill="#f0abfc" stroke="#a21caf" stroke-width="2"/>
        <circle cx="14" cy="48" r="5" fill="#e879f9" stroke="#86198f" stroke-width="2"/>
        <circle cx="66" cy="48" r="5" fill="#e879f9" stroke="#86198f" stroke-width="2"/>
        <polygon points="24,26 19,10 35,20" fill="#d946ef" stroke="#701a75" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="56,26 61,10 45,20" fill="#d946ef" stroke="#701a75" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M22 44 C20 26 29 18 40 18 C51 18 60 26 58 44 C58 58 50 65 40 65 C30 65 22 58 22 44 Z" fill="#c026d3" fill-opacity="0.9" stroke="#701a75" stroke-width="2.6"/>
        <ellipse cx="32" cy="36" rx="4.2" ry="5" fill="#fef08a"/><circle cx="32" cy="36" r="2" fill="#4a044e"/>
        <ellipse cx="48" cy="36" rx="4.2" ry="5" fill="#fef08a"/><circle cx="48" cy="36" r="2" fill="#4a044e"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="6.5" ry="3.8" fill="#4a044e"/>
      </svg>`;
    case 'grumpyre':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(49,46,129,0.42)"/>
        <path d="M24 34 L4 22 L10 40 L6 52 L24 48 Z" fill="#312e81" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M56 34 L76 22 L70 40 L74 52 L56 48 Z" fill="#312e81" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="27,24 22,8 35,20" fill="#4f46e5" stroke="#1e1b4b" stroke-width="2.2"/>
        <polygon points="53,24 58,8 45,20" fill="#4f46e5" stroke="#1e1b4b" stroke-width="2.2"/>
        <circle cx="40" cy="45" r="20" fill="#4338ca" stroke="#1e1b4b" stroke-width="2.8"/>
        <circle cx="32" cy="41" r="4" fill="#c7d2fe"/><circle cx="32" cy="41" r="2" fill="#1e1b4b"/>
        <circle cx="48" cy="41" r="4" fill="#c7d2fe"/><circle cx="48" cy="41" r="2" fill="#1e1b4b"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7.5" ry="4" fill="#1e1b4b"/>
      </svg>`;
    case 'reebro':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(0,0,0,0.3)"/>
        <line x1="40" y1="6" x2="40" y2="18" stroke="#94a3b8" stroke-width="3.2"/>
        <circle cx="40" cy="6" r="4.5" fill="#fb923c" stroke="#7c2d12" stroke-width="1.8"/>
        <rect x="20" y="24" width="40" height="38" rx="10" fill="#ea580c" stroke="#431407" stroke-width="2.8"/>
        <path d="M24 26 C24 14 56 14 56 26 Z" fill="#a5f3fc" fill-opacity="0.72" stroke="#0e7490" stroke-width="2.2"/>
        <ellipse cx="40" cy="23" rx="10" ry="5" fill="#f472b6"/>
        <rect x="25" y="34" width="30" height="12" rx="4" fill="#0f172a"/>
        <circle cx="33" cy="40" r="3.4" fill="#38bdf8"/>
        <circle cx="47" cy="40" r="3.4" fill="#38bdf8"/>
        <rect class="fm-mouth" x="31" y="51" width="18" height="6" rx="2.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      </svg>`;
    case 'jeeode':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(6,182,212,0.38)"/>
        <polygon points="40,6 56,24 62,48 48,66 32,66 18,48 24,24" fill="#22d3ee" stroke="#0e7490" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="40,10 50,26 40,62 30,26" fill="#cffafe" fill-opacity="0.6"/>
        <circle cx="14" cy="36" r="5" fill="#67e8f9" stroke="#0e7490" stroke-width="2"/>
        <circle cx="66" cy="36" r="5" fill="#67e8f9" stroke="#0e7490" stroke-width="2"/>
        <circle cx="32" cy="38" r="4" fill="#083344"/><circle cx="30.8" cy="36.8" r="1.4" fill="#fff"/>
        <circle cx="48" cy="38" r="4" fill="#083344"/><circle cx="46.8" cy="36.8" r="1.4" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3.6" fill="#083344"/>
      </svg>`;
    case 'humbug':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(132,204,22,0.34)"/>
        <ellipse cx="18" cy="32" rx="13" ry="7" fill="#d9f99d" fill-opacity="0.72" stroke="#3f6212" stroke-width="2" transform="rotate(-24 18 32)"/>
        <ellipse cx="62" cy="32" rx="13" ry="7" fill="#d9f99d" fill-opacity="0.72" stroke="#3f6212" stroke-width="2" transform="rotate(24 62 32)"/>
        <ellipse cx="40" cy="46" rx="20" ry="20" fill="#84cc16" stroke="#365314" stroke-width="2.8"/>
        <path d="M23 50 Q40 56 57 50" fill="none" stroke="#365314" stroke-width="4" stroke-linecap="round"/>
        <circle cx="32" cy="39" r="4.2" fill="#0f172a"/><circle cx="30.8" cy="37.8" r="1.4" fill="#bef264"/>
        <circle cx="48" cy="39" r="4.2" fill="#0f172a"/><circle cx="46.8" cy="37.8" r="1.4" fill="#bef264"/>
        <ellipse class="fm-mouth" cx="40" cy="58" rx="6.5" ry="3.4" fill="#1a2e05"/>
      </svg>`;
    case 'whisp':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="19" ry="5" fill="rgba(168,85,247,0.4)"/>
        <path d="M20 44 C18 22 30 12 40 12 C50 12 62 22 60 44 C60 58 50 64 46 66 L40 58 L34 66 C30 64 20 58 20 44 Z" fill="#a855f7" stroke="#3b0764" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="40" cy="14" r="7" fill="#6366f1" stroke="#c4b5fd" stroke-width="2"/>
        <ellipse cx="32" cy="36" rx="4" ry="5" fill="#fef08a"/>
        <ellipse cx="48" cy="36" rx="4" ry="5" fill="#fef08a"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="6.5" ry="4" fill="#3b0764"/>
      </svg>`;
    case 'sox':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(34,211,238,0.36)"/>
        <path d="M18 56 C4 48 6 28 20 34" fill="none" stroke="#22d3ee" stroke-width="6" stroke-linecap="round"/>
        <path d="M62 56 C76 48 74 28 60 34" fill="none" stroke="#22d3ee" stroke-width="6" stroke-linecap="round"/>
        <polygon points="24,26 16,6 35,20" fill="#7c3aed" stroke="#2e1065" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="56,26 64,6 45,20" fill="#7c3aed" stroke="#2e1065" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="20" fill="#8b5cf6" stroke="#2e1065" stroke-width="2.8"/>
        <circle cx="32" cy="41" r="4.2" fill="#22d3ee"/><circle cx="32" cy="41" r="2" fill="#0f172a"/>
        <circle cx="48" cy="41" r="4.2" fill="#22d3ee"/><circle cx="48" cy="41" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="3.6" fill="#2e1065"/>
      </svg>`;
    case 'kaynak':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(234,88,12,0.38)"/>
        <path d="M22 30 Q26 8 36 22 Q44 4 50 20 Q58 10 58 30 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M30 28 Q38 14 44 26 Q48 16 52 28 Z" fill="#fde047"/>
        <circle cx="40" cy="48" r="20" fill="#7c2d12" stroke="#431407" stroke-width="2.8"/>
        <path d="M26 44 Q40 54 54 44" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
        <circle cx="32" cy="42" r="4.2" fill="#fef08a"/><circle cx="32" cy="42" r="2" fill="#431407"/>
        <circle cx="48" cy="42" r="4.2" fill="#fef08a"/><circle cx="48" cy="42" r="2" fill="#431407"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="6.5" ry="3.8" fill="#fb923c"/>
      </svg>`;
    case 'kandilav':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(245,158,11,0.38)"/>
        <rect x="20" y="20" width="6" height="16" rx="2" fill="#fef08a" stroke="#92400e" stroke-width="1.8"/>
        <rect x="37" y="12" width="6" height="22" rx="2" fill="#fef08a" stroke="#92400e" stroke-width="1.8"/>
        <rect x="54" y="20" width="6" height="16" rx="2" fill="#fef08a" stroke="#92400e" stroke-width="1.8"/>
        <path d="M23 12 Q26 16 23 20 Q20 16 23 12 Z" fill="#f97316"/>
        <path d="M40 4 Q44 9 40 13 Q36 9 40 4 Z" fill="#ef4444"/>
        <path d="M57 12 Q60 16 57 20 Q54 16 57 12 Z" fill="#f97316"/>
        <path d="M16 36 C16 62 64 62 64 36 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="45" r="3.8" fill="#fffbeb"/><circle cx="32" cy="45" r="1.8" fill="#451a03"/>
        <circle cx="48" cy="45" r="3.8" fill="#fffbeb"/><circle cx="48" cy="45" r="1.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="5.5" ry="3" fill="#78350f"/>
      </svg>`;
    case 'amberfok':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(217,119,6,0.36)"/>
        <path d="M36 26 Q24 8 16 22" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="16" cy="24" r="6" fill="#fde047" stroke="#b45309" stroke-width="2"/>
        <path d="M44 26 Q56 8 64 22" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="64" cy="24" r="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
        <ellipse cx="40" cy="48" rx="22" ry="18" fill="#d97706" stroke="#451a03" stroke-width="2.8"/>
        <circle cx="31" cy="43" r="4.2" fill="#fff"/><circle cx="31" cy="43" r="2" fill="#0f172a"/>
        <circle cx="49" cy="43" r="4.2" fill="#fff"/><circle cx="49" cy="43" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="7" ry="4" fill="#451a03"/>
      </svg>`;
    case 'kehritambur':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(120,53,15,0.4)"/>
        <circle cx="16" cy="36" r="10" fill="#fb923c" stroke="#451a03" stroke-width="2.4"/>
        <circle cx="64" cy="36" r="10" fill="#fb923c" stroke="#451a03" stroke-width="2.4"/>
        <ellipse cx="40" cy="48" rx="24" ry="18" fill="#b45309" stroke="#451a03" stroke-width="3"/>
        <path d="M22 42 Q40 32 58 42" fill="none" stroke="#facc15" stroke-width="3.2"/>
        <circle cx="32" cy="43" r="3.8" fill="#fef08a"/><circle cx="32" cy="43" r="1.8" fill="#451a03"/>
        <circle cx="48" cy="43" r="3.8" fill="#fef08a"/><circle cx="48" cy="43" r="1.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="7" ry="3.8" fill="#451a03"/>
      </svg>`;
    case 'sazkor':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(101,163,13,0.36)"/>
        <g fill="#f59e0b" stroke="#9a3412" stroke-width="1.8">
          <circle cx="40" cy="18" r="7"/><circle cx="58" cy="28" r="7"/><circle cx="22" cy="28" r="7"/>
          <circle cx="58" cy="48" r="7"/><circle cx="22" cy="48" r="7"/>
        </g>
        <circle cx="40" cy="40" r="19" fill="#65a30d" stroke="#365314" stroke-width="2.8"/>
        <circle cx="32" cy="36" r="4" fill="#fef08a"/><circle cx="32" cy="36" r="1.9" fill="#1a2e05"/>
        <circle cx="48" cy="36" r="4" fill="#fef08a"/><circle cx="48" cy="36" r="1.9" fill="#1a2e05"/>
        <ellipse class="fm-mouth" cx="40" cy="48" rx="6.5" ry="3.8" fill="#365314"/>
      </svg>`;
    case 'buzalev':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(146,64,14,0.4)"/>
        <path d="M22 46 Q8 54 14 34" fill="none" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>
        <path d="M58 46 Q72 54 66 34" fill="none" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>
        <circle cx="40" cy="44" r="22" fill="#92400e" stroke="#451a03" stroke-width="3"/>
        <path d="M28 24 L24 10 L36 20 L40 8 L44 20 L56 10 L52 24 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
        <circle cx="31" cy="40" r="4" fill="#fff"/><circle cx="31" cy="40" r="2" fill="#451a03"/>
        <circle cx="49" cy="40" r="4" fill="#fff"/><circle cx="49" cy="40" r="2" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7" ry="4" fill="#451a03"/>
      </svg>`;
    case 'alevkus':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(249,115,22,0.38)"/>
        <path d="M22 42 Q4 26 14 14 Q26 24 28 38 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M58 42 Q76 26 66 14 Q54 24 52 38 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M34 24 Q40 4 46 24 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="40" cy="44" r="19" fill="#fb923c" stroke="#7c2d12" stroke-width="2.8"/>
        <polygon points="34,48 46,48 40,56" fill="#fef08a" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="32" cy="39" r="4" fill="#fff"/><circle cx="32" cy="39" r="2" fill="#431407"/>
        <circle cx="48" cy="39" r="4" fill="#fff"/><circle cx="48" cy="39" r="2" fill="#431407"/>
      </svg>`;
    case 'alevcan':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(234,179,8,0.38)"/>
        <circle cx="40" cy="14" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M16 58 Q18 20 40 20 Q62 20 64 58 Z" fill="#facc15" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
        <rect x="12" y="54" width="56" height="8" rx="4" fill="#ea580c" stroke="#7c2d12" stroke-width="2.2"/>
        <circle cx="40" cy="64" r="5" fill="#fde047" stroke="#b45309" stroke-width="2"/>
        <circle cx="32" cy="40" r="3.8" fill="#451a03"/>
        <circle cx="48" cy="40" r="3.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="5.5" ry="3" fill="#9a3412"/>
      </svg>`;
    case 'alevino':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(234,88,12,0.4)"/>
        <polygon points="18,46 6,34 16,30 22,40" fill="#facc15" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="62,46 74,34 64,30 58,40" fill="#facc15" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M30 22 L34 8 L40 18 L46 8 L50 22 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="21" fill="#ea580c" stroke="#431407" stroke-width="3"/>
        <circle cx="31" cy="41" r="4.2" fill="#fef08a"/><circle cx="31" cy="41" r="2" fill="#431407"/>
        <circle cx="49" cy="41" r="4.2" fill="#fef08a"/><circle cx="49" cy="41" r="2" fill="#431407"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7.5" ry="4.5" fill="#431407"/>
      </svg>`;
    case 'kraltenor':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(161,98,7,0.36)"/>
        <path d="M26 26 L22 10 L34 19 L40 6 L46 19 L58 10 L54 26 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="21" fill="#eab308" stroke="#713f12" stroke-width="2.8"/>
        <circle cx="31" cy="41" r="4.2" fill="#fff"/><circle cx="31" cy="41" r="2" fill="#422006"/>
        <circle cx="49" cy="41" r="4.2" fill="#fff"/><circle cx="49" cy="41" r="2" fill="#422006"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7" ry="5" fill="#713f12"/>
      </svg>`;
    case 'melekkoro':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(167,139,250,0.34)"/>
        <ellipse cx="16" cy="40" rx="13" ry="8" fill="#ffffff" stroke="#818cf8" stroke-width="2" transform="rotate(-18 16 40)"/>
        <ellipse cx="64" cy="40" rx="13" ry="8" fill="#ffffff" stroke="#818cf8" stroke-width="2" transform="rotate(18 64 40)"/>
        <ellipse cx="40" cy="14" rx="12" ry="4" fill="none" stroke="#facc15" stroke-width="2.8"/>
        <circle cx="40" cy="46" r="20" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.6"/>
        <circle cx="32" cy="41" r="4" fill="#312e81"/><circle cx="30.8" cy="39.8" r="1.4" fill="#fff"/>
        <circle cx="48" cy="41" r="4" fill="#312e81"/><circle cx="46.8" cy="39.8" r="1.4" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="6" ry="4.5" fill="#4338ca"/>
      </svg>`;
    case 'baskoro':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(127,29,29,0.4)"/>
        <rect x="20" y="22" width="40" height="44" rx="14" fill="#7f1d1d" stroke="#450a0a" stroke-width="3"/>
        <path d="M20 34 Q40 24 60 34" fill="none" stroke="#facc15" stroke-width="3.2"/>
        <circle cx="32" cy="41" r="4" fill="#fef08a"/><circle cx="32" cy="41" r="2" fill="#450a0a"/>
        <circle cx="48" cy="41" r="4" fill="#fef08a"/><circle cx="48" cy="41" r="2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="8" ry="5" fill="#450a0a"/>
      </svg>`;
    case 'koroarp':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(56,189,248,0.34)"/>
        <path d="M22 62 C14 28 32 10 54 14 C64 26 62 50 56 62 Z" fill="none" stroke="#facc15" stroke-width="5" stroke-linejoin="round"/>
        <line x1="30" y1="20" x2="30" y2="60" stroke="#fef08a" stroke-width="1.8"/>
        <line x1="38" y1="16" x2="38" y2="60" stroke="#fef08a" stroke-width="1.8"/>
        <line x1="46" y1="16" x2="46" y2="60" stroke="#fef08a" stroke-width="1.8"/>
        <circle cx="40" cy="46" r="14" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6"/>
        <circle cx="34" cy="43" r="3" fill="#0f172a"/>
        <circle cx="46" cy="43" r="3" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="5" ry="3" fill="#0c4a6e"/>
      </svg>`;
    case 'korosef':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(79,70,229,0.4)"/>
        <path d="M24 26 L20 6 L34 18 L40 4 L46 18 L60 6 L56 26 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="21" fill="#4f46e5" stroke="#1e1b4b" stroke-width="3"/>
        <polygon points="34,58 40,62 46,58 46,66 40,62 34,66" fill="#facc15"/>
        <line x1="56" y1="48" x2="72" y2="26" stroke="#fef08a" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="72" cy="26" r="4" fill="#fde047"/>
        <circle cx="32" cy="41" r="4.2" fill="#fff"/><circle cx="32" cy="41" r="2" fill="#1e1b4b"/>
        <circle cx="48" cy="41" r="4.2" fill="#fff"/><circle cx="48" cy="41" r="2" fill="#1e1b4b"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="6.5" ry="4.2" fill="#1e1b4b"/>
      </svg>`;
    case 'kristalkral':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="71" rx="25" ry="6" fill="rgba(0,0,0,0.26)"/>
        <path d="M22 26 L18 8 L32 18 L40 4 L48 18 L62 8 L58 26 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="40,18 62,38 54,66 26,66 18,38" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="40,18 52,38 40,64 28,38" fill="#e0f2fe" opacity="0.65"/>
        <circle cx="31" cy="42" r="4.2" fill="#0f172a"/><circle cx="29.8" cy="40.8" r="1.4" fill="#fff"/>
        <circle cx="49" cy="42" r="4.2" fill="#0f172a"/><circle cx="47.8" cy="40.8" r="1.4" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="7" ry="4" fill="#1e3a8a"/>
      </svg>`;
    case 'stogg':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(234,88,12,0.4)"/>
        <rect x="18" y="34" width="44" height="30" rx="8" fill="#7c2d12" stroke="#431407" stroke-width="2.8"/>
        <polygon points="24,34 30,18 38,34" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
        <polygon points="38,34 44,16 52,34" fill="#fb923c" stroke="#9a3412" stroke-width="1.8"/>
        <line x1="22" y1="48" x2="58" y2="48" stroke="#f97316" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="30" cy="42" r="4" fill="#fef08a"/><circle cx="30" cy="42" r="2" fill="#431407"/>
        <circle cx="50" cy="42" r="4" fill="#fef08a"/><circle cx="50" cy="42" r="2" fill="#431407"/>
        <ellipse class="fm-mouth" cx="40" cy="57" rx="7" ry="3.8" fill="#f97316"/>
      </svg>`;
    case 'glowl':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(244,114,182,0.38)"/>
        <path d="M22 44 Q4 24 18 14 Q28 24 28 38 Z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M58 44 Q76 24 62 14 Q52 24 52 38 Z" fill="#fde047" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="20" fill="#f472b6" stroke="#831843" stroke-width="2.8"/>
        <circle cx="32" cy="41" r="4" fill="#fff"/><circle cx="32" cy="41" r="2" fill="#831843"/>
        <circle cx="48" cy="41" r="4" fill="#fff"/><circle cx="48" cy="41" r="2" fill="#831843"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="4" fill="#831843"/>
      </svg>`;
    case 'floogull':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(234,179,8,0.38)"/>
        <path d="M20 42 Q8 30 14 20 Q24 28 26 40 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        <path d="M60 42 Q72 30 66 20 Q56 28 54 40 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>
        <circle cx="40" cy="44" r="20" fill="#eab308" stroke="#713f12" stroke-width="2.8"/>
        <polygon points="35,47 45,47 40,66" fill="#fb923c" stroke="#7c2d12" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse class="fm-mouth" cx="40" cy="64" rx="7" ry="3.2" fill="#fef08a" stroke="#7c2d12" stroke-width="1.6"/>
        <circle cx="32" cy="38" r="4.2" fill="#fff"/><circle cx="32" cy="38" r="2" fill="#451a03"/>
        <circle cx="48" cy="38" r="4.2" fill="#fff"/><circle cx="48" cy="38" r="2" fill="#451a03"/>
      </svg>`;
    case 'repatillo':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(249,115,22,0.38)"/>
        <ellipse cx="40" cy="48" rx="24" ry="18" fill="#f97316" stroke="#7c2d12" stroke-width="2.8"/>
        <path d="M20 44 Q40 34 60 44" fill="none" stroke="#fef08a" stroke-width="3.6"/>
        <path d="M22 54 Q40 46 58 54" fill="none" stroke="#fed7aa" stroke-width="3"/>
        <circle cx="31" cy="38" r="4" fill="#fff"/><circle cx="31" cy="38" r="2" fill="#431407"/>
        <circle cx="49" cy="38" r="4" fill="#fff"/><circle cx="49" cy="38" r="2" fill="#431407"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="6" ry="3.4" fill="#431407"/>
      </svg>`;
    case 'barrb':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(251,113,133,0.38)"/>
        <circle cx="24" cy="32" r="9" fill="#65a30d" stroke="#365314" stroke-width="2.2"/>
        <circle cx="56" cy="32" r="9" fill="#65a30d" stroke="#365314" stroke-width="2.2"/>
        <circle cx="40" cy="24" r="10" fill="#fb7185" stroke="#881337" stroke-width="2.2"/>
        <circle cx="40" cy="46" r="21" fill="#f43f5e" stroke="#881337" stroke-width="2.8"/>
        <circle cx="31" cy="42" r="4.2" fill="#fef08a"/><circle cx="31" cy="42" r="2" fill="#4c0519"/>
        <circle cx="49" cy="42" r="4.2" fill="#fef08a"/><circle cx="49" cy="42" r="2" fill="#4c0519"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="7" ry="4.4" fill="#4c0519"/>
      </svg>`;
    case 'tring':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="26" ry="6" fill="rgba(180,83,9,0.42)"/>
        <polygon points="40,8 68,62 12,62" fill="#b45309" stroke="#451a03" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="40,16 58,56 22,56" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        <circle class="fm-hand-left" cx="14" cy="48" r="6" fill="#f59e0b" stroke="#451a03" stroke-width="2"/>
        <circle class="fm-hand-right" cx="66" cy="48" r="6" fill="#f59e0b" stroke="#451a03" stroke-width="2"/>
        <circle cx="32" cy="40" r="3.8" fill="#451a03"/><circle cx="48" cy="40" r="3.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6.5" ry="3.8" fill="#451a03"/>
      </svg>`;
    case 'alevkiz_fh':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(251,113,133,0.38)"/>
        <path d="M22 36 Q6 22 14 10 Q24 22 26 36 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <path d="M58 36 Q74 22 66 10 Q56 22 54 36 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <path d="M28 24 Q40 8 52 24 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="40" cy="46" r="20" fill="#fb7185" stroke="#881337" stroke-width="2.8"/>
        <circle cx="31" cy="41" r="4.2" fill="#fff"/><circle cx="31" cy="41" r="2" fill="#4c0519"/>
        <circle cx="49" cy="41" r="4.2" fill="#fff"/><circle cx="49" cy="41" r="2" fill="#4c0519"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="4" fill="#881337"/>
      </svg>`;
    case 'alevsiniri':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(220,38,38,0.44)"/>
        <g class="fm-angry-flame">
          <path d="M20 32 Q22 6 34 20 Q40 0 48 18 Q58 6 60 32 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M28 30 Q34 12 40 22 Q46 10 52 30 Z" fill="#fde047"/>
        </g>
        <circle cx="40" cy="48" r="21" fill="#dc2626" stroke="#450a0a" stroke-width="3"/>
        <line x1="25" y1="36" x2="36" y2="41" stroke="#450a0a" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="55" y1="36" x2="44" y2="41" stroke="#450a0a" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="31" cy="45" r="4" fill="#fef08a"/><circle cx="31" cy="45" r="2" fill="#450a0a"/>
        <circle cx="49" cy="45" r="4" fill="#fef08a"/><circle cx="49" cy="45" r="2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="57" rx="8" ry="4.5" fill="#450a0a"/>
      </svg>`;
    case 'ateskulu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(100,116,139,0.4)"/>
        <circle cx="26" cy="30" r="10" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <circle cx="54" cy="30" r="10" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <circle cx="40" cy="46" r="22" fill="#64748b" stroke="#1e293b" stroke-width="2.8"/>
        <circle cx="28" cy="50" r="3" fill="#fb923c"/><circle cx="52" cy="48" r="2.6" fill="#fde047"/>
        <circle cx="32" cy="41" r="4" fill="#fef08a"/><circle cx="32" cy="41" r="2" fill="#0f172a"/>
        <circle cx="48" cy="41" r="4" fill="#fef08a"/><circle cx="48" cy="41" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="6.5" ry="3.8" fill="#1e293b"/>
      </svg>`;
    case 'boskus':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(59,130,246,0.38)"/>
        <circle cx="40" cy="44" r="21" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.8"/>
        <rect x="35" y="42" width="10" height="22" rx="5" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.2"/>
        <circle cx="31" cy="36" r="4.2" fill="#fff"/><circle cx="31" cy="36" r="2" fill="#0f172a"/>
        <circle cx="49" cy="36" r="4.2" fill="#fff"/><circle cx="49" cy="36" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="9" ry="4" fill="#1e3a8a"/>
      </svg>`;
    case 'whaddle':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(251,113,133,0.38)"/>
        <circle cx="40" cy="46" r="22" fill="#fb7185" stroke="#881337" stroke-width="2.8"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="11" ry="6" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
        <circle cx="31" cy="37" r="4.2" fill="#fff"/><circle cx="31" cy="37" r="2" fill="#0f172a"/>
        <circle cx="49" cy="37" r="4.2" fill="#fff"/><circle cx="49" cy="37" r="2" fill="#0f172a"/>
      </svg>`;
    case 'woolabee':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(245,158,11,0.3)"/>
        <ellipse cx="18" cy="40" rx="10" ry="6" fill="#fde68a" stroke="#92400e" stroke-width="2" transform="rotate(-24 18 40)"/>
        <ellipse cx="62" cy="40" rx="10" ry="6" fill="#fde68a" stroke="#92400e" stroke-width="2" transform="rotate(24 62 40)"/>
        <circle cx="28" cy="28" r="11" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
        <circle cx="52" cy="28" r="11" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
        <circle cx="40" cy="24" r="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
        <circle cx="40" cy="46" r="19" fill="#fef3c7" stroke="#92400e" stroke-width="2.6"/>
        <circle cx="32" cy="43" r="3.8" fill="#451a03"/>
        <circle cx="48" cy="43" r="3.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6" ry="3.8" fill="#78350f"/>
      </svg>`;
    case 'wynq':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(192,132,252,0.4)"/>
        <ellipse cx="40" cy="48" rx="24" ry="20" fill="#c084fc" stroke="#581c87" stroke-width="3"/>
        <circle cx="40" cy="36" r="10" fill="#fff" stroke="#581c87" stroke-width="2.2"/>
        <circle cx="40" cy="36" r="4.6" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="11" ry="5" fill="#f472b6" stroke="#831843" stroke-width="2"/>
      </svg>`;
    case 'sneyser':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="26" ry="6" fill="rgba(14,116,144,0.42)"/>
        <ellipse cx="40" cy="24" rx="14" ry="6" fill="#67e8f9" stroke="#e0f2fe" stroke-width="2"/>
        <circle cx="36" cy="14" r="3.5" fill="#e0f2fe"/><circle cx="46" cy="10" r="2.8" fill="#a5f3fc"/>
        <rect x="16" y="28" width="48" height="38" rx="14" fill="#0e7490" stroke="#083344" stroke-width="3"/>
        <circle cx="30" cy="42" r="4.2" fill="#fef08a"/><circle cx="30" cy="42" r="2" fill="#083344"/>
        <circle cx="50" cy="42" r="4.2" fill="#fef08a"/><circle cx="50" cy="42" r="2" fill="#083344"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="10" ry="4.5" fill="#083344"/>
      </svg>`;
    case 'bulbul':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(244,114,182,0.36)"/>
        <path d="M22 44 Q6 28 16 18 Q26 28 28 40 Z" fill="#f472b6" stroke="#831843" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M58 44 Q74 28 64 18 Q54 28 52 40 Z" fill="#f472b6" stroke="#831843" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 24 L38 10 L42 20 L48 12 L48 24 Z" fill="#ec4899" stroke="#831843" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="40" cy="45" r="19" fill="#f9a8d4" stroke="#831843" stroke-width="2.8"/>
        <polygon class="fm-mouth" points="34,48 46,48 40,58" fill="#fde047" stroke="#92400e" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="32" cy="39" r="4" fill="#fff"/><circle cx="32" cy="39" r="2" fill="#0f172a"/>
        <circle cx="48" cy="39" r="4" fill="#fff"/><circle cx="48" cy="39" r="2" fill="#0f172a"/>
      </svg>`;
    case 'suatesi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(249,115,22,0.38)"/>
        <path d="M38 26 Q24 8 18 22" fill="none" stroke="#9a3412" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="18" cy="23" r="5.5" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6"/>
        <path d="M42 26 Q56 8 62 22" fill="none" stroke="#9a3412" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="62" cy="23" r="5.5" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
        <ellipse cx="40" cy="48" rx="22" ry="18" fill="#f97316" stroke="#7c2d12" stroke-width="2.8"/>
        <circle cx="31" cy="43" r="4" fill="#fff"/><circle cx="31" cy="43" r="2" fill="#0f172a"/>
        <circle cx="49" cy="43" r="4" fill="#fff"/><circle cx="49" cy="43" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="8" ry="4.5" fill="#431407"/>
      </svg>`;
    case 'suparmagi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(56,189,248,0.4)"/>
        <circle cx="18" cy="60" r="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
        <circle cx="62" cy="60" r="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
        <path d="M18 52 C16 26 28 16 40 16 C52 16 64 26 62 52 C62 62 52 68 40 68 C28 68 18 62 18 52 Z" fill="#38bdf8" fill-opacity="0.88" stroke="#0369a1" stroke-width="2.8"/>
        <ellipse cx="32" cy="30" rx="8" ry="4.5" fill="#e0f2fe" opacity="0.72"/>
        <circle cx="31" cy="42" r="4.5" fill="#fff"/><circle cx="31" cy="42" r="2.2" fill="#0f172a"/>
        <circle cx="49" cy="42" r="4.5" fill="#fff"/><circle cx="49" cy="42" r="2.2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="7.5" ry="4.5" fill="#0c4a6e"/>
      </svg>`;
    case 'alevkiz_oasis':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="22" ry="5.5" fill="rgba(251,113,133,0.38)"/>
        <path d="M22 36 Q6 22 14 10 Q24 22 26 36 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <path d="M58 36 Q74 22 66 10 Q56 22 54 36 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>
        <path d="M28 24 Q40 8 52 24 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        <circle cx="40" cy="46" r="20" fill="#fb7185" stroke="#881337" stroke-width="2.8"/>
        <circle cx="31" cy="41" r="4.2" fill="#fff"/><circle cx="31" cy="41" r="2" fill="#4c0519"/>
        <circle cx="49" cy="41" r="4.2" fill="#fff"/><circle cx="49" cy="41" r="2" fill="#4c0519"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="4" fill="#881337"/>
      </svg>`;
    case 'nasrettin':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(13,148,136,0.4)"/>
        <!-- White turban (kavuk) -->
        <ellipse cx="40" cy="22" rx="20" ry="12" fill="#f8fafc" stroke="#334155" stroke-width="2.6"/>
        <path d="M24 22 Q40 12 56 22" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
        <circle cx="40" cy="18" r="4" fill="#0d9488"/>
        <!-- Body & cheerful face -->
        <circle cx="40" cy="46" r="20" fill="#0d9488" stroke="#115e59" stroke-width="2.8"/>
        <circle cx="40" cy="44" r="14" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
        <!-- Cute white beard -->
        <path d="M26 48 Q40 68 54 48 Q46 56 40 54 Q34 56 26 48 Z" fill="#ffffff" stroke="#475569" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="33" cy="41" r="3.4" fill="#0f172a"/><circle cx="32" cy="39.8" r="1.2" fill="#fff"/>
        <circle cx="47" cy="41" r="3.4" fill="#0f172a"/><circle cx="46" cy="39.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="5.5" ry="3" fill="#9a3412"/>
        <!-- Little saz/bağlama neck -->
        <line x1="56" y1="60" x2="72" y2="38" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="54" cy="61" rx="8" ry="6" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      </svg>`;
    case 'ruzgarci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="20" ry="5" fill="rgba(148,163,184,0.38)"/>
        <path d="M18 54 Q40 68 62 54 Q52 40 40 42 Q28 40 18 54 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>
        <circle cx="40" cy="38" r="19" fill="#e2e8f0" stroke="#334155" stroke-width="2.8"/>
        <circle cx="32" cy="34" r="4" fill="#0f172a"/><circle cx="30.8" cy="32.8" r="1.3" fill="#fff"/>
        <circle cx="48" cy="34" r="4" fill="#0f172a"/><circle cx="46.8" cy="32.8" r="1.3" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="45" rx="6" ry="3.4" fill="#334155"/>
      </svg>`;
    case 'simsekdavul':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="24" ry="5.5" fill="rgba(51,65,85,0.44)"/>
        <polygon points="44,4 32,22 41,22 36,34 52,16 42,16" fill="#fde047" stroke="#a16207" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="18" y="30" width="44" height="36" rx="12" fill="#334155" stroke="#0f172a" stroke-width="3"/>
        <circle class="fm-hand-left" cx="12" cy="48" r="6" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
        <circle class="fm-hand-right" cx="68" cy="48" r="6" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
        <circle cx="31" cy="43" r="4" fill="#fde047"/><circle cx="31" cy="43" r="2" fill="#0f172a"/>
        <circle cx="49" cy="43" r="4" fill="#fde047"/><circle cx="49" cy="43" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="7" ry="4" fill="#0f172a"/>
      </svg>`;
    case 'gokgurultusu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(15,23,42,0.45)"/>
        <circle cx="24" cy="36" r="15" fill="#1e293b" stroke="#475569" stroke-width="2.4"/>
        <circle cx="56" cy="36" r="15" fill="#1e293b" stroke="#475569" stroke-width="2.4"/>
        <circle cx="40" cy="30" r="18" fill="#334155" stroke="#64748b" stroke-width="2.6"/>
        <ellipse cx="40" cy="48" rx="24" ry="16" fill="#1e293b" stroke="#0f172a" stroke-width="2.8"/>
        <circle cx="31" cy="42" r="4.2" fill="#38bdf8"/><circle cx="31" cy="42" r="2" fill="#0f172a"/>
        <circle cx="49" cy="42" r="4.2" fill="#38bdf8"/><circle cx="49" cy="42" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="8.5" ry="4.5" fill="#0f172a"/>
      </svg>`;
    case 'yagmurcan':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(2,132,199,0.38)"/>
        <path d="M18 26 A22 14 0 0 1 62 26 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>
        <path d="M40 28 C54 38 58 52 54 62 C50 68 30 68 26 62 C22 52 26 38 40 28 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.8"/>
        <circle cx="33" cy="46" r="4" fill="#fff"/><circle cx="33" cy="46" r="2" fill="#0f172a"/>
        <circle cx="47" cy="46" r="4" fill="#fff"/><circle cx="47" cy="46" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="57" rx="5.5" ry="3.2" fill="#0c4a6e"/>
      </svg>`;
    case 'firtinakrali':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="25" ry="6" fill="rgba(253,224,71,0.4)"/>
        <path d="M22 26 L18 6 L32 18 L40 4 L48 18 L62 6 L58 26 Z" fill="#fde047" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="18,40 4,24 14,22 24,34" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
        <polygon points="62,40 76,24 66,22 56,34" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
        <circle cx="40" cy="46" r="21" fill="#4338ca" stroke="#1e1b4b" stroke-width="3"/>
        <circle cx="31" cy="41" r="4.4" fill="#fde047"/><circle cx="31" cy="41" r="2" fill="#1e1b4b"/>
        <circle cx="49" cy="41" r="4.4" fill="#fde047"/><circle cx="49" cy="41" r="2" fill="#1e1b4b"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7.5" ry="4.5" fill="#1e1b4b"/>
      </svg>`;
    case 'simsek':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="21" ry="5" fill="rgba(250,204,21,0.45)"/>
        <polygon points="46,6 22,42 38,42 30,70 60,34 44,34" fill="#fde047" stroke="#a16207" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="36" cy="36" r="3.4" fill="#0f172a"/>
        <circle cx="46" cy="36" r="3.4" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="41" cy="45" rx="5.5" ry="3.2" fill="#a16207"/>
        <circle cx="16" cy="24" r="3" fill="#38bdf8"/><circle cx="64" cy="48" r="3" fill="#38bdf8"/>
      </svg>`;
    case 'simsekcani':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="72" rx="23" ry="5.5" fill="rgba(56,189,248,0.42)"/>
        <polygon points="40,4 32,16 40,16 36,24 48,12 40,12" fill="#fde047" stroke="#a16207" stroke-width="1.6"/>
        <path d="M16 58 Q18 22 40 22 Q62 22 64 58 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
        <rect x="12" y="54" width="56" height="8" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2.2"/>
        <circle cx="40" cy="64" r="5" fill="#fef08a" stroke="#a16207" stroke-width="2"/>
        <circle cx="32" cy="41" r="3.8" fill="#0c4a6e"/>
        <circle cx="48" cy="41" r="3.8" fill="#0c4a6e"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.5" ry="3" fill="#0c4a6e"/>
      </svg>`;
    case 'sandalyeci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(120,53,15,0.34)"/>
        <rect x="20" y="10" width="40" height="32" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2.8"/>
        <rect x="16" y="40" width="48" height="12" rx="4" fill="#b45309" stroke="#451a03" stroke-width="2.6"/>
        <rect x="20" y="52" width="8" height="20" rx="3" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
        <rect x="52" y="52" width="8" height="20" rx="3" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
        <circle cx="32" cy="24" r="4" fill="#fff"/><circle cx="32" cy="24" r="2" fill="#451a03"/>
        <circle cx="48" cy="24" r="4" fill="#fff"/><circle cx="48" cy="24" r="2" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="34" rx="6" ry="3.2" fill="#451a03"/>
      </svg>`;
    case 'guguksaat':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(120,53,15,0.36)"/>
        <polygon points="16,24 40,6 64,24" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="22" y="22" width="36" height="46" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2.8"/>
        <circle cx="40" cy="40" r="13" fill="#fef3c7" stroke="#78350f" stroke-width="2.4"/>
        <line x1="40" y1="40" x2="40" y2="31" stroke="#451a03" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="40" y1="40" x2="47" y2="42" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
        <circle cx="35" cy="37" r="2" fill="#0f172a"/>
        <circle cx="45" cy="37" r="2" fill="#0f172a"/>
        <circle cx="40" cy="60" r="4.5" fill="#facc15" stroke="#a16207" stroke-width="1.8"/>
      </svg>`;
    case 'caydanlik':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(154,52,18,0.34)"/>
        <path d="M16 42 Q8 28 20 26" fill="none" stroke="#c2410c" stroke-width="6" stroke-linecap="round"/>
        <path d="M58 34 Q72 28 68 48 Q64 56 56 54" fill="none" stroke="#9a3412" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="40" cy="48" rx="22" ry="18" fill="#ea580c" stroke="#7c2d12" stroke-width="2.8"/>
        <ellipse cx="40" cy="30" rx="13" ry="5" fill="#fb923c" stroke="#7c2d12" stroke-width="2.4"/>
        <circle cx="40" cy="22" r="4.5" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        <circle cx="32" cy="46" r="3.8" fill="#fff"/><circle cx="32" cy="46" r="2" fill="#451a03"/>
        <circle cx="48" cy="46" r="3.8" fill="#fff"/><circle cx="48" cy="46" r="2" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="5.5" ry="3" fill="#451a03"/>
      </svg>`;
    case 'sobabas':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5.5" fill="rgba(28,25,23,0.4)"/>
        <rect x="34" y="6" width="12" height="16" rx="2" fill="#57534e" stroke="#1c1917" stroke-width="2.4"/>
        <rect x="18" y="20" width="44" height="46" rx="10" fill="#44403c" stroke="#1c1917" stroke-width="3"/>
        <rect x="26" y="42" width="28" height="18" rx="5" fill="#1c1917" stroke="#f97316" stroke-width="2.2"/>
        <path d="M32 58 Q36 46 40 50 Q44 42 48 58 Z" fill="#fb923c"/>
        <path d="M36 58 Q40 49 44 58 Z" fill="#fde047"/>
        <circle cx="31" cy="31" r="3.8" fill="#fde047"/><circle cx="31" cy="31" r="1.8" fill="#1c1917"/>
        <circle cx="49" cy="31" r="3.8" fill="#fde047"/><circle cx="49" cy="31" r="1.8" fill="#1c1917"/>
      </svg>`;
    case 'kokukitap':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(120,53,15,0.34)"/>
        <path d="M12 22 Q26 16 40 24 Q54 16 68 22 V62 Q54 56 40 64 Q26 56 12 62 Z" fill="#fef3c7" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
        <line x1="40" y1="24" x2="40" y2="64" stroke="#92400e" stroke-width="2.6"/>
        <rect x="18" y="30" width="14" height="3" rx="1.5" fill="#d97706"/>
        <rect x="48" y="30" width="14" height="3" rx="1.5" fill="#d97706"/>
        <circle cx="28" cy="44" r="3.8" fill="#0f172a"/><circle cx="27" cy="42.8" r="1.2" fill="#fff"/>
        <circle cx="52" cy="44" r="3.8" fill="#0f172a"/><circle cx="51" cy="42.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="5.5" ry="3" fill="#7c2d12"/>
      </svg>`;
    case 'evkrali':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="6" fill="rgba(220,38,38,0.34)"/>
        <polygon points="10,36 40,8 70,36" fill="#dc2626" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M30 14 L34 6 L40 12 L46 6 L50 14 Z" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
        <rect x="18" y="34" width="44" height="34" rx="8" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>
        <circle cx="31" cy="47" r="4.2" fill="#7c2d12"/><circle cx="29.8" cy="45.8" r="1.4" fill="#fde047"/>
        <circle cx="49" cy="47" r="4.2" fill="#7c2d12"/><circle cx="47.8" cy="45.8" r="1.4" fill="#fde047"/>
        <ellipse class="fm-mouth" cx="40" cy="58" rx="7.5" ry="4.5" fill="#92400e"/>
      </svg>`;
    case 'kalemci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="18" ry="5" fill="rgba(180,83,9,0.28)"/>
        <rect x="28" y="10" width="24" height="10" rx="4" fill="#ec4899" stroke="#831843" stroke-width="2.4"/>
        <rect x="28" y="18" width="24" height="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <rect x="28" y="24" width="24" height="32" fill="#facc15" stroke="#a16207" stroke-width="2.6"/>
        <polygon points="28,56 52,56 40,72" fill="#fde68a" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="36,66 44,66 40,72" fill="#1e293b"/>
        <circle cx="35" cy="36" r="3.4" fill="#0f172a"/><circle cx="34" cy="34.8" r="1.1" fill="#fff"/>
        <circle cx="45" cy="36" r="3.4" fill="#0f172a"/><circle cx="44" cy="34.8" r="1.1" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="46" rx="5" ry="2.8" fill="#854d0e"/>
      </svg>`;
    case 'kagitci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(100,116,139,0.28)"/>
        <path d="M20 12 H50 L62 24 V66 H20 Z" fill="#f8fafc" stroke="#475569" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M50 12 V24 H62 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="27" y1="26" x2="45" y2="26" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="27" y1="54" x2="53" y2="54" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="27" y1="60" x2="47" y2="60" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="33" cy="38" r="3.8" fill="#0f172a"/><circle cx="31.8" cy="36.8" r="1.2" fill="#fff"/>
        <circle cx="47" cy="38" r="3.8" fill="#0f172a"/><circle cx="45.8" cy="36.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="46" rx="5.2" ry="2.8" fill="#475569"/>
      </svg>`;
    case 'masaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="28" ry="5.5" fill="rgba(120,53,15,0.34)"/>
        <rect x="14" y="40" width="9" height="28" rx="3" fill="#78350f" stroke="#451a03" stroke-width="2.2"/>
        <rect x="57" y="40" width="9" height="28" rx="3" fill="#78350f" stroke="#451a03" stroke-width="2.2"/>
        <rect x="26" y="42" width="7" height="22" rx="2" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
        <rect x="47" y="42" width="7" height="22" rx="2" fill="#92400e" stroke="#451a03" stroke-width="1.8"/>
        <polygon points="6,36 18,22 62,22 74,36" fill="#d97706" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="6" y="34" width="68" height="10" rx="4" fill="#b45309" stroke="#451a03" stroke-width="2.6"/>
        <circle cx="31" cy="31" r="3.6" fill="#fff"/><circle cx="31" cy="31" r="1.8" fill="#451a03"/>
        <circle cx="49" cy="31" r="3.6" fill="#fff"/><circle cx="49" cy="31" r="1.8" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="39" rx="5.5" ry="2.6" fill="#451a03"/>
      </svg>`;
    case 'telefoncu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(37,99,235,0.34)"/>
        <rect x="20" y="10" width="40" height="58" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
        <rect x="24" y="16" width="32" height="40" rx="5" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.8"/>
        <rect x="34" y="12.5" width="12" height="2.4" rx="1.2" fill="#64748b"/>
        <circle cx="40" cy="62" r="3" fill="#94a3b8"/>
        <circle cx="33" cy="32" r="4" fill="#fff"/><circle cx="33" cy="32" r="2" fill="#0f172a"/>
        <circle cx="47" cy="32" r="4" fill="#fff"/><circle cx="47" cy="32" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="44" rx="6" ry="3.2" fill="#fde047"/>
        <path d="M12 24 Q8 16 14 10" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M68 24 Q72 16 66 10" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    case 'kiyafetci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(219,39,119,0.3)"/>
        <path d="M24 18 L10 30 L20 40 L26 34 V66 H54 V34 L60 40 L70 30 L56 18 Q40 28 24 18 Z" fill="#ec4899" stroke="#831843" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M30 19 Q40 29 50 19" fill="none" stroke="#fbcfe8" stroke-width="3" stroke-linecap="round"/>
        <circle cx="33" cy="40" r="3.8" fill="#fff"/><circle cx="33" cy="40" r="2" fill="#831843"/>
        <circle cx="47" cy="40" r="3.8" fill="#fff"/><circle cx="47" cy="40" r="2" fill="#831843"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3.2" fill="#831843"/>
      </svg>`;
    case 'yemekci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(234,88,12,0.32)"/>
        <path d="M30 18 Q26 10 32 6" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
        <path d="M44 16 Q40 8 46 4" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="40" cy="34" rx="26" ry="12" fill="#fde047" stroke="#9a3412" stroke-width="2.4"/>
        <circle cx="29" cy="30" r="5" fill="#991b1b" stroke="#450a0a" stroke-width="1.4"/>
        <circle cx="42" cy="27" r="5.4" fill="#991b1b" stroke="#450a0a" stroke-width="1.4"/>
        <circle cx="52" cy="32" r="4.6" fill="#991b1b" stroke="#450a0a" stroke-width="1.4"/>
        <path d="M12 36 Q14 68 40 68 Q66 68 68 36 Z" fill="#f97316" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="31" cy="49" r="3.8" fill="#fff"/><circle cx="31" cy="49" r="2" fill="#451a03"/>
        <circle cx="49" cy="49" r="3.8" fill="#fff"/><circle cx="49" cy="49" r="2" fill="#451a03"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="6" ry="3.2" fill="#7c2d12"/>
      </svg>`;
    case 'peceteci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(148,163,184,0.3)"/>
        <path d="M18 46 Q14 18 32 14 Q42 8 50 18 Q68 18 62 46 Q64 62 40 64 Q16 62 18 46 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M26 30 Q40 22 54 32" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="32" cy="42" r="3.8" fill="#0f172a"/><circle cx="30.8" cy="40.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="42" r="3.8" fill="#0f172a"/><circle cx="46.8" cy="40.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="5.2" ry="2.8" fill="#64748b"/>
      </svg>`;
    case 'tuvaletci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5.5" fill="rgba(56,189,248,0.32)"/>
        <rect x="20" y="10" width="40" height="24" rx="5" fill="#f0f9ff" stroke="#334155" stroke-width="2.8"/>
        <rect x="16" y="7" width="48" height="6" rx="3" fill="#e0f2fe" stroke="#334155" stroke-width="2.2"/>
        <rect x="24" y="18" width="9" height="4" rx="2" fill="#94a3b8"/>
        <path d="M18 36 H62 L58 58 Q54 68 40 68 Q26 68 22 58 Z" fill="#ffffff" stroke="#334155" stroke-width="2.8" stroke-linejoin="round"/>
        <ellipse cx="40" cy="36" rx="23" ry="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
        <ellipse cx="40" cy="35" rx="9" ry="3.5" fill="#78350f" stroke="#451a03" stroke-width="1.4"/>
        <ellipse cx="40" cy="31" rx="6.5" ry="3" fill="#92400e" stroke="#451a03" stroke-width="1.4"/>
        <path d="M36 29 Q40 20 44 29 Z" fill="#78350f" stroke="#451a03" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="32" cy="49" r="3.8" fill="#0f172a"/><circle cx="30.8" cy="47.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="49" r="3.8" fill="#0f172a"/><circle cx="46.8" cy="47.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="6" ry="3.2" fill="#0369a1"/>
      </svg>`;
    case 'kazmaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="20" ry="5" fill="rgba(15,23,42,0.38)"/>
        <rect x="35" y="24" width="10" height="44" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2.6"/>
        <path d="M12 28 Q40 4 68 28 L60 36 Q40 18 20 36 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="21" r="3.4" fill="#0f172a"/><circle cx="31" cy="20" r="1.1" fill="#fff"/>
        <circle cx="48" cy="21" r="3.4" fill="#0f172a"/><circle cx="47" cy="20" r="1.1" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="30" rx="5" ry="2.6" fill="#0f172a"/>
      </svg>`;
    case 'fenerci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(245,158,11,0.36)"/>
        <path d="M28 16 Q40 4 52 16" fill="none" stroke="#451a03" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="20" y="16" width="40" height="8" rx="3" fill="#57534e" stroke="#1c1917" stroke-width="2.4"/>
        <rect x="22" y="24" width="36" height="36" rx="8" fill="#fde047" stroke="#92400e" stroke-width="2.8"/>
        <rect x="18" y="58" width="44" height="9" rx="3" fill="#57534e" stroke="#1c1917" stroke-width="2.4"/>
        <circle cx="33" cy="39" r="3.8" fill="#451a03"/><circle cx="32" cy="37.8" r="1.2" fill="#fff"/>
        <circle cx="47" cy="39" r="3.8" fill="#451a03"/><circle cx="46" cy="37.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.5" ry="3" fill="#92400e"/>
      </svg>`;
    case 'vagoncu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(15,23,42,0.4)"/>
        <circle cx="24" cy="63" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2.6"/>
        <circle cx="56" cy="63" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2.6"/>
        <polygon points="10,30 70,30 62,58 18,58" fill="#475569" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="22,30 32,16 44,24 54,18 60,30" fill="#22d3ee" stroke="#0e7490" stroke-width="2"/>
        <circle cx="31" cy="43" r="4" fill="#fde047"/><circle cx="31" cy="43" r="2" fill="#0f172a"/>
        <circle cx="49" cy="43" r="4" fill="#fde047"/><circle cx="49" cy="43" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="6" ry="2.8" fill="#0f172a"/>
      </svg>`;
    case 'altinkaya':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(28,25,23,0.44)"/>
        <polygon points="16,58 12,32 28,14 54,16 68,36 62,62 24,66" fill="#57534e" stroke="#1c1917" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="20,26 30,22 32,32 22,34" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>
        <polygon points="50,24 60,30 54,38 46,32" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>
        <polygon points="22,52 32,50 30,58 20,58" fill="#fde047"/>
        <circle cx="33" cy="42" r="4" fill="#fde047"/><circle cx="33" cy="42" r="2" fill="#1c1917"/>
        <circle cx="47" cy="42" r="4" fill="#fde047"/><circle cx="47" cy="42" r="2" fill="#1c1917"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="7" ry="3.8" fill="#1c1917"/>
      </svg>`;
    case 'elmasci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(6,182,212,0.4)"/>
        <polygon points="40,6 68,30 40,70 12,30" fill="#06b6d4" stroke="#cffafe" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="40,6 54,30 40,70 26,30" fill="#22d3ee"/>
        <polygon points="12,30 68,30 40,14" fill="#67e8f9" opacity="0.65"/>
        <circle cx="32" cy="34" r="3.8" fill="#083344"/><circle cx="31" cy="32.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="34" r="3.8" fill="#083344"/><circle cx="47" cy="32.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="45" rx="5.5" ry="3" fill="#083344"/>
      </svg>`;
    case 'komurcu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5.5" fill="rgba(12,10,9,0.5)"/>
        <rect x="14" y="22" width="52" height="44" rx="14" fill="#292524" stroke="#0c0a09" stroke-width="3"/>
        <polygon points="24,22 30,8 40,18 52,8 56,22" fill="#44403c" stroke="#0c0a09" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="30" cy="40" r="4.6" fill="#fb923c"/><circle cx="30" cy="40" r="2" fill="#fef08a"/>
        <circle cx="50" cy="40" r="4.6" fill="#fb923c"/><circle cx="50" cy="40" r="2" fill="#fef08a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="8" ry="4" fill="#ea580c"/>
      </svg>`;
    case 'madenkrali':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="6" fill="rgba(34,211,238,0.4)"/>
        <path d="M18 32 A22 18 0 0 1 62 32 Z" fill="#facc15" stroke="#92400e" stroke-width="2.8"/>
        <circle cx="40" cy="20" r="6" fill="#22d3ee" stroke="#cffafe" stroke-width="2"/>
        <rect x="20" y="30" width="40" height="36" rx="10" fill="#0e7490" stroke="#083344" stroke-width="3"/>
        <circle cx="32" cy="44" r="4.2" fill="#fde047"/><circle cx="32" cy="44" r="2" fill="#083344"/>
        <circle cx="48" cy="44" r="4.2" fill="#fde047"/><circle cx="48" cy="44" r="2" fill="#083344"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="7.5" ry="4.2" fill="#083344"/>
      </svg>`;
    case 'zombici':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(22,163,74,0.34)"/>
        <rect class="fm-hand-left" x="10" y="42" width="16" height="9" rx="4" fill="#4ade80" stroke="#14532d" stroke-width="2.2"/>
        <rect class="fm-hand-right" x="54" y="42" width="16" height="9" rx="4" fill="#4ade80" stroke="#14532d" stroke-width="2.2"/>
        <rect x="24" y="44" width="32" height="24" rx="5" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.6"/>
        <rect x="20" y="14" width="40" height="32" rx="8" fill="#4ade80" stroke="#14532d" stroke-width="2.8"/>
        <path d="M20 22 V14 H60 V22 L52 18 L44 23 L34 17 L26 22 Z" fill="#14532d"/>
        <rect x="27" y="26" width="9" height="8" rx="2" fill="#0f172a"/><circle cx="30" cy="29" r="2" fill="#fef08a"/>
        <rect x="44" y="27" width="9" height="7" rx="2" fill="#0f172a"/><circle cx="49" cy="30" r="2" fill="#fef08a"/>
        <ellipse class="fm-mouth" cx="40" cy="39" rx="7" ry="3.6" fill="#14532d"/>
        <rect x="35" y="36" width="4" height="3.2" rx="0.8" fill="#fef9c3"/>
      </svg>`;
    case 'mamyaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(180,83,9,0.32)"/>
        <rect x="20" y="14" width="40" height="54" rx="16" fill="#fef3c7" stroke="#92400e" stroke-width="2.8"/>
        <path d="M20 26 Q40 34 60 22" fill="none" stroke="#d97706" stroke-width="2.2"/>
        <path d="M20 46 Q40 54 60 44" fill="none" stroke="#d97706" stroke-width="2.2"/>
        <path d="M20 58 Q40 62 60 56" fill="none" stroke="#d97706" stroke-width="2.2"/>
        <rect x="24" y="29" width="32" height="12" rx="5" fill="#1e293b"/>
        <circle cx="33" cy="35" r="3.8" fill="#fde047"/><circle cx="33" cy="35" r="1.8" fill="#0f172a"/>
        <circle cx="47" cy="35" r="3.8" fill="#fde047"/><circle cx="47" cy="35" r="1.8" fill="#0f172a"/>
      </svg>`;
    case 'piramitci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="28" ry="5.5" fill="rgba(146,64,14,0.36)"/>
        <polygon points="8,66 40,12 72,66" fill="#eab308" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="40,12 52,66 72,66" fill="#ca8a04" opacity="0.65"/>
        <line x1="25" y1="36" x2="55" y2="36" stroke="#92400e" stroke-width="1.8"/>
        <line x1="17" y1="50" x2="63" y2="50" stroke="#92400e" stroke-width="1.8"/>
        <circle cx="33" cy="43" r="3.8" fill="#0f172a"/><circle cx="32" cy="41.8" r="1.2" fill="#fff"/>
        <circle cx="47" cy="43" r="3.8" fill="#0f172a"/><circle cx="46" cy="41.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="6" ry="3.2" fill="#78350f"/>
      </svg>`;
    case 'sovalye':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(71,85,105,0.38)"/>
        <path d="M32 16 Q40 2 52 12 Q46 18 40 16 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
        <rect x="20" y="16" width="40" height="50" rx="14" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
        <rect x="24" y="32" width="32" height="12" rx="4" fill="#0f172a"/>
        <circle cx="33" cy="38" r="3.4" fill="#fde047"/>
        <circle cx="47" cy="38" r="3.4" fill="#fde047"/>
        <rect x="52" y="42" width="16" height="22" rx="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2"/>
        <line x1="60" y1="45" x2="60" y2="61" stroke="#fde047" stroke-width="2.4"/>
      </svg>`;
    case 'dinoci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5.5" fill="rgba(22,101,52,0.36)"/>
        <path d="M10 56 Q20 42 30 48 V66 H16 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.4"/>
        <rect x="22" y="28" width="38" height="36" rx="12" fill="#22c55e" stroke="#14532d" stroke-width="2.8"/>
        <rect x="30" y="10" width="34" height="24" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="2.8"/>
        <circle cx="42" cy="19" r="3.6" fill="#fff"/><circle cx="42" cy="19" r="1.8" fill="#0f172a"/>
        <circle cx="54" cy="19" r="3.6" fill="#fff"/><circle cx="54" cy="19" r="1.8" fill="#0f172a"/>
        <polygon points="34,34 38,29 42,34 46,29 50,34 54,29 58,34" fill="#fef9c3"/>
        <rect x="30" y="60" width="9" height="10" rx="3" fill="#15803d"/>
        <rect x="47" y="60" width="9" height="10" rx="3" fill="#15803d"/>
      </svg>`;
    case 'mehter':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(185,28,28,0.36)"/>
        <rect x="14" y="20" width="52" height="44" rx="12" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
        <ellipse cx="40" cy="22" rx="26" ry="8" fill="#fef3c7" stroke="#92400e" stroke-width="2.6"/>
        <path d="M18 28 L28 60 L38 28 L48 60 L58 28" fill="none" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="31" cy="42" r="4" fill="#fff"/><circle cx="31" cy="42" r="2" fill="#450a0a"/>
        <circle cx="49" cy="42" r="4" fill="#fff"/><circle cx="49" cy="42" r="2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="3.4" fill="#450a0a"/>
      </svg>`;
    case 'saztarihi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(217,119,6,0.34)"/>
        <path d="M18 22 Q12 52 28 64 H52 Q68 52 62 22 L54 22 Q58 46 46 56 H34 Q22 46 26 22 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/>
        <line x1="34" y1="22" x2="34" y2="56" stroke="#fef9c3" stroke-width="2"/>
        <line x1="40" y1="22" x2="40" y2="56" stroke="#fef9c3" stroke-width="2"/>
        <line x1="46" y1="22" x2="46" y2="56" stroke="#fef9c3" stroke-width="2"/>
        <rect x="18" y="16" width="44" height="8" rx="4" fill="#facc15" stroke="#78350f" stroke-width="2.4"/>
        <circle cx="32" cy="40" r="3.4" fill="#0f172a"/>
        <circle cx="48" cy="40" r="3.4" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="5" ry="2.6" fill="#78350f"/>
      </svg>`;
    case 'firavunkral':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="27" ry="6" fill="rgba(234,179,8,0.42)"/>
        <path d="M16 48 L12 22 L28 12 H52 L68 22 L64 48 Z" fill="#1d4ed8" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
        <path d="M16 30 H64 M14 40 H66" stroke="#fde047" stroke-width="3"/>
        <circle cx="40" cy="14" r="5" fill="#fde047" stroke="#92400e" stroke-width="1.8"/>
        <rect x="22" y="28" width="36" height="38" rx="12" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/>
        <circle cx="32" cy="42" r="4.2" fill="#0f172a"/><circle cx="30.8" cy="40.8" r="1.4" fill="#fde047"/>
        <circle cx="48" cy="42" r="4.2" fill="#0f172a"/><circle cx="46.8" cy="40.8" r="1.4" fill="#fde047"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7.5" ry="4.2" fill="#78350f"/>
      </svg>`;
    case 'uzundino':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5.5" fill="rgba(13,148,136,0.34)"/>
        <path d="M12 60 Q22 48 32 54 V66 H16 Z" fill="#0f766e" stroke="#115e59" stroke-width="2.2"/>
        <ellipse cx="40" cy="56" rx="20" ry="12" fill="#14b8a6" stroke="#115e59" stroke-width="2.8"/>
        <rect x="28" y="62" width="8" height="10" rx="3" fill="#0f766e"/>
        <rect x="44" y="62" width="8" height="10" rx="3" fill="#0f766e"/>
        <path d="M44 48 Q46 28 42 16 L54 14 Q58 30 56 50 Z" fill="#14b8a6" stroke="#115e59" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="52" cy="14" rx="12" ry="8" fill="#2dd4bf" stroke="#115e59" stroke-width="2.6"/>
        <circle cx="50" cy="12" r="3" fill="#fff"/><circle cx="51" cy="12" r="1.5" fill="#0f172a"/>
        <circle cx="58" cy="12" r="3" fill="#fff"/><circle cx="59" cy="12" r="1.5" fill="#0f172a"/>
        <path d="M48 18 Q54 21 60 17" fill="none" stroke="#115e59" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    case 'ucandino':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="4.5" fill="rgba(234,88,12,0.28)"/>
        <polygon points="34,36 4,22 14,44 34,48" fill="#fb923c" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="46,36 76,22 66,44 46,48" fill="#fb923c" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="28,22 40,8 50,24" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="40" cy="40" rx="14" ry="18" fill="#f97316" stroke="#7c2d12" stroke-width="2.8"/>
        <polygon points="34,34 46,34 40,50" fill="#fde047" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="34" cy="29" r="3.4" fill="#fff"/><circle cx="34" cy="29" r="1.8" fill="#0f172a"/>
        <circle cx="46" cy="29" r="3.4" fill="#fff"/><circle cx="46" cy="29" r="1.8" fill="#0f172a"/>
      </svg>`;
    case 'firavun':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(234,179,8,0.4)"/>
        <path d="M16 54 L12 24 L28 12 H52 L68 24 L64 54 Z" fill="#1d4ed8" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
        <path d="M16 26 H64 M14 36 H66 M15 46 H65" stroke="#fde047" stroke-width="2.6"/>
        <rect x="26" y="28" width="28" height="34" rx="10" fill="#fbbf24" stroke="#78350f" stroke-width="2.6"/>
        <path d="M22 58 Q40 70 58 58" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/>
        <rect x="36" y="54" width="8" height="16" rx="3" fill="#1d4ed8" stroke="#fde047" stroke-width="1.8"/>
        <circle cx="34" cy="40" r="3.6" fill="#0f172a"/><circle cx="33" cy="39" r="1.2" fill="#fff"/>
        <circle cx="46" cy="40" r="3.6" fill="#0f172a"/><circle cx="45" cy="39" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.5" ry="2.8" fill="#78350f"/>
      </svg>`;
    case 'pizzaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(180,83,9,0.34)"/>
        <path d="M12 20 Q40 8 68 20 L40 70 Z" fill="#facc15" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
        <path d="M10 20 Q40 6 70 20 L65 28 Q40 16 15 28 Z" fill="#d97706" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="28" cy="34" r="5" fill="#dc2626"/>
        <circle cx="52" cy="34" r="5" fill="#dc2626"/>
        <circle cx="40" cy="54" r="4.5" fill="#dc2626"/>
        <circle cx="33" cy="40" r="3.6" fill="#0f172a"/><circle cx="32" cy="38.8" r="1.2" fill="#fff"/>
        <circle cx="47" cy="40" r="3.6" fill="#0f172a"/><circle cx="46" cy="38.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="5" ry="2.8" fill="#7f1d1d"/>
      </svg>`;
    case 'burgerci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="27" ry="5.5" fill="rgba(120,53,15,0.34)"/>
        <rect x="14" y="54" width="52" height="12" rx="6" fill="#f59e0b" stroke="#78350f" stroke-width="2.6"/>
        <rect x="12" y="42" width="56" height="13" rx="5" fill="#78350f" stroke="#451a03" stroke-width="2.6"/>
        <polygon points="12,42 26,42 32,50 40,42 54,42 60,48 68,42" fill="#fde047"/>
        <path d="M10 38 Q18 32 26 38 Q34 32 42 38 Q50 32 58 38 Q66 32 70 38" fill="none" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
        <path d="M12 36 A28 22 0 0 1 68 36 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.8"/>
        <circle cx="30" cy="22" r="1.6" fill="#fef9c3"/><circle cx="42" cy="18" r="1.6" fill="#fef9c3"/><circle cx="54" cy="22" r="1.6" fill="#fef9c3"/>
        <circle cx="32" cy="28" r="3.6" fill="#0f172a"/><circle cx="31" cy="26.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="28" r="3.6" fill="#0f172a"/><circle cx="47" cy="26.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="34" rx="5" ry="2.4" fill="#7f1d1d"/>
      </svg>`;
    case 'dondurmaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="18" ry="4.5" fill="rgba(219,39,119,0.28)"/>
        <polygon points="24,42 56,42 40,72" fill="#d97706" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="30" cy="34" r="13" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
        <circle cx="50" cy="34" r="13" fill="#fef08a" stroke="#ca8a04" stroke-width="2.4"/>
        <circle cx="40" cy="22" r="14" fill="#f472b6" stroke="#9d174d" stroke-width="2.6"/>
        <circle cx="34" cy="20" r="3.4" fill="#0f172a"/><circle cx="33" cy="18.8" r="1.1" fill="#fff"/>
        <circle cx="46" cy="20" r="3.4" fill="#0f172a"/><circle cx="45" cy="18.8" r="1.1" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="28" rx="4.5" ry="2.4" fill="#831843"/>
      </svg>`;
    case 'pasta':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(244,63,94,0.32)"/>
        <rect x="37" y="12" width="6" height="14" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
        <path d="M40 2 Q45 9 40 12 Q35 9 40 2 Z" fill="#fde047" stroke="#f97316" stroke-width="1.2"/>
        <rect x="18" y="24" width="44" height="18" rx="6" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.6"/>
        <rect x="12" y="40" width="56" height="26" rx="8" fill="#fb7185" stroke="#9f1239" stroke-width="2.8"/>
        <path d="M12 48 Q22 54 30 48 Q40 54 50 48 Q60 54 68 48" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="32" cy="54" r="3.8" fill="#0f172a"/><circle cx="31" cy="52.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="54" r="3.8" fill="#0f172a"/><circle cx="47" cy="52.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="61" rx="5.5" ry="2.6" fill="#881337"/>
      </svg>`;
    case 'patatesci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(220,38,38,0.34)"/>
        <rect x="20" y="10" width="8" height="30" rx="2.5" fill="#fde047" stroke="#a16207" stroke-width="2" transform="rotate(-10 24 25)"/>
        <rect x="31" y="6" width="8" height="34" rx="2.5" fill="#facc15" stroke="#a16207" stroke-width="2"/>
        <rect x="42" y="8" width="8" height="32" rx="2.5" fill="#fde047" stroke="#a16207" stroke-width="2"/>
        <rect x="52" y="12" width="8" height="28" rx="2.5" fill="#facc15" stroke="#a16207" stroke-width="2" transform="rotate(10 56 26)"/>
        <polygon points="16,32 64,32 58,68 22,68" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="48" r="3.8" fill="#fff"/><circle cx="32" cy="48" r="2" fill="#0f172a"/>
        <circle cx="48" cy="48" r="3.8" fill="#fff"/><circle cx="48" cy="48" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="58" rx="5.5" ry="2.8" fill="#fde047"/>
      </svg>`;
    case 'donatci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(236,72,153,0.34)"/>
        <circle cx="40" cy="40" r="26" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
        <path d="M16 38 A24 24 0 0 1 64 38 Q56 44 48 38 Q40 46 32 38 Q24 44 16 38 Z" fill="#ec4899" stroke="#9d174d" stroke-width="2"/>
        <circle cx="40" cy="40" r="9" fill="#fef3c7" stroke="#92400e" stroke-width="2.4"/>
        <rect x="26" y="22" width="6" height="2.4" rx="1" fill="#fde047" transform="rotate(-20 29 23)"/>
        <rect x="48" y="22" width="6" height="2.4" rx="1" fill="#38bdf8" transform="rotate(20 51 23)"/>
        <circle cx="29" cy="48" r="3.6" fill="#0f172a"/><circle cx="28" cy="46.8" r="1.2" fill="#fff"/>
        <circle cx="51" cy="48" r="3.6" fill="#0f172a"/><circle cx="50" cy="46.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="57" rx="5.5" ry="2.6" fill="#92400e"/>
      </svg>`;
    case 'sefkral':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="6" fill="rgba(244,63,94,0.34)"/>
        <circle cx="26" cy="20" r="10" fill="#fff" stroke="#cbd5e1" stroke-width="2.4"/>
        <circle cx="54" cy="20" r="10" fill="#fff" stroke="#cbd5e1" stroke-width="2.4"/>
        <circle cx="40" cy="14" r="11" fill="#fff" stroke="#cbd5e1" stroke-width="2.4"/>
        <rect x="22" y="24" width="36" height="12" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2"/>
        <circle cx="40" cy="48" r="20" fill="#fde68a" stroke="#b45309" stroke-width="2.8"/>
        <circle cx="32" cy="44" r="4" fill="#0f172a"/><circle cx="31" cy="42.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="44" r="4" fill="#0f172a"/><circle cx="47" cy="42.8" r="1.2" fill="#fff"/>
        <path d="M26 54 Q34 50 40 54 Q46 50 54 54" fill="none" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
      </svg>`;
    case 'tavukci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(180,83,9,0.34)"/>
        <rect x="34" y="48" width="12" height="18" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2.4"/>
        <circle cx="35" cy="66" r="5" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <circle cx="45" cy="66" r="5" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
        <ellipse cx="40" cy="34" rx="22" ry="20" fill="#d97706" stroke="#78350f" stroke-width="2.8"/>
        <ellipse cx="32" cy="24" rx="8" ry="4" fill="#fbbf24" opacity="0.65"/>
        <circle cx="32" cy="34" r="3.8" fill="#0f172a"/><circle cx="31" cy="32.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="34" r="3.8" fill="#0f172a"/><circle cx="47" cy="32.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="44" rx="5.5" ry="2.8" fill="#78350f"/>
      </svg>`;
    case 'pilavci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(148,163,184,0.34)"/>
        <path d="M16 40 Q22 14 40 14 Q58 14 64 40 Z" fill="#fffbeb" stroke="#cbd5e1" stroke-width="2.6"/>
        <rect x="32" y="18" width="16" height="8" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
        <path d="M12 40 Q14 68 40 68 Q66 68 68 40 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="50" r="3.8" fill="#fff"/><circle cx="32" cy="50" r="2" fill="#0f172a"/>
        <circle cx="48" cy="50" r="3.8" fill="#fff"/><circle cx="48" cy="50" r="2" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="5.5" ry="2.6" fill="#1e3a8a"/>
      </svg>`;
    case 'etci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(127,29,29,0.36)"/>
        <ellipse cx="40" cy="40" rx="28" ry="22" fill="#fef3c7" stroke="#92400e" stroke-width="2.4"/>
        <ellipse cx="40" cy="40" rx="23" ry="18" fill="#991b1b" stroke="#450a0a" stroke-width="2.8"/>
        <line x1="26" y1="28" x2="36" y2="34" stroke="#450a0a" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="46" y1="28" x2="56" y2="34" stroke="#450a0a" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="32" cy="41" r="3.8" fill="#fff"/><circle cx="32" cy="41" r="2" fill="#450a0a"/>
        <circle cx="48" cy="41" r="3.8" fill="#fff"/><circle cx="48" cy="41" r="2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="6" ry="3" fill="#450a0a"/>
      </svg>`;
    case 'corbaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(234,88,12,0.34)"/>
        <path d="M54 34 L68 12" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
        <path d="M28 18 Q24 10 30 6" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M42 16 Q38 8 44 4" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="40" cy="36" rx="26" ry="10" fill="#fb923c" stroke="#9a3412" stroke-width="2.4"/>
        <path d="M12 36 Q14 68 40 68 Q66 68 68 36 Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="49" r="3.8" fill="#0f172a"/><circle cx="31" cy="47.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="49" r="3.8" fill="#0f172a"/><circle cx="47" cy="47.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="59" rx="5.5" ry="2.8" fill="#9a3412"/>
      </svg>`;
    case 'misirci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(220,38,38,0.32)"/>
        <circle cx="24" cy="24" r="9" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="40" cy="18" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="56" cy="24" r="9" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="32" cy="26" r="8" fill="#fffbeb" stroke="#ca8a04" stroke-width="1.8"/>
        <circle cx="48" cy="26" r="8" fill="#fffbeb" stroke="#ca8a04" stroke-width="1.8"/>
        <polygon points="16,32 64,32 56,68 24,68" fill="#ffffff" stroke="#991b1b" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="22,32 30,32 32,68 26,68" fill="#dc2626"/>
        <polygon points="36,32 44,32 44,68 36,68" fill="#dc2626"/>
        <polygon points="50,32 58,32 54,68 48,68" fill="#dc2626"/>
        <circle cx="32" cy="48" r="3.8" fill="#0f172a"/><circle cx="31" cy="46.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="48" r="3.8" fill="#0f172a"/><circle cx="47" cy="46.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="58" rx="5" ry="2.6" fill="#991b1b"/>
      </svg>`;
      case 'magmadavul':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(249,115,22,0.38)"/>
        <rect x="16" y="28" width="48" height="38" rx="10" fill="#292524" stroke="#f97316" stroke-width="3"/>
        <ellipse cx="40" cy="28" rx="24" ry="8" fill="#ea580c" stroke="#fde047" stroke-width="2.2"/>
        <circle cx="31" cy="48" r="4" fill="#fde047"/><circle cx="31" cy="48" r="2" fill="#7c2d12"/>
        <circle cx="49" cy="48" r="4" fill="#fde047"/><circle cx="49" cy="48" r="2" fill="#7c2d12"/>
        <ellipse class="fm-mouth" cx="40" cy="58" rx="6" ry="3.2" fill="#f97316"/>
      </svg>`;
    case 'korcalgi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(234,88,12,0.35)"/>
        <rect x="14" y="34" width="52" height="28" rx="8" fill="#9a3412" stroke="#450a0a" stroke-width="2.8"/>
        <rect x="19" y="22" width="10" height="16" rx="3" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
        <rect x="35" y="18" width="10" height="20" rx="3" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
        <rect x="51" y="22" width="10" height="16" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>
        <circle cx="31" cy="47" r="3.6" fill="#fff"/><circle cx="31" cy="47" r="1.8" fill="#450a0a"/>
        <circle cx="49" cy="47" r="3.6" fill="#fff"/><circle cx="49" cy="47" r="1.8" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="5.5" ry="2.8" fill="#fde047"/>
      </svg>`;
    case 'kizilkanat':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(220,38,38,0.35)"/>
        <path d="M22 36 L6 22 L16 46 Z" fill="#f97316" stroke="#7f1d1d" stroke-width="2.2"/>
        <path d="M58 36 L74 22 L64 46 Z" fill="#f97316" stroke="#7f1d1d" stroke-width="2.2"/>
        <circle cx="40" cy="44" r="21" fill="#dc2626" stroke="#450a0a" stroke-width="2.8"/>
        <circle cx="32" cy="41" r="4" fill="#fef08a"/><circle cx="32" cy="41" r="2" fill="#450a0a"/>
        <circle cx="48" cy="41" r="4" fill="#fef08a"/><circle cx="48" cy="41" r="2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6" ry="3.4" fill="#450a0a"/>
      </svg>`;
    case 'kulperisi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(251,146,60,0.32)"/>
        <path d="M20 62 Q18 22 40 14 Q62 22 60 62 Z" fill="#7c2d12" stroke="#fdba74" stroke-width="2.6"/>
        <circle cx="40" cy="14" r="7" fill="#fde047" opacity="0.85"/>
        <circle cx="33" cy="39" r="3.8" fill="#fef08a"/><circle cx="33" cy="39" r="1.8" fill="#450a0a"/>
        <circle cx="47" cy="39" r="3.8" fill="#fef08a"/><circle cx="47" cy="39" r="1.8" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="5.5" ry="3" fill="#fb923c"/>
      </svg>`;
    case 'lavkral':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(220,38,38,0.42)"/>
        <path d="M22 24 L14 8 L30 18 Z" fill="#facc15" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M58 24 L66 8 L50 18 Z" fill="#facc15" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M16 42 Q18 18 40 18 Q62 18 64 42 Q64 66 40 68 Q16 66 16 42 Z" fill="#991b1b" stroke="#450a0a" stroke-width="3"/>
        <circle cx="31" cy="40" r="4.5" fill="#fde047"/><circle cx="31" cy="40" r="2.2" fill="#450a0a"/>
        <circle cx="49" cy="40" r="4.5" fill="#fde047"/><circle cx="49" cy="40" r="2.2" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="7.5" ry="4" fill="#450a0a" stroke="#f97316" stroke-width="1.8"/>
      </svg>`;
    case 'zakkumagaci':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(22,101,52,0.34)"/>
        <rect x="33" y="42" width="14" height="26" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2.4"/>
        <circle cx="40" cy="28" r="20" fill="#166534" stroke="#052e16" stroke-width="2.8"/>
        <circle cx="24" cy="34" r="12" fill="#15803d" stroke="#052e16" stroke-width="2.4"/>
        <circle cx="56" cy="34" r="12" fill="#15803d" stroke="#052e16" stroke-width="2.4"/>
        <circle cx="28" cy="22" r="4.5" fill="#fb7185"/><circle cx="50" cy="24" r="4.5" fill="#fb7185"/><circle cx="40" cy="14" r="4.5" fill="#f43f5e"/>
        <circle cx="33" cy="31" r="3.6" fill="#fff"/><circle cx="33" cy="31" r="1.8" fill="#052e16"/>
        <circle cx="47" cy="31" r="3.6" fill="#fff"/><circle cx="47" cy="31" r="1.8" fill="#052e16"/>
        <ellipse class="fm-mouth" cx="40" cy="40" rx="5" ry="2.6" fill="#fb7185"/>
      </svg>`;
    case 'lavcanavari':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(234,88,12,0.42)"/>
        <path d="M16 62 Q14 26 32 16 Q40 6 48 16 Q66 26 64 62 Q52 68 40 64 Q28 68 16 62 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2.8"/>
        <circle cx="28" cy="24" r="4" fill="#fde047"/><circle cx="52" cy="28" r="3.5" fill="#fde047"/>
        <circle cx="32" cy="42" r="4.2" fill="#fef08a"/><circle cx="32" cy="42" r="2" fill="#7c2d12"/>
        <circle cx="48" cy="42" r="4.2" fill="#fef08a"/><circle cx="48" cy="42" r="2" fill="#7c2d12"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6.5" ry="3.4" fill="#7c2d12"/>
      </svg>`;
    case 'kaynarsu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(14,165,233,0.34)"/>
        <path d="M28 16 Q24 8 30 4" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 16 Q46 8 52 4" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
        <path d="M18 58 Q16 26 40 20 Q64 26 62 58 Q50 68 40 66 Q30 68 18 58 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.8"/>
        <circle cx="28" cy="30" r="3.5" fill="#bae6fd"/><circle cx="51" cy="32" r="3" fill="#bae6fd"/>
        <circle cx="33" cy="44" r="4" fill="#fff"/><circle cx="33" cy="44" r="2" fill="#0c4a6e"/>
        <circle cx="47" cy="44" r="4" fill="#fff"/><circle cx="47" cy="44" r="2" fill="#0c4a6e"/>
        <ellipse class="fm-mouth" cx="40" cy="55" rx="6" ry="3" fill="#0c4a6e"/>
      </svg>`;
    case 'kulcanavari':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(100,116,139,0.36)"/>
        <path d="M20 62 Q14 34 32 18 Q40 10 48 18 Q66 34 60 62 Q40 68 20 62 Z" fill="#64748b" stroke="#334155" stroke-width="2.8"/>
        <circle cx="28" cy="28" r="3" fill="#fb923c"/><circle cx="52" cy="30" r="2.6" fill="#fde047"/>
        <circle cx="33" cy="42" r="4" fill="#fb923c"/><circle cx="33" cy="42" r="1.8" fill="#1e293b"/>
        <circle cx="47" cy="42" r="4" fill="#fb923c"/><circle cx="47" cy="42" r="1.8" fill="#1e293b"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="5.5" ry="2.8" fill="#1e293b"/>
      </svg>`;
    case 'yecuc':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(185,28,28,0.38)"/>
        <path d="M24 22 L18 8 L32 18 Z" fill="#fde047" stroke="#7f1d1d" stroke-width="2"/>
        <path d="M56 22 L62 8 L48 18 Z" fill="#fde047" stroke="#7f1d1d" stroke-width="2"/>
        <circle cx="40" cy="44" r="22" fill="#b91c1c" stroke="#450a0a" stroke-width="2.8"/>
        <circle cx="32" cy="41" r="4" fill="#fef08a"/><circle cx="32" cy="41" r="1.8" fill="#450a0a"/>
        <circle cx="48" cy="41" r="4" fill="#fef08a"/><circle cx="48" cy="41" r="1.8" fill="#450a0a"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="6" ry="3.2" fill="#450a0a"/>
      </svg>`;
    case 'mecuc':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(127,29,29,0.38)"/>
        <polygon points="40,8 48,22 32,22" fill="#fb923c" stroke="#450a0a" stroke-width="2"/>
        <rect x="18" y="22" width="44" height="42" rx="14" fill="#7f1d1d" stroke="#292524" stroke-width="2.8"/>
        <circle cx="32" cy="40" r="4" fill="#fde047"/><circle cx="32" cy="40" r="1.8" fill="#292524"/>
        <circle cx="48" cy="40" r="4" fill="#fde047"/><circle cx="48" cy="40" r="1.8" fill="#292524"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="6" ry="3" fill="#fb923c"/>
      </svg>`;
    case 'azrail':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(30,41,59,0.4)"/>
        <path d="M20 40 L4 22 L14 50 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M60 40 L76 22 L66 50 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M20 64 Q18 18 40 12 Q62 18 60 64 Z" fill="#1e293b" stroke="#facc15" stroke-width="2.6"/>
        <ellipse cx="40" cy="10" rx="12" ry="3.5" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <circle cx="33" cy="38" r="3.8" fill="#fde047"/><circle cx="33" cy="38" r="1.8" fill="#0f172a"/>
        <circle cx="47" cy="38" r="3.8" fill="#fde047"/><circle cx="47" cy="38" r="1.8" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.5" ry="2.8" fill="#facc15"/>
      </svg>`;
    case 'hacisareti':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(250,204,21,0.38)"/>
        <rect x="32" y="10" width="16" height="58" rx="4" fill="#facc15" stroke="#92400e" stroke-width="2.8"/>
        <rect x="14" y="26" width="52" height="16" rx="4" fill="#facc15" stroke="#92400e" stroke-width="2.8"/>
        <circle cx="34" cy="34" r="3.2" fill="#dc2626"/><circle cx="46" cy="34" r="3.2" fill="#dc2626"/>
        <ellipse class="fm-mouth" cx="40" cy="46" rx="4.5" ry="2.4" fill="#92400e"/>
      </svg>`;
    case 'melekcan':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(250,204,21,0.34)"/>
        <path d="M22 40 L6 24 L14 50 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <path d="M58 40 L74 24 L66 50 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <ellipse cx="40" cy="12" rx="13" ry="3.8" fill="none" stroke="#facc15" stroke-width="2.6"/>
        <path d="M22 56 Q22 24 40 22 Q58 24 58 56 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2.6"/>
        <circle cx="33" cy="40" r="3.6" fill="#0f172a"/><circle cx="32" cy="39" r="1.2" fill="#fff"/>
        <circle cx="47" cy="40" r="3.6" fill="#0f172a"/><circle cx="46" cy="39" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5" ry="2.6" fill="#b45309"/>
      </svg>`;
    case 'bulutarp':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(56,189,248,0.3)"/>
        <path d="M20 56 Q16 32 34 26 Q42 16 52 26 Q66 30 60 56 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="2.8"/>
        <line x1="30" y1="30" x2="30" y2="54" stroke="#facc15" stroke-width="2"/>
        <line x1="40" y1="24" x2="40" y2="54" stroke="#facc15" stroke-width="2"/>
        <line x1="50" y1="30" x2="50" y2="54" stroke="#facc15" stroke-width="2"/>
        <circle cx="33" cy="42" r="3.6" fill="#0f172a"/><circle cx="47" cy="42" r="3.6" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="51" rx="5" ry="2.6" fill="#0284c7"/>
      </svg>`;
    case 'nurflut':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="22" ry="5" fill="rgba(253,224,71,0.36)"/>
        <circle cx="40" cy="42" r="21" fill="#fef08a" stroke="#eab308" stroke-width="2.8"/>
        <rect x="20" y="50" width="40" height="8" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <circle cx="33" cy="39" r="3.8" fill="#0f172a"/><circle cx="47" cy="39" r="3.8" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="47" rx="4.5" ry="2.5" fill="#ca8a04"/>
      </svg>`;
    case 'gokkusagi':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(244,114,182,0.3)"/>
        <path d="M14 54 A26 26 0 0 1 66 54" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
        <path d="M20 54 A20 20 0 0 1 60 54" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>
        <path d="M26 54 A14 14 0 0 1 54 54" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
        <circle cx="34" cy="44" r="3.5" fill="#0f172a"/><circle cx="46" cy="44" r="3.5" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="5" ry="2.5" fill="#831843"/>
      </svg>`;
    case 'yildizkorosu':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(250,204,21,0.4)"/>
        <polygon points="40,10 48,30 70,30 52,44 59,66 40,52 21,66 28,44 10,30 32,30" fill="#facc15" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="34" cy="38" r="3.6" fill="#0f172a"/><circle cx="46" cy="38" r="3.6" fill="#0f172a"/>
        <ellipse class="fm-mouth" cx="40" cy="47" rx="5" ry="2.8" fill="#92400e"/>
      </svg>`;
    case 'cebrail':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(56,189,248,0.32)"/>
        <path d="M22 40 L2 18 L12 52 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M58 40 L78 18 L68 52 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="40" cy="11" rx="15" ry="4" fill="none" stroke="#facc15" stroke-width="3"/>
        <path d="M22 64 Q20 24 40 20 Q60 24 58 64 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2.8"/>
        <circle cx="33" cy="39" r="3.8" fill="#0f172a"/><circle cx="32" cy="38" r="1.2" fill="#fff"/>
        <circle cx="47" cy="39" r="3.8" fill="#0f172a"/><circle cx="46" cy="38" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.2" ry="2.8" fill="#0284c7"/>
      </svg>`;
    case 'mikail':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(14,165,233,0.34)"/>
        <path d="M20 40 L4 26 L12 50 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <path d="M60 40 L76 26 L68 50 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
        <ellipse cx="40" cy="12" rx="14" ry="3.8" fill="none" stroke="#fde047" stroke-width="2.8"/>
        <path d="M22 64 Q20 24 40 20 Q60 24 58 64 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.8"/>
        <path d="M24 52 Q40 44 56 52" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <circle cx="33" cy="38" r="3.8" fill="#ffffff"/><circle cx="33" cy="38" r="1.9" fill="#0c4a6e"/>
        <circle cx="47" cy="38" r="3.8" fill="#ffffff"/><circle cx="47" cy="38" r="1.9" fill="#0c4a6e"/>
        <ellipse class="fm-mouth" cx="40" cy="46" rx="4.8" ry="2.5" fill="#0c4a6e"/>
      </svg>`;
    case 'israfil':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(250,204,21,0.4)"/>
        <path d="M20 40 L4 22 L12 50 Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.2"/>
        <path d="M60 40 L76 22 L68 50 Z" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.2"/>
        <ellipse cx="40" cy="11" rx="15" ry="4" fill="none" stroke="#fde047" stroke-width="3"/>
        <path d="M22 64 Q20 24 40 20 Q60 24 58 64 Z" fill="#facc15" stroke="#92400e" stroke-width="2.8"/>
        <polygon points="44,48 70,36 72,54 44,54" fill="#fef08a" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="33" cy="38" r="3.8" fill="#0f172a"/><circle cx="32" cy="37" r="1.2" fill="#fff"/>
        <circle cx="47" cy="38" r="3.8" fill="#0f172a"/><circle cx="46" cy="37" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="49" rx="5" ry="2.8" fill="#92400e"/>
      </svg>`;
    case 'meyki':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(192,132,252,0.38)"/>
        <polygon points="40,10 60,34 52,64 28,64 20,34" fill="#c084fc" stroke="#3b0764" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="40" cy="22" r="5" fill="#22d3ee"/>
        <circle cx="32" cy="40" r="4" fill="#ffffff"/><circle cx="32" cy="40" r="2" fill="#3b0764"/>
        <circle cx="48" cy="40" r="4" fill="#ffffff"/><circle cx="48" cy="40" r="2" fill="#3b0764"/>
        <ellipse class="fm-mouth" cx="40" cy="52" rx="6" ry="3" fill="#22d3ee"/>
      </svg>`;
    case 'yoreek':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="25" ry="5" fill="rgba(34,211,238,0.36)"/>
        <rect x="18" y="20" width="44" height="44" rx="14" fill="#22d3ee" stroke="#164e63" stroke-width="2.8"/>
        <rect x="26" y="10" width="10" height="14" rx="4" fill="#a855f7" stroke="#3b0764" stroke-width="2"/>
        <rect x="44" y="10" width="10" height="14" rx="4" fill="#a855f7" stroke="#3b0764" stroke-width="2"/>
        <circle cx="32" cy="40" r="4.2" fill="#ffffff"/><circle cx="32" cy="40" r="2.1" fill="#164e63"/>
        <circle cx="48" cy="40" r="4.2" fill="#ffffff"/><circle cx="48" cy="40" r="2.1" fill="#164e63"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="6.5" ry="3.2" fill="#164e63"/>
      </svg>`;
    case 'gaddzooks':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="26" ry="5.5" fill="rgba(76,29,149,0.4)"/>
        <rect x="14" y="26" width="52" height="38" rx="10" fill="#4c1d95" stroke="#f472b6" stroke-width="2.8"/>
        <circle cx="24" cy="22" r="7" fill="#f472b6" stroke="#831843" stroke-width="2"/>
        <circle cx="56" cy="22" r="7" fill="#22d3ee" stroke="#164e63" stroke-width="2"/>
        <circle cx="32" cy="42" r="4" fill="#fde047"/><circle cx="32" cy="42" r="2" fill="#3b0764"/>
        <circle cx="48" cy="42" r="4" fill="#fde047"/><circle cx="48" cy="42" r="2" fill="#3b0764"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="7" ry="3.2" fill="#f472b6"/>
      </svg>`;
    case 'blarret':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(74,222,128,0.34)"/>
        <ellipse cx="40" cy="44" rx="22" ry="20" fill="#4ade80" stroke="#14532d" stroke-width="2.8"/>
        <path d="M22 30 Q40 10 58 30" fill="none" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>
        <circle cx="32" cy="42" r="4" fill="#fff"/><circle cx="32" cy="42" r="2" fill="#14532d"/>
        <circle cx="48" cy="42" r="4" fill="#fff"/><circle cx="48" cy="42" r="2" fill="#14532d"/>
        <ellipse class="fm-mouth" cx="40" cy="53" rx="5.5" ry="2.8" fill="#14532d"/>
      </svg>`;
    case 'augular':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="24" ry="5" fill="rgba(244,114,182,0.36)"/>
        <polygon points="40,10 66,42 40,66 14,42" fill="#f472b6" stroke="#831843" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="40,18 54,40 40,56 26,40" fill="#22d3ee" opacity="0.55"/>
        <circle cx="33" cy="40" r="3.8" fill="#fff"/><circle cx="33" cy="40" r="1.9" fill="#831843"/>
        <circle cx="47" cy="40" r="3.8" fill="#fff"/><circle cx="47" cy="40" r="1.9" fill="#831843"/>
        <ellipse class="fm-mouth" cx="40" cy="50" rx="5.2" ry="2.8" fill="#831843"/>
      </svg>`;
    case 'haspatates':
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="73" rx="23" ry="5" fill="rgba(161,98,7,0.34)"/>
        <path d="M36 16 Q32 8 38 4" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="40" cy="44" rx="24" ry="22" fill="#eab308" stroke="#854d0e" stroke-width="2.8"/>
        <rect x="30" y="20" width="20" height="10" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="32" cy="43" r="3.8" fill="#451a03"/><circle cx="31" cy="41.8" r="1.2" fill="#fff"/>
        <circle cx="48" cy="43" r="3.8" fill="#451a03"/><circle cx="47" cy="41.8" r="1.2" fill="#fff"/>
        <ellipse class="fm-mouth" cx="40" cy="54" rx="5.5" ry="2.8" fill="#713f12"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
        <ellipse cx="40" cy="70" rx="22" ry="6" fill="rgba(0,0,0,0.22)"/>
        <path d="M26 26 L23 11 L34 19 L40 8 L46 19 L57 11 L54 26 Z" fill="#facc15" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="40" cy="46" r="22" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>
        <ellipse cx="32" cy="35" rx="8" ry="5" fill="#fef9c3" opacity="0.8"/>
        <circle cx="31" cy="44" r="4.6" fill="#0f172a"/><circle cx="29.5" cy="42.4" r="1.6" fill="#fff"/>
        <circle cx="49" cy="44" r="4.6" fill="#0f172a"/><circle cx="47.5" cy="42.4" r="1.6" fill="#fff"/>
        <ellipse cx="23" cy="50" rx="4" ry="2.2" fill="#fb7185"/>
        <ellipse cx="57" cy="50" rx="4" ry="2.2" fill="#fb7185"/>
        <ellipse class="fm-mouth" cx="40" cy="56" rx="8" ry="5" fill="#7f1d1d" stroke="#78350f" stroke-width="2"/>
      </svg>`;
  }
}

function eggSvg(defId: string, size = 48): string {
  const d = defById(defId);
  return `<svg viewBox="0 0 48 56" width="${size}" height="${Math.round(size * 1.16)}" aria-hidden="true">
    <path d="M24 5 C36 5 43 22 43 35 C43 47 35 53 24 53 C13 53 5 47 5 35 C5 22 12 5 24 5 Z" fill="${d.color}" stroke="#0f172a" stroke-width="3"/>
    <ellipse cx="18" cy="24" rx="5" ry="9" fill="${d.accent}" opacity="0.7"/>
    <circle cx="30" cy="36" r="4" fill="${d.accent}" opacity="0.65"/>
  </svg>`;
}

function noteIconSvg(size = 16): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M9 18 V6 L20 3.5 V15.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="3" fill="currentColor"/><circle cx="17.5" cy="15.5" r="3" fill="currentColor"/></svg>`;
}

function coinIconSvg(size = 16): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#facc15" stroke="#92400e" stroke-width="2.2"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#fef9c3" stroke-width="1.6"/></svg>`;
}

function diamondIconSvg(size = 16): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><polygon points="12,2 21,9 12,22 3,9" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/><polygon points="12,2 16,9 12,22 8,9" fill="#bae6fd" opacity="0.72"/></svg>`;
}

function treatIconSvg(size = 16): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="M5 13 H19 L17 20 H7 Z" fill="#d97706" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 13 C4 8 8 5 12 5 C16 5 20 8 20 13 Z" fill="#f472b6" stroke="#831843" stroke-width="1.8"/><circle cx="12" cy="4.8" r="2.2" fill="#ef4444"/></svg>`;
}

function freshSave(): FunMusicSave {
  return {
    coins: 90,
    diamonds: 40,
    treats: 10,
    hasBakery: false,
    unlockedIslands: ['plant'],
    currentIsland: 'plant',
    monsters: [
      {
        uid: makeUid(),
        defId: 'davulcu',
        island: 'plant',
        level: 1,
        xp: 0,
        muted: false,
        xPct: SLOT_POSITIONS[0][0],
        yPct: SLOT_POSITIONS[0][1],
        pendingCoins: 5,
      },
      {
        uid: makeUid(),
        defId: 'titi',
        island: 'plant',
        level: 1,
        xp: 0,
        muted: false,
        xPct: SLOT_POSITIONS[1][0],
        yPct: SLOT_POSITIONS[1][1],
        pendingCoins: 5,
      },
    ],
    decorations: [],
    egg: null,
    hatchedCount: 0,
  };
}

function loadSave(): FunMusicSave {
  try {
    const permIslands = readPermanentIslands();
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      const fresh = freshSave();
      fresh.unlockedIslands = mergePermanentIslands(fresh.unlockedIslands);
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<FunMusicSave>;
    if (!Array.isArray(parsed.monsters)) {
      const fresh = freshSave();
      fresh.unlockedIslands = mergePermanentIslands(fresh.unlockedIslands);
      return fresh;
    }
    // Ensure Piyanoş & Kral Korosu never sit on Su Adası, remove deleted Galaksi Ejder,
    // and ensure Şekerçalı Adası contains ONLY the 5 Shugafam monsters!
    const monsters = parsed.monsters
      .filter((m) => m.defId !== 'galaksiejder' && m.defId !== 'sozcuk' && m.defId !== 'melodiya')
      .map((m) => {
        if (WATER_FORBIDDEN_MONSTERS.has(m.defId) && m.island === 'water') {
          return { ...m, island: 'earth' as IslandId };
        }
        if (PLANT_FORBIDDEN_MONSTERS.has(m.defId) && m.island === 'plant') {
          return { ...m, island: 'earth' as IslandId };
        }
        if (COLD_FORBIDDEN_MONSTERS.has(m.defId) && m.island === 'cold') {
          return { ...m, island: 'earth' as IslandId };
        }
        if (m.island === 'sugabush' && !SUGABUSH_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (m.island === 'ethereal' && !ETHEREAL_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (ETHEREAL_ONLY_MONSTERS.has(m.defId) && m.island !== 'ethereal' && m.island !== 'gold') {
          return { ...m, island: 'ethereal' as IslandId };
        }
        if (m.island === 'amber' && !AMBER_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (AMBER_ONLY_MONSTERS.has(m.defId) && m.island !== 'amber' && m.island !== 'gold') {
          return { ...m, island: 'amber' as IslandId };
        }
        if (m.island === 'choir' && !CHOIR_ONLY_MONSTERS.has(m.defId) && m.defId !== 'kralkorosu') {
          return { ...m, island: 'plant' as IslandId };
        }
        if (CHOIR_ONLY_MONSTERS.has(m.defId) && m.island !== 'choir' && m.island !== 'gold') {
          return { ...m, island: 'choir' as IslandId };
        }
        if (m.island === 'firehaven' && !FIREHAVEN_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (FIREHAVEN_ONLY_MONSTERS.has(m.defId) && m.island !== 'firehaven' && m.island !== 'gold') {
          return { ...m, island: 'firehaven' as IslandId };
        }
        if (m.island === 'fireoasis' && !FIREOASIS_ONLY_MONSTERS.has(m.defId) && m.defId !== 'titi') {
          return { ...m, island: 'plant' as IslandId };
        }
        if (FIREOASIS_ONLY_MONSTERS.has(m.defId) && m.island !== 'fireoasis' && m.island !== 'gold') {
          return { ...m, island: 'fireoasis' as IslandId };
        }
        if (m.island === 'storm' && !STORM_ONLY_MONSTERS.has(m.defId) && m.defId !== 'firtina') {
          return { ...m, island: 'plant' as IslandId };
        }
        if (STORM_ONLY_MONSTERS.has(m.defId) && m.island !== 'storm' && m.island !== 'gold') {
          return { ...m, island: 'storm' as IslandId };
        }
        if (m.island === 'kocaev' && !KOCAEV_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (KOCAEV_ONLY_MONSTERS.has(m.defId) && m.island !== 'kocaev' && m.island !== 'gold') {
          return { ...m, island: 'kocaev' as IslandId };
        }
        if (m.island === 'maden' && !MADEN_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (MADEN_ONLY_MONSTERS.has(m.defId) && m.island !== 'maden' && m.island !== 'gold') {
          return { ...m, island: 'maden' as IslandId };
        }
        if (m.island === 'tarihi' && !TARIHI_ONLY_MONSTERS.has(m.defId) && m.defId !== 'titi') {
          return { ...m, island: 'plant' as IslandId };
        }
        if (TARIHI_ONLY_MONSTERS.has(m.defId) && m.island !== 'tarihi' && m.island !== 'gold') {
          return { ...m, island: 'tarihi' as IslandId };
        }
        if (m.island === 'yemek' && !YEMEK_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (YEMEK_ONLY_MONSTERS.has(m.defId) && m.island !== 'yemek' && m.island !== 'gold') {
          return { ...m, island: 'yemek' as IslandId };
        }
        if (m.island === 'cehennem' && !CEHENNEM_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (CEHENNEM_ONLY_MONSTERS.has(m.defId) && m.island !== 'cehennem' && m.island !== 'gold' && !(m.defId === 'azrail' && m.island === 'cennet')) {
          return { ...m, island: 'cehennem' as IslandId };
        }
        if (m.island === 'cennet' && !CENNET_ONLY_MONSTERS.has(m.defId) && m.defId !== 'azrail') {
          return { ...m, island: 'plant' as IslandId };
        }
        if (CENNET_ONLY_MONSTERS.has(m.defId) && m.island !== 'cennet' && m.island !== 'gold') {
          return { ...m, island: 'cennet' as IslandId };
        }
        if (m.island === 'eterikatolye' && !ETERIKATOLYE_ONLY_MONSTERS.has(m.defId)) {
          return { ...m, island: 'plant' as IslandId };
        }
        if (ETERIKATOLYE_ONLY_MONSTERS.has(m.defId) && m.island !== 'eterikatolye' && m.island !== 'gold') {
          return { ...m, island: 'eterikatolye' as IslandId };
        }
        const def = defById(m.defId);
        if (!isMonsterAllowedOnIsland(def, m.island)) {
          return { ...m, island: (m.island === 'earth' ? 'gold' : 'earth') as IslandId };
        }
        return m;
      });
    const safeEgg: IncubatingEgg | null =
      parsed.egg && typeof parsed.egg.defId === 'string' && VALID_ISLAND_IDS.has(parsed.egg.island)
        ? {
            ...parsed.egg,
            defId: isMonsterAllowedOnIsland(defById(parsed.egg.defId), parsed.egg.island)
              ? parsed.egg.defId
              : pickSafeMonsterForIsland(parsed.egg.island),
          }
        : null;
    const savedIslands: IslandId[] = Array.isArray(parsed.unlockedIslands)
      ? parsed.unlockedIslands.filter((x): x is IslandId => typeof x === 'string' && VALID_ISLAND_IDS.has(x as IslandId))
      : ['plant'];
    const unlockedIslands = mergePermanentIslands([...savedIslands, ...permIslands], monsters);
    const safeDecorations: PlacedDeco[] = Array.isArray(parsed.decorations)
      ? parsed.decorations
          .filter(
            (d): d is PlacedDeco =>
              Boolean(d) && typeof d.id === 'string' && VALID_ISLAND_IDS.has(d.island as IslandId),
          )
          .map((d) => ({
            id: d.id,
            island: d.island,
            xPct: Number.isFinite(d.xPct) ? Math.max(11, Math.min(89, d.xPct)) : 50,
            yPct: Number.isFinite(d.yPct) ? Math.max(20, Math.min(78, d.yPct)) : 65,
          }))
      : [];
    return {
      coins: Number.isFinite(parsed.coins) ? Math.max(0, Math.floor(parsed.coins!)) : 90,
      diamonds: Number.isFinite(parsed.diamonds) ? Math.max(0, Math.floor(parsed.diamonds!)) : 40,
      treats: Number.isFinite(parsed.treats) ? Math.max(0, Math.floor(parsed.treats!)) : 10,
      hasBakery: Boolean(parsed.hasBakery),
      castleLevel: Number.isFinite(parsed.castleLevel) ? Math.max(1, Math.floor(parsed.castleLevel!)) : 1,
      structurePositions:
        parsed.structurePositions && typeof parsed.structurePositions === 'object'
          ? { ...parsed.structurePositions }
          : {},
      unlockedIslands,
      currentIsland: parsed.currentIsland && ISLANDS.some((i) => i.id === parsed.currentIsland) ? parsed.currentIsland : 'plant',
      monsters,
      decorations: safeDecorations,
      egg: safeEgg,
      hatchedCount: Number.isFinite(parsed.hatchedCount) ? parsed.hatchedCount! : 0,
    };
  } catch {
    const fresh = freshSave();
    fresh.unlockedIslands = mergePermanentIslands(fresh.unlockedIslands);
    return fresh;
  }
}

function writeSave(save: FunMusicSave): void {
  try {
    // Never shrink the list of permanently unlocked islands!
    save.unlockedIslands = mergePermanentIslands(save.unlockedIslands, save.monsters);
    localStorage.setItem(ISLANDS_KEY, JSON.stringify(save.unlockedIslands));
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // ignore quota errors
  }
}

export function mountFunMusicGame(
  container: HTMLElement,
  playNote: (freq: number, dur?: number) => void,
): () => void {
  const isLocalAudioHost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  let save = loadSave();
  let isPlaying = true;
  let stepIdx = 0;
  let selectedUid: string | null = null;
  let activeModal: 'none' | 'shop' | 'breed' | 'bakery' | 'islands' | 'castle' | 'book' = 'none';
  let marketTab: 'monsters' | 'items' | 'deco' = 'monsters';
  let breedFirst: string | null = null;
  let breedSecond: string | null = null;
  let toastText = '';
  let toastTimer: number | null = null;
  let audioCtx: AudioContext | null = null;
  const pcmCache = new Map<string, AudioBuffer>();
  const wavCache = new Map<string, string>();
  let beatTimer: number | null = null;
  let coinTimer: number | null = null;
  let eggTimer: number | null = null;
  let audioUnlocked = false;
  let isDraggingAny = false;

  const syncAudioBtn = (): void => {
    if (!audioBtn) return;
    if (!isLocalAudioHost) {
      audioBtn.textContent = 'Ses: Localhost';
      audioBtn.disabled = true;
      audioBtn.classList.remove('is-on');
      return;
    }
    const isOn = audioUnlocked || (!!audioCtx && audioCtx.state === 'running');
    audioBtn.textContent = isOn ? 'Ses Açık' : 'Sesi Aç';
    audioBtn.classList.toggle('is-on', isOn);
  };

  const getWavUrl = (defId: string, freq: number): string => {
    const key = `${defId}_${Math.round(freq)}`;
    let url = wavCache.get(key);
    if (!url) {
      url = encodeWavUrl(buildMonsterSamples(defId, freq));
      wavCache.set(key, url);
    }
    return url;
  };

  const playHtmlWav = (defId: string, freq: number, vol = 1.0): void => {
    if (!isLocalAudioHost) return;
    try {
      const a = new Audio(getWavUrl(defId, freq));
      a.volume = Math.max(0, Math.min(1, vol));
      void a.play().catch((err: unknown) => {
        const msg = err instanceof Error ? err.name : 'blocked';
        showToast(`Ses engellendi (${msg})`);
      });
    } catch {
      // ignore autoplay blocks
    }
  };

  const ensureAudio = (): AudioContext | null => {
    if (!isLocalAudioHost) return null;
    if (!audioCtx) {
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtx = new AudioCtor();
        audioCtx.onstatechange = () => {
          if (audioCtx?.state === 'running') audioUnlocked = true;
          syncAudioBtn();
        };
      } catch {
        return null;
      }
    }
    if (audioCtx.state === 'suspended' || (audioCtx.state as string) === 'interrupted') {
      audioCtx
        .resume()
        .then(() => {
          if (audioCtx?.state === 'running') audioUnlocked = true;
          syncAudioBtn();
        })
        .catch(() => syncAudioBtn());
    } else if (audioCtx.state === 'running') {
      audioUnlocked = true;
    }
    syncAudioBtn();
    return audioCtx;
  };

  const playMonsterSound = (def: MonsterDef, freq: number, forceHtmlFallback = false): void => {
    if (!isLocalAudioHost) return;
    const ctx = ensureAudio();
    if (ctx && ctx.state === 'running') {
      try {
        const key = `${def.id}_${Math.round(freq)}`;
        let buf = pcmCache.get(key);
        if (!buf) {
          const samples = buildMonsterSamples(def.id, freq, ctx.sampleRate);
          buf = ctx.createBuffer(1, samples.length, ctx.sampleRate);
          buf.getChannelData(0).set(samples);
          pcmCache.set(key, buf);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const g = ctx.createGain();
        g.gain.value = 0.95;
        src.connect(g);
        g.connect(ctx.destination);
        src.start(0);
        if (!forceHtmlFallback) return;
      } catch {
        // fall through to HTML5 WAV
      }
    }
    playHtmlWav(def.id, freq, 0.95);
  };

  const playCoinPop = (): void => {
    if (!isLocalAudioHost) return;
    const ctx = ensureAudio();
    if (ctx && ctx.state === 'running') {
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(784, now);
        osc.frequency.setValueAtTime(1046.5, now + 0.06);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
        return;
      } catch {
        // ignore
      }
    }
    playHtmlWav('singir', 1046.5, 0.7);
  };

  const islandMonsters = (): PlacedMonster[] => save.monsters.filter((m) => m.island === save.currentIsland);

  const showToast = (msg: string): void => {
    toastText = msg;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.add('hidden');
      toastText = '';
    }, 2200);
  };

  const placeMonsterOnIsland = (defId: string, island: IslandId): boolean => {
    const existing = save.monsters.filter((m) => m.island === island);
    const maxBeds = MAX_MONSTERS_PER_ISLAND + ((save.castleLevel ?? 1) - 1) * 4;
    if (existing.length >= maxBeds) {
      showToast('Bu adadaki yataklar doldu! Kaleye dokunup yükselt!');
      return false;
    }
    const [xPct, yPct] = SLOT_POSITIONS[existing.length % SLOT_POSITIONS.length];
    save.monsters.push({
      uid: makeUid(),
      defId,
      island,
      level: 1,
      xp: 0,
      muted: false,
      xPct,
      yPct,
      pendingCoins: 4,
    });
    writeSave(save);
    return true;
  };

  // DOM skeleton
  const stage = document.createElement('div');
  stage.className = 'fm-stage';

  const topHud = document.createElement('div');
  topHud.className = 'fm-top-hud';

  const islandTitleEl = document.createElement('div');
  islandTitleEl.className = 'fm-island-pill';

  const coinPill = document.createElement('div');
  coinPill.className = 'fm-res-pill';

  const diamondPill = document.createElement('div');
  diamondPill.className = 'fm-res-pill';

  const treatPill = document.createElement('div');
  treatPill.className = 'fm-res-pill';

  const countPill = document.createElement('div');
  countPill.className = 'fm-res-pill';

  const audioBtn = document.createElement('button');
  audioBtn.type = 'button';
  audioBtn.className = 'fm-audio-btn';
  audioBtn.textContent = isLocalAudioHost ? 'Sesi Aç' : 'Ses: Localhost';
  audioBtn.addEventListener('click', () => {
    if (!isLocalAudioHost) {
      showToast('Ses sadece localhost üzerinde çalışır.');
      return;
    }
    const ctx = ensureAudio();
    audioUnlocked = true;
    isPlaying = true;
    syncPlayBtn();
    syncAudioBtn();
    // Play shared AppHub chime + both Web Audio & HTML5 <audio> WAV!
    playNote(523.25, 0.14);
    playMonsterSound(defById('davulcu'), 130, true);
    window.setTimeout(() => playMonsterSound(defById('titi'), 130.81, true), 340);
    showToast(`Localhost ses: ${ctx ? ctx.state : 'yok'}`);
  });

  topHud.append(islandTitleEl, coinPill, diamondPill, treatPill);

  const skyArea = document.createElement('div');
  skyArea.className = 'fm-island-world';

  // Max-realism layered atmospheric backdrop (pointer-events: none so buttons are never blocked!)
  const atmosphere = document.createElement('div');
  atmosphere.className = 'fm-sky-atmosphere';
  atmosphere.setAttribute('aria-hidden', 'true');
  atmosphere.innerHTML = `
    <div class="fm-sun-glow"></div>
    <div class="fm-god-rays"></div>
    <div class="fm-cloud fm-cloud-a"></div>
    <div class="fm-cloud fm-cloud-b"></div>
    <div class="fm-cloud fm-cloud-c"></div>
    <div class="fm-motes">
      <span class="fm-mote" style="left:14%;top:22%;animation-delay:0s"></span>
      <span class="fm-mote" style="left:28%;top:16%;animation-delay:1.1s"></span>
      <span class="fm-mote" style="left:46%;top:28%;animation-delay:0.4s"></span>
      <span class="fm-mote" style="left:64%;top:18%;animation-delay:1.8s"></span>
      <span class="fm-mote" style="left:82%;top:24%;animation-delay:0.9s"></span>
      <span class="fm-mote" style="left:20%;top:62%;animation-delay:2.2s"></span>
      <span class="fm-mote" style="left:76%;top:60%;animation-delay:1.5s"></span>
      <span class="fm-mote" style="left:54%;top:14%;animation-delay:2.6s"></span>
    </div>
    <div class="fm-storm-fx">
      <div class="fm-storm-cloud-bank"></div>
      <div class="fm-storm-cloud-glow fm-storm-cloud-glow-a"></div>
      <div class="fm-storm-cloud-glow fm-storm-cloud-glow-b"></div>
      <div class="fm-storm-wind">
        <span class="fm-wind-streak" style="top:22%;width:240px;animation-delay:0s;animation-duration:2.1s"></span>
        <span class="fm-wind-streak" style="top:48%;width:280px;animation-delay:-0.9s;animation-duration:1.8s"></span>
        <span class="fm-wind-streak" style="top:74%;width:220px;animation-delay:-1.4s;animation-duration:2.4s"></span>
      </div>
      <div class="fm-storm-rain-wrap">
        <div class="fm-storm-rain fm-rain-far"></div>
        <div class="fm-storm-rain fm-rain-near"></div>
      </div>
      <svg class="fm-lightning-bolt fm-bolt-left" viewBox="0 0 120 340" preserveAspectRatio="none">
        <path d="M62 0 L48 56 L70 72 L36 146 L62 162 L28 248 L52 260 L22 340" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>
        <path d="M62 0 L48 56 L70 72 L36 146 L62 162 L28 248 L52 260 L22 340" fill="none" stroke="#7dd3fc" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.58"/>
        <path d="M62 0 L48 56 L70 72 L36 146 L62 162 L28 248 L52 260 L22 340" fill="none" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 56 L22 98 L30 112 L10 156" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>
        <path d="M62 162 L92 204 L82 222 L108 268" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
      </svg>
      <svg class="fm-lightning-bolt fm-bolt-center" viewBox="0 0 140 360" preserveAspectRatio="none">
        <path d="M74 0 L58 64 L84 82 L48 164 L76 184 L38 272 L64 288 L30 360" fill="none" stroke="#60a5fa" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.24"/>
        <path d="M74 0 L58 64 L84 82 L48 164 L76 184 L38 272 L64 288 L30 360" fill="none" stroke="#93c5fd" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.62"/>
        <path d="M74 0 L58 64 L84 82 L48 164 L76 184 L38 272 L64 288 L30 360" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M84 82 L114 130 L102 152 L130 206" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>
        <path d="M48 164 L18 212 L28 228 L8 270" fill="none" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.66"/>
      </svg>
      <svg class="fm-lightning-bolt fm-bolt-right" viewBox="0 0 120 320" preserveAspectRatio="none">
        <path d="M54 0 L72 52 L48 74 L82 148 L56 168 L90 244 L66 262 L96 320" fill="none" stroke="#facc15" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity="0.18"/>
        <path d="M54 0 L72 52 L48 74 L82 148 L56 168 L90 244 L66 262 L96 320" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.48"/>
        <path d="M54 0 L72 52 L48 74 L82 148 L56 168 L90 244 L66 262 L96 320" fill="none" stroke="#fefce8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M82 148 L108 188 L98 206" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.68"/>
      </svg>
      <div class="fm-storm-flash"></div>
    </div>
  `;
  skyArea.appendChild(atmosphere);

  const floatingIsland = document.createElement('div');
  floatingIsland.className = 'fm-floating-island';
  skyArea.appendChild(floatingIsland);

  const eggDock = document.createElement('div');
  eggDock.className = 'fm-egg-dock hidden';

  const toastEl = document.createElement('div');
  toastEl.className = 'fm-toast hidden';
  if (toastText) toastEl.textContent = toastText;

  const beatBar = document.createElement('div');
  beatBar.className = 'fm-beat-bar';
  const beatPips: HTMLSpanElement[] = [];
  for (let i = 0; i < 16; i++) {
    const pip = document.createElement('span');
    pip.className = 'fm-beat-pip';
    beatBar.appendChild(pip);
    beatPips.push(pip);
  }

  const popup = document.createElement('div');
  popup.className = 'fm-monster-popup hidden';

  const dock = document.createElement('div');
  dock.className = 'fm-dock';

  const mkDockBtn = (label: string, onClick: () => void, cls = 'fm-dock-btn'): HTMLButtonElement => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls;
    btn.innerHTML = label;
    btn.addEventListener('click', () => {
      try {
        ensureAudio();
      } catch {
        // never block UI buttons if audio fails
      }
      onClick();
    });
    return btn;
  };

  const btnShop = mkDockBtn(`${cartIconSvg(17)}<span>Market</span>`, () => {
    activeModal = activeModal === 'shop' ? 'none' : 'shop';
    selectedUid = null;
    renderAll();
  }, 'fm-dock-btn fm-single-menu-btn');

  // Real uncluttered MSM view: just ONE single "Market" button holding Canavarlar, Eşyalar, Dekorasyon, Harita & Koleksiyon!
  dock.append(btnShop);

  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'fm-modal-backdrop hidden';
  modalBackdrop.addEventListener('pointerdown', (e) => {
    if (e.target === modalBackdrop) {
      activeModal = 'none';
      renderAll();
    }
  });

  const modalCard = document.createElement('div');
  modalCard.className = 'fm-modal-card';
  modalBackdrop.appendChild(modalCard);

  const hatchOverlay = document.createElement('div');
  hatchOverlay.className = 'fm-hatch-overlay hidden';

  const piggyBtn = document.createElement('button');
  piggyBtn.type = 'button';
  piggyBtn.className = 'fm-piggy-btn hidden';
  piggyBtn.addEventListener('click', () => {
    try {
      ensureAudio();
    } catch {
      // ignore audio errors
    }
    let total = 0;
    for (const m of save.monsters) {
      total += m.pendingCoins;
      m.pendingCoins = 0;
    }
    if (total <= 0) {
      syncPiggyBank();
      return;
    }
    save.coins += total;
    writeSave(save);
    playCoinPop();
    showToast(`Domuz kumbara toplandı! +${total} altın!`);
    renderAll();
  });

  const mapTabBtn = document.createElement('button');
  mapTabBtn.type = 'button';
  mapTabBtn.className = 'fm-map-edge-tab';
  mapTabBtn.title = 'Haritalar (Adalar)';
  mapTabBtn.setAttribute('aria-label', 'Haritalar');
  mapTabBtn.innerHTML = mapIconSvg(28);
  mapTabBtn.addEventListener('click', () => {
    try {
      ensureAudio();
    } catch {
      // ignore audio errors
    }
    activeModal = activeModal === 'islands' ? 'none' : 'islands';
    selectedUid = null;
    renderAll();
  });

  // MSM-style Startup Loading Overlay with animated progress bar
  const loadingOverlay = document.createElement('div');
  loadingOverlay.className = 'fm-loading-overlay';
  loadingOverlay.innerHTML = `
    <div class="fm-loading-bg-rays"></div>
    <div class="fm-loading-card">
      <div class="fm-loading-crest">
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <defs>
            <radialGradient id="fmCrestBg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="55%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#b45309"/>
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="url(#fmCrestBg)" stroke="#451a03" stroke-width="6"/>
          <circle cx="60" cy="60" r="42" fill="#1e1b4b" stroke="#fde047" stroke-width="3"/>
          <path d="M46 74 V40 L80 32 V66" fill="none" stroke="#fef08a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="39" cy="76" r="10" fill="#22d3ee" stroke="#fff" stroke-width="2.5"/>
          <circle cx="73" cy="68" r="10" fill="#f472b6" stroke="#fff" stroke-width="2.5"/>
          <circle cx="32" cy="36" r="3" fill="#fef08a"/>
          <circle cx="90" cy="48" r="2.6" fill="#67e8f9"/>
        </svg>
      </div>
      <div class="fm-loading-title">FUN-MUSIC</div>
      <div class="fm-loading-sub" id="fm-loading-step">Adalar hazırlanıyor...</div>
      <div class="fm-loading-bar-frame">
        <div class="fm-loading-bar-fill" id="fm-loading-fill" style="width: 6%"></div>
      </div>
      <div class="fm-loading-pct" id="fm-loading-pct">6%</div>
    </div>
  `;

  stage.append(topHud, skyArea, eggDock, toastEl, popup, beatBar, mapTabBtn, piggyBtn, dock, modalBackdrop, hatchOverlay, loadingOverlay);
  container.appendChild(stage);

  let loadPct = 6;
  const loadFillEl = loadingOverlay.querySelector('#fm-loading-fill') as HTMLDivElement | null;
  const loadPctEl = loadingOverlay.querySelector('#fm-loading-pct') as HTMLDivElement | null;
  const loadStepEl = loadingOverlay.querySelector('#fm-loading-step') as HTMLDivElement | null;
  const loadingTimer = window.setInterval(() => {
    loadPct = Math.min(100, loadPct + Math.round(9 + Math.random() * 11));
    if (loadFillEl) loadFillEl.style.width = `${loadPct}%`;
    if (loadPctEl) loadPctEl.textContent = `${loadPct}%`;
    if (loadStepEl) {
      if (loadPct < 30) loadStepEl.textContent = 'Adalar hazırlanıyor...';
      else if (loadPct < 60) loadStepEl.textContent = 'Canavarlar uyanıyor...';
      else if (loadPct < 90) loadStepEl.textContent = 'Kuluçka ve Çiftlik kuruluyor...';
      else loadStepEl.textContent = 'Şarkı başlıyor!';
    }
    if (loadPct >= 100) {
      window.clearInterval(loadingTimer);
      window.setTimeout(() => {
        loadingOverlay.classList.add('is-done');
        window.setTimeout(() => loadingOverlay.remove(), 480);
      }, 280);
    }
  }, 190);

  const showEggHatchAnimation = (childDef: MonsterDef, islandName: string, moved: boolean) => {
    hatchOverlay.classList.remove('hidden', 'is-cracking', 'is-hatched');
    hatchOverlay.innerHTML = `
      <div class="fm-hatch-card">
        <div class="fm-hatch-stage">
          <div class="fm-hatch-rays"></div>
          <div class="fm-hatch-egg-whole">${eggSvg(childDef.id, 132)}</div>
          <svg class="fm-hatch-cracks" viewBox="0 0 120 140" width="132" height="154" aria-hidden="true">
            <polyline points="22,68 42,56 54,74 68,58 84,72 98,62" fill="none" stroke="#fef08a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="42,56 36,38" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
            <polyline points="68,58 76,36" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
          </svg>
          <div class="fm-hatch-shell-top">
            <svg viewBox="0 0 120 80" width="132" height="88" aria-hidden="true">
              <path d="M60 6 C92 6 108 42 108 72 L94 60 L78 74 L60 58 L42 74 L26 60 L12 72 C12 42 28 6 60 6 Z" fill="${childDef.color}" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
              <ellipse cx="44" cy="36" rx="12" ry="18" fill="${childDef.accent}" opacity="0.7"/>
            </svg>
          </div>
          <div class="fm-hatch-shell-bot">
            <svg viewBox="0 0 120 80" width="132" height="88" aria-hidden="true">
              <path d="M12 10 L26 24 L42 10 L60 26 L78 10 L94 24 L108 10 C108 48 90 74 60 74 C30 74 12 48 12 10 Z" fill="${childDef.color}" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="fm-hatch-monster">${monsterSvg(childDef.id, 136)}</div>
        </div>
        <div class="fm-hatch-title">Yumurta çatlıyor...</div>
        <div class="fm-hatch-sub">${renderElementChips(childDef)}</div>
        <button type="button" class="fm-hatch-ok hidden">Harika!</button>
      </div>
    `;
    const titleEl = hatchOverlay.querySelector('.fm-hatch-title') as HTMLElement;
    const okBtn = hatchOverlay.querySelector('.fm-hatch-ok') as HTMLButtonElement;
    okBtn.addEventListener('click', () => {
      hatchOverlay.classList.add('hidden');
      hatchOverlay.classList.remove('is-cracking', 'is-hatched');
      renderAll();
    });

    // Stage 1: Wobble -> Stage 2: Crack lines flash -> Stage 3: Split & Monster pops out!
    playNote(392.0, 0.12);
    window.setTimeout(() => {
      hatchOverlay.classList.add('is-cracking');
      playNote(523.25, 0.12);
    }, 600);
    window.setTimeout(() => {
      hatchOverlay.classList.add('is-hatched');
      playCoinPop();
      try {
        const song = monsterSong(childDef, save.currentIsland);
        playMonsterSound(childDef, song.notes[0], true);
      } catch {
        // ignore audio errors
      }
      titleEl.textContent = moved
        ? `${childDef.name} Çıktı! (${islandName})`
        : `${childDef.name} Yumurtadan Çıktı!`;
      okBtn.classList.remove('hidden');
    }, 1050);
  };

  const syncPlayBtn = (): void => {
    const qPlay = modalCard.querySelector('#fm-quick-play') as HTMLButtonElement | null;
    if (qPlay) {
      qPlay.textContent = isPlaying ? 'Müziği Durdur' : 'Müziği Çal';
      qPlay.classList.toggle('is-paused', !isPlaying);
    }
  };

  const syncPiggyBank = (): void => {
    const totalPending = save.monsters.reduce((sum, m) => sum + (m.pendingCoins || 0), 0);
    if (totalPending > 1000) {
      piggyBtn.innerHTML = `${piggyBankSvg(42)}<span class="fm-piggy-amount">+${totalPending.toLocaleString('tr-TR')}</span>`;
      piggyBtn.title = `Domuz Kumbara: +${totalPending.toLocaleString('tr-TR')} Altın Topla`;
      piggyBtn.classList.remove('hidden');
    } else {
      piggyBtn.classList.add('hidden');
    }
  };

  const renderHud = (): void => {
    const isl = islandById(save.currentIsland);
    const list = islandMonsters();
    islandTitleEl.textContent = isl.name;
    coinPill.innerHTML = `${coinIconSvg(15)}<span>${save.coins}</span>`;
    diamondPill.innerHTML = `${diamondIconSvg(15)}<span>${save.diamonds}</span>`;
    treatPill.innerHTML = `${treatIconSvg(15)}<span>${save.treats}</span>`;
    const maxBeds = MAX_MONSTERS_PER_ISLAND + ((save.castleLevel ?? 1) - 1) * 4;
    countPill.innerHTML = `${noteIconSvg(15)}<span>${list.length}/${maxBeds}</span>`;
    stage.style.setProperty('--fm-sky-top', isl.skyTop);
    stage.style.setProperty('--fm-sky-bottom', isl.skyBottom);
    stage.style.setProperty('--fm-grass-top', isl.grassTop);
    stage.style.setProperty('--fm-grass-side', isl.grassSide);
    stage.style.setProperty('--fm-accent', isl.accent);
    stage.dataset.island = isl.id;
    floatingIsland.dataset.island = isl.id;
    syncPlayBtn();
    syncPiggyBank();
  };

  const renderIsland = (): void => {
    floatingIsland.innerHTML = '';
    const isl = islandById(save.currentIsland);
    const list = islandMonsters();

    // Cute background island decor (hand-crafted SVG trees/crystals!)
    const deco = document.createElement('div');
    deco.className = 'fm-island-deco';
    if (isl.id === 'plant') {
      deco.innerHTML = `
        <svg viewBox="0 0 60 72" width="46" height="56" style="left:6%;top:22%"><rect x="25" y="42" width="10" height="24" rx="4" fill="#78350f"/><circle cx="30" cy="30" r="20" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/><circle cx="23" cy="24" r="9" fill="#4ade80" opacity="0.6"/></svg>
        <svg viewBox="0 0 60 72" width="40" height="50" style="right:6%;top:24%"><rect x="25" y="42" width="10" height="24" rx="4" fill="#78350f"/><circle cx="30" cy="30" r="19" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/><circle cx="24" cy="24" r="8" fill="#86efac" opacity="0.6"/></svg>
      `;
    } else if (isl.id === 'cold') {
      deco.innerHTML = `
        <svg viewBox="0 0 56 68" width="42" height="52" style="left:7%;top:20%"><polygon points="28,6 50,52 6,52" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/><polygon points="28,6 39,29 17,29" fill="#ffffff"/></svg>
        <svg viewBox="0 0 56 68" width="38" height="46" style="right:8%;top:22%"><polygon points="28,10 48,54 8,54" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/></svg>
      `;
    } else if (isl.id === 'air') {
      deco.innerHTML = `
        <svg viewBox="0 0 76 52" width="54" height="38" style="left:5%;top:18%">
          <path d="M16 40h42a12 12 0 0 0 2-23.8A16 16 0 0 0 30 14a11 11 0 0 0-14 26z" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M10 46c10-3 18 2 28-2" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
        <svg viewBox="0 0 76 52" width="48" height="34" style="right:6%;top:22%">
          <path d="M16 40h42a12 12 0 0 0 2-23.8A16 16 0 0 0 30 14a11 11 0 0 0-14 26z" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M36 46c10-3 18 2 28-2" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `;
    } else if (isl.id === 'water') {
      deco.innerHTML = `
        <svg viewBox="0 0 64 64" width="46" height="46" style="left:6%;top:18%">
          <path d="M22 52c0-14-10-18-6-28 3-7 9-4 10 5 2-12 10-18 13-10 3 8-5 15-4 33" fill="#06b6d4" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="14" cy="14" r="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="48" cy="18" r="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
        </svg>
        <svg viewBox="0 0 64 64" width="44" height="44" style="right:6%;top:20%">
          <path d="M10 40c8-10 14 10 22 0s14 10 22 0" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
          <circle cx="24" cy="20" r="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <circle cx="42" cy="14" r="4.5" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
        </svg>
      `;
    } else if (isl.id === 'earth') {
      deco.innerHTML = `
        <svg viewBox="0 0 64 64" width="46" height="46" style="left:6%;top:18%">
          <polygon points="10,56 18,18 36,14 48,28 54,56" fill="#a8a29e" stroke="#44403c" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="18,18 36,14 34,32 14,34" fill="#d6d3d1"/>
        </svg>
        <svg viewBox="0 0 64 64" width="42" height="42" style="right:7%;top:22%">
          <polygon points="12,56 22,22 44,20 52,56" fill="#b45309" stroke="#451a03" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="22,22 44,20 40,34 18,36" fill="#f59e0b"/>
        </svg>
      `;
    } else if (isl.id === 'gold') {
      deco.innerHTML = `
        <svg viewBox="0 0 64 72" width="48" height="54" style="left:6%;top:16%">
          <rect x="20" y="20" width="24" height="44" rx="3" fill="#fef08a" stroke="#a16207" stroke-width="2.6"/>
          <rect x="14" y="14" width="36" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.4"/>
          <rect x="14" y="60" width="36" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.4"/>
          <polygon points="32,2 35,9 42,9 36,13 38,20 32,16 26,20 28,13 22,9 29,9" fill="#ffffff" stroke="#a16207" stroke-width="1.6"/>
        </svg>
        <svg viewBox="0 0 64 72" width="46" height="52" style="right:6%;top:18%">
          <rect x="20" y="22" width="24" height="42" rx="3" fill="#fde047" stroke="#a16207" stroke-width="2.6"/>
          <rect x="14" y="16" width="36" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.4"/>
          <rect x="14" y="60" width="36" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.4"/>
          <circle cx="32" cy="8" r="6" fill="#fffbeb" stroke="#ca8a04" stroke-width="2"/>
        </svg>
      `;
    } else if (isl.id === 'sugabush') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 68" width="50" height="50" style="left:5%;top:16%">
          <rect x="30" y="38" width="8" height="24" rx="3" fill="#78350f"/>
          <circle cx="24" cy="32" r="13" fill="#f472b6" stroke="#9d174d" stroke-width="2.4"/>
          <circle cx="44" cy="32" r="13" fill="#fb7185" stroke="#9f1239" stroke-width="2.4"/>
          <circle cx="34" cy="22" r="14" fill="#f9a8d4" stroke="#be185d" stroke-width="2.4"/>
          <circle cx="24" cy="28" r="3" fill="#fde047"/>
          <circle cx="42" cy="26" r="3" fill="#ffffff"/>
          <circle cx="34" cy="18" r="2.6" fill="#38bdf8"/>
        </svg>
        <svg viewBox="0 0 64 68" width="46" height="50" style="right:6%;top:18%">
          <rect x="29" y="34" width="6" height="28" rx="3" fill="#ffffff" stroke="#be185d" stroke-width="1.8"/>
          <circle cx="32" cy="22" r="16" fill="#ec4899" stroke="#831843" stroke-width="2.4"/>
          <path d="M22 22 A10 10 0 0 1 42 22" fill="none" stroke="#fef08a" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="32" cy="22" r="5" fill="#fff"/>
        </svg>
      `;
    } else if (isl.id === 'ethereal') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 72" width="50" height="54" style="left:5%;top:14%">
          <polygon points="34,6 52,32 44,64 24,64 16,32" fill="#d946ef" fill-opacity="0.88" stroke="#f0abfc" stroke-width="2.2" stroke-linejoin="round"/>
          <ellipse cx="34" cy="36" rx="28" ry="8" fill="none" stroke="#22d3ee" stroke-width="2.6" transform="rotate(-18 34 36)"/>
          <circle cx="14" cy="24" r="3" fill="#fef08a"/>
          <circle cx="56" cy="18" r="2.6" fill="#67e8f9"/>
        </svg>
        <svg viewBox="0 0 68 72" width="48" height="52" style="right:5%;top:16%">
          <polygon points="34,10 54,40 42,64 26,64 14,40" fill="#22d3ee" fill-opacity="0.85" stroke="#cffafe" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="34" cy="28" r="7" fill="#a855f7" stroke="#e9d5ff" stroke-width="2"/>
          <circle cx="16" cy="18" r="2.8" fill="#f0abfc"/>
          <circle cx="54" cy="22" r="2.6" fill="#84cc16"/>
        </svg>
      `;
    } else if (isl.id === 'amber') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 72" width="52" height="56" style="left:5%;top:14%">
          <polygon points="34,6 54,32 46,64 22,64 14,32" fill="#f59e0b" fill-opacity="0.9" stroke="#fef08a" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="34,14 44,34 34,58 24,34" fill="#fde047" fill-opacity="0.58"/>
          <circle cx="18" cy="20" r="3" fill="#fb923c"/>
        </svg>
        <svg viewBox="0 0 68 72" width="50" height="54" style="right:5%;top:14%">
          <rect x="30" y="40" width="8" height="24" rx="3" fill="#78350f"/>
          <circle cx="24" cy="32" r="12" fill="#65a30d" stroke="#365314" stroke-width="2.2"/>
          <circle cx="44" cy="32" r="12" fill="#84cc16" stroke="#365314" stroke-width="2.2"/>
          <circle cx="34" cy="22" r="14" fill="#4d7c0f" stroke="#365314" stroke-width="2.2"/>
          <circle cx="34" cy="26" r="4.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.4"/>
        </svg>
      `;
    } else if (isl.id === 'choir') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 78" width="50" height="58" style="left:5%;top:12%">
          <rect x="20" y="18" width="28" height="48" rx="3" fill="#f1f5f9" stroke="#a16207" stroke-width="2.4"/>
          <rect x="14" y="12" width="40" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
          <rect x="14" y="64" width="40" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
          <circle cx="34" cy="6" r="4" fill="#fef08a"/>
        </svg>
        <svg viewBox="0 0 68 78" width="50" height="58" style="right:5%;top:12%">
          <rect x="20" y="18" width="28" height="48" rx="3" fill="#f1f5f9" stroke="#a16207" stroke-width="2.4"/>
          <rect x="14" y="12" width="40" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
          <rect x="14" y="64" width="40" height="8" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/>
          <circle cx="34" cy="6" r="4" fill="#c4b5fd"/>
        </svg>
      `;
    } else if (isl.id === 'firehaven') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 78" width="54" height="60" style="left:4%;top:12%">
          <path d="M12 66 Q16 14 34 10 Q52 14 56 66 Z" fill="#9a3412" stroke="#450a0a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M22 66 Q26 26 34 22 Q42 26 46 66 Z" fill="#f97316"/>
          <path d="M28 66 Q34 34 40 66 Z" fill="#fef08a"/>
        </svg>
        <svg viewBox="0 0 68 78" width="50" height="56" style="right:5%;top:14%">
          <polygon points="34,8 56,64 12,64" fill="#7c2d12" stroke="#431407" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M26 28 Q34 12 42 28 Z" fill="#fb923c"/>
          <circle cx="34" cy="20" r="4" fill="#fef08a"/>
        </svg>
      `;
    } else if (isl.id === 'fireoasis') {
      deco.innerHTML = `
        <svg viewBox="0 0 68 78" width="54" height="60" style="left:4%;top:12%">
          <path d="M10 60 A24 24 0 0 1 58 60 Z" fill="rgba(103,232,249,0.28)" stroke="#e0f2fe" stroke-width="2.6"/>
          <circle cx="34" cy="40" r="8" fill="#67e8f9" stroke="#e0f2fe" stroke-width="1.8"/>
        </svg>
        <svg viewBox="0 0 68 78" width="50" height="56" style="right:5%;top:14%">
          <rect x="28" y="34" width="12" height="30" rx="5" fill="#fb7185" stroke="#881337" stroke-width="2.2"/>
          <circle cx="34" cy="22" r="8" fill="#67e8f9" stroke="#e0f2fe" stroke-width="2"/>
          <circle cx="24" cy="14" r="3" fill="#e0f2fe"/>
        </svg>
      `;
    } else if (isl.id === 'storm') {
      deco.innerHTML = `
        <div class="fm-vortex-swirl-outer" aria-hidden="true"></div>
        <div class="fm-vortex-swirl-inner" aria-hidden="true"></div>
        <div class="fm-vortex-eye" aria-hidden="true"></div>
        <div class="fm-vortex-funnel" aria-hidden="true"></div>
        <svg class="fm-vortex-arc fm-vortex-arc-a" viewBox="0 0 180 60" width="160" height="54" aria-hidden="true">
          <path d="M8 38 L34 22 L46 34 L76 14 L92 30 L126 16 L142 32 L172 18" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
          <path d="M8 38 L34 22 L46 34 L76 14 L92 30 L126 16 L142 32 L172 18" fill="none" stroke="#ffffff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="fm-vortex-arc fm-vortex-arc-b" viewBox="0 0 160 56" width="144" height="50" aria-hidden="true">
          <path d="M10 18 L36 34 L54 16 L84 36 L108 18 L132 32 L152 20" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
          <path d="M10 18 L36 34 L54 16 L84 36 L108 18 L132 32 L152 20" fill="none" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    } else if (isl.id === 'kocaev') {
      deco.innerHTML = `
        <svg viewBox="0 0 92 92" width="76" height="76" style="left:4%;top:8%">
          <rect x="60" y="10" width="12" height="24" rx="2" fill="#9a3412" stroke="#451a03" stroke-width="2"/>
          <circle cx="66" cy="6" r="4" fill="#ffffff" opacity="0.8"/>
          <rect x="14" y="36" width="64" height="46" rx="4" fill="#fef3c7" stroke="#78350f" stroke-width="2.6"/>
          <polygon points="4,38 46,8 88,38" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.8" stroke-linejoin="round"/>
          <rect x="38" y="54" width="16" height="28" rx="3" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
          <rect x="20" y="46" width="12" height="12" rx="2" fill="#fde047" stroke="#92400e" stroke-width="2"/>
          <rect x="60" y="46" width="12" height="12" rx="2" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        </svg>
        <svg viewBox="0 0 72 86" width="58" height="70" style="right:5%;top:10%">
          <rect x="14" y="12" width="44" height="66" rx="6" fill="#78350f" stroke="#451a03" stroke-width="2.6"/>
          <rect x="20" y="20" width="32" height="12" rx="2" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
          <rect x="20" y="38" width="32" height="12" rx="2" fill="#fed7aa" stroke="#92400e" stroke-width="1.6"/>
          <rect x="20" y="56" width="32" height="12" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/>
          <rect x="23" y="22" width="5" height="9" fill="#dc2626"/>
          <rect x="30" y="22" width="6" height="9" fill="#2563eb"/>
          <rect x="38" y="22" width="5" height="9" fill="#16a34a"/>
        </svg>
      `;
    } else if (isl.id === 'maden') {
      deco.innerHTML = `
        <svg viewBox="0 0 86 84" width="72" height="70" style="left:4%;top:10%">
          <path d="M12 76 V28 Q43 6 74 28 V76" fill="none" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
          <path d="M22 76 V34 Q43 18 64 34 V76 Z" fill="#0f172a"/>
          <rect x="37" y="16" width="12" height="14" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2"/>
          <circle cx="43" cy="23" r="3.5" fill="#fff"/>
        </svg>
        <svg viewBox="0 0 78 78" width="64" height="64" style="right:5%;top:12%">
          <polygon points="28,68 18,32 34,12 46,32 38,68" fill="#06b6d4" stroke="#cffafe" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="48,68 44,40 58,24 66,42 58,68" fill="#22d3ee" stroke="#cffafe" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="14,68 12,50 22,42 26,68" fill="#facc15" stroke="#a16207" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
      `;
    } else if (isl.id === 'tarihi') {
      deco.innerHTML = `
        <svg viewBox="0 0 92 78" width="80" height="68" style="left:4%;top:10%">
          <circle cx="68" cy="18" r="12" fill="#fef08a" opacity="0.88"/>
          <polygon points="6,72 44,12 82,72" fill="#eab308" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="44,12 58,72 82,72" fill="#b45309" opacity="0.58"/>
          <line x1="25" y1="42" x2="63" y2="42" stroke="#92400e" stroke-width="1.8"/>
          <line x1="15" y1="57" x2="73" y2="57" stroke="#92400e" stroke-width="1.8"/>
        </svg>
        <svg viewBox="0 0 76 82" width="62" height="68" style="right:5%;top:10%">
          <rect x="10" y="10" width="56" height="10" rx="2" fill="#f1f5f9" stroke="#78350f" stroke-width="2"/>
          <rect x="16" y="20" width="10" height="48" fill="#e2e8f0" stroke="#78350f" stroke-width="2"/>
          <rect x="50" y="20" width="10" height="48" fill="#e2e8f0" stroke="#78350f" stroke-width="2"/>
          <rect x="8" y="66" width="60" height="10" rx="2" fill="#f1f5f9" stroke="#78350f" stroke-width="2"/>
        </svg>
      `;
    } else if (isl.id === 'yemek') {
      deco.innerHTML = `
        <svg viewBox="0 0 82 86" width="68" height="72" style="left:4%;top:8%">
          <path d="M18 48 H64 L56 78 H26 Z" fill="#d97706" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M12 48 Q16 20 41 20 Q66 20 70 48 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2.6"/>
          <circle cx="41" cy="14" r="7" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
          <circle cx="28" cy="34" r="3" fill="#fde047"/>
          <circle cx="54" cy="32" r="3" fill="#38bdf8"/>
          <circle cx="41" cy="38" r="2.8" fill="#ffffff"/>
        </svg>
        <svg viewBox="0 0 80 80" width="64" height="64" style="right:5%;top:10%">
          <circle cx="40" cy="40" r="30" fill="#fff7ed" stroke="#9a3412" stroke-width="3"/>
          <path d="M22 48 L40 16 L58 48 Z" fill="#facc15" stroke="#b45309" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="40" cy="36" r="4.5" fill="#dc2626"/>
          <circle cx="33" cy="42" r="3.5" fill="#dc2626"/>
          <circle cx="47" cy="42" r="3.5" fill="#dc2626"/>
        </svg>
      `;
    } else if (isl.id === 'cehennem') {
      deco.innerHTML = `
        <svg viewBox="0 0 84 88" width="70" height="74" style="left:4%;top:8%">
          <polygon points="10,80 36,14 62,80" fill="#7f1d1d" stroke="#292524" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M36 14 L44 36 L34 46 L42 66 L26 66 L32 42 L26 32 Z" fill="#f97316"/>
          <circle cx="36" cy="12" r="8" fill="#fde047" opacity="0.82"/>
        </svg>
        <svg viewBox="0 0 80 84" width="66" height="70" style="right:5%;top:10%">
          <polygon points="14,76 40,18 66,76" fill="#991b1b" stroke="#292524" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M32 22 Q40 4 48 22 Z" fill="#fb923c"/>
          <ellipse cx="40" cy="72" rx="28" ry="6" fill="#facc15" opacity="0.65"/>
        </svg>
      `;
    } else if (isl.id === 'cennet') {
      deco.innerHTML = `
        <svg viewBox="0 0 84 88" width="70" height="74" style="left:4%;top:8%">
          <ellipse cx="42" cy="18" rx="18" ry="5" fill="none" stroke="#facc15" stroke-width="3.2"/>
          <path d="M18 76 V42 A24 24 0 0 1 66 42 V76" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="24" cy="64" r="12" fill="#ffffff" opacity="0.92"/>
          <circle cx="60" cy="64" r="12" fill="#ffffff" opacity="0.92"/>
        </svg>
        <svg viewBox="0 0 80 80" width="64" height="64" style="right:5%;top:10%">
          <path d="M14 58 A26 26 0 0 1 66 58" fill="none" stroke="#f472b6" stroke-width="6" stroke-linecap="round"/>
          <path d="M22 58 A18 18 0 0 1 58 58" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
          <circle cx="40" cy="24" r="8" fill="#fde047" opacity="0.88"/>
        </svg>
      `;
    } else if (isl.id === 'eterikatolye') {
      deco.innerHTML = `
        <svg viewBox="0 0 84 88" width="70" height="74" style="left:4%;top:8%">
          <polygon points="42,10 66,42 42,74 18,42" fill="#22d3ee" stroke="#ecfeff" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="42,20 56,42 42,64 28,42" fill="#a855f7" opacity="0.72"/>
          <circle cx="42" cy="42" r="7" fill="#fde047"/>
        </svg>
        <svg viewBox="0 0 80 80" width="64" height="64" style="right:5%;top:10%">
          <circle cx="40" cy="40" r="24" fill="none" stroke="#f472b6" stroke-width="6" stroke-dasharray="10 6"/>
          <circle cx="40" cy="40" r="12" fill="#4ade80" stroke="#14532d" stroke-width="2.4"/>
        </svg>
      `;
    } else {
      deco.innerHTML = `
        <svg viewBox="0 0 60 66" width="46" height="52" style="left:6%;top:18%"><polygon points="30,8 54,58 6,58" fill="#78350f" stroke="#451a03" stroke-width="2.5"/><polygon points="30,8 38,24 22,24" fill="#f97316"/></svg>
        <svg viewBox="0 0 60 66" width="42" height="48" style="right:7%;top:20%"><polygon points="30,12 50,58 10,58" fill="#9a3412" stroke="#451a03" stroke-width="2.5"/><polygon points="30,12 37,27 23,27" fill="#facc15"/></svg>
      `;
    }
    floatingIsland.appendChild(deco);

    // Shared 3D oval drag-and-drop helper for decorations, structures, and monsters!
    const clampToOval = (xPctRaw: number, yPctRaw: number): [number, number] => {
      const cx = 50;
      const cy = 50;
      let dx = (xPctRaw - cx) / 39;
      let dy = (yPctRaw - cy) / 29;
      const distSq = dx * dx + dy * dy;
      if (distSq > 1) {
        const d = Math.sqrt(distSq);
        dx /= d;
        dy /= d;
      }
      return [
        Math.max(11, Math.min(89, Math.round((cx + dx * 39) * 10) / 10)),
        Math.max(20, Math.min(78, Math.round((cy + dy * 29) * 10) / 10)),
      ];
    };

    const bindDraggable = (
      el: HTMLElement,
      getStartPos: () => { xPct: number; yPct: number },
      onPos: (nx: number, ny: number) => void,
      onDone: (moved: boolean, nx: number, ny: number) => void,
    ) => {
      let dragging = false;
      let moved = false;
      let sx = 0;
      let sy = 0;
      let startX = 50;
      let startY = 50;
      let lastX = 50;
      let lastY = 50;

      el.addEventListener('pointerdown', (e) => {
        if ((e.target as HTMLElement)?.closest('.fm-coin-bubble')) return;
        e.stopPropagation();
        const cur = getStartPos();
        startX = Number.isFinite(cur.xPct) ? cur.xPct : 50;
        startY = Number.isFinite(cur.yPct) ? cur.yPct : 50;
        lastX = startX;
        lastY = startY;
        dragging = true;
        isDraggingAny = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // ignore on unsupported WebViews
        }
      });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 7) {
          moved = true;
          el.classList.add('is-dragging');
        }
        if (!moved) return;
        const w = Math.max(180, floatingIsland.offsetWidth);
        const h = Math.max(180, floatingIsland.offsetHeight);
        // Delta-based drag eliminates 3D perspective skew & jump bugs!
        const [nx, ny] = clampToOval(
          startX + ((e.clientX - sx) / w) * 100,
          startY + ((e.clientY - sy) / h) * 100,
        );
        lastX = nx;
        lastY = ny;
        el.style.left = `${nx}%`;
        el.style.top = `${ny}%`;
        el.style.zIndex = '90';
        onPos(nx, ny);
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        isDraggingAny = false;
        el.classList.remove('is-dragging');
        onDone(moved, lastX, lastY);
      };
      el.addEventListener('pointerup', finish);
      el.addEventListener('pointercancel', finish);
    };

    const getStructPos = (key: string, defX: number, defY: number): { xPct: number; yPct: number } => {
      const fullKey = `${save.currentIsland}:${key}`;
      return save.structurePositions?.[fullKey] ?? { xPct: defX, yPct: defY };
    };
    const saveStructPos = (key: string, xPct: number, yPct: number) => {
      if (!save.structurePositions) save.structurePositions = {};
      save.structurePositions[`${save.currentIsland}:${key}`] = { xPct, yPct };
      writeSave(save);
    };

    // Real MSM Island Structures — ALL draggable & clickable right on the 3D island!
    const structureDefs: Array<{
      key: string;
      label: string;
      defX: number;
      defY: number;
      svg: string;
      onTap: () => void;
    }> = [
      {
        key: 'castle',
        label: 'Kale',
        defX: 50,
        defY: 18,
        svg: castleSvg(Math.min(176, 148 + ((save.castleLevel ?? 1) - 1) * 8), save.castleLevel ?? 1),
        onTap: () => {
          activeModal = 'castle';
          selectedUid = null;
          renderAll();
        },
      },
      {
        key: 'breed',
        label: 'Eşleştirme',
        defX: 20,
        defY: 36,
        svg: breedingSvg(104),
        onTap: () => {
          activeModal = 'breed';
          breedFirst = null;
          breedSecond = null;
          selectedUid = null;
          renderAll();
        },
      },
      {
        key: 'nursery',
        label: save.egg ? 'Kuluçka!' : 'Kuluçka',
        defX: 80,
        defY: 36,
        svg: nurserySvg(102, Boolean(save.egg)),
        onTap: () => {
          if (save.egg && Date.now() >= save.egg.readyAt) {
            const btn = eggDock.querySelector('.fm-egg-hatch-btn') as HTMLButtonElement | null;
            if (btn) btn.click();
          } else if (save.egg) {
            const rem = Math.max(1, Math.ceil((save.egg.readyAt - Date.now()) / 1000));
            showToast(`Yumurtanın çıkmasına ${rem} sn kaldı!`);
          } else {
            showToast('Yumurta üretmek için Eşleştirme yapısına dokun!');
          }
        },
      },
    ];
    if (save.hasBakery) {
      structureDefs.push({
        key: 'bakery',
        label: 'Fırın',
        defX: 78,
        defY: 66,
        svg: bakerySvg(62),
        onTap: () => {
          activeModal = 'bakery';
          selectedUid = null;
          renderAll();
        },
      });
    }

    for (const sDef of structureDefs) {
      const pos = getStructPos(sDef.key, sDef.defX, sDef.defY);
      const sEl = document.createElement('button');
      sEl.type = 'button';
      sEl.className = 'fm-structure-node';
      sEl.style.left = `${pos.xPct}%`;
      sEl.style.top = `${pos.yPct}%`;
      sEl.style.zIndex = String(8 + Math.round(pos.yPct));
      sEl.innerHTML = `<div class="fm-structure-art">${sDef.svg}</div><span class="fm-monster-tag">${sDef.label}</span>`;
      let sMoved = false;
      bindDraggable(
        sEl,
        () => getStructPos(sDef.key, sDef.defX, sDef.defY),
        () => {},
        (moved, nx, ny) => {
          sMoved = moved;
          if (moved) {
            saveStructPos(sDef.key, nx, ny);
            sEl.style.zIndex = String(8 + Math.round(ny));
            playNote(523.25, 0.08);
            showToast(`${sDef.label} yeni yerine taşındı!`);
          } else {
            sEl.style.zIndex = String(8 + Math.round(pos.yPct));
          }
        },
      );
      sEl.addEventListener('click', () => {
        if (sMoved) {
          sMoved = false;
          return;
        }
        try {
          ensureAudio();
        } catch {
          // ignore
        }
        sDef.onTap();
      });
      floatingIsland.appendChild(sEl);
    }

    // Render purchased island decorations right on the 3D island (NOW DRAGGABLE!)
    for (const dItem of save.decorations) {
      if (dItem.island !== save.currentIsland) continue;
      const el = document.createElement('div');
      el.className = 'fm-placed-deco';
      el.style.left = `${dItem.xPct}%`;
      el.style.top = `${dItem.yPct}%`;
      el.style.zIndex = String(8 + Math.round(dItem.yPct));
      el.innerHTML = decoSvg(dItem.id, 48);
      bindDraggable(
        el,
        () => ({ xPct: dItem.xPct, yPct: dItem.yPct }),
        (nx, ny) => {
          dItem.xPct = nx;
          dItem.yPct = ny;
        },
        (moved, nx, ny) => {
          if (moved) {
            dItem.xPct = nx;
            dItem.yPct = ny;
            writeSave(save);
            playNote(587.33, 0.08);
            const meta = DECO_SHOP_ITEMS.find((x) => x.id === dItem.id);
            showToast(`${meta?.name ?? 'Dekorasyon'} yeni yerine taşındı!`);
          }
          el.style.zIndex = String(8 + Math.round(dItem.yPct));
        },
      );
      floatingIsland.appendChild(el);
    }

    for (const m of list) {
      const def = defById(m.defId);
      const wrap = document.createElement('button');
      wrap.type = 'button';
      wrap.className = 'fm-monster-node';
      wrap.dataset.uid = m.uid;
      if (m.muted) wrap.classList.add('is-muted');
      if (selectedUid === m.uid) wrap.classList.add('is-selected');
      const growScale = Math.min(1.24, 1 + (m.level - 1) * 0.06);
      const depthScale = 0.86 + ((m.yPct - 24) / 52) * 0.24;
      wrap.style.left = `${m.xPct}%`;
      wrap.style.top = `${m.yPct}%`;
      wrap.style.zIndex = String(10 + Math.round(m.yPct));
      wrap.style.setProperty('--fm-scale', String((growScale * depthScale).toFixed(3)));

      const sprite = document.createElement('div');
      sprite.className = 'fm-monster-sprite';
      sprite.innerHTML = `<span class="fm-sound-ring"></span>${monsterSvg(m.defId, 84)}`;

      const tag = document.createElement('div');
      tag.className = 'fm-monster-tag';
      tag.textContent = `${def.name} · Sv.${m.level}`;

      wrap.append(sprite, tag);

      if (m.pendingCoins >= 3) {
        const bubble = document.createElement('span');
        bubble.className = 'fm-coin-bubble';
        bubble.innerHTML = `${coinIconSvg(13)}<span>${m.pendingCoins}</span>`;
        bubble.addEventListener('click', (e) => {
          e.stopPropagation();
          ensureAudio();
          save.coins += m.pendingCoins;
          const got = m.pendingCoins;
          m.pendingCoins = 0;
          writeSave(save);
          playCoinPop();
          showToast(`+${got} altın!`);
          renderAll();
        });
        wrap.appendChild(bubble);
      }

      let dragMoved = false;
      let dragging = false;
      let startClientX = 0;
      let startClientY = 0;

      const clampToOval = (xPctRaw: number, yPctRaw: number): [number, number] => {
        const cx = 50;
        const cy = 50;
        let dx = (xPctRaw - cx) / 38;
        let dy = (yPctRaw - cy) / 28;
        const distSq = dx * dx + dy * dy;
        if (distSq > 1) {
          const d = Math.sqrt(distSq);
          dx /= d;
          dy /= d;
        }
        return [
          Math.max(12, Math.min(88, Math.round((cx + dx * 38) * 10) / 10)),
          Math.max(24, Math.min(76, Math.round((cy + dy * 28) * 10) / 10)),
        ];
      };

      wrap.addEventListener('pointerdown', (e) => {
        if ((e.target as HTMLElement)?.closest('.fm-coin-bubble')) return;
        e.stopPropagation();
        dragging = true;
        isDraggingAny = true;
        dragMoved = false;
        startClientX = e.clientX;
        startClientY = e.clientY;
        wrap.setPointerCapture(e.pointerId);
      });

      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dist = Math.hypot(e.clientX - startClientX, e.clientY - startClientY);
        if (dist > 8) {
          dragMoved = true;
          wrap.classList.add('is-dragging');
        }
        if (!dragMoved) return;
        const rect = floatingIsland.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const xPctRaw = ((e.clientX - rect.left) / rect.width) * 100;
        const yPctRaw = ((e.clientY - rect.top) / rect.height) * 100;
        const [nx, ny] = clampToOval(xPctRaw, yPctRaw);
        m.xPct = nx;
        m.yPct = ny;
        wrap.style.left = `${nx}%`;
        wrap.style.top = `${ny}%`;
        wrap.style.zIndex = '90';
        const dScale = 0.86 + ((ny - 24) / 52) * 0.24;
        wrap.style.setProperty('--fm-scale', String((growScale * dScale).toFixed(3)));
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        isDraggingAny = false;
        wrap.classList.remove('is-dragging');
        wrap.style.zIndex = String(10 + Math.round(m.yPct));
        if (dragMoved) {
          writeSave(save);
          playNote(587.33, 0.08);
          showToast(`${def.name} yeni yerine taşındı!`);
        }
      };

      wrap.addEventListener('pointerup', endDrag);
      wrap.addEventListener('pointercancel', endDrag);

      wrap.addEventListener('click', () => {
        if (dragMoved) {
          dragMoved = false;
          return;
        }
        ensureAudio();
        audioUnlocked = true;
        // Immediately play this monster's signature WAV/PCM voice on tap!
        const song = monsterSong(def, save.currentIsland);
        playMonsterSound(def, song.notes[0], true);
        if (m.pendingCoins >= 3) {
          save.coins += m.pendingCoins;
          m.pendingCoins = 0;
          playCoinPop();
        }
        selectedUid = selectedUid === m.uid ? null : m.uid;
        writeSave(save);
        renderAll();
        // Animate the freshly rendered monster node immediately (e.g. Taş Davulu taps head: "tık-tık!")
        floatingIsland.querySelectorAll('.fm-monster-node').forEach((n) => {
          if ((n as HTMLElement).dataset.uid === m.uid) {
            n.classList.add('is-singing');
          }
        });
      });

      floatingIsland.appendChild(wrap);
    }

    // Incubating egg dock
    if (save.egg) {
      eggDock.classList.remove('hidden');
      const remaining = Math.max(0, Math.ceil((save.egg.readyAt - Date.now()) / 1000));
      const d = defById(save.egg.defId);
      if (remaining <= 0) {
        eggDock.innerHTML = `
          ${eggSvg(save.egg.defId, 42)}
          <div class="fm-egg-info"><strong>${d.name} Hazır!</strong><small>Tıkla ve kır!</small></div>
          <button type="button" class="fm-egg-hatch-btn">Yumurtayı Kır</button>
        `;
        eggDock.querySelector('.fm-egg-hatch-btn')?.addEventListener('click', () => {
          if (!save.egg) return;
          ensureAudio();
          const rawDef = defById(save.egg.defId);
          const eggIsland = save.egg.island;
          const safeDefId = isMonsterAllowedOnIsland(rawDef, eggIsland)
            ? rawDef.id
            : pickSafeMonsterForIsland(eggIsland);
          const childDef = defById(safeDefId);
          const resolved = resolveTargetIsland(childDef, eggIsland);
          if (resolved.island === 'water' && !save.unlockedIslands.includes('water')) {
            save.unlockedIslands.push('water');
          }
          if (placeMonsterOnIsland(safeDefId, resolved.island)) {
            save.egg = null;
            save.hatchedCount += 1;
            if (resolved.moved) {
              save.currentIsland = resolved.island;
              restartBeatTimer();
            }
            awardDotStars(2);
            save.diamonds += 2;
            writeSave(save);
            renderAll();
            showEggHatchAnimation(childDef, islandById(resolved.island).name, resolved.moved);
          }
        });
      } else {
        eggDock.innerHTML = `
          ${eggSvg(save.egg.defId, 36)}
          <div class="fm-egg-info"><strong>Kuluçkada: ${d.name}</strong><small>${remaining} saniye kaldı</small></div>
        `;
      }
    } else {
      eggDock.classList.add('hidden');
      eggDock.innerHTML = '';
    }
  };

  const renderPopup = (): void => {
    if (!selectedUid || activeModal !== 'none') {
      popup.classList.add('hidden');
      return;
    }
    const m = save.monsters.find((x) => x.uid === selectedUid);
    if (!m) {
      selectedUid = null;
      popup.classList.add('hidden');
      return;
    }
    const def = defById(m.defId);
    const feedCost = Math.max(2, m.level * 2);
    const sellPrice = Math.max(10, Math.round(def.cost * 0.75) + (m.level - 1) * 8) + m.pendingCoins;
    popup.classList.remove('hidden');
    popup.innerHTML = `
      <div class="fm-popup-head">
        ${renderElementChips(def)}
        <strong>${def.name}</strong>
        <span class="fm-popup-role">${def.role} · Seviye ${m.level}</span>
        <button type="button" class="fm-popup-close" aria-label="Kapat">x</button>
      </div>
      <div class="fm-popup-actions">
        <button type="button" class="fm-popup-btn" data-act="mute">${m.muted ? 'Söylet' : 'Sustur'}</button>
        <button type="button" class="fm-popup-btn is-feed" data-act="feed">${treatIconSvg(14)} Besle (${feedCost} Mama)</button>
        <button type="button" class="fm-popup-btn is-sell" data-act="sell">${coinIconSvg(13)} Sat (+${sellPrice})</button>
      </div>
    `;
    popup.querySelector('.fm-popup-close')?.addEventListener('click', () => {
      selectedUid = null;
      renderPopup();
      renderIsland();
    });
    popup.querySelector('[data-act="sell"]')?.addEventListener('click', () => {
      save.monsters = save.monsters.filter((x) => x.uid !== m.uid);
      save.coins += sellPrice;
      selectedUid = null;
      writeSave(save);
      playCoinPop();
      showToast(`${def.name} satıldı! +${sellPrice} altın!`);
      renderAll();
    });
    popup.querySelector('[data-act="mute"]')?.addEventListener('click', () => {
      m.muted = !m.muted;
      writeSave(save);
      renderAll();
    });
    popup.querySelector('[data-act="feed"]')?.addEventListener('click', () => {
      if (save.treats < feedCost) {
        showToast('Yeterli mama yok! Fırından mama pişir.');
        return;
      }
      save.treats -= feedCost;
      m.level += 1;
      m.xp += 1;
      m.pendingCoins += m.level * 2;
      save.diamonds += 1;
      writeSave(save);
      playCoinPop();
      showToast(`${def.name} Seviye ${m.level} oldu! +1 Elmas!`);
      renderAll();
    });
  };

  const renderModal = (): void => {
    if (activeModal === 'none') {
      modalBackdrop.classList.add('hidden');
      return;
    }
    modalBackdrop.classList.remove('hidden');

    if (activeModal === 'shop') {
      const quickBarHtml = `
        <div class="fm-quick-actions">
          <button type="button" class="fm-dock-btn fm-dock-play ${isPlaying ? '' : 'is-paused'}" id="fm-quick-play">${isPlaying ? 'Müziği Durdur' : 'Müziği Çal'}</button>
          <button type="button" class="fm-dock-btn" id="fm-quick-collect">${coinIconSvg(14)}<span>Altın Topla</span></button>
          <button type="button" class="fm-dock-btn" id="fm-quick-islands">${mapIconSvg(14)}<span>Harita</span></button>
          <button type="button" class="fm-dock-btn" id="fm-quick-book">${bookIconSvg(14)}<span>Koleksiyon</span></button>
        </div>
      `;
      const tabsHtml = `
        <div class="fm-shop-tabs">
          <button type="button" class="fm-shop-tab ${marketTab === 'monsters' ? 'is-active' : ''}" data-mtab="monsters">Canavarlar</button>
          <button type="button" class="fm-shop-tab ${marketTab === 'items' ? 'is-active' : ''}" data-mtab="items">Eşyalar</button>
          <button type="button" class="fm-shop-tab ${marketTab === 'deco' ? 'is-active' : ''}" data-mtab="deco">Dekorasyon</button>
        </div>
      `;

      let bodyHtml = '';
      if (marketTab === 'monsters') {
        bodyHtml = `<div class="fm-modal-grid">
          ${MONSTERS.filter((d) => isMonsterAllowedOnIsland(d, save.currentIsland))
            .map((d) => {
              const hint = marketIslandHint(d);
              const isDia = Boolean(d.diamondCost);
              const priceHtml = isDia
                ? `${diamondIconSvg(13)} ${d.diamondCost}`
                : `${coinIconSvg(13)} ${d.cost}`;
              return `
            <div class="fm-shop-card">
              <div class="fm-shop-art">${monsterSvg(d.id, 58)}</div>
              <div class="fm-shop-name">${d.name}</div>
              <div class="fm-shop-role">${hint ? `${d.role} · ${hint}` : d.role}</div>
              ${renderElementChips(d)}
              <button type="button" class="fm-buy-btn ${isDia ? 'is-diamond' : ''}" data-buy="${d.id}">${priceHtml}</button>
            </div>`;
            })
            .join('')}
        </div>`;
      } else if (marketTab === 'items') {
        bodyHtml = `<div class="fm-modal-grid">
          <div class="fm-shop-card">
            <div class="fm-shop-art">${treatIconSvg(46)}</div>
            <div class="fm-shop-name">Mama Fırını</div>
            <div class="fm-shop-role">${save.hasBakery ? 'Satın alındı!' : 'Mama pişirmek için fırın'}</div>
            <button type="button" class="fm-buy-btn" data-buy-item="bakery" ${save.hasBakery ? 'disabled' : ''}>
              ${save.hasBakery ? 'Açık' : `${coinIconSvg(13)} 40`}
            </button>
          </div>
          <div class="fm-shop-card">
            <div class="fm-shop-art">${treatIconSvg(42)}</div>
            <div class="fm-shop-name">Mama Paketi</div>
            <div class="fm-shop-role">+15 Mama anında</div>
            <button type="button" class="fm-buy-btn" data-buy-item="treatPack">${coinIconSvg(13)} 35</button>
          </div>
          <div class="fm-shop-card">
            <div class="fm-shop-art">${diamondIconSvg(40)}</div>
            <div class="fm-shop-name">Hızlı Kuluçka</div>
            <div class="fm-shop-role">${save.egg ? 'Yumurtayı hemen hazırla' : 'Önce yumurta üret'}</div>
            <button type="button" class="fm-buy-btn is-diamond" data-buy-item="speedEgg" ${save.egg ? '' : 'disabled'}>
              ${diamondIconSvg(13)} 5
            </button>
          </div>
        </div>`;
      } else {
        bodyHtml = `<div class="fm-modal-grid">
          ${DECO_SHOP_ITEMS.map((item) => {
            const owned = save.decorations.some((x) => x.id === item.id && x.island === save.currentIsland);
            return `
            <div class="fm-shop-card">
              <div class="fm-shop-art">${decoSvg(item.id, 48)}</div>
              <div class="fm-shop-name">${item.name}</div>
              <div class="fm-shop-role">${owned ? 'Adanda kurulu' : item.desc}</div>
              <button type="button" class="fm-buy-btn" data-buy-deco="${item.id}" ${owned ? 'disabled' : ''}>
                ${owned ? 'Kurulu' : `${coinIconSvg(13)} ${item.cost}`}
              </button>
            </div>`;
          }).join('')}
        </div>`;
      }

      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Market</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        ${quickBarHtml}
        ${tabsHtml}
        ${bodyHtml}
      `;

      modalCard.querySelector('#fm-quick-play')?.addEventListener('click', () => {
        isPlaying = !isPlaying;
        syncPlayBtn();
      });
      modalCard.querySelector('#fm-quick-collect')?.addEventListener('click', () => {
        let total = 0;
        for (const m of islandMonsters()) {
          total += m.pendingCoins;
          m.pendingCoins = 0;
        }
        if (total <= 0) {
          showToast('Henüz toplanacak altın yok!');
          return;
        }
        save.coins += total;
        writeSave(save);
        playCoinPop();
        showToast(`+${total} altın toplandı!`);
        renderAll();
      });
      modalCard.querySelector('#fm-quick-islands')?.addEventListener('click', () => {
        activeModal = 'islands';
        renderModal();
      });
      modalCard.querySelector('#fm-quick-book')?.addEventListener('click', () => {
        activeModal = 'book';
        renderModal();
      });

      modalCard.querySelectorAll('[data-mtab]').forEach((el) => {
        el.addEventListener('click', () => {
          marketTab = (el as HTMLButtonElement).dataset.mtab as 'monsters' | 'items' | 'deco';
          renderModal();
        });
      });

      modalCard.querySelectorAll('[data-buy]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = (el as HTMLButtonElement).dataset.buy!;
          const d = defById(id);
          if (d.diamondCost) {
            if (save.diamonds < d.diamondCost) {
              showToast(`Elmasın yetmiyor! (${d.diamondCost} Elmas gerekli)`);
              return;
            }
          } else if (save.coins < d.cost) {
            showToast('Altının yetmiyor! Canavarlardan altın topla.');
            return;
          }
          const resolved = resolveTargetIsland(d, save.currentIsland);
          if (resolved.island === 'water' && !save.unlockedIslands.includes('water')) {
            save.unlockedIslands.push('water');
          }
          if (placeMonsterOnIsland(id, resolved.island)) {
            if (d.diamondCost) {
              save.diamonds -= d.diamondCost;
            } else {
              save.coins -= d.cost;
            }
            if (resolved.moved) {
              save.currentIsland = resolved.island;
              restartBeatTimer();
            }
            writeSave(save);
            playCoinPop();
            showToast(
              resolved.moved
                ? `${d.name} ${islandById(resolved.island).name}'na gitti!`
                : `${d.name} adana katıldı!`,
            );
            activeModal = 'none';
            renderAll();
          }
        });
      });

      modalCard.querySelectorAll('[data-buy-item]').forEach((el) => {
        el.addEventListener('click', () => {
          const item = (el as HTMLButtonElement).dataset.buyItem!;
          if (item === 'bakery') {
            if (save.hasBakery) return;
            if (save.coins < 40) {
              showToast('Fırın için 40 altın lazım!');
              return;
            }
            save.coins -= 40;
            save.hasBakery = true;
            writeSave(save);
            playCoinPop();
            showToast('Mama Fırını alındı! Artık Fırın tuşunu kullanabilirsin!');
            renderAll();
          } else if (item === 'treatPack') {
            if (save.coins < 35) {
              showToast('Mama Paketi için 35 altın lazım!');
              return;
            }
            save.coins -= 35;
            save.treats += 15;
            writeSave(save);
            playCoinPop();
            showToast('+15 Mama eklendi!');
            renderAll();
          } else if (item === 'speedEgg') {
            if (!save.egg) return;
            if (save.diamonds < 5) {
              showToast('Hızlı Kuluçka için 5 elmas lazım!');
              return;
            }
            save.diamonds -= 5;
            save.egg.readyAt = Date.now() - 1000;
            writeSave(save);
            playCoinPop();
            showToast('Yumurta hazır! Hemen çatlatabilirsin!');
            activeModal = 'none';
            renderAll();
          }
        });
      });

      modalCard.querySelectorAll('[data-buy-deco]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = (el as HTMLButtonElement).dataset.buyDeco!;
          const item = DECO_SHOP_ITEMS.find((x) => x.id === id);
          if (!item) return;
          if (save.decorations.some((x) => x.id === id && x.island === save.currentIsland)) return;
          if (save.coins < item.cost) {
            showToast(`${item.name} için ${item.cost} altın lazım!`);
            return;
          }
          save.coins -= item.cost;
          save.decorations.push({
            id: item.id,
            island: save.currentIsland,
            xPct: item.xPct,
            yPct: item.yPct,
          });
          writeSave(save);
          playCoinPop();
          activeModal = 'none';
          showToast(`${item.name} adana kuruldu! İstediğin yere sürükleyebilirsin.`);
          renderAll();
        });
      });
    } else if (activeModal === 'breed') {
      const list = islandMonsters();
      if (breedFirst && !list.some((x) => x.uid === breedFirst)) breedFirst = null;
      if (breedSecond && !list.some((x) => x.uid === breedSecond)) breedSecond = null;
      const canBreed = list.length >= 2 && !save.egg;
      const p1 = breedFirst ? list.find((x) => x.uid === breedFirst) : null;
      const p2 = breedSecond ? list.find((x) => x.uid === breedSecond) : null;
      const p1Def = p1 ? defById(p1.defId) : null;
      const p2Def = p2 ? defById(p2.defId) : null;
      const previewPair = p1Def && p2Def ? [p1Def.id, p2Def.id].sort().join('+') : '';
      const previewId = previewPair ? BREED_RECIPES[previewPair] : undefined;
      const previewDef =
        previewId && isMonsterAllowedOnIsland(defById(previewId), save.currentIsland)
          ? defById(previewId)
          : null;
      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Eşleştirme & Kuluçka</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        <p class="fm-modal-sub">${
          save.egg
            ? 'Şu an bir yumurta kuluçkada! Önce onu çatlat.'
            : 'Adandan 2 canavar seç, elementlerini birleştir ve özel yumurta üret!'
        }</p>
        <div class="fm-breed-pair">
          <div class="fm-breed-slot ${p1Def ? 'has-mon' : ''}">
            ${p1Def ? `${monsterSvg(p1Def.id, 46)}<div class="fm-breed-slot-name">${p1Def.name}</div>${renderElementChips(p1Def)}` : `<span class="fm-breed-empty">1. Canavar</span>`}
          </div>
          <div class="fm-breed-op">+</div>
          <div class="fm-breed-slot ${p2Def ? 'has-mon' : ''}">
            ${p2Def ? `${monsterSvg(p2Def.id, 46)}<div class="fm-breed-slot-name">${p2Def.name}</div>${renderElementChips(p2Def)}` : `<span class="fm-breed-empty">2. Canavar</span>`}
          </div>
          ${
            previewDef
              ? `<div class="fm-breed-op">=</div>
                 <div class="fm-breed-slot has-mon">
                   ${monsterSvg(previewDef.id, 46)}
                   <div class="fm-breed-slot-name">${previewDef.name}</div>
                   ${renderElementChips(previewDef)}
                 </div>`
              : ''
          }
        </div>
        <div class="fm-breed-grid">
          ${list
            .map((m) => {
              const d = defById(m.defId);
              const picked = breedFirst === m.uid || breedSecond === m.uid;
              return `
              <button type="button" class="fm-breed-card ${picked ? 'is-picked' : ''}" data-pick="${m.uid}">
                ${monsterSvg(m.defId, 48)}
                <span class="fm-breed-card-name">${d.name}</span>
                ${renderElementChips(d)}
              </button>`;
            })
            .join('')}
        </div>
        <div class="fm-breed-footer">
          <button type="button" class="fm-breed-go" ${canBreed && breedFirst && breedSecond ? '' : 'disabled'}>
            Yumurta Üret (6 sn)
          </button>
        </div>
      `;
      modalCard.querySelectorAll('[data-pick]').forEach((el) => {
        el.addEventListener('click', () => {
          const uid = (el as HTMLButtonElement).dataset.pick!;
          if (breedFirst === uid) breedFirst = null;
          else if (breedSecond === uid) breedSecond = null;
          else if (!breedFirst) breedFirst = uid;
          else breedSecond = uid;
          renderModal();
        });
      });
      modalCard.querySelector('.fm-breed-go')?.addEventListener('click', () => {
        if (!breedFirst || !breedSecond || save.egg) return;
        const m1 = save.monsters.find((x) => x.uid === breedFirst);
        const m2 = save.monsters.find((x) => x.uid === breedSecond);
        if (!m1 || !m2) return;
        const childId = breedResult(m1.defId, m2.defId, save.currentIsland);
        save.egg = {
          uid: makeUid(),
          defId: childId,
          island: save.currentIsland,
          readyAt: Date.now() + HATCH_DURATION_MS,
        };
        breedFirst = null;
        breedSecond = null;
        writeSave(save);
        playCoinPop();
        showToast(`Yeni yumurta kuluçkada! 6 sn sonra çatlat!`);
        activeModal = 'none';
        renderAll();
      });
    } else if (activeModal === 'bakery') {
      const recipes = [
        { name: 'Kurabiye', cost: 10, treats: 6 },
        { name: 'Çilekli Turta', cost: 25, treats: 18 },
        { name: 'Büyük Ziyafet', cost: 50, treats: 40 },
      ];
      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Mama Fırını</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        <p class="fm-modal-sub">Canavarlarını besleyip seviye atlat, daha hızlı altın kazansınlar!</p>
        <div class="fm-modal-grid">
          ${recipes
            .map(
              (r, idx) => `
            <div class="fm-shop-card">
              <div class="fm-shop-art">${treatIconSvg(42)}</div>
              <div class="fm-shop-name">${r.name}</div>
              <div class="fm-shop-role">+${r.treats} Mama</div>
              <button type="button" class="fm-buy-btn" data-bake="${idx}">${coinIconSvg(13)} ${r.cost}</button>
            </div>`,
            )
            .join('')}
        </div>
      `;
      modalCard.querySelectorAll('[data-bake]').forEach((el) => {
        el.addEventListener('click', () => {
          const r = recipes[Number((el as HTMLButtonElement).dataset.bake)];
          if (save.coins < r.cost) {
            showToast('Altının yetmiyor!');
            return;
          }
          save.coins -= r.cost;
          save.treats += r.treats;
          writeSave(save);
          playCoinPop();
          showToast(`+${r.treats} mama pişti!`);
          renderHud();
        });
      });
    } else if (activeModal === 'islands') {
      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Müzik Adaları</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        <div class="fm-modal-grid">
          ${ISLANDS.map((isl) => {
            const unlocked = save.unlockedIslands.includes(isl.id);
            const active = save.currentIsland === isl.id;
            return `
            <div class="fm-shop-card fm-island-card" style="border-color:${isl.accent}">
              <div class="fm-island-emblem">${islandMapLogoSvg(isl, 96)}</div>
              <div class="fm-shop-name">${isl.name}</div>
              <div class="fm-shop-role">${isl.bpm} BPM</div>
              <button type="button" class="fm-buy-btn" data-isl="${isl.id}">
                ${active ? 'Buradasın' : unlocked ? 'Git' : `${coinIconSvg(13)} ${isl.cost}`}
              </button>
            </div>`;
          }).join('')}
        </div>
        <div class="fm-modal-foot">
          ${iconStar(14)} <span>Açtığın adalar kalıcı olarak kaydedilir, hiç silinmez!</span>
        </div>
      `;
      modalCard.querySelectorAll('[data-isl]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = (el as HTMLButtonElement).dataset.isl as IslandId;
          const isl = islandById(id);
          if (!save.unlockedIslands.includes(id)) {
            if (save.coins < isl.cost) {
              showToast(`${isl.name} için ${isl.cost} altın gerekiyor!`);
              return;
            }
            save.coins -= isl.cost;
            save.unlockedIslands.push(id);
            // Starter free monster on newly unlocked island
            placeMonsterOnIsland(
              id === 'sugabush'
                ? 'sekercali'
                : id === 'ethereal'
                  ? 'ghazt'
                  : id === 'amber'
                    ? 'kaynak'
                    : id === 'choir'
                      ? 'kraltenor'
                      : id === 'firehaven'
                        ? 'stogg'
                        : id === 'fireoasis'
                          ? 'boskus'
                          : id === 'storm'
                            ? 'ruzgarci'
                            : id === 'kocaev'
                              ? 'sandalyeci'
                              : id === 'maden'
                                ? 'kazmaci'
                                : id === 'tarihi'
                                  ? 'mamyaci'
                                  : id === 'yemek'
                                    ? 'pizzaci'
                                    : id === 'cehennem'
                                      ? 'magmadavul'
                                      : id === 'cennet'
                                        ? 'melekcan'
                                        : id === 'eterikatolye'
                                          ? 'meyki'
                                          : 'davulcu',
              id,
            );
            showToast(`${isl.name} açıldı!`);
          }
          save.currentIsland = id;
          selectedUid = null;
          breedFirst = null;
          breedSecond = null;
          activeModal = 'none';
          writeSave(save);
          restartBeatTimer();
          renderAll();
        });
      });
    } else if (activeModal === 'castle') {
      const cLevel = save.castleLevel ?? 1;
      const maxBeds = MAX_MONSTERS_PER_ISLAND + (cLevel - 1) * 4;
      const usedBeds = islandMonsters().length;
      const CASTLE_COSTS = [
        100, 250, 600, 1500, 3500, 8500, 20000, 50000, 120000, 300000,
        700000, 1600000, 3800000, 9000000, 22000000, 52000000, 120000000, 280000000, 650000000,
      ];
      const upgradeCost = Math.min(
        950_000_000,
        CASTLE_COSTS[Math.min(CASTLE_COSTS.length - 1, Math.max(0, cLevel - 1))],
      );
      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Kale · Seviye ${cLevel}</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        <p class="fm-modal-sub">Bu adada ${usedBeds} / ${maxBeds} yatak dolu. Kaleni yükseltip daha fazla canavar yerleştir!</p>
        <div style="display:flex;align-items:center;justify-content:center;gap:18px;padding:10px 0;">
          <div style="text-align:center;">
            ${castleSvg(88, cLevel)}
            <div style="font-size:11px;font-weight:800;color:#78350f;">Seviye ${cLevel}</div>
          </div>
          ${
            cLevel < 20
              ? `<div style="font-size:24px;font-weight:900;color:#b45309;">&rarr;</div>
                 <div style="text-align:center;">
                   ${castleSvg(98, cLevel + 1)}
                   <div style="font-size:11px;font-weight:800;color:#15803d;">Seviye ${cLevel + 1}</div>
                 </div>`
              : ''
          }
        </div>
        <div style="display:flex;justify-content:center;padding-bottom:6px;">
          <button type="button" class="fm-buy-btn" id="fm-upgrade-castle">${coinIconSvg(14)} Yükselt (+4 Yatak · ${upgradeCost.toLocaleString('tr-TR')})</button>
        </div>
      `;
      modalCard.querySelector('#fm-upgrade-castle')?.addEventListener('click', () => {
        if (save.coins < upgradeCost) {
          showToast(`Kale yükseltmek için ${upgradeCost} altın gerekli!`);
          return;
        }
        save.coins -= upgradeCost;
        save.castleLevel = cLevel + 1;
        writeSave(save);
        playCoinPop();
        showToast(`Kale Seviye ${save.castleLevel} oldu! +4 Yatak!`);
        renderAll();
      });
    } else if (activeModal === 'book') {
      const ownedSet = new Set(save.monsters.map((m) => m.defId));
      modalCard.innerHTML = `
        <div class="fm-modal-head">
          <h3>Canavar Koleksiyonu (${ownedSet.size}/${MONSTERS.length})</h3>
          <button type="button" class="fm-modal-close">Kapat</button>
        </div>
        <div class="fm-modal-grid">
          ${MONSTERS.map((d) => {
            const has = ownedSet.has(d.id);
            return `
            <div class="fm-shop-card" style="opacity:${has ? '1' : '0.45'}">
              <div class="fm-shop-art">${monsterSvg(d.id, 52)}</div>
              <div class="fm-shop-name">${d.name}</div>
              <div class="fm-shop-role">${has ? 'Koleksiyonunda' : 'Henüz yok'}</div>
              ${renderElementChips(d)}
            </div>`;
          }).join('')}
        </div>
      `;
    }

    modalCard.querySelector('.fm-modal-close')?.addEventListener('click', () => {
      activeModal = 'none';
      renderAll();
    });
  };

  const renderAll = (): void => {
    renderHud();
    renderIsland();
    renderPopup();
    renderModal();
  };

  const tickBeat = (): void => {
    const isl = islandById(save.currentIsland);
    const step = stepIdx % 16;
    stepIdx = (stepIdx + 1) % 16;

    beatPips.forEach((pip, i) => {
      pip.classList.toggle('is-active', isPlaying && i === step);
    });

    if (!isPlaying) return;

    const nodes = floatingIsland.querySelectorAll('.fm-monster-node');
    const list = islandMonsters();
    for (const m of list) {
      if (m.muted) continue;
      const def = defById(m.defId);
      const song = monsterSong(def, save.currentIsland);
      const pos = song.steps.indexOf(step);
      if (pos !== -1) {
        const freq = song.notes[pos % song.notes.length] * isl.keyShift;
        if (audioUnlocked || (audioCtx && audioCtx.state === 'running')) {
          playMonsterSound(def, freq);
        }
        nodes.forEach((n) => {
          if ((n as HTMLElement).dataset.uid === m.uid) {
            n.classList.remove('is-singing');
            void (n as HTMLElement).offsetWidth;
            n.classList.add('is-singing');
          }
        });
      }
    }
  };

  const restartBeatTimer = (): void => {
    if (beatTimer !== null) window.clearInterval(beatTimer);
    const isl = islandById(save.currentIsland);
    const stepMs = Math.round((60_000 / isl.bpm) / 2); // 8th-note steps
    beatTimer = window.setInterval(tickBeat, stepMs);
  };

  // Unlock audio immediately (and on any first tap/key anywhere!) so monsters sing out loud!
  ensureAudio();
  const unlockOnGesture = (): void => {
    ensureAudio();
  };
  document.addEventListener('pointerdown', unlockOnGesture, { capture: true, passive: true });
  document.addEventListener('touchstart', unlockOnGesture, { capture: true, passive: true });
  document.addEventListener('keydown', unlockOnGesture, { capture: true, passive: true });
  const persistNow = (): void => {
    writeSave(save);
  };
  window.addEventListener('beforeunload', persistNow);
  window.addEventListener('pagehide', persistNow);
  renderAll();
  restartBeatTimer();

  // Tiered passive coin generation (every 5s tick):
  // - Easiest monsters (rate <= 5): slowest (+1 every 15s)
  // - Mid monsters (rate 6..14): medium (+1..+3 every 10s)
  // - Best/rare monsters (rate >= 15 or diamond): fastest & richest (every 5s!)
  let coinTick = 0;
  coinTimer = window.setInterval(() => {
    coinTick += 1;
    let changed = false;
    for (const m of save.monsters) {
      const def = defById(m.defId);
      const isBest = Boolean(def.diamondCost) || def.baseCoinRate >= 15;
      const isMid = !isBest && def.baseCoinRate >= 6;
      const shouldPay = isBest ? true : isMid ? coinTick % 2 === 0 : coinTick % 3 === 0;
      if (!shouldPay) continue;
      const lvlBoost = 1 + (m.level - 1) * 0.25;
      const gain = isBest
        ? Math.max(4, Math.round((def.baseCoinRate / 3) * lvlBoost))
        : isMid
          ? Math.max(1, Math.round((def.baseCoinRate / 5) * lvlBoost))
          : Math.max(1, Math.round(lvlBoost));
      const cap = 400 + def.baseCoinRate * 35 + m.level * 120;
      if (m.pendingCoins < cap) {
        m.pendingCoins = Math.min(cap, m.pendingCoins + gain);
        changed = true;
      }
    }
    if (changed) {
      writeSave(save);
      syncPiggyBank();
      if (!isDraggingAny) renderIsland();
    }
  }, 5000);

  // Countdown tick for incubating egg
  eggTimer = window.setInterval(() => {
    if (save.egg && !isDraggingAny) {
      renderIsland();
    }
  }, 1000);

  return () => {
    document.removeEventListener('pointerdown', unlockOnGesture, { capture: true });
    document.removeEventListener('touchstart', unlockOnGesture, { capture: true });
    document.removeEventListener('keydown', unlockOnGesture, { capture: true });
    window.removeEventListener('beforeunload', persistNow);
    window.removeEventListener('pagehide', persistNow);
    if (beatTimer !== null) window.clearInterval(beatTimer);
    if (coinTimer !== null) window.clearInterval(coinTimer);
    if (eggTimer !== null) window.clearInterval(eggTimer);
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    window.clearInterval(loadingTimer);
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    wavCache.forEach((url) => URL.revokeObjectURL(url));
    wavCache.clear();
    pcmCache.clear();
    writeSave(save);
  };
}
