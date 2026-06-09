import type { WizardReviewCheck } from "@/components/admin/AdminWizardReviewStep";

export function validateProjectStep(stepIndex: number, form: HTMLFormElement): string | null {
  if (stepIndex !== 0) return null;
  const fd = new FormData(form);
  const title = String(fd.get("title") ?? "").trim();
  const category = String(fd.get("category") ?? "").trim();
  const description = String(fd.get("description") ?? "").trim();
  if (!title || !category || !description) {
    return "Titre, catégorie et description sont obligatoires.";
  }
  return null;
}

export function validateDesignStep(stepIndex: number, form: HTMLFormElement): string | null {
  if (stepIndex !== 0) return null;
  const title = String(new FormData(form).get("title") ?? "").trim();
  if (!title) return "Le titre est obligatoire.";
  return null;
}

export const PROJECT_REVIEW_CHECKS: WizardReviewCheck[] = [
  {
    label: "Informations",
    done: (fd) => {
      const title = String(fd.get("title") ?? "").trim();
      const category = String(fd.get("category") ?? "").trim();
      const description = String(fd.get("description") ?? "").trim();
      return Boolean(title && category && description);
    },
    status: (fd) => {
      const title = String(fd.get("title") ?? "").trim();
      return title ? "Complètes" : "À compléter";
    },
  },
  {
    label: "Détails techniques",
    done: (fd) => {
      const stack = String(fd.get("stack") ?? "").trim();
      const role = String(fd.get("role") ?? "").trim();
      const results = String(fd.get("results") ?? "").trim();
      return Boolean(stack || role || results);
    },
    status: (fd) => {
      const stack = String(fd.get("stack") ?? "").trim();
      return stack ? "Renseignés" : "Optionnels";
    },
  },
  {
    label: "Liens externes",
    done: (fd) => {
      const demo = String(fd.get("demoUrl") ?? "").trim();
      const repo = String(fd.get("repoUrl") ?? "").trim();
      const study = String(fd.get("caseStudyUrl") ?? "").trim();
      return Boolean(demo || repo || study);
    },
    status: (fd) => {
      const demo = String(fd.get("demoUrl") ?? "").trim();
      return demo ? "Ajoutés" : "Optionnels";
    },
  },
  {
    label: "Médias & publication",
    done: (fd) => {
      const images = String(fd.get("imageLines") ?? "").trim();
      return Boolean(images) || fd.get("published") === "on";
    },
    status: (fd) => {
      const published = fd.get("published") === "on";
      const images = String(fd.get("imageLines") ?? "").trim();
      if (images && published) return "Prêt à publier";
      if (published) return "Publié sans image";
      return "Brouillon";
    },
  },
];

export const DESIGN_REVIEW_CHECKS: WizardReviewCheck[] = [
  {
    label: "Informations",
    done: (fd) => Boolean(String(fd.get("title") ?? "").trim()),
    status: (fd) => (String(fd.get("title") ?? "").trim() ? "Complètes" : "À compléter"),
  },
  {
    label: "Médias & publication",
    done: (fd) => {
      const images = String(fd.get("imageLines") ?? "").trim();
      return Boolean(images) || fd.get("published") === "on";
    },
    status: (fd) => {
      const published = fd.get("published") === "on";
      const images = String(fd.get("imageLines") ?? "").trim();
      if (images && published) return "Prêt à publier";
      if (published) return "Publié sans image";
      return "Brouillon";
    },
  },
];
