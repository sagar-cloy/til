import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-[#050814]/88 backdrop-blur-md'
          : 'border-b border-white/[0.04] bg-[#050814]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-tight text-[#F1F5F9] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#A1B0C8]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-[#F1F5F9]'
                    : 'hover:text-[#F1F5F9]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-sm font-semibold text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#60A5FA]/50 hover:bg-white/[0.08] cursor-pointer"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-[#F1F5F9] md:hidden cursor-pointer transition-colors hover:bg-white/[0.08]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-[#070B19]/98 px-5 py-4 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base transition-colors ${
                      isActive
                        ? 'bg-white/[0.06] font-semibold text-[#F1F5F9]'
                        : 'text-[#A1B0C8] hover:bg-white/[0.04] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-white/[0.08] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="btn-primary-gradient flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              View Resume
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
