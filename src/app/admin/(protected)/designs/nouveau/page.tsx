import type { Metadata } from "next";
import Link from "next/link";
import { createDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminFormActions } from "@/components/admin/AdminFormActions";
import { AdminFormSection } from "@/components/admin/AdminFormSection";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

export const metadata: Metadata = {
  title: "Nouveau design",
};

export default function AdminNewDesignPage() {
  return (
    <div>
      <AdminPageHeader
        title="Nouveau design"
        description="Ajoutez une création graphique avec ses tags et images."
      />

      <form action={createDesign} className="mt-6 max-w-3xl space-y-5">
        <AdminFormSection title="Informations générales">
          <div>
            <label htmlFor="title" className={adminLabelClass}>
              Titre *
            </label>
            <input id="title" name="title" required className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="slug" className={adminLabelClass}>
              Slug (optionnel)
            </label>
            <input id="slug" name="slug" className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description courte
            </label>
            <textarea id="description" name="description" rows={3} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="tags" className={adminLabelClass}>
              Tags (virgules)
            </label>
            <input id="tags" name="tags" className={adminInputClass} placeholder="Affiche, Identité" />
          </div>
        </AdminFormSection>

        <AdminFormSection
          title="Médias & publication"
          description="Une ligne par image : URL | alt | légende (légende optionnelle)."
        >
          <div>
            <label htmlFor="imageLines" className={adminLabelClass}>
              Images
            </label>
            <textarea id="imageLines" name="imageLines" rows={5} className={adminInputClass} />
          </div>
          <div className="flex items-center gap-2">
            <input id="published" name="published" type="checkbox" defaultChecked className="rounded border-sky-300" />
            <label htmlFor="published" className="text-sm text-slate-700">
              Publié sur le site
            </label>
          </div>
          <div>
            <label htmlFor="order" className={adminLabelClass}>
              Ordre d&apos;affichage
            </label>
            <input id="order" name="order" type="number" defaultValue={0} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormActions>
          <button type="submit" className="admin-btn-primary">
            Créer le design
          </button>
          <Link href="/admin/designs" className="admin-btn-secondary">
            Annuler
          </Link>
        </AdminFormActions>
      </form>
    </div>
  );
}
