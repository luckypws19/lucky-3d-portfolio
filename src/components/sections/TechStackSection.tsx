import { Suspense, lazy, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { TECH_CATEGORIES, TECH_STACK_ITEMS } from '../../data/portfolioData';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { TechCategoryKey } from '../../types/portfolio';
import SectionHeader from '../ui/SectionHeader';
import WebGLFallbackCore from '../three/WebGLFallbackCore';

const TechOrbitalScene = lazy(() => import('../three/TechOrbitalScene'));

export default function TechStackSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [activeCategory, setActiveCategory] = useState<TechCategoryKey>('All');
  const [query, setQuery] = useState('');
  const webglSupported = useWebGLSupport();

  const filteredItems = useMemo(() => {
    return TECH_STACK_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        query.trim() === '' ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section
      id="tech-stack"
      aria-label="Technology Stack"
      className="relative border-t border-white/10 bg-[#0A0A12]/55 py-24 md:py-32"
    >
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          tag="ARSENAL & ECOSYSTEM"
          title="TECH STACK."
          subtitle="Technologies, frameworks, data pipelines, and developer tools powering fullstack web engineering and AI automation."
          reducedMotion={reducedMotion}
        />

        {/* Controls Bar: Category Filter Tabs + Search Filter */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            {TECH_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? TECH_STACK_ITEMS.length
                  : TECH_STACK_ITEMS.filter((t) => t.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`flex min-h-[44px] items-center gap-2 border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                    isSelected
                      ? 'border-[#00F5FF] bg-[#00F5FF]/15 text-[#00F5FF] shadow-neon-cyan'
                      : 'border-white/15 bg-[#050505]/80 text-neutral-300 hover:border-white/35 hover:text-[#F5F5F5]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[10px] text-[#8B5CF6]">[{count}]</span>
                </button>
              );
            })}
          </div>

          {/* Search input with clear action */}
          <div className="relative w-full lg:w-72">
            <label htmlFor="tech-search-input" className="sr-only">
              Filter technology by name
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="tech-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack (e.g. Python, React)..."
              className="min-h-[44px] w-full border border-white/15 bg-[#050505] pl-10 pr-9 py-2 font-mono text-xs text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#00F5FF]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear technology search filter"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-neutral-400 hover:text-[#00F5FF]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive 3D Polyhedral Node Visualizer */}
          <div className="lg:col-span-4">
            <div className="border border-white/10 bg-[#050505] p-5 chamfer-panel">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                <span>3D LATTICE // {activeCategory.toUpperCase()}</span>
                <span className="text-[#00F5FF]">{filteredItems.length} NODES</span>
              </div>

              <div className="h-64 w-full">
                {webglSupported ? (
                  <Suspense fallback={<WebGLFallbackCore compact />}>
                    <TechOrbitalScene
                      activeCategory={activeCategory}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                ) : (
                  <WebGLFallbackCore compact />
                )}
              </div>

              <div className="mt-3 border-t border-white/10 pt-3 font-mono text-[11px] leading-relaxed text-neutral-300">
                Select a domain category above to reconfigure the orbital lattice and filter Lucky&apos;s engineering toolkit.
              </div>
            </div>
          </div>

          {/* Animated Technology Matrix Cards */}
          <div className="lg:col-span-8">
            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-start justify-between gap-4 border border-white/15 bg-[#050505] p-8 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-lg font-semibold text-[#F5F5F5]">
                    No matching technology found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">
                    Reset the category or search term to inspect all {TECH_STACK_ITEMS.length} technologies.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setQuery('');
                  }}
                  className="min-h-[44px] border border-[#00F5FF] bg-[#00F5FF]/15 px-5 py-2 font-mono text-xs uppercase tracking-wider text-[#00F5FF] hover:bg-[#00F5FF] hover:text-[#050505]"
                >
                  RESET FILTER
                </button>
              </div>
            ) : (
              <motion.div
                layout={!reducedMotion}
                className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((tech) => {
                    const accentColor =
                      tech.accent === 'cyan'
                        ? 'group-hover:border-[#00F5FF]/70 group-hover:shadow-neon-cyan'
                        : tech.accent === 'purple'
                        ? 'group-hover:border-[#8B5CF6]/70 group-hover:shadow-neon-purple'
                        : 'group-hover:border-[#2563EB]/80';

                    const dotColor =
                      tech.accent === 'cyan'
                        ? 'bg-[#00F5FF]'
                        : tech.accent === 'purple'
                        ? 'bg-[#8B5CF6]'
                        : 'bg-[#2563EB]';

                    return (
                      <motion.div
                        key={tech.name}
                        layout={!reducedMotion}
                        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.94 }}
                        transition={{ duration: reducedMotion ? 0.1 : 0.24 }}
                        className="group"
                      >
                        <div
                          className={`relative flex h-full flex-col justify-between border border-white/10 bg-[#050505]/90 p-4 transition-all duration-300 ${accentColor}`}
                        >
                          <div className="mb-3 flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                              {tech.category}
                            </span>
                            <span className={`h-1.5 w-1.5 ${dotColor}`} aria-hidden="true" />
                          </div>

                          <div className="font-display text-base font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#00F5FF]">
                            {tech.name}
                          </div>

                          <div className="mt-2 font-mono text-[10px] tracking-wider text-neutral-400">
                            {tech.tag}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
