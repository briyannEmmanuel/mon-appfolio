import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteDesign, updateDesign } from "@/app/admin/(protected)/actions/designs";
import { jsonStringList } from "@/lib/json";
import { getDesignAdmin } from "@/lib/db/queries/admin";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const d = await getDesignAdmin(id);
  return { title: d ? `Modifier · ${d.title}` : "Design" };
}

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Modifier le design</h1>
      <form action={updateDesign} className="mt-8 max-w-2xl space-y-4">
        <input type="hidden" name="id" value={design.id} />
        <div>
          <label htmlFor="title" className="block text-sm font-medium">
            Titre *
          </label>
          <input id="title" name="title" required defaultValue={design.title} className={field} />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium">
            Slug *
          </label>
          <input id="slug" name="slug" required defaultValue={design.slug} className={field} />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description
          </label>
          <textarea id="description" name="description" rows={3} defaultValue={design.description ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="tags" className="block text-sm font-medium">
            Tags (virgules)
          </label>
          <input id="tags" name="tags" defaultValue={tags} className={field} />
        </div>
        <div>
          <label htmlFor="imageLines" className="block text-sm font-medium">
            Images (remplace la galerie)
          </label>
          <textarea id="imageLines" name="imageLines" rows={6} defaultValue={imageLines} className={field} />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={design.published}
            className="rounded border-zinc-300"
          />
          <label htmlFor="published" className="text-sm">
            Publié
          </label>
        </div>
        <div>
          <label htmlFor="order" className="block text-sm font-medium">
            Ordre
          </label>
          <input id="order" name="order" type="number" defaultValue={design.order} className={field} />
        </div>
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Enregistrer
        </button>
      </form>
      <form action={deleteDesign} className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <input type="hidden" name="id" value={design.id} />
        <button type="submit" className="text-sm font-medium text-red-600 dark:text-red-400">
          Supprimer ce design
        </button>
      </form>
      <p className="mt-6">
        <Link href="/admin/designs" className="text-sm text-zinc-600 underline dark:text-zinc-400">
          ← Liste des designs
        </Link>
      </p>
    </div>
  );
}
