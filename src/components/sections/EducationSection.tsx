import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Users } from 'lucide-react';
import { EDUCATION_AND_CERTS } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export const EducationSection: React.FC = () => {
  const iconMap = {
    degree: GraduationCap,
    certification: Award,
    leadership: Users,
  };

  return (
    <section id="education" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic foundation, training & leadership"
          subtitle="Formal computer applications education paired with certified software development training and campus leadership."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {EDUCATION_AND_CERTS.map((item, idx) => {
            const Icon = iconMap[item.kind];
            const isDegree = item.kind === 'degree';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col justify-between rounded-3xl border p-5 transition-shadow duration-200 hover:shadow-lg hover:shadow-violet-100/50 sm:p-6 ${
                  isDegree
                    ? 'border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/70'
                    : 'border-slate-200/85 bg-white hover:border-violet-200'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        isDegree
                          ? 'royal-sky-bg text-white shadow-md shadow-violet-200'
                          : 'bg-violet-50 text-violet-700 ring-1 ring-violet-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-[11px] font-semibold text-sky-700 ring-1 ring-sky-200/60">
                        {item.metric}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-violet-700">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
