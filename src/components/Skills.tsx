import { SKILLS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm text-[#93C5FD]">03. Technical Skills</p>
            <h2
              id="skills-heading"
              className="mt-2 max-w-xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
            >
              Languages &amp; web fundamentals.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1B0C8]">
            Core tools I use across coursework, data structure practice, and
            hands-on software projects.
          </p>
        </div>

        {/* 3x2 progress-free skill cards grid */}
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill) => (
            <li
              key={skill.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6 transition-colors duration-200 hover:border-[#6366F1]/45 hover:bg-[#0E1629]"
            >
              {/* Subtle top-right gradient wash on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br from-[#3B82F6]/15 to-[#7C3AED]/20 opacity-0 blur-2xl transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 px-2.5 font-mono text-sm font-medium text-[#DBEAFE]"
                  >
                    {skill.shortMark}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {skill.index}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#F1F5F9]">
                  {skill.name}
                </h3>

                <p className="mt-1.5 text-xs text-[#93C5FD]">
                  <span>{skill.category}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#475569]">
                    ·
                  </span>
                  <span className="text-[#A1B0C8]">{skill.focus}</span>
                </p>
              </div>

              <p className="relative mt-5 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-[#A1B0C8]">
                {skill.context}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
