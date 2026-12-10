import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const BOOT_STEPS = [
  'INITIALIZING PORTFOLIO KERNEL // LPWS-2026',
  'CALIBRATING 3D REACTOR GEOMETRY & SHADERS',
  'LOADING FULLSTACK & AI ARCHITECTURE MODULES',
  'SYSTEM READY — LAUNCHING INTERFACE',
];

export default function LoadingScreen({ onComplete, reducedMotion }: LoadingScreenProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 220);
      return () => window.clearTimeout(quickTimer);
    }

    let frameId: number;
    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 200);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  const stepIndex = Math.min(
    BOOT_STEPS.length - 1,
    Math.floor((progress / 100) * BOOT_STEPS.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: reducedMotion ? 0 : -24,
            transition: { duration: reducedMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading Lucky portfolio"
        >
          <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-50" />

          <div className="relative w-full max-w-md border border-white/10 bg-[#0A0A12]/90 p-7 chamfer-panel">
            {/* Corner reticles */}
            <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#00F5FF]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#8B5CF6]" />

            <div className="mb-5 flex items-center justify-between font-mono text-xs tracking-widest text-[#00F5FF]">
              <span>SYS // LUCKY.PORTFOLIO</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>

            <div className="mb-3 font-display text-xl font-bold tracking-tight text-[#F5F5F5]">
              LUCKY PUJIONO WAHYU SANTIKO
            </div>

            <p className="mb-6 min-h-[1.25rem] font-mono text-[11px] tracking-wider text-neutral-400">
              &gt; {BOOT_STEPS[stepIndex]}
            </p>

            {/* Futuristic progress track */}
            <div className="relative h-1.5 w-full overflow-hidden bg-white/10">
              <div
                className="h-full transition-[width] duration-75"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #00F5FF 0%, #8B5CF6 65%, #2563EB 100%)',
                }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                LOC: INDONESIA // 3D ENGINE
              </span>
              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[36px] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-neutral-300 transition-colors hover:text-[#00F5FF]"
              >
                [ SKIP ]
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
