import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Cpu, LucideIcon, Workflow } from 'lucide-react';
import { ABOUT_FOCUS_CARDS, PERSONAL_INFO } from '../../data/portfolioData';
import { createFadeUpVariants, staggerContainerVariants } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import TiltCard from '../ui/TiltCard';

const CARD_ICONS: Record<string, LucideIcon> = {
  fullstack: Code2,
  'ai-ml': BrainCircuit,
  automation: Workflow,
  'software-eng': Cpu,
};

export default function AboutSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          tag="PROFILE & ARCHITECTURE"
          title={PERSONAL_INFO.about.title}
          reducedMotion={reducedMotion}
        />

        {/* Asymmetric editorial grid: Dossier left, Staggered Futuristic Focus Cards right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Identity Dossier */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={createFadeUpVariants(reducedMotion)}
            className="lg:col-span-5"
          >
            <div className="relative border border-white/10 bg-[#0A0A12] p-7 sm:p-8 chamfer-panel">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#00F5FF]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#8B5CF6]"
              />

              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                <span>OPERATOR // PROFILE</span>
                <span className="text-[#00F5FF]">LOC: {PERSONAL_INFO.location}</span>
              </div>

              <h3
                id="about-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]"
              >
                {PERSONAL_INFO.name}
              </h3>

              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                {PERSONAL_INFO.title}
              </p>

              <p className="mt-6 text-base leading-relaxed text-neutral-200">
                {PERSONAL_INFO.about.description}
              </p>

              {/* Portfolio Focus Pillars */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00F5FF]">
                  // CORE FOCUS DOMAINS
                </div>
                <ul className="space-y-2.5">
                  {PERSONAL_INFO.portfolioFocus.map((focus, idx) => (
                    <li
                      key={focus}
                      className="flex items-center gap-3 text-sm text-neutral-200"
                    >
                      <span className="font-mono text-xs text-[#8B5CF6]">
                        0{idx + 1}
                      </span>
                      <span className="h-[1px] w-4 bg-white/20" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right 4 Futuristic Interactive Focus Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainerVariants(reducedMotion)}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7"
          >
            {ABOUT_FOCUS_CARDS.map((card, index) => {
              const IconComponent = CARD_ICONS[card.id] || Code2;
              const isOffset = index % 2 === 1;

              return (
                <motion.div
                  key={card.id}
                  variants={createFadeUpVariants(reducedMotion)}
                  className={isOffset ? 'sm:mt-6' : ''}
                >
                  <TiltCard
                    accent={card.accent}
                    reducedMotion={reducedMotion}
                    className="h-full p-6 sm:p-7"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-xs tracking-widest text-neutral-400">
                        MODULE // {card.index}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#050505] text-[#00F5FF] transition-colors group-hover:border-[#00F5FF]/50">
                        <IconComponent className="h-5 w-5" aria-hidden={true} />
                      </div>
                    </div>

                    <h4 className="font-display text-xl font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#00F5FF]">
                      {card.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                      {card.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {card.domains.map((domain) => (
                        <span
                          key={domain}
                          className="border border-white/10 bg-[#050505] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-300"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
