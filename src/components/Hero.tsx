"use client";
import { asset } from "@/lib/asset";

import Image from "next/image";
import { SITE } from "@/data/portfolio";

export function Hero({ onPlayReel }: { onPlayReel: () => void }) {
  return (
    <section id="top" className="studio-hero studio-width">
      <div className="hero-collage-grid">
        <div className="hero-main-col">
          <h1>
            Hi my name is Rahul.
            <br className="hero-break" />{" "}
            I like to build{" "}
            <a href="#visual" className="inline-art" aria-label="Explore Yuunme artwork">
              <Image
                src={asset("/media/yuunme-tokyo-popup.jpg")}
                alt="Yuunme Tokyo pop-up poster"
                width={58}
                height={72}
                priority
              />
            </a>{" "}
            things{" "}
            <button
              type="button"
              onClick={onPlayReel}
              className="inline-art inline-film"
              aria-label="Play In-Flight Motion Study"
            >
              <Image
                src={asset("/media/animation-thumbnail.jpg")}
                alt="In-Flight motion study"
                width={92}
                height={64}
                priority
              />
              <span aria-hidden="true">↗</span>
            </button>{" "}
            i find cool.
          </h1>

          <div className="hero-bottom">
            <div className="hero-bio-lines">
              <p>Computer Science &amp; Business at UAlberta.</p>
              <p>
                Founder &amp; Creative Director of{" "}
                <a href={SITE.yuunmeUrl} target="_blank" rel="noopener noreferrer">
                  <strong>yuunme.com</strong> ↗
                </a>
              </p>
              <p className="hero-startups">
                <a href={SITE.btrUrl} target="_blank" rel="noopener noreferrer">
                  <strong>Building BTR Events in Calgary, Alberta</strong> ↗
                </a>{" "}
                (a rave event I help organize) ·{" "}
                <a href={SITE.functionUrl} target="_blank" rel="noopener noreferrer">
                  <strong>Building Function in Toronto, Ontario</strong> ↗
                </a>{" "}
                (founding member, Eventbrite alternative startup).
              </p>
            </div>
          </div>
        </div>

        {/* Studio Dogu inspired tilted paper slip pinned with masking tape */}
        <aside className="hero-paper-slip" aria-label="Quick directory">
          <span className="slip-tape" aria-hidden="true" />
          <p className="slip-label meta-label">on my desk rn</p>
          <ol className="slip-list">
            <li>
              <a href="#working-on">
                <span>(1)</span> AI powered blob tracker ↗
              </a>
            </li>
            <li>
              <a href={SITE.functionUrl} target="_blank" rel="noopener noreferrer">
                <span>(2)</span> <strong>function · toronto, ontario</strong> ↗
              </a>
            </li>
            <li>
              <a href={SITE.btrUrl} target="_blank" rel="noopener noreferrer">
                <span>(3)</span> <strong>btr events · calgary, alberta</strong> ↗
              </a>
            </li>
            <li>
              <a href={SITE.yuunmeUrl} target="_blank" rel="noopener noreferrer">
                <span>(4)</span> <strong>yuunme.com</strong> ↗
              </a>
            </li>
            <li>
              <a href="#sound">
                <span>(5)</span> vexxed.wav (30s) ▶
              </a>
            </li>
          </ol>
          <div className="slip-sticker" aria-hidden="true">
            welcome!
          </div>
        </aside>
      </div>
    </section>
  );
}
