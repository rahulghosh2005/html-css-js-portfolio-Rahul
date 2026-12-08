"use client";
import { asset } from "@/lib/asset";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { VISUAL_PLATES } from "@/data/portfolio";

interface VisualArchiveProps {
  externalLightboxPlateId: string | null;
  onCloseExternalLightbox: () => void;
}

export function VisualArchive({ externalLightboxPlateId, onCloseExternalLightbox }: VisualArchiveProps) {
  const initialIndex = VISUAL_PLATES.findIndex((plate) => plate.id === externalLightboxPlateId);
  return initialIndex < 0 ? null : (
    <PlateViewer key={externalLightboxPlateId} initialIndex={initialIndex} onClose={onCloseExternalLightbox} />
  );
}

function PlateViewer({ initialIndex, onClose }: { initialIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const plate = VISUAL_PLATES[index];
  const move = (direction: number) => setIndex((current) => (current + direction + VISUAL_PLATES.length) % VISUAL_PLATES.length);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="plate-title"
      aria-describedby="plate-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        // Preserve native seeking and volume controls when a video has focus.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none border-0 bg-white p-4 text-neutral-900 backdrop:bg-white/90 sm:p-8"
    >
      <div className="flex h-full flex-col gap-4 sm:gap-6">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="min-w-0" aria-live="polite" aria-atomic="true">
            <p className="mb-1 text-[11px] uppercase tracking-widest text-neutral-500">Visual archive / {String(index + 1).padStart(2, "0")} of {String(VISUAL_PLATES.length).padStart(2, "0")}</p>
            <h2 id="plate-title" className="text-sm sm:text-lg">{plate.title}</h2>
          </div>
          <div className="flex shrink-0 gap-1">
            <button type="button" onClick={() => move(-1)} className="grid size-11 place-items-center hover:bg-neutral-100 focus-visible:outline-2" aria-label="Previous work"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} className="grid size-11 place-items-center hover:bg-neutral-100 focus-visible:outline-2" aria-label="Next work"><ChevronRight size={18} /></button>
            <button ref={closeRef} type="button" onClick={onClose} className="grid size-11 place-items-center hover:bg-neutral-100 focus-visible:outline-2" aria-label="Close visual archive"><X size={18} /></button>
          </div>
        </header>
        <div className="relative min-h-0 flex-1">
          {plate.type === "video" ? (
            <video key={plate.id} src={plate.src} poster={plate.poster} controls preload="none" playsInline aria-label={plate.title} className="h-full w-full object-contain" />
          ) : (
            <Image key={plate.id} src={plate.src} alt={plate.description} fill sizes="(max-width: 640px) 100vw, 85vw" className="object-contain" />
          )}
        </div>
        <footer className="grid shrink-0 gap-3 border-t border-neutral-200 pt-4 text-xs leading-relaxed text-neutral-500 sm:grid-cols-2">
          <p id="plate-description" className="max-w-xl">{plate.description}</p>
          <div className="sm:text-right"><p>{plate.location} · {plate.date}</p><p>{plate.medium}</p>{plate.type === "image" && <a className="mt-2 inline-block text-neutral-900 underline underline-offset-4" href={asset(`/work/${plate.id}`)}>View project notes ↗</a>}<p className="mt-2 text-[11px]">← → Browse · Esc Close</p></div>
        </footer>
      </div>
    </dialog>
  );
}
