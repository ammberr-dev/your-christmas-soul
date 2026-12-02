"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="screen">
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span>11:47</span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-base">มีอะไรขวางแสงอยู่ · Something went wrong</p>
        </div>
        <div className="space-y-2">
          <button type="button" className="btn-primary" onClick={reset}>
            ลองอีกครั้ง · Try again
          </button>
          <a className="btn-ghost" href="/">
            กลับหน้าแรก · Back to story
          </a>
          <div className="home-bar" />
        </div>
      </div>
    </main>
  );
}
