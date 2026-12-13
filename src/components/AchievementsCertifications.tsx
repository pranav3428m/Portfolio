import { ACHIEVEMENT_CTF, CERTIFICATIONS, type CertificateItem } from '../data/portfolio';
import { PdfThumbnail } from './PdfThumbnail';
import { SafeImage } from './SafeImage';

interface PreviewProps {
  onPreviewCert: (cert: CertificateItem) => void;
}

export function AchievementsSection({ onPreviewCert }: PreviewProps) {
  return (
    <section id="achievements" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Achievements
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Competitive cybersecurity recognition, presented separately from coursework certifications.
          </p>
        </div>

        <article className="rounded-lg bg-surface-container-high border border-tertiary/40 p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex items-start gap-gutter-lg">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-tertiary-container text-on-tertiary-container shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                emoji_events
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-full bg-surface-container-lowest border border-tertiary/40">
                <span className="font-label text-label-md text-tertiary">
                  {ACHIEVEMENT_CTF.category}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface">
                {ACHIEVEMENT_CTF.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Organiser: {ACHIEVEMENT_CTF.issuer}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-gutter-sm shrink-0 pt-gutter-md md:pt-0 border-t md:border-t-0 border-outline-variant">
            <span className="font-label text-label-md text-outline">Competition Date</span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {ACHIEVEMENT_CTF.badgeText}
            </span>
            <button
              type="button"
              onClick={() => onPreviewCert(ACHIEVEMENT_CTF)}
              className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                visibility
              </span>
              <span className="font-label text-label-md">Preview Certificate</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export function CertificationsSection({ onPreviewCert }: PreviewProps) {
  return (
    <section id="certifications" className="py-16 md:py-section border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Certifications
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Verified coursework and technical credentials with certificate image previews and issuing details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-state-change ease-state-change"
            >
              <div className="flex flex-col gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onPreviewCert(cert)}
                  aria-label={`Preview ${cert.title} certificate`}
                  className="rounded overflow-hidden border border-outline-variant bg-surface-container-lowest block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                >
                  {cert.pdfUrl ? (
                    <PdfThumbnail
                      pdfUrl={cert.pdfUrl}
                      alt={cert.imageAlt}
                      fallbackImageUrl={cert.imageUrl}
                      fallbackLabel={cert.title}
                      rotation={cert.pdfRotation ?? 0}
                      className="w-full h-36 object-cover object-top"
                    />
                  ) : (
                    <SafeImage
                      src={cert.imageUrl}
                      alt={cert.imageAlt}
                      className="w-full h-36 object-cover object-top"
                      fallbackIcon="verified"
                      fallbackLabel={cert.title}
                    />
                  )}
                </button>

                <header className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-label text-label-md ${
                      cert.categoryAccent === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {cert.category}
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface">{cert.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{cert.issuer}</p>
                </header>

                <p
                  className={`${
                    cert.summaryMono ? 'font-mono text-mono-sm tabular-nums' : 'font-body text-body-sm'
                  } ${cert.summaryTone === 'surface' ? 'text-on-surface' : 'text-outline'}`}
                >
                  {cert.summaryLine}
                </p>
              </div>

              <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onPreviewCert(cert)}
                  className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    visibility
                  </span>
                  <span className="font-label text-label-md">Preview Certificate</span>
                </button>
                <span
                  className={
                    cert.badgeMono
                      ? 'font-mono text-mono-sm text-outline'
                      : 'font-label text-label-md text-primary'
                  }
                >
                  {cert.badgeText}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
