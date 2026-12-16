import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { LogPoseCompass } from '../ui/AnimeMotifs';

interface NavbarProps {
  activeSection: string;
  onScrollTo: (id: string) => void;
  onTriggerEasterEgg: () => void;
  easterEggActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onScrollTo,
  onTriggerEasterEgg,
  easterEggActive,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-violet-100/80 bg-white/85 shadow-sm shadow-violet-100/40 backdrop-blur-md'
          : 'bg-white/55 backdrop-blur-sm'
      }`}
    >
      {/* Reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="royal-sky-bg absolute inset-x-0 top-0 h-[2.5px] origin-left"
      />

      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10"
        aria-label="Primary navigation"
      >
        {/* Brand + Log Pose Easter Egg trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onTriggerEasterEgg}
            title="Log Pose — Click for a subtle Grand Line breeze"
            aria-label="Activate Log Pose Easter egg"
            className="group relative flex h-9 w-9 items-center justify-center rounded-xl border border-violet-200/80 bg-gradient-to-br from-violet-50 to-sky-50 transition-transform duration-200 hover:scale-105 hover:border-violet-300"
          >
            <LogPoseCompass
              className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45"
              spinning={easterEggActive}
            />
          </button>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900"
          >
            Saran<span className="royal-sky-text">.dev</span>
          </a>
        </div>

        {/* Desktop Links (shown on laptop/desktop >= 1024px so tablets stay uncrowded) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-violet-700'
                      : 'text-slate-600 hover:text-violet-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-violet-100/80 ring-1 ring-violet-200/70"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Resume CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download="Sarankumar_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/90 px-4 py-1.5 text-xs font-semibold text-violet-700 transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-100 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-violet-100 bg-white/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-violet-50 text-violet-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-violet-700'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
                download="Sarankumar_Resume.pdf"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl royal-sky-bg px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
