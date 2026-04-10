import type { Metadata } from "next";
import { FigmaHome } from "@/components/home/FigmaHome";
import { getFigmaHome } from "@/content/figma-home";
import { siteConfig } from "@/config/site";
import { getActiveCv } from "@/lib/db/queries/cv";
import { listPublishedDesigns } from "@/lib/db/queries/designs";
import { getProfile, listSkills } from "@/lib/db/queries/profile";
import { listPublishedProjects } from "@/lib/db/queries/projects";
import { listServices } from "@/lib/db/queries/services";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const [t, profile] = await Promise.all([getDictionary(locale), getProfile()]);
  const c = getFigmaHome(locale);
  const displayName = profile?.name?.trim() || c.hero.name;
  const description = (profile?.bio?.trim() || c.hero.description).slice(0, 155);
  return {
    title: t.home.metaTitle,
    description: description || siteConfig.description,
    openGraph: {
      title: `${displayName} · ${profile?.title?.trim() || c.hero.badge}`,
      description,
      locale: locale === "en" ? "en_US" : "fr_FR",
    },
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const [dictionary, profile, cv, projectsAll, designsAll, services, skills] = await Promise.all([
    getDictionary(locale),
    getProfile(),
    getActiveCv(),
    listPublishedProjects(),
    listPublishedDesigns(),
    listServices(),
    listSkills(),
  ]);

  return (
    <FigmaHome
      locale={locale}
      dictionary={dictionary}
      profile={profile}
      cv={cv}
      projects={projectsAll.slice(0, 4)}
      designs={designsAll.slice(0, 4)}
      services={services}
      skills={skills}
    />
  );
}
