"use client";
import { asset } from "@/lib/asset";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Gamepad2, Globe } from "lucide-react";
import { TouchDesignerLab } from "./TouchDesignerLab";
import { SITE } from "@/data/portfolio";

const YUUNME_ARCADE_URL = "https://yuunme.com/pages/lookbook?view=arcade";

export function WorkingOnNow() {
  const [functionInteractive, setFunctionInteractive] = useState(false);
  const [guufyInteractive, setGuufyInteractive] = useState(true);

  return (
    <section
      id="working-on"
      className="working-now studio-width"
      aria-label="Projects I am working on at the moment"
    >
      <div className="working-now-head">
        <div>
          <h2 className="working-now-title">What I’m working on right now</h2>
          <p className="working-now-sub">
            AI Powered Blob Tracker,{" "}
            <a
              href={SITE.functionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--ink)]"
            >
              <strong>Building Function in Toronto, Ontario</strong>
            </a>
            ,{" "}
            <a
              href={SITE.btrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--ink)]"
            >
              <strong>Building BTR Events in Calgary, Alberta</strong>
            </a>
            , and Guufy Jumps straight from{" "}
            <a
              href={SITE.yuunmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--ink)]"
            >
              <strong>yuunme.com</strong>
            </a>
            .
          </p>
        </div>
        <div className="working-now-tags meta-label">
          <a href={SITE.btrUrl} target="_blank" rel="noopener noreferrer">
            <strong>Building BTR Events in Calgary, Alberta</strong> ↗
          </a>
          <span>/</span>
          <a href={SITE.functionUrl} target="_blank" rel="noopener noreferrer">
            <strong>Building Function in Toronto, Ontario</strong> ↗
          </a>
        </div>
      </div>

      {/* macOS Finder/Studio Window for AI Powered Blob Tracker */}
      <TouchDesignerLab />

      {/* Overlapping macOS Preview Window Composition */}
      <div className="mac-desk-grid">
        {/* macOS Browser/Preview Window: Function (Toronto, Ontario) */}
        <article className="mac-window live-card-function">
          <div className="mac-window-bar">
            <div className="mac-traffic" aria-hidden="true">
              <span style={{ background: "#FF5F57" }} />
              <span style={{ background: "#FEBC2E" }} />
              <span style={{ background: "#28C840" }} />
            </div>
            <div className="mac-url-pill meta-label">
              <span className="live-dot-green" aria-hidden="true" />
              <span>whatspoppin.events</span>
            </div>
            <div className="live-render-controls">
              <button
                type="button"
                onClick={() => setFunctionInteractive((v) => !v)}
                className="live-mini-btn"
              >
                {functionInteractive ? "Lock" : "Interact"}
              </button>
              <a
                href={SITE.functionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="live-mini-link"
                aria-label="Open Function at whatspoppin.events"
              >
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="live-iframe-shell">
            <iframe
              src={SITE.functionUrl}
              title="Function live site in Toronto, Ontario on whatspoppin.events"
              loading="lazy"
              className={`live-iframe ${functionInteractive ? "is-interactive" : ""}`}
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
            {!functionInteractive && (
              <a
                href={SITE.functionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="live-iframe-overlay"
                aria-label="Open whatspoppin.events"
              >
                <span>
                  <Globe size={13} /> Open whatspoppin.events <ArrowUpRight size={13} />
                </span>
              </a>
            )}
          </div>

          <div className="mac-window-foot">
            <div>
              <a
                href={SITE.functionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                <strong>Building Function in Toronto, Ontario ↗</strong>
              </a>
              <p>
                Founding member of Function, an Eventbrite alternative startup in Toronto, Ontario.
              </p>
            </div>
            <a
              href={SITE.functionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-label live-foot-cta"
            >
              whatspoppin.events ↗
            </a>
          </div>
        </article>

        {/* macOS Window: Guufy Jumps pulled directly from yuunme.com */}
        <article className="mac-window live-card-guufy">
          <div className="mac-window-bar">
            <div className="mac-traffic" aria-hidden="true">
              <span style={{ background: "#FF5F57" }} />
              <span style={{ background: "#FEBC2E" }} />
              <span style={{ background: "#28C840" }} />
            </div>
            <div className="mac-url-pill meta-label">
              <span className="live-dot-pink" aria-hidden="true" />
              <span>guufy_jumps.exe · yuunme.com</span>
            </div>
            <div className="live-render-controls">
              <button
                type="button"
                onClick={() => setGuufyInteractive((v) => !v)}
                className="live-mini-btn"
              >
                {guufyInteractive ? "Live" : "Play"}
              </button>
              <a
                href={YUUNME_ARCADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="live-mini-link"
                aria-label="Open Guufy Jumps on yuunme.com"
              >
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="live-iframe-shell live-iframe-guufy">
            <iframe
              src={asset("/guufy-jumps.html?compact=1")}
              title="Guufy Jumps pulled directly from yuunme.com"
              loading="lazy"
              className={`live-iframe ${guufyInteractive ? "is-interactive" : ""}`}
            />
            {!guufyInteractive && (
              <a
                href={YUUNME_ARCADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="live-iframe-overlay"
                aria-label="Open Guufy Jumps on yuunme.com"
              >
                <span>
                  <Gamepad2 size={14} /> Open on yuunme.com <ArrowUpRight size={13} />
                </span>
              </a>
            )}
          </div>

          <div className="mac-window-foot">
            <div>
              <strong>Guufy Jumps</strong>
              <p>
                Pulled straight from{" "}
                <a
                  href={SITE.yuunmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[var(--ink)]"
                >
                  <strong>yuunme.com</strong>
                </a>
                . Hit Start to play right here.
              </p>
            </div>
            <a
              href={YUUNME_ARCADE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-label live-foot-cta"
            >
              <strong>yuunme.com</strong> ↗
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
