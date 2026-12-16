import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="lavender-section-bg border-y border-violet-100/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Where I've shipped & grown"
          subtitle="Real production experience building internal full-stack applications and modern React.js frontend systems."
        />

        <div className="relative mt-12 space-y-8 pl-6 sm:pl-10">
          {/* Vertical Royal Purple -> Sky Blue Timeline Line */}
          <div
            className="absolute top-2 bottom-2 left-2 w-0.5 rounded-full bg-gradient-to-b from-violet-600 via-sky-400 to-violet-200 sm:left-3.5"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline Beacon Node */}
              <div
                className="absolute -left-[23px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-violet-600 shadow-md shadow-violet-300 sm:-left-[33px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-200" />
              </div>

              <div className="rounded-3xl border border-violet-100/90 bg-white/95 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200/70">
                        {exp.durationBadge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-medium text-slate-500 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 text-slate-700">
                      <Calendar className="h-3.5 w-3.5 text-violet-600" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-sky-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
