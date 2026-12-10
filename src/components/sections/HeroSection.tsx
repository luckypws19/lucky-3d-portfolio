import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { createFadeUpVariants, scrollToSection } from '../../utils/animations';
import WebGLFallbackCore from '../three/WebGLFallbackCore';

const EnergyCoreScene = lazy(() => import('../three/EnergyCoreScene'));

interface HeroSectionProps {
  reducedMotion: boolean;
}

export default function HeroSection({ reducedMotion }: HeroSectionProps) {
  const webglSupported = useWebGLSupport();

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    scrollToSection(target, reducedMotion);
  };

  return (
    <section
      id="hero"
      aria-label="Introduction and interactive 3D core"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-24 pb-16"
    >
      {/* Subtle architectural grid & vignette */}
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 70% 45%, rgba(0, 245, 255, 0.08) 0%, rgba(139, 92, 246, 0.06) 32%, rgba(5, 5, 5, 0.92) 72%)',
        }}
      />

      {/* Interactive 3D Centerpiece Layer (Desktop right-weighted, mobile ambient backdrop) */}
      <div className="absolute inset-0 z-10 opacity-45 sm:opacity-65 lg:left-[34%] lg:opacity-100">
        {webglSupported ? (
          <Suspense fallback={<WebGLFallbackCore />}>
            <EnergyCoreScene reducedMotion={reducedMotion} />
          </Suspense>
        ) : (
          <WebGLFallbackCore />
        )}
      </div>

      {/* Mobile/Tablet readability gradient veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#050505]/80 via-[#050505]/65 to-[#050505]/90 lg:hidden"
      />

      {/* Foreground Content Layer */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 pointer-events-none">
        <div className="lg:col-span-7 pointer-events-auto">
          {/* Identity & Location Technical Readout */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.05)}
            className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00F5FF]"
          >
            <span className="inline-flex items-center gap-2 border border-[#00F5FF]/35 bg-[#0A0A12]/85 px-3 py-1.5">
              <Terminal className="h-3.5 w-3.5 text-[#00F5FF]" aria-hidden="true" />
              <span>{PERSONAL_INFO.name}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-300">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.14)}
            className="font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-[#F5F5F5] sm:text-5xl md:text-6xl xl:text-[4.15rem]"
          >
            BUILDING THE FUTURE,{' '}
            <span className="text-gradient-cyber">ONE LINE AT A TIME.</span>
          </motion.h1>

          {/* Professional Title */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.22)}
            className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#A78BFA] sm:text-sm"
          >
            {PERSONAL_INFO.title}
          </motion.p>

          {/* Supporting Text */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.28)}
            className="mt-4 max-w-xl border-l-2 border-[#00F5FF]/60 bg-[#050505]/70 pl-4 py-1 text-base leading-relaxed text-neutral-200 backdrop-blur-sm sm:text-lg"
          >
            {PERSONAL_INFO.hero.supportingText}
          </motion.p>

          {/* Short Brand Statement */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.34)}
            className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300"
          >
            &ldquo;{PERSONAL_INFO.shortDescription}&rdquo;
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={createFadeUpVariants(reducedMotion, 0.42)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleCtaClick(e, '#projects')}
              className="inline-flex min-h-[48px] items-center justify-center bg-[#00F5FF] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#050505] shadow-neon-cyan transition-all hover:bg-[#F5F5F5] chamfer-btn"
            >
              [ {PERSONAL_INFO.hero.primaryCta} ]
            </a>

            <a
              href="#contact"
              onClick={(e) => handleCtaClick(e, '#contact')}
              className="inline-flex min-h-[48px] items-center justify-center border border-[#8B5CF6]/75 bg-[#0A0A12]/85 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-all hover:border-[#00F5FF] hover:text-[#00F5FF] chamfer-btn"
            >
              [ {PERSONAL_INFO.hero.secondaryCta} ]
            </a>
          </motion.div>
        </div>

        {/* Right Column Spacer / 3D Core Telemetry Caption */}
        <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end lg:self-end">
          <div className="pointer-events-auto border border-white/10 bg-[#0A0A12]/75 px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-neutral-300 backdrop-blur-md">
            <span className="mr-2 inline-block h-1.5 w-1.5 bg-[#00F5FF]" />
            INTERACTIVE 3D CORE // CLICK CORE TO PULSE
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
        <a
          href="#about"
          onClick={(e) => handleCtaClick(e, '#about')}
          aria-label="Scroll to About section"
          className="group flex min-h-[44px] flex-col items-center gap-1 px-4 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-300 transition-colors hover:text-[#00F5FF]"
        >
          <span>SCROLL</span>
          <ChevronDown
            className={`h-4 w-4 text-[#00F5FF] ${
              reducedMotion ? '' : 'animate-bounce'
            }`}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
