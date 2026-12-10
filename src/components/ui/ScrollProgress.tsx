import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress({ reducedMotion }: { reducedMotion: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reducedMotion ? 400 : 140,
    damping: reducedMotion ? 45 : 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-white/5"
    >
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #00F5FF 0%, #8B5CF6 60%, #2563EB 100%)',
          boxShadow: '0 0 12px rgba(0, 245, 255, 0.65)',
        }}
      />
    </div>
  );
}
