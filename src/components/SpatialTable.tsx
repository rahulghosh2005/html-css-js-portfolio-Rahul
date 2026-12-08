"use client";
import { asset } from "@/lib/asset";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { getCaseStudy } from "@/data/case-studies";
import {
  InspectSheet,
  InstagramReelSpecimen,
  LiveSiteSpecimen,
  SketchKeyboard,
  VexxedAudioSpecimen,
} from "./SpatialSheet";
import { WavFileIcon } from "./WavFileIcon";
import { SITE } from "@/data/portfolio";
import styles from "./SpatialTable.module.css";

type Kind = "art" | "build" | "link";
type Spot = { x: number; y: number; r: number };
type Layout = "scatter" | "tidy";
type Frame = "wide" | "narrow";

type TableItem = {
  id: string;
  no: string;
  kind: Kind;
  title: string;
  caption: string;
  verb: string;
  aria: string;
  slug?: string;
  href?: string;
  size: string;
};

const ITEMS: TableItem[] = [
  { id: "yuunme-tokyo", no: "01", kind: "art", title: "Yuunme / Tokyo", caption: "Event poster · 26.04.29", verb: "View poster", aria: "Yuunme Tokyo pop-up poster", size: "oTokyo" },
  { id: "yuunme-vancouver", no: "02", kind: "art", title: "Yuunme / Vancouver", caption: "Event poster · Aug 15–16", verb: "View poster", aria: "Yuunme Vancouver pop-up poster", size: "oVancouver" },
  { id: "crt-animation", no: "03", kind: "art", title: "In-Flight", caption: "Motion study · MP4 loop", verb: "Play film", aria: "In-Flight motion study", size: "oFilm" },
  { id: "muse", no: "04", kind: "build", slug: "muse", title: "MUSE", caption: "App Store · Jan 1st", verb: "Inspect", aria: "MUSE, launching on App Store January 1st", size: "oMuse" },
  { id: "airkeys", no: "05", kind: "build", slug: "airkeys", title: "AirKeys", caption: "Gesture piano · playable sketch inside", verb: "Inspect & play", aria: "AirKeys, gesture piano keyboard cutout", size: "oKeys" },
  { id: "bonbon", no: "06", kind: "build", slug: "bonbon", title: "BonBon", caption: "For all my sports bettors · live jumbotron", verb: "Inspect", aria: "BonBon, animated sports bettors jumbotron", size: "oJumbotron" },
  { id: "vexxed", no: "07", kind: "build", slug: "vexxed", title: "Vexxed.wav", caption: "First 30s snippet · track I made", verb: "Play 30s snippet", aria: "Vexxed.wav, Apple untitled audio file icon", size: "oWav" },
  { id: "function", no: "08", kind: "build", slug: "function", title: "Function", caption: "Toronto startup · whatspoppin.events", verb: "Inspect live site", aria: "Function, live render of whatspoppin.events", size: "oLiveSite" },
  { id: "guufy-jumps", no: "09", kind: "build", slug: "guufy-jumps", title: "Guufy Jumps", caption: "App on yuunme.com", verb: "Inspect app", aria: "Guufy Jumps app living on yuunme.com", size: "oGame" },
  { id: "market-daemon", no: "10", kind: "build", slug: "market-daemon", title: "Market Daemon", caption: "24/7 monitor · paper trades", verb: "Inspect", aria: "Market Daemon, thermal receipt", size: "oReceipt" },
  { id: "tokyo-popup-video", no: "11", kind: "build", slug: "tokyo-popup-video", title: "Tokyo × Login.jp", caption: "Pop-up recap reel · @yuunme.calm", verb: "Watch reel", aria: "Tokyo pop-up video with Login.jp from yuunme.calm Instagram", size: "oFilm" },
];

