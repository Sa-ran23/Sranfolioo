import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
import { DeskMasterPreview, FaqAdminPreview } from '../ui/AnimeMotifs';
import { SectionHeading } from '../ui/SectionHeading';
import { GithubIcon } from '../ui/SocialIcons';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'React & Frontend',
  'Java & Backend',
  'Full-Stack & Web',
];

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const renderPreview = (project: ProjectItem) => {
    if (project.image) {
      return (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      );
    }
    if (project.previewType === 'faq-admin') {
      return <FaqAdminPreview />;
    }
    if (project.previewType === 'desk-master') {
      return <DeskMasterPreview />;
    }
    return null;
  };

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Selected builds & engineering work"
            subtitle="Real-world applications across React.js, Core Java, PHP, SQL, and REST API integrations."
          />

          <div
            className="flex w-full flex-wrap gap-1.5 rounded-2xl border border-violet-100 bg-violet-50/50 p-1.5 lg:w-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-600 hover:text-violet-700'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-tab-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="royal-sky-bg absolute inset-0 rounded-xl shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-sm transition-shadow duration-300 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
              >
                {/* Visual Preview */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-slate-50"
                >
                  {renderPreview(project)}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700 ring-1 ring-violet-100">
                      {project.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-violet-700">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-100 bg-violet-50/70 px-2.5 py-0.5 text-[11px] font-medium text-violet-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-100"
                        >
                          Live
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.isInternal && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">
                          <Lock className="h-3 w-3" />
                          Internal
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 transition-colors hover:text-sky-600"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 backdrop-blur-xs sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-violet-100 bg-white shadow-2xl sm:rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm transition-colors hover:bg-violet-50 hover:text-violet-700"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                {renderPreview(selectedProject)}
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 font-mono text-xs font-semibold text-violet-700">
                    {selectedProject.date}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-700">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900">
                    <Sparkles className="h-4 w-4 text-violet-600" />
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-200/80 bg-violet-50/70 px-3 py-1 text-xs font-semibold text-violet-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:flex-wrap">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="royal-sky-bg inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-transform hover:-translate-y-0.5 sm:w-auto"
                    >
                      Visit Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-300 hover:text-violet-700 sm:w-auto"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View Source on GitHub
                    </a>
                  )}
                  {selectedProject.isInternal && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700">
                      <Lock className="h-3.5 w-3.5" />
                      Built for internal organization use at AV7 SCM HO
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
