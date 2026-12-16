import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, Layers, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Layers,
      title: 'Frontend Craft',
      text: 'Building responsive, accessible interfaces with React.js, Tailwind CSS, and smooth UI states.',
      tint: 'bg-sky-50 text-sky-600 border-sky-100',
    },
    {
      icon: Terminal,
      title: 'Backend & Java',
      text: 'Writing modular Core Java, PHP, and Node.js services backed by MySQL and MongoDB.',
      tint: 'bg-violet-50 text-violet-600 border-violet-100',
    },
    {
      icon: Sparkles,
      title: 'Explorer Mindset',
      text: 'Inspired by continuous learning, clean architecture, and shipping meaningful software.',
      tint: 'bg-violet-50 text-violet-600 border-violet-100',
    },
  ];

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by curiosity, grounded in full-stack fundamentals"
          subtitle="From internal enterprise tools in PHP & SQL to modern React.js interfaces and Core Java systems."
        />

        <div className="mt-10 grid items-center gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-xs px-1 sm:max-w-sm sm:px-0">
              {/* Decorative sky & royal purple offset backdrop */}
              <div className="royal-sky-bg absolute -right-2 -bottom-2 h-full w-full rounded-3xl opacity-20 sm:-right-3 sm:-bottom-3" />
              <div className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white p-2.5 shadow-lg shadow-violet-100/50">
                <img
                  src={PROFILE.portrait}
                  alt="Sarankumar M"
                  className="aspect-[4/4.2] w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      {PROFILE.fullName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {PROFILE.location}
                    </p>
                  </div>
                  <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
                    BCA · 2024
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Languages */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Spoken Languages Card */}
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/50 via-white to-sky-50/50 p-5">
              <div className="mb-3 flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-violet-600" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Languages Spoken
                </h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{lang.name}</span>
                      <span className="text-slate-500">{lang.level}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-violet-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="royal-sky-bg h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Engineering Pillars */}
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md hover:shadow-violet-100/40"
                  >
                    <div
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${item.tint}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="mt-2.5 font-display text-sm font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
