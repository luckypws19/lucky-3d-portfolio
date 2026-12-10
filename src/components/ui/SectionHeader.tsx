import { motion } from 'framer-motion';
import { createFadeUpVariants } from '../../utils/animations';

interface SectionHeaderProps {
  index: string;
  tag: string;
  title: string;
  subtitle?: string;
  reducedMotion: boolean;
}

export default function SectionHeader({
  index,
  tag,
  title,
  subtitle,
  reducedMotion,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={createFadeUpVariants(reducedMotion)}
      className="mb-14 md:mb-20"
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#00F5FF]">
        <span className="inline-block h-1.5 w-1.5 bg-[#00F5FF]" />
        <span>
          // {index} &mdash; {tag}
        </span>
        <span className="h-[1px] w-12 bg-gradient-to-r from-[#00F5FF]/60 to-transparent" />
      </div>

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl md:text-5xl">
          {title}
        </h2>

        {subtitle && (
          <p className="max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-white/15 via-[#8B5CF6]/35 to-transparent" />
    </motion.div>
  );
}
