import type { Locale } from "@/i18n/dictionaries";

/** Contenu textuel et médias de la maquette Figma Make « Portfolio design for developer » (sections Accueil). */
export type FigmaHomeContent = {
  hero: {
    badge: string;
    greeting: string;
    name: string;
    description: string;
    projectsBtn: string;
    contactBtn: string;
    portraitSrc: string;
    portraitAlt: string;
  };
  about: {
    subtitle: string;
    title: string;
    description: string;
    features: { title: string; description: string }[];
  };
  skills: {
    subtitle: string;
    title: string;
    description: string;
    categories: {
      title: string;
      barGradient: string;
      skills: { name: string; level: number }[];
    }[];
  };
  projects: {
    subtitle: string;
    title: string;
    description: string;
    items: { title: string; description: string; image: string; tags: string[] }[];
  };
  design: {
    subtitle: string;
    title: string;
    description: string;
    tools: { name: string }[];
    items: { title: string; category: string; description: string }[];
    galleryImage: string;
  };
  services: {
    subtitle: string;
    title: string;
    description: string;
    items: { title: string; description: string; features: string[] }[];
  };
  cv: {
    subtitle: string;
    title: string;
    description: string;
    downloadBtn: string;
    experience: { title: string; items: { period: string; position: string; company: string; description: string }[] };
    education: { title: string; items: { period: string; degree: string; school: string; description: string }[] };
    certifications: { title: string; items: string[] };
  };
  contact: {
    subtitle: string;
    title: string;
    description: string;
    contactInfo: { title: string; email: string; phone: string; location: string; locationValue: string };
    emailValue: string;
    phoneValue: string;
    availability: { title: string; text: string };
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
    };
  };
};

