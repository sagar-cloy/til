import { Download, Eye } from 'lucide-react';
import { PROFILE, RESUME_SUMMARY } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ResumeSectionProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

export function ResumeSection({
  onDownloadResume,
  onPreviewResume,
}: ResumeSectionProps) {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0B1226] via-[#0B1120] to-[#13102A] p-7 sm:p-11 lg:p-14">
          {/* Subtle atmospheric highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/22 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm text-[#93C5FD]">05. Resume</p>
              <h2
                id="resume-heading"
                className="mt-2 max-w-lg font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
              >
                Download my latest resume as PDF.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#A1B0C8]">
                A clean one-page overview covering my B.Tech CSE (AI &amp; ML)
                coursework at REVA University, programming languages, and
                selected software projects.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="btn-primary-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onPreviewResume}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#818CF8]/50 hover:bg-white/[0.08] cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                  <span>Preview Document</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-[#7C8EA8]">
                {RESUME_SUMMARY.statusNote}
              </p>
            </div>

            {/* Clean editorial summary list — no nested heavy bordered boxes */}
            <div className="border-t border-white/[0.09] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="flex items-baseline justify-between gap-4 text-xs text-[#7C8EA8]">
                <span className="font-mono text-[#CBD5E1]">
                  {PROFILE.resumeFilename}
                </span>
                <span className="whitespace-nowrap shrink-0">PDF · 1 page</span>
              </div>

              <dl className="mt-6 divide-y divide-white/[0.07]">
                {RESUME_SUMMARY.sections.map((section) => (
                  <div key={section.title} className="py-4 first:pt-0 last:pb-0">
                    <dt className="text-xs text-[#93C5FD]">{section.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#E2E8F0]">
                      {section.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
