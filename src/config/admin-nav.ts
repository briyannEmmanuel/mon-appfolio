export const ADMIN_NAV = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/profil", label: "Profil" },
  { href: "/admin/projets", label: "Projets" },
  { href: "/admin/designs", label: "Designs" },
  { href: "/admin/medias", label: "Médias" },
  { href: "/admin/cv", label: "CV" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/competences", label: "Compétences" },
  { href: "/admin/pages-legales", label: "Pages légales" },
  { href: "/admin/messages", label: "Messages" },
] as const;

export type AdminNavItem = (typeof ADMIN_NAV)[number];

export type AdminNavBadgeKey = "messages";

export type AdminNavGroupItem = {
  href: string;
  label: string;
  badgeKey?: AdminNavBadgeKey;
};

export const ADMIN_NAV_GROUPS: { label: string; items: AdminNavGroupItem[] }[] = [
  {
    label: "Vue d'ensemble",
    items: [{ href: "/admin", label: "Tableau de bord" }],
  },
  {
    label: "Contenu",
    items: [
      { href: "/admin/projets", label: "Projets" },
      { href: "/admin/designs", label: "Designs" },
      { href: "/admin/medias", label: "Médias" },
      { href: "/admin/cv", label: "CV" },
    ],
  },
  {
    label: "Site",
    items: [
      { href: "/admin/services", label: "Services" },
      { href: "/admin/competences", label: "Compétences" },
      { href: "/admin/pages-legales", label: "Pages légales" },
    ],
  },
  {
    label: "Compte",
    items: [
      { href: "/admin/profil", label: "Profil" },
      { href: "/admin/messages", label: "Messages", badgeKey: "messages" },
    ],
  },
];

export function getAdminPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Tableau de bord";
  const rest = [...ADMIN_NAV].filter((n) => n.href !== "/admin");
  for (const item of rest) {
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
      return item.label;
    }
  }
  if (pathname.includes("/nouveau")) return "Nouvelle entrée";
  if (pathname.includes("/edition")) return "Édition";
  return "Administration";
}

export function getAdminBreadcrumbs(pathname: string): { href: string; label: string }[] {
  const crumbs: { href: string; label: string }[] = [{ href: "/admin", label: "Atelier" }];
  if (pathname === "/admin") return crumbs;

  for (const item of ADMIN_NAV) {
    if (item.href === "/admin") continue;
    if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
      crumbs.push({ href: item.href, label: item.label });
      if (pathname !== item.href) {
        if (pathname.includes("/nouveau")) crumbs.push({ href: pathname, label: "Nouveau" });
        else if (pathname.includes("/edition")) crumbs.push({ href: pathname, label: "Édition" });
      }
      break;
    }
  }
  return crumbs;
}

export const ADMIN_COMMAND_ITEMS = [
  ...ADMIN_NAV.map((item) => ({ href: item.href, label: item.label, group: "Navigation" as const })),
  { href: "/admin/projets/nouveau", label: "Nouveau projet", group: "Actions" as const },
  { href: "/admin/designs/nouveau", label: "Nouveau design", group: "Actions" as const },
  { href: "/", label: "Voir le site public", group: "Actions" as const },
];
