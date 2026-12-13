import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { SafeImage } from './SafeImage';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  pdfUrl: string;
  title: string;
  fallbackImageUrl: string;
  defaultRotation?: number;
}

export function PdfCanvasViewer({
  pdfUrl,
  title,
  fallbackImageUrl,
  defaultRotation = 0,
}: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [rotation, setRotation] = useState(defaultRotation);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    setPageNumber(1);
    setRotation(defaultRotation);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [pdfUrl, defaultRotation]);

  useEffect(() => {
    if (!pdfDoc) return;
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      try {
        setLoading(true);
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const baseViewport = page.getViewport({ scale: 1, rotation });
        const measuredWidth = container.clientWidth > 0 ? container.clientWidth : 680;
        const availableWidth = Math.max(measuredWidth - 24, 300);
        const fitScale = (availableWidth / baseViewport.width) * zoom;
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        const viewport = page.getViewport({ scale: fitScale * outputScale, rotation });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / outputScale)}px`;
        canvas.style.height = `${Math.floor(viewport.height / outputScale)}px`;

        const context = canvas.getContext('2d');
        if (!context) return;

        renderTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
        });
        await renderTask.promise;
        if (!cancelled) setLoading(false);
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== 'RenderingCancelledException') {
          setError(true);
          setLoading(false);
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, rotation, zoom]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-gutter-sm p-gutter-md bg-surface-container-lowest">
        <SafeImage
          src={fallbackImageUrl}
          alt={`${title} preview`}
          className="w-full h-80 object-contain bg-surface-container-lowest"
          fallbackIcon="verified"
          fallbackLabel={title}
        />
        <p className="font-body text-body-sm text-outline">
          Showing certificate snapshot. Use Download PDF below to save the original document.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-surface-container-lowest">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md py-2 border-b border-outline-variant bg-surface-container">
        <div className="flex items-center gap-gutter-xs">
          {numPages > 1 ? (
            <>
              <button
                type="button"
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber <= 1}
                aria-label="Previous page"
                className="inline-flex items-center justify-center w-7 h-7 rounded bg-surface-container-high text-on-surface border border-outline-variant disabled:opacity-40 hover:border-primary cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums px-1">
                {pageNumber} / {numPages}
              </span>
              <button
                type="button"
                onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                disabled={pageNumber >= numPages}
                aria-label="Next page"
                className="inline-flex items-center justify-center w-7 h-7 rounded bg-surface-container-high text-on-surface border border-outline-variant disabled:opacity-40 hover:border-primary cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </>
          ) : (
            <span className="font-mono text-mono-sm text-on-surface-variant">PDF · Page 1</span>
          )}
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
            disabled={zoom <= 0.75}
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-7 h-7 rounded bg-surface-container-high text-on-surface border border-outline-variant disabled:opacity-40 hover:border-primary cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              remove
            </span>
          </button>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums min-w-[44px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
            disabled={zoom >= 2}
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-7 h-7 rounded bg-surface-container-high text-on-surface border border-outline-variant disabled:opacity-40 hover:border-primary cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              add
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRotation((r) => (r + 90) % 360)}
            aria-label="Rotate 90 degrees"
            title="Rotate 90°"
            className="inline-flex items-center justify-center w-7 h-7 ml-1 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              rotate_right
            </span>
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative max-h-[58vh] min-h-[340px] overflow-auto flex items-start justify-center p-3 bg-surface-container-lowest"
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-container-lowest/80 z-10">
            <span className="font-mono text-mono-sm text-primary">Rendering certificate PDF...</span>
          </div>
        )}
        <canvas ref={canvasRef} aria-label={`${title} PDF preview`} className="block rounded-[4px]" />
      </div>
    </div>
  );
}
