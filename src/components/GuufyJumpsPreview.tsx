"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Gamepad2 } from "lucide-react";
import { SITE } from "@/data/portfolio";

interface Platform {
  x: number;
  y: number;
  w: number;
  color: string;
}

export function GuufyJumpsPreview({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetXRef = useRef<number | null>(null);
  const [score, setScore] = useState(0);
  const [userControl, setUserControl] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const w = 480;
    const h = 300;
    canvas.width = w;
    canvas.height = h;

    let player = { x: w * 0.5, y: h - 70, vx: 0, vy: -7.6, r: 13 };
    let maxScore = 0;
    const palette = ["#111110", "#1C44F5", "#FF1F8F", "#39FF14"];

    const platforms: Platform[] = Array.from({ length: 8 }, (_, i) => ({
      x: 40 + ((i * 113) % (w - 130)),
      y: h - 28 - i * 38,
      w: 76,
      color: palette[i % palette.length],
    }));
    platforms[0] = { x: w * 0.5 - 45, y: h - 26, w: 90, color: "#111110" };

    const tick = () => {
      // Auto-steer gently toward the next reachable platform unless user moves pointer
      if (targetXRef.current !== null) {
        player.vx += (targetXRef.current - player.x) * 0.032;
        player.vx *= 0.8;
      } else {
        const below = platforms
          .filter((p) => p.y >= player.y && p.y <= player.y + 130)
          .sort((a, b) => a.y - b.y)[0];
        if (below) {
          const aim = below.x + below.w * 0.5;
          player.vx += (aim - player.x) * 0.018;
          player.vx *= 0.86;
        }
      }

      player.vy += 0.28;
      player.x += player.vx;
      player.y += player.vy;

      // Wrap edges
      if (player.x < -12) player.x = w + 12;
      if (player.x > w + 12) player.x = -12;

      // Platform bounce when falling
      if (player.vy > 0) {
        for (const p of platforms) {
          if (
            player.x + player.r * 0.65 > p.x &&
            player.x - player.r * 0.65 < p.x + p.w &&
            player.y + player.r >= p.y &&
            player.y + player.r <= p.y + 13
          ) {
            player.vy = -8.4;
            maxScore += 10;
            setScore(maxScore);
          }
        }
      }

      // Camera scroll upward
      if (player.y < h * 0.42) {
        const shift = h * 0.42 - player.y;
        player.y = h * 0.42;
        for (const p of platforms) {
          p.y += shift;
          if (p.y > h + 10) {
            p.y = -12;
            p.x = 26 + Math.random() * (w - 110);
          }
        }
      }

      // Reset cleanly if fallen
      if (player.y > h + 30) {
        player = { x: w * 0.5, y: h - 70, vx: 0, vy: -8.2, r: 13 };
        platforms[0] = { x: w * 0.5 - 45, y: h - 26, w: 90, color: "#111110" };
        maxScore = 0;
        setScore(0);
      }

      // Draw crisp editorial sky + notebook dot grid
      ctx.fillStyle = "#F7FBFF";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(17, 17, 16, 0.08)";
      for (let gx = 16; gx < w; gx += 24) {
        for (let gy = 16; gy < h; gy += 24) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Subtle Yuunme watermark
      ctx.fillStyle = "rgba(17, 17, 16, 0.05)";
      ctx.font = "700 44px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("GUUFY JUMPS", w / 2, h / 2 + 12);

      // Draw platforms
      for (const p of platforms) {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.w, 8);
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.fillRect(p.x + 4, p.y + 1.5, p.w - 8, 2);
      }

      // Draw stylized Yuunme cat-jumper sprite
      const px = player.x;
      const py = player.y;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(player.vx * 0.04);

      // Ears
      ctx.fillStyle = "#111110";
      ctx.beginPath();
      ctx.moveTo(-11, -8);
      ctx.lineTo(-14, -20);
      ctx.lineTo(-3, -12);
      ctx.moveTo(11, -8);
      ctx.lineTo(14, -20);
      ctx.lineTo(3, -12);
      ctx.fill();

      // Head body
      ctx.fillStyle = "#F5F1E3";
      ctx.strokeStyle = "#111110";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, player.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eyes + grin
      ctx.fillStyle = "#111110";
      ctx.beginPath();
      ctx.arc(-4.5, -2, 2, 0, Math.PI * 2);
      ctx.arc(4.5, -2, 2, 0, Math.PI * 2);
      ctx.fill();

      // Pink ear bow accent (homage to Tokyo poster!)
      ctx.fillStyle = "#FF2A9D";
      ctx.beginPath();
      ctx.ellipse(9, -11, 5, 2.6, 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="guufy-live-shell"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        targetXRef.current = ((e.clientX - rect.left) / rect.width) * 480;
        if (!userControl) setUserControl(true);
      }}
      onPointerLeave={() => {
        targetXRef.current = null;
        setUserControl(false);
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="Playable Guufy Jumps mini arcade preview"
      />
      <div className="guufy-live-hud">
        <span className="guufy-score-pill">
          SCORE {String(score).padStart(4, "0")} · {userControl ? "YOU" : "AUTO"}
        </span>
        {!compact && (
          <a
            href={SITE.yuunmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="guufy-launch-pill"
          >
            <Gamepad2 size={13} />
            <span>Play full app on yuunme.com</span>
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </div>
  );
}
