import { useState } from 'react';
import { SKILL_CARDS, SKILL_FILTERS, type SkillCategoryKey } from '../data/portfolio';

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryKey>('all');

  const visibleCards = SKILL_CARDS.filter(
    (card) => activeFilter === 'all' || card.category === activeFilter
  );

  return (
    <section id="skills" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Technical Skills
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Core languages, AI fundamentals, hardware platforms, and technical domains I work with.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter skill categories"
          >
            {SKILL_FILTERS.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-secondary-container text-on-secondary-container border-secondary'
                      : 'bg-surface-container-high text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className={`h-full flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-surface-container border border-outline-variant ${
                card.spanTwoOnLg && activeFilter === 'all' ? 'md:col-span-1 lg:col-span-2' : ''
              }`}
            >
              <header className="flex items-center gap-gutter-sm">
                <span
                  className={`material-symbols-outlined text-title-lg ${
                    card.iconColor === 'secondary' ? 'text-secondary' : 'text-primary'
                  }`}
                  aria-hidden="true"
                >
                  {card.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{card.title}</h3>
              </header>

              <div className="flex flex-wrap gap-gutter-sm">
                {card.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
