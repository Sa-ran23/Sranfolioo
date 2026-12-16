import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { SailboatSilhouette } from '../ui/AnimeMotifs';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onScrollTo: (id: string) => void;
  onTriggerEasterEgg: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollTo, onTriggerEasterEgg }) => {
  return (
    <footer className="border-t border-violet-100 bg-gradient-to-b from-white to-violet-50/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onTriggerEasterEgg}
              title="Set sail — Inspired by adventure & clean architecture"
              className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-2 transition-transform hover:-translate-y-0.5 hover:border-violet-300"
              aria-label="Sailboat adventure icon"
            >
              <SailboatSilhouette className="h-6 w-6" />
            </button>
            <div>
              <p className="font-display text-sm font-bold text-slate-900">
                {PROFILE.fullName}
              </p>
              <p className="text-xs text-slate-500">
                Web Developer · React.js, Java & Full-Stack
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo(link.id);
                }}
                className="text-xs font-medium text-slate-600 transition-colors hover:text-violet-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-sky-300 hover:text-sky-600"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => onScrollTo('home')}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-100"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-violet-100/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {CURRENT_YEAR} {PROFILE.fullName}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            Tiruppur, Tamil Nadu · Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
