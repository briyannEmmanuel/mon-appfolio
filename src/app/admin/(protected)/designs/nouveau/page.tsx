import type { Metadata } from "next";
import { createDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminDesignWizardForm } from "@/components/admin/AdminDesignWizardForm";

export const metadata: Metadata = {
  title: "Nouveau design",
};

export default function AdminNewDesignPage() {
  return (
    <div>
      <AdminPageHeader description="Ajoutez un design étape par étape — aperçu en direct à gauche." />
      <AdminDesignWizardForm
        action={createDesign}
        submitLabel="Créer le design"
        cancelHref="/admin/designs"
      />
    </div>
  );
}
