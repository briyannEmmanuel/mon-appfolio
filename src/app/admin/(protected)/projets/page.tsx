import type { Metadata } from "next";
import Link from "next/link";
import { deleteProject } from "@/app/admin/(protected)/actions/projects";
import { AdminContentListItem } from "@/components/admin/AdminContentListItem";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listProjectsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Projets (admin)",
};

export default async function AdminProjectsPage() {
  const projects = await listProjectsAdmin();

  return (
    <div>
      <AdminPageHeader
        title="Projets"
        description={
          <>
            Publiez sur le site ou laissez en brouillon. Images : une ligne par URL, optionnellement{" "}
            <code className="admin-code">URL | texte alternatif</code>.
          </>
        }
        action={
          <Link href="/admin/projets/nouveau" className="admin-btn-primary">
            Ajouter un projet
          </Link>
        }
      />

      <ul className="admin-card admin-list-divider mt-6 divide-y">
        {projects.length === 0 ? (
          <li>
            <AdminEmptyState
              title="Aucun projet"
              description="Créez votre premier projet pour l'afficher sur le portfolio."
              action={
                <Link href="/admin/projets/nouveau" className="admin-btn-primary">
                  Créer un projet
                </Link>
              }
            />
          </li>
        ) : (
          projects.map((p) => (
            <AdminContentListItem
              key={p.id}
              title={p.title}
              meta={`${p.category} · /projets/${p.slug}`}
              published={p.published}
              thumbnailUrl={p.images[0]?.url ?? null}
              editHref={`/admin/projets/${p.id}/edition`}
              deleteForm={
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" className="admin-btn-danger">
                    Supprimer
                  </button>
                </form>
              }
            />
          ))
        )}
      </ul>
    </div>
  );
}
