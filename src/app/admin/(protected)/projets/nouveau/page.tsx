import type { Metadata } from "next";
import Link from "next/link";
import { createProject } from "@/app/admin/(protected)/actions/projects";
import { AdminFormActions } from "@/components/admin/AdminFormActions";
import { AdminFormSection } from "@/components/admin/AdminFormSection";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

export const metadata: Metadata = {
  title: "Nouveau projet",
};

export default function AdminNewProjectPage() {
  return (
    <div>
      <AdminPageHeader
        title="Nouveau projet"
        description="Renseignez les informations du projet. Le slug est généré automatiquement si vous le laissez vide."
      />

      <form action={createProject} className="mt-6 max-w-3xl space-y-5">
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
            <input id="slug" name="slug" className={adminInputClass} placeholder="mon-projet" />
          </div>
          <div>
            <label htmlFor="category" className={adminLabelClass}>
              Catégorie *
            </label>
            <input id="category" name="category" required className={adminInputClass} placeholder="Web, Mobile, Design…" />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description *
            </label>
            <textarea id="description" name="description" required rows={5} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Détails techniques" description="Stack, rôle et résultats affichés sur la fiche projet.">
          <div>
            <label htmlFor="stack" className={adminLabelClass}>
              Stack (virgules)
            </label>
            <input id="stack" name="stack" className={adminInputClass} placeholder="Next.js, TypeScript, Prisma" />
          </div>
          <div>
            <label htmlFor="role" className={adminLabelClass}>
              Rôle
            </label>
            <input id="role" name="role" className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="results" className={adminLabelClass}>
              Résultats
            </label>
            <textarea id="results" name="results" rows={3} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Liens externes">
          <div>
            <label htmlFor="demoUrl" className={adminLabelClass}>
              URL démo
            </label>
            <input id="demoUrl" name="demoUrl" type="url" className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="repoUrl" className={adminLabelClass}>
              URL dépôt
            </label>
            <input id="repoUrl" name="repoUrl" type="url" className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="caseStudyUrl" className={adminLabelClass}>
              URL étude de cas
            </label>
            <input id="caseStudyUrl" name="caseStudyUrl" type="url" className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormSection
          title="Médias & publication"
          description="Une ligne par image : URL ou URL | texte alternatif."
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
            Créer le projet
          </button>
          <Link href="/admin/projets" className="admin-btn-secondary">
            Annuler
          </Link>
        </AdminFormActions>
      </form>
    </div>
  );
}
