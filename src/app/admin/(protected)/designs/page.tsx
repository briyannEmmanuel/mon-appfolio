import type { Metadata } from "next";
import Link from "next/link";
import { deleteDesign } from "@/app/admin/(protected)/actions/designs";
import { listDesignsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Designs (admin)",
};

export default async function AdminDesignsPage() {
  const designs = await listDesignsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Designs</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Tags séparés par des virgules. Images :{" "}
        <code className="rounded bg-zinc-100 px-1">URL | alt | légende</code> (légende optionnelle).
      </p>
      <ul className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
        {designs.length === 0 ? (
          <li className="flex flex-col items-start gap-3 p-6 text-sm text-zinc-500">
            <span>Aucun design.</span>
            <Link
              href="/admin/designs/nouveau"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Ajouter un design
            </Link>
          </li>
        ) : (
          designs.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-zinc-900">{d.title}</p>
                <p className="text-xs text-zinc-500">
                  {d.published ? "publié" : "brouillon"} · /designs/{d.slug}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href={`/admin/designs/${d.id}/edition`} className="text-sm font-medium text-zinc-700 underline">
                  Modifier
                </Link>
                <form action={deleteDesign}>
                  <input type="hidden" name="id" value={d.id} />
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
