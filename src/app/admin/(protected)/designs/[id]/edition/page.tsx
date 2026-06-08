import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteDesign, updateDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminFormActions } from "@/components/admin/AdminFormActions";
import { AdminFormSection } from "@/components/admin/AdminFormSection";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { jsonStringList } from "@/lib/json";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";
import { getDesignAdmin } from "@/lib/db/queries/admin";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const d = await getDesignAdmin(id);
  return { title: d ? `Modifier · ${d.title}` : "Design" };
}

export default async function AdminEditDesignPage({ params }: Props) {
  const { id } = await params;
  const design = await getDesignAdmin(id);
  if (!design) notFound();

  const tags = jsonStringList(design.tags).join(", ");
  const imageLines = design.images
    .map((img) => [img.url, img.alt, img.caption].filter(Boolean).join(" | "))
    .join("\n");

  return (
    <div>
      <AdminPageHeader
        title="Modifier le design"
        description={
          <>
            {design.title} · <code className="admin-code">/designs/{design.slug}</code>
          </>
        }
      />

      <form action={updateDesign} className="mt-6 max-w-3xl space-y-5">
        <input type="hidden" name="id" value={design.id} />

        <AdminFormSection title="Informations générales">
          <div>
            <label htmlFor="title" className={adminLabelClass}>
              Titre *
            </label>
            <input id="title" name="title" required defaultValue={design.title} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="slug" className={adminLabelClass}>
              Slug *
            </label>
            <input id="slug" name="slug" required defaultValue={design.slug} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              defaultValue={design.description ?? ""}
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="tags" className={adminLabelClass}>
              Tags (virgules)
            </label>
            <input id="tags" name="tags" defaultValue={tags} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormSection title="Médias & publication" description="Remplace la galerie actuelle du design.">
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
              defaultChecked={design.published}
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
            <input id="order" name="order" type="number" defaultValue={design.order} className={adminInputClass} />
          </div>
        </AdminFormSection>

        <AdminFormActions>
          <button type="submit" className="admin-btn-primary">
            Enregistrer
          </button>
          <Link href="/admin/designs" className="admin-btn-secondary">
            Annuler
          </Link>
        </AdminFormActions>
      </form>

      <form action={deleteDesign} className="mt-8 max-w-3xl border-t border-slate-200 pt-8">
        <input type="hidden" name="id" value={design.id} />
        <button type="submit" className="admin-btn-danger">
          Supprimer ce design
        </button>
      </form>
    </div>
  );
}
