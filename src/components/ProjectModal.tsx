import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040C]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B1120] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.18] bg-[#050814]/85 text-[#F1F5F9] backdrop-blur-sm transition-colors hover:bg-[#10192D] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <SafeImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          fallbackSubtitle={project.subtitle}
          className="aspect-[16/9] w-full"
        />

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#93C5FD]">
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

          <h3
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm font-semibold text-[#C4B5FD]">
            {project.subtitle}
          </p>

          <p className="mt-5 text-[15px] leading-relaxed text-[#A1B0C8]">
            {project.overview}
          </p>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="text-sm font-semibold text-[#F1F5F9]">
              Key Engineering Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A1B0C8]">
              {project.highlights.map((point, index) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-[#60A5FA]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-[#7C8EA8]">Technologies</p>
              <p className="mt-1 font-mono text-xs text-[#E2E8F0]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-gradient inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.08] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