const SPOTS: Record<Frame, Record<Layout, Record<string, Spot>>> = {
  wide: {
    scatter: {
      vexxed: { x: 10, y: 27, r: -6 },
      "yuunme-tokyo": { x: 26, y: 54, r: -3.2 },
      muse: { x: 47, y: 42, r: 2.2 },
      function: { x: 70, y: 38, r: -1.8 },
      "yuunme-vancouver": { x: 89, y: 44, r: 3.5 },
      bonbon: { x: 14, y: 88, r: -2.4 },
      "crt-animation": { x: 38, y: 92, r: 1.8 },
      airkeys: { x: 60, y: 86, r: -4.5 },
      "guufy-jumps": { x: 78, y: 88, r: 3.2 },
      "market-daemon": { x: 92, y: 89, r: -2.6 },
      "tokyo-popup-video": { x: 54, y: 63, r: -2.2 },
    },
    tidy: {
      "yuunme-tokyo": { x: 10, y: 44, r: 0 },
      "yuunme-vancouver": { x: 26, y: 44, r: 0 },
      "tokyo-popup-video": { x: 43, y: 44, r: 0 },
      "crt-animation": { x: 61, y: 44, r: 0 },
      muse: { x: 78, y: 44, r: 0 },
      function: { x: 91, y: 44, r: 0 },
      vexxed: { x: 11, y: 91, r: 0 },
      airkeys: { x: 30, y: 91, r: 0 },
      bonbon: { x: 50, y: 91, r: 0 },
      "guufy-jumps": { x: 70, y: 91, r: 0 },
      "market-daemon": { x: 89, y: 91, r: 0 },
    },
  },
  narrow: {
    scatter: {
      "yuunme-tokyo": { x: 27, y: 15, r: -3 },
      vexxed: { x: 75, y: 13, r: 5 },
      "yuunme-vancouver": { x: 73, y: 28, r: 3 },
      muse: { x: 27, y: 33, r: 2 },
      "tokyo-popup-video": { x: 68, y: 44, r: -2 },
      function: { x: 28, y: 51, r: -2 },
      bonbon: { x: 72, y: 60, r: 2.5 },
      "crt-animation": { x: 29, y: 68, r: -1.8 },
      airkeys: { x: 70, y: 76, r: -3.5 },
      "guufy-jumps": { x: 28, y: 86, r: 3 },
      "market-daemon": { x: 74, y: 96, r: -2 },
    },
    tidy: {
      "yuunme-tokyo": { x: 27, y: 15, r: 0 },
      "yuunme-vancouver": { x: 73, y: 15, r: 0 },
      "tokyo-popup-video": { x: 27, y: 31, r: 0 },
      "crt-animation": { x: 73, y: 31, r: 0 },
      muse: { x: 27, y: 48, r: 0 },
      function: { x: 73, y: 48, r: 0 },
      bonbon: { x: 27, y: 65, r: 0 },
      airkeys: { x: 73, y: 65, r: 0 },
      "guufy-jumps": { x: 27, y: 82, r: 0 },
      vexxed: { x: 73, y: 82, r: 0 },
      "market-daemon": { x: 27, y: 96, r: 0 },
    },
  },
};

function useFrame(): Frame {
  const [frame, setFrame] = useState<Frame>("wide");
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 719px)");
    const sync = () => setFrame(mq.matches ? "narrow" : "wide");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return frame;
}

