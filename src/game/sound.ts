let ctx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) ctx = new AudioCtor();
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.06,
  delay = 0,
  endFreq?: number
): void {
  const audio = getAudioContext();
  if (!audio) return;

  const t0 = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
  }

  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.03);
}

export function playTapSound(): void {
  tone(360, 0.07, 'triangle', 0.04, 0, 290);
}

export function playClueSound(): void {
  tone(523.25, 0.22, 'sine', 0.055, 0);
  tone(659.25, 0.28, 'sine', 0.05, 0.09);
}

export function playItemSound(): void {
  tone(587.33, 0.16, 'triangle', 0.06, 0);
  tone(783.99, 0.18, 'triangle', 0.06, 0.07);
  tone(1046.5, 0.34, 'sine', 0.07, 0.14);
}

export function playLockedSound(): void {
  tone(175, 0.12, 'triangle', 0.07, 0, 145);
  tone(150, 0.14, 'triangle', 0.06, 0.1);
}

export function playPuzzleSolvedSound(): void {
  tone(440, 0.16, 'sine', 0.06, 0);
  tone(554.37, 0.18, 'sine', 0.06, 0.08);
  tone(659.25, 0.2, 'sine', 0.065, 0.16);
  tone(880, 0.42, 'sine', 0.08, 0.24);
}

export function playDoorOpenSound(): void {
  tone(110, 0.85, 'sawtooth', 0.035, 0, 82);
  tone(220, 0.55, 'triangle', 0.05, 0.15, 330);
  tone(440, 0.65, 'sine', 0.06, 0.35);
  tone(659.25, 0.85, 'sine', 0.06, 0.48);
}

export function playVictorySound(): void {
  tone(392.0, 0.25, 'sine', 0.065, 0);
  tone(523.25, 0.25, 'sine', 0.07, 0.12);
  tone(659.25, 0.28, 'sine', 0.07, 0.24);
  tone(783.99, 0.32, 'sine', 0.08, 0.36);
  tone(1046.5, 0.75, 'sine', 0.09, 0.48);
}
