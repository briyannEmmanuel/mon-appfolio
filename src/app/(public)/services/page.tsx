import type { Metadata } from "next";
import Link from "next/link";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { listServices } from "@/lib/db/queries/services";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.servicesPage.metaTitle,
    description: t.servicesPage.metaDescription,
  };
}

export default async function ServicesPage() {
  const [services, locale] = await Promise.all([listServices(), getLocale()]);
  const t = getDictionary(locale);

  return (
    <PublicPageShell eyebrow={t.nav.services} title={t.servicesPage.title} intro={t.servicesPage.intro}>
      {services.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-400">{t.servicesPage.empty}</p>
      ) : (
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
              className="flex flex-col rounded-2xl border border-slate-200/80 border-l-4 border-l-sky-500 bg-slate-50/80 p-8 transition hover:border-sky-400 hover:shadow-lg dark:border-slate-700 dark:border-l-sky-500 dark:bg-slate-800/60 dark:hover:border-sky-500"
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{s.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.description}</p>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-16 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-100/80 to-sky-50/40 p-10 text-center dark:border-slate-800 dark:from-slate-900/80 dark:to-slate-900/40">
        <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">{t.servicesPage.ctaTitle}</p>
        <Link
          href="/#contact"
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-sky-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
        >
          {t.servicesPage.ctaButton}
        </Link>
      </div>
    </PublicPageShell>
  );
}
