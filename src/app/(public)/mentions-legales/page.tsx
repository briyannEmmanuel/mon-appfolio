import type { Metadata } from "next";
import { StaticPageBody } from "@/components/content/StaticPageBody";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { getStaticPage } from "@/lib/db/queries/static-page";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.legal.metaTitle,
    description: t.legal.metaDescription,
  };
}

export default async function LegalPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const row = await getStaticPage("mentions-legales");
  const body = (locale === "en" ? row?.bodyEn : row?.bodyFr)?.trim() ?? "";

  return (
    <PublicPageShell
      eyebrow={locale === "en" ? "Legal" : "Légal"}
      title={t.legal.title}
      intro={
        body
          ? undefined
          : locale === "en"
            ? "Content to be completed in admin (Pages légales)."
            : "Contenu à compléter dans l’admin (Pages légales)."
      }
      maxWidthClass="max-w-3xl"
    >
      {body ? (
        <StaticPageBody text={body} />
      ) : (
        <p className="text-slate-600 dark:text-slate-400">
          {locale === "en" ? "No content yet." : "Aucun contenu pour le moment."}
        </p>
      )}
    </PublicPageShell>
  );
}
