"use client";

import { useState } from "react";
import { SITE } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <footer id="contact" className="studio-footer studio-width">
      <div className="footer-invite">
        <h2>Say hi.</h2>
        <p>Hit me up about startups, software, raves, clothes, or music.</p>
        <button type="button" onClick={copyEmail} className="footer-copy-pill" aria-live="polite">
          {copied ? "Email copied ✓" : `${SITE.email} [ copy ]`}
        </button>
      </div>

      {/* Stacked parenthetical numbered contact list inspired by Pinterest moodboard */}
      <div className="footer-directory footer-moodboard-list">
        <a href={`mailto:${SITE.email}`}>
          <span className="meta-label">(1)</span>
          <span>EMAIL</span>
          <span>↗</span>
        </a>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
          <span className="meta-label">(2)</span>
          <span>
            INSTAGRAM <em className="footer-handle">{SITE.instagramHandle}</em>
          </span>
          <span>↗</span>
        </a>
        <a href={SITE.github} target="_blank" rel="noopener noreferrer">
          <span className="meta-label">(3)</span>
          <span>GITHUB</span>
          <span>↗</span>
        </a>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="meta-label">(4)</span>
          <span>LINKEDIN</span>
          <span>↗</span>
        </a>
        <a href={SITE.yuunmeUrl} target="_blank" rel="noopener noreferrer">
          <span className="meta-label">(5)</span>
          <span>YUUNME</span>
          <span>↗</span>
        </a>
      </div>

      <div className="footer-colophon meta-label">
        <span>© 2026 Rahul Ghosh</span>
        <span>Calgary, Alberta · Edmonton · Toronto, Ontario</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
