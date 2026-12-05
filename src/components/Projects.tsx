import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import {
  PROJECT_FILTERS,
  filterProjects,
  getFilterCount,
  type ProjectFilterOption,
} from '../utils/portfolioFilters';
import { SafeImage } from './SafeImage';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterOption>('All');
  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  const showFeaturedLayout = activeFilter === 'All' && visibleProjects.length > 0;
  const featuredProject = showFeaturedLayout ? visibleProjects[0] : null;
  const gridProjects = showFeaturedLayout
    ? visibleProjects.slice(1)
    : visibleProjects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-y border-white/[0.06] bg-[#070C1B]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm text-[#93C5FD]">04. Selected Projects</p>
              <h2
                id="projects-heading"
                className="mt-2 max-w-xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
              >
                Ideas turned into working software.
              </h2>
            </div>

            {/* Interactive filter segmented control */}
            <div
              role="group"
              aria-label="Filter projects by technology"
              className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B1120] p-1"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                const count = getFilterCount(PROJECTS, filter);
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white'
                        : 'text-[#A1B0C8] hover:bg-white/[0.05] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`ml-1.5 font-mono tabular-nums ${
                        isSelected ? 'text-white/85' : 'text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-6" data-testid="projects-list">
            {/* Featured full-width bento showcase card (AttendEase) */}
            {featuredProject ? (
              <article className="group grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1120] transition-colors duration-200 hover:border-[#6366F1]/45 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <SafeImage
                    src={featuredProject.imageUrl}
                    alt={featuredProject.imageAlt}
                    fallbackTitle={featuredProject.title}
                    fallbackSubtitle={featuredProject.subtitle}
                    className="aspect-[16/10] w-full lg:aspect-auto lg:h-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#93C5FD]">
                      <span className="font-mono tabular-nums">
                        {featuredProject.index}
                      </span>
                      <span aria-hidden="true" className="text-[#475569]">
                        ·
                      </span>
                      <span>Featured Project</span>
                      <span aria-hidden="true" className="text-[#475569]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#7C8EA8]">
                        {featuredProject.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                      {featuredProject.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#C4B5FD]">
                      {featuredProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#A1B0C8] sm:text-[15px]">
                      {featuredProject.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/[0.07] pt-5">
                    {/* Clean unboxed technology tags */}
                    <p className="font-mono text-xs text-[#7C8EA8]">
                      {featuredProject.technologies.join(' · ')}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(featuredProject)}
                        aria-label={`View details for ${featuredProject.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#60A5FA]/50 hover:bg-white/[0.08] cursor-pointer"
                      >
                        <span>View details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${featuredProject.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#A1B0C8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F1F5F9]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub repo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ) : null}

            {/* Secondary / filtered project cards */}
            <div
              className={`grid grid-cols-1 gap-6 ${
                gridProjects.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
              }`}
            >
              {gridProjects.map((project) => (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1120] transition-colors duration-200 hover:border-[#6366F1]/45 ${
                    gridProjects.length === 1 ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : ''
                  }`}
                >
                  <div className={gridProjects.length === 1 ? 'lg:col-span-6' : ''}>
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.subtitle}
                      className={`aspect-[4/3] w-full ${
                        gridProjects.length === 1 ? 'lg:aspect-auto lg:h-full' : ''
                      }`}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      gridProjects.length === 1 ? 'lg:col-span-6' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#93C5FD]">
                        <span className="font-mono tabular-nums">{project.index}</span>
                        <span aria-hidden="true" className="text-[#475569]">
                          ·
                        </span>
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="text-[#475569]">
                          ·
                        </span>
                        <span className="font-mono tabular-nums text-[#7C8EA8]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F1F5F9] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#C4B5FD]">
                        {project.subtitle}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-[#A1B0C8]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-white/[0.07] pt-5">
                      <p className="font-mono text-xs text-[#7C8EA8]">
                        {project.technologies.join(' · ')}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`View details for ${project.title}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#60A5FA]/50 hover:bg-white/[0.08] cursor-pointer"
                        >
                          <span>View details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repository for ${project.title}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#A1B0C8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F1F5F9]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub repo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs text-[#7C8EA8]">
            GitHub repository links currently use placeholder URLs and can be
            updated directly in the portfolio data module.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
