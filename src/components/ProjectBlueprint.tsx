"use client";

import type { Project } from "@/data/portfolio";

interface ProjectBlueprintProps {
  type: Project["diagramType"];
}

export function ProjectBlueprint({ type }: ProjectBlueprintProps) {
  return (
    <div className="relative w-full border border-[#111110]/14 bg-[#f5f4f0] p-5 sm:p-6 overflow-hidden">
      {/* Subtle architectural corner registration marks */}
      <div className="flex items-center justify-between pb-4 mb-4 hairline-b meta-label !text-[10px] text-[#8b887f]">
        <span>SYSTEM SCHEMATIC</span>
        <span>SPEC // {type.toUpperCase()}</span>
      </div>

      {type === "muse" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="MUSE cross-surface synchronization diagram"
        >
          {/* Chrome Extension Node */}
          <rect x="14" y="24" width="114" height="58" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="24" y="45" fontSize="8.5" fontFamily="monospace" fill="#8b887f">01 / CAPTURE</text>
          <text x="24" y="64" fontSize="12" fontWeight="500" fill="currentColor">Chrome Ext.</text>

          {/* iOS Companion Node */}
          <rect x="14" y="108" width="114" height="58" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="24" y="129" fontSize="8.5" fontFamily="monospace" fill="#8b887f">02 / MOBILE</text>
          <text x="24" y="148" fontSize="12" fontWeight="500" fill="currentColor">iOS Companion</text>

          {/* Sync Lines */}
          <path d="M128 53 H166 V95 H182" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M128 137 H166 V95" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="166" cy="95" r="3" fill="#d9381e" />

          {/* Supabase Realtime Core */}
          <rect x="182" y="62" width="102" height="66" fill="#111110" />
          <text x="193" y="85" fontSize="8" fontFamily="monospace" fill="#d9381e">SYNC LAYER</text>
          <text x="193" y="104" fontSize="11.5" fontWeight="500" fill="#f5f4f0">Supabase</text>
          <text x="193" y="118" fontSize="8.5" fontFamily="monospace" fill="#9a978e">REALTIME + RLS</text>

          {/* Output to Web Canvas */}
          <line x1="284" y1="95" x2="308" y2="95" stroke="currentColor" strokeWidth="1" />
          <polygon points="308,92 314,95 308,98" fill="currentColor" />

          <rect x="314" y="34" width="92" height="122" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="323" y="53" fontSize="8" fontFamily="monospace" fill="#8b887f">MUSE BOARD</text>
          <rect x="323" y="63" width="34" height="36" fill="#eceae3" stroke="currentColor" strokeWidth="0.7" />
          <rect x="363" y="63" width="34" height="22" fill="#d9381e" fillOpacity="0.16" stroke="#d9381e" strokeWidth="0.7" />
          <rect x="363" y="91" width="34" height="52" fill="#eceae3" stroke="currentColor" strokeWidth="0.7" />
          <rect x="323" y="105" width="34" height="38" fill="#111110" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.7" />
        </svg>
      )}

      {type === "airkeys" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="AirKeys hand tracking to audio pipeline diagram"
        >
          {/* Optical Input Frame */}
          <rect x="14" y="26" width="112" height="138" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="24" y="45" fontSize="8" fontFamily="monospace" fill="#8b887f">OPTICAL / 21-PT</text>
          {/* Abstract Hand Landmarks */}
          <g stroke="currentColor" strokeWidth="0.9" fill="none">
            <path d="M52 140 L52 92 L42 68" />
            <path d="M52 102 L64 62" />
            <path d="M64 102 L78 65" />
            <path d="M74 108 L92 78" />
            <path d="M52 126 L98 118" />
          </g>
          {[
            [42, 68],
            [64, 62],
            [78, 65],
            [92, 78],
            [98, 118],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.6" fill={idx === 1 ? "#d9381e" : "#111110"} />
          ))}

          {/* Signal Flow */}
          <line x1="126" y1="95" x2="158" y2="95" stroke="currentColor" strokeWidth="1" />
          <polygon points="158,92 164,95 158,98" fill="currentColor" />

          {/* Spatial Key Matrix */}
          <rect x="164" y="42" width="116" height="106" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="174" y="61" fontSize="8" fontFamily="monospace" fill="#8b887f">SPATIAL KEYS</text>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect
              key={k}
              x={174 + k * 16}
              y={74}
              width="14"
              height="60"
              fill={k === 2 ? "#d9381e" : "#eceae3"}
              fillOpacity={k === 2 ? 0.85 : 1}
              stroke="currentColor"
              strokeWidth="0.7"
            />
          ))}

          {/* OSC Output */}
          <line x1="280" y1="95" x2="312" y2="95" stroke="currentColor" strokeWidth="1" />
          <polygon points="312,92 318,95 312,98" fill="currentColor" />

          <rect x="318" y="34" width="88" height="54" fill="#111110" />
          <text x="328" y="55" fontSize="8" fontFamily="monospace" fill="#d9381e">SYNTH</text>
          <text x="328" y="73" fontSize="11" fill="#f5f4f0">MIDI Audio</text>

          <rect x="318" y="102" width="88" height="54" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="328" y="123" fontSize="8" fontFamily="monospace" fill="#8b887f">VISUALS</text>
          <text x="328" y="141" fontSize="10.5" fill="currentColor">TouchDesigner</text>
        </svg>
      )}

      {type === "bonbon" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="BonBon multi-agent debate architecture"
        >
          {[
            { y: 20, label: "AGENT A", name: "Stat Quant", accent: false },
            { y: 74, label: "AGENT B", name: "Matchup Bear", accent: true },
            { y: 128, label: "AGENT C", name: "Market Odds", accent: false },
          ].map((agent) => (
            <g key={agent.label}>
              <rect
                x="14"
                y={agent.y}
                width="118"
                height="42"
                fill="#faf9f6"
                stroke={agent.accent ? "#d9381e" : "currentColor"}
                strokeWidth="1"
              />
              <text x="24" y={agent.y + 16} fontSize="7.5" fontFamily="monospace" fill={agent.accent ? "#d9381e" : "#8b887f"}>
                {agent.label}
              </text>
              <text x="24" y={agent.y + 32} fontSize="11" fontWeight="500" fill="currentColor">
                {agent.name}
              </text>
              <line x1="132" y1={agent.y + 21} x2="184" y2="95" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
            </g>
          ))}

          {/* Debate Arbiter */}
          <rect x="184" y="55" width="106" height="80" fill="#111110" />
          <text x="195" y="77" fontSize="8" fontFamily="monospace" fill="#d9381e">DEBATE ARBITER</text>
          <text x="195" y="98" fontSize="11.5" fill="#f5f4f0">Consensus</text>
          <text x="195" y="116" fontSize="8.5" fontFamily="monospace" fill="#9a978e">EV / EDGE SCORE</text>

          <line x1="290" y1="95" x2="320" y2="95" stroke="currentColor" strokeWidth="1" />
          <polygon points="320,92 326,95 320,98" fill="currentColor" />

          <rect x="326" y="48" width="80" height="94" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="335" y="68" fontSize="8" fontFamily="monospace" fill="#8b887f">SIGNAL</text>
          <text x="335" y="102" fontSize="20" fontWeight="600" fill="#d9381e">+4.8%</text>
          <text x="335" y="124" fontSize="8" fontFamily="monospace" fill="#5c5a54">CALIBRATED</text>
        </svg>
      )}

      {type === "daemon" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="Market Daemon continuous execution signal chart"
        >
          {/* Grid lines */}
          {[35, 75, 115, 155].map((y) => (
            <line key={y} x1="16" y1={y} x2="404" y2={y} stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
          ))}
          {/* Price curve */}
          <path
            d="M16 135 L58 122 L92 128 L134 94 L172 104 L216 68 L254 82 L296 48 L342 62 L396 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Execution trigger markers */}
          <circle cx="134" cy="94" r="4" fill="#d9381e" />
          <line x1="134" y1="94" x2="134" y2="164" stroke="#d9381e" strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="140" y="152" fontSize="8" fontFamily="monospace" fill="#d9381e">EXEC // LONG</text>

          <circle cx="296" cy="48" r="4" fill="#111110" />
          <line x1="296" y1="48" x2="296" y2="164" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="302" y="152" fontSize="8" fontFamily="monospace" fill="#5c5a54">REBALANCE</text>

          <text x="16" y="24" fontSize="8.5" fontFamily="monospace" fill="#8b887f">24/7 DAEMON LOOP · PAPER EXECUTION</text>
        </svg>
      )}

      {type === "wiki" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="CMPUT 404 Django wiki architecture diagram"
        >
          <rect x="20" y="28" width="160" height="134" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <text x="32" y="48" fontSize="8" fontFamily="monospace" fill="#8b887f">MARKDOWN EDITOR</text>
          <line x1="32" y1="64" x2="146" y2="64" stroke="currentColor" strokeWidth="1.5" />
          <line x1="32" y1="80" x2="160" y2="80" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="32" y1="94" x2="138" y2="94" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="32" y="114" width="54" height="20" fill="#d9381e" fillOpacity="0.14" stroke="#d9381e" strokeWidth="0.8" />
          <text x="41" y="127" fontSize="8" fontFamily="monospace" fill="#d9381e">RENDER</text>

          <line x1="180" y1="95" x2="232" y2="95" stroke="currentColor" strokeWidth="1" />
          <polygon points="232,92 238,95 232,98" fill="currentColor" />

          <rect x="238" y="28" width="162" height="134" fill="#111110" />
          <text x="252" y="50" fontSize="8" fontFamily="monospace" fill="#d9381e">DJANGO ORM + SOCIAL</text>
          <text x="252" y="76" fontSize="12" fill="#f5f4f0">Versioned Articles</text>
          <text x="252" y="102" fontSize="10" fontFamily="monospace" fill="#9a978e">→ Auth & Profiles</text>
          <text x="252" y="122" fontSize="10" fontFamily="monospace" fill="#9a978e">→ Emoji Reactions</text>
          <text x="252" y="142" fontSize="10" fontFamily="monospace" fill="#9a978e">→ Collaborative Revisions</text>
        </svg>
      )}

      {type === "treehacks" && (
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto text-[#111110]"
          role="img"
          aria-label="TreeHacks 2027 Stanford hackathon pass"
        >
          <rect x="18" y="24" width="384" height="142" fill="#faf9f6" stroke="currentColor" strokeWidth="1" />
          <line x1="278" y1="24" x2="278" y2="166" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1" />
          <text x="36" y="50" fontSize="8.5" fontFamily="monospace" fill="#d9381e">DISPATCH // STANFORD, CA</text>
          <text x="36" y="92" fontSize="28" fontWeight="600" letterSpacing="-1" fill="currentColor">TREEHACKS</text>
          <text x="36" y="116" fontSize="11" fontFamily="monospace" fill="#5c5a54">36H SPRINT · AI × FULL-STACK</text>
          <text x="36" y="146" fontSize="8.5" fontFamily="monospace" fill="#8b887f">STATUS: INCOMING COHORT</text>

          <text x="298" y="64" fontSize="8" fontFamily="monospace" fill="#8b887f">YEAR</text>
          <text x="298" y="100" fontSize="28" fontWeight="600" fill="#d9381e">2027</text>
          <text x="298" y="144" fontSize="8" fontFamily="monospace" fill="#5c5a54">37.4275° N</text>
        </svg>
      )}
    </div>
  );
}
