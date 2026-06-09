export const LEGAL_PAGE_OPTIONS = [
  {
    slug: "mentions-legales",
    label: "Mentions légales",
    publicPath: "/mentions-legales",
    description: "Informations légales affichées sur votre site.",
  },
  {
    slug: "confidentialite",
    label: "Politique de confidentialité",
    publicPath: "/confidentialite",
    description: "Politique de traitement des données personnelles.",
  },
] as const;

export type LegalPageSlug = (typeof LEGAL_PAGE_OPTIONS)[number]["slug"];

export function normalizeLegalPageSlug(raw?: string): LegalPageSlug {
  const match = LEGAL_PAGE_OPTIONS.find((option) => option.slug === raw);
  return match?.slug ?? "mentions-legales";
}

export function getLegalPageMeta(slug: LegalPageSlug) {
  return LEGAL_PAGE_OPTIONS.find((option) => option.slug === slug) ?? LEGAL_PAGE_OPTIONS[0];
}
