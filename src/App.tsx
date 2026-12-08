import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectItem } from './data/studioData';
import type { MoodboardSummary } from './utils/moodboard';
import { useAmbientAudio, usePrefersReducedMotion } from './hooks/useStudioHooks';
import { LightingProvider } from './context/LightingContext';
import { CustomCursor } from './components/CustomCursor';
import { LoaderCurtain } from './components/LoaderCurtain';
import { Navbar } from './components/Navbar';
import { FloatingStudioControls } from './components/FloatingStudioControls';
import { CaseStudyModal } from './components/CaseStudyModal';
import { MoodboardExportModal } from './components/MoodboardExportModal';
import { HeroSection } from './sections/HeroSection';
import { WalkthroughSection } from './sections/WalkthroughSection';
import { SelectedWorksSection } from './sections/SelectedWorksSection';
import { MoodLabSection } from './sections/MoodLabSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProcessSection } from './sections/ProcessSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { ContactSection } from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [savedMoodboard, setSavedMoodboard] = useState<MoodboardSummary | null>(null);
  const [loaderDone, setLoaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { audioEnabled, toggleAudio } = useAmbientAudio();

  const skipLoader =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  // Lenis smooth scrolling + GSAP ScrollTrigger sync
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToTarget = (selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LightingProvider>
      <div
        className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative"
        data-app-ready={loaderDone || skipLoader ? 'true' : 'false'}
      >
        <div className="film-grain-overlay" aria-hidden="true" />
        <CustomCursor />

        <LoaderCurtain skip={skipLoader} onComplete={() => setLoaderDone(true)} />

        <Navbar onScrollTo={scrollToTarget} />

        <main>
          <HeroSection
            onScrollToWalkthrough={() => scrollToTarget('#walkthrough')}
            onScrollToWorks={() => scrollToTarget('#works')}
          />

          <WalkthroughSection />

          <SelectedWorksSection
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <MoodLabSection
            onSaveMoodboard={(summary) => setSavedMoodboard(summary)}
          />

          <AboutSection />

          <ServicesSection />

          <ProcessSection />

          <TestimonialsSection />
        </main>

        <ContactSection />

        <FloatingStudioControls
          audioEnabled={audioEnabled}
          onToggleAudio={toggleAudio}
        />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <MoodboardExportModal
          summary={savedMoodboard}
          onClose={() => setSavedMoodboard(null)}
        />
      </div>
    </LightingProvider>
  );
}
