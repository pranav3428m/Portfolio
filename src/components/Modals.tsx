import { useEffect, useRef, useState } from 'react';
import {
  CV_SUMMARY_TEXT,
  NAV_LINKS,
  type CertificateItem,
} from '../data/portfolio';
import { PdfCanvasViewer } from './PdfCanvasViewer';
import { SafeImage } from './SafeImage';

interface CertificateModalProps {
  cert: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ cert, onClose }: CertificateModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (cert && !dialog.open) {
      dialog.showModal();
    } else if (!cert && dialog.open) {
      dialog.close();
    }
  }, [cert]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="cert-modal-title"
      aria-describedby="cert-modal-desc"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-lg bg-surface-container-low text-on-surface border border-outline-variant p-0 backdrop:bg-surface-container-lowest/80 backdrop:backdrop-blur-md"
    >
      <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <h2 id="cert-modal-title" className="font-headline text-title-lg text-on-surface">
            {cert?.modalTitle || 'Certificate Preview'}
          </h2>
          <p id="cert-modal-desc" className="font-body text-body-sm text-primary">
            {cert?.modalIssuer || 'Issuing organisation'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high text-on-surface-variant hover:text-primary border border-outline-variant cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
          {cert &&
            (cert.pdfUrl ? (
              <PdfCanvasViewer
                key={`${cert.id}-pdf`}
                pdfUrl={cert.pdfUrl}
                title={cert.modalTitle}
                fallbackImageUrl={cert.imageUrl}
                defaultRotation={cert.pdfRotation ?? 0}
              />
            ) : (
              <SafeImage
                key={`${cert.id}-img`}
                src={cert.imageUrl}
                alt={`${cert.modalTitle} preview`}
                className="w-full h-80 object-contain bg-surface-container-lowest"
                fallbackIcon="verified"
                fallbackLabel={cert.modalTitle}
              />
            ))}
        </div>
        {cert?.meta && <p className="font-body text-body-md text-on-surface">{cert.meta}</p>}
        {cert?.verify && <p className="font-mono text-mono-sm text-outline">{cert.verify}</p>}
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-gutter-sm p-gutter-lg border-t border-outline-variant">
        {cert?.pdfUrl && (
          <a
            href={cert.pdfUrl}
            download={cert.pdfFilename || true}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">Download PDF</span>
          </a>
        )}
        <button
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary whitespace-nowrap cursor-pointer"
        >
          <span className="font-label text-label-lg">Close</span>
        </button>
      </footer>
    </dialog>
  );
}

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setCopied(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCopyCv = async () => {
    try {
      await navigator.clipboard.writeText(CV_SUMMARY_TEXT);
    } catch {
      // Fallback handled gracefully
    }
    setCopied(true);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([CV_SUMMARY_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Pranav_Sreejith_P_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="cv-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-lg bg-surface-container-low text-on-surface border border-outline-variant p-0 backdrop:bg-surface-container-lowest/80 backdrop:backdrop-blur-md"
    >
      <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <h2 id="cv-modal-title" className="font-headline text-title-lg text-on-surface">
            Curriculum Vitae — Pranav Sreejith P
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            B.Tech Artificial Intelligence &amp; Data Science · RSET Kochi (2025–2029)
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close CV preview"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high text-on-surface-variant hover:text-primary border border-outline-variant cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="p-gutter-lg flex flex-col gap-gutter-md max-h-96 overflow-y-auto">
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-lg text-primary">Education</h3>
          <p className="font-body text-body-sm text-on-surface">
            Rajagiri School of Engineering &amp; Technology (2025–2029) — B.Tech Artificial
            Intelligence &amp; Data Science
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            MES Central School, Kozhikode — Class 10 &amp; Class 12
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-lg text-primary">Achievement</h3>
          <p className="font-body text-body-sm text-on-surface">
            SWITF Capture the Flag (CTF) – 3rd Prize · RSET IT Department (13 March 2026)
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-lg text-primary">Technical Skills</h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            C, Python, Java, HTML, Machine Learning fundamentals, Generative AI, AI Agents, Basics
            of Robotics, Arduino, Raspberry Pi, Cybersecurity, Automation, Problem solving.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-label text-label-lg text-primary">Certifications &amp; Workshops</h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            NPTEL Intro to ML (79%, Elite), Kerala Cyber Security First Responder, IEEE English for
            Engineers, Tech Mahindra Time Management, IEEE/CoE Kallooppara Intro to Java; NIT
            Calicut GenAI Workshop (3 days), RSET Agents Deep Dive, CONFLUENCE 2.0 &amp; 3.0.
          </p>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-lg border-t border-outline-variant">
        {copied && (
          <span className="font-body text-body-sm text-primary" role="status" aria-live="polite">
            CV summary copied to clipboard.
          </span>
        )}
        <div className="flex flex-wrap items-center gap-gutter-sm ml-auto">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">Save TXT</span>
          </button>
          <button
            type="button"
            onClick={handleCopyCv}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              content_copy
            </span>
            <span className="font-label text-label-lg">Copy CV Summary</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary whitespace-nowrap cursor-pointer"
          >
            <span className="font-label text-label-lg">Close</span>
          </button>
        </div>
      </footer>
    </dialog>
  );
}

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenCv: () => void;
}

export function MobileDrawer({ open, onClose, onOpenCv }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="mobile-drawer-title"
      className="w-80 max-w-full min-h-screen m-0 ml-auto bg-surface-container-low text-on-surface border-l border-outline-variant p-gutter-lg backdrop:bg-surface-container-lowest/80 backdrop:backdrop-blur-md"
    >
      <header className="flex items-center justify-between mb-gutter-lg">
        <h2 id="mobile-drawer-title" className="font-headline text-title-lg text-on-surface">
          Navigation
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high text-on-surface-variant border border-outline-variant cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <nav className="flex flex-col gap-gutter-sm">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="px-3 py-2 rounded hover:bg-surface-container-high font-label text-label-lg text-on-surface"
          >
            {link.label}
          </a>
        ))}
        <div className="pt-gutter-md mt-gutter-sm border-t border-outline-variant">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCv();
            }}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">Download CV</span>
          </button>
        </div>
      </nav>
    </dialog>
  );
}
