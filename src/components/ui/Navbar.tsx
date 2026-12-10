import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Pause, Play, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/animations';

interface NavbarProps {
  reducedMotion: boolean;
  onToggleMotion: () => void;
}

export default function Navbar({ reducedMotion, onToggleMotion }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'tech-stack', 'projects', 'journey', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href, reducedMotion);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 glass-hud py-3'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Emblem */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex min-h-[44px] items-center gap-3"
          aria-label="Lucky Pujiono Wahyu Santiko Home"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#00F5FF]/60 bg-[#0A0A12] font-display text-sm font-bold text-[#00F5FF] transition-shadow group-hover:shadow-neon-cyan">
            L
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wider text-[#F5F5F5]">
              {PERSONAL_INFO.shortName}
              <span className="text-[#00F5FF]">.DEV</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
              IDN // PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative flex min-h-[44px] items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[#00F5FF]'
                    : 'text-neutral-300 hover:text-[#F5F5F5]'
                }`}
              >
                <span className="text-[10px] text-[#8B5CF6]">{item.code}</span>
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#00F5FF]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Controls: Motion Pause Toggle + Connect CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            aria-label={reducedMotion ? 'Enable 3D motion animations' : 'Pause 3D motion animations'}
            className="flex min-h-[44px] items-center gap-2 border border-white/15 bg-[#0A0A12]/80 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-neutral-300 transition-colors hover:border-[#00F5FF]/50 hover:text-[#00F5FF]"
          >
            {reducedMotion ? (
              <Play className="h-3.5 w-3.5 text-[#00F5FF]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-[#00F5FF]" aria-hidden="true" />
            )}
            <span>{reducedMotion ? 'MOTION: PAUSED' : 'MOTION: ACTIVE'}</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="flex min-h-[44px] items-center border border-[#00F5FF]/70 bg-[#00F5FF]/10 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#00F5FF] transition-all hover:bg-[#00F5FF] hover:text-[#050505] chamfer-btn"
          >
            CONNECT
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            aria-label={reducedMotion ? 'Enable motion' : 'Pause motion'}
            className="flex h-11 w-11 items-center justify-center border border-white/15 bg-[#0A0A12]/80 text-[#00F5FF]"
          >
            {reducedMotion ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center border border-white/15 bg-[#0A0A12]/90 text-[#F5F5F5] transition-colors hover:border-[#00F5FF]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-[#00F5FF]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Futuristic Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.28 }}
            className="overflow-hidden border-b border-white/15 bg-[#050505]/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-5 py-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 font-mono text-sm uppercase tracking-widest ${
                      isActive ? 'text-[#00F5FF]' : 'text-[#F5F5F5]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs text-[#8B5CF6]">{item.code}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs text-neutral-400">// GO</span>
                  </a>
                );
              })}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="flex min-h-[48px] items-center justify-center border border-[#00F5FF] bg-[#00F5FF]/15 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#00F5FF] chamfer-btn"
                >
                  LET&apos;S CONNECT
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
