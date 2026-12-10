import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Globe, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { createFadeUpVariants } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';

export default function ContactSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [copiedField, setCopiedField] = useState<'email' | 'portfolio' | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'submitting' | 'sent'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleCopy = async (value: string, key: 'email' | 'portfolio') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setPlaceholderNotice(`Copy value: ${value}`);
    }
  };

  const handleStartProjectClick = () => {
    setFormOpen(true);
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 120);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!senderName.trim() || !senderEmail.trim() || !projectBrief.trim()) {
      setFormStatus('error');
      setErrorMessage('Please fill in your name, email address, and project idea before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail.trim())) {
      setFormStatus('error');
      setErrorMessage('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setFormStatus('submitting');
    setErrorMessage('');

    window.setTimeout(() => {
      setFormStatus('sent');
    }, 450);
  };

  const portfolioUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://lucky-portfolio.placeholder';

  return (
    <section
      id="contact"
      aria-label="Contact Lucky"
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          tag="TRANSMISSION & COLLABORATION"
          title={PERSONAL_INFO.contact.headline}
          subtitle="Interested in fullstack web development, AI integration, or workflow automation? Connect through any channel below."
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left CTA & Project Brief Interface */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={createFadeUpVariants(reducedMotion)}
            className="lg:col-span-7"
          >
            <div className="border border-white/12 bg-[#0A0A12]/90 p-7 sm:p-10 chamfer-panel">
              <div className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[#00F5FF]">
                // DIRECT_CHANNEL // INDONESIA
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Ready to build modern web &amp; AI experiences.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                Launch an interactive project inquiry below or reach out via Lucky&apos;s contact
                channels. Placeholder social links are ready to be swapped with live profile URLs.
              </p>

              {/* Glowing START A PROJECT CTA Button */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleStartProjectClick}
                  aria-expanded={formOpen}
                  className="inline-flex min-h-[52px] items-center gap-3 bg-[#00F5FF] px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#050505] shadow-neon-cyan transition-all hover:bg-[#F5F5F5] chamfer-btn"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{PERSONAL_INFO.contact.ctaLabel}</span>
                </button>

                {formOpen && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormOpen(false);
                      setFormStatus('idle');
                    }}
                    className="min-h-[44px] px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-400 hover:text-[#F5F5F5]"
                  >
                    [ COLLAPSE BRIEF ]
                  </button>
                )}
              </div>

              {/* Interactive Project Inquiry Form (with Empty, Validation Error, Submitting & Success states) */}
              <AnimatePresence>
                {formOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
                    className="overflow-hidden"
                  >
                    <form
                      onSubmit={handleFormSubmit}
                      noValidate
                      className="mt-8 space-y-5 border-t border-white/10 pt-7"
                    >
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 block font-mono text-xs uppercase tracking-wider text-neutral-200"
                          >
                            Your Name
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Your Name"
                            className="min-h-[46px] w-full border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#00F5FF]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 block font-mono text-xs uppercase tracking-wider text-neutral-200"
                          >
                            Your Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="email@example.com"
                            className="min-h-[46px] w-full border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#00F5FF]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-brief"
                          className="mb-2 block font-mono text-xs uppercase tracking-wider text-neutral-200"
                        >
                          Project Idea / Message
                        </label>
                        <textarea
                          id="contact-brief"
                          rows={4}
                          value={projectBrief}
                          onChange={(e) => setProjectBrief(e.target.value)}
                          placeholder="Describe your web application, AI integration, or automation idea..."
                          className="w-full border border-white/15 bg-[#050505] p-4 text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:border-[#00F5FF]"
                        />
                      </div>

                      {formStatus === 'error' && (
                        <div
                          role="alert"
                          className="border border-red-400/50 bg-red-950/30 px-4 py-3 font-mono text-xs text-red-200"
                        >
                          {errorMessage}
                        </div>
                      )}

                      {formStatus === 'sent' ? (
                        <div
                          role="status"
                          className="border border-[#00F5FF]/50 bg-[#00F5FF]/10 p-4 font-mono text-xs text-[#F5F5F5]"
                        >
                          <div className="font-bold uppercase text-[#00F5FF]">
                            Brief Prepared Successfully
                          </div>
                          <p className="mt-1 text-neutral-200">
                            Thank you, {senderName}. Since the email endpoint currently uses a
                            placeholder address ({PERSONAL_INFO.contact.emailPlaceholder}), update
                            your live email in <code className="text-[#00F5FF]">portfolioData.ts</code>{' '}
                            to receive direct messages.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSenderName('');
                              setSenderEmail('');
                              setProjectBrief('');
                              setFormStatus('idle');
                            }}
                            className="mt-3 min-h-[38px] border border-[#00F5FF] px-4 py-1.5 uppercase text-[#00F5FF] hover:bg-[#00F5FF] hover:text-[#050505]"
                          >
                            NEW MESSAGE
                          </button>
                        </div>
                      ) : (
                        <button
                          type="submit"
                          disabled={formStatus === 'submitting'}
                          className="inline-flex min-h-[46px] items-center gap-2 border border-[#8B5CF6] bg-[#8B5CF6]/20 px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#F5F5F5] transition-colors hover:border-[#00F5FF] hover:bg-[#00F5FF] hover:text-[#050505] disabled:opacity-50"
                        >
                          <span>
                            {formStatus === 'submitting' ? 'PREPARING BRIEF...' : 'TRANSMIT BRIEF'}
                          </span>
                        </button>
                      )}
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Contact Directory Cards: Email Placeholder, LinkedIn, GitHub, Portfolio Link */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={createFadeUpVariants(reducedMotion, 0.12)}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* 1. Email Contact Placeholder */}
            <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0A12] p-5 transition-colors hover:border-[#00F5FF]/50">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#00F5FF]/40 bg-[#050505] text-[#00F5FF]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    <span>EMAIL</span>
                    <span className="border border-white/15 px-1.5 py-0.5 text-[9px] text-[#00F5FF]">
                      PLACEHOLDER
                    </span>
                  </div>
                  <div className="mt-1 truncate font-mono text-xs text-[#F5F5F5] sm:text-sm">
                    {PERSONAL_INFO.contact.emailPlaceholder}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.contact.emailPlaceholder, 'email')}
                aria-label="Copy placeholder email address"
                className="flex min-h-[44px] shrink-0 items-center gap-1.5 border border-white/15 bg-[#050505] px-3 py-2 font-mono text-[11px] uppercase text-neutral-200 hover:border-[#00F5FF] hover:text-[#00F5FF]"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00F5FF]" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {/* 2. LinkedIn Placeholder */}
            <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0A12] p-5 transition-colors hover:border-[#8B5CF6]/50">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#8B5CF6]/40 bg-[#050505] text-[#8B5CF6]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    <span>LINKEDIN</span>
                    <span className="border border-white/15 px-1.5 py-0.5 text-[9px] text-[#8B5CF6]">
                      PLACEHOLDER
                    </span>
                  </div>
                  <div className="mt-1 truncate font-mono text-xs text-neutral-300">
                    linkedin.com/in/[supply-profile-url]
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPlaceholderNotice(
                    'LinkedIn URL is currently set to a placeholder until your actual LinkedIn profile URL is supplied.'
                  )
                }
                className="min-h-[44px] shrink-0 border border-white/15 bg-[#050505] px-3 py-2 font-mono text-[11px] uppercase text-neutral-200 hover:border-[#8B5CF6] hover:text-[#8B5CF6]"
              >
                STATUS
              </button>
            </div>

            {/* 3. GitHub Profile (Live) */}
            <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0A12] p-5 transition-colors hover:border-[#00F5FF]/50">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#00F5FF]/40 bg-[#050505] text-[#00F5FF]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    <span>GITHUB</span>
                    <span className="border border-[#00F5FF]/40 bg-[#00F5FF]/10 px-1.5 py-0.5 text-[9px] text-[#00F5FF]">
                      @{PERSONAL_INFO.contact.githubUsername}
                    </span>
                  </div>
                  <a
                    href={PERSONAL_INFO.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block truncate font-mono text-xs text-[#F5F5F5] transition-colors hover:text-[#00F5FF] sm:text-sm"
                  >
                    github.com/{PERSONAL_INFO.contact.githubUsername}
                  </a>
                </div>
              </div>

              <a
                href={PERSONAL_INFO.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open GitHub profile ${PERSONAL_INFO.contact.githubUsername}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-[#00F5FF]/50 bg-[#050505] px-3 py-2 font-mono text-[11px] uppercase text-[#00F5FF] transition-colors hover:bg-[#00F5FF] hover:text-[#050505]"
              >
                <span>OPEN</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 4. Portfolio Link */}
            <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0A12] p-5 transition-colors hover:border-[#2563EB]/60">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#2563EB]/50 bg-[#050505] text-[#60A5FA]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    PORTFOLIO LINK
                  </div>
                  <div className="mt-1 truncate font-mono text-xs text-[#F5F5F5]">
                    {portfolioUrl}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(portfolioUrl, 'portfolio')}
                aria-label="Copy current portfolio URL"
                className="flex min-h-[44px] shrink-0 items-center gap-1.5 border border-white/15 bg-[#050505] px-3 py-2 font-mono text-[11px] uppercase text-neutral-200 hover:border-[#00F5FF] hover:text-[#00F5FF]"
              >
                {copiedField === 'portfolio' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00F5FF]" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {placeholderNotice && (
              <div
                role="status"
                className="flex items-center justify-between gap-3 border border-[#00F5FF]/40 bg-[#050505] p-3.5 font-mono text-xs text-neutral-200"
              >
                <span>{placeholderNotice}</span>
                <button
                  type="button"
                  onClick={() => setPlaceholderNotice(null)}
                  className="shrink-0 px-2 py-1 text-[#00F5FF] hover:underline"
                >
                  OK
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
