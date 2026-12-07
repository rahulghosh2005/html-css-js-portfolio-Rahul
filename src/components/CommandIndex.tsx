"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PROJECTS, SITE, VISUAL_PLATES } from "@/data/portfolio";

interface CommandIndexProps {
  open: boolean;
  onClose: () => void;
  onSelectPlate: (plateId: string) => void;
}

export function CommandIndex(props: CommandIndexProps) {
  return props.open ? <SearchDialog {...props} /> : null;
}

function SearchDialog({ onClose, onSelectPlate }: CommandIndexProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const items = useMemo(
    () => [
      {
        id: "td-lab",
        group: "Live Lab",
        title: "AI Powered Blob Tracker",
        subtitle: "Live camera identifier for glasses, eyes, fingers, and gestures",
        href: "#working-on",
        plateId: "",
      },
      ...PROJECTS.map((project) => ({
        id: project.id,
        group: project.category,
        title: project.title,
        subtitle: project.tagline,
        href: `/work/${project.id}`,
        plateId: "",
      })),
      ...VISUAL_PLATES.map((plate) => ({
        id: plate.id,
        group: "Visual",
        title: plate.title,
        subtitle: `${plate.location} · ${plate.medium}`,
        href: "",
        plateId: plate.id,
      })),
      {
        id: "instagram",
        group: "Contact",
        title: `Instagram (${SITE.instagramHandle})`,
        subtitle: SITE.instagram,
        href: SITE.instagram,
        plateId: "",
      },
      {
        id: "email",
        group: "Contact",
        title: "Email Rahul",
        subtitle: SITE.email,
        href: `mailto:${SITE.email}`,
        plateId: "",
      },
      {
        id: "github",
        group: "Elsewhere",
        title: "GitHub",
        subtitle: SITE.github,
        href: SITE.github,
        plateId: "",
      },
      {
        id: "linkedin",
        group: "Elsewhere",
        title: "LinkedIn",
        subtitle: SITE.linkedin,
        href: SITE.linkedin,
        plateId: "",
      },
    ],
    []
  );

  const filtered = items.filter((item) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((word) =>
        `${item.title} ${item.subtitle} ${item.group}`.toLowerCase().includes(word)
      )
  );

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  useLayoutEffect(() => {
    resultsRef.current
      ?.querySelector(`[data-result-index="${selected}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  function activate(item: (typeof items)[number]) {
    onClose();
    if (item.plateId) onSelectPlate(item.plateId);
    else if (item.href.startsWith("#")) {
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (item.href.startsWith("/")) router.push(item.href);
    else if (item.href.startsWith("mailto:")) window.location.href = item.href;
    else window.open(item.href, "_blank", "noopener,noreferrer");
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the archive"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-x-0 top-[10dvh] m-auto mt-0 w-[calc(100%-2rem)] max-w-xl overflow-hidden border border-neutral-200 bg-white p-0 text-neutral-900 shadow-xl backdrop:bg-white/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
        <Search size={17} className="shrink-0 text-neutral-500" aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          aria-label="Search projects, visual work, and contact links"
          aria-controls="archive-results"
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (filtered.length)
                setSelected(
                  (value) =>
                    (value + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) %
                    filtered.length
                );
            }
            if (event.key === "Enter" && filtered[selected]) {
              event.preventDefault();
              activate(filtered[selected]);
            }
          }}
          placeholder="Search projects, Vexxed, Function, Guufy Jumps…"
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="grid size-10 shrink-0 place-items-center hover:bg-neutral-100 focus-visible:outline-2"
        >
          <X size={18} />
        </button>
      </div>
      <div id="archive-results" ref={resultsRef} className="max-h-[60dvh] overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-neutral-500">
            No results for “{query}”.
          </p>
        ) : (
          filtered.map((item, index) => {
            const content = (
              <>
                <span className="min-w-0">
                  <span className="mb-1 block text-[11px] uppercase tracking-widest text-neutral-500">
                    {item.group}
                  </span>
                  <span className="block text-sm">{item.title}</span>
                  <span className="mt-1 block truncate text-xs text-neutral-500">
                    {item.subtitle}
                  </span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-neutral-400" aria-hidden="true" />
              </>
            );
            const className = `flex w-full items-center justify-between gap-4 border-b border-neutral-100 px-5 py-4 text-left hover:bg-neutral-50 focus-visible:outline-2 focus-visible:-outline-offset-2 ${
              selected === index ? "bg-neutral-100" : "bg-white"
            }`;
            return item.href && !item.href.startsWith("#") ? (
              <a
                key={item.id}
                href={item.href}
                data-result-index={index}
                className={className}
                onFocus={() => setSelected(index)}
                onClick={onClose}
                {...(item.href.startsWith("https:")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {content}
              </a>
            ) : (
              <button
                key={item.id}
                type="button"
                data-result-index={index}
                className={className}
                onFocus={() => setSelected(index)}
                onClick={() => activate(item)}
              >
                {content}
              </button>
            );
          })
        )}
      </div>
      <div className="flex justify-between gap-3 px-5 py-3 text-[11px] text-neutral-500">
        <span role="status">
          {filtered.length} entries{filtered[selected] ? ` · ${filtered[selected].title}` : ""}
        </span>
        <span>↑ ↓ Select · Enter Open · Esc Close</span>
      </div>
    </dialog>
  );
}
