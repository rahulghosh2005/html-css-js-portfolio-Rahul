"use client";
import { asset } from "@/lib/asset";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Rewind, FastForward, Volume2 } from "lucide-react";
import { WavFileIcon } from "./WavFileIcon";

const SNIPPET_DURATION = 30;
const BARS = 56;

function formatSec(sec: number) {
  const clamped = Math.max(0, Math.min(SNIPPET_DURATION, Math.floor(sec)));
  return `0:${String(clamped).padStart(2, "0")}`;
}

export function SoundStudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(SNIPPET_DURATION);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(Math.min(SNIPPET_DURATION, audio.duration));
      }
    };
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const seekTo = (ratio: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    audio.currentTime = clamped * duration;
    setCurrentTime(audio.currentTime);
  };

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const remaining = Math.max(0, duration - currentTime);

  return (
    <section id="sound" className="studio-sound studio-width">
      <audio ref={audioRef} src={asset("/media/vexxed-30s.m4a")} preload="metadata" />

      {/* Left: Clean title + macOS Finder Recents Window (directly inspired by reference image) */}
      <div className="finder-collage-col">
        <div className="sound-copy-head">
          <h2>Vexxed (30s snippet)</h2>
          <p>First 30 seconds of a song I made called Vexxed.</p>
        </div>

        <div className="finder-window" aria-label="macOS Finder Recents window">
          <aside className="finder-sidebar" aria-hidden="true">
            <div className="mac-traffic">
              <span style={{ background: "#FF5F57" }} />
              <span style={{ background: "#FEBC2E" }} />
              <span style={{ background: "#28C840" }} />
            </div>
            <p className="finder-group-label">Favorites</p>
            <ul className="finder-nav">
              <li className="is-selected">Recents</li>
              <li>Desktop</li>
              <li>Music</li>
              <li>Yuunme</li>
            </ul>
            <p className="finder-group-label">Tags</p>
            <ul className="finder-tags">
              <li><i style={{ background: "#FF5F57" }} />Red</li>
              <li><i style={{ background: "#FF9500" }} />Orange</li>
              <li><i style={{ background: "#F5FF00" }} />Yellow</li>
              <li><i style={{ background: "#28C840" }} />Green</li>
            </ul>
          </aside>

          <div className="finder-main">
            <div className="finder-toolbar">
              <span className="finder-back" aria-hidden="true">‹ ›</span>
              <strong>Recents</strong>
            </div>

            <div className="finder-items">
              <button
                type="button"
                onClick={togglePlay}
                className={`finder-file-btn ${playing ? "is-playing" : ""}`}
                aria-label={playing ? "Pause Vexxed.wav" : "Play Vexxed.wav"}
              >
                <WavFileIcon filename="Vexxed.wav" playing={playing} size="md" />
              </button>

              <a href={asset("/work/tokyo-popup-video")} className="finder-file-btn">
                <span className="finder-thumb-doc">
                  <Image
                    src={asset("/media/tokyo-popup-reel-thumb.jpg")}
                    alt="Tokyo pop-up video with Login.jp"
                    width={84}
                    height={66}
                  />
                </span>
                <span className="finder-file-name">tokyo_loginjp.mov</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Overlapping Frosted macOS QuickTime Audio Player */}
      <div className="sound-study">
        <div className="qt-player-window">
          <div className="qt-titlebar">
            <span className="qt-dots" aria-hidden="true">
              <span style={{ background: "#FF5F57" }} />
              <span style={{ background: "#FEBC2E" }} />
              <span style={{ background: "#28C840" }} />
            </span>
            <span className="meta-label qt-filename">Vexxed.wav</span>
            <span className="meta-label qt-badge">30S PREVIEW</span>
          </div>

          <div
            className="sound-canvas vexxed-waveform"
            role="slider"
            tabIndex={0}
            aria-label="Seek Vexxed audio snippet"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              seekTo((e.clientX - rect.left) / rect.width);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") seekTo((currentTime + 2) / duration);
              if (e.key === "ArrowLeft") seekTo((currentTime - 2) / duration);
              if (e.key === " ") {
                e.preventDefault();
                void togglePlay();
              }
            }}
          >
            <svg
              viewBox="0 0 600 100"
              preserveAspectRatio="none"
              className="w-full h-full block"
              aria-hidden="true"
            >
              <line x1="0" y1="50" x2="600" y2="50" stroke="var(--hairline)" />
              {Array.from({ length: BARS }, (_, i) => {
                const barRatio = i / (BARS - 1);
                const isPast = barRatio <= progress;
                const pulse = playing ? Math.sin(currentTime * 6 + i * 0.45) * 5 : 0;
                const base =
                  8 +
                  Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17)) * 28 +
                  (i % 5 === 0 ? 8 : 0);
                const h = Math.max(5, Math.min(44, base + (isPast ? Math.abs(pulse) : 0)));
                const x = Number((i * (600 / BARS) + 4).toFixed(2));
                return (
                  <line
                    key={i}
                    x1={x}
                    x2={x}
                    y1={Number((50 - h).toFixed(2))}
                    y2={Number((50 + h).toFixed(2))}
                    stroke={isPast ? "var(--accent)" : "#a1a1aa"}
                    strokeWidth={isPast ? "2.4" : "1.6"}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>

          <div className="qt-controls">
            <div className="qt-time-row meta-label tabular-nums">
              <span>{formatSec(currentTime)}</span>
              <span>-{formatSec(remaining)}</span>
            </div>

            <div
              className="qt-scrubber"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                seekTo((e.clientX - rect.left) / rect.width);
              }}
            >
              <div className="qt-scrubber-fill" style={{ width: `${progress * 100}%` }} />
              <span className="qt-scrubber-thumb" style={{ left: `${progress * 100}%` }} />
            </div>

            <div className="qt-buttons">
              <span className="qt-vol" aria-hidden="true">
                <Volume2 size={14} />
              </span>
              <div className="qt-transport">
                <button
                  type="button"
                  onClick={() => seekTo((currentTime - 5) / duration)}
                  aria-label="Rewind 5 seconds"
                  className="qt-icon-btn"
                >
                  <Rewind size={14} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause Vexxed" : "Play Vexxed"}
                  className="qt-play-circle"
                >
                  {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => seekTo((currentTime + 5) / duration)}
                  aria-label="Forward 5 seconds"
                  className="qt-icon-btn"
                >
                  <FastForward size={14} />
                </button>
              </div>
              <span className="meta-label qt-side-note">30s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
