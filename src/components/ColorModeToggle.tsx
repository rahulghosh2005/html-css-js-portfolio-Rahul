"use client";

import { useEffect, useState } from "react";

export type SlopMode = "professional" | "rahul";

export function ColorModeToggle() {
  const [mode, setMode] = useState<SlopMode>("professional");

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "rahul") {
      root.dataset.colorMode = "rahul-slop";
    } else {
      delete root.dataset.colorMode;
    }
  }, [mode]);

  return (
    <div className="slop-toggle" role="group" aria-label="Site colour mode">
      <button
        type="button"
        onClick={() => setMode("professional")}
        aria-pressed={mode === "professional"}
        className={`slop-btn ${mode === "professional" ? "is-active" : ""}`}
      >
        professional slop mode
      </button>
      <button
        type="button"
        onClick={() => setMode("rahul")}
        aria-pressed={mode === "rahul"}
        className={`slop-btn slop-btn-rahul ${mode === "rahul" ? "is-active" : ""}`}
      >
        <span className="color-toggle-dots" aria-hidden="true">
          <span style={{ background: "#00F0FF" }} />
          <span style={{ background: "#FF1F8F" }} />
          <span style={{ background: "#39FF14" }} />
          <span style={{ background: "#F5FF00" }} />
        </span>
        <span>rahul slop mode</span>
      </button>
    </div>
  );
}
