import { ArrowDownRight, Download } from 'lucide-react';
import { HERO_SUMMARY_STRIP, PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({ onDownloadResume }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-20"
    >
      {/* Subtle atmospheric radial gradient behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-12 h-80 w-80 rounded-full bg-gradient-to-br from-[#2563EB]/18 via-[#4F46E5]/12 to-[#7C3AED]/16 blur-3xl"
      />

      {/* Split-screen hero with matching column heights */}
      <div className="relative grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left typographic anchor */}
        <div className="animate-hero-enter flex flex-col justify-center lg:col-span-7">
          <p className="text-sm text-[#A1B0C8]">
            <span>{PROFILE.university}</span>
            <span aria-hidden="true" className="mx-2 text-[#475569]">
              ·
            </span>
            <span>{PROFILE.location}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(3.25rem,7.2vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.035em] text-gradient-brand"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-5 font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-snug font-semibold tracking-tight text-[#E2E8F0]">
            {PROFILE.fullTitle}
          </p>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#A1B0C8]">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-primary-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0B1120] px-6 py-3 text-sm font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#818CF8]/50 hover:bg-[#10192D] hover:text-white cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right visual anchor at matching height */}
        <div className="animate-hero-enter lg:col-span-5">
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080E1E] sm:min-h-[360px] lg:min-h-[430px]">
            <SafeImage
              src={PROFILE.heroImageUrl}
              alt={PROFILE.heroImageAlt}
              fallbackTitle="Sagar · AI & ML"
              fallbackSubtitle="REVA University"
              loading="eager"
              className="h-full w-full"
              imgClassName="transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-transparent to-[#2563EB]/10"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-xs text-[#CBD5E1]">
              <span>B.Tech CSE · AI &amp; ML</span>
              <span className="font-mono tabular-nums text-[#93C5FD]">
                {PROFILE.srn}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip directly below the hero split */}
      <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-white/[0.08] py-6 lg:grid-cols-4">
        {HERO_SUMMARY_STRIP.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <dt className="text-xs text-[#7C8EA8]">{item.label}</dt>
            <dd
              className={`text-sm font-semibold text-[#F1F5F9] sm:text-base ${
                'mono' in item && item.mono ? 'font-mono tabular-nums' : ''
              }`}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
