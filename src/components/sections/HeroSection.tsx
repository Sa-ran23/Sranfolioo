import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Code2,
  Compass,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { AnimeSkyClouds, SeaHorizonWave } from '../ui/AnimeMotifs';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

interface HeroSectionProps {
  onScrollTo: (id: string) => void;
  onTriggerEasterEgg: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollTo,
  onTriggerEasterEgg,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);

  // Typing animation for developer roles
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 72);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 38);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }, 260);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, roleIndex]);

  // Subtle parallax for anime sky clouds using Framer Motion scroll progress
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cloudsY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const horizonOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  // Lightweight GSAP entrance & gentle floating glow
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!cloudRef.current) return;
      gsap.to(cloudRef.current, {
        x: 16,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="sky-hero-bg relative overflow-hidden pt-24 pb-18 sm:pt-30 sm:pb-24 lg:pt-34 lg:pb-28"
    >
      {/* Subtle anime sky sun-glow & clouds */}
      <motion.div
        style={{ y: cloudsY, opacity: horizonOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-4 z-0"
        aria-hidden="true"
      >
        <div ref={cloudRef} className="mx-auto w-[108%] -ml-[4%]">
          <AnimeSkyClouds className="h-36 w-full sm:h-56 lg:h-64" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-sky-200 bg-white/85 px-3 py-1.5 shadow-xs backdrop-blur-xs sm:px-3.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
              </span>
              <span className="text-[11px] font-semibold text-slate-700 sm:text-xs">
                {PROFILE.availability}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[2.15rem] leading-[1.14] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem]">
              Hi, I&apos;m{' '}
              <span className="royal-sky-text">{PROFILE.firstName}.</span>
            </h1>

            {/* Animated Typing Roles */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-base font-semibold text-slate-800 sm:text-xl">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-100/80 px-2.5 py-1 font-mono text-xs font-semibold text-violet-700">
                &lt;/&gt;
              </span>
              <span className="min-h-[1.75rem]">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.75 }}
                  className="ml-0.5 inline-block h-4 w-[2px] align-middle bg-violet-600 sm:h-5"
                  aria-hidden="true"
                />
              </span>
            </div>

            <p className="mt-4 text-base font-medium text-slate-800 sm:text-lg lg:text-xl">
              {PROFILE.headlineTagline}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onScrollTo('projects')}
                className="royal-sky-bg group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 sm:w-auto"
              >
                View My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('contact')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-violet-200 bg-white/90 px-6 py-3 text-sm font-semibold text-violet-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50 sm:w-auto"
              >
                <Mail className="h-4 w-4 text-violet-600" />
                Contact Me
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Sarankumar_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-sky-200 bg-sky-50/80 px-5 py-3 text-sm font-semibold text-sky-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            {/* Social & Profile Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-violet-300 hover:text-violet-700"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-sky-300 hover:text-sky-700"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-violet-300 hover:text-violet-700"
              >
                <Code2 className="h-4 w-4" />
                LeetCode
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Developer Horizon Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-violet-200/70 bg-white/90 p-4 shadow-xl shadow-violet-200/35 backdrop-blur-md sm:p-6">
              {/* Subtle coordinates bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-100 pb-3.5 sm:pb-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-600" />
                  <span>{PROFILE.location}</span>
                </div>
                <button
                  type="button"
                  onClick={onTriggerEasterEgg}
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-50 to-sky-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-700 ring-1 ring-violet-200/70 transition-transform hover:scale-105"
                  title="Click to unlock Grand Line breeze"
                >
                  <Compass className="h-3 w-3 text-sky-500" />
                  11.1° N · 77.3° E
                </button>
              </div>

              {/* Portrait + Identity */}
              <div className="mt-4 flex items-center gap-3.5 sm:mt-5 sm:gap-4">
                <div className="relative h-16 w-16 shrink-0 sm:h-20 sm:w-20">
                  <div className="royal-sky-bg absolute -inset-1 rounded-2xl opacity-30 blur-xs" />
                  <img
                    src={PROFILE.portrait}
                    alt="Sarankumar M portrait"
                    className="relative h-16 w-16 rounded-2xl border-2 border-white object-cover shadow-md sm:h-20 sm:w-20"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                    {PROFILE.fullName}
                  </h2>
                  <p className="text-xs font-medium text-violet-700">
                    B.C.A. Graduate · Web Developer
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    React.js · Java · PHP · SQL · Tailwind CSS
                  </p>
                </div>
              </div>

              {/* Quick verified metrics */}
              <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-2.5">
                <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-2 text-center sm:p-3">
                  <p className="font-display text-sm font-bold text-violet-700 sm:text-lg">8+ Mos</p>
                  <p className="text-[10px] font-medium text-slate-600 sm:text-[11px]">Industry Exp</p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-2 text-center sm:p-3">
                  <p className="font-display text-sm font-bold text-sky-700 sm:text-lg">5+</p>
                  <p className="text-[10px] font-medium text-slate-600 sm:text-[11px]">Shipped Apps</p>
                </div>
                <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-2 text-center sm:p-3">
                  <p className="font-display text-sm font-bold text-violet-700 sm:text-lg">93%</p>
                  <p className="text-[10px] font-medium text-slate-600 sm:text-[11px]">JSD Cert Score</p>
                </div>
              </div>

              {/* Focus stack pills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {['Frontend', 'Backend', 'Full-Stack', 'REST APIs', 'Clean UI'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle sea horizon wave separating Hero from About */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <SeaHorizonWave className="h-8 w-full sm:h-12" fill="#FFFFFF" />
      </div>
    </section>
  );
};
