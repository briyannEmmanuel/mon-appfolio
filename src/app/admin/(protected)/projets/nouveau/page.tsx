import type { Metadata } from "next";
import { createProject } from "@/app/admin/(protected)/actions/projects";

export const metadata: Metadata = {
  title: "Nouveau projet",
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

export default function AdminNewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Nouveau projet</h1>
      <form action={createProject} className="mt-8 max-w-2xl space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium">
            Titre *
          </label>
          <input id="title" name="title" required className={field} />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium">
            Slug (optionnel, généré depuis le titre sinon)
          </label>
          <input id="slug" name="slug" className={field} placeholder="mon-projet" />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            Catégorie * (ex. Web, Mobile, Design, Full Stack)
          </label>
          <input id="category" name="category" required className={field} />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description *
          </label>
          <textarea id="description" name="description" required rows={5} className={field} />
        </div>
        <div>
          <label htmlFor="stack" className="block text-sm font-medium">
            Stack (séparée par des virgules)
          </label>
          <input id="stack" name="stack" className={field} placeholder="Next.js, TypeScript, Prisma" />
        </div>
        <div>
          <label htmlFor="role" className="block text-sm font-medium">
            Rôle
          </label>
          <input id="role" name="role" className={field} />
        </div>
        <div>
          <label htmlFor="results" className="block text-sm font-medium">
            Résultats
          </label>
          <textarea id="results" name="results" rows={3} className={field} />
        </div>
        <div className="grid gap-4 sm:grid-cols-1">
          <div>
            <label htmlFor="demoUrl" className="block text-sm font-medium">
              URL démo
            </label>
            <input id="demoUrl" name="demoUrl" type="url" className={field} />
          </div>
          <div>
            <label htmlFor="repoUrl" className="block text-sm font-medium">
              URL dépôt
            </label>
            <input id="repoUrl" name="repoUrl" type="url" className={field} />
          </div>
          <div>
            <label htmlFor="caseStudyUrl" className="block text-sm font-medium">
              URL étude de cas
            </label>
            <input id="caseStudyUrl" name="caseStudyUrl" type="url" className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="imageLines" className="block text-sm font-medium">
            Images (une ligne par URL, optionnellement URL | alt)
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
            Ordre d’affichage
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
