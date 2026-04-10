export type Locale = "fr" | "en";

export type Dictionary = {
  common: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageSelect: string;
    themeUseLight: string;
    themeUseDark: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    designs: string;
    services: string;
    cv: string;
    contact: string;
  };
  footer: {
    rights: string;
    legal: string;
    privacy: string;
    contact: string;
  };
  cards: {
    noImage: string;
    role: string;
    stack: string;
    tags: string;
    projectPreviewAlt: (title: string) => string;
    designPreviewAlt: (title: string) => string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heroGreeting: string;
    ctaProjects: string;
    ctaCv: string;
    ctaContact: string;
    ctaDesignsHint: string;
    designsGallery: string;
    portraitAlt: (name: string) => string;
    sections: {
      about: { title: string; subtitle: string; readMore: string; skills: string; values: string; method: string };
      projects: { title: string; subtitle: string; viewAll: string; empty: string };
      designs: { title: string; subtitle: string; viewAll: string; empty: string };
      services: { title: string; subtitle: string; viewAll: string; empty: string };
      cv: { title: string; subtitle: string; viewPage: string; download: string; unavailable: string };
      contact: { title: string; subtitle: string; fullPage: string };
    };
    stats: { projects: string; designs: string; services: string };
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    networksTitle: string;
    configureSocial: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    errorGeneric: string;
    errorNetwork: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    noBio: string;
    values: string;
    method: string;
    skills: string;
    noSkills: string;
    tech: string;
    design: string;
    other: string;
  };
  projectsPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    filtersAria: string;
    all: string;
    emptyFilter: string;
    seeAllProjects: string;
  };
  designsPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    empty: string;
  };
  servicesPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    empty: string;
    ctaTitle: string;
    ctaButton: string;
  };
  cvPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    updated: string;
    unavailableTitle: string;
    unavailableBody: string;
    readFullscreen: string;
    downloadPdf: string;
    previewSr: string;
    close: string;
    iframePdf: string;
    iframeFullscreen: string;
  };
  legal: { metaTitle: string; metaDescription: string; title: string };
  privacy: { metaTitle: string; metaDescription: string; title: string };
  projectDetail: {
    notFound: string;
    role: string;
    stack: string;
    results: string;
    demo: string;
    repo: string;
    caseStudy: string;
    gallery: string;
    back: string;
  };
  designDetail: {
    notFound: string;
    tags: string;
    gallerySr: string;
    noImages: string;
    back: string;
  };
};

