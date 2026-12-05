import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { NAV_LINKS, PROFILE, type ProjectItem } from './data/portfolio';
import { downloadPlaceholderResume } from './utils/resumePdf';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SectionMarquee } from './components/SectionMarquee';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';
import { ResumeModal } from './components/ResumeModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const handleDownloadResume = useCallback(() => {
    downloadPlaceholderResume();
    setDownloadNotice(`Downloaded ${PROFILE.resumeFilename}`);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setDownloadNotice(null);
    }, 3500);
  }, []);

  return (
    <div className="min-h-screen bg-[#050814] text-[#F1F5F9]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <main id="main-content">
          <Hero onDownloadResume={handleDownloadResume} />
          <SectionMarquee />
          <About />
          <Education />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <ResumeSection
            onDownloadResume={handleDownloadResume}
            onPreviewResume={() => setIsResumeOpen(true)}
          />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onDownload={handleDownloadResume}
        />

        {downloadNotice ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#3B82F6]/35 bg-[#0B1120]/95 px-4 py-3 text-xs font-semibold text-[#F1F5F9] shadow-xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
            <span>{downloadNotice}</span>
          </div>
        ) : null}
      </div>
  );
}
