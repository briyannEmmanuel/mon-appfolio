import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const LEGAL_FR = `Informations légales concernant ce site portfolio.

Éditeur du site
Le présent site est édité par Alex Martin, développeur full stack et designer graphique. Pour toute question : contact@alexmartin.dev

Hébergement
Le site est hébergé par votre prestataire (indiquez ici le nom, l’adresse et le contact de l’hébergeur, obligation légale en France).

Propriété intellectuelle
Les contenus (textes, visuels, maquettes) sont protégés. Toute reproduction ou représentation sans autorisation est interdite.

Limitation de responsabilité
Les informations sont fournies à titre indicatif. L’éditeur ne saurait être tenu responsable d’erreurs, d’omissions ou d’une indisponibilité temporaire du site.`;

const LEGAL_EN = `Legal information about this portfolio site.

Publisher
This site is published by Alex Martin, full stack developer and graphic designer. Contact: contact@alexmartin.dev

Hosting
The site is hosted by your provider (add the hosting company’s name, address and contact details as required by local law).

Intellectual property
Content (text, visuals, mockups) is protected. Any reproduction without permission is prohibited.

Limitation of liability
Information is provided for general information only. The publisher cannot be held liable for errors, omissions or temporary unavailability.`;

const PRIVACY_FR = `Traitement des données personnelles sur ce site.

Données collectées
Via le formulaire de contact : nom, adresse e-mail, sujet et message. Ces informations servent uniquement à répondre à votre demande.

Finalité et base légale
Le traitement repose sur votre consentement ou sur des mesures précontractuelles. Les messages sont conservés le temps nécessaire au traitement, puis supprimés ou archivés si la loi l’exige.

Cookies
Des cookies peuvent être utilisés pour le fonctionnement du site (par exemple la langue). Vous pouvez les désactiver dans les paramètres de votre navigateur.

Vos droits (RGPD)
Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Contact : contact@alexmartin.dev

Réclamations
Vous pouvez saisir l’autorité de protection des données compétente (par ex. la CNIL en France).`;

const PRIVACY_EN = `How personal data is handled on this site.

Data collected
Through the contact form: name, email address, subject and message. This data is used solely to respond to your request.

Purpose and legal basis
Processing is based on your consent or on pre-contractual measures. Messages are kept only as long as needed, then deleted or archived where the law requires.

Cookies
Cookies may be used for essential site features (e.g. language). You can disable them in your browser settings.

Your rights (GDPR)
You have the right of access, rectification, erasure, restriction, objection and portability. Contact: contact@alexmartin.dev

Complaints
You may lodge a complaint with your local data protection authority.`;