const fr: Dictionary = {
  common: {
    skipToContent: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    languageSelect: "Langue du site",
    themeUseLight: "Passer en mode clair",
    themeUseDark: "Passer en mode sombre",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    designs: "Designs",
    services: "Services",
    cv: "CV",
    contact: "Contact",
  },
  footer: {
    rights: "Tous droits réservés.",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    contact: "Contact",
  },
  cards: {
    noImage: "Pas d’image",
    role: "Rôle",
    stack: "Stack technique",
    tags: "Tags",
    projectPreviewAlt: (title) => `Aperçu du projet ${title}`,
    designPreviewAlt: (title) => `Visuel : ${title}`,
  },
  home: {
    metaTitle: "Accueil",
    metaDescription: "Portfolio professionnel — projets, designs et services.",
    eyebrow: "Full stack & design",
    heroGreeting: "Bonjour, je suis",
    ctaProjects: "Voir mes projets",
    ctaCv: "Voir mon CV",
    ctaContact: "Me contacter",
    ctaDesignsHint: "Découvrez aussi la",
    designsGallery: "galerie Designs",
    portraitAlt: (name) => `Portrait de ${name}`,
    sections: {
      about: {
        title: "À propos",
        subtitle: "Parcours, valeurs et façon de travailler.",
        readMore: "Page détaillée",
        skills: "Compétences",
        values: "Valeurs",
        method: "Méthode",
      },
      projects: {
        title: "Projets",
        subtitle: "Sélection de réalisations récentes.",
        viewAll: "Tous les projets",
        empty: "Aucun projet publié pour le moment.",
      },
      designs: {
        title: "Designs",
        subtitle: "Visuels, identités et expériences.",
        viewAll: "Toute la galerie",
        empty: "Aucun design publié pour le moment.",
      },
      services: {
        title: "Services",
        subtitle: "Ce que je propose à vos équipes et clients.",
        viewAll: "Tous les services",
        empty: "Aucun service listé pour le moment.",
      },
      cv: {
        title: "Curriculum vitæ",
        subtitle: "Téléchargez la version PDF ou consultez-la en ligne.",
        viewPage: "Page CV",
        download: "Télécharger le PDF",
        unavailable: "CV non disponible pour le moment — utilisez le formulaire de contact.",
      },
      contact: {
        title: "Contact",
        subtitle: "Un projet, une question ou une opportunité ? Écrivez-moi.",
        fullPage: "Ouvrir la page contact",
      },
    },
    stats: {
      projects: "projets",
      designs: "designs",
      services: "offres",
    },
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Formulaire de contact et coordonnées.",
    title: "Contact",
    intro: "Une question ou une opportunité ? Laissez un message.",
    networksTitle: "Réseaux",
    configureSocial: "Liens à configurer dans le profil (base de données).",
    name: "Nom",
    email: "Email",
    subject: "Sujet",
    message: "Message",
    send: "Envoyer",
    sending: "Envoi…",
    success: "Message envoyé. Merci !",
    errorGeneric: "Envoi impossible. Réessayez plus tard.",
    errorNetwork: "Erreur réseau.",
  },
  about: {
    metaTitle: "À propos",
    metaDescription: "Bio, compétences techniques et design, valeurs et méthode de travail.",
    title: "À propos",
    noBio:
      "Aucune bio en base. Ajoutez un profil depuis l’admin ou exécutez npm run db:seed pour des données de démonstration.",
    values: "Valeurs",
    method: "Méthode de travail",
    skills: "Compétences",
    noSkills: "Aucune compétence renseignée.",
    tech: "Techniques",
    design: "Design",
    other: "Autres",
  },
  projectsPage: {
    metaTitle: "Projets",
    metaDescription: "Projets web et réalisations techniques.",
    title: "Projets",
    intro: "Filtrez par catégorie et ouvrez une fiche pour le détail.",
    filtersAria: "Filtrer par catégorie",
    all: "Tout",
    emptyFilter: "Aucun projet pour ce filtre.",
    seeAllProjects: "Voir tous les projets",
  },
  designsPage: {
    metaTitle: "Designs",
    metaDescription: "Galerie de créations graphiques et visuelles.",
    title: "Designs",
    intro: "Une sélection de travaux graphiques et d’expériences visuelles.",
    empty: "Aucun design publié. Utilisez le seed ou l’admin pour ajouter du contenu.",
  },
  servicesPage: {
    metaTitle: "Services",
    metaDescription: "Offres et prestations.",
    title: "Services",
    intro: "Voici comment je peux vous accompagner sur vos projets.",
    empty: "Aucun service renseigné pour le moment.",
    ctaTitle: "Un projet en tête ?",
    ctaButton: "Discutons de votre projet",
  },
  cvPage: {
    metaTitle: "CV",
    metaDescription: "Consultation et téléchargement du curriculum vitæ (PDF).",
    title: "Curriculum vitæ",
    updated: "Mise à jour",
    unavailableTitle: "Le CV n’est pas disponible pour le moment.",
    unavailableBody:
      "Le fichier PDF actif n’est pas configuré en base. Revenez plus tard ou contactez-moi via la page Contact.",
    readFullscreen: "Lire le CV (plein écran)",
    downloadPdf: "Télécharger le CV",
    previewSr: "Aperçu du CV",
    close: "Fermer",
    iframePdf: "CV PDF",
    iframeFullscreen: "CV PDF plein écran",
  },
  legal: {
    metaTitle: "Mentions légales",
    metaDescription: "Informations légales du site.",
    title: "Mentions légales",
  },
  privacy: {
    metaTitle: "Confidentialité",
    metaDescription: "Politique de confidentialité.",
    title: "Confidentialité",
  },
  projectDetail: {
    notFound: "Projet introuvable",
    role: "Rôle",
    stack: "Stack",
    results: "Résultats",
    demo: "Démo en ligne",
    repo: "Dépôt",
    caseStudy: "Étude de cas",
    gallery: "Galerie",
    back: "← Tous les projets",
  },
  designDetail: {
    notFound: "Design introuvable",
    tags: "Tags",
    gallerySr: "Galerie",
    noImages: "Aucune image pour ce design.",
    back: "← Tous les designs",
  },
};

