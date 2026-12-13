import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

interface HeaderProps {
  onOpenCv: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenCv, onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface-container-low/85 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="inline-flex items-center gap-gutter-sm shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-primary font-mono text-mono-md">
            {PORTFOLIO_PROFILE.monogram}
          </span>
          <span className="font-headline text-title-md text-on-surface whitespace-nowrap">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">Download CV</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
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
