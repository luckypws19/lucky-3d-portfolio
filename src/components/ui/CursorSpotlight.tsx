import { useEffect, useState } from 'react';

interface CursorSpotlightProps {
  reducedMotion: boolean;
}

export default function CursorSpotlight({ reducedMotion }: CursorSpotlightProps) {
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(540px circle at var(--cursor-x) var(--cursor-y), rgba(0, 245, 255, 0.06), rgba(139, 92, 246, 0.03) 42%, transparent 72%)',
      }}
    />
  );
}
