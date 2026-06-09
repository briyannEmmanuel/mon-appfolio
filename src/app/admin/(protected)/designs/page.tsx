import type { Metadata } from "next";
import Link from "next/link";
import { deleteDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminContentListItem } from "@/components/admin/AdminContentListItem";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminGalleryCard } from "@/components/admin/AdminGalleryCard";
import { TrashIcon } from "@/components/admin/adminIcons";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminViewToggle } from "@/components/admin/AdminViewToggle";
import { listDesignsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Designs (admin)",
};

type Props = { searchParams: Promise<{ view?: string }> };

export default async function AdminDesignsPage({ searchParams }: Props) {
  const { view: viewParam } = await searchParams;
  const view = viewParam === "list" ? "list" : "grid";
  const designs = await listDesignsAdmin();

  const deleteBtn = (id: string) => (
    <form action={deleteDesign}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="admin-list-action admin-list-action--danger" aria-label="Supprimer">
        <TrashIcon />
      </button>
    </form>
  );

  return (
    <div>
      <AdminPageHeader
        title="Designs"
        description={
          <>
            Vos créations graphiques. Images :{" "}
            <code className="admin-code">URL | alt | légende</code>.
          </>
        }
        action={
          <div className="flex flex-wrap items-center gap-3">
            <AdminViewToggle basePath="/admin/designs" view={view} />
            <Link href="/admin/designs/nouveau" className="admin-btn-primary">
              + Ajouter
            </Link>
          </div>
        }
      />

      {designs.length === 0 ? (
        <div className="admin-glass-card mt-6">
          <AdminEmptyState
            title="Aucun design"
            description="Ajoutez vos premières créations au portfolio."
            action={
              <Link href="/admin/designs/nouveau" className="admin-btn-primary">
                Créer un design
              </Link>
            }
          />
        </div>
      ) : view === "grid" ? (
        <div className="admin-gallery-grid mt-6">
          {designs.map((d) => (
            <AdminGalleryCard
              key={d.id}
              title={d.title}
              meta={`/designs/${d.slug}`}
              published={d.published}
              thumbnailUrl={d.images[0]?.url ?? null}
              editHref={`/admin/designs/${d.id}/edition`}
              deleteForm={deleteBtn(d.id)}
            />
          ))}
        </div>
      ) : (
        <ul className="admin-content-list mt-6">
          {designs.map((d) => (
            <AdminContentListItem
              key={d.id}
              title={d.title}
              meta={`/designs/${d.slug}`}
              published={d.published}
              thumbnailUrl={d.images[0]?.url ?? null}
              editHref={`/admin/designs/${d.id}/edition`}
              deleteForm={deleteBtn(d.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
