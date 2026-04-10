import Link from "next/link";
import type { Design, DesignImage } from "@prisma/client";
import type { PortfolioCardLabels } from "@/lib/portfolio/card-copy";
import { jsonStringList } from "@/lib/json";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";

type DesignWithThumb = Design & { images: DesignImage[] };

type Props = {
  design: DesignWithThumb;
  copy: PortfolioCardLabels;
  imageAlt: string;
};

export function DesignCard({ design, copy, imageAlt }: Props) {
  const thumb = design.images[0];
  const tags = jsonStringList(design.tags);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-sky-500/35 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-500/30">
      <Link
        href={`/designs/${design.slug}`}
        className="relative block aspect-square overflow-hidden bg-slate-100 dark:bg-slate-950"
      >
        {thumb ? (
          <PortfolioImage
            src={thumb.url}
            alt={imageAlt}
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-500">{copy.noImage}</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-semibold text-slate-900 dark:text-slate-50">
          <Link
            href={`/designs/${design.slug}`}
            className="underline-offset-2 hover:text-sky-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:hover:text-sky-400"
          >
            {design.title}
          </Link>
        </h2>
        {design.description ? (
          <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{design.description}</p>
        ) : null}
        {tags.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={copy.tags}>
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-xs text-sky-900 dark:text-sky-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
