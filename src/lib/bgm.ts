// Looping background music with a persistent on/off switch.
const KEY = "tcw:sound";
const SRC = "/audio/bgm.mp3";
const VOLUME = 0.35;

let audio: HTMLAudioElement | null = null;
let muted = false;
let loaded = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((fn) => fn());

const load = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    muted = window.localStorage.getItem(KEY) === "off";
  } catch {
    /* storage unavailable */
  }
};

export const isMuted = () => {
  load();
  return muted;
};

export const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

const ensureAudio = () => {
  if (!audio) {
    audio = new Audio(SRC);
    audio.loop = true;
    audio.volume = VOLUME;
    audio.preload = "auto";
  }
  return audio;
};

/** Start playback (needs to run inside a user gesture the first time). */
export const startMusic = () => {
  load();
  if (muted) return;
  const a = ensureAudio();
  if (a.paused) void a.play().catch(() => {});
};

export const setMuted = (value: boolean) => {
  load();
  muted = value;
  try {
    window.localStorage.setItem(KEY, value ? "off" : "on");
  } catch {
    /* ignore */
  }
  if (value) audio?.pause();
  else startMusic();
  emit();
};

export const toggleMuted = () => setMuted(!isMuted());

// Pause when the tab is hidden, resume when visible again.
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (!audio || muted) return;
    if (document.hidden) audio.pause();
    else void audio.play().catch(() => {});
  });
}
