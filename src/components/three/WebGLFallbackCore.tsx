export default function WebGLFallbackCore({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'h-48 w-48' : 'h-72 w-72 sm:h-96 sm:w-96'
        }`}
      >
        {/* Ambient radial core aura */}
        <div
          className="absolute inset-4 rounded-full opacity-35 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0,245,255,0.45) 0%, rgba(139,92,246,0.28) 55%, transparent 75%)',
          }}
        />
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="160"
            cy="160"
            r="132"
            stroke="#00F5FF"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="116"
            ry="52"
            transform="rotate(-28 160 160)"
            stroke="#00F5FF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="116"
            ry="52"
            transform="rotate(34 160 160)"
            stroke="#8B5CF6"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <polygon
            points="160,72 236,116 236,204 160,248 84,204 84,116"
            fill="#0A0A12"
            stroke="#00F5FF"
            strokeWidth="1.8"
          />
          <polygon
            points="160,96 214,128 214,192 160,224 106,192 106,128"
            fill="#111629"
            stroke="#8B5CF6"
            strokeWidth="1.4"
          />
          <circle cx="160" cy="160" r="24" fill="#00F5FF" fillOpacity="0.2" stroke="#00F5FF" />
          <circle cx="160" cy="160" r="8" fill="#00F5FF" />
        </svg>
      </div>
    </div>
  );
}
