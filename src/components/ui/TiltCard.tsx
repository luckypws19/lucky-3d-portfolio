import React, { useRef, useState } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'cyan' | 'purple' | 'blue';
  reducedMotion?: boolean;
  maxTilt?: number;
}

const ACCENT_STYLES = {
  cyan: {
    borderHover: 'hover:border-[#00F5FF]/55',
    cornerColor: 'border-[#00F5FF]',
    glowColor: 'rgba(0, 245, 255, 0.14)',
  },
  purple: {
    borderHover: 'hover:border-[#8B5CF6]/55',
    cornerColor: 'border-[#8B5CF6]',
    glowColor: 'rgba(139, 92, 246, 0.16)',
  },
  blue: {
    borderHover: 'hover:border-[#2563EB]/65',
    cornerColor: 'border-[#2563EB]',
    glowColor: 'rgba(37, 99, 235, 0.18)',
  },
};

export default function TiltCard({
  children,
  className = '',
  accent = 'cyan',
  reducedMotion = false,
  maxTilt = 7,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg)');
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50, active: false });

  const styles = ACCENT_STYLES[accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - relY) * maxTilt * 2;

    setTransformStyle(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`
    );
    setSpotPos({ x: relX * 100, y: relY * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)');
    setSpotPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: reducedMotion ? undefined : transformStyle,
        transition: spotPos.active
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease',
      }}
      className={`group relative border border-white/10 bg-[#0A0A12]/85 chamfer-panel ${styles.borderHover} ${className}`}
    >
      {/* Interactive surface glare */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotPos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotPos.x}% ${spotPos.y}%, ${styles.glowColor}, transparent 70%)`,
          }}
        />
      )}

      {/* Sci-fi structural corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${styles.cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${styles.cornerColor}`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
