import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProject, updateProject } from "@/app/admin/(protected)/actions/projects";
import { jsonStringList } from "@/lib/json";
import { getProjectAdmin } from "@/lib/db/queries/admin";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = await getProjectAdmin(id);
  return { title: p ? `Modifier · ${p.title}` : "Projet" };
}

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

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
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Modifier le projet</h1>
      <form action={updateProject} className="mt-8 max-w-2xl space-y-4">
        <input type="hidden" name="id" value={project.id} />
        <div>
          <label htmlFor="title" className="block text-sm font-medium">
            Titre *
          </label>
          <input id="title" name="title" required defaultValue={project.title} className={field} />
        </div>
        <div>
          <label htmlFor="slug" className="block text-sm font-medium">
            Slug *
          </label>
          <input id="slug" name="slug" required defaultValue={project.slug} className={field} />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            Catégorie *
          </label>
          <input id="category" name="category" required defaultValue={project.category} className={field} />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description *
          </label>
          <textarea id="description" name="description" required rows={5} defaultValue={project.description} className={field} />
        </div>
        <div>
          <label htmlFor="stack" className="block text-sm font-medium">
            Stack (virgules)
          </label>
          <input id="stack" name="stack" defaultValue={stack} className={field} />
        </div>
        <div>
          <label htmlFor="role" className="block text-sm font-medium">
            Rôle
          </label>
          <input id="role" name="role" defaultValue={project.role ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="results" className="block text-sm font-medium">
            Résultats
          </label>
          <textarea id="results" name="results" rows={3} defaultValue={project.results ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="demoUrl" className="block text-sm font-medium">
            URL démo
          </label>
          <input id="demoUrl" name="demoUrl" type="url" defaultValue={project.demoUrl ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="repoUrl" className="block text-sm font-medium">
            URL dépôt
          </label>
          <input id="repoUrl" name="repoUrl" type="url" defaultValue={project.repoUrl ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="caseStudyUrl" className="block text-sm font-medium">
            URL étude de cas
          </label>
          <input id="caseStudyUrl" name="caseStudyUrl" type="url" defaultValue={project.caseStudyUrl ?? ""} className={field} />
        </div>
        <div>
          <label htmlFor="imageLines" className="block text-sm font-medium">
            Images (remplace la galerie actuelle)
          </label>
          <textarea id="imageLines" name="imageLines" rows={6} defaultValue={imageLines} className={field} />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={project.published}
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
          <input id="order" name="order" type="number" defaultValue={project.order} className={field} />
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
            Enregistrer
          </button>
        </div>
      </form>
      <form action={deleteProject} className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <input type="hidden" name="id" value={project.id} />
        <button type="submit" className="text-sm font-medium text-red-600 dark:text-red-400">
          Supprimer ce projet
        </button>
      </form>
      <p className="mt-6">
        <Link href="/admin/projets" className="text-sm text-zinc-600 underline dark:text-zinc-400">
          ← Liste des projets
        </Link>
      </p>
    </div>
  );
}
