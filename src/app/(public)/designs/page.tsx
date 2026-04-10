import type { Metadata } from "next";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { DesignCard } from "@/components/portfolio/DesignCard";
import { listPublishedDesigns } from "@/lib/db/queries/designs";
import { designThumbAlt, pickPortfolioCardLabels } from "@/lib/portfolio/card-copy";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.designsPage.metaTitle,
    description: t.designsPage.metaDescription,
  };
}

export default async function DesignsPage() {
  const [designs, locale] = await Promise.all([listPublishedDesigns(), getLocale()]);
  const t = getDictionary(locale);
  const cardLabels = pickPortfolioCardLabels(t.cards);

  return (
    <PublicPageShell eyebrow={t.nav.designs} title={t.designsPage.title} intro={t.designsPage.intro}>
      {designs.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-400">{t.designsPage.empty}</p>
      ) : (
        <ul className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((design) => (
            <li key={design.id}>
              <DesignCard
                design={design}
                copy={cardLabels}
                imageAlt={designThumbAlt(design, t.cards)}
              />
            </li>
          ))}
        </ul>
      )}
    </PublicPageShell>
  );
}
