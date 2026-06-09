export const PROFILE_STEPS = [
  {
    id: "identity",
    label: "Identité",
    description: "Nom, titre et bio visibles sur l'accueil.",
  },
  {
    id: "photo",
    label: "Photo",
    description: "Portrait affiché sur le site.",
  },
  {
    id: "about",
    label: "À propos",
    description: "Valeurs et méthode de travail (optionnel).",
  },
  {
    id: "contact",
    label: "Contact",
    description: "Email et liens vers vos réseaux.",
  },
  {
    id: "review",
    label: "Validation",
    description: "Vérifiez avant d'enregistrer.",
  },
] as const;

export type ProfileStepId = (typeof PROFILE_STEPS)[number]["id"];

export const PROFILE_STEP_COUNT = PROFILE_STEPS.length;
