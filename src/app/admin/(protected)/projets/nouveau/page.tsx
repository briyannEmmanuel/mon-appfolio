import type { Metadata } from "next";
import { createProject } from "@/app/admin/(protected)/actions/projects";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminProjectWizardForm } from "@/components/admin/AdminProjectWizardForm";

export const metadata: Metadata = {
  title: "Nouveau projet",
};

export default function AdminNewProjectPage() {
  return (
    <div>
      <AdminPageHeader description="Créez un projet étape par étape — aperçu en direct à gauche." />
      <AdminProjectWizardForm
        action={createProject}
        submitLabel="Créer le projet"
        cancelHref="/admin/projets"
      />
    </div>
  );
}
