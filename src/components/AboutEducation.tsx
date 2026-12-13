import { CURRENTLY_EXPLORING, EDUCATION_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            About Me
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Based in Kerala, India, I am a second-year B.Tech student in Artificial Intelligence and
            Data Science at Rajagiri School of Engineering &amp; Technology (RSET), Kochi. My
            academic path centers on building strong foundations in programming, machine learning,
            and intelligent systems while staying hands-on with emerging tools and hardware.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
            <div className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-outline">Institution</span>
              <span className="font-body text-title-md text-on-surface">
                {PORTFOLIO_PROFILE.institutionShort}
              </span>
            </div>
            <div className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-outline">Degree &amp; Year</span>
              <span className="font-body text-title-md text-on-surface">
                {PORTFOLIO_PROFILE.degreeYear}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-surface-container border border-outline-variant">
            <header className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-secondary text-title-lg"
                aria-hidden="true"
              >
                explore
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">Currently Exploring</h3>
            </header>
            <ul className="flex flex-col gap-gutter-md">
              {CURRENTLY_EXPLORING.map((item) => (
                <li key={item.text} className="flex items-start gap-gutter-sm">
                  <span
                    className={`material-symbols-outlined text-title-md mt-0.5 shrink-0 ${
                      item.color === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">{item.text}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Education
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Academic progression in Artificial Intelligence, Data Science, and foundational schooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {EDUCATION_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-surface-container border border-outline-variant"
            >
              <header className="flex flex-col gap-gutter-xs">
                <span
                  className={`font-mono text-mono-sm ${
                    item.periodColor === 'secondary' ? 'text-secondary' : 'text-primary'
                  } ${item.tabular ? 'tabular-nums' : ''}`}
                >
                  {item.period}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{item.institution}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.degree}</p>
              </header>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center gap-gutter-sm text-on-surface-variant">
                <span
                  className={`material-symbols-outlined text-title-md ${
                    item.periodColor === 'secondary' ? 'text-secondary' : 'text-primary'
                  }`}
                  aria-hidden="true"
                >
                  school
                </span>
                <span className="font-body text-body-sm">{item.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
