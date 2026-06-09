export const DESIGN_WIZARD_STEPS = [
  {
    id: "general",
    label: "Informations",
    description: "Titre, description et tags du design.",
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

export const DESIGN_WIZARD_STEP_COUNT = DESIGN_WIZARD_STEPS.length;
