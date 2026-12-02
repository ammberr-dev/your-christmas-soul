"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, startMusic, subscribe, toggleMuted } from "@/lib/bgm";

/** Starts the looping music on the first tap anywhere (browsers block autoplay). */
export function MusicStarter() {
  useEffect(() => {
    const start = () => startMusic();
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);
  return null;
}

export function useMuted() {
  return useSyncExternalStore(subscribe, isMuted, () => false);
}

export function MusicButton({ className = "" }: { className?: string }) {
  const muted = useMuted();
  return (
    <button
      type="button"
      className={`music-btn ${className}`}
      onClick={toggleMuted}
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
    >
      {muted ? <VolumeX className="size-5" aria-hidden="true" /> : <Volume2 className="size-5" aria-hidden="true" />}
    </button>
  );
}
