import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const PROFILE_FACTS = [
  { label: 'Full Name', value: PROFILE.name },
  { label: 'University', value: PROFILE.university },
  { label: 'Student SRN', value: PROFILE.srn, mono: true },
  { label: 'Academic Standing', value: `${PROFILE.yearStanding} · B.Tech` },
  { label: 'Discipline', value: 'CSE (AI & ML)' },
  { label: 'Location', value: PROFILE.location },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <Reveal>
        <p className="text-sm text-[#93C5FD]">01. About Me</p>
        <h2
          id="about-heading"
          className="mt-2 max-w-2xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
        >
          Curious about systems, focused on building practical software.
        </h2>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait column */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1120] p-2.5">
                <SafeImage
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  fallbackTitle={PROFILE.name}
                  fallbackSubtitle={`SRN ${PROFILE.srn}`}
                  className="aspect-[3/4] w-full rounded-[10px]"
                  imgClassName="object-top"
                />
                <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-[#7C8EA8]">
                  <span>Profile photo placeholder</span>
                  <span className="font-mono tabular-nums text-[#A1B0C8]">
                    {PROFILE.srn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & structured facts column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5 text-[15.5px] leading-[1.72] text-[#A1B0C8]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[66ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              {PROFILE_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 border-b border-white/[0.06] pb-4"
                >
                  <dt className="text-xs text-[#7C8EA8]">{fact.label}</dt>
                  <dd
                    className={`text-sm font-semibold text-[#F1F5F9] ${
                      'mono' in fact && fact.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
