import { createContext, useContext, useEffect, useState } from 'react';

interface MotionPreferenceContextValue {
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
}

export const MotionPreferenceContext = createContext<MotionPreferenceContextValue>({
  reducedMotion: false,
  toggleReducedMotion: () => {},
});

export function useMotionPreferenceState() {
  const [systemReduced, setSystemReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [manualOverride, setManualOverride] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event: MediaQueryListEvent) => {
      setSystemReduced(event.matches);
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const reducedMotion = manualOverride !== null ? manualOverride : systemReduced;

  const toggleReducedMotion = () => {
    setManualOverride((prev) => (prev === null ? !systemReduced : !prev));
  };

  return { reducedMotion, toggleReducedMotion };
}

export function useReducedMotionPref() {
  return useContext(MotionPreferenceContext);
}