const fr: FigmaHomeContent = {
  hero: {
    badge: "Développeur Full Stack & Designer",
    greeting: "Bonjour, je suis",
    name: "Alex Martin",
    description:
      "Je crée des expériences numériques exceptionnelles qui allient design élégant et code performant. Passionné par l'innovation et l'esthétique.",
    projectsBtn: "Voir mes projets",
    contactBtn: "Me contacter",
    portraitSrc:
      "https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    portraitAlt: "Portrait développeur",
  },
  about: {
    subtitle: "À propos",
    title: "Qui suis-je ?",
    description:
      "Développeur passionné avec plus de 5 ans d'expérience dans la création d'applications web et mobiles. J'allie expertise technique et sensibilité artistique pour créer des produits numériques exceptionnels.",
    features: [
      {
        title: "Développement Full Stack",
        description:
          "Expert en React, Node.js, et architectures modernes. Je construis des applications scalables et performantes.",
      },
      {
        title: "Design Graphique",
        description:
          "Création d'interfaces utilisateur élégantes et intuitives. Maîtrise de Figma, Adobe Suite et design systems.",
      },
      {
        title: "Performance",
        description: "Optimisation et attention aux détails. Chaque projet est conçu pour être rapide et efficace.",
      },
      {
        title: "Passion",
        description: "Amour pour le code propre et le beau design. Je m'investis pleinement dans chaque projet.",
      },
    ],
  },
  skills: {
    subtitle: "Compétences",
    title: "Mon expertise",
    description: "Un large éventail de compétences techniques et créatives pour donner vie à vos projets",
    categories: [
      {
        title: "Frontend",
        barGradient: "from-sky-500 to-blue-500",
        skills: [
          { name: "React / Next.js", level: 95 },
          { name: "TypeScript", level: 90 },
          { name: "Tailwind CSS", level: 95 },
          { name: "Vue.js", level: 85 },
        ],
      },
      {
        title: "Backend",
        barGradient: "from-blue-600 to-cyan-600",
        skills: [
          { name: "Node.js / Express", level: 90 },
          { name: "Python / Django", level: 85 },
          { name: "PostgreSQL / MongoDB", level: 88 },
          { name: "GraphQL / REST API", level: 92 },
        ],
      },
      {
        title: "Design",
        barGradient: "from-cyan-500 to-sky-500",
        skills: [
          { name: "Figma", level: 95 },
          { name: "Adobe Creative Suite", level: 88 },
          { name: "UI/UX Design", level: 92 },
          { name: "Motion Design", level: 80 },
        ],
      },
      {
        title: "DevOps & Outils",
        barGradient: "from-blue-500 to-sky-600",
        skills: [
          { name: "Git / GitHub", level: 93 },
          { name: "Docker", level: 85 },
          { name: "CI/CD", level: 82 },
          { name: "AWS / Vercel", level: 87 },
        ],
      },
    ],
  },
  projects: {
    subtitle: "Portfolio",
    title: "Mes projets récents",
    description: "Une sélection de projets qui démontrent mon expertise en développement et design",
    items: [
      {
        title: "E-Commerce Platform",
        description:
          "Plateforme de commerce électronique complète avec paiement en ligne, gestion des stocks et analytics en temps réel.",
        image:
          "https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
      },
      {
        title: "Design System Pro",
        description:
          "Système de design complet avec composants réutilisables, documentation interactive et thèmes personnalisables.",
        image:
          "https://images.unsplash.com/photo-1750056393288-fd4a4a77cae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        tags: ["Figma", "React", "Storybook", "TypeScript"],
      },
      {
        title: "Analytics Dashboard",
        description:
          "Dashboard analytique moderne avec visualisations de données interactives et rapports personnalisés.",
        image:
          "https://images.unsplash.com/photo-1720962158883-b0f2021fb51e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        tags: ["Next.js", "D3.js", "PostgreSQL", "Tailwind"],
      },
      {
        title: "Mobile App Design",
        description:
          "Application mobile de productivité avec design minimaliste et expérience utilisateur fluide.",
        image:
          "https://images.unsplash.com/photo-1771887536502-71eb6dc95389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        tags: ["React Native", "Firebase", "UI/UX", "Figma"],
      },
    ],
  },
  design: {
    subtitle: "Design",
    title: "Créations Graphiques",
    description: "Une sélection de mes meilleurs travaux de design graphique et d'interface utilisateur",
    tools: [{ name: "Figma" }, { name: "Design System" }, { name: "UI/UX" }, { name: "Créativité" }],
    items: [
      {
        title: "Branding Moderne",
        category: "Identité Visuelle",
        description:
          "Création d'identité de marque complète avec logo, charte graphique et déclinaisons",
      },
      {
        title: "UI/UX Mobile",
        category: "Interface Mobile",
        description: "Design d'application mobile avec prototypes interactifs et parcours utilisateur",
      },
      {
        title: "Web Design",
        category: "Site Web",
        description: "Maquettes de sites web modernes et responsive avec système de design cohérent",
      },
      {
        title: "Illustrations",
        category: "Art Numérique",
        description: "Illustrations personnalisées et iconographie pour applications et marketing",
      },
    ],
    galleryImage:
      "https://images.unsplash.com/photo-1626141138092-a20c8debe88b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  services: {
    subtitle: "Services",
    title: "Ce que je peux faire pour vous",
    description: "Des solutions complètes pour tous vos besoins numériques",
    items: [
      {
        title: "Développement Web",
        description:
          "Création de sites web et applications modernes avec les dernières technologies (React, Next.js, Node.js)",
        features: ["Applications SPA", "Sites E-commerce", "Plateformes Web"],
      },
      {
        title: "Applications Mobile",
        description:
          "Développement d'applications mobiles natives et cross-platform pour iOS et Android",
        features: ["React Native", "UI/UX Mobile", "App Store / Play Store"],
      },
      {
        title: "Design UI/UX",
        description:
          "Conception d'interfaces utilisateur élégantes et intuitives avec une expérience optimale",
        features: ["Maquettes Figma", "Prototypes", "Design System"],
      },
      {
        title: "Backend & API",
        description: "Architecture backend robuste, APIs REST/GraphQL et gestion de bases de données",
        features: ["Node.js / Python", "PostgreSQL / MongoDB", "API RESTful"],
      },
      {
        title: "Branding & Identité",
        description: "Création d'identités visuelles uniques et mémorables pour votre marque",
        features: ["Logo Design", "Charte Graphique", "Marketing Assets"],
      },
      {
        title: "Conseil & Stratégie",
        description: "Accompagnement stratégique pour vos projets digitaux et transformation numérique",
        features: ["Audit Technique", "Stratégie Digitale", "Formation"],
      },
    ],
  },
  cv: {
    subtitle: "CV",
    title: "Mon Parcours",
    description: "Expérience professionnelle et formation",
    downloadBtn: "Télécharger mon CV",
    experience: {
      title: "Expérience Professionnelle",
      items: [
        {
          period: "2023 - Présent",
          position: "Développeur Full Stack Senior",
          company: "Tech Innovation Lab",
          description:
            "Lead technique sur des projets web complexes, architecture et mentorat d'équipe",
        },
        {
          period: "2021 - 2023",
          position: "Développeur Full Stack & Designer UI/UX",
          company: "Digital Creative Studio",
          description:
            "Développement d'applications web et design d'interfaces utilisateur pour clients variés",
        },
        {
          period: "2019 - 2021",
          position: "Développeur Frontend",
          company: "StartUp Solutions",
          description:
            "Création d'interfaces React modernes et responsive, collaboration étroite avec designers",
        },
      ],
    },
    education: {
      title: "Formation",
      items: [
        {
          period: "2017 - 2019",
          degree: "Master en Informatique",
          school: "École Supérieure d'Ingénierie",
          description: "Spécialisation en développement web et design d'interfaces",
        },
        {
          period: "2014 - 2017",
          degree: "Licence en Design Graphique",
          school: "Institut des Arts Numériques",
          description: "Formation complète en design graphique et communication visuelle",
        },
      ],
    },
    certifications: {
      title: "Certifications",
      items: [
        "AWS Certified Developer",
        "Google UX Design Professional",
        "Advanced React & GraphQL",
        "Figma Professional Certification",
      ],
    },
  },
  contact: {
    subtitle: "Contact",
    title: "Travaillons ensemble",
    description: "Vous avez un projet en tête ? N'hésitez pas à me contacter pour en discuter",
    contactInfo: {
      title: "Informations de contact",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      locationValue: "Paris, France",
    },
    emailValue: "contact@alexmartin.dev",
    phoneValue: "+33 6 12 34 56 78",
    availability: {
      title: "Disponibilité",
      text: "Je suis actuellement disponible pour de nouveaux projets et collaborations. Temps de réponse moyen : 24h",
    },
    form: {
      name: "Nom complet",
      namePlaceholder: "Jean Dupont",
      email: "Email",
      emailPlaceholder: "jean@exemple.com",
      subject: "Sujet",
      subjectPlaceholder: "Proposition de collaboration",
      message: "Message",
      messagePlaceholder: "Décrivez votre projet...",
      submit: "Envoyer le message",
    },
  },
};

