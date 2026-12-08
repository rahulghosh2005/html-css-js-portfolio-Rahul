"use client";
import { asset } from "@/lib/asset";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { INDEX_PROJECTS } from "@/data/case-studies";
import { WavFileIcon } from "./WavFileIcon";
import styles from "./WorkIndex.module.css";

const FILTERS = ["All", "Startups", "Engineering", "Art direction", "Music"] as const;

export function WorkIndex() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const projects = INDEX_PROJECTS.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <section id="work-index" className={styles.index} aria-label="Work index">
      <div className={styles.toolbar}>
        <p>(in no particular order)</p>
        <div className={styles.filters} aria-label="Filter work">
          {FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
              <sup>
                {category === "All"
                  ? INDEX_PROJECTS.length
                  : INDEX_PROJECTS.filter((p) => p.category === category).length}
              </sup>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className={styles.results}>
        {projects.length} entries
      </div>
      {projects.map((project) => {
        const open = expanded === project.slug;
        const number = String(INDEX_PROJECTS.indexOf(project) + 1).padStart(2, "0");
        return (
          <article key={project.slug} className={styles.entry} id={`project-${project.slug}`}>
            <h3 className={styles.heading}>
              <button
                className={styles.row}
                type="button"
                aria-expanded={open}
                aria-controls={`brief-${project.slug}`}
                onClick={() => setExpanded(open ? null : project.slug)}
              >
                <span className={styles.number}>({number})</span>
                <span className={styles.title}>
                  {project.title}
                  {project.images && (
                    <span className={styles.thumbnail}>
                      <Image
                        src={project.images[0].src}
                        alt=""
                        width={72}
                        height={90}
                        sizes="72px"
                      />
                    </span>
                  )}
                  {project.slug === "airkeys" && (
                    <span className={styles.thumbnail}>
                      <Image
                        src={asset("/media/airkeys-keyboard.jpg")}
                        alt=""
                        width={72}
                        height={54}
                        sizes="72px"
                        style={{ mixBlendMode: "multiply" }}
                      />
                    </span>
                  )}
                  {project.slug === "vexxed" && (
                    <span className={styles.thumbnail}>
                      <WavFileIcon filename="" size="sm" />
                    </span>
                  )}
                </span>
                <span className={styles.discipline}>{project.discipline}</span>
                <span className={styles.expand} aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={`brief-${project.slug}`} hidden={!open}>
              <div className={styles.brief}>
                <div>
                  <p className={styles.status}>{project.status}</p>
                  <p className={styles.description}>{project.description}</p>
                  <p className={styles.tools}>{project.tools.join(" / ")}</p>
                  {project.audioSrc && (
                    <audio
                      controls
                      src={project.audioSrc}
                      className="my-4 w-full max-w-sm"
                    />
                  )}
                  <div className="flex flex-wrap gap-5 items-center">
                    <Link href={`/work/${project.slug}`} className={styles.link}>
                      View project <span aria-hidden="true">↗</span>
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        Open live site ↗
                      </a>
                    )}
                  </div>
                </div>
                {project.images && (
                  <Link
                    href={`/work/${project.slug}`}
                    className={styles.poster}
                    aria-label={`View ${project.title} poster`}
                  >
                    <Image
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      width={280}
                      height={340}
                      sizes="(max-width: 640px) 60vw, 200px"
                    />
                  </Link>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
