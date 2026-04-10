import type { Metadata } from "next";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { getProfile, listSkills } from "@/lib/db/queries/profile";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.about.metaTitle,
    description: t.about.metaDescription,
  };
}

export default async function AboutPage() {
  const [profile, skills, locale] = await Promise.all([getProfile(), listSkills(), getLocale()]);
  const t = getDictionary(locale);

  const tech = skills.filter((s) => s.category.toLowerCase() === "tech");
  const design = skills.filter((s) => s.category.toLowerCase() === "design");
  const other = skills.filter(
    (s) => s.category.toLowerCase() !== "tech" && s.category.toLowerCase() !== "design",
  );

  return (
    <PublicPageShell eyebrow={t.nav.about} title={t.about.title} maxWidthClass="max-w-3xl">
      {profile?.bio ? (
        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{profile.bio}</p>
      ) : (
        <p className="text-slate-600 dark:text-slate-400">{t.about.noBio}</p>
      )}

      {profile?.valuesText ? (
        <section className="mt-12" aria-labelledby="valeurs-title">
          <h2 id="valeurs-title" className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            {t.about.values}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{profile.valuesText}</p>
        </section>
      ) : null}

      {profile?.workMethod ? (
        <section className="mt-10" aria-labelledby="methode-title">
          <h2 id="methode-title" className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            {t.about.method}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{profile.workMethod}</p>
        </section>
      ) : null}

      <section className="mt-14" aria-labelledby="skills-title">
        <h2 id="skills-title" className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          {t.about.skills}
        </h2>
        {skills.length === 0 ? (
          <p className="mt-4 text-slate-600 dark:text-slate-400">{t.about.noSkills}</p>
        ) : (
          <div className="mt-6 space-y-8">
            {tech.length > 0 ? (
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                  {t.about.tech}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tech.map((s) => (
                    <li
                      key={s.id}
                      className="rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-sm text-sky-900 dark:text-sky-300"
                    >
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {design.length > 0 ? (
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                  {t.about.design}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {design.map((s) => (
                    <li
                      key={s.id}
                      className="rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-sm text-sky-900 dark:bg-slate-800 dark:text-sky-300"
                    >
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {other.length > 0 ? (
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                  {t.about.other}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {other.map((s) => (
                    <li
                      key={s.id}
                      className="rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-sm text-sky-900 dark:text-sky-300"
                    >
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </PublicPageShell>
  );
}
