/**
 * Lecture des variables admin avec trim / guillemets.
 * Utiliser uniquement `process.env.NOM_EXACT` (pas d’accès dynamique) pour que
 * Next.js inline correctement les valeurs dans le middleware Edge.
 */
function normalizeRaw(raw: string | undefined): string | undefined {
  if (raw === undefined || raw === "") return undefined;
  let v = raw.trim();
  if (
    (v.startsWith('"') && v.endsWith('"') && v.length >= 2) ||
    (v.startsWith("'") && v.endsWith("'") && v.length >= 2)
  ) {
    v = v.slice(1, -1).trim();
  }
  return v || undefined;
}

export function getAdminLoginFromEnv(): string {
  // Fallback pour compatibilité si ADMIN_LOGIN n'est pas encore défini.
  return normalizeRaw(process.env.ADMIN_LOGIN) ?? "admin";
}

export function getAdminPasswordFromEnv(): string | undefined {
  return normalizeRaw(process.env.ADMIN_PASSWORD);
}

export function getAdminSessionSecretFromEnv(): string | undefined {
  const s = normalizeRaw(process.env.ADMIN_SESSION_SECRET);
  if (!s || s.length < 16) return undefined;
  return s;
}
