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
        <p className="text-slate-600">{t.servicesPage.empty}</p>
      ) : (
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
              className="internal-panel flex flex-col border-l-4 border-l-sky-500 p-8 transition hover:-translate-y-0.5 hover:border-sky-400"
            >
              <h2 className="text-lg font-semibold text-slate-900">{s.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
            </li>
          ))}
        </ul>
      )}
      <div className="internal-panel mt-16 p-10 text-center">
        <p className="text-lg font-semibold text-slate-900">{t.servicesPage.ctaTitle}</p>
        <Link
          href="/#contact"
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-sky-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-sky-700"
        >
          {t.servicesPage.ctaButton}
        </Link>
      </div>
    </PublicPageShell>
  );
}
