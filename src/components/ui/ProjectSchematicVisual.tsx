import { ProjectItem } from '../../types/portfolio';

export default function ProjectSchematicVisual({
  visualType,
  number,
}: {
  visualType: ProjectItem['visualType'];
  number: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#07070F]">
      {/* Subtle blueprint grid */}
      <div className="cyber-grid-bg absolute inset-0 opacity-65" />
      <div className="scanline-overlay pointer-events-none absolute inset-0" />

      {/* Top HUD Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#050505]/70 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
        <span>PRJ // {number}</span>
        <span className="text-[#00F5FF]">SYS.SCHEMATIC</span>
      </div>

      {/* Bespoke SVG Architectural Visuals per project */}
      <div className="relative z-10 flex h-[calc(100%-33px)] w-full items-center justify-center p-5">
        {visualType === 'clientflow' && (
          <svg
            viewBox="0 0 420 210"
            className="h-full w-full"
            fill="none"
            role="img"
            aria-label="ClientFlow relational project workflow diagram"
          >
            {/* Kanban & Client relational architecture */}
            <rect x="20" y="24" width="108" height="160" stroke="#00F5FF" strokeOpacity="0.45" fill="#0A0A12" />
            <text x="32" y="44" fill="#00F5FF" fontSize="9" fontFamily="monospace">CLIENTS_DB</text>
            <rect x="32" y="56" width="84" height="22" stroke="#00F5FF" strokeOpacity="0.3" fill="#101827" />
            <rect x="32" y="86" width="84" height="22" stroke="#8B5CF6" strokeOpacity="0.5" fill="#131129" />
            <rect x="32" y="116" width="84" height="22" stroke="#00F5FF" strokeOpacity="0.3" fill="#101827" />

            <path d="M128 97 H172" stroke="#00F5FF" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="172" cy="97" r="4" fill="#00F5FF" />

            <rect x="176" y="18" width="224" height="172" stroke="#8B5CF6" strokeOpacity="0.5" fill="#0A0A12" />
            <text x="190" y="38" fill="#F5F5F5" fontSize="9" fontFamily="monospace">PROJECT_PIPELINE // MARIA_DB</text>
            <line x1="176" y1="48" x2="400" y2="48" stroke="#ffffff" strokeOpacity="0.1" />

            {/* Workflow columns */}
            <rect x="190" y="60" width="60" height="114" stroke="#00F5FF" strokeOpacity="0.28" fill="#080D1A" />
            <rect x="196" y="70" width="48" height="18" fill="#00F5FF" fillOpacity="0.18" stroke="#00F5FF" />
            <rect x="196" y="95" width="48" height="18" fill="#00F5FF" fillOpacity="0.08" />

            <rect x="258" y="60" width="60" height="114" stroke="#8B5CF6" strokeOpacity="0.35" fill="#0D0A1C" />
            <rect x="264" y="70" width="48" height="26" fill="#8B5CF6" fillOpacity="0.24" stroke="#8B5CF6" />
            <rect x="264" y="103" width="48" height="18" fill="#8B5CF6" fillOpacity="0.1" />

            <rect x="326" y="60" width="60" height="114" stroke="#2563EB" strokeOpacity="0.4" fill="#081024" />
            <rect x="332" y="70" width="48" height="18" fill="#2563EB" fillOpacity="0.28" stroke="#2563EB" />
          </svg>
        )}

        {visualType === 'kickmatch' && (
          <svg
            viewBox="0 0 420 210"
            className="h-full w-full"
            fill="none"
            role="img"
            aria-label="KickMatch futsal pitch matchmaking tactical diagram"
          >
            {/* Futsal tactical pitch + matchmaking nodes */}
            <rect x="46" y="20" width="328" height="170" stroke="#8B5CF6" strokeOpacity="0.55" fill="#0A0A12" />
            <line x1="210" y1="20" x2="210" y2="190" stroke="#8B5CF6" strokeOpacity="0.35" />
            <circle cx="210" cy="105" r="34" stroke="#00F5FF" strokeOpacity="0.6" strokeWidth="1.4" />
            <circle cx="210" cy="105" r="4" fill="#00F5FF" />
            <rect x="46" y="65" width="42" height="80" stroke="#8B5CF6" strokeOpacity="0.4" />
            <rect x="332" y="65" width="42" height="80" stroke="#00F5FF" strokeOpacity="0.4" />

            {/* Team A & Team B matchmaking telemetry vectors */}
            <line x1="118" y1="64" x2="210" y2="105" stroke="#8B5CF6" strokeDasharray="4 3" />
            <line x1="128" y1="146" x2="210" y2="105" stroke="#8B5CF6" strokeDasharray="4 3" />
            <line x1="302" y1="64" x2="210" y2="105" stroke="#00F5FF" strokeDasharray="4 3" />
            <line x1="292" y1="146" x2="210" y2="105" stroke="#00F5FF" strokeDasharray="4 3" />

            <circle cx="118" cy="64" r="7" fill="#8B5CF6" />
            <circle cx="128" cy="146" r="7" fill="#8B5CF6" />
            <circle cx="302" cy="64" r="7" fill="#00F5FF" />
            <circle cx="292" cy="146" r="7" fill="#00F5FF" />
            <text x="60" y="36" fill="#8B5CF6" fontSize="9" fontFamily="monospace">SQUAD_ALPHA</text>
            <text x="292" y="36" fill="#00F5FF" fontSize="9" fontFamily="monospace">SQUAD_BETA</text>
          </svg>
        )}

        {visualType === 'aiclipper' && (
          <svg
            viewBox="0 0 420 210"
            className="h-full w-full"
            fill="none"
            role="img"
            aria-label="AI Clipper audio waveform and Whisper video timeline diagram"
          >
            <rect x="24" y="22" width="372" height="166" stroke="#00F5FF" strokeOpacity="0.4" fill="#0A0A12" />
            <text x="38" y="42" fill="#00F5FF" fontSize="9" fontFamily="monospace">FFMPEG // WHISPER_SEGMENT_DETECTOR</text>

            {/* AI Highlight Clip Selection Window */}
            <rect
              x="142"
              y="54"
              width="136"
              height="92"
              fill="#00F5FF"
              fillOpacity="0.09"
              stroke="#00F5FF"
              strokeWidth="1.5"
            />
            <text x="150" y="68" fill="#00F5FF" fontSize="8" fontFamily="monospace">CLIP_01 [HIGHLIGHT]</text>

            {/* Audio waveform bars */}
            {[
              18, 28, 16, 36, 22, 40, 62, 48, 70, 54, 66, 44, 58, 38, 20, 30, 24, 16, 26,
            ].map((h, i) => {
              const x = 44 + i * 18;
              const inClip = x >= 142 && x <= 272;
              return (
                <rect
                  key={i}
                  x={x}
                  y={104 - h / 2}
                  width="8"
                  height={h}
                  fill={inClip ? '#00F5FF' : '#8B5CF6'}
                  fillOpacity={inClip ? '0.9' : '0.38'}
                />
              );
            })}

            {/* Transcript track */}
            <rect x="38" y="156" width="344" height="18" fill="#121324" stroke="#8B5CF6" strokeOpacity="0.4" />
            <rect x="142" y="156" width="136" height="18" fill="#8B5CF6" fillOpacity="0.35" />
          </svg>
        )}

        {visualType === 'weather' && (
          <svg
            viewBox="0 0 420 210"
            className="h-full w-full"
            fill="none"
            role="img"
            aria-label="Weather telemetry atmospheric radar interface diagram"
          >
            <circle cx="135" cy="105" r="68" stroke="#2563EB" strokeOpacity="0.55" fill="#0A0A12" />
            <circle cx="135" cy="105" r="46" stroke="#00F5FF" strokeOpacity="0.35" strokeDasharray="4 4" />
            <circle cx="135" cy="105" r="22" stroke="#00F5FF" strokeOpacity="0.6" />
            <line x1="135" y1="37" x2="135" y2="173" stroke="#2563EB" strokeOpacity="0.3" />
            <line x1="67" y1="105" x2="203" y2="105" stroke="#2563EB" strokeOpacity="0.3" />
            <line x1="135" y1="105" x2="182" y2="68" stroke="#00F5FF" strokeWidth="2" />
            <circle cx="166" cy="81" r="4" fill="#00F5FF" />

            {/* Telemetry readout cards */}
            <rect x="230" y="36" width="160" height="40" stroke="#00F5FF" strokeOpacity="0.4" fill="#0A0A12" />
            <text x="242" y="54" fill="#00F5FF" fontSize="8" fontFamily="monospace">ATMOS // TELEMETRY</text>
            <rect x="242" y="62" width="96" height="5" fill="#00F5FF" fillOpacity="0.5" />

            <rect x="230" y="88" width="160" height="40" stroke="#2563EB" strokeOpacity="0.5" fill="#0A0A12" />
            <text x="242" y="106" fill="#93C5FD" fontSize="8" fontFamily="monospace">FORECAST // STREAM</text>
            <polyline
              points="242,120 268,112 296,117 325,106 365,110"
              stroke="#00F5FF"
              strokeWidth="1.6"
              fill="none"
            />

            <rect x="230" y="140" width="160" height="34" stroke="#8B5CF6" strokeOpacity="0.4" fill="#0A0A12" />
            <text x="242" y="160" fill="#C4B5FD" fontSize="8" fontFamily="monospace">STATION // READY</text>
          </svg>
        )}

        {visualType === 'ecommerce' && (
          <svg
            viewBox="0 0 420 210"
            className="h-full w-full"
            fill="none"
            role="img"
            aria-label="E-Commerce modular storefront and checkout architecture diagram"
          >
            <rect x="24" y="22" width="240" height="166" stroke="#8B5CF6" strokeOpacity="0.45" fill="#0A0A12" />
            <text x="36" y="40" fill="#C4B5FD" fontSize="9" fontFamily="monospace">STOREFRONT // CATALOG_GRID</text>

            {/* Product modular tiles */}
            {[0, 1, 2].map((col) => (
              <g key={col}>
                <rect
                  x={36 + col * 74}
                  y="52"
                  width="64"
                  height="56"
                  stroke="#00F5FF"
                  strokeOpacity="0.35"
                  fill="#0F1322"
                />
                <rect
                  x={44 + col * 74}
                  y="62"
                  width="48"
                  height="24"
                  fill="#8B5CF6"
                  fillOpacity="0.22"
                />
                <rect x={44 + col * 74} y="94" width="32" height="5" fill="#00F5FF" fillOpacity="0.6" />
              </g>
            ))}

            <rect x="36" y="120" width="212" height="54" stroke="#2563EB" strokeOpacity="0.4" fill="#0B1020" />
            <text x="46" y="138" fill="#00F5FF" fontSize="8" fontFamily="monospace">INVENTORY_SYNC // CART_STATE</text>
            <rect x="46" y="148" width="140" height="8" fill="#00F5FF" fillOpacity="0.3" />

            {/* Checkout Flow Node */}
            <path d="M264 105 H288" stroke="#00F5FF" strokeWidth="1.5" />
            <rect x="288" y="44" width="108" height="122" stroke="#00F5FF" strokeOpacity="0.55" fill="#0A0A12" />
            <text x="300" y="64" fill="#00F5FF" fontSize="8" fontFamily="monospace">ORDER_FLOW</text>
            <rect x="300" y="76" width="84" height="18" fill="#00F5FF" fillOpacity="0.16" stroke="#00F5FF" />
            <rect x="300" y="102" width="84" height="18" fill="#8B5CF6" fillOpacity="0.16" stroke="#8B5CF6" />
            <rect x="300" y="132" width="84" height="22" fill="#00F5FF" fillOpacity="0.3" />
          </svg>
        )}
      </div>
    </div>
  );
}
