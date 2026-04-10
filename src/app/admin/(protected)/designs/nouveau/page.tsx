import type { Metadata } from "next";
import { createDesign } from "@/app/admin/(protected)/actions/designs";

export const metadata: Metadata = {
  title: "Nouveau design",
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

export default function AdminNewDesignPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Nouveau design</h1>
      <form action={createDesign} className="mt-8 max-w-2xl space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium">
            Titre *
          </label>
          <input id="title" name="title" required className={field} />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium">
            Slug (optionnel)
          </label>
          <input id="slug" name="slug" className={field} />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description courte
          </label>
          <textarea id="description" name="description" rows={3} className={field} />
        </div>
        <div>
          <label htmlFor="tags" className="block text-sm font-medium">
            Tags (virgules)
          </label>
          <input id="tags" name="tags" className={field} placeholder="Affiche, Identité" />
        </div>
        <div>
          <label htmlFor="imageLines" className="block text-sm font-medium">
            Images (lignes : URL | alt | légende)
          </label>
          <textarea id="imageLines" name="imageLines" rows={5} className={field} />
        </div>
        <div className="flex items-center gap-2">
          <input id="published" name="published" type="checkbox" defaultChecked className="rounded border-zinc-300" />
          <label htmlFor="published" className="text-sm">
            Publié
          </label>
        </div>
        <div>
          <label htmlFor="order" className="block text-sm font-medium">
            Ordre
          </label>
          <input id="order" name="order" type="number" defaultValue={0} className={field} />
        </div>
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Créer
        </button>
      </form>
    </div>
  );
}
