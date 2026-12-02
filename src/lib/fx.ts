import { isMuted } from "@/lib/bgm";

// Small sensory effects: synthesized sounds (no audio files) and vibration.
let ctx: AudioContext | null = null;

const getCtx = (): AudioContext | null => {
  if (typeof window === "undefined" || isMuted()) return null;
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx ??= new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
};

/** Call from a user gesture so later sounds are allowed to play. */
export const unlockAudio = () => {
  getCtx();
};

const tone = (
  c: AudioContext,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType,
  volume: number,
) => {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
};

/** Two-note "message received" ping. */
export const playPing = () => {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime;
  tone(c, 880, t0, 0.18, "sine", 0.25);
  tone(c, 1318.5, t0 + 0.11, 0.3, "sine", 0.22);
};

/** Short bubble pop for chat messages. */
export const playPop = () => {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(420, t0);
  osc.frequency.exponentialRampToValueAtTime(900, t0 + 0.08);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(0.25, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + 0.16);
};

/** Emergency-alert style two-tone siren burst. */
export const playAlarm = () => {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime;
  for (let i = 0; i < 6; i += 1) {
    tone(c, i % 2 === 0 ? 960 : 770, t0 + i * 0.22, 0.2, "square", 0.12);
  }
};

export const vibrate = (pattern: number | number[]) => {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(pattern);
  } catch {
    /* unsupported */
  }
};

export const VIBRATE_NOTIFY = [80, 60, 80];
export const VIBRATE_ALERT = [300, 100, 300, 100, 300, 100, 500];
