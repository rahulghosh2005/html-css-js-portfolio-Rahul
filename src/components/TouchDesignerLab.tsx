"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Eye, Hand, Sparkles, Glasses } from "lucide-react";

type CameraViewMode = "identifier" | "mosaic";

interface LandmarkPoint {
  x: number;
  y: number;
  z?: number;
}

interface DetectedObject {
  boundingBox?: { originX: number; originY: number; width: number; height: number };
  categories?: { categoryName: string; score: number }[];
}

interface HandLandmarkerLike {
  detectForVideo: (
    video: HTMLVideoElement,
    timestampMs: number
  ) => {
    landmarks?: LandmarkPoint[][];
    handednesses?: { categoryName: string }[][];
  };
  close?: () => void;
}

interface FaceLandmarkerLike {
  detectForVideo: (
    video: HTMLVideoElement,
    timestampMs: number
  ) => { faceLandmarks?: LandmarkPoint[][] };
  close?: () => void;
}

interface ObjectDetectorLike {
  detectForVideo: (
    video: HTMLVideoElement,
    timestampMs: number
  ) => { detections?: DetectedObject[] };
  close?: () => void;
}

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const FINGER_TIPS: { idx: number; name: string; color: string }[] = [
  { idx: 4, name: "THUMB", color: "#F5FF00" },
  { idx: 8, name: "INDEX", color: "#00F0FF" },
  { idx: 12, name: "MIDDLE", color: "#39FF14" },
  { idx: 16, name: "RING", color: "#FF1F8F" },
  { idx: 20, name: "PINKY", color: "#FF9500" },
];

function isPeaceSign(hand: LandmarkPoint[]): boolean {
  const indexUp = hand[8].y < hand[6].y - 0.025;
  const middleUp = hand[12].y < hand[10].y - 0.025;
  const ringDown = hand[16].y > hand[14].y - 0.01;
  const pinkyDown = hand[20].y > hand[18].y - 0.01;
  return indexUp && middleUp && ringDown && pinkyDown;
}

function isPinch(hand: LandmarkPoint[]): boolean {
  const palm = Math.max(0.06, Math.hypot(hand[0].x - hand[9].x, hand[0].y - hand[9].y));
  const d = Math.hypot(hand[4].x - hand[8].x, hand[4].y - hand[8].y);
  return d / palm < 0.38;
}

function isOpenPalm(hand: LandmarkPoint[]): boolean {
  return (
    hand[8].y < hand[6].y - 0.02 &&
    hand[12].y < hand[10].y - 0.02 &&
    hand[16].y < hand[14].y - 0.02 &&
    hand[20].y < hand[18].y - 0.02
  );
}

function isFist(hand: LandmarkPoint[]): boolean {
  return (
    hand[8].y > hand[6].y &&
    hand[12].y > hand[10].y &&
    hand[16].y > hand[14].y &&
    hand[20].y > hand[18].y
  );
}

function drawIdentifierBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  color: string
) {
  ctx.strokeStyle = `${color}55`;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);

  const c = Math.min(10, Math.max(5, Math.min(w, h) * 0.28));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y + c); ctx.lineTo(x, y); ctx.lineTo(x + c, y);
  ctx.moveTo(x + w - c, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + c);
  ctx.moveTo(x, y + h - c); ctx.lineTo(x, y + h); ctx.lineTo(x + c, y + h);
  ctx.moveTo(x + w - c, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - c);
  ctx.stroke();

  ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
  const tw = ctx.measureText(label).width + 8;
  const ly = Math.max(14, y - 4);
  ctx.fillStyle = "rgba(8, 8, 12, 0.84)";
  ctx.fillRect(x, ly - 11, tw, 13);
  ctx.fillStyle = color;
  ctx.fillText(label, x + 4, ly - 1);
}

