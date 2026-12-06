let audioCtx: AudioContext | null = null;
let soundMuted = false;
let lastSoundAt = 0;

export function isSoundMuted(): boolean {
  return soundMuted;
}

export function toggleSoundMuted(): boolean {
  soundMuted = !soundMuted;
  return soundMuted;
}

function getAudioContext(): AudioContext | null {
  if (soundMuted) return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function canPlay(minGapMs = 55): boolean {
  const now = performance.now();
  if (now - lastSoundAt < minGapMs) return false;
  lastSoundAt = now;
  return true;
}

function playSoftTone(
  startFreq: number,
  endFreq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.04,
): void {
  if (!canPlay()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(55, endFreq), now + durationSec);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  } catch {
    // Ses engellenirse sessiz geç
  }
}

function playSoftNoise(durationSec: number, cutoffHz: number, gainPeak = 0.045): void {
  if (!canPlay(40)) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  } catch {
    // Ses engellenirse sessiz geç
  }
}

function playHissNoise(
  durationSec: number,
  highpassHz: number,
  bandpassHz: number,
  gainPeak = 0.06,
): void {
  if (!canPlay(20)) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(highpassHz, now);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(bandpassHz, now);
    bp.Q.setValueAtTime(0.85, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  } catch {
    // Ses engellenirse sessiz geç
  }
}

export function playBreakSound(): void {
  playSoftNoise(0.08, 700, 0.05);
}

export function playPlaceSound(): void {
  playSoftTone(190, 240, 0.06, 'triangle', 0.045);
}

export function playJumpSound(): void {
  playSoftTone(210, 320, 0.09, 'sine', 0.032);
}

export function playEggSound(): void {
  playSoftTone(520, 740, 0.1, 'sine', 0.04);
}

export function playCluckSound(): void {
  playSoftTone(380, 480, 0.06, 'sine', 0.03);
}

export function playMobBonkSound(): void {
  playSoftTone(170, 95, 0.09, 'triangle', 0.045);
}

export function playAnimalSound(): void {
  playSoftTone(280, 340, 0.08, 'sine', 0.03);
}

export function playCreeperHissSound(): void {
  playHissNoise(0.85, 2400, 4500, 0.06);
}

export function playExplosionSound(): void {
  playHissNoise(0.65, 2100, 4200, 0.075);
  playSoftNoise(0.28, 140, 0.04);
}

export function playArrowSound(): void {
  playSoftNoise(0.09, 1200, 0.03);
}

export function playHurtSound(): void {
  playSoftTone(190, 110, 0.12, 'triangle', 0.05);
}

export function playCraftSound(): void {
  playSoftTone(420, 620, 0.11, 'sine', 0.04);
}
