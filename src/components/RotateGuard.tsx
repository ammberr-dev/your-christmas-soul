"use client";

import { useEffect } from "react";

/** Portrait-only: asks the player to rotate back when a phone is held sideways. */
export default function RotateGuard() {
  useEffect(() => {
    // Works on Android when installed/fullscreen; silently ignored elsewhere.
    const lock = (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> })?.lock;
    try {
      void lock?.call(screen.orientation, "portrait")?.catch(() => {});
    } catch {
      /* unsupported */
    }
  }, []);

  return (
    <div className="rotate-hint" role="alertdialog" aria-live="assertive">
      <div>
        <div className="rotate-icon" aria-hidden="true" />
        <h2>กรุณาหมุนโทรศัพท์เป็นแนวตั้ง</h2>
        <p>Please turn your phone upright</p>
      </div>
    </div>
  );
}
