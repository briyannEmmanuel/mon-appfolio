import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProject, updateProject } from "@/app/admin/(protected)/actions/projects";
import { AdminFormActions } from "@/components/admin/AdminFormActions";
import { AdminFormSection } from "@/components/admin/AdminFormSection";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { jsonStringList } from "@/lib/json";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";
import { getProjectAdmin } from "@/lib/db/queries/admin";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = await getProjectAdmin(id);
  return { title: p ? `Modifier · ${p.title}` : "Projet" };
}

export default async function AdminEditProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await getProjectAdmin(id);
  if (!project) notFound();

  const stack = jsonStringList(project.stack).join(", ");
  const imageLines = project.images
    .map((img) => [img.url, img.alt].filter(Boolean).join(" | "))
    .join("\n");

  return (
    <div>
      <AdminPageHeader
        title="Modifier le projet"
        description={
          <>
            {project.title} · <code className="admin-code">/projets/{project.slug}</code>
          </>
        }
      />

      <form action={updateProject} className="mt-6 max-w-3xl space-y-5">
        <input type="hidden" name="id" value={project.id} />

        <AdminFormSection title="Informations générales">
          <div>
            <label htmlFor="title" className={adminLabelClass}>
              Titre *
            </label>
            <input id="title" name="title" required defaultValue={project.title} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="slug" className={adminLabelClass}>
              Slug *
            </label>
            <input id="slug" name="slug" required defaultValue={project.slug} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="category" className={adminLabelClass}>
              Catégorie *
            </label>
            <input id="category" name="category" required defaultValue={project.category} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              defaultValue={project.description}
              className={adminInputClass}
            />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Détails techniques">
          <div>
            <label htmlFor="stack" className={adminLabelClass}>
              Stack (virgules)
            </label>
            <input id="stack" name="stack" defaultValue={stack} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="role" className={adminLabelClass}>
              Rôle
            </label>
            <input id="role" name="role" defaultValue={project.role ?? ""} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="results" className={adminLabelClass}>
              Résultats
            </label>
            <textarea id="results" name="results" rows={3} defaultValue={project.results ?? ""} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Liens externes">
          <div>
            <label htmlFor="demoUrl" className={adminLabelClass}>
              URL démo
            </label>
            <input id="demoUrl" name="demoUrl" type="url" defaultValue={project.demoUrl ?? ""} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="repoUrl" className={adminLabelClass}>
              URL dépôt
            </label>
            <input id="repoUrl" name="repoUrl" type="url" defaultValue={project.repoUrl ?? ""} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="caseStudyUrl" className={adminLabelClass}>
              URL étude de cas
            </label>
            <input
              id="caseStudyUrl"
              name="caseStudyUrl"
              type="url"
              defaultValue={project.caseStudyUrl ?? ""}
              className={adminInputClass}
            />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Médias & publication" description="Remplace la galerie actuelle du projet.">
          <div>
            <label htmlFor="imageLines" className={adminLabelClass}>
              Images
            </label>
            <textarea id="imageLines" name="imageLines" rows={6} defaultValue={imageLines} className={adminInputClass} />
          </div>
          <div className="flex items-center gap-2">
            <input
              id="published"
              name="published"
              type="checkbox"
              defaultChecked={project.published}
              className="rounded border-sky-300"
            />
            <label htmlFor="published" className="text-sm text-slate-700">
              Publié sur le site
            </label>
          </div>
          <div>
            <label htmlFor="order" className={adminLabelClass}>
              Ordre
            </label>
            <input id="order" name="order" type="number" defaultValue={project.order} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormActions>
          <button type="submit" className="admin-btn-primary">
            Enregistrer
          </button>
          <Link href="/admin/projets" className="admin-btn-secondary">
            Annuler
          </Link>
        </AdminFormActions>
      </form>

      <form action={deleteProject} className="mt-8 max-w-3xl border-t border-slate-200 pt-8">
        <input type="hidden" name="id" value={project.id} />
        <button type="submit" className="admin-btn-danger">
          Supprimer ce projet
        </button>
      </form>
    </div>
  );
}
