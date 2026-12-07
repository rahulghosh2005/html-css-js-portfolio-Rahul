"use client";

interface WavFileIconProps {
  filename?: string;
  playing?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Clean macOS Finder blank document icon (matching Apple's untitled file aesthetic)
 * with subtle WAV mark & crisp Finder filename label.
 */
export function WavFileIcon({
  filename = "Vexxed.wav",
  playing = false,
  size = "md",
}: WavFileIconProps) {
  const dims =
    size === "sm"
      ? { w: 42, h: 52 }
      : size === "lg"
        ? { w: 108, h: 134 }
        : { w: 80, h: 100 };

  return (
    <span className={`inline-flex flex-col items-center select-none ${playing ? "wav-icon-playing" : ""}`}>
      <svg
        width={dims.w}
        height={dims.h}
        viewBox="0 0 100 124"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="drop-shadow-[0_6px_14px_rgba(17,17,16,0.14)]"
      >
        <defs>
          <linearGradient id="finderSheet" x1="12" y1="4" x2="88" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5F5F7" />
          </linearGradient>
          <linearGradient id="finderFold" x1="67" y1="5" x2="90" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E4E7" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Minimal Apple Finder blank white page */}
        <path
          d="M14 5 H67 L90 28 V115 C90 117.2 88.2 119 86 119 H14 C11.8 119 10 117.2 10 115 V9 C10 6.8 11.8 5 14 5 Z"
          fill="url(#finderSheet)"
          stroke="#D4D4D8"
          strokeWidth="1.2"
        />

        {/* Folded corner */}
        <path
          d="M67 5 V24 C67 26.2 68.8 28 71 28 H90 L67 5 Z"
          fill="url(#finderFold)"
          stroke="#D4D4D8"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Whisper-light blank audio glyph (lights up when playing) */}
        <g stroke={playing ? "#1C44F5" : "#C7C7CC"} strokeWidth="2.1" strokeLinecap="round">
          <line x1="34" y1="64" x2="34" y2="70" />
          <line x1="42" y1="55" x2="42" y2="79" />
          <line x1="50" y1="48" x2="50" y2="86" />
          <line x1="58" y1="57" x2="58" y2="77" />
          <line x1="66" y1="63" x2="66" y2="71" />
        </g>

        <text
          x="50"
          y="108"
          textAnchor="middle"
          fontSize="8.5"
          fontFamily="ui-sans-serif, -apple-system, BlinkMacSystemFont, sans-serif"
          fontWeight="600"
          letterSpacing="0.09em"
          fill={playing ? "#1C44F5" : "#A1A1AA"}
        >
          WAV
        </text>
      </svg>
      {filename && (
        <span className="mt-2 px-1.5 py-0.5 rounded-[4px] text-[11px] leading-tight text-[#111110] font-medium bg-white/85">
          {filename}
        </span>
      )}
    </span>
  );
}
