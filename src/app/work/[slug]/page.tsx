import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();
  const title = `${project.title} | Rahul Ghosh`;
  return {
    title: { absolute: title },
    description: project.description,
    openGraph: { title, description: project.description, type: "article" },
    twitter: { card: "summary_large_image", title, description: project.description },
  };
}

export default async function WorkPage({ params }: Props) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(project) + 1) % CASE_STUDIES.length];
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Project navigation">
        <Link href="/">Rahul Ghosh</Link>
        <Link href="/#work-index">← Back to work</Link>
      </nav>
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          {project.category} / {project.discipline}
        </p>
        <h1>{project.title}</h1>
        <p className={styles.lede}>{project.description}</p>
      </header>
      <div className={styles.body}>
        <aside className={styles.details} aria-label="Project details">
          <dl>
            <dt>Status</dt>
            <dd>{project.status}</dd>
            <dt>Medium &amp; tools</dt>
            <dd>{project.tools.join(" / ")}</dd>
          </dl>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block underline underline-offset-4"
            >
              Open live site ↗
            </a>
          )}
          {project.category === "Art direction" && project.slug !== "yuunme" && (
            <Link href="/work/yuunme">More from Yuunme ↗</Link>
          )}
        </aside>
        <div className={styles.notes}>
          {project.audioSrc && (
            <section>
              <p className={styles.eyebrow}>Vexxed.wav · First 30 seconds</p>
              <audio controls src={project.audioSrc} className="mt-3 w-full max-w-md" />
            </section>
          )}
          {project.instagramEmbedUrl ? (
            <section>
              <p className={styles.eyebrow}>Instagram Reel · @yuunme.calm × @login.jp_</p>
              <div className="mt-3 border border-black/15 overflow-hidden h-[560px] max-w-md bg-black">
                <iframe
                  src={project.instagramEmbedUrl}
                  title={`${project.title} Instagram Reel`}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          ) : project.slug === "guufy-jumps" ? (
            <section>
              <p className={styles.eyebrow}>Live Game · Pulled directly from yuunme.com</p>
              <div className="mt-3 border border-black/15 overflow-hidden h-[680px] bg-white">
                <iframe
                  src={asset("/guufy-jumps.html")}
                  title="Guufy Jumps from yuunme.com"
                  className="w-full h-full border-0"
                />
              </div>
            </section>
          ) : project.liveUrl && !project.liveUrl.includes("yuunme.com") ? (
            <section>
              <p className={styles.eyebrow}>Live Preview</p>
              <div className="mt-3 border border-black/15 overflow-hidden aspect-[16/10] bg-black [contain:strict] [clip-path:inset(0)]">
                <iframe
                  src={project.liveUrl}
                  title={`${project.title} live website`}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>
            </section>
          ) : null}
          {project.notes.map((note, i) => (
            <section key={note.title}>
              <p className={styles.eyebrow}>({String(i + 1).padStart(2, "0")})</p>
              <h2>{note.title}</h2>
              <p>{note.text}</p>
            </section>
          ))}
        </div>
      </div>
      {project.images && (
        <div className={styles.gallery}>
          {project.images.map((image) => (
            <figure key={image.src}>
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-size ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1000}
                  height={1300}
                  sizes="(max-width: 700px) 90vw, 60vw"
                />
              </a>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <footer className={styles.footer}>
        <span>Next in the archive</span>
        <Link href={`/work/${next.slug}`}>{next.title} ↗</Link>
        <Link href="/#work-index">All work</Link>
      </footer>
    </main>
  );
}
