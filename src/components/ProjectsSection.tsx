import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Web & Database',
  'Backend & Data',
  'Systems & Logic',
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#050508] py-20"
    >
      {/* Subtle Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="mb-14 overflow-hidden border-y border-white/[0.06] bg-[#08090d] py-3"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-medium tracking-wider text-zinc-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Practical Software Builds</span>
              <span className="text-[#3b82f6]">·</span>
              <span>React & Modern Frontend</span>
              <span className="text-[#8b5cf6]">·</span>
              <span>Python & Relational SQL</span>
              <span className="text-[#3b82f6]">·</span>
              <span>C Systems Foundations</span>
              <span className="text-[#8b5cf6]">·</span>
              <span>Supabase & MySQL Storage</span>
              <span className="text-[#3b82f6]">·</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#a78bfa]">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Practical Builds & Applications
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Representative applications demonstrating full-stack problem solving across C,
              Python, React, MySQL, and Supabase. Click any build to inspect its architecture.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d0e14] p-1 shrink-0"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0e14] transition-all duration-200 hover:-translate-y-1 hover:border-[#3b82f6]/45"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.07] bg-[#08090d]">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d0e14]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#60a5fa]">{project.category}</p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#93c5fd]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <p className="font-mono text-xs text-zinc-400 truncate pr-3">
                      {project.stack.join(' · ')}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#a78bfa] shrink-0">
                      <span>Inspect</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#0d0e14] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#050508]/90 text-zinc-200 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#050508]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackLabel={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-medium text-[#60a5fa]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-zinc-300">
                  {selectedProject.stack.join(' · ')}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selectedProject.details}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Architecture & Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8b5cf6]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
