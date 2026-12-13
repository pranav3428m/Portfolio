import { useEffect, useState } from 'react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

interface HeaderProps {
  onOpenCv: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenCv, onOpenMobileMenu }: HeaderProps) {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface-container-low/90 backdrop-blur-md border-b border-outline-variant/80">
      <div className="max-w-[1200px] mx-auto px-4 min-[900px]:px-6 py-3.5 flex items-center justify-between gap-4 xl:gap-8">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[8px]"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-surface-container-high border border-outline-variant text-primary font-mono text-mono-md">
            {PORTFOLIO_PROFILE.monogram}
          </span>
          <span className="font-headline text-title-md text-on-surface whitespace-nowrap">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden min-[900px]:flex items-center gap-3.5 lg:gap-5 xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-[13px] lg:text-[14px] leading-5 font-semibold tracking-[0.1px] transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">Download CV</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="min-[900px]:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