export function SpatialTable({ onSelectPlate }: { onSelectPlate: (id: string) => void }) {
  const reduced = useReducedMotion() ?? false;
  const frame = useFrame();
  const canDrag = frame === "wide";
  const tableRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>("scatter");
  const [resetKey, setResetKey] = useState(0);
  const [order, setOrder] = useState<string[]>(() => ITEMS.map((i) => i.id));
  const [active, setActive] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [sheet, setSheet] = useState<{ item: TableItem; from: HTMLElement } | null>(null);
  const [announce, setAnnounce] = useState("");
  const helpId = useId();

  const raise = useCallback((id: string) => {
    setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id]));
  }, []);

  const arrange = (next: Layout) => {
    setLayout(next);
    setResetKey((k) => k + 1);
    setAnnounce(next === "tidy" ? "Objects tidied into two rows." : "Objects scattered across the table.");
  };

  useEffect(() => {
    const el = tableRef.current;
    if (!el) return;
    let width = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(el.clientWidth - width) > 24) {
        width = el.clientWidth;
        setResetKey((k) => k + 1);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const open = (item: TableItem, from: HTMLElement) => {
    if (item.kind === "art") onSelectPlate(item.id);
    else if (item.kind === "build") setSheet({ item, from });
  };

  const activeItem = ITEMS.find((i) => i.id === (dragging ?? active));
  const study = sheet?.item.slug ? getCaseStudy(sheet.item.slug) : undefined;

  const renderSpecimen = () => {
    if (!sheet || !study) return null;
    if (sheet.item.id === "airkeys") return <SketchKeyboard />;
    if (sheet.item.id === "vexxed") return <VexxedAudioSpecimen />;
    if (study.instagramEmbedUrl) {
      return (
        <InstagramReelSpecimen
          embedUrl={study.instagramEmbedUrl}
          postUrl={study.liveUrl || study.instagramEmbedUrl}
          title={study.title}
        />
      );
    }
    if (study.liveUrl) return <LiveSiteSpecimen url={study.liveUrl} title={study.title} />;
    return (
      <div className={styles.specimenFrame}>
        <div className={`${styles.specimenObject} ${styles[sheet.item.size]}`}>
          <Face id={sheet.item.id} reduced={reduced} />
        </div>
      </div>
    );
  };

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <p className={styles.status} aria-hidden="true">
          {activeItem ? (
            <>
              <span className={styles.statusNo}>{activeItem.no}</span>
              <span className={styles.statusTitle}>{activeItem.title}</span>
              <span className={styles.statusMeta}>{activeItem.caption}</span>
              <span className={styles.statusVerb}>
                {dragging ? "Moving" : `${canDrag ? "Click" : "Tap"} → ${activeItem.verb}`}
              </span>
            </>
          ) : (
            <>
              <span className={styles.statusNo}>11</span>
              <span className={styles.statusTitle}>Things on the table</span>
              <span className={styles.statusMeta}>
                {canDrag ? "Pick anything up and move it. Click to inspect." : "Tap anything to open it."}
              </span>
            </>
          )}
        </p>
        <div className={styles.switch} role="group" aria-label="Table arrangement">
          {(["scatter", "tidy"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={layout === mode}
              onClick={() => arrange(mode)}
              className={styles.switchBtn}
            >
              {mode === "scatter" ? "Scatter" : "Tidy"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={tableRef}
        className={styles.table}
        data-layout={layout}
        data-frame={frame}
        role="group"
        aria-label="A table of ten objects"
        aria-describedby={helpId}
      >
        <span className={styles.crop} data-c="tl" aria-hidden="true" />
        <span className={styles.crop} data-c="tr" aria-hidden="true" />
        <span className={styles.crop} data-c="bl" aria-hidden="true" />
        <span className={styles.crop} data-c="br" aria-hidden="true" />

        {ITEMS.map((item, i) => (
          <TableObject
            key={item.id}
            item={item}
            index={i}
            spot={SPOTS[frame][layout][item.id]}
            z={order.indexOf(item.id) + 1}
            canDrag={canDrag}
            reduced={reduced}
            resetKey={resetKey}
            tableRef={tableRef}
            helpId={helpId}
            showCaption={layout === "tidy" || active === item.id}
            onRaise={raise}
            onActive={setActive}
            onDragging={setDragging}
            onOpen={open}
          >
            <Face id={item.id} reduced={reduced} />
          </TableObject>
        ))}

        <p className={styles.legend} aria-hidden="true">
          {canDrag ? "drag · click to open · ← → ↑ ↓ to nudge" : "tap to open"}
        </p>
      </div>

      <p id={helpId} className={styles.srOnly}>
        {canDrag
          ? "Each object is a button. Press Enter to open it. Arrow keys nudge the focused object; hold Shift for larger steps."
          : "Each object is a button. Activate it to open."}
      </p>
      <p className={styles.srOnly} aria-live="polite">
        {announce}
      </p>

      <AnimatePresence>
        {sheet && study && (
          <InspectSheet
            key={study.slug}
            study={study}
            objectNo={sheet.item.no}
            returnFocus={sheet.from}
            onClose={() => setSheet(null)}
            specimen={renderSpecimen()}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function TableObject({
  item,
  index,
  spot,
  z,
  canDrag,
  reduced,
  resetKey,
  tableRef,
  helpId,
  showCaption,
  onRaise,
  onActive,
  onDragging,
  onOpen,
  children,
}: {
  item: TableItem;
  index: number;
  spot: Spot;
  z: number;
  canDrag: boolean;
  reduced: boolean;
  resetKey: number;
  tableRef: RefObject<HTMLDivElement | null>;
  helpId: string;
  showCaption: boolean;
  onRaise: (id: string) => void;
  onActive: (id: string | null) => void;
  onDragging: (id: string | null) => void;
  onOpen: (item: TableItem, from: HTMLElement) => void;
  children: ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const moved = useRef(false);
  const [lifted, setLifted] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = reduced
      ? { duration: 0 }
      : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay: index * 0.025 };
    const a = animate(x, 0, t);
    const b = animate(y, 0, t);
    return () => {
      a.stop();
      b.stop();
    };
  }, [resetKey, reduced, index, x, y]);

  const nudge = (el: HTMLElement, dx: number, dy: number) => {
    const table = tableRef.current?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (!table) return;
    const cx = Math.max(table.left - box.left, Math.min(table.right - box.right, dx));
    const cy = Math.max(table.top - box.top, Math.min(table.bottom - box.bottom, dy));
    const t = reduced ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const };
    animate(x, x.get() + cx, t);
    animate(y, y.get() + cy, t);
  };

  const layoutTransition = reduced
    ? { duration: 0 }
    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay: index * 0.025 };

  const shared = {
    className: `${styles.object} ${styles[item.size]}`,
    "data-kind": item.kind,
    "data-lifted": lifted || undefined,
    "data-caption": showCaption || undefined,
    "aria-label": `${item.aria}. ${item.verb}.`,
    "aria-describedby": helpId,
    style: { x, y, zIndex: lifted ? 99 : z } as const,
    initial: false as const,
    animate: { left: `${spot.x}%`, top: `${spot.y}%`, rotate: spot.r },
    transition: { left: layoutTransition, top: layoutTransition, rotate: layoutTransition },
    drag: canDrag,
    dragConstraints: tableRef,
    dragElastic: 0.08,
    dragTransition: { power: 0.05, timeConstant: 140, bounceStiffness: 420, bounceDamping: 32 },
    whileDrag: reduced ? undefined : { scale: 1.035, rotate: spot.r * 0.35 },
    whileHover: reduced || !canDrag ? undefined : { scale: 1.015 },
    onPointerDown: () => {
      moved.current = false;
      onRaise(item.id);
    },
    onDragStart: () => {
      moved.current = true;
      setLifted(true);
      onDragging(item.id);
    },
    onDragEnd: () => {
      setLifted(false);
      onDragging(null);
    },
    onPointerEnter: () => onActive(item.id),
    onPointerLeave: () => onActive(null),
    onFocus: () => {
      onActive(item.id);
      onRaise(item.id);
    },
    onBlur: () => onActive(null),
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      const step = e.shiftKey ? 48 : 12;
      const map: Record<string, [number, number]> = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      };
      const d = map[e.key];
      if (!d) return;
      e.preventDefault();
      nudge(e.currentTarget, d[0], d[1]);
    },
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      if (moved.current) {
        e.preventDefault();
        moved.current = false;
        return;
      }
      if (item.kind !== "link") onOpen(item, e.currentTarget);
    },
  };

  const inner = (
    <>
      <span className={styles.lift}>{children}</span>
      <span className={styles.caption} aria-hidden="true">
        <span>{item.no}</span> {item.title}
        <em>{item.caption}</em>
      </span>
    </>
  );

  return item.href ? (
    <motion.a href={item.href} {...shared}>
      {inner}
    </motion.a>
  ) : (
    <motion.button type="button" {...shared}>
      {inner}
    </motion.button>
  );
}

/* ================================================================== */
/* Collage Faces                                                       */
/* ================================================================== */

function Face({ id, reduced }: { id: string; reduced: boolean }) {
  switch (id) {
    case "yuunme-tokyo":
      return (
        <span className={styles.print}>
          <span className={styles.tape} aria-hidden="true" />
          <Image src={asset("/media/yuunme-tokyo-popup.jpg")} alt="" width={1440} height={1920} sizes="(max-width: 719px) 44vw, 210px" draggable={false} />
        </span>
      );
    case "yuunme-vancouver":
      return (
        <span className={`${styles.print} ${styles.printMat}`}>
          <Image src={asset("/media/yuunme-vancouver-popup.jpg")} alt="" width={3000} height={3000} sizes="(max-width: 719px) 40vw, 190px" draggable={false} />
        </span>
      );
    case "crt-animation":
      return <FilmFace reduced={reduced} />;
    case "muse":
      return <MuseFace />;
    case "airkeys":
      return <KeysCollageFace />;
    case "bonbon":
      return <JumbotronFace />;
    case "vexxed":
      return <VexxedWavFace />;
    case "function":
      return <FunctionLiveFace />;
    case "guufy-jumps":
      return <GuufyJumpsFace />;
    case "market-daemon":
      return <ReceiptFace reduced={reduced} />;
    case "tokyo-popup-video":
      return <TokyoReelFace />;
    default:
      return null;
  }
}

function TokyoReelFace() {
  return (
    <span className={styles.film}>
      <span className={styles.filmWindow} style={{ aspectRatio: "4 / 3" }}>
        <Image
          src={asset("/media/tokyo-popup-reel-thumb.jpg")}
          alt=""
          width={497}
          height={371}
          sizes="(max-width: 719px) 44vw, 228px"
          draggable={false}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </span>
      <span className={styles.filmStrip}>
        <span>Tokyo × Login.jp</span>
        <span>reel</span>
      </span>
      <span className={styles.stickerYellow} aria-hidden="true">
        ▶ reel
      </span>
    </span>
  );
}

function FilmFace({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);
  return (
    <span className={styles.film}>
      <span className={styles.filmWindow}>
        <video
          ref={ref}
          src={asset("/media/animation.mp4")}
          poster={asset("/media/animation-thumbnail.jpg")}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          draggable={false}
        />
      </span>
      <span className={styles.filmStrip}>
        <span>In-Flight</span>
        <span>{reduced ? "still" : "loop"}</span>
      </span>
      <span className={styles.stickerYellow} aria-hidden="true">▶ play</span>
    </span>
  );
}

function MuseFace() {
  const clip = (src: string, w: number, h: number, pos: string, style: CSSProperties) => (
    <span className={styles.clip} style={style}>
      <Image src={src} alt="" width={w} height={h} sizes="110px" draggable={false} style={{ objectPosition: pos }} />
    </span>
  );
  return (
    <span className={`${styles.paper} ${styles.muse}`}>
      <span className={styles.museTop}>
        <b>MUSE</b>
        <span>iOS</span>
      </span>
      <span className={styles.museBoard} aria-hidden="true">
        {clip(asset("/media/yuunme-tokyo-popup.jpg"), 1440, 1920, "48% 46%", { left: "4%", top: "8%", width: "40%", height: "68%", rotate: "-4deg" })}
        {clip(asset("/media/animation-thumbnail.jpg"), 904, 718, "78% 40%", { left: "40%", top: "24%", width: "50%", height: "48%", rotate: "3deg" })}
        {clip(asset("/media/yuunme-vancouver-popup.jpg"), 3000, 3000, "30% 18%", { left: "56%", top: "0%", width: "34%", height: "30%", rotate: "-2deg" })}
      </span>
      <span className={styles.museAppStoreBanner}>App Store in Jan 1st</span>
      <span className={styles.museTags}>web · extension · iOS</span>
      <span className={styles.stickerBlue} aria-hidden="true">
        JAN
        <br />
        1ST
      </span>
    </span>
  );
}

function KeysCollageFace() {
  return (
    <span className={styles.keyboardCollage}>
      <Image
        src={asset("/media/airkeys-keyboard.jpg")}
        alt=""
        width={640}
        height={480}
        sizes="(max-width: 719px) 52vw, 240px"
        draggable={false}
        className={styles.keyboardCutoutImg}
      />
      <span className={styles.keyboardTag}>AirKeys</span>
    </span>
  );
}

function JumbotronFace() {
  return (
    <span className={styles.jumbotron}>
      <span className={styles.jumboTopBar}>
        <span className={styles.jumboLive}>● LIVE</span>
        <span>BONBON ARENA · NBA</span>
      </span>
      <span className={styles.jumboScreen}>
        <span className={styles.jumboScanlines} aria-hidden="true" />
        <span className={styles.jumboMarqueeTrack}>
          <span>FOR ALL MY SPORTS BETTORS &nbsp;★&nbsp; MULTI-AGENT DEBATE &nbsp;★&nbsp; FOR ALL MY SPORTS BETTORS &nbsp;★&nbsp;</span>
        </span>
        <span className={styles.jumboHeadline}>FOR ALL MY SPORTS BETTORS</span>
      </span>
      <span className={styles.jumboFoot}>
        <span>AI EDGE ENGINE</span>
        <span className={styles.jumboBlink}>REC 00:24</span>
      </span>
    </span>
  );
}

function VexxedWavFace() {
  return (
    <span className={styles.wavObject}>
      <WavFileIcon filename="Vexxed.wav" size="md" />
      <span className={styles.wavBadge}>30s ▶</span>
    </span>
  );
}

function FunctionLiveFace() {
  return (
    <span className={styles.liveCard}>
      <span className={styles.liveCardBar}>
        <span className={styles.liveCardDot} />
        <span>whatspoppin.events</span>
      </span>
      <span className={styles.liveCardViewport}>
        <iframe
          src={SITE.functionUrl}
          title="Function live thumbnail"
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.liveCardIframe}
        />
      </span>
      <span className={styles.liveCardFoot}>
        <b>Function</b>
        <span>Toronto · Live</span>
      </span>
    </span>
  );
}

