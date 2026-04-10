import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { jsonStringList } from "@/lib/json";
import { getProjectBySlug } from "@/lib/db/queries/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = getDictionary(locale);
  const project = await getProjectBySlug(slug);
  if (!project) return { title: t.projectDetail.notFound };
  return {
    title: project.title,
    description: project.description.slice(0, 155),
    openGraph: { title: project.title, description: project.description.slice(0, 155) },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [project, locale] = await Promise.all([getProjectBySlug(slug), getLocale()]);
  const t = getDictionary(locale);
  if (!project) notFound();

  const stack = jsonStringList(project.stack);

  return (
    <article className="mx-auto w-full max-w-4xl px-6 py-16 md:py-20">
      <header className="mb-10">
        <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          {project.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl dark:text-white">
          {project.title}
        </h1>
        {project.role ? (
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
            {t.projectDetail.role} : {project.role}
          </p>
        ) : null}
      </header>

      <p className="leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

      {stack.length > 0 ? (
        <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.projectDetail.stack}>
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-sm text-sky-900 dark:text-sky-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      {project.results ? (
        <section className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
            {t.projectDetail.results}
          </h2>
          <p className="mt-2 text-slate-700 dark:text-slate-300">{project.results}</p>
        </section>
      ) : null}

      <ul className="mt-10 flex flex-wrap gap-4">
        {project.demoUrl ? (
          <li>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400"
            >
              {t.projectDetail.demo}
            </a>
          </li>
        ) : null}
        {project.repoUrl ? (
          <li>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400"
            >
              {t.projectDetail.repo}
            </a>
          </li>
        ) : null}
        {project.caseStudyUrl ? (
          <li>
            <a
              href={project.caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400"
            >
              {t.projectDetail.caseStudy}
            </a>
          </li>
        ) : null}
      </ul>

      {project.images.length > 0 ? (
        <section className="mt-14" aria-labelledby="galerie-title">
          <h2 id="galerie-title" className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            {t.projectDetail.gallery}
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {project.images.map((img) => (
              <li key={img.id} className="space-y-2">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                  <PortfolioImage
                    src={img.url}
                    alt={img.alt?.trim() || `${project.title}`}
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                {img.caption ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">{img.caption}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-14">
        <Link
          href="/projets"
          className="text-sm font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400"
        >
          ← {t.projectDetail.back}
        </Link>
      </p>
    </article>
  );
}
