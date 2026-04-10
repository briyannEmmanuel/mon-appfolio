/** Normalise les champs Prisma Json (stack, tags) en liste de chaînes. */
export function jsonStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}
