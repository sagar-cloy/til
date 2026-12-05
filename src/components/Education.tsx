import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-y border-white/[0.06] bg-[#070C1B]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm text-[#93C5FD]">02. Education</p>
          <h2
            id="education-heading"
            className="mt-2 max-w-2xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
          >
            Academic foundation in computer science &amp; AI.
          </h2>

          <article className="mt-12 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1120]">
            <div className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED]" />

            <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
              {/* Primary degree details */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#93C5FD]">
                  <span className="font-mono tabular-nums">{EDUCATION.duration}</span>
                  <span aria-hidden="true" className="text-[#475569]">
                    ·
                  </span>
                  <span>{EDUCATION.standing}</span>
                  <span aria-hidden="true" className="text-[#475569]">
                    ·
                  </span>
                  <span>{EDUCATION.location}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl">
                  {EDUCATION.institution}
                </h3>

                <p className="mt-2 text-base font-semibold text-[#C4B5FD]">
                  {EDUCATION.degree} — {EDUCATION.program}
                </p>

                <p className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-[#A1B0C8]">
                  {EDUCATION.description}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
                  {EDUCATION.highlights.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs text-[#7C8EA8]">{item.label}</dt>
                      <dd
                        className={`mt-1 text-sm font-semibold text-[#F1F5F9] ${
                          item.label === 'University SRN'
                            ? 'font-mono tabular-nums'
                            : ''
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Relevant coursework list separated by subtle hairlines */}
              <div className="border-t border-white/[0.08] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <h4 className="text-sm font-semibold text-[#E2E8F0]">
                  Core Academic Focus
                </h4>
                <ul className="mt-4 divide-y divide-white/[0.06]">
                  {EDUCATION.coreCoursework.map((course, idx) => (
                    <li
                      key={course}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm text-[#A1B0C8]"
                    >
                      <span>{course}</span>
                      <span className="font-mono text-xs tabular-nums text-[#64748B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
