import { useEffect, useRef } from 'react';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';
import { gsap, ScrollTrigger } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';

export default function JourneySection({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0.08 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.5,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('.journey-milestone-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      aria-label="Experience and Academic Journey"
      className="relative border-t border-white/10 bg-[#0A0A12]/45 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          tag="TRAJECTORY & FORMATION"
          title="EXPERIENCE & JOURNEY."
          subtitle="Academic foundation, institutional internship experience, and specialized Python Machine Learning & AI engineering training."
          reducedMotion={reducedMotion}
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl pl-8 sm:pl-12 md:pl-0">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Glowing GSAP ScrollTrigger connection line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[2px] origin-top md:left-1/2 md:-translate-x-1/2"
            style={{
              background: 'linear-gradient(180deg, #00F5FF 0%, #8B5CF6 60%, #2563EB 100%)',
              boxShadow: '0 0 14px rgba(0, 245, 255, 0.75)',
            }}
          />

          <div className="space-y-12 md:space-y-16">
            {JOURNEY_MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const Icon =
                milestone.type === 'academic'
                  ? GraduationCap
                  : milestone.type === 'internship'
                  ? Briefcase
                  : Sparkles;

              const nodeBorder =
                milestone.accent === 'cyan'
                  ? 'border-[#00F5FF] text-[#00F5FF] shadow-neon-cyan'
                  : milestone.accent === 'purple'
                  ? 'border-[#8B5CF6] text-[#8B5CF6] shadow-neon-purple'
                  : 'border-[#2563EB] text-[#60A5FA]';

              return (
                <div
                  key={milestone.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Animated glowing timeline node indicator */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center border bg-[#050505] md:left-1/2 ${nodeBorder}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`journey-milestone-card w-full md:w-[calc(50%-2.75rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div className="relative border border-white/10 bg-[#050505]/95 p-6 transition-colors hover:border-[#00F5FF]/50 sm:p-7 chamfer-panel">
                      <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                        <span className="text-[#00F5FF]">{milestone.code}</span>
                        <span className="text-neutral-400">{milestone.organization}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                        {milestone.statement}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
