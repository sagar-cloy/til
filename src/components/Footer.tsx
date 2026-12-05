import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#040711]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-base font-bold text-[#F1F5F9]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#7C8EA8]">
            © {year} {PROFILE.name} · {PROFILE.university} ·{' '}
            <span className="font-mono tabular-nums">{PROFILE.srn}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#A1B0C8]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-[#F1F5F9]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 whitespace-nowrap text-[#93C5FD] transition-colors hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
