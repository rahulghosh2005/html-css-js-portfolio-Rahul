"use client";
import { asset } from "@/lib/asset";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, Pause, Play } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies";
import { WavFileIcon } from "./WavFileIcon";
import styles from "./SpatialTable.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export function InspectSheet({
  study,
  objectNo,
  specimen,
  returnFocus,
  onClose,
}: {
  study: CaseStudy;
  objectNo: string;
  specimen: ReactNode;
  returnFocus: HTMLElement | null;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const titleId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, padding: body.style.paddingRight };
    html.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const siblings = Array.from(body.children).filter(
      (el) => el !== overlayRef.current && !el.hasAttribute("inert")
    );
    siblings.forEach((el) => el.setAttribute("inert", ""));

    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      siblings.forEach((el) => el.removeAttribute("inert"));
      html.style.overflow = prev.overflow;
      body.style.paddingRight = prev.padding;
      returnFocus?.focus({ preventScroll: true });
    };
  }, [returnFocus]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return createPortal(
    <motion.div
      ref={overlayRef}
      className={styles.sheetOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={styles.sheet}
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: reduced ? 0 : 0.38, ease }}
      >
        <div className={styles.sheetBar}>
          <span className="meta-label">Inspect · No.{objectNo} · {study.category}</span>
          <button ref={closeRef} type="button" className={styles.sheetClose} onClick={onClose}>
            Close <kbd>Esc</kbd>
          </button>
        </div>

        <header className={styles.sheetHead}>
          <h2 id={titleId}>{study.title}</h2>
          <p className="meta-label">
            {study.discipline} <span aria-hidden="true">·</span> {study.status}
          </p>
        </header>

        <div className={styles.sheetSpecimen}>{specimen}</div>

        <p className={styles.sheetLede}>{study.description}</p>

        <dl className={styles.sheetNotes}>
          {study.notes.map((note) => (
            <div key={note.title}>
              <dt>{note.title}</dt>
              <dd>{note.text}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.sheetTools}>
          <p className="meta-label">Made with</p>
          <ul>
            {study.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>

        <div className={styles.sheetFoot}>
          {study.liveUrl ? (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sheetCta}
            >
              Open live site ↗
            </a>
          ) : (
            <Link href={`/work/${study.slug}`} className={styles.sheetCta}>
              Read full page <span aria-hidden="true">→</span>
            </Link>
          )}
          <Link href={`/work/${study.slug}`} className="meta-label underline underline-offset-4">
            /work/{study.slug}
          </Link>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ------------------------------------------------------------------ */
/* Instagram Reel Embed Specimen (Tokyo Pop-up x Login.jp)            */
/* ------------------------------------------------------------------ */

export function InstagramReelSpecimen({
  embedUrl,
  postUrl,
  title,
}: {
  embedUrl: string;
  postUrl: string;
  title: string;
}) {
  return (
    <div className="border border-black/15 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-[#f5f5f3] border-b border-black/10">
        <span className="meta-label text-[#555]">@yuunme.calm · curated with @login.jp_</span>
        <a
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 meta-label text-[#111] hover:underline"
        >
          Instagram <ExternalLink size={11} />
        </a>
      </div>
      <div className="relative w-full h-[480px] bg-black overflow-hidden [contain:strict] [clip-path:inset(0)]">
        <iframe
          src={embedUrl}
          title={`${title} Instagram Reel`}
          className="w-full h-full border-0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Live Site Specimen for Function & Guufy Jumps                       */
/* ------------------------------------------------------------------ */

export function LiveSiteSpecimen({ url, title }: { url: string; title: string }) {
  const isGuufy = title.toLowerCase().includes("guufy") || url.includes("yuunme.com");
  const embedSrc = isGuufy ? asset("/guufy-jumps.html") : url;
  return (
    <div className="border border-black/15 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-[#f5f5f3] border-b border-black/10">
        <span className="meta-label text-[#555]">
          {isGuufy ? "yuunme.com · guufy_jumps.exe" : url.replace(/^https?:\/\//, "")}
        </span>
        <a
          href={isGuufy ? "https://yuunme.com/pages/lookbook?view=arcade" : url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 meta-label text-[#111] hover:underline"
        >
          Open <ExternalLink size={11} />
        </a>
      </div>
      <div
        className={`relative w-full ${isGuufy ? "h-[520px] bg-white" : "aspect-[16/10] bg-black"} overflow-hidden [contain:strict] [clip-path:inset(0)]`}
      >
        <iframe
          src={embedSrc}
          title={`${title} live render`}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vexxed 30s Audio Specimen                                           */
/* ------------------------------------------------------------------ */

export function VexxedAudioSpecimen() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onEnd = () => {
      setPlaying(false);
      setTime(0);
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
      a.pause();
    };
  }, []);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      await a.play().catch(() => {});
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="border border-black/15 bg-[#fafaf8] p-5 flex flex-col items-center gap-4">
      <audio ref={audioRef} src={asset("/media/vexxed-30s.m4a")} preload="metadata" />
      <WavFileIcon filename="Vexxed.wav" playing={playing} size="md" />
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#111110] text-white text-xs font-mono cursor-pointer hover:bg-[#1c44f5] transition-colors"
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          <span>{playing ? "Pause" : "Play 30s snippet"}</span>
        </button>
        <span className="meta-label tabular-nums text-[#555]">
          0:{String(Math.floor(time)).padStart(2, "0")} / 0:30
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AirKeys browser sound sketch                                        */
/* ------------------------------------------------------------------ */

type Note = { name: string; freq: number; key: string; black: boolean; white: number };

const NOTES: Note[] = (() => {
  const raw: [string, number, string, boolean][] = [
    ["C4", 261.63, "a", false], ["C♯4", 277.18, "w", true], ["D4", 293.66, "s", false],
    ["D♯4", 311.13, "e", true], ["E4", 329.63, "d", false], ["F4", 349.23, "f", false],
    ["F♯4", 369.99, "t", true], ["G4", 392.0, "g", false], ["G♯4", 415.3, "y", true],
    ["A4", 440.0, "h", false], ["A♯4", 466.16, "u", true], ["B4", 493.88, "j", false],
    ["C5", 523.25, "k", false], ["C♯5", 554.37, "o", true], ["D5", 587.33, "l", false],
    ["D♯5", 622.25, "p", true], ["E5", 659.25, ";", false],
  ];
  let white = -1;
  return raw.map(([name, freq, key, black]) => {
    if (!black) white += 1;
    return { name, freq, key, black, white };
  });
})();
const WHITE_COUNT = NOTES.filter((n) => !n.black).length;

export function SketchKeyboard() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const [down, setDown] = useState<Set<string>>(() => new Set());
  const [last, setLast] = useState<Note | null>(null);
  const [armed, setArmed] = useState(false);
  const pointerHeld = useRef(false);
  const hintId = useId();

  useEffect(() => {
    const up = () => {
      pointerHeld.current = false;
    };
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerup", up);
      ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
    };
  }, []);

  const play = useCallback((note: Note) => {
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = 0.5;
      const tone = ctx.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = 3200;
      master.connect(tone).connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
      setArmed(true);
    }
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.32, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.value = note.freq;
    const air = ctx.createOscillator();
    air.type = "sine";
    air.frequency.value = note.freq * 2;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.18;
    body.connect(env);
    air.connect(airGain).connect(env);
    env.connect(master);
    body.start(t);
    air.start(t);
    body.stop(t + 1.6);
    air.stop(t + 1.6);
    setLast(note);
  }, []);

  const press = useCallback(
    (note: Note) => {
      play(note);
      setDown((s) => new Set(s).add(note.name));
    },
    [play]
  );
  const release = useCallback((note: Note) => {
    setDown((s) => {
      if (!s.has(note.name)) return s;
      const next = new Set(s);
      next.delete(note.name);
      return next;
    });
  }, []);

  const fromKey = (e: React.KeyboardEvent) =>
    e.metaKey || e.ctrlKey || e.altKey ? undefined : NOTES.find((n) => n.key === e.key.toLowerCase());

  return (
    <div className={styles.sketch}>
      <div className={styles.sketchHead}>
        <span className={styles.sketchTag}>Browser sound sketch</span>
        <span className="meta-label">
          {last ? `${last.name} · ${last.freq.toFixed(1)} Hz` : armed ? "Ready" : "Silent until you play"}
        </span>
      </div>
      <div
        className={styles.sketchKeys}
        role="group"
        tabIndex={0}
        aria-label="Playable sketch keyboard, C4 to E5"
        aria-describedby={hintId}
        onKeyDown={(e) => {
          const note = fromKey(e);
          if (!note) return;
          e.preventDefault();
          if (!e.repeat) press(note);
        }}
        onKeyUp={(e) => {
          const note = fromKey(e);
          if (note) release(note);
        }}
        onBlur={() => setDown(new Set())}
      >
        {NOTES.map((note) => (
          <button
            key={note.name}
            type="button"
            tabIndex={-1}
            aria-label={note.name}
            className={note.black ? styles.sketchBlack : styles.sketchWhite}
            data-down={down.has(note.name) || undefined}
            style={
              note.black
                ? { left: `calc(${((note.white + 1) / WHITE_COUNT) * 100}% - var(--bk) / 2)` }
                : undefined
            }
            onPointerDown={(e) => {
              e.preventDefault();
              pointerHeld.current = true;
              press(note);
            }}
            onPointerEnter={() => {
              if (pointerHeld.current) press(note);
            }}
            onPointerUp={() => release(note)}
            onPointerLeave={() => release(note)}
            onClick={(e) => {
              if (e.detail === 0) {
                press(note);
                window.setTimeout(() => release(note), 160);
              }
            }}
          >
            {!note.black && <span aria-hidden="true">{note.key.toUpperCase()}</span>}
          </button>
        ))}
      </div>
      <p id={hintId} className={styles.sketchHint}>
        Click or drag across the keys, or focus and type A–; to play.
      </p>
    </div>
  );
}
