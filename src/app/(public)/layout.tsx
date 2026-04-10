import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getProfile } from "@/lib/db/queries/profile";
import { buildPublicNav, getDictionary, getLocale } from "@/lib/i18n/server";

/** La langue vient du cookie : pas de cache statique qui fige le français. */
export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, locale] = await Promise.all([getProfile(), getLocale()]);
  const t = getDictionary(locale);
  const navItems = [...buildPublicNav(t)];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <a href="#contenu-principal" className="skip-link">
        {t.common.skipToContent}
      </a>
      <Header profile={profile} locale={locale} common={t.common} navItems={navItems} />
      <main id="contenu-principal" className="flex-1 pt-[4.5rem]" tabIndex={-1}>
        {children}
      </main>
      <Footer profile={profile} t={t} />
    </div>
  );
}
