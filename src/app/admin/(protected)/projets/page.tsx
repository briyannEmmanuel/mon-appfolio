import type { Metadata } from "next";
import Link from "next/link";
import { deleteProject } from "@/app/admin/(protected)/actions/projects";
import { listProjectsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Projets (admin)",
};

export default async function AdminProjectsPage() {
  const projects = await listProjectsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Projets</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Publiez sur le site ou laissez en brouillon (non coché). Images : une ligne par URL, optionnellement{" "}
        <code className="rounded bg-zinc-100 px-1">URL | texte alternatif</code>.
      </p>
      <ul className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
        {projects.length === 0 ? (
          <li className="flex flex-col items-start gap-3 p-6 text-sm text-zinc-500">
            <span>Aucun projet.</span>
            <Link
              href="/admin/projets/nouveau"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Ajouter un projet
            </Link>
          </li>
        ) : (
          projects.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-zinc-900">{p.title}</p>
                <p className="text-xs text-zinc-500">
                  {p.category} · {p.published ? "publié" : "brouillon"} · /projets/{p.slug}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href={`/admin/projets/${p.id}/edition`} className="text-sm font-medium text-zinc-700 underline">
                  Modifier
                </Link>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <button type="submit" className="text-sm font-medium text-red-600 underline">
                    Supprimer
                  </button>
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
