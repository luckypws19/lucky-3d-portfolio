import React from 'react';
import { ArrowUp, Github } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/animations';

export default function Footer({ reducedMotion }: { reducedMotion: boolean }) {
  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('#hero', reducedMotion);
  };

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <div className="font-display text-lg font-bold tracking-tight text-[#F5F5F5]">
            {PERSONAL_INFO.name}
          </div>
          <p className="mt-1 font-mono text-xs text-neutral-400">
            {PERSONAL_INFO.title} &bull; {PERSONAL_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href, reducedMotion);
              }}
              className="font-mono text-xs uppercase tracking-wider text-neutral-400 transition-colors hover:text-[#00F5FF]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#00F5FF] transition-colors hover:text-[#F5F5F5]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>@{PERSONAL_INFO.contact.githubUsername}</span>
          </a>
        </nav>

        <a
          href="#hero"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className="inline-flex min-h-[44px] items-center gap-2 self-start border border-white/15 bg-[#0A0A12] px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-200 transition-colors hover:border-[#00F5FF] hover:text-[#00F5FF] md:self-auto"
        >
          <span>TOP</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
