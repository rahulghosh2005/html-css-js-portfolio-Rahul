"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SpatialTable } from "./SpatialTable";
import { WorkIndex } from "./WorkIndex";
import styles from "./StudioWork.module.css";

export function StudioWork({ onSelectPlate }: { onSelectPlate: (id: string) => void }) {
  const [mode, setMode] = useState<"spatial" | "index">("spatial");
  const reduceMotion = useReducedMotion();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#work-index") setMode("index");
      if (window.location.hash === "#visual") setMode("spatial");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  useEffect(() => {
    if (mode === "index" && window.location.hash === "#work-index") {
      document.getElementById("work")?.scrollIntoView({ behavior: "instant" });
    }
  }, [mode]);
  return (
    <section id="work" className={styles.work} aria-label="Selected work">
      <span id="visual" className={styles.anchor} />
      <div className={styles.toolbar}>
        <h2>Things I’m putting into the world <span>↘</span></h2>
        <div className={styles.tabs} role="tablist" aria-label="View work as">
          <span aria-hidden="true">[</span>
          {(["spatial", "index"] as const).map((value, i) => (
            <button key={value} ref={(node) => { tabs.current[i] = node; }} id={`tab-${value}`} role="tab" aria-selected={mode === value} aria-controls={`panel-${value}`} tabIndex={mode === value ? 0 : -1} onClick={() => setMode(value)} onKeyDown={(e) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                const next = e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - i;
                setMode(next === 0 ? "spatial" : "index");
                tabs.current[next]?.focus();
              }
            }}>{value === "spatial" ? "Spatial" : "Index"}</button>
          ))}
          <span aria-hidden="true">]</span>
        </div>
      </div>
      <motion.div id="panel-spatial" role="tabpanel" aria-labelledby="tab-spatial" hidden={mode !== "spatial"} animate={{ opacity: mode === "spatial" ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : .3 }}>
        <SpatialTable onSelectPlate={onSelectPlate} />
      </motion.div>
      <motion.div id="panel-index" role="tabpanel" aria-labelledby="tab-index" hidden={mode !== "index"} animate={{ opacity: mode === "index" ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : .3 }}>
        <WorkIndex />
      </motion.div>
    </section>
  );
}
