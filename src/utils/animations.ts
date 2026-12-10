import { Variants } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const createFadeUpVariants = (reducedMotion: boolean, delay = 0): Variants => ({
  hidden: {
    opacity: 0,
    y: reducedMotion ? 0 : 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reducedMotion ? 0.15 : 0.7,
      delay: reducedMotion ? 0 : delay,
      ease: [0.16, 1, 0.3, 1],
    },
  },
});

export const staggerContainerVariants = (reducedMotion: boolean): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: reducedMotion ? 0 : 0.08,
      delayChildren: reducedMotion ? 0 : 0.05,
    },
  },
});

export function scrollToSection(href: string, reducedMotion = false) {
  const id = href.replace(/^#/, '');
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
