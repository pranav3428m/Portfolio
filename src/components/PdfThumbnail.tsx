import { useEffect, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { SafeImage } from './SafeImage';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfThumbnailProps {
  pdfUrl: string;
  alt: string;
  fallbackImageUrl: string;
  fallbackLabel: string;
  rotation?: number;
  className?: string;
}

export function PdfThumbnail({
  pdfUrl,
  alt,
  fallbackImageUrl,
  fallbackLabel,
  rotation = 0,
  className = 'w-full h-36 object-cover object-top',
}: PdfThumbnailProps) {
  const [thumbDataUrl, setThumbDataUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setThumbDataUrl(null);
    setFailed(false);

    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });

    loadingTask.promise
      .then(async (doc) => {
        if (cancelled) return;
        const page = await doc.getPage(1);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1, rotation });
        const targetWidth = 640;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale, rotation });

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas context unavailable');
        }

        await page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        }).promise;

        if (!cancelled) {
          setThumbDataUrl(canvas.toDataURL('image/png'));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [pdfUrl, rotation]);

  if (failed) {
    return (
      <SafeImage
        src={fallbackImageUrl}
        alt={alt}
        className={className}
        fallbackIcon="verified"
        fallbackLabel={fallbackLabel}
      />
    );
  }

  if (!thumbDataUrl) {
    return (
      <div
        role="img"
        aria-label={`Loading ${alt}`}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container-lowest text-outline animate-pulse ${className}`}
      >
        <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
          description
        </span>
        <span className="font-mono text-mono-sm">Loading preview...</span>
      </div>
    );
  }

  return <img src={thumbDataUrl} alt={alt} className={className} />;
}
