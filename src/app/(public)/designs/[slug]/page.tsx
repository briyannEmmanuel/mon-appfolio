import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioImage } from "@/components/portfolio/PortfolioImage";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { jsonStringList } from "@/lib/json";
import { getDesignBySlug } from "@/lib/db/queries/designs";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = getDictionary(locale);
  const design = await getDesignBySlug(slug);
  if (!design) return { title: t.designDetail.notFound };
  const desc = design.description?.slice(0, 155) ?? design.title;
  return {
    title: design.title,
    description: desc,
    openGraph: { title: design.title, description: desc },
  };
}

export default async function DesignDetailPage({ params }: Props) {
  const { slug } = await params;
  const [design, locale] = await Promise.all([getDesignBySlug(slug), getLocale()]);
  const t = getDictionary(locale);
  if (!design) notFound();

  const tags = jsonStringList(design.tags);

  return (
    <article className="mx-auto w-full max-w-4xl px-6 py-16 md:py-20">
      <header className="mb-10">
        <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          {t.nav.designs}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl dark:text-white">
          {design.title}
        </h1>
      </header>

      {design.description ? (
        <p className="leading-relaxed text-slate-600 dark:text-slate-400">{design.description}</p>
      ) : null}

      {tags.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.designDetail.tags}>
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-sm text-sky-900 dark:text-sky-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      {design.images.length > 0 ? (
        <section className="mt-12" aria-labelledby="design-galerie">
          <h2 id="design-galerie" className="sr-only">
            {t.designDetail.gallerySr}
          </h2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {design.images.map((img) => (
              <li key={img.id} className="space-y-2">
                <div className="relative aspect-square overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                  <PortfolioImage
                    src={img.url}
                    alt={img.alt?.trim() || `${design.title}`}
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
      ) : (
        <p className="mt-12 text-slate-600 dark:text-slate-400">{t.designDetail.noImages}</p>
      )}

      <p className="mt-14">
        <Link
          href="/designs"
          className="text-sm font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400"
        >
          ← {t.designDetail.back}
        </Link>
      </p>
    </article>
  );
}
