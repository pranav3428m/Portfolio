import { useState, type FormEvent } from 'react';
import { PORTFOLIO_PROFILE, WEB3_COMMUNITIES, WORKSHOPS } from '../data/portfolio';

export function WorkshopsAndExperienceSection() {
  return (
    <section id="workshops" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Workshops Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Workshops
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Focused technical workshops in generative AI and intelligent agents.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {WORKSHOPS.map((workshop) => (
              <div
                key={workshop.id}
                className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md text-on-surface">{workshop.title}</h3>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {workshop.organizer}
                  </span>
                </div>
                {workshop.tag && (
                  <span
                    className={`font-mono text-mono-sm shrink-0 ${
                      workshop.tagColor === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {workshop.tag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Previous Experience Column */}
        <div id="experience" className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Previous Experience
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Historical Web3 collaboration and community-management involvement (approx. 2019–2022).
            </p>
          </div>

          <article className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-lg">
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-outline tabular-nums">
                  2019–2022 · Historical
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Web3 Community &amp; Collaboration
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface-variant whitespace-nowrap shrink-0">
                Past Involvement
              </span>
            </header>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Collaborated with early-stage Web3 communities on moderation, community engagement,
              and ecosystem coordination prior to starting undergraduate engineering studies.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              <span className="font-label text-label-md text-outline">Communities &amp; Projects</span>
              <div className="flex flex-wrap gap-gutter-sm">
                {WEB3_COMMUNITIES.map((community) => (
                  <span
                    key={community}
                    className="px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant font-mono text-mono-sm text-on-surface"
                  >
                    {community}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
    } catch {
      // Fallback handled gracefully
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 md:py-section">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Contact
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Open to connecting on AI/ML learning, robotics, hackathons, and technical
              collaborations.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-outline">Direct Email</span>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="font-mono text-mono-sm text-primary hover:underline truncate"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-md">{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {PORTFOLIO_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-gutter-md rounded-md bg-surface-container border border-outline-variant hover:border-primary flex items-center justify-between transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg text-on-surface">
                    {social.shortLabel}
                  </span>
                  <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Enter your name"
                  className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface placeholder:text-outline border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-outline text-title-lg pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@domain.com"
                    inputMode="email"
                    className="w-full pl-10 pr-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface placeholder:text-outline border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Write your message here..."
                className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface placeholder:text-outline border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-state-change ease-state-change"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              {submitted && (
                <p className="font-body text-body-sm text-primary" role="status" aria-live="polite">
                  Message prepared. You can also reach me directly at {PORTFOLIO_PROFILE.email}.
                </p>
              )}
              <button
                type="submit"
                className="ml-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span className="font-label text-label-lg">Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest py-gutter-lg">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-outline">
          {PORTFOLIO_PROFILE.name} · Kerala, India
        </p>
        <p className="font-mono text-mono-sm text-outline">B.Tech AI &amp; DS · RSET Kochi</p>
      </div>
    </footer>
  );
}