const en: FigmaHomeContent = {
  hero: {
    badge: "Full Stack Developer & Designer",
    greeting: "Hello, I'm",
    name: "Alex Martin",
    description:
      "I create exceptional digital experiences that combine elegant design and high-performance code. Passionate about innovation and aesthetics.",
    projectsBtn: "View my projects",
    contactBtn: "Contact me",
    portraitSrc: fr.hero.portraitSrc,
    portraitAlt: "Developer portrait",
  },
  about: {
    subtitle: "About",
    title: "Who am I?",
    description:
      "Passionate developer with over 5 years of experience in creating web and mobile applications. I combine technical expertise and artistic sensitivity to create exceptional digital products.",
    features: [
      {
        title: "Full Stack Development",
        description:
          "Expert in React, Node.js, and modern architectures. I build scalable and high-performance applications.",
      },
      {
        title: "Graphic Design",
        description:
          "Creation of elegant and intuitive user interfaces. Mastery of Figma, Adobe Suite and design systems.",
      },
      {
        title: "Performance",
        description: "Optimization and attention to detail. Every project is designed to be fast and efficient.",
      },
      {
        title: "Passion",
        description: "Love for clean code and beautiful design. I fully invest myself in every project.",
      },
    ],
  },
  skills: {
    subtitle: "Skills",
    title: "My expertise",
    description: "A wide range of technical and creative skills to bring your projects to life",
    categories: fr.skills.categories,
  },
  projects: {
    subtitle: "Portfolio",
    title: "My recent projects",
    description: "A selection of projects that demonstrate my expertise in development and design",
    items: fr.projects.items.map((item, i) => ({
      ...item,
      description: [
        "Complete e-commerce platform with online payment, inventory management and real-time analytics.",
        "Complete design system with reusable components, interactive documentation and customizable themes.",
        "Modern analytics dashboard with interactive data visualizations and custom reports.",
        "Productivity mobile app with minimalist design and smooth user experience.",
      ][i],
    })),
  },
  design: {
    subtitle: "Design",
    title: "Graphic Creations",
    description: "A selection of my best graphic design and user interface work",
    tools: [{ name: "Figma" }, { name: "Design System" }, { name: "UI/UX" }, { name: "Creativity" }],
    items: [
      {
        title: "Modern Branding",
        category: "Visual Identity",
        description:
          "Complete brand identity creation with logo, graphic charter and variations",
      },
      {
        title: "Mobile UI/UX",
        category: "Mobile Interface",
        description: "Mobile app design with interactive prototypes and user flows",
      },
      {
        title: "Web Design",
        category: "Website",
        description: "Modern and responsive website mockups with consistent design system",
      },
      {
        title: "Illustrations",
        category: "Digital Art",
        description: "Custom illustrations and iconography for applications and marketing",
      },
    ],
    galleryImage: fr.design.galleryImage,
  },
  services: {
    subtitle: "Services",
    title: "What I can do for you",
    description: "Complete solutions for all your digital needs",
    items: [
      {
        title: "Web Development",
        description:
          "Creation of modern websites and applications with the latest technologies (React, Next.js, Node.js)",
        features: ["SPA Applications", "E-commerce Sites", "Web Platforms"],
      },
      {
        title: "Mobile Applications",
        description:
          "Development of native and cross-platform mobile applications for iOS and Android",
        features: ["React Native", "Mobile UI/UX", "App Store / Play Store"],
      },
      {
        title: "UI/UX Design",
        description: "Design of elegant and intuitive user interfaces with optimal experience",
        features: ["Figma Mockups", "Prototypes", "Design System"],
      },
      {
        title: "Backend & API",
        description: "Robust backend architecture, REST/GraphQL APIs and database management",
        features: ["Node.js / Python", "PostgreSQL / MongoDB", "RESTful API"],
      },
      {
        title: "Branding & Identity",
        description: "Creation of unique and memorable visual identities for your brand",
        features: ["Logo Design", "Brand Guidelines", "Marketing Assets"],
      },
      {
        title: "Consulting & Strategy",
        description: "Strategic support for your digital projects and digital transformation",
        features: ["Technical Audit", "Digital Strategy", "Training"],
      },
    ],
  },
  cv: {
    subtitle: "Resume",
    title: "My Journey",
    description: "Professional experience and education",
    downloadBtn: "Download my Resume",
    experience: {
      title: "Professional Experience",
      items: [
        {
          period: "2023 - Present",
          position: "Senior Full Stack Developer",
          company: "Tech Innovation Lab",
          description: "Technical lead on complex web projects, architecture and team mentoring",
        },
        {
          period: "2021 - 2023",
          position: "Full Stack Developer & UI/UX Designer",
          company: "Digital Creative Studio",
          description: "Web application development and user interface design for various clients",
        },
        {
          period: "2019 - 2021",
          position: "Frontend Developer",
          company: "StartUp Solutions",
          description:
            "Creation of modern and responsive React interfaces, close collaboration with designers",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          period: "2017 - 2019",
          degree: "Master in Computer Science",
          school: "Engineering School",
          description: "Specialization in web development and interface design",
        },
        {
          period: "2014 - 2017",
          degree: "Bachelor in Graphic Design",
          school: "Digital Arts Institute",
          description: "Comprehensive training in graphic design and visual communication",
        },
      ],
    },
    certifications: fr.cv.certifications,
  },
  contact: {
    subtitle: "Contact",
    title: "Let's work together",
    description: "Have a project in mind? Feel free to contact me to discuss it",
    contactInfo: {
      title: "Contact Information",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationValue: "Paris, France",
    },
    emailValue: fr.contact.emailValue,
    phoneValue: fr.contact.phoneValue,
    availability: {
      title: "Availability",
      text: "I am currently available for new projects and collaborations. Average response time: 24h",
    },
    form: {
      name: "Full Name",
      namePlaceholder: "John Doe",
      email: "Email",
      emailPlaceholder: "john@example.com",
      subject: "Subject",
      subjectPlaceholder: "Collaboration proposal",
      message: "Message",
      messagePlaceholder: "Describe your project...",
      submit: "Send message",
    },
  },
};

export function getFigmaHome(locale: Locale): FigmaHomeContent {
  return locale === "en" ? en : fr;
}
