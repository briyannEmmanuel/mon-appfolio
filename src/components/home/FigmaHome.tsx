import Image from "next/image";
import Link from "next/link";
import type { CvFile, Design, DesignImage, Project, ProjectImage, Service, Skill } from "@prisma/client";
import type { Profile } from "@prisma/client";
import { ContactForm } from "@/components/contact/ContactForm";
import { getFigmaHome, type FigmaHomeContent } from "@/content/figma-home";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { jsonStringList } from "@/lib/json";
import { designThumbAlt, pickPortfolioCardLabels, projectCoverAlt } from "@/lib/portfolio/card-copy";
import {
  aboutFeatureIcons,
  designToolIcons,
  IconAward,
  IconBriefcase,
  IconDownload,
  IconExternal,
  IconGithub,
  IconGraduation,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSparkles,
  serviceIcons,
} from "@/components/home/figma-home-icons";

function sectionIntro(subtitle: string, title: string, description: string, className = "") {
  return (
    <div className={`mb-16 text-center ${className}`}>
      <span className="text-sm font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">{subtitle}</span>
      <h2 className="mt-2 mb-4 text-4xl font-bold text-slate-900 lg:text-5xl dark:text-white">{title}</h2>
      {description ? (
        <p className="mx-auto max-w-3xl text-xl text-slate-600 dark:text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}

function skillBarLevel(label: string): number {
  let h = 0;
  for (let i = 0; i < label.length; i++) {
    h = (h + label.charCodeAt(i) * (i + 1)) % 24;
  }
  return 72 + h;
}

function buildSkillCategoriesFromDb(
  skills: Skill[],
  tAbout: Dictionary["about"],
): { title: string; barGradient: string; skills: { name: string; level: number }[] }[] {
  const tech = skills.filter((s) => s.category.toLowerCase() === "tech");
  const design = skills.filter((s) => s.category.toLowerCase() === "design");
  const other = skills.filter((s) => !["tech", "design"].includes(s.category.toLowerCase()));
  const rows = [
    { list: tech, title: tAbout.tech, grad: "from-sky-500 to-blue-500" },
    { list: design, title: tAbout.design, grad: "from-cyan-500 to-sky-500" },
    { list: other, title: tAbout.other, grad: "from-blue-500 to-sky-600" },
  ];
  return rows
    .filter((r) => r.list.length > 0)
    .map((r) => ({
      title: r.title,
      barGradient: r.grad,
      skills: r.list.map((s) => ({ name: s.label, level: skillBarLevel(s.label) })),
    }));
}

function buildAboutFeatureCards(
  profile: Profile | null,
  figmaFeatures: FigmaHomeContent["about"]["features"],
  tAbout: Dictionary["about"],
): FigmaHomeContent["about"]["features"] {
  const out: FigmaHomeContent["about"]["features"] = [];
  const v = profile?.valuesText?.trim();
  const w = profile?.workMethod?.trim();
  if (v) out.push({ title: tAbout.values, description: v });
  if (w) out.push({ title: tAbout.method, description: w });
  let i = 0;
  while (out.length < 4 && i < figmaFeatures.length) {
    out.push(figmaFeatures[i]);
    i++;
  }
  if (out.length === 0) return [...figmaFeatures];
  return out;
}

function mergedDesignTools(
  designs: (Design & { images: DesignImage[] })[],
  fallback: { name: string }[],
): { name: string }[] {
  const seen = new Set<string>();
  const out: { name: string }[] = [];
  for (const d of designs) {
    for (const tag of jsonStringList(d.tags)) {
      const t = tag.trim();
      if (!t || seen.has(t.toLowerCase())) continue;
      seen.add(t.toLowerCase());
      out.push({ name: t });
      if (out.length >= 4) return out;
    }
  }
  for (const f of fallback) {
    if (out.length >= 4) break;
    if (!seen.has(f.name.toLowerCase())) {
      seen.add(f.name.toLowerCase());
      out.push(f);
    }
  }
  return out.length > 0 ? out : fallback;
}

function mergeContactMessages(
  base: Dictionary["contact"],
  form: FigmaHomeContent["contact"]["form"],
): Dictionary["contact"] {
  return {
    ...base,
    name: form.name,
    email: form.email,
    subject: form.subject,
    message: form.message,
    send: form.submit,
  };
}

type Props = {
  locale: Locale;
  dictionary: Dictionary;
  profile: Profile | null;
  cv: CvFile | null;
  projects: (Project & { images: ProjectImage[] })[];
  designs: (Design & { images: DesignImage[] })[];
  services: Service[];
  skills: Skill[];
};

export function FigmaHome({ locale, dictionary, profile, cv, projects, designs, services, skills }: Props) {
  const c = getFigmaHome(locale);
  const contactMessages = mergeContactMessages(dictionary.contact, c.contact.form);
  const cardLabels = pickPortfolioCardLabels(dictionary.cards);

  const heroName = profile?.name?.trim() || c.hero.name;
  const heroBadge = profile?.title?.trim() || c.hero.badge;
  const heroBio = profile?.bio?.trim() || c.hero.description;
  const aboutIntroBody = profile?.bio?.trim() || c.about.description;
  const aboutIntroText = aboutIntroBody === heroBio ? "" : aboutIntroBody;
  const portraitSrc = profile?.photoUrl?.trim() || c.hero.portraitSrc;
  const portraitAlt =
    locale === "en" ? `Portrait of ${heroName}` : `Portrait de ${heroName}`;
  const gh = profile?.github?.trim();
  const li = profile?.linkedin?.trim();
  const mail = profile?.email?.trim();
  const behance = profile?.behance?.trim();
  const dribbble = profile?.dribbble?.trim();

  const aboutFeatures = buildAboutFeatureCards(profile, c.about.features, dictionary.about);
  const skillCategoriesFromDb = skills.length > 0 ? buildSkillCategoriesFromDb(skills, dictionary.about) : [];
  const skillCategories =
    skillCategoriesFromDb.length > 0 ? skillCategoriesFromDb : c.skills.categories;
  const designTools = mergedDesignTools(designs, c.design.tools);
  const contactEmail = mail || c.contact.emailValue;

  return (
    <div className="relative">
      {/* Hero */}
      <section
        id="hero"
        className="relative flex min-h-[calc(100dvh-4.5rem)] items-center justify-center overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-slate-50 via-sky-50 to-blue-50 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900"
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-30" aria-hidden>
          <div className="animate-home-blob absolute top-20 left-20 h-72 w-72 rounded-full bg-sky-400 mix-blend-multiply blur-3xl filter dark:bg-sky-500" />
          <div className="animate-home-blob home-blob-delay-2 absolute top-40 right-20 h-72 w-72 rounded-full bg-blue-400 mix-blend-multiply blur-3xl filter dark:bg-blue-500" />
          <div className="animate-home-blob home-blob-delay-4 absolute bottom-20 left-1/2 h-72 -translate-x-1/2 rounded-full bg-cyan-400 mix-blend-multiply blur-3xl filter dark:bg-cyan-500" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-block rounded-full border border-sky-300 bg-sky-100 px-4 py-2 dark:border-sky-700 dark:bg-sky-950/80">
                <span className="text-sm text-sky-800 dark:text-sky-200">{heroBadge}</span>
              </div>

              <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                <span className="mb-2 block text-slate-800 dark:text-white">{c.hero.greeting}</span>
                <span className="block text-6xl text-sky-600 md:text-7xl lg:text-8xl dark:text-sky-400">{heroName}</span>
              </h1>

              <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300">
                {heroBio}
              </p>

              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
                >
                  {c.hero.projectsBtn}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-sky-600 bg-white px-8 py-4 text-sm font-semibold text-sky-600 transition hover:bg-sky-50 dark:border-sky-500 dark:bg-slate-800 dark:text-sky-400 dark:hover:bg-slate-700"
                >
                  {c.hero.contactBtn}
                </a>
              </div>

              <div className="flex justify-center gap-4 lg:justify-start">
                <a
                  href={gh || "#"}
                  {...(gh ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:scale-110 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                  aria-label="GitHub"
                >
                  <IconGithub className="text-slate-700 dark:text-slate-300" />
                </a>
                <a
                  href={li || "#"}
                  {...(li ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:scale-110 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                  aria-label="LinkedIn"
                >
                  <IconLinkedin className="text-slate-700 dark:text-slate-300" />
                </a>
                <a
                  href={mail ? `mailto:${mail}` : "#"}
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:scale-110 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                  aria-label="Email"
                >
                  <IconMail className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                </a>
                {behance ? (
                  <a
                    href={behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:scale-110 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    aria-label="Behance"
                  >
                    Be
                  </a>
                ) : null}
                {dribbble ? (
                  <a
                    href={dribbble}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition hover:scale-110 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    aria-label="Dribbble"
                  >
                    Dr
                  </a>
                ) : null}
              </div>
            </div>

            <div className="relative w-full max-w-md flex-1">
              <div aria-hidden className="absolute inset-0 rotate-6 rounded-3xl bg-sky-400 dark:bg-sky-500" />
              <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl dark:border-slate-800">
                <div className="relative aspect-square w-full">
                  <Image
                    src={portraitSrc}
                    alt={portraitAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 90vw, 400px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 dark:text-slate-400" aria-hidden>
          <svg className="animate-home-chevron h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* À propos */}
      <section id="about" className="bg-white py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          {sectionIntro(c.about.subtitle, c.about.title, aboutIntroText)}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {aboutFeatures.map((f, i) => {
              const Icon = aboutFeatureIcons[i] ?? aboutFeatureIcons[0];
              return (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all duration-300 hover:border-sky-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-sky-500"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 transition-transform duration-300 group-hover:scale-110 dark:bg-sky-900">
                    <Icon className="text-sky-600 dark:text-sky-400" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="skills" className="bg-slate-50 py-20 dark:bg-slate-800">
        <div className="mx-auto max-w-7xl px-6">
          {sectionIntro(c.skills.subtitle, c.skills.title, c.skills.description)}
          <div className="grid gap-8 md:grid-cols-2">
            {skillCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className={`h-8 w-1 rounded-full bg-gradient-to-b ${cat.barGradient}`} />
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{cat.title}</h3>
                </div>
                <div className="space-y-6">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between">
                        <span className="font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${cat.barGradient}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projets (maquette) */}
      <section id="projects" className="bg-white py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          {sectionIntro(c.projects.subtitle, c.projects.title, c.projects.description)}
          <div className="grid gap-8 md:grid-cols-2">
            {projects.length > 0
              ? projects.map((p) => {
                  const cover = p.images[0];
                  const stack = jsonStringList(p.stack);
                  const coverAlt = projectCoverAlt(p, dictionary.cards);
                  return (
                    <Link
                      key={p.id}
                      href={`/projets/${p.slug}`}
                      className="group relative block rounded-2xl focus-visible:outline focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-slate-900 dark:bg-slate-950">
                        <div className="relative aspect-video overflow-hidden">
                          {cover ? (
                            <Image
                              src={cover.url}
                              alt={coverAlt}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          ) : (
                            <div className="flex h-full min-h-[12rem] items-center justify-center bg-slate-800 text-sm text-slate-400">
                              {cardLabels.noImage}
                            </div>
                          )}
                        </div>
                        <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-sky-300">{p.category}</p>
                          <h3 className="mb-2 text-2xl font-bold text-white">{p.title}</h3>
                          <p className="mb-4 line-clamp-3 text-slate-300">{p.description}</p>
                          {stack.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                              {stack.slice(0, 6).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-sm text-white backdrop-blur-sm"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </Link>
                  );
                })
              : c.projects.items.map((p) => (
                  <div key={p.title} className="group relative">
                    <div className="relative overflow-hidden rounded-2xl bg-slate-900 dark:bg-slate-950">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <div className="absolute inset-0 bg-sky-600 opacity-0 transition-opacity duration-300 group-hover:opacity-90 dark:bg-sky-700">
                        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                            <IconExternal className="text-slate-900" />
                          </span>
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                            <IconGithub className="text-slate-900" />
                          </span>
                        </div>
                      </div>
                      <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <h3 className="mb-2 text-2xl font-bold text-white">{p.title}</h3>
                        <p className="mb-4 text-slate-300">{p.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-sm text-white backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
          <p className="mt-12 text-center">
            <Link
              href="/projets"
              className="text-sm font-semibold text-sky-600 underline-offset-4 hover:underline dark:text-sky-400"
            >
              {dictionary.home.sections.projects.viewAll} →
            </Link>
          </p>
        </div>
      </section>

      {/* Design */}
      <section id="design" className="bg-slate-50 py-20 dark:bg-slate-800">
        <div className="mx-auto max-w-7xl px-6">
          {sectionIntro(c.design.subtitle, c.design.title, c.design.description)}
          <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {designTools.map((tool, index) => {
              const Icon = designToolIcons[index] ?? IconSparkles;
              return (
                <div
                  key={`${tool.name}-${index}`}
                  className="rounded-xl border border-slate-200 bg-white p-6 text-center transition-all hover:border-sky-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500"
                >
                  <Icon className="mx-auto mb-3 text-sky-600 dark:text-sky-400" />
                  <p className="font-semibold text-slate-900 dark:text-white">{tool.name}</p>
                </div>
              );
            })}
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {designs.length > 0
              ? designs.map((d) => {
                  const thumb = d.images[0];
                  const tags = jsonStringList(d.tags);
                  const category = tags[0] ?? (locale === "en" ? "Design" : "Design");
                  const thumbAlt = designThumbAlt(d, dictionary.cards);
                  return (
                    <Link
                      key={d.id}
                      href={`/designs/${d.slug}`}
                      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-xl dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-sky-100 to-blue-100 dark:from-sky-900 dark:to-blue-900">
                        {thumb ? (
                          <Image
                            src={thumb.url}
                            alt={thumbAlt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        ) : (
                          <div className="flex h-full min-h-[12rem] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
                            {cardLabels.noImage}
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="mb-3 inline-block rounded-full bg-sky-100 px-3 py-1 text-sm text-sky-700 dark:bg-sky-900 dark:text-sky-300">
                          {category}
                        </div>
                        <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">{d.title}</h3>
                        {d.description ? (
                          <p className="text-slate-600 dark:text-slate-400">{d.description}</p>
                        ) : null}
                      </div>
                    </Link>
                  );
                })
              : c.design.items.map((d) => (
                  <div
                    key={d.title}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-xl dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-sky-100 to-blue-100 dark:from-sky-900 dark:to-blue-900">
                      <Image
                        src={c.design.galleryImage}
                        alt={d.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-6">
                      <div className="mb-3 inline-block rounded-full bg-sky-100 px-3 py-1 text-sm text-sky-700 dark:bg-sky-900 dark:text-sky-300">
                        {d.category}
                      </div>
                      <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">{d.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{d.description}</p>
                    </div>
                  </div>
                ))}
          </div>
          <p className="mt-12 text-center">
            <Link
              href="/designs"
              className="text-sm font-semibold text-sky-600 underline-offset-4 hover:underline dark:text-sky-400"
            >
              {dictionary.home.sections.designs.viewAll} →
            </Link>
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          {sectionIntro(c.services.subtitle, c.services.title, c.services.description)}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.length > 0
              ? services.map((s, index) => {
                  const Icon = serviceIcons[index % serviceIcons.length] ?? serviceIcons[0];
                  return (
                    <div
                      key={s.id}
                      className="group rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:border-sky-400 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 dark:hover:border-sky-500"
                    >
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 transition-transform duration-300 group-hover:scale-110 dark:bg-sky-900">
                        <Icon className="text-sky-600 dark:text-sky-400" />
                      </div>
                      <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400">{s.description}</p>
                    </div>
                  );
                })
              : c.services.items.map((s, index) => {
                  const Icon = serviceIcons[index] ?? serviceIcons[0];
                  return (
                    <div
                      key={s.title}
                      className="group rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:border-sky-400 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 dark:hover:border-sky-500"
                    >
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 transition-transform duration-300 group-hover:scale-110 dark:bg-sky-900">
                        <Icon className="text-sky-600 dark:text-sky-400" />
                      </div>
                      <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                      <p className="mb-4 text-slate-600 dark:text-slate-400">{s.description}</p>
                      <ul className="space-y-2">
                        {s.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
          </div>
          <p className="mt-12 text-center">
            <Link
              href="/services"
              className="text-sm font-semibold text-sky-600 underline-offset-4 hover:underline dark:text-sky-400"
            >
              {dictionary.home.sections.services.viewAll} →
            </Link>
          </p>
        </div>
      </section>

      {/* CV */}
      <section id="cv" className="bg-slate-50 py-20 dark:bg-slate-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              {c.cv.subtitle}
            </span>
            <h2 className="mt-2 mb-4 text-4xl font-bold text-slate-900 lg:text-5xl dark:text-white">{c.cv.title}</h2>
            <p className="mx-auto mb-8 max-w-3xl text-xl text-slate-600 dark:text-slate-300">{c.cv.description}</p>
            {cv ? (
              <a
                href="/api/cv/download"
                download={cv.fileName}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-8 py-4 text-white shadow-lg transition hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
              >
                <IconDownload className="h-5 w-5 shrink-0" />
                {c.cv.downloadBtn}
              </a>
            ) : (
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-8 py-4 text-white shadow-lg transition hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
              >
                <IconDownload className="h-5 w-5 shrink-0" />
                {c.cv.downloadBtn}
              </Link>
            )}
          </div>

          <div className="mb-12 grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <IconBriefcase className="h-6 w-6 shrink-0 text-sky-600 dark:text-sky-400" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{c.cv.experience.title}</h3>
              </div>
              <div className="space-y-6">
                {c.cv.experience.items.map((item) => (
                  <div
                    key={item.period + item.position}
                    className="rounded-xl border-l-4 border-sky-600 bg-white p-6 shadow-md dark:border-sky-400 dark:bg-slate-900"
                  >
                    <div className="mb-2 text-sm font-semibold text-sky-600 dark:text-sky-400">{item.period}</div>
                    <h4 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">{item.position}</h4>
                    <div className="mb-3 font-medium text-slate-600 dark:text-slate-400">{item.company}</div>
                    <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-8 flex items-center gap-3">
                <IconGraduation className="h-6 w-6 shrink-0 text-sky-600 dark:text-sky-400" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{c.cv.education.title}</h3>
              </div>
              <div className="space-y-6">
                {c.cv.education.items.map((item) => (
                  <div
                    key={item.period + item.degree}
                    className="rounded-xl border-l-4 border-sky-600 bg-white p-6 shadow-md dark:border-sky-400 dark:bg-slate-900"
                  >
                    <div className="mb-2 text-sm font-semibold text-sky-600 dark:text-sky-400">{item.period}</div>
                    <h4 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">{item.degree}</h4>
                    <div className="mb-3 font-medium text-slate-600 dark:text-slate-400">{item.school}</div>
                    <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <IconAward className="h-6 w-6 shrink-0 text-sky-600 dark:text-sky-400" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{c.cv.certifications.title}</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {c.cv.certifications.items.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                  <span className="font-medium text-slate-700 dark:text-slate-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-900 py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold tracking-wider text-sky-400 uppercase">{c.contact.subtitle}</span>
            <h2 className="mt-2 mb-4 text-4xl font-bold text-white lg:text-5xl">{c.contact.title}</h2>
            <p className="mx-auto max-w-3xl text-xl text-slate-300">{c.contact.description}</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h3 className="mb-6 text-2xl font-bold text-white">{c.contact.contactInfo.title}</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-600 dark:bg-sky-500">
                      <IconMail className="text-white" />
                    </div>
                    <div>
                      <p className="mb-1 text-sm text-slate-400">{c.contact.contactInfo.email}</p>
                      <a
                        href={`mailto:${contactEmail}`}
                        className="text-white transition-colors hover:text-sky-400"
                      >
                        {contactEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-600 dark:bg-sky-500">
                      <IconPhone className="text-white" />
                    </div>
                    <div>
                      <p className="mb-1 text-sm text-slate-400">{c.contact.contactInfo.phone}</p>
                      <a href={`tel:${c.contact.phoneValue.replace(/\s/g, "")}`} className="text-white transition-colors hover:text-sky-400">
                        {c.contact.phoneValue}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-600 dark:bg-sky-500">
                      <IconMapPin className="text-white" />
                    </div>
                    <div>
                      <p className="mb-1 text-sm text-slate-400">{c.contact.contactInfo.location}</p>
                      <p className="text-white">{c.contact.contactInfo.locationValue}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <h3 className="mb-4 text-xl font-bold text-white">{c.contact.availability.title}</h3>
                <p className="text-slate-300">{c.contact.availability.text}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <ContactForm
                messages={contactMessages}
                variant="figmaDark"
                placeholders={{
                  name: c.contact.form.namePlaceholder,
                  email: c.contact.form.emailPlaceholder,
                  subject: c.contact.form.subjectPlaceholder,
                  message: c.contact.form.messagePlaceholder,
                }}
              />
            </div>
          </div>

          <p className="mt-10 text-center">
            <Link href="/contact" className="text-sm font-semibold text-sky-400 underline-offset-4 hover:underline">
              {dictionary.home.sections.contact.fullPage} →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
