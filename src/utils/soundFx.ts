let ctx: AudioContext | null = null;
const lastPlayedMap: Record<string, number> = {};

function canPlay(key: string, minIntervalMs = 90): boolean {
  const now = performance.now();
  const prev = lastPlayedMap[key] ?? 0;
  if (now - prev < minIntervalMs) return false;
  lastPlayedMap[key] = now;
  return true;
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function playTone(
  freq: number,
  duration: number,
  delay = 0,
  volume = 0.036,
  type: OscillatorType = 'sine'
) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftKeyTap() {
  if (!canPlay('tap', 60)) return;
  playTone(540, 0.075, 0, 0.02, 'triangle');
}

export function playGentleError() {
  if (!canPlay('err', 260)) return;
  playTone(230, 0.16, 0, 0.028, 'sine');
  playTone(195, 0.22, 0.09, 0.024, 'sine');
}

export function playUnlockChime() {
  if (!canPlay('unlock', 500)) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.95, idx * 0.09, 0.032, 'sine');
  });
}

export function playSplashGateChime() {
  if (!canPlay('gate', 800)) return;
  const notes = [392.0, 523.25, 659.25, 987.77, 1318.5];
  notes.forEach((n, idx) => {
    playTone(n, 1.35, idx * 0.12, 0.028, idx % 2 === 0 ? 'sine' : 'triangle');
  });
}

export function playSealBreakChime() {
  if (!canPlay('seal', 350)) return;
  playTone(440, 0.45, 0, 0.025, 'sine');
  playTone(659.25, 0.65, 0.12, 0.026, 'triangle');
}

export function playGiftBurstChime() {
  if (!canPlay('gift', 400)) return;
  const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
  notes.forEach((n, idx) => {
    playTone(n, 1.05, idx * 0.07, 0.032, idx % 2 === 0 ? 'sine' : 'triangle');
  });
}

export function playSparkleNote() {
  if (!canPlay('sparkle', 140)) return;
  playTone(880, 0.34, 0, 0.02, 'sine');
  playTone(1174.66, 0.4, 0.07, 0.016, 'sine');
}
