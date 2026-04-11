import type { Metadata } from "next";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { CvSection } from "@/components/cv/CvSection";
import { getActiveCv } from "@/lib/db/queries/cv";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.cvPage.metaTitle,
    description: t.cvPage.metaDescription,
  };
}

export default async function CvPage() {
  const [cv, locale] = await Promise.all([getActiveCv(), getLocale()]);
  const t = getDictionary(locale);

  if (!cv) {
    return (
      <PublicPageShell eyebrow={t.nav.cv} title={t.cvPage.title} maxWidthClass="max-w-3xl">
        <div
          className="internal-panel rounded-2xl border-amber-200/80 bg-amber-50 p-8 text-amber-950"
          role="alert"
        >
          <p className="font-semibold">{t.cvPage.unavailableTitle}</p>
          <p className="mt-2 text-sm opacity-90">{t.cvPage.unavailableBody}</p>
        </div>
      </PublicPageShell>
    );
  }

  const labels = {
    readFullscreen: t.cvPage.readFullscreen,
    downloadPdf: t.cvPage.downloadPdf,
    previewSr: t.cvPage.previewSr,
    close: t.cvPage.close,
    iframePdf: t.cvPage.iframePdf,
    iframeFullscreen: t.cvPage.iframeFullscreen,
    title: t.cvPage.title,
  };

  return (
    <PublicPageShell eyebrow={t.nav.cv} title={t.cvPage.title} maxWidthClass="max-w-5xl">
      {cv.version ? (
        <p className="internal-panel -mt-4 mb-8 inline-flex px-4 py-2 text-sm text-slate-500">
          {t.cvPage.updated} : {cv.version}
        </p>
      ) : null}
      <CvSection fileName={cv.fileName} labels={labels} />
    </PublicPageShell>
  );
}
