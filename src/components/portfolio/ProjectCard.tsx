import Link from "next/link";
import type { Project, ProjectImage } from "@prisma/client";
import type { PortfolioCardLabels } from "@/lib/portfolio/card-copy";
import { jsonStringList } from "@/lib/json";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";

type ProjectWithImages = Project & { images: ProjectImage[] };

type Props = {
  project: ProjectWithImages;
  copy: PortfolioCardLabels;
  coverAlt: string;
};

export function ProjectCard({ project, copy, coverAlt }: Props) {
  const stack = jsonStringList(project.stack);
  const cover = project.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-sky-500/35 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-500/30">
      <Link href={`/projets/${project.slug}`} className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
        {cover ? (
          <PortfolioImage
            src={cover.url}
            alt={coverAlt}
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-500">{copy.noImage}</div>
        )}
        <span className="absolute left-3 top-3 rounded-md bg-sky-600/95 px-2.5 py-1 text-xs font-medium text-white shadow-sm backdrop-blur-sm dark:bg-sky-500 dark:text-slate-950">
          {project.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            <Link
              href={`/projets/${project.slug}`}
              className="underline-offset-2 hover:text-sky-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:hover:text-sky-400"
            >
              {project.title}
            </Link>
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>
        </div>
        {project.role ? (
          <p className="text-xs font-medium uppercase tracking-wide text-sky-700/90 dark:text-sky-400/90">
            {copy.role} : {project.role}
          </p>
        ) : null}
        {stack.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label={copy.stack}>
            {stack.slice(0, 6).map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-xs text-sky-900 dark:text-sky-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
