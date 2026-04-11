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
      <section className="internal-panel p-6 md:p-8" aria-labelledby="reseaux-title">
        <h2 id="reseaux-title" className="text-sm font-semibold tracking-wide text-sky-700 uppercase">
          {t.contact.networksTitle}
        </h2>
        <SocialLinks profile={profile} className="mt-3" />
        {!profile?.linkedin && !profile?.github && !profile?.behance && !profile?.dribbble ? (
          <p className="mt-2 text-sm text-slate-500">{t.contact.configureSocial}</p>
        ) : null}
      </section>
      <ContactForm className="internal-panel mt-8 p-6 md:p-8" messages={t.contact} />
    </PublicPageShell>
  );
}
