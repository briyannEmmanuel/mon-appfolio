/** Ajoute ?toast=… pour affichage client après redirect serveur. */
export function adminPathWithToast(path: string, message: string): string {
  const [base, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  params.set("toast", message);
  const q = params.toString();
  return q ? `${base}?${q}` : base;
}
