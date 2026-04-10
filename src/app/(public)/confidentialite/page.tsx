import type { Metadata } from "next";
import { StaticPageBody } from "@/components/content/StaticPageBody";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { getStaticPage } from "@/lib/db/queries/static-page";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.privacy.metaTitle,
    description: t.privacy.metaDescription,
  };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const row = await getStaticPage("confidentialite");
  const body = (locale === "en" ? row?.bodyEn : row?.bodyFr)?.trim() ?? "";

  return (
    <PublicPageShell
      eyebrow={locale === "en" ? "Privacy" : "Confidentialité"}
      title={t.privacy.title}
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
