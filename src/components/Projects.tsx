import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../data/business';
import { filterProjects } from '../utils/inquiry';
import { SafeImage } from './SafeImage';

const FILTERS: ProjectFilter[] = ['All', 'Completed', 'Ongoing', 'Waterproofing & Remodel'];

interface ProjectsProps {
  onRequestSimilar: (serviceLabel: string) => void;
}

export function Projects({ onRequestSimilar }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-[#0B0F19] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Recent Projects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
              A closer look at completed homes, ongoing RCC sites, bathroom renovations, and waterproofing work across Darbhanga.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#111827] p-1 self-start"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#D1D5DB] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#111827] text-left transition-colors duration-200 hover:border-[#3B82F6]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161F31]">
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-[#0B0F19]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#93C5FD]">{project.label}</p>
                  <div className="mt-1 flex items-end justify-between gap-4">
                    <h3 className="text-lg font-semibold leading-snug text-[#F9FAFB] sm:text-xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#D1D5DB] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F19]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-lg border border-white/15 bg-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-md bg-[#0B0F19]/80 text-[#F9FAFB] hover:bg-[#0B0F19] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#161F31]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#93C5FD]">
                <span>{selectedProject.label}</span>
                <span aria-hidden="true" className="text-[#4B5563]">·</span>
                <span className="inline-flex items-center gap-1 text-[#9CA3AF]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedProject.location}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#F9FAFB]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                {selectedProject.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-5 text-sm text-[#E5E7EB] sm:grid-cols-3">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-[#E5E7EB] hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const service = selectedProject.service;
                    setSelectedProject(null);
                    onRequestSimilar(service);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6] transition-colors cursor-pointer"
                >
                  Request a Similar Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
