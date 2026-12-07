"use client";

import { useEffect, useState } from "react";
import { Masthead } from "./Masthead";
import { Hero } from "./Hero";
import { WorkingOnNow } from "./WorkingOnNow";
import { StudioWork } from "./StudioWork";
import { VisualArchive } from "./VisualArchive";
import { SoundStudio } from "./SoundStudio";
import { ProfileSection } from "./ProfileSection";
import { Footer } from "./Footer";
import { CommandIndex } from "./CommandIndex";

export function PortfolioClient() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [lightboxPlateId, setLightboxPlateId] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (!commandOpen && document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen]);

  return (
    <div className="portfolio-shell min-h-screen">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Masthead onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        <Hero onPlayReel={() => setLightboxPlateId("crt-animation")} />
        <WorkingOnNow />
        <StudioWork onSelectPlate={setLightboxPlateId} />
        <VisualArchive
          externalLightboxPlateId={lightboxPlateId}
          onCloseExternalLightbox={() => setLightboxPlateId(null)}
        />
        <SoundStudio />
        <ProfileSection />
      </main>

      <Footer />

      <CommandIndex
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectPlate={(id) => setLightboxPlateId(id)}
      />
    </div>
  );
}
