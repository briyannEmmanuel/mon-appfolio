export const PROJECT_WIZARD_STEPS = [
  {
    id: "general",
    label: "Informations",
    description: "Titre, catégorie et description du projet.",
  },
  {
    id: "technical",
    label: "Technique",
    description: "Stack, rôle et résultats affichés sur la fiche.",
  },
  {
    id: "links",
    label: "Liens",
    description: "Démo, dépôt et étude de cas (optionnel).",
  },
  {
    id: "media",
    label: "Médias",
    description: "Upload direct des images, publication et ordre d'affichage.",
  },
  {
    id: "review",
    label: "Validation",
    description: "Vérifiez avant de publier sur le site.",
  },
] as const;

export const PROJECT_WIZARD_STEP_COUNT = PROJECT_WIZARD_STEPS.length;
