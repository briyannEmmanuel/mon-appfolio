import type { Metadata } from "next";
import { createSkill, deleteSkill, updateSkill } from "@/app/admin/(protected)/actions/skills";
import { listSkillsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Compétences (admin)",
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900";

export default async function AdminSkillsPage() {
  const skills = await listSkillsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Compétences</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Libellés affichés sur la page À propos. Catégorie : <code className="text-xs">tech</code> (pile technique),{" "}
        <code className="text-xs">design</code> (design), <code className="text-xs">other</code> (autre).
      </p>

      <form action={createSkill} className="mt-8 max-w-2xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-zinc-900">Ajouter une compétence</h2>
        <div>
          <label htmlFor="label" className="block text-sm font-medium">
            Libellé *
          </label>
          <input id="label" name="label" required className={field} placeholder="React / Next.js" />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            Catégorie
          </label>
          <select id="category" name="category" className={field} defaultValue="tech">
            <option value="tech">tech</option>
            <option value="design">design</option>
            <option value="other">other</option>
          </select>
        </div>
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
          Ajouter
        </button>
      </form>

      <ul className="mt-10 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
        {skills.length === 0 ? (
          <li className="p-6 text-sm text-zinc-500">Aucune compétence.</li>
        ) : (
          skills.map((s) => (
            <li key={s.id} className="p-4">
              <form action={updateSkill} className="space-y-3">
                <input type="hidden" name="id" value={s.id} />
                <div className="grid gap-3 md:grid-cols-[1fr_140px_100px]">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600">Libellé</label>
                    <input name="label" defaultValue={s.label} required className={field} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600">Catégorie</label>
                    <select name="category" defaultValue={s.category} className={field}>
                      <option value="tech">tech</option>
                      <option value="design">design</option>
                      <option value="other">other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600">Ordre</label>
                    <input name="order" type="number" defaultValue={s.order} className={field} />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button type="submit" className="text-sm font-medium text-zinc-700 underline">
                    Enregistrer
                  </button>
                  <button formAction={deleteSkill} type="submit" className="text-sm text-red-600">
                    Supprimer
                  </button>
                </div>
              </form>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
