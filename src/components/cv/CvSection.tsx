"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import { useEffect, useId, useState } from "react";

type Props = {
  fileName: string;
  labels: Pick<
    Dictionary["cvPage"],
    | "readFullscreen"
    | "downloadPdf"
    | "previewSr"
    | "close"
    | "iframePdf"
    | "iframeFullscreen"
    | "title"
  >;
};

export function CvSection({ fileName, labels }: Props) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const previewSrc = "/api/cv/download?inline=1";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
        >
          {labels.readFullscreen}
        </button>
        <a
          href="/api/cv/download"
          download={fileName}
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-sky-500/50"
        >
          {labels.downloadPdf}
        </a>
      </div>

      <section aria-labelledby="cv-inline-title" className="rounded-xl border border-slate-200 bg-slate-50">
        <h2 id="cv-inline-title" className="sr-only">
          {labels.previewSr}
        </h2>
        <div className="relative min-h-[70vh] w-full overflow-hidden rounded-xl bg-white">
          <iframe title={labels.iframePdf} src={previewSrc} className="h-[70vh] w-full border-0" />
        </div>
      </section>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {labels.title}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {labels.close}
            </button>
          </div>
          <iframe
            title={labels.iframeFullscreen}
            src={previewSrc}
            className="min-h-0 w-full flex-1 rounded-lg border-0 bg-white"
          />
        </div>
      ) : null}
    </div>
  );
}