async function main() {
  await prisma.projectImage.deleteMany();
  await prisma.designImage.deleteMany();
  await prisma.project.deleteMany();
  await prisma.design.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.service.deleteMany();
  await prisma.cvFile.deleteMany();
  await prisma.staticPage.deleteMany();
  await prisma.profile.deleteMany();

  await prisma.profile.create({
    data: {
      name: "Alex Martin",
      title: "Développeur full stack & designer graphique",
      bio: "Développeur passionné avec plus de 5 ans d'expérience dans la création d'applications web et mobiles. J'allie expertise technique et sensibilité artistique pour créer des produits numériques exceptionnels.",
      valuesText:
        "Transparence, qualité et collaboration étroite avec les équipes produit et marketing. Je privilégie des livrables clairs et un dialogue régulier.",
      workMethod:
        "Ateliers courts, itérations visibles, livraisons incrémentales. Design system léger, code maintenable et performances mesurées.",
      photoUrl:
        "https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      email: "contact@alexmartin.dev",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/",
      behance: "https://www.behance.net/",
      dribbble: "https://dribbble.com/",
    },
  });

  await prisma.skill.createMany({
    data: [
      { label: "React / Next.js", category: "tech", order: 0 },
      { label: "TypeScript", category: "tech", order: 1 },
      { label: "Tailwind CSS", category: "tech", order: 2 },
      { label: "Vue.js", category: "tech", order: 3 },
      { label: "Node.js / Express", category: "tech", order: 4 },
      { label: "Python / Django", category: "tech", order: 5 },
      { label: "PostgreSQL / MongoDB", category: "tech", order: 6 },
      { label: "GraphQL / REST API", category: "tech", order: 7 },
      { label: "Git / GitHub", category: "tech", order: 8 },
      { label: "Docker", category: "tech", order: 9 },
      { label: "CI/CD", category: "tech", order: 10 },
      { label: "AWS / Vercel", category: "tech", order: 11 },
      { label: "Figma", category: "design", order: 0 },
      { label: "Adobe Creative Suite", category: "design", order: 1 },
      { label: "UI/UX Design", category: "design", order: 2 },
      { label: "Motion Design", category: "design", order: 3 },
    ],
  });

  await prisma.project.create({
    data: {
      slug: "ecommerce-platform",
      title: "E-Commerce Platform",
      description:
        "Plateforme de commerce électronique complète avec paiement en ligne, gestion des stocks et analytics en temps réel.",
      stack: ["React", "Node.js", "MongoDB", "Stripe"],
      role: "Développement full stack & intégration paiements",
      results: "Parcours d’achat simplifié et tableaux de bord temps réel pour les équipes.",
      category: "Full Stack",
      demoUrl: "https://example.com",
      repoUrl: "https://github.com/",
      order: 0,
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            alt: "Aperçu de la plateforme e-commerce",
            order: 0,
          },
        ],
      },
    },
  });

  await prisma.project.create({
    data: {
      slug: "design-system-pro",
      title: "Design System Pro",
      description:
        "Système de design complet avec composants réutilisables, documentation interactive et thèmes personnalisables.",
      stack: ["Figma", "React", "Storybook", "TypeScript"],
      role: "Design system & documentation",
      results: "Bibliothèque de composants partagée entre plusieurs produits.",
      category: "Design",
      order: 1,
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1750056393288-fd4a4a77cae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            alt: "Documentation et composants du design system",
            order: 0,
          },
        ],
      },
    },
  });

  await prisma.project.create({
    data: {
      slug: "analytics-dashboard",
      title: "Analytics Dashboard",
      description:
        "Dashboard analytique moderne avec visualisations de données interactives et rapports personnalisés.",
      stack: ["Next.js", "D3.js", "PostgreSQL", "Tailwind"],
      role: "Front & visualisation de données",
      results: "Indicateurs consolidés et exports pour les équipes métier.",
      category: "Full Stack",
      order: 2,
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1720962158883-b0f2021fb51e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            alt: "Tableaux et graphiques du dashboard",
            order: 0,
          },
        ],
      },
    },
  });

  await prisma.project.create({
    data: {
      slug: "mobile-app-design",
      title: "Mobile App Design",
      description:
        "Application mobile de productivité avec design minimaliste et expérience utilisateur fluide.",
      stack: ["React Native", "Firebase", "UI/UX", "Figma"],
      role: "Mobile & UX",
      results: "Prototype validé avec tests utilisateurs itératifs.",
      category: "Mobile",
      order: 3,
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1771887536502-71eb6dc95389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
            alt: "Écrans de l’application mobile",
            order: 0,
          },
        ],
      },
    },
  });

  const gallery =
    "https://images.unsplash.com/photo-1626141138092-a20c8debe88b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

  await prisma.design.create({
    data: {
      slug: "branding-moderne",
      title: "Branding Moderne",
      description: "Création d'identité de marque complète avec logo, charte graphique et déclinaisons",
      tags: ["Identité", "Print", "Logo"],
      order: 0,
      images: {
        create: [
          { url: gallery, alt: "Déclinaisons de marque", caption: "Identité visuelle", order: 0 },
        ],
      },
    },
  });

  await prisma.design.create({
    data: {
      slug: "ui-ux-mobile",
      title: "UI/UX Mobile",
      description: "Design d'application mobile avec prototypes interactifs et parcours utilisateur",
      tags: ["Mobile", "Figma", "Prototype"],
      order: 1,
      images: {
        create: [{ url: gallery, alt: "Parcours mobile", order: 0 }],
      },
    },
  });

  await prisma.design.create({
    data: {
      slug: "web-design-responsive",
      title: "Web Design",
      description: "Maquettes de sites web modernes et responsive avec système de design cohérent",
      tags: ["Web", "UI", "Design system"],
      order: 2,
      images: {
        create: [{ url: gallery, alt: "Maquettes web responsive", order: 0 }],
      },
    },
  });

  await prisma.design.create({
    data: {
      slug: "illustrations",
      title: "Illustrations",
      description: "Illustrations personnalisées et iconographie pour applications et marketing",
      tags: ["Illustration", "Iconographie"],
      order: 3,
      images: {
        create: [{ url: gallery, alt: "Série d’illustrations", order: 0 }],
      },
    },
  });

  await prisma.service.createMany({
    data: [
      {
        title: "Développement Web",
        description:
          "Création de sites web et applications modernes avec les dernières technologies (React, Next.js, Node.js). Applications SPA, sites e-commerce et plateformes web.",
        order: 0,
      },
      {
        title: "Applications Mobile",
        description:
          "Développement d'applications mobiles natives et cross-platform pour iOS et Android : React Native, UI/UX mobile, déploiement stores.",
        order: 1,
      },
      {
        title: "Design UI/UX",
        description:
          "Conception d'interfaces élégantes et intuitives : maquettes Figma, prototypes interactifs et design system.",
        order: 2,
      },
      {
        title: "Backend & API",
        description:
          "Architecture backend robuste, APIs REST/GraphQL et bases de données (Node.js, Python, PostgreSQL, MongoDB).",
        order: 3,
      },
      {
        title: "Branding & Identité",
        description:
          "Identités visuelles mémorables : logo, charte graphique et assets marketing.",
        order: 4,
      },
      {
        title: "Conseil & Stratégie",
        description:
          "Accompagnement sur vos projets digitaux : audit technique, stratégie et formation.",
        order: 5,
      },
    ],
  });

  await prisma.cvFile.create({
    data: {
      fileUrl: "/cv/sample.pdf",
      fileName: "CV_Alex_Martin.pdf",
      version: "2026-04",
      isActive: true,
    },
  });

  await prisma.staticPage.createMany({
    data: [
      { slug: "mentions-legales", bodyFr: LEGAL_FR, bodyEn: LEGAL_EN },
      { slug: "confidentialite", bodyFr: PRIVACY_FR, bodyEn: PRIVACY_EN },
    ],
  });
}

main()
  .then(() => {
    console.info("Seed terminé.");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
