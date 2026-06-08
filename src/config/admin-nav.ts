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
