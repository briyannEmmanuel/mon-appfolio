import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteDesign, updateDesign } from "@/app/admin/(protected)/actions/designs";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminDesignWizardForm } from "@/components/admin/AdminDesignWizardForm";
import { jsonStringList } from "@/lib/json";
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
        description={
          <>
            {design.title} · <code className="admin-code">/designs/{design.slug}</code>
          </>
        }
      />

      <AdminDesignWizardForm
        action={updateDesign}
        submitLabel="Enregistrer le design"
        cancelHref="/admin/designs"
        unlockAllSteps
        hiddenFields={<input type="hidden" name="id" value={design.id} />}
        defaults={{
          title: design.title,
          slug: design.slug,
          description: design.description ?? "",
          tags,
          imageLines,
          published: design.published,
          order: design.order,
          thumbnailUrl: design.images[0]?.url ?? null,
          publicPath: `/designs/${design.slug}`,
        }}
      />

      <form action={deleteDesign} className="admin-danger-zone mt-8">
        <input type="hidden" name="id" value={design.id} />
        <p className="admin-danger-zone-title">Zone de suppression</p>
        <p className="admin-danger-zone-desc">Cette action est irréversible.</p>
        <button type="submit" className="admin-btn-danger">
          Supprimer ce design
        </button>
      </form>
    </div>
  );
}
