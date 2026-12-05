import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ isOpen, onClose, onDownload }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040C]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B1120] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <h3
              id="resume-modal-title"
              className="truncate font-display text-base font-semibold text-[#F1F5F9]"
            >
              Resume Preview · Placeholder PDF
            </h3>
            <p className="truncate font-mono text-xs text-[#7C8EA8]">
              {PROFILE.resumeFilename}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onDownload}
              className="btn-primary-gradient inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-[#F1F5F9] transition-colors hover:bg-white/[0.08] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Crisp document sheet preview */}
        <div className="overflow-y-auto bg-[#070B17] p-4 sm:p-8">
          <div className="mx-auto max-w-2xl rounded-lg bg-[#F8FAFC] p-7 text-[#0F172A] shadow-lg sm:p-10">
            <div className="border-b-2 border-[#2563EB] pb-4">
              <h4 className="font-display text-2xl font-bold tracking-tight text-[#0B1120]">
                {PROFILE.name}
              </h4>
              <p className="mt-1 text-sm font-semibold text-[#3730A3]">
                {PROFILE.fullTitle}
              </p>
              <p className="mt-2 text-xs text-[#475569]">
                SRN: <span className="font-mono">{PROFILE.srn}</span> ·{' '}
                {PROFILE.university}, {PROFILE.location}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                {PROFILE.contact.email} · {PROFILE.contact.githubHandle} ·{' '}
                {PROFILE.contact.linkedinHandle}
              </p>
            </div>

            <div className="mt-5 space-y-5 text-xs leading-relaxed text-[#334155]">
              <section>
                <h5 className="font-display text-xs font-bold tracking-wide text-[#1E3A8A]">
                  Summary
                </h5>
                <p className="mt-1.5">{PROFILE.heroIntro}</p>
              </section>

              <section className="border-t border-[#E2E8F0] pt-4">
                <h5 className="font-display text-xs font-bold tracking-wide text-[#1E3A8A]">
                  Education
                </h5>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-[#0F172A]">
                    {EDUCATION.institution}, {EDUCATION.location}
                  </p>
                  <span className="font-mono text-[11px] text-[#475569]">
                    {EDUCATION.duration}
                  </span>
                </div>
                <p>
                  {EDUCATION.degree} in {EDUCATION.program} ({EDUCATION.standing})
                </p>
                <p className="mt-1 text-[#475569]">
                  Coursework: {EDUCATION.coreCoursework.join(', ')}
                </p>
              </section>

              <section className="border-t border-[#E2E8F0] pt-4">
                <h5 className="font-display text-xs font-bold tracking-wide text-[#1E3A8A]">
                  Technical Skills
                </h5>
                <p className="mt-1.5 font-semibold text-[#0F172A]">
                  {SKILLS.map((skill) => skill.name).join(' · ')}
                </p>
              </section>

              <section className="border-t border-[#E2E8F0] pt-4">
                <h5 className="font-display text-xs font-bold tracking-wide text-[#1E3A8A]">
                  Selected Projects
                </h5>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#0F172A]">
                          {project.title} — {project.subtitle}
                        </p>
                        <span className="font-mono text-[11px] text-[#475569]">
                          {project.year}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[#3730A3]">
                        {project.technologies.join(' · ')}
                      </p>
                      <p className="mt-0.5">{project.summary}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <p className="mt-7 border-t border-[#E2E8F0] pt-3 text-[11px] text-[#64748B]">
              Placeholder document generated automatically. Replace with your
              finalized resume PDF whenever ready.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