function drawMacTitlebar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  barH: number,
  coloredDots: boolean
) {
  ctx.fillStyle = "#F4F4F5";
  ctx.fillRect(x, y, w, barH);
  const r = Math.max(1.8, barH * 0.24);
  const gap = r * 3;
  const startX = x + r * 2.4;
  const cy = y + barH / 2;
  const colors = coloredDots
    ? ["#FF5F57", "#FEBC2E", "#28C840"]
    : ["#D4D4D8", "#D4D4D8", "#D4D4D8"];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(startX + i * gap, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function TouchDesignerLab() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handLandmarkerRef = useRef<HandLandmarkerLike | null>(null);
  const faceLandmarkerRef = useRef<FaceLandmarkerLike | null>(null);
  const objectDetectorRef = useRef<ObjectDetectorLike | null>(null);

  const particlesRef = useRef<Particle[]>([]);
  const dissolveRef = useRef(0); // 0 = solid camera, 1 = disappeared into particles
  const modeRef = useRef<CameraViewMode>("identifier");

  const [cameraSupported, setCameraSupported] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [modelsState, setModelsState] = useState<string>("IDLE");
  const [viewMode, setViewMode] = useState<CameraViewMode>("identifier");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [gestureBanner, setGestureBanner] = useState<string>("SHOW HANDS OR DO DOUBLE PEACE ✌️✌️");

  useEffect(() => {
    modeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function"
    ) {
      setCameraSupported(false);
    }
  }, []);

  const loadVisionModels = useCallback(async () => {
    if (handLandmarkerRef.current && faceLandmarkerRef.current) return;
    setModelsState("LOADING HAND + FACE + OBJECT IDENTIFIERS...");
    try {
      const visionModuleUrl =
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs";
      const vision = (await import(/* webpackIgnore: true */ visionModuleUrl)) as {
        FilesetResolver: { forVisionTasks: (wasmPath: string) => Promise<unknown> };
        HandLandmarker: {
          createFromOptions: (fs: unknown, opts: Record<string, unknown>) => Promise<HandLandmarkerLike>;
        };
        FaceLandmarker: {
          createFromOptions: (fs: unknown, opts: Record<string, unknown>) => Promise<FaceLandmarkerLike>;
        };
        ObjectDetector: {
          createFromOptions: (fs: unknown, opts: Record<string, unknown>) => Promise<ObjectDetectorLike>;
        };
      };

      const fileset = await vision.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm"
      );

      const [hands, face, objects] = await Promise.allSettled([
        vision.HandLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numHands: 2,
        }),
        vision.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
        }),
        vision.ObjectDetector.createFromOptions(fileset, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          scoreThreshold: 0.42,
          maxResults: 6,
        }),
      ]);

      if (hands.status === "fulfilled") handLandmarkerRef.current = hands.value;
      if (face.status === "fulfilled") faceLandmarkerRef.current = face.value;
      if (objects.status === "fulfilled") objectDetectorRef.current = objects.value;

      setModelsState("IDENTIFIERS ACTIVE · HANDS / FACE / GLASSES / OBJECTS");
    } catch {
      setModelsState("CAMERA LIVE · RETRY NETWORK FOR ML IDENTIFIERS");
    }
  }, []);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    particlesRef.current = [];
    dissolveRef.current = 0;
    setCameraOn(false);
    setActiveTags([]);
    setModelsState("IDLE");
  }, []);

  const connectCamera = useCallback(async () => {
    setErrorMsg(null);
    setConnecting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOn(true);
      setConnecting(false);
      // Wait a tick for video element to mount once cameraOn flips true
      requestAnimationFrame(async () => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        void loadVisionModels();
      });
    } catch {
      setConnecting(false);
      setCameraOn(false);
      setErrorMsg("Camera access was declined or no camera was found on this device.");
    }
  }, [loadVisionModels]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      handLandmarkerRef.current?.close?.();
      faceLandmarkerRef.current?.close?.();
      objectDetectorRef.current?.close?.();
    };
  }, []);

  // Live camera recognition + particle dissolve loop (ONLY runs when cameraOn is true)
  useEffect(() => {
    if (!cameraOn) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!sampleCanvasRef.current) {
      sampleCanvasRef.current = document.createElement("canvas");
      sampleCanvasRef.current.width = 160;
      sampleCanvasRef.current.height = 90;
    }

    let rafId = 0;
    let tick = 0;
    let lastObjects: DetectedObject[] = [];
    let glassesScore = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const sampleParticlesFromFrame = (
      video: HTMLVideoElement,
      w: number,
      h: number,
      faceBox?: { x: number; y: number; w: number; h: number }
    ) => {
      const sc = sampleCanvasRef.current!;
      const sctx = sc.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      sctx.save();
      sctx.translate(sc.width, 0);
      sctx.scale(-1, 1);
      sctx.drawImage(video, 0, 0, sc.width, sc.height);
      sctx.restore();
      const data = sctx.getImageData(0, 0, sc.width, sc.height).data;

      const list: Particle[] = [];
      const minX = faceBox ? Math.max(0, Math.floor((faceBox.x / w - 0.14) * sc.width)) : Math.floor(sc.width * 0.18);
      const maxX = faceBox ? Math.min(sc.width - 1, Math.ceil(((faceBox.x + faceBox.w) / w + 0.14) * sc.width)) : Math.floor(sc.width * 0.82);
      const minY = faceBox ? Math.max(0, Math.floor((faceBox.y / h - 0.12) * sc.height)) : Math.floor(sc.height * 0.08);
      const maxY = sc.height - 1;

      for (let sy = minY; sy < maxY; sy += 2) {
        for (let sx = minX; sx < maxX; sx += 2) {
          if (list.length > 780) break;
          const idx = (sy * sc.width + sx) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          if (r + g + b < 45) continue;
          const px = (sx / sc.width) * w;
          const py = (sy / sc.height) * h;
          const angle = Math.atan2(py - h * 0.45, px - w * 0.5) + (Math.random() - 0.5) * 1.4;
          const speed = 1.4 + Math.random() * 5.2;
          list.push({
            x: px,
            y: py,
            homeX: px,
            homeY: py,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.2,
            size: 2.2 + Math.random() * 2.8,
            color: `rgb(${r},${g},${b})`,
            alpha: 1,
          });
        }
      }
      particlesRef.current = list;
    };

    // Estimate glasses presence via horizontal frame/bridge contrast across the eye-bridge ROI
    const detectGlassesInROI = (
      video: HTMLVideoElement,
      leftEyeCx: number,
      rightEyeCx: number,
      eyeY: number
    ) => {
      const sc = sampleCanvasRef.current!;
      const sctx = sc.getContext("2d", { willReadFrequently: true });
      if (!sctx) return false;
      sctx.save();
      sctx.translate(sc.width, 0);
      sctx.scale(-1, 1);
      sctx.drawImage(video, 0, 0, sc.width, sc.height);
      sctx.restore();

      const bx0 = Math.max(2, Math.floor(Math.min(leftEyeCx, rightEyeCx) * sc.width));
      const bx1 = Math.min(sc.width - 3, Math.ceil(Math.max(leftEyeCx, rightEyeCx) * sc.width));
      const by = Math.max(4, Math.min(sc.height - 5, Math.floor(eyeY * sc.height)));
      if (bx1 - bx0 < 6) return false;

      const strip = sctx.getImageData(bx0, by - 3, bx1 - bx0, 7).data;
      const sw = bx1 - bx0;
      let verticalEdgeSum = 0;
      let samples = 0;
      // Check nose bridge center (middle 30% between eyes) for distinct glasses bridge edge
      const midStart = Math.floor(sw * 0.35);
      const midEnd = Math.ceil(sw * 0.65);
      for (let x = midStart; x < midEnd; x++) {
        const topIdx = (0 * sw + x) * 4;
        const midIdx = (3 * sw + x) * 4;
        const botIdx = (6 * sw + x) * 4;
        const lumTop = strip[topIdx] * 0.3 + strip[topIdx + 1] * 0.59 + strip[topIdx + 2] * 0.11;
        const lumMid = strip[midIdx] * 0.3 + strip[midIdx + 1] * 0.59 + strip[midIdx + 2] * 0.11;
        const lumBot = strip[botIdx] * 0.3 + strip[botIdx + 1] * 0.59 + strip[botIdx + 2] * 0.11;
        verticalEdgeSum += Math.abs(lumMid - (lumTop + lumBot) * 0.5);
        samples++;
      }
      const avgBridgeContrast = samples > 0 ? verticalEdgeSum / samples : 0;
      return avgBridgeContrast > 14.5;
    };

    const render = (now: number) => {
      tick++;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const video = videoRef.current;

      ctx.fillStyle = "#09090B";
      ctx.fillRect(0, 0, w, h);

      if (!video || video.readyState < 2 || video.videoWidth === 0) {
        rafId = requestAnimationFrame(render);
        return;
      }

      // Compute cover-fit mapping for mirrored video
      const vr = video.videoWidth / video.videoHeight;
      const cr = w / h;
      let dw = w;
      let dh = h;
      let dx = 0;
      let dy = 0;
      if (vr > cr) {
        dw = h * vr;
        dx = (w - dw) / 2;
      } else {
        dh = w / vr;
        dy = (h - dh) / 2;
      }

      const mapX = (nx: number) => dx + nx * dw;
      const mapY = (ny: number) => dy + ny * dh;

      // 1. Run MediaPipe identifiers
      const hands: { points: LandmarkPoint[]; side: string }[] = [];
      if (handLandmarkerRef.current) {
        try {
          const res = handLandmarkerRef.current.detectForVideo(video, now);
          if (res.landmarks) {
            res.landmarks.forEach((pts, i) => {
              const mirrored = pts.map((p) => ({ x: 1 - p.x, y: p.y, z: p.z }));
              const side = res.handednesses?.[i]?.[0]?.categoryName?.toUpperCase() || `HAND ${i + 1}`;
              hands.push({ points: mirrored, side });
            });
          }
        } catch {
          // ignore transient frame error
        }
      }

      let facePts: LandmarkPoint[] | null = null;
      if (faceLandmarkerRef.current) {
        try {
          const res = faceLandmarkerRef.current.detectForVideo(video, now);
          if (res.faceLandmarks?.[0]) {
            facePts = res.faceLandmarks[0].map((p) => ({ x: 1 - p.x, y: p.y, z: p.z }));
          }
        } catch {
          // ignore
        }
      }

      if (objectDetectorRef.current && tick % 6 === 0) {
        try {
          const res = objectDetectorRef.current.detectForVideo(video, now);
          lastObjects = res.detections || [];
        } catch {
          // ignore
        }
      }

      // 2. Detect DOUBLE PEACE SIGN (✌️✌️) -> DISAPPEAR INTO PARTICLES!
      const peaceHands = hands.filter((hh) => isPeaceSign(hh.points));
      const doublePeace = peaceHands.length >= 2;
      const anyPinch = hands.find((hh) => isPinch(hh.points));
      const anyPalm = hands.find((hh) => isOpenPalm(hh.points));
      const anyFist = hands.find((hh) => isFist(hh.points));

      let faceBox: { x: number; y: number; w: number; h: number } | undefined;
      if (facePts) {
        let minX = 1, maxX = 0, minY = 1, maxY = 0;
        for (const p of facePts) {
          if (p.x < minX) minX = p.x;
          if (p.x > maxX) maxX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.y > maxY) maxY = p.y;
        }
        faceBox = {
          x: mapX(minX),
          y: mapY(minY),
          w: (maxX - minX) * dw,
          h: (maxY - minY) * dh,
        };
      }

      if (doublePeace) {
        if (dissolveRef.current < 0.08 || particlesRef.current.length === 0) {
          sampleParticlesFromFrame(video, w, h, faceBox);
        }
        dissolveRef.current = Math.min(1, dissolveRef.current + 0.065);
        if (tick % 6 === 0) setGestureBanner("✌️✌️ DOUBLE PEACE → DISSOLVING INTO PARTICLES");
      } else {
        dissolveRef.current = Math.max(0, dissolveRef.current - 0.045);
        if (tick % 8 === 0) {
          if (anyPinch) setGestureBanner("PINCH → PRECISION CALLOUT LOCK");
          else if (anyFist) setGestureBanner("FIST → GRAVITY VORTEX");
          else if (anyPalm) setGestureBanner("OPEN PALM → PARTICLE SHOCKWAVE");
          else if (peaceHands.length === 1) setGestureBanner("ONE PEACE SIGN. HOLD UP BOTH ✌️✌️ TO DISAPPEAR");
          else setGestureBanner("LIVE IDENTIFIER ACTIVE · TRY DOUBLE PEACE ✌️✌️");
        }
      }

      // 3. Render Base Camera Feed (fades out into dark void as you dissolve into particles!)
      const videoAlpha = Math.max(0.06, 1 - dissolveRef.current * 0.94);

      if (modeRef.current === "mosaic" && dissolveRef.current < 0.5) {
        // macOS Window Mosaic Mode driven by real tracked face/eyes/mouth/hands
        ctx.fillStyle = "#B7B8BC";
        ctx.fillRect(0, 0, w, h);

        const rw = w * 0.45;
        const rh = h * 0.72;
        const rx = w * 0.52;
        const ry = h * 0.14;
        const barH = 20;

        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.22)";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = "#fff";
        ctx.fillRect(rx, ry, rw, rh);
        ctx.restore();
        drawMacTitlebar(ctx, rx, ry, rw, barH, true);

        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry + barH, rw, rh - barH);
        ctx.clip();
        ctx.translate(rx + rw, ry + barH);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, rw, rh - barH);
        ctx.restore();

        // Left side: 18 overlapping mini macOS crop windows anchored around your live face!
        const cx = facePts ? facePts[1].x : 0.5;
        const cy = facePts ? facePts[1].y : 0.48;
        const grid = [
          [-0.18, -0.18], [-0.06, -0.20], [0.06, -0.20], [0.18, -0.18],
          [-0.22, -0.05], [-0.09, -0.06], [0.04, -0.05], [0.17, -0.06],
          [-0.20, 0.08], [-0.07, 0.08], [0.06, 0.08], [0.19, 0.08],
          [-0.14, 0.20], [0.0, 0.21], [0.14, 0.20],
          [-0.06, 0.30], [0.06, 0.30],
        ];
        const clusterCx = w * 0.26;
        const clusterCy = h * 0.5;
        const scale = Math.min(w * 0.46, h * 0.8);

        grid.forEach(([ox, oy], idx) => {
          const tw = scale * 0.24;
          const th = scale * 0.28;
          const tBar = 13;
          const tx = clusterCx + ox * scale - tw / 2;
          const ty = clusterCy + oy * scale - th / 2;

          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.2)";
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 4;
          ctx.fillStyle = "#fff";
          ctx.fillRect(tx, ty, tw, th);
          ctx.restore();
          drawMacTitlebar(ctx, tx, ty, tw, tBar, false);

          const srcNormX = Math.max(0, Math.min(0.82, 1 - (cx + ox * 0.9) - 0.09));
          const srcNormY = Math.max(0, Math.min(0.8, cy + oy * 0.9 - 0.09));

          ctx.save();
          ctx.beginPath();
          ctx.rect(tx, ty + tBar, tw, th - tBar);
          ctx.clip();
          ctx.translate(tx + tw, ty + tBar);
          ctx.scale(-1, 1);
          ctx.drawImage(
            video,
            srcNormX * video.videoWidth,
            srcNormY * video.videoHeight,
            0.18 * video.videoWidth,
            0.22 * video.videoHeight,
            0,
            0,
            tw,
            th - tBar
          );
          ctx.restore();
          ctx.strokeStyle = "rgba(0,0,0,0.12)";
          ctx.strokeRect(tx, ty, tw, th);
          if (idx === 5) drawIdentifierBox(ctx, tx, ty, tw, th, "LEFT EYE", "#00F0FF");
          if (idx === 7) drawIdentifierBox(ctx, tx, ty, tw, th, "RIGHT EYE", "#00F0FF");
          if (idx === 13) drawIdentifierBox(ctx, tx, ty, tw, th, "MOUTH", "#FF1F8F");
        });
      } else {
        // Identifier Mode: crisp slightly-desaturated studio camera feed
        ctx.save();
        ctx.globalAlpha = videoAlpha;
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
        ctx.filter = "contrast(112%) saturate(92%)";
        ctx.drawImage(video, w - dx - dw, dy, dw, dh);
        ctx.restore();
        ctx.filter = "none";
      }

      // 4. Draw Particle Cloud when dissolving or re-assembling
      if (dissolveRef.current > 0.01 && particlesRef.current.length > 0) {
        const particles = particlesRef.current;
        const attractHand = anyFist?.points[9];
        const repelHand = anyPalm?.points[9];

        for (const p of particles) {
          if (doublePeace) {
            p.x += p.vx;
            p.y += p.vy;
            p.vx += (Math.sin(now * 0.003 + p.homeY * 0.04) * 0.14);
            p.vy += (Math.cos(now * 0.0025 + p.homeX * 0.04) * 0.12) - 0.04;
            p.vx *= 0.985;
            p.vy *= 0.985;
          } else {
            // Reform magnetically back to your body
            p.x += (p.homeX - p.x) * 0.14;
            p.y += (p.homeY - p.y) * 0.14;
          }

          if (attractHand) {
            const ax = mapX(attractHand.x);
            const ay = mapY(attractHand.y);
            p.vx += (ax - p.x) * 0.004;
            p.vy += (ay - p.y) * 0.004;
          }
          if (repelHand) {
            const rx = mapX(repelHand.x);
            const ry = mapY(repelHand.y);
            const d = Math.max(20, Math.hypot(p.x - rx, p.y - ry));
            if (d < 160) {
              p.vx += ((p.x - rx) / d) * 1.2;
              p.vy += ((p.y - ry) / d) * 1.2;
            }
          }

          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, dissolveRef.current * 1.25);
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }

      // 5. Draw Live Identifiers (Eyes, Glasses, Mouth, Each Finger, Detected Objects)
      const tagsFound: string[] = [];

      if (modeRef.current === "identifier" && dissolveRef.current < 0.75) {
        // Face, Eyes, Mouth, Glasses
        if (facePts && faceBox) {
          tagsFound.push("FACE");
          drawIdentifierBox(ctx, faceBox.x, faceBox.y, faceBox.w, faceBox.h, "FACE", "#FFFFFF");

          // Left eye (33..133, 159..145)
          const lEyeX = Math.min(facePts[33].x, facePts[133].x);
          const lEyeW = Math.abs(facePts[133].x - facePts[33].x);
          const lEyeY = Math.min(facePts[159].y, facePts[145].y);
          const lEyeH = Math.max(0.025, Math.abs(facePts[145].y - facePts[159].y) * 2.2);
          drawIdentifierBox(
            ctx,
            mapX(lEyeX) - 6,
            mapY(lEyeY) - 6,
            lEyeW * dw + 12,
            lEyeH * dh + 10,
            "LEFT EYE",
            "#00F0FF"
          );
          tagsFound.push("LEFT EYE");

          // Right eye (362..263, 386..374)
          const rEyeX = Math.min(facePts[362].x, facePts[263].x);
          const rEyeW = Math.abs(facePts[263].x - facePts[362].x);
          const rEyeY = Math.min(facePts[386].y, facePts[374].y);
          const rEyeH = Math.max(0.025, Math.abs(facePts[374].y - facePts[386].y) * 2.2);
          drawIdentifierBox(
            ctx,
            mapX(rEyeX) - 6,
            mapY(rEyeY) - 6,
            rEyeW * dw + 12,
            rEyeH * dh + 10,
            "RIGHT EYE",
            "#00F0FF"
          );
          tagsFound.push("RIGHT EYE");

          // Mouth (61..291, 13..14)
          const mX = Math.min(facePts[61].x, facePts[291].x);
          const mW = Math.abs(facePts[291].x - facePts[61].x);
          const mY = Math.min(facePts[13].y, facePts[14].y);
          const mH = Math.max(0.03, Math.abs(facePts[14].y - facePts[13].y) * 2.4);
          drawIdentifierBox(
            ctx,
            mapX(mX) - 6,
            mapY(mY) - 6,
            mW * dw + 12,
            mH * dh + 10,
            "MOUTH",
            "#FF1F8F"
          );

          // Glasses frame detection across eye bridge
          if (tick % 4 === 0) {
            const hasGlasses = detectGlassesInROI(
              video,
              lEyeX + lEyeW / 2,
              rEyeX + rEyeW / 2,
              (lEyeY + rEyeY) / 2
            );
            glassesScore = hasGlasses
              ? Math.min(1, glassesScore + 0.28)
              : Math.max(0, glassesScore - 0.14);
          }
          if (glassesScore > 0.45) {
            const gx = Math.min(mapX(lEyeX), mapX(rEyeX)) - 16;
            const gx2 = Math.max(mapX(lEyeX) + lEyeW * dw, mapX(rEyeX) + rEyeW * dw) + 16;
            const gy = Math.min(mapY(lEyeY), mapY(rEyeY)) - 18;
            const gh = Math.max(lEyeH, rEyeH) * dh + 32;
            drawIdentifierBox(ctx, gx, gy, gx2 - gx, gh, "GLASSES", "#F5FF00");
            tagsFound.push("GLASSES");
          }
        }

        // COCO Objects in frame (phone, cup, bottle, laptop, etc. skip generic "person")
        for (const obj of lastObjects) {
          const cat = obj.categories?.[0];
          const box = obj.boundingBox;
          if (!cat || !box || cat.categoryName.toLowerCase() === "person") continue;
          // Mirror bounding box X to match mirrored camera
          const mx = video.videoWidth - (box.originX + box.width);
          const ox = mapX(mx / video.videoWidth);
          const oy = mapY(box.originY / video.videoHeight);
          const ow = (box.width / video.videoWidth) * dw;
          const oh = (box.height / video.videoHeight) * dh;
          const label = `${cat.categoryName.toUpperCase()} ${Math.round(cat.score * 100)}%`;
          drawIdentifierBox(ctx, ox, oy, ow, oh, label, "#39FF14");
          tagsFound.push(cat.categoryName.toUpperCase());
        }

        // Hands + Individual Finger Identification (THUMB, INDEX, MIDDLE, RING, PINKY)
        for (const hand of hands) {
          const pts = hand.points;
          tagsFound.push(`${hand.side} HAND`);

          ctx.strokeStyle = "rgba(0, 240, 255, 0.72)";
          ctx.lineWidth = 1.5;
          for (const [a, b] of HAND_CONNECTIONS) {
            ctx.beginPath();
            ctx.moveTo(mapX(pts[a].x), mapY(pts[a].y));
            ctx.lineTo(mapX(pts[b].x), mapY(pts[b].y));
            ctx.stroke();
          }

          for (const finger of FINGER_TIPS) {
            const p = pts[finger.idx];
            const fx = mapX(p.x);
            const fy = mapY(p.y);

            ctx.fillStyle = finger.color;
            ctx.beginPath();
            ctx.arc(fx, fy, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = finger.color;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(fx - 8, fy - 8, 16, 16);

            ctx.font = "600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace";
            const tw = ctx.measureText(finger.name).width + 6;
            ctx.fillStyle = "rgba(8, 8, 12, 0.85)";
            ctx.fillRect(fx + 10, fy - 7, tw, 12);
            ctx.fillStyle = finger.color;
            ctx.fillText(finger.name, fx + 13, fy + 2);
          }

          // Pinch precision callout
          if (isPinch(pts)) {
            const px = mapX((pts[4].x + pts[8].x) * 0.5);
            const py = mapY((pts[4].y + pts[8].y) * 0.5);
            drawIdentifierBox(ctx, px - 28, py - 28, 56, 56, "PINCH LOCK", "#F5FF00");
          }
        }
      }

      if (tick % 12 === 0) {
        setActiveTags(Array.from(new Set(tagsFound)).slice(0, 6));
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [cameraOn]);

  return (
    <div className="td-lab-card mac-window">
      <div className="td-lab-header mac-window-bar">
        <div className="td-lab-title">
          <div className="mac-traffic" aria-hidden="true">
            <span style={{ background: "#FF5F57" }} />
            <span style={{ background: "#FEBC2E" }} />
            <span style={{ background: "#28C840" }} />
          </div>
          <span className={`td-live-dot ${cameraOn ? "" : "is-idle"}`} aria-hidden="true" />
          <h3>AI Powered Blob Tracker</h3>
          <span className="meta-label td-pill">
            {cameraOn ? "CAMERA LIVE" : "CAMERA REQUIRED"}
          </span>
        </div>

        <div className="td-lab-actions">
          {!cameraOn ? (
            <button
              type="button"
              onClick={connectCamera}
              disabled={!cameraSupported || connecting}
              className="td-cam-btn is-primary"
            >
              <Camera size={14} />
              <span>{connecting ? "Connecting…" : "Connect Camera to Open"}</span>
            </button>
          ) : (
            <button type="button" onClick={stopCamera} className="td-cam-btn">
              <CameraOff size={14} />
              <span>Close Camera</span>
            </button>
          )}
        </div>
      </div>

      {/* ONLY opens the live tracker viewport when the user actually connects a camera */}
      {!cameraOn ? (
        <div className="td-gate">
          <div className="td-gate-copy">
            <p className="td-gate-lead">
              Connect your webcam to open the live identifier. It recognizes <strong>glasses</strong>,{" "}
              <strong>eyes</strong>, <strong>mouth</strong>, <strong>every finger by name</strong>,
              and objects in frame.
            </p>
            <p className="meta-label td-gate-hint">
              Gesture trick: hold up a <strong>double peace sign (✌️✌️)</strong> to dissolve into
              particles.
            </p>
            {errorMsg && <p className="td-gate-error">{errorMsg}</p>}
            {!cameraSupported && (
              <p className="td-gate-error">No camera API detected in this browser.</p>
            )}
          </div>
          <div className="td-gate-chips meta-label">
            <span><Glasses size={12} className="inline mr-1" />Glasses &amp; Objects</span>
            <span><Eye size={12} className="inline mr-1" />Left / Right Eye</span>
            <span><Hand size={12} className="inline mr-1" />Thumb → Pinky ID</span>
            <span><Sparkles size={12} className="inline mr-1" />✌️✌️ → Particles</span>
          </div>
        </div>
      ) : (
        <>
          <div className="td-viewport">
            <video ref={videoRef} playsInline muted className="hidden" />
            <canvas
              ref={canvasRef}
              className="td-canvas"
              aria-label="Live camera identifier tracking glasses, eyes, fingers, objects, and double-peace particle dissolve"
            />

            <div className="td-hud-top">
              <span className="td-hud-badge">{modelsState}</span>
              <div className="flex flex-wrap gap-1.5">
                {activeTags.map((tag) => (
                  <span key={tag} className="td-hud-badge td-tag-hit">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="td-hud-bottom">
              <div className="td-gesture-pill">
                <Sparkles size={13} />
                <span>{gestureBanner}</span>
              </div>

              <div className="td-mode-pills" role="group" aria-label="Camera visual mode">
                <button
                  type="button"
                  onClick={() => setViewMode("identifier")}
                  aria-pressed={viewMode === "identifier"}
                  className={`td-mode-btn ${viewMode === "identifier" ? "is-active" : ""}`}
                >
                  Identifier + Particles
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("mosaic")}
                  aria-pressed={viewMode === "mosaic"}
                  className={`td-mode-btn ${viewMode === "mosaic" ? "is-active" : ""}`}
                >
                  Window Mosaic
                </button>
              </div>
            </div>
          </div>

          <div className="td-legend-grid">
            <div>
              <span className="meta-label">✌️✌️ Double Peace Sign</span>
              <p>You dissolve into real-color particles. Drop your hands to come back.</p>
            </div>
            <div>
              <span className="meta-label">Live Identifiers</span>
              <p>Tags glasses, left/right eye, mouth, objects, and thumb through pinky</p>
            </div>
            <div>
              <span className="meta-label">Pinch · Palm · Fist</span>
              <p>Pinch locks callout · Palm pushes particles · Fist pulls them in</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
