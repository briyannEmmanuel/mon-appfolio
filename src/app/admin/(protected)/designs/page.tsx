import type { Metadata } from "next";
import Link from "next/link";
import { deleteDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminContentListItem } from "@/components/admin/AdminContentListItem";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listDesignsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Designs (admin)",
};

export default async function AdminDesignsPage() {
  const designs = await listDesignsAdmin();

  return (
    <div>
      <AdminPageHeader
        title="Designs"
        description={
          <>
            Tags séparés par des virgules. Images :{" "}
            <code className="admin-code">URL | alt | légende</code> (légende optionnelle).
          </>
        }
        action={
          <Link href="/admin/designs/nouveau" className="admin-btn-primary">
            Ajouter un design
          </Link>
        }
      />

      <ul className="admin-card admin-list-divider mt-6 divide-y">
        {designs.length === 0 ? (
          <li>
            <AdminEmptyState
              title="Aucun design"
              description="Ajoutez vos premières créations graphiques au portfolio."
              action={
                <Link href="/admin/designs/nouveau" className="admin-btn-primary">
                  Créer un design
                </Link>
              }
            />
          </li>
        ) : (
          designs.map((d) => (
            <AdminContentListItem
              key={d.id}
              title={d.title}
              meta={`/designs/${d.slug}`}
              published={d.published}
              thumbnailUrl={d.images[0]?.url ?? null}
              editHref={`/admin/designs/${d.id}/edition`}
              deleteForm={
                <form action={deleteDesign}>
                  <input type="hidden" name="id" value={d.id} />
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