const en: Dictionary = {
  common: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageSelect: "Site language",
    themeUseLight: "Switch to light mode",
    themeUseDark: "Switch to dark mode",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    designs: "Designs",
    services: "Services",
    cv: "Résumé",
    contact: "Contact",
  },
  footer: {
    rights: "All rights reserved.",
    legal: "Legal notice",
    privacy: "Privacy",
    contact: "Contact",
  },
  cards: {
    noImage: "No image",
    role: "Role",
    stack: "Tech stack",
    tags: "Tags",
    projectPreviewAlt: (title) => `Project preview — ${title}`,
    designPreviewAlt: (title) => `Visual — ${title}`,
  },
  home: {
    metaTitle: "Home",
    metaDescription: "Professional portfolio — projects, designs and services.",
    eyebrow: "Full stack & design",
    heroGreeting: "Hello, I'm",
    ctaProjects: "View projects",
    ctaCv: "View résumé",
    ctaContact: "Get in touch",
    ctaDesignsHint: "Also explore the",
    designsGallery: "design gallery",
    portraitAlt: (name) => `Portrait of ${name}`,
    sections: {
      about: {
        title: "About",
        subtitle: "Background, values and how I work.",
        readMore: "Full page",
        skills: "Skills",
        values: "Values",
        method: "Approach",
      },
      projects: {
        title: "Projects",
        subtitle: "A selection of recent work.",
        viewAll: "All projects",
        empty: "No published projects yet.",
      },
      designs: {
        title: "Designs",
        subtitle: "Visuals, identities and experiences.",
        viewAll: "Full gallery",
        empty: "No published designs yet.",
      },
      services: {
        title: "Services",
        subtitle: "What I can deliver for your team and clients.",
        viewAll: "All services",
        empty: "No services listed yet.",
      },
      cv: {
        title: "Résumé",
        subtitle: "Download the PDF or read it online.",
        viewPage: "Résumé page",
        download: "Download PDF",
        unavailable: "Résumé unavailable — please use the contact form.",
      },
      contact: {
        title: "Contact",
        subtitle: "A project, a question or an opportunity? Let’s talk.",
        fullPage: "Open the contact page",
      },
    },
    stats: {
      projects: "projects",
      designs: "designs",
      services: "services",
    },
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Contact form and details.",
    title: "Contact",
    intro: "A question or an opportunity? Leave a message.",
    networksTitle: "Social",
    configureSocial: "Links can be configured in your profile (database).",
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    success: "Message sent. Thank you!",
    errorGeneric: "Could not send. Please try again later.",
    errorNetwork: "Network error.",
  },
  about: {
    metaTitle: "About",
    metaDescription: "Bio, technical and design skills, values and workflow.",
    title: "About",
    noBio: "No bio in the database yet. Add a profile in the admin or run npm run db:seed for demo data.",
    values: "Values",
    method: "How I work",
    skills: "Skills",
    noSkills: "No skills listed yet.",
    tech: "Engineering",
    design: "Design",
    other: "Other",
  },
  projectsPage: {
    metaTitle: "Projects",
    metaDescription: "Web projects and technical work.",
    title: "Projects",
    intro: "Filter by category and open a case study for details.",
    filtersAria: "Filter by category",
    all: "All",
    emptyFilter: "No projects for this filter.",
    seeAllProjects: "View all projects",
  },
  designsPage: {
    metaTitle: "Designs",
    metaDescription: "Gallery of graphic and visual work.",
    title: "Designs",
    intro: "A curated set of graphic and visual explorations.",
    empty: "No published designs yet. Use the seed or admin to add content.",
  },
  servicesPage: {
    metaTitle: "Services",
    metaDescription: "Offers and consulting.",
    title: "Services",
    intro: "How I can support your projects end to end.",
    empty: "No services configured yet.",
    ctaTitle: "Have a project in mind?",
    ctaButton: "Let’s talk about it",
  },
  cvPage: {
    metaTitle: "Résumé",
    metaDescription: "View and download the curriculum vitæ (PDF).",
    title: "Curriculum vitæ",
    updated: "Updated",
    unavailableTitle: "The résumé is not available right now.",
    unavailableBody:
      "The active PDF is not configured in the database. Please try again later or reach out via Contact.",
    readFullscreen: "View résumé (fullscreen)",
    downloadPdf: "Download PDF",
    previewSr: "Résumé preview",
    close: "Close",
    iframePdf: "Résumé PDF",
    iframeFullscreen: "Résumé PDF fullscreen",
  },
  legal: {
    metaTitle: "Legal notice",
    metaDescription: "Legal information about this website.",
    title: "Legal notice",
  },
  privacy: {
    metaTitle: "Privacy",
    metaDescription: "Privacy policy.",
    title: "Privacy",
  },
  projectDetail: {
    notFound: "Project not found",
    role: "Role",
    stack: "Stack",
    results: "Outcomes",
    demo: "Live demo",
    repo: "Repository",
    caseStudy: "Case study",
    gallery: "Gallery",
    back: "← All projects",
  },
  designDetail: {
    notFound: "Design not found",
    tags: "Tags",
    gallerySr: "Gallery",
    noImages: "No images for this design.",
    back: "← All designs",
  },
};

export const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
};
