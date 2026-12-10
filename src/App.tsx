import { useCallback, useState } from 'react';
import {
  MotionPreferenceContext,
  useMotionPreferenceState,
} from './hooks/useReducedMotion';
import LoadingScreen from './components/ui/LoadingScreen';
import CursorSpotlight from './components/ui/CursorSpotlight';
import ScrollProgress from './components/ui/ScrollProgress';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import TechStackSection from './components/sections/TechStackSection';
import ProjectsSection from './components/sections/ProjectsSection';
import JourneySection from './components/sections/JourneySection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/sections/Footer';

export default function App() {
  const { reducedMotion, toggleReducedMotion } = useMotionPreferenceState();
  const [bootFinished, setBootFinished] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBootFinished(true);
  }, []);

  return (
    <MotionPreferenceContext.Provider value={{ reducedMotion, toggleReducedMotion }}>
      {!bootFinished && (
        <LoadingScreen onComplete={handleBootComplete} reducedMotion={reducedMotion} />
      )}

      <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5]">
        <ScrollProgress reducedMotion={reducedMotion} />
        <CursorSpotlight reducedMotion={reducedMotion} />
        <Navbar reducedMotion={reducedMotion} onToggleMotion={toggleReducedMotion} />

        <main id="main-content">
          <HeroSection reducedMotion={reducedMotion} />
          <AboutSection reducedMotion={reducedMotion} />
          <TechStackSection reducedMotion={reducedMotion} />
          <ProjectsSection reducedMotion={reducedMotion} />
          <JourneySection reducedMotion={reducedMotion} />
          <ContactSection reducedMotion={reducedMotion} />
        </main>

        <Footer reducedMotion={reducedMotion} />
      </div>
    </MotionPreferenceContext.Provider>
  );
}
