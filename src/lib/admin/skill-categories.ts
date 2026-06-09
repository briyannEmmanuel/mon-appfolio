export const SKILL_CATEGORY_OPTIONS = [
  {
    value: "tech",
    label: "Technique",
    description: "Langages, frameworks, outils de développement",
    tone: "tech",
  },
  {
    value: "design",
    label: "Design",
    description: "UI, UX, outils de design et prototypage",
    tone: "design",
  },
  {
    value: "other",
    label: "Autre",
    description: "Soft skills, méthodes, domaines transverses",
    tone: "other",
  },
] as const;

export type SkillCategoryValue = (typeof SKILL_CATEGORY_OPTIONS)[number]["value"];

export function normalizeSkillCategory(raw: string): SkillCategoryValue {
  const c = raw.trim().toLowerCase();
  const match = SKILL_CATEGORY_OPTIONS.find((option) => option.value === c);
  return match?.value ?? "other";
}

export function getSkillCategoryMeta(category: string) {
  return (
    SKILL_CATEGORY_OPTIONS.find((option) => option.value === normalizeSkillCategory(category)) ??
    SKILL_CATEGORY_OPTIONS[2]
  );
}
