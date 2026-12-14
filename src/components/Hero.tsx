import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  return (
    <section id="home" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant">
            <span className="material-symbols-outlined text-primary text-label-lg" aria-hidden="true">
              location_on
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {PORTFOLIO_PROFILE.locationBadge}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="font-headline text-title-lg text-primary">
              {PORTFOLIO_PROFILE.subtitle}
            </p>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PORTFOLIO_PROFILE.heroQuote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                download
              </span>
              <span className="font-label text-label-lg">Download CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Get in Touch</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            {PORTFOLIO_PROFILE.socials.map((social) => (
              <span key={social.label} className="inline-flex items-center gap-gutter-md">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {social.icon}
                  </span>
                  <span className="font-label text-label-md">{social.label}</span>
                </a>
                <span className="text-outline-variant" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span className="font-label text-label-md">Email</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
              <SafeImage
                src={PORTFOLIO_PROFILE.heroMeshUrl}
                alt="Pranav Sreejith P AI and Data Science portfolio banner"
                className="w-full h-auto block object-cover"
                fallbackIcon="hub"
                fallbackLabel="AI & Robotics Systems"
              />
            </div>

            <div className="flex items-center gap-gutter-md">
              <SafeImage
                src={PORTFOLIO_PROFILE.avatarUrl}
                alt="Pranav Sreejith P profile photo"
                className="w-16 h-16 rounded-full object-cover object-top border border-outline-variant bg-white shrink-0"
                fallbackIcon="person"
              />
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-headline text-title-md text-on-surface">
                  {PORTFOLIO_PROFILE.batchLabel}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {PORTFOLIO_PROFILE.institutionFull}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-outline">Focus Areas</span>
                <span className="font-body text-body-sm text-on-surface">
                  {PORTFOLIO_PROFILE.focusAreas}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-outline">Academic Batch</span>
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  {PORTFOLIO_PROFILE.academicBatch}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