function GuufyJumpsFace() {
  return (
    <span className={styles.liveCard}>
      <span className={styles.liveCardBar}>
        <span className={styles.liveCardDot} style={{ background: "#ff1f8f" }} />
        <span>guufy_jumps.exe</span>
      </span>
      <span className={styles.liveCardViewport} style={{ background: "#245edb" }}>
        <iframe
          src={asset("/guufy-jumps.html?compact=1")}
          title="Guufy Jumps live thumbnail from yuunme.com"
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          className={styles.liveCardIframe}
        />
      </span>
      <span className={styles.liveCardFoot}>
        <b>Guufy Jumps</b>
        <span>yuunme.com</span>
      </span>
    </span>
  );
}

function ReceiptFace({ reduced }: { reduced: boolean }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: reduced ? undefined : "2-digit",
      });
    setNow(fmt());
    const t = window.setInterval(() => setNow(fmt()), reduced ? 30000 : 1000);
    return () => window.clearInterval(t);
  }, [reduced]);
  const bars = useMemo(() => {
    let seed = 7;
    let xPos = 0;
    const out: { x: number; w: number }[] = [];
    while (xPos < 96) {
      seed = (seed * 9301 + 49297) % 233280;
      const w = 0.8 + (seed / 233280) * 2.6;
      out.push({ x: xPos, w });
      xPos += w + 1.2 + ((seed >> 3) % 3) * 0.6;
    }
    return out;
  }, []);
  return (
    <span className={styles.receipt}>
      <span className={styles.receiptHead}>
        <b>MARKET DAEMON</b>
        <span>24/7 monitor</span>
      </span>
      <span className={styles.receiptRule} />
      <span className={styles.receiptLine}><span>MODE</span><span>PAPER</span></span>
      <span className={styles.receiptLine}><span>FILLS</span><span>SIMULATED</span></span>
      <span className={styles.receiptRule} />
      <span className={styles.receiptLine}><span className={styles.receiptLive}>● WATCHING</span></span>
      <span className={styles.receiptLine}><span>TIME</span><span suppressHydrationWarning>{now ?? "--:--"}</span></span>
      <svg className={styles.barcode} viewBox="0 0 96 14" preserveAspectRatio="none" aria-hidden="true">
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y="0" width={b.w} height="14" />
        ))}
      </svg>
    </span>
  );
}
