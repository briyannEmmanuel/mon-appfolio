import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PublicPageShell } from "@/components/layout/PublicPageShell";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { getProfile } from "@/lib/db/queries/profile";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    title: t.contact.metaTitle,
    description: t.contact.metaDescription,
  };
}

export default async function ContactPage() {
  const [profile, locale] = await Promise.all([getProfile(), getLocale()]);
  const t = getDictionary(locale);

  return (
    <PublicPageShell
      eyebrow={t.nav.contact}
      title={t.contact.title}
      intro={t.contact.intro}
      maxWidthClass="max-w-xl"
    >
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 md:p-8" aria-labelledby="reseaux-title">
        <h2 id="reseaux-title" className="text-sm font-semibold tracking-wide text-sky-700 uppercase dark:text-sky-400">
          {t.contact.networksTitle}
        </h2>
        <SocialLinks profile={profile} className="mt-3" />
        {!profile?.linkedin && !profile?.github && !profile?.behance && !profile?.dribbble ? (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-500">{t.contact.configureSocial}</p>
        ) : null}
      </section>
      <ContactForm className="mt-10" messages={t.contact} />
    </PublicPageShell>
  );
}
