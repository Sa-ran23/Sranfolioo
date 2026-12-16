import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS } from './data/portfolioData';
import { Preloader } from './components/layout/Preloader';
import { Navbar } from './components/layout/Navbar';
import { SakuraBreeze } from './components/layout/SakuraBreeze';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { EasterEggToast } from './components/ui/EasterEggToast';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const triggerEasterEgg = useCallback(() => {
    setEasterEggActive(true);
    setToastOpen(true);
  }, []);

  // Secret keyboard sequence Easter egg: "nakama" or "onepiece"
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-10);
        if (buffer.endsWith('nakama') || buffer.endsWith('onepiece')) {
          triggerEasterEgg();
          buffer = '';
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerEasterEgg]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white text-slate-900">
        <Preloader onComplete={() => {}} />
        <SakuraBreeze boosted={easterEggActive} />

        <Navbar
          activeSection={activeSection}
          onScrollTo={scrollToSection}
          onTriggerEasterEgg={triggerEasterEgg}
          easterEggActive={easterEggActive}
        />

        <main>
          <HeroSection
            onScrollTo={scrollToSection}
            onTriggerEasterEgg={triggerEasterEgg}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer
          onScrollTo={scrollToSection}
          onTriggerEasterEgg={triggerEasterEgg}
        />

        <EasterEggToast open={toastOpen} onClose={() => setToastOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
