import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import { FEATURED_PROJECTS, PERSONAL_INFO } from '../../data/portfolioData';
import { ProjectItem } from '../../types/portfolio';
import { createFadeUpVariants } from '../../utils/animations';
import ProjectSchematicVisual from '../ui/ProjectSchematicVisual';
import SectionHeader from '../ui/SectionHeader';
import TiltCard from '../ui/TiltCard';

interface ActiveModalState {
  project: ProjectItem;
  linkType: 'github' | 'demo';
}

export default function ProjectsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [modalState, setModalState] = useState<ActiveModalState | null>(null);

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalState(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState]);

  const flagshipProject = FEATURED_PROJECTS[0];
  const secondaryProjects = FEATURED_PROJECTS.slice(1);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          tag="SELECTED ENGINEERING"
          title="FEATURED PROJECTS."
          subtitle="Web applications, platform concepts, and AI-assisted tools built across fullstack web engineering and media automation."
          reducedMotion={reducedMotion}
        />

        {/* Flagship Project 01 — Full-Width Editorial Feature */}
        {flagshipProject && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={createFadeUpVariants(reducedMotion)}
            className="mb-10"
          >
            <TiltCard
              accent={flagshipProject.accent}
              reducedMotion={reducedMotion}
              maxTilt={4}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 lg:border-r lg:border-white/10">
                  <ProjectSchematicVisual
                    visualType={flagshipProject.visualType}
                    number={flagshipProject.number}
                  />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-display text-4xl font-bold text-[#00F5FF]/90">
                        {flagshipProject.number}
                      </span>
                      <span className="border border-[#00F5FF]/35 bg-[#00F5FF]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#00F5FF]">
                        {flagshipProject.category}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F5F5F5] sm:text-3xl">
                      {flagshipProject.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-neutral-300">
                      {flagshipProject.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {flagshipProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 bg-[#050505] px-3 py-1 font-mono text-xs text-neutral-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({ project: flagshipProject, linkType: 'github' })
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 bg-[#050505] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#00F5FF] hover:text-[#00F5FF]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GITHUB</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setModalState({ project: flagshipProject, linkType: 'demo' })
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#00F5FF]/70 bg-[#00F5FF]/15 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#00F5FF] transition-colors hover:bg-[#00F5FF] hover:text-[#050505]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>LIVE DEMO</span>
                    </button>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        )}

        {/* Projects 02 - 05 — Interactive 2-Column Showcase */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {secondaryProjects.map((project, idx) => {
            const numberColor =
              project.accent === 'cyan'
                ? 'text-[#00F5FF]'
                : project.accent === 'purple'
                ? 'text-[#8B5CF6]'
                : 'text-[#60A5FA]';

            return (
              <motion.div
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
                variants={createFadeUpVariants(reducedMotion, idx * 0.08)}
              >
                <TiltCard
                  accent={project.accent}
                  reducedMotion={reducedMotion}
                  maxTilt={5.5}
                  className="flex h-full flex-col overflow-hidden"
                >
                  <ProjectSchematicVisual
                    visualType={project.visualType}
                    number={project.number}
                  />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className={`font-display text-3xl font-bold ${numberColor}`}>
                          {project.number}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                        {project.description}
                      </p>

                      {/* Technology tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`border px-2.5 py-1 font-mono text-[11px] ${
                              project.techSpecified
                                ? 'border-white/15 bg-[#050505] text-neutral-200'
                                : 'border-dashed border-white/20 bg-[#050505]/60 text-neutral-400'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* GitHub & Live Demo Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setModalState({ project, linkType: 'github' })}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 bg-[#050505] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#00F5FF] hover:text-[#00F5FF]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GITHUB</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setModalState({ project, linkType: 'demo' })}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[#8B5CF6]/70 bg-[#8B5CF6]/15 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#00F5FF] hover:bg-[#00F5FF] hover:text-[#050505]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>LIVE DEMO</span>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Honest Placeholder Link Inspector Modal */}
      <AnimatePresence>
        {modalState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalState(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-placeholder-modal-title"
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.95, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-[#00F5FF]/45 bg-[#0A0A12] p-7 chamfer-panel"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#00F5FF]">
                  PROJECT {modalState.project.number} //{' '}
                  {modalState.linkType === 'github' ? 'GITHUB REPOSITORY' : 'LIVE DEPLOYMENT'}
                </span>
                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  aria-label="Close project link dialog"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-neutral-300 hover:border-[#00F5FF] hover:text-[#00F5FF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h4
                id="project-placeholder-modal-title"
                className="font-display text-2xl font-bold text-[#F5F5F5]"
              >
                {modalState.project.title}
              </h4>

              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {modalState.project.description}
              </p>

              <div className="mt-5 flex items-start gap-3 border border-[#8B5CF6]/40 bg-[#050505] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5FF]" aria-hidden="true" />
                <div className="font-mono text-xs leading-relaxed text-neutral-200">
                  <div className="font-semibold uppercase text-[#00F5FF]">
                    Placeholder Link Active
                  </div>
                  <p className="mt-1 text-neutral-300">
                    {modalState.linkType === 'github'
                      ? modalState.project.githubPlaceholder
                      : modalState.project.liveDemoPlaceholder}
                    . Replace the placeholder URL in{' '}
                    <code className="text-[#00F5FF]">src/data/portfolioData.ts</code> once your
                    public link is ready.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                {modalState.linkType === 'github' && (
                  <a
                    href={PERSONAL_INFO.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#00F5FF] bg-[#00F5FF]/15 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#00F5FF] transition-colors hover:bg-[#00F5FF] hover:text-[#050505]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>VIEW @{PERSONAL_INFO.contact.githubUsername}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  className="min-h-[44px] bg-[#00F5FF] px-6 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#050505] hover:bg-[#F5F5F5] chamfer-btn"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
