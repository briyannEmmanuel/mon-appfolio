import type { Metadata } from "next";
import Link from "next/link";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectCategoryFilters } from "@/components/portfolio/ProjectCategoryFilters";
import { listProjectCategories, listPublishedProjects } from "@/lib/db/queries/projects";
import { pickPortfolioCardLabels, projectCoverAlt } from "@/lib/portfolio/card-copy";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.projectsPage.metaTitle,
    description: t.projectsPage.metaDescription,
  };
}

type Props = {
  searchParams: Promise<{ cat?: string }>;
};

export default async function ProjectsPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const [projects, categories, locale] = await Promise.all([
    listPublishedProjects(cat),
    listProjectCategories(),
    getLocale(),
  ]);
  const t = getDictionary(locale);
  const cardLabels = pickPortfolioCardLabels(t.cards);

  return (
    <PublicPageShell eyebrow={t.nav.projects} title={t.projectsPage.title} intro={t.projectsPage.intro}>
      <div className="mt-4">
        <ProjectCategoryFilters
          categories={categories}
          active={cat}
          ariaLabel={t.projectsPage.filtersAria}
          allLabel={t.projectsPage.all}
        />
      </div>
      {projects.length === 0 ? (
        <p className="mt-12 text-center text-slate-600 dark:text-slate-400">
          {t.projectsPage.emptyFilter}{" "}
          <Link href="/projets" className="font-semibold text-sky-700 underline dark:text-sky-400">
            {t.projectsPage.seeAllProjects}
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                copy={cardLabels}
                coverAlt={projectCoverAlt(project, t.cards)}
              />
            </li>
          ))}
        </ul>
      )}
    </PublicPageShell>
  );
}
