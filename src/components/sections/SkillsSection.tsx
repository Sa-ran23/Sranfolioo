import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS, type SkillCategory } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend & Java',
  'Databases',
  'Tools & Core',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="lavender-section-bg border-y border-violet-100/80 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools & technologies I build with"
            subtitle="A balanced full-stack toolkit spanning modern React frontends, Core Java & PHP backends, and relational/NoSQL databases."
          />

          {/* Interactive Category Filter */}
          <div
            className="flex w-full flex-wrap gap-1.5 rounded-2xl border border-violet-100 bg-white/85 p-1.5 shadow-xs lg:w-auto"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-600 hover:text-violet-700'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="royal-sky-bg absolute inset-0 -z-0 rounded-xl shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Skill Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const isPurple = skill.accent === 'purple';
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-violet-100/90 bg-white/95 p-5 shadow-xs transition-shadow duration-200 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/50"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-transform duration-200 group-hover:scale-105 ${
                        isPurple
                          ? 'bg-gradient-to-br from-violet-100 to-purple-50 text-violet-700 ring-1 ring-violet-200/80'
                          : 'bg-gradient-to-br from-sky-100 to-cyan-50 text-sky-700 ring-1 ring-sky-200/80'
                      }`}
                    >
                      {skill.glyph}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {skill.name}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            isPurple
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-sky-50 text-sky-700'
                          }`}
                        >
                          {skill.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {skill.summary}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
