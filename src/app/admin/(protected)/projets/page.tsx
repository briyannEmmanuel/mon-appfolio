import type { Metadata } from "next";
import Link from "next/link";
import { deleteProject } from "@/app/admin/(protected)/actions/projects";
import { AdminContentListItem } from "@/components/admin/AdminContentListItem";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminGalleryCard } from "@/components/admin/AdminGalleryCard";
import { TrashIcon } from "@/components/admin/adminIcons";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminViewToggle } from "@/components/admin/AdminViewToggle";
import { listProjectsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Projets (admin)",
};

type Props = { searchParams: Promise<{ view?: string }> };

export default async function AdminProjectsPage({ searchParams }: Props) {
  const { view: viewParam } = await searchParams;
  const view = viewParam === "list" ? "list" : "grid";
  const projects = await listProjectsAdmin();

  const deleteBtn = (id: string) => (
    <form action={deleteProject}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="admin-list-action admin-list-action--danger" aria-label="Supprimer">
        <TrashIcon />
      </button>
    </form>
  );

  return (
    <div>
      <AdminPageHeader
        title="Projets"
        description={
          <>
            Galerie de vos réalisations. Images :{" "}
            <code className="admin-code">URL | alt</code> par ligne.
          </>
        }
        action={
          <div className="flex flex-wrap items-center gap-3">
            <AdminViewToggle basePath="/admin/projets" view={view} />
            <Link href="/admin/projets/nouveau" className="admin-btn-primary">
              + Ajouter
            </Link>
          </div>
        }
      />

      {projects.length === 0 ? (
        <div className="admin-glass-card mt-6">
          <AdminEmptyState
            title="Aucun projet"
            description="Créez votre premier projet pour l'afficher sur le portfolio."
            action={
              <Link href="/admin/projets/nouveau" className="admin-btn-primary">
                Créer un projet
              </Link>
            }
          />
        </div>
      ) : view === "grid" ? (
        <div className="admin-gallery-grid mt-6">
          {projects.map((p) => (
            <AdminGalleryCard
              key={p.id}
              title={p.title}
              meta={`${p.category} · /projets/${p.slug}`}
              published={p.published}
              thumbnailUrl={p.images[0]?.url ?? null}
              editHref={`/admin/projets/${p.id}/edition`}
              deleteForm={deleteBtn(p.id)}
            />
          ))}
        </div>
      ) : (
        <ul className="admin-content-list mt-6">
          {projects.map((p) => (
            <AdminContentListItem
              key={p.id}
              title={p.title}
              meta={`${p.category} · /projets/${p.slug}`}
              published={p.published}
              thumbnailUrl={p.images[0]?.url ?? null}
              editHref={`/admin/projets/${p.id}/edition`}
              deleteForm={deleteBtn(p.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
