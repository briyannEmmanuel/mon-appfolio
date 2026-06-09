import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteProject, updateProject } from "@/app/admin/(protected)/actions/projects";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminProjectWizardForm } from "@/components/admin/AdminProjectWizardForm";
import { jsonStringList } from "@/lib/json";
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
        description={
          <>
            {project.title} · <code className="admin-code">/projets/{project.slug}</code>
          </>
        }
      />

      <AdminProjectWizardForm
        action={updateProject}
        submitLabel="Enregistrer le projet"
        cancelHref="/admin/projets"
        unlockAllSteps
        hiddenFields={<input type="hidden" name="id" value={project.id} />}
        defaults={{
          title: project.title,
          slug: project.slug,
          category: project.category,
          description: project.description,
          stack,
          role: project.role ?? "",
          results: project.results ?? "",
          demoUrl: project.demoUrl ?? "",
          repoUrl: project.repoUrl ?? "",
          caseStudyUrl: project.caseStudyUrl ?? "",
          imageLines,
          published: project.published,
          order: project.order,
          thumbnailUrl: project.images[0]?.url ?? null,
          publicPath: `/projets/${project.slug}`,
        }}
      />

      <form action={deleteProject} className="admin-danger-zone mt-8">
        <input type="hidden" name="id" value={project.id} />
        <p className="admin-danger-zone-title">Zone de suppression</p>
        <p className="admin-danger-zone-desc">Cette action est irréversible.</p>
        <button type="submit" className="admin-btn-danger">
          Supprimer ce projet
        </button>
      </form>
    </div>
  );
}
